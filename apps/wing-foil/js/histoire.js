/*
 * FoilHistoire — « Une saison à Anse-au-Vent » : les règles de l'histoire, sans affichage.
 * ------------------------------------------------------------------
 * Le matériel de la boutique, les neuf défis de la baie (marques, passages, fautes, chronos, médailles),
 * la progression et sa sauvegarde, les dialogues. Aucune dépendance : ce fichier tourne aussi sous Node
 * (tests/histoire.js). L'affichage et les commandes sont dans js/recit.js.
 *
 * Repères : x = est, z = sud, en mètres ; un cap se compte depuis le nord (0 = nord, 90 = est).
 * La baie a son vent de nord-ouest (315°).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.FoilHistoire = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var DEG = Math.PI / 180, KN = 0.514444, VENT = 315;
  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function fr(x, d) { return x.toFixed(d === undefined ? 1 : d).replace('.', ','); }
  function temps(t) { var m = Math.floor(t / 60), s = t - 60 * m; return m + ':' + (s < 9.95 ? '0' : '') + fr(s, 1); }
  function vec(capDeg) { var a = capDeg * DEG; return [Math.sin(a), -Math.cos(a)]; }
  function plus(p, v, k) { return [p[0] + v[0] * k, p[1] + v[1] * k]; }
  function norme(v) { var l = Math.sqrt(v[0] * v[0] + v[1] * v[1]) || 1; return [v[0] / l, v[1] / l]; }
  function dist(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); }
  function gauche(v) { return [v[1], -v[0]]; }              // à bâbord de la direction v (x = est, z = sud)
  function capDe(v) { var c = Math.atan2(v[0], -v[1]) / DEG; return c < 0 ? c + 360 : c; }

  // ------------------------------------------------------------------
  // Le matériel : cinq rayons. Chaque pièce est une vraie valeur du matériel libre du jeu (physics.js, customGear).
  // ------------------------------------------------------------------
  var RAYONS = [['wing', 'Wings'], ['foil', 'Foils'], ['planche', 'Planches'], ['mat', 'Mâts'], ['stab', 'Stabilisateurs']];
  var PIECES = {
    w70: { rayon: 'wing', nom: 'Wing 7 m²', prix: 140, spec: { wingArea: 7.0 }, mot: 'Sept mètres : tu décolles dans presque rien. Passé 18 nœuds, c’est elle qui te promène.' },
    w60: { rayon: 'wing', nom: 'Wing 6 m²', prix: 0, ecole: true, spec: { wingArea: 6.0 }, mot: 'La wing de l’école : de la puissance tôt, un peu lourde à la main.' },
    w50: { rayon: 'wing', nom: 'Wing 5 m²', prix: 120, spec: { wingArea: 5.0 }, mot: 'La taille à tout faire, dès que le vent est établi.' },
    w40: { rayon: 'wing', nom: 'Wing 4 m²', prix: 150, spec: { wingArea: 4.0 }, mot: 'Pour les jours de 20 nœuds et plus : nerveuse, légère, mais il lui faut du vent.' },
    w35: { rayon: 'wing', nom: 'Wing 3,5 m²', prix: 170, spec: { wingArea: 3.5 }, mot: 'Petite et vive. Sans 18 nœuds bien tassés, tu restes sur l’eau.' },
    f2000: { rayon: 'foil', nom: 'Pélican 2000', prix: 0, ecole: true, spec: { foilArea: 2000, foilAR: 5.0 }, mot: 'Le foil de l’école : il porte tôt et pardonne presque tout. Il plafonne vite.' },
    f1500: { rayon: 'foil', nom: 'Goéland 1500', prix: 180, spec: { foilArea: 1500, foilAR: 6.5 }, mot: 'Le foil à tout faire, du près au largue.' },
    f1250: { rayon: 'foil', nom: 'Sterne 1250', prix: 260, spec: { foilArea: 1250, foilAR: 7.5 }, mot: 'Plus fine, plus rapide, moins tolérante aux petites vitesses.' },
    f1100: { rayon: 'foil', nom: 'Martinet 1100', prix: 380, spec: { foilArea: 1100, foilAR: 8.5 }, mot: 'Pour la base de vitesse. Demande de l’élan et du doigté.' },
    b120: { rayon: 'planche', nom: 'Planche 120 L', prix: 0, ecole: true, spec: { boardVol: 120, boardLen: 175 }, mot: 'La planche de l’école : elle flotte, elle porte, elle pardonne. Lourde à emmener en l’air.' },
    b95: { rayon: 'planche', nom: 'Planche 95 L', prix: 150, spec: { boardVol: 95, boardLen: 163 }, mot: 'Elle flotte encore sous toi, et se fait oublier en vol.' },
    b75: { rayon: 'planche', nom: 'Planche 75 L', prix: 220, spec: { boardVol: 75, boardLen: 147 }, mot: 'Plus courte, plus vive. À l’arrêt, elle s’enfonce un peu.' },
    b60: { rayon: 'planche', nom: 'Planche 60 L', prix: 300, spec: { boardVol: 60, boardLen: 135 }, mot: 'Elle coule à l’arrêt : il faut du vent pour en sortir. En vol, tu ne la sens plus.' },
    m75: { rayon: 'mat', nom: 'Mât 75 cm', prix: 0, ecole: true, spec: { mastLen: 75 }, mot: 'Mât court : les chutes sont moins hautes, mais le clapot te rattrape vite.' },
    m85: { rayon: 'mat', nom: 'Mât 85 cm', prix: 70, spec: { mastLen: 85 }, mot: 'La longueur de tout le monde.' },
    m95: { rayon: 'mat', nom: 'Mât 95 cm', prix: 110, spec: { mastLen: 95 }, mot: 'De la marge dans le clapot et dans la carre. Plus de levier : plus exigeant.' },
    s300: { rayon: 'stab', nom: 'Stabilisateur 300', prix: 0, ecole: true, spec: { stabArea: 300, stabInc: -2.4 }, mot: 'Gros stabilisateur : la planche tient son assiette toute seule. Il freine.' },
    s240: { rayon: 'stab', nom: 'Stabilisateur 240', prix: 60, spec: { stabArea: 240, stabInc: -2.2 }, mot: 'Le compromis.' },
    s200: { rayon: 'stab', nom: 'Stabilisateur 200', prix: 90, spec: { stabArea: 200, stabInc: -1.5 }, mot: 'Petit stabilisateur : ça file, et ça demande des pieds attentifs.' }
  };
  var ORDRE = { wing: ['w70', 'w60', 'w50', 'w40', 'w35'], foil: ['f2000', 'f1500', 'f1250', 'f1100'], planche: ['b120', 'b95', 'b75', 'b60'], mat: ['m75', 'm85', 'm95'], stab: ['s300', 's240', 's200'] };
  var KIT_ECOLE = { wing: 'w60', foil: 'f2000', planche: 'b120', mat: 'm75', stab: 's300' };
  // Fiche de matériel libre du jeu pour un ensemble de pièces montées
  function kitSpec(monte) {
    var s = { riderMass: 78, mastPos: 0 }, r, k, p;
    for (r in KIT_ECOLE) { p = PIECES[(monte && monte[r]) || KIT_ECOLE[r]] || PIECES[KIT_ECOLE[r]]; for (k in p.spec) s[k] = p.spec[k]; }
    return s;
  }
  function cleKit(monte) { return RAYONS.map(function (r) { return (monte && monte[r[0]]) || KIT_ECOLE[r[0]]; }).join('+'); }
  function ligneKit(monte) {
    var s = kitSpec(monte);
    return 'Planche ' + s.boardVol + ' L · mât ' + s.mastLen + ' cm · wing ' + fr(s.wingArea, s.wingArea % 1 ? 1 : 0) + ' m² · foil ' + PIECES[monte.foil].nom;
  }

  // ------------------------------------------------------------------
  // Mesures de la boutique : ce que la simulation dit d'un kit (P = FoilPhysics).
  // Le calcul se fait par petits pas (un essai simulé par appel de pas()), pour ne jamais figer l'image.
  //   vent   : vent minimal pour décoller sans pomper, au nœud près (le même essai que le menu du jeu)
  //   pointe : meilleure vitesse tenue par un pilote d'essai par 18 nœuds, eau plate, vent régulier
  // ------------------------------------------------------------------
  function piloteCap(P, o) {                               // tient une allure (o.twa), une hauteur et un bordé
    var hold = 0;
    return function (sim, s) {
      var target = P.wrapPi(sim.env.windDir + o.twa * DEG), err = P.wrapPi(target - s.heading), u = { sheet: o.sheet, wingUp: 0, wingFA: 0, lean: 0, roll: 0, crouch: 0 };
      if (sim.assist.rollTrimK === 0 && s.flying && Math.abs(err) < 0.6) hold = clamp(hold + 0.9 * err / 480, -0.9, 0.9);
      u.roll = clamp(2.2 * err + hold - 0.6 * (s.psiDot || 0), -1, 1);
      if (s.flying) u.lean = clamp(1.2 * (s.boardH - 0.45) + 0.9 * (s.vy || 0), -1, 1);
      return u;
    };
  }
  function vitesseTenue(P, spec, kn, twa, sheet, T, modele) {      // nœuds, ou null si le vol ne tient pas
    var sim = new P.FoilSim({ gear: spec, model: modele || 'standard' }), e = sim.env, pilote = piloteCap(P, { twa: twa, sheet: sheet }), dt = 1 / 480, t = 0, acc = 0, n = 0;
    e.windSpeed = kn * KN; e.gust = 0; e.shift = 0; e.chop = 0; e.swellH = 0;
    sim.reset({ mode: 'flying', twa: twa, speed: 7.5 });
    T = T || 22;
    while (t < T) {
      sim.step(dt, pilote(sim, sim.tel)); t += dt;
      if (sim.crashed || (!sim.tel.flying && t > 3)) return null;
      if (t > T - 6) { acc += sim.tel.speed; n++; }
    }
    if (Math.abs(P.wrapPi(e.windDir + twa * DEG - sim.tel.heading)) > 8 * DEG) return null;
    return acc / n / KN;
  }
  var ESSAIS_POINTE = [[105, 0.7], [105, 0.9], [120, 0.7], [120, 0.9], [135, 0.8], [90, 0.8]];
  function Mesure(P, spec, modele) { this.P = P; this.spec = spec; this.modele = modele || 'standard'; this.lo = 6; this.hi = 32; this.etape = 0; this.i = 0; this.pointe = 0; this.vent = null; this.fini = false; }
  Mesure.prototype.pas = function () {
    var P = this.P, v;
    if (this.fini) return true;
    if (this.etape === 0) {                                // le kit décolle-t-il seulement ?
      if (!P.takeoffTest(this.spec, 32, 30, this.modele).ok) { this.vent = 99; this.etape = 2; } else this.etape = 1;
    } else if (this.etape === 1) {
      if (this.hi - this.lo <= 1) { this.vent = this.hi; this.etape = 2; }
      else { var mid = Math.round((this.lo + this.hi) / 2); if (P.takeoffTest(this.spec, mid, 30, this.modele).ok) this.hi = mid; else this.lo = mid; }
    } else {
      v = vitesseTenue(P, this.spec, 18, ESSAIS_POINTE[this.i][0], ESSAIS_POINTE[this.i][1], 22, this.modele);
      if (v !== null && v > this.pointe) this.pointe = v;
      if (++this.i >= ESSAIS_POINTE.length) this.fini = true;
    }
    return this.fini;
  };
  Mesure.prototype.resultat = function () { return { vent: this.vent, pointe: this.pointe > 0 ? Math.round(this.pointe * 10) / 10 : null }; };

  // ------------------------------------------------------------------
  // Les défis de la baie
  // seuils : [or, argent, bronze]. Ils viennent d'essais simulés (tests/histoire.js rejoue les parcours avec un pilote
  // automatique moyen) : le bronze se décroche avec le kit de l'école malgré quelques chutes, l'argent demande un
  // parcours propre, l'or un meilleur matériel ou une navigation plus fine. À ajuster après de vraies parties.
  // ------------------------------------------------------------------
  var AUVENT = vec(VENT), SOUSVENT = vec(VENT + 180);
  // porte entre deux bouées, centrée en c, que l'on franchit au cap donné
  function porte(c, cap, demi, nom) { var n = vec(cap), g = gauche(n); return { a: plus(c, g, demi), b: plus(c, g, -demi), n: n, nom: nom, genre: 'porte' }; }
  // bouée d'un parcours. Elle compte dès que l'on entre dans son cercle (rayon), de n'importe quel côté. Elle compte aussi
  // contournée plus au large, par l'extérieur du virage : on franchit alors la demi-droite qui part de la bouée vers
  // l'extérieur (jusqu'à portee mètres). Jusqu'à la version 5.0, seule cette demi-droite comptait, sur 80 m, et rien ne le
  // disait : arriver sur la bouée, ou la laisser du mauvais côté, ne la validait pas.
  var RAYON_BOUEE = 25, PORTEE_BOUEE = 200;
  function virage(m, avant, apres, cote, nom) {
    var di = norme([m[0] - avant[0], m[1] - avant[1]]), d0 = norme([apres[0] - m[0], apres[1] - m[1]]), s = [di[0] + d0[0], di[1] + d0[1]], n, ext;
    if (Math.sqrt(s[0] * s[0] + s[1] * s[1]) > 0.35) { n = norme(s); ext = norme([di[0] - d0[0], di[1] - d0[1]]); }
    else { ext = di; n = cote === 'tribord' ? [-gauche(di)[0], -gauche(di)[1]] : gauche(di); }      // demi-tour autour de la bouée
    return { a: m, b: plus(m, ext, 80), n: n, nom: nom, genre: 'virage', cote: cote, bouee: m, rayon: RAYON_BOUEE, portee: PORTEE_BOUEE };
  }
  function bouee(p, col, o) { var b = { t: 'bouee', x: p[0], z: p[1], col: col }, k; for (k in (o || {})) b[k] = o[k]; return b; }
  function bouees2(pt, col, o) { return [bouee(pt.a, col, o), bouee(pt.b, col, o)]; }

  var DEFIS = {}, ORDRE_DEFIS = { basile: ['slalom', 'alignement', 'accostage'], ines: ['base', 'dix', 'remontee'], gaspard: ['triangle', 'phare', 'banane'] };
  (function () {
    var g, i, pts, marques, P1, P2;
    // --- Basile 1 : le slalom du mouillage (six portes entre les bateaux)
    pts = [[210.05, -174.95], [241.15, -186.25], [252.45, -217.35], [283.55, -228.65], [294.85, -259.75], [325.95, -271.05]];
    g = pts.map(function (c, k) { var p = porte(c, 45, 4.6, k === 5 ? 'Arrivée' : 'Porte ' + (k + 1)); p.manque = 'faute'; return p; });
    marques = []; g.forEach(function (p, k) { marques = marques.concat(bouees2(p, 'jaune', { r: 0.6, h: 1.7, fanion: k === 5 ? 'jaune' : 'rouge', mat: 1.9, touche: 1.1 })); });
    DEFIS.slalom = { id: 'slalom', qui: 'basile', genre: 'précision', titre: 'Le slalom du mouillage', type: 'parcours', mesure: 'fautes', sens: 'min', seuils: [0, 1, 3], unite: 'faute',
      vent: 16, depart: { x: 167.8, z: -159.6, cap: 70, v: 7 }, passages: g, marques: marques, chuteFin: true, poseFaute: true, limite: 150,
      regle: 'Passe les six portes dans l’ordre, entre les deux bouées jaunes. Une bouée touchée, une porte manquée ou la planche posée sur l’eau : une faute. Une chute, et c’est fini.' };
    // --- Basile 2 : l'alignement du phare (tenir une route à quelques mètres près)
    P1 = [-111.3, -237.6]; P2 = plus(P1, vec(75), 400);
    marques = bouees2(porte(P1, 75, 20), 'blanc', { r: 0.5, h: 1.4, fanion: 'rouge', mat: 1.8 }).concat(bouees2(porte(P2, 75, 20), 'blanc', { r: 0.5, h: 1.4, fanion: 'jaune', mat: 1.8 }));
    marques.push({ t: 'pointilles', x: P1[0], z: P1[1], x2: P2[0], z2: P2[1], w: 0.22, pas: 10, a: 0.7 });
    marques.push(bouee(plus(P2, vec(75), 30), 'jaune', { r: 0.9, h: 3.4, fanion: 'jaune', mat: 2.6 }));
    DEFIS.alignement = { id: 'alignement', qui: 'basile', genre: 'précision', titre: 'L’alignement du phare', type: 'alignement', mesure: 'ecart', sens: 'min', seuils: [3, 6, 12], unite: 'm',
      vent: 18, depart: { x: -178.9, z: -219.5, cap: 75, v: 7.5 }, axe: [P1, P2], sortie: 25, passages: [porte(P1, 75, 20, 'Entrée'), porte(P2, 75, 20, 'Sortie')], marques: marques, chuteFin: true, limite: 150,
      regle: 'Sur 400 mètres, garde la grosse bouée jaune sous le phare : c’est l’alignement. Je mesure ton plus grand écart à la ligne. C’est ta carre qui tient la route, pas la wing.' };
    // --- Basile 3 : l'accostage (s'arrêter dans la cible, au bout de la jetée)
    P1 = [310.4, -270.4];
    DEFIS.accostage = { id: 'accostage', qui: 'basile', genre: 'précision', titre: 'L’accostage', type: 'accostage', mesure: 'distance', sens: 'min', seuils: [3, 7, 12], unite: 'm',
      vent: 15, depart: { x: 103.6, z: -195.6, cap: 70, v: 7.5 }, cible: P1, rayon: 12, zone: 25, passages: [], marques: [{ t: 'cible', x: P1[0], z: P1[1], r: 12 }, bouee(P1, 'jaune', { r: 0.3, h: 0.8 })], chuteFin: true, limite: 150,
      regle: 'Arrive en vol, lâche la wing à temps, pose la planche et arrête-toi dans la cible, au bout de la jetée. Je mesure la distance au centre quand tu es à l’arrêt. Debout sans vitesse, on tombe : mets-toi à genoux.' };
    // --- Inès 1 : la base de vitesse de 250 m
    g = [porte([82.5, -38.4], 60, 12, 'Entrée'), porte([299, -163.4], 60, 12, 'Arrivée')];
    marques = bouees2(g[0], 'rouge', { fanion: 'blanc', mat: 2.6 }).concat(bouees2(g[1], 'rouge', { fanion: 'jaune', mat: 2.6 }));
    for (i = 1; i <= 4; i++) marques = marques.concat(bouees2(porte(plus([82.5, -38.4], vec(60), 50 * i), 60, 12), 'blanc', { r: 0.38, h: 0.9 }));
    DEFIS.base = { id: 'base', qui: 'ines', genre: 'vitesse', titre: 'La base de 250 m', type: 'parcours', mesure: 'vitesse', sens: 'max', seuils: [20, 18, 16], unite: 'nœuds', longueur: 250,
      vent: 20, depart: { x: -12.8, z: 16.6, cap: 60, v: 8 }, passages: g, marques: marques, chuteFin: true, limite: 120,
      regle: 'Lance-toi, puis traverse la base entre les bouées rouges. Je chronomètre les 250 mètres et je te donne ta vitesse moyenne.' };
    // --- Inès 2 : les dix secondes
    DEFIS.dix = { id: 'dix', qui: 'ines', genre: 'vitesse', titre: 'Les dix secondes', type: 'dix', mesure: 'vitesse', sens: 'max', seuils: [21.5, 19.5, 17.5], unite: 'nœuds',
      vent: 22, depart: { x: 0, z: 0, cap: 60, v: 8 }, passages: [], marques: [], duree: 120, fenetre: 10,
      regle: 'Deux minutes sur l’eau, où tu veux dans la baie. Je retiens ta meilleure vitesse moyenne sur dix secondes d’affilée. Cherche ton allure : un peu plus abattu que le travers.' };
    // --- Inès 3 : la remontée (300 m gagnés au vent)
    P1 = [200, 100]; P2 = plus(P1, AUVENT, 300);
    g = [porte(P1, VENT, 40, 'Départ'), porte(P2, VENT, 60, 'Arrivée')];
    marques = bouees2(g[0], 'bleu', { fanion: 'blanc', mat: 2.6 }).concat(bouees2(g[1], 'bleu', { fanion: 'jaune', mat: 2.8 }));
    DEFIS.remontee = { id: 'remontee', qui: 'ines', genre: 'vitesse', titre: 'La remontée', type: 'parcours', mesure: 'temps', sens: 'min', seuils: [105, 125, 210], unite: 's',
      vent: 18, depart: { x: 185.4, z: 163.3, cap: 13, v: 6 }, passages: g, marques: marques, limite: 420,
      regle: 'L’arrivée est à 300 mètres, droit dans le vent. Tu n’y arriveras pas en ligne droite : serre le vent, vire, et recommence. Le chrono part à la première porte.' };
    // --- Gaspard : parcours autour de bouées (départ lancé au près bon plein, à 58° du vent, la ligne à 65 m droit devant)
    function parcours(id, titre, vent, depart, ligne, tours, cote, seuils, regle, limite) {
      var pas = [ligne], m = [], k, n = tours.length;
      for (k = 0; k < n; k++) pas.push(virage(tours[k], k === 0 ? centre(ligne) : tours[k - 1], k === n - 1 ? centre(ligne) : tours[k + 1], cote, 'Bouée ' + (k + 1)));
      var fin = { a: ligne.a, b: ligne.b, n: ligne.n, nom: 'Arrivée', genre: 'porte', deuxSens: true }; pas.push(fin);      // l'arrivée se coupe dans les deux sens
      tours.forEach(function (t, k) { m.push(bouee(t, 'orange', { forme: 'pyramide', fanion: 'rouge', mat: 2.4, touche: 0 })); m.push({ t: 'zone', x: t[0], z: t[1], r: RAYON_BOUEE, passage: k + 1 }); });
      m = m.concat(bouees2(ligne, 'bleu', { fanion: 'jaune', mat: 2.8 }));
      m.push({ t: 'pointilles', x: ligne.a[0], z: ligne.a[1], x2: ligne.b[0], z2: ligne.b[1], w: 0.3, pas: 4, a: 0.75 });      // la ligne de départ et d'arrivée, sur l'eau
      DEFIS[id] = { id: id, qui: 'gaspard', genre: 'circuit', titre: titre, type: 'parcours', mesure: 'temps', sens: 'min', seuils: seuils, unite: 's', vent: vent, depart: depart, passages: pas, marques: m, limite: limite, cote: cote, regle: regle, tours: tours };
    }
    function centre(p) { return [(p.a[0] + p.b[0]) / 2, (p.a[1] + p.b[1]) / 2]; }
    parcours('triangle', 'Le triangle de la baie', 18, { x: 185.4, z: -226.7, cap: 13, v: 6 }, porte([200, -290], VENT, 20, 'Départ'), [[51.5, -438.5], [-30, -45], [255, -215]], 'bâbord', [210, 245, 360],
      'Un tour : la ligne, puis les bouées 1, 2 et 3 dans l’ordre, et la ligne encore. Une bouée compte dès que tu entres dans son cercle. Un bord de près, deux bords de largue : tout y passe, le virement comme l’empannage.', 600);
    // la ligne et la bouée 4 sont au sud-ouest du mouillage : on fait le tour sans passer entre les bateaux
    parcours('phare', 'Le tour du phare', 20, { x: 235.4, z: -166.7, cap: 13, v: 6 }, porte([250, -230], VENT, 20, 'Départ'), [[270, -380], [420, -530], [570, -380], [420, -170]], 'tribord', [190, 225, 330],
      'Le tour de la pointe, dans le sens des aiguilles d’une montre : quatre bouées, le phare toujours sur ta droite. Une bouée compte dès que tu entres dans son cercle. Ne coupe pas par la pointe : il y a des hauts-fonds.', 720);
    parcours('banane', 'L’aller-retour', 17, { x: 105.4, z: 3.3, cap: 13, v: 6 }, porte([120, -60], VENT, 20, 'Départ'), [plus([120, -60], AUVENT, 180), plus([120, -60], SOUSVENT, 170)], 'bâbord', [225, 255, 420],
      'Au vent, puis sous le vent : deux bouées, puis tu coupes la ligne en remontant. Une bouée compte dès que tu entres dans son cercle. Le vent est plus léger aujourd’hui : choisis bien ta wing.', 660);
  })();
  // les marques d'un défi telles qu'il faut les dessiner quand le prochain passage est le numéro i : chaque cercle de
  // bouée dit s'il est passé ('fait'), à passer maintenant ('prochain') ou plus tard ('apres')
  function marques(def, i) {
    return def.marques.map(function (m) {
      if (m.t !== 'zone') return m;
      return { t: 'zone', x: m.x, z: m.z, r: m.r, passage: m.passage, etat: m.passage < i ? 'fait' : (m.passage === i ? 'prochain' : 'apres') };
    });
  }
  var GENRES = { 'précision': 'défi de précision', 'vitesse': 'défi de vitesse', 'circuit': 'course en circuit' };
  var GAINS = [0, 30, 60, 100], NOM_MEDAILLE = ['aucune médaille', 'bronze', 'argent', 'or'];
  var BONUS = { assiste: 1, realiste: 1.25, expert: 1.5 };
  function medaille(def, v) {
    if (v === null || v === undefined) return 0;
    var s = def.seuils, i;
    for (i = 0; i < 3; i++) if (def.sens === 'min' ? v <= s[i] + 1e-9 : v >= s[i] - 1e-9) return 3 - i;
    return 0;
  }
  function ecrire(def, v) {                                // la valeur d'un résultat, en clair
    if (v === null || v === undefined) return '—';
    if (def.mesure === 'temps') return temps(v);
    if (def.mesure === 'vitesse') return fr(v, 1) + ' nœuds';
    if (def.mesure === 'fautes') return v === 0 ? 'aucune faute' : v + (v > 1 ? ' fautes' : ' faute');
    return fr(v, 1) + ' m';
  }
  function ecrireSeuil(def, i) { var s = def.seuils[i]; return def.mesure === 'temps' ? temps(s).replace(/,0$/, '') : (def.mesure === 'fautes' ? String(s) : fr(s, s % 1 ? 1 : 0)); }

  // ----- une tentative : on lui donne à chaque image l'état du rider { x, z, v (m/s), vol, chute, posture, pose }
  function Epreuve(def) {
    this.def = def; this.etat = 'attente'; this.i = 0; this.t = 0; this.t0 = null; this.chrono = 0; this.fautes = 0; this.detail = { touches: 0, manques: 0, poses: 0 };
    this.prev = null; this.valeur = null; this.raison = ''; this.evts = []; this.ecart = 0; this.ecartMax = 0; this.meilleur = 0; this.moy = 0; this.hist = []; this.cumul = 0;
    this.arret = 0; this.touche = {}; this.trace = []; this.tTrace = -9; this.enVol = false; this.dCible = null; this.app = null; this.sansDepart = false;
  }
  // croisement du segment [p, q] avec le passage : 1 = franchi dans le bon sens entre les marques, 2 = à côté (porte manquée),
  // 3 = entre les marques mais à l'envers, 0 = rien. Une bouée se franchit jusqu'à pas.portee mètres ; un passage marqué
  // deuxSens se franchit dans les deux sens.
  function croise(pas, p, q, large) {
    var ax = pas.a[0], az = pas.a[1], ux = pas.b[0] - ax, uz = pas.b[1] - az, L = Math.sqrt(ux * ux + uz * uz); ux /= L; uz /= L;
    var nx = -uz, nz = ux, d0 = (p[0] - ax) * nx + (p[1] - az) * nz, d1 = (q[0] - ax) * nx + (q[1] - az) * nz;
    if ((d0 > 0) === (d1 > 0) || d0 === d1) return 0;
    var k = d0 / (d0 - d1), x = p[0] + (q[0] - p[0]) * k, z = p[1] + (q[1] - p[1]) * k, s = (x - ax) * ux + (z - az) * uz;
    var dedans = s >= 0 && s <= (pas.portee || L);
    if (((q[0] - p[0]) * pas.n[0] + (q[1] - p[1]) * pas.n[1]) <= 0) return dedans ? (pas.deuxSens ? 1 : 3) : 0;      // dans l'autre sens
    if (dedans) return 1;
    return (large && s > -large && s < L + large) ? 2 : 0;
  }
  // Une bouée dépassée sans être entré dans son cercle : on le dit, une fois par approche. Il faut être venu à moins de
  // 60 m (en s'étant rapproché d'au moins 20 m), repartir de 15 m, et se trouver derrière la bouée (du côté où l'on va
  // ensuite) : tant qu'on est devant elle, on peut encore la contourner au large, ou finir son louvoyage.
  Epreuve.prototype.approche = function (pas, dd, p) {
    var a = this.app, derriere = (p[0] - pas.bouee[0]) * pas.n[0] + (p[1] - pas.bouee[1]) * pas.n[1] > 0;
    if (!a || a.i !== this.i) a = this.app = { i: this.i, vient: true, pres: dd, loin: dd };
    if (a.vient) {
      if (dd < a.pres) a.pres = dd;
      else if (dd > a.pres + 15 && a.pres < 60 && a.loin - a.pres > 20 && derriere) {
        this.evts.push({ type: 'loin', i: this.i, nom: pas.nom, d: Math.round(a.pres) }); a.vient = false; a.loin = dd;
      } else if (dd > a.pres + 70) { a.vient = false; a.loin = dd; }                     // reparti sans l'avoir dépassée
    } else if (dd > a.loin) a.loin = dd;
    else if (dd < a.loin - 15) { a.vient = true; a.pres = dd; }
  };
  Epreuve.prototype.fin = function (ok, valeur, raison) { this.etat = ok ? 'fini' : 'rate'; this.valeur = ok ? valeur : null; this.raison = raison || ''; this.evts.push({ type: ok ? 'fini' : 'rate', raison: raison || '' }); };
  Epreuve.prototype.faute = function (genre) { this.fautes++; this.detail[genre]++; this.evts.push({ type: 'faute', genre: genre }); };
  Epreuve.prototype.pas = function (r, dt) {
    var d = this.def, p = [r.x, r.z], prev = this.prev || p, i, c, m, dx, dz;
    this.evts = [];
    if (this.etat === 'fini' || this.etat === 'rate') return this.evts;
    this.t += dt;
    if (this.t0 !== null) this.chrono = this.t - this.t0;
    if (this.t - this.tTrace > 0.5) { this.trace.push([r.x, r.z]); this.tTrace = this.t; if (this.trace.length > 1500) this.trace.shift(); }
    if (r.vol) this.enVol = true;
    // chute
    if (r.chute && d.chuteFin) { this.fin(false, null, 'chute'); this.prev = p; return this.evts; }
    // bouées touchées (défis de précision)
    for (i = 0; i < d.marques.length; i++) {
      m = d.marques[i]; if (!m.touche) continue;
      dx = r.x - m.x; dz = r.z - m.z; c = dx * dx + dz * dz;
      if (c < m.touche * m.touche) { if (!this.touche[i] && this.etat === 'course') { this.touche[i] = true; this.faute('touches'); } }
      else if (c > 16) this.touche[i] = false;
    }
    if (d.poseFaute && r.pose && this.etat === 'course') this.faute('poses');
    if (d.type === 'parcours' || d.type === 'alignement') {
      var pas = d.passages[this.i], x, dd;
      if (pas) {
        x = croise(pas, prev, p, pas.manque === 'faute' ? 45 : (pas.genre === 'porte' ? 60 : 0));
        if (this.i === 0 && d.tours) {                                   // pas encore parti, et déjà dans le cercle de la première bouée
          dd = dist(p, d.tours[0]);
          if (dd <= RAYON_BOUEE) { if (!this.sansDepart) { this.sansDepart = true; this.evts.push({ type: 'sansdepart', i: 0, nom: 'Bouée 1' }); } }
          else if (dd > RAYON_BOUEE + 30) this.sansDepart = false;
        }
        if (pas.genre === 'virage') {
          dd = dist(p, pas.bouee);
          if (dd <= pas.rayon) x = 1;                                    // dans le cercle de la bouée : elle compte
          else if (x !== 1) { x = 0; this.approche(pas, dd, p); }        // ni dans le cercle, ni contournée : est-il passé trop loin ?
        } else if (x === 3) { x = 0; this.evts.push({ type: 'envers', i: this.i, nom: pas.nom }); }
        else if (x === 2 && (pas.manque !== 'faute' || this.etat !== 'course')) { x = 0; this.evts.push({ type: 'acote', i: this.i, nom: pas.nom }); }
        if (x === 2 && this.etat === 'course') this.faute('manques');
        if (x === 1 || (x === 2 && this.etat === 'course')) {
          if (this.i === 0) { this.etat = 'course'; this.t0 = this.t; this.chrono = 0; this.evts.push({ type: 'depart' }); }
          this.evts.push({ type: 'passage', i: this.i, nom: pas.nom, manque: x === 2 });
          this.i++;
          if (this.i >= d.passages.length) {
            if (d.type === 'alignement') this.fin(true, Math.round(this.ecartMax * 10) / 10);
            else if (d.mesure === 'temps') this.fin(true, Math.round(this.chrono * 10) / 10);
            else if (d.mesure === 'vitesse') this.fin(true, Math.round(d.longueur / Math.max(this.chrono, 0.1) / KN * 10) / 10);
            else this.fin(true, this.fautes);
          }
        }
      }
      if (d.type === 'alignement' && this.etat === 'course') {
        var A = d.axe[0], B = d.axe[1], u = norme([B[0] - A[0], B[1] - A[1]]);
        this.ecart = (r.x - A[0]) * (-u[1]) + (r.z - A[1]) * u[0];                      // > 0 : à droite de la route
        if (Math.abs(this.ecart) > this.ecartMax) this.ecartMax = Math.abs(this.ecart);
        if (this.ecartMax > d.sortie) this.fin(false, null, 'sortie');
      }
      if (d.mesure === 'vitesse' && this.etat === 'course') this.moy = dist(p, [(d.passages[0].a[0] + d.passages[0].b[0]) / 2, (d.passages[0].a[1] + d.passages[0].b[1]) / 2]) / Math.max(this.chrono, 0.2) / KN;
    } else if (d.type === 'dix') {
      if (this.etat === 'attente') { this.etat = 'course'; this.t0 = this.t; this.evts.push({ type: 'depart' }); }
      this.cumul += r.v * dt; this.hist.push([this.t, this.cumul]);
      while (this.hist.length > 2 && this.hist[1][0] <= this.t - d.fenetre) this.hist.shift();
      if (this.t - this.hist[0][0] >= d.fenetre - 0.05) {
        this.moy = (this.cumul - this.hist[0][1]) / (this.t - this.hist[0][0]) / KN;
        if (this.moy > this.meilleur) this.meilleur = this.moy;
      } else this.moy = 0;
      if (this.chrono >= d.duree) this.fin(true, Math.round(this.meilleur * 10) / 10);
    } else if (d.type === 'accostage') {
      if (this.etat === 'attente') { this.etat = 'course'; this.t0 = this.t; this.evts.push({ type: 'depart' }); }
      this.dCible = dist(p, d.cible);
      var calme = !r.vol && !r.chute && r.v < 1.0 && r.posture !== 'swim';
      this.arret = calme && this.enVol && this.dCible <= d.zone ? this.arret + dt : 0;       // plus loin, on peut repartir
      if (this.arret > 1.5) this.fin(true, Math.round(this.dCible * 10) / 10);
    }
    if ((this.etat === 'course' || this.etat === 'attente') && d.limite && this.t > d.limite + (this.t0 === null ? 60 : 0)) this.fin(false, null, 'temps');
    this.prev = p;
    return this.evts;
  };
  // ce qu'il faut afficher pendant le défi
  Epreuve.prototype.suivant = function () { return this.def.passages[this.i] || null; };
  var RAISONS = { chute: 'Une chute, et le défi s’arrête là.', sortie: 'Tu es sorti de l’alignement.', temps: 'Le temps est écoulé.', abandon: 'Défi abandonné.' };

  // ------------------------------------------------------------------
  // La partie : crédits, matériel, médailles
  // ------------------------------------------------------------------
  function nouvellePartie() {
    return { v: 1, credits: 0, possede: ['w60', 'f2000', 'b120', 'm75', 's300'], monte: { wing: 'w60', foil: 'f2000', planche: 'b120', mat: 'm75', stab: 's300' }, defis: {}, drapeaux: {}, dernier: null };
  }
  // remet d'aplomb une partie relue du stockage (pièces inconnues, valeurs absurdes)
  function valider(o) {
    var p = nouvellePartie(), k, r;
    if (!o || typeof o !== 'object') return p;
    if (typeof o.credits === 'number' && isFinite(o.credits)) p.credits = Math.max(0, Math.round(o.credits));
    if (Array.isArray(o.possede)) o.possede.forEach(function (id) { if (PIECES[id] && p.possede.indexOf(id) < 0) p.possede.push(id); });
    if (o.monte) for (r in p.monte) if (PIECES[o.monte[r]] && PIECES[o.monte[r]].rayon === r && p.possede.indexOf(o.monte[r]) >= 0) p.monte[r] = o.monte[r];
    if (o.defis) for (k in o.defis) if (DEFIS[k] && o.defis[k]) {
      var e = o.defis[k];
      p.defis[k] = { m: clamp(Math.round(e.m) || 0, 0, 3), record: typeof e.record === 'number' ? e.record : null, gagne: Math.max(0, Math.round(e.gagne) || 0), essais: Math.max(0, Math.round(e.essais) || 0) };
    }
    if (o.drapeaux) for (k in o.drapeaux) if (o.drapeaux[k]) p.drapeaux[k] = true;
    if (typeof o.dernier === 'string' && DEFIS[o.dernier]) p.dernier = o.dernier;
    return p;
  }
  function acheter(p, id) {
    var pc = PIECES[id];
    if (!pc) return { ok: false, raison: 'inconnue' };
    if (p.possede.indexOf(id) >= 0) return { ok: false, raison: 'possede' };
    if (p.credits < pc.prix) return { ok: false, raison: 'credits', manque: pc.prix - p.credits };
    p.credits -= pc.prix; p.possede.push(id); p.monte[pc.rayon] = id;
    return { ok: true };
  }
  function reprise(id) { return Math.floor(PIECES[id].prix / 2); }
  function revendre(p, id) {
    var pc = PIECES[id], i = p.possede.indexOf(id);
    if (!pc || i < 0) return { ok: false, raison: 'absente' };
    if (pc.ecole) return { ok: false, raison: 'ecole' };
    if (p.monte[pc.rayon] === id) return { ok: false, raison: 'montee' };
    p.possede.splice(i, 1); p.credits += reprise(id);
    return { ok: true, gain: reprise(id) };
  }
  function monter(p, id) {
    var pc = PIECES[id];
    if (!pc || p.possede.indexOf(id) < 0) return { ok: false };
    p.monte[pc.rayon] = id; return { ok: true };
  }
  function medailleDe(p, id) { return p.defis[id] ? p.defis[id].m : 0; }
  // un défi s'ouvre quand le précédent du même personnage a rapporté une médaille
  function ouvert(p, id) {
    if (!p.drapeaux.kit) return false;
    var l = ORDRE_DEFIS[DEFIS[id].qui], i = l.indexOf(id);
    return i === 0 || medailleDe(p, l[i - 1]) > 0;
  }
  function boueesPosees(p) { var n = 0, k; for (k in DEFIS) if (medailleDe(p, k) > 0) n++; return n; }
  function compte(p) { var c = [0, 0, 0, 0], k; for (k in DEFIS) c[medailleDe(p, k)]++; return c; }
  // enregistre une tentative ; niveau = pilotage (assiste, realiste, expert). Renvoie ce qui a changé.
  function enregistrer(p, id, valeur, niveau) {
    var d = DEFIS[id], e = p.defis[id] || (p.defis[id] = { m: 0, record: null, gagne: 0, essais: 0 }), m = medaille(d, valeur), avant = e.m, bouee = false;
    e.essais++; p.dernier = id;
    var record = valeur !== null && valeur !== undefined && (e.record === null || (d.sens === 'min' ? valeur < e.record : valeur > e.record));
    if (record) e.record = valeur;
    var du = Math.round(GAINS[m] * (BONUS[niveau] || 1)), gain = Math.max(0, du - e.gagne);
    if (gain > 0) { e.gagne += gain; p.credits += gain; }
    if (m > e.m) { if (e.m === 0) bouee = true; e.m = m; }
    return { medaille: m, avant: avant, gain: gain, record: record, bouee: bouee, bouees: boueesPosees(p), ouvre: suivantOuvert(p, id, avant) };
  }
  function suivantOuvert(p, id, avant) {                  // le défi que cette médaille vient d'ouvrir, s'il y en a un
    var l = ORDRE_DEFIS[DEFIS[id].qui], i = l.indexOf(id);
    return (avant === 0 && medailleDe(p, id) > 0 && i < l.length - 1) ? l[i + 1] : null;
  }

  // ------------------------------------------------------------------
  // Les gens du port et ce qu'ils disent
  // ------------------------------------------------------------------
  var GENS = {
    odile: { nom: 'Odile', role: 'marchande, Le Hangar', lieu: 'Le Hangar' },
    nour: { nom: 'Nour', role: 'monitrice de l’école de wing', lieu: 'L’école de wing' },
    basile: { nom: 'Basile', role: 'gardien du phare', lieu: 'Le phare' },
    ines: { nom: 'Inès', role: 'chronométreuse du port', lieu: 'Le bout de la jetée' },
    gaspard: { nom: 'Gaspard', role: 'président du club nautique', lieu: 'Le club nautique' }
  };
  var ACCUEIL = {
    basile: ['Trente ans que je regarde passer les voiles depuis là-haut. Je reconnais tout de suite ceux qui savent où ils vont.', 'À chaque médaille que tu décroches dans la baie, je remouille une bouée de la Traversée. Il y en a neuf.'],
    ines: ['Ici, c’est moi qui tiens le chrono. Et le tableau des records du port, là, sur la porte de la cabane.', 'La vitesse, ce n’est pas border comme une brute. C’est une allure, une hauteur de vol, et de la patience.'],
    gaspard: ['Le club n’a plus couru la Traversée du Phare depuis la tempête. Les bouées sont au fond, les coureurs sont partis.', 'Fais-moi voir que tu sais tourner autour de trois bouées, et on en reparle.']
  };
  var APRES = {       // commentaires après un défi, par personnage : [raté, bronze, argent, or]
    basile: ['Ce n’est rien. La mer ne t’attend pas, mais moi oui : recommence.', 'C’est passé, de justesse. Regarde plus loin devant toi, pas le bout de ta planche.', 'Du travail propre. Il te manque juste un peu de calme.', 'Voilà quelqu’un qui sait où il va. Je descends mouiller une bouée.'],
    ines: ['Pas de temps, pas de record. On remet ça.', 'C’est dans le tableau, tout en bas. Abats un peu plus, laisse le foil courir.', 'Joli. Tu perds encore de la vitesse quand tu corriges ta hauteur.', 'Ça, c’est un temps. Je l’écris à la craie, en gros.'],
    gaspard: ['Un parcours, ça se finit. Reviens quand tu veux.', 'Tu as bouclé le tour, c’est déjà ça. Tes virements te coûtent cher.', 'Belle course. Garde ta vitesse dans les empannages, et l’or est à toi.', 'Bravo ! Avec des tours comme celui-là, la Traversée aura fière allure.']
  };
  // Dialogue d'un personnage selon l'état de la partie. Renvoie { qui, texte: [répliques], choix: [{ t, a, ... }] }.
  function dialogue(p, qui) {
    var l, i, d, ch = [], n = boueesPosees(p);
    if (qui === 'odile') {
      if (!p.drapeaux.kit) return { qui: qui, texte: ['Tu arrives pour la saison ? Le vieux kit de l’école dort au fond du hangar : une planche de 120 litres, un foil de 2000, une wing de 6 mètres.',
        'Je te le prête. En échange, tu m’aides à remettre la Traversée du Phare sur pied. Chacun au port en détient un morceau, et chacun voudra d’abord te voir naviguer.'],
        choix: [{ t: 'Marché conclu', a: 'kit' }, { t: 'Parle-moi de la Traversée', a: 'traversee' }] };
      return { qui: qui, texte: [n >= 9 ? 'Neuf bouées à l’eau ! Je n’y croyais plus. Viens voir ce que j’ai reçu, tu l’as bien gagné.' : 'Ton matériel est en haut de la cale. Si tu veux autre chose, tout est là : je te dis ce que chaque pièce te fait gagner, et ce qu’elle te fait perdre.'],
        choix: [{ t: 'Voir le matériel', a: 'boutique' }, { t: 'Parle-moi de la Traversée', a: 'traversee' }, { t: 'À plus tard', a: 'fin' }] };
    }
    if (qui === 'nour') {
      return { qui: qui, texte: [p.drapeaux.kit ? 'L’école rouvre au lagon dès que la saison est lancée. En attendant, je peux te rappeler les gestes : le départ à genoux, le décollage, le virement.' : 'Bienvenue à Anse-au-Vent ! Si tu cherches du matériel, va voir Odile au Hangar, le grand bâtiment rouge.',
        'Un conseil qui vaut pour tout : en vol, penche-toi du côté du vent. Sinon c’est la wing qui choisit ta route, et elle choisit toujours de descendre.'],
        choix: [{ t: 'Rappelle-moi les commandes', a: 'aide' }, { t: 'Merci, Nour', a: 'fin' }] };
    }
    if (!p.drapeaux.kit) return { qui: qui, texte: ['Tu es nouveau ici. Sans matériel, tu n’iras pas loin : va d’abord voir Odile, au Hangar.'], choix: [{ t: 'J’y vais', a: 'fin' }] };
    l = ORDRE_DEFIS[qui];
    for (i = 0; i < l.length; i++) {
      d = DEFIS[l[i]];
      if (ouvert(p, l[i])) ch.push({ t: d.titre, a: 'defi', id: l[i], m: medailleDe(p, l[i]), neuf: !p.defis[l[i]] });
      else ch.push({ t: d.titre, a: 'ferme', id: l[i], ferme: true });
    }
    ch.push({ t: 'Plus tard', a: 'fin' });
    var txt = !p.drapeaux['vu_' + qui] ? ACCUEIL[qui] : [qui === 'gaspard' && n >= 9 ? 'Neuf bouées, neuf médailles : la Traversée du Phare peut se courir. Elle partira du lagon, quand l’école aura rouvert et que le large sera balisé. Tu es le premier inscrit.' : 'Alors, qu’est-ce que ce sera ?'];
    return { qui: qui, texte: txt, choix: ch, vu: 'vu_' + qui };
  }
  var TRAVERSEE = ['La Traversée du Phare, c’était la course du pays : départ du lagon, toute la baie, le tour de la tourelle au large, et retour à la jetée.',
    'Une tempête a emporté les neuf bouées du parcours. Basile en remouille une à chaque médaille gagnée dans la baie : trois défis chez lui, trois chez Inès, trois chez Gaspard.'];

  return { DEG: DEG, KN: KN, VENT: VENT, fr: fr, temps: temps, vec: vec, plus: plus, dist: dist, capDe: capDe,
           RAYONS: RAYONS, PIECES: PIECES, ORDRE: ORDRE, KIT_ECOLE: KIT_ECOLE, kitSpec: kitSpec, cleKit: cleKit, ligneKit: ligneKit, reprise: reprise,
           Mesure: Mesure, vitesseTenue: vitesseTenue, piloteCap: piloteCap,
           DEFIS: DEFIS, ORDRE_DEFIS: ORDRE_DEFIS, GENRES: GENRES, GAINS: GAINS, BONUS: BONUS, NOM_MEDAILLE: NOM_MEDAILLE, RAISONS: RAISONS, medaille: medaille, ecrire: ecrire, ecrireSeuil: ecrireSeuil,
           Epreuve: Epreuve, croise: croise, porte: porte, virage: virage, marques: marques, RAYON_BOUEE: RAYON_BOUEE, PORTEE_BOUEE: PORTEE_BOUEE,
           nouvellePartie: nouvellePartie, valider: valider, acheter: acheter, revendre: revendre, monter: monter, medailleDe: medailleDe, ouvert: ouvert,
           boueesPosees: boueesPosees, compte: compte, enregistrer: enregistrer,
           GENS: GENS, APRES: APRES, TRAVERSEE: TRAVERSEE, dialogue: dialogue };
});
