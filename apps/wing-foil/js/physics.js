/*
 * FoilPhysics — moteur physique du simulateur de wing foil (version 2)
 * ------------------------------------------------------------------
 * Aucune dépendance. Fonctionne dans le navigateur (window.FoilPhysics)
 * et sous Node (module.exports) pour les tests de validation.
 *
 * Repère monde : X = est, Y = haut, Z = sud  (le nord est -Z).
 * Repère planche : x = vers le nez, y = normale au pont (haut), z = tribord.
 * Origine O de la planche : sur le pont, au centre de l'appui des pieds.
 *
 * Modèle (résumé — voir PHYSIQUE.md) :
 *   - translation : une seule masse (rider + matériel) soumise à la gravité,
 *     aux forces hydrodynamiques (foil, mât, coque) et aérodynamiques (wing, rider) ;
 *   - foil : théorie des tranches. Aile avant (6 tranches), stabilisateur (2),
 *     mât (6 segments), chacun avec portance/traînée fonction de l'incidence locale,
 *     décrochage, effet de surface libre et ventilation à la sortie de l'eau ;
 *   - coque : flottabilité, portance de planing, frottement, traînée de vague ;
 *   - mer : clapot et houle (élévation + vitesses orbitales de l'eau) ; toutes les
 *     forces hydrodynamiques sont calculées par rapport à l'eau en mouvement ;
 *   - wing : portance/traînée fonction du bordé (incidence), de l'élévation
 *     et de la position avant/arrière ; pumping par la vitesse des bras ;
 *   - rider : trois postures (dans l'eau, à genoux, debout) ; ses appuis sont pilotés
 *     par des réflexes d'équilibre de gain et de retard finis ; le joueur commande
 *     l'intention (assiette, carre), comme un vrai rider.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(); }
  else { root.FoilPhysics = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var DEG = Math.PI / 180;
  var KN = 0.514444;       // 1 nœud en m/s
  var RHO_W = 1025;        // eau de mer (kg/m³)
  var RHO_A = 1.225;       // air (kg/m³)
  var G = 9.81;

  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function smooth01(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }
  function wrapPi(a) {
    a = a % (2 * Math.PI);
    if (a > Math.PI) a -= 2 * Math.PI; else if (a < -Math.PI) a += 2 * Math.PI;
    return a;
  }
  function expK(dt, tau) { return 1 - Math.exp(-dt / tau); }

  // ------------------------------------------------------------------
  // Modèle avancé : outils (voir PHYSIQUE.md, § 13)
  // ------------------------------------------------------------------
  // générateur pseudo-aléatoire à graine (mulberry32) : les essais restent reproductibles
  function rng32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  // système linéaire n × n (élimination de Gauss, pivot partiel) ; la solution remplace b
  function solveLin(M, b, n) {
    var i, j, k, p, mx, t, f;
    for (k = 0; k < n; k++) {
      p = k; mx = Math.abs(M[k * n + k]);
      for (i = k + 1; i < n; i++) { t = Math.abs(M[i * n + k]); if (t > mx) { mx = t; p = i; } }
      if (mx < 1e-12) continue;
      if (p !== k) {
        for (j = k; j < n; j++) { t = M[k * n + j]; M[k * n + j] = M[p * n + j]; M[p * n + j] = t; }
        t = b[k]; b[k] = b[p]; b[p] = t;
      }
      for (i = k + 1; i < n; i++) {
        f = M[i * n + k] / M[k * n + k];
        if (f === 0) continue;
        for (j = k + 1; j < n; j++) M[i * n + j] -= f * M[k * n + j];
        b[i] -= f * b[k];
      }
    }
    for (i = n - 1; i >= 0; i--) {
      t = b[i];
      for (j = i + 1; j < n; j++) t -= M[i * n + j] * b[j];
      b[i] = Math.abs(M[i * n + i]) > 1e-12 ? t / M[i * n + i] : 0;
    }
  }
  // Portance instationnaire : fonction indicielle de Wagner, approximation de R. T. Jones
  //   φ(s) = 1 − 0,165·e^(−0,0455 s) − 0,335·e^(−0,3 s),  s = 2·U·t/c (demi-cordes parcourues).
  // w est la vitesse normale au 3/4 de corde ; la fonction renvoie la vitesse « effective » vue par la circulation.
  var WAG_A1 = 0.165, WAG_B1 = 0.0455, WAG_A2 = 0.335, WAG_B2 = 0.3;
  function wagner(sp, w, U, dt) {
    if (sp.wq === null || sp.wq === undefined) { sp.wq = w; sp.X1 = 0; sp.X2 = 0; return w; }
    var ds = 2 * U * dt / sp.c, dw = w - sp.wq;
    sp.wq = w;
    var e1 = Math.exp(-WAG_B1 * ds), e2 = Math.exp(-WAG_B2 * ds);
    sp.X1 = sp.X1 * e1 + WAG_A1 * dw * Math.sqrt(e1);
    sp.X2 = sp.X2 * e2 + WAG_A2 * dw * Math.sqrt(e2);
    return w - sp.X1 - sp.X2;
  }
  // Surface libre à nombre de Froude fini, pour une ligne portante de charge elliptique d'envergure b à la profondeur h.
  // La traînée due à la portance vaut D_i·(1 + σ + δ) : D_i en milieu infini, σ(2h/b) l'interférence « biplan » de l'image
  // (limite des grandes vitesses), δ(h/b, β) la correction de Froude fini, β = g·b/U². δ = W − 2σ, où W est l'intégrale de
  // résistance de vague (type Havelock) de la ligne portante. Table calculée hors ligne (tests/table-surface-libre.py) ;
  // vérifications : σ redonne les valeurs de Prandtl, W → 2σ quand β → 0, et la limite bidimensionnelle quand β → ∞.
  var FS_ETA = [0, 0.02, 0.04, 0.07, 0.1, 0.14, 0.18, 0.23, 0.3, 0.38, 0.48, 0.6, 0.75, 0.95, 1.2, 1.6];
  var FS_BETA = [0, 0.05, 0.1, 0.15, 0.2, 0.3, 0.4, 0.5, 0.65, 0.8, 1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6];
  var FS_SIGMA = [1.0000, 0.8163, 0.7027, 0.5778, 0.4842, 0.3901, 0.3194, 0.2535, 0.1886, 0.1393, 0.0995, 0.0700, 0.0480, 0.0315, 0.0204, 0.0118];
  var FS_DELTA = [
    [0.0000, 0.0438, 0.0895, 0.1368, 0.1856, 0.2869, 0.3925, 0.5020, 0.6726, 0.8499, 1.0953, 1.4145, 1.7455, 2.4360, 3.1566, 3.9002, 5.4374, 7.0207, 8.6344],
    [0.0000, 0.0385, 0.0787, 0.1204, 0.1634, 0.2524, 0.3451, 0.4408, 0.5891, 0.7421, 0.9519, 1.2213, 1.4965, 2.0568, 2.6219, 3.1845, 4.2838, 5.3302, 6.3116],
    [0.0000, 0.0342, 0.0700, 0.1072, 0.1454, 0.2245, 0.3066, 0.3909, 0.5209, 0.6539, 0.8345, 1.0631, 1.2927, 1.7477, 2.1892, 2.6110, 3.3817, 4.0457, 4.6016],
    [0.0000, 0.0290, 0.0596, 0.0912, 0.1237, 0.1908, 0.2600, 0.3306, 0.4383, 0.5470, 0.6921, 0.8715, 1.0465, 1.3776, 1.6775, 1.9426, 2.3659, 2.6544, 2.8247],
    [0.0000, 0.0250, 0.0513, 0.0786, 0.1066, 0.1642, 0.2231, 0.2828, 0.3728, 0.4623, 0.5794, 0.7203, 0.8532, 1.0908, 1.2877, 1.4437, 1.6417, 1.7114, 1.6832],
    [0.0000, 0.0208, 0.0428, 0.0656, 0.0889, 0.1365, 0.1848, 0.2331, 0.3046, 0.3742, 0.4625, 0.5641, 0.6549, 0.8020, 0.9039, 0.9646, 0.9848, 0.9075, 0.7716],
    [0.0000, 0.0176, 0.0363, 0.0556, 0.0753, 0.1153, 0.1554, 0.1949, 0.2523, 0.3066, 0.3731, 0.4456, 0.5058, 0.5900, 0.6302, 0.6340, 0.5628, 0.4300, 0.2737],
    [0.0000, 0.0147, 0.0302, 0.0462, 0.0625, 0.0952, 0.1275, 0.1586, 0.2026, 0.2425, 0.2888, 0.3349, 0.3682, 0.4001, 0.3938, 0.3595, 0.2420, 0.1009, -0.0344],
    [0.0000, 0.0117, 0.0241, 0.0369, 0.0497, 0.0751, 0.0994, 0.1222, 0.1527, 0.1785, 0.2052, 0.2269, 0.2365, 0.2266, 0.1890, 0.1356, 0.0136, -0.0988, -0.1877],
    [0.0000, 0.0094, 0.0194, 0.0296, 0.0397, 0.0593, 0.0774, 0.0935, 0.1135, 0.1286, 0.1412, 0.1460, 0.1407, 0.1087, 0.0608, 0.0077, -0.0903, -0.1632, -0.2112],
    [0.0000, 0.0075, 0.0155, 0.0235, 0.0313, 0.0459, 0.0586, 0.0692, 0.0807, 0.0873, 0.0892, 0.0827, 0.0688, 0.0287, -0.0163, -0.0583, -0.1223, -0.1602, -0.1803],
    [0.0000, 0.0060, 0.0124, 0.0186, 0.0246, 0.0352, 0.0437, 0.0499, 0.0550, 0.0556, 0.0508, 0.0383, 0.0214, -0.0162, -0.0510, -0.0787, -0.1134, -0.1293, -0.1359],
    [0.0000, 0.0048, 0.0098, 0.0147, 0.0191, 0.0264, 0.0314, 0.0342, 0.0346, 0.0313, 0.0228, 0.0085, -0.0072, -0.0365, -0.0588, -0.0738, -0.0888, -0.0938, -0.0954],
    [0.0000, 0.0038, 0.0077, 0.0113, 0.0143, 0.0188, 0.0210, 0.0212, 0.0183, 0.0129, 0.0035, -0.0093, -0.0213, -0.0397, -0.0509, -0.0570, -0.0616, -0.0627, -0.0629],
    [0.0000, 0.0030, 0.0060, 0.0085, 0.0105, 0.0128, 0.0130, 0.0115, 0.0071, 0.0013, -0.0069, -0.0163, -0.0239, -0.0334, -0.0378, -0.0396, -0.0407, -0.0408, -0.0408],
    [0.0000, 0.0023, 0.0043, 0.0059, 0.0069, 0.0072, 0.0059, 0.0035, -0.0011, -0.0057, -0.0111, -0.0161, -0.0193, -0.0223, -0.0232, -0.0235, -0.0236, -0.0236, -0.0236]
  ];
  function tabIndex(t, x) {            // indice i tel que t[i] <= x < t[i+1] (borné)
    var n = t.length, i = 0;
    if (x >= t[n - 1]) return n - 2;
    while (i < n - 2 && x >= t[i + 1]) i++;
    return i;
  }
  function interp1(t, y, x) {
    var i = tabIndex(t, x), u = clamp((x - t[i]) / (t[i + 1] - t[i]), 0, 1);
    return y[i] + (y[i + 1] - y[i]) * u;
  }
  function fsSigma(eta) {              // au-delà de la table, σ décroît comme 1/η² (deux doublets éloignés)
    var n = FS_ETA.length - 1;
    if (eta >= FS_ETA[n]) return FS_SIGMA[n] * Math.pow(FS_ETA[n] / eta, 2);
    return interp1(FS_ETA, FS_SIGMA, eta < 0 ? 0 : eta);
  }
  function fsDelta(eta, beta) {
    if (!(eta > 0)) eta = 0;
    if (!(beta > 0)) return 0;
    var i = tabIndex(FS_ETA, eta), j = tabIndex(FS_BETA, beta);
    var u = clamp((eta - FS_ETA[i]) / (FS_ETA[i + 1] - FS_ETA[i]), 0, 1), v = clamp((beta - FS_BETA[j]) / (FS_BETA[j + 1] - FS_BETA[j]), 0, 1);
    var a = FS_DELTA[i], b = FS_DELTA[i + 1];
    return (a[j] + (a[j + 1] - a[j]) * v) * (1 - u) + (b[j] + (b[j + 1] - b[j]) * v) * u;
  }

  // ------------------------------------------------------------------
  // Matériel
  // ------------------------------------------------------------------
  var GEAR = {
    freeride: {
      label: 'Freeride', riderMass: 78, kitMass: 2,
      board: { L: 1.63, W: 0.66, vol: 95, mass: 6.5 },
      mast: { len: 0.85, chord: 0.125 },
      wing: { S: 0.150, AR: 6.5, clmax: 1.15, cd0: 0.011, inc: 0.5, a0: -2.0 },
      stab: { S: 0.0240, AR: 7.0, inc: -2.2 },
      foilMass: 4.5,
      handWing: { S: 5.0, span: 3.2, mass: 2.8 }
    },
    debutant: {
      label: 'Débutant', riderMass: 78, kitMass: 2,
      board: { L: 1.75, W: 0.72, vol: 120, mass: 7.5 },
      mast: { len: 0.75, chord: 0.125 },
      wing: { S: 0.200, AR: 5.0, clmax: 1.25, cd0: 0.013, inc: 0.5, a0: -2.5 },
      stab: { S: 0.0300, AR: 6.0, inc: -2.4 },
      foilMass: 5.0,
      handWing: { S: 6.0, span: 3.5, mass: 3.1 }
    },
    performance: {
      label: 'Performance', riderMass: 78, kitMass: 2,
      board: { L: 1.47, W: 0.58, vol: 75, mass: 5.5 },
      mast: { len: 0.90, chord: 0.120 },
      wing: { S: 0.110, AR: 8.5, clmax: 1.05, cd0: 0.009, inc: 0.5, a0: -1.6 },
      stab: { S: 0.0200, AR: 7.5, inc: -1.5 },
      foilMass: 4.0,
      handWing: { S: 4.0, span: 2.85, mass: 2.4 }
    }
  };

  // Valeurs libres (« mon matériel »), dans les unités d'usage des riders
  var CUSTOM_DEFAULT = {
    riderMass: 78,      // kg
    boardVol: 95,       // litres
    boardLen: 163,      // cm
    foilArea: 1500,     // cm² (aile avant)
    foilAR: 6.5,        // allongement de l'aile avant
    stabArea: 240,      // cm²
    stabInc: -2.2,      // calage du stabilisateur, degrés
    mastLen: 85,        // cm
    mastPos: 0,         // cm, + = mât avancé dans les rails
    wingArea: 5.0       // m²
  };
  var CUSTOM_RANGE = {
    riderMass: [45, 115, 1], boardVol: [35, 160, 1], boardLen: [110, 210, 1], foilArea: [600, 2600, 10], foilAR: [4, 11, 0.1],
    stabArea: [140, 420, 5], stabInc: [-4, 0, 0.1], mastLen: [55, 110, 1], mastPos: [-8, 8, 0.5], wingArea: [2.5, 8, 0.1]
  };

  // Construit une fiche de matériel à partir de valeurs libres. Les coefficients du profil
  // suivent l'allongement, comme entre les trois préréglages.
  function customGear(c) {
    var o = {}, k;
    for (k in CUSTOM_DEFAULT) {
      var v = (c && typeof c[k] === 'number' && isFinite(c[k])) ? c[k] : CUSTOM_DEFAULT[k];
      o[k] = clamp(v, CUSTOM_RANGE[k][0], CUSTOM_RANGE[k][1]);
    }
    var AR = o.foilAR, Sw = o.wingArea;
    return {
      label: 'Le mien', riderMass: o.riderMass, kitMass: 2,
      board: { L: o.boardLen / 100, W: clamp(0.36 + 0.0031 * o.boardVol, 0.46, 0.86), vol: o.boardVol, mass: 3 + 0.037 * o.boardVol },
      mast: { len: o.mastLen / 100, chord: 0.125 },
      wing: { S: o.foilArea / 10000, AR: AR, clmax: clamp(1.25 - 0.057 * (AR - 5), 0.98, 1.30),
              cd0: clamp(0.013 - 0.0011 * (AR - 5), 0.0075, 0.0142), inc: 0.5, a0: clamp(-2.5 + 0.26 * (AR - 5), -2.6, -1.4) },
      stab: { S: o.stabArea / 10000, AR: 7.0, inc: o.stabInc },
      foilMass: 3.2 + 9 * o.foilArea / 10000,
      handWing: { S: Sw, span: Math.sqrt(2.05 * Sw), mass: 1.3 + 0.3 * Sw },
      mastPos: o.mastPos / 100,
      custom: o
    };
  }

  // ------------------------------------------------------------------
  // Niveaux d'assistance = qualité des réflexes du rider virtuel
  // ------------------------------------------------------------------
  function makeAssist(level) {
    // trimK     : le manche commande un taux de montée, le rider tient la hauteur tout seul
    // heightK   : rappel vers le milieu du mât
    // rollTrimK : le rider tient son cap tout seul (manche de carre = taux de virage) ; 0 : c'est la carre du joueur qui tient le cap
    // heelAuto  : part de la contre-gîte d'équilibre que le rider prend tout seul face à la traction latérale de la wing.
    //             Le reste est à la charge du joueur : sans carre au vent, la planche abat, d'autant plus vite que la wing tire.
    // eqK       : part de l'assiette d'équilibre que le rider tient de lui-même (voir « assiette d'équilibre » dans step)
    // eqTau     : temps qu'il met à sentir un changement de charge (la wing porte plus ou moins, la planche gîte) et à s'y régler
    // reflexTau : temps de réaction des appuis ; leanTau : temps de réaction du corps face à la wing
    // swimMin   : après une chute, temps pour rejoindre la planche et récupérer la wing ; mountDur : durée de la remontée
    // waveK     : part de la pente de la houle que le rider accompagne de lui-même (il garde la planche parallèle à l'eau
    //             qu'il a sous lui) ; waveTau : le temps qu'il met à s'y régler ; waveAv : de combien il la voit venir (s) ;
    //             waveKs : ce qu'il prend, en une seconde ou deux, d'une pente qui dure (sur la face d'une vague qu'il descend)
    // surfK     : sur une vague, la wing dans une main ou les mains relâchées, il y tient sa place de lui-même et le stick choisit sa ligne (0 : tout est au
    //             joueur) ; surfH : il revient doucement vers le milieu du mât (radians par mètre d'écart ; en Assisté, qui tient déjà la hauteur, pendant
    //             ses coups de jambes seulement) ; surfP : quand elle va le laisser derrière, il pompe des jambes de lui-même (secondes de souffle, regagnées
    //             ensuite ; 0 : c'est au joueur de pomper)
    // amorti    : ce que le rider rattrape quand la planche retombe ou pique du nez (1 : les seuils de chute réels)
    // appuiMax  : jusqu'où il porte son poids, en avant ou en arrière du milieu de ses pieds (m) ; en Assisté, il avance ou recule les pieds ;
    //             appuiPas : la même chose pendant un changement de pieds
    if (level === 'assiste' || level === 'debutant') {
      return { level: 'assiste', trimK: 0.22, heightK: 0.12, hTarget: 0.55, rollTrimK: 1.2, heelAuto: 1, eqK: 1, eqTau: 0.3,
               reflexTau: 0.05, leanTau: 0.10, autoFlip: true, autoFeet: true, liftoffTrim: true, swimMin: 1.5, mountDur: 2.2, waveK: 1, waveTau: 0.2, waveAv: 0.45, waveKs: 1, surfK: 1, surfH: 0.06, surfP: 8, amorti: 1.7, appuiMax: 0.48, appuiPas: 0.24 };
    }
    if (level === 'expert') {
      return { level: 'expert', trimK: 0, heightK: 0, hTarget: 0.5, rollTrimK: 0, heelAuto: 0.2, eqK: 1, eqTau: 1.5,
               reflexTau: 0.14, leanTau: 0.35, autoFlip: false, autoFeet: false, liftoffTrim: false, swimMin: 3.5, mountDur: 3.8, waveK: 0.65, waveTau: 0.35, waveAv: 0.25, waveKs: 0.5, surfK: 0, surfH: 0, surfP: 0, amorti: 1, appuiMax: 0.35, appuiPas: 0.10 };
    }
    // « réaliste » : la hauteur de vol se pilote au pied avant / pied arrière, comme en vrai
    return { level: 'realiste', trimK: 0, heightK: 0, hTarget: 0.5, rollTrimK: 0, heelAuto: 0.4, eqK: 1, eqTau: 0.5,
             reflexTau: 0.08, leanTau: 0.20, autoFlip: false, autoFeet: false, liftoffTrim: false, swimMin: 2.5, mountDur: 3.2, waveK: 0.85, waveTau: 0.2, waveAv: 0.3, waveKs: 1, surfK: 1, surfH: 0.06, surfP: 8, amorti: 1, appuiMax: 0.35, appuiPas: 0.10 };
  }

  // ------------------------------------------------------------------
  // Polaires : portance linéaire, décrochage, puis plaque plane
  // ------------------------------------------------------------------
  var _cl = 0, _cd = 0, _st = 0;
  function polar(alpha, p, bonus) {
    var ae = alpha - p.a0;
    if (ae > Math.PI) ae -= 2 * Math.PI; else if (ae < -Math.PI) ae += 2 * Math.PI;
    var clm = p.clmax + (bonus || 0);          // bonus : sur-portance dynamique (pumping)
    var aStall = clm / p.a;
    var s = smooth01((Math.abs(ae) - aStall) / p.w);
    var clLin = clamp(p.a * ae, -clm, clm);
    var sn = Math.sin(ae);
    _cl = clLin * (1 - s) + p.cp * Math.sin(2 * ae) * s;
    _cd = (p.cd0 + p.k * clLin * clLin) * (1 - s) + (p.cd0 + p.cdp * sn * sn) * s;
    _st = s;
  }

  function rocker(xi) {
    if (xi > 0.3) { var a = (xi - 0.3) / 0.7; return 0.09 * a * a; }
    if (xi < -0.75) { var b = (-xi - 0.75) / 0.25; return 0.02 * b * b; }
    return 0;
  }

  // ------------------------------------------------------------------
  // Géométrie dérivée du matériel (clé d'un préréglage, ou objet de valeurs libres)
  // ------------------------------------------------------------------
  // model : 'standard' (défaut) ou 'avance' (ligne portante, portance instationnaire, masse ajoutée : § 13 de PHYSIQUE.md)
  function buildGeometry(spec, model) {
    var gr, key, adv = model === 'avance';
    if (spec && typeof spec === 'object') { gr = customGear(spec); key = 'custom:' + JSON.stringify(gr.custom); }
    else { key = GEAR[spec] ? spec : 'freeride'; gr = GEAR[key]; }
    var B = gr.board, geo = { gear: gr, key: key, model: adv ? 'avance' : 'standard' };

    geo.xMast = -0.26 + (gr.mastPos || 0);   // mât derrière le centre des appuis
    geo.xTail = -0.66;
    geo.xNose = geo.xTail + B.L;
    geo.xFoot = 0.32;                        // pied avant +0,32 ; pied arrière -0,32

    // --- coque : grille de points sous la planche
    var Nx = 9, pts = [], areaTot = 0, j, k;
    for (j = 0; j < Nx; j++) {
      var x = geo.xTail + (j + 0.5) * B.L / Nx;
      var xi = (x - (geo.xTail + B.L / 2)) / (B.L / 2);
      var hw = 0.5 * B.W * Math.pow(1 - Math.pow(Math.abs(xi), 2.6), 0.55);
      var dA = 2 * hw * B.L / Nx;
      var zs = [-0.6 * hw, 0, 0.6 * hw], ws = [0.3, 0.4, 0.3];
      for (k = 0; k < 3; k++) pts.push({ x: x, z: zs[k], A: dA * ws[k], rock: rocker(xi), hw: hw });
      areaTot += dA;
    }
    geo.T = (B.vol / 1000) / areaTot;        // épaisseur équivalente (volume / surface)
    for (j = 0; j < pts.length; j++) {
      pts[j].y = -geo.T + pts[j].rock;
      pts[j].Alat = (B.L / Nx) * geo.T / 3;
    }
    geo.hull = pts;
    geo.hullArea = areaTot;
    geo.kPlane = 0.5;                        // portance dynamique de la carène
    geo.cHeave = 1400;                       // amortissement vertical (N·s/m³)
    geo.Cf = 0.0055;                         // frottement
    geo.Clat = 1.1;                          // résistance latérale de la carène

    // --- foil
    geo.yFoil = -(geo.T + gr.mast.len);
    geo.xWing = geo.xMast + 0.22;
    geo.xStab = geo.xMast - 0.52;
    var strips = [], i;

    var W = gr.wing, b = Math.sqrt(W.AR * W.S), c0 = 4 * W.S / (Math.PI * b), Nw = adv ? 10 : 6, sumA = 0, tmp = [];
    for (i = 0; i < Nw; i++) {
      if (adv) {
        // modèle avancé : tranches resserrées vers les bouts (répartition en cosinus), bords zL et zR
        var zL = -0.5 * b * Math.cos(Math.PI * i / Nw), zR = -0.5 * b * Math.cos(Math.PI * (i + 1) / Nw), thc = Math.PI * (i + 0.5) / Nw;
        tmp.push({ z: -0.5 * b * Math.cos(thc), ch: c0 * Math.sin(thc), a: c0 * Math.sin(thc) * (zR - zL), dz: zR - zL, zL: zL, zR: zR });
        sumA += c0 * Math.sin(thc) * (zR - zL);
        continue;
      }
      var z = b * ((i + 0.5) / Nw - 0.5);
      var ch = c0 * Math.sqrt(1 - Math.pow(2 * z / b, 2));
      tmp.push({ z: z, ch: ch, a: ch * b / Nw }); sumA += ch * b / Nw;
    }
    var pw = { a: 0.95 * 2 * Math.PI * W.AR / (W.AR + 2), a0: W.a0 * DEG, clmax: W.clmax, w: 5 * DEG,
               cd0: W.cd0, k: 1 / (Math.PI * 0.9 * W.AR), cp: 1.0, cdp: 1.6 };
    // modèle avancé : polaire du profil seul (pente bidimensionnelle) ; l'effet de l'envergure finie et la traînée induite
    // viennent de la ligne portante. La part de traînée que le facteur d'Oswald 0,9 attribuait au profil reste dans k.
    var pw2 = { a: 0.95 * 2 * Math.PI, a0: W.a0 * DEG, clmax: W.clmax, w: 5 * DEG,
                cd0: W.cd0, k: (1 / 0.9 - 1) / (Math.PI * W.AR), cp: 1.0, cdp: 1.6 };
    var iw = W.inc * DEG, ew = [Math.cos(iw), Math.sin(iw), 0], nw = [-Math.sin(iw), Math.cos(iw), 0];
    for (i = 0; i < Nw; i++) {
      var Si = tmp[i].a * W.S / sumA;
      if (adv) {
        var ci = Si / tmp[i].dz;                               // corde moyenne de la tranche
        strips.push({ kind: 0, r: [geo.xWing, geo.yFoil, tmp[i].z], S: Si, c: ci, dz: tmp[i].dz,
                      e: ew, n: nw, pol: pw2, wet: 1, ma: RHO_W * Math.PI * ci * ci * tmp[i].dz / 4 });
      } else {
        strips.push({ kind: 0, r: [geo.xWing, geo.yFoil, tmp[i].z], S: Si, c: tmp[i].ch,
                      e: ew, n: nw, pol: pw, wet: 1 });
      }
    }
    geo.wingSpan = b; geo.wingChord = c0; geo.wingPolar = adv ? pw2 : pw;
    geo.dwK = 2 / (Math.PI * W.AR);          // déflexion sur le stab : eps = dwK * CL
    if (adv) {
      // ligne portante : points de contrôle zc, bords ze, matrice d'influence A0 des tourbillons de sillage en milieu infini
      //   (vitesse induite vers le bas en zc[i] par une circulation unité sur la tranche j)
      var n1 = Nw + 1, AD = { N: Nw, zc: new Float64Array(Nw), ze: new Float64Array(n1), dz: new Float64Array(Nw),
        A0: new Float64Array(Nw * Nw), A: new Float64Array(Nw * Nw), M: new Float64Array(Nw * Nw), rhs: new Float64Array(Nw),
        gam: new Float64Array(Nw), g: new Float64Array(Nw * n1), de: new Float64Array(n1), delta: 0, sig: 0, eps2: Math.pow(0.02 * c0, 2) };
      for (i = 0; i < Nw; i++) { AD.zc[i] = tmp[i].z; AD.ze[i] = tmp[i].zL; AD.dz[i] = tmp[i].dz; }
      AD.ze[Nw] = tmp[Nw - 1].zR;
      for (i = 0; i < Nw; i++) for (j = 0; j < Nw; j++) {
        AD.A0[i * Nw + j] = (1 / (AD.ze[j + 1] - AD.zc[i]) + 1 / (AD.zc[i] - AD.ze[j])) / (4 * Math.PI);
      }
      geo.adv = AD;
      geo.xLag = geo.xWing - geo.xStab;      // distance aile → stabilisateur (retard du sillage)
    }

    var St = gr.stab, bt = Math.sqrt(St.AR * St.S);
    var pt = { a: 0.95 * 2 * Math.PI * St.AR / (St.AR + 2), a0: 0, clmax: 0.9, w: 5 * DEG,
               cd0: 0.012, k: 1 / (Math.PI * 0.85 * St.AR), cp: 1.0, cdp: 1.6 };
    var it = St.inc * DEG, et = [Math.cos(it), Math.sin(it), 0], nt = [-Math.sin(it), Math.cos(it), 0];
    for (i = 0; i < 2; i++) {
      strips.push({ kind: 1, r: [geo.xStab, geo.yFoil + 0.01, (i - 0.5) * bt / 2], S: St.S / 2, c: St.S / bt,
                    e: et, n: nt, pol: pt, wet: 1 });
    }
    geo.stabSpan = bt;

    var Nm = 6, seg = gr.mast.len / Nm;
    var pm = { a: 3.2, a0: 0, clmax: 0.7, w: 6 * DEG, cd0: 0.010, k: 0.12, cp: 0.9, cdp: 1.4 };
    for (i = 0; i < Nm; i++) {
      strips.push({ kind: 2, r: [geo.xMast, -geo.T - (i + 0.5) * seg, 0], S: gr.mast.chord * seg, c: gr.mast.chord,
                    len: seg, e: [1, 0, 0], n: [0, 0, 1], pol: pm, wet: 1 });
    }
    // surface verticale équivalente à l'arrière (fuselage, winglets du stab)
    strips.push({ kind: 3, r: [geo.xStab, geo.yFoil, 0], S: 0.004, c: 0.08, e: [1, 0, 0], n: [0, 0, 1],
                  pol: { a: 2.5, a0: 0, clmax: 0.8, w: 8 * DEG, cd0: 0.02, k: 0.2, cp: 0.9, cdp: 1.2 }, wet: 1 });
    if (adv) {
      // masse d'eau entraînée par chaque élément (plaque plane : ρ·π·c²/4 par unité de longueur)
      for (i = 0; i < strips.length; i++) {
        if (strips[i].kind === 1) strips[i].ma = RHO_W * Math.PI * strips[i].c * strips[i].c * (bt / 2) / 4;
        else if (strips[i].kind === 2) strips[i].ma = RHO_W * Math.PI * strips[i].c * strips[i].c * strips[i].len / 4;
      }
    }
    geo.strips = strips;
    geo.fuseCdA = 0.0006;
    geo.pumpEta = 0.55;                      // rendement du pumping de la planche (foil battant) — modèle standard seulement

    // --- masses et inerties
    geo.mRider = gr.riderMass + gr.kitMass;
    geo.M = geo.mRider + B.mass + gr.foilMass + gr.handWing.mass;
    geo.mu = geo.mRider / geo.M;
    // debout à l'arrêt : amplitude des déséquilibres (une grosse planche pardonne, une planche qui coule non),
    // et autorité du joueur pour les rattraper (N·m)
    geo.wobK = 1.4 * (1.25 - 0.75 * clamp((B.vol - 0.9 * geo.M) / (0.5 * geo.M), 0, 1)); geo.wobIn = 800;
    geo.Ix = 10 + 0.27 * geo.M;              // roulis : tout le système
    geo.Iy = 9;                              // lacet
    geo.Iz = 6;                              // tangage : la planche pivote sous les pieds
    geo.cy0 = 0.80;                          // hauteur du centre de masse au-dessus du pont, debout
    geo.cyKneel = 0.44;                      // à genoux
    geo.sMax = 0.92; geo.sMin = 0.66;        // extension des jambes

    // --- wing tenue à la main
    var HW = gr.handWing, ARw = HW.span * HW.span / HW.S;
    geo.wS = HW.S; geo.wSpan = HW.span; geo.wAR = ARw;
    geo.wpol = { a: 0.92 * 2 * Math.PI * ARw / (ARw + 2), a0: 0, clmax: 1.2, w: 7 * DEG,
                 cd0: 0.07, k: 1 / (Math.PI * 0.8 * ARw), cp: 1.0, cdp: 1.25 };
    geo.alphaFull = 28 * DEG;                // incidence gâchette à fond (au-delà du max : sur-bordé)
    geo.riderCdA = 0.45;
    geo.cdFlag = 0.05;                       // wing tenue d'une main, en drapeau dans le vent apparent : traînée seule
    geo.betaKi = 1.5;                        // réglage de la dérive par le rider (1/s)
    // pumping de la wing : course des bras (m par unité de bordé), vitesse maxi, sur-portance dynamique
    geo.pumpLs = 1.4; geo.pumpVmax = 2.6; geo.pumpVback = 1.0; geo.pumpBonus = 0.5; geo.pumpV0 = 1.8; geo.pumpTau = 0.12;
    geo.pumpDir = [-0.66, -0.45, -0.60];     // direction de la traction (avant, haut, côté wing)
    geo.sheetIn = 1.6; geo.sheetOut = 3.0;   // vitesse maxi du bordé (1/s) : border / choquer
    geo.armTau = 0.35;                       // la force des bras se juge sur la traction soutenue (s)
    // ventilation : portance locale à partir de laquelle l'air est aspiré (seuil, plage), profondeur d'aspiration
    // et profondeur de maintien d'une poche déjà formée (en cordes)
    geo.ventA = 0.6; geo.ventB = 0.3; geo.ventC = 0.6; geo.ventH = 0.5; geo.ventN = 0.04; geo.ventT = 0.05; geo.ventCd = 0.05; geo.nWing = Nw;
    // modèle avancé : la poche d'air gagne plus loin le long de l'envergure (essais en bassin : elle remonte la demi-aile),
    // et le seuil de déclenchement fluctue avec l'état de la surface (écart type, temps de corrélation en secondes)
    // (ventRip : amplitude des rides de surface, en mètres, sur eau plate)
    if (adv) { geo.ventN = 0.14; geo.ventSig = 0.30; geo.ventTau = 0.5; geo.ventRip = 0.01; }
    // repères utiles : vitesse de décrochage du foil (portance = poids)
    geo.vStall = Math.sqrt(2 * geo.M * G / (RHO_W * W.S * W.clmax));
    // assiette de vol à plat (voir eqPitch) : la courbe de portance du foil complet (eqA, eqB) est mesurée au banc à la
    // première utilisation (FoilSim.eqCurve) ; eqX : part de l'incidence « gîte × dérive » que voit l'ensemble aile et
    // stabilisateur (−1 pour une aile seule ; mesuré sur 57 vols à plat, des trois matériels, du près au grand largue)
    geo.eqA = 0; geo.eqB = 0; geo.eqX = adv ? -0.85 : -0.9;
    return geo;
  }

  // Assiette (radians) à laquelle le foil porte tout juste sa charge à la vitesse V : forte près du décrochage, elle
  // s'annule vers 2,3 fois la vitesse de décrochage et devient légèrement négative au-delà.
  //   Lf : portance demandée au foil, le long de son axe = (poids − portance de la wing − force verticale du mât) / cos(gîte)
  //        (la wing porte de 6 % du poids au grand largue à 29 % au près ; le mât gîté et chargé tire de 0 à 4 % vers le bas)
  //   X  : incidence que la dérive donne à un foil gîté = −sin(gîte) · sin(dérive), jusqu'à 0,7° au près serré (en radians ici)
  //   force verticale du foil = ½ ρ V² · (eqA · assiette + eqB)   →   assiette = (Lf / ½ ρ V² − eqB) / eqA + eqX · X
  // Vérifié sur 57 vols à plat (trois matériels, du près au grand largue) : écart type 0,07° en physique standard,
  // 0,04° en avancée ; pire écart 0,5°, au ras du décrochage, où la portance n'est plus linéaire.
  function eqPitch(geo, V, Lf, X) {
    var Vm = Math.max(V, 0.5 * geo.vStall), q = 0.5 * RHO_W * Vm * Vm;
    return clamp((Lf / q - geo.eqB) / geo.eqA + geo.eqX * X, -3 * DEG, 8 * DEG);
  }
  // Banc d'essai du foil en physique standard : force verticale de l'aile et du stabilisateur, planche droite à
  // l'assiette donnée, à la vitesse U, l'aile à la profondeur h (mêmes tranches et mêmes polaires que dans step)
  function benchStd(geo, pitch, U, h) {
    var st = geo.strips, c = Math.cos(pitch), sn = Math.sin(pitch), bx = U * c, by = -U * sn, clS = 0, Fy = 0, pass, i, sp;
    for (pass = 0; pass < 2; pass++) for (i = 0; i < st.length; i++) {
      sp = st[i]; if (sp.kind !== pass) continue;
      var e = sp.e, nn = sp.n, ve = bx * e[0] + by * e[1], vn = bx * nn[0] + by * nn[1], Um = Math.sqrt(ve * ve + vn * vn);
      var al = Math.atan2(-vn, ve); if (pass === 1) al -= geo.dwK * clS / geo.gear.wing.S;
      polar(al, sp.pol);
      var e16 = 16 * (h / sp.c) * (h / sp.c), kf = (1 + e16) / (2 + e16), qS = 0.5 * RHO_W * Um * Um * sp.S * kf, me = ve / Um, mn = vn / Um;
      var fe = qS * (-_cl * mn - _cd * me), fn = qS * (_cl * me - _cd * mn);
      Fy += sn * (fe * e[0] + fn * nn[0]) + c * (fe * e[1] + fn * nn[1]);
      if (pass === 0) clS += _cl * sp.S * kf;
    }
    return Fy;
  }

  var NOCTL = { lean: 0, roll: 0, sheet: 0, crouch: 0, wingFA: 0, wingUp: 0, flip: false, feet: false, action: false };

  // ------------------------------------------------------------------
  // Simulateur
  // ------------------------------------------------------------------
  function FoilSim(opts) {
    opts = opts || {};
    // chop : amplitude du clapot ; swellH : hauteur de la houle (creux à crête, m) ; swellT : période (s) ;
    // swellDir : direction vers laquelle la houle se propage (null = dans le lit du vent)
    this.env = { windDir: 0, windSpeed: 17 * KN, gust: 0.12, shift: 4 * DEG, chop: 0.03, swellH: 0, swellT: 5, swellDir: null };
    if (opts.env) for (var k in opts.env) this.env[k] = opts.env[k];
    this.assist = makeAssist(opts.assist || 'realiste');
    this.model = opts.model === 'avance' ? 'avance' : 'standard';      // modèle physique du foil
    this._rnd = rng32(opts.seed || 20261203);
    this.K = new Float64Array(21); this.HF = new Float64Array(16);       // modèle avancé : cinématique en entrée, efforts en sortie
    this.dwBuf = new Float64Array(512); this.dwI = 0; this.vNoise = 0;
    this.stance = opts.stance === -1 ? -1 : 1;     // +1 regular (pied gauche devant), -1 goofy
    this.fullStart = !!opts.fullStart;             // séquence complète : dans l'eau → à genoux → debout
    this.t = 0;
    this.events = [];
    this.wv = [];
    // obstacles du plan d'eau : disques { x, z, r } ; une île a un contour lobé { lobes: [[n, amplitude, phase], …], rm: rayon maxi }
    this.obstacles = [];
    // Un lieu réel (js/lieux.js), ou null (eau profonde partout) : prof(x, z) hauteur d'eau, houle(x, z) part de la houle, vent(x, z)
    // part du vent, courant [x, z] en m/s, eauLibre(x, z, vent) un endroit d'où repartir.
    this.lieu = null; this.champ = null; this.vg = { ph: 0, a: 0, c: 0, cap: 0, k: 0 };
    this.setGear(opts.gear || 'freeride');
    this.reset({});
  }

  FoilSim.prototype.setGear = function (spec) { this._spec = spec; this.geo = buildGeometry(spec, this.model); };
  // Courbe de portance du foil complet (aile et stabilisateur dans la déflexion de l'aile), pour l'assiette d'équilibre :
  // force verticale / (½ ρ V²) = eqA · assiette + eqB. Mesurée au banc une fois par matériel et par physique, à deux
  // fois la vitesse de décrochage, à mi-mât, planche droite et sans dérive.
  FoilSim.prototype.eqCurve = function () {
    var geo = this.geo; if (geo.eqA) return;
    var U = 2 * geo.vStall, h = 0.5 * geo.gear.mast.len, q = 0.5 * RHO_W * U * U, f1, f2;
    if (geo.model === 'avance') {
      f1 = foilBench(this._spec, { U: U, h: h, pitch: 0, wingOnly: false }).L; f2 = foilBench(this._spec, { U: U, h: h, pitch: 3, wingOnly: false }).L;
    } else { f1 = benchStd(geo, 0, U, h); f2 = benchStd(geo, 3 * DEG, U, h); }
    geo.eqA = (f2 - f1) / (3 * DEG * q); geo.eqB = f1 / q;
  };
  FoilSim.prototype.setAssist = function (level) { this.assist = makeAssist(level); };
  // change de modèle physique en cours de route : la position et la vitesse sont conservées
  FoilSim.prototype.setModel = function (model) {
    model = model === 'avance' ? 'avance' : 'standard';
    if (model === this.model) return;
    this.model = model;
    this.geo = buildGeometry(this._spec, model);
    this.resetFoilState();
  };
  FoilSim.prototype.resetFoilState = function () {
    var st = this.geo.strips, i, sp;
    for (i = 0; i < st.length; i++) { sp = st[i]; sp.wet = 1; sp.cl = 0; sp.lp = 0; sp.X1 = 0; sp.X2 = 0; sp.wq = null; sp.vmP = null; sp.af = 0; }
    if (this.geo.adv) { this.geo.adv.gam.fill(0); this.geo.adv.delta = 0; this.geo.adv.sig = 0; }
    this.dwBuf.fill(0); this.dwI = 0; this.vNoise = 0;
  };
  // tirage gaussien (Box-Muller)
  FoilSim.prototype.gauss = function () {
    var u = this._rnd(), v = this._rnd();
    return Math.sqrt(-2 * Math.log(u > 1e-12 ? u : 1e-12)) * Math.cos(2 * Math.PI * v);
  };

  // ------------------------------------------------------------------
  // Mer : clapot (ondes courtes) + houle (ondes de gravité, ω² = g·k·th(k·h))
  //   élévation      η = Σ a·cos θ,  θ = k·x − ω·t + φ
  //   vitesse de l'eau   horizontale a·ω·cos θ·ch(k·(y+h))/sh(k·h) dans le sens de l'onde, verticale a·ω·sin θ·sh(k·(y+h))/sh(k·h) ;
  //                      en eau profonde, les deux rapports valent e^{k·y}. y se compte depuis la surface, là où elle est.
  // L'onde principale de la houle porte deux harmoniques liées (elles courent avec elle) : η = a·[cos θ + b·cos(2θ+Φ) + b²·cos(3θ+2Φ)].
  // En eau profonde b = k·a/2, Φ = 0 (Stokes : crêtes un peu pointues, creux plats). Dans un lieu réel, le fond la ralentit, la dresse
  // et la penche vers l'avant : js/houle.js donne en chaque point le retard de phase psi, la hauteur A et la forme (b, Φ).
  // ------------------------------------------------------------------
  var CHOP = [
    { a: 1.00, kx: 0.42, kz: 0.19, om: 2.10, ph: 0.3 },
    { a: 0.60, kx: -0.21, kz: 0.77, om: 2.80, ph: 1.7 },
    { a: 0.35, kx: 1.31, kz: -0.52, om: 3.70, ph: 4.1 },
    { a: 0.20, kx: 0.80, kz: 2.10, om: 4.70, ph: 2.6 }
  ];
  // Une houle : une onde principale, et deux autres, plus faibles, de périodes et de directions voisines. Leur somme fait des séries : quelques
  // vagues plus hautes, puis quelques-unes plus basses.
  var SWELL = [
    { a: 0.92, T: 1.00, d: 0, ph: 0.9 },
    { a: 0.18, T: 0.86, d: 12 * DEG, ph: 3.7 },
    { a: 0.11, T: 1.17, d: -9 * DEG, ph: 5.2 }
  ];
  // Vagues à surfer (env.swellKind = 'surf') : presque une seule onde, aux crêtes longues. Les deux autres la font
  // varier d'une vague à l'autre sans casser sa face.
  var SURF = [
    { a: 0.94, T: 1.00, d: 0, ph: 0.9 },
    { a: 0.15, T: 0.87, d: 10 * DEG, ph: 3.7 },
    { a: 0.09, T: 1.16, d: -8 * DEG, ph: 5.2 }
  ];
  FoilSim.prototype.buildSea = function () {
    var e = this.env, w = [], i, c;
    this._sc = e.chop; this._sh = e.swellH; this._sT = e.swellT; this._sd = e.swellDir; this._swd = e.windDir; this._sk = e.swellKind; this._sl = this.lieu;
    this.champ = null;
    if (e.swellH > 0) {
      var dir = (e.swellDir === null || e.swellDir === undefined) ? e.windDir + Math.PI : e.swellDir;
      var ondes = e.swellKind === 'surf' ? SURF : SWELL, om1 = 2 * Math.PI / (e.swellT * ondes[0].T), aS = 0;
      for (i = 0; i < ondes.length; i++) {
        c = ondes[i];
        var om = 2 * Math.PI / (e.swellT * c.T), kk = om * om / G, th = dir + c.d, am = 0.5 * e.swellH * c.a, dx = Math.sin(th), dz = -Math.cos(th);
        // l'eau porte la vague : là où il y a du courant, ses crêtes avancent sur le fond à leur vitesse sur l'eau, plus celle de l'eau. La période
        // demandée est celle que voit quelqu'un qui dérive avec l'eau (sg) ; vue de la rive (om), elle est plus longue quand la vague remonte le courant.
        var cour = this.lieu && this.lieu.courant ? this.lieu.courant[0] * dx + this.lieu.courant[1] * dz : 0;
        w.push({ a: am, kx: kk * dx, kz: kk * dz, om: om + kk * cour, sg: om, cour: cour, ph: c.ph, k: kk,
                 dx: dx, dz: dz, swell: true, ro: om / om1, forme: i === 0 }); aS += am;
      }
      if (this.lieu && this.lieu.lever) this.champ = this.lieu.lever(dir + ondes[0].d, om1, w[0].a, aS);
    }
    if (e.chop > 0) {
      for (i = 0; i < CHOP.length; i++) {
        c = CHOP[i];
        var kc = Math.sqrt(c.kx * c.kx + c.kz * c.kz);
        w.push({ a: 0.5 * e.chop * c.a, kx: c.kx, kz: c.kz, om: c.om, sg: c.om, cour: 0, ph: c.ph, k: kc, dx: c.kx / kc, dz: c.kz / kc, swell: false, ro: 0, forme: false });
      }
    }
    // les valeurs locales de chaque onde (voir ici) : au large, celles de l'eau profonde
    for (i = 0; i < w.length; i++) { c = w[i]; c.lx = c.kx; c.lz = c.kz; c.lp = c.ph; c.la = c.a; c.lk = c.k; c.ux = c.dx; c.uz = c.dz; c.q = 0; c.bc = c.forme ? Math.min(0.2, 0.5 * c.k * c.a) : 0; c.bs = 0; }
    this.wv = w; this._hf = 1e3;
    if (this.p) this.ici(this.p[0], this.p[2]);
  };
  FoilSim.prototype.checkSea = function () {
    var e = this.env;
    if (e.chop !== this._sc || e.swellH !== this._sh || e.swellT !== this._sT || e.swellDir !== this._sd || e.windDir !== this._swd || e.swellKind !== this._sk || this.lieu !== this._sl) this.buildSea();
  };
  // Autour du point (x, z), chaque onde de houle est une onde plane : on règle ici sa phase, sa longueur, sa hauteur et sa forme, d'après le
  // fond. Appelé une fois par pas (le foil, la planche et la coque sont à moins de deux mètres). En eau profonde, il n'y a rien à faire.
  FoilSim.prototype.ici = function (x, z) {
    var w = this.wv, n = w.length, i, c, r, kc = 1;
    if (!this.lieu) return;
    kc = clapotDe(this.lieu.houle(x, z));
    r = this.champ ? this.champ.lire(x, z) : null;
    var psi, px, pz, A, bc, bs, h;
    if (r) { psi = r[0]; px = r[1]; pz = r[2]; A = r[3]; bc = r[4]; bs = r[5]; h = Math.max(0.3, r[6]); this._hf = h; }
    for (i = 0; i < n; i++) {
      c = w[i];
      if (!c.swell) { c.la = c.a * kc; continue; }
      if (!r) continue;
      c.lx = c.kx + c.ro * px; c.lz = c.kz + c.ro * pz; c.lp = c.ph + c.ro * (psi - px * x - pz * z); c.la = c.a * A;
      c.lk = Math.sqrt(c.lx * c.lx + c.lz * c.lz) || 1e-6; c.ux = c.lx / c.lk; c.uz = c.lz / c.lk; c.q = c.lk * h > 9 ? 0 : Math.exp(-2 * c.lk * h);
      if (c.forme) { c.bc = bc; c.bs = bs; }
    }
  };
  // le clapot naît sur place : il ne tombe pas à zéro là où la houle n'entre pas
  function clapotDe(kh) { return 0.45 + 0.55 * Math.min(1, kh); }
  // élévation seule, en n'importe quel point
  FoilSim.prototype.eta = function (x, z) {
    var w = this.wv, n = w.length, t = this.t, s = 0, i, c, th, co, si, wr, wi, r = null, kc = 1, psi = 0, A = 1, bc, bs;
    if (this.lieu) { kc = clapotDe(this.lieu.houle(x, z)); if (this.champ) { r = this.champ.lire(x, z); psi = r[0]; A = r[3]; } }
    for (i = 0; i < n; i++) {
      c = w[i];
      if (!c.swell) { s += c.a * kc * Math.cos(c.kx * x + c.kz * z - c.om * t + c.ph); continue; }
      th = c.kx * x + c.kz * z - c.om * t + c.ph + c.ro * psi; co = Math.cos(th);
      if (!c.forme) { s += c.a * A * co; continue; }
      si = Math.sin(th); bc = r ? r[4] : c.bc; bs = r ? r[5] : c.bs; wr = bc * co - bs * si; wi = bc * si + bs * co;       // raison des harmoniques : b·e^{iΦ}·e^{iθ}
      s += c.a * A * (co * (1 + wr + wr * wr - wi * wi) - si * (wi + 2 * wr * wi));
    }
    return s;
  };
  // élévation + vitesse de l'eau au point (x, y, z), près du dernier point donné à ici : résultat dans _eta, _ux, _uy, _uz
  var _eta = 0, _ux = 0, _uy = 0, _uz = 0, _co = new Float64Array(16), _si = new Float64Array(16);
  FoilSim.prototype.wave = function (x, z, y) {
    var w = this.wv, n = w.length, t = this.t, i, c, th, co, si, wr, wi, w2r, w2i, e = 0, yy, E, q, d, aw, hu, hv, Q, D;
    for (i = 0; i < n; i++) {
      c = w[i]; th = c.lx * x + c.lz * z - c.om * t + c.lp; co = _co[i] = Math.cos(th); si = _si[i] = Math.sin(th);
      if (c.forme) { wr = c.bc * co - c.bs * si; wi = c.bc * si + c.bs * co; e += c.la * (co * (1 + wr + wr * wr - wi * wi) - si * (wi + 2 * wr * wi)); }
      else e += c.la * co;
    }
    _eta = e; _ux = 0; _uy = 0; _uz = 0;
    yy = y < e ? y - e : 0;                                 // profondeur sous la surface, là où elle est
    for (i = 0; i < n; i++) {
      c = w[i]; co = _co[i]; si = _si[i]; aw = c.la * c.sg; E = yy < 0 ? Math.exp(c.lk * yy) : 1; q = c.q;
      if (q > 0) { d = 1 / (1 - q); Q = q / E; hu = (E + Q) * d; hv = Math.max(0, E - Q) * d; } else { hu = E; hv = E; }
      if (!c.forme) { _ux += aw * hu * co * c.ux; _uz += aw * hu * co * c.uz; _uy += aw * hv * si; continue; }
      // l'onde principale et ses deux harmoniques, chacune avec sa propre décroissance vers le fond
      wr = c.bc * co - c.bs * si; wi = c.bc * si + c.bs * co; w2r = co * wr - si * wi; w2i = co * wi + si * wr;           // cos(2θ+Φ)·b, sin(2θ+Φ)·b
      var h2u = E * E, h2v = h2u, h3u = h2u * E, h3v = h3u, w3r = w2r * wr - w2i * wi, w3i = w2r * wi + w2i * wr;
      if (q > 0) {
        Q = q * q; D = 1 / (1 - Q); Q /= h2u; h2v = Math.max(0, h2u - Q) * D; h2u = (h2u + Q) * D;
        Q = q * q * q; D = 1 / (1 - Q); Q /= h3u; h3v = Math.max(0, h3u - Q) * D; h3u = (h3u + Q) * D;
      }
      d = aw * (hu * co + 2 * h2u * w2r + 3 * h3u * w3r); _ux += d * c.ux; _uz += d * c.uz;
      _uy += aw * (hv * si + 2 * h2v * w2i + 3 * h3v * w3i);
    }
  };

  // pente de la houle au point (x, z) : dérivées de l'élévation, résultat dans _sx, _sz (le clapot, trop court pour
  // qu'on l'accompagne, n'y entre pas)
  var _sx = 0, _sz = 0;
  FoilSim.prototype.slopeAt = function (x, z, quand) {
    var w = this.wv, n = w.length, t = quand === undefined ? this.t : quand, i, c, th, co, si, sn, wr, wi, w2r, w2i;
    _sx = 0; _sz = 0;
    for (i = 0; i < n; i++) {
      c = w[i]; if (!c.swell) continue;
      th = c.lx * x + c.lz * z - c.om * t + c.lp; si = Math.sin(th); sn = si;
      if (c.forme) { co = Math.cos(th); wr = c.bc * co - c.bs * si; wi = c.bc * si + c.bs * co; w2r = co * wr - si * wi; w2i = co * wi + si * wr; sn += 2 * w2i + 3 * (w2r * wi + w2i * wr); }
      sn *= c.la; _sx -= sn * c.lx; _sz -= sn * c.lz;
    }
  };

  // Où l'on est sur la vague, au point (x, z), près du dernier point donné à ici. Résultat dans this.vg :
  //   ph   place dans la vague, vue dans le sens où elle court : 0 sur la crête, π/2 au milieu de la face avant, ±π dans le creux, −π/2 au milieu du dos
  //   a    demi-hauteur de la vague que l'on a sous soi (elle change d'une vague à l'autre : les séries), en mètres
  //   c    sa vitesse sur l'eau (m/s) ; cap : la direction où elle court (radians, 0 = nord)
  FoilSim.prototype.surLaVague = function (x, z) {
    var w = this.wv, n = w.length, i, c, th, X = 0, Y = 0, V = this.vg, m = null;
    for (i = 0; i < n; i++) { c = w[i]; if (!c.swell) continue; if (c.forme) m = c; th = c.lx * x + c.lz * z - c.om * this.t + c.lp; X += c.la * Math.cos(th); Y += c.la * Math.sin(th); }
    if (!m) { V.a = 0; V.ph = 0; V.c = 0; return V; }
    V.a = Math.sqrt(X * X + Y * Y); V.ph = Math.atan2(Y, X); V.c = m.om / m.lk - m.cour; V.cap = Math.atan2(m.ux, -m.uz); V.k = m.lk;
    return V;
  };

  // ------------------------------------------------------------------
  // Le surf : ce que le rider fait de lui-même sur une vague, la wing dans une main (ou les mains relâchées). Voir PHYSIQUE.md, section 7.
  // Réglé sur un banc de 216 lâchers : six places sur la vague, trois vitesses, trois écarts de cap, quatre façons de tenir le stick.
  // ------------------------------------------------------------------
  var RIDE = {
    // sur la face
    place: 1.75,                                             // où il se tient (radians ; 0 : la crête, π/2 : le milieu de la face) : 100°, un peu plus bas
    ligne: 0.15, dPlace: 0.45, dVit: 0.55, lent: 0.05,       // son angle avec le sens de la vague : à l'équilibre, par radian d'avance, par radian par seconde d'avance prise, et ce qu'il y ajoute à la longue
    stick: 0.7,                                              // ce que le stick à fond ajoute à cet angle (radians)
    // la vague perdue
    frein: 0.095, jambe: 0.035, perd: 0.8,                   // ce que la planche freine et ce que rendent des coups de jambes, rapportés au poids ; ce qu'un virage d'un radian coûte de vitesse (m/s)
    travers: 1.3, retour: 2.6,                               // l'angle auquel il la laisse passer, et la place, derrière elle, où il se retourne vers la suivante (radians)
    // le geste
    gain: 2.2, amorti: 0.45, carre: 0.95,                    // la carre par radian d'écart de cap, ce qu'il en retire quand la planche tourne déjà (s), et la plus grande qu'il prenne
    abat: 1.2, prise: 4,                                     // temps qu'il se donne au plus pour abattre avant de lâcher la wing, puis pour se tourner dans le sens de la vague (s)
    tangage: 5.6 * DEG, vPompe: 1.45                         // l'assiette de ses coups de jambes, entière jusqu'à cette vitesse (en vitesses de décrochage)
  };

  // Au moment où le joueur lâche la wing d'une main : y a-t-il une vague à prendre, et faut-il d'abord abattre vers elle ? (de 35 à 115° de son sens)
  FoilSim.prototype.aPrendre = function () {
    if (!(this.assist.surfK > 0) || !this.wv.length || !this.wv[0].swell || !this.tel.flying) return false;
    var V = this.surLaVague(this.p[0], this.p[2]), e = wrapPi((this.tel.heading || 0) - V.cap); this.surfE = e; this.surfCote = e > 0 ? 1 : -1;
    return V.a * V.k > 0.075 && Math.abs(e) > 35 * DEG && Math.abs(e) < 115 * DEG && this.wForceF > 100;
  };

  // Le rider est-il sur une vague à surfer ? En vol, la wing dans une main : à moins de 80° de son sens, et jusqu'à 115° dans les secondes où il la prend. Les
  // mains seulement relâchées : à moins de 75° (au travers du vent, ouvrir la wing sert à ralentir, pas à partir sur une vague). Renvoie de 0 (non) à 1 : une
  // houle trop plate pour porter un foil ne l'occupe presque pas (pente de la face sous 5 %), une vraie face, tout à fait (10 %). Met à jour this.vg,
  // l'écart de cap surfE, et le côté où il coupe la vague : celui où il va déjà.
  FoilSim.prototype.champSurf = function (foil, psi, Vh) {
    if ((this.flag < 0.5 && this.mainsT < 0.8 && !(this.abatT > 0)) || foil < 0.6 || !this.wv.length || !this.wv[0].swell) { this.priseT = RIDE.prise; this.passe = false; this.ligne = 0; return 0; }
    var V = this.surLaVague(this.p[0], this.p[2]), e = wrapPi(psi - V.cap); this.surfE = e;
    if (Math.abs(e) > (this.passe || (this.priseT > 0 && (this.flag > 0.5 || this.abatT > 0)) ? 115 : (this.flag > 0.5 || this.surfN > 0 ? 80 : 75)) * DEG || Vh < 0.45 * V.c) { this.passe = false; return 0; }
    if (Math.abs(e) > 0.12) this.surfCote = e > 0 ? 1 : -1;
    return smooth01((V.a * V.k - 0.05) / 0.05);
  };

  // La vague va-t-elle le laisser derrière ? Sur le haut de la face, sur la crête et sur le dos, elle pousse moins que la planche ne freine : il n'y tient que
  // par l'avance qu'il a. ph : sa place, d : la vitesse à laquelle elle change (rad/s), s : la pente de la vague au niveau du foil. Il passera
  // devant si son élan (d²/2) vaut plus que ce qu'il perdra jusqu'à la place phe, où la vague le porte. (Mêmes équations que pour un pendule.)
  function perdue(ph, d, s, om2) {
    var D = RIDE.frein - RIDE.jambe, phe = s > D ? Math.asin(D / s) : Math.PI / 2;
    if (ph > phe) return false;
    return (d > 0 ? 0.5 * d * d : 0) < om2 * (D * (phe - ph) + s * (Math.cos(phe) - Math.cos(ph)));
  }

  // La route qu'il prend. Sur la face, il descend la vague dans son sens quand il traîne vers la crête, et coupe en travers quand il file vers le creux, ce
  // qui le ralentit dans le sens de la vague sans rien lui faire perdre de sa vitesse : il se tient là où elle pousse le plus. S'il l'a perdue, rester dans
  // son sens, ce serait remonter une pente : il la laisse filer en travers, et se retourne à temps vers la suivante. Rend la carre (−1 à 1). pl : celle que
  // demande le joueur ; en : la valeur de champSurf.
  FoilSim.prototype.tenirLaVague = function (dt, psi, psiDot, Vh, pl, en) {
    var A = this.assist, V = this.vg, dv = V.k * (Vh * Math.cos(this.surfE) - V.c), av = wrapPi(V.ph - RIDE.place), g, cap, d, fort, lim, r;
    this.priseT = Math.max(0, this.priseT - dt);
    if (this.passe) { if (V.ph > 1 ? V.ph < RIDE.retour : V.ph < -RIDE.retour) { this.passe = false; this.priseT = RIDE.prise; } }
    else if (this.abatT <= 0 && V.ph > 0.3 - RIDE.retour && V.ph < 0.95) {
      // (s'il est encore en travers, on compte d'abord le temps de tourner dans son sens, à un radian par seconde, et ce qu'il y perd)
      var e = Math.abs(this.surfE), mc = e > 0.05 ? Math.sin(e) / e : 1;
      if (perdue(V.ph + V.k * (Vh * mc - V.c) * e, V.k * (Vh - RIDE.perd * e - V.c), 0.9 * V.a * V.k, G * V.k)) {
        this.passe = true; this.passeCote = this.surfCote;
        // quand le vent souffle en travers de la vague, il ne la laisse passer que du côté où le vent l'emmène : de l'autre, il serait face au vent
        var am = wrapPi(V.cap - this.env.windDir - Math.PI); if (Math.abs(am) > 0.35) this.passeCote = am > 0 ? -1 : 1;
      }
    }
    if (Math.abs(av) < 1.2) this.ligne = clamp(this.ligne + RIDE.lent * av * dt, 0, 0.8);
    g = this.passe ? RIDE.travers : clamp(RIDE.ligne + this.ligne + RIDE.dPlace * av + RIDE.dVit * dv, 0, 0.95);
    // le stick du joueur choisit la ligne : il écarte la planche de celle du rider, d'autant plus qu'il est poussé loin ; lâché, elle y revient
    cap = V.cap + clamp((this.passe ? this.passeCote : this.surfCote) * g + RIDE.stick * (this.passe ? 0.4 : 1) * pl, -1.35, 1.35);
    // la wing encore à deux mains, il ne passe pas le vent arrière : elle se retrouverait du mauvais côté
    if (this.flag < 0.5) { var vAr = this.env.windDir + Math.PI, bord = wrapPi(psi - vAr) < 0 ? -1 : 1; if (wrapPi(cap - vAr) * bord < 0.08) cap = vAr + 0.08 * bord; }
    d = wrapPi(cap - psi); fort = Math.abs(d) > 0.3; lim = fort ? RIDE.carre : 0.6;
    if (Math.abs(this.surfE) < 0.3 && !this.passe) this.priseT = 0;
    r = clamp((fort ? RIDE.gain : 1.5) * d - RIDE.amorti * psiDot, -lim, lim);
    // stick à fond et tenu : le joueur quitte la vague, et sa carre redevient celle du vol ordinaire
    this.quitT = Math.abs(pl) > 0.9 ? this.quitT + dt : 0;
    en *= A.surfK * (1 - smooth01((this.quitT - 1.2) / 0.4));
    return clamp(pl * (1 - en) + r * en, -1, 1);
  };

  // Coups de jambes pour rester avec la vague. Quand elle va le laisser derrière, quand elle le double sur la face, ou quand il attend la suivante dans le creux,
  // elle ne pousse pas assez et la planche ralentit. Un rider qui surfe pompe alors deux ou trois fois, sans y penser. Rend la flexion des
  // jambes (0 à 1) et règle pompTg, l'assiette que ses pieds donnent en même temps : la planche se cabre quand elle monte et pique quand elle redescend (en physique
  // avancée, les jambes seules ne prolongent presque pas le vol). C'est le pumping du joueur, avec les mêmes forces et le même rendement ; il s'arrête quand la vague porte, quand
  // le souffle manque (surfP secondes), quand la planche est trop gîtée, ou quand le joueur appuie sur le pied avant pour descendre.
  FoilSim.prototype.coupsDeJambes = function (dt, u) {
    var A = this.assist, V = this.vg, veut = false, Vh, vs, c;
    this.pompTg = 0;
    if (A.surfP > 0 && this.surfN > 0.6 && (this.flag > 0.9 || this.mainsT > 0.8) && this.souffle > 0 && !(u.crouch > 0.05) && !(u.lean > 0.7) && Math.abs(this.surfE) < 1.9 && Math.abs(this.tel.roll || 0) < 24 * DEG) {
      Vh = Math.sqrt(this.v[0] * this.v[0] + this.v[2] * this.v[2]); vs = Vh * Math.cos(this.surfE);
      veut = this.passe || (V.ph < 0.9 ? vs < (1 + 0.14 * (1 - Math.max(0, V.ph) / 0.9)) * V.c : V.ph > 2.7 ? Vh < 1.45 * this.geo.vStall : vs < 0.9 * V.c && Vh < 1.9 * this.geo.vStall);
    }
    if (!veut && this.pompe <= 0) { this.souffle = Math.min(A.surfP, this.souffle + 0.5 * dt); return 0; }
    this.pompe += 1.7 * dt; this.souffle -= dt; c = 2 * Math.PI * this.pompe;
    if (this.model === 'avance') {      // (l'assiette compte comme le carré de la vitesse : plus on va vite, moins le pied a besoin de bouger)
      Vh = Math.sqrt(this.v[0] * this.v[0] + this.v[2] * this.v[2]); vs = RIDE.vPompe * this.geo.vStall / Math.max(Vh, 1);
      this.pompTg = -RIDE.tangage * Math.min(1, vs * vs) * Math.sin(c + 4.28);
    }
    if (this.pompe >= 1) this.pompe = 0;
    return 0.5 - 0.5 * Math.cos(c);
  };

  // rayon d'un obstacle dans la direction (dx, dz)
  function obstacleR(o, dx, dz) {
    if (!o.lobes) return o.r;
    var a = Math.atan2(dz, dx), k = 1, i;
    for (i = 0; i < o.lobes.length; i++) k += o.lobes[i][1] * Math.sin(o.lobes[i][0] * a + o.lobes[i][2]);
    return o.r * k;
  }

  // Écarte un point des obstacles du plan d'eau (retour sur la planche après un échouage)
  FoilSim.prototype.clearOf = function (x, z) {
    var ob = this.obstacles, i, o, dx, dz, d, pass, moved;
    for (pass = 0; pass < 4; pass++) {
      moved = false;
      for (i = 0; i < ob.length; i++) {
        o = ob[i]; dx = x - o.x; dz = z - o.z; d = Math.sqrt(dx * dx + dz * dz);
        if (d < 0.01) { dx = 1; dz = 0; d = 1; }
        var ro = obstacleR(o, dx, dz);
        if (d < ro + 12) { x = o.x + dx / d * (ro + 14); z = o.z + dz / d * (ro + 14); moved = true; }
      }
      if (!moved) break;
    }
    return this.lieu ? this.lieu.eauLibre(x, z, this.env.windDir) : [x, z];
  };
  // Le point (x, z) est-il dans un obstacle, à moins de m mètres de son bord ? Renvoie l'obstacle, ou null.
  FoilSim.prototype.dansObstacle = function (x, z, m) {
    var ob = this.obstacles, i, o, dx, dz, r;
    for (i = 0; i < ob.length; i++) {
      o = ob[i]; dx = x - o.x; dz = z - o.z; r = (o.rm || o.r) + m;
      if (dx * dx + dz * dz > r * r) continue;
      r = obstacleR(o, dx, dz) + m; if (dx * dx + dz * dz < r * r) return o;
    }
    return null;
  };

  // état de l'eau en un point (pour les tests et le rendu) : élévation et vitesse de l'eau
  FoilSim.prototype.waterAt = function (x, z, y) {
    this.ici(x, z); this.wave(x, z, y === undefined ? 0 : y);
    return { eta: _eta, ux: _ux, uy: _uy, uz: _uz };
  };

  // --- vent : rafales advectées vers l'aval ; renvoie le facteur de rafale, pose _wx/_wz
  FoilSim.prototype.windAt = function (x, z) {
    var e = this.env, d = e.windDir, W0 = e.windSpeed, t = this.t;
    var dx = -Math.sin(d), dz = Math.cos(d);          // direction où va l'air
    var cx = Math.cos(d), cz = Math.sin(d);           // travers au vent
    var uu = x * dx + z * dz - 0.6 * W0 * t, cc = x * cx + z * cz;
    var n = 0.55 * Math.sin(0.021 * uu + 1.3) * Math.cos(0.013 * cc + 0.7)
          + 0.30 * Math.sin(0.047 * uu + 0.011 * cc + 2.1)
          + 0.15 * Math.sin(0.110 * uu - 0.050 * cc + 4.0);
    var sh = e.shift * (0.6 * Math.sin(0.009 * uu + 0.017 * cc + 0.4) + 0.4 * Math.sin(0.031 * uu - 0.020 * cc + 1.9));
    var L = this.lieu, fv = L ? L.vent(x, z) : 1;      // à l'abri d'une terre, moins de vent, et plus irrégulier
    var sp = W0 * fv * (1 + e.gust * n * (1 + 1.6 * (1 - fv)));
    var dd = d + sh;
    this._wx = -sp * Math.sin(dd); this._wz = sp * Math.cos(dd); this._ws = sp; this._wd = dd;
    // la simulation se fait dans le repère de l'eau : un courant s'ajoute au vent que l'on sent
    if (L && L.courant) { this._wx -= L.courant[0]; this._wz -= L.courant[1]; this._ws = Math.sqrt(this._wx * this._wx + this._wz * this._wz); this._wd = Math.atan2(-this._wx, this._wz); }
    return n;
  };

  function quatFromYPR(psi, theta, phi) {
    // R = Ry(pi/2 - psi) · Rz(theta) · Rx(phi)
    var xi = Math.PI / 2 - psi;
    var cy = Math.cos(xi / 2), sy = Math.sin(xi / 2);
    var cz = Math.cos(theta / 2), sz = Math.sin(theta / 2);
    var cx = Math.cos(phi / 2), sx = Math.sin(phi / 2);
    var aw = cy * cz, ax = sy * sz, ay = sy * cz, az = cy * sz;
    return [aw * cx - ax * sx, aw * sx + ax * cx, ay * cx + az * sx, az * cx - ay * sx];
  }

  // o.posture : 'stand' (défaut), 'kneel' (à genoux sur la planche), 'swim' (dans l'eau, à côté de la planche)
  FoilSim.prototype.reset = function (o) {
    o = o || {};
    var geo = this.geo, env = this.env;
    this.buildSea();
    var side = o.side === -1 ? -1 : 1;           // +1 : vent venant de bâbord (wing à tribord)
    var twa = (o.twa !== undefined ? o.twa : 90) * DEG;
    var psi = o.heading !== undefined ? o.heading : wrapPi(env.windDir + side * twa);
    var flying = o.mode === 'flying';
    var posture = flying ? 'stand' : (o.posture || 'stand');
    var V = flying ? (o.speed || 7.0) : 0;
    this.q = quatFromYPR(psi, 0, 0);
    this.w = [0, 0, 0];
    var clr = this.clearOf(o.x || 0, o.z || 0), Ox = clr[0], Oz = clr[1], e0 = this.eta(Ox, Oz);
    var Oy = flying ? e0 + geo.T + (o.height !== undefined ? o.height : 0.45)
                    : (posture === 'swim' ? e0 + geo.T - 0.015 : e0 + 0.012);
    this.posture = posture;
    this.kn = posture === 'stand' ? 0 : 1; this.knT = this.kn;
    this.mountT = 0; this.swimT = 0; this.standT = 0; this.moveT = 0; this._actHeld = false; this._wantMount = false;
    this.cx = -0.15; this.cz = 0; this.czVel = 0;
    this.s = geo.sMax; this.sVel = 0;
    var cy = this.kn > 0.5 ? geo.cyKneel : geo.cy0;
    this.cyPrev = cy;
    this.p = [Ox + Math.sin(psi) * this.cx, Oy + cy, Oz - Math.cos(psi) * this.cx];
    this.v = [V * Math.sin(psi), 0, -V * Math.cos(psi)];
    this.sigma = side;                            // côté de la wing : +1 tribord, -1 bâbord
    if (o.stance) this.stance = o.stance;
    if (o.heelside !== false && !o.keepStance) this.stance = this.sigma;   // départ heelside
    this.sheet = flying ? 0.5 : 0; this.sheetRate = 0; this.dynB = 0;
    this.eps = 45 * DEG; this.fa = 0;
    this.flipT = 0; this.flipDur = 0.7; this.feetT = 0; this.feetDur = 0.9;
    this._flipHeld = false; this._feetHeld = false;
    this.thetaI = 0; this.butee = 0; this.phiI = 0; this.phiFF = 0; this.kHeel = 0.5; this.betaDes = 0; this.betaI = 0;
    this.flag = 0; this.flagWant = false;          // wing à une main : avancement du geste (0 à 1), et ce que le joueur demande
    this.surfE = 0; this.surfCote = side; this.surfN = 0; this.mainsT = 0; this.pompe = 0; this.pompTg = 0; this.priseT = 0; this.abatT = 0; this.passe = false; this.passeCote = side; this.ligne = 0; this.quitT = 0; this.souffle = this.assist.surfP; this.pentF = 0; this.thetaS = 0; this.thetaW = 0; this.wavePw = 0;              // pente de la houle accompagnée par le rider ; puissance reçue de la vague (lissée)
    this.eqLf = 0.8 * geo.M * G; this.eqXf = 0;                          // charge du foil et incidence « gîte × dérive », telles que le rider les ressent (lissées)
    if (flying) this.eqCurve();
    this.thetaEq = flying ? eqPitch(geo, V, this.eqLf, 0) * this.assist.eqK : 0;     // assiette d'équilibre tenue par le rider
    this.xff = 0; this.xcp = 0; this.xcpS = 0; this.leanBack = 0; this.tauX0f = 0; this.ankle = 0;
    this.downwash = 0;
    this.foilFrac = flying ? 1 : 0;
    this.flying = flying;
    this.crashed = null; this.crashT = 0;
    this.imbT = 0; this.backT = 0; this.wrongT = 0; this.wForce = 0; this.wForceF = 0; this.sheetCap = 1; this.gripCap = 1; this.gripPrev = 1;
    this.betaPrev = 0; this.betaDot = 0; this.breachT = 9; this.nDry = 0; this.onHull = !flying;
    this.hPrev = null; this.hRate = 0;
    this.touchT = 0; this.airT = flying ? 1 : 0;
    this.lastTackSide = side;
    this.resetFoilState();
    this.tel = {};
    this.updateTelemetryOnly();
  };

  FoilSim.prototype.crash = function (reason) {
    if (this.crashed) return;
    this.crashed = reason; this.crashT = 0;
    this.events.push({ type: 'crash', reason: reason, t: this.t });
  };

  // bord (côté du vent) sur lequel on naviguait
  FoilSim.prototype.currentSide = function () {
    var tw = wrapPi(this.env.windDir - (this.tel.heading || 0));
    if (Math.abs(tw) > 5 * DEG && Math.abs(tw) < 175 * DEG) return tw < 0 ? 1 : -1;
    return this.sigma;
  };

  // Retour sur la planche après une chute ou sur demande : même endroit, travers au vent, à l'arrêt.
  // posture : 'stand' (rapide), 'kneel' (à genoux) ou 'swim' (dans l'eau : il faudra remonter)
  FoilSim.prototype.respawn = function (posture) {
    var O = this.tel.O || [0, 0, 0];
    this.reset({ x: O[0], z: O[2], side: this.currentSide(), keepStance: false, posture: posture || (this.fullStart ? 'kneel' : 'stand') });
    this.events.push({ type: 'respawn', t: this.t, posture: this.posture });
  };

  // ------------------------------------------------------------------
  // Dans l'eau à côté de la planche : on dérive sous le vent, on remonte à la demande
  //   - dérive : 4 % de la vitesse du vent (la wing posée sur l'eau lui donne prise), soit 0,7 nœud par 18 nœuds ;
  //   - il faut d'abord rejoindre la planche et récupérer la wing (swimMin), puis se hisser (mountDur) ;
  //     un appui sur le bouton pendant l'attente est retenu : la remontée commence dès que possible.
  // ------------------------------------------------------------------
  FoilSim.prototype.swimStep = function (dt, u) {
    var S = this, e = S.env, geo = S.geo, A = S.assist;
    S.swimT += dt;
    var kd = 0.04 * e.windSpeed, dx = -Math.sin(e.windDir) * kd, dz = Math.cos(e.windDir) * kd;      // dérive sous le vent
    if (S.lieu && S.lieu.courant) { dx += S.lieu.courant[0]; dz += S.lieu.courant[1]; }
    // On ne traverse ni une île, ni une jetée, ni un rivage (jusqu'à la 5.1, on dérivait au travers) : on longe l'obstacle, et
    // l'on s'arrête là où l'on a pied.
    var X = S.p[0] + dx * dt, Zs = S.p[2] + dz * dt, ob = S.dansObstacle(X, Zs, 1.5);
    if (ob) { var ox = X - ob.x, oz = Zs - ob.z, od = Math.sqrt(ox * ox + oz * oz) || 1, pn = (dx * ox + dz * oz) / od;
      if (pn < 0) { dx -= pn * ox / od; dz -= pn * oz / od; }      // ne garder que le glissement le long du bord
      X = S.p[0] + dx * dt; Zs = S.p[2] + dz * dt;
      if (S.dansObstacle(X, Zs, 1.4)) { dx = 0; dz = 0; X = S.p[0]; Zs = S.p[2]; } }      // coincé entre deux obstacles (la jetée et l'île) : on y reste
    if (S.lieu && S.lieu.prof(X, Zs) < 1.15 && S.lieu.prof(X, Zs) < S.lieu.prof(S.p[0], S.p[2])) { dx = 0; dz = 0; X = S.p[0]; Zs = S.p[2]; }
    S.p[0] = X; S.p[2] = Zs; S.v[0] = dx; S.v[1] = 0; S.v[2] = dz;
    var O = S.tel.O || [S.p[0], 0, S.p[2]];
    if ((u.action && !S._actHeld) || A.autoFeet) S._wantMount = true;
    S._actHeld = !!u.action;
    if (S._wantMount && S.swimT >= A.swimMin && S.mountT <= 0) { S._wantMount = false; S.mountT = A.mountDur; S.events.push({ type: 'mounting', t: S.t }); }
    if (S.mountT > 0) {
      S.mountT -= dt;
      if (S.mountT <= 0) {
        S.reset({ x: O[0], z: O[2], side: S.sigma, keepStance: false, posture: 'kneel' });
        S.events.push({ type: 'mounted', t: S.t });
        return;
      }
    }
    // la planche flotte, vide, sur la houle
    var cx = S.cx, psi = S.tel.heading || 0;
    var Ox = S.p[0] - Math.sin(psi) * cx, Oz = S.p[2] + Math.cos(psi) * cx;
    S.p[1] = S.eta(Ox, Oz) + geo.T - 0.015 + geo.cyKneel;
    S.updateTelemetryOnly();
  };

  // ------------------------------------------------------------------
  // Modèle avancé : efforts hydrodynamiques du foil (aile avant, stabilisateur, mât). Voir PHYSIQUE.md, § 13.
  //   - aile avant : ligne portante à 10 tranches ; les tourbillons de sillage ont leur image au-dessus de la surface
  //     (effet « biplan » : portance réduite et traînée induite accrue près de la surface), plus une correction de
  //     Froude fini (vagues) ; le facteur local (1 + 16ζ²)/(2 + 16ζ²) reste appliqué à chaque profil ;
  //   - portance instationnaire : la circulation suit la vitesse normale au 3/4 de corde avec le retard de Wagner ;
  //   - masse d'eau entraînée : force opposée à l'accélération normale de chaque élément (aile, stabilisateur, mât) ;
  //   - stabilisateur : il voit la déflexion de l'aile avec le retard du sillage (distance / vitesse) ;
  //   - ventilation : la poche gagne plus loin en envergure, le seuil de déclenchement fluctue avec la surface.
  // Entrée : S.K (orientation, position et vitesse de O, vitesse angulaire). Sortie : S.HF (force et moment en O, monde).
  // ------------------------------------------------------------------
  FoilSim.prototype.hydroAdv = function (dt) {
    var S = this, geo = S.geo, AD = geo.adv, K = S.K, HF = S.HF;
    var r00 = K[0], r01 = K[1], r02 = K[2], r10 = K[3], r11 = K[4], r12 = K[5], r20 = K[6], r21 = K[7], r22 = K[8];
    var Ox = K[9], Oy = K[10], Oz = K[11], vOx = K[12], vOy = K[13], vOz = K[14];
    var wwx = K[15], wwy = K[16], wwz = K[17], wx = K[18], wy = K[19], wz = K[20];
    var strips = geo.strips, ns = strips.length, Nw = AD.N, n1 = Nw + 1, i, j, sp, r, e, nn;
    var Fx = 0, Fy = 0, Fz = 0, Tx = 0, Ty = 0, Tz = 0, clS = 0, stall = 0, breach = 0, liftN = 0, mastSub = 0, mastY = 0;
    var rwx, rwy, rwz, px, py, pz, depth, vx, vy, vz, kf, acl, vd, vh, e16, bx, by, bz, ve, vn, hc, dvn, vm, araw;
    var U, U2, wn, Ue, qS, qD, cdx, me, mn, fe, fn, fbx, fby, fbz, fwx, fwy, fwz, al;

    // état de la surface (rides, gouttes, clapot non résolu) : bruit corrélé de variance unité (Ornstein-Uhlenbeck).
    // Il déplace de quelques centimètres la surface vue par la ventilation, et module la profondeur d'aspiration.
    S.vNoise += -S.vNoise * dt / geo.ventTau + Math.sqrt(2 * dt / geo.ventTau) * S.gauss();
    var vfac = clamp(1 + (geo.ventSig + 1.5 * S.env.chop) * S.vNoise, 0.25, 2.5);
    var vOff = (geo.ventRip + 0.25 * S.env.chop) * clamp(S.vNoise, -2.5, 2.5), dv;

    // ---------- passe 1 : immersion, ventilation, vitesses de chaque élément ----------
    var sVx = 0, sVy = 0, sVz = 0;
    for (i = 0; i < ns; i++) {
      sp = strips[i]; r = sp.r;
      rwx = r00 * r[0] + r01 * r[1] + r02 * r[2];
      rwy = r10 * r[0] + r11 * r[1] + r12 * r[2];
      rwz = r20 * r[0] + r21 * r[1] + r22 * r[2];
      px = Ox + rwx; py = Oy + rwy; pz = Oz + rwz;
      S.wave(px, pz, py);
      depth = _eta - py;
      if (sp.kind === 2) {
        kf = clamp(0.5 + depth / (sp.len * Math.max(0.3, r11)), 0, 1);
        sp.wet = kf; mastSub += kf * sp.len;
      } else {
        acl = Math.abs(sp.cl || 0);
        vd = sp.c * geo.ventC * smooth01((acl - geo.ventA) / geo.ventB) * (sp.kind === 0 ? vfac : 1);
        if (sp.kind === 0 && ((i > 0 && strips[i - 1].wet < 0.5) || (i < Nw - 1 && strips[i + 1].wet < 0.5))) {
          var vnb = geo.ventN * (sp.lp || 0);
          if (vnb > vd) vd = vnb;
        }
        vh = sp.c * geo.ventH * smooth01((acl - 0.3) / 0.5) * (1 + 0.5 * S.nDry * 6 / Nw);
        dv = sp.kind === 0 ? depth - vOff : depth;             // profondeur vue par la ventilation (aile avant)
        if (dv <= 0) sp.wet += (0 - sp.wet) * expK(dt, 0.02);
        else if (dv < vd && sp.kind === 0) sp.wet += (0 - sp.wet) * expK(dt, geo.ventT);
        else if (dv > Math.max(0.25 * sp.c, vd * 1.3, vh)) sp.wet += (1 - sp.wet) * expK(dt, S.breachT < 1.2 ? 0.50 : 0.10);
        if (depth > 0) { e16 = 16 * (depth / sp.c) * (depth / sp.c); kf = sp.wet * (1 + e16) / (2 + e16); }
        else kf = 0;
      }
      if (sp.kind === 0 && sp.wet < 0.5) breach++;
      vx = vOx + (wwy * rwz - wwz * rwy) - _ux; vy = vOy + (wwz * rwx - wwx * rwz) - _uy; vz = vOz + (wwx * rwy - wwy * rwx) - _uz;
      bx = r00 * vx + r10 * vy + r20 * vz; by = r01 * vx + r11 * vy + r21 * vz; bz = r02 * vx + r12 * vy + r22 * vz;
      e = sp.e; nn = sp.n;
      ve = bx * e[0] + by * e[1] + bz * e[2]; vn = bx * nn[0] + by * nn[1] + bz * nn[2];
      // la rotation de la planche change la vitesse normale le long de la corde : on la prend au 3/4 de corde
      // pour la portance (théorie des profils minces), à mi-corde pour la masse ajoutée
      hc = 0.5 * sp.c;
      dvn = -hc * ((wy * e[2] - wz * e[1]) * nn[0] + (wz * e[0] - wx * e[2]) * nn[1] + (wx * e[1] - wy * e[0]) * nn[2]);
      vm = vn + 0.5 * dvn;
      if (sp.ma) {
        if (sp.vmP === null || sp.vmP === undefined) { sp.vmP = vm; sp.af = 0; }
        araw = clamp((vm - sp.vmP) / dt, -80, 80);
        sp.vmP = vm;
        sp.af += (araw - sp.af) * expK(dt, 0.006);
      }
      sp.ve = ve; sp.vn0 = vn; sp.vq = vn + dvn; sp.dp = depth; sp.kf = kf; sp.rx = rwx; sp.ry = rwy; sp.rz = rwz;
      if (sp.kind === 0) { sVx += vx; sVy += vy; sVz += vz; }
    }

    // ---------- passe 2 : aile avant, ligne portante avec images ----------
    var A = AD.A, A0 = AD.A0, gam = AD.gam, zc = AD.zc, ze = AD.ze, dzs = AD.dz, de = AD.de, g = AD.g, Mx = AD.M, rhs = AD.rhs;
    var pol = strips[0].pol, N2 = Nw * Nw;
    var Vm = Math.sqrt(sVx * sVx + sVy * sVy + sVz * sVz) / Nw;
    var bImm = 0, hSum = 0, hW = 0, wgt;
    for (i = 0; i < N2; i++) A[i] = A0[i];
    for (i = 0; i < Nw; i++) {
      sp = strips[i];
      if (sp.dp > 0) { bImm += dzs[i]; wgt = dzs[i] * (Math.abs(gam[i]) + 1e-4); hSum += sp.dp * wgt; hW += wgt; }
    }
    AD.delta = 0;
    if (Vm > 0.6 && bImm > 0) {
      // direction aval de l'image d'un tourbillon de sillage : celle de l'écoulement, composante verticale inversée
      var dxw = -sVx / (Nw * Vm), dyw = sVy / (Nw * Vm), dzw = -sVz / (Nw * Vm);
      var tx = r02, ty = r12, tz = r22, nx = r01, ny = r11, nz = r21, eps2 = AD.eps2;
      var ia, dd, dl, Dx, Dy, Dz, aa, qx, qy, qz, r2, Dm, cxp, cyp, czp;
      // immersion des bords de tranche (interpolée le long de l'envergure, bornée à la surface)
      for (j = 0; j <= Nw; j++) {
        ia = j === 0 ? 0 : (j === Nw ? Nw - 2 : j - 1);
        dd = strips[ia].dp + (strips[ia + 1].dp - strips[ia].dp) * (ze[j] - zc[ia]) / (zc[ia + 1] - zc[ia]);
        de[j] = dd > 0 ? dd : 0;
      }
      // vitesse induite en zc[i], normale à l'aile, par l'image du tourbillon de sillage issu du bord j
      // (demi-droite de Biot-Savart ; l'image est symétrique du tourbillon par rapport à la surface, de même sens)
      for (i = 0; i < Nw; i++) {
        for (j = 0; j <= Nw; j++) {
          dl = zc[i] - ze[j];
          Dx = dl * tx; Dy = dl * ty - 2 * de[j]; Dz = dl * tz;
          aa = Dx * dxw + Dy * dyw + Dz * dzw;
          qx = Dx - aa * dxw; qy = Dy - aa * dyw; qz = Dz - aa * dzw;
          r2 = qx * qx + qy * qy + qz * qz + eps2;
          Dm = Math.sqrt(Dx * Dx + Dy * Dy + Dz * Dz) + 1e-9;
          cxp = dyw * qz - dzw * qy; cyp = dzw * qx - dxw * qz; czp = dxw * qy - dyw * qx;
          g[i * n1 + j] = -(1 + aa / Dm) * (cxp * nx + cyp * ny + czp * nz) / (4 * Math.PI * r2);
        }
        for (j = 0; j < Nw; j++) A[i * Nw + j] += g[i * n1 + j + 1] - g[i * n1 + j];
      }
      // correction de Froude fini : incidence induite uniforme δ·(incidence induite d'une aile elliptique de même portance)
      var dlt = fsDelta((hW > 0 ? hSum / hW : 0) / bImm, G * bImm / (Vm * Vm));
      var kw = 2 * dlt / (Math.PI * bImm * bImm);
      for (i = 0; i < Nw; i++) for (j = 0; j < Nw; j++) A[i * Nw + j] += kw * dzs[j];
      AD.delta = dlt;
    }
    // circulation de chaque tranche : Γ_i = ½·c·k·U·Cz(α_i), α_i = incidence effective moins l'incidence induite Σ A_ij·Γ_j / U.
    // Un pas de Newton par pas de temps (exact tant que la polaire est linéaire).
    var w0, Gi, sl, gs;
    for (i = 0; i < Nw; i++) {
      sp = strips[i];
      ve = sp.ve; U = Math.sqrt(ve * ve + sp.vq * sp.vq);
      if (sp.dp <= 0 || ve < 0.3) sp.wq = null;                // hors de l'eau ou à l'arrêt : pas de mémoire du sillage
      sp.wE = wagner(sp, -sp.vq, U, dt);
      sp.U = U;
      w0 = 0; for (j = 0; j < Nw; j++) w0 += A[i * Nw + j] * gam[j];
      Gi = (sp.dp > 0 && ve > 0.3) ? 0.5 * sp.c * sp.kf * U : 0;
      polar(Math.atan2(sp.wE - w0, ve), pol);
      sl = pol.a * (1 - _st) + 0.05 * pol.a;
      gs = Gi * sl / (U > 0.3 ? U : 0.3);
      for (j = 0; j < Nw; j++) Mx[i * Nw + j] = gs * A[i * Nw + j];
      Mx[i * Nw + i] += 1;
      rhs[i] = Gi * _cl + gs * w0;
    }
    solveLin(Mx, rhs, Nw);
    for (i = 0; i < Nw; i++) gam[i] = rhs[i];

    var gsum = 0, wsum = 0, wrsum = 0, wi, wr;
    for (i = 0; i < Nw; i++) {
      sp = strips[i];
      wi = 0; wr = 0;
      for (j = 0; j < Nw; j++) { wi += A[i * Nw + j] * gam[j]; wr += A0[i * Nw + j] * gam[j]; }
      ve = sp.ve; U = sp.U; wn = sp.wE - wi;                   // vitesse normale effective (venant du dessous si wn > 0)
      polar(Math.atan2(wn, ve), pol);
      sp.cl = _cl;
      sp.lp = 0.5 * U * U * Math.abs(_cl) / G;                 // dépression d'extrados, en mètres d'eau
      if (sp.dp <= 0 || ve < 0.3) continue;
      Ue = Math.sqrt(ve * ve + wn * wn);
      qS = 0.5 * RHO_W * U * U * sp.S * sp.kf;
      me = ve / Ue; mn = -wn / Ue;
      cdx = (sp.wet - sp.kf) * pol.cd0 + (1 - sp.wet) * geo.ventCd;
      qD = 0.5 * RHO_W * U * U * sp.S * cdx;
      fe = qS * (-_cl * mn - _cd * me) - qD * me; fn = qS * (_cl * me - _cd * mn) - qD * mn;
      fn -= sp.ma * sp.wet * sp.af;                            // masse d'eau entraînée
      e = sp.e; nn = sp.n;
      fbx = fe * e[0] + fn * nn[0]; fby = fe * e[1] + fn * nn[1]; fbz = fe * e[2] + fn * nn[2];
      fwx = r00 * fbx + r01 * fby + r02 * fbz; fwy = r10 * fbx + r11 * fby + r12 * fbz; fwz = r20 * fbx + r21 * fby + r22 * fbz;
      Fx += fwx; Fy += fwy; Fz += fwz;
      Tx += sp.ry * fwz - sp.rz * fwy; Ty += sp.rz * fwx - sp.rx * fwz; Tz += sp.rx * fwy - sp.ry * fwx;
      clS += _cl * sp.S * sp.kf; if (_st > stall && U > 1.5) stall = _st; liftN += fby;
      gsum += gam[i] * dzs[i]; wsum += gam[i] * dzs[i] * wi / U; wrsum += gam[i] * dzs[i] * wr / U;
    }
    // facteur sur la traînée induite : 1 en milieu infini, 1 + σ + δ près de la surface (pour la télémétrie et les essais)
    AD.sig = Math.abs(wrsum) > 1e-9 ? wsum / wrsum : 1;

    // déflexion vue par le stabilisateur : deux fois l'incidence induite moyenne de l'aile, avec le retard du sillage
    var epsNow = Math.abs(gsum) > 1e-6 ? clamp(2 * wsum / gsum, -0.25, 0.25) : 0;
    var DWN = S.dwBuf.length, lag = Math.min(DWN - 1, Math.round(geo.xLag / Math.max(Vm, 0.8) / dt));
    S.dwBuf[S.dwI] = epsNow;
    S.downwash += (S.dwBuf[(S.dwI - lag + DWN) % DWN] - S.downwash) * expK(dt, 0.02);
    S.dwI = (S.dwI + 1) % DWN;

    // ---------- passe 3 : stabilisateur, mât, surface verticale arrière ----------
    for (i = S.benchWingOnly ? ns : Nw; i < ns; i++) {
      sp = strips[i]; kf = sp.kf; depth = sp.dp; e = sp.e; nn = sp.n; ve = sp.ve;
      if (sp.kind === 1) {
        U2 = ve * ve + sp.vq * sp.vq;
        if (U2 < 1e-4) { sp.cl = 0; sp.lp = 0; continue; }
        U = Math.sqrt(U2);
        if (depth <= 0 || ve < 0.3) sp.wq = null;
        wn = wagner(sp, -sp.vq, U, dt);
        al = Math.atan2(wn, ve) - S.downwash;
      } else {
        U2 = ve * ve + sp.vn0 * sp.vn0;
        if (U2 < 1e-4) { sp.cl = 0; sp.lp = 0; continue; }
        U = Math.sqrt(U2);
        wn = -sp.vn0;
        al = Math.atan2(wn, ve);
      }
      polar(al, sp.pol);
      sp.cl = _cl;
      if (sp.kind === 2 ? kf < 1e-4 : depth <= 0) continue;
      Ue = Math.sqrt(ve * ve + wn * wn);
      qS = 0.5 * RHO_W * U2 * sp.S * kf;
      me = ve / Ue; mn = -wn / Ue;
      cdx = sp.kind === 2 ? 0 : (sp.wet - kf) * sp.pol.cd0 + (1 - sp.wet) * geo.ventCd;
      qD = 0.5 * RHO_W * U2 * sp.S * cdx;
      fe = qS * (-_cl * mn - _cd * me) - qD * me; fn = qS * (_cl * me - _cd * mn) - qD * mn;
      if (sp.ma) fn -= sp.ma * (sp.kind === 2 ? kf : sp.wet) * sp.af;
      fbx = fe * e[0] + fn * nn[0]; fby = fe * e[1] + fn * nn[1]; fbz = fe * e[2] + fn * nn[2];
      fwx = r00 * fbx + r01 * fby + r02 * fbz; fwy = r10 * fbx + r11 * fby + r12 * fbz; fwz = r20 * fbx + r21 * fby + r22 * fbz;
      Fx += fwx; Fy += fwy; Fz += fwz;
      if (sp.kind === 2) mastY += fwy;
      Tx += sp.ry * fwz - sp.rz * fwy; Ty += sp.rz * fwx - sp.rx * fwz; Tz += sp.rx * fwy - sp.ry * fwx;
    }
    HF[0] = Fx; HF[1] = Fy; HF[2] = Fz; HF[3] = Tx; HF[4] = Ty; HF[5] = Tz;
    HF[6] = clS; HF[7] = stall; HF[8] = breach; HF[9] = liftN; HF[10] = mastSub; HF[11] = AD.delta; HF[12] = AD.sig; HF[13] = Vm; HF[14] = mastY;
  };

  // ------------------------------------------------------------------
  // Un pas de simulation
  // ------------------------------------------------------------------
  FoilSim.prototype.step = function (dt, u) {
    var S = this, geo = S.geo, A = S.assist;
    u = u || NOCTL;
    S.t += dt;
    S.checkSea();
    S.ici(S.p[0], S.p[2]);
    if (S.crashed) {
      S.crashT += dt;
      var kd = expK(dt, 0.35);
      S.v[0] -= S.v[0] * kd; S.v[1] -= S.v[1] * kd; S.v[2] -= S.v[2] * kd;
      S.w[0] -= S.w[0] * kd; S.w[1] -= S.w[1] * kd; S.w[2] -= S.w[2] * kd;
      S.updateTelemetryOnly();
      if (S.fullStart && S.crashT > 1.5) {
        var Oc = S.tel.O;
        S.reset({ x: Oc[0], z: Oc[2], side: S.currentSide(), keepStance: false, posture: 'swim' });
        S.events.push({ type: 'swim', t: S.t });
      }
      return;
    }
    if (S.posture === 'swim') { S.swimStep(dt, u); return; }
    var M = geo.M, Wt = M * G;
    var VhPrev = S.tel.speed || 0;

    // ---------- 1. Le rider : posture, mains, jambes, position de la wing ----------
    // bouton d'action : se lever quand on est à genoux, se remettre à genoux quand on est debout sur l'eau
    if (u.action && !S._actHeld) {
      if (S.knT === 1 && S.kn > 0.95) { S.knT = 0; S.events.push({ type: 'standup', t: S.t, speed: VhPrev }); }
      else if (S.knT === 0 && S.kn < 0.05 && !S.flying && VhPrev < 4) { S.knT = 1; S.events.push({ type: 'kneel', t: S.t }); }
    }
    S._actHeld = !!u.action;
    if (S.knT === 1 && S.kn > 0.95 && VhPrev > 1.3) S.moveT += dt; else S.moveT = 0;
    if (A.autoFeet && S.moveT > 0.7) { S.knT = 0; S.events.push({ type: 'standup', t: S.t, speed: VhPrev }); S.moveT = 0; }
    if (S.kn !== S.knT) {
      S.kn = S.knT < S.kn ? Math.max(S.knT, S.kn - dt / 1.3) : Math.min(S.knT, S.kn + dt / 0.9);
    }
    var ks = smooth01(S.kn);                       // 1 = à genoux, 0 = debout
    S.posture = S.kn > 0.5 ? 'kneel' : 'stand';

    // Wing à une main (u.flag) : le rider lâche la poignée arrière et tient la wing par la poignée du bord d'attaque.
    // Elle se met dans le lit du vent apparent, comme un drapeau : plus de portance, il ne reste que sa traînée, et plus
    // de « mauvais côté ». On la lâche en un tiers de seconde, on la reprend en un peu plus. Pas à genoux.
    // En la reprenant, le rider la prend du côté où le vent la porte : après un surf, ce n'est pas toujours celui du départ.
    var wantFlag = !!u.flag && ks < 0.5;
    if (wantFlag !== S.flagWant) {
      S.flagWant = wantFlag;
      var chg = !wantFlag && S.flag > 0.5 && S.flipT <= 0 && !!S.tel.windSide && S.tel.aws > 2 && S.tel.windSide !== S.sigma;
      if (chg) S.sigma = S.tel.windSide;
      S.abatT = wantFlag && S.flag < 0.01 && S.aPrendre() ? RIDE.abat : 0;
      S.events.push({ type: wantFlag ? 'flag' : 'unflag', t: S.t, side: S.sigma, change: chg, abat: S.abatT > 0 });
    }
    // Lancé en travers d'une vague, un rider ne lâche pas la wing d'abord : il abat, wing encore fermée, et ne la lâche qu'une fois tourné dans le sens de la
    // vague. La traction qu'elle donne pendant ce virage est ce qui le met devant la crête.
    if (S.abatT > 0) { S.abatT -= dt; if (!wantFlag || Math.abs(S.surfE) < 0.5 || Math.abs(S.tel.twa || 0) > 168 * DEG || S.wForceF < 60) S.abatT = 0; }
    S.flag = wantFlag && S.abatT <= 0 ? Math.min(1, S.flag + dt / 0.35) : Math.max(0, S.flag - dt / 0.45);
    var fl = smooth01(S.flag);

    var heelside = (S.sigma === S.stance);
    var sheetCmd = clamp(u.sheet || 0, 0, 1) * (1 - fl);
    if (!heelside) sheetCmd = Math.min(sheetCmd, 0.9);
    if (ks > 0) sheetCmd = Math.min(sheetCmd, 1 - 0.28 * ks);          // à genoux, on tient moins de puissance
    // Force des bras : au-delà d'une certaine traction, la main arrière cède et la wing se choque d'elle-même.
    var Fhold = geo.mRider * 4.8 * (heelside ? 1 : 0.85) * (1 - 0.3 * ks);
    // (c'est la traction soutenue qui compte : un coup de pumping bref peut la dépasser)
    if (S.wForceF > Fhold) S.sheetCap = Math.max(0.12, S.sheetCap - 6 * dt * (S.wForceF / Fhold - 1));
    else S.sheetCap = Math.min(1, S.sheetCap + 0.6 * dt);
    if (sheetCmd > S.sheetCap) sheetCmd = S.sheetCap;
    // u.grip (0,1 à 1 ; par défaut 1) : la part de cette force que le joueur engage. À la manette « pieds et mains »,
    // chaque tenue de la wing a la sienne : sans tirer, on la tient à peine et elle s'ouvre dès qu'elle tire plus qu'un
    // cinquième de ce que tiennent les bras ; les deux mains la retiennent à mi-ouverture (60 %) ; la main arrière seule
    // engage tout. Même loi que pour la force des bras, avec sa propre limite d'ouverture ; dès que le joueur tire plus
    // fort, cette limite tombe d'un coup (il n'y a pas à attendre pour refermer la wing : c'est ce qui permet de pomper).
    var grip = (u.grip === undefined || u.grip === null) ? 1 : clamp(u.grip, 0.1, 1);
    if (grip > 0.999 || grip > S.gripPrev + 1e-4) S.gripCap = 1;
    else if (S.wForceF > Fhold * grip) S.gripCap = Math.max(0.06, S.gripCap - 6 * dt * (S.wForceF / (Fhold * grip) - 1));
    else S.gripCap = Math.min(1, S.gripCap + 0.6 * dt);
    S.gripPrev = grip;
    if (sheetCmd > S.gripCap) sheetCmd = S.gripCap;
    var ds = clamp((sheetCmd - S.sheet) * expK(dt, 0.045), -geo.sheetOut * dt, geo.sheetIn * dt);
    S.sheet += ds;
    S.sheetRate += (ds / dt - S.sheetRate) * expK(dt, 0.03);

    // (mainsT : depuis combien de temps les mains ne tirent plus sur la wing, sans pomper non plus)
    S.mainsT = (u.sheet || 0) <= 0.12 || (u.grip !== undefined && u.grip !== null && u.grip <= 0.25) ? ((u.crouch || 0) > 0.05 ? 0 : S.mainsT + dt) : 0;
    var sT = geo.sMax - clamp(Math.max(u.crouch || 0, S.coupsDeJambes(dt, u)), 0, 1) * (1 - ks) * (geo.sMax - geo.sMin);
    var sAcc = clamp(256 * (sT - S.s) - 28.8 * S.sVel, -14, 14);
    S.sVel = clamp(S.sVel + sAcc * dt, -0.9, 0.9);
    S.s += S.sVel * dt;
    if (S.s > geo.sMax) { S.s = geo.sMax; if (S.sVel > 0) S.sVel = 0; }
    if (S.s < geo.sMin) { S.s = geo.sMin; if (S.sVel < 0) S.sVel = 0; }

    var flipActive = S.flipT > 0;
    var up = clamp(u.wingUp || 0, -1, 1);
    var epsT = (up >= 0 ? 45 + 40 * up : 45 + 32 * up) * DEG;
    if (flipActive) epsT = 90 * DEG;
    if (fl > 0) epsT += (62 * DEG - epsT) * fl;                         // d'une main : le bras levé, la wing au-dessus de l'épaule
    S.eps += clamp((epsT - S.eps) * expK(dt, 0.10), -3.4 * dt, 3.4 * dt);
    var faT = clamp(u.wingFA || 0, -1, 1) * 0.55;
    if (fl > 0) faT *= 1 - fl;
    S.fa += clamp((faT - S.fa) * expK(dt, 0.10), -1.8 * dt, 1.8 * dt);

    if (u.flip && !S._flipHeld && S.flipT <= 0) { S.flipDur = 0.7; S.flipT = S.flipDur; }
    S._flipHeld = !!u.flip;
    if (S.flipT > 0) {
      var fb0 = S.flipT; S.flipT -= dt;
      if (fb0 > S.flipDur / 2 && S.flipT <= S.flipDur / 2) { S.sigma = -S.sigma; S.events.push({ type: 'flip', t: S.t }); }
    }
    if (u.feet && !S._feetHeld && S.feetT <= 0 && ks < 0.05) { S.feetDur = 0.9; S.feetT = S.feetDur; }
    S._feetHeld = !!u.feet;
    if (S.feetT > 0) {
      var ft0 = S.feetT; S.feetT -= dt;
      if (ft0 > S.feetDur / 2 && S.feetT <= S.feetDur / 2) { S.stance = -S.stance; S.events.push({ type: 'feet', t: S.t }); }
    }
    heelside = (S.sigma === S.stance);
    var switching = S.feetT > 0;

    // ---------- 2. Cinématique ----------
    var q = S.q, qw = q[0], qx = q[1], qy = q[2], qz = q[3];
    var r00 = 1 - 2 * (qy * qy + qz * qz), r01 = 2 * (qx * qy - qw * qz), r02 = 2 * (qx * qz + qw * qy);
    var r10 = 2 * (qx * qy + qw * qz), r11 = 1 - 2 * (qx * qx + qz * qz), r12 = 2 * (qy * qz - qw * qx);
    var r20 = 2 * (qx * qz - qw * qy), r21 = 2 * (qy * qz + qw * qx), r22 = 1 - 2 * (qx * qx + qy * qy);
    var psi = Math.atan2(r00, -r20);
    var theta = Math.asin(clamp(r10, -1, 1));
    var phi = Math.atan2(-r12, r11);
    var sps = Math.sin(psi), cps = Math.cos(psi), sph = Math.sin(phi), cph = Math.cos(phi);
    // repère « sans tangage » (cap + gîte) : le corps du rider reste droit quand la planche cabre
    var n00 = sps, n01 = cps * sph, n02 = cps * cph;
    var n10 = 0, n11 = cph, n12 = -sph;
    var n20 = -cps, n21 = sps * sph, n22 = sps * cph;

    var wx = S.w[0], wy = S.w[1], wz = S.w[2];
    var wwx = r00 * wx + r01 * wy + r02 * wz, wwy = r10 * wx + r11 * wy + r12 * wz, wwz = r20 * wx + r21 * wy + r22 * wz;
    var wnx = r00 * wx + r01 * wy, wny = r10 * wx + r11 * wy, wnz = r20 * wx + r21 * wy;   // sans la vitesse de tangage

    // Centre de masse : avant/arrière (cx) et hauteur (cy : jambes, posture). Le déport latéral du corps (cz)
    // n'intervient que comme bras de levier en roulis et en lacet (inclinaison quasi statique).
    var cx = S.cx, cyS = geo.cy0 + geo.mu * (S.s - geo.sMax), cy = cyS + (geo.cyKneel - cyS) * ks;
    var cwx = n00 * cx + n01 * cy, cwy = n10 * cx + n11 * cy, cwz = n20 * cx + n21 * cy;
    var dcy = clamp((cy - S.cyPrev) / dt, -1.2, 1.2); S.cyPrev = cy;
    var dcwx = n01 * dcy, dcwy = n11 * dcy, dcwz = n21 * dcy;
    var Ox = S.p[0] - cwx, Oy = S.p[1] - cwy, Oz = S.p[2] - cwz;
    var vOx = S.v[0] - (wny * cwz - wnz * cwy) - dcwx;
    var vOy = S.v[1] - (wnz * cwx - wnx * cwz) - dcwy;
    var vOz = S.v[2] - (wnx * cwy - wny * cwx) - dcwz;
    // centre de masse exprimé dans le repère planche
    var cbx = r00 * cwx + r10 * cwy + r20 * cwz, cby = r01 * cwx + r11 * cwy + r21 * cwz, cbz = r02 * cwx + r12 * cwy + r22 * cwz + S.cz;

    var fhx = sps, fhz = -cps;        // avant horizontal
    var rhx = cps, rhz = sps;         // tribord horizontal
    var Vh = Math.sqrt(S.v[0] * S.v[0] + S.v[2] * S.v[2]);
    var psiDot = -wwy;                // taux de cap (compas)

    // eau au droit de la planche
    S.wave(Ox, Oz, 0);
    var etaO = _eta, uOx = _ux, uOy = _uy, uOz = _uz;
    S.slopeAt(Ox, Oz);
    var slopeA = Vh > 1.5 ? (_sx * S.v[0] + _sz * S.v[2]) / Vh : 0;      // pente de la houle dans le sens de la marche (< 0 : on descend)

    // ---------- 3. Forces hydrodynamiques (monde, moments par rapport à O) ----------
    var Fx = 0, Fy = 0, Fz = 0, Tx = 0, Ty = 0, Tz = 0;
    var strips = geo.strips, ns = strips.length, i;
    var clS = 0, stall = 0, breach = 0, liftN = 0, mastSub = 0, mastY = 0;        // mastY : force verticale du mât (gîté et chargé, il tire vers le bas)
    var rwx, rwy, rwz, px, py, pz, depth, vx, vy, vz, fwx, fwy, fwz;
    var ADV = geo.model === 'avance';
    if (ADV) {
      // modèle avancé : le calcul est dans hydroAdv (cinématique passée par S.K, efforts rendus par S.HF)
      var KK = S.K, HF = S.HF;
      KK[0] = r00; KK[1] = r01; KK[2] = r02; KK[3] = r10; KK[4] = r11; KK[5] = r12; KK[6] = r20; KK[7] = r21; KK[8] = r22;
      KK[9] = Ox; KK[10] = Oy; KK[11] = Oz; KK[12] = vOx; KK[13] = vOy; KK[14] = vOz;
      KK[15] = wwx; KK[16] = wwy; KK[17] = wwz; KK[18] = wx; KK[19] = wy; KK[20] = wz;
      S.hydroAdv(dt);
      Fx = HF[0]; Fy = HF[1]; Fz = HF[2]; Tx = HF[3]; Ty = HF[4]; Tz = HF[5];
      clS = HF[6]; stall = HF[7]; breach = HF[8]; liftN = HF[9]; mastSub = HF[10]; mastY = HF[14];
    }
    for (i = 0; !ADV && i < ns; i++) {
      var sp = strips[i], r = sp.r;
      rwx = r00 * r[0] + r01 * r[1] + r02 * r[2];
      rwy = r10 * r[0] + r11 * r[1] + r12 * r[2];
      rwz = r20 * r[0] + r21 * r[1] + r22 * r[2];
      px = Ox + rwx; py = Oy + rwy; pz = Oz + rwz;
      S.wave(px, pz, py);
      depth = _eta - py;
      var kf;
      if (sp.kind === 2) {
        kf = clamp(0.5 + depth / (sp.len * Math.max(0.3, r11)), 0, 1);
        sp.wet = kf; mastSub += kf * sp.len;
      } else {
        // ventilation : à la sortie de l'eau, ou près de la surface quand le profil travaille à forte incidence
        // (peu chargé, le foil peut raser la surface ; très chargé, sa dépression d'extrados aspire de l'air).
        var acl = Math.abs(sp.cl || 0);
        var vd = sp.c * geo.ventC * smooth01((acl - geo.ventA) / geo.ventB);
        // une tranche voisine déjà ventilée ouvre un chemin à l'air : la poche gagne le long de l'envergure
        // d'autant plus loin sous la surface que la dépression d'extrados (en hauteur d'eau) est forte
        if (sp.kind === 0 && ((i > 0 && strips[i - 1].wet < 0.5) || (i < geo.nWing - 1 && strips[i + 1].wet < 0.5))) {
          var vn = geo.ventN * (sp.lp || 0);
          if (vn > vd) vd = vn;
        }
        // une poche d'air déjà formée tient tant que le profil reste chargé, d'autant mieux qu'elle est étendue
        var vh = sp.c * geo.ventH * smooth01((acl - 0.3) / 0.5) * (1 + 0.5 * S.nDry);
        if (depth <= 0) sp.wet += (0 - sp.wet) * expK(dt, 0.02);
        else if (depth < vd && sp.kind === 0) sp.wet += (0 - sp.wet) * expK(dt, geo.ventT);
        else if (depth > Math.max(0.25 * sp.c, vd * 1.3, vh)) sp.wet += (1 - sp.wet) * expK(dt, S.breachT < 1.2 ? 0.50 : 0.10);
        if (depth > 0) { var e16 = 16 * (depth / sp.c) * (depth / sp.c); kf = sp.wet * (1 + e16) / (2 + e16); }
        else kf = 0;
      }
      if (sp.kind === 0 && sp.wet < 0.5) breach++;
      // vitesse de la tranche par rapport à l'eau
      vx = vOx + (wwy * rwz - wwz * rwy) - _ux; vy = vOy + (wwz * rwx - wwx * rwz) - _uy; vz = vOz + (wwx * rwy - wwy * rwx) - _uz;
      var bx = r00 * vx + r10 * vy + r20 * vz, by = r01 * vx + r11 * vy + r21 * vz, bz = r02 * vx + r12 * vy + r22 * vz;
      var e = sp.e, nn = sp.n;
      var ve = bx * e[0] + by * e[1] + bz * e[2], vn = bx * nn[0] + by * nn[1] + bz * nn[2];
      var U2 = ve * ve + vn * vn;
      if (U2 < 1e-4) { sp.cl = 0; sp.lp = 0; continue; }
      var U = Math.sqrt(U2);
      var al = Math.atan2(-vn, ve);
      if (sp.kind === 1) al -= S.downwash;
      polar(al, sp.pol);
      sp.cl = _cl;
      if (sp.kind === 0) sp.lp = 0.5 * U2 * Math.abs(_cl) / G;            // dépression d'extrados, en mètres d'eau
      if (sp.kind === 2 ? kf < 1e-4 : depth <= 0) continue;
      var qS = 0.5 * RHO_W * U2 * sp.S * kf;
      var me = ve / U, mn = vn / U;
      // traînée : celle du profil suit la portance (kf) ; s'y ajoutent le frottement de la partie mouillée
      // que l'effet de surface ne réduit pas, et la traînée de poche d'une tranche ventilée encore immergée
      var cdx = sp.kind === 2 ? 0 : (sp.wet - kf) * sp.pol.cd0 + (1 - sp.wet) * geo.ventCd;
      var qD = 0.5 * RHO_W * U2 * sp.S * cdx;
      var fe = qS * (-_cl * mn - _cd * me) - qD * me, fn = qS * (_cl * me - _cd * mn) - qD * mn;
      var fbx = fe * e[0] + fn * nn[0], fby = fe * e[1] + fn * nn[1], fbz = fe * e[2] + fn * nn[2];
      fwx = r00 * fbx + r01 * fby + r02 * fbz; fwy = r10 * fbx + r11 * fby + r12 * fbz; fwz = r20 * fbx + r21 * fby + r22 * fbz;
      Fx += fwx; Fy += fwy; Fz += fwz;
      if (sp.kind === 2) mastY += fwy;
      Tx += rwy * fwz - rwz * fwy; Ty += rwz * fwx - rwx * fwz; Tz += rwx * fwy - rwy * fwx;
      if (sp.kind === 0) { clS += _cl * sp.S * kf; if (_st > stall && U > 1.5) stall = _st; liftN += fby; }
    }
    if (!ADV) S.downwash += (geo.dwK * clS / geo.gear.wing.S - S.downwash) * expK(dt, 0.05);
    // sortie complète du foil : l'air aspiré met du temps à se résorber, la portance revient lentement
    if (breach >= geo.nWing) { if (S.breachT > 1.2) S.events.push({ type: 'breach', t: S.t }); S.breachT = 0; } else S.breachT += dt;
    S.nDry = breach;

    // fuselage : traînée seule
    rwx = r00 * (geo.xMast - 0.1) + r01 * geo.yFoil; rwy = r10 * (geo.xMast - 0.1) + r11 * geo.yFoil; rwz = r20 * (geo.xMast - 0.1) + r21 * geo.yFoil;
    S.wave(Ox + rwx, Oz + rwz, Oy + rwy);
    if (_eta - (Oy + rwy) > 0) {
      vx = vOx + (wwy * rwz - wwz * rwy) - _ux; vy = vOy + (wwz * rwx - wwx * rwz) - _uy; vz = vOz + (wwx * rwy - wwy * rwx) - _uz;
      var vfm = Math.sqrt(vx * vx + vy * vy + vz * vz), kfu = -0.5 * RHO_W * geo.fuseCdA * vfm;
      fwx = kfu * vx; fwy = kfu * vy; fwz = kfu * vz;
      Fx += fwx; Fy += fwy; Fz += fwz;
      Tx += rwy * fwz - rwz * fwy; Ty += rwz * fwx - rwx * fwz; Tz += rwx * fwy - rwy * fwx;
    }

    // Ce que la vague donne : l'eau de la houle bouge (vitesse u), et la force F du foil travaille dans ce mouvement.
    // Dans le repère de l'eau, la portance ne travaille pas et la traînée freine ; vue du fond, la puissance reçue en
    // plus vaut F · u. Sur la face avant d'une vague l'eau monte, la portance la suit : la vague pousse. (Lissé sur 0,3 s.)
    rwx = r00 * geo.xWing + r01 * geo.yFoil; rwy = r10 * geo.xWing + r11 * geo.yFoil; rwz = r20 * geo.xWing + r21 * geo.yFoil;
    S.wave(Ox + rwx, Oz + rwz, Oy + rwy);
    S.wavePw += (Fx * _ux + Fy * _uy + Fz * _uz - S.wavePw) * expK(dt, 0.3);

    // pumping de la planche : le travail des jambes est converti en poussée par le foil battant
    // (modèle énergétique : poussée = rendement × puissance des jambes / vitesse).
    // Modèle avancé : pas de poussée ajoutée ; elle vient de la portance instationnaire des tranches.
    var pumpT = 0;
    if (!ADV && liftN > 50) {
      var pw = liftN * S.sVel;                      // puissance fournie quand on pousse (extension)
      if (pw > 0) {
        pumpT = geo.pumpEta * Math.min(pw, 900) / Math.max(Vh, 1.5);
        rwx = r00 * geo.xWing + r01 * geo.yFoil; rwy = r10 * geo.xWing + r11 * geo.yFoil; rwz = r20 * geo.xWing + r21 * geo.yFoil;
        fwx = pumpT * fhx; fwz = pumpT * fhz;
        Fx += fwx; Fz += fwz;
        Tx += rwy * fwz; Ty += rwz * fwx - rwx * fwz; Tz += -rwy * fwx;
      }
    }

    // ---------- coque ----------
    var hull = geo.hull, nh = hull.length, support = 0, wetA = 0, mx = 0, my = 0, mz = 0;
    var upx = r01, upy = r11, upz = r21, rtx = r02, rty = r12, rtz = r22, Tb = geo.T, noseDepth = 0;
    for (i = 0; i < nh; i++) {
      var hp = hull[i];
      rwx = r00 * hp.x + r01 * hp.y + r02 * hp.z;
      rwy = r10 * hp.x + r11 * hp.y + r12 * hp.z;
      rwz = r20 * hp.x + r21 * hp.y + r22 * hp.z;
      px = Ox + rwx; py = Oy + rwy; pz = Oz + rwz;
      // la coque n'est en jeu que près de la surface : test rapide avant le calcul complet
      if (py - etaO > 1.6) continue;
      S.wave(px, pz, py);
      depth = _eta - py;
      if (depth <= 0) continue;
      if (i >= nh - 3 && depth > noseDepth) noseDepth = depth;
      var sub = depth < Tb ? depth : Tb;
      vx = vOx + (wwy * rwz - wwz * rwy) - _ux; vy = vOy + (wwz * rwx - wwx * rwz) - _uy; vz = vOz + (wwx * rwy - wwy * rwx) - _uz;
      var vnOut = -(vx * upx + vy * upy + vz * upz);
      var spd = Math.sqrt(vx * vx + vy * vy + vz * vz);
      var fbu = RHO_W * G * hp.A * sub;
      var fnr = RHO_W * hp.A * geo.kPlane * (vnOut > 0 ? vnOut : 0) * spd + geo.cHeave * hp.A * vnOut;
      if (fnr < -0.5 * fbu) fnr = -0.5 * fbu;
      var wetF = depth < 0.03 ? depth / 0.03 : 1;
      var vtx = vx + vnOut * upx, vty = vy + vnOut * upy, vtz = vz + vnOut * upz;
      var vt = Math.sqrt(vtx * vtx + vty * vty + vtz * vtz);
      var cf = 0.5 * RHO_W * geo.Cf * hp.A * wetF * vt;
      var vlat = vx * rtx + vy * rty + vz * rtz;
      var flat = -0.5 * RHO_W * geo.Clat * hp.Alat * (sub / Tb) * Math.abs(vlat) * vlat;
      fwx = fnr * upx - cf * vtx + flat * rtx;
      fwy = fbu + fnr * upy - cf * vty + flat * rty;
      fwz = fnr * upz - cf * vtz + flat * rtz;
      Fx += fwx; Fy += fwy; Fz += fwz;
      Tx += rwy * fwz - rwz * fwy; Ty += rwz * fwx - rwx * fwz; Tz += rwx * fwy - rwy * fwx;
      support += fbu + fnr * upy;
      var wA = hp.A * wetF; wetA += wA; mx += rwx * wA; my += rwy * wA; mz += rwz * wA;
    }
    // vitesse de la planche par rapport à l'eau de surface
    var vRx = vOx - uOx, vRy = vOy - uOy, vRz = vOz - uOz;
    // Planche de faible volume : si le pont s'enfonce, les jambes du rider flottent aussi
    // (départ « sinker » : la planche reste sous l'eau tant qu'on n'avance pas).
    var legDepth = etaO - Oy - 0.02;
    if (legDepth > 0) {
      var fLeg = RHO_W * G * 0.035 * Math.min(legDepth, 0.9) - 900 * 0.035 * vRy;
      if (fLeg > 0) { Fy += fLeg; support += fLeg; }
      var vOm = Math.sqrt(vRx * vRx + vRz * vRz), kLeg = -0.5 * RHO_W * 1.0 * 0.11 * Math.min(legDepth, 0.9) * vOm;   // les jambes freinent
      Fx += kLeg * vRx; Fz += kLeg * vRz;
    }
    var vOh = Math.sqrt(vRx * vRx + vRz * vRz);
    if (support > 1 && wetA > 0 && vOh > 0.05) {
      var Fn = vOh / Math.sqrt(G * geo.gear.board.L);
      var cw = 0.105 * Math.exp(-Math.pow((Fn - 0.65) / 0.25, 2)) + 0.035 * smooth01((Fn - 0.3) / 0.7);
      var Dw = support * cw;
      fwx = -Dw * vRx / vOh; fwz = -Dw * vRz / vOh;
      mx /= wetA; my /= wetA; mz /= wetA;
      Fx += fwx; Fz += fwz;
      Tx += my * fwz; Ty += mz * fwx - mx * fwz; Tz += -my * fwx;
    }

    // ---------- 4. Wing et traînée aérodynamique du rider ----------
    S.windAt(Ox, Oz);
    var wxw = S._wx, wzw = S._wz;
    var hx = S.cx + 0.28 * (1 - 0.5 * ks) + S.fa, hy = (1.28 - 0.48 * ks) + 0.42 * Math.sin(S.eps), hz = S.sigma * (0.28 + 0.30 * Math.cos(S.eps));
    var hwx = n00 * hx + n01 * hy + n02 * hz, hwy = n10 * hx + n11 * hy + n12 * hz, hwz = n20 * hx + n21 * hy + n22 * hz;
    // vitesse des bras (pumping) : en bordant, la wing est tirée vers l'arrière, le bas et les hanches
    // (au retour, on choque surtout en ouvrant la main arrière : la wing repart moins vite qu'elle n'est venue)
    var sv = clamp(S.sheetRate * geo.pumpLs, -geo.pumpVback, geo.pumpVmax);
    var pd = geo.pumpDir, sbx = pd[0] * sv, sby = pd[1] * sv, sbz = pd[2] * S.sigma * sv;
    var swx = n00 * sbx + n01 * sby + n02 * sbz, swy = n10 * sbx + n11 * sby + n12 * sbz, swz = n20 * sbx + n21 * sby + n22 * sbz;
    var vhx = vOx + (wny * hwz - wnz * hwy) + swx, vhy = vOy + (wnz * hwx - wnx * hwz) + swy, vhz = vOz + (wnx * hwy - wny * hwx) + swz;
    var Ax = wxw - vhx, Ay = -vhy, Az = wzw - vhz;
    var Ah = Math.sqrt(Ax * Ax + Az * Az), Am = Math.sqrt(Ax * Ax + Ay * Ay + Az * Az);
    var Fwx = 0, Fwy = 0, Fwz = 0, wCl = 0, wAlpha = 0, wStall = 0, tipDepth = 0;
    var lx = 0, ly = 1, lz = 0, axn = 0, ayn = 0, azn = 1;
    var windSide = S.sigma;
    // sur-portance dynamique : monte pendant la traction, retombe en un dixième de seconde
    var dynT = flipActive ? 0 : geo.pumpBonus * smooth01(sv / geo.pumpV0);
    S.dynB += (dynT - S.dynB) * expK(dt, dynT > S.dynB ? 0.02 : geo.pumpTau);
    if (Am > 0.3 && Ah > 0.1) {
      axn = Ax / Am; ayn = Ay / Am; azn = Az / Am;
      var ce = Math.cos(S.eps), se = Math.sin(S.eps);
      lx = ce * S.sigma * Az / Ah; ly = se; lz = -ce * S.sigma * Ax / Ah;
      var dl = lx * axn + ly * ayn + lz * azn;
      lx -= dl * axn; ly -= dl * ayn; lz -= dl * azn;
      var ll = Math.sqrt(lx * lx + ly * ly + lz * lz) || 1;
      lx /= ll; ly /= ll; lz /= ll;
      var alphaSet = flipActive ? 5 * DEG : S.sheet * geo.alphaFull;
      var dA = Math.atan2(-(swx * lx + swy * ly + swz * lz), Am) * smooth01(S.sheet / 0.15);
      wAlpha = flipActive ? alphaSet : Math.max(0, alphaSet + dA);
      polar(wAlpha, geo.wpol, S.dynB);
      wCl = _cl; wStall = _st;
      var qSw = 0.5 * RHO_A * Am * Am * geo.wS;
      Fwx = qSw * (_cl * lx + _cd * axn); Fwy = qSw * (_cl * ly + _cd * ayn); Fwz = qSw * (_cl * lz + _cd * azn);
      // bout d'aile dans l'eau
      var sy = azn * lx - axn * lz;                         // composante verticale de l'envergure (â × l̂)
      var tipY = Oy + hwy - 0.5 * geo.wSpan * Math.abs(sy);
      tipDepth = S.eta(Ox + hwx, Oz + hwz) - tipY;
      if (tipDepth > 0) {
        var vhm = Math.sqrt(vhx * vhx + vhz * vhz);
        var kt = -0.5 * RHO_W * 1.0 * 0.25 * Math.min(tipDepth, 0.6) * vhm;
        Fwx += kt * vhx; Fwz += kt * vhz;
      }
      windSide = (Ax * rhx + Az * rhz) > 0 ? 1 : -1;        // +1 : l'air va vers tribord (vent de bâbord)
    }
    if (fl > 0) {
      // d'une main, en drapeau : traînée seule, dans le lit du vent apparent ; le bout d'aile ne traîne plus dans l'eau
      var kfl = 0.5 * RHO_A * Am * geo.wS * geo.cdFlag;
      Fwx += (kfl * Ax - Fwx) * fl; Fwy += (kfl * Ay - Fwy) * fl; Fwz += (kfl * Az - Fwz) * fl;
      wCl *= 1 - fl; tipDepth *= 1 - fl;
    }
    var Arx = wxw - S.v[0], Ary = -S.v[1], Arz = wzw - S.v[2];
    var Arm = Math.sqrt(Arx * Arx + Ary * Ary + Arz * Arz);
    var kdr = 0.5 * RHO_A * geo.riderCdA * (1 - 0.33 * ks) * Arm;
    var Fdx = kdr * Arx, Fdy = kdr * Ary, Fdz = kdr * Arz;

    // moments de la wing par rapport à O (monde)
    var Tax = hwy * Fwz - hwz * Fwy, Tay = hwz * Fwx - hwx * Fwz, Taz = hwx * Fwy - hwy * Fwx;

    // ---------- 5. Réflexes du rider ----------
    // passage au repère planche
    var Fhbx = r00 * Fx + r10 * Fy + r20 * Fz, Fhby = r01 * Fx + r11 * Fy + r21 * Fz, Fhbz = r02 * Fx + r12 * Fy + r22 * Fz;
    var Thbx = r00 * Tx + r10 * Ty + r20 * Tz, Thby = r01 * Tx + r11 * Ty + r21 * Tz, Thbz = r02 * Tx + r12 * Ty + r22 * Tz;
    var Fabx = r00 * Fwx + r10 * Fwy + r20 * Fwz, Faby = r01 * Fwx + r11 * Fwy + r21 * Fwz, Fabz = r02 * Fwx + r12 * Fwy + r22 * Fwz;
    var Tabx = r00 * Tax + r10 * Tay + r20 * Taz, Taby = r01 * Tax + r11 * Tay + r21 * Taz;

    // fraction de vol : 0 = porté par la coque, 1 = porté par le foil
    var fraw = clamp(1 - support / (0.35 * Wt), 0, 1);
    S.foilFrac += (fraw - S.foilFrac) * expK(dt, 0.15);
    var foil = S.foilFrac;
    var boardH = Oy - Tb - etaO;                            // hauteur du dessous de planche au-dessus de l'eau
    // vitesse verticale par rapport à la surface (sur la houle, la surface bouge aussi)
    var hRaw = S.hPrev === null ? 0 : clamp((boardH - S.hPrev) / dt, -8, 8);
    S.hPrev = boardH;
    S.hRate += (hRaw - S.hRate) * expK(dt, 0.04);

    // --- consigne d'assiette (tangage)
    var lean = clamp(u.lean || 0, -1, 1) * (1 - 0.7 * ks);
    if (foil > 0.5) {
      if (A.trimK > 0) {
        // manche = taux de montée demandé (pendant ses propres coups de jambes, il laisse la planche monter et descendre : voir thetaS)
        var dTh = -A.trimK * ((S.pompe > 0 ? 0 : S.hRate) + lean * 0.9);
        if (A.heightK > 0) dTh += A.heightK * (A.hTarget * geo.gear.mast.len - boardH) * (1 - Math.abs(lean));
        if (Math.abs(S.butee) > 0.98 && S.butee * dTh < 0) dTh *= 0.15;                // appui déjà au maximum : en demander plus ne ferait que dépasser ensuite
        S.thetaI = clamp(S.thetaI + dTh * dt, -6 * DEG, 11 * DEG);
      } else S.thetaI += (0 - S.thetaI) * expK(dt, 0.5);
    } else S.thetaI += (0 - S.thetaI) * expK(dt, 0.8);
    // --- assiette d'équilibre selon la vitesse et la charge
    // Sans appui du joueur, le rider tient la planche à l'assiette où le foil porte ce qu'il a à porter à cette vitesse :
    // il se recule quand elle ralentit, quand la wing le porte moins ou quand la planche gîte, s'avance quand elle
    // accélère. Les appuis du joueur (pied arrière, pied avant) s'écartent de cet équilibre : ne rien presser, c'est voler
    // à plat. Il n'y a pas pour autant de retour sur la hauteur : rien ne la ramène à une valeur donnée, et ce que le
    // rider ne sent qu'avec retard (une rafale, un coup de wing) ou pas du tout (la houle, le clapot) la fait dériver.
    // Sur l'eau, debout, le rider laisse le nez monter à mesure que le foil se charge : entre 1,10 et 1,28 fois la
    // vitesse de décrochage, la planche se soulève et décolle d'elle-même. C'est la vitesse qui fait voler ; un appui
    // arrière donné plus tôt (dès la vitesse de décrochage) fait décoller plus tôt.
    // (la vitesse qui compte est celle de la planche par rapport à l'eau : dans la houle, l'eau avance et recule ;
    //  la charge est lissée sur une demi-seconde, plus en Expert : le rider suit sa charge moyenne, pas chaque coup de pumping)
    var wvx = S.v[0] - uOx, wvz = S.v[2] - uOz, Vw = Math.sqrt(wvx * wvx + wvz * wvz), vrEq = Vw / geo.vStall;
    var kEq = (foil + (1 - foil) * smooth01((vrEq - 1.10) / 0.18)) * (1 - ks) * A.eqK;
    if (!geo.eqA) S.eqCurve();
    S.eqLf += ((Wt - clamp(Fwy, 0, 0.5 * Wt) - clamp(mastY, -0.3 * Wt, 0.3 * Wt)) / Math.max(cph, 0.7) - S.eqLf) * expK(dt, A.eqTau);
    S.eqXf += ((Vw > 0.5 ? -sph * (wvx * rhx + wvz * rhz) / Vw : 0) - S.eqXf) * expK(dt, A.eqTau);
    S.thetaEq += (eqPitch(geo, Vw, S.eqLf, S.eqXf) * kEq - S.thetaEq) * expK(dt, 0.25);
    // (l'appui arrière s'ajoute à cet équilibre sans dépasser le cabré maximal de 9° : à fond, la planche se cabre autant
    //  qu'avant, quelle que soit la vitesse)
    // --- la pente de la houle
    // Le rider voit la vague : en vol, il garde en partie la planche parallèle à l'eau qu'il a sous lui, le nez plus bas
    // quand la surface descend devant lui, plus haut quand elle monte. Tenir cette pente, c'est rester à la même hauteur
    // au-dessus de l'eau (au premier ordre : la surface monte et l'eau monte avec elle). La part qu'il prend (waveK) et
    // le temps qu'il y met (waveTau) dépendent du niveau ; le reste est aux appuis du joueur. Sur une face que l'on
    // descend à la vitesse de la vague, c'est ce qui laisse la portance pencher vers l'avant : on surfe.
    // Il la regarde venir (waveAv, en secondes, moins loin quand le niveau monte) : il pousse sur le pied avant un peu avant la crête, au lieu
    // de réagir une fois dessus. Sans cela, en allant à la rencontre d'une houle, la planche montait la face, sautait la crête et enfournait.
    var penteW = slopeA;
    if (A.waveAv > 0 && S.env.swellH > 0 && Vh > 1.5) {
      S.slopeAt(Ox + S.v[0] * A.waveAv, Oz + S.v[2] * A.waveAv, S.t + A.waveAv); penteW = (_sx * S.v[0] + _sz * S.v[2]) / Vh;
    }
    // Une pente qui dure (on descend une face à la vitesse de la vague), le rider finit par la prendre tout entière, ou presque : l'eau, au
    // niveau du foil, monte un peu moins vite que la surface, dans le rapport e^(−k·profondeur) ; c'est cette part-là qui garde la hauteur.
    S.pentF += (Math.atan(penteW) - S.pentF) * expK(dt, 1.2);
    var kF = S.wv.length ? Math.exp(-S.wv[0].lk * Math.max(0, geo.gear.mast.len - boardH)) : 1;
    S.thetaW += ((A.waveK * Math.atan(penteW) + A.waveKs * (kF - A.waveK) * S.pentF) * foil * (1 - ks) - S.thetaW) * expK(dt, A.waveTau);
    // Sur une vague, la wing dans une main, il a l'esprit libre : sans appui du joueur, il revient doucement vers le milieu du mât (surfH ; en
    // Assisté, il tient déjà sa hauteur partout)
    var enSurf = S.surfN = S.champSurf(foil, psi, Vh);
    S.thetaS += ((enSurf > 0 && A.surfH > 0 && (!(A.trimK > 0) || S.pompe > 0) ? enSurf * clamp(A.surfH * (0.52 * geo.gear.mast.len - boardH) - 0.35 * A.surfH * S.hRate, -2.5 * DEG, 2.5 * DEG) * smooth01(1 - Math.abs(lean) / 0.25) : 0) - S.thetaS) * expK(dt, 0.25);
    var thetaCmd = S.thetaI + S.thetaW + S.thetaS + S.pompTg + (lean > 0 ? S.thetaEq - lean * 6.5 * DEG : Math.min(S.thetaEq - lean * 9 * DEG, 9 * DEG));

    // --- consigne de gîte (roulis)
    // La force latérale de la wing est reprise en partie par l'inclinaison du foil (contre-gîte),
    // en partie par le mât (légère dérive), le corps du rider se penchant au vent pour équilibrer.
    // Quand le corps arrive en butée, la planche gîte davantage.
    var rollIn = clamp(u.roll || 0, -1, 1) * (1 - 0.75 * ks);
    // sur une vague, la wing dans une main (ou les mains relâchées), il garde sa place de lui-même
    if (enSurf > 0 && A.surfK > 0) rollIn = S.tenirLaVague(dt, psi, psiDot, Vh, rollIn, enSurf);
    var Ylat = Fwx * rhx + Fwz * rhz;
    var Tfwd = (Fwx + Fdx) * fhx + (Fwz + Fdz) * fhz;
    var Fvert = Wt - Fwy;
    var czMaxW = (heelside ? 0.55 : 0.40) * (1 - 0.6 * ks);
    var kHt = 0.5 + 0.45 * smooth01((Math.abs(S.cz) / czMaxW - 0.75) / 0.25);
    S.kHeel += (kHt - S.kHeel) * expK(dt, 0.5);
    // part du rider : kHeel en Assisté ; ailleurs kHeel - (1 - heelAuto)/2, si bien que la part laissée au joueur,
    // (1 - heelAuto)/2 de l'angle d'équilibre, ne dépend que de la traction de la wing (pas de l'état du corps)
    var phiFFt = clamp(-(S.kHeel - 0.5 * (1 - A.heelAuto)) * Math.atan2(Ylat, Math.max(Fvert, 250)), -24 * DEG, 24 * DEG) * foil;
    S.phiFF += (phiFFt - S.phiFF) * expK(dt, A.leanTau);
    var Ybeta = 0.5 * RHO_W * Vh * Vh * mastSub * geo.gear.mast.chord * 3.2;            // N par radian de dérive
    var bDesT = Ybeta > 200 ? clamp((1 - S.kHeel) * Ylat / Ybeta, -5 * DEG, 5 * DEG) * foil : 0;
    S.betaDes += (bDesT - S.betaDes) * expK(dt, 0.3);
    if (foil > 0.5 && A.rollTrimK > 0) {
      S.phiI = clamp(S.phiI - A.rollTrimK * (psiDot - rollIn * 1.1) * dt, -12 * DEG, 12 * DEG);
    } else S.phiI += (0 - S.phiI) * expK(dt, 0.8);
    // contre-gîte d'équilibre (limitée) + carre demandée par le joueur
    var phiCmd = clamp(clamp(S.phiFF + S.phiI, -30 * DEG, 30 * DEG) + rollIn * 30 * DEG * (0.25 + 0.75 * foil), -46 * DEG, 46 * DEG);

    // --- tangage : la planche pivote sous les pieds ; le rider déplace son centre de pression
    var Kp = 2600, Kd = 230;
    var Mdes = Kp * (thetaCmd - theta) - Kd * wz;
    var Mh = Thbz, Fny = Fhby, Mfeet, xcp;
    // équilibre avant/arrière du corps face à la traction de la wing
    var Dl = clamp(Tfwd * (1.4 - 0.5 * ks) / Math.max(Fny, 300), -0.3, 0.9);
    S.leanBack += (clamp(Dl, -0.15, 0.55) - S.leanBack) * expK(dt, A.leanTau * 1.4);
    var imb = Dl - S.leanBack;
    var xLim = (switching ? A.appuiPas : A.appuiMax) * (1 - 0.5 * ks);
    if (Fny > 60) {
      S.xff += (clamp(Mh / Fny, -0.7, 0.7) - S.xff) * expK(dt, A.reflexTau);
      xcp = clamp(S.xff - Mdes / Fny + 0.6 * imb, -xLim, xLim);
      Mfeet = -xcp * Fny + clamp(Mdes, -25, 25) * 0.4;
    } else {
      xcp = 0; S.xff += (0 - S.xff) * expK(dt, 0.2);
      Mfeet = clamp(Mdes, -30, 30);
    }
    S.xcp = xcp; S.butee = xcp / xLim;
    S.xcpS += (xcp - S.xcpS) * expK(dt, 0.3);
    S.cx = clamp(S.xcpS - S.leanBack, -0.55, 0.35);
    var aPitch = (Mh + Mfeet) / geo.Iz;

    // --- roulis : tout le système tourne ; le rider déplace ses hanches (cz)
    var FyTot = Fhby + Faby;
    var tauX0 = Thbx + Tabx - cby * (Fhbz + Fabz);
    S.tauX0f += (tauX0 - S.tauX0f) * expK(dt, A.reflexTau + 0.35 * (1 - foil));
    var Kpr = 1500, Kdr = 340, gR = 0.25 + 0.75 * foil;
    var MdesR = (Kpr * (phiCmd - phi) - Kdr * wx) * gR;
    // Deux actionneurs : (a) l'appui talons/orteils, rapide mais limité à la longueur du pied ;
    // (b) l'inclinaison du corps (cz), ample mais lente.
    // (quand la wing ne tire plus, il ne s'y suspend plus : il se penche aussi bien d'un côté que de l'autre, et plus vite)
    var libre = Math.max(fl, smooth01(S.mainsT / 0.8 - 1)) * (1 - ks);
    var czW = switching ? 0.14 : czMaxW, czL = (switching ? 0.10 : 0.25 + 0.2 * libre) * (1 - 0.6 * ks);
    var czLo = S.sigma > 0 ? -czW : -czL, czHi = S.sigma > 0 ? czL : czW;
    var tauNeed = MdesR - S.tauX0f;
    var czT = FyTot > 80 ? clamp(tauNeed / FyTot, czLo, czHi) : 0;
    var czRate = switching ? 0.4 : (heelside ? 0.8 : 0.6) + 0.4 * libre;
    var dcz2 = clamp((czT - S.cz) * expK(dt, 0.08), -czRate * dt, czRate * dt);
    S.cz += dcz2; S.czVel = dcz2 / dt;
    var zAnk = switching ? 0.04 : (heelside ? 0.11 : 0.09);
    var tauAnk = FyTot > 80 ? clamp(tauNeed - S.cz * FyTot, -zAnk * FyTot, zAnk * FyTot) : clamp(MdesR, -25, 25);
    S.ankle += (tauAnk - S.ankle) * expK(dt, 0.03);
    var aRoll = (tauX0 + cbz * FyTot + S.ankle) / geo.Ix;
    // Sur l'eau, tant que le foil ne porte pas : à genoux la planche est stable ; debout, c'est la vitesse
    // (ou la traction de la wing) qui la stabilise. Debout à l'arrêt, l'équilibre est précaire et se dégrade
    // avec le temps : il faut avancer, ou se remettre à genoux (séquence de départ complète uniquement).
    var precarious = S.fullStart && A.level !== 'assiste';
    var stab = Math.max(clamp((Vh - 0.8) / 1.4, 0, 1), 0.7 * clamp(S.wForceF / 120, 0, 1));
    var unst = precarious ? (1 - ks) * (1 - stab) * (1 - foil) : 0;
    var sup = precarious ? ks + (1 - ks) * (0.25 + 0.75 * stab) : 1;
    aRoll += (-2500 * sup * (phi - phiCmd * 0.5) - 520 * wx) * (1 - foil) / geo.Ix;
    if (unst > 0.25) S.standT = Math.min(8, S.standT + dt); else S.standT = Math.max(0, S.standT - 1.5 * dt);
    if (unst > 0.02) {
      var wob = unst * Math.min(1, 0.5 + S.standT / 6) * (A.level === 'expert' ? 1.25 : 1);
      aRoll += (wob * geo.wobK * (330 * Math.sin(2.3 * S.t + 0.7) + 200 * Math.sin(3.9 * S.t + 2.0) + 120 * Math.sin(6.1 * S.t)) + geo.wobIn * unst * rollIn) / geo.Ix;
    }

    // --- lacet : moments physiques + le rider aligne la planche sur sa trajectoire (à la dérive voulue près)
    var tauY = Thby + Taby - (cbz * (Fhbx + Fabx) - cbx * (Fhbz + Fabz));
    // dérapage mesuré par rapport à l'eau (dans la houle, l'eau se déplace : le rider sent l'écoulement, pas le fond)
    var bvx = S.v[0] - uOx, bvz = S.v[2] - uOz;
    var beta = Vh > 0.3 ? Math.atan2(bvx * rhx + bvz * rhz, bvx * fhx + bvz * fhz) : 0;
    var Kb = 2500 * clamp((Vh - 1) / 4, 0, 1) * (0.12 + 0.88 * foil);   // réflexe surtout utile en vol ; sur l'eau, on barre à la wing
    // amortissement sur la vitesse de dérapage (pas sur le taux de virage : un virage coordonné n'est pas freiné)
    var bDot = clamp((beta - S.betaPrev) / dt, -6, 6);
    S.betaPrev = beta;
    S.betaDot += (bDot - S.betaDot) * expK(dt, 0.03);
    // le rider ajuste peu à peu son cap pour obtenir la dérive voulue (action intégrale lente)
    // — seulement en route stable : dans un virage ou une manœuvre, il relâche ce réglage
    if (foil > 0.5 && Vh > 2 && Math.abs(rollIn) < 0.35 && Math.abs(psiDot) < 0.3 && !flipActive) {
      S.betaI = clamp(S.betaI + geo.betaKi * (beta - S.betaDes) * dt, -4 * DEG, 4 * DEG);
    } else S.betaI += (0 - S.betaI) * expK(dt, 0.4);
    tauY += -Kb * (beta - S.betaDes + S.betaI) - 0.096 * Kb * S.betaDot - (25 + 2 * Vh + 130 * (1 - foil)) * wy - 70 * rollIn * (1 - 0.6 * foil) * clamp(Vh / 1.5, 0.3, 1);
    var aYaw = tauY / geo.Iy;

    // perturbation pendant le changement de pieds
    if (switching) {
      var ph = S.t * 9.0;
      aPitch += 1.2 * Math.sin(ph * 1.7 + 0.5); aRoll += 0.35 * Math.sin(ph + 1.1);
    }

    // ---------- 6. Intégration ----------
    var ax = (Fx + Fwx + Fdx) / M, ay = (Fy + Fwy + Fdy) / M - G, az = (Fz + Fwz + Fdz) / M;
    if (S.tow) { ax += S.tow[0] * fhx / M; az += S.tow[0] * fhz / M; ay += S.tow[1] / M; }   // banc d'essai (remorquage)
    S.v[0] += ax * dt; S.v[1] += ay * dt; S.v[2] += az * dt;
    S.p[0] += S.v[0] * dt; S.p[1] += S.v[1] * dt; S.p[2] += S.v[2] * dt;
    if (S.lieu && S.lieu.courant) { S.p[0] += S.lieu.courant[0] * dt; S.p[2] += S.lieu.courant[1] * dt; }      // le fond défile sous l'eau qui coule
    wx += aRoll * dt; wy += aYaw * dt; wz += aPitch * dt;
    S.w[0] = wx; S.w[1] = wy; S.w[2] = wz;
    var hdt = 0.5 * dt;
    var nqw = qw + hdt * (-qx * wx - qy * wy - qz * wz);
    var nqx = qx + hdt * (qw * wx + qy * wz - qz * wy);
    var nqy = qy + hdt * (qw * wy + qz * wx - qx * wz);
    var nqz = qz + hdt * (qw * wz + qx * wy - qy * wx);
    var qn = Math.sqrt(nqw * nqw + nqx * nqx + nqy * nqy + nqz * nqz);
    q[0] = nqw / qn; q[1] = nqx / qn; q[2] = nqy / qn; q[3] = nqz / qn;

    // ---------- 7. États, événements, chutes ----------
    if (!S.flying && foil > 0.8 && boardH > 0.03) {
      S.flying = true; S.airT = 0;
      if (A.liftoffTrim) S.thetaI = clamp(theta - 1.5 * DEG - S.thetaEq, -3 * DEG, 8 * DEG);
      S.events.push({ type: 'takeoff', t: S.t, speed: Vh });
    } else if (S.flying && foil < 0.35) {
      S.flying = false;
      S.events.push({ type: 'touchdown', t: S.t, speed: Vh, air: S.airT });
    }
    if (S.flying) S.airT += dt;

    // auto-retournement de la wing et changement de pieds automatique (assistance)
    var wrongSide = (windSide !== S.sigma) && Ah > 2.0 && S.flag < 0.5;      // (en drapeau, la wing n'a pas de mauvais côté)
    if (wrongSide) S.wrongT += dt; else S.wrongT = 0;
    if (A.autoFlip && S.wrongT > 0.12 && S.flipT <= 0) { S.flipDur = 0.45; S.flipT = S.flipDur; }
    if (A.autoFeet && !heelside && ks < 0.05 && S.feetT <= 0 && S.flipT <= 0 && S.wrongT === 0 && Math.abs(phi - phiCmd) < 8 * DEG && Math.abs(wx) < 0.3) {
      S.feetDur = 0.6; S.feetT = S.feetDur;
    }

    // détection de virement / empannage : le vent réel passe d'un bord à l'autre
    var twaS = wrapPi(S._wd - psi);                         // > 0 : vent venant de tribord
    var tackSide = twaS < 0 ? 1 : -1;                       // +1 : vent de bâbord
    if (tackSide !== S.lastTackSide && Math.abs(twaS) > 12 * DEG && Math.abs(twaS) < 168 * DEG) {
      S.events.push({ type: Math.abs(twaS) < 90 * DEG ? 'tack' : 'jibe', t: S.t, flying: S.flying, speed: Vh });
      S.lastTackSide = tackSide;
    }

    // retombée de la planche sur l'eau : trop violente (après une sortie du foil) ou nez en avant = chute
    var onHull = support > 0.25 * Wt;
    if (onHull && !S.onHull && Vh > 3) {
      var vImp = -S.hRate, vMax = 2.3 + 1.0 * clamp((geo.sMax - S.s) / (geo.sMax - geo.sMin), 0, 1);   // jambes fléchies : on amortit mieux
      if (vImp > vMax * A.amorti) S.crash('impact');
      else if (theta < -7 * DEG * A.amorti && Vh > 3.5) S.crash('enfournement');
    }
    S.onHull = onHull;

    // obstacles du plan d'eau (îles, rochers, jetée, bateaux)
    var obs = S.obstacles, hitObs = false;
    if (obs.length) {
      for (i = 0; i < obs.length; i++) {
        var ob1 = obs[i], odx = Ox - ob1.x, odz = Oz - ob1.z, od2 = odx * odx + odz * odz, rb = ob1.rm || ob1.r;
        if (od2 > rb * rb) continue;
        var ro1 = obstacleR(ob1, odx, odz);
        if (od2 < ro1 * ro1) { hitObs = true; break; }
      }
    }
    // Le fond d'un lieu réel : le pied du mât (le point le plus bas du foil) le touche, ou la planche arrive sur le sable.
    // En vol, on passe donc sur des hauts-fonds où l'on ne passerait pas planche posée.
    var fondIci = 99;
    if (S.lieu && !hitObs) {
      fondIci = S.lieu.prof(Ox + r00 * geo.xMast + r01 * geo.yFoil, Oz + r20 * geo.xMast + r21 * geo.yFoil);
      if (Oy + r10 * geo.xMast + r11 * geo.yFoil < 0.04 - fondIci || fondIci < 0.12) hitObs = true;
    }

    // chutes
    var force = Math.sqrt(Fwx * Fwx + Fwy * Fwy + Fwz * Fwz);
    S.wForce = force;
    S.wForceF += (force - S.wForceF) * expK(dt, geo.armTau);
    if (hitObs) S.crash('obstacle');
    else if (Math.abs(phi) > 65 * DEG) S.crash(phi * S.sigma > 0 ? 'arrache' : 'chute_au_vent');
    else if (unst > 0.15 && Math.abs(phi) > 27 * DEG) S.crash('equilibre');
    else if (theta > 45 * DEG) S.crash('cabrage');
    else if (theta < -35 * DEG) S.crash('enfournement');
    else if (noseDepth > 0.14 * A.amorti && Vh > 2.5 && theta < -4 * DEG * A.amorti) S.crash('enfournement');
    else if (Oy - etaO < -0.75) S.crash('coule');
    else if (tipDepth > 0.25 && Vh > 4) S.crash('bout_de_wing');
    else {
      if (imb > 0.42) S.imbT += dt; else S.imbT = Math.max(0, S.imbT - dt);
      if (S.imbT > 0.6) S.crash('surpuissance');
      if (wrongSide && force > 110 && !flipActive) S.backT += dt; else S.backT = Math.max(0, S.backT - 2 * dt);
      if (S.backT > 0.9) S.crash('wing_a_contre');
    }

    // ---------- 8. Télémétrie ----------
    var tel = S.tel;
    tel.t = S.t;
    tel.O = [Ox, Oy, Oz];
    tel.speed = Vh; tel.speedKn = Vh / KN; tel.vy = S.hRate; tel.vyAbs = vOy;
    tel.heading = psi; tel.pitch = theta; tel.roll = phi; tel.pitchEq = S.thetaEq;
    tel.thetaCmd = thetaCmd; tel.phiCmd = phiCmd;
    tel.boardH = boardH; tel.eta = etaO; tel.fond = fondIci;               // hauteur d'eau sous le foil (99 : eau profonde)
    tel.foilDepth = S.eta(Ox + r00 * geo.xWing + r01 * geo.yFoil, Oz + r20 * geo.xWing + r21 * geo.yFoil) - (Oy + r10 * geo.xWing + r11 * geo.yFoil);
    tel.mast = geo.gear.mast.len;
    tel.rideFrac = clamp(boardH / geo.gear.mast.len, -0.2, 1.2);
    tel.foil = foil; tel.flying = S.flying; tel.support = support;
    tel.tws = S._ws; tel.twd = S._wd; tel.twa = twaS;
    tel.aws = Ah; tel.awa = Math.atan2(-(Ax * rhx + Az * rhz), -(Ax * fhx + Az * fhz));   // d'où vient le vent apparent, relatif au nez (+ tribord)
    tel.sheet = S.sheet; tel.wingAlpha = wAlpha; tel.wingCl = wCl; tel.wingStall = wStall;
    tel.wingForce = force; tel.drive = Fwx * fhx + Fwz * fhz; tel.side = Ylat; tel.wingLift = Fwy; tel.mastLift = mastY;
    tel.eps = S.eps; tel.fa = S.fa; tel.sigma = S.sigma; tel.stance = S.stance; tel.heelside = heelside;
    tel.windSide = windSide; tel.wrongSide = wrongSide;
    tel.flipT = S.flipT; tel.flipDur = S.flipDur; tel.feetT = S.feetT; tel.feetDur = S.feetDur;
    tel.xcp = xcp; tel.frontFoot = clamp(0.5 + xcp / (2 * geo.xFoot), 0, 1);
    tel.cz = S.cz; tel.czSat = (FyTot > 80) && (S.cz <= czLo + 0.005 || S.cz >= czHi - 0.005);
    tel.ankle = FyTot > 80 ? S.ankle / (zAnk * FyTot) : 0;
    tel.cx = S.cx; tel.legs = S.s; tel.leanBack = S.leanBack; tel.imb = imb;
    tel.stall = stall; tel.breach = breach; tel.liftFoil = liftN;
    tel.tipDepth = tipDepth; tel.beta = beta; tel.betaDes = S.betaDes; tel.kHeel = S.kHeel; tel.psiDot = psiDot;
    tel.pumpT = pumpT; tel.dynB = S.dynB;
    tel.model = geo.model; tel.legPower = Fny * S.sVel;                 // puissance des jambes (W) : appui × vitesse d'extension
    tel.fsDelta = ADV ? S.HF[11] : 0; tel.indK = ADV ? S.HF[12] : 1;    // modèle avancé : correction de Froude, facteur de traînée induite
    tel.overpower = S.sheetCap < 0.985; tel.sheetCap = S.sheetCap; tel.Fhold = Fhold; tel.grip = grip; tel.gripCap = S.gripCap; tel.wingForceF = S.wForceF;
    tel.lift = [lx, ly, lz]; tel.app = [axn, ayn, azn];
    tel.flag = S.flag; tel.flagOn = S.flagWant;                        // wing à une main : avancement du geste, demande
    tel.wavePush = S.wavePw / Math.max(Vh, 2.5);                       // poussée de la vague (N, comptée dans le sens de la marche)
    tel.waveSlope = slopeA; tel.thetaW = S.thetaW;
    tel.hand = [hwx, hwy, hwz];
    tel.wind = [wxw, 0, wzw];
    tel.hydroDrag = -(Fx * S.v[0] + Fz * S.v[2]) / (Vh > 0.1 ? Vh : 0.1);
    tel.posture = S.posture; tel.kn = S.kn; tel.knT = S.knT; tel.mountT = 0; tel.swimWait = 0; tel.wantMount = false; tel.unstable = unst;
    tel.crashed = S.crashed;
    if (S.debug) {
      tel.dbg = { tauX0: tauX0, FyTot: FyTot, MdesR: MdesR, Thbx: Thbx, Tabx: Tabx, cby: cby, Fhbz: Fhbz, Fabz: Fabz, Faby: Faby,
                  phiFF: S.phiFF, phiI: S.phiI, thetaI: S.thetaI, Mh: Mh, Fny: Fny, Mdes: Mdes, tauY: tauY, Thby: Thby, Taby: Taby,
                  Fhbx: Fhbx, Fabx: Fabx, cbx: cbx, cbz: cbz, czT: czT, hz: hz, hy: hy, hx: hx, xff: S.xff,
                  aRoll: aRoll, aYaw: aYaw, aPitch: aPitch, wx: wx, wy: wy, wz: wz, vO: [vOx, vOy, vOz], Fhby: Fhby, Ybeta: Ybeta, uO: [uOx, uOy, uOz] };
    }
  };

  // Télémétrie minimale quand la dynamique ne tourne pas (reset, chute, dans l'eau)
  FoilSim.prototype.updateTelemetryOnly = function () {
    var S = this, geo = S.geo, q = S.q, qw = q[0], qx = q[1], qy = q[2], qz = q[3];
    var r00 = 1 - 2 * (qy * qy + qz * qz), r10 = 2 * (qx * qy + qw * qz), r20 = 2 * (qx * qz - qw * qy);
    var r11 = 1 - 2 * (qx * qx + qz * qz), r12 = 2 * (qy * qz - qw * qx);
    var psi = Math.atan2(r00, -r20), theta = Math.asin(clamp(r10, -1, 1)), phi = Math.atan2(-r12, r11);
    var sps = Math.sin(psi), cps = Math.cos(psi), sph = Math.sin(phi), cph = Math.cos(phi);
    var ks = smooth01(S.kn), cyS = geo.cy0 + geo.mu * (S.s - geo.sMax), cx = S.cx, cy = cyS + (geo.cyKneel - cyS) * ks;
    var Ox = S.p[0] - (sps * cx + cps * sph * cy);
    var Oy = S.p[1] - (cph * cy);
    var Oz = S.p[2] - (-cps * cx + sps * sph * cy);
    S.windAt(Ox, Oz);
    var tel = S.tel, Vh = Math.sqrt(S.v[0] * S.v[0] + S.v[2] * S.v[2]), e0 = S.eta(Ox, Oz);
    tel.t = S.t; tel.O = [Ox, Oy, Oz];
    tel.speed = Vh; tel.speedKn = Vh / KN; tel.vy = 0; tel.vyAbs = S.v[1];
    tel.heading = psi; tel.pitch = theta; tel.roll = phi;
    tel.boardH = Oy - geo.T - e0; tel.eta = e0;
    tel.mast = geo.gear.mast.len;
    tel.rideFrac = clamp(tel.boardH / tel.mast, -0.2, 1.2);
    tel.foil = S.foilFrac; tel.flying = S.flying;
    tel.tws = S._ws; tel.twd = S._wd; tel.twa = wrapPi(S._wd - psi);
    if (tel.aws === undefined) {
      tel.aws = S._ws; tel.awa = tel.twa; tel.sheet = S.sheet; tel.wingForce = 0; tel.drive = 0; tel.side = 0; tel.wingLift = 0;
      tel.wingAlpha = 0; tel.wingCl = 0; tel.wingStall = 0; tel.xcp = 0; tel.frontFoot = 0.5; tel.cz = 0; tel.czSat = false;
      tel.stall = 0; tel.breach = 0; tel.tipDepth = 0; tel.wrongSide = false; tel.imb = 0; tel.liftFoil = 0; tel.support = 0;
      tel.lift = [0, 1, 0]; tel.app = [0, 0, 1]; tel.hand = [0, 1.5, 0]; tel.thetaCmd = 0; tel.phiCmd = 0; tel.beta = 0; tel.psiDot = 0;
      tel.foilDepth = 0; tel.hydroDrag = 0; tel.leanBack = 0; tel.betaDes = 0; tel.kHeel = 0.5; tel.pumpT = 0; tel.dynB = 0; tel.unstable = 0;
      tel.overpower = false;
    }
    tel.eps = S.eps; tel.fa = S.fa; tel.sigma = S.sigma; tel.stance = S.stance; tel.heelside = (S.sigma === S.stance);
    tel.windSide = S.sigma; tel.flipT = S.flipT; tel.flipDur = S.flipDur; tel.feetT = S.feetT; tel.feetDur = S.feetDur;
    tel.cx = S.cx; tel.legs = S.s; tel.wind = [S._wx, 0, S._wz];
    tel.posture = S.posture; tel.kn = S.kn; tel.knT = S.knT; tel.mountT = S.mountT;
    tel.flag = S.flag; tel.flagOn = false; tel.wavePush = 0; tel.waveSlope = 0; tel.thetaW = 0;
    tel.mountDur = S.assist.mountDur; tel.swimWait = S.posture === 'swim' ? Math.max(0, S.assist.swimMin - S.swimT) : 0; tel.wantMount = S._wantMount || S.mountT > 0;
    tel.crashed = S.crashed;
  };

  FoilSim.prototype.drainEvents = function () { var e = this.events; this.events = []; return e; };

  // ------------------------------------------------------------------
  // Essai de décollage standard (plan d'eau plat, vent régulier, départ debout, sans pomper) :
  // sert à estimer le vent minimal d'un matériel donné. Renvoie { ok, t, v } (temps et vitesse de décollage).
  // ------------------------------------------------------------------
  function takeoffTest(spec, kn, T, model) {
    var sim = new FoilSim({ gear: spec, model: model });
    sim.env.windSpeed = kn * KN; sim.env.gust = 0; sim.env.shift = 0; sim.env.chop = 0; sim.env.swellH = 0;
    sim.reset({});
    var dt = 1 / 480, t = 0, tTake = -1, vTake = 0, u = { sheet: 0.8, lean: 0, wingFA: 0, roll: 0 }, i, ev, aPrev = null, hold = 0.2;
    T = T || 40;
    while (t < T && !sim.crashed) {
      var s = sim.tel, a = Math.abs(s.twa || 0);
      if (s.flying) {
        u.lean = clamp(1.2 * (s.boardH - 0.5 * s.mast) + 0.9 * (s.vy || 0), -1, 1); u.sheet = 0.7; u.wingFA = 0;
        // en vol, le pilote d'essai garde le travers à la carre (sans elle, la planche abat) ; il la prend dès le décollage
        var eA = a - 95 * DEG; hold = clamp(hold + 0.9 * eA * dt, -0.9, 0.9);
        u.roll = -(s.sigma || 1) * clamp(2.2 * eA + hold + 0.6 * (aPrev === null ? 0 : (a - aPrev) / dt), -1, 1);
      } else { u.sheet = 0.8; u.roll = 0; u.wingFA = clamp(0.08 * (95 - a / DEG), -1, 1); u.lean = s.speed > 0.93 * sim.geo.vStall ? -1 : 0; }
      aPrev = a;
      sim.step(dt, u); t += dt;
      if (sim.events.length) {
        ev = sim.drainEvents();
        for (i = 0; i < ev.length; i++) if (ev[i].type === 'takeoff' && tTake < 0) { tTake = t; vTake = ev[i].speed; }
      }
      if (tTake >= 0 && t > tTake + 5) break;
    }
    return { ok: tTake >= 0 && sim.tel.flying && !sim.crashed, t: tTake, v: vTake };
  }

  // ------------------------------------------------------------------
  // Banc d'essai du foil en régime établi (modèle avancé) : la planche est tenue à l'assiette et à la gîte données,
  // le centre de l'aile avant à la profondeur h, et avance en ligne droite à la vitesse U sur eau plate.
  // Renvoie la portance (verticale) et la traînée, leurs coefficients rapportés à l'aile avant, le facteur de
  // traînée induite (1 en milieu infini) et la correction de Froude. o.wingOnly = false ajoute stabilisateur et mât.
  // ------------------------------------------------------------------
  function foilBench(spec, o) {
    o = o || {};
    var sim = new FoilSim({ gear: spec, model: 'avance' });
    sim.env.chop = 0; sim.env.swellH = 0; sim.buildSea();
    sim.resetFoilState();
    sim.benchWingOnly = o.wingOnly !== false;
    var geo = sim.geo, U = o.U || 8, h = o.h === undefined ? 0.4 : o.h;
    var q = quatFromYPR(Math.PI / 2, (o.pitch || 0) * DEG, (o.heel || 0) * DEG);       // cap à l'est : on avance vers +X
    var qw = q[0], qx = q[1], qy = q[2], qz = q[3], K = sim.K, i;
    K[0] = 1 - 2 * (qy * qy + qz * qz); K[1] = 2 * (qx * qy - qw * qz); K[2] = 2 * (qx * qz + qw * qy);
    K[3] = 2 * (qx * qy + qw * qz); K[4] = 1 - 2 * (qx * qx + qz * qz); K[5] = 2 * (qy * qz - qw * qx);
    K[6] = 2 * (qx * qz - qw * qy); K[7] = 2 * (qy * qz + qw * qx); K[8] = 1 - 2 * (qx * qx + qy * qy);
    K[9] = -(K[0] * geo.xWing + K[1] * geo.yFoil); K[10] = -h - (K[3] * geo.xWing + K[4] * geo.yFoil); K[11] = -(K[6] * geo.xWing + K[7] * geo.yFoil);
    K[12] = U; K[13] = 0; K[14] = 0;
    for (i = 15; i < 21; i++) K[i] = 0;
    var n = o.n || (sim.benchWingOnly ? 60 : 600);
    for (i = 0; i < n; i++) { sim.t += 1 / 480; sim.hydroAdv(1 / 480); }
    var HF = sim.HF, qd = 0.5 * RHO_W * U * U * geo.gear.wing.S;
    return { L: HF[1], D: -HF[0], side: HF[2], CL: HF[1] / qd, CD: -HF[0] / qd, indK: HF[12], delta: HF[11],
             gam: Array.prototype.slice.call(geo.adv.gam), breach: HF[8], geo: geo };
  }

  return {
    FoilSim: FoilSim, GEAR: GEAR, CUSTOM_DEFAULT: CUSTOM_DEFAULT, CUSTOM_RANGE: CUSTOM_RANGE, customGear: customGear,
    makeAssist: makeAssist, buildGeometry: buildGeometry, takeoffTest: takeoffTest, foilBench: foilBench,
    fsDelta: fsDelta, fsSigma: fsSigma, wagner: wagner, RIDE: RIDE,
    DEG: DEG, KN: KN, G: G, RHO_W: RHO_W, RHO_A: RHO_A,
    clamp: clamp, wrapPi: wrapPi, smooth01: smooth01, polar: function (a, p) { polar(a, p); return { cl: _cl, cd: _cd, stall: _st }; }
  };
});
