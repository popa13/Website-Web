/*
 * FoilFormes — les formes du décor et du matériel : tout est construit par le programme, aucun modèle à charger
 * ------------------------------------------------------------------
 * Vecteurs et matrices, bâtisseurs de maillages (triangles : position, normale, couleur) et de décalques posés sur l'eau ;
 * îles, phare, jetée, bateaux, hameau ; planche, foil et wing ; membres du rider ; reliefs, arbres et bâtiments des
 * destinations. js/render.js envoie ces maillages à la carte graphique et les éclaire.
 */
(function (root) {
  'use strict';
  var DEG = Math.PI / 180;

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
  // (le relief lui-même est dans js/village.js)
  var V = root.FoilVillage, islandR = V.islandR, islandH = V.islandH;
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
    // des planches en travers, chacune de sa teinte et de sa longueur, sur deux longerons
    for (i = 0, t = 0; t < L - 0.05; i++, t += 0.34) {
      var c = lerp3(wood2, wood, 0.35 + 0.95 * hash(i * 1.37)), w = W + 0.05 * hash(i * 2.9), y = 1.75 - 0.012 * hash(i * 5.3);
      mb.quad(P(t, -w, y), P(t, w, y), P(t + 0.318, w, y), P(t + 0.318, -w, y), c);
      mb.quad(P(t, -w, y - 0.07), P(t + 0.318, -w, y - 0.07), P(t + 0.318, -w, y), P(t, -w, y), wood2); mb.quad(P(t, w, y - 0.07), P(t, w, y), P(t + 0.318, w, y), P(t + 0.318, w, y - 0.07), wood2);
    }
    mb.obox(P, 0, L, -W + 0.16, -W + 0.36, 1.36, 1.665, scl(wood2, 0.8)); mb.obox(P, 0, L, W - 0.36, W - 0.16, 1.36, 1.665, scl(wood2, 0.8));
    for (t = 2; t <= L; t += 6) for (i = -1; i <= 1; i += 2) { mb.tube(P(t, i * (W - 0.02), -2.5), P(t, i * (W - 0.02), 2.34), 0.17, 0.155, wood2, 11); mb.tube(P(t, i * (W - 0.02), 2.34), P(t, i * (W - 0.02), 2.42), 0.155, 0.10, wood, 11); mb.disc(P(t, i * (W - 0.02), 2.42), 0.10, wood, 11); }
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

  // ---------------- cinématique inverse à deux segments ----------------
  function ik2(a, b, l1, l2, hint) {
    var d = sub(b, a), L = len(d), mx = l1 + l2 - 0.005;
    if (L > mx) { L = mx; }
    var dir = nrm(d);
    var ca = clamp((l1 * l1 + L * L - l2 * l2) / (2 * l1 * Math.max(L, 0.05)), -1, 1), sa = Math.sqrt(1 - ca * ca);
    var perp = nrm(sub(hint, scl(dir, dot(hint, dir))));
    return add(a, add(scl(dir, l1 * ca), scl(perp, l1 * sa)));
  }

  // ------------------------------------------------------------------
  // Surfaces lissées
  // ------------------------------------------------------------------
  // Nappe : grille de points P[i][j], ombrée en continu. col : couleur, ou fonction (i, j) → couleur de la maille ; o.ferme : la dernière
  // colonne rejoint la première ; o.sens = -1 : normales de l'autre côté.
  MeshBuilder.prototype.nappe = function (P, col, o) {
    o = o || {};
    var n = P.length, m = P[0].length, N = [], i, j, a, b, c, d, u, w, nr, k, f = typeof col === 'function', s = o.sens || 1, mm = o.ferme ? m : m - 1, cc;
    for (i = 0; i < n; i++) {
      N.push([]);
      for (j = 0; j < m; j++) {
        a = P[i > 0 ? i - 1 : 0][j]; b = P[i < n - 1 ? i + 1 : n - 1][j];
        c = o.ferme ? P[i][(j + m - 1) % m] : P[i][j > 0 ? j - 1 : 0]; d = o.ferme ? P[i][(j + 1) % m] : P[i][j < m - 1 ? j + 1 : m - 1];
        u = sub(b, a); w = sub(d, c);
        if (len(w) < 1e-6) { k = i === 0 ? 1 : i - 1; c = o.ferme ? P[k][(j + m - 1) % m] : P[k][j > 0 ? j - 1 : 0]; d = o.ferme ? P[k][(j + 1) % m] : P[k][j < m - 1 ? j + 1 : m - 1]; w = sub(d, c); }      // pôle
        nr = cross(u, w); N[i].push(len(nr) < 1e-12 ? [0, 1, 0] : scl(nrm(nr), s));
      }
    }
    // surface fermée : les normales vont vers le dehors, quel que soit le sens dans lequel les anneaux ont été décrits
    if (o.ferme) {
      u = 0; for (i = 0; i < n; i++) { c = [0, 0, 0]; for (j = 0; j < m; j++) c = mad(c, P[i][j], 1 / m); for (j = 0; j < m; j++) u += dot(N[i][j], sub(P[i][j], c)); }
      if (u < 0) for (i = 0; i < n; i++) for (j = 0; j < m; j++) N[i][j] = scl(N[i][j], -1);
    }
    for (i = 0; i < n - 1; i++) for (j = 0; j < mm; j++) {
      k = (j + 1) % m; cc = f ? col(i, j) : col; if (!cc) continue;
      this.v(P[i][j], N[i][j], cc); this.v(P[i + 1][j], N[i + 1][j], cc); this.v(P[i + 1][k], N[i + 1][k], cc);
      this.v(P[i][j], N[i][j], cc); this.v(P[i + 1][k], N[i + 1][k], cc); this.v(P[i][k], N[i][k], cc);
    }
  };
  // Tube le long d'une ligne brisée, rayon r (nombre ou fonction du rang), bouts arrondis
  MeshBuilder.prototype.tuyau = function (pts, r, col, cotes, plat) {
    var n = pts.length, i, j, t, u, w, ref, P = [], R, q, a, bout = [[-1, 0.02], [-0.7, 0.71], [0, 1]], B, m = cotes || 8, x;
    function rr(k) { return typeof r === 'function' ? r(k) : r; }
    t = nrm(sub(pts[1], pts[0])); ref = Math.abs(t[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]; u = nrm(cross(t, ref));
    function anneau(c, tg, ray) { q = []; w = cross(tg, u); for (j = 0; j < m; j++) { a = j / m * 2 * Math.PI; q.push(add(c, add(scl(u, ray * Math.cos(a)), scl(w, ray * Math.sin(a))))); } P.push(q); }
    for (i = 0; i < n; i++) {
      t = nrm(sub(pts[Math.min(n - 1, i + 1)], pts[Math.max(0, i - 1)])); u = nrm(sub(u, scl(t, dot(u, t)))); R = rr(i);
      if (i === 0 && !plat) for (x = 0; x < 2; x++) { B = bout[x]; anneau(mad(pts[0], t, B[0] * R), t, R * B[1]); }
      anneau(pts[i], t, R);
      if (i === n - 1 && !plat) for (x = 1; x >= 0; x--) { B = bout[x]; anneau(mad(pts[i], t, -B[0] * R), t, R * B[1]); }
    }
    this.nappe(P, col, { ferme: true, sens: 1 });
  };

  // ------------------------------------------------------------------
  // Le matériel. Repère de la planche : x vers le nez, y vers le haut (le pont est à 0), z à tribord.
  // ------------------------------------------------------------------
  var BLEUNUIT = [0.07, 0.12, 0.22], EMERAUDE = [0.07, 0.66, 0.31], SAPIN = [0.02, 0.44, 0.22], TENDRE = [0.74, 0.95, 0.55], HUBLOT = [0.80, 0.93, 0.95];
  // Les livrées : a et b, les deux teintes de la toile ; c, la bande claire ; n, le bord d'attaque et les oreilles ; gilet, casque ; css, la
  // couleur du joueur à l'écran. La première est celle du joueur (les verts de l'affiche) ; les suivantes, celles des autres riders.
  var LIVREES = [
    { nom: 'Émeraude', a: EMERAUDE, b: SAPIN, c: TENDRE, n: BLEUNUIT, gilet: [0.03, 0.38, 0.45], casque: [1.0, 0.36, 0.06], css: '#35d07f' },
    { nom: 'Corail', a: [0.95, 0.26, 0.20], b: [0.68, 0.10, 0.12], c: [1.0, 0.80, 0.66], n: [0.20, 0.05, 0.08], gilet: [0.62, 0.10, 0.10], casque: [0.96, 0.96, 0.94], css: '#ff6a55' },
    { nom: 'Azur', a: [0.12, 0.47, 0.95], b: [0.05, 0.24, 0.66], c: [0.72, 0.90, 1.0], n: [0.04, 0.08, 0.20], gilet: [0.06, 0.20, 0.55], casque: [0.98, 0.83, 0.10], css: '#58a6ff' },
    { nom: 'Soleil', a: [1.0, 0.77, 0.10], b: [0.95, 0.52, 0.04], c: [1.0, 0.96, 0.72], n: [0.16, 0.12, 0.10], gilet: [0.80, 0.42, 0.04], casque: [0.12, 0.30, 0.75], css: '#ffc93c' },
    { nom: 'Violette', a: [0.56, 0.28, 0.86], b: [0.33, 0.13, 0.58], c: [0.92, 0.80, 1.0], n: [0.10, 0.05, 0.18], gilet: [0.32, 0.12, 0.52], casque: [0.55, 0.92, 0.60], css: '#b483f5' },
    { nom: 'Lagon', a: [0.10, 0.80, 0.80], b: [0.02, 0.50, 0.58], c: [0.98, 0.92, 0.70], n: [0.03, 0.18, 0.24], gilet: [0.02, 0.42, 0.46], casque: [0.98, 0.40, 0.45], css: '#3fd8d6' },
    { nom: 'Braise', a: [0.96, 0.42, 0.06], b: [0.14, 0.13, 0.15], c: [1.0, 0.80, 0.30], n: [0.07, 0.07, 0.08], gilet: [0.16, 0.15, 0.17], casque: [0.96, 0.42, 0.06], css: '#ff8b2e' },
    { nom: 'Écume', a: [0.94, 0.95, 0.95], b: [0.66, 0.73, 0.79], c: [0.94, 0.30, 0.26], n: [0.12, 0.17, 0.25], gilet: [0.62, 0.68, 0.74], casque: [0.90, 0.20, 0.18], css: '#dfe8ee' }
  ];
  function rocker(xi) { if (xi > 0.3) { var a = (xi - 0.3) / 0.7; return 0.09 * a * a; } if (xi < -0.75) { var b = (-xi - 0.75) / 0.25; return 0.02 * b * b; } return 0; }
  function contourPlanche(B, xi) { return 0.5 * B.W * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(xi), 2.6)), 0.55); }
  function buildBoard(geo, liv) {
    var EMERAUDE = (liv || LIVREES[0]).a, BLEUNUIT = (liv || LIVREES[0]).n;                              // (les deux couleurs de la livrée)
    var mb = new MeshBuilder(), B = geo.gear.board, T = geo.T, N = 44, i, j, P = [], st = [];
    // coupe : (part de la demi-largeur, part de l'épaisseur), du milieu du pont au milieu de la carène ; les rails sont ronds
    var C = [[0, 1], [0.30, 1], [0.58, 0.995], [0.76, 0.975], [0.87, 0.925], [0.945, 0.83], [0.985, 0.69], [1, 0.53], [0.985, 0.37], [0.945, 0.22], [0.87, 0.10], [0.76, 0.03], [0.5, 0], [0, 0]], M = C.length;
    for (i = 0; i <= N; i++) {
      var xi = -Math.cos(Math.PI * i / N) * 0.997, hw = Math.max(contourPlanche(B, xi), 0.004), bord = Math.pow(Math.abs(xi), 9);      // stations serrées vers les bouts
      var yt = rocker(xi) * 0.85 - 0.030 * bord, yb = -T + rocker(xi) + 0.045 * bord, x = geo.xTail + (xi + 1) / 2 * B.L, q = [];
      for (j = 0; j < M; j++) q.push([x, yb + (yt - yb) * C[j][1], C[j][0] * hw]);
      for (j = M - 2; j > 0; j--) q.push([x, yb + (yt - yb) * C[j][1], -C[j][0] * hw]);
      P.push(q); st.push({ xi: xi, x: x, hw: hw, yt: yt });
    }
    var blanc = [0.95, 0.96, 0.94], jaune = [0.98, 0.70, 0.08], R = 2 * (M - 1);
    mb.nappe(P, function (i, j) {
      var k = j < M - 1 ? j : R - 1 - j, xm = (st[i].xi + st[i + 1].xi) / 2;
      if (k >= 8) return jaune; if (k === 7) return BLEUNUIT;                                     // la carène jaune, un filet bleu nuit au milieu du rail
      if (xm > 0.62 && k < 6) return (xm > 0.70 && xm < 0.76) || (xm > 0.80 && xm < 0.83) ? EMERAUDE : blanc;      // deux bandes au nez
      if (xm < -0.86 && k < 6) return EMERAUDE;
      return blanc;
    }, { ferme: true, sens: 1 });
    // le tapis de mousse, sous les pieds
    P = []; var x0 = -0.56, x1 = 0.54, K = 30, Q = 12;
    for (i = 0; i <= K; i++) {
      var xx = x0 + (x1 - x0) * i / K, xk = clamp((xx - geo.xTail) / B.L * 2 - 1, -1, 1), h2 = contourPlanche(B, xk) * 0.80, yy = rocker(xk) * 0.85, b2 = (i === 0 || i === K) ? 0 : 1, r2 = [];
      for (j = 0; j <= Q; j++) r2.push([xx, yy + ((j === 0 || j === Q) ? 0 : b2) * 0.007 + 0.0015, h2 * (-1 + 2 * j / Q)]);
      P.push(r2);
    }
    mb.nappe(P, function (i, j) { return (i === 0 || i === K - 1 || j === 0 || j === Q - 1) ? [0.05, 0.40, 0.21] : ((i + j) % 2 ? [0.155, 0.175, 0.20] : [0.125, 0.145, 0.17]); }, { sens: 1 });
    return mb;
  }
  // coupe d'aile symétrique (épaisseur relative t) : n points du bord d'attaque (0) au bord de fuite (1) puis retour
  function profil(n, t) {
    var q = [], i, x, y; function e(x) { return 5 * t * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x * x * x - 0.1036 * x * x * x * x); }
    for (i = 0; i <= n; i++) { x = 0.5 - 0.5 * Math.cos(Math.PI * i / n); q.push([x, e(x)]); }
    for (i = n - 1; i > 0; i--) { x = 0.5 - 0.5 * Math.cos(Math.PI * i / n); y = -e(x); q.push([x, y]); }
    return q;
  }
  function buildFoil(geo) {
    var mb = new MeshBuilder(), carbone = [0.055, 0.060, 0.070], carbone2 = [0.085, 0.092, 0.105], ch = geo.gear.mast.chord, yF = geo.yFoil, i, k, S, P = [], q;
    // le mât : une aile verticale, un peu plus large en haut, évasée contre la planche et contre le fuselage
    S = profil(8, 0.115);
    for (i = 0; i <= 14; i++) {
      var f = i / 14, y = yF + (-geo.T - yF) * f, c = ch * (0.96 + 0.08 * f + 0.20 * Math.pow(f, 26) + 0.10 * Math.pow(1 - f, 22)), ep = 1 + 1.4 * Math.pow(f, 26) + 0.8 * Math.pow(1 - f, 22);
      P.push(S.map(function (s) { return [geo.xMast + c * (0.5 - s[0]), y, s[1] * c * ep]; }));
    }
    mb.nappe(P, function (i) { return i === 11 || i === 12 ? [0.05, 0.42, 0.22] : carbone; }, { ferme: true, sens: 1 });
    // fuselage effilé
    var xa = geo.xStab - 0.075, xb = geo.xWing + 0.155, pts = [];
    for (i = 0; i <= 12; i++) pts.push([xa + (xb - xa) * i / 12, yF, 0]);
    mb.tuyau(pts, function (k) { var u = k / 12; return 0.0165 * (u < 0.15 ? 0.62 + 2.5 * u : (u > 0.86 ? 1 - 4.2 * (u - 0.86) : 1)); }, carbone2, 10);
    // aile avant et stabilisateur : plan elliptique, flèche, bouts tombants
    function aile(xc, span, c0, fleche, tombe, ep, col, K) {
      var Q = [], Sx = profil(9, ep), z, e, cc, le, y, t;
      for (k = 0; k <= K; k++) {
        t = -1 + 2 * k / K; e = Math.sin(t * Math.PI / 2) * 0.9995; z = span * 0.5 * e;                                // stations serrées vers les bouts
        cc = Math.max(0.010, c0 * Math.pow(Math.max(0, 1 - e * e), 0.5)); le = xc + 0.30 * c0 - fleche * Math.pow(Math.abs(e), 1.6) - (c0 - cc) * 0.32;
        y = yF - tombe * Math.pow(Math.abs(e), 2.6);
        Q.push(Sx.map(function (s) { return [le - s[0] * cc, y + s[1] * cc + 0.05 * cc * s[0] * (1 - s[0]) * 4 * 0.35, z]; }));
      }
      mb.nappe(Q, function (i, j) { var u = Math.abs((i + 0.5) / K * 2 - 1); return u > 0.86 ? [0.05, 0.42, 0.22] : (u > 0.80 ? [0.85, 0.87, 0.86] : col); }, { ferme: true, sens: -1 });
    }
    var gris = [0.36, 0.39, 0.42];                                                       // gris clair : le foil se voit au travers de l'eau
    aile(geo.xWing, geo.wingSpan, geo.wingChord, 0.07, 0.045, 0.115, gris, 30);
    aile(geo.xStab, geo.stabSpan, 4 * geo.gear.stab.S / (Math.PI * geo.stabSpan), 0.025, -0.018, 0.09, gris, 18);
    return mb;
  }
  // La wing (repère local : X vers le bord d'attaque, Y côté extrados, Z envergure ; origine aux poignées). La toile est bombée entre le bord
  // d'attaque et le bord de fuite, plus au milieu qu'aux oreilles. Couleurs de l'affiche de l'accueil : deux verts (émeraude et sapin), une
  // bande vert tendre de chaque côté, les oreilles, le bord d'attaque et la latte en bleu nuit ; deux hublots de part et d'autre de la latte.
  function cordeWing(geo) { return 1.22 * geo.wS / geo.wSpan; }
  function bordsWing(cR, bw, t) { var t2 = t * t, y = -0.135 * bw * t2; return { le: [cR * 0.52 - 0.42 * cR * t2, y, bw * 0.5 * t], te: [-cR * 0.48 * (1 - 0.80 * t2), y, bw * 0.5 * t * 0.97] }; }
  function buildWing(geo, hublots, liv) {                                       // hublots : seulement les deux fenêtres, dessinées à part, en transparence
    var mb = new MeshBuilder(), bw = geo.wSpan, cR = cordeWing(geo), K = 48, NC = 14, i, j, P = [], b, t, col = [], le = [], u;
    liv = liv || LIVREES[0]; var EMERAUDE = liv.a, SAPIN = liv.b, TENDRE = liv.c, BLEUNUIT = liv.n;
    function toile(b, u, t) { var p = lerp3(b.le, b.te, u); p[1] += (0.105 * Math.sin(Math.PI * u) * (1.24 - 0.50 * u) + 0.050 * (1 - u)) * (1 - 0.62 * t * t); return p; }
    for (i = 0; i <= K; i++) {
      t = -1 + 2 * i / K; b = bordsWing(cR, bw, t); var q = [];
      for (j = 0; j <= NC; j++) { u = Math.pow(j / NC, 1.15); q.push(toile(b, u, t)); }
      P.push(q); le.push(b.le);
    }
    for (i = 0; i < K; i++) {
      var pan = Math.floor(Math.min(i, K - 1 - i) / 2);                                              // douze panneaux de chaque côté
      col.push(pan < 1 ? BLEUNUIT : ((pan === 4 || pan === 5) ? TENDRE : (pan % 4 < 2 ? EMERAUDE : SAPIN)));
    }
    mb.nappe(P, function (i, j) {
      var a = Math.abs((i + 0.5) / K * 2 - 1);
      if (a > 0.085 && a < 0.27 && j >= 4 && j <= 8) return hublots ? HUBLOT : null;
      if (hublots) return null;
      if (j >= NC - 1 && a > 0.78) return BLEUNUIT;
      return col[i];
    }, { sens: -1 });
    if (hublots) return mb;
    // ourlet du bord de fuite, lattes près des oreilles (posées sur l'extrados, sans percer la toile)
    var l = []; for (i = 0; i <= K; i++) l.push(P[i][NC]); mb.tuyau(l, 0.009, BLEUNUIT, 5, true);
    [7, 11, K - 7, K - 11].forEach(function (i) { l = []; for (j = 8; j <= NC; j++) l.push(add(P[i][j], [0, 0.013, 0])); mb.tuyau(l, 0.008, [0.90, 0.93, 0.92], 5); });
    // hublots : un cadre
    // bord d'attaque gonflé, latte centrale, leurs renforts clairs
    mb.tuyau(le, function (k) { return lerp(0.122, 0.040, Math.pow(Math.abs(-1 + 2 * k / K), 1.25)); }, BLEUNUIT, 14);
    [-0.34, 0.34].forEach(function (t) { var b0 = bordsWing(cR, bw, t - 0.012), b1 = bordsWing(cR, bw, t + 0.012); mb.tuyau([b0.le, b1.le], lerp(0.122, 0.040, Math.pow(0.34, 1.25)) + 0.004, TENDRE, 14, true); });
    mb.tuyau([[cR * 0.50, 0.005, 0], [cR * 0.25, 0, 0], [0, 0, 0], [-cR * 0.25, 0.004, 0], [-cR * 0.47, 0.012, 0]], function (k) { return [0.082, 0.080, 0.074, 0.062, 0.040][k]; }, BLEUNUIT, 12);
    // poignées : deux arceaux sous la latte, et celle du bord d'attaque (la wing dans une main)
    function arceau(x0, x1, y) { var pts = [], k; for (k = 0; k <= 8; k++) { var a = Math.PI * k / 8; pts.push([(x0 + x1) / 2 + (x1 - x0) / 2 * Math.cos(a), y - 0.052 * Math.pow(Math.sin(a), 0.6), 0]); } mb.tuyau(pts, 0.0145, [0.10, 0.11, 0.13], 7); }
    arceau(0.13, 0.34, -0.052); arceau(-0.41, -0.19, -0.050); arceau(cR * 0.52 + 0.02, cR * 0.52 + 0.15, 0.02);
    return mb;
  }

  // ------------------------------------------------------------------
  // Le rider : tronc, gilet, bras et jambes sont recalculés à chaque image, d'un seul tenant (les genoux et les coudes plient sans se casser) ;
  // la tête casquée, les mains et les chaussons sont des maillages fixes.
  // ------------------------------------------------------------------
  var S_M = 12, R_M = 19, S_T = 18, R_T = 13, R_G = 15;                                        // membres : côtés, anneaux ; tronc et gilet
  // profils : [position, rayon, aplatissement, décalage vers l'arrière du pli] — position de 0 (attache) à 1 (coude, genou) puis 2 (poignet, cheville)
  var JAMBE = [[0, 0.092, 1.05, 0.004], [0.35, 0.086, 1.06, 0.004], [0.75, 0.068, 1.02, 0], [1, 0.0605, 1.05, -0.004], [1.18, 0.058, 1.02, 0.006], [1.38, 0.0585, 1.02, 0.012], [1.70, 0.043, 1, 0.006], [2, 0.037, 1, 0]];
  var BRAS = [[0, 0.066, 1, 0], [0.18, 0.061, 1.02, 0], [0.55, 0.049, 1.06, -0.002], [0.9, 0.041, 1, 0], [1.05, 0.0405, 1, 0], [1.3, 0.0435, 1.05, 0], [1.7, 0.034, 1.10, 0], [2, 0.0265, 1.18, 0]];
  function lireProfil(T, s, c) { var i = 0; while (i < T.length - 2 && s > T[i + 1][0]) i++; var a = T[i], b = T[i + 1], u = clamp((s - a[0]) / (b[0] - a[0]), 0, 1); u = u * u * (3 - 2 * u); return a[c] + (b[c] - a[c]) * u; }
  var TABLES = {}; [['J', JAMBE], ['B', BRAS]].forEach(function (t) { var o = [], k; for (k = 0; k < R_M; k++) { var s = Math.max(0, 2 * (k - 2) / (R_M - 3));      // (rangs 0 et 1 : le bout arrondi de l'attache)
    o.push([s, lireProfil(t[1], s, 1), lireProfil(t[1], s, 2), lireProfil(t[1], s, 3)]); } TABLES[t[0]] = o; });
  // tronc : [hauteur au-dessus des hanches, demi-largeur, demi-profondeur, décalage vers l'avant]
  var TRONC = [[-0.13, 0.02, 0.02, 0], [-0.115, 0.095, 0.080, 0], [-0.05, 0.150, 0.112, -0.004], [0.02, 0.158, 0.118, -0.006], [0.10, 0.141, 0.103, 0], [0.18, 0.140, 0.102, 0.004], [0.27, 0.156, 0.112, 0.006], [0.36, 0.174, 0.120, 0.006], [0.44, 0.176, 0.112, 0.002], [0.495, 0.142, 0.092, -0.004], [0.535, 0.082, 0.066, -0.006], [0.575, 0.056, 0.056, 0], [0.64, 0.052, 0.054, 0.006]];
  // gilet matelassé : trois sillons entre les boudins (rangs 3, 6 et 9)
  var GILET = [[0.053, 0.146, 0.112, 0], [0.060, 0.165, 0.128, 0], [0.110, 0.168, 0.131, 0.003], [0.124, 0.160, 0.123, 0.004], [0.138, 0.168, 0.130, 0.005], [0.190, 0.170, 0.133, 0.007], [0.204, 0.162, 0.125, 0.008], [0.218, 0.172, 0.133, 0.008], [0.280, 0.185, 0.140, 0.010], [0.294, 0.178, 0.133, 0.010], [0.308, 0.189, 0.142, 0.010], [0.380, 0.196, 0.142, 0.008], [0.440, 0.190, 0.131, 0.002], [0.490, 0.152, 0.108, -0.004], [0.497, 0.128, 0.084, -0.004]];
  function Rider() {
    var nv = 4 * R_M * S_M + (R_T + R_G) * S_T, ix = [], b = 0, k, i, j; this.v = new Float32Array(nv * 10); this.k = 0;
    function grille(R, S) { for (i = 0; i < R - 1; i++) for (j = 0; j < S; j++) { var a = b + i * S + j, c = b + i * S + (j + 1) % S; ix.push(a, a + S, c + S, a, c + S, c); } b += R * S; }
    for (k = 0; k < 4; k++) grille(R_M, S_M); grille(R_T, S_T); grille(R_G, S_T);
    this.ix = new Uint16Array(ix);
  }
  var CO = [], SI = [], CT = [], ST = []; (function () { var i; for (i = 0; i < S_M; i++) { CO.push(Math.cos(2 * Math.PI * i / S_M)); SI.push(Math.sin(2 * Math.PI * i / S_M)); } for (i = 0; i < S_T; i++) { CT.push(Math.cos(2 * Math.PI * i / S_T)); ST.push(Math.sin(2 * Math.PI * i / S_T)); } })();
  Rider.prototype.debut = function () { this.k = 0; };
  // membre A → B → C (épaule, coude, poignet ou hanche, genou, cheville), T = 'J' ou 'B' ; c1, c2 : couleurs du haut et du bas ; c3 : liseré
  Rider.prototype.membre = function (A, B, C, T, c1, c2, c3) {
    var v = this.v, k = this.k, tab = TABLES[T], i, j, s, e, w, px, py, pz, tx, ty, tz, l;
    var d1x = B[0] - A[0], d1y = B[1] - A[1], d1z = B[2] - A[2], l1 = Math.sqrt(d1x * d1x + d1y * d1y + d1z * d1z) || 1e-6, d2x = C[0] - B[0], d2y = C[1] - B[1], d2z = C[2] - B[2], l2 = Math.sqrt(d2x * d2x + d2y * d2y + d2z * d2z) || 1e-6;
    // normale au plan du pli (stable : si le membre est droit, une direction quelconque)
    var bx = d1y * d2z - d1z * d2y, by = d1z * d2x - d1x * d2z, bz = d1x * d2y - d1y * d2x; l = Math.sqrt(bx * bx + by * by + bz * bz);
    if (l < 1e-5 * l1 * l2 + 1e-9) { if (Math.abs(d1y) < 0.9 * l1) { bx = -d1z; by = 0; bz = d1x; } else { bx = 0; by = -d1z; bz = d1y; } l = Math.sqrt(bx * bx + by * by + bz * bz); }
    bx /= l; by /= l; bz /= l;
    var h = 0.30;                                                                                // part de chaque segment prise par l'arrondi du pli
    for (i = 0; i < R_M; i++) {
      s = tab[i][0];
      if (s <= 1 - h) { px = A[0] + d1x * s; py = A[1] + d1y * s; pz = A[2] + d1z * s; tx = d1x / l1; ty = d1y / l1; tz = d1z / l1; }
      else if (s >= 1 + h) { w = s - 1; px = B[0] + d2x * w; py = B[1] + d2y * w; pz = B[2] + d2z * w; tx = d2x / l2; ty = d2y / l2; tz = d2z / l2; }
      else { // Bézier quadratique de part et d'autre du pli
        w = (s - 1 + h) / (2 * h); e = 1 - w; var ax = B[0] - d1x * h, ay = B[1] - d1y * h, az = B[2] - d1z * h, cx = B[0] + d2x * h, cy = B[1] + d2y * h, cz = B[2] + d2z * h;
        px = e * e * ax + 2 * e * w * B[0] + w * w * cx; py = e * e * ay + 2 * e * w * B[1] + w * w * cy; pz = e * e * az + 2 * e * w * B[2] + w * w * cz;
        tx = e * (B[0] - ax) + w * (cx - B[0]); ty = e * (B[1] - ay) + w * (cy - B[1]); tz = e * (B[2] - az) + w * (cz - B[2]); l = Math.sqrt(tx * tx + ty * ty + tz * tz) || 1; tx /= l; ty /= l; tz /= l;
      }
      var qx = by * tz - bz * ty, qy = bz * tx - bx * tz, qz = bx * ty - by * tx;                 // dans le plan du pli, vers l'extérieur ou l'intérieur
      var r = tab[i][1], ap = tab[i][2], dc = -tab[i][3], bout = i > 1 ? 0 : (i ? 0.70 : 1), pente = i > 2 && i < R_M - 1 ? (tab[i + 1][1] - tab[i - 1][1]) / ((tab[i + 1][0] - tab[i - 1][0]) * (s < 1 ? l1 : l2)) : 0;
      px += qx * dc - tx * r * bout * 0.95; py += qy * dc - ty * r * bout * 0.95; pz += qz * dc - tz * r * bout * 0.95; if (bout) { r *= Math.sqrt(1 - bout * bout) + 0.002; pente = bout > 0.9 ? 40 : 1; }
      var col = i === 0 ? c1 : (Math.abs(s - 1.0) < 0.01 && c3 ? c3 : (s < 1 ? c1 : c2)); if (c3 && i === R_M - 1) col = c3;
      for (j = 0; j < S_M; j++) {
        var ca = CO[j], sa = SI[j], nx = bx * ca + qx * sa, ny = by * ca + qy * sa, nz = bz * ca + qz * sa;
        v[k++] = px + r * (bx * ca + qx * sa * ap); v[k++] = py + r * (by * ca + qy * sa * ap); v[k++] = pz + r * (bz * ca + qz * sa * ap);
        nx -= tx * pente; ny -= ty * pente; nz -= tz * pente; l = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);
        v[k++] = nx * l; v[k++] = ny * l; v[k++] = nz * l; v[k++] = col[0]; v[k++] = col[1]; v[k++] = col[2]; v[k++] = 1;
      }
    }
    this.k = k;
  };
  // tronc et gilet : H hanches, u axe du dos (unitaire), a vers l'avant du buste, c vers le côté ; q : [avant, côté] flexion du dos
  Rider.prototype.buste = function (H, u, a, c, combi, gilet, lisere, voute) {
    var v = this.v, k = this.k, t, i, j, T, h, w, d, f, px, py, pz, col, l;
    for (t = 0; t < 2; t++) {
      T = t ? GILET : TRONC;
      for (i = 0; i < T.length; i++) {
        h = T[i][0]; w = T[i][1]; d = T[i][2]; f = T[i][3] - (voute || 0) * Math.sin(Math.PI * clamp((h + 0.05) / 0.6, 0, 1));
        px = H[0] + u[0] * h + a[0] * f; py = H[1] + u[1] * h + a[1] * f; pz = H[2] + u[2] * h + a[2] * f;
        var i0 = Math.max(0, i - 1), i1 = Math.min(T.length - 1, i + 1), dh = Math.max(T[i1][0] - T[i0][0], 0.02), pw = clamp((T[i1][1] - T[i0][1]) / dh, -1.6, 1.6), pd = clamp((T[i1][2] - T[i0][2]) / dh, -1.6, 1.6);
        for (j = 0; j < S_T; j++) {
          var ca = CT[j], sa = ST[j], kx = 1 + 0.10 * Math.pow(Math.abs(ca * sa) * 2, 2);           // coupe un peu carrée
          v[k++] = px + (c[0] * ca * w + a[0] * sa * d) * kx; v[k++] = py + (c[1] * ca * w + a[1] * sa * d) * kx; v[k++] = pz + (c[2] * ca * w + a[2] * sa * d) * kx;
          var nx = c[0] * ca * d + a[0] * sa * w, ny = c[1] * ca * d + a[1] * sa * w, nz = c[2] * ca * d + a[2] * sa * w; l = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz); nx *= l; ny *= l; nz *= l;
          var pe = pw * ca * ca + pd * sa * sa; nx -= u[0] * pe; ny -= u[1] * pe; nz -= u[2] * pe; l = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);
          v[k++] = nx * l; v[k++] = ny * l; v[k++] = nz * l;
          if (!t) col = combi;
          else col = (i === 3 || i === 6 || i === 9) ? BLEUNUIT : (Math.abs(ca) > 0.80 ? lisere : gilet);
          v[k++] = col[0]; v[k++] = col[1]; v[k++] = col[2]; v[k++] = 1;
        }
      }
    }
    this.k = k;
  };
  // tête : x vers l'avant, y vers le haut ; origine au centre du crâne
  function buildTete(o) {
    var mb = new MeshBuilder(), peau = o.peau, casque = o.casque, i, j, P, q, a, e, N = 24, K = 8, noir = [0.035, 0.04, 0.05];
    function ell(az, el, rx, ry, rz, cx, cy) { return [cx + rx * Math.cos(el) * Math.cos(az), cy + ry * Math.sin(el), rz * Math.cos(el) * Math.sin(az)]; }
    // visage et crâne
    P = []; for (i = 0; i <= 12; i++) { q = []; e = Math.PI * (0.5 - i / 12); for (j = 0; j < 18; j++) { a = j / 18 * 2 * Math.PI; var m = Math.max(0, -Math.sin(e)); q.push(ell(a, e, 0.094 - 0.012 * m, 0.118, 0.078 - 0.020 * m, 0.004, -0.008)); } P.push(q); }
    mb.nappe(P, peau, { ferme: true, sens: 1 });
    mb.sphere([0.098, -0.022, 0], 0.013, peau, 7, 5);                                               // le nez
    // casque : coque ouverte devant, qui descend sur les oreilles et la nuque
    function rive(a) { var c = Math.cos(a); return c > 0.42 ? 0.30 : (c > 0.05 ? 0.30 - (0.42 - c) / 0.37 * 0.95 : -0.65 + 0.12 * smooth((-c - 0.2) / 0.8)); }
    P = []; for (i = 0; i <= K; i++) { q = []; for (j = 0; j < N; j++) { a = (j + 0.5) / N * 2 * Math.PI; e = Math.PI / 2 + (rive(a) - Math.PI / 2) * i / K; q.push(ell(a, e, 0.124, 0.124, 0.107, -0.004, 0.006)); } P.push(q); }
    q = []; for (j = 0; j < N; j++) { a = (j + 0.5) / N * 2 * Math.PI; q.push(ell(a, rive(a) - 0.05, 0.101, 0.104, 0.086, -0.004, 0.006)); } P.push(q);      // l'épaisseur du bord
    mb.nappe(P, function (i, j) { var a = (j + 1) / N * 2 * Math.PI, z = Math.abs(Math.sin(a)); return i >= K - 1 ? noir : (Math.abs(z - 0.62) < 0.12 && i > 0 && i < 6 ? [0.95, 0.95, 0.92] : casque); }, { ferme: true, sens: 1 });
    // visière courte, lunettes, jugulaire
    P = []; for (i = 0; i <= 2; i++) { q = []; for (j = 0; j <= 8; j++) { a = (-0.5 + j / 8) * 1.7; q.push([0.004 + (0.112 + 0.030 * i * Math.cos(a * 0.9)) * Math.cos(a), 0.046 - 0.006 * i, (0.098 + 0.006 * i) * Math.sin(a)]); } P.push(q); }
    mb.nappe(P, noir, { sens: 1 });
    P = []; for (i = 0; i <= 3; i++) { q = []; for (j = 0; j <= 12; j++) { a = (-0.5 + j / 12) * 2.3; q.push(ell(a, 0.20 - 0.115 * i, 0.103, 0.118, 0.086, 0.002, 0.000)); } P.push(q); }
    mb.nappe(P, [0.03, 0.05, 0.08], { sens: 1 });
    [-1, 1].forEach(function (s) { mb.tuyau([[0.010, -0.03, s * 0.090], [0.030, -0.085, s * 0.066], [0.045, -0.118, s * 0.022]], 0.006, noir, 5); });
    return mb;
  }
  // chausson : x vers les orteils, semelle à y = 0
  function buildPied(combi, semelle) {
    var mb = new MeshBuilder(), C = [[-0.095, 0.012, 0.030], [-0.088, 0.034, 0.062], [-0.055, 0.041, 0.098], [-0.010, 0.040, 0.100], [0.045, 0.044, 0.072], [0.095, 0.049, 0.054], [0.135, 0.044, 0.040], [0.158, 0.026, 0.026], [0.165, 0.008, 0.014]], P = [], i, j, a, q;
    for (i = 0; i < C.length; i++) { q = []; for (j = 0; j < 14; j++) { a = j / 14 * 2 * Math.PI; var y = Math.sin(a), h = C[i][2]; q.push([C[i][0], y > 0 ? 0.016 + (h - 0.016) * Math.pow(y, 0.85) : 0.016 * (1 + Math.max(-1, 2.5 * y)), C[i][1] * Math.cos(a) * (y > 0 ? 1 : 1.04)]); } P.push(q); }
    mb.nappe(P, function (i, j) { return j >= 7 ? semelle : (i === 4 && j > 1 && j < 5 ? [0.05, 0.42, 0.22] : combi); }, { ferme: true, sens: -1 });
    return mb;
  }
  // main refermée sur une poignée : y vers l'avant-bras, x : l'axe de la poignée
  function buildMain(peau) {
    var mb = new MeshBuilder(), i;
    mb.tuyau([[0, 0.030, 0], [0, 0.004, 0.004], [0, -0.030, 0.006]], function (k) { return [0.026, 0.034, 0.030][k]; }, peau, 10);
    for (i = 0; i < 4; i++) mb.tuyau([[-0.030 + 0.020 * i, -0.036, 0.014], [-0.030 + 0.020 * i, -0.060, 0.004], [-0.030 + 0.020 * i, -0.056, -0.018]], 0.0105, peau, 6);
    mb.tuyau([[0.030, -0.006, -0.012], [0.040, -0.032, -0.024], [0.030, -0.052, -0.026]], 0.0115, peau, 6);
    return mb;
  }

  root.FoilFormes = {
    add: add, sub: sub, scl: scl, mad: mad, dot: dot, cross: cross, len: len, nrm: nrm, lerp: lerp, lerp3: lerp3, clamp: clamp, smooth: smooth, hash: hash,
    perspective: perspective, lookAt: lookAt, mul: mul, basis: basis, ik2: ik2, MeshBuilder: MeshBuilder, DecalBuilder: DecalBuilder,
    FOAM: FOAM, SHORE: SHORE, LIVREES: LIVREES, buildIsland: buildIsland, buildShore: buildShore, buildPalm: buildPalm, buildLighthouse: buildLighthouse, buildPier: buildPier,
    buildBoat: buildBoat, buildBeacon: buildBeacon, buildTower: buildTower, buildHouse: buildHouse, buildPerson: buildPerson, buildWingProp: buildWingProp, buildVillage: buildVillage, buildMark: buildMark,
    decalRing: decalRing, decalZone: decalZone, decalBand: decalBand, islandR: islandR, islandH: islandH,
    buildBoard: buildBoard, buildFoil: buildFoil, buildWing: buildWing, cordeWing: cordeWing, bordsWing: bordsWing, contourPlanche: contourPlanche, Rider: Rider, buildTete: buildTete, buildPied: buildPied, buildMain: buildMain
  };
})(typeof self !== 'undefined' ? self : this);
