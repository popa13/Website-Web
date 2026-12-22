/*
 * FoilDefis — les épreuves du jeu, sans affichage : le matériel à débloquer, les parcours (marques, passages, fautes, chronos, médailles), les
 * épreuves de chaque lieu (défis, courses, Grands Prix), les rivaux, et la progression du Tour du monde avec sa sauvegarde.
 * ------------------------------------------------------------------
 * Aucune dépendance : ce fichier tourne aussi sous Node (tests/defis.js, qui fait boucler toutes les épreuves par le pilote de js/pilote.js).
 * L'affichage et les commandes sont dans js/course.js (sur l'eau), js/tour.js (Tour du monde) et js/versus.js.
 *
 * Repères : x = est, z = sud, en mètres ; un cap se compte depuis le nord (0 = nord, 90 = est) ; un vent, d'où il vient.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.FoilDefis = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var DEG = Math.PI / 180, KN = 0.514444, VENT = 315;
  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function fr(x, d) { return x.toFixed(d === undefined ? 1 : d).replace('.', ','); }
  // (arrondi au dixième d'abord : jusqu'à la 5.1, 59,96 s s'écrivait « 0:60,0 »)
  function temps(t) { var d = Math.round(t * 10), m = Math.floor(d / 600), s = (d - 600 * m) / 10; return m + ':' + (s < 10 ? '0' : '') + fr(s, 1); }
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
  // Passages et marques
  // ------------------------------------------------------------------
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

  function centre(p) { return p.bouee ? p.bouee : [(p.a[0] + p.b[0]) / 2, (p.a[1] + p.b[1]) / 2]; }

  // ------------------------------------------------------------------
  // Des parcours écrits dans le repère du vent. P(u, r) : u mètres au vent du point c, r mètres sur la droite quand on fait face au vent.
  // Chaque fonction rend la géométrie d'une épreuve : départ, passages, marques à dessiner, longueur.
  // ------------------------------------------------------------------
  function repere(dir, c) { var U = vec(dir), R = vec(dir + 90); return function (u, r) { return [c[0] + U[0] * u + R[0] * r, c[1] + U[1] * u + R[1] * r]; }; }
  function entre(a, b) { return capDe([b[0] - a[0], b[1] - a[1]]); }
  function lignes(l, col, o) {                             // une ligne sur l'eau : deux bouées, un pointillé entre elles
    return bouees2(l, col, o).concat([{ t: 'pointilles', x: l.a[0], z: l.a[1], x2: l.b[0], z2: l.b[1], w: 0.3, pas: 4, a: 0.75 }]);
  }
  // Un tracé : départ lancé en dep vers la première marque, les marques pts (tours fois), puis l'arrivée fin, coupée au cap capFin.
  function trace(dep, pts, tours, fin, capFin, o) {
    o = o || {};
    var n = pts.length, pas = [], m = [], k, i, L = 0, prec = dep, cap = entre(dep, n ? pts[0] : fin), arr = porte(fin, capFin, o.demi || 24, 'Arrivée'), dl = porte(dep, cap, 26);
    for (k = 0; k < tours; k++) for (i = 0; i < n; i++) {
      var suiv = i < n - 1 ? pts[i + 1] : (k < tours - 1 ? pts[0] : fin), nom = n > 1 || tours > 1 ? 'Bouée ' + (i + 1) : 'Bouée';
      pas.push(virage(pts[i], prec, suiv, o.cote || 'bâbord', nom)); L += dist(prec, pts[i]); prec = pts[i];
    }
    L += dist(prec, fin); arr.deuxSens = true; pas.push(arr);
    pts.forEach(function (p, i) {
      var l = []; for (k = 0; k < tours; k++) l.push(k * n + i);
      m.push(bouee(p, 'orange', { forme: 'pyramide', fanion: 'rouge', mat: 2.4, touche: 0 })); m.push({ t: 'zone', x: p[0], z: p[1], r: RAYON_BOUEE, pas: l });
    });
    if (dist(dep, fin) > 60) m = m.concat(lignes(dl, 'blanc', { r: 0.55, h: 1.5, fanion: 'blanc', mat: 1.9 }));
    m = m.concat(lignes(arr, 'bleu', { fanion: 'jaune', mat: 2.8 }));
    return { type: 'parcours', mesure: 'temps', sens: 'min', unite: 's', top: true, depart: { x: dep[0], z: dep[1], cap: cap, v: 7 }, passages: pas, marques: m, tours: pts, nTours: tours, parTour: n, longueur: Math.round(L), fermee: n > 1 && dist(dep, fin) < 60, gen: [dep, pts, fin, capFin, o] };
  }
  // la même épreuve en n tours, si son parcours se referme (mode Versus)
  function refaire(d, n) { if (!d.fermee || n === d.nTours) return d; var g = d.gen, t = trace(g[0], g[1], n, g[2], g[3], g[4]), o = {}, k; for (k in d) o[k] = d[k]; ['passages', 'marques', 'nTours', 'longueur'].forEach(function (q) { o[q] = t[q]; }); return o; }
  // d'un point à un autre, en ligne droite ; des paires de petites bouées comptent les 200 mètres. twa : le cap, compté depuis le vent.
  function ligneDroite(dir, dep, twa, L, o) {
    var cap = dir + twa, fin = plus(dep, vec(cap), L), t = trace(dep, [], 1, fin, cap, o), i;
    for (i = 1; i * 200 < L - 60; i++) t.marques = t.marques.concat(bouees2(porte(plus(dep, vec(cap), 200 * i), cap, 24), 'blanc', { r: 0.38, h: 0.9 }));
    return t;
  }
  // de A à B par des passages obligés (la passe d'un récif)
  function parPortes(pts, demis, o) {
    var t = trace(pts[0], [], 1, pts[pts.length - 1], entre(pts[pts.length - 2], pts[pts.length - 1]), o), i, p, l = [];
    t.longueur = 0; for (i = 1; i < pts.length; i++) t.longueur += Math.round(dist(pts[i - 1], pts[i]));
    for (i = 1; i < pts.length - 1; i++) { p = porte(pts[i], entre(pts[i - 1], pts[i + 1]), demis[i - 1], 'Porte ' + i); l.push(p); t.marques = t.marques.concat(bouees2(p, 'rouge', { fanion: 'rouge', mat: 2.4 })); }
    t.passages = l.concat(t.passages); t.depart.cap = entre(pts[0], pts[1]); return t;
  }
  // aller-retour : une bouée au bout d'un bord de travers, ou deux que l'on tourne plusieurs fois
  function allerRetour(dir, c, L, tours, o) {
    var P = repere(dir, c), a = P(4, L), b = P(-4, -L * 0.42);
    return tours > 1 ? trace(P(0, 0), [a, b], tours - 1, P(0, 0), dir + 90, o) : trace(P(0, 0), [a], 1, P(0, 0), dir - 90, o);
  }
  // triangle : un bord de près à 60° du vent, un de largue à 140°, un de travers ; k donne la taille (620 m de tour pour k = 1)
  function triangle(dir, c, k, tours, o) {
    var P = repere(dir, c), A = P(0, 0), B = P(100 * k, -173 * k), C = P(-15 * k, -270 * k), d = Math.min(150, 135 * k), dep = P(-15 * k * d / (270 * k), -d);
    return trace(dep, [A, B, C], tours, dep, entre(C, A), o);
  }
  // slalom : n bouées en quinconce en descendant le vent, à 107° ; un empannage à chacune
  function quinconce(dir, c, n, du, dr, o) {
    var P = repere(dir, c), l = [], i, s = 1; for (i = 0; i < n; i++) { l.push(P(-du * (i + 0.5), s * dr)); s = -s; }
    return trace(P(0, -dr * 0.75), l, 1, P(-du * (n + 0.35), 0), entre(l[n - 1], P(-du * (n + 0.35), 0)), o);
  }
  // aller au vent, retour sous le vent
  function auVent(dir, c, haut, bas, tours, o) { var P = repere(dir, c), t = trace(P(-52, -83), [P(haut, 0), P(-bas, 0)], tours, P(0, 0), dir, o); t.depart.cap = dir + 58; t.depart.v = 6.5; return t; }
  // droit dans le vent
  function montee(dir, c, L, o) {
    var P = repere(dir, c), t = trace(P(-30, -48), [], 1, P(L, 0), dir, { demi: 60 }); t.depart.cap = dir + 58; t.depart.v = 6.5; t.longueur = L;
    t.marques = lignes(porte(P(0, 0), dir, 40), 'blanc', { r: 0.55, h: 1.5, fanion: 'blanc', mat: 1.9 }).concat(lignes(t.passages[0], 'bleu', { fanion: 'jaune', mat: 2.8 })); void o; return t;
  }
  // base de vitesse : deux portes, L mètres entre elles, au cap dir + twa ; on s'élance sur 110 m
  function base(dir, c, twa, L) {
    var cap = dir + twa, g = [porte(c, cap, 12, 'Entrée'), porte(plus(c, vec(cap), L), cap, 12, 'Arrivée')], d = plus(c, vec(cap), -110), m = bouees2(g[0], 'rouge', { fanion: 'blanc', mat: 2.6 }).concat(bouees2(g[1], 'rouge', { fanion: 'jaune', mat: 2.6 })), i;
    for (i = 1; i * 50 < L; i++) m = m.concat(bouees2(porte(plus(c, vec(cap), 50 * i), cap, 12), 'blanc', { r: 0.38, h: 0.9 }));
    return { type: 'parcours', mesure: 'vitesse', sens: 'max', unite: 'nœuds', longueur: L, depart: { x: d[0], z: d[1], cap: cap, v: 8 }, passages: g, marques: m, chuteFin: true, limite: 120 };
  }
  function dixSecondes(dir, c, twa) { return { type: 'dix', mesure: 'vitesse', sens: 'max', unite: 'nœuds', depart: { x: c[0], z: c[1], cap: dir + twa, v: 8 }, passages: [], marques: [], duree: 90, fenetre: 10 }; }
  // n portes étroites, en ligne brisée de part et d'autre du travers : 65° du vent, puis 115°, et ainsi de suite
  function portes(dir, c, n, sens, demi) {
    var p = c, l = [], m = [], i, cap = dir + 90 * sens;
    for (i = 0; i < n; i++) { var g = porte(p, cap, demi || 4.6, i === n - 1 ? 'Arrivée' : 'Porte ' + (i + 1)); g.manque = 'faute'; l.push(g); p = plus(p, vec(dir + sens * (i % 2 ? 65 : 115)), 33.1); }
    l.forEach(function (g, k) { m = m.concat(bouees2(g, 'jaune', { r: 0.6, h: 1.7, fanion: k === n - 1 ? 'jaune' : 'rouge', mat: 1.9, touche: 1.1 })); });
    var d = plus(c, vec(dir + 65 * sens), -58);
    return { type: 'parcours', mesure: 'fautes', sens: 'min', unite: 'faute', depart: { x: d[0], z: d[1], cap: dir + 65 * sens, v: 7 }, passages: l, marques: m, chuteFin: true, poseFaute: true, limite: 150 };
  }

  var BAIE = null;

  // ------------------------------------------------------------------
  // Les neuf défis d'Anse-au-Vent. Ceux au temps partent au top, 65 m avant la ligne bleue, à 58° du vent.
  // seuils : [or, argent, bronze]
  // ------------------------------------------------------------------
  (function () {
    var g, i, pts, marques, P1, P2, AUVENT = vec(VENT), SOUSVENT = vec(VENT + 180), DEFIS = {};
    // --- Basile 1 : le slalom du mouillage (six portes entre les bateaux)
    pts = [[210.05, -174.95], [241.15, -186.25], [252.45, -217.35], [283.55, -228.65], [294.85, -259.75], [325.95, -271.05]];
    g = pts.map(function (c, k) { var p = porte(c, 45, 4.6, k === 5 ? 'Arrivée' : 'Porte ' + (k + 1)); p.manque = 'faute'; return p; });
    marques = []; g.forEach(function (p, k) { marques = marques.concat(bouees2(p, 'jaune', { r: 0.6, h: 1.7, fanion: k === 5 ? 'jaune' : 'rouge', mat: 1.9, touche: 1.1 })); });
    DEFIS.slalom = { id: 'slalom', genre: 'precision', titre: 'Le slalom du mouillage', type: 'parcours', mesure: 'fautes', sens: 'min', seuils: [0, 1, 3], unite: 'faute',
      vent: 16, depart: { x: 167.8, z: -159.6, cap: 70, v: 7 }, passages: g, marques: marques, chuteFin: true, poseFaute: true, limite: 150,
      regle: 'Passe les six portes dans l’ordre, entre les deux bouées jaunes. Une bouée touchée, une porte manquée ou la planche posée sur l’eau : une faute. Une chute, et c’est fini.' };
    // --- Basile 2 : l'alignement du phare (tenir une route à quelques mètres près)
    P1 = [-111.3, -237.6]; P2 = plus(P1, vec(75), 400);
    marques = bouees2(porte(P1, 75, 20), 'blanc', { r: 0.5, h: 1.4, fanion: 'rouge', mat: 1.8 }).concat(bouees2(porte(P2, 75, 20), 'blanc', { r: 0.5, h: 1.4, fanion: 'jaune', mat: 1.8 }));
    marques.push({ t: 'pointilles', x: P1[0], z: P1[1], x2: P2[0], z2: P2[1], w: 0.22, pas: 10, a: 0.7 });
    marques.push(bouee(plus(P2, vec(75), 30), 'jaune', { r: 0.9, h: 3.4, fanion: 'jaune', mat: 2.6 }));
    DEFIS.alignement = { id: 'alignement', genre: 'precision', titre: 'L’alignement du phare', type: 'alignement', mesure: 'ecart', sens: 'min', seuils: [3, 6, 12], unite: 'm',
      vent: 18, depart: { x: -178.9, z: -219.5, cap: 75, v: 7.5 }, axe: [P1, P2], sortie: 25, passages: [porte(P1, 75, 20, 'Entrée'), porte(P2, 75, 20, 'Sortie')], marques: marques, chuteFin: true, limite: 150,
      regle: 'Sur 400 mètres, garde la grosse bouée jaune sous le phare : c’est l’alignement. C’est ton plus grand écart à la ligne qui compte. C’est ta carre qui tient la route, pas la wing.' };
    // --- Basile 3 : l'accostage (s'arrêter dans la cible, au bout de la jetée)
    P1 = [310.4, -270.4];
    DEFIS.accostage = { id: 'accostage', genre: 'precision', titre: 'L’accostage', type: 'accostage', mesure: 'distance', sens: 'min', seuils: [3, 7, 12], unite: 'm',
      vent: 15, depart: { x: 103.6, z: -195.6, cap: 70, v: 7.5 }, cible: P1, rayon: 12, zone: 25, passages: [], marques: [{ t: 'cible', x: P1[0], z: P1[1], r: 12 }, bouee(P1, 'jaune', { r: 0.3, h: 0.8 })], chuteFin: true, limite: 150,
      regle: 'Arrive en vol, lâche la wing à temps, pose la planche et arrête-toi dans la cible, au bout de la jetée. C’est la distance au centre qui compte, une fois à l’arrêt. Debout sans vitesse, on tombe : mets-toi à genoux.' };
    // --- Inès 1 : la base de vitesse de 250 m
    g = [porte([82.5, -38.4], 60, 12, 'Entrée'), porte([299, -163.4], 60, 12, 'Arrivée')];
    marques = bouees2(g[0], 'rouge', { fanion: 'blanc', mat: 2.6 }).concat(bouees2(g[1], 'rouge', { fanion: 'jaune', mat: 2.6 }));
    for (i = 1; i <= 4; i++) marques = marques.concat(bouees2(porte(plus([82.5, -38.4], vec(60), 50 * i), 60, 12), 'blanc', { r: 0.38, h: 0.9 }));
    DEFIS.base = { id: 'base', genre: 'vitesse', titre: 'La base de 250 m', type: 'parcours', mesure: 'vitesse', sens: 'max', seuils: [20, 18, 16], unite: 'nœuds', longueur: 250,
      vent: 20, depart: { x: -12.8, z: 16.6, cap: 60, v: 8 }, passages: g, marques: marques, chuteFin: true, limite: 120,
      regle: 'Lance-toi, puis traverse la base entre les bouées rouges. C’est ta vitesse moyenne sur les 250 mètres qui compte.' };
    // --- Inès 2 : les dix secondes
    DEFIS.dix = { id: 'dix', genre: 'vitesse', titre: 'Les dix secondes', type: 'dix', mesure: 'vitesse', sens: 'max', seuils: [21.5, 19.5, 17.5], unite: 'nœuds',
      vent: 22, depart: { x: 0, z: 0, cap: 60, v: 8 }, passages: [], marques: [], duree: 120, fenetre: 10,
      regle: 'Deux minutes sur l’eau, où tu veux dans la baie. On retient ta meilleure vitesse moyenne sur dix secondes d’affilée. Cherche ton allure : un peu plus abattu que le travers.' };
    // --- Inès 3 : la remontée (300 m gagnés au vent)
    P1 = [200, 100]; P2 = plus(P1, AUVENT, 300);
    g = [porte(P2, VENT, 60, 'Arrivée')];
    marques = bouees2(porte(P1, VENT, 40), 'bleu', { fanion: 'blanc', mat: 2.6 }).concat(bouees2(g[0], 'bleu', { fanion: 'jaune', mat: 2.8 }));
    DEFIS.remontee = { id: 'remontee', genre: 'chrono', top: true, titre: 'La remontée', type: 'parcours', mesure: 'temps', sens: 'min', seuils: [105, 125, 210], unite: 's',
      vent: 18, depart: { x: 185.4, z: 163.3, cap: 13, v: 6 }, passages: g, marques: marques, limite: 420,
      regle: 'L’arrivée est à 300 mètres, droit dans le vent. Tu n’y arriveras pas en ligne droite : serre le vent, vire, et recommence.' };
    // --- Gaspard : parcours autour de bouées (départ lancé au près bon plein, à 58° du vent, la ligne à 65 m droit devant)
    function boucle(id, titre, vent, depart, ligne, tours, cote, seuils, regle, limite) {
      var pas = [], m = [], k, n = tours.length;
      for (k = 0; k < n; k++) pas.push(virage(tours[k], k === 0 ? centre(ligne) : tours[k - 1], k === n - 1 ? centre(ligne) : tours[k + 1], cote, 'Bouée ' + (k + 1)));
      var fin = { a: ligne.a, b: ligne.b, n: ligne.n, nom: 'Arrivée', genre: 'porte', deuxSens: true }; pas.push(fin);      // l'arrivée se coupe dans les deux sens
      tours.forEach(function (t, k) { m.push(bouee(t, 'orange', { forme: 'pyramide', fanion: 'rouge', mat: 2.4, touche: 0 })); m.push({ t: 'zone', x: t[0], z: t[1], r: RAYON_BOUEE, pas: [k] }); });
      m = m.concat(bouees2(ligne, 'bleu', { fanion: 'jaune', mat: 2.8 }));
      m.push({ t: 'pointilles', x: ligne.a[0], z: ligne.a[1], x2: ligne.b[0], z2: ligne.b[1], w: 0.3, pas: 4, a: 0.75 });      // la ligne de départ et d'arrivée, sur l'eau
      DEFIS[id] = { id: id, genre: 'chrono', top: true, titre: titre, type: 'parcours', mesure: 'temps', sens: 'min', seuils: seuils, unite: 's', vent: vent, depart: depart, passages: pas, marques: m, limite: limite, cote: cote, regle: regle, tours: tours };
    }
    function centre(p) { return [(p.a[0] + p.b[0]) / 2, (p.a[1] + p.b[1]) / 2]; }
    boucle('triangle', 'Le triangle de la baie', 18, { x: 185.4, z: -226.7, cap: 13, v: 6 }, porte([200, -290], VENT, 20, 'Départ'), [[51.5, -438.5], [-30, -45], [255, -215]], 'bâbord', [210, 245, 360],
      'Un tour : les bouées 1, 2 et 3 dans l’ordre, puis la ligne bleue. Une bouée compte dès que tu entres dans son cercle. Un bord de près, deux bords de largue : tout y passe, le virement comme l’empannage.', 600);
    // la ligne et la bouée 4 sont au sud-ouest du mouillage : on fait le tour sans passer entre les bateaux
    boucle('phare', 'Le tour du phare', 20, { x: 235.4, z: -166.7, cap: 13, v: 6 }, porte([250, -230], VENT, 20, 'Départ'), [[270, -380], [420, -530], [570, -380], [420, -170]], 'tribord', [190, 225, 330],
      'Le tour de la pointe, dans le sens des aiguilles d’une montre : quatre bouées, le phare toujours sur ta droite. Une bouée compte dès que tu entres dans son cercle. Ne coupe pas par la pointe : il y a des hauts-fonds.', 720);
    boucle('banane', 'L’aller-retour', 17, { x: 105.4, z: 3.3, cap: 13, v: 6 }, porte([120, -60], VENT, 20, 'Départ'), [plus([120, -60], AUVENT, 180), plus([120, -60], SOUSVENT, 170)], 'bâbord', [225, 255, 420],
      'Au vent, puis sous le vent : deux bouées, puis tu coupes la ligne en remontant. Une bouée compte dès que tu entres dans son cercle. Le vent est léger : choisis bien ta wing.', 660);
    BAIE = DEFIS;
  })();

  // ------------------------------------------------------------------
  // Les épreuves, lieu par lieu. dir : d'où vient le vent ; v : son rang dans la liste des vents du lieu (js/lieux.js) ; vent : sa force
  // (nœuds) ; raf, mer : indices des rafales et de l'état de la mer (js/spots.js). genre : chrono, precision, vitesse (les défis), course
  // (contre les rivaux), gp (un Grand Prix de trois manches), manche (un parcours qui ne sert qu'aux Grands Prix et au mode Versus).
  // Les seuils de temps et de vitesse sont dans SEUILS, plus bas.
  // ------------------------------------------------------------------
  var EPREUVES = {}, ETAPES = {}, ORDRE_ETAPES = ['baie', 'maui', 'hood', 'madeleine', 'tarifa', 'garde', 'lecap'];
  function etape(lieu, info, l) {
    var e = ETAPES[lieu] = { id: lieu, nom: info.nom, court: info.court || info.nom, mot: info.mot, livree: info.livree, niveau: info.niveau, defis: [], course: null, gp: null, manches: [], cadre: info.cadre };
    l.forEach(function (d) {
      var k; d.lieu = lieu; for (k in info.air) if (d[k] === undefined) d[k] = info.air[k];
      if (d.genre !== 'gp') { if (!d.limite) d.limite = 600; if (d.genre === 'course') { d.mesure = 'rang'; d.seuils = [1, 2, 3]; } }
      else { d.mesure = 'rang'; d.sens = 'min'; d.seuils = [1, 2, 3]; }
      EPREUVES[d.id] = d;
      if (d.genre === 'course') e.course = d.id; else if (d.genre === 'gp') e.gp = d.id; else if (d.genre === 'manche') e.manches.push(d.id); else e.defis.push(d.id);
    });
  }
  function avec(t, o) { var k; for (k in o) t[k] = o[k]; return t; }      // la géométrie, puis ce qui la décrit

  (function () {
    var l = ['base', 'slalom', 'triangle', 'dix', 'alignement', 'remontee', 'accostage', 'banane', 'phare'].map(function (id) { return BAIE[id]; });
    etape('baie', { nom: 'Anse-au-Vent', mot: 'Une baie abritée, un hameau, un phare : c’est ici que tout commence.', livree: 7, niveau: 0.10, air: { dir: 315, v: 0, raf: 1, mer: 1 }, cadre: { c: [60, -70], d: 760, gp: [420, -380] } }, l.concat([
      avec(allerRetour(315, [-150, 310], 240, 2), { id: 'baie-course', genre: 'course', titre: 'La régate du hameau', vent: 17, regle: 'Six au départ, deux bouées, trois bords de travers. Le premier qui coupe la ligne a gagné.' }),
      avec(quinconce(315, [-210, 250], 4, 60, 85), { id: 'baie-m1', genre: 'manche', titre: 'Slalom de la baie', vent: 17, regle: 'Quatre bouées en descendant le vent : un empannage à chacune.' }),
      avec(triangle(315, [230, 420], 0.62, 2), { id: 'baie-m2', genre: 'manche', titre: 'Triangle du sud', vent: 17, boucle: true, regle: 'Près, largue, travers, et encore une fois.' }),
      { id: 'baie-gp', genre: 'gp', titre: 'Grand Prix d’Anse-au-Vent', manches: ['baie-course', 'baie-m1', 'baie-m2'], regle: 'Trois manches, des points à chaque arrivée. Un podium t’ouvre la suite du Tour : Maui.' }
    ]));
  })();
  etape('maui', { nom: 'Maui', mot: 'L’alizé, le récif et de vraies vagues.', livree: 1, niveau: 0.22, air: { dir: 65, v: 0, raf: 1, mer: 2 }, cadre: { c: [-200, -900], d: 2100 } }, [
    avec(parPortes([[-60, 150], [-140, -200], [-390, -790]], [34]), { id: 'maui-passe', genre: 'chrono', titre: 'Par la passe', vent: 18, regle: 'De la plage au large, d’un seul bord de travers. Le récif affleure : la seule sortie est entre les deux bouées rouges.' }),
    avec(portes(65, [-1000, 62], 6, 1), { id: 'maui-portes', genre: 'precision', titre: 'Les portes du lagon', vent: 17, mer: 1, regle: 'Six portes étroites derrière le récif, sur une eau presque plate. Une bouée touchée, une porte manquée ou la planche posée : une faute. Une chute, et c’est fini.' }),
    avec(triangle(65, [-780, -560], 1.3, 1), { id: 'maui-triangle', genre: 'chrono', titre: 'Le triangle de Kanahā', vent: 19, boucle: true, regle: 'De A à B au près, de B à C au largue, de C à A au travers. Un tour, contre la montre.' }),
    avec(quinconce(65, [2250, -2450], 5, 215, 88), { id: 'maui-descente', genre: 'chrono', titre: 'La descente de Maliko', vent: 20, mer: 4, regle: 'Plus d’un kilomètre avec le vent et les vagues dans le dos. Entre deux empannages, laisse la vague te pousser.' }),
    avec(triangle(65, [-1750, -560], 0.62, 2), { id: 'maui-course', genre: 'course', titre: 'La ronde du récif', vent: 19, boucle: true, regle: 'Deux tours de triangle, au large du récif, contre cinq rivaux.' }),
    avec(quinconce(65, [250, -1300], 4, 60, 90), { id: 'maui-m1', genre: 'manche', titre: 'Slalom de Kanahā', vent: 19, regle: 'Quatre bouées en descendant l’alizé.' }),
    avec(quinconce(65, [1100, -1950], 3, 215, 88), { id: 'maui-m2', genre: 'manche', titre: 'Descente de Hoʻokipa', vent: 20, mer: 4, regle: 'La descente, à six, dans les vagues.' }),
    { id: 'maui-gp', genre: 'gp', titre: 'Grand Prix de Maui', manches: ['maui-m1', 'maui-course', 'maui-m2'], regle: 'Un slalom, un triangle et une descente. Un podium t’ouvre Hood River.' }
  ]);
  etape('hood', { nom: 'Hood River', mot: 'Le vent remonte le fleuve, la houle se dresse.', livree: 6, niveau: 0.32, air: { dir: 266, v: 0, raf: 1, mer: 2 }, cadre: { c: [-450, -150], d: 2000 } }, [
    avec(ligneDroite(266, [-420, 320], 92, 950), { id: 'hood-traversee', genre: 'chrono', titre: 'De l’Oregon à Washington', vent: 21, regle: 'D’une rive à l’autre du Columbia, près d’un kilomètre au travers. Le plus court est tout droit : tiens ton cap.' }),
    avec(triangle(266, [-700, -640], 1.3, 1), { id: 'hood-triangle', genre: 'chrono', titre: 'Le triangle de la gorge', vent: 21, boucle: true, regle: 'Près, largue, travers : un tour devant la rive nord.' }),
    avec(montee(266, [820, -300], 320), { id: 'hood-remontee', genre: 'chrono', titre: 'Remonter la gorge', vent: 22, mer: 4, regle: 'L’arrivée est à 320 mètres, droit dans le vent et face à la houle. Serre le vent, vire, et recommence.' }),
    avec(quinconce(266, [-2420, -400], 5, 215, 88), { id: 'hood-descente', genre: 'chrono', titre: 'La descente du Viento', vent: 22, mer: 4, regle: 'Plus d’un kilomètre avec la houle du fleuve. Une vague bien prise vaut mieux qu’une wing bien bordée.' }),
    avec(quinconce(266, [-350, -330], 5, 60, 85), { id: 'hood-course', genre: 'course', titre: 'Le slalom du Columbia', vent: 21, regle: 'Cinq bouées en quinconce, cinq empannages, cinq rivaux.' }),
    avec(allerRetour(266, [-1050, -250], 270, 2), { id: 'hood-m1', genre: 'manche', titre: 'Aller-retour de The Hook', vent: 21, regle: 'Trois longs bords de travers, d’une bouée à l’autre.' }),
    avec(quinconce(266, [150, -330], 3, 215, 88), { id: 'hood-m2', genre: 'manche', titre: 'Descente du pont', vent: 22, mer: 4, regle: 'Avec la houle, jusqu’au pont.' }),
    { id: 'hood-gp', genre: 'gp', titre: 'Grand Prix de Hood River', manches: ['hood-m1', 'hood-course', 'hood-m2'], regle: 'Travers, slalom, descente. Un podium t’ouvre les Îles-de-la-Madeleine.' }
  ]);
  etape('madeleine', { nom: 'Îles-de-la-Madeleine', court: 'Madeleine', mot: 'Une lagune entre deux dunes : de l’eau plate, et de la vitesse.', livree: 2, niveau: 0.42, air: { dir: 228, v: 0, raf: 1, mer: 1 }, cadre: { c: [0, -50], d: 2300 } }, [
    avec(ligneDroite(228, [640, 1000], 90, 1000), { id: 'madeleine-traversee', genre: 'chrono', titre: 'D’une dune à l’autre', vent: 18, regle: 'Un kilomètre d’eau plate, au travers. Départ lancé, arrivée au milieu de la lagune.' }),
    avec(base(228, [420, -560], 112, 250), { id: 'madeleine-base', genre: 'vitesse', titre: 'La base du Havre', vent: 21, regle: 'Deux cent cinquante mètres d’eau plate entre les bouées rouges. C’est ta vitesse moyenne qui compte.' }),
    avec(portes(228, [560, 420], 8, 1), { id: 'madeleine-portes', genre: 'precision', titre: 'Les casiers à homards', vent: 18, regle: 'Huit portes entre les bouées des pêcheurs. Une bouée touchée, une porte manquée ou la planche posée : une faute. Une chute, et c’est fini.' }),
    avec(triangle(228, [-420, -900], 1.3, 1), { id: 'madeleine-triangle', genre: 'chrono', titre: 'Le triangle du Havre', vent: 18, boucle: true, regle: 'Près, largue, travers : un tour, sans une vague pour excuse.' }),
    avec(allerRetour(228, [260, -1700], 185, 3), { id: 'madeleine-course', genre: 'course', titre: 'La course du Suroît', vent: 19, regle: 'Cinq bords de travers entre deux bouées. Tout se joue dans les virages.' }),
    avec(quinconce(228, [-520, 960], 4, 60, 90), { id: 'madeleine-m1', genre: 'manche', titre: 'Slalom des dunes', vent: 19, regle: 'Quatre bouées en descendant le suroît.' }),
    avec(triangle(228, [-250, 60], 0.62, 2), { id: 'madeleine-m2', genre: 'manche', titre: 'Double triangle', vent: 18, boucle: true, regle: 'Deux tours de triangle.' }),
    { id: 'madeleine-gp', genre: 'gp', titre: 'Grand Prix des Îles', manches: ['madeleine-m1', 'madeleine-course', 'madeleine-m2'], regle: 'Slalom, travers, triangle. Un podium t’ouvre Tarifa.' }
  ]);
  etape('tarifa', { nom: 'Tarifa', mot: 'Deux vents, deux mers, et l’Afrique en face.', livree: 3, niveau: 0.52, air: { dir: 282, v: 0, raf: 0, mer: 2 }, cadre: { c: [-500, 250], d: 2200 } }, [
    avec(ligneDroite(282, [-560, -520], -90, 1000), { id: 'tarifa-afrique', genre: 'chrono', titre: 'Cap sur l’Afrique', vent: 18, regle: 'Mille mètres plein sud, le Maroc devant toi, la houle de travers.' }),
    avec(base(98, [360, 520], 112, 250), { id: 'tarifa-levante', genre: 'vitesse', titre: 'La base du Levante', dir: 98, v: 1, raf: 2, mer: 1, vent: 25, regle: 'Le vent de terre aplatit l’eau et souffle fort, par rafales. Attends la bonne, et traverse la base.' }),
    avec(montee(282, [-60, 860], 320), { id: 'tarifa-remontee', genre: 'chrono', titre: 'La remontée au Poniente', vent: 18, regle: 'Trois cent vingt mètres au vent. Chaque virement coûte cher : fais-en peu, et garde ta vitesse.' }),
    avec(triangle(282, [-1000, -330], 1.3, 1), { id: 'tarifa-triangle', genre: 'chrono', titre: 'Le triangle des Lances', vent: 18, boucle: true, regle: 'Près, largue, travers, devant sept kilomètres de plage.' }),
    avec(triangle(282, [-1650, 520], 0.65, 2), { id: 'tarifa-course', genre: 'course', titre: 'La course du détroit', vent: 18, boucle: true, regle: 'Deux tours de triangle dans la houle du détroit.' }),
    avec(quinconce(282, [-900, 900], 4, 60, 90), { id: 'tarifa-m1', genre: 'manche', titre: 'Slalom du Poniente', vent: 18, regle: 'Quatre bouées en descendant le Poniente.' }),
    avec(allerRetour(98, [-350, 300], 270, 2), { id: 'tarifa-m2', genre: 'manche', titre: 'Aller-retour du Levante', dir: 98, v: 1, raf: 2, mer: 1, vent: 24, regle: 'Trois bords de travers, dans le vent fort.' }),
    { id: 'tarifa-gp', genre: 'gp', titre: 'Grand Prix de Tarifa', manches: ['tarifa-m1', 'tarifa-m2', 'tarifa-course'], regle: 'Le Poniente, le Levante, et de nouveau le Poniente. Un podium t’ouvre le lac de Garde.' }
  ]);
  etape('garde', { nom: 'Lac de Garde', court: 'Garde', mot: 'Un fjord au pied des Alpes, réglé comme une horloge.', livree: 4, niveau: 0.62, air: { dir: 196, v: 0, raf: 0, mer: 1 }, cadre: { c: [-550, -150], d: 2300 } }, [
    avec(ligneDroite(196, [650, 180], 84, 1050), { id: 'garde-traversee', genre: 'chrono', titre: 'De Torbole aux falaises', vent: 18, regle: 'Un kilomètre vers les parois, un peu plus haut que le travers. L’eau est noire, le mur grandit.' }),
    avec(portes(196, [-1700, 420], 8, -1, 4.2), { id: 'garde-portes', genre: 'precision', titre: 'Les portes de Ponale', vent: 18, regle: 'Huit portes plus étroites que les autres, sous la falaise. Une bouée touchée, une porte manquée ou la planche posée : une faute. Une chute, et c’est fini.' }),
    avec(auVent(196, [-250, 900], 160, 110, 1), { id: 'garde-banane', genre: 'chrono', titre: 'Au vent, sous le vent', vent: 18, regle: 'Une bouée au vent, une sous le vent, et la ligne en remontant : tout l’art du louvoyage.' }),
    avec(triangle(196, [-500, -760], 1.3, 1), { id: 'garde-triangle', genre: 'chrono', titre: 'Le triangle de l’Ora', vent: 18, boucle: true, regle: 'Près, largue, travers, dans un vent réglé comme une horloge.' }),
    avec(quinconce(14, [-1150, 1120], 5, 60, 88), { id: 'garde-course', genre: 'course', titre: 'Le slalom du Pelèr', dir: 14, v: 1, raf: 2, vent: 20, regle: 'À l’aube, le vent descend des montagnes. Cinq bouées, cinq rivaux bien réveillés.' }),
    avec(allerRetour(196, [250, -300], 260, 2), { id: 'garde-m1', genre: 'manche', titre: 'Aller-retour de Torbole', vent: 18, regle: 'Trois bords de travers.' }),
    avec(triangle(196, [-900, 150], 0.65, 2), { id: 'garde-m2', genre: 'manche', titre: 'Double triangle de Riva', vent: 18, boucle: true, regle: 'Deux tours de triangle.' }),
    { id: 'garde-gp', genre: 'gp', titre: 'Grand Prix du lac de Garde', manches: ['garde-m1', 'garde-course', 'garde-m2'], regle: 'L’Ora, le Pelèr, l’Ora. Un podium t’ouvre la dernière étape : Le Cap.' }
  ]);
  etape('lecap', { nom: 'Le Cap', mot: 'La montagne de la Table, le vent du sud-est et l’Atlantique.', livree: 5, niveau: 0.74, air: { dir: 152, v: 0, raf: 1, mer: 3 }, cadre: { c: [-650, -250], d: 2300 } }, [
    avec(allerRetour(152, [-160, 140], 520, 1), { id: 'lecap-large', genre: 'chrono', titre: 'Le large et retour', vent: 22, regle: 'Un bord vers l’Atlantique, une bouée, et retour vers la plage. La houle te prend de côté.' }),
    avec(dixSecondes(152, [-420, -500], 105), { id: 'lecap-dix', genre: 'vitesse', titre: 'Les dix secondes du Cape Doctor', vent: 25, regle: 'Une minute et demie sur l’eau. On retient ta meilleure vitesse moyenne sur dix secondes d’affilée.' }),
    avec(quinconce(152, [-420, 640], 6, 215, 88), { id: 'lecap-descente', genre: 'chrono', titre: 'De Blouberg à Big Bay', vent: 23, regle: 'Treize cents mètres sous le vent, la montagne dans le dos : la grande descente du Cap.' }),
    avec(triangle(152, [-1150, 420], 1.3, 1), { id: 'lecap-triangle', genre: 'chrono', titre: 'Le triangle de la Table', vent: 22, boucle: true, regle: 'Près, largue, travers, dans la houle.' }),
    avec(triangle(152, [-1250, -650], 0.68, 2), { id: 'lecap-course', genre: 'course', titre: 'La course de Table Bay', vent: 22, boucle: true, regle: 'Deux tours de triangle, dans la houle, contre des rivaux qui ne ratent plus rien.' }),
    avec(quinconce(152, [-1000, 1300], 4, 60, 90), { id: 'lecap-m1', genre: 'manche', titre: 'Slalom du Cape Doctor', vent: 22, regle: 'Quatre bouées, vent fort.' }),
    avec(quinconce(152, [-520, -200], 3, 215, 88), { id: 'lecap-m2', genre: 'manche', titre: 'Descente de Big Bay', vent: 23, regle: 'La grande descente, à six.' }),
    { id: 'lecap-gp', genre: 'gp', titre: 'Grand Prix du Cap', manches: ['lecap-m1', 'lecap-course', 'lecap-m2'], regle: 'La dernière étape du Tour du monde. Trois manches dans le Cape Doctor.' }
  ]);

  // Seuils [or, argent, bronze] des épreuves au temps et à la vitesse, réglés sur le pilote automatique (outils : tests/defis.js --seuils) : le
  // bronze se décroche avec le kit de l'école malgré une ou deux chutes, l'argent demande un parcours propre, l'or un meilleur matériel ou
  // une navigation plus fine.
  var SEUILS = {
    triangle: [225, 255, 380],
    remontee: [120, 140, 220],
    banane: [220, 265, 430],
    phare: [200, 235, 340],
    'maui-passe': [125, 145, 220],
    'maui-portes': [0, 1, 3],
    'maui-triangle': [115, 125, 190],
    'maui-descente': [180, 220, 350],
    'hood-traversee': [105, 120, 190],
    'hood-triangle': [115, 140, 200],
    'hood-remontee': [100, 115, 160],
    'hood-descente': [180, 250, 390],
    'madeleine-traversee': [120, 140, 220],
    'madeleine-base': [20, 17, 14],
    'madeleine-portes': [0, 2, 4],
    'madeleine-triangle': [120, 150, 210],
    'tarifa-afrique': [120, 140, 220],
    'tarifa-levante': [22, 20, 15.5],
    'tarifa-remontee': [130, 150, 230],
    'tarifa-triangle': [120, 135, 210],
    'garde-traversee': [130, 155, 240],
    'garde-portes': [0, 2, 4],
    'garde-banane': [180, 210, 300],
    'garde-triangle': [120, 145, 210],
    'lecap-large': [125, 140, 200],
    'lecap-dix': [22.5, 20.5, 16],
    'lecap-descente': [205, 285, 440],
    'lecap-triangle': [115, 130, 180]
  };
  (function () { for (var k in SEUILS) if (EPREUVES[k]) EPREUVES[k].seuils = SEUILS[k]; })();
  // au milieu de ses marques : la place d'une épreuve sur la carte du lieu
  function place(d) {
    if (d.genre === 'gp') return null;
    var x = d.depart.x, z = d.depart.z, n = 1; d.passages.forEach(function (p) { var c = centre(p); x += c[0]; z += c[1]; n++; }); if (d.cible) return d.cible; return [x / n, z / n];
  }
  // le trajet que l'on dessine sur la carte : du départ à l'arrivée, par les marques
  function chemin(d) {
    if (d.genre === 'gp') return []; var l = [[d.depart.x, d.depart.z]]; d.passages.slice(0, d.nTours > 1 ? d.parTour + 1 : undefined).forEach(function (p) { l.push(centre(p)); });
    if (d.cible) l.push(d.cible); if (d.nTours > 1) l.push(centre(d.passages[d.passages.length - 1])); return l;
  }
  // La grille de départ de n riders : côte à côte, à 7,5 m les uns des autres. Le rang 0 est au milieu, puis on s'écarte de part et d'autre.
  function grille(d, n) {
    var g = [], i, s = d.depart, v = vec(s.cap + 90), k; for (i = 0; i < n; i++) { k = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 7.5; g.push({ x: s.x + v[0] * k, z: s.z + v[1] * k, cap: s.cap, v: s.v }); } return g;
  }
  // les marques d'une épreuve telles qu'il faut les dessiner quand le prochain passage est le numéro i : chaque cercle de bouée dit s'il est
  // passé ('fait'), à passer maintenant ('prochain') ou plus tard ('apres')
  function etatZone(m, i) { var l = m.pas || [m.passage]; return l.indexOf(i) >= 0 ? 'prochain' : (l[l.length - 1] < i ? 'fait' : 'apres'); }
  function marques(def, i) { return def.marques.map(function (m) { return m.t !== 'zone' ? m : { t: 'zone', x: m.x, z: m.z, r: m.r, etat: etatZone(m, i) }; }); }

  // ------------------------------------------------------------------
  // Médailles et gains
  // ------------------------------------------------------------------
  var GENRES = { precision: 'défi de précision', vitesse: 'défi de vitesse', chrono: 'contre la montre', course: 'course', gp: 'Grand Prix', manche: 'manche' };
  var GAINS = { defi: [0, 30, 60, 100], course: [0, 50, 80, 120], gp: [0, 100, 150, 250] }, NOM_MEDAILLE = ['aucune médaille', 'bronze', 'argent', 'or'], POINTS = [10, 7, 5, 3, 2, 1];
  var BONUS = { assiste: 1, realiste: 1.25, expert: 1.5 };
  function gains(d) { return GAINS[d.genre === 'course' || d.genre === 'gp' ? d.genre : 'defi']; }
  function rang(n) { return n === 1 ? '1re place' : n + 'e place'; }
  function medaille(def, v) {
    if (v === null || v === undefined) return 0;
    var s = def.seuils, i; if (!s) return 0;
    for (i = 0; i < 3; i++) if (def.sens === 'min' ? v <= s[i] + 1e-9 : v >= s[i] - 1e-9) return 3 - i;
    return 0;
  }
  function ecrire(def, v) {                                // la valeur d'un résultat, en clair
    if (v === null || v === undefined) return '—';
    if (def.mesure === 'temps') return temps(v);
    if (def.mesure === 'rang') return rang(v);
    if (def.mesure === 'points') return v + ' points';
    if (def.mesure === 'vitesse') return fr(v, 1) + ' nœuds';
    if (def.mesure === 'fautes') return v === 0 ? 'aucune faute' : v + (v > 1 ? ' fautes' : ' faute');
    return fr(v, 1) + ' m';
  }
  function ecrireSeuil(def, i) { var s = def.seuils[i]; return def.mesure === 'temps' ? temps(s).replace(/,0$/, '') : (def.mesure === 'fautes' ? String(s) : fr(s, s % 1 ? 1 : 0)); }

  // ----- une tentative : on lui donne à chaque image l'état du rider { x, z, v (m/s), vol, chute, posture, pose }
  function Epreuve(def) {
    this.def = def; this.etat = 'attente'; this.i = 0; this.t = 0; this.t0 = null; this.chrono = 0; this.fautes = 0; this.detail = { touches: 0, manques: 0, poses: 0 };
    this.prev = null; this.valeur = null; this.raison = ''; this.evts = []; this.ecart = 0; this.ecartMax = 0; this.meilleur = 0; this.moy = 0; this.hist = []; this.cumul = 0;
    this.arret = 0; this.touche = {}; this.trace = []; this.tTrace = -9; this.enVol = false; this.dCible = null; this.app = null;
  }
  // le top d'un départ arrêté (def.top) : le chrono part ici, et non à la première porte
  Epreuve.prototype.top = function () { if (this.etat === 'attente') { this.etat = 'course'; this.t0 = this.t; this.chrono = 0; } };
  // où l'on en est : passages franchis, plus la part du chemin faite vers le suivant (pour le classement d'une course)
  Epreuve.prototype.avance = function (x, z) {
    var P = this.def.passages, p = P[this.i], a, b, L, d; if (!p) return P.length;
    b = centre(p); a = this.i ? centre(P[this.i - 1]) : [this.def.depart.x, this.def.depart.z]; L = Math.max(1, dist(a, b)); d = dist([x, z], b);
    return this.i + clamp(1 - d / L, 0, 0.999);
  };
  // le tour en cours, à partir de 1 (0 : le parcours n'a pas de tours)
  Epreuve.prototype.tour = function () { var d = this.def; return d.nTours > 1 ? Math.min(d.nTours, Math.floor(this.i / d.parTour) + 1) : 0; };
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
        if (pas.genre === 'virage') {
          dd = dist(p, pas.bouee);
          if (dd <= pas.rayon) x = 1;                                    // dans le cercle de la bouée : elle compte
          else if (x !== 1) { x = 0; this.approche(pas, dd, p); }        // ni dans le cercle, ni contournée : est-il passé trop loin ?
        } else if (x === 3) { x = 0; this.evts.push({ type: 'envers', i: this.i, nom: pas.nom }); }
        else if (x === 2 && (pas.manque !== 'faute' || this.etat !== 'course')) { x = 0; this.evts.push({ type: 'acote', i: this.i, nom: pas.nom }); }
        if (x === 2 && this.etat === 'course') this.faute('manques');
        if (x === 1 || (x === 2 && this.etat === 'course')) {
          if (this.i === 0 && this.etat === 'attente') { this.etat = 'course'; this.t0 = this.t; this.chrono = 0; this.evts.push({ type: 'depart' }); }
          this.evts.push({ type: 'passage', i: this.i, nom: pas.nom, manque: x === 2 });
          this.i++;
          if (this.i >= d.passages.length) {
            if (d.type === 'alignement') this.fin(true, Math.round(this.ecartMax * 10) / 10);
            else if (d.mesure === 'temps' || d.mesure === 'rang') this.fin(true, Math.round(this.chrono * 100) / 100);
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
      if (d.mesure === 'vitesse' && this.etat === 'course') this.moy = dist(p, centre(d.passages[0])) / Math.max(this.chrono, 0.2) / KN;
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
  // Les rivaux : les gens d'Anse-au-Vent, qui font le Tour eux aussi. h : ce qu'ils ajoutent au niveau de l'étape (0 à 1)
  // ------------------------------------------------------------------
  var RIVAUX = [
    { id: 'ines', nom: 'Inès', livree: 4, h: 0.12, mot: 'Chronométreuse du port. Elle ne lève jamais le pied.' },
    { id: 'gaspard', nom: 'Gaspard', livree: 5, h: 0.05, mot: 'Président du club nautique. Il connaît tous les raccourcis.' },
    { id: 'nour', nom: 'Nour', livree: 2, h: 0, mot: 'Monitrice de l’école de wing. Des virages au millimètre.' },
    { id: 'basile', nom: 'Basile', livree: 3, h: -0.07, mot: 'Gardien du phare. Il prend son temps, et ne tombe pas.' },
    { id: 'odile', nom: 'Odile', livree: 1, h: -0.14, mot: 'Marchande au Hangar. Elle part tard et finit vite.' }
  ];
  // Le kit d'un rival, ou celui que le jeu propose en Versus : la wing selon le vent, le reste selon le niveau (0 à 1)
  function kitDe(niveau, vent) {
    var n = niveau < 0.18 ? 0 : (niveau < 0.45 ? 1 : (niveau < 0.72 ? 2 : 3));
    return { wing: vent >= 21 ? 'w40' : (vent >= 18 ? 'w50' : 'w60'), foil: ['f2000', 'f1500', 'f1250', 'f1100'][n], planche: ['b120', 'b95', 'b75', 'b75'][n], mat: ['m75', 'm85', 'm85', 'm95'][n], stab: ['s300', 's240', 's240', 's200'][n] };
  }

  // ------------------------------------------------------------------
  // La progression du Tour du monde : crédits, matériel, coloris, médailles
  // ------------------------------------------------------------------
  function nouvellePartie() {
    return { v: 2, credits: 0, possede: ['w60', 'f2000', 'b120', 'm75', 's300'], monte: { wing: 'w60', foil: 'f2000', planche: 'b120', mat: 'm75', stab: 's300' }, livree: 0, livrees: [0], res: {}, lieu: 'baie', dernier: null, vu: {} };
  }
  var AU_TOP = { triangle: 1, phare: 1, banane: 1, remontee: 1 };      // jusqu'à la 6.0, le chrono de ces quatre-là partait à la première porte : leur record ne se compare plus
  // remet d'aplomb une partie relue du stockage (pièces inconnues, valeurs absurdes), et reprend celle du mode histoire (versions 5 et 6)
  function valider(o) {
    var p = nouvellePartie(), k, r, src, e;
    if (!o || typeof o !== 'object') return p;
    if (typeof o.credits === 'number' && isFinite(o.credits)) p.credits = Math.max(0, Math.round(o.credits));
    if (Array.isArray(o.possede)) o.possede.forEach(function (id) { if (PIECES[id] && p.possede.indexOf(id) < 0) p.possede.push(id); });
    if (o.monte) for (r in p.monte) if (PIECES[o.monte[r]] && PIECES[o.monte[r]].rayon === r && p.possede.indexOf(o.monte[r]) >= 0) p.monte[r] = o.monte[r];
    src = o.res || o.defis;
    if (src) for (k in src) if (EPREUVES[k] && EPREUVES[k].genre !== 'manche' && src[k]) {
      e = src[k]; p.res[k] = { m: clamp(Math.round(e.m) || 0, 0, 3), record: typeof e.record === 'number' && !(o.v !== 2 && AU_TOP[k]) ? e.record : null, gagne: Math.max(0, Math.round(e.gagne) || 0), essais: Math.max(0, Math.round(e.essais) || 0) };
    }
    if (Array.isArray(o.livrees)) o.livrees.forEach(function (n) { if (n > 0 && n < 8 && n === Math.floor(n) && p.livrees.indexOf(n) < 0) p.livrees.push(n); });
    if (p.livrees.indexOf(o.livree) >= 0) p.livree = o.livree;
    if (ETAPES[o.lieu] && ouvertLieu(p, o.lieu)) p.lieu = o.lieu;
    if (typeof o.dernier === 'string' && EPREUVES[o.dernier]) p.dernier = o.dernier;
    if (o.vu) for (k in o.vu) if (o.vu[k]) p.vu[k] = true;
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
  function monter(p, id) {
    var pc = PIECES[id];
    if (!pc || p.possede.indexOf(id) < 0) return { ok: false };
    p.monte[pc.rayon] = id; return { ok: true };
  }
  function medailleDe(p, id) { return p.res[id] ? p.res[id].m : 0; }
  // toutes les épreuves d'une étape qui se voient sur la carte, dans l'ordre
  function liste(lieu) { var e = ETAPES[lieu]; return e.defis.concat([e.course, e.gp]); }
  function medailles(p, lieu) { var c = [0, 0, 0, 0]; (lieu ? [lieu] : ORDRE_ETAPES).forEach(function (l) { liste(l).forEach(function (id) { c[medailleDe(p, id)]++; }); }); return c; }
  function gagnees(p, lieu) { var c = medailles(p, lieu); return c[1] + c[2] + c[3]; }
  // Un lieu s'ouvre par un podium au Grand Prix du précédent. Sur place, les défis sont ouverts ; la course demande deux médailles, le
  // Grand Prix trois.
  var BESOIN = { course: 2, gp: 3 };
  function ouvertLieu(p, lieu) { var i = ORDRE_ETAPES.indexOf(lieu); return i === 0 || medailleDe(p, ETAPES[ORDRE_ETAPES[i - 1]].gp) > 0; }
  function manque(p, id) { var d = EPREUVES[id], b = BESOIN[d.genre] || 0; return Math.max(0, b - (gagnees(p, d.lieu) - (d.genre === 'gp' && medailleDe(p, id) > 0 ? 1 : 0))); }
  function ouvert(p, id) { return ouvertLieu(p, EPREUVES[id].lieu) && (medailleDe(p, id) > 0 || manque(p, id) === 0); }
  // Enregistre une tentative. valeur : le résultat (un temps, une vitesse, une place…), null si l'épreuve n'est pas finie ; niveau : le pilotage.
  // Rend ce qui a changé : médaille, gain, record, et ce que cela ouvre (la course, le Grand Prix, un lieu, un coloris).
  function enregistrer(p, id, valeur, niveau) {
    var d = EPREUVES[id], e = p.res[id] || (p.res[id] = { m: 0, record: null, gagne: 0, essais: 0 }), m = medaille(d, valeur), avant = e.m, et = ETAPES[d.lieu], ouvre = [], a, i;
    a = [ouvert(p, et.course), ouvert(p, et.gp)]; i = ORDRE_ETAPES.indexOf(d.lieu); var suiv = ORDRE_ETAPES[i + 1], avL = suiv ? ouvertLieu(p, suiv) : true;
    e.essais++; p.dernier = id;
    var record = valeur !== null && valeur !== undefined && (e.record === null || (d.sens === 'min' ? valeur < e.record : valeur > e.record));
    if (record) e.record = valeur;
    var gain = Math.max(0, Math.round(gains(d)[m] * (BONUS[niveau] || 1)) - e.gagne);
    if (gain > 0) { e.gagne += gain; p.credits += gain; }
    if (m > e.m) e.m = m;
    if (!a[0] && ouvert(p, et.course)) ouvre.push({ t: 'epreuve', id: et.course });
    if (!a[1] && ouvert(p, et.gp)) ouvre.push({ t: 'epreuve', id: et.gp });
    if (d.genre === 'gp' && m > 0 && p.livrees.indexOf(et.livree) < 0) { p.livrees.push(et.livree); ouvre.push({ t: 'livree', n: et.livree }); }
    if (suiv && !avL && ouvertLieu(p, suiv)) ouvre.push({ t: 'lieu', id: suiv });
    return { medaille: m, avant: avant, gain: gain, record: record, ouvre: ouvre, tour: d.genre === 'gp' && m > 0 && avant === 0 && !suiv };
  }

  return { DEG: DEG, KN: KN, VENT: VENT, fr: fr, temps: temps, vec: vec, plus: plus, dist: dist, capDe: capDe, centre: centre, rang: rang,
           RAYONS: RAYONS, PIECES: PIECES, ORDRE: ORDRE, KIT_ECOLE: KIT_ECOLE, kitSpec: kitSpec, cleKit: cleKit, ligneKit: ligneKit, kitDe: kitDe,
           Mesure: Mesure, vitesseTenue: vitesseTenue, piloteCap: piloteCap,
           EPREUVES: EPREUVES, ETAPES: ETAPES, ORDRE_ETAPES: ORDRE_ETAPES, SEUILS: SEUILS, GENRES: GENRES, POINTS: POINTS, BONUS: BONUS, BESOIN: BESOIN, NOM_MEDAILLE: NOM_MEDAILLE, RAISONS: RAISONS,
           medaille: medaille, ecrire: ecrire, ecrireSeuil: ecrireSeuil, gains: gains, place: place, chemin: chemin, grille: grille, marques: marques, etatZone: etatZone, liste: liste,
           Epreuve: Epreuve, croise: croise, porte: porte, virage: virage, RAYON_BOUEE: RAYON_BOUEE, PORTEE_BOUEE: PORTEE_BOUEE,
           trace: trace, refaire: refaire, triangle: triangle, quinconce: quinconce, allerRetour: allerRetour, ligneDroite: ligneDroite, auVent: auVent, montee: montee, base: base, portes: portes, dixSecondes: dixSecondes,
           nouvellePartie: nouvellePartie, valider: valider, acheter: acheter, monter: monter, medailleDe: medailleDe, medailles: medailles, gagnees: gagnees,
           ouvertLieu: ouvertLieu, ouvert: ouvert, manque: manque, enregistrer: enregistrer, RIVAUX: RIVAUX };
});
