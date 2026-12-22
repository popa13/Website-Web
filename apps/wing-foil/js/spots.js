/*
 * FoilSpots — les plans d'eau : vent, mer, couleurs, repères, et les obstacles qu'ils font pour le foil.
 * Aucune dépendance : ce fichier sert au jeu (js/game.js) et aux essais sous Node.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.FoilSpots = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var DEG = Math.PI / 180;
  // rafales : [force, écart de direction en degrés], pour les réglages 0 (vent régulier), 1 et 2 (fortes)
  var RAFALES = [[0, 0], [0.12, 4], [0.24, 8]];
  // état de la mer : clapot (amplitude), houle (hauteur creux-crête en m, période en s)
  var MERS = [
    { label: 'mer plate', chop: 0, H: 0, T: 5, hint: 'Eau plate : le meilleur terrain pour apprendre et pour aller vite.' },
    { label: 'clapot', chop: 0.10, H: 0, T: 5, hint: 'Clapot court d\'une vingtaine de centimètres : il secoue la planche sur l\'eau, le foil passe dessous en vol.' },
    { label: 'petite houle', chop: 0.04, H: 0.6, T: 4, hint: 'Houle de 60 cm toutes les 4 secondes, dans le lit du vent : elle te pousse au portant, il faut l\'accompagner en hauteur.' },
    { label: 'houle', chop: 0.06, H: 1.3, T: 5.5, hint: 'Houle formée de 1,3 m toutes les 5,5 secondes : elle court à 17 nœuds, trop vite et trop plate pour te porter seule. Elle te pousse au largue, et le foil sort vite dans les creux.' },
    // (kind : 'surf' = un train de vagues net, presque une seule onde ; voir buildSea dans js/physics.js)
    { label: 'vagues à surfer', chop: 0.04, H: 1.4, T: 4.4, kind: 'surf', hint: 'Vagues de 1,4 m toutes les 4,4 secondes, raides et régulières, qui courent à 13 nœuds dans le lit du vent. Au portant, la wing dans une main, elles te portent ; au près, il faut les escalader une à une.' }
  ];
  // ---------------- plans d'eau ----------------
  // Positions en mètres autour du point de départ (x = est, z = sud). windDir : d'où vient le vent (degrés, 0 = nord).
  var SPOTS = {
    lagon: {
      label: 'Lagon', windDir: 100, wind: 16, gust: 0, sea: 0, swellOff: 0,
      desc: 'Lagon : eau plate et turquoise derrière la barrière de corail, alizé régulier. Un motu et ses cocotiers au vent, la passe balisée au sud.',
      pal: { skyH: [0.80, 0.91, 0.97], skyZ: [0.13, 0.48, 0.90], deep: [0.02, 0.44, 0.48], fog: [0.78, 0.90, 0.96], light: [0.25, 0.86, 0.30], cloud: 0 },
      coast: { seed: 1.7, col0: [0.15, 0.30, 0.11], col1: [0.33, 0.43, 0.18], arc: [150, 262], peak: 470, base: 30, amp: 0.8 },
      marks: [
        { t: 'island', x: 330, z: -210, r: 58, h: 3.4, kind: 'sand', palms: 10, seed: 1.3 },
        { t: 'island', x: -380, z: 300, r: 30, h: 2.4, kind: 'sand', palms: 4, seed: 4.1 },
        { t: 'reef', x: 640, z: 60, len: 620, dir: 5, seed: 2.2 },
        { t: 'boat', x: -170, z: -280, len: 12, sail: true, dir: 100 },
        { t: 'beacon', x: -60, z: 420, col: 'red' }, { t: 'beacon', x: 40, z: 440, col: 'green' }
      ]
    },
    baie: {
      label: 'Baie', windDir: 315, wind: 18, gust: 1, sea: 1, swellOff: 0,
      desc: 'Baie : clapot et vent de nord-ouest irrégulier, devant le hameau d\'Anse-au-Vent, son phare, sa jetée et les bateaux au mouillage.',
      pal: { skyH: [0.74, 0.86, 0.95], skyZ: [0.20, 0.47, 0.84], deep: [0.015, 0.20, 0.30], fog: [0.72, 0.84, 0.93], light: [-0.42, 0.62, 0.66], cloud: 0.3 },
      coast: { seed: 0.7 },
      marks: [
        { t: 'island', x: 420, z: -380, r: 75, h: 10, kind: 'green', lighthouse: 17, seed: 0.9, village: true },
        { t: 'pier', x: 357, z: -317, len: 46, dir: 225 },
        { t: 'boat', x: 318, z: -252, len: 9, sail: true, dir: 315 },
        { t: 'boat', x: 286, z: -300, len: 7, sail: false, dir: 315, col: [0.86, 0.30, 0.20] },
        { t: 'boat', x: 356, z: -226, len: 8, sail: true, dir: 315 },
        { t: 'island', x: -480, z: 260, r: 30, h: 5, kind: 'rock', tower: 7, seed: 3.3 },
        { t: 'beacon', x: 160, z: 240, col: 'yellow' }, { t: 'beacon', x: -230, z: -170, col: 'yellow' }
      ]
    },
    large: {
      label: 'Large', windDir: 250, wind: 22, gust: 1, sea: 4, swellOff: 18,
      desc: 'Large : vent soutenu et vagues formées entre les îles, la tourelle sur son rocher pour repère. Des vagues à surfer au portant, la wing dans une main.',
      pal: { skyH: [0.80, 0.86, 0.90], skyZ: [0.34, 0.52, 0.74], deep: [0.03, 0.17, 0.27], fog: [0.76, 0.83, 0.88], light: [0.76, 0.50, 0.41], cloud: 1 },
      coast: { seed: 2.9, arc: [330, 62], base: 18, amp: 0.55, col0: [0.26, 0.30, 0.20], col1: [0.40, 0.38, 0.29] },
      marks: [
        { t: 'island', x: -620, z: -430, r: 95, h: 48, kind: 'rock', seed: 2.2 },
        { t: 'island', x: 700, z: 360, r: 62, h: 30, kind: 'rock', seed: 5.4 },
        { t: 'island', x: 230, z: -320, r: 15, h: 3.5, kind: 'rock', tower: 13, seed: 1.1 },
        { t: 'boat', x: -180, z: 380, len: 13, sail: false, dir: 250, col: [0.20, 0.36, 0.55] },
        { t: 'beacon', x: 60, z: 150, col: 'yellow' }
      ]
    }
  };
  Object.keys(SPOTS).forEach(function (k) {
    SPOTS[k].key = k;
    // l'île du hameau connaît sa jetée : le relief est abaissé autour de son pied (js/village.js)
    var jetee = SPOTS[k].marks.filter(function (m) { return m.t === 'pier'; })[0];
    SPOTS[k].marks.forEach(function (m) { if (m.village && jetee) m.jetee = jetee; });
  });
  function spotObstacles(sp) {
    var out = [];
    sp.marks.forEach(function (m) {
      var t, dx, dz;
      // île : même contour que le dessin ; le foil touche le fond un peu avant le rivage
      if (m.t === 'island') out.push({ x: m.x, z: m.z, r: m.r * 1.07, rm: m.r * 1.07 * 1.26,
                                       lobes: [[2, 0.13, 3.1 * m.seed], [3, 0.08, 7.7 * m.seed], [5, 0.05, 1.3 * m.seed]] });
      else if (m.t === 'boat') out.push({ x: m.x, z: m.z, r: m.len * 0.5 });
      else if (m.t === 'beacon') out.push({ x: m.x, z: m.z, r: 1.3 });
      else if (m.t === 'pier') { dx = Math.sin(m.dir * DEG); dz = -Math.cos(m.dir * DEG); for (t = 3; t <= m.len; t += 7) out.push({ x: m.x + dx * t, z: m.z + dz * t, r: 4.2 }); }
      else if (m.t === 'reef') { dx = Math.sin(m.dir * DEG); dz = -Math.cos(m.dir * DEG); for (t = -m.len / 2; t <= m.len / 2; t += 13) out.push({ x: m.x + dx * t, z: m.z + dz * t, r: 9 }); }
    });
    return out;
  }

  // règle l'air et l'eau d'une simulation : dir (d'où vient le vent, degrés), kn (nœuds), raf et mer (rangs dans RAFALES et MERS)
  function regler(env, dir, kn, raf, mer, houleDir) {
    var m = MERS[mer] || MERS[1], r = RAFALES[raf] || RAFALES[1];
    env.windDir = dir * DEG; env.windSpeed = kn * 0.514444; env.gust = r[0]; env.shift = r[1] * DEG;
    env.chop = m.chop; env.swellH = m.H; env.swellT = m.T; env.swellKind = m.kind || null; env.swellDir = houleDir === undefined ? null : houleDir;
  }

  return { SPOTS: SPOTS, obstacles: spotObstacles, RAFALES: RAFALES, MERS: MERS, regler: regler };
});
