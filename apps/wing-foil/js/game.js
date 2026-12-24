/*
 * Wing Foil Simulation — boucle de jeu, menu, plans d'eau, matériel, coach, statistiques, son
 * Trois modes : Libre (ce fichier), Tour du monde (js/tour.js) et Versus (js/versus.js) ; pour les deux derniers, il prête son rider, ses
 * instruments et sa boucle, et leur passe la main (état « mode »).
 */
(function () {
  'use strict';
  var P = window.FoilPhysics, DEG = P.DEG, KN = P.KN;
  var VERSION = '7.7';              // écrite à l'accueil, dans les réglages et dans le diagnostic de la manette
  document.querySelector('.acc-version').textContent = 'Version ' + VERSION;
  var KEY = 'foilgame.v2.reglages', KEY_V1 = 'foilgame.v1.reglages';
  var DEF = { assist: 'realiste', physics: 'standard', spot: 'baie', brise: 0, choisi: 0, wind: 18, gust: 1, sea: 1, gear: 'freeride', custom: null, stance: 1, start: 'knees', sound: 1, coach: 1, help: 1, gfx: 'auto', carte: 'tout', vue: 'poursuite', yeux: 'leger', aideYeux: 0, vueDite: 0 };
  var GUST = window.FoilSpots.RAFALES, SEA = window.FoilSpots.MERS;
  var ASSIST = {
    assiste: ['Assisté', 'Le rider tient la hauteur et le cap tout seul ; il se lève, remonte sur la planche et change de mains et de pieds automatiquement. Pour découvrir.'],
    realiste: ['Réaliste', 'Tu gères la hauteur au pied avant / pied arrière (sans appui, la planche vole à plat, mais rien ne la ramène à sa hauteur), la puissance, le départ à genoux, les changements de mains et de pieds, et ton cap : en vol, sans carre du côté du vent, la wing t\'emmène sous le vent. Sur une vague, la wing dans une main, le rider garde sa place.'],
    expert: ['Expert', 'Réflexes plus lents : le rider tarde à se régler quand la wing le porte plus ou moins, et il résiste encore moins à sa traction : il faut plus de carre pour tenir un cap. Tout se pilote, même ta place sur la vague.']
  };
  // modèle physique du foil (voir PHYSIQUE.md, § 13)
  var PHYS = {
    standard: ['Standard', 'Le modèle des versions précédentes : chaque tranche du foil porte de son côté, et le pumping de la planche est généreux.'],
    avance: ['Avancée', 'Modèle tiré de la littérature : ligne portante avec effet de surface (près de la surface, la portance baisse et la traînée monte), ' +
      'portance instationnaire, masse d\'eau entraînée. Le pumping de la planche rend moins, et voler trop haut se paie : le foil ventile d\'un coup, pas toujours au même moment.']
  };
  // rendu : complet ou allégé (js/render.js)
  var GFX = {
    auto: 'Auto : rendu complet, que le jeu allège de lui-même si l\'image saccade.',
    haut: 'Détaillés : rendu complet à la résolution de l\'écran, quoi qu\'il arrive.',
    bas: 'Légers : eau et ciel simplifiés, résolution réduite. Pour un ordinateur sans carte graphique.'
  };
  // la vue (js/render.js, js/yeux.js) : derrière le rider, ou à travers ses yeux ; et ce que l'écran affiche dans ce second cas
  var VUE = { poursuite: 'Derrière toi : la caméra te suit. Sur l\'eau, croix → ou C change de vue ; il y en a trois autres.',
              yeux: 'Par tes yeux : tes mains sur la wing, la planche sous tes pieds, ta vitesse à la montre. Stick droit ou souris : tourner la tête.' };
  // la carte (js/hud.js) : tout le plan d'eau, les abords du rider, ou masquée. La touche T et le bouton Back la font défiler.
  var CARTE = { tout: 'Carte : tout le plan d\'eau', pres: 'Carte : autour de toi', non: 'Carte masquée' }, CARTE_SUITE = { tout: 'pres', pres: 'non', non: 'tout' };
  // rappel des commandes de la manette dans les réglages : [touches, effet]. Les mains : le tableau est écrit pour le départ choisi
  // (position regular ou goofy, talons au vent), puisque la main arrière change de côté avec la wing.
  function padKeys() {
    var r = S.stance > 0;
    return [['<kbd>A</kbd>', 'remonter / se lever / à genoux'],
            ['Stick gauche ↑', 'poids vers l\'avant : descendre'], ['Stick gauche ↓', 'poids vers l\'arrière : monter'], ['Stick gauche ← →', 'tourner (la carre)'],
            ['<kbd>' + (r ? 'RT' : 'LT') + '</kbd>', 'main ' + (r ? 'droite' : 'gauche') + ', à l\'arrière au départ : la wing tire, selon l\'appui'],
            ['<kbd>' + (r ? 'LT' : 'RT') + '</kbd>', 'main ' + (r ? 'gauche' : 'droite') + ', à l\'avant : elle se vide'],
            ['<kbd>LT</kbd> + <kbd>RT</kbd>', 'les deux mains à fond : mi-puissance'],
            ['<kbd>LB</kbd> ou <kbd>RB</kbd>', 'fléchir : pomper la planche'],
            ['<kbd>LT</kbd> <kbd>RT</kbd> <kbd>LB</kbd> <kbd>RB</kbd>', 'pomper : tout serrer, tout relâcher, en rythme'],
            ['Clic du stick gauche', 'la wing dans une main, pour surfer (encore, ou la main arrière : la reprendre)'],
            ['Stick droit', 'la caméra, autour de toi : lâché, elle revient derrière toi (clic : tout de suite) ; par tes yeux, il tourne la tête'],
            ['<kbd>X</kbd> <kbd>Y</kbd>', 'changer de mains / de pieds'], ['<kbd>B</kbd>', 'repartir'], ['Croix → ←', 'changer de vue (par tes yeux, de côté…) / aide'],
            ['<kbd>Back</kbd>', 'la carte : entière / de près / masquée'], ['Croix ↑ ↓', 'vent ±1 nœud'], ['<kbd>Start</kbd>', 'pause et réglages']];
  }
  var START = {
    knees: 'La séquence complète : à genoux, la main arrière ferme la wing pour avancer (on borde), on se lève une fois lancé. Après une chute, il faut remonter sur la planche.',
    standing: 'Départ debout sur la planche, retour automatique après une chute (comme en version 1).',
    flying: 'Départ déjà en vol, pour travailler directement le pilotage et les manœuvres.'
  };
  var CRASH = {
    arrache: 'Arraché sous le vent : trop de puissance dans la wing.',
    chute_au_vent: 'Chute au vent : la wing ne te retenait plus.',
    cabrage: 'Planche trop cabrée.',
    enfournement: 'Enfournement : le nez a planté.',
    coule: 'La planche a coulé sous toi.',
    bout_de_wing: 'Le bout de la wing a accroché l\'eau.',
    surpuissance: 'Arraché vers l\'avant par la wing.',
    wing_a_contre: 'Wing à contre : il fallait changer de mains.',
    impact: 'Le foil est sorti de l\'eau : retombée trop violente.',
    equilibre: 'Perte d\'équilibre : debout à l\'arrêt, la planche est trop instable.',
    obstacle: 'Échoué : le foil a touché le fond.'
  };

  // ---------------- plans d'eau d'entraînement (js/spots.js) et destinations (js/lieux.js) ----------------
  var SPOTS = window.FoilSpots.SPOTS, spotObstacles = window.FoilSpots.obstacles, Lieux = window.FoilLieux, LIEUX = Lieux.LIEUX;
  function existe(id) { return Object.prototype.hasOwnProperty.call(SPOTS, id) || Object.prototype.hasOwnProperty.call(LIEUX, id); }

  // curseurs du matériel libre : [clé, libellé, unité, décimales]
  var CUSTOM_UI = [
    ['riderMass', 'Rider', 'kg', 0], ['wingArea', 'Wing', 'm²', 1],
    ['boardVol', 'Planche', 'L', 0], ['boardLen', 'Longueur', 'cm', 0],
    ['foilArea', 'Foil avant', 'cm²', 0], ['foilAR', 'Allongement', '', 1],
    ['mastLen', 'Mât', 'cm', 0], ['mastPos', 'Mât avancé de', 'cm', 1],
    ['stabArea', 'Stabilisateur', 'cm²', 0], ['stabInc', 'Calage du stab', '°', 1]
  ];

  function $(id) { return document.getElementById(id); }
  function fr(x, d) { return x.toFixed(d === undefined ? 1 : d).replace('.', ','); }
  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function copy(o) { var r = {}, k; for (k in o) r[k] = o[k]; return r; }

  // Le vent et la mer d'un plan d'eau ; pour une destination, ceux de son vent de rang k (js/lieux.js en donne un ou deux)
  function conditions(id, k) {
    if (!LIEUX[id]) return SPOTS[id];
    var v = LIEUX[id].vents[k] || LIEUX[id].vents[0]; return { vent: v, windDir: v.dir, wind: v.kn, gust: v.raf, sea: v.mer };
  }
  // ---------------- réglages ----------------
  var premiere = false;                                    // aucun réglage gardé : c'est la première visite
  var S = (function () {
    var s = {}, k, o = null;
    for (k in DEF) s[k] = DEF[k];
    s.custom = copy(P.CUSTOM_DEFAULT);
    try {
      o = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!o) {                                            // reprise des réglages de la version 1
        var o1 = JSON.parse(localStorage.getItem(KEY_V1) || 'null');
        if (o1) { o = { assist: o1.assist, wind: o1.wind, gust: o1.gust, gear: o1.gear, stance: o1.stance, sound: o1.sound, coach: o1.coach, help: o1.help,
                        sea: o1.chop ? 1 : 0, start: o1.start === 'flying' ? 'flying' : 'knees' }; }
      }
    } catch (e) { o = null; /* stockage indisponible */ }
    premiere = !o;
    if (o) for (k in o) if (k in DEF && o[k] !== undefined && o[k] !== null) {
      if (k === 'custom') { for (var c in s.custom) if (typeof o.custom[c] === 'number') s.custom[c] = o.custom[c]; } else s[k] = o[k];
    }
    var q = new URLSearchParams(location.search);
    ['assist', 'physics', 'gear', 'start', 'spot', 'gfx', 'carte', 'vue', 'yeux'].forEach(function (n) { if (q.get(n)) s[n] = q.get(n); });
    if (!existe(s.spot)) s.spot = 'baie';
    if (q.get('vent')) s.brise = parseInt(q.get('vent'), 10) || 0;                   // rang du vent dans la liste d'une destination
    s.brise = LIEUX[s.spot] ? clamp(Math.round(s.brise) || 0, 0, LIEUX[s.spot].vents.length - 1) : 0;
    if (q.get('spot')) { var sp = conditions(s.spot, s.brise); s.wind = sp.wind; s.gust = sp.gust; s.sea = sp.sea; }
    ['wind', 'gust', 'sea', 'stance', 'sound', 'coach', 'help'].forEach(function (n) { if (q.get(n) !== null) s[n] = parseFloat(q.get(n)); });
    if (q.get('chop') !== null) s.sea = parseFloat(q.get('chop')) > 0 ? 1 : 0;        // ancien paramètre
    if (s.start === 'water') s.start = 'standing';
    if (!ASSIST[s.assist]) s.assist = 'realiste';
    if (!PHYS[s.physics]) s.physics = 'standard';
    if (!GFX[s.gfx]) s.gfx = 'auto';
    if (!CARTE[s.carte]) s.carte = 'tout';
    if (!VUE[s.vue]) s.vue = 'poursuite'; if (s.yeux !== 'complet') s.yeux = 'leger';
    if (!P.GEAR[s.gear] && s.gear !== 'custom') s.gear = 'freeride';
    if (!START[s.start]) s.start = 'knees';
    s.sea = clamp(Math.round(s.sea) || 0, 0, SEA.length - 1); s.gust = clamp(Math.round(s.gust) || 0, 0, 2);
    s.wind = clamp(Math.round(s.wind) || 17, 8, 30);
    return s;
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignoré */ } }

  // ---------------- le jeu dans une page web (cadre <iframe>, comme sur mathopo.ca) ----------------
  // La page peut avoir un bouton « Son » : elle envoie { type: 'mathopo:son', son: true | false } au jeu,
  // et le jeu lui annonce son réglage par le même message (au chargement, puis quand il change dans le jeu).
  var EMBED = window.parent !== window;
  function tellSound() {
    if (!EMBED) return;
    try { window.parent.postMessage({ type: 'mathopo:son', son: !!S.sound }, '*'); } catch (e) { /* page inaccessible */ }
  }
  function gearSpec() { return S.gear === 'custom' ? copy(S.custom) : S.gear; }

  // ---------------- initialisation ----------------
  var sim, input, renderer, hud;
  try {
    // la graine change à chaque partie : en physique avancée, la ventilation ne se déclenche pas toujours au même moment
    sim = new P.FoilSim({ assist: S.assist, gear: gearSpec(), stance: S.stance, model: S.physics, seed: (Date.now() % 2147483646) + 1 });
    input = new window.FoilInput(window);
    renderer = new window.FoilRenderer($('gl'));
    renderer.setQualityMode(S.gfx); renderer.camMode = S.vue === 'yeux' ? 4 : 0;
    hud = new window.FoilHUD($('hud'));
  } catch (err) {
    $('menu').hidden = true; $('accueil').hidden = true; $('fatal').hidden = false;
    $('fatalMsg').textContent = 'Ce navigateur ne peut pas afficher le jeu (WebGL requis). Détail : ' + err.message;
    return;
  }

  var Rendu = window.FoilRenderer;
  var state = 'menu';             // accueil | menu (les réglages) | play | pause | destinations | voyage | mode (Tour du monde ou Versus : c'est « mode » qui mène)
  var mode = null, tour = null, versus = null;             // le contrôleur en cours, et les deux, créés à la première visite
  function surLEau() { return state === 'play' || (state === 'mode' && mode.enMer()); }
  var last = 0, snap = true, curSpot = SPOTS[S.spot] || SPOTS.baie;      // le plan d'eau où l'on est (celui des réglages, une fois chargé)
  var ctl = { lean: 0, roll: 0, sheet: 0, crouch: 0, wingFA: 0, wingUp: 0, flip: false, feet: false, action: false };
  var stats, pending = null, coachT = 0, tipT = 0, tipI = 0, slowT = 0, vRef = 0, toeT = 0, breachPrev = false, crashText = '';
  var atPrev = 90, bearT = 0, ltT = 0;       // temps depuis le dernier vol ; allure précédente et durée d'abattée (coach)
  var coteW = 1, basT = 0;                                 // côté de la wing, lissé (le rôle des mains à la manette) ; temps de vol au ras de l'eau
  var pousseT = 0;                                         // coach : la vague pousse depuis un moment, wing tenue à deux mains
  var mouT = 0, cedeT = 0, volT = 0, satT = 0, pompT = 0, videT = 0, hautT = 0, rasT = 0, calmeT = 9;      // coach : wing molle au portant, bras qui cèdent, premières secondes de vol, corps en butée, pumping en cours, mains relâchées en vol
  var journal = [], journalT = 0;                          // la dernière minute de navigation, une ligne par seconde (diagnostic de la manette)
  var H = 1 / 480, resetT = 0;

  // upwind : distance gagnée au vent depuis le départ (m ; négative : perdue sous le vent), mesurée dans l'axe du vent moyen
  // trajet : le chemin parcouru depuis le départ, pour la carte (js/hud.js) ; il repart de zéro avec les statistiques
  var Carte = window.FoilHUD.carte, carteG = { mode: 'tout', marques: null, trajet: null, dist: 0, defi: null };
  function newStats() { return { flight: 0, bestFlight: 0, surf: 0, bestSurf: 0, vmax: 0, dist: 0, tacks: 0, jibes: 0, touch: 0, crashes: 0, time: 0, upwind: 0, O0: null, trajet: Carte.trajet() }; }
  stats = newStats();

  function applyEnv() {
    var e = sim.env, sea = SEA[S.sea];
    e.windDir = curSpot.windDir * DEG;
    e.windSpeed = S.wind * KN;
    e.gust = GUST[S.gust][0]; e.shift = GUST[S.gust][1] * DEG;
    e.chop = sea.chop; e.swellH = sea.H; e.swellT = sea.T; e.swellKind = sea.kind || null;
    e.swellDir = e.windDir + Math.PI + curSpot.swellOff * DEG;
  }
  // La fiche d'une destination, au format des plans d'eau de js/spots.js, avec son terrain (qui doit être chargé)
  function destination(id, k) {
    var L = LIEUX[id], c = conditions(id, k);
    return { key: id + ':' + L.vents.indexOf(c.vent), reel: true, lieu: L, vent: c.vent, terrain: Lieux.terrain(id), label: L.nom, desc: L.desc, windDir: c.windDir,
             swellOff: L.houleDe === undefined ? 0 : P.wrapPi((L.houleDe - c.windDir) * DEG) / DEG, marks: [], depart: L.depart };
  }
  function poserLieu(sp) {
    curSpot = sp;
    if (curSpot.reel) curSpot.terrain.abriter(curSpot.windDir * DEG);
    sim.lieu = curSpot.reel ? curSpot.terrain : null;
    sim.obstacles = curSpot.reel ? [] : spotObstacles(curSpot);
    renderer.setSpot(curSpot);
  }
  function loadSpot() {
    // (une destination pas encore chargée : on reste devant la baie, le temps d'y aller ; voir embarquer)
    poserLieu(SPOTS[S.spot] || (Lieux.charge(S.spot) ? destination(S.spot, S.brise) : SPOTS.baie));
    applyEnv();
  }
  function placeRider() {
    sim.setAssist(S.assist);
    sim.setModel(S.physics);
    sim.setGear(gearSpec());
    sim.stance = S.stance;
    sim.fullStart = S.start === 'knees';
    var d = curSpot.depart ? (S.stance > 0 ? curSpot.depart.r : curSpot.depart.g) : [0, 0];      // une destination a un départ par amure
    sim.reset({ x: d[0], z: d[1], mode: S.start === 'flying' ? 'flying' : 'water', posture: S.start === 'knees' ? 'kneel' : 'stand',
                keepStance: true, stance: S.stance, side: S.stance });
    sim.drainEvents();
    snap = true;
  }
  function startRun() {
    loadSpot();
    placeRider();
    input.resetStates();
    if (S.start === 'flying') input.kb.sheetBase = 0.5;
    stats = newStats(); pending = null; input.actArme = false;
    journal = []; journalT = 0; mouT = 0; cedeT = 0; volT = 0; satT = 0; pompT = 0; videT = 0; hautT = 0; rasT = 0; calmeT = 9; pousseT = 0;
    hud.toasts = []; hud.setCoach('');
  }
  loadSpot();
  placeRider();

  // ---------------- son (WebAudio, bruit filtré) ----------------
  var audio = null;
  function initAudio() {
    if (audio || !S.sound) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      var ac = new AC(), n = ac.sampleRate * 2, buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0), b0 = 0, i;
      for (i = 0; i < n; i++) { var w = Math.random() * 2 - 1; b0 = 0.97 * b0 + 0.03 * w; d[i] = 0.55 * w + 4.0 * b0; }
      var master = ac.createGain(); master.gain.value = 0.5;
      // tout passe par ce filtre : ouvert, il ne fait rien ; la tête sous l'eau, il ne laisse que les graves (vue des yeux)
      var masque = ac.createBiquadFilter(); masque.type = 'lowpass'; masque.frequency.value = 20000; masque.Q.value = 0.4; master.connect(masque); masque.connect(ac.destination);
      var chain = function (type, f, q) {
        var src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
        var fl = ac.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
        var gn = ac.createGain(); gn.gain.value = 0;
        src.connect(fl); fl.connect(gn); gn.connect(master); src.start();
        return { f: fl, g: gn };
      };
      // ce que le rider entend, dans la vue des yeux : le vent dans chaque oreille, la toile qui bat au bout de ses bras
      var oreille = function (cote) { var c = chain('lowpass', 420, 0.5); if (ac.createStereoPanner) { c.g.disconnect(); var p = ac.createStereoPanner(); p.pan.value = 0.85 * cote; c.g.connect(p); p.connect(master); } return c; };
      var toile = chain('bandpass', 1050, 0.9), bat = ac.createOscillator(), batG = ac.createGain(); bat.type = 'sawtooth'; bat.frequency.value = 9; batG.gain.value = 0; bat.connect(batG); batG.connect(toile.g.gain); bat.start();
      var osc = ac.createOscillator(); osc.type = 'triangle'; osc.frequency.value = 120;
      var og = ac.createGain(); og.gain.value = 0; osc.connect(og); og.connect(master); osc.start();
      audio = { ac: ac, master: master, wind: chain('bandpass', 700, 0.5), water: chain('lowpass', 1400, 0.7), splash: chain('bandpass', 1800, 0.4), osc: osc, og: og, sp: 0, masque: masque, gauche: oreille(-1), droite: oreille(1), toile: toile, bat: bat, batG: batG, raf: 1 };
    } catch (e) { audio = null; }
  }
  var simSon = sim, camSon = null;                         // le rider que l'on entend, et sa caméra (en Versus, ceux du premier joueur ; null : la caméra du moteur)
  // Les petits sons du jeu : des notes brèves. n : bip et top (compte à rebours), passage, arrivee, or, faute, chute, choix.
  var NOTES = { bip: [[523, 0, 0.16, 0.20]], top: [[1047, 0, 0.42, 0.24]], passage: [[784, 0, 0.12, 0.16], [1175, 0.09, 0.20, 0.16]], arrivee: [[659, 0, 0.14, 0.18], [880, 0.12, 0.14, 0.18], [1319, 0.24, 0.42, 0.20]],
                or: [[523, 0, 0.14, 0.18], [659, 0.12, 0.14, 0.18], [784, 0.24, 0.14, 0.18], [1047, 0.36, 0.60, 0.24]], faute: [[311, 0, 0.16, 0.18], [233, 0.13, 0.28, 0.18]], chute: [[196, 0, 0.22, 0.14]], choix: [[660, 0, 0.05, 0.06]] };
  function jingle(n) {
    if (!audio || !S.sound || !NOTES[n]) return;
    NOTES[n].forEach(function (q) {
      var ac = audio.ac, o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime + q[1] + 0.005; o.type = 'triangle'; o.frequency.value = q[0];
      g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(q[3], t0 + 0.012); g.gain.exponentialRampToValueAtTime(0.0008, t0 + q[2]); o.connect(g); g.connect(audio.master); o.start(t0); o.stop(t0 + q[2] + 0.04);
    });
  }
  // Par les yeux du rider, on entend aussi par ses oreilles. Le vent apparent souffle dans celle qui lui fait face, par bouffées ; il se tait quand on file
  // avec lui. La wing qui faseye bat plus vite quand le vent forcit. Sous l'eau, tout s'étouffe, et des bulles montent.
  function ouir(t, aw, on, now, dt) {
    var c = camSon || renderer, o = c.camMode === 4 ? c.oeil : null, k = o ? on : 0, sec = o ? 1 - Math.min(1, o.sous || 0) : 1, a, f, i;
    audio.masque.frequency.setTargetAtTime(sec < 0.5 ? 380 : 20000, now, sec < 0.5 ? 0.02 : 0.05);
    a = o ? Math.sin((t.heading || 0) + (t.awa || 0) - Math.atan2(o.dir ? o.dir[0] : 0, o.dir ? -o.dir[2] : 1)) : 0;                                  // d'où vient le vent apparent, par rapport au nez : + à droite
    audio.raf += (0.72 + 0.56 * Math.random() - audio.raf) * Math.min(1, dt * 7); f = k * 0.30 * aw * aw * audio.raf;
    audio.gauche.g.gain.setTargetAtTime(f * (0.55 - 0.45 * a), now, 0.07); audio.droite.g.gain.setTargetAtTime(f * (0.55 + 0.45 * a), now, 0.07);
    audio.gauche.f.frequency.setTargetAtTime(230 + 420 * aw * audio.raf, now, 0.1); audio.droite.f.frequency.setTargetAtTime(230 + 420 * aw * audio.raf, now, 0.1);
    // la toile : tenue d'une main ou choquée, elle bat
    f = t.posture === 'swim' || t.crashed ? 0 : clamp(Math.max(t.flag || 0, 1 - (t.sheet || 0) / 0.22), 0, 1) * clamp(((t.aws || 0) - 2.5) / 9, 0, 1);
    audio.toile.g.gain.setTargetAtTime(k * 0.020 * f, now, 0.1); audio.batG.gain.setTargetAtTime(k * 0.024 * f, now, 0.1); audio.bat.frequency.setTargetAtTime(5 + 0.75 * (t.aws || 0) + 2 * audio.raf, now, 0.2);
    if (!o) return;
    if ((o.plouf || 0) !== (audio.plouf || 0) || (o.sortie || 0) !== (audio.sortie || 0)) { if (o.plouf > (audio.plouf || 0)) splash(1.2); if (o.sortie > (audio.sortie || 0)) splash(0.7); audio.plouf = o.plouf || 0; audio.sortie = o.sortie || 0; }
    if (k && o.sous > 0.5 && Math.random() < 16 * dt) for (i = 0; i < 2; i++) bulle(now + i * 0.05);
  }
  function bulle(t0) {
    var ac = audio.ac, o = ac.createOscillator(), g = ac.createGain(), f = 160 + 260 * Math.random(); o.type = 'sine'; o.frequency.setValueAtTime(f, t0); o.frequency.exponentialRampToValueAtTime(f * (1.7 + Math.random()), t0 + 0.09);
    g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(0.16 + 0.14 * Math.random(), t0 + 0.012); g.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.11); o.connect(g); g.connect(audio.master); o.start(t0); o.stop(t0 + 0.13);
  }
  function updateAudio(dt) {
    if (!audio) return;
    var t = simSon.tel, on = (surLEau() && S.sound) ? 1 : 0, now = audio.ac.currentTime;
    var aw = clamp((t.aws || 0) / 16, 0, 1.3);
    audio.wind.g.gain.setTargetAtTime(on * 0.10 * aw * aw, now, 0.15);
    audio.wind.f.frequency.setTargetAtTime(450 + 500 * aw, now, 0.2);
    var hull = clamp((t.support || 0) / 500, 0, 1) * clamp((t.speed || 0) / 5, 0, 1.2);
    audio.water.g.gain.setTargetAtTime(on * (0.42 * hull + (t.flying ? 0.035 * clamp(t.speed / 8, 0, 1) : 0)), now, 0.08);
    audio.water.f.frequency.setTargetAtTime(700 + 260 * (t.speed || 0), now, 0.1);
    audio.osc.frequency.setTargetAtTime(70 + 16 * (t.speed || 0), now, 0.1);
    audio.og.gain.setTargetAtTime(on * (t.flying ? 0.018 * clamp((t.speed - 3) / 6, 0, 1) : 0), now, 0.12);
    ouir(t, aw, on, now, dt);
    audio.sp = Math.max(0, audio.sp - dt * 2.2);
    audio.splash.g.gain.setTargetAtTime(on * audio.sp, now, 0.02);
    audio.master.gain.setTargetAtTime(S.sound ? 0.5 : 0, now, 0.05);
    // contexte créé sans geste de l'utilisateur (partie lancée à la manette, son remis depuis la page) : le navigateur
    // le laisse en attente ; on le relance dès qu'un clic ou une touche a eu lieu
    if (on && audio.ac.state === 'suspended') {
      audio.rt = (audio.rt || 0) - dt;
      if (audio.rt <= 0) {
        audio.rt = 1.5;
        var ua = navigator.userActivation;
        if (!ua || ua.hasBeenActive) resumeAudio();
      }
    }
  }
  function setSound(on, fromPage) {
    S.sound = on ? 1 : 0; save();
    if (S.sound) { initAudio(); if (state === 'play' || state === 'mode') resumeAudio(); }
    if (state === 'menu' || state === 'pause') refreshMenu();
    sonAccueil();
    if (!fromPage) tellSound();
  }
  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!EMBED || e.source !== window.parent || !d || d.type !== 'mathopo:son') return;
    setSound(!!d.son, true);
    if (state === 'play') hud.toast(S.sound ? 'Son activé' : 'Son coupé', 'info', 1.2);
  });
  function splash(v) { if (audio) audio.sp = Math.max(audio.sp, v); }
  function resumeAudio() {
    if (!audio || audio.ac.state !== 'suspended') return;
    try { var pz = audio.ac.resume(); if (pz && pz.catch) pz.catch(function () { /* refusé : on réessaiera */ }); } catch (e) { /* refusé */ }
  }

  // ---------------- vent minimal du matériel (essais de décollage simulés, en tâche de fond) ----------------
  var mwCache = {}, mwJob = null, mwTimer = 0;
  function mwKey() { return (S.physics === 'avance' ? 'A|' : '') + (S.gear === 'custom' ? 'c:' + JSON.stringify(S.custom) : S.gear); }
  function requestMinWind() {
    var key = mwKey();
    if (mwCache[key] !== undefined || (mwJob && mwJob.key === key)) return;
    clearTimeout(mwTimer);
    mwTimer = setTimeout(function () {
      if (mwKey() !== key) return;                         // le matériel a encore changé entre-temps
      var job = { key: key, spec: gearSpec(), model: S.physics, lo: 6, hi: 32, first: true };
      mwJob = job;
      (function stepJob() {
        if (mwJob !== job) return;                         // remplacée par une demande plus récente
        if (state === 'play' || state === 'mode') { setTimeout(stepJob, 600); return; }      // jamais pendant la navigation, ni pendant un autre mode
        if (job.first) {
          job.first = false;
          if (!P.takeoffTest(job.spec, 32, 30, job.model).ok) { mwCache[key] = 99; mwJob = null; refreshHints(); return; }
        } else if (job.hi - job.lo <= 1) { mwCache[key] = job.hi; mwJob = null; refreshHints(); return; }
        else { var mid = Math.round((job.lo + job.hi) / 2); if (P.takeoffTest(job.spec, mid, 30, job.model).ok) job.hi = mid; else job.lo = mid; }
        setTimeout(stepJob, 0);
      })();
    }, 350);
  }

  // ---------------- menu ----------------
  var menu = $('menu'), menuBody = $('menuBody'), rows = [], focus = [0, 0];
  (function buildCustomPanel() {
    var grid = $('customGrid'), html = '', i, c, r;
    for (i = 0; i < CUSTOM_UI.length; i++) {
      c = CUSTOM_UI[i]; r = P.CUSTOM_RANGE[c[0]];
      html += '<label class="cs" data-row><span class="csl">' + c[1] + '</span>' +
              '<input class="nav" type="range" data-c="' + c[0] + '" min="' + r[0] + '" max="' + r[1] + '" step="' + r[2] + '">' +
              '<output id="co_' + c[0] + '"></output></label>';
    }
    grid.innerHTML = html;
    grid.addEventListener('input', function (e) { var k = e.target && e.target.dataset && e.target.dataset.c; if (k) onCustom(k, parseFloat(e.target.value)); });
  })();

  function gearLine(geo) {
    var g = geo.gear, B = g.board, float = B.vol - geo.M;
    return 'Planche ' + fr(B.vol, 0) + ' L (' + Math.round(B.L * 100) + ' cm) · foil avant ' + Math.round(g.wing.S * 10000) + ' cm² · mât ' + Math.round(g.mast.len * 100) +
           ' cm · wing ' + fr(g.handWing.S, 1) + ' m² · rider ' + fr(g.riderMass, 0) + ' kg — décrochage du foil à ' + fr(geo.vStall / KN) + ' nœuds, ' +
           (float > 12 ? 'la planche porte bien' : (float > -4 ? 'la planche flotte tout juste' : 'la planche coule à l\'arrêt')) + '.';
  }
  function refreshHints() {
    $('assistHint').textContent = ASSIST[S.assist][1];
    $('physHint').textContent = PHYS[S.physics][1];
    $('gfxHint').textContent = GFX[S.gfx] + (S.gfx === 'auto' && renderer.level > 0 ? ' En ce moment : ' + ['', 'résolution réduite', 'rendu allégé', 'rendu allégé, résolution réduite'][renderer.level] + '.' : '');
    var fc = conditions(S.spot, S.brise); $('destNom').textContent = LIEUX[S.spot] ? LIEUX[S.spot].nom + ' · ' + LIEUX[S.spot].spot : SPOTS[S.spot].label;
    $('spotHint').textContent = (fc.vent ? fc.vent.nom + ', ' : 'Vent ') + window.FoilDestinations.de(fc.windDir) + ' : d\'habitude ' + fc.wind + ' nœuds et ' + SEA[fc.sea].label + ' à cet endroit.';
    $('seaHint').textContent = SEA[S.sea].hint;
    $('startHint').textContent = START[S.start]; $('vueHint').textContent = VUE[S.vue]; $('vueEcran').hidden = S.vue !== 'yeux';
    // le matériel affiché est celui des réglages (en pause, il peut différer de celui qui navigue)
    $('gearHint').textContent = gearLine(P.buildGeometry(gearSpec()));
    var w = S.wind, mw = mwCache[mwKey()], txt;
    if (mw === undefined) { txt = 'Calcul du vent minimal pour ce matériel…'; requestMinWind(); }
    else if (mw >= 99) txt = 'Ce matériel ne décolle pas, même par 32 nœuds : wing trop petite ou foil trop petit pour ce poids.';
    else if (w < mw - 3) txt = 'Vent trop faible pour ce matériel, qui décolle sans pomper vers ' + mw + ' nœuds : décoller sera très difficile, voire impossible.';
    else if (w < mw) txt = 'Vent léger : il faudra pomper la wing et la planche pour décoller (sans pomper, il faut ' + mw + ' nœuds).';
    else if (w > mw + 9) txt = 'Vent fort pour ce matériel (il décolle dès ' + mw + ' nœuds) : surpuissance probable, pense à choquer et à monter la wing.';
    else txt = 'Bon vent pour ce matériel : il décolle sans pomper dès ' + mw + ' nœuds.';
    $('windHint').textContent = txt;
  }
  function refreshMenu() {
    var segs = menu.querySelectorAll('.seg'), i, c;
    for (i = 0; i < segs.length; i++) segs[i].classList.toggle('on', String(S[segs[i].dataset.set]) === segs[i].dataset.val);
    $('wind').value = S.wind; $('windOut').textContent = S.wind + ' nœuds';
    $('padTable').innerHTML = padKeys().map(function (l) { return '<tr><td>' + l[0] + '</td><td>' + l[1] + '</td></tr>'; }).join('');
    $('customPanel').hidden = S.gear !== 'custom';
    for (i = 0; i < CUSTOM_UI.length; i++) {
      c = CUSTOM_UI[i];
      var el = menu.querySelector('input[data-c="' + c[0] + '"]');
      if (el && document.activeElement !== el) el.value = S.custom[c[0]];
      $('co_' + c[0]).textContent = fr(S.custom[c[0]], c[3]) + (c[2] ? ' ' + c[2] : '');
    }
    refreshHints();
    $('btnPlay').textContent = state === 'pause' ? 'Reprendre' : 'Naviguer';
    $('btnRestart').hidden = state !== 'pause';
    $('menuTitle').textContent = state === 'pause' ? 'Pause' : 'Réglages';
    $('menuSub').textContent = state === 'pause' ? 'Vent, rafales, mer, pilotage et physique s\'appliquent tout de suite ; le matériel et le départ, au prochain « Repartir du début ».'
                                                 : 'Navigation libre : la destination, le vent, le matériel et le pilotage. Version ' + VERSION + '.';
    // lignes navigables à la manette / aux flèches ; le focus reste sur le même élément quand des lignes apparaissent
    var cur = rows[focus[0]] && rows[focus[0]][focus[1]], j;
    rows = [];
    var rr = menu.querySelectorAll('[data-row]');
    for (i = 0; i < rr.length; i++) {
      var cache = rr[i].closest && rr[i].closest('[hidden]');
      if (cache && cache !== menu) continue;                 // (la carte elle-même est cachée tant qu'on est à l'accueil ou sur l'eau)
      var list = [].slice.call(rr[i].querySelectorAll('.nav')).filter(function (e) { return !e.hidden; });
      if (list.length) rows.push(list);
    }
    if (cur) for (i = 0; i < rows.length; i++) { j = rows[i].indexOf(cur); if (j >= 0) { focus = [i, j]; break; } }
    moreHint();
  }
  // la liste des réglages s'estompe en bas tant qu'il reste des réglages plus bas
  function moreHint() { menuBody.classList.toggle('more', menuBody.scrollTop + menuBody.clientHeight < menuBody.scrollHeight - 6); }
  menuBody.addEventListener('scroll', moreHint);
  window.addEventListener('resize', moreHint);
  function focusEl(el) {
    for (var i = 0; i < rows.length; i++) { var j = rows[i].indexOf(el); if (j >= 0) { setFocus(i, j); return; } }
  }
  function setFocus(r, c) {
    if (!rows.length) return;
    r = clamp(r, 0, rows.length - 1); c = clamp(c, 0, rows[r].length - 1); focus = [r, c];
    var all = menu.querySelectorAll('.nav.focus'), i; for (i = 0; i < all.length; i++) all[i].classList.remove('focus');
    rows[r][c].classList.add('focus');
    reveal(rows[r][c], r === 0);
  }
  // Montre l'élément dans la liste des réglages. On ne fait défiler que cette liste : scrollIntoView ferait
  // aussi défiler la page qui contient le jeu quand il est intégré dans un cadre.
  function reveal(el, first) {
    var box = menuBody;
    if (!box.contains(el)) return;
    if (first) { box.scrollTop = 0; return; }
    var b = box.getBoundingClientRect(), r = el.getBoundingClientRect(), pad = 12;
    if (r.top < b.top + pad) box.scrollTop -= b.top + pad - r.top;
    else if (r.bottom > b.bottom - pad) box.scrollTop += r.bottom - b.bottom + pad;
  }
  function focusPlay() {
    for (var i = 0; i < rows.length; i++) if (rows[i][0].id === 'btnPlay') { setFocus(i, 0); return; }
    setFocus(rows.length - 1, 0);
  }
  function onSetting(key, val) {
    var num = ['gust', 'sea', 'stance', 'sound', 'coach', 'wind', 'help'].indexOf(key) >= 0;
    S[key] = num ? parseFloat(val) : val;
    if (key === 'spot') { S.brise = 0; var sp = conditions(S.spot, 0); S.wind = sp.wind; S.gust = sp.gust; S.sea = sp.sea; }   // chaque plan d'eau a son vent et sa mer
    save();
    if (state === 'menu') {
      if (key === 'spot') loadSpot();
      if (key === 'spot' || key === 'gear' || key === 'stance' || key === 'start' || key === 'assist') placeRider();
    }
    applyEnv(); sim.setAssist(S.assist); sim.setModel(S.physics);
    if (key === 'gfx') renderer.setQualityMode(S.gfx);
    if (key === 'vue') { renderer.camMode = S.vue === 'yeux' ? 4 : 0; renderer.recentrer(); }
    if (key === 'sound') { if (S.sound) initAudio(); tellSound(); }
    refreshMenu();
  }
  function onCustom(key, val) {
    var r = P.CUSTOM_RANGE[key]; if (!r || isNaN(val)) return;
    S.custom[key] = clamp(val, r[0], r[1]);
    save();
    if (state === 'menu' && S.gear === 'custom') placeRider();
    refreshMenu();
  }
  menu.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.seg') : null;
    if (b) { onSetting(b.dataset.set, b.dataset.val); focusEl(b); }
  });
  $('wind').addEventListener('input', function () { onSetting('wind', this.value); });
  $('btnCustomReset').addEventListener('click', function () {
    S.custom = copy(P.CUSTOM_DEFAULT); save();
    if (state === 'menu' && S.gear === 'custom') placeRider();
    refreshMenu(); focusEl(this);
  });
  $('btnPlay').addEventListener('click', function () { play(); });
  $('btnRestart').addEventListener('click', function () { state = 'menu'; play(); });
  $('btnAccueil').addEventListener('click', function () { versAccueil(); });
  $('btnDest').addEventListener('click', function () { montrerDestinations(state); });
  function fsEl() { return document.fullscreenElement || document.webkitFullscreenElement || null; }
  $('btnFull').addEventListener('click', function () {
    var el = document.documentElement, p;
    try {
      if (fsEl()) p = (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else p = (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
      if (p && p.catch) p.catch(function () { /* refusé */ });
    } catch (e) { /* refusé */ }
  });
  function fsLabel() { $('btnFull').textContent = fsEl() ? 'Quitter le plein écran' : 'Plein écran'; }
  document.addEventListener('fullscreenchange', fsLabel);
  document.addEventListener('webkitfullscreenchange', fsLabel);
  // Dans une page web, c'est la page qui met le cadre du jeu en plein écran (son bouton, au-dessus du jeu) : le bouton
  // du menu est masqué. Il l'est aussi là où le plein écran n'est pas possible.
  if (EMBED || !(document.fullscreenEnabled || document.webkitFullscreenEnabled)) $('btnFull').hidden = true;
  function play() {
    initAudio(); resumeAudio();
    if (state !== 'pause') { embarquer(); return; }
    enRoute();
  }
  function enRoute() {
    state = 'play'; menu.hidden = true; accueil.hidden = true; last = 0; input.actArme = false;
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  }
  // Départ. Une destination se charge au moment d'y aller (js/lieux/<lieu>.js, une centaine de Ko), puis son décor se construit : un écran
  // d'attente couvre ce temps-là. Les plans d'eau d'entraînement sont prêts tout de suite.
  var attente = $('attente'), voyage = 0, corpsFin = false;
  // La vue à travers les yeux du rider demande ses propres programmes graphiques et un corps plus fin (js/corps_yeux.js, 1,2 Mo). Les programmes
  // se compilent au départ ; le corps arrive cinq secondes après, en arrière-plan (ou à la première utilisation, si le navigateur économise les données).
  function appreter() {
    window.FoilYeux.chauffer(renderer);
    if (corpsFin || (navigator.connection && navigator.connection.saveData)) return;
    corpsFin = true; setTimeout(function () { window.FoilYeux.charger(); }, 5000);
  }
  function embarquer() {
    var id = S.spot, n = ++voyage;
    if (SPOTS[id] || (Lieux.charge(id) && curSpot.reel && curSpot.lieu.id === id)) { startRun(); appreter(); enRoute(); return; }
    state = 'voyage'; menu.hidden = true; accueil.hidden = true; attente.hidden = false;
    $('attLieu').textContent = LIEUX[id].nom; $('attSpot').textContent = LIEUX[id].spot; $('attMot').textContent = LIEUX[id].mot;
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    // (deux temps, pour que l'écran d'attente s'affiche avant que la construction n'occupe le navigateur)
    setTimeout(function () {
      if (n !== voyage) return;
      Lieux.charger(id, function (err) {
        if (n !== voyage) return;
        if (err) {                                         // fichier absent, ou plus de connexion : retour au choix, avec un mot d'explication
          attente.hidden = true; montrerDestinations('accueil'); destinations.alerte('Le relief de « ' + LIEUX[id].nom + ' » n\'a pas pu être chargé. Vérifie ta connexion, puis réessaie.'); return;
        }
        // (une image dessinée sous l'écran d'attente : les programmes graphiques se compilent et le ciel se calcule là, pas une fois sur l'eau)
        setTimeout(function () { if (n !== voyage) return; startRun(); renderer.draw(sim, { dt: 0.016, snap: true }); appreter(); attente.hidden = true; enRoute(); }, 30);
      });
    }, 60);
  }
  function pause() { if (state !== 'play') return; state = 'pause'; menu.hidden = false; refreshMenu(); focusPlay(); }
  // L'aide des commandes, en bas de l'écran : on la masque et on la rappelle aussi d'un clic sur son bouton
  // (les instruments sont dessinés sur un canevas : ils disent où se trouve ce bouton, en pixels de la page).
  window.addEventListener('pointerdown', function (ev) {
    var z = hud.zoneAide;
    if (!z || !surLEau() || ev.button > 0) return;
    if (ev.clientX < z.x || ev.clientX > z.x + z.w || ev.clientY < z.y || ev.clientY > z.y + z.h) return;
    aider();
  });
  // l'aide des commandes a deux réglages : dans la vue des yeux, écran allégé, elle ne s'affiche que si on la demande là
  function allege() { return renderer.camMode === 4 && S.yeux === 'leger'; }
  function aider() { var k = allege() ? 'aideYeux' : 'help'; S[k] = S[k] ? 0 : 1; save(); }
  // La souris (ou le doigt) sur l'eau : on glisse, et la caméra tourne ; dans la vue des yeux, c'est la tête. Relâchée, elle revient d'elle-même.
  var prise = null, teteDite = false;
  window.addEventListener('pointerdown', function (ev) {
    var z = hud.zoneAide, c = ev.target; if (!surLEau() || ev.button > 0 || (c !== $('hud') && c !== $('gl'))) return;
    if (z && ev.clientX >= z.x && ev.clientX <= z.x + z.w && ev.clientY >= z.y && ev.clientY <= z.y + z.h) return;
    prise = { id: ev.pointerId, x: ev.clientX, y: ev.clientY };
  });
  window.addEventListener('pointermove', function (ev) {
    if (!prise || ev.pointerId !== prise.id) return; if (!surLEau()) { prise = null; return; }
    var k = 2.4 / Math.max(320, window.innerHeight), q = state === 'mode' && mode.camera ? mode.camera() : renderer; if (q) window.FoilRenderer.prototype.tourner.call(q, (ev.clientX - prise.x) * k, (ev.clientY - prise.y) * k); prise.x = ev.clientX; prise.y = ev.clientY;
  });
  ['pointerup', 'pointercancel', 'blur'].forEach(function (n) { window.addEventListener(n, function () { prise = null; }); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { pause(); if (state === 'mode') mode.pause(); } });
  // Au clavier, si le jeu perd le focus (clic ailleurs dans la page qui le contient, autre fenêtre), les touches
  // n'arrivent plus : pause. On attend un instant, car la page peut rendre le focus aussitôt (ses boutons « Son »
  // et « Plein écran »). À la manette, le jeu continue : elle fonctionne sans le focus.
  var blurTimer = 0;
  window.addEventListener('blur', function () {
    clearTimeout(blurTimer);
    blurTimer = setTimeout(function () {
      if (input.device === 'gamepad' || document.hasFocus()) return;
      if (state === 'play') pause(); else if (state === 'mode') mode.pause();
    }, 400);
  });
  window.addEventListener('focus', function () { clearTimeout(blurTimer); });
  refreshMenu(); focusPlay();

  // ---------------- essai et réglage de la manette ----------------
  // Le menu montre en direct ce que le jeu lit de la manette : LT, RT, LB, RB, les deux sticks, les boutons, et les valeurs
  // brutes du navigateur ; le pied du menu en reprend l'essentiel (les gâchettes, les mains, le stick gauche). Si LT, RT
  // ou le stick droit n'y répondent pas, le joueur les montre lui-même (js/input.js, reglageDebut) : le jeu retient
  // l'entrée qui bouge, pour cette manette. Un stick droit qui n'a pas encore bougé est cerclé de pointillés.
  // « Copier le diagnostic » : tout ce que le navigateur donne de la manette, ce que le jeu en fait, et la dernière minute
  // de navigation seconde par seconde, en un texte à coller dans un message.
  var PT = { lt: $('ptLT'), rt: $('ptRT'), lb: $('ptLB'), rb: $('ptRB'), l: $('ptL'), r: $('ptR'), rsq: $('ptRsq'), info: $('ptInfo'), brut: $('ptBrut'), auto: $('btnPadAuto'),
             box: $('padSetup'), txt: $('padSetupTxt'), et: $('padSetupEtape'), mini: $('padMini'), mlt: $('pmLT'), mrt: $('pmRT'), mlb: $('pmLB'), mrb: $('pmRB'),
             ml: $('pmL'), mr: $('pmR'), mrsq: $('pmRsq'), diag: $('ptDiag') }, setupT = 0, ptPerdu = 0, PT_NOMS = ['a', 'b', 'x', 'y', 'lb', 'rb', 'back', 'start', 'up', 'down', 'left', 'right'],
      PT_LIB = { a: 'A', b: 'B', x: 'X', y: 'Y', lb: 'LB', rb: 'RB', back: 'Back', start: 'Start', up: 'Croix ↑', down: 'Croix ↓', left: 'Croix ←', right: 'Croix →' };
  function padTest(dt) {
    var p = input.pad, reg = input.reglageEtat(), i, on = [], f2 = function (x) { return (x < 0 ? '−' : '') + Math.abs(x).toFixed(2); };
    PT.lt.style.width = PT.mlt.style.width = Math.round((p ? p.lt : 0) * 100) + '%'; PT.rt.style.width = PT.mrt.style.width = Math.round((p ? p.rt : 0) * 100) + '%';
    PT.mini.hidden = !p;
    var pos = function (el, x, y, k) { el.style.transform = 'translate(' + ((p ? x : 0) * k).toFixed(1) + 'px,' + ((p ? y : 0) * k).toFixed(1) + 'px)'; };
    pos(PT.l, p && p.lx, p && p.ly, 10); pos(PT.r, p && p.rx, p && p.ry, 10); pos(PT.ml, p && p.lx, p && p.ly, 6); pos(PT.mr, p && p.rx, p && p.ry, 6);
    var lbOn = !!(p && p.btn.lb), rbOn = !!(p && p.btn.rb);
    PT.lb.classList.toggle('on', lbOn); PT.mlb.classList.toggle('on', lbOn); PT.rb.classList.toggle('on', rbOn); PT.mrb.classList.toggle('on', rbOn);
    // le stick droit (la caméra) : tant qu'il n'a pas bougé, son rond est en pointillés
    var muet = !!p && !input.vus.d && !reg;
    PT.rsq.classList.toggle('muet', muet); PT.mrsq.classList.toggle('muet', muet);
    if (p) {
      for (i = 0; i < PT_NOMS.length; i++) if (p.btn[PT_NOMS[i]]) on.push(PT_LIB[PT_NOMS[i]]);
      PT.info.textContent = 'Lecture ' + (window.FoilInput.PROFILS[input.gpProfil] || input.gpProfil) + ' · boutons : ' + (on.length ? on.join(' ') : 'aucun') +
                            '. Presse LT, RT, LB, RB et bouge les deux sticks : les barres, les pastilles et les points doivent suivre.' +
                            (p.rsFige ? ' Le stick droit n\'est pas au centre au repos : le jeu ne s\'y fie pas, la caméra ne le suit pas. Règle-le ci-dessous.'
                              : (muet ? ' Le stick droit n\'a pas encore bougé : s\'il ne suit pas ton pouce, règle-le ci-dessous.' : ''));
      var bb = []; for (i = 0; i < input.raw.buttons.length; i++) if (input.raw.buttons[i] > 0.05) bb.push(i + (input.raw.buttons[i] < 0.95 ? ' (' + f2(input.raw.buttons[i]) + ')' : ''));
      // un axe que le jeu ne lit pas et qui s'écarte franchement de son repos : une gâchette ou un stick qu'il ne connaît pas
      var perdu = -1;
      if (p.axesLus) for (i = 0; i < input.raw.axes.length; i++) if (p.axesLus.indexOf(i) < 0 && Math.abs(input.raw.axes[i]) > 0.5 && !(input.raw.axes[i] <= -0.98)) perdu = i;
      if (perdu >= 0) ptPerdu = 4;
      ptPerdu = Math.max(0, ptPerdu - dt);
      PT.brut.textContent = 'Valeurs brutes — axes : ' + input.raw.axes.map(f2).join('  ') + ' · boutons enfoncés : ' + (bb.length ? bb.join(', ') : 'aucun') +
                            (p.rsBoutons ? ' (dans ce navigateur, les boutons 6 et 7 sont le stick droit)' : '') +
                            (ptPerdu > 0 ? '. Un axe bouge sans être lu : si c\'est le stick droit ou une gâchette, règle-le ci-dessous.' : '');
      PT.brut.classList.toggle('alerte', ptPerdu > 0);
    } else {
      PT.info.textContent = input.gpDenied ? 'Manette indisponible ici.' : 'Branche la manette et appuie sur un de ses boutons.';
      PT.brut.textContent = '';
    }
    var appris = !!(input.gpName && input.liens[input.gpName]);
    if (PT.auto.hidden === appris) { PT.auto.hidden = !appris; refreshMenu(); }
    if (reg) {
      PT.box.hidden = false; PT.et.textContent = reg.fini ? 'Terminé' : (reg.erreur ? 'Abandon' : 'Étape ' + reg.etape + ' sur ' + reg.total);
      PT.txt.textContent = reg.texte;
      if (reg.fini || reg.erreur) { setupT += dt; if (setupT > (reg.fini ? 1.4 : 3.5)) { input.reglageFin(); setupT = 0; } } else setupT = 0;
    } else PT.box.hidden = true;
  }
  $('btnPadStick').addEventListener('click', function () { input.reglageDebut('stick'); focusEl(this); });      // sans manette, rien : l'essai dit déjà de la brancher
  $('btnPadSetup').addEventListener('click', function () { input.reglageDebut('gachettes'); focusEl(this); });
  $('btnPadAuto').addEventListener('click', function () { input.oublierReglage(); });
  $('btnPadCancel').addEventListener('click', function () { input.reglageFin(); });
  // Le diagnostic : affiché dans une zone de texte (sélectionnée, pour le copier à la main si besoin) et mis dans le presse-papiers
  function diagnostic() {
    var L = ['Wing Foil Simulation, version ' + VERSION + ' — diagnostic de la manette',
             'Réglages : pilotage ' + S.assist + ', physique ' + S.physics + ', position ' + (S.stance > 0 ? 'regular' : 'goofy') + ', départ ' + S.start +
             ', ' + S.spot + ' ' + S.wind + ' nœuds, matériel ' + S.gear,
             input.diagnostic()];
    if (journal.length) L.push('Dernière navigation, une ligne par seconde (les plus récentes en bas) :', journal.join('\n'));
    else L.push('Pas encore de navigation dans cette session : joue, mets en pause (Start), puis copie de nouveau.');
    return L.join('\n');
  }
  $('btnPadDiag').addEventListener('click', function () {
    var txt = diagnostic(), box = PT.diag, btn = this, fait = function (ok) { btn.textContent = ok ? 'Diagnostic copié : colle-le dans ton message' : 'Diagnostic affiché : copie le texte ci-dessous'; };
    box.hidden = false; box.value = txt;
    try { box.focus(); box.select(); if (box.scrollIntoView) box.scrollIntoView({ block: 'nearest' }); } catch (e) { /* sélection impossible */ }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { fait(true); }, function () { fait(document.execCommand && document.execCommand('copy')); });
      else fait(document.execCommand && document.execCommand('copy'));
    } catch (e) { fait(false); }
    focusEl(btn); moreHint();
  });

  // ---------------- le Tour du monde et le mode Versus ----------------
  // Ce que ce fichier leur prête. Le pilotage, la physique et la position restent ceux des réglages.
  function preparer() { input.resetStates(); stats = newStats(); pending = null; snap = true; hud.toasts = []; hud.setCoach(''); crashText = ''; breachPrev = false; }
  var jeu = {
    sim: sim, rendu: renderer, hud: hud, input: input, reglages: S, neuf: premiere, version: VERSION, sauver: save, preparer: preparer, son: jingle,
    message: function (texte, genre, duree) { hud.toast(texte, genre || 'info', duree || 2); },
    // Aller à un lieu (id, et le rang de son vent), puis fait(erreur). L'écran d'attente couvre le chargement et la construction du décor.
    aller: function (id, v, fait) {
      var cle = SPOTS[id] ? id : id + ':' + (v || 0), n = ++voyage, L = LIEUX[id];
      function arrive() { var c = conditions(id, v || 0); window.FoilSpots.regler(sim.env, c.windDir, c.wind, c.gust, c.sea, L && L.houleDe !== undefined ? (L.houleDe + 180) * DEG : undefined); appreter(); snap = true; last = 0; attente.hidden = true; fait(null); }
      if (curSpot.key === cle) { arrive(); return; }
      attente.hidden = false; $('attLieu').textContent = L ? L.nom : 'Anse-au-Vent'; $('attSpot').textContent = L ? L.spot : 'La baie'; $('attMot').textContent = L ? L.mot : 'Le hameau, son phare et sa jetée';
      setTimeout(function () {
        if (n !== voyage) return;
        if (!L) { poserLieu(SPOTS[id]); arrive(); return; }
        Lieux.charger(id, function (err) {
          if (n !== voyage) return;
          if (err) { attente.hidden = true; hud.toast('Le relief de « ' + L.nom + ' » n\'a pas pu être chargé : vérifie ta connexion', 'bad', 4); fait(err); return; }
          setTimeout(function () { if (n !== voyage) return; poserLieu(destination(id, v || 0)); renderer.draw(sim, { dt: 0.016, snap: true, noGrid: true }); arrive(); }, 30);
        });
      }, 40);
    },
    // l'air et l'eau d'une épreuve de js/defis.js
    meteo: function (d, s) { var L = LIEUX[d.lieu]; window.FoilSpots.regler((s || sim).env, d.dir, d.vent, d.raf, d.mer, L && L.houleDe !== undefined ? (L.houleDe + 180) * DEG : undefined); },
    reprendre: function () { last = 0; input.actArme = false; resumeAudio(); },
    eclabousser: function (s, n, force) { burst(n, force, s); splash(clamp(force * 0.6, 0, 1)); }, embruns: spray, bruit: function (s, cam) { simSon = s || sim; camSon = cam || null; },
    quitter: function (i) { state = 'menu'; mode = null; simSon = sim; renderer.setMarks([]); renderer.recentrer(); if (curSpot !== SPOTS.baie) poserLieu(SPOTS.baie); applyEnv(); placeRider(); preparer(); montrerAccueil(i); }
  };
  function ouvrirMode(nom) {
    if (state === 'mode') return;
    initAudio(); resumeAudio();
    if (nom === 'versus') mode = versus || (versus = window.FoilVersus.creer(jeu)); else mode = tour || (tour = window.FoilTour.creer(jeu));
    state = 'mode'; menu.hidden = true; accueil.hidden = true; last = 0;
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    mode.ouvrir();
  }

  function menuInput(pr) {
    var r = focus[0], c = focus[1], el = rows[r] && rows[r][c];
    if (pr.menuUp) setFocus(r - 1, c);
    if (pr.menuDown) setFocus(r + 1, c);
    if (el && el.type === 'range') {
      if (pr.menuLeft || pr.menuRight) {
        // pas d'un quarantième de la plage (au moins un cran) : on traverse le curseur en une quarantaine d'appuis
        var st = +el.step || 1, big = Math.max(st, Math.round((+el.max - +el.min) / 40 / st) * st);
        var nv = clamp(+el.value + (pr.menuRight ? big : -big), +el.min, +el.max);
        el.value = Math.round(nv / st) * st;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        focusEl(el);
      }
    } else {
      if (pr.menuLeft) setFocus(r, c - 1);
      if (pr.menuRight) setFocus(r, c + 1);
    }
    if (pr.accept && el && el.type !== 'range') { el.click(); if (state !== 'play') { refreshMenu(); focusEl(el); } }
    if ((pr.pause || pr.back) && state === 'pause') play();
    else if ((pr.pause || pr.back) && state === 'menu') versAccueil();      // Échap ou B dans les réglages : retour à l'accueil
  }

  // ---------------- écran d'accueil ----------------
  // L'illustration, le titre, les trois modes (« Libre » : on choisit sa destination ; « Tour du monde » ; « Versus ») et les réglages. On y
  // revient par le bouton « Accueil » des réglages et de la pause, par Échap ou B dans les réglages, et en quittant un mode.
  var accueil = $('accueil'), accChoix = accueil.querySelectorAll('.acc-choix'), accI = 0, accChauffe = 9;      // accChauffe : secondes pendant lesquelles la scène se dessine encore sous l'accueil
  function accVisibles() { var l = [], i; for (i = 0; i < accChoix.length; i++) if (!accChoix[i].hidden) l.push(accChoix[i]); return l; }
  function choisirAccueil(i) {
    var l = accVisibles(), k;
    accI = (i + l.length) % l.length;
    for (k = 0; k < accChoix.length; k++) accChoix[k].classList.toggle('actif', accChoix[k] === l[accI]);
  }
  function sonAccueil() {
    var b = $('accSon'); if (!b) return;
    b.setAttribute('aria-pressed', S.sound ? 'true' : 'false'); b.title = S.sound ? 'Couper le son (M)' : 'Remettre le son (M)';
  }
  function montrerAccueil(i) {
    state = 'accueil'; accueil.hidden = false; menu.hidden = true;
    choisirAccueil(i || 0); sonAccueil();
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  }
  function versAccueil() {                                 // depuis les réglages ou la pause (la navigation en cours s'arrête là)
    var i = state === 'pause' ? 0 : 3;
    if (state === 'pause') { placeRider(); stats = newStats(); hud.toasts = []; hud.setCoach(''); }
    montrerAccueil(i);
  }
  // ---------------- le choix de la destination (js/destinations.js) ----------------
  // On y vient de l'accueil (« Navigation libre »), des réglages ou de la pause ; « Y aller » part tout de suite, avec le vent et la mer du
  // lieu — sauf si c'est déjà le lieu des réglages : on garde alors le vent et la mer que le joueur y a mis.
  var destinations = window.FoilDestinations.creer({
    boite: $('destinations'), mer: SEA, conditions: conditions, reglage: function () { return S; },
    aller: function (id, k, nouveau) {
      S.spot = id; S.brise = LIEUX[id] ? k : 0; S.choisi = 1;
      if (nouveau) { var c = conditions(id, S.brise); S.wind = c.wind; S.gust = c.gust; S.sea = c.sea; }
      save(); destinations.cacher(); state = 'menu'; menu.hidden = true; play();
    },
    retour: function () {
      destinations.cacher();
      if (destDe === 'accueil') montrerAccueil(0); else { state = destDe; menu.hidden = false; refreshMenu(); focusEl($('btnDest')); }
    }
  }), destDe = 'accueil';
  function montrerDestinations(de) {
    destDe = de === 'pause' || de === 'menu' ? de : 'accueil'; state = 'destinations';
    accueil.hidden = true; menu.hidden = true; 
    if (S.choisi || LIEUX[S.spot]) destinations.montrer(S.spot, S.brise); else destinations.montrer('maui', 0);      // première visite : on propose Maui plutôt que le plan d'eau par défaut
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  }
  function accueilInput(pr) {
    var l = accVisibles(), el = document.activeElement;
    var haut = pr.menuUp || pr.stickUp, bas = pr.menuDown || pr.stickDown;      // la croix, les flèches, ou le stick gauche
    if ((haut || bas) && el && el.blur) el.blur();
    if (haut) choisirAccueil(accI - 1);
    if (bas) choisirAccueil(accI + 1);
    if (pr.accept) { if (el && accueil.contains(el) && el.tagName === 'BUTTON') el.click(); else if (l[accI]) l[accI].click(); }
    if (pr.mute) setSound(!S.sound);
    $('accManette').textContent = input.gpName ? 'Manette détectée' : (input.gpDenied ? 'Manette indisponible ici' : 'Manette');
  }
  (function () {
    var i;
    function survol(k) { return function () { var l = accVisibles(), j = l.indexOf(accChoix[k]); if (j >= 0) choisirAccueil(j); }; }
    for (i = 0; i < accChoix.length; i++) { accChoix[i].addEventListener('mouseenter', survol(i)); accChoix[i].addEventListener('focus', survol(i)); }
    $('accLibre').addEventListener('click', function () { initAudio(); resumeAudio(); montrerDestinations('accueil'); });
    $('accTour').addEventListener('click', function () { ouvrirMode('tour'); });
    $('accVersus').addEventListener('click', function () { ouvrirMode('versus'); });
    $('accReglages').addEventListener('click', function () {
      accueil.hidden = true; state = 'menu'; menu.hidden = false; refreshMenu(); focusPlay();
    });
    $('accSon').addEventListener('click', function () { setSound(!S.sound); this.blur(); });
    $('accPlein').addEventListener('click', function () { $('btnFull').click(); this.blur(); });
    if (EMBED || !(document.fullscreenEnabled || document.webkitFullscreenEnabled)) $('accPlein').hidden = true;
  })();

  // ---------------- événements de la simulation ----------------
  function onEvents() {
    var ev = sim.drainEvents(), i, e, t = sim.tel;
    for (i = 0; i < ev.length; i++) {
      e = ev[i];
      if (state === 'mode') mode.evenement(e);
      if (e.type === 'takeoff') { hud.toast('Décollage à ' + fr(e.speed / KN) + ' nœuds', 'good'); input.rumble(0.2, 0.5, 120); }
      else if (e.type === 'touchdown') {
        stats.touch++; splash(0.5); input.rumble(0.7, 0.4, 180);
        burst(40, 0.9);
        if (e.air > 1.5) hud.toast('Touchdown', 'info', 1.6);
        if (pending) { pending.ok = false; }
      } else if (e.type === 'crash') {
        stats.crashes++; crashText = CRASH[e.reason] || ''; if (renderer.camMode !== 4) splash(1.0); input.rumble(1, 1, 450); burst(140, 1.6); pending = null;
      } else if (e.type === 'tack' || e.type === 'jibe') {
        if (e.flying) pending = { type: e.type, t: 0, ok: true };
        else hud.toast(e.type === 'tack' ? 'Virement de bord (sur l\'eau)' : 'Empannage (sur l\'eau)', 'info', 2);
      } else if (e.type === 'breach') { hud.toast('Le foil sort de l\'eau !', 'bad', 1.4); input.rumble(0.3, 1, 200); }
      else if (e.type === 'feet') { hud.toast('Pieds changés : ' + (t.sigma === sim.stance ? 'heelside' : 'toeside'), 'info', 1.6); }
      else if (e.type === 'standup') { hud.toast('Debout !', 'info', 1.2); }
      else if (e.type === 'kneel') { hud.toast('À genoux', 'info', 1.2); }
      else if (e.type === 'mounting') { splash(0.35); }
      else if (e.type === 'mounted') { hud.toast('Sur la planche, à genoux', 'info', 1.6); input.resetStates(); }
      else if (e.type === 'swim') { input.resetStates(); }
      else if (e.type === 'respawn') { snap = true; input.resetStates(); }
      else if (e.type === 'flag') { hud.toast(e.abat ? 'Il tourne vers la vague, puis lâche la wing' : 'Wing dans une main : elle suit le vent', 'info', 1.8); input.rumble(0.15, 0.35, 90); }
      else if (e.type === 'unflag') { if (!sim.crashed && t.posture === 'stand') hud.toast(e.change ? 'Wing reprise, ' + (e.side > 0 ? 'à tribord' : 'à bâbord') : 'Wing reprise à deux mains', 'info', 1.6); }
    }
  }
  function burst(n, sp, s) {
    s = s || sim; var O = s.tel.O; if (!O) return;
    renderer.emit([O[0], (s.tel.eta || 0) + 0.05, O[2]], [s.v[0] * 0.3, 2.2 * sp, s.v[2] * 0.3], 0.16, 0.9, n, 1.4 * sp);
  }

  // ---------------- embruns continus ----------------
  function spray(dt, s) {
    s = s || sim; var t = s.tel, O = t.O; if (!O) return;
    var hd = t.heading, f = [Math.sin(hd), 0, -Math.cos(hd)], r = [Math.cos(hd), 0, Math.sin(hd)], v = t.speed || 0, y0 = t.eta || 0;
    if ((t.support || 0) > 40 && v > 1.2) {
      var rate = clamp(v * 9 * clamp(t.support / 500, 0.2, 1), 0, 90) * dt, n = Math.floor(rate + Math.random());
      for (var i = 0; i < n; i++) {
        var sd = Math.random() < 0.5 ? -1 : 1, fx = 0.2 + Math.random() * 0.5;
        renderer.emit([O[0] + f[0] * fx + r[0] * sd * 0.3, y0 + 0.03, O[2] + f[2] * fx + r[2] * sd * 0.3],
                      [s.v[0] * 0.45 + r[0] * sd * (0.8 + v * 0.18), 0.5 + v * 0.16, s.v[2] * 0.45 + r[2] * sd * (0.8 + v * 0.18)], 0.10, 0.55, 1, 0.15);
      }
    } else if (t.flying && v > 3) {
      // sillage du mât qui perce la surface
      if (Math.random() < 14 * dt) {
        var mx = s.geo.xMast;
        renderer.emit([O[0] + f[0] * mx, y0 + 0.02, O[2] + f[2] * mx], [s.v[0] * 0.25, 0.5 + v * 0.07, s.v[2] * 0.25], 0.06, 0.4, 1, 0.08);
      }
    }
  }

  // distance au bord de l'obstacle le plus proche droit devant (m), ou Infinity
  function hazardAhead() {
    var t = sim.tel, O = t.O, ob = sim.obstacles, v = t.speed || 0, best = Infinity, i;
    if (!O || v < 1) return best;
    var ux = sim.v[0] / v, uz = sim.v[2] / v, d;
    if (sim.lieu) { for (d = 6; d < 200; d += 7) if (sim.lieu.prof(O[0] + ux * d, O[2] + uz * d) < 1.1) return d; return best; }      // une vraie côte : là où l'eau manque sous le foil
    for (i = 0; i < ob.length; i++) {
      var dx = ob[i].x - O[0], dz = ob[i].z - O[2], al = dx * ux + dz * uz;
      if (al < 0) continue;
      var lat = Math.abs(dx * uz - dz * ux);
      var rr = ob[i].rm ? ob[i].r * 1.12 : ob[i].r;
      if (lat < rr + 4) { d = al - Math.sqrt(Math.max(0, rr * rr - lat * lat)); if (d < best) best = d; }
    }
    return best;
  }

  // ---------------- coach ----------------
  var TIPS = [
    'Pour remonter au vent : carre au vent, wing basse et reculée. Plus tu carres, plus tu serres le vent ; trop, et tu t\'arrêtes face au vent.',
    'La carre règle ton angle au vent : relâchée, la planche abat jusqu\'au grand largue ; tenue, elle garde son cap.',
    'Pour virer : prends de la vitesse, lofe en carrant, monte la wing au-dessus de la tête, change de mains face au vent.',
    'Les risées se lisent sur l\'eau : les zones plus sombres annoncent plus de vent.',
    'Entraîne-toi aux touchdowns : pied avant pour poser la planche, pied arrière pour redécoller.',
    'Sans appui des pieds, la planche vole à plat ; elle ne tient pas sa hauteur toute seule : corrige par petites touches.',
    'Vole plutôt au milieu du mât : trop haut, le foil sort de l\'eau ; trop bas, la planche touche.'
  ];
  var TIPS_SWELL = [
    'Dans la houle, accompagne la surface : un peu de pied arrière quand la vague monte, de pied avant quand elle redescend.',
    'Au largue, laisse la houle te pousser : sur la face de la vague, la planche accélère toute seule, tu peux relâcher la wing.',
    'Pour surfer : file au largue, à peu près dans le sens des vagues, et tiens la wing d\'une main quand l\'une d\'elles te pousse. En Expert, c\'est à toi de garder ta place sur sa face.',
    'Garde de la marge sous la planche dans les creux : c\'est là que le foil sort de l\'eau.',
    'La force d\'une vague est sous la surface : l\'eau monte dans sa face avant et porte le foil vers l\'avant. Vole assez haut sur le mât, elle est plus forte près de la surface.',
    'Le panneau « vague » te montre où tu es sur elle. La partie verte de sa face te porte ; sur la crête et dans le creux, elle te lâche.',
    'Pas besoin que la vague casse : le foil la surfe dès qu\'elle est raide. Lance-toi sur sa face à au moins sa vitesse, puis tiens la wing d\'une main.',
    'Quand la vague file devant, quelques coups de jambes te remettent sur sa face. La wing dans une main, le rider les donne de lui-même, sauf en Expert.',
    'Une vague perdue ? La wing dans une main, le rider la laisse filer, coupe en travers, puis se tourne vers la suivante. Laisse le stick au milieu.'
  ], TIPS_BORD = [
    'En arrivant vers le bord, la houle ralentit, se dresse et tourne vers la plage : c\'est là qu\'elle porte le mieux. Sors avant qu\'elle casse, le fond est tout près.'
  ];
  function coach(dt) {
    if (!S.coach) { hud.setCoach(''); return; }
    coachT -= dt; if (coachT > 0) return; coachT = 0.4;
    var t = sim.tel, kb = input.device !== 'gamepad', msg = '', at = Math.abs(t.twa || 0) / DEG, v = t.speedKn || 0;
    // libellé d'une commande : au clavier, à la manette. À la manette, on parle de la main arrière (elle ferme la wing) ; au clavier, on borde.
    var mains = !kb, K = function (k, p) { return kb ? k : p; };
    var vS = sim.geo.vStall / KN, vDec = vS * 1.04;                 // vitesse à partir de laquelle un appui arrière peut faire décoller (nœuds)
    var vSeule = vS * 1.3;                                           // vitesse vers laquelle la planche décolle d'elle-même
    // manette : la gâchette de la main arrière, en ce moment ; les deux pieds, au stick gauche
    var bAr = roles(null).mains.ar, gAr = 'stick gauche ↓', gAv = 'stick gauche ↑';
    // stick gauche vers la wing (sous le vent) ou vers le vent : la flèche dépend du côté où se trouve la wing
    var sg = (t.sigma || 1) > 0, sousVent = 'stick gauche ' + (sg ? '→' : '←'), auVent = 'stick gauche ' + (sg ? '←' : '→');
    var tire = mains ? 'tiens la main arrière (' + bAr + ')' : 'borde (E)';
    // la wing tire-t-elle ? Avec les mains, on regarde ce que le joueur demande (sans tirer, il ne la tient qu'à peine)
    var vide = mains ? (ctl.sheet || 0) < 0.4 : t.sheet < 0.12;
    // en vol depuis un moment, mais au ras de l'eau : sans appui, la planche garde la hauteur qu'elle a
    basT = (t.flying && t.rideFrac < 0.3 && sim.airT > 4) ? basT + 0.4 : 0;
    // pied arrière pressé sur l'eau : il ne fait décoller la planche que lancée ; on le dit au lieu de laisser croire qu'il ne marche pas
    ltT = (mains && !t.flying && (ctl.lean || 0) < -0.3 && v < vDec) ? ltT + 0.4 : 0;
    var act = K('Entrée', 'A'), haz = hazardAhead();
    slowT = (v > vRef + 0.25) ? 0 : slowT + 0.4; if (slowT === 0 || v < vRef - 0.5) vRef = v;
    toeT = (!t.heelside && t.flying && t.flipT <= 0) ? toeT + 0.4 : 0;
    // la planche abat sans que le joueur la retienne (niveaux où la carre tient le cap)
    var carveW = -(ctl.roll || 0) * (t.sigma || 1), libre = sim.assist.rollTrimK === 0;      // carre du côté du vent (> 0)
    bearT = (t.flying && libre && t.flipT <= 0 && at > 75 && at < 150 && at - atPrev > 0.8 && carveW < 0.12) ? bearT + 0.4 : 0;
    atPrev = at;
    // elle a tellement abattu que le vent vient de derrière : la wing, pourtant tenue fermée, ne tire presque plus
    var trac = (t.wingForceF || 0) / (t.Fhold || 1);
    mouT = (t.flying && libre && t.flipT <= 0 && at > 122 && trac < 0.5 && (ctl.sheet || 0) > 0.45 && carveW < 0.2) ? mouT + 0.4 : 0;
    // les premières secondes de vol, sans carre : c'est le moment de la prendre
    volT = (t.flying && libre && sim.airT < 6 && carveW < 0.1 && at > 70) ? volT + 0.4 : 0;
    // beaucoup de vent : la main arrière, seule, ne tient pas la wing fermée, elle s'ouvre de plus de moitié
    cedeT = (mains && t.flying && (ctl.sheet || 0) > 0.8 && (t.sheetCap || 1) < 0.42) ? cedeT + 0.4 : 0;
    // le corps en butée face à la traction, pour de bon (pas le temps d'une accélération)
    satT = (t.flying && t.czSat && t.wingForce > 260 && Math.abs(t.psiDot || 0) < 0.3) ? satT + 0.4 : 0;
    // (pompT : le joueur est en train de pomper, jambes fléchies il y a moins de deux secondes ; tenu à jour à chaque image)
    // en vol, les mains ne tirent pas depuis plus d'une seconde (un départ lancé, un bouton gardé après un changement de mains)
    videT = (mains && t.flying && vide) ? videT + 0.4 : 0;
    // trop haut, trop bas : le conseil reste une seconde et demie après la dernière alerte, tant que la planche n'est pas
    // revenue vers le milieu du mât (sinon il clignote quand la hauteur oscille autour du seuil)
    hautT = (t.flying && t.rideFrac > 0.80) ? 1.6 : Math.max(0, hautT - 0.4);
    // la wing dans une main, et ce que la vague donne (en kilos de poussée) ; « reprends » : le geste pour la reprendre
    var drapeau = (t.flag || 0) > 0.5, pousse = (t.wavePush || 0) / 9.81, houle = (sim.env.swellH || 0) > 0;
    var vq = houle ? sim.surLaVague(t.O[0], t.O[2]) : null, ecV = vq ? Math.abs(P.wrapPi((t.heading || 0) - vq.cap)) / DEG : 0;      // la vague que l'on a sous soi, et l'écart entre le cap et son sens
    var seul = sim.surfN > 0.6 && sim.assist.surfK > 0;      // le rider tient la vague de lui-même
    var tUne = K('U', 'clic du stick gauche'), reprends = mains ? 'en tirant la main arrière (' + bAr + ')' : 'en bordant (E)';
    pousseT = (t.flying && !drapeau && houle && pousse > 5 && at > 100) ? pousseT + 0.4 : 0;
    rasT = (t.flying && t.rideFrac < 0.14 && sim.airT > 2) ? 1.6 : Math.max(0, rasT - 0.4);
    var astuce = false;
    if (t.crashed) msg = '';
    else if (t.posture === 'swim') msg = t.wantMount ? '' : 'Remonte sur la planche (' + act + ').';
    else if (haz < Math.max(18, 3.5 * (t.speed || 0))) msg = 'Attention, haut-fond droit devant : change de cap !';
    else if (t.posture === 'kneel') {
      if (t.knT === 0) msg = '';
      else if (mains && Math.abs(ctl.lean || 0) > 0.3) msg = 'À genoux, pousser ou tirer le stick gauche ne change rien : laisse la wing te tirer, puis lève-toi (A).';
      else if (vide && v < 1.8) msg = mains ? 'À genoux, wing en l\'air : tiens la main arrière (' + bAr + '), la wing prend le vent et t\'emmène.'
                                            : 'À genoux, wing en l\'air : ' + tire + ' pour avancer, travers au vent.';
      else if (at < 52 && v < 5) msg = 'Trop près du vent : ' + (mains ? sousVent + ', vers la wing, pour abattre.' : 'avance la wing vers le nez (↑) pour abattre.');
      else if (at > 135 && v < 5) msg = 'Trop abattu : ' + (mains ? auVent + ', vers le vent, pour lofer.' : 'recule la wing (↓) pour lofer.');
      else if (v >= 2.5) msg = 'Tu avances : lève-toi (' + act + ').';
      else msg = 'Laisse la planche prendre un peu de vitesse avant de te lever.';
    }
    else if ((t.unstable || 0) > 0.3 && !t.flying) msg = 'Debout à l\'arrêt, c\'est instable : ' + tire + ' pour avancer, ou remets-toi à genoux (' + act + ').';
    else if (t.wrongSide && v > 2) msg = 'La wing est du mauvais côté : change de mains (' + K('F', 'X') + ').';
    else if (!t.flying) {
      // (en train de pomper : la wing bat, les jambes aussi ; on encourage, sans commenter chaque coup)
      if (mains && pompT > 0 && ltT <= 0.7) msg = 'Pompe en rythme : serre tout, relâche tout. La planche décolle vers ' + fr(vSeule, 0) + ' nœuds.';
      else if (ltT > 0.7) msg = 'Le pied arrière (' + gAr + ') ne soulève la planche qu\'une fois lancée : il faut ' + fr(vDec, 0) + ' nœuds, tu es à ' + fr(v, 0) + '. Relâche-le : cabrée, la planche freine.' +
                           (vide ? ' Et tiens la main arrière (' + bAr + ').' : '');
      else if (vide && (mains || v < 2.5)) msg = mains ? 'La wing ne tire pas : tiens la main arrière (' + bAr + ') pour avancer, planche à plat, travers au vent.'
                                                       : 'Borde la wing pour avancer (E), planche à plat, travers au vent.';
      else if (at < 52 && v < 6) msg = 'Trop près du vent : ' + (mains ? sousVent + ', vers la wing, pour abattre.' : 'avance la wing vers le nez (↑) pour abattre.');
      else if (at > 135 && v < 6) msg = 'Trop abattu : ' + (mains ? auVent + ', vers le vent, pour lofer.' : 'recule la wing (↓) pour lofer.');
      else if (t.wingStall > 0.4 && t.sheet > 0.85 && (t.dynB || 0) < 0.1) msg = mains ? 'La wing décroche : relâche un instant la main arrière (' + bAr + ').'
                                                                                     : 'Sur-bordé : la wing décroche. Choque un peu (Q).';
      else if (v >= vDec) msg = 'Tu as la vitesse : la planche va se soulever d\'elle-même vers ' + fr(vSeule, 0) + ' nœuds. ' +
                                (mains ? 'Le pied arrière (' + gAr + '), un court instant, la fait décoller tout de suite.' : 'Un court appui sur le pied arrière (S) la fait décoller tout de suite.');
      else if ((t.pitch || 0) > 5 * DEG && v < 5.5) msg = 'Planche trop cabrée : elle freine. Remets-la à plat pour accélérer.';
      else if (v > 2.5 && slowT > 2.4) {
        if (mains && (ctl.sheet || 0) < 0.78) msg = 'La vitesse plafonne : la main arrière à fond (' + bAr + '), seule, donne toute la puissance.';
        else if (mains) msg = 'La vitesse plafonne : pompe ! Serre tout, relâche tout (LB, RB, LT et RT ensemble), une à deux fois par seconde.';
        else msg = 'La vitesse plafonne : pompe ! Appuie et relâche ensemble Espace et Maj, une à deux fois par seconde.';
      }
      else if (!vide) msg = 'Laisse la planche accélérer à plat : elle décolle d\'elle-même vers ' + fr(vSeule, 0) + ' nœuds.';
    } else {
      if (t.rideFrac > 0.80 || (hautT > 0 && t.rideFrac > 0.68)) msg = 'Trop haut : pied avant (' + K('W', gAv) + '), le foil va sortir de l\'eau.';
      // la wing dans une main : plus rien ne tire, c'est la vague qui porte, ou la planche ralentit
      else if (drapeau) {
        if ((t.stall > 0.35 || v < vS * 1.12) && t.rideFrac < 0.7) msg = 'La planche ralentit : reprends la wing ' + reprends + ', avant de te poser.';
        else if ((t.rideFrac < 0.14 || (rasT > 0 && t.rideFrac < 0.26)) && sim.airT > 2) msg = 'Trop bas : pied arrière (' + K('S', gAr) + ').';
        else if (seul && sim.passe) msg = 'La vague est passée devant : le rider la laisse filer en travers, en pompant, et se tournera vers la suivante. Laisse-le faire.';
        else if (!seul && vq && ecV > 55 && ecV < 130) msg = 'Tourne la planche dans le sens des vagues : de travers, tu avances moins vite qu\'elles et tu les perds.';
        else if (pousse > 4) msg = 'Tu surfes, porté par la vague. ' + (S.assist === 'expert' ? 'Reste sur sa face ; si tu la dépasses, coupe en travers pour l\'attendre.' :
                                   K('A et D choisissent ta ligne ; relâchées, le rider garde sa place. Tenues plus d\'une seconde, tu quittes la vague.',
                                     'Le stick gauche, à gauche et à droite, choisit ta ligne ; lâché, le rider garde sa place. À fond et tenu, tu quittes la vague.'));
        else if (sim.pompe > 0) msg = 'La vague allait te laisser derrière : le rider donne quelques coups de jambes pour rester avec elle.';
        else if (houle && pousse < -2.5) msg = 'Tu es sur le dos de la vague : elle te freine. Pompe des jambes (' + K('Maj', 'LB ou RB') + ', en rythme) pour repasser devant, ou reprends la wing ' + reprends + '.';
        else if (houle && vq.a < 0.2) msg = 'Ici, la houle est trop faible pour te porter : reprends la wing ' + reprends + ', et va chercher les vagues plus au large.';
        else if (houle) msg = 'Wing dans une main : cherche une face qui descend devant toi, dans le sens des vagues. Sans vague pour te pousser, la planche ralentit.';
        else msg = 'Wing dans une main : plus rien ne te tire, la planche glisse puis se repose. Reprends-la ' + reprends + ', ou d\'un second ' + K('appui sur U', 'clic du stick gauche') + '.';
      }
      // les mains ne tirent pas : sur une vague, elle porte ; sinon la planche ralentit et va se reposer, quelle que soit la suite
      else if (videT > 1 && sim.surfN > 0.6) msg = sim.pompe > 0 && pousse < 4 ? 'La vague allait te laisser derrière : le rider donne quelques coups de jambes pour rester avec elle.' :
        'Tu surfes, la wing ouverte : c\'est la vague qui te porte. Tiens la wing d\'une main (' + tUne + ') : elle suivra le vent toute seule.';
      else if (videT > 1) msg = 'La wing ne tire pas : tiens la main arrière (' + bAr + '), sinon la planche se repose.';
      else if ((t.stall > 0.35 || v < vS * 0.98) && t.rideFrac < 0.6) msg = 'Trop lent, le foil décroche : ' + (mains && (ctl.sheet || 0) > 0.8 ? 'abats un peu (' + sousVent + ')' : tire + ', ou abats un peu') + ' pour reprendre de la vitesse.';
      // (dans les deux secondes qui suivent le décollage, la planche monte encore d'elle-même : on ne dit rien)
      else if ((t.rideFrac < 0.14 || (rasT > 0 && t.rideFrac < 0.26)) && sim.airT > 2) msg = 'Trop bas : pied arrière (' + K('S', gAr) + ').';
      // juste après le décollage, planche encore cabrée par un appui arrière : au clavier l'appui reste, il faut le reprendre ;
      // à la manette, il suffit de relâcher (sans appui, la planche se remet à plat d'elle-même en accélérant)
      else if (sim.airT < 2.5 && (t.pitch || 0) > 4.5 * DEG && (ctl.lean || 0) < -0.15)
        msg = kb ? 'Pied avant (W) ! Remets la planche à plat.' : 'Ne tire plus le stick gauche vers toi : la planche se remet à plat.';
      // le cap, avant la puissance : une planche qui abat perd son vent, et c'est la wing qui semble ne plus répondre
      else if (mouT > 1.5) msg = 'Tu descends dans le vent : il vient de derrière, la wing ne tire presque plus. ' +
                                 K('Carre du côté du vent (' + (sg ? 'A' : 'D') + ')', 'S' + auVent.slice(1) + ', vers le vent,') + ' pour revenir au travers.';
      else if (bearT > 1.1 || volT > 0.7) msg = (sim.airT < 6 ? 'Tu voles ! ' : '') + 'La wing t\'emmène sous le vent : ' +
                                                K('penche-toi du côté du vent (' + (sg ? 'A' : 'D') + ')', auVent + ', vers le vent,') + ' pour tenir ton cap.';
      else if (mains ? cedeT > 2.4 : t.overpower) msg = mains ? 'Beaucoup de vent : tes bras donnent tout et la wing s\'ouvre d\'elle-même. Pour moins de puissance, relâche un peu la main arrière (' + bAr + ').'
                                                              : 'Trop de puissance : choque (Q) ou monte la wing.';
      else if (mains ? satT > 2.2 : satT > 0) msg = mains ? 'Trop de puissance : relâche un peu la main arrière (' + bAr + ').' : 'Trop de puissance : choque (Q) ou monte la wing.';
      else if (t.tipDepth > -0.12) msg = mains ? 'Le bout de la wing frôle l\'eau : relâche un instant la main arrière (' + bAr + '), ou tiens les deux mains (LT + RT).'
                                              : 'Le bout de la wing frôle l\'eau : monte-la (→).';
      else if (t.wingStall > 0.4 && t.sheet > 0.85) msg = mains ? 'La wing décroche : relâche un instant la main arrière (' + bAr + ').'
                                                               : 'Sur-bordé : la wing décroche. Choque un peu (Q).';
      else if (toeT > 3.5 && Math.abs(t.psiDot || 0) < 0.15) msg = 'Tu navigues toeside : change de pieds (' + K('G', 'Y') + ') quand le vol est stable.';
      else if (at < 38) msg = 'Face au vent : continue le virement ou abats, tu perds ta vitesse.';
      else if (basT > 5) msg = 'Tu voles bas : un peu de pied arrière (' + K('S', gAr) + ') pour monter vers le milieu du mât. Sans appui, la planche garde sa hauteur.';
      // la vague pousse et la wing est encore à deux mains : on dit comment la surfer (tant que le joueur ne l'a pas fait)
      else if (pousseT > 1.5 && stats.bestSurf < 5) msg = 'La vague te pousse : pour la surfer, tiens la wing d\'une main (' + tUne + '). Elle suivra le vent sans te tirer.';
      else {
        var tips = SEA[S.sea].H > 0 ? (curSpot.reel && curSpot.lieu.ouvert ? TIPS_BORD : []).concat(TIPS_SWELL, TIPS) : TIPS;
        tipT += 0.4; if (tipT > 14) { tipT = 0; tipI = (tipI + 1) % tips.length; }
        if (tipT < 6 && stats.time > 25 && calmeT > 4) { msg = tips[tipI % tips.length]; astuce = true; if (mains) msg = msg.replace('wing basse et reculée', 'main arrière à fond'); }      // une astuce ne vient qu'après quatre secondes sans conseil
      }
    }
    calmeT = (msg && !astuce) ? 0 : calmeT + 0.4;
    hud.setCoach(msg);
  }

  // Manette : qui est la main arrière en ce moment (elle suit le côté de la wing : RT à tribord, LT à bâbord), et ce que tirent les deux mains ;
  // l'appui demandé sur chaque pied (le stick gauche, de haut en bas). Pour les instruments et les conseils.
  function roles(o) {
    var d = coteW >= 0, lean = o ? (o.lean || 0) : 0;
    return { feet: { pf: Math.max(0, lean), pb: Math.max(0, -lean) },
             mains: { ar: d ? 'RT' : 'LT', av: d ? 'LT' : 'RT', par: o ? (d ? o.md : o.mg) : 0, pav: o ? (d ? o.mg : o.md) : 0, droiteArriere: d } };
  }

  // ---------------- boucle ----------------
  function frame(ts) {
    requestAnimationFrame(frame);
    var raw = last ? (ts - last) / 1000 : 0.016, dt = Math.min(0.1, raw); last = ts;
    // L'écran d'accueil couvre tout : on y lit les commandes et rien n'est dessiné derrière. Sauf pendant les neuf
    // premières secondes : la scène se dessine sous l'accueil, le temps que le rendu soit prêt et qu'il s'allège de
    // lui-même sur une machine lente (renderer.tick), comme il le faisait derrière le menu.
    // (L'écran des destinations et celui d'attente couvrent tout, eux aussi.)
    if (state === 'accueil' && accChauffe <= 0 || state === 'destinations' || state === 'voyage' || (state === 'mode' && mode.etat() === 'voyage')) {
      input.poll(dt, { leanPersistent: false, rollPersistent: false, cote: coteW, genoux: 0 });
      if (state === 'accueil') accueilInput(input.pressed);
      else if (state === 'destinations') { if (input.pressed.mute) setSound(!S.sound); destinations.entree(input.pressed, input.device === 'gamepad'); }
      updateAudio(dt);
      return;
    }
    if (state === 'accueil') { accChauffe -= Math.min(raw, 0.25); if (accChauffe <= 0) window.FoilYeux.chauffer(renderer, true); }
    var enMode = state === 'mode', sailing = surLEau();
    if (enMode && mode.boucle && mode.boucle(dt, raw)) { updateAudio(dt); return; }      // (Versus : plusieurs riders, plusieurs vues)
    if (renderer.tick(raw)) { if (sailing) hud.toast('Rendu allégé pour rester fluide', 'info', 2.2); else if (!enMode) refreshMenu(); }
    var persist = sim.assist.trimK === 0;
    // (qui est la main arrière, et les gestes du rider : voir naviguer et gestes dans js/input.js)
    var o = input.naviguer(sim, dt, { net: snap, actif: sailing }), manette = input.device === 'gamepad' && o.mg !== null;
    coteW = input.coteW;
    var pr = input.pressed, t = sim.tel, view = { dt: dt, snap: snap }, hudState = state;

    if (enMode && !sailing) {                              // la carte du Tour, un menu, une pause : c'est le mode qui cadre l'image
      if (pr.mute) setSound(!S.sound);
      mode.entree(pr, dt);
      if (state !== 'mode' || mode.enMer() || mode.etat() === 'voyage') { updateAudio(dt); return; }
      view = mode.image(dt); hudState = 'menu'; if (view && view.dt > 0) sim.t += dt;
    } else if (!sailing) {
      if (state === 'accueil') accueilInput(pr);
      else if (input.reg) { if (pr.pause) input.reglageFin(); }      // réglage de la manette en cours : Échap l'abandonne
      else { menuInput(pr); if (pr.diag) $('btnPadDiag').click(); }  // touche I : le diagnostic de la manette, copié
      sim.t += dt;
    }
    else {
      if (pr.pause && !enMode) pause();
      else if (pr.diag && !enMode) { pause(); $('btnPadDiag').click(); }      // touche I : pause, et le diagnostic de la manette est copié
      // La caméra : cinq vues (croix →, touche C), et le stick droit la fait tourner autour du rider ; dans la vue des yeux, il tourne la tête. Stick vers la
      // droite : elle regarde plus à droite ; vers le haut : elle regarde plus haut (elle descend) ; vers le bas : elle
      // monte. Le stick lâché, elle revient derrière le rider (js/render.js, retour) ; un clic du stick, ou un changement
      // de vue, la recentre tout de suite.
      if (pr.camera) { S.vueDite = 1; var vq = Rendu.changerVue(renderer); hud.toast(Rendu.NOMS_VUES[vq], 'info', 1.4); if (vq === 0 || vq === 4) { S.vue = vq === 4 ? 'yeux' : 'poursuite'; save(); } if (vq === 4 && !teteDite) { teteDite = true; hud.toast(input.device === 'gamepad' ? 'Stick droit : tu tournes la tête' : 'Glisse la souris : tu tournes la tête', 'info', 3.4); } }      // (la vue de départ est la dernière choisie)
      if (pr.camReset) { renderer.recentrer(); if (renderer.camMode !== 4) hud.toast('Caméra recentrée', 'info', 1.0); }
      if (o.camX || o.camY) renderer.orbite(o.camX, o.camY, dt);
      if (pr.help) aider();
      // la carte (touche T, bouton Back) : tout le plan d'eau, puis les abords du rider, puis masquée
      if (pr.carte) { S.carte = CARTE_SUITE[S.carte] || 'tout'; save(); hud.toast(CARTE[S.carte] + (S.carte === 'non' ? ' (' + (input.device === 'gamepad' ? 'Back' : 'T') + ' : la revoir)' : ''), 'info', 1.4); }
      if (pr.mute) { setSound(!S.sound); hud.toast(S.sound ? 'Son activé' : 'Son coupé', 'info', 1.2); }
      if ((pr.windUp || pr.windDown) && !enMode) {                   // dans une épreuve, c'est elle qui fixe le vent
        if (pr.windDown) S.wind = Math.max(8, S.wind - 1);
        else if (pr.gp_up) S.wind = Math.min(30, S.wind + 1);
        else S.wind = S.wind >= 30 ? 8 : S.wind + 1;                 // clavier : V fait défiler 8 → 30 nœuds
        save(); applyEnv(); hud.toast('Vent : ' + S.wind + ' nœuds', 'info', 1.2);
      }
      // repartir : immédiat sur l'eau, en maintenant la touche si l'on est en vol (évite les fausses manœuvres)
      if (enMode) resetT = 0;                                        // (dans une épreuve, c'est js/course.js qui relance)
      else if (o.resetHeld && !sim.crashed) {
        resetT += dt;
        if ((pr.reset && !t.flying) || resetT > 0.7) { sim.respawn(); sim.drainEvents(); input.resetStates(); snap = true; resetT = -1e9; hud.toast('Retour sur la planche', 'info', 1.2); }
        else if (pr.reset && t.flying) hud.toast('Maintiens pour repartir', 'info', 0.9);
      } else if (!o.resetHeld) resetT = 0;

      if (pr.flag && (t.posture !== 'stand' || sim.crashed)) hud.toast('La wing ne se tient d\'une main que debout', 'info', 1.6);
      input.gestes(sim, ctl);

      // La durée de l'image est découpée en pas égaux d'au plus 1/480 s : la simulation avance exactement du temps écoulé.
      // (Jusqu'à la 5.1, le pas était fixe et le reste attendait l'image suivante : à 144 images par seconde, le rider avançait
      // de 3 ou de 4 pas selon l'image, un mouvement par à-coups de ±20 %.)
      var nPas = Math.max(1, Math.ceil(dt / H - 1e-6)), hPas = dt / nPas, iPas;
      var gestes = enMode ? mode.commandes(ctl, dt) : ctl;           // (le départ lancé d'une épreuve : le pilote mène jusqu'à la ligne)
      for (iPas = 0; iPas < nPas; iPas++) sim.step(hPas, gestes);
      onEvents();
      t = sim.tel;
      if (!enMode && !sim.fullStart && sim.crashed && sim.crashT > 2.3) { sim.respawn('stand'); }
      // statistiques
      stats.time += dt; stats.dist += (t.speed || 0) * dt;
      // la vue par les yeux du rider : annoncée une seule fois, en vol, à qui n'a jamais changé de vue
      if (!S.vueDite && !enMode && t.flying && stats.time > 25 && !pending) { S.vueDite = 1; save(); if (renderer.camMode !== 4) hud.toast((input.device === 'gamepad' ? 'Croix →' : 'Touche C') + ' : navigue à travers tes yeux', 'info', 4.5); }
      if (t.O) {
        if (!stats.O0) stats.O0 = [t.O[0], t.O[2]];
        stats.upwind = (t.O[0] - stats.O0[0]) * Math.sin(sim.env.windDir) - (t.O[2] - stats.O0[1]) * Math.cos(sim.env.windDir);
        Carte.point(stats.trajet, t.O[0], t.O[2], !!t.flying);
      }
      if (t.flying) { stats.flight += dt; if (stats.flight > stats.bestFlight) stats.bestFlight = stats.flight; if (t.speedKn > stats.vmax) stats.vmax = t.speedKn; }
      else stats.flight = 0;
      // le surf : le temps passé en vol, la wing dans une main
      if (t.flying && (t.flag || 0) > 0.9) { stats.surf += dt; if (stats.surf > stats.bestSurf) stats.bestSurf = stats.surf; }
      else stats.surf = 0;
      if (pending) {
        pending.t += dt;
        if (!pending.ok || sim.crashed) { hud.toast(pending.type === 'tack' ? 'Virement terminé sur l\'eau' : 'Empannage terminé sur l\'eau', 'warn', 2); pending = null; }
        else if (pending.t > 2.2) {
          if (pending.type === 'tack') { stats.tacks++; hud.toast('Virement de bord réussi en vol !', 'good', 3.2); }
          else { stats.jibes++; hud.toast('Empannage réussi en vol !', 'good', 3.2); }
          input.rumble(0.3, 0.8, 200); pending = null;
        }
      }
      var br = t.breach > 1 && t.flying;
      if (br && !breachPrev) input.rumble(0.1, 0.7, 140);
      breachPrev = br;
      spray(dt);
      pompT = (ctl.crouch || 0) > 0.5 ? 2 : Math.max(0, pompT - dt);
      if (!enMode || mode.conseils()) coach(dt); else hud.setCoach('');
      journalT += dt;
      if (journalT >= 1) {
        journalT = 0;
        journal.push(Math.round(stats.time) + ' s | ' + (t.crashed ? 'chute' : (t.posture === 'swim' ? 'dans l\'eau' : (t.flying ? 'en vol' : (t.posture === 'kneel' ? 'à genoux' : 'debout')))) + ' | ' + fr(t.speedKn || 0) + ' nd | ' +
                     Math.round(Math.abs(t.twa || 0) / DEG) + '° du vent | wing ' + Math.round((ctl.sheet || 0) * 100) + ' % demandés, ' + Math.round((t.sheet || 0) * 100) + ' % | traction ' +
                     Math.round(100 * (t.wingForceF || 0) / (t.Fhold || 1)) + ' % | ' + (o.lt === null ? '' : 'LT ' + Math.round(o.lt * 100) + ' RT ' + Math.round(o.rt * 100) + ' | main g. ' + Math.round((o.mg || 0) * 100) + ' main d. ' + Math.round((o.md || 0) * 100) + ' | ') +
                     'carre ' + Math.round((ctl.roll || 0) * 100) + ' | ' + input.ligneBrute());
        if (journal.length > 60) journal.shift();
      }
      if (enMode) { mode.vue(view); mode.enCourse(dt, pr); hudState = 'play'; }
    }
    updateAudio(dt);
    if (!view) return;                                     // (rien de neuf à dessiner : l'image précédente reste)
    renderer.draw(sim, view); snap = false;
    carteG.mode = S.carte; carteG.marques = curSpot.marks; carteG.terrain = curSpot.reel ? curSpot.terrain : null; carteG.centre = curSpot.depart ? (S.stance > 0 ? curSpot.depart.r : curSpot.depart.g) : null; carteG.portee = curSpot.reel ? curSpot.lieu.portee : 0; carteG.trajet = stats.trajet; carteG.dist = stats.dist; carteG.defi = enMode && sailing ? mode.defi() : null; carteG.autres = enMode && sailing ? mode.points() : null;
    carteG.vue = renderer.regard(); carteG.sommets = carteG.terrain ? carteG.terrain.sommets(curSpot.depart.r[0], curSpot.depart.r[1]) : null;      // où regarde la caméra, et les montagnes de l'horizon
    hud.draw(sim, { state: hudState, yeux: renderer.camMode === 4 && sailing ? S.yeux : null, stats: stats, ctl: ctl, device: input.device, showHelp: !!(sailing && allege() ? S.aideYeux : S.help), persist: persist, rollPersist: sim.assist.rollTrimK === 0, carte: carteG,
                    assistLabel: ASSIST[S.assist][0] + (S.physics === 'avance' ? ' · physique avancée' : ''), crashText: crashText, fullStart: sim.fullStart,
                    place: enMode ? mode.titre() : curSpot.label + ' · ' + SEA[S.sea].label, coachTop: enMode && sailing ? mode.hautConseil() : 0,
                    epreuve: enMode, noReset: enMode, houle: (sim.env.swellH || 0) > 0,
                    // manette : l'appui sur chaque pied, qui est la main arrière et ce que tirent les deux mains
                    feet: manette ? roles(o).feet : null, mains: manette ? roles(o).mains : null }, dt);
    if (enMode && state === 'mode') mode.apres(dt);        // le bandeau d'une épreuve, les repères de la carte du Tour
    if (state === 'menu' || state === 'pause') {
      $('padInfo').textContent = input.gpName ? ('Manette détectée : ' + input.gpName.slice(0, 60))
                                              : (input.gpDenied ? 'Manette indisponible ici : la page qui contient le jeu ne l\'autorise pas. Le clavier fonctionne.'
                                                                : 'Manette : branche-la puis appuie sur un bouton pour qu\'elle soit détectée.');
      padTest(dt);
    }
  }

  // accès pour les tests et la mise au point
  window.__foil = { sim: sim, input: input, renderer: renderer, hud: hud, settings: S, play: play, pause: pause, spots: SPOTS, sea: SEA, ctl: ctl,
                    ouvrir: ouvrirMode, mode: function () { return mode; }, jeu: jeu, accueil: montrerAccueil, destinations: montrerDestinations, choixDestination: destinations,
                    state: function () { return state; }, pret: function () { return state !== 'voyage'; }, lieux: Lieux, ici: function () { return curSpot; }, stats: function () { return stats; }, minWind: function () { return mwCache[mwKey()]; } };
  tellSound();
  var qMode = new URLSearchParams(location.search).get('mode') || (new URLSearchParams(location.search).get('histoire') ? 'tour' : '');      // ?mode=tour, ?mode=versus
  if (qMode === 'tour' || qMode === 'versus') ouvrirMode(qMode);
  else if (new URLSearchParams(location.search).get('autostart')) play();
  else montrerAccueil(0);
  requestAnimationFrame(frame);
})();
