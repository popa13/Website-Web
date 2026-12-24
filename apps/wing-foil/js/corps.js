/*
 * FoilCorps — le corps du rider : un maillage sculpté dans Blender (js/corps_modele.js) et vingt-six os
 * ------------------------------------------------------------------
 * Le jeu calcule les articulations (hanches, épaules, coudes, poignées, genoux, chevilles, tête : js/render.js, poserRider) ;
 * ici, on en tire un repère par os, puis la matrice qui mène chaque os de sa pose de repos à sa pose du moment. La carte
 * graphique plie la peau autour (js/shaders.js, OS). Mêmes repères que outils/corps/pose.py, qui a servi à sculpter le corps.
 *
 *   sq = { H hanches, u axe du dos, a devant la poitrine, bd droite du bassin, bh haut du bassin, c centre du crâne, th haut de la tête, tz regard,
 *          et, pour la droite [0] et la gauche [1] : S épaules, E coudes, M poignées, ax axe des poignées, dm vers où est tourné le dos de la main, he où pointe le coude,
 *          J hanches, K genoux, A chevilles, hj où pointe le genou, P dessous des pieds, av vers les orteils, ph haut des pieds }
 */
(function (root) {
  'use strict';
  var F = root.FoilFormes, sub = F.sub, scl = F.scl, mad = F.mad, dot = F.dot, cross = F.cross, nrm = F.nrm, clamp = F.clamp, NOS = 26;
  var EP = 0.475, COU = 0.605, TET = 0.128, DEMI = 0.185, HAN = 0.092, BRAS = 0.30, AVANT = 0.323, CUISSE = 0.455, TIBIA = 0.435;      // les longueurs du corps, en mètres
  function perp(a, d) { return nrm(sub(a, scl(d, dot(a, d)))); }
  function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function pas(a, b, x) { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }
  // la plus petite rotation qui mène a sur b (unitaires), appliquée à v
  function tourne(a, b, v) { var w = cross(a, b), c = dot(a, b), k = 1 / (1 + c); return [v[0] * c + w[1] * v[2] - w[2] * v[1] + w[0] * dot(w, v) * k, v[1] * c + w[2] * v[0] - w[0] * v[2] + w[1] * dot(w, v) * k, v[2] * c + w[0] * v[1] - w[1] * v[0] + w[2] * dot(w, v) * k]; }
  function dans(R, v) { return [dot(R[1], v), dot(R[2], v), dot(R[3], v)]; }
  function hors(R, v) { return [R[1][0] * v[0] + R[2][0] * v[1] + R[3][0] * v[2], R[1][1] * v[0] + R[2][1] * v[1] + R[3][1] * v[2], R[1][2] * v[0] + R[2][2] * v[1] + R[3][2] * v[2]]; }

  // les repères des os : [origine, X, Y, Z]. ref : ceux de la pose de repos (pour les deux os qui ne tournent pas sur eux-mêmes : haut du bras, haut de la cuisse)
  function reperes(q, ref) {
    var o = [], u = nrm(q.u), a = perp(q.a, u), d = cross(a, u), bh = nrm(q.bh), bd = perp(q.bd, bh), bassin = [q.H, bd, bh, cross(bh, bd)], sh = mad(q.H, u, EP), buste = [sh, d, u, a], c, k, w, x, y, z;
    o[0] = bassin;
    for (k = 1; k < 3; k++) { w = pas(0.05, 0.92, (k === 1 ? 0.155 : 0.300) / EP); y = nrm(mix(bh, u, w)); x = perp(mix(bd, d, w), y); o[k] = [mad(q.H, y, k === 1 ? 0.155 : 0.300), x, y, cross(y, x)]; }      // le dos se tord entre le bassin et la poitrine
    o[3] = [mad(q.H, u, 0.435), d, u, a];
    var th = nrm(q.th), tz = perp(q.tz, th), tete = [q.c, cross(tz, th), th, tz];
    y = nrm(mix(u, th, 0.5)); z = mix(a, tz, 0.5); z = perp(dot(z, z) < 0.02 ? a : z, y); o[4] = [mad(q.H, u, 0.54), cross(z, y), y, z]; o[5] = tete;
    for (c = 0; c < 2; c++) {
      var sg = c ? -1 : 1, b = 6 + 10 * c, S = q.S[c], E = q.E[c], M = q.M[c], y1 = nrm(sub(E, S)), y2 = nrm(sub(M, E)), f = scl(perp(q.he[c], nrm(sub(M, S))), -1), z1 = perp(f, y1), z2 = perp(f, y2), n, t;
      o[b + 1] = [S, scl(cross(y1, z1), sg), y1, z1]; o[b + 2] = [E, scl(cross(y2, z2), sg), y2, z2];
      // la main : le pouce le long de la poignée, le dos du côté de dm ; le bas de l'avant-bras la suit
      x = sub(q.ax[c], scl(y2, dot(q.ax[c], y2))); if (dot(x, x) < 0.003) x = cross(y2, z2); x = nrm(x); n = cross(x, y2); if (dot(n, q.dm[c]) < 0) n = scl(n, -1); x = scl(cross(n, y2), sg);
      o[b + 5] = [M, x, y2, n]; o[b + 4] = [E, x, y2, scl(n, -1)]; w = o[b + 2][1]; t = Math.atan2(dot(cross(w, x), y2) * sg, dot(w, x)); if (t > 0.9) t -= 2 * Math.PI; t *= 0.5 * sg; t = mad(scl(w, Math.cos(t)), cross(y2, w), Math.sin(t)); o[b + 3] = [E, t, y2, scl(cross(t, y2), sg)];      // (la torsion se répartit le long de l'avant-bras)
      var J = q.J[c], K = q.K[c], A = q.A[c], y3 = nrm(sub(K, J)), y4 = nrm(sub(A, K)), g = perp(q.hj[c], nrm(sub(A, J))), z3 = perp(g, y3), z4 = perp(g, y4), ph = nrm(q.ph[c]), av = perp(q.av[c], ph);
      o[b + 7] = [J, scl(cross(y3, z3), sg), y3, z3]; o[b + 8] = [K, scl(cross(y4, z4), sg), y4, z4]; o[b + 9] = [q.P[c], scl(cross(av, ph), sg), ph, av];
      // haut du bras et haut de la cuisse : la direction du membre, sans sa torsion
      if (!ref) { o[b] = o[b + 1]; o[b + 6] = o[b + 7]; }
      else {
        t = dans(ref[3], ref[b + 1][2]); n = dans(buste, y1); z = dot(t, n) > -0.93 ? perp(hors(buste, tourne(t, n, dans(ref[3], ref[b + 1][3]))), y1) : z1; o[b] = [S, scl(cross(y1, z), sg), y1, z];
        t = dans(ref[0], ref[b + 7][2]); n = dans(bassin, y3); z = dot(t, n) > -0.93 ? perp(hors(bassin, tourne(t, n, dans(ref[0], ref[b + 7][3]))), y3) : z3; o[b + 6] = [J, scl(cross(y3, z), sg), y3, z];
      }
    }
    return o;
  }

  // de combien l'avant-bras c est tordu, depuis le pouce en haut (radians ; négatif : la paume vers le bas). On va à un quart de tour de chaque côté, pas plus.
  function torsion(q, c) {
    var sg = c ? -1 : 1, y2 = nrm(sub(q.M[c], q.E[c])), z2 = perp(q.he[c], nrm(sub(q.M[c], q.S[c]))), w = scl(cross(y2, perp(scl(z2, -1), y2)), sg), x = sub(q.ax[c], scl(y2, dot(q.ax[c], y2))), n, t;
    if (dot(x, x) < 0.003) return -Math.PI / 2; x = nrm(x); n = cross(x, y2); if (dot(n, q.dm[c]) < 0) n = scl(n, -1); x = scl(cross(n, y2), sg);
    t = Math.atan2(dot(cross(w, x), y2) * sg, dot(w, x)); return (t > 0.9 ? t - 2 * Math.PI : t) + Math.PI / 2;
  }

  // matrices repos → pose (3 lignes de 4 par os), écrites dans m
  var REPOS = null;
  function matrices(q, m) {
    var R0 = REPOS || (REPOS = reperes(root.FoilCorpsModele.repos)), R1 = reperes(q, R0), k, i, j, a, b, s, t;
    m = m || new Float32Array(NOS * 12);
    for (k = 0; k < NOS; k++) { a = R1[k]; b = R0[k]; for (i = 0; i < 3; i++) { t = a[0][i]; for (j = 0; j < 3; j++) { s = a[1][i] * b[1][j] + a[2][i] * b[2][j] + a[3][i] * b[3][j]; m[k * 12 + i * 4 + j] = s; t -= s * b[0][j]; } m[k * 12 + i * 4 + 3] = t; } }
    return m;
  }

  // le maillage d'un niveau de détail : { v : ArrayBuffer (28 octets par sommet), ix : Uint16Array, nv }
  function decoder(niv) {
    var N = root.FoilCorpsModele.niveaux[niv], s = root.atob(N.d), nv = N.nv, L = s.length, B = new Uint8Array(L), i, k; for (i = 0; i < L; i++) B[i] = s.charCodeAt(i);
    var V = new ArrayBuffer(nv * 28), f = new Float32Array(V), o = new Uint8Array(V), P = new Uint16Array(B.buffer, 0, nv * 3), n = nv * 6, m = n + nv * 3, a = m + nv, g = a + nv, b = g + nv, w = b + nv * 4, t = w + nv * 4;
    for (i = 0; i < nv; i++) {
      for (k = 0; k < 3; k++) { f[i * 7 + k] = N.lo[k] + P[i * 3 + k] * N.e; o[i * 28 + 12 + k] = B[n + i * 3 + k]; }
      o[i * 28 + 16] = B[m + i]; o[i * 28 + 17] = B[a + i]; o[i * 28 + 18] = B[g + i]; for (k = 0; k < 4; k++) { o[i * 28 + 20 + k] = B[b + i * 4 + k]; o[i * 28 + 24 + k] = B[w + i * 4 + k]; }
    }
    return { v: V, ix: new Uint16Array(B.buffer.slice(t, t + N.nt * 6)), nv: nv };
  }

  // les couleurs du rider, par matière : voir champs() dans outils/corps/corps.c
  function palette(liv) {
    var L = [[0.245, 0.263, 0.302], [0.405, 0.433, 0.480], liv.a, liv.gilet, liv.n, [0.150, 0.158, 0.182], [0.42, 0.43, 0.46], [0.86, 0.66, 0.52], liv.casque, [0.95, 0.95, 0.92], [0.05, 0.055, 0.065], [0.03, 0.04, 0.06], [0.72, 0.45, 0.38]], m = new Float32Array(39), i;
    for (i = 0; i < 39; i++) m[i] = L[Math.floor(i / 3)][i % 3]; return m;
  }

  root.FoilCorps = { NOS: NOS, EP: EP, COU: COU, TET: TET, DEMI: DEMI, HAN: HAN, BRAS: BRAS, AVANT: AVANT, CUISSE: CUISSE, TIBIA: TIBIA, reperes: reperes, torsion: torsion, matrices: matrices, decoder: decoder, palette: palette };
})(typeof self !== 'undefined' ? self : this);
