/*
 * FoilRenderer — rendu 3D WebGL écrit à la main, sans dépendance ni fichier à charger
 * ------------------------------------------------------------------
 * Tout est dessiné relativement à une origine proche du rider pour garder la précision.
 * Ordre : ciel → côtes lointaines → décors du plan d'eau → planche, rider, wing → eau (transparente)
 *         → décalques posés sur l'eau (hauts-fonds, ressac, sillage) → embruns.
 * La mer (clapot + houle) reprend exactement les ondes du moteur physique (sim.wv) ; les vaguelettes, l'écume et les
 * nuages viennent d'une texture de bruit calculée au démarrage.
 */
(function (root) {
  'use strict';
  var DEG = Math.PI / 180;
  var NWAVE = 7;                       // 3 ondes de houle + 4 ondes de clapot (comme le moteur physique)

  // ---------------- vecteurs ----------------
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function scl(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; }
  function mad(a, b, s) { return [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function len(a) { return Math.sqrt(dot(a, a)); }
  function nrm(a) { var l = len(a); return l > 1e-9 ? [a[0] / l, a[1] / l, a[2] / l] : [0, 1, 0]; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function lerp3(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function smooth(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }
  function hash(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

  // ---------------- matrices 4x4 (colonnes) ----------------
  function perspective(out, fovy, aspect, near, far) {
    var f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
    out[0] = f / aspect; out[1] = 0; out[2] = 0; out[3] = 0;
    out[4] = 0; out[5] = f; out[6] = 0; out[7] = 0;
    out[8] = 0; out[9] = 0; out[10] = (far + near) * nf; out[11] = -1;
    out[12] = 0; out[13] = 0; out[14] = 2 * far * near * nf; out[15] = 0;
    return out;
  }
  function lookAt(out, eye, center, up) {
    var z = nrm(sub(eye, center)), x = nrm(cross(up, z)), y = cross(z, x);
    out[0] = x[0]; out[1] = y[0]; out[2] = z[0]; out[3] = 0;
    out[4] = x[1]; out[5] = y[1]; out[6] = z[1]; out[7] = 0;
    out[8] = x[2]; out[9] = y[2]; out[10] = z[2]; out[11] = 0;
    out[12] = -dot(x, eye); out[13] = -dot(y, eye); out[14] = -dot(z, eye); out[15] = 1;
    return out;
  }
  function mul(out, a, b) {
    for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) {
      out[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
    return out;
  }
  function basis(out, X, Y, Z, P) {
    out[0] = X[0]; out[1] = X[1]; out[2] = X[2]; out[3] = 0;
    out[4] = Y[0]; out[5] = Y[1]; out[6] = Y[2]; out[7] = 0;
    out[8] = Z[0]; out[9] = Z[1]; out[10] = Z[2]; out[11] = 0;
    out[12] = P[0]; out[13] = P[1]; out[14] = P[2]; out[15] = 1;
    return out;
  }

  // ---------------- construction de maillages ----------------
  function MeshBuilder() { this.d = []; this.n = 0; }
  MeshBuilder.prototype.v = function (p, nr, c) {
    this.d.push(p[0], p[1], p[2], nr[0], nr[1], nr[2], c[0], c[1], c[2], c.length > 3 ? c[3] : 1); this.n++;
  };
  MeshBuilder.prototype.tri = function (a, b, c, col) {
    var nr = nrm(cross(sub(b, a), sub(c, a)));
    this.v(a, nr, col); this.v(b, nr, col); this.v(c, nr, col);
  };
  // triangle à couleurs par sommet (reliefs)
  MeshBuilder.prototype.tri3 = function (a, b, c, ca, cb, cc) {
    var nr = cross(sub(b, a), sub(c, a)), t;
    if (nr[1] < 0) { t = b; b = c; c = t; t = cb; cb = cc; cc = t; nr = scl(nr, -1); }   // face toujours tournée vers le haut
    nr = nrm(nr);
    this.v(a, nr, ca); this.v(b, nr, cb); this.v(c, nr, cc);
  };
  // pavé orienté : P(le long, en travers, hauteur) donne le point monde
  MeshBuilder.prototype.obox = function (P, a0, a1, l0, l1, y0, y1, col) {
    var p = [P(a0, l0, y0), P(a1, l0, y0), P(a1, l1, y0), P(a0, l1, y0), P(a0, l0, y1), P(a1, l0, y1), P(a1, l1, y1), P(a0, l1, y1)];
    this.quad(p[0], p[1], p[5], p[4], col); this.quad(p[1], p[2], p[6], p[5], col); this.quad(p[2], p[3], p[7], p[6], col);
    this.quad(p[3], p[0], p[4], p[7], col); this.quad(p[4], p[5], p[6], p[7], col); this.quad(p[0], p[3], p[2], p[1], col);
  };
  MeshBuilder.prototype.quad = function (a, b, c, d, col) { this.tri(a, b, c, col); this.tri(a, c, d, col); };
  MeshBuilder.prototype.box = function (lo, hi, col) {
    var x0 = lo[0], y0 = lo[1], z0 = lo[2], x1 = hi[0], y1 = hi[1], z1 = hi[2];
    this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], col);
    this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], col);
    this.quad([x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], col);
    this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], col);
    this.quad([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1], col);
    this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], col);
  };
  // tube lisse entre deux points
  MeshBuilder.prototype.tube = function (a, b, ra, rb, col, sides) {
    sides = sides || 8;
    var ax = nrm(sub(b, a)), ref = Math.abs(ax[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
    var u = nrm(cross(ax, ref)), w = cross(ax, u), i;
    for (i = 0; i < sides; i++) {
      var t0 = i / sides * 2 * Math.PI, t1 = (i + 1) / sides * 2 * Math.PI;
      var d0 = add(scl(u, Math.cos(t0)), scl(w, Math.sin(t0))), d1 = add(scl(u, Math.cos(t1)), scl(w, Math.sin(t1)));
      var p0 = mad(a, d0, ra), p1 = mad(a, d1, ra), p2 = mad(b, d1, rb), p3 = mad(b, d0, rb);
      this.v(p0, d0, col); this.v(p1, d1, col); this.v(p2, d1, col);
      this.v(p0, d0, col); this.v(p2, d1, col); this.v(p3, d0, col);
    }
  };
  // disque horizontal (dessus)
  MeshBuilder.prototype.disc = function (c, r, col, sides) {
    sides = sides || 12;
    for (var i = 0; i < sides; i++) {
      var t0 = i / sides * 2 * Math.PI, t1 = (i + 1) / sides * 2 * Math.PI;
      this.v(c, [0, 1, 0], col);
      this.v([c[0] + r * Math.cos(t1), c[1], c[2] + r * Math.sin(t1)], [0, 1, 0], col);
      this.v([c[0] + r * Math.cos(t0), c[1], c[2] + r * Math.sin(t0)], [0, 1, 0], col);
    }
  };
  MeshBuilder.prototype.sphere = function (c, r, col, seg, rings) {
    seg = seg || 12; rings = rings || 8;
    for (var i = 0; i < rings; i++) {
      var a0 = -Math.PI / 2 + Math.PI * i / rings, a1 = -Math.PI / 2 + Math.PI * (i + 1) / rings;
      for (var j = 0; j < seg; j++) {
        var b0 = 2 * Math.PI * j / seg, b1 = 2 * Math.PI * (j + 1) / seg;
        var n00 = [Math.cos(a0) * Math.cos(b0), Math.sin(a0), Math.cos(a0) * Math.sin(b0)];
        var n01 = [Math.cos(a0) * Math.cos(b1), Math.sin(a0), Math.cos(a0) * Math.sin(b1)];
        var n10 = [Math.cos(a1) * Math.cos(b0), Math.sin(a1), Math.cos(a1) * Math.sin(b0)];
        var n11 = [Math.cos(a1) * Math.cos(b1), Math.sin(a1), Math.cos(a1) * Math.sin(b1)];
        this.v(mad(c, n00, r), n00, col); this.v(mad(c, n10, r), n10, col); this.v(mad(c, n11, r), n11, col);
        this.v(mad(c, n00, r), n00, col); this.v(mad(c, n11, r), n11, col); this.v(mad(c, n01, r), n01, col);
      }
    }
  };

  // décalque posé sur l'eau : sommets (x, z, bruit, r, v, b, alpha) ; un sommet se décrit par [[x, z], bruit, couleur, alpha]
  function DecalBuilder() { this.d = []; this.n = 0; }
  DecalBuilder.prototype.v = function (q) { this.d.push(q[0][0], q[0][1], q[1], q[2][0], q[2][1], q[2][2], q[3]); this.n++; };
  DecalBuilder.prototype.quad = function (a, b, c, d) { this.v(a); this.v(b); this.v(c); this.v(a); this.v(c); this.v(d); };
  // disque : alpha a0 jusqu'au rayon ri, puis fondu jusqu'à 0 au rayon r
  DecalBuilder.prototype.fan = function (c, ri, r, bruit, col, a0, sides) {
    function pt(t, rad, a) { return [[c[0] + rad * Math.cos(t), c[1] + rad * Math.sin(t)], bruit, col, a]; }
    for (var i = 0; i < sides; i++) {
      var t0 = i / sides * 2 * Math.PI, t1 = (i + 1) / sides * 2 * Math.PI;
      this.v([c, bruit, col, a0]); this.v(pt(t0, ri, a0)); this.v(pt(t1, ri, a0));
      this.quad(pt(t0, ri, a0), pt(t0, r, 0), pt(t1, r, 0), pt(t1, ri, a0));
    }
  };

  // ---------------- décors des plans d'eau ----------------
  var RELIEF = {
    sand:  { lo: [0.93, 0.87, 0.68], mid: [0.90, 0.84, 0.64], hi: [0.36, 0.56, 0.30], p: 2.4, shore: 0.22 },
    green: { lo: [0.60, 0.56, 0.48], mid: [0.33, 0.50, 0.30], hi: [0.26, 0.42, 0.26], p: 2.0, shore: 0.10 },
    rock:  { lo: [0.26, 0.25, 0.25], mid: [0.38, 0.36, 0.34], hi: [0.30, 0.38, 0.28], p: 1.25, shore: 0.05 }
  };
  // contour d'une île : rayon selon l'azimut (irrégulier mais lisse)
  // (le relief lui-même est dans js/village.js : le rendu et la marche à pied lisent la même surface)
  var V = window.FoilVillage, islandR = V.islandR, islandH = V.islandH;
  // mk : { r, h, seed, kind, village } ; l'île du hameau est maillée plus fin et terrassée sous ses maisons
  function buildIsland(mb, mk) {
    var g = V.grille(mk), NS = g.NS, NR = g.NR, H = mk.h, k = RELIEF[mk.kind] || RELIEF.green, i, j;
    function pt(ir, is) { return V.sommet(mk, g, ir, is); }
    function col(p) {
      var t = clamp(p[1] / Math.max(H, 0.1), 0, 1), sh = hash(p[0] * 0.37 + p[2] * 0.91) * 0.08 - 0.04, c;
      if (t < k.shore) c = lerp3(k.lo, k.mid, t / k.shore); else c = lerp3(k.mid, k.hi, smooth((t - k.shore) / (0.75 - k.shore)));
      return [c[0] + sh, c[1] + sh, c[2] + sh];
    }
    for (i = 0; i < NR; i++) for (j = 0; j < NS; j++) {
      var a = pt(i, j), b = pt(i + 1, j), c = pt(i + 1, j + 1), d = pt(i, j + 1);
      if (i > 0) mb.tri3(a, c, d, col(a), col(c), col(d));
      mb.tri3(a, b, c, col(a), col(b), col(c));
    }
  }
  // rivage d'une île : voile clair des hauts-fonds, puis frange de ressac qui suit le contour
  var FOAM = [0.95, 0.97, 0.97];
  var SHORE = {
    sand:  { col: [0.56, 0.93, 0.84], a: 0.68, w: 0.55, max: 30 },
    green: { col: [0.25, 0.60, 0.62], a: 0.32, w: 0.35, max: 22 },
    rock:  { col: [0.22, 0.50, 0.56], a: 0.22, w: 0.22, max: 14 }
  };
  function buildShore(dm, R, seed, kind) {
    var NS = 48, k = SHORE[kind] || SHORE.green, wS = Math.min(k.max, k.w * R), i, j, b;
    // (écart au contour en mètres, couleur, alpha, bruit)
    var bands = [[[-1.5, k.col, k.a, 0], [0.25 * wS, k.col, k.a * 0.8, 0], [wS, k.col, 0, 0]],
                 [[-1.2, FOAM, 0, 2], [0.1, FOAM, 0.95, 2], [1.3, FOAM, 0.70, 2], [4.0, FOAM, 0, 2]]];
    function pt(a, q) { var r = islandR(R, seed, a) + q[0]; return [[r * Math.cos(a), r * Math.sin(a)], q[3], q[1], q[2]]; }
    for (b = 0; b < bands.length; b++) for (j = 0; j < bands[b].length - 1; j++) for (i = 0; i < NS; i++) {
      var a0 = i / NS * 2 * Math.PI, a1 = (i + 1) / NS * 2 * Math.PI, A = bands[b][j], B = bands[b][j + 1];
      dm.quad(pt(a0, A), pt(a1, A), pt(a1, B), pt(a0, B));
    }
  }
  function buildPalm(mb, x, y, z, h, seed) {
    var az = seed * 6.283, lean = 0.25 + 0.35 * hash(seed * 3.3), dx = Math.cos(az) * lean, dz = Math.sin(az) * lean;
    var trunk = [0.46, 0.36, 0.24], leaf = [0.20, 0.50, 0.22], leaf2 = [0.28, 0.58, 0.24], i;
    var p0 = [x, y - 0.3, z], p1 = [x + dx * h * 0.25, y + h * 0.5, z + dz * h * 0.25], p2 = [x + dx * h * 0.75, y + h, z + dz * h * 0.75];
    mb.tube(p0, p1, 0.20, 0.15, trunk, 6); mb.tube(p1, p2, 0.15, 0.11, trunk, 6);
    for (i = 0; i < 8; i++) {
      var a = i / 8 * 6.283 + seed * 2, d = [Math.cos(a), 0, Math.sin(a)], s = [-d[2], 0, d[0]], L = 2.3 + 0.9 * hash(seed + i);
      var m = [p2[0] + d[0] * L * 0.5, p2[1] + 0.45, p2[2] + d[2] * L * 0.5], e = [p2[0] + d[0] * L, p2[1] - 0.75, p2[2] + d[2] * L];
      var c = i % 2 ? leaf : leaf2;
      mb.tri(p2, mad(m, s, 0.42), mad(m, s, -0.42), c); mb.tri(mad(m, s, 0.42), e, mad(m, s, -0.42), c);
    }
  }
  function buildLighthouse(mb, y, h) {
    var white = [0.95, 0.95, 0.92], red = [0.82, 0.16, 0.14], dark = [0.14, 0.15, 0.17], glass = [1.0, 0.96, 0.70], i, nb = 5;
    for (i = 0; i < nb; i++) {
      var y0 = y + h * i / nb, y1 = y + h * (i + 1) / nb, r0 = lerp(3.3, 2.1, i / nb), r1 = lerp(3.3, 2.1, (i + 1) / nb);
      mb.tube([0, y0, 0], [0, y1, 0], r0, r1, i % 2 ? red : white, 14);
    }
    mb.tube([0, y + h, 0], [0, y + h + 0.5, 0], 3.0, 3.0, dark, 14); mb.disc([0, y + h + 0.5, 0], 3.0, dark, 14);
    mb.tube([0, y + h + 0.5, 0], [0, y + h + 3.0, 0], 1.6, 1.6, glass, 12);
    mb.tube([0, y + h + 3.0, 0], [0, y + h + 4.8, 0], 2.0, 0.05, red, 12);
    mb.box([-1.0, y, 3.0], [1.0, y + 2.4, 3.6], dark);
  }
  // jetée sur pilotis, le long de l'axe (dx, dz), depuis l'origine locale
  function buildPier(mb, L, dx, dz) {
    var wood = [0.50, 0.40, 0.28], wood2 = [0.36, 0.29, 0.21], px = -dz, pz = dx, W = 2.2, t, i;
    function P(al, lat, y) { return [dx * al + px * lat, y, dz * al + pz * lat]; }
    for (i = 0; i < Math.round(L / 3); i++) {
      t = i * 3;
      mb.quad(P(t, -W, 1.75), P(t, W, 1.75), P(t + 2.9, W, 1.75), P(t + 2.9, -W, 1.75), i % 2 ? wood : wood2);
      mb.quad(P(t, -W, 1.45), P(t + 2.9, -W, 1.45), P(t + 2.9, -W, 1.75), P(t, -W, 1.75), wood2);
      mb.quad(P(t, W, 1.45), P(t, W, 1.75), P(t + 2.9, W, 1.75), P(t + 2.9, W, 1.45), wood2);
    }
    for (t = 2; t <= L; t += 6) {
      mb.tube(P(t, -W + 0.2, -2.5), P(t, -W + 0.2, 2.4), 0.20, 0.20, wood2, 6);
      mb.tube(P(t, W - 0.2, -2.5), P(t, W - 0.2, 2.4), 0.20, 0.20, wood2, 6);
    }
    mb.obox(P, L - 4.4, L - 1.0, -1.5, 1.5, 1.75, 4.0, [0.86, 0.84, 0.78]);         // cabane du bout de jetée
    mb.tube(P(L - 2.7, 0, 4.0), P(L - 2.7, 0, 5.3), 2.5, 0.1, [0.62, 0.20, 0.16], 4);
  }
  function buildBoat(mb, L, dx, dz, sail, hullCol) {
    var px = -dz, pz = dx, B = L * 0.17, hull = hullCol || [0.94, 0.94, 0.92], stripe = [0.10, 0.20, 0.36], deck = [0.80, 0.74, 0.62], i, N = 6;
    function P(al, lat, y) { return [dx * al + px * lat, y, dz * al + pz * lat]; }
    var st = [];
    for (i = 0; i <= N; i++) { var u = -0.5 + i / N; st.push({ x: u * L, hw: B * Math.pow(Math.max(0.03, 1 - Math.pow(Math.abs(u * 2), 2.2) * (u > 0 ? 1 : 0.35)), 0.6) }); }
    for (i = 0; i < N; i++) {
      var a = st[i], b = st[i + 1];
      [1, -1].forEach(function (sg) {
        mb.quad(P(a.x, sg * a.hw * 0.55, -0.5), P(b.x, sg * b.hw * 0.55, -0.5), P(b.x, sg * b.hw, 0.55), P(a.x, sg * a.hw, 0.55), stripe);
        mb.quad(P(a.x, sg * a.hw, 0.55), P(b.x, sg * b.hw, 0.55), P(b.x, sg * b.hw, 1.05), P(a.x, sg * a.hw, 1.05), hull);
      });
      mb.quad(P(a.x, -a.hw, 1.05), P(a.x, a.hw, 1.05), P(b.x, b.hw, 1.05), P(b.x, -b.hw, 1.05), deck);
    }
    mb.quad(P(st[0].x, -st[0].hw, -0.5), P(st[0].x, st[0].hw, -0.5), P(st[0].x, st[0].hw, 1.05), P(st[0].x, -st[0].hw, 1.05), hull);
    mb.obox(P, -L * 0.12, L * 0.16, -B * 0.55, B * 0.55, 1.05, 1.75, [0.97, 0.97, 0.96]);
    if (sail) {
      mb.tube(P(L * 0.08, 0, 1.05), P(L * 0.08, 0, 1.05 + L * 1.25), 0.07, 0.05, [0.80, 0.80, 0.82], 6);
      mb.tube(P(L * 0.08, 0, 2.3), P(-L * 0.36, 0, 2.4), 0.06, 0.06, [0.80, 0.80, 0.82], 6);
      mb.tube(P(L * 0.08, 0, 2.45), P(-L * 0.34, 0, 2.55), 0.16, 0.16, [0.16, 0.30, 0.50], 6);
    } else {
      mb.tube(P(L * 0.05, 0, 1.75), P(L * 0.05, 0, 4.2), 0.05, 0.04, [0.3, 0.3, 0.32], 5);
      mb.obox(P, -L * 0.44, -L * 0.32, -0.5, 0.5, 1.05, 1.6, [0.85, 0.45, 0.12]);
    }
  }
  var BEACON = { red: [0.86, 0.14, 0.12], green: [0.10, 0.60, 0.28], yellow: [0.96, 0.82, 0.10], black: [0.10, 0.10, 0.11] };
  function buildBeacon(mb, col, tall) {
    var c = BEACON[col] || BEACON.red, h = tall || 3.4;
    if (col === 'yellow') {                               // marque cardinale : jaune et noire
      mb.tube([0, -1.2, 0], [0, h * 0.5, 0], 0.42, 0.36, BEACON.yellow, 10); mb.tube([0, h * 0.5, 0], [0, h, 0], 0.36, 0.30, BEACON.black, 10);
      mb.tube([0, h, 0], [0, h + 0.3, 0], 0.05, 0.05, BEACON.black, 5);
      mb.tube([0, h + 0.3, 0], [0, h + 0.95, 0], 0.36, 0.02, BEACON.black, 8); mb.tube([0, h + 1.05, 0], [0, h + 1.7, 0], 0.36, 0.02, BEACON.black, 8);
    } else {
      mb.tube([0, -1.2, 0], [0, h, 0], 0.40, 0.30, c, 10);
      mb.tube([0, h, 0], [0, h + 0.35, 0], 0.05, 0.05, BEACON.black, 5);
      if (col === 'green') mb.tube([0, h + 0.35, 0], [0, h + 1.15, 0], 0.40, 0.02, c, 8);
      else mb.tube([0, h + 0.35, 0], [0, h + 1.05, 0], 0.36, 0.36, c, 8);
    }
  }
  // tourelle maçonnée sur un rocher
  function buildTower(mb, y, h) {
    var w = [0.93, 0.93, 0.90], g = [0.12, 0.52, 0.30], k = [0.12, 0.13, 0.14];
    mb.tube([0, y, 0], [0, y + h * 0.5, 0], 2.4, 2.0, w, 12); mb.tube([0, y + h * 0.5, 0], [0, y + h, 0], 2.0, 1.7, g, 12);
    mb.disc([0, y + h, 0], 2.1, k, 12); mb.tube([0, y + h, 0], [0, y + h + 0.3, 0], 2.1, 2.1, k, 12);
    mb.tube([0, y + h + 0.3, 0], [0, y + h + 1.9, 0], 0.9, 0.9, [1.0, 0.96, 0.70], 10);
    mb.tube([0, y + h + 1.9, 0], [0, y + h + 3.0, 0], 1.2, 0.05, g, 10);
  }

  // ------------------------------------------------------------------
  // Le hameau d'Anse-au-Vent, sur la pointe du phare de la baie (plan et relief : js/village.js)
  // ------------------------------------------------------------------
  var PIERRE = [0.60, 0.58, 0.55], DALLE = [0.80, 0.77, 0.70], CHEMIN = [0.76, 0.70, 0.56], BETON = [0.72, 0.72, 0.70];
  // maison : P(le long de la façade, vers l'arrière, hauteur au-dessus du seuil) ; o.gable : pignon en façade (hangar à bateaux)
  function buildHouse(mb, P, w, d, h, o) {
    o = o || {};
    var wall = o.wall || [0.93, 0.92, 0.88], roof = o.roof || [0.34, 0.20, 0.18], trim = o.trim || [0.97, 0.97, 0.95], dark = [0.09, 0.11, 0.14], glass = [0.20, 0.30, 0.38];
    var ov = 0.4, e = -0.07, i, rh, sl;
    mb.obox(P, -w / 2 - 0.08, w / 2 + 0.08, -0.08, d + 0.08, -3.2, 0.32, PIERRE);            // soubassement de pierre
    mb.obox(P, -w / 2, w / 2, 0, d, 0.32, h, wall);
    if (o.gable) {
      rh = o.rh === undefined ? 0.36 * w : o.rh; sl = rh / (w / 2);
      mb.tri(P(-w / 2, 0, h), P(w / 2, 0, h), P(0, 0, h + rh), wall);
      mb.tri(P(w / 2, d, h), P(-w / 2, d, h), P(0, d, h + rh), wall);
      mb.quad(P(-w / 2 - ov, -ov, h - ov * sl), P(-w / 2 - ov, d + ov, h - ov * sl), P(0, d + ov, h + rh), P(0, -ov, h + rh), roof);
      mb.quad(P(w / 2 + ov, d + ov, h - ov * sl), P(w / 2 + ov, -ov, h - ov * sl), P(0, -ov, h + rh), P(0, d + ov, h + rh), roof);
    } else {
      rh = o.rh === undefined ? 0.40 * d : o.rh; sl = rh / (d / 2);
      mb.tri(P(-w / 2, 0, h), P(-w / 2, d, h), P(-w / 2, d / 2, h + rh), wall);
      mb.tri(P(w / 2, d, h), P(w / 2, 0, h), P(w / 2, d / 2, h + rh), wall);
      mb.quad(P(-w / 2 - ov, -ov, h - ov * sl), P(w / 2 + ov, -ov, h - ov * sl), P(w / 2 + ov, d / 2, h + rh), P(-w / 2 - ov, d / 2, h + rh), roof);
      mb.quad(P(w / 2 + ov, d + ov, h - ov * sl), P(-w / 2 - ov, d + ov, h - ov * sl), P(-w / 2 - ov, d / 2, h + rh), P(w / 2 + ov, d / 2, h + rh), roof);
      if (o.chimney !== false) mb.obox(P, w * 0.22, w * 0.22 + 0.7, d * 0.5 - 0.35, d * 0.5 + 0.35, h + rh - 0.7, h + rh + 0.8, [0.62, 0.36, 0.30]);
    }
    var n = o.win === undefined ? Math.max(2, Math.floor(w / 2.4)) : o.win, door = o.door === undefined ? Math.floor(n / 2) : o.door;
    for (i = 0; i < n; i++) {
      var cx = -w / 2 + w * (i + 0.5) / n;
      if (i === door) {
        var dw = o.doorW || 0.55, dh = o.doorH || 2.1;
        mb.quad(P(cx - dw - 0.14, e, 0), P(cx + dw + 0.14, e, 0), P(cx + dw + 0.14, e, dh + 0.14), P(cx - dw - 0.14, e, dh + 0.14), trim);
        mb.quad(P(cx - dw, 1.6 * e, 0), P(cx + dw, 1.6 * e, 0), P(cx + dw, 1.6 * e, dh), P(cx - dw, 1.6 * e, dh), o.doorCol || dark);
        mb.obox(P, cx - dw - 0.3, cx + dw + 0.3, -0.75, -0.08, -0.6, 0.02, PIERRE);                   // seuil
      } else {
        mb.quad(P(cx - 0.62, e, 1.05), P(cx + 0.62, e, 1.05), P(cx + 0.62, e, 2.35), P(cx - 0.62, e, 2.35), trim);
        mb.quad(P(cx - 0.50, 1.6 * e, 1.17), P(cx + 0.50, 1.6 * e, 1.17), P(cx + 0.50, 1.6 * e, 2.23), P(cx - 0.50, 1.6 * e, 2.23), glass);
        if (o.volets) { mb.quad(P(cx - 1.02, e, 1.10), P(cx - 0.66, e, 1.10), P(cx - 0.66, e, 2.30), P(cx - 1.02, e, 2.30), o.volets); mb.quad(P(cx + 0.66, e, 1.10), P(cx + 1.02, e, 1.10), P(cx + 1.02, e, 2.30), P(cx + 0.66, e, 2.30), o.volets); }
      }
    }
    if (o.sign) {                                          // enseigne : bandeau et une petite wing stylisée
      var sy = o.signY || (h + 0.25), sw = o.signW || 3.2, s3 = 2.2 * e, s4 = 2.8 * e, k, wc = [0.10, 0.62, 0.66];
      mb.quad(P(-sw, s3, sy), P(sw, s3, sy), P(sw, s3, sy + 1.1), P(-sw, s3, sy + 1.1), o.sign);
      for (k = 0; k < 6; k++) {
        var t0 = Math.PI * (0.12 + 0.76 * k / 6), t1 = Math.PI * (0.12 + 0.76 * (k + 1) / 6);
        mb.quad(P(-1.5 * Math.cos(t0), s4, sy + 0.18 + 0.75 * Math.sin(t0)), P(-1.5 * Math.cos(t1), s4, sy + 0.18 + 0.75 * Math.sin(t1)),
                P(-1.05 * Math.cos(t1), s4, sy + 0.18 + 0.38 * Math.sin(t1)), P(-1.05 * Math.cos(t0), s4, sy + 0.18 + 0.38 * Math.sin(t0)), wc);
      }
    }
  }
  // Les gens du port : couleurs et accessoires (les mêmes que leurs portraits, js/recit.js)
  var GENS = {
    odile:   { top: [0.22, 0.38, 0.56], legs: [0.16, 0.18, 0.24], hair: [0.80, 0.80, 0.82], bun: true, apron: [0.82, 0.62, 0.28], armR: 'hip', armL: 'wave' },
    nour:    { top: [0.10, 0.62, 0.66], legs: [0.08, 0.09, 0.12], hair: [0.10, 0.08, 0.07], tail: true, skin: [0.72, 0.52, 0.38], armR: 'point' },
    basile:  { top: [0.95, 0.80, 0.12], legs: [0.16, 0.20, 0.30], hair: [0.86, 0.86, 0.86], hat: 'cap', hatCol: [0.12, 0.18, 0.32], beard: [0.93, 0.93, 0.91], armL: 'hip' },
    ines:    { top: [0.88, 0.22, 0.20], legs: [0.10, 0.10, 0.13], hair: [0.12, 0.09, 0.08], tail: true, skin: [0.80, 0.60, 0.46], armR: 'hold' },
    gaspard: { top: [0.12, 0.18, 0.34], legs: [0.93, 0.93, 0.90], hair: [0.50, 0.50, 0.52], hat: 'captain', armR: 'wave', skin: [0.62, 0.44, 0.32] }
  };
  // personnage debout, pieds à l'origine, tourné vers +x
  function buildPerson(mb, o) {
    function Q(f, s, y) { return [f, y, s]; }
    var skin = o.skin || [0.86, 0.66, 0.52], top = o.top || [0.20, 0.35, 0.55], legs = o.legs || [0.12, 0.14, 0.20], hair = o.hair || [0.20, 0.15, 0.10], shoe = [0.08, 0.08, 0.09];
    [-1, 1].forEach(function (sg) {
      mb.tube(Q(0, sg * 0.10, 0.92), Q(0, sg * 0.11, 0.50), 0.090, 0.072, legs, 7); mb.tube(Q(0, sg * 0.11, 0.50), Q(0.01, sg * 0.11, 0.07), 0.072, 0.058, legs, 7);
      mb.tube(Q(-0.06, sg * 0.11, 0.04), Q(0.17, sg * 0.11, 0.04), 0.055, 0.050, shoe, 6);
    });
    mb.sphere(Q(0, 0, 0.94), 0.155, legs, 8, 6);
    mb.tube(Q(0, 0, 0.94), Q(0.01, 0, 1.22), 0.150, 0.168, top, 9); mb.tube(Q(0.01, 0, 1.22), Q(0, 0, 1.46), 0.168, 0.150, top, 9);
    mb.sphere(Q(0, 0, 1.46), 0.150, top, 8, 6);
    function arm(sg, pose) {
      var sh = Q(0, sg * 0.21, 1.44), el, ha;
      if (pose === 'wave') { el = Q(0.05, sg * 0.36, 1.52); ha = Q(0.10, sg * 0.43, 1.84); }
      else if (pose === 'hip') { el = Q(-0.07, sg * 0.36, 1.20); ha = Q(0.07, sg * 0.20, 1.00); }
      else if (pose === 'point') { el = Q(0.22, sg * 0.25, 1.36); ha = Q(0.50, sg * 0.24, 1.42); }
      else if (pose === 'hold') { el = Q(0.10, sg * 0.26, 1.18); ha = Q(0.30, sg * 0.14, 1.24); }
      else { el = Q(0.0, sg * 0.26, 1.16); ha = Q(0.05, sg * 0.25, 0.90); }
      mb.sphere(sh, 0.07, top, 6, 5);
      mb.tube(sh, el, 0.058, 0.050, top, 6); mb.tube(el, ha, 0.050, 0.042, top, 6); mb.sphere(ha, 0.052, skin, 6, 5);
    }
    arm(-1, o.armL); arm(1, o.armR);
    if (o.apron) mb.quad(Q(0.185, -0.13, 1.37), Q(0.185, 0.13, 1.37), Q(0.185, 0.17, 0.70), Q(0.185, -0.17, 0.70), o.apron);
    mb.tube(Q(0, 0, 1.50), Q(0.01, 0, 1.60), 0.055, 0.050, skin, 6);
    mb.sphere(Q(0.01, 0, 1.69), 0.115, skin, 10, 8);
    if (o.hat) {
      var cap = o.hat === 'captain', hc = cap ? [0.96, 0.96, 0.94] : (o.hatCol || [0.12, 0.18, 0.32]);
      mb.sphere(Q(-0.02, 0, 1.70), 0.117, hair, 9, 7);
      mb.tube(Q(0.0, 0, 1.745), Q(0.0, 0, 1.775), 0.124, 0.124, cap ? [0.10, 0.12, 0.20] : hc, 10);
      mb.tube(Q(0.0, 0, 1.775), Q(0.0, 0, 1.835), cap ? 0.140 : 0.122, cap ? 0.150 : 0.100, hc, 10);
      mb.disc(Q(0.0, 0, 1.835), cap ? 0.150 : 0.100, hc, 10);
      mb.quad(Q(0.09, -0.10, 1.752), Q(0.09, 0.10, 1.752), Q(0.23, 0.075, 1.730), Q(0.23, -0.075, 1.730), [0.08, 0.09, 0.12]);
    } else {
      mb.sphere(Q(-0.025, 0, 1.715), 0.119, hair, 10, 8);
      if (o.bun) mb.sphere(Q(-0.13, 0, 1.78), 0.058, hair, 7, 6);
      if (o.tail) mb.tube(Q(-0.11, 0, 1.76), Q(-0.19, 0, 1.48), 0.045, 0.018, hair, 6);
    }
    if (o.beard) mb.sphere(Q(0.065, 0, 1.615), 0.068, o.beard, 7, 6);
  }
  // wing posée au sol, dos à terre, bord d'attaque vers ang (radians, sens de atan2(z, x))
  function buildWingProp(mb, pos, ang, span, c1, c2) {
    var fx = Math.cos(ang), fz = Math.sin(ang), sx = -fz, sz = fx, N = 8, i, le = [], te = [];
    function Q(f, s, y) { return [pos[0] + fx * f + sx * s, pos[1] + y, pos[2] + fz * f + sz * s]; }
    for (i = 0; i <= N; i++) {
      var u = -1 + 2 * i / N, s = u * span / 2 * (1 - 0.08 * u * u), up = 0.20 + 0.62 * u * u, back = 0.70 * u * u, ch = 1.40 * (1 - 0.70 * u * u);
      le.push(Q(-back, s, up)); te.push(Q(-back - ch, s * 0.94, 0.10 + 0.30 * u * u));
    }
    for (i = 0; i < N; i++) {
      mb.tube(le[i], le[i + 1], 0.17 - 0.10 * Math.abs(-1 + 2 * i / N), 0.17 - 0.10 * Math.abs(-1 + 2 * (i + 1) / N), c1, 8);
      mb.quad(le[i], le[i + 1], te[i + 1], te[i], (i === 3 || i === 4) ? c1 : c2);
    }
    mb.tube(le[N / 2], te[N / 2], 0.10, 0.05, c1, 6);
  }
  // planche posée debout contre un mur : pied en pos, inclinée vers ang
  function buildBoardProp(mb, pos, ang, L, W, col, lean) {
    var fx = Math.cos(ang), fz = Math.sin(ang), sx = -fz, sz = fx, t = lean === undefined ? 0.22 : lean, ct = Math.cos(t), st = Math.sin(t);
    function P(al, lat, y) { return [pos[0] + sx * lat + fx * (st * al + ct * y), pos[1] + ct * al - st * y, pos[2] + sz * lat + fz * (st * al + ct * y)]; }
    mb.obox(P, 0.10, L - 0.12, -W / 2, W / 2, 0, 0.11, col);
    mb.obox(P, 0, 0.10, -W * 0.36, W * 0.36, 0.01, 0.10, col); mb.obox(P, L - 0.12, L, -W * 0.30, W * 0.30, 0.01, 0.10, col);
    mb.obox(P, 0.30, L * 0.62, -W * 0.20, W * 0.20, 0.11, 0.118, [0.16, 0.17, 0.19]);
  }
  // ruban posé sur le sol le long d'une suite de points (chemins)
  function buildRuban(mb, pl, pts, demi, col) {
    var i, k, a, b, L, n, prev = null;
    for (i = 0; i < pts.length - 1; i++) {
      a = pts[i]; b = pts[i + 1]; L = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])); n = Math.max(1, Math.round(L / 1.1));
      var ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, px = -uz * demi, pz = ux * demi;
      for (k = (i === 0 ? 0 : 1); k <= n; k++) {
        var x = a[0] + (b[0] - a[0]) * k / n, z = a[1] + (b[1] - a[1]) * k / n;
        var g = [x + px, pl.gy(x + px, z + pz) + 0.05, z + pz], d = [x - px, pl.gy(x - px, z - pz) + 0.05, z - pz];
        if (prev) mb.quad(prev[0], prev[1], d, g, col);
        prev = [g, d];
      }
    }
  }
  function buildVillage(mb, pl, wdir) {
    var H = pl.hangar.rep, E = pl.ecole.rep, C = pl.club.rep, k, wa = wdir + Math.PI;
    function auSol(p, dy) { return [p[0], pl.gy(p[0], p[2]) + (dy || 0), p[2]]; }
    pl.chemins.forEach(function (c) { buildRuban(mb, pl, c.pts, c.demi, CHEMIN); });
    pl.maisons.forEach(function (m, i) { buildHouse(mb, m.rep.P, m.w, m.d, m.h, { wall: m.mur, roof: m.toit, volets: i % 3 === 0 ? [0.20, 0.36, 0.52] : (i % 3 === 1 ? [0.30, 0.48, 0.34] : null) }); });
    // Le Hangar d'Odile : hangar à bateaux rouge, pignon et grande porte vers la mer, parvis dallé
    buildHouse(mb, H.P, 12.0, 10.0, 4.2, { gable: true, wall: [0.66, 0.20, 0.16], roof: [0.24, 0.26, 0.30], win: 3, door: 1, doorW: 2.3, doorH: 3.3, doorCol: [0.07, 0.08, 0.10], sign: [0.97, 0.84, 0.30], signY: 4.35 });
    var q = pl.quai, yq = q.y - H.g;
    mb.obox(H.P, q.boite.a0, q.boite.a1, q.boite.l0, q.boite.l1, -3.2, yq, DALLE);
    mb.obox(H.P, q.boite.a0 - 0.25, q.boite.a1 + 0.25, q.boite.l0 - 0.25, q.boite.l0 + 0.05, -3.2, yq + 0.02, PIERRE);     // bordure côté mer
    var cols = [[0.96, 0.96, 0.94], [0.98, 0.55, 0.12], [0.20, 0.66, 0.80], [0.94, 0.86, 0.30], [0.86, 0.26, 0.24]];
    for (k = 0; k < 5; k++) buildBoardProp(mb, H.P(-5.6 + k * 0.55 + (k > 2 ? 9.3 : 0), -0.42, yq), H.face + Math.PI, 1.45 + 0.12 * (k % 3), 0.56 + 0.04 * (k % 2), cols[k], 0.20);
    buildWingProp(mb, H.P(-5.4, -3.2, yq), wa, 3.3, [0.10, 0.62, 0.66], [0.97, 0.62, 0.12]);
    buildWingProp(mb, H.P(6.6, -3.4, yq), wa, 3.0, [0.90, 0.25, 0.30], [0.97, 0.94, 0.90]);
    buildWingProp(mb, auSol(H.P(-10.4, 2.4, 0), 0.02), wa, 2.7, [0.96, 0.82, 0.16], [0.16, 0.30, 0.52]);
    [[-7.0, -1.2, 0.9], [-7.1, -2.2, 0.7], [7.4, -0.9, 0.8]].forEach(function (c) { mb.obox(H.P, c[0] - 0.45, c[0] + 0.45, c[1] - 0.45, c[1] + 0.45, yq, yq + c[2], [0.55, 0.42, 0.26]); });   // caisses
    // école de wing de Nour : cabane turquoise, wings et planches sur l'herbe
    buildHouse(mb, E.P, 5.0, 4.0, 2.6, { wall: [0.22, 0.68, 0.72], roof: [0.95, 0.94, 0.90], win: 2, door: 0, chimney: false, rh: 1.0 });
    buildWingProp(mb, auSol(E.P(4.6, -1.2, 0), 0.02), wa, 3.4, [0.97, 0.94, 0.90], [0.10, 0.62, 0.66]);
    buildWingProp(mb, auSol(E.P(-4.6, -1.6, 0), 0.02), wa, 3.4, [0.97, 0.94, 0.90], [0.98, 0.55, 0.12]);
    for (k = 0; k < 3; k++) buildBoardProp(mb, E.P(1.3 + k * 0.6, -0.42, 0), E.face + Math.PI, 1.75, 0.70, [0.96, 0.96, 0.94], 0.20);
    // club nautique de Gaspard : maison blanche à volets bleus, mât de pavillon et pavois
    buildHouse(mb, C.P, 8.5, 6.0, 3.2, { wall: [0.96, 0.96, 0.94], roof: [0.16, 0.30, 0.52], trim: [0.16, 0.30, 0.52], win: 4, door: 1, volets: [0.16, 0.30, 0.52] });
    var fp = auSol(pl.mat, 0), ft = [fp[0], fp[1] + 9.0, fp[2]], fe = auSol(C.P(-4.5, -4.2, 0), 0.3);
    var fl = [[0.90, 0.20, 0.18], [0.97, 0.90, 0.20], [0.16, 0.36, 0.70], [0.96, 0.96, 0.94], [0.15, 0.62, 0.36]];
    mb.tube([fp[0], fp[1] - 1, fp[2]], ft, 0.07, 0.045, [0.95, 0.95, 0.93], 6);
    for (k = 1; k < 12; k++) {
      var q0 = lerp3(ft, fe, k / 12.5), q1 = lerp3(ft, fe, (k + 0.55) / 12.5);
      mb.tri(q0, q1, [(q0[0] + q1[0]) / 2, (q0[1] + q1[1]) / 2 - 0.55, (q0[2] + q1[2]) / 2], fl[k % 5]);
    }
    var dwx = Math.cos(wa), dwz = Math.sin(wa);                                      // pavillon du club dans le lit du vent
    mb.quad([ft[0], ft[1] - 0.15, ft[2]], [ft[0] - dwx * 1.5, ft[1] - 0.25, ft[2] - dwz * 1.5], [ft[0] - dwx * 1.5, ft[1] - 1.05, ft[2] - dwz * 1.5], [ft[0], ft[1] - 1.05, ft[2]], [0.16, 0.30, 0.52]);
    // la jetée se prolonge jusqu'à la terre
    if (pl.jetee) {
      var J = pl.jetee.rep, t, bois = [0.50, 0.40, 0.28], bois2 = [0.36, 0.29, 0.21], W = pl.jetee.demi;
      for (t = pl.jetee.terre; t < -0.01; t += 1.0) {
        var t1 = Math.min(0, t + 0.96), c = Math.round(t) % 2 ? bois : bois2;
        mb.quad(J.P(t, -W, 1.75), J.P(t, W, 1.75), J.P(t1, W, 1.75), J.P(t1, -W, 1.75), c);
      }
      mb.quad(J.P(pl.jetee.terre, -W, 1.0), J.P(0, -W, 1.0), J.P(0, -W, 1.75), J.P(pl.jetee.terre, -W, 1.75), bois2);
      mb.quad(J.P(pl.jetee.terre, W, 1.0), J.P(pl.jetee.terre, W, 1.75), J.P(0, W, 1.75), J.P(0, W, 1.0), bois2);
    }
    // cale de mise à l'eau
    var cl = pl.cale, cr = cl.boite.rep, L = cl.boite.a1, d2 = cl.demi;
    function cP(al, lat, dy) { var p = cr.P(al, lat, 0); return [p[0], cl.y0 + (cl.y1 - cl.y0) * al / L + (dy || 0), p[2]]; }
    mb.quad(cP(0, -d2), cP(0, d2), cP(L, d2), cP(L, -d2), BETON);
    mb.quad(cP(0, -d2), cP(L, -d2), cP(L, -d2, -1.2), cP(0, -d2, -1.6), PIERRE); mb.quad(cP(0, d2), cP(0, d2, -1.6), cP(L, d2, -1.2), cP(L, d2), PIERRE);
    for (k = 1; k < 9; k++) mb.quad(cP(L * k / 9, -d2, 0.012), cP(L * k / 9, d2, 0.012), cP(L * k / 9 + 0.10, d2, 0.012), cP(L * k / 9 + 0.10, -d2, 0.012), [0.60, 0.60, 0.58]);
  }
  // ------------------------------------------------------------------
  // Marques des défis : bouées gonflables, cible et lignes posées sur l'eau
  // ------------------------------------------------------------------
  var MARKCOL = { orange: [0.98, 0.42, 0.06], jaune: [0.99, 0.86, 0.10], rouge: [0.90, 0.14, 0.12], vert: [0.15, 0.70, 0.35], blanc: [0.96, 0.96, 0.94], bleu: [0.14, 0.42, 0.86] };
  function buildMark(mb, o, wdir) {
    var c = MARKCOL[o.col] || MARKCOL.orange, r = o.r || 0.8, h = o.h || 2.2, w = [0.97, 0.97, 0.95], i;
    if (o.forme === 'pyramide') {
      var b3 = [], ap = [0, h * 1.25, 0];
      for (i = 0; i < 3; i++) b3.push([r * 1.7 * Math.cos(i * 2.094 + 0.5), -0.5, r * 1.7 * Math.sin(i * 2.094 + 0.5)]);
      for (i = 0; i < 3; i++) {
        var p0 = b3[i], p1 = b3[(i + 1) % 3], m0 = lerp3(p0, ap, 0.45), m1 = lerp3(p1, ap, 0.45), n0 = lerp3(p0, ap, 0.62), n1 = lerp3(p1, ap, 0.62);
        mb.quad(p0, p1, m1, m0, c); mb.quad(m0, m1, n1, n0, w); mb.tri(n0, n1, ap, c);
      }
    } else {
      mb.tube([0, -0.7, 0], [0, h * 0.42, 0], r, r, c, 14); mb.tube([0, h * 0.42, 0], [0, h * 0.62, 0], r, r, w, 14);
      mb.tube([0, h * 0.62, 0], [0, h, 0], r, r * 0.9, c, 14); mb.tube([0, h, 0], [0, h + r * 0.45, 0], r * 0.9, r * 0.35, c, 14); mb.disc([0, h + r * 0.45, 0], r * 0.35, c, 10);
    }
    if (o.fanion) {
      var top = o.forme === 'pyramide' ? h * 1.25 : h + r * 0.45, fh = o.mat || 1.8, dx = -Math.sin(wdir), dz = Math.cos(wdir), fc = MARKCOL[o.fanion] || MARKCOL.rouge;
      mb.tube([0, top - 0.1, 0], [0, top + fh, 0], 0.035, 0.028, [0.14, 0.14, 0.15], 5);
      mb.tri([0, top + fh, 0], [dx * 0.95, top + fh - 0.28, dz * 0.95], [0, top + fh - 0.56, 0], fc);
    }
  }
  function decalRing(dm, c, r0, r1, col, a, sides) {
    for (var i = 0; i < sides; i++) {
      var t0 = i / sides * 2 * Math.PI, t1 = (i + 1) / sides * 2 * Math.PI;
      dm.quad([[c[0] + r0 * Math.cos(t0), c[1] + r0 * Math.sin(t0)], 0, col, a], [[c[0] + r1 * Math.cos(t0), c[1] + r1 * Math.sin(t0)], 0, col, a],
              [[c[0] + r1 * Math.cos(t1), c[1] + r1 * Math.sin(t1)], 0, col, a], [[c[0] + r0 * Math.cos(t1), c[1] + r0 * Math.sin(t1)], 0, col, a]);
    }
  }
  // cercle pointillé autour d'une bouée de parcours : la zone où elle compte. Jaune et épais pour la prochaine bouée,
  // vert pour celles qui sont passées, blanc discret pour celles qui viennent après (version 5.1)
  function decalZone(dm, r, etat) {
    var col = etat === 'fait' ? [0.36, 0.92, 0.56] : (etat === 'prochain' ? [1.0, 0.82, 0.28] : [0.96, 0.96, 0.94]);
    var al = etat === 'prochain' ? 0.88 : (etat === 'fait' ? 0.60 : 0.36), ep = etat === 'prochain' ? 1.1 : 0.6, n = 40, i, t0, t1;
    for (i = 0; i < n; i++) {
      t0 = (i + 0.18) / n * 2 * Math.PI; t1 = (i + 0.82) / n * 2 * Math.PI;
      dm.quad([[(r - ep) * Math.cos(t0), (r - ep) * Math.sin(t0)], 0, col, al], [[r * Math.cos(t0), r * Math.sin(t0)], 0, col, al],
              [[r * Math.cos(t1), r * Math.sin(t1)], 0, col, al], [[(r - ep) * Math.cos(t1), (r - ep) * Math.sin(t1)], 0, col, al]);
    }
  }
  function decalBand(dm, a, b, wd, col, al) {
    var dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz), px = -dz / l * wd, pz = dx / l * wd;
    dm.quad([[a[0] + px, a[1] + pz], 0, col, al], [[a[0] - px, a[1] - pz], 0, col, al], [[b[0] - px, b[1] - pz], 0, col, al], [[b[0] + px, b[1] + pz], 0, col, al]);
  }

  // ---------------- texture procédurale ----------------
  // Une seule texture répétable, calculée au démarrage (aucun fichier à charger) :
  // R, V = pentes d'un champ de vaguelettes (l'axe u est le lit du vent), B = sa hauteur, A = bruit fractal (nuages, écume).
  function buildNoise(N) {
    var d = new Uint8Array(N * N * 4), cosT = new Float32Array(N), sinT = new Float32Array(N), i, j, k, m, o;
    for (i = 0; i < N; i++) { cosT[i] = Math.cos(2 * Math.PI * i / N); sinT[i] = Math.sin(2 * Math.PI * i / N); }
    var seed = 7;
    function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
    // ondes de nombres d'onde entiers (donc répétables), directions resserrées autour de l'axe u
    var W = [], NWV = 34;
    while (W.length < NWV) {
      var kk = 2 + 22 * Math.pow(rnd(), 1.5), th = (rnd() + rnd() + rnd() - 1.5) * 1.25;
      var ku = Math.round(kk * Math.cos(th)), kv = Math.round(kk * Math.sin(th));
      if (ku === 0 && kv === 0) continue;
      var ph = rnd() * 2 * Math.PI;
      W.push({ ku: ku, kv: kv, a: Math.pow(ku * ku + kv * kv, -0.675), c: Math.cos(ph), s: Math.sin(ph) });
    }
    var H = new Float32Array(N * N), SU = new Float32Array(N * N), SV = new Float32Array(N * N), hm = 1e-9, sm = 0;
    for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
      var h = 0, su = 0, sv = 0;
      for (k = 0; k < NWV; k++) {
        var w = W[k]; m = ((w.ku * i + w.kv * j) % N + N) % N;
        var co = cosT[m] * w.c - sinT[m] * w.s, si = sinT[m] * w.c + cosT[m] * w.s;
        h += w.a * co; su -= w.a * w.ku * si; sv -= w.a * w.kv * si;
      }
      m = j * N + i; H[m] = h; SU[m] = su; SV[m] = sv;
      hm = Math.max(hm, Math.abs(h)); sm += su * su + sv * sv;
    }
    var ks = 0.5 / (3 * Math.sqrt(sm / (2 * N * N)));          // ± 3 écarts types de pente → [0, 1]
    // bruit fractal répétable (bruit de valeur, 6 octaves)
    function lat(oc, x, y, P) { x = ((x % P) + P) % P; y = ((y % P) + P) % P; var n = Math.sin(x * 127.1 + y * 311.7 + oc * 74.7) * 43758.5453; return n - Math.floor(n); }
    function vn(oc, x, y, P) {
      var xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
      return lerp(lerp(lat(oc, xi, yi, P), lat(oc, xi + 1, yi, P), fx), lerp(lat(oc, xi, yi + 1, P), lat(oc, xi + 1, yi + 1, P), fx), fy);
    }
    var Fb = new Float32Array(N * N), f0 = 1e9, f1 = -1e9;
    for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
      var v = 0, amp = 0.5, P = 4;
      for (o = 0; o < 6; o++) { v += amp * vn(o, i / N * P, j / N * P, P); amp *= 0.5; P *= 2; }
      Fb[j * N + i] = v; if (v < f0) f0 = v; if (v > f1) f1 = v;
    }
    for (m = 0; m < N * N; m++) {
      d[m * 4] = Math.round(255 * clamp(0.5 + SU[m] * ks, 0, 1)); d[m * 4 + 1] = Math.round(255 * clamp(0.5 + SV[m] * ks, 0, 1));
      d[m * 4 + 2] = Math.round(255 * (0.5 + 0.5 * H[m] / hm)); d[m * 4 + 3] = Math.round(255 * (Fb[m] - f0) / (f1 - f0));
    }
    return d;
  }

  // ---------------- shaders ----------------
  var HIGHP = '#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif';
  // couleur du ciel dans une direction : dégradé, voile de brume à l'horizon, halo du soleil (sert au ciel et aux reflets sur l'eau)
  var GL_SKY = [
    'vec3 skyCol(vec3 d){',
    '  float e = clamp(d.y, 0.0, 1.0);',
    '  vec3 c = mix(uSkyH, uSkyZ, pow(e, 0.55));',
    '  c = mix(c, uFog, 0.55*pow(1.0 - e, 10.0));',
    '  float s = max(dot(d, uLight), 0.0);',
    '  return c + uSun*(0.10*pow(s, 6.0) + 0.22*pow(s, 48.0));',
    '}'
  ].join('\n');

  var VS_MESH = [
    'attribute vec3 aPos; attribute vec3 aNor; attribute vec4 aCol;',
    'uniform mat4 uVP; uniform mat4 uModel; uniform vec4 uTint;',
    'varying vec3 vNor; varying vec4 vCol; varying vec3 vW;',
    'void main(){ vec4 w = uModel*vec4(aPos,1.0); vW = w.xyz; vNor = mat3(uModel)*aNor; vCol = aCol*uTint; gl_Position = uVP*w; }'
  ].join('\n');
  // uMat = (brillance, exposant du reflet, translucidité) ; uAmbUp / uAmbDn : lumière du ciel et lumière renvoyée par l'eau
  var FS_MESH = [
    HIGHP,
    'varying vec3 vNor; varying vec4 vCol; varying vec3 vW;',
    'uniform vec3 uLight; uniform vec3 uFog; uniform vec3 uCam; uniform vec3 uDeep; uniform vec3 uAmbUp; uniform vec3 uAmbDn; uniform vec3 uSun; uniform vec3 uMat;',
    'uniform float uFogDist; uniform float uUnlit; uniform float uWaterY;',
    'void main(){',
    '  vec3 n = normalize(vNor); if (!gl_FrontFacing) n = -n;',
    '  vec3 tc = uCam - vW; float dist = length(tc); vec3 V = tc/max(dist, 0.001);',
    '  float nl = dot(n, uLight), d = max(nl, 0.0);',
    '  vec3 lit = mix(uAmbDn, uAmbUp, 0.5 + 0.5*n.y) + uSun*(0.72*d + 0.55*uMat.z*max(-nl, 0.0));',
    '  vec3 c = vCol.rgb*mix(lit, vec3(1.0), uUnlit);',
    '  vec3 H = normalize(uLight + V);',
    '  float sp = pow(max(dot(n, H), 0.0), uMat.y)*uMat.x*step(0.0, nl);',
    '  float rim = pow(1.0 - max(dot(n, V), 0.0), 3.0);',
    '  c += (uSun*sp + uAmbUp*rim*(0.15 + 0.32*uMat.x))*(1.0 - uUnlit);',
    '  c += uSun*vec3(0.19, 0.12, 0.065)*rim*smoothstep(-0.4, 0.65, nl)*(1.0 - uUnlit);',
    '  float under = clamp((uWaterY - vW.y)*1.1, 0.0, 0.78);',
    '  c = mix(c, uDeep, under*(1.0 - uUnlit));',
    '  float f = clamp(dist/uFogDist, 0.0, 1.0);',
    '  c = mix(c, uFog, f*f);',
    '  gl_FragColor = vec4(c, vCol.a);',
    '}'
  ].join('\n');

  // uWk[i] = (kx, kz, phase à l'origine de rendu, amplitude) ; i < 3 : houle, sinon clapot
  var GL_ETA = [
    'float eta(vec2 s){',
    '  float d = length(s), fs = clamp(1.0 - (d - 110.0)/230.0, 0.0, 1.0), fc = clamp(1.0 - d/150.0, 0.0, 1.0), y = 0.0;',
    '  for (int i = 0; i < ' + NWAVE + '; i++) { float f = i < 3 ? fs : fc; y += uWk[i].w*cos(uWk[i].x*s.x + uWk[i].y*s.y + uWk[i].z)*f; }',
    '  return y;',
    '}'
  ].join('\n');
  var VS_WATER = [
    'attribute vec2 aGrid;',
    'uniform mat4 uVP; uniform vec2 uOrigin; uniform vec4 uWk[' + NWAVE + ']; uniform float uLin; uniform float uRange;',
    'varying vec3 vRel; varying vec2 vAbs;',
    GL_ETA,
    'void main(){',
    '  vec2 a = abs(aGrid);',
    '  vec2 s = sign(aGrid)*(uLin*a + uRange*a*a*a*a);',
    '  vRel = vec3(s.x, eta(s), s.y); vAbs = s + uOrigin;',
    '  gl_Position = uVP*vec4(vRel,1.0);',
    '}'
  ].join('\n');
  var FS_WATER = [
    'precision highp float;',
    'varying vec3 vRel; varying vec2 vAbs;',
    'uniform sampler2D uTex;',
    'uniform vec3 uCam; uniform vec3 uLight; uniform float uTime;',
    'uniform vec4 uWk[' + NWAVE + ']; uniform float uSwA; uniform float uFoam; uniform float uCaps;',
    'uniform vec2 uWind; uniform float uW0; uniform float uGust;',
    'uniform vec3 uSkyH; uniform vec3 uSkyZ; uniform vec3 uDeep; uniform vec3 uScat; uniform vec3 uFog; uniform vec3 uSun;',
    'uniform vec4 uShA; uniform vec4 uShB;',
    GL_SKY,
    'void main(){',
    '  vec2 p = vAbs; vec2 r = vRel.xz; float t = uTime;',
    '  vec3 tc = uCam - vRel; float dist = length(tc); vec3 V = tc/dist;',
    '  // ondes du moteur physique : pente, et hauteur de la houle',
    '  vec2 g = vec2(0.0); float hs = 0.0;',
    '  for (int i = 0; i < ' + NWAVE + '; i++) {',
    '    float ar = uWk[i].x*r.x + uWk[i].y*r.y + uWk[i].z;',
    '    g -= uWk[i].w*sin(ar)*uWk[i].xy;',
    '    if (i < 3) hs += uWk[i].w*cos(ar);',
    '  }',
    '  float hn = uSwA > 0.01 ? hs/uSwA : 0.0;',
    '  // risées : plaques plus sombres et plus ridées, qui descendent le vent',
    '  vec2 perp = vec2(uWind.y, -uWind.x);',
    '  vec2 q = vec2(dot(p, uWind), dot(p, perp));',
    '  float uu = q.x - 0.6*uW0*t;',
    '  float gn = 0.55*sin(0.021*uu+1.3)*cos(0.013*q.y+0.7) + 0.30*sin(0.047*uu+0.011*q.y+2.1) + 0.15*sin(0.110*uu-0.050*q.y+4.0);',
    '  float gust = clamp(gn*uGust*6.0, -1.0, 1.0);',
    '  // vaguelettes : la texture à trois échelles (9 m, 2,7 m, 31 m), chacune à sa vitesse',
    '  float f1 = texture2D(uTex, q*vec2(0.017, 0.043) + vec2(0.21, 0.63)).a;',
    '  float wamp = clamp(uW0/9.0, 0.30, 1.5)*(1.0 + 0.45*gust)*(0.70 + 0.56*f1);',
    '  vec2 sl = (texture2D(uTex, q*0.111 - vec2(t*0.14, 0.0)).rg - 0.5)*0.34;',
    '#ifdef HQ',
    '  vec2 sb = texture2D(uTex, vec2(0.90*q.x - 0.44*q.y, 0.44*q.x + 0.90*q.y)*0.37 - vec2(t*0.23, t*0.04)).rg - 0.5;',
    '  sl += vec2(0.90*sb.x + 0.44*sb.y, -0.44*sb.x + 0.90*sb.y)*0.40 + (texture2D(uTex, q*0.0323 + vec2(0.37 - t*0.085, 0.11)).rg - 0.5)*0.16;',
    '#else',
    '  sl *= 1.5;',
    '#endif',
    '  g += (uWind*sl.x + perp*sl.y)*wamp;',
    '  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));',
    '  float fres = min(0.02 + 0.98*pow(1.0 - max(dot(n, V), 0.0), 5.0), 0.80);',
    '  vec3 R = reflect(-V, n); R.y = abs(R.y);',
    '  float sun = max(dot(n, uLight), 0.0);',
    '  // couleur de l\'eau : plus claire sur les faces tournées vers l\'œil et sur les crêtes',
    '  vec3 body = uDeep*(0.55 + 0.50*sun);',
    '  body = mix(body, uScat, clamp(0.08 + 0.14*hn + 0.9*max(dot(n.xz, V.xz), 0.0), 0.0, 0.55));',
    '  body *= (1.0 - 0.26*gust)*(1.0 + 0.20*hn);',
    '  // la lumière traverse la vague quand on regarde vers le soleil : un vert d\'eau sur les faces et les crêtes',
    '  float transmission = pow(max(dot(-V, uLight), 0.0), 3.0)*smoothstep(-0.25, 0.75, hn + length(g));',
    '  body += vec3(0.02, 0.32, 0.23)*transmission + vec3(0.0, 0.09, 0.075)*smoothstep(0.3, 0.78, f1);',
    '  vec3 reflet = skyCol(R);',
    '#ifdef HQ',
    '  vec2 suv = R.xz/(R.y + 0.11) + uWind*t*0.006;                      // les nuages, dans le reflet du ciel',
    '  reflet = mix(reflet, vec3(1.0, 0.96, 0.87), smoothstep(0.52, 0.76, texture2D(uTex, suv*0.073).a)*0.52);',
    '#endif',
    '  vec3 c = mix(body, reflet, fres);',
    '  // reflet du soleil : scintillement de près, traînée lumineuse au loin',
    '  float rl = max(dot(R, uLight), 0.0), away = smoothstep(8.0, 260.0, dist);',
    '  c += uSun*(pow(rl, mix(420.0, 70.0, away))*mix(1.7, 0.9, away) + 0.06*pow(rl, 12.0));',
    '  // écume : moutons allongés dans le lit du vent, plus nombreux quand le vent monte et sur les crêtes de houle',
    '  float f2 = texture2D(uTex, q*0.23 + vec2(0.5, 0.17)).a;',
    '#ifdef HQ',
    '  float f3 = texture2D(uTex, q*0.97).a;',
    '  float th = mix(0.79, 0.70, uCaps);',
    '#else',
    '  float f3 = f2;',
    '  float th = mix(0.85, 0.76, uCaps);',
    '#endif',
    '  float fm = 0.40*f1 + 0.35*f2 + 0.25*f3 + 0.10*uFoam*smoothstep(0.55, 1.0, hn);',
    '  float foam = smoothstep(th, th + 0.05, fm)*smoothstep(0.38, 0.62, f3)*clamp(1.0 - dist/900.0, 0.0, 1.0);',
    '  float crete = smoothstep(0.55, 1.0, hn)*smoothstep(0.46, 0.69, f2 + 0.15*(f3 - 0.5))*uFoam;      // écume sur les crêtes de la houle',
    '  foam = max(foam, crete*(0.54 + 0.46*f3));',
    '  c += uSun*pow(rl, 95.0)*0.14 + vec3(0.8, 0.95, 1.0)*smoothstep(0.993, 1.0, rl)*smoothstep(0.38, 0.68, f3);   // éclats de soleil',
    '  c = mix(c, vec3(0.95, 0.97, 0.98)*(0.72 + 0.34*sun), foam*0.92);',
    '  // ombres portées (planche + rider, wing)',
    '  float sh = 0.0;',
    '  sh = max(sh, uShA.w*(1.0 - smoothstep(uShA.z*0.35, uShA.z, length(vRel.xz - uShA.xy))));',
    '  sh = max(sh, uShB.w*(1.0 - smoothstep(uShB.z*0.35, uShB.z, length(vRel.xz - uShB.xy))));',
    '  c *= 1.0 - sh;',
    '  float f = clamp(dist/3800.0, 0.0, 1.0);',
    '  vec3 fogc = uFog + uSun*0.16*pow(max(-dot(V, uLight), 0.0), 8.0);',
    '  c = mix(c, fogc, f*f*(3.0-2.0*f));',
    '  gl_FragColor = vec4(c, mix(mix(0.80, 1.0, clamp(dist/45.0, 0.0, 1.0)), 1.0, foam));',
    '}'
  ].join('\n');

  // décalques posés sur l'eau (sillage, ressac, hauts-fonds) : aP = (x, z, bruit), aC = couleur ; ils suivent les vagues comme la mer
  var VS_DECAL = [
    'attribute vec3 aP; attribute vec4 aC;',
    'uniform mat4 uVP; uniform vec2 uOff; uniform vec4 uWk[' + NWAVE + '];',
    'varying vec4 vC; varying vec3 vRel; varying float vK;',
    GL_ETA,
    'void main(){',
    '  vec2 s = aP.xy + uOff;',
    '  vRel = vec3(s.x, eta(s) + 0.012, s.y); vC = aC; vK = aP.z;',
    '  gl_Position = uVP*vec4(vRel,1.0);',
    '}'
  ].join('\n');
  // bruit = 0 : voile uni ; 1 : écume qui se déchire à mesure que l'alpha baisse ; 2 : écume qui respire (ressac)
  var FS_DECAL = [
    'precision highp float;',
    'varying vec4 vC; varying vec3 vRel; varying float vK;',
    'uniform sampler2D uTex; uniform vec3 uCam; uniform vec3 uFog; uniform vec2 uOrigin; uniform float uTime; uniform float uLum;',
    'void main(){',
    '  vec2 p = vRel.xz + uOrigin;',
    '  float n = 0.42*texture2D(uTex, p*0.29).a + 0.34*texture2D(uTex, p*1.9 + 0.37).a + 0.24*texture2D(uTex, p*6.3 + 0.71).a;',
    '  float a = vC.a;',
    '  a *= mix(1.0, 0.78 + 0.22*sin(uTime*0.9 + 6.283*texture2D(uTex, p*0.021).a), step(1.5, vK));',
    '  a = mix(a, smoothstep(0.96 - 0.92*a, 1.10 - 0.92*a, n + 0.06)*(0.50 + 0.50*a), min(vK, 1.0));',
    '  float dist = length(uCam - vRel), f = clamp(dist/3800.0, 0.0, 1.0);',
    '  gl_FragColor = vec4(mix(vC.rgb*mix(1.0, uLum, min(vK, 1.0)), uFog, f*f*(3.0-2.0*f)), a);',
    '}'
  ].join('\n');

  var VS_SKY = [
    'attribute vec3 aPos; uniform mat4 uVP; varying vec3 vDir;',
    'void main(){ vDir = aPos; vec4 p = uVP*vec4(aPos*4000.0, 1.0); gl_Position = p.xyww; }'
  ].join('\n');
  var FS_SKY = [
    HIGHP,
    'varying vec3 vDir; uniform sampler2D uTex;',
    'uniform vec3 uLight; uniform vec3 uSkyH; uniform vec3 uSkyZ; uniform vec3 uFog; uniform vec3 uSun; uniform float uTime; uniform vec2 uWind; uniform float uCloud;',
    GL_SKY,
    'float cloudN(vec2 uv){ return 0.62*texture2D(uTex, uv*0.085).a + 0.38*texture2D(uTex, uv*0.31 + 0.37).a; }',
    'void main(){',
    '  vec3 d = normalize(vDir);',
    '  vec3 c = skyCol(vec3(d.x, max(d.y, 0.0), d.z));',
    '  float s = max(dot(d, uLight), 0.0);',
    '  c += uSun*(pow(s, 1800.0)*3.0 + pow(s, 220.0)*0.35);',
    '  // nuages : bruit fractal projeté sur un plan ; un second échantillon vers le soleil donne l\'ombre propre',
    '  vec2 uv = d.xz/(max(d.y, 0.0) + 0.11) + uWind*uTime*0.006;',
    '  float n = cloudN(uv);',
    '  float cov = mix(0.60, 0.43, uCloud);',
    '  float cl = smoothstep(cov, cov + 0.20, n)*smoothstep(0.0, 0.16, d.y);',
    '#ifdef HQ',
    '  float shade = clamp(0.5 + (cloudN(uv + uLight.xz*0.55) - n)*3.0, 0.0, 1.0);',
    '#else',
    '  float shade = 0.35;',
    '#endif',
    '  vec3 dark = mix(uSkyZ, vec3(0.50, 0.54, 0.60), 0.65);',
    '  vec3 cc = mix(vec3(1.0, 0.99, 0.96) + uSun*0.10*pow(s, 4.0), dark, shade*(0.45 + 0.35*uCloud));',
    '  float lisere = 4.0*cl*(1.0 - cl)*pow(s, 5.0);                        // le bord des nuages s\'éclaire près du soleil',
    '  c = mix(c, cc, cl*0.95) + uSun*(0.30*lisere + 0.06*pow(s, 14.0));',
    '  gl_FragColor = vec4(c, 1.0);',
    '}'
  ].join('\n');

  var VS_PT = [
    'attribute vec4 aP; attribute float aA; uniform mat4 uVP; uniform float uScale; varying float vA;',
    'void main(){ gl_Position = uVP*vec4(aP.xyz,1.0); gl_PointSize = clamp(aP.w*uScale/max(gl_Position.w, 0.1), 1.0, 96.0); vA = aA; }'
  ].join('\n');
  var FS_PT = [
    'precision mediump float; varying float vA; uniform vec3 uLum;',
    'void main(){ vec2 q = gl_PointCoord - 0.5; float d = length(q);',
    '  vec3 c = mix(vec3(1.0), vec3(0.74, 0.84, 0.92), smoothstep(-0.25, 0.30, q.y))*uLum;',
    '  gl_FragColor = vec4(c, (1.0 - smoothstep(0.12, 0.5, d))*vA); }'
  ].join('\n');

  function compile(gl, type, src) {
    var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error('Shader : ' + gl.getShaderInfoLog(s));
    return s;
  }
  function program(gl, vs, fs, attribs, defs) {
    var p = gl.createProgram();
    gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, (defs || '') + vs)); gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, (defs || '') + fs));
    for (var i = 0; i < attribs.length; i++) gl.bindAttribLocation(p, i, attribs[i]);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('Programme : ' + gl.getProgramInfoLog(p));
    var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (i = 0; i < n; i++) { var info = gl.getActiveUniform(p, i); u[info.name.replace('[0]', '')] = gl.getUniformLocation(p, info.name); }
    return { p: p, u: u };
  }

  // matériaux : (brillance, exposant du reflet, translucidité)
  var MAT = { def: [0.10, 16, 0], gloss: [0.45, 40, 0], board: [0.45, 48, 0], carbon: [0.85, 90, 0], helm: [0.90, 110, 0], suit: [0.28, 22, 0], wing: [0.30, 28, 0.85] };
  var WAKE_MAX = 280, WAKE_E = [-1, -0.6, 0, 0.6, 1];
  // niveaux de rendu, du plus riche au plus léger : shaders complets ou allégés, et part de la résolution de l'écran
  var LEVELS = [{ hq: true, sc: 1 }, { hq: true, sc: 0.8 }, { hq: false, sc: 0.8 }, { hq: false, sc: 0.6 }];

  var PAL0 = { skyH: [0.74, 0.86, 0.95], skyZ: [0.20, 0.47, 0.84], deep: [0.015, 0.20, 0.30], fog: [0.72, 0.84, 0.93], light: [0.45, 0.72, 0.35], cloud: 0 };

  // ---------------- renderer ----------------
  function FoilRenderer(canvas) {
    var gl = canvas.getContext('webgl', { antialias: true, alpha: false, powerPreference: 'high-performance' }) ||
             canvas.getContext('experimental-webgl');
    if (!gl) throw new Error('WebGL indisponible');
    this.gl = gl; this.canvas = canvas;
    this.pMesh = program(gl, VS_MESH, FS_MESH, ['aPos', 'aNor', 'aCol']);
    this.pPt = program(gl, VS_PT, FS_PT, ['aP', 'aA']);
    this.pDecal = program(gl, VS_DECAL, FS_DECAL, ['aP', 'aC']);
    // texture de bruit (unité 0, la seule) : vaguelettes, écume, nuages
    this.tex = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, buildNoise(256));
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    this.aniso = gl.getExtension('EXT_texture_filter_anisotropic') || gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
    this.anisoMax = this.aniso ? Math.min(4, gl.getParameter(this.aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT) || 1) : 1;
    // l'eau et le ciel existent en deux versions (complète, allégée), compilées à la demande
    this.progs = {}; this.qMode = 'auto'; this.level = 0; this.scale = 1; this.fN = 0; this.fT = 0; this.warm = 1;
    this.applyLevel();
    this.proj = new Float32Array(16); this.view = new Float32Array(16); this.vp = new Float32Array(16);
    this.m = new Float32Array(16); this.vpSky = new Float32Array(16);
    this.wk = new Float32Array(NWAVE * 4);
    this.light = nrm(PAL0.light);
    this.skyH = PAL0.skyH; this.skyZ = PAL0.skyZ; this.deep = PAL0.deep; this.fog = PAL0.fog; this.cloud = 0;
    this.camMode = 0; this.camYaw = null; this.camPos = [0, 3, 8]; this.camTgt = [0, 1, 0];
    this.camOrb = [0, 0]; this.camEl0 = 0.25;      // caméra tournée par le joueur : cap et hauteur (radians) ajoutés à la vue ; hauteur de la vue elle-même
    this.sigVis = 1; this.dirW = [0, 1, 0];
    this.mainDrap = 0; this.leveDrap = 0;                  // wing dans une main : la main qui la tient (+1 ou −1), le bras plus ou moins levé
    this.tourneW = 0; this.leveW = 0;                      // wing écartée de la planche : rotation autour de sa corde (rad), levée (m), lissées
    this.decor = []; this.shore = []; this.mCoast = null; this.spotKey = null; this.curMat = MAT.def;
    this.buildStatic();
    this.setSpot(null);
    this.maxPt = 900; this.pt = []; this.ptData = new Float32Array(this.maxPt * 5); this.ptBuf = gl.createBuffer();
    // sillage : points semés derrière la planche ou le mât, dessinés en ruban d'écume
    this.wake = []; this.wakeData = new Float32Array((WAKE_MAX + 2) * 24 * 7); this.wakeBuf = gl.createBuffer();
    this.wkT = []; for (var a = 0; a < 7; a++) this.wkT.push(new Float32Array(WAKE_MAX + 2));
    this.geoKey = null;
  }

  FoilRenderer.prototype.mesh = function (mb) {
    var gl = this.gl, b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mb.d), gl.STATIC_DRAW);
    return { b: b, n: mb.n };
  };
  FoilRenderer.prototype.free = function (m) { if (m && m.b) this.gl.deleteBuffer(m.b); };

  FoilRenderer.prototype.buildStatic = function () {
    var gl = this.gl, mb, i, j;
    // primitives unitaires
    mb = new MeshBuilder(); mb.tube([0, 0, 0], [0, 1, 0], 1, 1, [1, 1, 1], 10); this.mCyl = this.mesh(mb);
    mb = new MeshBuilder(); mb.sphere([0, 0, 0], 1, [1, 1, 1], 12, 8); this.mSph = this.mesh(mb);
    mb = new MeshBuilder(); mb.box([-0.5, -0.5, -0.5], [0.5, 0.5, 0.5], [1, 1, 1]); this.mBox = this.mesh(mb);
    // grille d'eau : maille fine près du rider (pour la houle), de plus en plus lâche vers l'horizon
    var N = 200, g = new Float32Array(N * N * 12), k = 0;
    for (i = 0; i < N; i++) for (j = 0; j < N; j++) {
      var x0 = -1 + 2 * i / N, x1 = -1 + 2 * (i + 1) / N, y0 = -1 + 2 * j / N, y1 = -1 + 2 * (j + 1) / N;
      g[k++] = x0; g[k++] = y0; g[k++] = x1; g[k++] = y0; g[k++] = x1; g[k++] = y1;
      g[k++] = x0; g[k++] = y0; g[k++] = x1; g[k++] = y1; g[k++] = x0; g[k++] = y1;
    }
    this.wBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.wBuf);
    gl.bufferData(gl.ARRAY_BUFFER, g, gl.STATIC_DRAW); this.wN = g.length / 2;
    // ciel : cube
    var c = [], q = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
    var f = [[0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7], [1, 5, 6, 2], [3, 2, 6, 7], [4, 5, 1, 0]];
    for (i = 0; i < 6; i++) { var a = f[i]; [0, 1, 2, 0, 2, 3].forEach(function (kk) { c.push(q[a[kk]][0], q[a[kk]][1], q[a[kk]][2]); }); }
    this.sBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.sBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(c), gl.STATIC_DRAW);
    // bouée
    mb = new MeshBuilder();
    mb.tube([0, -0.25, 0], [0, 0.55, 0], 0.32, 0.26, [1, 1, 1], 10);
    mb.tube([0, 0.55, 0], [0, 0.95, 0], 0.26, 0.05, [1, 1, 1], 10);
    mb.tube([0, 0.95, 0], [0, 2.1, 0], 0.025, 0.025, [0.25, 0.25, 0.25], 6);
    this.mBuoy = this.mesh(mb);
    mb = new MeshBuilder(); mb.quad([0, 0, 0], [0.75, -0.08, 0], [0.75, 0.30, 0], [0, 0.38, 0], [1, 1, 1]); this.mFlag = this.mesh(mb);
    // les gens du port (un maillage par personnage, posé et tourné au dessin)
    this.mPnj = {};
    for (var nm in GENS) { mb = new MeshBuilder(); buildPerson(mb, GENS[nm]); this.mPnj[nm] = this.mesh(mb); }
    this.marks = []; this.markDecals = [];
  };

  // ---------------- plan d'eau : couleurs, côte lointaine, repères ----------------
  // def : { key, pal, coast: { seed, col0, col1, arc: [début, fin] en degrés (ou absent = tout l'horizon), base, amp }, marks: [...] }
  FoilRenderer.prototype.setSpot = function (def) {
    var key = def ? def.key : '(aucun)';
    if (this.spotKey === key) return;
    this.spotKey = key;
    var pal = (def && def.pal) || PAL0, i, self = this, mb;
    this.skyH = pal.skyH || PAL0.skyH; this.skyZ = pal.skyZ || PAL0.skyZ; this.deep = pal.deep || PAL0.deep; this.fog = pal.fog || PAL0.fog;
    this.light = nrm(pal.light || PAL0.light); this.cloud = pal.cloud || 0;
    // lumière : soleil plus chaud quand il est bas ; ambiance tirée du ciel (par-dessus) et de l'eau (par-dessous)
    var L = this.light, warm = clamp((0.75 - L[1]) / 0.5, 0, 1), fog = this.fog;
    this.sun = [1.0, 0.96 - 0.10 * warm, 0.86 - 0.22 * warm];
    this.ambUp = scl(lerp3([0.62, 0.62, 0.62], lerp3(this.skyH, this.skyZ, 0.5), 0.5), 0.74);
    this.ambDn = scl(lerp3([0.40, 0.40, 0.40], add(scl(this.deep, 1.2), [0.08, 0.08, 0.08]), 0.4), 0.85);
    this.scat = pal.scat || [Math.min(1, this.deep[0] * 1.6 + 0.02), Math.min(1, this.deep[1] * 1.6 + 0.10), Math.min(1, this.deep[2] * 1.6 + 0.09)];
    this.foamLum = 0.74 + 0.30 * L[1];
    // côtes lointaines : deux rideaux de collines (décor à l'infini, il suit le joueur) ; le second, plus loin et plus pâle, donne la profondeur
    this.free(this.mCoast);
    var co = (def && def.coast) || { seed: 0.7 }, S = 120, sd0 = co.seed || 0.7;
    var col0 = co.col0 || [0.20, 0.33, 0.30], col1 = co.col1 || [0.33, 0.46, 0.40], base = co.base === undefined ? 60 : co.base, amp = co.amp === undefined ? 1 : co.amp;
    function inArc(k) {
      if (!co.arc) return 1;
      var a = ((k / S * 360 - co.arc[0]) % 360 + 360) % 360, w = ((co.arc[1] - co.arc[0]) % 360 + 360) % 360;
      if (a > w) return 0;
      return smooth(Math.min(a, w - a) / Math.min(18, w / 2));
    }
    function ridge(R, sd, mulH, haze, peak) {
      function hh(k) {
        var a = k / S * 2 * Math.PI, e = inArc(k);
        var h = base + amp * (110 * Math.pow(0.5 + 0.5 * Math.sin(a * 3 + sd), 2) + 55 * Math.sin(a * 7 + sd * 3) + 30 * Math.sin(a * 13 + sd * 6) + 25 * Math.sin(a * 23));
        if (peak) { var m = ((co.arc[0] + co.arc[1]) / 2) * DEG, da = Math.atan2(Math.sin(a - m), Math.cos(a - m)); h += peak * Math.exp(-da * da / 0.035); }
        return Math.max(0, h) * e * mulH;
      }
      for (i = 0; i < S; i++) {
        var h0 = hh(i), h1 = hh(i + 1);
        if (h0 < 1 && h1 < 1) continue;
        var a0 = i / S * 2 * Math.PI, a1 = (i + 1) / S * 2 * Math.PI, am = (a0 + a1) / 2;
        var lit = 0.86 + 0.30 * Math.max(0, -(Math.cos(am) * L[0] + Math.sin(am) * L[2]));          // versant tourné vers le soleil
        var c0 = lerp3(scl(col0, lit), fog, haze), c1 = lerp3(scl(col1, lit), fog, haze);
        var p0 = [Math.cos(a0) * R, -2, Math.sin(a0) * R], p1 = [Math.cos(a1) * R, -2, Math.sin(a1) * R];
        mb.v(p0, [0, 1, 0], c0); mb.v(p1, [0, 1, 0], c0); mb.v([p1[0], h1, p1[2]], [0, 1, 0], c1);
        mb.v(p0, [0, 1, 0], c0); mb.v([p1[0], h1, p1[2]], [0, 1, 0], c1); mb.v([p0[0], h0, p0[2]], [0, 1, 0], c1);
      }
    }
    mb = new MeshBuilder();
    ridge(8200, sd0 + 2.3, 2.3, 0.30, 0);
    ridge(5200, sd0, 1, 0.12, co.peak || 0);
    this.mCoast = mb.n ? this.mesh(mb) : null;

    // repères : un maillage par repère, en coordonnées locales
    for (i = 0; i < this.decor.length; i++) this.free(this.decor[i].m);
    for (i = 0; i < this.shore.length; i++) this.free(this.shore[i].m);
    this.decor = []; this.shore = []; this.village = null;
    var wdirP = ((def && def.windDir) || 0) * DEG;
    function push(m, x, z, bob) { if (m.n) self.decor.push({ m: self.mesh(m), x: x, z: z, bob: !!bob }); }
    function pushShore(m, x, z) { if (m.n) self.shore.push({ m: self.mesh(m), x: x, z: z }); }
    var marks = (def && def.marks) || [];
    marks.forEach(function (mk, idx) {
      var b = new MeshBuilder(), dm = new DecalBuilder(), sd2 = mk.seed || (idx * 1.37 + 0.6), j, a, r, px, pz;
      if (mk.t === 'island') {
        var mkN = mk.seed ? mk : { r: mk.r, h: mk.h, seed: sd2, kind: mk.kind || 'green' };
        buildIsland(b, mkN);
        for (j = 0; j < (mk.palms || 0); j++) {
          a = hash(sd2 * 11 + j * 3.7) * 6.283; r = mk.r * (0.12 + 0.48 * hash(sd2 * 5 + j * 1.9));
          px = r * Math.cos(a); pz = r * Math.sin(a);
          buildPalm(b, px, islandH(mk.r, mk.h, sd2, mk.kind || 'green', px, pz), pz, 6.5 + 3.5 * hash(sd2 + j * 7.1), hash(sd2 * 2 + j));
        }
        if (mk.lighthouse) buildLighthouse(b, islandH(mk.r, mk.h, sd2, mk.kind || 'green', 0, 0) - 0.4, mk.lighthouse);
        if (mk.tower) buildTower(b, islandH(mk.r, mk.h, sd2, mk.kind || 'green', 0, 0) - 0.4, mk.tower);
        if (mk.village) {
          self.village = V.plan(mk, marks.filter(function (q) { return q.t === 'pier'; })[0]);
          buildVillage(b, self.village, Math.atan2(Math.cos(wdirP), -Math.sin(wdirP)));
        }
        push(b, mk.x, mk.z);
        buildShore(dm, mk.r, sd2, mk.kind || 'green'); pushShore(dm, mk.x, mk.z);
      } else if (mk.t === 'pier') {
        buildPier(b, mk.len, Math.sin(mk.dir * DEG), -Math.cos(mk.dir * DEG)); push(b, mk.x, mk.z);
      } else if (mk.t === 'boat') {
        buildBoat(b, mk.len, Math.sin((mk.dir || 0) * DEG), -Math.cos((mk.dir || 0) * DEG), !!mk.sail, mk.col); push(b, mk.x, mk.z, true);
      } else if (mk.t === 'beacon') {
        buildBeacon(b, mk.col, mk.h); push(b, mk.x, mk.z, true);
      } else if (mk.t === 'reef') {
        // barrière de corail : têtes de roche le long d'une ligne, platier clair et écume autour
        var dx = Math.sin(mk.dir * DEG), dz = -Math.cos(mk.dir * DEG), n = Math.round(mk.len / 14), heads = [];
        for (j = 0; j <= n; j++) {
          var t = (j / n - 0.5) * mk.len, off = (hash(sd2 + j * 2.3) - 0.5) * 9, rr = 2.2 + 3.2 * hash(sd2 * 3 + j);
          var cx = dx * t - dz * off, cz = dz * t + dx * off;
          heads.push([cx, cz, rr]);
          b.tube([cx, -0.8, cz], [cx, 0.25 + 0.5 * hash(sd2 + j), cz], rr, rr * 0.45, [0.36, 0.30, 0.24], 7);
          b.disc([cx, 0.25 + 0.5 * hash(sd2 + j), cz], rr * 0.45, [0.42, 0.35, 0.27], 7);
        }
        for (j = 0; j < heads.length; j++) dm.fan([heads[j][0], heads[j][1]], heads[j][2] * 1.5, heads[j][2] * 6, 0, SHORE.sand.col, 0.50, 10);
        for (j = 0; j < heads.length; j++) dm.fan([heads[j][0], heads[j][1]], heads[j][2] * 1.5, heads[j][2] * 3.0, 2, FOAM, 1.0, 10);
        push(b, mk.x, mk.z); pushShore(dm, mk.x, mk.z);
      }
    });
  };

  // maillages dépendant du matériel (planche, foil, wing)
  FoilRenderer.prototype.setGear = function (geo) {
    if (this.geoKey === geo.key) return;
    this.geoKey = geo.key;
    this.free(this.mBoard); this.free(this.mFoil); this.free(this.mWing);
    var mb = new MeshBuilder(), B = geo.gear.board, T = geo.T, i, N = 22;
    function rock(xi) { if (xi > 0.3) { var a = (xi - 0.3) / 0.7; return 0.09 * a * a; } if (xi < -0.75) { var b = (-xi - 0.75) / 0.25; return 0.02 * b * b; } return 0; }
    var st = [];
    for (i = 0; i <= N; i++) {
      var xi = -1 + 2 * i / N, x = geo.xTail + (xi + 1) / 2 * B.L;
      var hw = 0.5 * B.W * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(xi), 2.6)), 0.55);
      if (i === 0 || i === N) hw = 0.03;
      st.push({ x: x, hw: hw, yt: rock(xi) * 0.85, yb: -T + rock(xi), xi: xi });
    }
    var deck = [0.93, 0.94, 0.92], pad = [0.16, 0.18, 0.20], bot = [0.98, 0.72, 0.10], rail = [0.99, 0.99, 0.97];
    for (i = 0; i < N; i++) {
      var a = st[i], b = st[i + 1], xm = (a.x + b.x) / 2;
      var dc = (xm > -0.52 && xm < 0.50) ? pad : deck;
      mb.quad([a.x, a.yt, -a.hw * 0.86], [a.x, a.yt, a.hw * 0.86], [b.x, b.yt, b.hw * 0.86], [b.x, b.yt, -b.hw * 0.86], dc);
      mb.quad([a.x, a.yb, a.hw * 0.86], [a.x, a.yb, -a.hw * 0.86], [b.x, b.yb, -b.hw * 0.86], [b.x, b.yb, b.hw * 0.86], bot);
      var ym0 = (a.yt + a.yb) / 2, ym1 = (b.yt + b.yb) / 2;
      [1, -1].forEach(function (sg) {
        mb.quad([a.x, a.yt, sg * a.hw * 0.86], [a.x, ym0, sg * a.hw], [b.x, ym1, sg * b.hw], [b.x, b.yt, sg * b.hw * 0.86], rail);
        mb.quad([a.x, ym0, sg * a.hw], [a.x, a.yb, sg * a.hw * 0.86], [b.x, b.yb, sg * b.hw * 0.86], [b.x, ym1, sg * b.hw], bot);
      });
    }
    this.mBoard = this.mesh(mb);

    // foil
    mb = new MeshBuilder();
    var carbon = [0.10, 0.11, 0.13], carbon2 = [0.20, 0.22, 0.25], ch = geo.gear.mast.chord, yF = geo.yFoil;
    mb.box([geo.xMast - ch / 2, yF, -0.011], [geo.xMast + ch / 2, -T, 0.011], carbon);
    mb.box([geo.xStab - 0.06, yF - 0.016, -0.016], [geo.xWing + 0.12, yF + 0.016, 0.016], carbon);
    function wingMesh(xc, span, c0, sweep, anh, thick, col) {
      var K = 14, prev = null;
      for (var k = 0; k <= K; k++) {
        var z = span * (k / K - 0.5), e = 2 * z / span;
        var cc = Math.max(0.02, c0 * Math.sqrt(Math.max(0, 1 - e * e)));
        var le = xc + 0.30 * c0 - sweep * Math.abs(e), te = le - cc, y = yF - anh * e * e;
        var cur = { z: z, le: le, te: te, y: y };
        if (prev) {
          mb.quad([prev.le, prev.y + thick, prev.z], [cur.le, cur.y + thick, cur.z], [cur.te, cur.y + thick * 0.3, cur.z], [prev.te, prev.y + thick * 0.3, prev.z], col);
          mb.quad([prev.le, prev.y - thick, prev.z], [prev.te, prev.y - thick * 0.3, prev.z], [cur.te, cur.y - thick * 0.3, cur.z], [cur.le, cur.y - thick, cur.z], carbon);
          mb.quad([prev.le, prev.y + thick, prev.z], [prev.le, prev.y - thick, prev.z], [cur.le, cur.y - thick, cur.z], [cur.le, cur.y + thick, cur.z], col);
        }
        prev = cur;
      }
    }
    wingMesh(geo.xWing, geo.wingSpan, geo.wingChord, 0.07, 0.035, 0.011, carbon2);
    wingMesh(geo.xStab, geo.stabSpan, 4 * geo.gear.stab.S / (Math.PI * geo.stabSpan), 0.02, -0.01, 0.006, carbon2);
    this.mFoil = this.mesh(mb);

    // wing (repère local : X vers le bord d'attaque, Y côté extrados, Z envergure ; origine aux poignées)
    mb = new MeshBuilder();
    // La toile est bombée : entre le bord d'attaque et le bord de fuite, huit bandes qui se creusent vers l'extrados, plus au
    // milieu de l'envergure qu'aux oreilles. Couleurs de l'affiche de l'écran d'accueil : deux verts (émeraude et sapin), une
    // bande vert tendre de chaque côté, les oreilles et le bord de fuite des bouts en bleu marine ; une couture un panneau
    // sur deux. (Version 5.0 : les verts remplacent les orangés et la bande crème.)
    var bw = geo.wSpan, cR = 1.22 * geo.wS / bw * 1.0, K2 = 24, NC = 8, pts = [], kc;
    var navy = [0.07, 0.12, 0.22], vertA = [0.07, 0.66, 0.31], vertB = [0.02, 0.44, 0.22], tendre = [0.74, 0.95, 0.55], couture = [0.02, 0.21, 0.11];
    var toile = function (bord, u) {
      var p = lerp3(bord.le, bord.te, u);
      p[1] += 0.095 * Math.sin(Math.PI * u) * (1.22 - 0.48 * u) * (1 - 0.65 * Math.pow(2 * p[2] / bw, 2));
      return p;
    };
    for (i = 0; i <= K2; i++) {
      var t = -1 + 2 * i / K2, t2 = t * t;
      var le2 = [cR * 0.52 - 0.42 * cR * t2, -0.30 * bw * 0.5 * t2 * 0.9, bw * 0.5 * t];
      var te2 = [-cR * 0.48 * (1 - 0.80 * t2), -0.30 * bw * 0.5 * t2 * 0.9, bw * 0.5 * t * 0.97];
      pts.push({ le: le2, te: te2, r: lerp(0.105, 0.035, Math.abs(t)) });
    }
    for (i = 0; i < K2; i++) {
      var A = pts[i], Bq = pts[i + 1], bande = Math.min(i, K2 - 1 - i);
      var panel = bande < 1 ? navy : ((bande === 4 || bande === 5) ? tendre : (bande % 4 < 2 ? vertA : vertB));
      for (kc = 0; kc < NC; kc++) {
        var pa = toile(A, kc / NC), pb = toile(Bq, kc / NC), pc = toile(Bq, (kc + 1) / NC), pd = toile(A, (kc + 1) / NC);
        mb.quad(pa, pb, pc, pd, (kc === NC - 1 && bande < 3) ? navy : panel);
        if (i % 2 === 0) mb.tube(pa, pd, 0.003, 0.003, couture, 4);
      }
      mb.tube(A.te, Bq.te, 0.012, 0.012, navy, 6);
      mb.tube(A.le, Bq.le, A.r, Bq.r, navy, 12);
    }
    mb.tube([cR * 0.52, 0, 0], [-cR * 0.48, 0, 0], 0.075, 0.045, navy, 7);
    mb.tube([0.33, -0.10, 0], [0.13, -0.10, 0], 0.016, 0.016, [0.9, 0.9, 0.9], 6);
    mb.tube([-0.20, -0.10, 0], [-0.40, -0.10, 0], 0.016, 0.016, [0.9, 0.9, 0.9], 6);
    this.mWing = this.mesh(mb);
    this.wingChordR = cR;
  };

  // ---------------- qualité du rendu ----------------
  FoilRenderer.prototype.applyLevel = function () {
    var gl = this.gl, lv = LEVELS[this.level], k = lv.hq ? 'hq' : 'lq', defs = lv.hq ? '#define HQ\n' : '';
    if (!this.progs[k]) this.progs[k] = { water: program(gl, VS_WATER, FS_WATER, ['aGrid'], defs), sky: program(gl, VS_SKY, FS_SKY, ['aPos'], defs) };
    this.pWater = this.progs[k].water; this.pSky = this.progs[k].sky; this.scale = lv.sc;
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, lv.hq ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR_MIPMAP_NEAREST);
    if (this.aniso) gl.texParameterf(gl.TEXTURE_2D, this.aniso.TEXTURE_MAX_ANISOTROPY_EXT, lv.hq ? this.anisoMax : 1);
  };
  // mode : 'auto' (rendu complet, allégé de lui-même si l'image saccade), 'haut' (toujours complet), 'bas' (allégé)
  FoilRenderer.prototype.setQualityMode = function (mode) {
    this.qMode = mode === 'haut' || mode === 'bas' ? mode : 'auto';
    this.level = this.qMode === 'bas' ? 2 : 0; this.fN = 0; this.fT = 0; this.warm = 1;
    this.applyLevel();
  };
  // À appeler à chaque image avec le temps réel écoulé (s). Sur deux secondes, sous ~37 images par seconde : on descend d'un niveau.
  // Renvoie true quand le niveau vient de changer.
  FoilRenderer.prototype.tick = function (dt) {
    if (this.qMode === 'haut' || this.level >= LEVELS.length - 1) return false;
    if (!(dt > 0) || dt > 1) { this.fN = 0; this.fT = 0; return false; }             // onglet masqué, reprise après une pause
    this.fN++; this.fT += dt;
    if (this.fT < 2) return false;
    var ms = 1000 * this.fT / this.fN; this.fN = 0; this.fT = 0;
    if (this.warm > 0) { this.warm--; return false; }                                // le temps que les shaders se compilent
    if (ms <= 27) return false;
    this.level = ms > 55 ? Math.max(this.level + 1, 2) : this.level + 1;             // très lent : on passe tout de suite au rendu allégé
    this.warm = 1; this.applyLevel();
    return true;
  };

  FoilRenderer.prototype.resize = function () {
    var c = this.canvas, dpr = Math.min(window.devicePixelRatio || 1, 2) * this.scale;
    var w = Math.max(2, Math.floor(c.clientWidth * dpr)), h = Math.max(2, Math.floor(c.clientHeight * dpr));
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    this.gl.viewport(0, 0, w, h);
    this.aspect = w / h;
  };

  // ---------------- embruns ----------------
  FoilRenderer.prototype.emit = function (p, v, size, life, n, spread) {
    for (var i = 0; i < n; i++) {
      if (this.pt.length >= this.maxPt) this.pt.shift();
      this.pt.push({ x: p[0] + (Math.random() - 0.5) * spread, y: p[1] + Math.random() * 0.05, z: p[2] + (Math.random() - 0.5) * spread,
        vx: v[0] + (Math.random() - 0.5) * 1.6, vy: v[1] + Math.random() * 1.3, vz: v[2] + (Math.random() - 0.5) * 1.6,
        s: size * (0.6 + 0.8 * Math.random()), l: life * (0.6 + 0.8 * Math.random()), t: 0 });
    }
  };
  FoilRenderer.prototype.stepParticles = function (dt, sim) {
    var out = [], p, i, w;
    for (i = 0; i < this.pt.length; i++) {
      p = this.pt[i]; p.t += dt; if (p.t > p.l) continue;
      p.vy -= 9.81 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (p.vy < 0) { w = sim.eta(p.x, p.z); if (p.y < w) { p.y = w; p.vy = 0; p.vx *= 0.5; p.vz *= 0.5; } }
      out.push(p);
    }
    this.pt = out;
  };

  // ---------------- dessin d'un maillage ----------------
  FoilRenderer.prototype.drawMesh = function (m, model, tint, mat) {
    if (this.skipDyn) return;
    var gl = this.gl, u = this.pMesh.u;
    gl.uniform3fv(u.uMat, mat || this.curMat);
    gl.bindBuffer(gl.ARRAY_BUFFER, m.b);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 40, 0);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 40, 12);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 40, 24);
    gl.uniformMatrix4fv(u.uModel, false, model);
    gl.uniform4fv(u.uTint, tint || [1, 1, 1, 1]);
    gl.drawArrays(gl.TRIANGLES, 0, m.n);
  };
  // membre : cylindre entre a et b
  FoilRenderer.prototype.limb = function (a, b, r, col) {
    var ax = sub(b, a), l = len(ax); if (l < 1e-5) return;
    var d = scl(ax, 1 / l), ref = Math.abs(d[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
    var x = nrm(cross(d, ref)), z = cross(d, x);
    this.drawMesh(this.mCyl, basis(this.m, scl(x, r), ax, scl(z, r), a), col);
  };
  FoilRenderer.prototype.ball = function (c, r, col, mat) {
    this.drawMesh(this.mSph, basis(this.m, [r, 0, 0], [0, r, 0], [0, 0, r], c), col, mat);
  };

  // ---------------- sillage ----------------
  // Ruban d'écume : cinq sommets en travers de chaque point (bords transparents), largeur et effacement selon l'âge.
  // head : point provisoire à l'endroit où la planche (ou le mât) coupe l'eau en ce moment.
  FoilRenderer.prototype.wakeMesh = function (now, origin, head) {
    var pts = this.wake, np = pts.length, n = np + (head ? 1 : 0), d = this.wakeData, T = this.wkT, k = 0, i, j, c, v;
    if (n < 2) return 0;
    var X = T[0], Z = T[1], HW = T[2], AL = T[3], CE = T[4], NX = T[5], NZ = T[6];
    for (i = 0; i < n; i++) {
      var p = i < np ? pts[i] : head, age = Math.max(0, now - p.t), fr = clamp(1 - age / p.life, 0, 1);
      X[i] = p.x - origin[0]; Z[i] = p.z - origin[2];
      HW[i] = p.w + p.g * Math.pow(age, 0.75);
      AL[i] = p.s * Math.pow(fr, 1.3);
      CE[i] = p.c * (0.35 + 0.65 * fr);
    }
    function brk(q) { return q < np ? pts[q].brk : head.brk; }
    for (i = 0; i < n; i++) {
      var i0 = (i > 0 && !brk(i)) ? i - 1 : i, i1 = (i < n - 1 && !brk(i + 1)) ? i + 1 : i;
      var dx = X[i1] - X[i0], dz = Z[i1] - Z[i0], l = Math.sqrt(dx * dx + dz * dz);
      if (l < 1e-4) { NX[i] = 0; NZ[i] = 0; } else { NX[i] = -dz / l; NZ[i] = dx / l; }
    }
    for (i = 0; i < n - 1; i++) {
      if (brk(i + 1)) continue;
      for (j = 0; j < 4; j++) for (c = 0; c < 6; c++) {
        var pi = i + (c === 1 || c === 2 || c === 4 ? 1 : 0), pj = j + (c === 2 || c === 4 || c === 5 ? 1 : 0), e = WAKE_E[pj];
        d[k++] = X[pi] + NX[pi] * HW[pi] * e; d[k++] = Z[pi] + NZ[pi] * HW[pi] * e; d[k++] = 1;
        d[k++] = FOAM[0]; d[k++] = FOAM[1]; d[k++] = FOAM[2];
        d[k++] = pj === 0 || pj === 4 ? 0 : AL[pi] * (pj === 2 ? CE[pi] : 1);
      }
    }
    return k / 7;
  };
  // cinématique inverse à deux segments
  function ik2(a, b, l1, l2, hint) {
    var d = sub(b, a), L = len(d), mx = l1 + l2 - 0.005;
    if (L > mx) { L = mx; }
    var dir = nrm(d);
    var ca = clamp((l1 * l1 + L * L - l2 * l2) / (2 * l1 * Math.max(L, 0.05)), -1, 1), sa = Math.sqrt(1 - ca * ca);
    var perp = nrm(sub(hint, scl(dir, dot(hint, dir))));
    return add(a, add(scl(dir, l1 * ca), scl(perp, l1 * sa)));
  }

  // ---------------- image ----------------
  // Marques d'un défi : [{ t: 'bouee', x, z, col, forme, fanion, r, h, mat }, { t: 'cible', x, z, r },
  //   { t: 'bande', x, z, x2, z2, w, col, a }, { t: 'pointilles', x, z, x2, z2, w, pas, col, a },
  //   { t: 'zone', x, z, r, etat }] ; liste vide pour les retirer
  FoilRenderer.prototype.setMarks = function (list, windDir) {
    var i, self = this;
    for (i = 0; i < this.marks.length; i++) this.free(this.marks[i].m);
    for (i = 0; i < this.markDecals.length; i++) this.free(this.markDecals[i].m);
    this.marks = []; this.markDecals = [];
    (list || []).forEach(function (mk) {
      var b = new MeshBuilder(), dm = new DecalBuilder(), col = mk.col && mk.col.length ? mk.col : [0.97, 0.97, 0.95];
      if (mk.t === 'bouee') buildMark(b, mk, windDir || 0);
      else if (mk.t === 'cible') {
        decalRing(dm, [0, 0], mk.r * 0.92, mk.r, [0.96, 0.96, 0.94], 0.70, 48); decalRing(dm, [0, 0], mk.r * 0.555, mk.r * 0.60, [0.96, 0.96, 0.94], 0.62, 40);
        decalRing(dm, [0, 0], mk.r * 0.21, mk.r * 0.25, [0.95, 0.25, 0.20], 0.80, 32); dm.fan([0, 0], mk.r * 0.035, mk.r * 0.05, 0, [0.99, 0.86, 0.10], 0.9, 16);
      } else if (mk.t === 'zone') decalZone(dm, mk.r, mk.etat);
      else if (mk.t === 'bande') decalBand(dm, [0, 0], [mk.x2 - mk.x, mk.z2 - mk.z], mk.w || 0.3, col, mk.a || 0.6);
      else if (mk.t === 'pointilles') {
        var dx = mk.x2 - mk.x, dz = mk.z2 - mk.z, L = Math.sqrt(dx * dx + dz * dz), pas = mk.pas || 8, t;
        for (t = 0; t < L; t += pas) decalBand(dm, [dx * t / L, dz * t / L], [dx * Math.min(L, t + pas * 0.5) / L, dz * Math.min(L, t + pas * 0.5) / L], mk.w || 0.25, col, mk.a || 0.6);
      }
      if (b.n) self.marks.push({ m: self.mesh(b), x: mk.x, z: mk.z });
      if (dm.n) self.markDecals.push({ m: self.mesh(dm), x: mk.x, z: mk.z });
    });
  };
  // Le joueur tourne la caméra (stick droit) : dx > 0, elle regarde plus à droite (elle tourne autour du rider) ;
  // dy > 0, elle monte. Vitesses à fond de course : 110° et 63° par seconde. Les angles restent où on les laisse.
  FoilRenderer.prototype.orbite = function (dx, dy, dt) {
    var o = this.camOrb;
    o[0] += dx * 1.9 * dt;
    if (o[0] > Math.PI) o[0] -= 2 * Math.PI; else if (o[0] < -Math.PI) o[0] += 2 * Math.PI;
    o[1] = clamp(o[1] + dy * 1.1 * dt, Math.min(0, 0.03 - this.camEl0), Math.max(0, 1.4 - this.camEl0));
  };
  FoilRenderer.prototype.recentrer = function () { this.camOrb = [0, 0]; };
  // Position à l'écran (pixels CSS) d'un point du monde ; w < 0 : derrière la caméra
  FoilRenderer.prototype.project = function (p) {
    var m = this.vp, o = this.lastOrigin || [0, 0, 0], x = p[0] - o[0], y = p[1], z = p[2] - o[2];
    var cx = m[0] * x + m[4] * y + m[8] * z + m[12], cy = m[1] * x + m[5] * y + m[9] * z + m[13], cw = m[3] * x + m[7] * y + m[11] * z + m[15];
    return { x: (cx / cw * 0.5 + 0.5) * this.canvas.clientWidth, y: (0.5 - cy / cw * 0.5) * this.canvas.clientHeight, w: cw };
  };
  // Le joueur à pied : même silhouette que le rider, animée par le cycle de marche (w.phase) et la vitesse (w.v)
  FoilRenderer.prototype.drawWalker = function (w, origin) {
    var p = [w.x - origin[0], w.y, w.z - origin[2]], f = [Math.sin(w.cap), 0, -Math.cos(w.cap)], r = [Math.cos(w.cap), 0, Math.sin(w.cap)];
    var amp = clamp((w.v || 0) / 3.2, 0, 1), s = Math.sin(w.phase || 0), c = Math.cos(w.phase || 0), self = this;
    var skin = [0.86, 0.66, 0.52, 1], suit = [0.09, 0.11, 0.16, 1], vest = [0.02, 0.35, 0.42, 1], helm = [1.0, 0.33, 0.055, 1], shoe = [0.05, 0.05, 0.06, 1];
    function W(fx, sx, y) { return [p[0] + f[0] * fx + r[0] * sx, p[1] + y, p[2] + f[2] * fx + r[2] * sx]; }
    var bob = 0.035 * amp * Math.abs(c), lean = 0.10 * amp, hips = W(-0.02 * amp, 0, 0.93 - 0.02 * amp + bob), tors = nrm([f[0] * lean, 1, f[2] * lean]);
    this.curMat = MAT.suit;
    [-1, 1].forEach(function (sg) {
      var sw = sg * s * amp, lift = Math.max(0, sg * c) * 0.16 * amp;
      var hip = W(-0.02 * amp, sg * 0.10, 0.90 + bob), foot = W(0.40 * sw, sg * 0.11, 0.07 + lift), knee = ik2(hip, foot, 0.45, 0.45, f);
      self.limb(hip, knee, 0.085, suit); self.limb(knee, foot, 0.065, suit); self.ball(knee, 0.075, suit);
      self.drawMesh(self.mBox, basis(self.m, scl(f, 0.26), [0, 0.07, 0], scl(r, 0.10), add(foot, scl(f, 0.05))), shoe);
      var sh = add(mad(hips, tors, 0.47), scl(r, sg * 0.20)), hand = add(add(sh, scl(r, sg * 0.04)), add(scl(f, -0.30 * sw), [0, -0.52 + 0.06 * Math.abs(sw), 0]));
      var el = ik2(sh, hand, 0.30, 0.29, scl(f, -1));
      self.limb(sh, el, 0.055, suit); self.limb(el, hand, 0.045, suit); self.ball(hand, 0.05, skin); self.ball(sh, 0.07, vest);
    });
    this.drawMesh(this.mSph, basis(this.m, scl(f, 0.20), scl(tors, 0.33), scl(r, 0.135), mad(hips, tors, 0.27)), vest);
    this.ball(hips, 0.135, suit);
    this.limb(mad(hips, tors, 0.56), mad(hips, tors, 0.72), 0.055, skin); this.ball(mad(hips, tors, 0.72), 0.115, helm, MAT.helm);
    this.curMat = MAT.def;
  };
  // view : { dt, snap } en navigation. À pied : view.cam = { eye, tgt, fov } (repère du jeu), view.pied = { x, y, z, cap, phase, v },
  // view.materiel = { x, y, z, cap, wing: [x, y, z] } (le matériel du joueur posé à terre). view.pnj = { nom: { x, y, z, cap } },
  // view.noGrid : sans les bouées de repère ; view.centre = [x, z] : centre du rendu quand le joueur est à pied.
  FoilRenderer.prototype.draw = function (sim, view) {
    var gl = this.gl, tel = sim.tel, geo = sim.geo, dt = view.dt || 0.016, i;
    this.resize();
    this.setGear(geo);

    // orientation de la planche
    var q = sim.q, qw = q[0], qx = q[1], qy = q[2], qz = q[3];
    var F = [1 - 2 * (qy * qy + qz * qz), 2 * (qx * qy + qw * qz), 2 * (qx * qz - qw * qy)];
    var U = [2 * (qx * qy - qw * qz), 1 - 2 * (qx * qx + qz * qz), 2 * (qy * qz + qw * qx)];
    var Rt = [2 * (qx * qz + qw * qy), 2 * (qy * qz - qw * qx), 1 - 2 * (qx * qx + qy * qy)];
    var psi = tel.heading, phi = tel.roll;
    var sps = Math.sin(psi), cps = Math.cos(psi), sph = Math.sin(phi), cph = Math.cos(phi);
    var NF = [sps, 0, -cps], NU = [cps * sph, cph, sps * sph], NR = [cps * cph, -sph, sps * cph];   // repère sans tangage
    // l'eau détaillée et le décor proche suivent le rider ; à pied, ils suivent le joueur (view.centre = [x, z])
    var Ow = view.centre ? [view.centre[0], tel.O[1], view.centre[1]] : tel.O, origin = [Math.round(Ow[0]), 0, Math.round(Ow[2])];
    var O = [Ow[0] - origin[0], Ow[1], Ow[2] - origin[2]];
    var seaY = tel.eta || 0;                               // niveau de l'eau au droit de la planche
    function bp(x, y, z) { return [O[0] + F[0] * x + U[0] * y + Rt[0] * z, O[1] + F[1] * x + U[1] * y + Rt[1] * z, O[2] + F[2] * x + U[2] * y + Rt[2] * z]; }
    function np(x, y, z) { return [O[0] + NF[0] * x + NU[0] * y + NR[0] * z, O[1] + NF[1] * x + NU[1] * y + NR[1] * z, O[2] + NF[2] * x + NU[2] * y + NR[2] * z]; }
    function sea(p) { return sim.eta(p[0] + origin[0], p[2] + origin[2]); }

    // ----- caméra
    var vdir = Math.atan2(sim.v[0], -sim.v[2]);
    var yawT = tel.speed > 1.5 ? psi + clamp(Math.atan2(Math.sin(vdir - psi), Math.cos(vdir - psi)), -0.3, 0.3) * 0.5 : psi;
    if (this.camYaw === null) this.camYaw = yawT;
    var dy = Math.atan2(Math.sin(yawT - this.camYaw), Math.cos(yawT - this.camYaw));
    this.camYaw += dy * (1 - Math.exp(-dt / 0.45));
    // (camOrb[0] : le joueur a tourné la caméra autour du rider ; tout le cadrage tourne avec elle)
    var cy = this.camYaw + this.camOrb[0], cf = [Math.sin(cy), 0, -Math.cos(cy)], cr = [Math.cos(cy), 0, Math.sin(cy)];
    this.sigVis += clamp(tel.sigma - this.sigVis, -4 * dt, 4 * dt);
    var eyeT, tgtT, base = [O[0], Math.max(O[1], seaY + 0.1), O[2]];
    if (this.camMode === 1) {          // latérale, côté au vent : on voit bien la hauteur de vol et le rider
      eyeT = add(add(base, scl(cr, -7.5 * this.sigVis)), add(scl(cf, 1.0), [0, 0.9, 0]));
      tgtT = add(base, [0, 0.55, 0]);
    } else if (this.camMode === 2) {   // haute
      eyeT = add(add(base, scl(cf, -13)), [0, 8.5, 0]); tgtT = add(base, add(scl(cf, 6), [0, 0.5, 0]));
    } else if (this.camMode === 3) {   // au ras de l'eau, de face
      eyeT = add(add(base, scl(cf, 8.5)), add(scl(cr, -2.2 * this.sigVis), [0, 0.5 - (base[1] - seaY) * 0.3, 0]));
      tgtT = add(base, [0, 0.7, 0]);
    } else {                           // poursuite
      eyeT = add(add(base, scl(cf, -7.0)), add(scl(cr, -2.0 * this.sigVis), [0, 2.7, 0]));
      tgtT = add(base, add(scl(cf, 2.8), [0, 0.95, 0]));
    }
    // camOrb[1] : le joueur a monté ou descendu la caméra ; elle tourne autour du buste du rider, sans passer sous
    // l'horizon ni à la verticale. Le point visé tourne du même angle : le rider garde sa place à l'écran.
    var pivC = add(base, [0, 0.8, 0]), vC = sub(eyeT, pivC), hC = Math.sqrt(vC[0] * vC[0] + vC[2] * vC[2]) || 1e-6, elC = Math.atan2(vC[1], hC);
    this.camEl0 = elC;
    if (this.camOrb[1]) {
      var rC = len(vC), el2 = clamp(elC + this.camOrb[1], Math.min(elC, 0.03), Math.max(elC, 1.4)), dC = el2 - elC,
          uC = [vC[0] / hC, 0, vC[2] / hC], vT = sub(tgtT, pivC), aT = vT[0] * uC[0] + vT[2] * uC[2], bT = vT[1],
          aT2 = aT * Math.cos(dC) - bT * Math.sin(dC), bT2 = aT * Math.sin(dC) + bT * Math.cos(dC);
      eyeT = [pivC[0] + uC[0] * rC * Math.cos(el2), pivC[1] + rC * Math.sin(el2), pivC[2] + uC[2] * rC * Math.cos(el2)];
      tgtT = [tgtT[0] + (aT2 - aT) * uC[0], pivC[1] + bT2, tgtT[2] + (aT2 - aT) * uC[2]];
    }
    // la caméra est mémorisée relativement à l'origine de rendu : recalage quand l'origine change
    var sh = this.lastOrigin ? [this.lastOrigin[0] - origin[0], 0, this.lastOrigin[2] - origin[2]] : [0, 0, 0];
    this.camPos = add(this.camPos, sh); this.camTgt = add(this.camTgt, sh);
    if (view.cam) { eyeT = [view.cam.eye[0] - origin[0], view.cam.eye[1], view.cam.eye[2] - origin[2]]; tgtT = [view.cam.tgt[0] - origin[0], view.cam.tgt[1], view.cam.tgt[2] - origin[2]]; }
    if (view.snap || view.cam || len(sub(eyeT, this.camPos)) > 40) { this.camPos = eyeT; this.camTgt = tgtT; }
    else {
      var kc = 1 - Math.exp(-dt / 0.14), kt = 1 - Math.exp(-dt / 0.07);
      this.camPos = add(this.camPos, scl(sub(eyeT, this.camPos), kc));
      this.camTgt = add(this.camTgt, scl(sub(tgtT, this.camTgt), kt));
    }
    this.lastOrigin = origin;
    var camSea = sea(this.camPos);
    if (this.camPos[1] < camSea + 0.35) this.camPos[1] = camSea + 0.35;      // jamais sous une vague
    var fov = (view.cam && view.cam.fov ? view.cam.fov : 55) * DEG;
    if (this.aspect > 2.1) fov = 2 * Math.atan(Math.tan(55 * DEG / 2) * 2.1 / this.aspect) * 1.12;
    perspective(this.proj, fov, this.aspect, 0.25, 14000);
    lookAt(this.view, this.camPos, this.camTgt, [0, 1, 0]);
    mul(this.vp, this.proj, this.view);
    var v0 = new Float32Array(this.view); v0[12] = 0; v0[13] = 0; v0[14] = 0;
    mul(this.vpSky, this.proj, v0);

    gl.clearColor(this.fog[0], this.fog[1], this.fog[2], 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.CULL_FACE);
    var wd = sim.env.windDir, wind2 = [-Math.sin(wd), Math.cos(wd)];

    // ----- ciel
    gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.disable(gl.BLEND);
    gl.useProgram(this.pSky.p);
    gl.enableVertexAttribArray(0); gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.sBuf); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    gl.uniformMatrix4fv(this.pSky.u.uVP, false, this.vpSky);
    gl.uniform3fv(this.pSky.u.uLight, this.light); gl.uniform3fv(this.pSky.u.uSkyH, this.skyH); gl.uniform3fv(this.pSky.u.uSkyZ, this.skyZ);
    gl.uniform1f(this.pSky.u.uTime, sim.t % 4000); gl.uniform2fv(this.pSky.u.uWind, wind2); gl.uniform1f(this.pSky.u.uCloud, this.cloud);
    gl.uniform3fv(this.pSky.u.uFog, this.fog); gl.uniform3fv(this.pSky.u.uSun, this.sun);
    gl.drawArrays(gl.TRIANGLES, 0, 36);

    // ----- objets opaques
    gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL);
    gl.useProgram(this.pMesh.p);
    gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); gl.enableVertexAttribArray(2);
    var um = this.pMesh.u, ID = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    gl.uniformMatrix4fv(um.uVP, false, this.vp);
    gl.uniform3fv(um.uLight, this.light); gl.uniform3fv(um.uFog, this.fog); gl.uniform3fv(um.uCam, this.camPos); gl.uniform3fv(um.uDeep, this.deep);
    gl.uniform3fv(um.uAmbUp, this.ambUp); gl.uniform3fv(um.uAmbDn, this.ambDn); gl.uniform3fv(um.uSun, this.sun);
    gl.uniform1f(um.uWaterY, 0); this.curMat = MAT.def;
    // côtes (elles suivent le joueur : décor à l'infini)
    gl.uniform1f(um.uFogDist, 12000); gl.uniform1f(um.uUnlit, 1);
    if (this.mCoast) this.drawMesh(this.mCoast, basis(this.m, ID[0], ID[1], ID[2], [O[0], 0, O[2]]));
    gl.uniform1f(um.uFogDist, 3800); gl.uniform1f(um.uUnlit, 0);

    // repères du plan d'eau (îles, phare, jetée, bateaux, balises)
    for (i = 0; i < this.decor.length; i++) {
      var dc = this.decor[i], ddx = dc.x - Ow[0], ddz = dc.z - Ow[2];
      if (ddx * ddx + ddz * ddz > 4200 * 4200) continue;
      var dyb = dc.bob ? sim.eta(dc.x, dc.z) : 0;
      gl.uniform1f(um.uWaterY, dyb);
      this.drawMesh(dc.m, basis(this.m, ID[0], ID[1], ID[2], [dc.x - origin[0], dyb, dc.z - origin[2]]));
    }

    // marques du défi en cours
    for (i = 0; i < this.marks.length; i++) {
      var mq = this.marks[i], dym = sim.eta(mq.x, mq.z) + 0.03 * Math.sin(sim.t * 1.3 + mq.x);
      gl.uniform1f(um.uWaterY, dym);
      this.drawMesh(mq.m, basis(this.m, ID[0], ID[1], ID[2], [mq.x - origin[0], dym, mq.z - origin[2]]), null, MAT.gloss);
    }
    // bouées : champ périodique de repères, drapeau dans le lit du vent
    var G = 140, gx = Math.round(Ow[0] / G), gz = Math.round(Ow[2] / G), bx, bz, ob = sim.obstacles || [], k;
    for (bx = gx - 3; bx <= gx + 3; bx++) for (bz = gz - 3; bz <= gz + 3; bz++) {
      var hsh = Math.abs(Math.sin(bx * 127.1 + bz * 311.7) * 43758.5453) % 1;
      var wxp = bx * G + (hsh - 0.5) * 50, wzp = bz * G + ((hsh * 7.3) % 1 - 0.5) * 50, hidden = false;
      for (k = 0; k < ob.length; k++) { var ox = wxp - ob[k].x, oz = wzp - ob[k].z, orr = (ob[k].rm || ob[k].r) + 6; if (ox * ox + oz * oz < orr * orr) { hidden = true; break; } }
      if (hidden || view.noGrid) continue;                 // pas de bouée sur une île, ni pendant un défi
      var bob = sim.eta(wxp, wzp) + 0.04 * Math.sin(sim.t * 1.3 + hsh * 20);
      var pos = [wxp - origin[0], bob, wzp - origin[2]];
      var colB = hsh < 0.33 ? [0.98, 0.45, 0.08, 1] : (hsh < 0.66 ? [0.98, 0.85, 0.10, 1] : [0.92, 0.15, 0.15, 1]);
      gl.uniform1f(um.uWaterY, bob);
      this.drawMesh(this.mBuoy, basis(this.m, ID[0], ID[1], ID[2], pos), colB, MAT.gloss);
      var fl = 0.12 * Math.sin(sim.t * 9 + hsh * 30);
      var fd = nrm([wind2[0] + fl * wind2[1], 0, wind2[1] - fl * wind2[0]]);
      this.drawMesh(this.mFlag, basis(this.m, fd, [0, 1, 0], cross(fd, [0, 1, 0]), add(pos, [0, 1.70, 0])), [0.95, 0.2, 0.2, 1]);
    }

    // planche + foil (pas dessinés quand le joueur est à pied)
    this.skipDyn = !!view.pied;
    gl.uniform1f(um.uWaterY, seaY);
    var MB = basis(new Float32Array(16), F, U, Rt, O);
    this.drawMesh(this.mBoard, MB, null, MAT.board);
    this.drawMesh(this.mFoil, MB, null, MAT.carbon);
    this.curMat = MAT.suit;

    // ----- rider
    var crashed = !!sim.crashed, swim = tel.posture === 'swim', kn = tel.kn || 0;
    var st = tel.stance || 1, face = st;                       // regular : face à tribord
    var skin = [0.86, 0.66, 0.52, 1], suit = [0.09, 0.11, 0.16, 1], vest = [0.02, 0.35, 0.42, 1], helm = [1.0, 0.33, 0.055, 1], shoe = [0.05, 0.05, 0.06, 1];
    var lift = tel.lift || [0, 1, 0], app = tel.app || [0, 0, 1];
    var wingC, Xw, Yw, Zw, al = tel.wingAlpha || 0, self = this;
    var cxv = clamp(sim.cx, -0.45, 0.3) * 0.75, czv = clamp(sim.cz, -0.6, 0.6) * 0.62;

    // La wing ne traverse pas la planche. sousPont : de combien un point (monde) est enfoncé sous le pont, 0 s'il n'est
    // pas au-dessus de la planche (même contour que son dessin, avec 10 cm de marge autour et 6 cm au-dessus).
    var Bd = geo.gear.board, xQ = geo.xTail;
    function sousPont(p) {
      var d = sub(p, O), xb = dot(d, F), zb = dot(d, Rt);
      if (xb < xQ - 0.10 || xb > xQ + Bd.L + 0.10) return 0;
      var xi = clamp((xb - xQ) / Bd.L * 2 - 1, -1, 1);
      if (Math.abs(zb) > 0.5 * Bd.W * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(xi), 2.6)), 0.55) + 0.10) return 0;
      var haut = 0.06 + (xi > 0.3 ? 0.0765 * Math.pow((xi - 0.3) / 0.7, 2) : 0), yb = dot(d, U);
      return yb < haut ? haut - yb : 0;
    }
    // Points de la wing à surveiller, dans son repère : la toile, du bord d'attaque au bord de fuite, sur ses deux moitiés
    // extérieures (les mêmes formules que son dessin), et les deux bouts de la latte centrale. Ils sont serrés (15 à
    // 20 cm) : le nez de la planche est étroit, et c'est lui qui perçait la toile. Calculés une fois par wing.
    var bwW = geo.wSpan, cRW = this.wingChordR || 2, ptsW = this.ptsW;
    if (!ptsW || this.ptsWCle !== bwW + '/' + cRW) {
      ptsW = this.ptsW = [[cRW * 0.52, 0, 0], [-cRW * 0.48, 0, 0]]; this.ptsWCle = bwW + '/' + cRW;
      [-1, -0.9, -0.8, -0.7, -0.6, -0.5, -0.4, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1].forEach(function (tq) {
        var t2 = tq * tq, yq = -0.135 * bwW * t2, xa = cRW * 0.52 - 0.42 * cRW * t2, xf = -cRW * 0.48 * (1 - 0.80 * t2), uq;
        for (uq = 0; uq <= 8; uq++) ptsW.push([xa + (xf - xa) * uq / 8, yq, 0.5 * bwW * tq * (1 - 0.03 * uq / 8)]);
      });
    }
    // le point de la wing (centre C, axes X, Y, Z) le plus enfoncé : sous le pont et, si eau est vrai, sous la surface de l'eau
    function pireW(C, X, Y, Z, eau) {
      var k, q, p, e, pire = null, pen = 0;
      for (k = 0; k < ptsW.length; k++) {
        q = ptsW[k]; p = [C[0] + X[0] * q[0] + Y[0] * q[1] + Z[0] * q[2], C[1] + X[1] * q[0] + Y[1] * q[1] + Z[1] * q[2], C[2] + X[2] * q[0] + Y[2] * q[1] + Z[2] * q[2]];
        e = sousPont(p);
        if (eau) e = Math.max(e, sea(p) + 0.10 - p[1]);
        if (e > pen) { pen = e; pire = q; }
      }
      return pire ? { q: pire, pen: pen } : null;
    }

    // tronc, tête, bras et wing à partir des hanches ; acrossBoard : épaules en travers (à genoux, on regarde devant)
    function upperBody(hips, tors, acrossBoard) {
      var neck = mad(hips, tors, 0.56), head = mad(hips, tors, 0.72);
      var side = nrm(cross(tors, NF)), fw = cross(side, tors);
      self.drawMesh(self.mSph, basis(self.m, scl(fw, 0.20), scl(tors, 0.33), scl(side, 0.135), mad(hips, tors, 0.27)), vest);
      self.ball(hips, 0.135, suit);
      self.limb(neck, head, 0.055, skin);
      self.ball(head, 0.115, helm, MAT.helm);
      // wing : dans la direction de la traction, au bout des bras. On voit ce que le joueur en fait : rapprochée du corps
      // quand elle est bordée (les bras se plient), éloignée quand elle est choquée (bras tendus) ; emmenée vers le nez
      // ou vers la queue comme il la place (tel.fa, 0,55 m au plus dans la simulation, 0,45 m à l'image).
      var dirT = nrm([lift[0] + 0.22 * app[0], lift[1] + 0.22 * app[1], lift[2] + 0.22 * app[2]]);
      self.dirW = nrm(add(self.dirW, scl(sub(dirT, self.dirW), 1 - Math.exp(-dt / 0.10))));
      var shC = mad(hips, tors, 0.47);
      wingC = add(mad(shC, self.dirW, 0.72 - 0.34 * clamp(tel.sheet || 0, 0, 1)), scl(NF, 0.82 * clamp(tel.fa || 0, -0.55, 0.55)));
      Xw = nrm([-Math.cos(al) * app[0] + Math.sin(al) * lift[0], -Math.cos(al) * app[1] + Math.sin(al) * lift[1], -Math.cos(al) * app[2] + Math.sin(al) * lift[2]]);
      Yw = nrm([Math.cos(al) * lift[0] + Math.sin(al) * app[0], Math.cos(al) * lift[1] + Math.sin(al) * app[1], Math.cos(al) * lift[2] + Math.sin(al) * app[2]]);
      Zw = nrm(cross(Xw, Yw)); Yw = cross(Zw, Xw);
      var ax = acrossBoard ? NR : NF, shA = mad(shC, ax, 0.19), shB = mad(shC, ax, -0.19), hF, hB, hA, hBk, it, trop;
      for (it = 0; it < 4; it++) {
        hF = add(wingC, add(scl(Xw, 0.23), scl(Yw, -0.10))); hB = add(wingC, add(scl(Xw, -0.30), scl(Yw, -0.10)));
        if (acrossBoard) {                                     // chaque main prend la poignée la plus proche
          var d1 = len(sub(shA, hF)) + len(sub(shB, hB)), d2 = len(sub(shA, hB)) + len(sub(shB, hF));
          hA = d1 <= d2 ? hF : hB; hBk = d1 <= d2 ? hB : hF;
        } else {                                               // l'épaule avant est celle du côté du nez
          var frontIsX = dot(Xw, NF) >= 0; hA = frontIsX ? hF : hB; hBk = frontIsX ? hB : hF;
        }
        // les bras ne s'allongent pas : si une poignée est hors de portée, la wing revient d'autant vers les épaules
        trop = Math.max(len(sub(hA, shA)), len(sub(hBk, shB))) - 0.60;
        if (trop <= 0.002) break;
        wingC = add(wingC, scl(nrm(sub(shC, wingC)), trop));
      }
      // ----- La wing dans une main (tel.flag va de 0 à 1 pendant le geste). Le rider la tient par la poignée du bord
      // d'attaque, le bras levé du côté où le vent l'emporte ; elle se couche dans le vent apparent comme un drapeau,
      // bord d'attaque au vent, retombe quand ce vent faiblit, et bat un peu. L'autre bras est libre.
      var fl = smooth(clamp(tel.flag || 0, 0, 1)), cote1 = 0, appH = nrm([app[0], 0, app[2]]), kq = 1 - Math.exp(-dt / 0.12);
      if (fl > 0.001) {
        var aws = tel.aws || 0, t1 = sim.t, dAx = dot(app, ax);
        if (!self.mainDrap || Math.abs(dAx) > 0.3) self.mainDrap = dAx >= 0 ? 1 : -1;
        cote1 = self.mainDrap;
        var sh1 = cote1 > 0 ? shA : shB, bras = nrm(add(add(scl(NU, 0.80), scl(appH, 0.48)), scl(ax, 0.22 * cote1)));
        // lever : de 0 à 1, le bras plus haut et la wing plus à plat, pour qu'elle ne touche ni la planche ni l'eau
        var pose = function (lever) {
          var mainP = mad(sh1, bras, 0.52 + 0.06 * lever);
          var tombe = 0.20 + 1.5 * Math.pow(1 - clamp(aws / 6, 0, 1), 2) - 0.45 * lever, bat = 0.05 * clamp(aws / 5, 0.2, 1);
          var d = nrm([app[0] + bat * Math.sin(9.1 * t1) * appH[2], app[1] - tombe + bat * Math.sin(6.3 * t1 + 1), app[2] - bat * Math.sin(9.1 * t1) * appH[0]]);
          var X1 = scl(d, -1), Y1 = sub([0, 1, 0], scl(X1, X1[1]));
          if (len(Y1) < 0.25) Y1 = sub(NR, scl(X1, dot(NR, X1)));
          Y1 = nrm(Y1);
          var rou = 0.10 * Math.sin(7.3 * t1 + 0.6) * clamp(aws / 5, 0.2, 1), Z1 = cross(X1, Y1);
          Y1 = nrm(add(scl(Y1, Math.cos(rou)), scl(Z1, Math.sin(rou)))); Z1 = cross(X1, Y1);
          return { X: X1, Y: Y1, Z: Z1, C: sub(mainP, add(scl(X1, cRW * 0.52 + 0.05), scl(Y1, -0.03))) };
        };
        var lv, P1 = null;
        for (lv = 0; lv <= 1.001; lv += 0.25) { P1 = pose(lv); if (!pireW(P1.C, P1.X, P1.Y, P1.Z, true)) break; }
        self.leveDrap += (Math.min(lv, 1) - self.leveDrap) * (view.snap ? 1 : kq);
        P1 = pose(self.leveDrap);
        // fondu entre les deux tenues (si les deux orientations s'opposent, la wing passe par le haut)
        var Xb = lerp3(Xw, P1.X, fl); if (len(Xb) < 0.3) Xb = add(Xb, scl(NU, 0.4));
        Xb = nrm(Xb);
        var Yb = lerp3(Yw, P1.Y, fl); Yb = sub(Yb, scl(Xb, dot(Yb, Xb)));
        if (len(Yb) < 0.2) Yb = sub(NU, scl(Xb, dot(NU, Xb)));
        wingC = lerp3(wingC, P1.C, fl); Xw = Xb; Yw = nrm(Yb); Zw = cross(Xw, Yw);
      } else { self.mainDrap = 0; self.leveDrap = 0; }
      // ----- La wing ne traverse pas la planche. Tenue basse, presque debout sur sa tranche, son bout d'aile du bas
      // descendait dans le pont, devant le rider. Si un de ses points passe sous le pont, le rider la couche davantage
      // au-dessus de lui : elle tourne autour de sa corde, du côté qui relève sa portance, jusqu'au premier angle où plus
      // rien ne touche (par pas de 4°, jusqu'à 80°). Si aucun angle ne suffit, il la lève en plus. La correction vient
      // vite et repart doucement, lissée d'une image à l'autre. (Tenue d'une main, elle est dégagée par le bras levé.)
      var tourne = 0, leve = 0, pr1 = fl < 0.999 ? pireW(wingC, Xw, Yw, Zw, false) : null, cs, sn, kk, th, Yq, Zq, mieux = 9, thM = 0;
      if (pr1) {
        var sens = dot(U, Zw) >= 0 ? 1 : -1;                     // le sens qui redresse l'extrados vers le haut
        mieux = pr1.pen;
        for (kk = 1; kk <= 20; kk++) {
          th = 0.07 * kk * sens; cs = Math.cos(th); sn = Math.sin(th);
          Yq = add(scl(Yw, cs), scl(Zw, sn)); Zq = add(scl(Zw, cs), scl(Yw, -sn));
          pr1 = pireW(wingC, Xw, Yq, Zq, false);
          if (!pr1) { thM = th; mieux = 0; break; }
          if (pr1.pen < mieux) { mieux = pr1.pen; thM = th; }
        }
        tourne = thM * (1 - fl); leve = Math.min(mieux > 0 ? mieux + 0.01 : 0, 0.35) * (1 - fl);
      }
      if (view.snap) { self.tourneW = tourne; self.leveW = leve; }
      else {
        self.tourneW += (tourne - self.tourneW) * (1 - Math.exp(-dt / (Math.abs(tourne) > Math.abs(self.tourneW) ? 0.035 : 0.16)));
        self.leveW += (leve - self.leveW) * (1 - Math.exp(-dt / (leve > self.leveW ? 0.035 : 0.16)));
      }
      if (Math.abs(self.tourneW) > 1e-4 || self.leveW > 1e-4) {
        cs = Math.cos(self.tourneW); sn = Math.sin(self.tourneW);
        var Y3 = add(scl(Yw, cs), scl(Zw, sn)); Zw = nrm(add(scl(Zw, cs), scl(Yw, -sn))); Yw = nrm(Y3);
        wingC = mad(wingC, U, self.leveW);
      }
      // les mains suivent : poignées de la wing ainsi placée ; d'une main, la poignée du bord d'attaque, et l'autre bras libre
      if (fl > 0.001 || Math.abs(self.tourneW) > 1e-4 || self.leveW > 1e-4) {
        hF = add(wingC, add(scl(Xw, 0.23), scl(Yw, -0.10))); hB = add(wingC, add(scl(Xw, -0.30), scl(Yw, -0.10)));
        if (acrossBoard) { var e1 = len(sub(shA, hF)) + len(sub(shB, hB)), e2 = len(sub(shA, hB)) + len(sub(shB, hF)); hA = e1 <= e2 ? hF : hB; hBk = e1 <= e2 ? hB : hF; }
        else { var devX = dot(Xw, NF) >= 0; hA = devX ? hF : hB; hBk = devX ? hB : hF; }
      }
      if (fl > 0.001) {
        var hLE = add(wingC, add(scl(Xw, cRW * 0.52 + 0.05), scl(Yw, -0.03)));
        var repos = function (sh, sg) { return add(add(sh, scl(NU, -0.40)), add(scl(ax, 0.10 * sg), scl(appH, -0.10))); };
        if (cote1 > 0) { hA = lerp3(hA, hLE, fl); hBk = lerp3(hBk, repos(shB, -1), fl); }
        else { hBk = lerp3(hBk, hLE, fl); hA = lerp3(hA, repos(shA, 1), fl); }
      }
      var eh = add(scl(NU, -0.7), scl(self.dirW, -0.2));
      var eA = ik2(shA, hA, 0.31, 0.30, eh), eB = ik2(shB, hBk, 0.31, 0.30, eh);
      self.limb(shA, eA, 0.055, suit); self.limb(eA, hA, 0.045, suit); self.ball(hA, 0.05, skin);
      self.limb(shB, eB, 0.055, suit); self.limb(eB, hBk, 0.045, suit); self.ball(hBk, 0.05, skin);
      self.ball(shA, 0.07, vest); self.ball(shB, 0.07, vest);
    }

    if (crashed || swim) {
      // dans l'eau à côté de la planche (au vent), wing posée sur l'eau sous le vent ; en remontant, on se hisse sur le pont
      var pm = (swim && tel.mountT > 0) ? smooth(1 - tel.mountT / (tel.mountDur || 1.6)) : 0;
      var wob = 0.03 * Math.sin(sim.t * 2.4), ws = -(tel.sigma || 1);
      var hw0 = [O[0] + NR[0] * 0.95 * ws - NF[0] * 0.1, 0, O[2] + NR[2] * 0.95 * ws - NF[2] * 0.1];
      hw0[1] = sea(hw0) + wob + 0.02;
      var hp = lerp3(hw0, np(-0.12, 0.62, 0), pm);
      hp[1] += 0.25 * Math.sin(pm * Math.PI);
      this.ball(hp, 0.115, helm, MAT.helm);
      this.drawMesh(this.mSph, basis(this.m, [0.19, 0, 0], [0, 0.20 + 0.12 * pm, 0], [0, 0, 0.17], add(hp, [0, -0.18 - 0.14 * pm, 0])), vest);
      if (pm > 0.05) {                                         // les bras agrippent la planche
        var sA = add(hp, [0, -0.16, 0]);
        this.limb(sA, bp(0.22, 0.04, 0.12 * ws), 0.05, suit); this.limb(sA, bp(-0.25, 0.04, 0.12 * ws), 0.05, suit);
      }
      var wc0 = [O[0] + wind2[0] * 2.6 + NF[0] * 0.3, 0, O[2] + wind2[1] * 2.6 + NF[2] * 0.3];
      wingC = [wc0[0], sea(wc0) + 0.16 + wob, wc0[2]];
      Xw = [-wind2[0], 0, -wind2[1]]; Yw = [0, 1, 0]; Zw = cross(Xw, Yw);
    } else if (kn > 0.5) {
      // à genoux : genoux et tibias sur le pont, buste droit, face à la route
      var upK = (1 - kn) * 2;                                  // 0 = à genoux, 1 = à mi-chemin en se levant
      var hipsK = np(-0.14 + cxv * 0.4, 0.34 + 0.27 * upK, czv * 0.45);
      var torsK = nrm([NU[0] + NF[0] * (0.16 + cxv * 0.25) + NR[0] * czv * 0.5, NU[1], NU[2] + NF[2] * (0.16 + cxv * 0.25) + NR[2] * czv * 0.5]);
      [-1, 1].forEach(function (sg) {
        var hipS = mad(hipsK, NR, sg * 0.11), knee = bp(0.16, 0.06, sg * 0.14), foot = bp(-0.44, 0.05, sg * 0.14);
        self.limb(hipS, knee, 0.085, suit); self.limb(knee, foot, 0.065, suit); self.ball(knee, 0.078, suit);
        self.drawMesh(self.mBox, basis(self.m, scl(F, 0.24), scl(U, 0.07), scl(Rt, 0.10), mad(foot, F, -0.06)), shoe);
      });
      upperBody(hipsK, torsK, true);
    } else {
      // debout
      var legs = sim.s;
      var hipH = (0.50 + (legs - geo.sMin) * 1.35) * (1 - 0.56 * kn);
      var hips = np(cxv, hipH, czv - face * 0.02);
      var tors = nrm([NU[0] + NF[0] * cxv * 0.35 + NR[0] * czv * 0.55, NU[1], NU[2] + NF[2] * cxv * 0.35 + NR[2] * czv * 0.55]);
      var fb = bp(-geo.xFoot, 0.03, -face * 0.03), ff = bp(geo.xFoot, 0.03, face * 0.02);
      var hipB = mad(hips, NF, -0.11), hipF = mad(hips, NF, 0.11);
      var kneeHintB = add(scl(NR, face * 0.8), scl(NF, -0.5)), kneeHintF = add(scl(NR, face * 0.6), scl(NF, 0.8));
      var kB = ik2(hipB, fb, 0.47, 0.47, kneeHintB), kF = ik2(hipF, ff, 0.47, 0.47, kneeHintF);
      this.limb(hipB, kB, 0.085, suit); this.limb(kB, fb, 0.065, suit);
      this.limb(hipF, kF, 0.085, suit); this.limb(kF, ff, 0.065, suit);
      this.ball(kB, 0.075, suit); this.ball(kF, 0.075, suit);
      this.drawMesh(this.mBox, basis(this.m, scl(F, 0.27), scl(U, 0.07), scl(Rt, 0.11), mad(fb, F, 0.02)), shoe);
      this.drawMesh(this.mBox, basis(this.m, scl(F, 0.27), scl(U, 0.07), scl(Rt, 0.11), mad(ff, F, 0.04)), shoe);
      upperBody(hips, tors, false);
    }
    this.drawMesh(this.mWing, basis(this.m, Xw, Yw, Zw, wingC), null, MAT.wing);
    this.wingPose = { C: wingC, X: Xw, Y: Yw, Z: Zw, O: O, F: F, U: U, R: Rt };      // (pour les essais : où la wing est dessinée)
    this.curMat = MAT.def; this.skipDyn = false;
    // ----- à terre : les gens du port, le joueur à pied, son matériel posé en haut de la cale
    gl.uniform1f(um.uWaterY, -50);
    if (view.pnj) for (var nq in view.pnj) {
      var pq = view.pnj[nq]; if (!this.mPnj[nq]) continue;
      this.drawMesh(this.mPnj[nq], basis(this.m, [Math.sin(pq.cap), 0, -Math.cos(pq.cap)], [0, 1, 0], [Math.cos(pq.cap), 0, Math.sin(pq.cap)], [pq.x - origin[0], pq.y, pq.z - origin[2]]));
    }
    if (view.materiel) {
      var mt = view.materiel, fm = [Math.sin(mt.cap), 0, -Math.cos(mt.cap)], dn = [0, -1, 0];
      var MP = basis(new Float32Array(16), fm, dn, cross(fm, dn), [mt.x - origin[0], mt.y + 0.02, mt.z - origin[2]]);
      this.drawMesh(this.mBoard, MP, null, MAT.board); this.drawMesh(this.mFoil, MP, null, MAT.carbon);
      if (mt.wing) {
        var xw2 = [-wind2[0], 0, -wind2[1]];
        this.drawMesh(this.mWing, basis(this.m, xw2, dn, cross(xw2, dn), [mt.wing[0] - origin[0], mt.wing[1] + (mt.wingH || 0.55), mt.wing[2] - origin[2]]), null, MAT.wing);
      }
    }
    if (view.pied) this.drawWalker(view.pied, origin);

    // ----- sillage : un point tous les 30 cm, là où la planche (trace large) ou le mât (trait fin) coupe la surface
    var wkp = this.wake, now = sim.t, spd = tel.speed || 0, em = null, lastW = wkp.length ? wkp[wkp.length - 1] : null;
    if (view.snap || (lastW && now < lastW.t)) { wkp.length = 0; lastW = null; }
    if (!crashed && !swim && spd > 1.0) {
      if ((tel.support || 0) > 40) {
        em = { p: bp(geo.xTail + 0.3, 0, 0), w: 0.24, g: 0.42, life: 5.0, s: clamp(spd / 6, 0.18, 0.66) * clamp(tel.support / 500, 0.3, 1), c: 0.45 };
      } else if (tel.flying && U[1] > 0.2) {
        var ym = (seaY - O[1] - F[1] * geo.xMast) / U[1], nbr = tel.breach || 0;      // le long du mât, là où il perce la surface
        if (ym < -geo.T && ym > geo.yFoil) {
          em = { p: bp(geo.xMast, ym, 0), w: 0.025 + 0.05 * nbr, g: 0.075 + 0.05 * nbr, life: 1.7 + 0.3 * nbr, s: Math.min(1, 0.24 + 0.035 * spd + 0.09 * nbr), c: 1 };
        }
      }
    }
    var head = null;
    if (em) {
      head = { x: em.p[0] + origin[0], z: em.p[2] + origin[2], t: now, w: em.w, g: em.g, life: em.life, s: em.s, c: em.c, brk: !lastW || !!lastW.end || now - lastW.t > 0.6 };
      if (head.brk || (head.x - lastW.x) * (head.x - lastW.x) + (head.z - lastW.z) * (head.z - lastW.z) > 0.09) {
        wkp.push(head); head = null;
      }
    } else if (lastW) lastW.end = true;
    while (wkp.length && now - wkp[0].t > wkp[0].life) wkp.shift();
    if (wkp.length > WAKE_MAX) wkp.splice(0, wkp.length - WAKE_MAX);

    // ----- eau
    var wv = sim.wv || [], wk = this.wk, TWO_PI = 2 * Math.PI, nS = 0, nC = 3, swA = 0, slot;
    for (i = 0; i < NWAVE * 4; i++) wk[i] = 0;
    for (i = 0; i < wv.length; i++) {
      var w = wv[i];
      if (w.swell) { if (nS >= 3) continue; slot = nS++; swA += w.a; } else { if (nC >= NWAVE) continue; slot = nC++; }
      var ph0 = (w.kx * origin[0] + w.kz * origin[2] - w.om * sim.t + w.ph) % TWO_PI;
      wk[slot * 4] = w.kx; wk[slot * 4 + 1] = w.kz; wk[slot * 4 + 2] = ph0; wk[slot * 4 + 3] = w.a;
    }
    gl.useProgram(this.pWater.p);
    gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.wBuf); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    var uw = this.pWater.u;
    gl.uniformMatrix4fv(uw.uVP, false, this.vp);
    gl.uniform2f(uw.uOrigin, origin[0], origin[2]);
    gl.uniform4fv(uw.uWk, wk); gl.uniform1f(uw.uSwA, swA);
    gl.uniform1f(uw.uFoam, swA > 0.05 ? clamp((sim.env.windSpeed - 6.5) / 5, 0, 1) : 0);
    gl.uniform1f(uw.uTime, sim.t); gl.uniform1f(uw.uLin, 160); gl.uniform1f(uw.uRange, 5800);
    gl.uniform3fv(uw.uCam, this.camPos); gl.uniform3fv(uw.uLight, this.light);
    gl.uniform2fv(uw.uWind, wind2); gl.uniform1f(uw.uW0, sim.env.windSpeed); gl.uniform1f(uw.uGust, sim.env.gust);
    gl.uniform3fv(uw.uSkyH, this.skyH); gl.uniform3fv(uw.uSkyZ, this.skyZ); gl.uniform3fv(uw.uDeep, this.deep); gl.uniform3fv(uw.uFog, this.fog);
    gl.uniform3fv(uw.uScat, this.scat); gl.uniform3fv(uw.uSun, this.sun);
    // moutons : selon le vent, moins nombreux sur une eau abritée
    gl.uniform1f(uw.uCaps, clamp((sim.env.windSpeed - 4.5) / 9, 0, 1) * (0.55 + 0.45 * clamp(8 * (sim.env.chop || 0) + 1.2 * swA, 0, 1)));
    var L = this.light, hb = Math.max(0, O[1] - seaY);
    gl.uniform4f(uw.uShA, O[0] - L[0] * hb / L[1], O[2] - L[2] * hb / L[1], 1.25, 0.34 / (1 + hb * 0.5));
    var hwY = Math.max(0, wingC[1] - seaY);
    gl.uniform4f(uw.uShB, wingC[0] - L[0] * hwY / L[1], wingC[2] - L[2] * hwY / L[1], 1.9, 0.20 / (1 + hwY * 0.25));
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
    gl.drawArrays(gl.TRIANGLES, 0, this.wN);

    // ----- décalques posés sur l'eau : hauts-fonds et ressac autour des îles, puis le sillage
    gl.useProgram(this.pDecal.p);
    gl.enableVertexAttribArray(1);
    var ud = this.pDecal.u, sh2;
    gl.uniformMatrix4fv(ud.uVP, false, this.vp); gl.uniform4fv(ud.uWk, wk);
    gl.uniform3fv(ud.uCam, this.camPos); gl.uniform3fv(ud.uFog, this.fog); gl.uniform2f(ud.uOrigin, origin[0], origin[2]);
    gl.uniform1f(ud.uTime, sim.t % 4000); gl.uniform1f(ud.uLum, this.foamLum);
    for (i = 0; i < this.shore.length; i++) {
      sh2 = this.shore[i];
      if ((sh2.x - Ow[0]) * (sh2.x - Ow[0]) + (sh2.z - Ow[2]) * (sh2.z - Ow[2]) > 3600 * 3600) continue;
      gl.uniform2f(ud.uOff, sh2.x - origin[0], sh2.z - origin[2]);
      gl.bindBuffer(gl.ARRAY_BUFFER, sh2.m.b);
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 28, 12);
      gl.drawArrays(gl.TRIANGLES, 0, sh2.m.n);
    }
    for (i = 0; i < this.markDecals.length; i++) {
      sh2 = this.markDecals[i];
      gl.uniform2f(ud.uOff, sh2.x - origin[0], sh2.z - origin[2]);
      gl.bindBuffer(gl.ARRAY_BUFFER, sh2.m.b);
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 28, 12);
      gl.drawArrays(gl.TRIANGLES, 0, sh2.m.n);
    }
    var nwv = this.wakeMesh(now, origin, head);
    if (nwv > 0) {
      gl.uniform2f(ud.uOff, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.wakeBuf); gl.bufferData(gl.ARRAY_BUFFER, this.wakeData.subarray(0, nwv * 7), gl.DYNAMIC_DRAW);
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 28, 12);
      gl.drawArrays(gl.TRIANGLES, 0, nwv);
    }

    // ----- embruns
    this.stepParticles(dt, sim);
    var n = this.pt.length;
    if (n > 0) {
      var d = this.ptData, p;
      for (i = 0; i < n; i++) {
        p = this.pt[i];
        d[i * 5] = p.x - origin[0]; d[i * 5 + 1] = p.y; d[i * 5 + 2] = p.z - origin[2]; d[i * 5 + 3] = p.s;
        d[i * 5 + 4] = 0.75 * (1 - p.t / p.l);
      }
      gl.useProgram(this.pPt.p);
      gl.enableVertexAttribArray(1);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.ptBuf); gl.bufferData(gl.ARRAY_BUFFER, d.subarray(0, n * 5), gl.DYNAMIC_DRAW);
      gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 20, 0); gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 20, 16);
      gl.uniformMatrix4fv(this.pPt.u.uVP, false, this.vp);
      gl.uniform1f(this.pPt.u.uScale, this.canvas.height * 0.9);
      gl.uniform3f(this.pPt.u.uLum, this.foamLum, this.foamLum, this.foamLum);
      gl.drawArrays(gl.POINTS, 0, n);
    }
    gl.depthMask(true); gl.disable(gl.BLEND);
  };

  root.FoilRenderer = FoilRenderer;
})(typeof self !== 'undefined' ? self : this);
