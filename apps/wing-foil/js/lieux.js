/*
 * FoilLieux — les destinations : six endroits réels où l'on fait du foil.
 * ------------------------------------------------------------------
 * Ce fichier dit ce que l'on sait de chaque lieu (vents, mer, lumière, départ, repères) et lit son relief. Les reliefs et les fonds
 * sont dans js/lieux/<lieu>.js, un fichier par lieu, chargé seulement quand on y va. Aucune dépendance : il tourne aussi sous Node.
 *
 * Repère : mètres autour du point de départ, x = est, z = sud, y = altitude au-dessus de l'eau. À l'échelle 1.
 * Un terrain donne, en tout point : alt(x, z) (altitude, négative sous l'eau), prof(x, z) (hauteur d'eau), houle(x, z) (part de la
 * houle qui arrive là), vent(x, z) (part du vent au ras de l'eau : les terres abritent), sol(x, z) (occupation du sol).
 *   - au plus près, jusqu'à 3 km : grille de 12 m ; au-delà, jusqu'à 60 km : relevé en polaire (un cap tous les 0,3°).
 *
 * Sources. Trait de côte : GSHHG (P. Wessel et W. H. F. Smith, 1996), licence LGPL — sauf le Columbia, dessiné à la main. Sommets : leurs
 * coordonnées et altitudes réelles ; entre eux, le relief est calculé (outils/relief/), ce n'est pas un relevé. Les fonds sont
 * dessinés : ce ne sont pas des cartes marines.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./houle.js'));
  else root.FoilLieux = factory(root.FoilHoule);
})(typeof self !== 'undefined' ? self : this, function (Houle) {
  'use strict';
  var DEG = Math.PI / 180;
  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function lisse(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }

  // ------------------------------------------------------------------
  // Lecture des données : codage arithmétique binaire adaptatif (le même principe que LZMA), écrit par outils/relief/empaquette.js
  // ------------------------------------------------------------------
  function octets(b64) {
    var s = atob(b64), n = s.length, o = new Uint8Array(n), i;
    for (i = 0; i < n; i++) o[i] = s.charCodeAt(i);
    return o;
  }
  function Lecteur(o) { this.o = o; this.i = 5; this.e = 4294967295; this.c = ((o[1] << 24) | (o[2] << 16) | (o[3] << 8) | o[4]) >>> 0; }
  Lecteur.prototype.bit = function (p, k) {
    var q = p[k], r = Math.floor(this.e / 2048) * q, b;
    if (this.c < r) { this.e = r; p[k] = q + ((2048 - q) >> 5); b = 0; } else { this.c -= r; this.e -= r; p[k] = q - (q >> 5); b = 1; }
    while (this.e < 16777216) { this.e = this.e * 256; this.c = this.c * 256 + (this.o[this.i++] || 0); }
    return b;
  };
  function probas(n) { var p = new Uint16Array(n), i; for (i = 0; i < n; i++) p[i] = 1024; return p; }
  // Une image d'entiers (h lignes, w colonnes) : chaque valeur est prédite par ses voisines, on lit l'écart. ctx : agitation locale.
  function classe(a) { return a < 1 ? 0 : (a < 2 ? 1 : (a < 4 ? 2 : (a < 7 ? 3 : (a < 12 ? 4 : (a < 22 ? 5 : (a < 40 ? 6 : 7)))))); }
  function abs(x) { return x < 0 ? -x : x; }
  function lireImage(o, w, h) {
    var r = new Lecteur(o), v = new Int16Array(w * h), Z = probas(8), Sg = probas(8), M = probas(8 * 16), X = probas(16), i, j, k, c, W, N, NW, NE, p, e, m, nb;
    for (i = 0; i < h; i++) for (j = 0; j < w; j++) {
      k = i * w + j;
      W = j ? v[k - 1] : (i ? v[k - w] : 0); N = i ? v[k - w] : W; NW = i && j ? v[k - w - 1] : N; NE = i && j < w - 1 ? v[k - w + 1] : N;
      p = W + N - NW; m = W < N ? W : N; e = W < N ? N : W; p = p < m ? m : (p > e ? e : p);
      c = classe(abs(W - NW) + abs(N - NW) + abs(NE - N));
      if (!r.bit(Z, c)) { v[k] = p; continue; }
      nb = r.bit(Sg, c); m = 0;
      while (m < 15 && r.bit(M, c * 16 + m)) m++;
      if (m === 15) { var q = 0, l; while (r.bit(X, q)) q++; l = 1; while (q--) l = l * 2 + r.bit(X, 15); m += l - 1; }
      v[k] = nb ? p - 1 - m : p + 1 + m;
    }
    return v;
  }
  // Une carte de classes : même classe que la voisine de gauche, sinon que celle du dessus, sinon écrite en clair
  function lireClasses(o, w, h) {
    var r = new Lecteur(o), v = new Uint8Array(w * h), A = probas(16), B = probas(16), K = probas(16), i, j, k, W, N, NW, NE, c, q, t;
    for (i = 0; i < h; i++) for (j = 0; j < w; j++) {
      k = i * w + j; W = j ? v[k - 1] : 0; N = i ? v[k - w] : 0; NW = i && j ? v[k - w - 1] : 0; NE = i && j < w - 1 ? v[k - w + 1] : 0;
      c = (W === N ? 1 : 0) + (N === NW ? 2 : 0) + (N === NE ? 4 : 0) + (W === 0 ? 8 : 0);
      if (!r.bit(A, c)) { v[k] = W; continue; }
      if (W !== N && !r.bit(B, c)) { v[k] = N; continue; }
      q = 1; for (t = 0; t < 4; t++) q = q * 2 + r.bit(K, q); v[k] = q - 16;
    }
    return v;
  }

  // ------------------------------------------------------------------
  // Un terrain
  // ------------------------------------------------------------------
  var N = 512, PAS = 12, C0 = -3066, NM = 128, PM = 48, CM = C0 + 18, NS = 256, LIM = 3066;
  function Terrain(d) {
    var q = lireImage(octets(d.pres), N, N), h = this.h = new Float32Array(N * N), i, v;
    for (i = 0; i < q.length; i++) { v = q[i] / 20; h[i] = v < 0 ? -v * v : v * v; }
    this.id = d.id; this.classes = lireClasses(octets(d.sol), NS, NS);
    var m = lireImage(octets(d.houle), NM, NM); this.mh = new Float32Array(NM * NM); for (i = 0; i < m.length; i++) this.mh[i] = m[i] / 200;
    this.na = d.na; this.nr = d.nr; this.r0 = d.r0; this.rr = Math.log(d.rr);
    q = lireImage(octets(d.loin), d.na, d.nr); this.f = new Float32Array(q.length); for (i = 0; i < q.length; i++) { v = q[i] / 10; this.f[i] = q[i] > 0 ? v * v : -25; }
    this.mv = null; this.dirVent = null; this.courant = null;
  }
  Terrain.N = N; Terrain.PAS = PAS; Terrain.C0 = C0; Terrain.LIM = LIM; Terrain.NS = NS; Terrain.NM = NM; Terrain.PM = PM; Terrain.CM = CM;
  function bil(t, n, u, v) {
    u = u < 0 ? 0 : (u > n - 1.001 ? n - 1.001 : u); v = v < 0 ? 0 : (v > n - 1.001 ? n - 1.001 : v);
    var j = u | 0, i = v | 0, a = u - j, b = v - i, k = i * n + j;
    return (t[k] * (1 - a) + t[k + 1] * a) * (1 - b) + (t[k + n] * (1 - a) + t[k + n + 1] * a) * b;
  }
  // altitude (m) : négative sous l'eau. Au large de la carte : −25 m sur l'eau.
  Terrain.prototype.alt = function (x, z) {
    if (x > C0 && x < LIM && z > C0 && z < LIM) return bil(this.h, N, (x - C0) / PAS, (z - C0) / PAS);
    var r = Math.sqrt(x * x + z * z), a = Math.atan2(x, -z) / (2 * Math.PI) * this.na, u = Math.log(r / this.r0) / this.rr, na = this.na, i, j, f, g, k0, k1;
    if (a < 0) a += na;
    if (u >= this.nr - 1) return -25; if (u < 0) u = 0;
    i = u | 0; f = u - i; j = a | 0; g = a - j; k0 = j % na; k1 = (j + 1) % na; i *= na;
    return (this.f[i + k0] * (1 - g) + this.f[i + k1] * g) * (1 - f) + (this.f[i + na + k0] * (1 - g) + this.f[i + na + k1] * g) * f;
  };
  Terrain.prototype.prof = function (x, z) { return -this.alt(x, z); };
  // Les montagnes que l'on voit du départ : au plus quatre sommets, les plus hauts sur l'horizon, à 45° au moins l'un de l'autre. La carte des
  // instruments (js/hud.js), qui s'arrête à trois kilomètres, les montre sur son bord : on s'y retrouve d'un coup d'œil. [{ x, z, h, vu }] ;
  // vu : la hauteur sur l'horizon, en radians (la rondeur de la Terre comprise, comme dans l'image). Calculé une fois par lieu.
  Terrain.prototype.sommets = function (x0, z0) {
    if (this.som) return this.som;
    var L = [], G = this.som = [], NA = 180, k, a, sx, cz, d, h, v, b; x0 = x0 || 0; z0 = z0 || 0;
    for (k = 0; k < NA; k++) {
      a = 2 * Math.PI * k / NA; sx = Math.sin(a); cz = -Math.cos(a); b = null;
      for (d = 400; d < 58000; d *= 1.035) { h = this.alt(x0 + sx * d, z0 + cz * d); if (h < 80) continue; v = (h - d * d / 14.7e6 - 2) / d; if (!b || v > b.vu) b = { x: x0 + sx * d, z: z0 + cz * d, h: h, vu: v, a: a }; }
      if (b && b.vu > 0.026) L.push(b);                    // (moins d'un degré et demi : une colline, on ne la cherche pas des yeux)
    }
    L.sort(function (p, q) { return q.vu - p.vu; });
    L.forEach(function (p) {
      if (G.length >= 4 || p.vu < 0.3 * L[0].vu) return;
      if (G.every(function (q) { return Math.abs(Math.atan2(Math.sin(p.a - q.a), Math.cos(p.a - q.a))) > Math.PI / 4; })) G.push(p);
    });
    return G;
  };
  Terrain.prototype.sol = function (x, z) {
    var j = Math.floor((x - C0 + 6) / 24), i = Math.floor((z - C0 + 6) / 24);
    return (i < 0 || j < 0 || i >= NS || j >= NS) ? (this.alt(x, z) > 0 ? 4 : 0) : this.classes[i * NS + j];
  };
  Terrain.prototype.houle = function (x, z) { return (x > C0 && x < LIM && z > C0 && z < LIM) ? bil(this.mh, NM, (x - CM) / PM, (z - CM) / PM) : 1; };
  Terrain.prototype.vent = function (x, z) { return this.mv && x > C0 && x < LIM && z > C0 && z < LIM ? bil(this.mv, NM, (x - CM) / PM, (z - CM) / PM) : 1; };

  // La houle sur le fond (js/houle.js), calculée une fois par houle et gardée. ouvert : elle vient de la mer ; sinon elle naît sur place.
  Terrain.prototype.lever = function (dir, om, a0, aS) {
    if (!Houle) return null;
    var cle = [dir, om, a0, aS].map(function (v) { return v.toFixed(4); }).join(' ');
    if (this.champCle !== cle) { this.champ = new Houle.Champ(this, dir, om, a0, aS, !!(LIEUX[this.id] && LIEUX[this.id].ouvert)); this.champCle = cle; }
    return this.champ;
  };

  // L'abri : une terre ou des arbres au vent freinent le vent sur une vingtaine de fois leur hauteur. On remonte le vent depuis chaque point
  // de l'eau et l'on garde le plus grand angle sous lequel on voit une hauteur. dir : d'où vient le vent (radians, 0 = nord).
  var HAUT = [0, 0, 1, 0, 9, 13, 0, 6, 1, 0, 0, 1, 0, 0, 18, 9];      // hauteur ajoutée par l'occupation du sol
  Terrain.prototype.abriter = function (dir) {
    if (this.mv && this.dirVent === dir) return;
    var ux = Math.sin(dir), uz = -Math.cos(dir), m = this.mv = new Float32Array(NM * NM), i, j, s, x, z, a, h, g, b;
    this.dirVent = dir;
    for (i = 0; i < NM; i++) for (j = 0; j < NM; j++) {
      x = CM + j * PM; z = CM + i * PM; a = 0;
      if (this.alt(x, z) < 0) for (s = 24; s < 4200; s *= 1.16) {
        g = x + ux * s; b = z + uz * s; h = this.alt(g, b); if (h <= 0) continue;
        h += HAUT[this.sol(g, b)] - 2; if (h / s > a) a = h / s;
      }
      m[i * NM + j] = 1 - 0.62 * lisse(0.015, 0.16, a);
    }
    // lissé : le vent se rétablit peu à peu
    var t = new Float32Array(m), k, p, q, w;
    for (i = 1; i < NM - 1; i++) for (j = 1; j < NM - 1; j++) { k = 0; w = 0; for (p = -1; p <= 1; p++) for (q = -1; q <= 1; q++) { k += t[(i + p) * NM + j + q]; w++; } m[i * NM + j] = k / w; }
  };

  // Un endroit d'où repartir : assez d'eau pour le foil, ici, autour et sous le vent (on dérive le temps de prendre de la vitesse).
  // On cherche en cercles de plus en plus larges autour du point donné.
  Terrain.prototype.eauLibre = function (x, z, dir, deja) {
    var dx = -Math.sin(dir || 0), dz = Math.cos(dir || 0), T = this, r, k, n, a, X, Y;
    function bon(px, pz) {
      if (T.prof(px, pz) < 1.7) return false;
      var i, b; for (i = 0; i < 8; i++) { b = i * Math.PI / 4; if (T.prof(px + 26 * Math.cos(b), pz + 26 * Math.sin(b)) < 1.35) return false; }
      return T.prof(px + 55 * dx, pz + 55 * dz) > 1.35 && T.prof(px + 85 * dx, pz + 85 * dz) > 1.2;
    }
    if (bon(x, z)) return [x, z];
    for (r = 12; r < 2600; r *= 1.09) {
      n = Math.max(8, Math.round(2 * Math.PI * r / 24)); if (n > 72) n = 72;
      for (k = 0; k < n; k++) { a = 2 * Math.PI * k / n; X = x + r * Math.cos(a); Y = z + r * Math.sin(a); if (bon(X, Y)) return [X, Y]; }
    }
    return deja || [0, 0];
  };

  // ------------------------------------------------------------------
  // Chargement : <script src="js/lieux/<lieu>.js">, une seule fois ; le terrain est gardé
  // ------------------------------------------------------------------
  var brut = {}, prets = {}, attentes = {};
  function recevoir(d) { brut[d.id] = d; }
  function terrain(id) {
    if (prets[id]) return prets[id];
    if (!brut[id]) return null;
    var t = prets[id] = new Terrain(brut[id]); brut[id] = null; t.courant = LIEUX[id].courant || null; return t;
  }
  function charge(id) { return !!(prets[id] || brut[id]); }
  function charger(id, fait) {
    if (charge(id)) { fait(null); return; }
    if (attentes[id]) { attentes[id].push(fait); return; }
    attentes[id] = [fait];
    var s = document.createElement('script');
    function fin(err) { var l = attentes[id] || []; attentes[id] = null; l.forEach(function (f) { f(err); }); }
    s.src = 'js/lieux/' + id + '.js'; s.async = true;
    s.onload = function () { fin(charge(id) ? null : new Error('données illisibles')); };
    s.onerror = function () { fin(new Error('fichier introuvable')); };
    document.head.appendChild(s);
  }

  var LIEUX;
  // ------------------------------------------------------------------
  // Les six lieux
  //   vents : les vents du lieu { nom, dir (d'où il vient, degrés), kn (nœuds), raf (0 à 2), mer (indice de l'état de la mer du jeu),
  //           heure (solaire), mois, txt }. Le premier est celui que l'on propose.
  //   houleDe : d'où vient la houle (degrés), si ce n'est pas du lit du vent ; courant : [x, z] en m/s. ouvert : la houle arrive de la mer et se
  //           lève sur le fond (js/houle.js) ; ailleurs, elle naît sur place, et la carte houle(x, z) dit sa force.
  //   depart : { r, g } point de départ [x, z] en regular (le vent vient de bâbord) et en goofy (de tribord), pour avoir de l'eau devant soi.
  //   amb : l'ambiance pour le rendu (js/render.js) — brume : visibilité en km ; nuages : { c couverture, b altitude de la base (m), e épaisseur,
  //           t taille } ; eau : { k extinction de la lumière (1/m, r v b), fond couleur du fond, r réflectance de l'eau profonde } ; terre : palette.
  //   reperes : ce que l'on voit autour : [nom, x, z]
  // ------------------------------------------------------------------
  LIEUX = {
    maui: {
      nom: 'Maui', spot: 'Kanahā', pays: 'Hawaï, États-Unis', region: 'Hawaï', lat: 20.9072, lon: -156.4492, saison: 'mai à octobre', niveau: 'Tous niveaux',
      mot: 'L\'alizé, le récif et deux volcans',
      desc: 'Eau turquoise et presque plate entre la plage et la barre de corail, à 450 m du bord. Dehors, l\'alizé lève de vraies vagues à surfer. Le récif affleure : sors par la passe, droit devant le départ, ou vole haut.',
      vents: [{ nom: 'Alizé', dir: 65, kn: 20, raf: 1, mer: 4, heure: 14.6, mois: 7, txt: 'De nord-est à est, presque tous les jours l\'été : l\'effet thermique s\'ajoute à l\'alizé l\'après-midi.' }],
      ouvert: true, depart: { r: [-150, -190], g: [-120, 60] }, plage: [-60, 400], portee: 620,
      amb: { brume: 105, nuages: { c: 0.42, b: 900, e: 900, t: 1.0 }, eau: { k: [0.42, 0.068, 0.036], fond: [0.84, 0.80, 0.68], r: [0.003, 0.045, 0.110] }, terre: 'tropique' },
      reperes: [['Plage de Kanahā', -400, 420], ['La passe', -130, -230], ['Port de Kahului', -3000, 700], ['Aéroport', 1900, 700]]
    },
    garde: {
      nom: 'Lac de Garde', spot: 'Torbole', pays: 'Trentin, Italie', lat: 45.8678, lon: 10.8627, saison: 'printemps à automne', niveau: 'Tous niveaux',
      mot: 'Un fjord au pied des Alpes, réglé comme une horloge',
      desc: 'Un lac étroit entre des parois de plus de mille mètres. Le vent change de sens à midi : le Pelèr descend du nord le matin, l\'Ora remonte du sud l\'après-midi. L\'eau est profonde presque jusqu\'au bord.',
      vents: [{ nom: 'Ora', dir: 196, kn: 17, raf: 0, mer: 1, heure: 15.4, mois: 6, txt: 'Vent du sud, régulier, de midi jusqu\'au coucher du soleil.' },
              { nom: 'Pelèr', dir: 14, kn: 19, raf: 2, mer: 1, heure: 7.6, mois: 6, txt: 'Vent du nord, dès l\'aube et jusque vers midi. Plus rude, et coupé par le relief devant Torbole.' }],
      depart: { r: [0, 0], g: [-350, 0] },
      amb: { brume: 52, nuages: { c: 0.30, b: 2100, e: 700, t: 0.9 }, eau: { k: [0.50, 0.15, 0.13], fond: [0.52, 0.50, 0.42], r: [0.004, 0.026, 0.042] }, terre: 'alpes' },
      reperes: [['Torbole', 1180, -260], ['Riva del Garda', -1350, -2350], ['Monte Brione', 60, -2700], ['Ponale', -2250, 1100]]
    },
    hood: {
      nom: 'Hood River', spot: 'Gorge du Columbia', pays: 'Oregon, États-Unis', region: 'Oregon', lat: 45.72, lon: -121.515, saison: 'mai à septembre', niveau: 'Confirmé',
      mot: 'Le vent remonte le fleuve, la houle se dresse',
      desc: 'Le vent d\'ouest s\'engouffre dans la gorge, à contre-courant : le fleuve lève une houle courte et raide, que l\'on descend en surf. Le courant te ramène au vent. Garde l\'œil sur le banc de sable, devant la ville.',
      vents: [{ nom: 'Vent d\'ouest', dir: 266, kn: 22, raf: 1, mer: 4, heure: 16.0, mois: 7, txt: 'Aspiré par la chaleur de l\'intérieur, il souffle presque tous les jours de l\'été.' }],
      courant: [-0.55, 0.06],
      depart: { r: [-250, 60], g: [-250, -350] },
      amb: { brume: 190, nuages: { c: 0.09, b: 2600, e: 500, t: 0.8 }, eau: { k: [0.75, 0.38, 0.55], fond: [0.50, 0.44, 0.32], r: [0.010, 0.032, 0.034] }, terre: 'gorge' },
      reperes: [['Event Site', 60, 540], ['Le banc de sable', 640, 340], ['The Hook', -1000, 440], ['Wells Island', -1750, 240], ['Pont de Hood River', 1550, 250], ['White Salmon', 1900, -950]]
    },
    tarifa: {
      nom: 'Tarifa', spot: 'Los Lances', pays: 'Andalousie, Espagne', lat: 36.03295, lon: -5.63522, saison: 'toute l\'année', niveau: 'Tous niveaux',
      mot: 'Deux vents, deux mers, et l\'Afrique en face',
      desc: 'Sept kilomètres de sable au bord du détroit de Gibraltar, le Maroc à l\'horizon. Le Poniente vient du large, frais et régulier ; le Levante tombe des collines, chaud, fort et en rafales : il aplatit l\'eau et pousse vers l\'Atlantique.',
      vents: [{ nom: 'Poniente', dir: 282, kn: 17, raf: 0, mer: 2, heure: 17.2, mois: 6, txt: 'Vent d\'ouest, de mer, régulier. Il se lève l\'après-midi et amène un peu de houle.' },
              { nom: 'Levante', dir: 98, kn: 26, raf: 2, mer: 1, heure: 11.0, mois: 7, txt: 'Vent d\'est, de terre, souvent très fort. Prends une petite wing, et reste près du bord.' }],
      ouvert: true, depart: { r: [-260, 260], g: [0, 0] },
      amb: { brume: 135, nuages: { c: 0.20, b: 1500, e: 500, t: 0.9 }, eau: { k: [0.48, 0.12, 0.10], fond: [0.78, 0.66, 0.44], r: [0.005, 0.034, 0.060] }, terre: 'andalousie' },
      reperes: [['Plage de los Lances', 700, -150], ['Tarifa', 2750, 1950], ['Île de las Palomas', 2300, 3430], ['Valdevaqueros', -2900, -2700]]
    },
    lecap: {
      nom: 'Le Cap', spot: 'Blouberg', pays: 'Afrique du Sud', lat: -33.8252, lon: 18.4749, saison: 'octobre à mars', niveau: 'Confirmé',
      mot: 'La montagne de la Table et sa nappe de nuages',
      desc: 'L\'été austral, le vent de sud-est longe la plage et accélère toute la journée. Au sud, un nuage coule sur la montagne de la Table : le « Cape Doctor » est levé. La houle de l\'Atlantique casse près du bord, l\'eau est froide.',
      vents: [{ nom: 'Cape Doctor', dir: 152, kn: 23, raf: 1, mer: 3, heure: 16.6, mois: 1, txt: 'Vent de sud-est, de 16 à 35 nœuds l\'été. Il longe la côte : on navigue travers, vers le large et retour.' }],
      ouvert: true, houleDe: 232,
      depart: { r: [40, -40], g: [-330, 190] },
      amb: { brume: 88, nuages: { c: 0.12, b: 1500, e: 400, t: 0.8, nappe: true }, eau: { k: [0.55, 0.15, 0.13], fond: [0.76, 0.70, 0.56], r: [0.004, 0.032, 0.058] }, terre: 'cap' },
      reperes: [['Kite Beach', 480, 60], ['Big Bay', -900, -2900], ['Table View', 1500, 1700]]
    },
    madeleine: {
      nom: 'Îles-de-la-Madeleine', court: 'Madeleine', spot: 'Havre aux Basques', pays: 'Québec, Canada', region: 'Québec', lat: 47.27824, lon: -61.94397, saison: 'fin juin à début septembre', niveau: 'Débutant',
      mot: 'Une lagune entre deux dunes, au milieu du golfe',
      desc: 'Une grande lagune fermée par les dunes : du vent, et presque pas de vagues. À l\'est et au milieu, il y a assez d\'eau pour un foil ; à l\'ouest, le sable affleure, l\'eau s\'éclaircit : fais demi-tour. Le meilleur endroit pour apprendre.',
      vents: [{ nom: 'Suroît', dir: 228, kn: 18, raf: 1, mer: 1, heure: 15.2, mois: 7, txt: 'Le vent de sud-ouest de l\'été, établi, entre 9 et 22 nœuds.' }],
      depart: { r: [560, 380], g: [60, -60] }, portee: 700,
      amb: { brume: 60, nuages: { c: 0.34, b: 1000, e: 600, t: 1.1 }, eau: { k: [0.55, 0.17, 0.165], fond: [0.76, 0.66, 0.50], r: [0.006, 0.036, 0.060] }, terre: 'madelinots' },
      reperes: [['Dune de l\'Ouest', -2600, -1700], ['Route 199', 1080, -300], ['Parc Fred-Jomphe', 1000, 160], ['Île du Havre Aubert', 0, 2500]]
    }
  };
  (function () { for (var k in LIEUX) { LIEUX[k].id = k; LIEUX[k].reel = true; } })();

  // Position du soleil : cap (degrés depuis le nord) et hauteur (degrés), à l'heure solaire h du 21 du mois donné
  function soleil(lat, mois, h) {
    var j = 30.4 * (mois - 1) + 21, d = 23.44 * DEG * Math.sin(2 * Math.PI * (284 + j) / 365), f = lat * DEG, H = (h - 12) * 15 * DEG;
    var s = Math.sin(f) * Math.sin(d) + Math.cos(f) * Math.cos(d) * Math.cos(H), e = Math.asin(s);
    var x = -Math.cos(d) * Math.sin(H), y = Math.sin(d) * Math.cos(f) - Math.cos(d) * Math.sin(f) * Math.cos(H), a = Math.atan2(x, y) / DEG;
    return { cap: a < 0 ? a + 360 : a, haut: e / DEG };
  }
  var ORDRE = Object.keys(LIEUX);
  return { LIEUX: LIEUX, ORDRE: ORDRE, Terrain: Terrain, recevoir: recevoir, terrain: terrain, charge: charge, charger: charger,
           soleil: soleil, lireImage: lireImage, lireClasses: lireClasses, octets: octets, classe: classe, DEG: DEG };
});
