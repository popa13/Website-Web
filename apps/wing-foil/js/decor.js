/*
 * FoilDecor — les destinations à l'écran : relief, arbres, bâtiments, repères, et les autres sur l'eau
 * ------------------------------------------------------------------
 * js/lieux.js donne le terrain (altitudes, fonds, occupation du sol) ; ce fichier en fait des maillages et des textures, sème la
 * végétation et les maisons, pose les repères du lieu (pont, éoliennes, phare, immeubles…) et fait naviguer les voisins. js/render.js
 * l'appelle : installer(R, def) quand on arrive, dessinerLoin, dessinerCote, dessinerFixe et dessinerBancs à chaque image.
 * La côte des plans d'eau d'entraînement, imaginaire, est faite ici aussi (coteImaginaire).
 */
(function (root) {
  'use strict';
  var F = root.FoilFormes, FL = root.FoilLieux, DEG = Math.PI / 180;
  var add = F.add, sub = F.sub, scl = F.scl, mad = F.mad, dot = F.dot, cross = F.cross, nrm = F.nrm, lerp = F.lerp, lerp3 = F.lerp3, clamp = F.clamp, basis = F.basis, MeshBuilder = F.MeshBuilder;
  function lisse(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function lin1(c) { return c * (c * (c * 0.305306011 + 0.682171111) + 0.012522878); }
  function lin(c) { return [lin1(c[0]), lin1(c[1]), lin1(c[2])]; }
  function hasard(g) { var s = (g * 2654435761 + 1013904223) >>> 0; return function () { s = (s + 0x6D2B79F5) >>> 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  // bruit de valeur lissé, puis somme d'octaves (0 à 1)
  function vb(x, y) { var xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); function h(a, b) { var n = Math.imul(a, 374761393) + Math.imul(b, 668265263); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; } return lerp(lerp(h(xi, yi), h(xi + 1, yi), fx), lerp(h(xi, yi + 1), h(xi + 1, yi + 1), fx), fy); }
  function fbm(x, y, o) { var a = 0.5, s = 0, n = 0; while (o--) { s += a * vb(x, y); n += a; a *= 0.5; x = x * 2.03 + 17.1; y = y * 2.03 - 9.7; } return s / n; }

  // ------------------------------------------------------------------
  // Couleurs des sols : deux tons par classe (voir outils/relief/lieux_def.py), puis la couleur du relief lointain selon l'altitude et la pente
  // ------------------------------------------------------------------
  var BASE = [[[0.40, 0.42, 0.36], [0.46, 0.46, 0.38]], [[0.88, 0.80, 0.62], [0.82, 0.73, 0.55]], [[0.72, 0.70, 0.46], [0.56, 0.60, 0.36]], [[0.36, 0.45, 0.23], [0.45, 0.49, 0.27]], [[0.16, 0.25, 0.11], [0.23, 0.32, 0.15]], [[0.11, 0.21, 0.12], [0.16, 0.28, 0.14]],
    [[0.47, 0.44, 0.40], [0.36, 0.34, 0.32]], [[0.46, 0.50, 0.34], [0.55, 0.52, 0.44]], [[0.58, 0.55, 0.30], [0.42, 0.50, 0.24]], [[0.95, 0.96, 0.98], [0.88, 0.91, 0.95]], [[0.66, 0.30, 0.20], [0.56, 0.24, 0.17]], [[0.52, 0.49, 0.29], [0.40, 0.42, 0.24]],
    [[0.44, 0.44, 0.44], [0.50, 0.49, 0.47]], [[0.27, 0.36, 0.18], [0.33, 0.40, 0.21]], [[0.58, 0.56, 0.52], [0.50, 0.49, 0.47]], [[0.56, 0.56, 0.55], [0.48, 0.48, 0.48]]];
  var TERRES = {
    tropique: { 1: [[0.93, 0.85, 0.68], [0.86, 0.77, 0.58]], 4: [[0.15, 0.28, 0.11], [0.24, 0.36, 0.14]], 6: [[0.24, 0.21, 0.19], [0.34, 0.29, 0.25]], 8: [[0.60, 0.52, 0.29], [0.45, 0.50, 0.24]] },
    alpes: { 1: [[0.72, 0.68, 0.58], [0.64, 0.61, 0.52]], 4: [[0.14, 0.23, 0.10], [0.22, 0.31, 0.14]], 6: [[0.66, 0.62, 0.55], [0.52, 0.49, 0.44]], 11: [[0.38, 0.41, 0.24], [0.28, 0.33, 0.18]] },
    gorge: { 1: [[0.70, 0.62, 0.46], [0.62, 0.55, 0.42]], 5: [[0.08, 0.18, 0.10], [0.13, 0.25, 0.12]], 6: [[0.31, 0.28, 0.25], [0.22, 0.20, 0.19]], 11: [[0.63, 0.55, 0.34], [0.48, 0.45, 0.26]] },
    andalousie: { 1: [[0.92, 0.84, 0.67], [0.87, 0.78, 0.60]], 2: [[0.80, 0.73, 0.54], [0.57, 0.57, 0.38]], 5: [[0.14, 0.27, 0.13], [0.22, 0.33, 0.16]], 6: [[0.54, 0.49, 0.42], [0.42, 0.38, 0.33]], 8: [[0.70, 0.62, 0.36], [0.52, 0.53, 0.28]], 11: [[0.52, 0.48, 0.28], [0.35, 0.39, 0.21]] },
    cap: { 1: [[0.92, 0.88, 0.78], [0.86, 0.81, 0.69]], 2: [[0.62, 0.62, 0.44], [0.47, 0.52, 0.34]], 6: [[0.42, 0.39, 0.36], [0.30, 0.28, 0.27]], 11: [[0.50, 0.50, 0.32], [0.40, 0.43, 0.27]] },
    madelinots: { 1: [[0.90, 0.80, 0.62], [0.84, 0.72, 0.54]], 2: [[0.60, 0.60, 0.41], [0.76, 0.70, 0.54]], 3: [[0.29, 0.40, 0.18], [0.37, 0.45, 0.22]], 6: [[0.66, 0.31, 0.21], [0.56, 0.25, 0.18]], 5: [[0.12, 0.23, 0.13], [0.18, 0.31, 0.16]] },
    imaginaire: {}
  };
  // la couleur moyenne de chaque sol, en lumière linéaire
  function palette(type) { var T = TERRES[type] || {}, d = [], k, c; for (k = 0; k < 16; k++) { c = T[k] || BASE[k]; d.push(lerp3(lin(c[0]), lin(c[1]), 0.5)); } return d; }
  function mel(a, b, t) { return lerp3(a, b, clamp(t, 0, 1)); }
  // couleur (linéaire) d'un versant lointain : h altitude, p pente (tangente), n bruit 0 à 1, x et z en mètres
  var LOIN = {
    tropique: function (h, p, n, x) {
      var foret = [0.055, 0.125, 0.035], canne = [0.24, 0.22, 0.085], cendre = [0.27, 0.165, 0.115], c = mel(canne, foret, lisse(60, 420, h + 260 * (n - 0.5)));
      if (x < -6000) c = mel(c, [0.075, 0.160, 0.040], 0.6); c = mel(c, [0.17, 0.165, 0.085], lisse(1300, 2000, h + 500 * (n - 0.5)) * (x > 0 ? 1 : 0)); c = mel(c, cendre, lisse(2150, 2600, h + 300 * (n - 0.5)));
      return mel(c, [0.115, 0.115, 0.070], lisse(0.75, 1.5, p) * 0.7);
    },
    alpes: function (h, p, n) { var c = mel([0.060, 0.120, 0.034], [0.036, 0.075, 0.030], lisse(500, 1100, h + 400 * (n - 0.5))); c = mel(c, [0.170, 0.210, 0.075], lisse(1350, 1700, h + 300 * (n - 0.5))); return mel(c, [0.43, 0.40, 0.34], lisse(0.85, 1.35, p + 0.7 * (n - 0.5))); },
    gorge: function (h, p, n, x, z) { var est = lisse(-3000, 9000, x + 5000 * (n - 0.5)), c = mel([0.020, 0.050, 0.024], [0.290, 0.225, 0.090], est * 0.9); c = mel(c, [0.13, 0.115, 0.10], lisse(0.8, 1.4, p) * 0.8); c = mel(c, [0.20, 0.18, 0.165], lisse(1500, 1900, h)); return mel(c, [0.80, 0.84, 0.90], lisse(1750, 2250, h + 700 * (n - 0.5) - 260 * lisse(0.9, 1.6, p))); },
    andalousie: function (h, p, n, x, z) { var c = mel([0.250, 0.210, 0.095], [0.105, 0.115, 0.045], lisse(0.35, 0.62, n)); if (z > 9000) c = mel(c, [0.20, 0.165, 0.115], 0.5); return mel(c, [0.28, 0.24, 0.19], lisse(0.7, 1.3, p)); },
    cap: function (h, p, n, x, z) { var c = mel([0.120, 0.130, 0.055], [0.185, 0.165, 0.090], n), v = z > 6500 && z < 14000 && x < 2500 && h < 170 + 200 * (n - 0.5); if (v) c = mel(c, [0.42, 0.40, 0.37], 0.55 * lisse(0.35, 0.6, fbm(x / 130, z / 130, 2))); return mel(c, [0.215, 0.195, 0.180], lisse(0.75, 1.2, p)); },
    madelinots: function (h, p, n) { var c = mel([0.115, 0.265, 0.045], [0.165, 0.300, 0.065], n); c = mel(c, [0.030, 0.070, 0.028], lisse(0.60, 0.68, n) * 0.85); return mel(c, [0.36, 0.105, 0.055], lisse(0.55, 0.9, p)); }
  };

  // ------------------------------------------------------------------
  // Relief lointain : maille polaire, éclairée une fois pour toutes (soleil, ombres du relief, ciel) ; couleur gardée en racine carrée
  // ------------------------------------------------------------------
  function maillePolaire(R, na, nr, ray, H, couleur, o) {
    var gl = R.gl, A = R.air, L = A.sol, bas = R.bas, secs = [], NS = 24, pas = na / NS, i, j, s, k, X, Y, Z, C = new Uint8Array(na * nr * 4), vu = new Uint8Array(na * nr), tanL = Math.max(L[1], 0.08) / Math.max(Math.sqrt(1 - L[1] * L[1]), 0.05), capL = Math.atan2(L[0], -L[2]);
    function h(i, j) { return H[(i < 0 ? 0 : (i > nr - 1 ? nr - 1 : i)) * na + (j + na) % na]; }
    // toute la terre est dessinée (version 7.1). Avant, on laissait de côté ce que les crêtes cachent au point de départ ; à un kilomètre et
    // demi de là, on voyait le ciel à travers les montagnes (le slalom du lac de Garde).
    for (k = 0; k < H.length; k++) if (H[k] > 0) vu[k] = 1;
    // pente entre deux voisins ; au bord de l'eau, on ne prend que le côté de la terre (l'autre est un fond marin, sans rapport : il donnait
    // une falaise claire à une maille sur cinq, un rideau de bandes le long du rivage)
    function pente(a, b, c, da, dc) { return a <= 0 ? (c <= 0 ? 0 : (c - b) / dc) : (c <= 0 ? (b - a) / da : (c - a) / (da + dc)); }
    for (i = 0; i < nr; i++) for (j = 0; j < na; j++) {
      k = i * na + j; if (!vu[k]) continue;
      var r = ray(i), az = j / na * 2 * Math.PI, y = H[k], pa = r * 2 * Math.PI / na, gr = pente(h(i - 1, j), y, h(i + 1, j), ray(i) - ray(i - 1), ray(i + 1) - ray(i)), ga = pente(h(i, j - 1), y, h(i, j + 1), pa, pa);
      var sa = Math.sin(az), ca = Math.cos(az), nx = -(gr * sa + ga * ca), nz = -(-gr * ca + ga * sa), l = 1 / Math.sqrt(1 + nx * nx + nz * nz), ny = l; nx *= l; nz *= l;
      var x = r * sa, z = -r * ca, n = fbm(x / 900, z / 900, 4), p = Math.sqrt(gr * gr + ga * ga), c = couleur(y, p, n, x, z), nl = Math.max(nx * L[0] + ny * L[1] + nz * L[2], 0), vis = 1;
      // ombre d'une crête sur l'autre : on marche vers le soleil
      if (o.alt && nl > 0) for (s = 220; s < 9000; s *= 1.35) { var dh = o.alt(x + Math.sin(capL) * s, z - Math.cos(capL) * s) - y - s * tanL; if (dh > 0) { vis = Math.min(vis, 1 - clamp(dh / (0.05 * s), 0, 1)); if (vis <= 0) break; } }
      var creux = clamp(((h(i - 1, j) + h(i + 1, j) + h(i, j - 2) + h(i, j + 2)) / 4 - y) / (0.03 * r), -0.4, 0.8), ao = 1 - 0.45 * creux;
      for (s = 0; s < 3; s++) C[k * 4 + s] = clamp(Math.round(255 * Math.sqrt(c[s] * (A.esol[s] * nl * vis + lerp(bas[s] * 0.5 + 0.05, A.haut[s], 0.5 + 0.5 * ny) * ao) / 4)), 0, 255);
    }
    for (s = 0; s < NS; s++) {
      var w = pas + 1, v = new Float32Array(w * nr * 4), c8 = new Uint8Array(v.buffer), ix = [], j0 = s * pas, a, b;
      for (i = 0; i < nr; i++) for (j = 0; j < w; j++) {
        a = i * w + j; k = i * na + (j0 + j) % na; X = ray(i) * Math.sin((j0 + j) / na * 2 * Math.PI); Z = -ray(i) * Math.cos((j0 + j) / na * 2 * Math.PI); Y = H[k]; if (Y > 0) Y = Y * (o.ech || 1) - ray(i) * ray(i) / 14.7e6; if (o.sous) Y -= o.sous(X, Z);
        v[a * 4] = X; v[a * 4 + 1] = Y; v[a * 4 + 2] = Z;
        var kc = vu[k] ? k : -1; if (kc < 0) { b = [i > 0 ? k - na : k, i < nr - 1 ? k + na : k, i * na + (j0 + j + 1) % na, i * na + (j0 + j + na - 1) % na]; for (var t = 0; t < 4 && kc < 0; t++) if (vu[b[t]]) kc = b[t]; }      // au bord, la couleur d'un voisin
        if (kc < 0) kc = k; c8[a * 16 + 12] = C[kc * 4]; c8[a * 16 + 13] = C[kc * 4 + 1]; c8[a * 16 + 14] = C[kc * 4 + 2]; c8[a * 16 + 15] = 255;
      }
      for (i = 0; i < nr - 1; i++) for (j = 0; j < pas; j++) { var k0 = i * na + (j0 + j) % na, k1 = i * na + (j0 + j + 1) % na; if (!(vu[k0] || vu[k1] || vu[k0 + na] || vu[k1 + na])) continue; a = i * w + j; ix.push(a, a + w, a + w + 1, a, a + w + 1, a + 1); }
      if (!ix.length) continue;
      var vb2 = gl.createBuffer(), ib = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb2); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW);
      secs.push({ b: vb2, ix: ib, n: ix.length, a0: j0 / na * 2 * Math.PI, a1: (j0 + pas) / na * 2 * Math.PI });
    }
    return secs;
  }
  // la côte des plans d'eau d'entraînement : quelques chaînes de collines imaginaires, qui suivent le joueur (décor à l'infini)
  function coteImaginaire(R, co) {
    var na = 720, nr = 40, H = new Float32Array(na * nr), i, j, sd = co.seed || 0.7, base = co.base === undefined ? 60 : co.base, amp = co.amp === undefined ? 1 : co.amp, c0 = lin(co.col0 || [0.16, 0.26, 0.12]), c1 = lin(co.col1 || [0.34, 0.39, 0.20]);
    function ray(i) { return 4300 * Math.pow(1.032, i); }
    function arc(a) { if (!co.arc) return 1; var d = ((a / DEG - co.arc[0]) % 360 + 360) % 360, w = ((co.arc[1] - co.arc[0]) % 360 + 360) % 360; return d > w ? 0 : lisse(0, 16, Math.min(d, w - d)); }
    for (i = 0; i < nr; i++) for (j = 0; j < na; j++) {
      // (les arcs de js/spots.js se comptent depuis l'est ; ici, les caps depuis le nord)
      var az = j / na * 2 * Math.PI, a = az - Math.PI / 2, e = arc(a), r = ray(i), x = r * Math.sin(az), z = -r * Math.cos(az);
      var pr = lisse(0, 7, i) * (0.35 + 0.65 * lisse(4, 26, i)), cr = 1 - Math.abs(fbm(x / 2600 + sd * 9, z / 2600 - sd * 5, 5) * 2 - 1), h = (base + amp * 330 * Math.pow(cr, 2.2) * pr) * (0.6 + 0.8 * fbm(x / 5200 + sd, z / 5200, 2)) * e * lisse(-1, 5, i);
      if (co.peak) { var m = ((co.arc[0] + co.arc[1]) / 2) * DEG, da = Math.atan2(Math.sin(a - m), Math.cos(a - m)), di = (r - 7600) / 2600; h += co.peak * 1.7 * Math.exp(-da * da / 0.030 - di * di) * (0.75 + 0.5 * cr) * e; }
      H[i * na + j] = e > 0.02 && h > 1 ? h : -20;
    }
    return { secs: maillePolaire(R, na, nr, ray, H, function (h, p, n) { return mel(mel(scl(c0, 0.85), scl(c1, 0.95), n), [0.30, 0.27, 0.23], lisse(0.6, 1.1, p) * 0.5); }, { alt: null }), suit: true };
  }
  function dessinerLoin(R, origin, Ow) {
    var gl = R.gl, M = R.mLoin, u, i, s, o = M.suit ? [0, 0] : [origin[0], origin[2]]; if (!M.secs.length) return;
    u = R.emploie(R.prog(['VS_LOIN', 'FS_LOIN'], ['aPos', 'aCol'])); R.uAir(u); gl.uniformMatrix4fv(u.uVP, false, R.vp); gl.uniform2f(u.uOrigin, o[0] - (M.suit ? Ow[0] - origin[0] : 0), o[1] - (M.suit ? Ow[2] - origin[2] : 0)); gl.uniform3fv(u.uCam, R.camPos);
    for (i = 0; i < M.secs.length; i++) {
      s = M.secs[i];
      if (!R.cubeEnCours && Math.abs(R.camPos[0]) < 1 / 0) { var am = (s.a0 + s.a1) / 2, d = R.axes[2], cx = M.suit ? 0 : Math.abs(origin[0]) + Math.abs(origin[2]), c = (Math.sin(am) * d[0] - Math.cos(am) * d[2]) / (Math.sqrt(d[0] * d[0] + d[2] * d[2]) || 1); if (cx < 1600 && c < Math.cos(Math.min(Math.PI, Math.atan(Math.tan(R.fovA / 2) * R.aspect) + 0.62 + cx / 3000))) continue; }
      gl.bindBuffer(gl.ARRAY_BUFFER, s.b); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 16, 0); gl.vertexAttribPointer(1, 4, gl.UNSIGNED_BYTE, true, 16, 12); R.tire(s);
    }
  }

  // ------------------------------------------------------------------
  // Relief au plus près : 16 × 16 carreaux de 32 mailles (12 m), dessinés d'autant plus grossièrement qu'ils sont loin. Le bord de chaque
  // carreau garde toujours la maille fine : pas de fente entre deux carreaux de finesses différentes.
  // ------------------------------------------------------------------
  var NC = 512, K = 32;
  function motifs() {
    var ix = [], out = [], s, i, j, d;
    function id(i, j) { return i * NC + j; }
    for (s = 1; s <= 8; s *= 2) {
      d = ix.length; var E = K;
      if (s === 1) { for (i = 0; i < E; i++) for (j = 0; j < E; j++) ix.push(id(i, j), id(i + 1, j), id(i + 1, j + 1), id(i, j), id(i + 1, j + 1), id(i, j + 1)); }
      else {
        for (i = s; i < E - s; i += s) for (j = s; j < E - s; j += s) ix.push(id(i, j), id(i + s, j), id(i + s, j + s), id(i, j), id(i + s, j + s), id(i, j + s));
        // la couronne : on coud le bord fin (pas 1) au bord du carré intérieur (pas s)
        [function (a, b) { return id(b, a); }, function (a, b) { return id(E - b, a); }, function (a, b) { return id(a, b); }, function (a, b) { return id(a, E - b); }].forEach(function (P) {
          var a = 0, b = s; while (a < E || b < E - s) { if (b >= E - s || (a < E && a + 0.5 <= b + s / 2)) { ix.push(P(a, 0), P(a + 1, 0), P(b, s)); a++; } else { ix.push(P(a, 0), P(b + s, s), P(b, s)); b += s; } }
        });
      }
      out.push({ d: d * 2, n: ix.length - d });
    }
    return { ix: new Uint16Array(ix), lod: out };
  }
  // Le raccord : le relief proche va jusqu'à 3 056 m vers les quatre points cardinaux, 3 236 m en biais ; pres() vaut zéro ou moins dedans, et
  // de combien on en sort au-delà. Dedans, le lointain passe 35 m plus bas ; dehors, c'est le proche qui plonge. Les deux ne se mêlent donc plus
  // (jusqu'à la 7.0, ils se chevauchaient sur deux cents mètres et leurs mailles se traversaient : des écailles sur les falaises).
  function pres(x, z) { return Math.max(Math.abs(x) - 3056, Math.abs(z) - 3056, Math.sqrt(x * x + z * z) - 3236); }
  function installerCote(R, T, L, vent) {
    var gl = R.gl, N = FL.Terrain.N, P = FL.Terrain.PAS, C0 = FL.Terrain.C0, h = T.h, i, j, k, v = new Float32Array(N * N * 3), x, z, S = R.air.sol, tanS = Math.max(S[1], 0.06) / Math.max(Math.sqrt(1 - S[1] * S[1]), 0.05), cs = Math.atan2(S[0], -S[2]), ux = Math.sin(cs), uz = -Math.cos(cs);
    // hauteurs adoucies d'un cheveu (elles sont arrondies dans le fichier), pour l'ombrage
    var g = new Float32Array(N * N); function H(i, j) { return h[clamp(i, 0, N - 1) * N + clamp(j, 0, N - 1)]; }
    for (i = 0; i < N; i++) for (j = 0; j < N; j++) g[i * N + j] = (4 * H(i, j) + 2 * (H(i - 1, j) + H(i + 1, j) + H(i, j - 1) + H(i, j + 1)) + H(i - 1, j - 1) + H(i - 1, j + 1) + H(i + 1, j - 1) + H(i + 1, j + 1)) / 16;
    // soleil visible : une valeur tous les 24 m. (On part de 8 m au-dessus du sol : sur une falaise que le soleil rase, un point sur deux
    // se faisait de l'ombre à lui-même, et la roche se couvrait d'écailles.)
    var M = 256, vis = new Float32Array(M * M), hmax = 0; for (k = 0; k < h.length; k++) if (h[k] > hmax) hmax = h[k];
    var loin = 0; for (k = 0; k < T.f.length; k += 7) if (T.f[k] > loin) loin = T.f[k];
    for (i = 0; i < M; i++) for (j = 0; j < M; j++) {
      x = C0 + j * 24 + 6; z = C0 + i * 24 + 6; var y = Math.max(T.alt(x, z), 0) + 8, m = 1, s;
      if (hmax > 40 || loin > 600) for (s = 30; s < 12000; s *= 1.28) { if (y + s * tanS > Math.max(loin, hmax)) break; var dh = T.alt(x + ux * s, z + uz * s) - y - s * tanS; if (dh > 0) { m = Math.min(m, 1 - clamp(dh / (0.04 * s + 2), 0, 1)); if (m <= 0) break; } }
      vis[i * M + j] = m;
    }
    function V(i, j) { var a = Math.min(i / 2, M - 1.001), b = Math.min(j / 2, M - 1.001), p = a | 0, q = b | 0; a -= p; b -= q; return (vis[p * M + q] * (1 - b) + vis[p * M + q + 1] * b) * (1 - a) + (vis[(p + 1) * M + q] * (1 - b) + vis[(p + 1) * M + q + 1] * b) * a; }
    var fo = new Uint8Array(N * N * 4), rl = new Uint8Array(N * N * 4), so = new Uint8Array(N * N * 4), pal = palette(L.amb.terre), NS = FL.Terrain.NS;
    for (i = 0; i < N; i++) for (j = 0; j < N; j++) {
      k = i * N + j; x = C0 + j * P; z = C0 + i * P; v[k * 3] = x; v[k * 3 + 1] = (h[k] > 0 ? g[k] * 0.5 + h[k] * 0.5 : h[k]) - 1.5 * Math.max(pres(x, z), 0); v[k * 3 + 2] = z;
      var vi = V(i, j), cl = T.classes[(i >> 1) * NS + (j >> 1)], pc = pal[cl]; so[k * 4] = Math.round(255 * Math.sqrt(pc[0])); so[k * 4 + 1] = Math.round(255 * Math.sqrt(pc[1])); so[k * 4 + 2] = Math.round(255 * Math.sqrt(pc[2])); so[k * 4 + 3] = cl === 1 || cl === 0 ? 255 : (cl === 4 || cl === 5 ? 128 : 0);
      fo[k * 4] = Math.round(255 * Math.sqrt(clamp((1 - h[k]) / 33, 0, 1))); fo[k * 4 + 1] = Math.round(255 * clamp(T.houle(x, z) / 1.275, 0, 1)); fo[k * 4 + 2] = Math.round(255 * clamp(T.vent(x, z), 0, 1)); fo[k * 4 + 3] = Math.round(255 * vi);
      var dx = ((j < N - 1 ? g[k + 1] : g[k]) - (j > 0 ? g[k - 1] : g[k])) / (2 * P), dz = ((i < N - 1 ? g[k + N] : g[k]) - (i > 0 ? g[k - N] : g[k])) / (2 * P), l = 1 / Math.sqrt(1 + dx * dx + dz * dz);
      var creux = ((i > 3 ? g[k - 4 * N] : g[k]) + (i < N - 4 ? g[k + 4 * N] : g[k]) + (j > 3 ? g[k - 4] : g[k]) + (j < N - 4 ? g[k + 4] : g[k])) / 4 - g[k];
      rl[k * 4] = Math.round(255 * (0.5 - 0.5 * dx * l)); rl[k * 4 + 1] = Math.round(255 * (0.5 - 0.5 * dz * l)); rl[k * 4 + 2] = Math.round(255 * vi); rl[k * 4 + 3] = Math.round(255 * clamp(0.92 - creux / 26, 0.35, 1));
    }
    var b = gl.createBuffer(), e = gl.createBuffer(), mo = motifs(), ch = [], ci, cj, a, y0, y1;
    gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, e); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mo.ix, gl.STATIC_DRAW);
    for (ci = 0; ci < 16; ci++) for (cj = 0; cj < 16; cj++) {
      y0 = 1e9; y1 = -1e9; var i0 = Math.min(ci * K, N - 1 - K), j0 = Math.min(cj * K, N - 1 - K);
      for (i = 0; i <= K; i++) for (j = 0; j <= K; j++) { a = h[(i0 + i) * N + j0 + j]; if (a < y0) y0 = a; if (a > y1) y1 = a; }
      x = C0 + (j0 + K / 2) * P; z = C0 + (i0 + K / 2) * P;
      if (y1 < -3.2 || Math.sqrt(x * x + z * z) > 3236 + 272) continue;                                               // sous l'eau profonde, ou au-delà du raccord avec le lointain
      ch.push({ o: (i0 * N + j0) * 12, x: x, z: z, y: (Math.max(y0, -3) + y1) / 2, r: 0.5 * Math.sqrt(2 * (K * P) * (K * P) + (y1 - y0) * (y1 - y0)) });
    }
    return { coin: C0 - P / 2, cote: N * P, b: b, e: e, lod: mo.lod, ch: ch, vis: vis,
             tFond: R.texture(N, fo, false, false), tRel: R.texture(N, rl, false, true), tSol: R.texture(N, so, false, true), roc: pal[6] };
  }
  function dessinerCote(R, origin, reflet) {
    var gl = R.gl, c = R.cote, u = R.emploie(R.prog(['VS_SOL', 'FS_SOL'], ['aPos'])), i, q, d, l, k = R.level > 1 ? 0.6 : 1;
    R.uAir(u); gl.uniformMatrix4fv(u.uVP, false, R.vp); gl.uniform2f(u.uOrigin, origin[0], origin[2]); gl.uniform3fv(u.uCam, R.camPos); gl.uniform3f(u.uCote, c.coin, c.coin, 1 / c.cote); if (u.uTime) gl.uniform1f(u.uTime, R.temps % 4000);
    R.unite(6, c.tRel); R.unite(7, c.tSol); gl.uniform3fv(u.uRoc, c.roc); gl.bindBuffer(gl.ARRAY_BUFFER, c.b); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, c.e);
    for (i = 0; i < c.ch.length; i++) {
      q = c.ch[i]; var x = q.x - origin[0], z = q.z - origin[2]; if (!R.voit(x, q.y, z, q.r)) continue;
      d = Math.max(0, Math.sqrt(x * x + z * z) - q.r) / k; l = c.lod[reflet ? 3 : (d < 520 ? 0 : (d < 1150 ? 1 : (d < 2300 ? 2 : 3)))];
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 12, q.o); gl.drawElements(gl.TRIANGLES, l.n, gl.UNSIGNED_SHORT, l.d);
    }
  }

  // ------------------------------------------------------------------
  // Arbres : quelques formes, répétées des milliers de fois (taille, orientation, teinte)
  // ------------------------------------------------------------------
  // boule de feuillage : sphère cabossée, plus sombre dessous
  function houppe(mb, c, rx, ry, col, g, seg, ann) {
    var P = [], i, j, q, S = seg || 8, A = ann || 5;
    for (i = 0; i <= A; i++) { q = []; for (j = 0; j < S; j++) { var e = -Math.PI / 2 + Math.PI * i / A, a = (j + (i % 2) * 0.5) / S * 2 * Math.PI, r = 1 + 0.34 * (vb(g * 7.3 + j * 1.7, g * 3.1 + i * 2.3) - 0.5); if (i === 0 || i === A) r = 1; q.push([c[0] + rx * r * Math.cos(e) * Math.cos(a), c[1] + ry * r * Math.sin(e), c[2] + rx * r * Math.cos(e) * Math.sin(a)]); } P.push(q); }
    mb.nappe(P, function (i) { return scl(col, 0.62 + 0.46 * i / (A - 1)); }, { ferme: true, sens: -1 });
  }
  var ARBRES = {
    palmier: function (mb) {
      var i, k, t = [0.50, 0.42, 0.32], c = [[0, -0.4, 0], [0.25, 2.2, 0.05], [0.75, 4.8, 0.1], [1.5, 7.4, 0.15]];
      mb.tuyau(c, function (k) { return [0.24, 0.17, 0.14, 0.12][k]; }, t, 6, true); var h = c[3];
      for (i = 0; i < 11; i++) {
        var a = i / 11 * 6.283 + 0.3, l = 2.5 + 0.7 * ((i * 7) % 3) / 2, up = 0.95 - 0.5 * ((i * 5) % 4) / 3, d = [Math.cos(a), 0, Math.sin(a)], s = [-d[2], 0, d[0]], pr = null, cl = i % 2 ? [0.30, 0.52, 0.18] : [0.23, 0.44, 0.15];
        for (k = 0; k <= 4; k++) { var u = k / 4, p = [h[0] + d[0] * l * u, h[1] + up * 1.5 * u - 2.6 * u * u, h[2] + d[2] * l * u], w = 0.40 * Math.sin(Math.PI * Math.min(0.92, u * 0.85 + 0.12)); var cur = [mad([p[0], p[1] - w * 0.55, p[2]], s, w), p, mad([p[0], p[1] - w * 0.55, p[2]], s, -w)]; if (pr) { mb.quad(pr[1], cur[1], cur[0], pr[0], cl); mb.quad(pr[2], cur[2], cur[1], pr[1], scl(cl, 0.88)); } pr = cur; }
      }
    },
    filao: function (mb) { mb.tuyau([[0, -0.5, 0], [0.1, 4.5, 0], [0.0, 9, 0.1]], function (k) { return [0.26, 0.18, 0.06][k]; }, [0.40, 0.33, 0.27], 5, true); houppe(mb, [0.2, 4.6, 0.1], 2.5, 2.2, [0.29, 0.42, 0.23], 1); houppe(mb, [-0.5, 7.2, 0.3], 2.0, 2.1, [0.33, 0.46, 0.25], 2); houppe(mb, [0.4, 9.3, -0.1], 1.2, 1.7, [0.36, 0.49, 0.27], 3, 7, 4); },
    feuillu: function (mb) { mb.tuyau([[0, -0.5, 0], [0.05, 2.6, 0]], function (k) { return [0.30, 0.18][k]; }, [0.36, 0.29, 0.22], 5, true); houppe(mb, [0.1, 4.9, 0], 2.9, 2.6, [0.26, 0.42, 0.17], 4, 9, 6); houppe(mb, [-1.2, 4.0, 0.9], 1.8, 1.5, [0.24, 0.39, 0.16], 5, 7, 4); houppe(mb, [1.1, 6.2, -0.7], 1.7, 1.5, [0.30, 0.46, 0.19], 6, 7, 4); },
    conifere: function (mb) { mb.tuyau([[0, -0.6, 0], [0, 5, 0], [0, 12.4, 0]], function (k) { return [0.30, 0.18, 0.03][k]; }, [0.30, 0.24, 0.19], 5, true); var k, j, S = 8; for (k = 0; k < 6; k++) { var y = 1.6 + k * 1.9, r = 2.5 * (1 - k / 6.6), P = [], hh = 2.9 - 0.12 * k; [[1, 0], [0.55, 0.42], [0.04, 1]].forEach(function (q) { var l = []; for (j = 0; j < S; j++) { var a = (j + k * 0.4) / S * 6.283, w = q[0] * r * (1 + (q[0] === 1 ? 0.20 * Math.sin(j * 2.6 + k) : 0)); l.push([w * Math.cos(a), y + hh * q[1] - (q[0] === 1 ? 0.22 * ((j + k) % 2) : 0), w * Math.sin(a)]); } P.push(l); }); mb.nappe(P, function (i) { return scl([0.17, 0.30, 0.17], 0.66 + 0.44 * i + 0.05 * k); }, { ferme: true, sens: -1 }); } },
    cypres: function (mb) { mb.tuyau([[0, -0.4, 0], [0, 1.2, 0]], 0.16, [0.34, 0.28, 0.22], 5, true); var P = [], j; [[0.0, 0.7], [0.72, 1.5], [0.95, 3.6], [0.80, 6.2], [0.44, 8.6], [0.03, 10.4]].forEach(function (q, i) { var l = []; for (j = 0; j < 7; j++) { var a = (j + 0.5 * (i % 2)) / 7 * 6.283, w = q[0] * (1 + 0.12 * Math.sin(j * 3 + i)); l.push([w * Math.cos(a), q[1], w * Math.sin(a)]); } P.push(l); }); mb.nappe(P, function (i) { return scl([0.15, 0.27, 0.13], 0.75 + 0.11 * i); }, { ferme: true, sens: -1 }); },
    parasol: function (mb) { mb.tuyau([[0, -0.5, 0], [0.25, 3.2, 0], [0.1, 6.3, 0.1]], function (k) { return [0.27, 0.20, 0.13][k]; }, [0.46, 0.33, 0.24], 5, true); houppe(mb, [0.1, 7.2, 0.1], 3.5, 1.35, [0.25, 0.40, 0.18], 7, 9, 5); houppe(mb, [1.0, 6.7, 1.1], 2.0, 0.95, [0.22, 0.36, 0.16], 8, 7, 4); },
    buisson: function (mb) { houppe(mb, [0, 0.55, 0], 1.15, 0.95, [0.36, 0.42, 0.21], 9, 7, 4); houppe(mb, [0.8, 0.40, 0.5], 0.75, 0.62, [0.32, 0.38, 0.19], 10, 6, 3); },
    epinette: function (mb) { var k, j, S = 7; for (k = 0; k < 3; k++) { var y = 0.1 + k * 1.15, r = 1.35 * (1 - k / 3.6), P = []; [[1, 0], [0.04, 1]].forEach(function (q) { var l = []; for (j = 0; j < S; j++) { var a = (j + k * 0.5) / S * 6.283, w = q[0] * r * (1 + 0.16 * Math.sin(j * 2.6 + k)); l.push([w * Math.cos(a), y + 1.9 * q[1], w * Math.sin(a)]); } P.push(l); }); mb.nappe(P, function () { return scl([0.17, 0.30, 0.18], 0.82 + 0.14 * k); }, { ferme: true, sens: -1 }); } },
    oyat: function (mb) { var i; for (i = 0; i < 9; i++) { var a = i * 2.4, d = [Math.cos(a), 0, Math.sin(a)], b = [d[0] * 0.10, 0, d[2] * 0.10], s = [-d[2] * 0.05, 0, d[0] * 0.05], t = [d[0] * (0.35 + 0.05 * (i % 3)), 0.80 + 0.12 * (i % 4), d[2] * (0.35 + 0.05 * (i % 3))]; mb.tri(add(b, s), sub(b, s), t, i % 2 ? [0.66, 0.68, 0.40] : [0.54, 0.60, 0.33]); } }
  };
  // quoi planter, par lieu et par classe de sol : [forme, nombre par case de 24 m, taille mini, maxi, portée depuis l'eau (m)]
  var FLORE = {
    tropique: { 4: [['filao', 2.2, 0.8, 1.35, 900], ['palmier', 0.55, 0.85, 1.35, 260], ['feuillu', 0.9, 0.8, 1.2, 900]], 7: [['palmier', 0.18, 0.8, 1.2, 1400], ['feuillu', 0.45, 0.6, 1.0, 1200]], 13: [['feuillu', 0.03, 0.8, 1.2, 1500]], 8: [['feuillu', 0.10, 0.5, 1.0, 1500]], 3: [['buisson', 0.6, 0.8, 1.6, 1200]] },
    alpes: { 4: [['feuillu', 1.05, 0.8, 1.5, 950], ['cypres', 0.10, 0.8, 1.3, 700]], 5: [['conifere', 0.9, 0.7, 1.2, 1200]], 13: [['feuillu', 0.35, 0.9, 1.4, 600], ['cypres', 0.16, 0.8, 1.2, 500]], 7: [['cypres', 0.16, 0.7, 1.2, 900], ['feuillu', 0.28, 0.5, 0.9, 900]], 8: [['feuillu', 0.16, 0.7, 1.2, 1500]], 11: [['feuillu', 0.8, 0.45, 0.75, 1500], ['cypres', 0.06, 0.8, 1.2, 1200]] },
    gorge: { 5: [['conifere', 1.7, 0.9, 2.0, 1000]], 4: [['feuillu', 1.8, 0.9, 1.5, 900], ['conifere', 0.4, 0.8, 1.4, 900]], 11: [['conifere', 0.16, 0.7, 1.4, 1500], ['feuillu', 0.13, 0.6, 1.0, 1300], ['buisson', 0.35, 0.8, 1.6, 700]], 7: [['feuillu', 0.55, 0.7, 1.2, 1200], ['conifere', 0.16, 0.7, 1.3, 1200]], 6: [['conifere', 0.25, 0.6, 1.2, 800]], 13: [['feuillu', 0.25, 0.9, 1.3, 500]] },
    andalousie: { 5: [['parasol', 1.15, 0.8, 1.35, 1500]], 11: [['buisson', 0.75, 0.8, 1.9, 1100], ['parasol', 0.05, 0.8, 1.2, 1600]], 8: [['buisson', 0.12, 0.9, 1.8, 1100]], 2: [['oyat', 2.6, 1.0, 1.7, 420], ['buisson', 0.25, 0.6, 1.2, 600]], 7: [['palmier', 0.05, 0.8, 1.1, 1500]] },
    cap: { 2: [['oyat', 2.2, 1.0, 1.7, 300], ['buisson', 0.75, 0.6, 1.2, 400]], 7: [['feuillu', 0.32, 0.5, 0.9, 1000], ['palmier', 0.07, 0.8, 1.2, 900]], 14: [['palmier', 0.20, 0.9, 1.3, 700]], 11: [['buisson', 0.9, 0.7, 1.4, 900]], 3: [['buisson', 0.4, 0.7, 1.2, 900]] },
    madelinots: { 5: [['epinette', 2.6, 0.8, 1.7, 1700]], 3: [['epinette', 0.10, 0.8, 1.5, 1700]], 2: [['oyat', 3.4, 1.0, 1.8, 430]], 7: [['epinette', 0.16, 0.8, 1.4, 1500]] }
  };
  function semer(R, T, L, al, dEau, libre) {
    var fl = FLORE[L.amb.terre], NS = FL.Terrain.NS, i, j, k, q, n, x, z, y, c, par = {}, M = R.cote.vis, C0 = FL.Terrain.C0, total = 0, f, a, s;
    for (i = 0; i < NS; i++) for (j = 0; j < NS; j++) {
      c = T.classes[i * NS + j]; f = fl[c]; if (!f) continue; var d = dEau[i * NS + j];
      if (Math.sqrt(carre(C0 + 24 * j) + carre(C0 + 24 * i)) > 2850) continue;
      for (k = 0; k < f.length; k++) {
        q = f[k]; if (d > q[4]) continue; n = q[1] * (1 - 0.75 * lisse(q[4] * 0.25, q[4], d)); n = Math.floor(n + al());
        while (n--) {
          x = C0 + 24 * (j + al()) - 6; z = C0 + 24 * (i + al()) - 6; y = T.alt(x, z); if (y < 0.9 || !libre(x, z)) continue;
          s = q[2] + (q[3] - q[2]) * al(); a = al() * 6.283; var cel = Math.floor((x + 3072) / 768) * 8 + Math.floor((z + 3072) / 768), cle = q[0]; par[cle] = par[cle] || {}; (par[cle][cel] = par[cle][cel] || []).push(x, y - 0.1, z, s, Math.cos(a), Math.sin(a), al(), 0.25 + 0.75 * M[Math.min(255, i) * 256 + Math.min(255, j)]); total++;
        }
      }
    }
    var out = []; for (var nom in par) { var mb = new MeshBuilder(); ARBRES[nom](mb); var lots = []; for (var ce in par[nom]) { var dd = new Float32Array(par[nom][ce]), b = R.gl.createBuffer(); R.gl.bindBuffer(R.gl.ARRAY_BUFFER, b); R.gl.bufferData(R.gl.ARRAY_BUFFER, dd, R.gl.STATIC_DRAW); lots.push({ b: b, n: dd.length / 8, x: (Math.floor(ce / 8) + 0.5) * 768 - 3072, z: (ce % 8 + 0.5) * 768 - 3072 }); } out.push({ nom: nom, m: R.mesh(mb), lots: lots, port: nom === 'oyat' ? 420 : (nom === 'buisson' ? 1300 : 9000) }); }
    out.total = total; return out;
  }
  function carre(x) { return x * x; }
  // distance à l'eau (m), case par case (deux balayages)
  function distanceEau(T) {
    var N = FL.Terrain.NS, d = new Float32Array(N * N), i, j, k, v; for (k = 0; k < d.length; k++) d[k] = T.classes[k] ? 1e6 : 0;
    for (i = 0; i < N; i++) for (j = 0; j < N; j++) { k = i * N + j; v = d[k]; if (j) v = Math.min(v, d[k - 1] + 24); if (i) { v = Math.min(v, d[k - N] + 24); if (j) v = Math.min(v, d[k - N - 1] + 34); if (j < N - 1) v = Math.min(v, d[k - N + 1] + 34); } d[k] = v; }
    for (i = N - 1; i >= 0; i--) for (j = N - 1; j >= 0; j--) { k = i * N + j; v = d[k]; if (j < N - 1) v = Math.min(v, d[k + 1] + 24); if (i < N - 1) { v = Math.min(v, d[k + N] + 24); if (j) v = Math.min(v, d[k + N - 1] + 34); if (j < N - 1) v = Math.min(v, d[k + N + 1] + 34); } d[k] = v; }
    return d;
  }

  // ------------------------------------------------------------------
  // Bâtiments : maisons à toit en pente, immeubles, hangars. P(le long de la façade, vers l'arrière, hauteur) → point du monde
  // ------------------------------------------------------------------
  function repere(x, y, z, ang) { var c = Math.cos(ang), s = Math.sin(ang); return function (a, l, h) { return [x + a * c - l * s, y + h, z + a * s + l * c]; }; }
  function maison(mb, P, w, d, h, mur, toit, al, detail, croupe) {
    var rh = (0.26 + 0.16 * al()) * d, o = 0.35, f = [0, d], i, k, n, vitre = [0.16, 0.20, 0.25], A;
    mb.quad(P(-w / 2, 0, -2.5), P(w / 2, 0, -2.5), P(w / 2, 0, h), P(-w / 2, 0, h), mur); mb.quad(P(w / 2, d, -2.5), P(-w / 2, d, -2.5), P(-w / 2, d, h), P(w / 2, d, h), mur);
    mb.quad(P(w / 2, 0, -2.5), P(w / 2, d, -2.5), P(w / 2, d, h), P(w / 2, 0, h), mur); mb.quad(P(-w / 2, d, -2.5), P(-w / 2, 0, -2.5), P(-w / 2, 0, h), P(-w / 2, d, h), mur);
    A = croupe ? w / 2 - d * 0.42 : w / 2 + o; var B = w / 2 + o;
    mb.quad(P(-B, -o, h - 0.12), P(B, -o, h - 0.12), P(A, d / 2, h + rh), P(-A, d / 2, h + rh), toit); mb.quad(P(B, d + o, h - 0.12), P(-B, d + o, h - 0.12), P(-A, d / 2, h + rh), P(A, d / 2, h + rh), toit);
    if (croupe) { mb.tri(P(B, -o, h - 0.12), P(B, d + o, h - 0.12), P(A, d / 2, h + rh), toit); mb.tri(P(-B, d + o, h - 0.12), P(-B, -o, h - 0.12), P(-A, d / 2, h + rh), toit); }
    else { mb.tri(P(w / 2, 0, h), P(w / 2, d, h), P(w / 2, d / 2, h + rh), mur); mb.tri(P(-w / 2, d, h), P(-w / 2, 0, h), P(-w / 2, d / 2, h + rh), mur); }
    if (!detail) return;
    var et = Math.max(1, Math.round(h / 3)); n = Math.max(2, Math.round(w / 3.2));
    for (k = 0; k < 2; k++) for (i = 0; i < n; i++) for (var e = 0; e < et; e++) { var cx = -w / 2 + w * (i + 0.5) / n, y0 = e * 3 + 0.95, l = f[k] + (k ? 0.05 : -0.05); mb.quad(P(cx - 0.55, l, y0), P(cx + 0.55, l, y0), P(cx + 0.55, l, y0 + 1.35), P(cx - 0.55, l, y0 + 1.35), vitre); }
  }
  function immeuble(mb, P, w, d, et, mur, al) {
    var h = et * 3.1 + 0.8, e, k, vitre = [0.17, 0.24, 0.31], dalle = scl(mur, 0.93), c = [[-w / 2, 0, w / 2, 0], [w / 2, 0, w / 2, d], [w / 2, d, -w / 2, d], [-w / 2, d, -w / 2, 0]];
    c.forEach(function (q) { mb.quad(P(q[0], q[1], -2), P(q[2], q[3], -2), P(q[2], q[3], h), P(q[0], q[1], h), mur); });
    mb.quad(P(-w / 2, 0, h), P(w / 2, 0, h), P(w / 2, d, h), P(-w / 2, d, h), [0.62, 0.62, 0.60]);
    for (e = 0; e < et; e++) for (k = 0; k < 4; k++) {                                                    // un bandeau vitré par étage, et l'ombre du balcon
      var q = c[k], m = 0.06, u0 = m, u1 = 1 - m, ox = k === 1 ? 0.06 : (k === 3 ? -0.06 : 0), ol = k === 0 ? -0.06 : (k === 2 ? 0.06 : 0), y = e * 3.1 + 1.0;
      function pt(u, y) { return P(q[0] + (q[2] - q[0]) * u + ox, q[1] + (q[3] - q[1]) * u + ol, y); }
      mb.quad(pt(u0, y), pt(u1, y), pt(u1, y + 1.55), pt(u0, y + 1.55), vitre);
      if (k === 0 || k === 2) { var s = k === 0 ? -1 : 1; mb.obox(function (a, l, hh) { return P(a, l, hh); }, -w / 2 * 0.86, w / 2 * 0.86, (k ? d : 0) + (s < 0 ? -1.1 : 0), (k ? d : 0) + (s < 0 ? 0 : 1.1), y - 1.05, y - 0.15, dalle); }
    }
    mb.obox(function (a, l, hh) { return P(a, l, hh); }, -2, 2, d / 2 - 2, d / 2 + 2, h, h + 2.4, mur); void al;
  }
  function hangar(mb, P, w, d, h, mur, toit) {
    mb.quad(P(-w / 2, 0, -2), P(w / 2, 0, -2), P(w / 2, 0, h), P(-w / 2, 0, h), mur); mb.quad(P(w / 2, d, -2), P(-w / 2, d, -2), P(-w / 2, d, h), P(w / 2, d, h), mur); mb.quad(P(w / 2, 0, -2), P(w / 2, d, -2), P(w / 2, d, h), P(w / 2, 0, h), mur); mb.quad(P(-w / 2, d, -2), P(-w / 2, 0, -2), P(-w / 2, 0, h), P(-w / 2, d, h), mur);
    mb.quad(P(-w / 2, 0, h), P(w / 2, 0, h), P(w / 2, d / 2, h + d * 0.08), P(-w / 2, d / 2, h + d * 0.08), toit); mb.quad(P(w / 2, d, h), P(-w / 2, d, h), P(-w / 2, d / 2, h + d * 0.08), P(w / 2, d / 2, h + d * 0.08), toit);
    mb.quad(P(-w * 0.2, -0.06, 0), P(w * 0.2, -0.06, 0), P(w * 0.2, -0.06, h * 0.72), P(-w * 0.2, -0.06, h * 0.72), scl(mur, 0.6));
  }
  // par type de lieu : murs, toits, et de quoi remplir les cases de la carte du sol
  var VILLES = {
    tropique: { murs: [[0.88, 0.86, 0.80], [0.80, 0.84, 0.84], [0.86, 0.80, 0.68], [0.72, 0.80, 0.74]], toits: [[0.42, 0.44, 0.44], [0.50, 0.40, 0.34], [0.36, 0.44, 0.40]], et: [1, 2], d: 0.62, croupe: 0.7 },
    alpes: { murs: [[0.93, 0.80, 0.58], [0.92, 0.70, 0.52], [0.95, 0.90, 0.78], [0.86, 0.60, 0.46], [0.96, 0.86, 0.62]], toits: [[0.60, 0.33, 0.24], [0.66, 0.38, 0.27], [0.54, 0.31, 0.24]], et: [2, 4], d: 0.80, croupe: 0.6 },
    gorge: { murs: [[0.64, 0.38, 0.28], [0.84, 0.82, 0.76], [0.56, 0.60, 0.62], [0.70, 0.62, 0.48], [0.50, 0.56, 0.48]], toits: [[0.30, 0.30, 0.32], [0.38, 0.34, 0.31], [0.26, 0.31, 0.30]], et: [1, 2], d: 0.55, croupe: 0.25 },
    andalousie: { murs: [[0.96, 0.96, 0.93], [0.95, 0.94, 0.90], [0.97, 0.96, 0.95]], toits: [[0.66, 0.44, 0.33], [0.88, 0.86, 0.82], [0.72, 0.50, 0.38]], et: [2, 3], d: 0.92, croupe: 0.3 },
    cap: { murs: [[0.92, 0.90, 0.85], [0.86, 0.80, 0.70], [0.94, 0.93, 0.90], [0.80, 0.74, 0.66]], toits: [[0.44, 0.40, 0.38], [0.58, 0.38, 0.30], [0.36, 0.38, 0.42]], et: [1, 2], d: 0.74, croupe: 0.6 },
    madelinots: { murs: [[0.90, 0.16, 0.12], [0.99, 0.80, 0.14], [0.14, 0.50, 0.80], [0.26, 0.70, 0.36], [0.97, 0.96, 0.93], [0.68, 0.30, 0.66], [0.98, 0.50, 0.12], [0.12, 0.66, 0.68]], toits: [[0.30, 0.31, 0.34], [0.42, 0.22, 0.20], [0.24, 0.27, 0.33]], et: [2, 2], d: 0.34, croupe: 0.12 }
  };
  function batir(mb, T, L, al, dEau, occ) {
    var V = VILLES[L.amb.terre], NS = FL.Terrain.NS, C0 = FL.Terrain.C0, i, j, c, x, z, y, P, d, n = 0, ang, prises = {};
    function pick(l) { return l[Math.floor(al() * l.length)]; }
    function libre(x, z, r) { var a = Math.floor(x / 16), b = Math.floor(z / 16), p, q, k = Math.ceil(r / 16); for (p = -k; p <= k; p++) for (q = -k; q <= k; q++) if (prises[(a + p) + ',' + (b + q)]) return false; for (p = -k + 1; p < k; p++) for (q = -k + 1; q < k; q++) { prises[(a + p) + ',' + (b + q)] = 1; occ[(a + p) + ',' + (b + q)] = 1; } prises[a + ',' + b] = 1; occ[a + ',' + b] = 1; return true; }
    // orientation : le long de la pente du rivage (gradient de la distance à l'eau), à quelques degrés près
    function oriente(i, j) { var a = clamp(i, 2, NS - 3), b = clamp(j, 2, NS - 3), gx = dEau[a * NS + b + 2] - dEau[a * NS + b - 2], gz = dEau[(a + 2) * NS + b] - dEau[(a - 2) * NS + b]; return Math.atan2(gz, gx) - Math.PI / 2 + (al() - 0.5) * 0.16; }
    for (i = 0; i < NS; i++) for (j = 0; j < NS; j++) {
      c = T.classes[i * NS + j]; if (c !== 7 && c !== 14 && c !== 15) continue; d = dEau[i * NS + j]; if (d > 1500) continue;
      x = C0 + 24 * (j + al()); z = C0 + 24 * (i + al()); y = T.alt(x, z); if (y < 1.2 || carre(x) + carre(z) > carre(2850)) continue; ang = oriente(i, j);
      if (c === 7 && al() < V.d * (1 - 0.6 * lisse(500, 1500, d))) { if (!libre(x, z, 15)) continue; P = repere(x, y, z, ang); var et = V.et[0] + Math.floor(al() * (V.et[1] - V.et[0] + 1)); maison(mb, P, 8 + 6 * al(), 7 + 3 * al(), et * 2.9 + 0.3, pick(V.murs), pick(V.toits), al, d < 420, al() < V.croupe); n++; }
      else if (c === 14 && al() < 0.42) { if (!libre(x, z, 34)) continue; immeuble(mb, repere(x, y, z, ang), 20 + 16 * al(), 13 + 4 * al(), 3 + Math.floor((d < 260 ? 6 : 3) * al() * al() + 2 * al()), pick(V.murs), al); n++; }
      else if (c === 15 && al() < 0.30) { if (!libre(x, z, 40)) continue; hangar(mb, repere(x, y, z, ang), 24 + 22 * al(), 16 + 14 * al(), 6 + 5 * al(), pick([[0.74, 0.75, 0.74], [0.62, 0.68, 0.72], [0.80, 0.76, 0.66], [0.58, 0.40, 0.34]]), [0.66, 0.67, 0.68]); n++; }
    }
    return n;
  }

  // ------------------------------------------------------------------
  // Repères : ce qui fait reconnaître l'endroit
  // ------------------------------------------------------------------
  function phare(mb, x, y, z, h, r, blanc, rouge, bandes) {
    var n = bandes || 1, i; for (i = 0; i < n; i++) { var a = i / n, b = (i + 1) / n; mb.tube([x, y + h * a, z], [x, y + h * b, z], r * (1 - 0.34 * a), r * (1 - 0.34 * b), i % 2 ? rouge : blanc, 14); }
    mb.tube([x, y + h, z], [x, y + h + 0.5, z], r * 0.95, r * 0.95, [0.2, 0.2, 0.22], 14); mb.disc([x, y + h + 0.5, z], r * 0.95, [0.2, 0.2, 0.22], 14); mb.tube([x, y + h + 0.5, z], [x, y + h + 2.6, z], r * 0.52, r * 0.52, [0.75, 0.80, 0.82], 10); mb.tube([x, y + h + 2.6, z], [x, y + h + 4.2, z], r * 0.62, 0.05, rouge, 10);
  }
  // pont à poutres d'acier : piles, treillis, et deux tours de levage au milieu (pont de Hood River)
  function pontAcier(mb, a, b, T) {
    var dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz), u = [dx / L, dz / L], v = [-u[1], u[0]], y = 17, tr = 62, n = Math.round(L / tr), i, k, s, acier = [0.34, 0.42, 0.40], beton = [0.62, 0.61, 0.58], h, le = 6.6;
    function P(t, l, h) { return [a[0] + u[0] * t + v[0] * l, h, a[1] + u[1] * t + v[1] * l]; }
    mb.obox(P, -40, L + 40, -3.2, 3.2, y - 0.9, y, [0.40, 0.41, 0.42]);
    for (i = 0; i <= n; i++) { var t = i * L / n, p = P(t, 0, 0), f = Math.max(-T.alt(p[0], p[2]), -8); mb.obox(P, t - 1.6, t + 1.6, -4.2, 4.2, -Math.min(f, 6), y - 0.9, beton); }
    for (i = 0; i < n; i++) { var t0 = i * L / n, w = L / n, m = 6; h = 7.4;
      for (s = -1; s <= 1; s += 2) { mb.tube(P(t0 + w / m, s * 3.4, y + h), P(t0 + w - w / m, s * 3.4, y + h), 0.32, 0.32, acier, 5); mb.tube(P(t0, s * 3.4, y), P(t0 + w, s * 3.4, y), 0.34, 0.34, acier, 5);
        for (k = 0; k < m; k++) { var c0 = t0 + w * k / m, c1 = t0 + w * (k + 1) / m, h0 = k === 0 ? 0 : h, h1 = k === m - 1 ? 0 : h; mb.tube(P(c0, s * 3.4, y + (k % 2 ? h0 : 0)), P(c1, s * 3.4, y + (k % 2 ? 0 : h1)), 0.20, 0.20, acier, 4); if (k) mb.tube(P(c0, s * 3.4, y), P(c0, s * 3.4, y + h), 0.18, 0.18, acier, 4); } } }
    var mi = Math.round(n / 2) * L / n; [mi, mi + L / n].forEach(function (t) { for (s = -1; s <= 1; s += 2) { mb.obox(P, t - 1, t + 1, s * 3.9 - 0.7, s * 3.9 + 0.7, y, y + 36, acier); } mb.obox(P, t - 1.2, t + 1.2, -4.6, 4.6, y + 34, y + 36.4, acier); mb.obox(P, t - 1.0, t + 1.0, -4.6, 4.6, y + 18, y + 19.2, acier); }); void le;
  }
  function chateau(mb, x, y, z) { var P = repere(x, y, z, 0.3), m = [0.70, 0.62, 0.48], t = [0.76, 0.68, 0.53], k; mb.obox(P, -26, 26, -15, 15, -3, 9, m); [[-26, -15], [26, -15], [26, 15], [-26, 15], [0, -15], [0, 15]].forEach(function (c, i) { mb.obox(P, c[0] - 3.4, c[0] + 3.4, c[1] - 3.4, c[1] + 3.4, -3, i ? 13 : 20, t); for (k = 0; k < 3; k++) mb.obox(P, c[0] - 3.4 + k * 2.6, c[0] - 2.1 + k * 2.6, c[1] - 3.5, c[1] + 3.5, i ? 13 : 20, i ? 14.1 : 21.1, t); }); }
  function eglise(mb, x, y, z, ang, mur, toit, h) { var P = repere(x, y, z, ang), al = function () { return 0.8; }; maison(mb, P, 26, 11, 8, mur, toit, al, true, false); mb.obox(P, -17.5, -13, 3, 7.5, -2, h, mur); var c = P(-15.2, 5.2, h); mb.tube(c, [c[0], c[1] + h * 0.45, c[2]], 3.4, 0.1, toit, 4); }
  function eolienne() { var mb = new MeshBuilder(), i, b = [0.93, 0.94, 0.95]; for (i = 0; i < 3; i++) { var a = i * 2.0944, c = Math.cos(a), s = Math.sin(a), P = [], k; for (k = 0; k <= 5; k++) { var r = 0.03 + 0.97 * k / 5, w = 0.040 * (1 - 0.78 * k / 5) + 0.006; P.push([[0, r * c - w * 0.5 * -s, r * s - w * 0.5 * c], [0.012, r * c, r * s], [0, r * c + w * 0.8 * -s, r * s + w * 0.8 * c]]); } mb.nappe(P, b, {}); } mb.sphere([0.01, 0, 0], 0.035, b, 8, 6); return mb; }
  function grue(mb, P, h) { var c = [0.86, 0.34, 0.14], s; for (s = -1; s <= 1; s += 2) { mb.obox(P, -7, -6, s * 6 - 0.6, s * 6 + 0.6, 0, h, c); mb.obox(P, 6, 7, s * 6 - 0.6, s * 6 + 0.6, 0, h, c); } mb.obox(P, -10, 38, -1.4, 1.4, h, h + 2.6, c); mb.obox(P, -1, 1, -1, 1, h, h + 16, c); mb.tube(P(0, 0, h + 16), P(34, 0, h + 2.6), 0.25, 0.25, c, 4); mb.tube(P(0, 0, h + 16), P(-9, 0, h + 2.6), 0.25, 0.25, c, 4); }
  // coques : cargo, paquebot, bateau de pêche (homardier), le long de x
  function cargo(mb, L, genre) {
    var B = L * 0.075, N = 14, st = [], i, coque = genre === 'paquebot' ? [0.95, 0.96, 0.97] : [0.14, 0.20, 0.32], h = genre === 'paquebot' ? L * 0.045 : L * 0.050, s, k;
    for (i = 0; i <= N; i++) { var u = -1 + 2 * i / N, w = B * Math.pow(Math.max(0, 1 - Math.pow(Math.max(u, 0), 3.2)), 0.7) * (u < -0.92 ? 0.9 : 1); st.push([[u * L / 2 + (u > 0.9 ? 0 : 0), -3, w * 0.8], [u * L / 2 * (1 + 0.02 * (u > 0.8 ? 1 : 0)), h + (u > 0.8 ? h * 0.35 * (u - 0.8) / 0.2 : 0), w]]); }
    for (i = 0; i < N; i++) for (s = -1; s <= 1; s += 2) { var a = st[i], b = st[i + 1], f = function (p) { return [p[0], p[1], p[2] * s]; }; mb.quad(f(a[0]), f(b[0]), f(b[1]), f(a[1]), coque); mb.quad(f([a[0][0], 0.2, a[0][2] * 1.01]), f([b[0][0], 0.2, b[0][2] * 1.01]), f([b[0][0], -3, b[0][2] * 1.01]), f([a[0][0], -3, a[0][2] * 1.01]), [0.50, 0.14, 0.12]); mb.tri([a[1][0], a[1][1], 0], f(a[1]), f(b[1]), [0.55, 0.40, 0.34]); mb.tri([a[1][0], a[1][1], 0], f(b[1]), [b[1][0], b[1][1], 0], [0.55, 0.40, 0.34]); }
    if (genre === 'paquebot') { for (k = 0; k < 7; k++) { mb.box([-L * (0.44 - 0.012 * k), h + k * 3, -B * 0.93], [L * (0.34 - 0.030 * k), h + k * 3 + 3, B * 0.93], [0.96, 0.96, 0.95]); mb.box([-L * (0.43 - 0.012 * k), h + k * 3 + 0.9, -B * 0.95], [L * (0.33 - 0.030 * k), h + k * 3 + 2.1, B * 0.95], [0.22, 0.32, 0.42]); } mb.box([-L * 0.20, h + 21, -B * 0.35], [-L * 0.10, h + 30, B * 0.35], [0.16, 0.34, 0.60]); }
    else { mb.box([-L * 0.46, h, -B * 0.8], [-L * 0.37, h + 19, B * 0.8], [0.93, 0.93, 0.90]); mb.box([-L * 0.462, h + 14.5, -B * 0.82], [-L * 0.368, h + 16.5, B * 0.82], [0.12, 0.17, 0.22]); mb.box([-L * 0.455, h + 19, -B * 0.2], [-L * 0.425, h + 25, B * 0.2], [0.80, 0.30, 0.18]); var co = [[0.70, 0.24, 0.18], [0.20, 0.40, 0.62], [0.86, 0.66, 0.24], [0.28, 0.52, 0.42], [0.84, 0.84, 0.82], [0.56, 0.32, 0.22]], g = hasard(L); for (i = 0; i < 11; i++) for (s = 0; s < 4; s++) { var hh = 1 + Math.floor(g() * 4); for (k = 0; k < hh; k++) mb.box([-L * 0.35 + i * L * 0.066, h + k * 2.7, -B * 0.86 + s * B * 0.43], [-L * 0.35 + (i + 0.94) * L * 0.066, h + (k + 0.96) * 2.7, -B * 0.86 + (s + 0.95) * B * 0.43], co[Math.floor(g() * 6)]); } }
  }
  function homardier(mb, L, col) { var st = [], i, N = 8, s; for (i = 0; i <= N; i++) { var u = -1 + 2 * i / N, w = L * 0.17 * Math.pow(Math.max(0.02, 1 - Math.pow(Math.max(u, 0), 2.4)), 0.7); st.push([[u * L / 2, -0.6, w * 0.6], [u * L / 2, 1.0 + 0.9 * lisse(0, 1, u), w]]); } for (i = 0; i < N; i++) for (s = -1; s <= 1; s += 2) { var a = st[i], b = st[i + 1]; mb.quad([a[0][0], a[0][1], a[0][2] * s], [b[0][0], b[0][1], b[0][2] * s], [b[1][0], b[1][1], b[1][2] * s], [a[1][0], a[1][1], a[1][2] * s], col); mb.tri([a[1][0], a[1][1] - 0.2, 0], [a[1][0], a[1][1] - 0.2, a[1][2] * s], [b[1][0], b[1][1] - 0.2, b[1][2] * s], [0.80, 0.78, 0.70]); } mb.box([L * 0.02, 0.9, -L * 0.11], [L * 0.24, 3.3, L * 0.11], [0.96, 0.96, 0.94]); mb.box([L * 0.03, 2.2, -L * 0.112], [L * 0.242, 2.9, L * 0.112], [0.14, 0.20, 0.26]); mb.tube([L * 0.05, 3.3, 0], [L * 0.05, 6.4, 0], 0.05, 0.03, [0.3, 0.3, 0.3], 5); }

  // Les autres sur l'eau : un voisin en wing, un kite (l'aile à 23 m de haut, au bout de ses lignes), un dériveur. Regard vers +x, le vent vient de −z.
  function voisin(couleurs) {
    var mb = new MeshBuilder(), i, nk = couleurs[0], c1 = couleurs[1], c2 = couleurs[2];
    mb.tuyau([[-0.80, 0.62, 0], [-0.4, 0.60, 0], [0.3, 0.60, 0], [0.80, 0.66, 0]], function (k) { return [0.10, 0.20, 0.20, 0.05][k]; }, [0.94, 0.94, 0.92], 8); mb.tube([0, 0.6, 0], [0, -0.3, 0], 0.03, 0.03, [0.1, 0.1, 0.12], 5);
    [[-0.30, 0.02], [0.32, 0.02]].forEach(function (p) { mb.tuyau([[p[0], 0.72, p[1]], [p[0] * 0.8, 1.12, 0.18], [p[0] * 0.35, 1.52, -0.10]], function (k) { return [0.05, 0.065, 0.085][k]; }, [0.08, 0.09, 0.12], 6); });
    mb.tuyau([[0, 1.50, -0.12], [0.04, 1.80, -0.18], [0.05, 2.08, -0.20]], function (k) { return [0.13, 0.16, 0.12][k]; }, c1, 8); mb.sphere([0.06, 2.30, -0.20], 0.125, c2, 9, 7);
    [[-0.15], [0.20]].forEach(function (p) { mb.tuyau([[p[0], 2.02, -0.16], [p[0] * 1.6, 2.06, 0.18], [p[0] * 1.9, 2.20, 0.42]], 0.045, [0.08, 0.09, 0.12], 5); });
    var P = [], Nw = 12; for (i = 0; i <= Nw; i++) { var t = -1 + 2 * i / Nw, t2 = t * t, z = 0.50 + 0.62 * 1.5 * (t * 0.7 + 0) + 0.25 * t2, y = 2.5 + 1.55 * t * 0.72 - 0.42 * t2, xl = 0.95 - 0.75 * t2, xt = -0.85 * (1 - 0.72 * t2); P.push([[xl, y, z], [(xl * 0.4 + xt * 0.6), y + 0.10, z + 0.16 * (1 - t2)], [xt, y, z]]); }
    mb.nappe(P, function (i) { return i < 2 || i > Nw - 3 ? nk : (i % 4 < 2 ? c1 : c2); }, { sens: 1 }); mb.tuyau(P.map(function (q) { return q[0]; }), function (k) { return 0.11 - 0.07 * Math.abs(-1 + 2 * k / Nw); }, nk, 7);
    return mb;
  }
  function kite(couleurs) {
    var mb = new MeshBuilder(), c1 = couleurs[1], c2 = couleurs[2], i, N = 14, P = [], C = [2.0, 15.5, 16.5], bar = [0.3, 1.75, 0.55], a;
    mb.tuyau([[-0.70, 0.08, 0], [0, 0.05, 0], [0.70, 0.08, 0]], function (k) { return [0.10, 0.20, 0.10][k]; }, [0.92, 0.60, 0.20], 7); mb.tuyau([[-0.25, 0.10, 0], [-0.1, 0.55, 0.02], [0, 0.98, -0.32]], 0.07, [0.08, 0.09, 0.12], 6); mb.tuyau([[0.25, 0.10, 0], [0.2, 0.55, 0.02], [0, 0.98, -0.32]], 0.07, [0.08, 0.09, 0.12], 6);
    mb.tuyau([[0, 0.98, -0.32], [0.02, 1.30, -0.52], [0.03, 1.55, -0.62]], 0.14, [0.10, 0.12, 0.18], 7); mb.sphere([0.05, 1.78, -0.68], 0.12, c2, 8, 6); mb.tuyau([[0.05, 1.52, -0.52], bar], 0.045, [0.08, 0.09, 0.12], 5); mb.tube([bar[0] - 0.25, bar[1], bar[2]], [bar[0] + 0.25, bar[1], bar[2]], 0.018, 0.018, c1, 5);
    var ax = nrm(sub(C, bar)), sd = nrm(cross([1, 0, 0], ax)), fw = cross(ax, sd);
    for (i = 0; i <= N; i++) { a = -1.25 + 2.5 * i / N; var R = 3.4, e = add(C, add(scl(sd, R * Math.sin(a) * 1.12), scl(ax, R * (Math.cos(a) - 0.75)))), ch = 1.15 * Math.sqrt(Math.max(0.03, 1 - carre(a / 1.32))); P.push([add(e, scl(fw, -ch * 0.35)), add(e, add(scl(fw, ch * 0.15), scl(ax, 0.10))), add(e, scl(fw, ch * 0.8))]); }
    mb.nappe(P, function (i) { return i < 2 || i > N - 3 ? c2 : (i % 5 < 3 ? c1 : c2); }, { sens: 1 }); mb.tuyau(P.map(function (q) { return q[0]; }), function (k) { return 0.16 - 0.08 * Math.abs(-1 + 2 * k / N); }, couleurs[0], 6);
    mb.tube(bar, P[0][1], 0.012, 0.012, [0.75, 0.75, 0.75], 3); mb.tube(bar, P[N][1], 0.012, 0.012, [0.75, 0.75, 0.75], 3); mb.tube(bar, P[N / 2][0], 0.012, 0.012, [0.75, 0.75, 0.75], 3); return mb;
  }
  // Un dériveur en double : coque ouverte et basse, grand-voile et foc débordés, deux équipiers au rappel du côté du vent (−z). La gîte vient au dessin.
  function deriveur(col) {
    var mb = new MeshBuilder(), P = [], D = [], i, k, n = 12, blanc = [0.95, 0.95, 0.93], pont = [0.80, 0.82, 0.82], fond = [0.50, 0.53, 0.55], noir = [0.07, 0.08, 0.11], alu = [0.72, 0.73, 0.75];
    for (i = 0; i <= n; i++) {
      var u = i / n, x = -2.45 + 5.0 * u, w = u < 0.35 ? 0.82 - 0.15 * carre((0.35 - u) / 0.35) : 0.82 * Math.pow(Math.max(0.0004, 1 - Math.pow((u - 0.35) / 0.65, 2.2)), 0.8), h = 0.34 + 0.22 * u * u, f = Math.min(-0.12 + 0.46 * Math.pow(u, 5), h - 0.05), q = [], d;
      for (k = 0; k <= 10; k++) { var s = -1 + k / 5, as = Math.abs(s); q.push([x + 0.10 * u * as, f + (h - f) * Math.pow(as, 2.6), w * (s < 0 ? -1 : 1) * Math.pow(as, 0.75)]); }
      P.push(q); d = x + 0.10 * u;
      D.push(x < 0.72 ? [[d, h, -w], [d, h + 0.02, -w + 0.20], [x, 0.14, -w + 0.25], [x, 0.10, 0], [x, 0.14, w - 0.25], [d, h + 0.02, w - 0.20], [d, h, w]] : [-1, -0.7, -0.35, 0, 0.35, 0.7, 1].map(function (r) { return [d, h + 0.07 * (1 - r * r), w * r]; }));
    }
    mb.nappe(P, function (i, j) { return j === 0 || j === 9 ? col : blanc; }, {});
    for (i = 0; i < n; i++) for (k = 0; k < 6; k++) mb.quad(D[i][k], D[i + 1][k], D[i + 1][k + 1], D[i][k + 1], k === 2 || k === 3 ? (D[i][3][1] < 0.2 ? fond : pont) : pont);
    for (k = 0; k < 10; k++) mb.tri([-2.45, 0.12, 0], P[0][k], P[0][k + 1], blanc);
    // gréement : le mât, la bôme ouverte de 26°, la grand-voile qui se vrille vers le haut, le foc
    mb.tube([0.62, 0.40, 0], [0.58, 6.75, 0], 0.045, 0.028, alu, 6); mb.tube([0.62, 1.12, 0], [0.62 - 2.55 * Math.cos(26 * DEG), 1.12, 2.55 * Math.sin(26 * DEG)], 0.035, 0.03, alu, 5);
    P = []; for (i = 0; i <= 9; i++) { var a = i / 9, b = (26 + 13 * a) * DEG, c = 2.5 * Math.pow(1 - a, 0.8) + 0.14, r = []; for (k = 0; k <= 7; k++) { var v = k / 7, z = 0.36 * v * (1 - v) * (1.2 - 0.5 * v) * c; r.push([0.60 - 0.02 * a - c * v * Math.cos(b) + z * Math.sin(b), 1.18 + 5.45 * a + 0.05 * v * (1 - a), c * v * Math.sin(b) + z * Math.cos(b)]); } P.push(r); }
    mb.nappe(P, function (i) { return i === 7 || i === 8 ? col : blanc; }, {});
    P = []; for (i = 0; i <= 7; i++) { a = i / 7; r = []; for (k = 0; k <= 5; k++) { v = k / 5; z = 0.62 * v * (1 - v) * (1 - a); r.push([lerp(lerp(2.42, 0.50, v), 0.66, a) + 0.4 * z, lerp(lerp(0.62, 0.98, v), 5.15, a), 0.72 * v * (1 - a) * (1 + 0.45 * a) + z]); } P.push(r); }
    mb.nappe(P, [0.93, 0.93, 0.91], {});
    mb.tube([2.45, 0.60, 0], [0.62, 5.25, 0], 0.008, 0.008, alu, 3); mb.tube([0.40, 0.45, -0.78], [0.60, 5.2, 0], 0.008, 0.008, alu, 3); mb.tube([0.40, 0.45, 0.78], [0.60, 5.2, 0], 0.008, 0.008, alu, 3);
    mb.tube([-2.50, 0.50, 0], [-2.64, -0.40, 0], 0.035, 0.05, noir, 5); mb.tube([-2.46, 0.50, 0], [-1.45, 0.58, -0.10], 0.022, 0.018, alu, 4);
    [[-0.22, 0.30, 0.74, -0.52], [-1.12, -1.40, 0.62, -0.30]].forEach(function (e, i) {
      var x = e[0]; [-0.09, 0.09].forEach(function (d) { mb.tuyau([[x + d, 0.52, -0.80], [x + d * 1.2, 0.60, -0.44], [x + d * 1.2, 0.22, -0.16]], function (k) { return [0.095, 0.07, 0.055][k]; }, noir, 6); });
      mb.tuyau([[x, 0.52, -0.84], [x, 0.76, -1.06], [x, 0.98, -1.22]], function (k) { return [0.14, 0.18, 0.13][k]; }, i ? col : [0.92, 0.46, 0.14], 8); mb.sphere([x + 0.02, 1.20, -1.30], 0.118, i ? [0.93, 0.93, 0.92] : [0.16, 0.18, 0.22], 9, 7);
      [-0.15, 0.15].forEach(function (d) { mb.tuyau([[x + d, 0.95, -1.16], [lerp(x + d, e[1], 0.45), 0.74, -0.98], [e[1], e[2], e[3]]], 0.045, noir, 5); });
    });
    return mb;
  }
  var LIVREES = [[[0.10, 0.10, 0.13], [0.94, 0.36, 0.12], [0.98, 0.90, 0.80]], [[0.08, 0.14, 0.26], [0.16, 0.56, 0.86], [0.96, 0.96, 0.94]], [[0.12, 0.12, 0.14], [0.90, 0.18, 0.40], [0.99, 0.80, 0.24]], [[0.10, 0.20, 0.18], [0.98, 0.80, 0.14], [0.12, 0.14, 0.18]], [[0.14, 0.10, 0.20], [0.50, 0.28, 0.72], [0.72, 0.90, 0.94]]];

  // mb : ce qui est à terre ; o.eau : objets posés sur l'eau [{ m, x, z, cap }] ; o.eol : éoliennes [x, y, z, taille, phase] ; o.navires : [m, x, z, cap, vitesse, course]
  var REPERES = {
    maui: function (mb, T, o) {
      var m = new MeshBuilder(); cargo(m, 260, 'paquebot'); o.eau.push({ m: m, x: -3230, z: 900, cap: 12 }); grue(mb, repere(-2900, 2.6, 1130, 0.2), 34); grue(mb, repere(-2800, 2.6, 1150, 0.2), 34);
      mb.tube([1750, 6, 1010], [1750, 34, 1010], 3.2, 3.0, [0.86, 0.85, 0.80], 10); mb.tube([1750, 34, 1010], [1750, 39, 1010], 5.0, 5.6, [0.20, 0.30, 0.36], 10); mb.tube([1750, 39, 1010], [1750, 40.5, 1010], 5.6, 4.6, [0.86, 0.85, 0.80], 10);      // la tour de l'aéroport
      [[-250, 1], [-900, 0], [500, 2]].forEach(function (q) { var z = 60; while (T.alt(q[0], z) < 0.9 && z < 900) z += 4; var P = repere(q[0], T.alt(q[0], z + 4), z + 4, 0); mb.obox(P, -1.3, 1.3, -1.3, 1.3, 2.2, 4.4, [0.96, 0.80, 0.24]); mb.obox(P, -1.7, 1.7, -1.7, 1.7, 4.4, 4.6, [0.90, 0.92, 0.92]); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (c) { mb.tube(P(c[0] * 1.6, c[1] * 1.6, -0.6), P(c[0], c[1], 2.3), 0.09, 0.09, [0.90, 0.90, 0.88], 4); }); });      // les postes des sauveteurs
      o.voisins = [['kite', -1500, 90, 260, 0], ['kite', -1750, 30, 300, 9], ['kite', -1300, -40, 280, 17], ['wing', 430, -60, 230, 5], ['wing', -620, -120, 260, 13], ['wing', 260, -640, 300, 2], ['wing', -420, -820, 320, 21]];
    },
    garde: function (mb, T, o) {
      eglise(mb, 1135, T.alt(1135, -330), -330, 1.4, [0.95, 0.86, 0.66], [0.62, 0.35, 0.25], 25); eglise(mb, -1250, T.alt(-1250, -2330), -2330, 0.2, [0.90, 0.84, 0.72], [0.58, 0.33, 0.25], 28); mb.obox(repere(-1120, 2, -2270, 0.1), -4, 4, -4, 4, -2, 34, [0.72, 0.68, 0.60]);      // la tour Apponale, à Riva
      var m = new MeshBuilder(); F.buildBoat(m, 24, 1, 0, false, [0.95, 0.95, 0.93]); m.box([-9, 1.6, -3], [6, 4.4, 3], [0.95, 0.95, 0.93]); m.box([-8.6, 2.5, -3.05], [5.6, 3.6, 3.05], [0.16, 0.26, 0.36]); o.navires.push([m, -900, -600, 205, 5.5, 5200]);      // la navette du lac
      o.voisins = [['wing', 520, -640, 260, 0], ['wing', 300, -880, 320, 11], ['wing', -420, -900, 340, 23], ['voile', -900, -300, 420, 7], ['voile', -650, 420, 460, 31], ['wing', 380, 260, 240, 16], ['voile', -1250, 60, 380, 19]];
    },
    hood: function (mb, T, o) {
      pontAcier(mb, [1376, 905], [1718, -405], T);
      var m = new MeshBuilder(); m.box([-34, -1.2, -6], [34, 2.4, 6], [0.42, 0.26, 0.20]); m.box([-32, 2.4, -5.2], [32, 3.6, 5.2], [0.55, 0.50, 0.42]); m.box([-50, -1, -4.5], [-35, 2.6, 4.5], [0.18, 0.28, 0.42]); m.box([-47, 2.6, -3.2], [-39, 8.4, 3.2], [0.94, 0.94, 0.92]); m.box([-47.1, 6.2, -3.3], [-38.9, 7.6, 3.3], [0.14, 0.20, 0.26]); o.navires.push([m, 700, -560, 268, 3.2, 5200]);      // la barge et son pousseur
      o.voisins = [['wing', -560, -160, 330, 0], ['wing', -980, -420, 300, 8], ['wing', -300, -560, 280, 15], ['kite', 330, 60, 240, 4], ['kite', 620, -60, 280, 12], ['wing', -1500, -330, 330, 26], ['kite', 180, -260, 260, 21]];
    },
    tarifa: function (mb, T, o) {
      var g = hasard(3), k, x, z, y; phare(mb, 2300, T.alt(2300, 3660), 3660, 28, 3.4, [0.95, 0.95, 0.92], [0.74, 0.20, 0.16]); chateau(mb, 2560, T.alt(2560, 2210), 2210); eglise(mb, 2790, T.alt(2790, 1990), 1990, 0.8, [0.93, 0.90, 0.82], [0.66, 0.45, 0.34], 26);
      // les parcs d'éoliennes, sur les crêtes derrière la ville et au nord
      [[4300, -900, 5400, -3000, 9], [4900, -3300, 5600, -6000, 9], [-1700, -5500, -700, -9000, 10], [2500, -4600, 3600, -7000, 8], [-7300, -5800, -7900, -6900, 5]].forEach(function (q) { for (k = 0; k < q[4]; k++) { var t = (k + 0.5) / q[4]; x = lerp(q[0], q[2], t) + 60 * (g() - 0.5); z = lerp(q[1], q[3], t) + 60 * (g() - 0.5); var best = -9, bx = x, bz = z, a; for (a = -3; a <= 3; a++) { y = T.alt(x + a * 90, z + a * 40); if (y > best) { best = y; bx = x + a * 90; bz = z + a * 40; } } o.eol.push([bx, best, bz, 62 + 14 * g(), g() * 6.28]); } });
      var m1 = new MeshBuilder(); cargo(m1, 230); o.navires.push([m1, -1500, 6200, 96, 7.5, 14000]); var m2 = new MeshBuilder(); cargo(m2, 180); o.navires.push([m2, 3500, 9000, 275, 6.5, 14000]);
      o.voisins = [['kite', 250, 60, 240, 0], ['kite', -350, -420, 260, 6], ['kite', 620, 420, 260, 13], ['kite', -820, -760, 280, 19], ['wing', -120, 420, 300, 3], ['wing', 420, 900, 320, 16], ['kite', 980, 860, 260, 25], ['wing', -900, -200, 300, 28]];
    },
    lecap: function (mb, T, o) {
      // au pied de la montagne : les tours du centre, le stade, les portiques du port ; l'île de Robben et son phare
      var g = hasard(9), k, x, z, h; for (k = 0; k < 46; k++) { x = -4600 + 1500 * (g() + g() - 1); z = 10950 + 900 * (g() + g() - 1); h = 24 + 105 * Math.pow(g(), 2.4); mb.box([x - 16, 5, z - 16], [x + 16, 5 + h, z + 16], g() < 0.5 ? [0.62, 0.66, 0.70] : [0.74, 0.72, 0.68]); }
      mb.tube([-6200, 8, 8750], [-6200, 52, 8750], 118, 132, [0.92, 0.92, 0.90], 26); mb.disc([-6200, 52, 8750], 130, [0.80, 0.82, 0.82], 26); for (k = 0; k < 7; k++) grue(mb, repere(-3300 + k * 150, 4, 9100, 1.2), 46); phare(mb, -9250, 24, -900, 18, 2.6, [0.95, 0.95, 0.93], [0.80, 0.18, 0.14], 2);
      var m = new MeshBuilder(); cargo(m, 210); o.eau.push({ m: m, x: -4600, z: 4300, cap: 150 }); var m2 = new MeshBuilder(); cargo(m2, 170); o.eau.push({ m: m2, x: -6100, z: 2100, cap: 146 });
      o.voisins = [['kite', 380, 250, 240, 0], ['kite', 150, 700, 280, 7], ['kite', 520, 900, 230, 14], ['kite', -260, -520, 280, 20], ['kite', 260, -330, 230, 27], ['wing', -420, 520, 320, 4], ['wing', -300, -950, 320, 17], ['kite', 700, 1500, 250, 11]];
    },
    madeleine: function (mb, T, o) {
      phare(mb, -1500, T.alt(-1500, 2650), 2650, 15, 2.6, [0.96, 0.96, 0.94], [0.84, 0.16, 0.14]); eglise(mb, 420, T.alt(420, 2560), 2560, 0.4, [0.96, 0.96, 0.94], [0.42, 0.44, 0.48], 22);
      var i, c = [[0.84, 0.20, 0.16], [0.16, 0.40, 0.66], [0.20, 0.52, 0.36], [0.95, 0.95, 0.93]]; for (i = 0; i < 4; i++) { var m = new MeshBuilder(); homardier(m, 12.5, c[i]); o.eau.push({ m: m, x: 2300 + 260 * i, z: 900 + 330 * i, cap: 228 + 9 * i }); }
      var P; for (i = 0; i < 16; i++) { var z = -3000 + i * 370, x = z < -1500 ? 740 + (z + 2300) * 0.24 : (z < -1050 ? 1000 : 1060 + (z + 1050) * 0.27); if (T.alt(x + 16, z) < 0.6) continue; P = repere(x + 16, T.alt(x + 16, z), z, 0); mb.tube(P(0, 0, -1), P(0, 0, 8.5), 0.14, 0.11, [0.44, 0.38, 0.32], 5); mb.obox(P, -0.9, 0.9, -0.05, 0.05, 7.7, 7.85, [0.44, 0.38, 0.32]); }      // les poteaux de la route 199
      o.voisins = [['kite', 420, 520, 240, 0], ['kite', 180, 900, 260, 10], ['wing', -420, 260, 320, 5], ['wing', -650, -520, 320, 18], ['kite', -200, 1150, 240, 24]];
    }
  };

  // ------------------------------------------------------------------
  // La mise à l'eau : sur le rivage le plus proche du départ, des wings et des kites posés, des gens qui gréent, des fourgons, une manche à air
  // ------------------------------------------------------------------
  function ajoute(mb, sub, x, y, z, cap) {                                                              // copie un petit maillage, tourné de +x vers le cap donné (radians)
    var f = [Math.sin(cap), -Math.cos(cap)], d = sub.d, i, q; for (i = 0; i < d.length; i += 10) { q = d; mb.d.push(x + q[i] * f[0] - q[i + 2] * f[1], y + q[i + 1], z + q[i] * f[1] + q[i + 2] * f[0], q[i + 3] * f[0] - q[i + 5] * f[1], q[i + 4], q[i + 3] * f[1] + q[i + 5] * f[0], q[i + 6], q[i + 7], q[i + 8], q[i + 9]); mb.n++; }
  }
  function fourgon(mb, P, c, haut) {
    var v = [0.10, 0.14, 0.18], n = [0.07, 0.07, 0.08], i, s; mb.obox(P, -2.4, 1.5, -0.95, 0.95, 0.35, haut, c); mb.obox(P, 1.5, 2.5, -0.92, 0.92, 0.35, 1.15, c); mb.obox(P, 1.45, 1.95, -0.88, 0.88, 1.1, haut - 0.12, v); mb.obox(P, -2.1, 1.1, -0.97, 0.97, 1.15, haut - 0.35, v);
    for (i = -1; i <= 1; i += 2) for (s = -1; s <= 1; s += 2) mb.tube(P(i * 1.55, s * 0.98, 0.34), P(i * 1.55, s * 0.74, 0.34), 0.34, 0.34, n, 10);
  }
  // Les gens de la plage : la posture (voir js/vacanciers.js : 0 main sur la hanche, 1 fait signe, 2 montre du doigt, 3 bras croisés, 4 filme, 5 assis), puis les couleurs.
  // Les postures 0 et 3 sont en combinaison ; 1, 2, 4 et 5 regardent la mer.
  var MONDE = [
    [3, { haut: [0.13, 0.15, 0.19], cheveux: [0.16, 0.10, 0.07] }], [1, { haut: [0.94, 0.92, 0.86], bas: [0.16, 0.34, 0.52], cheveux: [0.36, 0.22, 0.12] }],
    [2, { haut: [0.92, 0.44, 0.16], bas: [0.20, 0.26, 0.38], cheveux: [0.10, 0.08, 0.07], peau: [0.52, 0.36, 0.26], casquette: [0.94, 0.94, 0.92] }], [0, { haut: [0.08, 0.36, 0.42], cheveux: [0.55, 0.42, 0.24] }],
    [5, { haut: [0.10, 0.62, 0.66], bas: [0.10, 0.12, 0.16], cheveux: [0.12, 0.08, 0.06], peau: [0.72, 0.52, 0.38] }], [4, { haut: [0.50, 0.70, 0.30], bas: [0.72, 0.64, 0.50], cheveux: [0.60, 0.60, 0.60] }],
    [3, { haut: [0.16, 0.17, 0.20], cheveux: [0.72, 0.56, 0.32] }], [2, { haut: [0.90, 0.24, 0.28], bas: [0.86, 0.84, 0.78], casquette: [0.10, 0.24, 0.50] }],
    [0, { haut: [0.12, 0.13, 0.16], cheveux: [0.08, 0.06, 0.05], peau: [0.52, 0.36, 0.26] }], [5, { haut: [0.98, 0.80, 0.30], bas: [0.30, 0.34, 0.42], cheveux: [0.58, 0.30, 0.14] }],
    [1, { haut: [0.24, 0.40, 0.78], bas: [0.93, 0.92, 0.88], cheveux: [0.10, 0.07, 0.06], peau: [0.66, 0.46, 0.34] }]
  ];
  function miseALEau(mb, T, L, vent, al, occ) {
    var d0 = L.depart.r, p = null, a, r, x, z, k, c, y;
    if (L.plage) { p = [L.plage[0], L.plage[1], 0, Math.atan2(L.plage[1] - d0[1], L.plage[0] - d0[0])]; }
    else for (a = 0; a < 6.28; a += 0.0873) for (r = 40; r < 1600; r += 8) { if (p && r >= p[2]) break; x = d0[0] + r * Math.cos(a); z = d0[1] + r * Math.sin(a); if (T.alt(x, z) > 0.6) { c = T.sol(x, z); if (c && c !== 6 && c !== 7 && c !== 14 && c !== 4 && c !== 5) p = [x, z, r, a]; break; } }
    if (!p) return null; var u = [Math.cos(p[3]), Math.sin(p[3])], v = [-u[1], u[0]];
    // un point du rivage : s mètres le long de la plage, puis « recul » mètres vers l'intérieur
    function lieu(s, recul) { var q, X, Z; for (q = -120; q < 160; q += 3) { X = p[0] + v[0] * s + u[0] * q; Z = p[1] + v[1] * s + u[1] * q; if (T.alt(X, Z) > 0.35) { X += u[0] * recul; Z += u[1] * recul; q = T.alt(X, Z); if (!(q > 0.3 && q < 12)) return null; occ[Math.floor(X / 16) + ',' + Math.floor(Z / 16)] = 1; return [X, q, Z]; } } return null; }
    var coul = [[[0.10, 0.62, 0.66], [0.96, 0.95, 0.90]], [[0.93, 0.40, 0.14], [0.98, 0.82, 0.30]], [[0.80, 0.16, 0.24], [0.95, 0.93, 0.90]], [[0.24, 0.40, 0.78], [0.72, 0.88, 0.96]], [[0.54, 0.30, 0.70], [0.96, 0.60, 0.72]], [[0.12, 0.13, 0.16], [0.96, 0.78, 0.16]]], q;
    for (k = 0; k < 9; k++) { q = lieu(-95 + 23 * k + 9 * al(), 6 + 13 * al()); if (q) F.buildWingProp(mb, [q[0], q[1] + 0.06, q[2]], al() * 6.28, k % 3 === 1 ? 7.2 : 3.6 + al(), coul[k % 6][0], coul[k % 6][1]); }
    var mer = Math.atan2(-u[0], u[1]), qui, g; for (k = 0; k < 11; k++) { q = lieu(-90 + 18 * k + 8 * al(), 3 + 18 * al()); if (!q) continue; g = new MeshBuilder(); qui = MONDE[k % MONDE.length]; root.FoilGens.poser(g, qui[0], qui[1]); r = al(); ajoute(mb, g, q[0], q[1] - 0.02, q[2], qui[0] % 3 ? mer + (r - 0.5) * 1.1 : r * 6.28); }
    var cv = [[0.93, 0.93, 0.90], [0.20, 0.46, 0.56], [0.86, 0.60, 0.22], [0.55, 0.58, 0.60]]; for (k = 0; k < 6; k++) { q = lieu(-70 + 26 * k + 6 * al(), 34 + 10 * al()); if (q && q[1] > 0.7) fourgon(mb, repere(q[0], q[1] - 0.05, q[2], Math.atan2(v[1], v[0]) + (al() - 0.5) * 0.3 + (k % 2 ? Math.PI : 0)), cv[k % 4], 1.75 + 0.5 * al()); }
    q = lieu(12, 9); if (q) { y = q[1]; mb.tube([q[0], y - 0.5, q[2]], [q[0], y + 7, q[2]], 0.055, 0.04, [0.92, 0.92, 0.90], 6); var w = [-Math.sin(vent), Math.cos(vent)], e = [q[0], y + 6.9, q[2]]; for (k = 0; k < 5; k++) mb.tube([e[0] + w[0] * 0.55 * k, e[1] - 0.05 * k * k * 0.5, e[2] + w[1] * 0.55 * k], [e[0] + w[0] * 0.55 * (k + 1), e[1] - 0.05 * (k + 1) * (k + 1) * 0.5, e[2] + w[1] * 0.55 * (k + 1)], 0.36 - 0.045 * k, 0.36 - 0.045 * (k + 1), k % 2 ? [0.96, 0.95, 0.92] : [0.93, 0.36, 0.12], 9); }
    return p;
  }

  // ------------------------------------------------------------------
  // Arrivée dans une destination
  // ------------------------------------------------------------------
  function installer(R, def) {
    var T = def.terrain, L = def.lieu, al = hasard(Math.round(Math.abs(L.lat * 1000))), occ = {}, i, k;
    T.abriter(def.windDir * DEG);
    R.mLoin = { secs: maillePolaire(R, T.na, T.nr, function (i) { return T.r0 * Math.exp(T.rr * i); }, T.f, LOIN[L.amb.terre], { alt: function (x, z) { return T.alt(x, z); }, sous: function (x, z) { return pres(x, z) <= 0 ? 35 : 0; } }) };
    R.cote = installerCote(R, T, L);
    var X = R.fixe = { arbres: [], eau: [], eol: [], navires: [], voisins: [], bancs: null, vent: def.windDir * DEG }, dE = distanceEau(T), mb = new MeshBuilder();
    batir(mb, T, L, al, dE, occ);
    if (REPERES[L.id]) REPERES[L.id](mb, T, X);
    X.plage = miseALEau(mb, T, L, X.vent, al, occ);
    X.m = mb.n ? R.mesh(mb) : null;
    X.eau.forEach(function (e) { e.m = R.mesh(e.m); }); X.navires.forEach(function (e) { e[0] = R.mesh(e[0]); });
    if (X.eol.length) { X.mEol = R.mesh(eolienne()); var mt = new MeshBuilder(); X.eol.forEach(function (e) { mt.tube([e[0], e[1] - 3, e[2]], [e[0], e[1] + e[3], e[2]], e[3] * 0.030, e[3] * 0.018, [0.93, 0.94, 0.95], 8); }); X.mMats = R.mesh(mt); }
    // les voisins : une livrée chacun
    X.mV = { wing: [], kite: [], voile: [] }; for (i = 0; i < 5; i++) { X.mV.wing.push(null); X.mV.kite.push(null); X.mV.voile.push(null); }
    X.voisins.forEach(function (v, i) { k = i % 5; if (!X.mV[v[0]][k]) X.mV[v[0]][k] = R.mesh(v[0] === 'wing' ? voisin(LIVREES[k]) : (v[0] === 'kite' ? kite(LIVREES[k]) : deriveur(LIVREES[k][1]))); });
    if (R.div) X.arbres = semer(R, T, L, al, dE, function (x, z) { return !occ[Math.floor(x / 16) + ',' + Math.floor(z / 16)]; });
    if (L.amb.nuages.nappe) X.bancs = nappe(R, T);
    void i;
  }
  // La « nappe » : le nuage que le vent de sud-est pose sur le plateau de la montagne de la Table. Il déborde de la falaise nord et s'y efface.
  // Des carrés de brume face à la caméra : (x, y, z, opacité), (demi-largeur, demi-hauteur, décalages du motif)
  function nappe(R, T) {
    var d = [], g = hasard(5), k, x, z, s, bord = {};
    function arete(x) { var c = Math.round(x / 50) * 50, z; if (bord[c] === undefined) { for (z = 13500; z < 15600 && T.alt(c, z) < 950; z += 25); bord[c] = z; } return bord[c]; }
    for (k = 0; k < 64; k++) { x = -8000 + 3500 * g(); z = arete(x) + 20 + 380 * g(); d.push([x, 1085 + 85 * g(), z, 0.95, 300 + 230 * g(), 78 + 52 * g(), g(), g()]); }      // sur le plateau
    for (k = 0; k < 120; k++) { x = -7900 + 3300 * g(); s = Math.pow(g(), 1.35); z = arete(x) - 40 - 360 * s; d.push([x, T.alt(x, z) + 60 + 45 * g(), z - 45, 0.90 * (1 - s) + 0.05, 130 + 130 * g(), 85 + 60 * g(), g(), g()]); }      // le débord, le long de la falaise
    for (k = 0; k < 12; k++) d.push([-3780 + 420 * g(), 960 + 50 * g(), 14560 + 160 * g(), 0.7, 150 + 90 * g(), 55 + 30 * g(), g(), g()]);      // un lambeau sur le pic du Diable
    d.sort(function (a, b) { return b[2] - a[2]; }); var f = new Float32Array(d.length * 8); d.forEach(function (q, i) { f.set(q, i * 8); });
    var b = R.gl.createBuffer(); R.gl.bindBuffer(R.gl.ARRAY_BUFFER, b); R.gl.bufferData(R.gl.ARRAY_BUFFER, f, R.gl.STATIC_DRAW); return { b: b, n: d.length };
  }
  function liberer(R) {
    var gl = R.gl, X = R.fixe, c = R.cote, i, k; if (!X) return;
    if (R.mLoin) R.mLoin.secs.forEach(function (s) { R.free(s); }); R.free(X.m); R.free(X.mEol); R.free(X.mMats);
    X.eau.forEach(function (e) { R.free(e.m); }); X.navires.forEach(function (e) { R.free(e[0]); }); for (k in X.mV) for (i = 0; i < X.mV[k].length; i++) R.free(X.mV[k][i]);
    X.arbres.forEach(function (a) { R.free(a.m); a.lots.forEach(function (l) { gl.deleteBuffer(l.b); }); }); if (X.bancs) gl.deleteBuffer(X.bancs.b);
    if (c) { gl.deleteBuffer(c.b); gl.deleteBuffer(c.e); [c.tFond, c.tRel, c.tSol].forEach(function (t) { gl.deleteTexture(t); }); }
  }

  // ------------------------------------------------------------------
  // À chaque image
  // ------------------------------------------------------------------
  // Position d'un voisin : des bords de travers, aller et retour ; il ralentit pour virer. Renvoie [x, z, sens (±1), vitesse relative]
  function bord(v, t, vent) {
    var per = v[3] / (v[0] === 'voile' ? 2.6 : (v[0] === 'kite' ? 8.2 : 7.0)) * 2, u = ((t + v[4] * 7.3) / per) % 1, s = u < 0.5 ? 1 : -1, w = u < 0.5 ? u * 2 : 2 - u * 2, e = 0.5 - 0.5 * Math.cos(Math.PI * w), q = lerp(w, e, 0.35) - 0.5, ax = [Math.cos(vent), Math.sin(vent)];
    var der = 14 * Math.sin((t + v[4] * 40) / 53); return [v[1] + ax[0] * q * v[3] - Math.sin(vent) * der, v[2] + ax[1] * q * v[3] + Math.cos(vent) * der, s, Math.sin(Math.PI * w)];
  }
  function dessinerFixe(R, sim, origin, reflet) {
    var gl = R.gl, X = R.fixe, u = R.uObj, m = R.m, i, j, a, l, e, y, c, s, T = R.temps, ID = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], MAT = { mur: [0.25, 0.70, 0, 0], brillant: [0.9, 0.35, 0, 0], toile: [0.4, 0.45, 0.6, 0] };
    gl.uniform1f(u.uWaterY, -50);
    if (X.m) R.drawMesh(X.m, basis(m, ID[0], ID[1], ID[2], [-origin[0], 0, -origin[2]]), null, MAT.mur);
    if (X.mMats) R.drawMesh(X.mMats, basis(m, ID[0], ID[1], ID[2], [-origin[0], 0, -origin[2]]), null, MAT.mur);
    for (i = 0; i < X.eol.length && !reflet; i++) { e = X.eol[i]; y = e[4] + T * 1.35; var f = [Math.sin(X.vent), 0, -Math.cos(X.vent)], cc = [f[2], 0, -f[0]]; c = Math.cos(y); s = Math.sin(y); var r = e[3] * 0.62; R.drawMesh(X.mEol, basis(m, scl(f, r), [cc[0] * s * r, c * r, cc[2] * s * r], [cc[0] * c * r, -s * r, cc[2] * c * r], [e[0] - origin[0] + f[0] * 2, e[1] + e[3], e[2] - origin[2] + f[2] * 2]), null, MAT.mur); }
    for (i = 0; i < X.eau.length; i++) { e = X.eau[i]; a = e.cap * DEG; if (!R.voit(e.x - origin[0], 10, e.z - origin[2], 140)) continue; gl.uniform1f(u.uWaterY, 0); R.drawMesh(e.m, basis(m, [Math.sin(a), 0, -Math.cos(a)], [0, 1, 0], [Math.cos(a), 0, Math.sin(a)], [e.x - origin[0], 0.35 * sim.eta(e.x, e.z), e.z - origin[2]]), null, MAT.brillant); }
    for (i = 0; i < X.navires.length && !reflet; i++) { e = X.navires[i]; a = e[3] * DEG; var q = ((T * e[4] + e[5] * 0.5) % e[5]) - e[5] * 0.5, x = e[1] + Math.sin(a) * q, z = e[2] - Math.cos(a) * q; gl.uniform1f(u.uWaterY, 0); R.drawMesh(e[0], basis(m, [Math.sin(a), 0, -Math.cos(a)], [0, 1, 0], [Math.cos(a), 0, Math.sin(a)], [x - origin[0], 0, z - origin[2]]), null, MAT.brillant); }
    if (!reflet) for (i = 0; i < X.voisins.length; i++) {
      var v = X.voisins[i], b = bord(v, T, X.vent), bx = b[0] - origin[0], bz = b[1] - origin[2]; if (!R.voit(bx, 8, bz, 26) || (sim.lieu && sim.lieu.prof(b[0], b[1]) < 0.7)) continue;
      // il avance vers +x de son maillage, le vent vient de −z : pour l'autre bord, on retourne le maillage
      var av = [Math.cos(X.vent) * b[2], 0, Math.sin(X.vent) * b[2]], sv = [-Math.sin(X.vent), 0, Math.cos(X.vent)], ve = sim.eta(b[0], b[1]), vol = v[0] === 'wing' ? -0.10 + 0.30 * b[3] : (v[0] === 'voile' ? -0.15 : 0), gi = v[0] === 'voile' ? 0.16 : (v[0] === 'wing' ? -0.12 : -0.05), up = nrm([sv[0] * gi, 1, sv[2] * gi]), sv2 = nrm(sub(sv, scl(up, dot(sv, up))));
      gl.uniform1f(u.uWaterY, ve); R.drawMesh(X.mV[v[0]][i % 5], basis(m, av, up, sv2, [bx, ve + vol, bz]), null, MAT.toile);
    }
    gl.uniform1f(u.uWaterY, -50);
    // arbres
    if (X.arbres.length) {
      u = R.objets(true); gl.uniform4fv(u.uMat, [0.12, 0.8, 0, 0]); gl.uniform4f(u.uTint, 1, 1, 1, 1); gl.uniformMatrix4fv(u.uModel, false, basis(m, ID[0], ID[1], ID[2], [-origin[0], 0, -origin[2]]));
      for (i = 3; i < 5; i++) R.div(i, 1);
      for (i = 0; i < X.arbres.length; i++) {
        a = X.arbres[i]; if (reflet && a.port < 5000) continue; gl.bindBuffer(gl.ARRAY_BUFFER, a.m.b); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 40, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 40, 12); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 40, 24);
        for (j = 0; j < a.lots.length; j++) { l = a.lots[j]; var lx = l.x - origin[0], lz = l.z - origin[2], dl = Math.sqrt(lx * lx + lz * lz) - 543; if (dl > a.port || !R.voit(lx, 60, lz, 640)) continue; gl.bindBuffer(gl.ARRAY_BUFFER, l.b); gl.vertexAttribPointer(3, 4, gl.FLOAT, false, 32, 0); gl.vertexAttribPointer(4, 4, gl.FLOAT, false, 32, 16); R.drawI(a.m.n, R.level > 1 ? Math.ceil(l.n * 0.55) : l.n); }
      }
      for (i = 3; i < 5; i++) R.div(i, 0);
      R.uObj = R.objets();
    }
  }
  function dessinerBancs(R, origin) {
    var gl = R.gl, B = R.fixe.bancs, v = R.view, u; if (!B || !R.div) return;
    u = R.emploie(R.prog(['VS_BANC', 'FS_BANC'], ['aGrid', 'aI0', 'aI1'])); R.uAir(u); gl.uniformMatrix4fv(u.uVP, false, R.vp); gl.uniform2f(u.uOrigin, origin[0], origin[2]); gl.uniform3f(u.uCd, v[0], v[4], v[8]); if (u.uCh) gl.uniform3f(u.uCh, v[1], v[5], v[9]); gl.uniform3fv(u.uCam, R.camPos); gl.uniform1f(u.uTime, R.temps % 4000);
    gl.bindBuffer(gl.ARRAY_BUFFER, R.plein); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, B.b); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 0); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 32, 16);
    R.div(1, 1); R.div(2, 1); R.drawI(6, B.n); R.div(1, 0); R.div(2, 0);
  }

  root.FoilDecor = { coteImaginaire: coteImaginaire, installer: installer, liberer: liberer, dessinerLoin: dessinerLoin, dessinerCote: dessinerCote, dessinerFixe: dessinerFixe, dessinerBancs: dessinerBancs, ARBRES: ARBRES, LOIN: LOIN };
})(typeof self !== 'undefined' ? self : this);
