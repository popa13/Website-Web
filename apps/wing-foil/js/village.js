/*
 * FoilVillage — le hameau d'Anse-au-Vent, sur la pointe du phare de la baie, et le relief des îles.
 * ------------------------------------------------------------------
 * Aucune dépendance. js/formes.js et js/render.js construisent le décor à partir du plan, js/hud.js dessine le rivage sur la carte.
 *
 * Repères : x = est, z = sud, y = haut, en mètres. Tout le plan est exprimé dans le repère de l'île
 * (origine au pied du phare) ; l'île est posée dans la baie en (ile.x, ile.z).
 * Un cap se compte comme dans le reste du jeu : 0 = nord (−z), 90° = est (+x).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.FoilVillage = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var DEG = Math.PI / 180, TAU = 2 * Math.PI;

  // ------------------------------------------------------------------
  // Relief des îles
  // ------------------------------------------------------------------
  var PENTE = { sand: 2.4, green: 2.0, rock: 1.25 };
  // contour d'une île : rayon selon l'azimut (irrégulier mais lisse)
  function islandR(R, seed, a) {
    return R * (1 + 0.13 * Math.sin(2 * a + seed * 3.1) + 0.08 * Math.sin(3 * a + seed * 7.7) + 0.05 * Math.sin(5 * a + seed * 1.3));
  }
  function islandH(R, H, seed, kind, x, z) {
    var a = Math.atan2(z, x), r = Math.sqrt(x * x + z * z), rr = r / islandR(R, seed, a), p = PENTE[kind] || PENTE.green;
    if (rr >= 1) return -1.6 * (rr - 1) / 0.12;
    var bump = 1 + 0.22 * Math.sin(x * 0.11 + seed * 5) * Math.cos(z * 0.13 + seed * 2);
    return H * Math.pow(1 - Math.pow(rr, p), 0.9) * bump;
  }
  // maillage du relief : NS secteurs, NR couronnes (jusqu'à 1,12 fois le contour, sous l'eau).
  // L'île du hameau est maillée plus fin : ses maisons se voient de près, depuis l'eau et sur la carte du Tour.
  function grille(mk) { return mk.village ? { NS: 96, NR: 30 } : { NS: 22, NR: 7 }; }
  function sommet(mk, g, ir, is) {
    var kind = mk.kind || 'green';
    if (ir === 0) return [0, islandH(mk.r, mk.h, mk.seed, kind, 0, 0), 0];
    var a = is / g.NS * TAU, r = ir / g.NR * 1.12 * islandR(mk.r, mk.seed, a), x = r * Math.cos(a), z = r * Math.sin(a);
    var y = islandH(mk.r, mk.h, mk.seed, kind, x, z);
    return [x, mk.village ? terrasser(mk, x, z, y) : y, z];
  }
  function dansTri(p, a, b, c) {                          // hauteur interpolée si (x, z) est dans le triangle, sinon null
    var d = (b[2] - c[2]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[2] - c[2]);
    if (Math.abs(d) < 1e-12) return null;
    var u = ((b[2] - c[2]) * (p[0] - c[0]) + (c[0] - b[0]) * (p[1] - c[2])) / d;
    var v = ((c[2] - a[2]) * (p[0] - c[0]) + (a[0] - c[0]) * (p[1] - c[2])) / d, w = 1 - u - v, e = -1e-7;
    if (u < e || v < e || w < e) return null;
    return u * a[1] + v * b[1] + w * c[1];
  }
  // Hauteur du sol tel qu'il est dessiné : interpolation dans le triangle du maillage qui contient le point
  // (mêmes triangles que le rendu). Hors du maillage : fond de l'eau.
  function hauteurSol(mk, x, z) {
    var g = grille(mk), a = Math.atan2(z, x), i, h; if (a < 0) a += TAU;
    var j = Math.min(g.NS - 1, Math.floor(a / TAU * g.NS)), p = [x, z];
    for (i = 0; i < g.NR; i++) {
      var A = sommet(mk, g, i, j), B = sommet(mk, g, i + 1, j), C = sommet(mk, g, i + 1, j + 1), D = sommet(mk, g, i, j + 1);
      if (i > 0) { h = dansTri(p, A, C, D); if (h !== null) return h; }
      h = dansTri(p, A, B, C); if (h !== null) return h;
    }
    return -3;
  }

  // ------------------------------------------------------------------
  // Le plan du hameau (repère de l'île)
  // ------------------------------------------------------------------
  // Un repère de bâtiment : c = milieu de la façade, la façade regarde vers `face` (radians, 0 = +x, sens de atan2(z, x)).
  // P(le long de la façade, vers l'arrière, hauteur) donne le point ; g = hauteur du seuil.
  function repere(c, face, g) {
    var nx = -Math.cos(face), nz = -Math.sin(face), ux = -nz, uz = nx;
    return {
      c: c, face: face, g: g, ux: ux, uz: uz, nx: nx, nz: nz,
      P: function (al, lat, y) { return [c[0] + ux * al + nx * lat, g + (y || 0), c[1] + uz * al + nz * lat]; },
      local: function (x, z) { var dx = x - c[0], dz = z - c[1]; return [dx * ux + dz * uz, dx * nx + dz * nz]; }
    };
  }
  // repère posé le long d'un axe (jetée, cale) : c = origine [x, z], (ux, uz) = direction ; P(le long, en travers, hauteur)
  function repereAxe(c, ux, uz) {
    return { c: c, face: Math.atan2(uz, ux) - Math.PI / 2, g: 0, ux: ux, uz: uz, nx: -uz, nz: ux,
             P: function (al, lat, y) { return [c[0] + ux * al - uz * lat, (y || 0), c[1] + uz * al + ux * lat]; },
             local: function (x, z) { var dx = x - c[0], dz = z - c[1]; return [dx * ux + dz * uz, -dx * uz + dz * ux]; } };
  }
  // boîte orientée au sol : repère + étendue le long (a0..a1) et en travers (l0..l1)
  function boite(rep, a0, a1, l0, l1) { return { rep: rep, a0: a0, a1: a1, l0: l0, l1: l1 }; }

  // Implantation des bâtiments (sans les hauteurs) et terrassements : chaque bâtiment est posé sur un replat,
  // raccordé au terrain autour de lui. Les replats se calculent sur le relief brut, le reste du plan sur le relief terrassé.
  //   maisons : [azimut, rayon relatif, largeur, profondeur, hauteur, mur, toit]
  var MAISONS = [
    [103, 0.80, 7.0, 6.0, 3.2, [0.95, 0.94, 0.90], [0.30, 0.32, 0.36]], [114, 0.70, 6.0, 5.5, 3.0, [0.92, 0.76, 0.42], [0.56, 0.24, 0.18]],
    [146, 0.76, 7.5, 6.0, 3.3, [0.66, 0.79, 0.88], [0.30, 0.32, 0.36]], [159, 0.82, 6.0, 5.5, 3.0, [0.95, 0.94, 0.90], [0.60, 0.25, 0.19]],
    [171, 0.74, 6.5, 5.5, 3.2, [0.72, 0.84, 0.72], [0.30, 0.32, 0.36]], [125, 0.56, 6.0, 5.5, 3.0, [0.95, 0.94, 0.90], [0.60, 0.25, 0.19]],
    [141, 0.55, 6.5, 5.5, 3.2, [0.90, 0.84, 0.70], [0.30, 0.32, 0.36]], [90, 0.70, 6.0, 5.5, 3.0, [0.88, 0.60, 0.50], [0.30, 0.32, 0.36]],
    [185, 0.80, 6.0, 5.5, 3.0, [0.95, 0.94, 0.90], [0.56, 0.24, 0.18]], [158, 0.58, 6.0, 5.5, 3.0, [0.84, 0.72, 0.80], [0.30, 0.32, 0.36]]
  ];
  var implants = {};
  function implantation(ile) {
    var jt = ile.jetee, cle = ile.r + '|' + ile.h + '|' + ile.seed + '|' + (jt ? [jt.x, jt.z, jt.dir, jt.len].join(',') : '');
    if (implants[cle]) return implants[cle];
    function brut(c) { return islandH(ile.r, ile.h, ile.seed, ile.kind || 'green', c[0], c[1]); }
    function at(aDeg, rr) { var a = aDeg * DEG, r = rr * islandR(ile.r, ile.seed, a); return [r * Math.cos(a), r * Math.sin(a)]; }
    var im = { at: at, maisons: [], replats: [] };
    function pose(c, faceDeg, w, d, avant, cote, arriere, marge) {
      var r = repere(c, faceDeg * DEG, 0), y = brut(c);
      im.replats.push({ rep: r, a0: -w / 2 - cote, a1: w / 2 + cote, l0: -avant, l1: d + arriere, y: y, marge: marge });
      return { c: c, face: faceDeg, y: y };
    }
    MAISONS.forEach(function (m, i) { var q = pose(at(m[0], m[1]), m[0] + (i % 2 ? 6 : -5), m[2], m[3], 2.2, 0.8, 0.6, 3.2); q.def = m; im.maisons.push(q); });
    im.hangar = pose(at(129, 0.865), 131, 12, 10, 5.6, 4.4, 0.6, 4.2);        // replat plus large que le parvis : on y monte de plain-pied des deux côtés
    im.ecole = pose(at(108, 0.915), 108, 5, 4, 3.4, 2.4, 0.5, 3.0);
    im.club = pose(at(151, 0.90), 150, 8.5, 6, 4.6, 1.6, 0.5, 3.4);
    implants[cle] = im;
    if (jt) {
      // La jetée (ile.jetee, posée par js/spots.js) : son tablier court vers la terre jusqu'à toucher le sol. Autour de son
      // pied, le terrain est abaissé sous le niveau du tablier, assez large pour que le relief ne perce pas les planches.
      var jd = jt.dir * DEG, J = repereAxe([jt.x - ile.x, jt.z - ile.z], Math.sin(jd), -Math.cos(jd)), t = 0, q = J.P(0, 0, 0);
      while (t > -14 && terrasser(ile, q[0], q[2], brut([q[0], q[2]])) < 1.70) { t -= 0.25; q = J.P(t, 0, 0); }
      im.terre = t;
      im.replats.push({ rep: J, a0: t, a1: jt.len, l0: -6.5, l1: 6.5, y: 1.60, marge: 4, plafond: true });
    }
    return im;
  }
  function terrasser(ile, x, z, h) {
    var R = implantation(ile).replats, i, p, q, dx, dz, d, w;
    for (i = 0; i < R.length; i++) {
      p = R[i]; q = p.rep.local(x, z);
      dx = Math.max(p.a0 - q[0], 0, q[0] - p.a1); dz = Math.max(p.l0 - q[1], 0, q[1] - p.l1); d = Math.sqrt(dx * dx + dz * dz);
      if (d >= p.marge) continue;
      w = 1 - d / p.marge; w = w * w * (3 - 2 * w);
      if (!p.plafond || h > p.y) h += (p.y - h) * w;        // un replat nivelle ; un plafond ne fait qu'abaisser
    }
    return h;
  }

  var plans = {};
  function plan(ile, jetee) {
    var cle = ile.x + '|' + ile.z + '|' + ile.r + '|' + ile.seed + '|' + (jetee ? jetee.x + '|' + jetee.z + '|' + jetee.len : '');
    if (plans[cle]) return plans[cle];
    function gy(x, z) { return hauteurSol(ile, x, z); }
    function at(aDeg, rr) { var a = aDeg * DEG, r = rr * islandR(ile.r, ile.seed, a); return [r * Math.cos(a), r * Math.sin(a)]; }
    function rep(c, faceDeg) { return repere(c, faceDeg * DEG, gy(c[0], c[1]) + 0.05); }
    var pl = { ile: ile, gy: gy, at: at, maisons: [], chemins: [] };

    var im = implantation(ile);
    function rp(q) { return repere(q.c, q.face * DEG, gy(q.c[0], q.c[1]) + 0.04); }
    im.maisons.forEach(function (q) {
      var m = q.def, r = rp(q);
      pl.maisons.push({ rep: r, w: m[2], d: m[3], h: m[4], mur: m[5], toit: m[6] });
    });
    // --- Le Hangar d'Odile et son parvis dallé
    var H = rp(im.hangar);
    pl.hangar = { rep: H, w: 12, d: 10, h: 4.2 };
    pl.quai = { boite: boite(H, -8.0, 8.6, -5.2, 0.3), y: H.g + 0.03 };
    // --- l'école de wing de Nour, le club de Gaspard
    var E = rp(im.ecole), C = rp(im.club);
    pl.ecole = { rep: E, w: 5, d: 4, h: 2.6 };
    pl.club = { rep: C, w: 8.5, d: 6, h: 3.2 };
    pl.mat = C.P(5.6, -3.4, 0);                                                    // mât de pavillon du club

    // --- la jetée (repère du jeu : elle part de (jetee.x, jetee.z) dans la direction jetee.dir)
    if (jetee) {
      var jd = jetee.dir * DEG, jdx = Math.sin(jd), jdz = -Math.cos(jd), j0 = [jetee.x - ile.x, jetee.z - ile.z];
      var J = repereAxe(j0, jdx, jdz);                                             // le long = (jdx, jdz)
      // le tablier se prolonge vers la terre jusqu'à toucher le sol (calculé avec le relief : implantation)
      var t = im.terre;
      if (t === undefined) { t = 0; while (t > -14 && gy(j0[0] + jdx * t, j0[1] + jdz * t) < 1.70) t -= 0.25; }
      pl.jetee = { rep: J, len: jetee.len, y: 1.75, demi: 2.2, terre: t };
    }
    // --- la cale
    function rampe(a, b, demi) {                           // a, b = [x, y, z] ; surface inclinée de a vers b
      var dx = b[0] - a[0], dz = b[2] - a[2], L = Math.sqrt(dx * dx + dz * dz), r = repereAxe([a[0], a[2]], dx / L, dz / L);
      return { boite: boite(r, 0, L, -demi, demi), y0: a[1], y1: b[1], a: a, b: b, demi: demi };
    }
    var jt = pl.jetee ? pl.jetee.rep.P(pl.jetee.terre - 0.4, 0, 1.75) : (function () { var q = at(135, 0.93); return [q[0], gy(q[0], q[1]), q[1]]; })();
    var c0 = at(141, 0.905), c1 = at(141, 1.085);
    pl.cale = rampe([c0[0], gy(c0[0], c0[1]) + 0.10, c0[1]], [c1[0], -0.85, c1[1]], 1.9);
    // --- chemins tracés au sol (suite de points [x, z])
    function vers(a, b) { return [a, b]; }
    var devantHangar = H.P(0, -5.2, 0), gaucheQuai = H.P(-8.6, -3.4, 0), devantClub = C.P(0, -3.6, 0), devantEcole = E.P(0, -3.0, 0), droiteQuai = H.P(9.2, -2.6, 0);
    pl.chemins.push({ pts: [[jt[0], jt[2]], [gaucheQuai[0], gaucheQuai[2]]], demi: 1.0 });
    pl.chemins.push({ pts: [[gaucheQuai[0], gaucheQuai[2]], [devantClub[0], devantClub[2]]], demi: 0.9 });
    pl.chemins.push({ pts: [[droiteQuai[0], droiteQuai[2]], [devantEcole[0], devantEcole[2]]], demi: 0.9 });
    pl.chemins.push({ pts: [[jt[0], jt[2]], [c0[0], c0[1]]], demi: 0.9 });
    (function () {                                          // montée au phare entre les maisons, et chemin des maisons de l'ouest
      pl.chemins.push({ pts: [[droiteQuai[0], droiteQuai[2]], at(120, 0.74), at(133, 0.50), at(120, 0.26), [2.2, 5.6]], demi: 0.8 });
      pl.chemins.push({ pts: [[devantClub[0], devantClub[2]], at(165, 0.90), at(178, 0.88)], demi: 0.7 });
    })();
    plans[cle] = pl;
    return pl;
  }

  return { DEG: DEG, islandR: islandR, islandH: islandH, implantation: implantation, grille: grille, sommet: sommet, hauteurSol: hauteurSol, plan: plan, repere: repere };
});
