/*
 * Wing Foil Simulation — boucle de jeu, menu, plans d'eau, matériel, coach, statistiques, son
 * Le mode histoire (« Une saison à Anse-au-Vent ») est dans js/recit.js ; ce fichier lui passe la main (état « story »).
 */
(function () {
  'use strict';
  var P = window.FoilPhysics, DEG = P.DEG, KN = P.KN;
  var KEY = 'foilgame.v2.reglages', KEY_V1 = 'foilgame.v1.reglages';
  var DEF = { assist: 'realiste', physics: 'standard', spot: 'baie', wind: 18, gust: 1, sea: 1, gear: 'freeride', custom: null, stance: 1, start: 'knees', sound: 1, coach: 1, help: 1, gfx: 'auto', manette: 'stick', vm: 46, carte: 'tout' };
  var GUST = [[0, 0], [0.12, 4], [0.24, 8]];
  // état de la mer : clapot (amplitude), houle (hauteur creux-crête en m, période en s)
  var SEA = [
    { label: 'mer plate', chop: 0, H: 0, T: 5, hint: 'Eau plate : le meilleur terrain pour apprendre et pour aller vite.' },
    { label: 'clapot', chop: 0.10, H: 0, T: 5, hint: 'Clapot court d\'une vingtaine de centimètres : il secoue la planche sur l\'eau, le foil passe dessous en vol.' },
    { label: 'petite houle', chop: 0.04, H: 0.6, T: 4, hint: 'Houle de 60 cm toutes les 4 secondes, dans le lit du vent : elle te pousse au portant, il faut l\'accompagner en hauteur.' },
    { label: 'houle', chop: 0.06, H: 1.3, T: 5.5, hint: 'Houle formée de 1,3 m toutes les 5,5 secondes : elle court à 17 nœuds, trop vite et trop plate pour te porter seule. Elle te pousse au largue, et le foil sort vite dans les creux.' },
    // (kind : 'surf' = un train de vagues net, presque une seule onde ; voir buildSea dans js/physics.js)
    { label: 'vagues à surfer', chop: 0.04, H: 1.4, T: 4.4, kind: 'surf', hint: 'Vagues de 1,4 m toutes les 4,4 secondes, raides et régulières, qui courent à 13 nœuds dans le lit du vent. Au portant, la wing dans une main, elles te portent ; au près, il faut les escalader une à une.' }
  ];
  var ASSIST = {
    assiste: ['Assisté', 'Le rider tient la hauteur et le cap tout seul ; il se lève, remonte sur la planche et change de mains et de pieds automatiquement. Pour découvrir.'],
    realiste: ['Réaliste', 'Tu gères la hauteur au pied avant / pied arrière (sans appui, la planche vole à plat, mais rien ne la ramène à sa hauteur), la puissance, le départ à genoux, les changements de mains et de pieds, et ton cap : en vol, sans carre du côté du vent, la wing t\'emmène sous le vent.'],
    expert: ['Expert', 'Réflexes plus lents : le rider tarde à se régler quand la wing le porte plus ou moins, et il résiste encore moins à sa traction : il faut plus de carre pour tenir un cap. Tout se pilote.']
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
  // la carte (js/hud.js) : tout le plan d'eau, les abords du rider, ou masquée. La touche T et le bouton Back la font défiler.
  var CARTE = { tout: 'Carte : tout le plan d\'eau', pres: 'Carte : autour de toi', non: 'Carte masquée' }, CARTE_SUITE = { tout: 'pres', pres: 'non', non: 'tout' };
  // disposition de la manette (js/input.js)
  var PAD = {
    stick: 'Le stick gauche est la planche. Vers le haut, ton poids passe sur le pied avant et le foil descend ; vers le bas, sur le pied arrière et le foil monte ; relâché, la planche vole à plat. ' +
      'À gauche et à droite : la carre, pour tourner. ' +
      'LT et RT sont tes mains, la gauche à gauche, et elles se dosent : la main arrière ferme la wing (elle tire), la main avant l\'ouvre (elle se vide), les deux à fond la tiennent à mi-puissance ; ' +
      'sans tirer, tu la tiens à peine et le vent la porte. LB ou RB : fléchir les jambes. Pomper : tout serrer, tout relâcher, en rythme. ' +
      'La main arrière change de côté à chaque changement de mains : l\'écran dit à chaque instant qui est qui. Stick droit : la caméra, qui tourne autour de toi (un clic du stick la recentre).',
    corps: 'La disposition de la version 4.4. La manette est ton corps : les gâchettes sont tes pieds, LB et RB tes mains, la gauche à gauche. Le pied avant fait descendre le foil, le pied arrière le fait monter ; ' +
      'sans appui, la planche vole à plat. La main arrière ferme la wing : elle tire. La main avant l\'ouvre : elle se vide. Les deux la tiennent à mi-puissance. Sans tirer, tu la tiens à peine et le vent la porte. ' +
      'Pomper : tout serrer, tout relâcher, en rythme. ' +
      'Le pied avant et la main arrière changent de côté avec la position, les changements de pieds et les changements de mains : l\'écran dit à chaque instant qui est qui. Stick gauche : la carre, pour tourner. Stick droit : la caméra.',
    gachettes: 'Les mêmes gestes, avec des rôles fixes : LT fait toujours monter le foil (pied arrière), RT le fait descendre (pied avant) ; RB est toujours la main arrière (la wing tire), ' +
      'LB la main avant (elle se vide), LB + RB la mi-puissance. Stick gauche : la carre, pour tourner. Stick droit : la caméra.',
    classique: 'La disposition des versions 1 à 4.0 : stick gauche pour les pieds et la carre, gâchette droite pour border, gâchette gauche pour fléchir, stick droit pour placer la wing.'
  };
  // rappel des commandes de la manette dans le menu, selon la disposition : [touches, effet].
  // Les mains (et, en 4.4, les pieds) : le tableau est écrit pour le départ choisi (position regular ou goofy, talons au vent).
  function padKeys() {
    var uneMain = ['Clic du stick gauche', 'la wing dans une main, pour surfer (encore, ou la main arrière : la reprendre)'];
    var commun = [['Stick gauche ← →', 'tourner (la carre)'], uneMain, ['Stick droit', 'la caméra, autour de toi (clic : la recentrer)'], ['<kbd>X</kbd> <kbd>Y</kbd>', 'changer de mains / de pieds'], ['<kbd>B</kbd>', 'repartir'],
                  ['Croix → ←', 'changer de vue / aide'], ['<kbd>Back</kbd>', 'la carte : entière / de près / masquée'], ['Croix ↑ ↓', 'vent ±1 nœud'], ['<kbd>Start</kbd>', 'pause et réglages']];
    if (S.manette === 'stick') {
      var rS = S.stance > 0;
      return [['<kbd>A</kbd>', 'remonter / se lever / à genoux'],
              ['Stick gauche ↑', 'poids vers l\'avant : descendre'], ['Stick gauche ↓', 'poids vers l\'arrière : monter'],
              ['<kbd>' + (rS ? 'RT' : 'LT') + '</kbd>', 'main ' + (rS ? 'droite' : 'gauche') + ', à l\'arrière au départ : la wing tire, selon l\'appui'],
              ['<kbd>' + (rS ? 'LT' : 'RT') + '</kbd>', 'main ' + (rS ? 'gauche' : 'droite') + ', à l\'avant : elle se vide'],
              ['<kbd>LT</kbd> + <kbd>RT</kbd>', 'les deux mains à fond : mi-puissance'],
              ['<kbd>LB</kbd> ou <kbd>RB</kbd>', 'fléchir : pomper la planche'],
              ['<kbd>LT</kbd> <kbd>RT</kbd> <kbd>LB</kbd> <kbd>RB</kbd>', 'pomper : tout serrer, tout relâcher, en rythme']].concat(commun);
    }
    if (S.manette === 'classique')
      return [['<kbd>A</kbd>', 'remonter / se lever / à genoux'], ['Stick gauche', 'ton poids (pieds, carre)'], ['Gâchette droite', 'border ; à-coups = pomper'], ['Gâchette gauche', 'fléchir (pomper la planche)'],
              ['Stick droit', 'position de la wing'], ['Clic du stick gauche', 'la wing dans une main, pour surfer (encore, ou la gâchette droite : la reprendre)'],
              ['<kbd>X</kbd>', 'changer de mains'], ['<kbd>Y</kbd>', 'changer de pieds'], ['<kbd>B</kbd>', 'repartir'], ['<kbd>RB</kbd> <kbd>LB</kbd>', 'caméra / aide'],
              ['<kbd>Back</kbd>', 'la carte : entière / de près / masquée'], ['Croix ↑ ↓', 'vent ±1 nœud'], ['<kbd>Start</kbd>', 'pause et réglages']];
    if (S.manette === 'gachettes')
      return [['<kbd>A</kbd>', 'remonter / se lever / à genoux'], ['<kbd>LT</kbd>', 'pied arrière : monter'], ['<kbd>RT</kbd>', 'pied avant : descendre'],
              ['<kbd>RB</kbd>', 'main arrière : la wing tire'], ['<kbd>LB</kbd>', 'main avant : elle se vide'], ['<kbd>LB</kbd> + <kbd>RB</kbd>', 'les deux mains : mi-puissance'],
              ['<kbd>LT</kbd> + <kbd>RT</kbd>', 'fléchir : pomper la planche'], ['<kbd>LB</kbd> <kbd>RB</kbd> <kbd>LT</kbd> <kbd>RT</kbd>', 'pomper : tout serrer, tout relâcher, en rythme']].concat(commun);
    var reg = S.stance > 0, av = reg ? 'LT' : 'RT', ar = reg ? 'RT' : 'LT', mAr = reg ? 'RB' : 'LB', mAv = reg ? 'LB' : 'RB';
    return [['<kbd>A</kbd>', 'remonter / se lever / à genoux'],
            ['<kbd>' + av + '</kbd>', 'pied ' + (reg ? 'gauche' : 'droit') + ', devant en ' + (reg ? 'regular' : 'goofy') + ' : descendre'],
            ['<kbd>' + ar + '</kbd>', 'pied ' + (reg ? 'droit' : 'gauche') + ', derrière : monter'],
            ['<kbd>' + mAr + '</kbd>', 'main ' + (reg ? 'droite' : 'gauche') + ', à l\'arrière au départ : la wing tire'],
            ['<kbd>' + mAv + '</kbd>', 'main ' + (reg ? 'gauche' : 'droite') + ', à l\'avant : elle se vide'],
            ['<kbd>LB</kbd> + <kbd>RB</kbd>', 'les deux mains : mi-puissance'],
            ['<kbd>LT</kbd> + <kbd>RT</kbd>', 'fléchir : pomper la planche'],
            ['<kbd>LB</kbd> <kbd>RB</kbd> <kbd>LT</kbd> <kbd>RT</kbd>', 'pomper : tout serrer, tout relâcher, en rythme']].concat(commun);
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

  // ---------------- plans d'eau (js/spots.js) ----------------
  var SPOTS = window.FoilSpots.SPOTS, spotObstacles = window.FoilSpots.obstacles;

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

  // ---------------- réglages ----------------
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
    if (o) for (k in o) if (k in DEF && o[k] !== undefined && o[k] !== null) {
      if (k === 'custom') { for (var c in s.custom) if (typeof o.custom[c] === 'number') s.custom[c] = o.custom[c]; } else s[k] = o[k];
    }
    // version 4.6 : le poids passe au stick gauche et la caméra au stick droit ; tout le monde repart de cette disposition, quoi qu'on ait choisi avant
    if (!o || o.vm !== DEF.vm) s.manette = DEF.manette;
    s.vm = DEF.vm;
    var q = new URLSearchParams(location.search);
    ['assist', 'physics', 'gear', 'start', 'spot', 'gfx', 'manette', 'carte'].forEach(function (n) { if (q.get(n)) s[n] = q.get(n); });
    if (q.get('pad')) s.manette = q.get('pad');                                     // ancien nom du paramètre
    if (q.get('spot') && SPOTS[q.get('spot')]) { var sp = SPOTS[q.get('spot')]; s.wind = sp.wind; s.gust = sp.gust; s.sea = sp.sea; }
    ['wind', 'gust', 'sea', 'stance', 'sound', 'coach', 'help'].forEach(function (n) { if (q.get(n) !== null) s[n] = parseFloat(q.get(n)); });
    if (q.get('chop') !== null) s.sea = parseFloat(q.get('chop')) > 0 ? 1 : 0;        // ancien paramètre
    if (s.start === 'water') s.start = 'standing';
    if (!ASSIST[s.assist]) s.assist = 'realiste';
    if (!PHYS[s.physics]) s.physics = 'standard';
    if (!GFX[s.gfx]) s.gfx = 'auto';
    if (!PAD[s.manette]) s.manette = 'stick';
    if (!CARTE[s.carte]) s.carte = 'tout';
    if (!P.GEAR[s.gear] && s.gear !== 'custom') s.gear = 'freeride';
    if (!SPOTS[s.spot]) s.spot = 'baie';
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
    renderer.setQualityMode(S.gfx);
    hud = new window.FoilHUD($('hud'));
  } catch (err) {
    $('menu').hidden = true; $('accueil').hidden = true; $('fatal').hidden = false;
    $('fatalMsg').textContent = 'Ce navigateur ne peut pas afficher le jeu (WebGL requis). Détail : ' + err.message;
    return;
  }

  var state = 'menu';             // accueil | menu (les réglages) | play | pause | story (le mode histoire : à terre, devant un écran ou sur l'eau)
  var recit = null, histoire = { kit: null, titre: '', defi: false };      // contrôleur de l'histoire, et la navigation qu'elle a lancée
  function surLEau() { return state === 'play' || (state === 'story' && recit.etat() === 'course'); }
  var acc = 0, last = 0, snap = true, curSpot = SPOTS[S.spot];
  var ctl = { lean: 0, roll: 0, sheet: 0, crouch: 0, wingFA: 0, wingUp: 0, flip: false, feet: false, action: false };
  var stats, pending = null, coachT = 0, tipT = 0, tipI = 0, slowT = 0, vRef = 0, toeT = 0, breachPrev = false, crashText = '', actArmed = false;
  var sinceFly = 9, atPrev = 90, bearT = 0, ltT = 0;       // temps depuis le dernier vol ; allure précédente et durée d'abattée (coach)
  var coteW = 1, piedW = 1, basT = 0;                      // côté de la wing et pied avant, lissés (rôle des mains et des pieds à la manette) ; temps de vol au ras de l'eau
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
  function loadSpot() {
    curSpot = SPOTS[S.spot];
    sim.obstacles = spotObstacles(curSpot);
    renderer.setSpot(curSpot);
    applyEnv();
  }
  function placeRider() {
    sim.setAssist(S.assist);
    sim.setModel(S.physics);
    sim.setGear(gearSpec());
    sim.stance = S.stance;
    sim.fullStart = S.start === 'knees';
    sim.reset({ mode: S.start === 'flying' ? 'flying' : 'water', posture: S.start === 'knees' ? 'kneel' : 'stand',
                keepStance: true, stance: S.stance, side: S.stance });
    sim.drainEvents();
    snap = true;
  }
  function startRun() {
    loadSpot();
    placeRider();
    input.resetStates();
    if (S.start === 'flying') input.kb.sheetBase = 0.5;
    stats = newStats(); pending = null; acc = 0; actArmed = false;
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
      var master = ac.createGain(); master.gain.value = 0.5; master.connect(ac.destination);
      var chain = function (type, f, q) {
        var src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
        var fl = ac.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
        var gn = ac.createGain(); gn.gain.value = 0;
        src.connect(fl); fl.connect(gn); gn.connect(master); src.start();
        return { f: fl, g: gn };
      };
      var osc = ac.createOscillator(); osc.type = 'triangle'; osc.frequency.value = 120;
      var og = ac.createGain(); og.gain.value = 0; osc.connect(og); og.connect(master); osc.start();
      audio = { ac: ac, master: master, wind: chain('bandpass', 700, 0.5), water: chain('lowpass', 1400, 0.7), splash: chain('bandpass', 1800, 0.4), osc: osc, og: og, sp: 0 };
    } catch (e) { audio = null; }
  }
  function updateAudio(dt) {
    if (!audio) return;
    var t = sim.tel, on = (surLEau() && S.sound) ? 1 : 0, now = audio.ac.currentTime;
    var aw = clamp((t.aws || 0) / 16, 0, 1.3);
    audio.wind.g.gain.setTargetAtTime(on * 0.10 * aw * aw, now, 0.15);
    audio.wind.f.frequency.setTargetAtTime(450 + 500 * aw, now, 0.2);
    var hull = clamp((t.support || 0) / 500, 0, 1) * clamp((t.speed || 0) / 5, 0, 1.2);
    audio.water.g.gain.setTargetAtTime(on * (0.42 * hull + (t.flying ? 0.035 * clamp(t.speed / 8, 0, 1) : 0)), now, 0.08);
    audio.water.f.frequency.setTargetAtTime(700 + 260 * (t.speed || 0), now, 0.1);
    audio.osc.frequency.setTargetAtTime(70 + 16 * (t.speed || 0), now, 0.1);
    audio.og.gain.setTargetAtTime(on * (t.flying ? 0.018 * clamp((t.speed - 3) / 6, 0, 1) : 0), now, 0.12);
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
    if (S.sound) { initAudio(); if (state === 'play' || state === 'story') resumeAudio(); }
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
        if (state === 'play' || state === 'story') { setTimeout(stepJob, 600); return; }      // jamais pendant la navigation, ni pendant l'histoire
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
    $('spotHint').textContent = SPOTS[S.spot].desc + (state === 'pause' && curSpot !== SPOTS[S.spot] ? ' (au prochain « Repartir du début »)' : '');
    $('seaHint').textContent = SEA[S.sea].hint;
    $('startHint').textContent = START[S.start];
    $('padLayoutHint').textContent = PAD[S.manette];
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
    $('btnStory').hidden = state === 'pause';
    $('menuTitle').textContent = state === 'pause' ? 'Pause' : 'Réglages';
    $('menuSub').textContent = state === 'pause' ? 'Vent, rafales, mer, pilotage et physique s\'appliquent tout de suite ; le plan d\'eau, le matériel et le départ au prochain « Repartir du début ».'
                                                 : 'Navigation libre : choisis le plan d\'eau, le vent, le matériel et le pilotage. Version 5.1 : dans les courses de l\'histoire, une bouée compte dès que l\'on entre dans son cercle.';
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
    if (key === 'spot') { var sp = SPOTS[S.spot]; S.wind = sp.wind; S.gust = sp.gust; S.sea = sp.sea; }   // chaque plan d'eau a son vent et sa mer
    save();
    if (state === 'menu') {
      if (key === 'spot') loadSpot();
      if (key === 'spot' || key === 'gear' || key === 'stance' || key === 'start' || key === 'assist') placeRider();
    }
    applyEnv(); sim.setAssist(S.assist); sim.setModel(S.physics);
    if (key === 'gfx') renderer.setQualityMode(S.gfx);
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
  $('btnStory').addEventListener('click', function () { openStory(); });
  $('btnAccueil').addEventListener('click', function () { versAccueil(); });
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
    if (state === 'menu' || state === 'accueil') startRun();
    state = 'play'; menu.hidden = true; accueil.hidden = true; last = 0; actArmed = false;
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  }
  function pause() { if (state !== 'play') return; state = 'pause'; menu.hidden = false; refreshMenu(); focusPlay(); }
  // L'aide des commandes, en bas de l'écran : on la masque et on la rappelle aussi d'un clic sur son bouton
  // (les instruments sont dessinés sur un canevas : ils disent où se trouve ce bouton, en pixels de la page).
  window.addEventListener('pointerdown', function (ev) {
    var z = hud.zoneAide;
    if (!z || !surLEau() || ev.button > 0) return;
    if (ev.clientX < z.x || ev.clientX > z.x + z.w || ev.clientY < z.y || ev.clientY > z.y + z.h) return;
    S.help = S.help ? 0 : 1; save();
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { pause(); if (state === 'story' && recit.etat() === 'course') recit.pause(); } });
  // Au clavier, si le jeu perd le focus (clic ailleurs dans la page qui le contient, autre fenêtre), les touches
  // n'arrivent plus : pause. On attend un instant, car la page peut rendre le focus aussitôt (ses boutons « Son »
  // et « Plein écran »). À la manette, le jeu continue : elle fonctionne sans le focus.
  var blurTimer = 0;
  window.addEventListener('blur', function () {
    clearTimeout(blurTimer);
    blurTimer = setTimeout(function () {
      if (input.device === 'gamepad' || document.hasFocus()) return;
      if (state === 'play') pause(); else if (state === 'story' && recit.etat() === 'course') recit.pause();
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
    // le stick droit (la caméra ; la wing en disposition classique) : tant qu'il n'a pas bougé, son rond est en pointillés
    var muet = !!p && !input.vus.d && !reg, sdUtile = true;
    PT.rsq.classList.toggle('muet', muet); PT.mrsq.classList.toggle('muet', muet);
    if (p) {
      for (i = 0; i < PT_NOMS.length; i++) if (p.btn[PT_NOMS[i]]) on.push(PT_LIB[PT_NOMS[i]]);
      PT.info.textContent = 'Lecture ' + (window.FoilInput.PROFILS[input.gpProfil] || input.gpProfil) + ' · boutons : ' + (on.length ? on.join(' ') : 'aucun') +
                            '. Presse LT, RT, LB, RB et bouge les deux sticks : les barres, les pastilles et les points doivent suivre.' +
                            (sdUtile && p.rsFige ? ' Le stick droit n\'est pas au centre au repos : le jeu ne s\'y fie pas, la caméra ne le suit pas. Règle-le ci-dessous.'
                              : (muet && sdUtile ? ' Le stick droit n\'a pas encore bougé : s\'il ne suit pas ton pouce, règle-le ci-dessous.' : ''));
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
    var L = ['Wing Foil Simulation, version 4.9 — diagnostic de la manette',
             'Réglages : manette « ' + S.manette + ' », pilotage ' + S.assist + ', physique ' + S.physics + ', position ' + (S.stance > 0 ? 'regular' : 'goofy') + ', départ ' + S.start +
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

  // ---------------- le mode histoire (js/histoire.js : règles ; js/village.js : hameau ; js/recit.js : écrans) ----------------
  // L'histoire se passe dans la baie, par vent de nord-ouest, rafales modérées et clapot ; le pilotage et la physique
  // sont ceux des réglages du menu. Le matériel est celui que le joueur a monté chez Odile.
  function storyBay(kn) {
    curSpot = SPOTS.baie;
    sim.obstacles = spotObstacles(curSpot);
    renderer.setSpot(curSpot);
    var e = sim.env;
    e.windDir = curSpot.windDir * DEG; e.windSpeed = kn * KN;
    e.gust = GUST[1][0]; e.shift = GUST[1][1] * DEG;
    e.chop = SEA[1].chop; e.swellH = 0; e.swellT = SEA[1].T; e.swellDir = e.windDir + Math.PI; e.swellKind = null;
    sim.setAssist(S.assist); sim.setModel(S.physics); sim.stance = S.stance; sim.fullStart = true;
  }
  function storyClear() { input.resetStates(); stats = newStats(); pending = null; acc = 0; actArmed = false; snap = true; hud.toasts = []; hud.setCoach(''); crashText = ''; }
  var storyApi = {
    sim: sim, renderer: renderer, input: input, reglages: S, spot: SPOTS.baie,
    // le matériel monté par le joueur (fiche de matériel libre)
    equiper: function (spec) { histoire.kit = spec; if (state === 'story' && recit.etat() !== 'course') storyApi.garer(); },
    // à terre : la planche attend sur l'eau au bout de la jetée, hors du champ ; c'est le joueur à pied que l'on voit
    garer: function () {
      storyBay(18);
      if (histoire.kit) sim.setGear(histoire.kit);
      sim.reset({ x: 303, z: -263, heading: 225 * DEG, side: -1, mode: 'water', posture: 'kneel' });
      sim.drainEvents(); storyClear();
    },
    // mise à l'eau : cfg = { vent (nœuds), kit, depart: { x, z, cap (degrés), v (m/s) | genoux }, titre, defi }
    lancer: function (cfg) {
      initAudio(); resumeAudio();
      storyBay(cfg.vent);
      histoire.kit = cfg.kit; histoire.titre = cfg.titre; histoire.defi = !!cfg.defi;
      sim.setGear(cfg.kit);
      var d = cfg.depart, cap = d.cap * DEG, side = P.wrapPi(sim.env.windDir - cap) < 0 ? 1 : -1;      // d'où vient le vent au départ
      if (d.genoux) sim.reset({ x: d.x, z: d.z, heading: cap, side: side, mode: 'water', posture: 'kneel' });
      else sim.reset({ x: d.x, z: d.z, heading: cap, side: side, mode: 'flying', speed: d.v || 7 });
      sim.drainEvents(); storyClear();
      if (!d.genoux) {
        input.kb.sheetBase = 0.5;
        // au clavier, la carre reste où on la met : on part avec celle qui tient à peu près le cap du départ (Réaliste, Expert)
        if (sim.assist.rollTrimK === 0) { var twa = Math.abs(P.wrapPi(sim.env.windDir - cap)) / DEG; input.kb.rollTrim = -side * (twa < 70 ? 0.42 : (twa < 100 ? 0.24 : 0.10)); }
      }
      last = 0;
    },
    reprendre: function () { last = 0; actArmed = false; resumeAudio(); },
    message: function (texte, duree, genre) { hud.toast(texte, genre || 'info', duree || 2); },
    quitter: function () {
      state = 'menu'; renderer.setMarks([]);
      loadSpot(); placeRider(); storyClear();
      montrerAccueil(1);                                   // retour à l'écran d'accueil, sur « Mode histoire »
    }
  };
  function openStory() {
    if (!window.FoilRecit || state === 'story') return;
    initAudio(); resumeAudio();
    if (!recit) recit = window.FoilRecit.creer(storyApi);
    state = 'story'; menu.hidden = true; accueil.hidden = true; last = 0;
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    recit.ouvrir();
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
  // L'illustration, le titre, et trois entrées : « Navigation libre » (sur l'eau tout de suite, avec les réglages en cours),
  // « Mode histoire », « Réglages » (la carte des réglages, d'où l'on navigue aussi). On y revient par le bouton « Accueil »
  // des réglages et de la pause, par Échap ou B dans les réglages, et en quittant l'histoire.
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
    var i = state === 'pause' ? 0 : 2;
    if (state === 'pause') { placeRider(); stats = newStats(); hud.toasts = []; hud.setCoach(''); }
    montrerAccueil(i);
  }
  function accueilInput(pr) {
    var l = accVisibles(), el = document.activeElement;
    if ((pr.menuUp || pr.menuDown) && el && el.blur) el.blur();
    if (pr.menuUp) choisirAccueil(accI - 1);
    if (pr.menuDown) choisirAccueil(accI + 1);
    if (pr.accept) { if (el && accueil.contains(el) && el.tagName === 'BUTTON') el.click(); else if (l[accI]) l[accI].click(); }
    if (pr.mute) setSound(!S.sound);
    $('accManette').textContent = input.gpName ? 'Manette détectée' : (input.gpDenied ? 'Manette indisponible ici' : 'Manette');
  }
  (function () {
    var i;
    function survol(k) { return function () { var l = accVisibles(), j = l.indexOf(accChoix[k]); if (j >= 0) choisirAccueil(j); }; }
    for (i = 0; i < accChoix.length; i++) { accChoix[i].addEventListener('mouseenter', survol(i)); accChoix[i].addEventListener('focus', survol(i)); }
    if (!window.FoilRecit) $('accHistoire').hidden = true;
    $('accLibre').addEventListener('click', function () { play(); });
    $('accHistoire').addEventListener('click', function () { openStory(); });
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
      if (state === 'story') recit.evenement(e);
      if (e.type === 'takeoff') { hud.toast('Décollage à ' + fr(e.speed / KN) + ' nœuds', 'good'); input.rumble(0.2, 0.5, 120); }
      else if (e.type === 'touchdown') {
        stats.touch++; splash(0.5); input.rumble(0.7, 0.4, 180);
        burst(40, 0.9);
        if (e.air > 1.5) hud.toast('Touchdown', 'info', 1.6);
        if (pending) { pending.ok = false; }
      } else if (e.type === 'crash') {
        stats.crashes++; crashText = CRASH[e.reason] || ''; splash(1.0); input.rumble(1, 1, 450); burst(140, 1.6); pending = null;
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
      else if (e.type === 'flag') { hud.toast('Wing dans une main : elle suit le vent', 'info', 1.8); input.rumble(0.15, 0.35, 90); }
      else if (e.type === 'unflag') { if (!sim.crashed && t.posture === 'stand') hud.toast(e.change ? 'Wing reprise, ' + (e.side > 0 ? 'à tribord' : 'à bâbord') : 'Wing reprise à deux mains', 'info', 1.6); }
    }
  }
  function burst(n, sp) {
    var O = sim.tel.O; if (!O) return;
    renderer.emit([O[0], (sim.tel.eta || 0) + 0.05, O[2]], [sim.v[0] * 0.3, 2.2 * sp, sim.v[2] * 0.3], 0.16, 0.9, n, 1.4 * sp);
  }

  // ---------------- embruns continus ----------------
  function spray(dt) {
    var t = sim.tel, O = t.O; if (!O) return;
    var hd = t.heading, f = [Math.sin(hd), 0, -Math.cos(hd)], r = [Math.cos(hd), 0, Math.sin(hd)], v = t.speed || 0, y0 = t.eta || 0;
    if ((t.support || 0) > 40 && v > 1.2) {
      var rate = clamp(v * 9 * clamp(t.support / 500, 0.2, 1), 0, 90) * dt, n = Math.floor(rate + Math.random());
      for (var i = 0; i < n; i++) {
        var sd = Math.random() < 0.5 ? -1 : 1, fx = 0.2 + Math.random() * 0.5;
        renderer.emit([O[0] + f[0] * fx + r[0] * sd * 0.3, y0 + 0.03, O[2] + f[2] * fx + r[2] * sd * 0.3],
                      [sim.v[0] * 0.45 + r[0] * sd * (0.8 + v * 0.18), 0.5 + v * 0.16, sim.v[2] * 0.45 + r[2] * sd * (0.8 + v * 0.18)], 0.10, 0.55, 1, 0.15);
      }
    } else if (t.flying && v > 3) {
      // sillage du mât qui perce la surface
      if (Math.random() < 14 * dt) {
        var mx = sim.geo.xMast;
        renderer.emit([O[0] + f[0] * mx, y0 + 0.02, O[2] + f[2] * mx], [sim.v[0] * 0.25, 0.5 + v * 0.07, sim.v[2] * 0.25], 0.06, 0.4, 1, 0.08);
      }
    }
  }

  // distance au bord de l'obstacle le plus proche droit devant (m), ou Infinity
  function hazardAhead() {
    var t = sim.tel, O = t.O, ob = sim.obstacles, v = t.speed || 0, best = Infinity, i;
    if (!O || v < 1) return best;
    var ux = sim.v[0] / v, uz = sim.v[2] / v;
    for (i = 0; i < ob.length; i++) {
      var dx = ob[i].x - O[0], dz = ob[i].z - O[2], al = dx * ux + dz * uz;
      if (al < 0) continue;
      var lat = Math.abs(dx * uz - dz * ux);
      var rr = ob[i].rm ? ob[i].r * 1.12 : ob[i].r;
      if (lat < rr + 4) { var d = al - Math.sqrt(Math.max(0, rr * rr - lat * lat)); if (d < best) best = d; }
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
    'Pour surfer une vague : descends-la dans son sens, à sa vitesse, et tiens la wing d\'une main. Si tu la dépasses, coupe en travers pour l\'attendre.',
    'Garde de la marge sous la planche dans les creux : c\'est là que le foil sort de l\'eau.'
  ];
  function coach(dt) {
    if (!S.coach) { hud.setCoach(''); return; }
    coachT -= dt; if (coachT > 0) return; coachT = 0.4;
    var t = sim.tel, kb = input.device !== 'gamepad', msg = '', at = Math.abs(t.twa || 0) / DEG, v = t.speedKn || 0;
    // libellé d'une commande : clavier, manette classique, manette aux mains et aux pieds (si elle diffère)
    var mains = !kb && S.manette !== 'classique', sd = mains && S.manette === 'stick';      // sd : la planche au stick gauche, les mains aux gâchettes
    var K = function (k, p, p2) { return kb ? k : (mains && p2 !== undefined ? p2 : p); };
    var vS = sim.geo.vStall / KN, vDec = vS * 1.04;                 // vitesse à partir de laquelle un appui arrière peut faire décoller (nœuds)
    var vSeule = vS * 1.3;                                           // vitesse vers laquelle la planche décolle d'elle-même
    // manette : le bouton de la main arrière et celui de la main avant, la gâchette du pied arrière et celle du pied avant, en ce moment
    var R = roles(null), bAr = R.mains.ar, bAv = R.mains.av, gAr = R.feet.back, gAv = R.feet.front;
    // stick gauche vers la wing (sous le vent) ou vers le vent : la flèche dépend du côté où se trouve la wing
    var sg = (t.sigma || 1) > 0, sousVent = 'stick gauche ' + (sg ? '→' : '←'), auVent = 'stick gauche ' + (sg ? '←' : '→');
    // la wing : à la manette, c'est la main arrière qui la ferme ; au clavier et en classique, on borde
    var tire = mains ? 'tiens la main arrière (' + bAr + ')' : 'borde (' + K('E', 'gâchette droite') + ')';
    var bDeux = sd ? 'LT + RT' : 'LB + RB';
    // (le stick droit n'est plus que la caméra : s'il est mal lu, c'est l'essai du menu qui le dit, pas le coach)
    var regle = '';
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
    var tUne = K('U', 'clic du stick gauche'), reprends = mains ? 'en tirant la main arrière (' + bAr + ')' : K('en bordant (E)', 'à la gâchette droite');
    pousseT = (t.flying && !drapeau && houle && pousse > 5 && at > 100) ? pousseT + 0.4 : 0;
    rasT = (t.flying && t.rideFrac < 0.14 && sim.airT > 2) ? 1.6 : Math.max(0, rasT - 0.4);
    var astuce = false;
    if (t.crashed) msg = '';
    else if (t.posture === 'swim') msg = t.wantMount ? '' : 'Remonte sur la planche (' + act + ').';
    else if (haz < Math.max(18, 3.5 * (t.speed || 0))) msg = 'Attention, haut-fond droit devant : change de cap !';
    else if (t.posture === 'kneel') {
      if (t.knT === 0) msg = '';
      else if (mains && Math.abs(ctl.lean || 0) > 0.3) msg = 'À genoux, ' + (sd ? 'pousser ou tirer le stick gauche ne change rien' : 'LT et RT ne changent rien') + ' : laisse la wing te tirer, puis lève-toi (A).';
      else if (vide && v < 1.8) msg = mains ? 'À genoux, wing en l\'air : tiens la main arrière (' + bAr + '), la wing prend le vent et t\'emmène.'
                                            : 'À genoux, wing en l\'air : ' + tire + ' pour avancer, travers au vent.';
      else if (at < 52 && v < 5) msg = 'Trop près du vent : ' + (mains ? sousVent + ', vers la wing, pour abattre.' : 'avance la wing vers le nez (' + K('↑', 'stick droit vers l\'avant') + ') pour abattre.');
      else if (at > 135 && v < 5) msg = 'Trop abattu : ' + (mains ? auVent + ', vers le vent, pour lofer.' : 'recule la wing (' + K('↓', 'stick droit vers l\'arrière') + ') pour lofer.');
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
                                                       : 'Borde la wing pour avancer (' + K('E', 'gâchette droite') + '), planche à plat, travers au vent.';
      else if (at < 52 && v < 6) msg = 'Trop près du vent : ' + (mains ? sousVent + ', vers la wing, pour abattre.' : 'avance la wing vers le nez (' + K('↑', 'stick droit vers l\'avant') + ') pour abattre.');
      else if (at > 135 && v < 6) msg = 'Trop abattu : ' + (mains ? auVent + ', vers le vent, pour lofer.' : 'recule la wing (' + K('↓', 'stick droit vers l\'arrière') + ') pour lofer.');
      else if (t.wingStall > 0.4 && t.sheet > 0.85 && (t.dynB || 0) < 0.1) msg = mains ? 'La wing décroche : relâche un instant la main arrière (' + bAr + ').'
                                                                                     : 'Sur-bordé : la wing décroche. Choque un peu (' + K('Q', 'relâche un peu la gâchette droite') + ').';
      else if (v >= vDec) msg = 'Tu as la vitesse : la planche va se soulever d\'elle-même vers ' + fr(vSeule, 0) + ' nœuds. ' +
                                (mains ? 'Le pied arrière (' + gAr + '), un court instant, la fait décoller tout de suite.' : 'Un court appui sur le pied arrière (' + K('S', 'stick vers toi') + ') la fait décoller tout de suite.');
      else if ((t.pitch || 0) > 5 * DEG && v < 5.5) msg = 'Planche trop cabrée : elle freine. Remets-la à plat pour accélérer.';
      else if (v > 2.5 && slowT > 2.4) {
        if (mains && (ctl.sheet || 0) < 0.78) msg = sd ? 'La vitesse plafonne : la main arrière à fond (' + bAr + '), seule, donne toute la puissance.'
                                                           : 'La vitesse plafonne : la main arrière seule (' + bAr + ') donne toute la puissance.';
        else if (mains) msg = 'La vitesse plafonne : pompe ! Serre tout, relâche tout (LB, RB, LT et RT ensemble), une à deux fois par seconde.';
        else msg = 'La vitesse plafonne : pompe ! ' + K('Appuie et relâche ensemble Espace et Maj', 'Appuie et relâche ensemble les deux gâchettes') + ', une à deux fois par seconde.';
      }
      else if (!vide) msg = 'Laisse la planche accélérer à plat : elle décolle d\'elle-même vers ' + fr(vSeule, 0) + ' nœuds.';
    } else {
      if (t.rideFrac > 0.80 || (hautT > 0 && t.rideFrac > 0.68)) msg = mains ? 'Trop haut : pied avant (' + gAv + '), le foil va sortir de l\'eau.' + regle : 'Trop haut : pied avant (' + K('W', 'stick vers l\'avant') + '), le foil va sortir de l\'eau.';
      // la wing dans une main : plus rien ne tire, c'est la vague qui porte, ou la planche ralentit
      else if (drapeau) {
        if ((t.stall > 0.35 || v < vS * 1.12) && t.rideFrac < 0.7) msg = 'La planche ralentit : reprends la wing ' + reprends + ', avant de te poser.';
        else if ((t.rideFrac < 0.14 || (rasT > 0 && t.rideFrac < 0.26)) && sim.airT > 2) msg = mains ? 'Trop bas : pied arrière (' + gAr + ').' : 'Trop bas : pied arrière (' + K('S', 'stick vers toi') + ').';
        else if (pousse > 4) msg = 'Tu surfes : la vague te pousse de ' + Math.round(pousse) + ' kg. Reste sur sa face ; si tu la dépasses, coupe en travers pour l\'attendre.';
        else if (houle && pousse < -2.5) msg = 'Tu es sur le dos de la vague : elle te freine. Laisse-la filer et prends la suivante, ou reprends la wing ' + reprends + '.';
        else if (houle) msg = 'Wing dans une main : cherche une face qui descend devant toi, dans le sens des vagues. Sans vague pour te pousser, la planche ralentit.';
        else msg = 'Wing dans une main : plus rien ne te tire, la planche glisse puis se repose. Reprends-la ' + reprends + ', ou d\'un second ' + K('appui sur U', 'clic du stick gauche') + '.';
      }
      // les mains ne tirent pas : la planche ralentit et va se reposer, quelle que soit la suite
      else if (videT > 1) msg = 'La wing ne tire pas : tiens la main arrière (' + bAr + '), sinon la planche se repose.';
      else if ((t.stall > 0.35 || v < vS * 0.98) && t.rideFrac < 0.6) msg = 'Trop lent, le foil décroche : ' + (mains && (ctl.sheet || 0) > 0.8 ? 'abats un peu (' + sousVent + ')' : tire + ', ou abats un peu') + ' pour reprendre de la vitesse.';
      // (dans les deux secondes qui suivent le décollage, la planche monte encore d'elle-même : on ne dit rien)
      else if ((t.rideFrac < 0.14 || (rasT > 0 && t.rideFrac < 0.26)) && sim.airT > 2) msg = mains ? 'Trop bas : pied arrière (' + gAr + ').' + regle : 'Trop bas : pied arrière (' + K('S', 'stick vers toi') + ').';
      // juste après le décollage, planche encore cabrée par un appui arrière : au clavier l'appui reste, il faut le reprendre ;
      // à la manette, il suffit de relâcher (sans appui, la planche se remet à plat d'elle-même en accélérant)
      else if (sim.airT < 2.5 && (t.pitch || 0) > 4.5 * DEG && (ctl.lean || 0) < -0.15)
        msg = kb ? 'Pied avant (W) ! Remets la planche à plat.' : (sd ? 'Ne tire plus le stick gauche vers toi : la planche se remet à plat.' : (mains ? 'Relâche le pied arrière (' + gAr + ') : la planche se remet à plat.' : 'Relâche le stick : la planche se remet à plat.'));
      // le cap, avant la puissance : une planche qui abat perd son vent, et c'est la wing qui semble ne plus répondre
      else if (mouT > 1.5) msg = 'Tu descends dans le vent : il vient de derrière, la wing ne tire presque plus. ' +
                                 K('Carre du côté du vent (' + (sg ? 'A' : 'D') + ')', 'Stick gauche vers le vent', 'S' + auVent.slice(1) + ', vers le vent,') + ' pour revenir au travers.';
      else if (bearT > 1.1 || volT > 0.7) msg = (sim.airT < 6 ? 'Tu voles ! ' : '') + 'La wing t\'emmène sous le vent : ' +
                                                K('penche-toi du côté du vent (' + (sg ? 'A' : 'D') + ')', 'stick gauche vers le vent', auVent + ', vers le vent,') + ' pour tenir ton cap.';
      else if (mains ? cedeT > 2.4 : t.overpower) msg = sd ? 'Beaucoup de vent : tes bras donnent tout et la wing s\'ouvre d\'elle-même. Pour moins de puissance, relâche un peu la main arrière (' + bAr + ').'
                                                     : mains ? 'Beaucoup de vent : la main arrière seule ne tient pas la wing fermée. Tiens les deux mains (LB + RB) : mi-puissance.'
                                                              : 'Trop de puissance : choque (' + K('Q', 'relâche la gâchette') + ') ou monte la wing.';
      else if (mains ? satT > 2.2 : satT > 0) msg = sd ? 'Trop de puissance : relâche un peu la main arrière (' + bAr + ').'
                                                 : mains ? 'Trop de puissance : tiens les deux mains (LB + RB), ou relâche un instant la main arrière (' + bAr + ').'
                                                                                       : 'Trop de puissance : choque (' + K('Q', 'relâche la gâchette') + ') ou monte la wing.';
      else if (t.tipDepth > -0.12) msg = mains ? 'Le bout de la wing frôle l\'eau : relâche un instant la main arrière (' + bAr + '), ou tiens les deux mains (' + bDeux + ').'
                                              : 'Le bout de la wing frôle l\'eau : monte-la (' + K('→ ou ←', 'stick droit') + ').';
      else if (t.wingStall > 0.4 && t.sheet > 0.85) msg = mains ? 'La wing décroche : relâche un instant la main arrière (' + bAr + ').'
                                                               : 'Sur-bordé : la wing décroche. Choque un peu (' + K('Q', 'relâche un peu la gâchette droite') + ').';
      else if (toeT > 3.5 && Math.abs(t.psiDot || 0) < 0.15) msg = 'Tu navigues toeside : change de pieds (' + K('G', 'Y') + ') quand le vol est stable.';
      else if (at < 38) msg = 'Face au vent : continue le virement ou abats, tu perds ta vitesse.';
      else if (basT > 5) msg = 'Tu voles bas : un peu de pied arrière (' + K('S', 'stick vers toi', gAr) + ') pour monter vers le milieu du mât. Sans appui, la planche garde sa hauteur.' + regle;
      // la vague pousse et la wing est encore à deux mains : on dit comment la surfer (tant que le joueur ne l'a pas fait)
      else if (pousseT > 1.5 && stats.bestSurf < 5) msg = 'La vague te pousse (' + Math.round(pousse) + ' kg) : pour la surfer, tiens la wing d\'une main (' + tUne + '). Elle suivra le vent sans te tirer.';
      else {
        var tips = SEA[S.sea].H > 0 ? TIPS_SWELL.concat(TIPS) : TIPS;
        tipT += 0.4; if (tipT > 14) { tipT = 0; tipI = (tipI + 1) % tips.length; }
        if (tipT < 6 && stats.time > 25 && calmeT > 4) { msg = tips[tipI % tips.length]; astuce = true; if (mains) msg = msg.replace('wing basse et reculée', 'main arrière à fond'); }      // une astuce ne vient qu'après quatre secondes sans conseil
      }
    }
    calmeT = (msg && !astuce) ? 0 : calmeT + 0.4;
    hud.setCoach(msg);
  }

  // Manette, pieds aux gâchettes et mains à LB et RB : quelle gâchette est le pied avant, quel bouton est la main
  // arrière, en ce moment. Disposition « pieds et mains » : selon la position et le côté de la wing (pendant un
  // changement, on garde l'ancien rôle jusqu'à mi-chemin). Disposition « LT monte, RT descend » : rôles fixes.
  // Disposition « stick » : le poids est au stick gauche, axe vertical (rien ne dépend de la position), les mains sont
  // aux gâchettes et la main arrière suit le côté de la wing.
  function roles(o) {
    var corps = S.manette === 'corps', sd = S.manette === 'stick', gDev = !corps ? false : piedW >= 0, dArr = !(corps || sd) ? true : coteW >= 0;
    var nG = sd ? 'LT' : 'LB', nD = sd ? 'RT' : 'RB', lean = o ? (o.lean || 0) : 0;
    return { feet: sd ? { front: 'stick gauche ↑', back: 'stick gauche ↓', pf: Math.max(0, lean), pb: Math.max(0, -lean), gaucheDevant: false, corps: false, stick: true }
                      : { front: gDev ? 'LT' : 'RT', back: gDev ? 'RT' : 'LT', pf: o ? (gDev ? o.lt : o.rt) : 0, pb: o ? (gDev ? o.rt : o.lt) : 0, gaucheDevant: gDev, corps: corps },
             mains: { ar: dArr ? nD : nG, av: dArr ? nG : nD, par: o ? (dArr ? o.md : o.mg) : 0, pav: o ? (dArr ? o.mg : o.md) : 0, droiteArriere: dArr, corps: corps || sd,
                      stick: sd, g: nG, d: nD, deux: nG + ' + ' + nD } };
  }

  // ---------------- boucle ----------------
  function frame(ts) {
    requestAnimationFrame(frame);
    var raw = last ? (ts - last) / 1000 : 0.016, dt = Math.min(0.1, raw); last = ts;
    // L'écran d'accueil couvre tout : on y lit les commandes et rien n'est dessiné derrière. Sauf pendant les neuf
    // premières secondes : la scène se dessine sous l'accueil, le temps que le rendu soit prêt et qu'il s'allège de
    // lui-même sur une machine lente (renderer.tick), comme il le faisait derrière le menu.
    if (state === 'accueil' && accChauffe <= 0) {
      input.poll(dt, { leanPersistent: false, rollPersistent: false, padLayout: S.manette, cote: coteW, pied: piedW, genoux: 0 });
      accueilInput(input.pressed); updateAudio(dt);
      return;
    }
    if (state === 'accueil') accChauffe -= Math.min(raw, 0.25);
    var story = state === 'story', sailing = surLEau();
    if (renderer.tick(raw)) { if (sailing) hud.toast('Rendu allégé pour rester fluide', 'info', 2.2); else if (!story) refreshMenu(); }
    var persist = sim.assist.trimK === 0;
    sinceFly = sim.tel.flying ? 0 : sinceFly + dt;
    // Manette « pieds et mains » : la main arrière est celle du côté de la queue, donc la droite (RB) quand la wing est à
    // tribord, la gauche (LB) quand elle est à bâbord ; le pied avant est le gauche (LT) en regular, le droit (RT) en
    // goofy. Ces rôles suivent les changements de mains et de pieds en un tiers de seconde, en passant par zéro : la
    // wing et la planche ne sautent pas d'une commande à son contraire.
    if (snap || !sailing) { coteW = sim.sigma; piedW = sim.stance; }
    else {
      coteW = coteW < sim.sigma ? Math.min(sim.sigma, coteW + 6 * dt) : Math.max(sim.sigma, coteW - 6 * dt);
      piedW = piedW < sim.stance ? Math.min(sim.stance, piedW + 6 * dt) : Math.max(sim.stance, piedW - 6 * dt);
    }
    // au clavier, la carre reste où on l'a mise quand c'est elle qui tient le cap (en vol, Réaliste et Expert)
    var o = input.poll(dt, { leanPersistent: persist && sailing, rollPersistent: sim.assist.rollTrimK === 0 && sailing && sinceFly < 1.5, padLayout: S.manette, cote: coteW, pied: piedW, genoux: sim.tel.kn || 0 });
    var mainsPad = input.device === 'gamepad' && S.manette !== 'classique';      // les mains à LT et RT ou à LB et RB (toutes les dispositions sauf la classique)
    var pr = input.pressed, t = sim.tel, view = { dt: dt, snap: snap }, hudState = state;

    if (story && !sailing) {                               // l'histoire, à terre ou devant un écran : c'est elle qui cadre l'image
      if (pr.mute) setSound(!S.sound);
      view = recit.image(dt, pr); hudState = view.hud || 'menu'; sim.t += dt;
    } else if (!sailing) {
      if (state === 'accueil') accueilInput(pr);
      else if (input.reg) { if (pr.pause) input.reglageFin(); }      // réglage de la manette en cours : Échap l'abandonne
      else { menuInput(pr); if (pr.diag) $('btnPadDiag').click(); }  // touche I : le diagnostic de la manette, copié
      sim.t += dt;
    }
    else {
      if (pr.pause && !story) pause();
      else if (pr.diag && !story) { pause(); $('btnPadDiag').click(); }      // touche I : pause, et le diagnostic de la manette est copié
      // La caméra : quatre vues (croix →, touche C), et le stick droit la fait tourner autour du rider. Stick vers la
      // droite : elle regarde plus à droite ; vers le haut : elle regarde plus haut (elle descend) ; vers le bas : elle
      // monte. Elle reste où on la laisse ; un clic du stick, ou un changement de vue, la recentre.
      if (pr.camera) { renderer.camMode = (renderer.camMode + 1) % 4; renderer.recentrer(); hud.toast(['Caméra : poursuite', 'Caméra : latérale', 'Caméra : haute', 'Caméra : de face'][renderer.camMode], 'info', 1.2); }
      if (pr.camReset) { renderer.recentrer(); hud.toast('Caméra recentrée', 'info', 1.0); }
      if (o.camX || o.camY) renderer.orbite(o.camX, o.camY, dt);
      if (pr.help) { S.help = S.help ? 0 : 1; save(); }
      // la carte (touche T, bouton Back) : tout le plan d'eau, puis les abords du rider, puis masquée
      if (pr.carte) { S.carte = CARTE_SUITE[S.carte] || 'tout'; save(); hud.toast(CARTE[S.carte] + (S.carte === 'non' ? ' (' + (input.device === 'gamepad' ? 'Back' : 'T') + ' : la revoir)' : ''), 'info', 1.4); }
      if (pr.mute) { setSound(!S.sound); hud.toast(S.sound ? 'Son activé' : 'Son coupé', 'info', 1.2); }
      if ((pr.windUp || pr.windDown) && !story) {                    // dans l'histoire, c'est le défi qui fixe le vent
        if (pr.windDown) S.wind = Math.max(8, S.wind - 1);
        else if (pr.gp_up) S.wind = Math.min(30, S.wind + 1);
        else S.wind = S.wind >= 30 ? 8 : S.wind + 1;                 // clavier : V fait défiler 8 → 30 nœuds
        save(); applyEnv(); hud.toast('Vent : ' + S.wind + ' nœuds', 'info', 1.2);
      }
      // repartir : immédiat sur l'eau, en maintenant la touche si l'on est en vol (évite les fausses manœuvres)
      if (story && histoire.defi) resetT = 0;                        // pendant un défi, une chute se paie : pas de retour immédiat
      else if (o.resetHeld && !sim.crashed) {
        resetT += dt;
        if ((pr.reset && !t.flying) || resetT > 0.7) { sim.respawn(); sim.drainEvents(); input.resetStates(); snap = true; resetT = -1e9; hud.toast('Retour sur la planche', 'info', 1.2); }
        else if (pr.reset && t.flying) hud.toast('Maintiens pour repartir', 'info', 0.9);
      } else if (!o.resetHeld) resetT = 0;

      ctl.lean = o.lean; ctl.roll = o.roll; ctl.sheet = o.sheet; ctl.crouch = o.crouch; ctl.grip = o.grip;
      // La wing le long de la planche. Avec les mains à LB et RB, aucune commande ne la place : sur l'eau, où c'est elle
      // qui fait tourner la planche, le rider la déplace de lui-même quand le joueur demande à tourner au stick gauche
      // (vers le nez pour abattre, vers la queue pour lofer) ; en vol, elle reste au milieu et c'est la carre qui tourne.
      ctl.wingFA = o.wingFA + (mainsPad ? 0.5 * o.roll * sim.sigma * (1 - (t.foil || 0)) : 0);
      // hauteur de la wing : donnée par les mains à la manette (elle monte quand la main avant l'ouvre, descend un peu
      // quand la main arrière la ferme). Disposition classique : stick droit latéral, vers la wing = plus basse, à
      // l'opposé = au-dessus de la tête. Clavier : → = plus haute, ← = plus basse.
      ctl.wingUp = (o.wingUp !== null && o.wingUp !== undefined) ? o.wingUp
                 : (input.device === 'gamepad' ? -o.wingLat * sim.sigma * (renderer.camMode === 3 ? -1 : 1) : o.wingLat);
      ctl.flip = o.flip; ctl.feet = o.feet;
      // La wing dans une main, « en drapeau » (touche U, clic du stick gauche) : un appui la lâche, un autre la reprend.
      // On la reprend aussi en tirant la main arrière : sa gâchette ou son bouton à la manette, la touche E au clavier.
      var debout = t.posture === 'stand' && !sim.crashed;
      if (pr.flag && !debout) hud.toast('La wing ne se tient d\'une main que debout', 'info', 1.6);
      ctl.flag = input.uneMain(!!pr.flag && debout, mainsPad ? roles(o).mains.par : (input.device === 'gamepad' ? o.sheet : (input.keys.KeyE ? 1 : 0)), debout);
      // le bouton d'action ne compte qu'après avoir été relâché une fois (il a pu servir à lancer la partie)
      if (!o.action) actArmed = true;
      ctl.action = actArmed && o.action;

      acc += dt; var steps = 0;
      while (acc >= H && steps < 96) { sim.step(H, ctl); acc -= H; steps++; }
      if (steps >= 96) acc = 0;
      onEvents();
      t = sim.tel;
      if (!sim.fullStart && sim.crashed && sim.crashT > 2.3) { sim.respawn('stand'); }
      // statistiques
      stats.time += dt; stats.dist += (t.speed || 0) * dt;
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
      coach(dt);
      journalT += dt;
      if (journalT >= 1) {
        journalT = 0;
        journal.push(Math.round(stats.time) + ' s | ' + (t.crashed ? 'chute' : (t.posture === 'swim' ? 'dans l\'eau' : (t.flying ? 'en vol' : (t.posture === 'kneel' ? 'à genoux' : 'debout')))) + ' | ' + fr(t.speedKn || 0) + ' nd | ' +
                     Math.round(Math.abs(t.twa || 0) / DEG) + '° du vent | wing ' + Math.round((ctl.sheet || 0) * 100) + ' % demandés, ' + Math.round((t.sheet || 0) * 100) + ' % | traction ' +
                     Math.round(100 * (t.wingForceF || 0) / (t.Fhold || 1)) + ' % | ' + (o.lt === null ? '' : 'LT ' + Math.round(o.lt * 100) + ' RT ' + Math.round(o.rt * 100) + ' LB ' + Math.round((o.mg || 0) * 100) + ' RB ' + Math.round((o.md || 0) * 100) + ' | ') +
                     'carre ' + Math.round((ctl.roll || 0) * 100) + ' | ' + input.ligneBrute());
        if (journal.length > 60) journal.shift();
      }
      if (story) { recit.enCourse(dt, pr); view.pnj = recit.gens(); view.noGrid = true; hudState = 'play'; }
    }
    updateAudio(dt);
    renderer.draw(sim, view); snap = false;
    if (story) recit.apres(dt);
    carteG.mode = S.carte; carteG.marques = curSpot.marks; carteG.trajet = stats.trajet; carteG.dist = stats.dist; carteG.defi = story ? recit.carte() : null;
    hud.draw(sim, { state: hudState, stats: stats, ctl: ctl, device: input.device, showHelp: !!S.help, persist: persist, rollPersist: sim.assist.rollTrimK === 0, carte: carteG,
                    assistLabel: ASSIST[S.assist][0] + (S.physics === 'avance' ? ' · physique avancée' : ''), crashText: crashText, fullStart: sim.fullStart,
                    place: story ? 'Anse-au-Vent · ' + histoire.titre : curSpot.label + ' · ' + SEA[S.sea].label, coachTop: story ? recit.hautConseil() : 0,
                    story: story, noReset: story && histoire.defi, pad: S.manette, cote: coteW, houle: (sim.env.swellH || 0) > 0,
                    // manette, pieds aux gâchettes et mains à LB et RB : qui est le pied avant, qui est la main arrière, et leurs appuis
                    feet: (mainsPad && o.lt !== null) ? roles(o).feet : null, mains: (mainsPad && o.mg !== null) ? roles(o).mains : null }, dt);
    if (state === 'menu' || state === 'pause') {
      $('padInfo').textContent = input.gpName ? ('Manette détectée : ' + input.gpName.slice(0, 60))
                                              : (input.gpDenied ? 'Manette indisponible ici : la page qui contient le jeu ne l\'autorise pas. Le clavier fonctionne.'
                                                                : 'Manette : branche-la puis appuie sur un bouton pour qu\'elle soit détectée.');
      padTest(dt);
    }
  }

  // accès pour les tests et la mise au point
  window.__foil = { sim: sim, input: input, renderer: renderer, hud: hud, settings: S, play: play, pause: pause, spots: SPOTS, sea: SEA, ctl: ctl,
                    story: openStory, accueil: montrerAccueil, recit: function () { return recit; },
                    state: function () { return state; }, stats: function () { return stats; }, minWind: function () { return mwCache[mwKey()]; } };
  tellSound();
  if (new URLSearchParams(location.search).get('histoire')) openStory();
  else if (new URLSearchParams(location.search).get('autostart')) play();
  else montrerAccueil(0);
  requestAnimationFrame(frame);
})();
