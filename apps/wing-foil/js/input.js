/*
 * FoilInput — clavier + manette (Gamepad API)
 * ------------------------------------------------------------------
 * Sorties (lues une fois par image avec poll(dt, opts)) :
 *   lean   -1..1  (+ = poids sur le pied avant : le foil descend ; − = pied arrière : il monte)
 *   roll   -1..1  (+ = carre à droite / tribord)
 *   sheet   0..1  (main arrière : 0 = lâchée, ~0,85 = puissance max, 1 = sur-bordé)
 *   crouch  0..1  (flexion des jambes ; relâcher = pousser)
 *   wingFA -1..1  (+ = wing vers le nez) ; au clavier. À la manette, le rider s'en charge (voir gestes)
 *   wingLat -1..1 (+ = wing plus haute) ; au clavier
 *   wingUp -1..1  (+ = wing plus haute) : à la manette, elle suit les mains ; null au clavier
 *   flip, feet, action : niveaux (bouton tenu) ; pressed.xxx : fronts montants
 *   action = remonter sur la planche / se lever / se remettre à genoux (Entrée, bouton A)
 *   camX, camY -1..1 : le stick droit, pour la caméra (+ = vers la droite, vers le bas) ; 0 au clavier et tant que le
 *                  stick droit n'a pas été vu au repos
 *   lt, rt  0..1 : appui lu sur les gâchettes, pour l'affichage (null au clavier)
 *   mg, md  0..1 : force de la main gauche (LT) et de la main droite (RT), pour l'affichage (null au clavier)
 *   grip 0..1 : part de la force des bras que les mains engagent (voir GRIP_MIN, GRIP_DEUX) ; null au clavier, où le
 *               rider engage tout
 *
 * La manette : la planche au stick gauche, les mains aux gâchettes, la caméra au stick droit. C'est la seule disposition
 * depuis la version 7.1 (les versions 4.4 à 7.0 en proposaient d'autres).
 *   Stick gauche ↑ ↓   le poids du rider vers l'avant (le foil descend) ou vers l'arrière (il monte), quels que soient la
 *            position et le pied devant. Relâché : la planche vole à plat.
 *   Stick gauche ← →   la carre, pour tourner. Chaque axe a sa propre zone morte : tenir la carre ne penche pas la
 *            planche, et pousser le stick vers le haut ne la fait pas tourner.
 *   LT, RT   la main gauche, la main droite tirent sur la wing, et chacune se dose. La main arrière la ferme : elle prend
 *            le vent et tire ; la main avant l'ouvre et la monte au-dessus de la tête : elle se vide. Wing à tribord
 *            (opts.cote = +1), la main arrière est la droite (RT) ; wing à bâbord, c'est la gauche (LT). Quatre tenues,
 *            donc, fondues entre elles : aucune main (tenue minimale, WING_MIN : le vent porte la wing, elle tire à
 *            peine), main arrière seule (pleine puissance, WING_MAX), les deux (traction moyenne, WING_C), main avant
 *            seule (wing vide, au-dessus de la tête).
 *   LB, RB   l'un ou l'autre : les jambes fléchissent (relâcher = pousser), pour pomper la planche. Jambes fléchies, les
 *            deux mains ensemble ferment la wing à fond : tout serrer puis tout relâcher pompe.
 *   Stick droit : la caméra, qui tourne autour du rider ; un clic du stick la recentre.
 *   X, Y : changer de mains, de pieds. Clic du stick gauche : la wing dans une main. Croix → : changer de vue ; ← : l'aide.
 *   Back (et la touche T) : la carte (js/hud.js).
 * Pour les écrans (js/ui.js, js/tour.js, js/versus.js) : pressed.tabPrev / tabNext (Q / E, LB / RB) changent d'étape,
 *   pressed.stickUp / stickDown / stickLeft / stickRight : le stick gauche utilisé comme une croix.
 *
 * Lecture de la manette : selon le navigateur et la façon dont elle est branchée, la même manette n'arrive pas de la
 * même façon (voir profilDe). Quand aucune lecture connue ne convient, le joueur peut montrer lui-même ses gâchettes
 * et son stick droit (reglageDebut) ; ce réglage est gardé pour cette manette.
 */
(function (root) {
  'use strict';

  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function approach(cur, target, up, down, dt) {
    if (target > cur) return Math.min(target, cur + up * dt);
    return Math.max(target, cur - down * dt);
  }
  function expo(x, e) { return (x < 0 ? -1 : 1) * Math.pow(Math.abs(x), e); }

  var GAME_KEYS = {
    KeyW: 1, KeyS: 1, KeyA: 1, KeyD: 1, KeyQ: 1, KeyE: 1, KeyF: 1, KeyG: 1, KeyR: 1, KeyC: 1, KeyH: 1, KeyP: 1, KeyM: 1,
    KeyX: 1, KeyZ: 1, Space: 1, ShiftLeft: 1, ShiftRight: 1, ArrowUp: 1, ArrowDown: 1, ArrowLeft: 1, ArrowRight: 1,
    Escape: 1, Enter: 1, KeyV: 1, Backspace: 1, KeyI: 1, KeyT: 1, KeyU: 1
  };

  // ------------------------------------------------------------------
  // Où lire les sticks, les gâchettes et les boutons
  // ------------------------------------------------------------------
  // Sous Linux, une manette Xbox arrive au jeu de cinq façons :
  //  « standard »   Chrome, Chromium, Firefox récent avec une manette filaire : 4 axes, gâchettes = boutons 6 et 7,
  //                 analogiques.
  //  « evdev-xpad » Firefox depuis la version 123, manette filaire ou sur sa clé (pilote xpad) : la disposition est
  //                 annoncée « standard », mais les gâchettes sont deux axes en plus (4 = LT, 5 = RT), au repos à −1,
  //                 et les boutons 6 et 7 restent muets. Lu comme une manette standard, LT et RT ne font rien.
  //                 (Un Firefox récent donne ces gâchettes par les boutons 6 et 7 : on lit le bouton tant que l'axe
  //                 n'a rien envoyé.)
  //  « evdev-hid »  le même Firefox, manette en Bluetooth avec le pilote du noyau : le stick droit arrive sur les axes
  //                 4 et 5, les gâchettes sur les axes 6 (RT) et 7 (LT) ; les axes 2 et 3 n'existent pas et restent à 0.
  //  « evdev-hid-b » la même manette dans un Firefox récent : il prend les axes Z et RZ du noyau pour des gâchettes,
  //                 quelle que soit la manette ; or cette manette y a son stick droit. Il le donne donc par les boutons
  //                 6 (gauche-droite) et 7 (haut-bas), de 0 à 1 avec le centre à 0,5, et les axes 4 et 5 restent muets.
  //                 Constaté par Pierre-Olivier (le stick droit sans effet dans Firefox, bon dans Chrome) et expliqué
  //                 par le code de Firefox ; lecture ajoutée en version 4.7.
  //                 (Les lectures « evdev » sont déduites du code de Firefox, pas d'essais sur une vraie manette :
  //                 l'essai du menu dit laquelle est retenue, et le réglage à la main prime.)
  //  « brut »       lecture brute (ancien Firefox, manette que Chrome ne reconnaît pas) :
  //                 axes [LX, LY, LT, RX, RY, RT, croixX, croixY], boutons [A, B, X, Y, LB, RB, Back, Start, …].
  // Une source de gâchette est { a: axe, b: bouton } : l'axe s'il a déjà parlé, sinon le bouton.
  // (ls, rs : le clic du stick gauche et celui du stick droit)
  var BTN_STD = { a: 0, b: 1, x: 2, y: 3, lb: 4, rb: 5, back: 8, start: 9, ls: 10, rs: 11, up: 12, down: 13, left: 14, right: 15 };
  var BTN_BRUT = { a: 0, b: 1, x: 2, y: 3, lb: 4, rb: 5, back: 6, start: 7, ls: 9, rs: 10 };
  var PROFILS = {
    'standard': 'standard (gâchettes : boutons 6 et 7)',
    'evdev-xpad': 'Firefox (gâchettes sur les axes 4 et 5)',
    'evdev-hid': 'Firefox en Bluetooth (stick droit sur les axes 4 et 5, gâchettes sur les axes 6 et 7)',
    'evdev-hid-b': 'Firefox en Bluetooth (stick droit donné par les boutons 6 et 7, gâchettes sur les axes 6 et 7)',
    'brut': 'brute (gâchettes sur les axes 2 et 5)',
    'appris': 'réglée à la main'
  };
  function profilDe(gp, st) {
    var n = gp.axes.length, std = gp.mapping === 'standard';
    if (!std && n >= 6) return { nom: 'brut', lx: 0, ly: 1, rx: 3, ry: 4, lt: { a: 2 }, rt: { a: 5 }, btn: BTN_BRUT, croix: n >= 8 ? [6, 7] : null };
    if (n >= 8 && !st.droit23 && st.hidb) return { nom: 'evdev-hid-b', lx: 0, ly: 1, rxb: 6, ryb: 7, lt: { a: 7 }, rt: { a: 6 }, btn: BTN_STD };
    // (pas de repli sur les boutons 6 et 7 pour ces gâchettes : tant qu'on ne sait pas s'ils sont un stick, on ne les lit pas)
    if (n >= 8 && !st.droit23) return { nom: 'evdev-hid', lx: 0, ly: 1, rx: 4, ry: 5, lt: { a: 7 }, rt: { a: 6 }, btn: BTN_STD };
    if (n >= 6) return { nom: 'evdev-xpad', lx: 0, ly: 1, rx: 2, ry: 3, lt: { a: 4, b: 6 }, rt: { a: 5, b: 7 }, btn: BTN_STD };
    return { nom: 'standard', lx: 0, ly: 1, rx: 2, ry: 3, lt: { b: 6 }, rt: { b: 7 }, btn: BTN_STD };
  }
  // Appui sur une gâchette, de 0 à 1. Un axe de gâchette va de −1 (au repos) à +1 (à fond). Tant qu'il n'a jamais
  // bougé, certains navigateurs le donnent à 0, ce qui se lirait « à mi-course » : on attend sa première vraie valeur.
  // S'il revient ensuite se poser pile à 0, c'est qu'il va en réalité de 0 à 1, et on le lit ainsi.
  // Un axe appris porte son repos (r) et sa valeur à fond (f).
  function lireGachette(src, ax, bv, st) {
    if (!src) return 0;
    var a = src.a, x;
    if (a !== undefined && a < ax.length) {
      x = ax[a] || 0;
      if (x !== 0) st.vu[a] = true;
      if (src.r !== undefined) return (st.vu[a] || Math.abs(src.r) < 0.5) ? clamp((x - src.r) / (src.f - src.r), 0, 1) : 0;
      if (st.vu[a]) {
        if (x < -0.02) st.conv[a] = 'pm';                       // vue sous zéro : elle repose bien à −1
        else if (x === 0 && st.conv[a] !== 'pm') { st.z[a] = (st.z[a] || 0) + 1; if (st.z[a] >= 3) st.conv[a] = 'zu'; }
        else st.z[a] = 0;
        return st.conv[a] === 'zu' ? Math.max(0, x) : (x + 1) / 2;
      }
    }
    return src.b !== undefined ? bv(src.b) : 0;
  }
  // Certains navigateurs ne donnent des gâchettes que « relâchée » ou « à fond ». Une gâchette qui a sauté deux fois d'un
  // extrême à l'autre sans jamais passer par une valeur intermédiaire est tenue pour telle : son appui devient alors une
  // rampe (un tiers de seconde pour aller à fond), pour rester dosable. Une seule valeur intermédiaire, et elle est
  // lue telle quelle pour de bon.
  function doser(st, cle, v, dt) {
    var avant = st.prec[cle]; st.prec[cle] = v;
    if (v > 0.03 && v < 0.97) { st.analog[cle] = true; st.sauts[cle] = 0; }
    else if (!st.analog[cle] && Math.abs(v - avant) > 0.9) st.sauts[cle]++;
    if (st.analog[cle] || st.sauts[cle] < 2) { st.lisse[cle] = v; return v; }
    st.lisse[cle] = approach(st.lisse[cle], v, 3.2, 9, dt);
    return st.lisse[cle];
  }
  // Les étapes du réglage à la main : le joueur montre chaque commande, le jeu retient l'entrée qui a bougé.
  var ETAPES = [
    { cle: 'lt', genre: 'gachette', appui: 'Appuie à fond sur LT, la gâchette gauche, et garde-la enfoncée.', relache: 'Relâche LT.' },
    { cle: 'rt', genre: 'gachette', appui: 'Appuie à fond sur RT, la gâchette droite, et garde-la enfoncée.', relache: 'Relâche RT.' },
    { cle: 'rx', genre: 'stick', appui: 'Pousse le stick droit à fond vers la droite et tiens-le.', relache: 'Relâche le stick droit.' },
    { cle: 'ry', genre: 'stick', appui: 'Tire le stick droit à fond vers toi (vers le bas) et tiens-le.', relache: 'Relâche le stick droit.' }
  ];
  var CLE_LIENS = 'foilgame.manette';
  function etapesDe(quoi) { return quoi === 'stick' ? [ETAPES[2], ETAPES[3]] : (quoi === 'gachettes' ? [ETAPES[0], ETAPES[1]] : ETAPES); }
  // Les mains à LT et RT : bordé de la wing selon les mains qui tirent.
  //   aucune : 0,25, tenue minimale (sur l'eau, la planche avance au pas ; en vol, elle se repose en une dizaine de secondes) ;
  //   les deux : 0,58 (la wing tire normalement, bas de la zone verte de l'instrument) ;
  //   la main arrière seule : 0,86 (puissance maximale, haut de la zone verte) ; la main avant seule : 0 (wing vide).
  // Hauteur de la wing (−1 à 1) : elle descend un peu quand la main arrière la ferme (pas à genoux : son bout traînerait
  // dans l'eau), elle monte au-dessus de la tête quand la main avant l'ouvre ; en tenue minimale, elle est à mi-chemin.
  var WING_MIN = 0.25, WING_C = 0.58, WING_MAX = 0.86;
  var UP_MIN = 0.9 * (1 - WING_MIN / WING_C), UP_ARR = -0.3, UP_AV = 0.9;
  // Force d'une main : elle monte en quelques centièmes de seconde quand on enfonce sa gâchette, et retombe en 0,15 s
  // quand on la relâche : le bras se détend, il ne lâche pas la poignée. C'est ce qui fait que des appuis répétés de la
  // main arrière pompent la wing (elle ne se vide pas entre deux coups) ; tenue relâchée, la gâchette la rend pour de bon.
  var TAU_TIRE = 0.04, TAU_LACHE = 0.15;
  // Part de la force des bras engagée dans chaque tenue (la simulation ouvre la wing dès que sa traction la dépasse) :
  // sans tirer, un cinquième, si bien que la tenue minimale reste minimale par tous les vents ; les deux mains, 60 % ;
  // la main arrière seule, tout ; la main avant seule ne tire pas sur la wing, elle l'ouvre : la part reste minimale
  // (ainsi, avec des mains dosées, plus de main arrière donne toujours plus de traction, plus de main avant toujours moins).
  // Par vent léger, c'est le bordé de la tenue qui limite ; par vent soutenu, cette part.
  var GRIP_MIN = 0.2, GRIP_DEUX = 0.6;

  // source : d'où viennent les commandes. Sans elle, le clavier et la dernière manette touchée (un seul joueur). En Versus, un FoilInput par
  // joueur : { pad: n }, la manette de rang n et rien d'autre ; { clavier: true }, le clavier seul.
  function FoilInput(target, source) {
    var self = this;
    this.source = source || null; this.ecoutes = [];
    // le rôle des mains, lissé (voir naviguer) ; temps depuis le dernier vol ; le bouton d'action a-t-il été relâché ?
    this.coteW = 1; this.horsVol = 9; this.actArme = false;
    this.keys = {};
    this.keyEdges = {};
    this.device = 'keyboard';
    this.gpIndex = -1;
    this.gpName = '';
    this.gpMapping = '';
    this.gpProfil = '';                 // lecture en cours : 'standard', 'evdev-xpad', 'evdev-hid', 'evdev-hid-b', 'brut' ou 'appris'
    this.gpPrev = [];
    this.stickPrev = [0, 0];            // stick gauche lu comme une croix : dernier cran (x, y)
    this.gpDenied = false;              // manette refusée au jeu (cadre sans autorisation)
    this.etats = {};                    // par manette : ce qu'on a observé de ses axes et de ses gâchettes
    this.liens = {};                    // par manette (son nom) : gâchettes et stick droit montrés par le joueur
    this.reg = null;                    // réglage à la main en cours
    this.kb = { lean: 0, leanTrim: 0, roll: 0, rollTrim: 0, sheetBase: 0, pump: 0, crouch: 0, fa: 0, lat: 0 };
    this.vus = { g: false, d: false };  // manette : le stick gauche, le stick droit ont-ils déjà bougé ? (pour l'essai du menu et le diagnostic)
    this.mains = { g: 0, d: 0 };        // force de la main gauche (LT) et de la main droite (RT), lissée, de 0 à 1
    this.jambes = 0;                    // flexion des jambes demandée par LB ou RB, de 0 à 1
    this.flag = false;                  // la wing tenue d'une main, en drapeau (voir uneMain)
    this.flagArme = false;              // ... et la main arrière a-t-elle été relâchée depuis ? (la tirer de nouveau reprend la wing)
    this.rsFiable = false;              // le stick droit (la caméra) a-t-il été vu au repos près du centre ? (voir readPad)
    this.rsFige = false;                // ... ou reste-t-il figé loin du centre (un axe mal attribué) ?
    this.gpBoutons = {};                // par manette branchée : nombre de boutons enfoncés à la lecture précédente
    this.out = { lean: 0, roll: 0, sheet: 0, crouch: 0, wingFA: 0, wingLat: 0, wingUp: null, flip: false, feet: false, action: false, lt: null, rt: null, mg: null, md: null, grip: null, camX: 0, camY: 0 };
    this.pressed = {};
    this.raw = { axes: [], buttons: [] };
    this.enabled = true;
    try { this.liens = JSON.parse(root.localStorage.getItem(CLE_LIENS) || '{}') || {}; } catch (err) { this.liens = {}; }

    function ecoute(quoi, f) { target.addEventListener(quoi, f); self.ecoutes.push([target, quoi, f]); }
    if (source && source.pad !== undefined) { this.device = 'gamepad'; this.gpIndex = source.pad; return; }
    ecoute('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') {
        if (e.code !== 'Escape') return;
      }
      if (GAME_KEYS[e.code]) e.preventDefault();
      if (!self.keys[e.code]) self.keyEdges[e.code] = true;
      self.keys[e.code] = true;
      self.device = 'keyboard';
    });
    ecoute('keyup', function (e) { self.keys[e.code] = false; });
    ecoute('blur', function () { self.keys = {}; });
    if (source) return;
    // (une manette qui se branche ne prend la main que s'il n'y en avait pas : voir manette())
    ecoute('gamepadconnected', function (e) { if (self.gpIndex < 0) self.gpIndex = e.gamepad.index; });
    ecoute('gamepaddisconnected', function (e) { if (self.gpIndex === e.gamepad.index) self.gpIndex = -1; });
  }

  // n'écoute plus la page (un joueur du mode Versus qui s'en va)
  FoilInput.prototype.fermer = function () { this.ecoutes.forEach(function (e) { e[0].removeEventListener(e[1], e[2]); }); this.ecoutes = []; };

  // Les manettes que le navigateur annonce (tableau, avec des trous)
  FoilInput.prototype.manettes = function () {
    // Dans un cadre <iframe> sans l'autorisation « gamepad », getGamepads() lève une erreur : on joue alors sans manette.
    var pads = [];
    if (!this.gpDenied && typeof navigator !== 'undefined' && navigator.getGamepads) {
      try { pads = navigator.getGamepads() || []; } catch (err) { this.gpDenied = true; pads = []; }
    }
    return pads;
  };
  // La manette qui commande (objet Gamepad du navigateur), ou null. S'il y en a plusieurs (une deuxième manette, un
  // volant, une manette virtuelle, un périphérique que le système prend pour une manette), c'est la dernière sur
  // laquelle on a enfoncé un bouton : une manette qui se contente d'apparaître, ou dont un bouton reste collé, ne
  // prend pas la main à celle qui joue.
  FoilInput.prototype.manette = function () {
    if (this.source && this.source.clavier) return null;
    var pads = this.manettes(), gp = null, i, j, n, b, avant;
    if (this.source) { gp = pads[this.source.pad]; return gp && gp.connected ? gp : null; }
    for (i = 0; i < pads.length; i++) {
      if (!pads[i] || !pads[i].connected) { delete this.gpBoutons[i]; continue; }
      b = pads[i].buttons || []; n = 0;
      for (j = 0; j < b.length; j++) if (b[j] && (typeof b[j] === 'object' ? (b[j].pressed || b[j].value > 0.5) : b[j] > 0.5)) n++;
      avant = this.gpBoutons[i]; this.gpBoutons[i] = n;
      if (avant !== undefined && n > avant && i !== this.gpIndex) this.gpIndex = i;      // un bouton vient d'y être enfoncé
    }
    if (this.gpIndex >= 0 && pads[this.gpIndex] && pads[this.gpIndex].connected) gp = pads[this.gpIndex];
    if (!gp) for (i = 0; i < pads.length; i++) if (pads[i] && pads[i].connected) { gp = pads[i]; this.gpIndex = i; break; }
    return gp;
  };

  // Lecture d'une manette : renvoie un objet normalisé { lx, ly, rx, ry, lt, rt, btn, pad } ou null
  FoilInput.prototype.readPad = function (dt) {
    var gp = this.manette(), i;
    if (!gp) { this.gpName = ''; this.gpProfil = ''; return null; }
    this.gpName = gp.id || 'Manette'; this.gpMapping = gp.mapping || 'non standard';
    var ax = gp.axes, b = gp.buttons, n = { lx: 0, ly: 0, rx: 0, ry: 0, lt: 0, rt: 0, btn: {} };
    function bv(k) { return b[k] ? (typeof b[k] === 'object' ? b[k].value : b[k]) : 0; }
    function bp(k) { return b[k] ? (typeof b[k] === 'object' ? (b[k].pressed || b[k].value > 0.5) : b[k] > 0.5) : false; }
    this.raw.axes = Array.prototype.slice.call(ax);
    this.raw.buttons = []; for (i = 0; i < b.length; i++) this.raw.buttons.push(Math.round(bv(i) * 100) / 100);
    var cle = gp.index + '|' + this.gpName;
    var st = this.etats[cle];
    if (!st) { st = this.etats[cle] = { vu: {}, conv: {}, z: {}, droit23: false, vivant23: false, vivant45: false, hid: false, hidb: false, gachB: false, parleB6: false, parleB7: false, prem6: 0, prem7: 0, tMi: 0, tNul: 0, difPrec: null, difMin: 0, difMax: 0, suitN: 0, prec67: null, tFixe: 0, tSur: 0, surB: false, t45: 0, t67: 0, sorti45: false, parle4: false, parle5: false, c45: 0, analog: { lt: false, rt: false }, sauts: { lt: 0, rt: 0 }, prec: { lt: 0, rt: 0 }, lisse: { lt: 0, rt: 0 } }; this.vus = { g: false, d: false }; }
    // Huit axes et une disposition « standard » : Firefox sous Linux (les axes que la manette a en plus des deux sticks
    // sont ajoutés à la suite, dans l'ordre du noyau, et un axe qui n'a encore rien envoyé vaut 0). Deux familles :
    //  - la manette a les axes RX et RY : son stick droit est sur les axes 2 et 3, ses gâchettes sur les axes 4 et 5 ou,
    //    dans un Firefox récent, sur les boutons 6 et 7, analogiques (au repos à 0) ;
    //  - elle ne les a pas (manette Xbox en Bluetooth avec le pilote du noyau : stick droit sur Z et RZ, gâchettes sur
    //    GAS et BRAKE) : ses gâchettes sont sur les axes 6 (RT) et 7 (LT), son stick droit sur les axes 4 et 5 ou, dans
    //    un Firefox récent, sur les boutons 6 et 7 (voir « evdev-hid-b » plus haut), les axes 4 et 5 restant muets.
    // Ce qui tranche, par ordre de force :
    //  - les axes 2 ou 3 ont bougé : ils existent, c'est le stick droit (un axe absent reste à 0 pour toujours) ;
    //  - les boutons 6 et 7 sont à mi-course pendant que les axes 6 et 7 sont à −1 : un stick au repos et deux gâchettes
    //    au repos ; aucune manette de la première famille ne donne cela. Le stick droit est sur ces boutons, pour de bon ;
    //  - les boutons 6 et 7, dont l'un au moins a parlé, reposent ensemble à 0 une demi-seconde (un stick ne tient pas
    //    dans un coin, et quand on le pousse ses deux axes parlent), ou l'axe 7 suit leur différence sur plus d'un tiers
    //    de sa course (un axe « RT − LT ») : deux gâchettes, première famille ; sauf si ces boutons, ensuite, reposent
    //    sans bouger à mi-course une seconde entière : c'était bien un stick ;
    //  - axes 2 à 5 muets, et : la toute première valeur de chacun des boutons 6 et 7 est proche de 0,5 (un stick
    //    quitte son centre ; une gâchette part de 0) ; ou ils sont ensemble à mi-course (entre 0,44 et 0,56) un dixième
    //    de seconde (un stick au repos : deux doigts ne tiennent pas deux gâchettes si près de leur milieu) ; ou ils
    //    s'animent alors que les gâchettes sont déjà reconnues sur les axes 6 et 7 : le stick droit est sur ces boutons ;
    //  - les axes 6 et 7 reposent ensemble à −1 un quart de seconde : deux gâchettes au repos, seconde famille ;
    //  - tant que rien n'est décidé : un axe 6 ou 7 à une valeur intermédiaire (une gâchette qu'on enfonce), ou les axes
    //    4 et 5 qui, ayant tous deux parlé et s'étant écartés, reviennent se poser ensemble près de zéro (un stick
    //    revient au centre), donnent la seconde famille ; les axes 4 et 5 ensemble à −1 une seconde entière (deux
    //    gâchettes au repos ; un stick ne tient pas dans un coin si longtemps) donnent la première.
    // Version 4.6 : une gâchette tenue à mi-course pendant que l'autre n'avait encore rien envoyé (elle vaut 0) passait
    // pour « un stick revenu au centre » et verrouillait la mauvaise lecture ; et aucune décision ne se corrigeait.
    // Version 4.7 : le stick droit donné par les boutons 6 et 7 n'était pas lu du tout.
    // Version 7.1 : avec LT tenue vers le quart de sa course, le stick droit à fond vers la droite passait pour deux
    // gâchettes, pour de bon : l'axe 7 (LT) valait alors la différence des deux boutons, et le tremblement du pouce
    // suffisait à faire croire qu'il la suivait. Le jeu lisait ensuite le stick droit comme les deux mains, et la
    // caméra ne répondait plus. Il faut maintenant que l'axe l'accompagne sur une vraie course, et l'erreur se corrige.
    if ((ax[2] || 0) !== 0 || (ax[3] || 0) !== 0) st.vivant23 = true;      // (noté pour toute manette : le diagnostic le dit)
    if (ax.length >= 8) {
      var dts = dt || 0.016, a4 = ax[4] || 0, a5 = ax[5] || 0, a6 = ax[6] || 0, a7 = ax[7] || 0, b6 = bv(6) || 0, b7 = bv(7) || 0;
      if (a4 !== 0 || a5 !== 0) st.vivant45 = true;
      if (b6 !== 0 && !st.parleB6) { st.parleB6 = true; st.prem6 = b6; }
      if (b7 !== 0 && !st.parleB7) { st.parleB7 = true; st.prem7 = b7; }
      st.t45 = (a4 <= -0.98 && a5 <= -0.98) ? st.t45 + dts : 0;
      st.t67 = (a6 <= -0.98 && a7 <= -0.98) ? st.t67 + dts : 0;
      if (a4 !== 0) st.parle4 = true;
      if (a5 !== 0) st.parle5 = true;
      if (Math.abs(a4) > 0.5 || Math.abs(a5) > 0.5) st.sorti45 = true;
      st.c45 = (st.sorti45 && st.parle4 && st.parle5 && Math.abs(a4) < 0.25 && Math.abs(a5) < 0.25) ? st.c45 + dts : 0;
      // les boutons 6 et 7 : deux gâchettes (elles reposent à 0) ou un stick (il repose à mi-course) ?
      var unB = st.parleB6 || st.parleB7, deuxB = st.parleB6 && st.parleB7, muets = !st.vivant23 && !st.vivant45,
          suit7 = unB && Math.abs(a7 - (b7 - b6)) < 0.06;
      st.tMi = (muets && deuxB && b6 > 0.44 && b6 < 0.56 && b7 > 0.44 && b7 < 0.56) ? st.tMi + dts : 0;
      st.tNul = (unB && b6 < 0.02 && b7 < 0.02) ? st.tNul + dts : 0;
      // (l'axe 7 suit la différence des deux boutons : on ne le croit que s'il l'accompagne, sans la quitter ni sauter, sur
      // plus d'un tiers de sa course. Une gâchette tenue et un stick poussé peuvent tomber sur la même valeur, pas y rester
      // ensemble pendant qu'elle change)
      var dif = b7 - b6;
      if (!suit7 || st.difPrec === null || Math.abs(dif - st.difPrec) > 0.34) { st.suitN = 0; st.difMin = dif; st.difMax = dif; }
      else { st.suitN++; st.difMin = Math.min(st.difMin, dif); st.difMax = Math.max(st.difMax, dif); }
      st.difPrec = dif;
      // un stick au repos et deux gâchettes au repos : la seconde famille, à coup sûr
      st.tSur = (muets && deuxB && b6 > 0.4 && b6 < 0.6 && b7 > 0.4 && b7 < 0.6 && a6 <= -0.98 && a7 <= -0.98) ? st.tSur + dts : 0;
      if (st.tSur > 0.1) st.surB = true;
      if (!st.hidb && st.suitN >= 3 && st.difMax - st.difMin > 0.35 || st.tNul > (st.hidb ? 1.2 : (deuxB ? 0.5 : 0.3))) st.gachB = true;
      // deux doigts ne tiennent pas deux gâchettes près de leur milieu une seconde sans bouger du tout : c'est un stick
      st.tFixe = (st.prec67 && b6 === st.prec67[0] && b7 === st.prec67[1] && muets && deuxB && b6 > 0.46 && b6 < 0.54 && b7 > 0.46 && b7 < 0.54) ? st.tFixe + dts : 0;
      st.prec67 = [b6, b7];
      if (st.surB || st.tFixe > 1) st.gachB = false;
      var fin6 = Math.abs(a6) > 0.04 && Math.abs(a6) < 0.96, fin7 = Math.abs(a7) > 0.04 && Math.abs(a7) < 0.96 && !suit7;
      if (st.vivant23 || st.gachB) { st.droit23 = true; st.hid = false; st.hidb = false; }
      else {
        if (st.vivant45) st.hidb = false;
        else if (st.surB || st.tFixe > 1 || st.tMi > 0.1 || (st.hid && unB) || (deuxB && st.prem6 > 0.3 && st.prem6 < 0.7 && st.prem7 > 0.3 && st.prem7 < 0.7)) st.hidb = true;
        if (st.t67 > 0.25 || st.hidb) { st.hid = true; st.droit23 = false; }
        else if (!st.droit23 && !st.hid) {
          if (fin6 || fin7 || st.c45 > 0.4) st.hid = true;
          else if (st.t45 > 1.0) st.droit23 = true;
        }
      }
    }
    var p = profilDe(gp, st), appris = this.liens[this.gpName];
    this.gpProfil = appris ? 'appris' : p.nom;
    if (this.reg) {                                        // réglage à la main en cours : la manette ne commande rien d'autre
      this.reglagePas(gp, dt || 0.016);
      n.pad = gp; n.btn = { a: false, b: false, x: false, y: false, lb: false, rb: false, back: false, start: false, ls: false, rs: false, up: false, down: false, left: false, right: false };
      return n;
    }
    n.lx = ax[p.lx] || 0; n.ly = ax[p.ly] || 0;
    // (le stick droit donné par deux boutons : 0 à 1, le centre à 0,5 ; un bouton qui n'a encore rien envoyé vaut 0,
    // ce qui se lirait « à fond à gauche » : on attend sa première valeur. Un réglage à la main, qui ne connaît que
    // des axes, ne s'applique pas à cette lecture.)
    var parB = p.rxb !== undefined;
    if (parB) { n.rx = st.parleB6 ? clamp(2 * bv(p.rxb) - 1, -1, 1) : 0; n.ry = st.parleB7 ? clamp(2 * bv(p.ryb) - 1, -1, 1) : 0; }
    else {
      if (appris && appris.rx) n.rx = (ax[appris.rx.a] || 0) * appris.rx.s; else n.rx = ax[p.rx] || 0;
      if (appris && appris.ry) n.ry = (ax[appris.ry.a] || 0) * appris.ry.s; else n.ry = ax[p.ry] || 0;
    }
    n.rsBoutons = parB;                                    // (l'essai du menu le dit : ces deux boutons paraissent « enfoncés »)
    // huit axes, rien de décidé encore, et les axes 4 et 5 ensemble à −1 : des gâchettes au repos, presque sûrement.
    // Le temps d'en être sûr (un quart de seconde), on ne les lit pas comme un stick droit poussé dans un coin.
    var enAttente = p.nom === 'evdev-hid' && !st.hid && st.t45 > 0 && !(appris && appris.rx) && !(appris && appris.ry);
    if (enAttente) { n.rx = 0; n.ry = 0; }
    // Le stick droit commande la caméra (depuis la version 4.6 ; en 4.5 il portait le poids du rider) : on ne s'y fie
    // qu'après l'avoir vu au repos, près du centre, un quart de seconde. Un axe mal attribué (une gâchette au repos à
    // −1, lue comme un stick) ne fait alors pas tourner la caméra sans fin : il reste sans effet, et l'essai du menu
    // le montre.
    st.rsT = (!enAttente && Math.abs(n.rx) < 0.3 && Math.abs(n.ry) < 0.3) ? (st.rsT || 0) + (dt || 0.016) : 0;
    if (st.rsT > 0.25) st.rsOk = true;
    n.rsFiable = !!st.rsOk; this.rsFiable = n.rsFiable;
    // ... et on ne le signale au joueur que s'il reste figé loin du centre deux secondes : un axe mal attribué ne bouge
    // pas, alors qu'un stick que le joueur tenait déjà poussé à l'arrivée de la manette bouge, puis revient au centre
    if (st.rsOk || !st.rsRef || Math.abs(n.rx - st.rsRef[0]) > 0.05 || Math.abs(n.ry - st.rsRef[1]) > 0.05) { st.rsRef = [n.rx, n.ry]; st.rsImm = 0; }
    else st.rsImm = (st.rsImm || 0) + (dt || 0.016);
    n.rsFige = !st.rsOk && !enAttente && st.rsImm > 2; this.rsFige = n.rsFige;
    var lt = lireGachette((appris && appris.lt) || p.lt, ax, bv, st), rt = lireGachette((appris && appris.rt) || p.rt, ax, bv, st);
    n.lt = doser(st, 'lt', lt, dt || 0.016); n.rt = doser(st, 'rt', rt, dt || 0.016);
    n.ltBrut = lt; n.rtBrut = rt;                          // l'appui tel qu'il est lu, sans la rampe des gâchettes tout ou rien
    var B = p.btn;
    n.btn = { a: bp(B.a), b: bp(B.b), x: bp(B.x), y: bp(B.y), lb: bp(B.lb), rb: bp(B.rb), back: bp(B.back), start: bp(B.start), ls: bp(B.ls), rs: bp(B.rs),
              up: false, down: false, left: false, right: false };
    // (une croix lue sur deux axes ne compte pas si le joueur a montré que ces axes sont son stick droit ou ses gâchettes)
    var croix = p.croix, q;
    if (croix && appris) for (q in appris) if (appris[q].a !== undefined && p.croix.indexOf(appris[q].a) >= 0) croix = null;
    if (croix) { var dx = ax[croix[0]] || 0, dy = ax[croix[1]] || 0; n.btn.up = dy < -0.5; n.btn.down = dy > 0.5; n.btn.left = dx < -0.5; n.btn.right = dx > 0.5; }
    else if (B.up !== undefined) { n.btn.up = bp(B.up); n.btn.down = bp(B.down); n.btn.left = bp(B.left); n.btn.right = bp(B.right); }
    // les axes que cette lecture utilise : l'essai du menu signale un axe qui bouge sans être lu
    var lus = [p.lx, p.ly], srcL = (appris && appris.lt) || p.lt, srcR = (appris && appris.rt) || p.rt;
    if (!parB) lus.push(appris && appris.rx ? appris.rx.a : p.rx, appris && appris.ry ? appris.ry.a : p.ry);
    if (srcL.a !== undefined) lus.push(srcL.a); if (srcR.a !== undefined) lus.push(srcR.a);
    if (croix) lus.push(croix[0], croix[1]);
    n.axesLus = lus;
    if (Math.abs(n.lx) > 0.5 || Math.abs(n.ly) > 0.5) this.vus.g = true;
    if (Math.abs(n.rx) > 0.5 || Math.abs(n.ry) > 0.5) this.vus.d = true;
    n.pad = gp;
    return n;
  };

  // ------------------------------------------------------------------
  // Réglage à la main : le joueur montre LT, RT et son stick droit
  // ------------------------------------------------------------------
  // Pour chaque étape : on attend que tout soit relâché, puis l'entrée qui s'écarte le plus de son repos (ni le stick
  // gauche, ni une entrée déjà attribuée) est retenue quand elle est tenue à fond ; au relâchement, on note sa valeur de
  // repos. Un axe de gâchette que le navigateur donne à 0 avant son premier mouvement est ainsi appris correctement.
  // quoi : 'tout' (LT, RT puis le stick droit), 'stick' (le stick droit seul) ou 'gachettes' (LT et RT seules) ;
  // ce qui n'est pas montré garde sa lecture (automatique, ou un réglage précédent)
  FoilInput.prototype.reglageDebut = function (quoi) {
    if (!this.manette()) return false;
    this.reg = { i: 0, etapes: etapesDe(quoi), phase: 'calme', t: 0, stable: 0, prec: null, base: null, cand: null, vPrec: 0, tenue: 0, plein: 0, liens: {}, pris: {}, fini: false, erreur: '' };
    return true;
  };
  FoilInput.prototype.reglageFin = function () { this.reg = null; };
  // état du réglage, pour l'affichage : null, ou { etape, total, phase, texte, fini, erreur }
  FoilInput.prototype.reglageEtat = function () {
    var R = this.reg; if (!R) return null;
    var E = R.etapes, e = E[Math.min(R.i, E.length - 1)];
    return { etape: Math.min(R.i + 1, E.length), total: E.length, phase: R.phase, fini: R.fini, erreur: R.erreur,
             texte: R.fini ? 'Réglage enregistré pour cette manette.' : (R.erreur || (R.phase === 'calme' ? 'Relâche tout : ne touche à rien un instant.' : (R.phase === 'appui' ? e.appui : e.relache))) };
  };
  FoilInput.prototype.sauverLiens = function () {
    try { root.localStorage.setItem(CLE_LIENS, JSON.stringify(this.liens)); } catch (err) { /* stockage indisponible */ }
  };
  // oublie le réglage à la main de la manette branchée : retour à la lecture automatique
  FoilInput.prototype.oublierReglage = function () {
    if (this.gpName && this.liens[this.gpName]) { delete this.liens[this.gpName]; this.sauverLiens(); }
  };
  FoilInput.prototype.reglagePas = function (gp, dt) {
    var R = this.reg, ax = gp.axes, b = gp.buttons, nA = ax.length, cur = [], i, v, E = R.etapes, e = E[R.i];
    if (R.fini || R.erreur) return;
    // Firefox récent, manette en Bluetooth : le stick droit arrive par les boutons 6 et 7, à mi-course au repos. Ils ne
    // comptent ni comme des boutons enfoncés, ni comme des gâchettes à retenir ; et il n'y a pas de stick droit à montrer.
    var stR = this.etats[gp.index + '|' + (gp.id || 'Manette')], stickB = !!(stR && stR.hidb && !stR.droit23);
    if (stickB && e.genre === 'stick') {
      if (R.liens.lt === undefined && R.liens.rt === undefined) { R.erreur = 'Ici, le stick droit arrive par les boutons 6 et 7 et le jeu le lit de lui-même : il n\'y a rien à régler.'; return; }
      var nomB = gp.id || 'Manette', ancB = this.liens[nomB] || {}, qB;
      for (qB in ancB) if (R.liens[qB] === undefined && qB !== 'rx' && qB !== 'ry') R.liens[qB] = ancB[qB];
      R.fini = true; this.liens[nomB] = R.liens; this.sauverLiens(); this.etats = {};
      return;
    }
    if (stickB) { R.pris[nA + 6] = true; R.pris[nA + 7] = true; }
    for (i = 0; i < nA; i++) cur.push(ax[i] || 0);
    for (i = 0; i < b.length; i++) cur.push(b[i] ? (typeof b[i] === 'object' ? b[i].value : b[i]) : 0);
    var bouge = 0;
    if (R.prec && R.prec.length === cur.length) for (i = 0; i < cur.length; i++) bouge = Math.max(bouge, Math.abs(cur[i] - R.prec[i]));
    R.prec = cur; R.stable = bouge < 0.05 ? R.stable + dt : 0; R.t += dt;
    // la commande retenue : depuis combien de temps elle ne bouge plus
    if (R.cand !== null) { v = cur[R.cand]; R.tenue = Math.abs(v - R.vPrec) < 0.02 ? R.tenue + dt : 0; R.vPrec = v; }
    if (R.phase === 'calme') {
      var tenu = false;
      for (i = nA; i < cur.length; i++) if (cur[i] > 0.3 && !R.pris[i]) tenu = true;
      if (!tenu && R.stable > 0.4) { R.base = cur.slice(); R.phase = 'appui'; R.t = 0; R.cand = null; }
      else if (R.t > 10) R.erreur = 'Un bouton reste enfoncé ou un stick bouge sans arrêt : le réglage est abandonné.';
      return;
    }
    if (R.phase === 'appui') {
      if (R.cand === null) {
        var best = -1, dmax = 0.55;
        for (i = 2; i < cur.length; i++) {
          if (R.pris[i] || (e.genre === 'stick' && i >= nA)) continue;      // un stick n'est pas un bouton
          v = i < nA ? Math.abs(cur[i] - R.base[i]) : cur[i] - R.base[i];
          if (v > dmax) { dmax = v; best = i; }
        }
        if (best >= 0) { R.cand = best; R.vPrec = cur[best]; R.tenue = 0; }
      } else {
        v = cur[R.cand];
        if (Math.abs(v - R.base[R.cand]) > 0.55) { if (R.tenue > 0.35) { R.plein = v; R.phase = 'relache'; R.t = 0; R.tenue = 0; } }
        else if (R.tenue > 0.6) R.cand = null;                               // revenue au repos sans avoir été tenue : on recommence
      }
      if (R.t > 25) R.erreur = 'Rien n\'a bougé : le réglage est abandonné.';
      return;
    }
    // relâchement : la valeur de repos est celle où l'entrée s'arrête, loin de sa valeur à fond
    v = cur[R.cand];
    if (Math.abs(v - R.plein) > 0.5 && R.tenue > 0.3) {
      var r2 = function (x) { return Math.round(x * 100) / 100; };
      if (R.cand >= nA) R.liens[e.cle] = { b: R.cand - nA };
      else if (e.genre === 'gachette') R.liens[e.cle] = { a: R.cand, r: r2(v), f: r2(R.plein) };
      else R.liens[e.cle] = { a: R.cand, s: R.plein > v ? 1 : -1 };
      R.pris[R.cand] = true; R.cand = null; R.i++;
      if (R.i >= E.length) {
        var nom = gp.id || 'Manette', anciens = this.liens[nom] || {}, q;
        for (q in anciens) if (R.liens[q] === undefined) R.liens[q] = anciens[q];     // ce qui avait déjà été montré reste
        R.fini = true; this.liens[nom] = R.liens; this.sauverLiens();
        this.etats = {};                                                     // on repart d'observations neuves
      } else { R.phase = 'calme'; R.t = 0; R.stable = 0; }
    } else if (R.t > 25) R.erreur = 'La commande n\'est pas revenue au repos : le réglage est abandonné.';
  };

  function stick(x, y, dz) {
    var m = Math.sqrt(x * x + y * y);
    if (m < dz) return [0, 0];
    var k = Math.min(1, (m - dz) / (1 - dz)) / m;
    return [x * k, y * k];
  }
  function gachette(v) { return clamp((v - 0.04) / 0.92, 0, 1); }
  // un seul axe d'un stick, avec sa zone morte (le poids et la carre, chacun sur son axe du stick gauche)
  function axe(v, dz) { var a = Math.abs(v || 0); return a < dz ? 0 : (v < 0 ? -1 : 1) * Math.min(1, (a - dz) / (1 - dz)); }

  // opts.cote : côté de la wing, +1 à tribord (la main arrière est la droite), −1 à bâbord, entre les deux pendant un
  //             changement de mains (défaut : +1).
  // opts.genoux : 1 à genoux, 0 debout (défaut). À genoux, fermer la wing ne la baisse pas : son bout traînerait dans l'eau.
  // opts.leanPersistent : au clavier, W/S règlent une assiette mémorisée (modes sans maintien de hauteur)
  // opts.rollPersistent : au clavier, A/D règlent une carre mémorisée (en vol, quand c'est la carre qui tient le cap) ;
  //                       elle revient plus vite vers le centre qu'elle ne s'en éloigne. Z recentre l'assiette et la carre.
  FoilInput.prototype.poll = function (dt, opts) {
    opts = opts || {};
    var k = this.keys, kb = this.kb, o = this.out, pr = {}, e = this.keyEdges, name;
    var pad = this.readPad(dt), cam = [0, 0];

    // ----- fronts montants clavier
    if (e.KeyF) pr.flip = true;
    if (e.KeyG) pr.feet = true;
    if (e.KeyR || e.Backspace) pr.reset = true;
    if (e.KeyC) pr.camera = true;
    if (e.KeyH) pr.help = true;
    if (e.KeyP || e.Escape) pr.pause = true;
    if (e.KeyM) pr.mute = true;
    if (e.KeyI) pr.diag = true;
    if (e.KeyT) pr.carte = true;                           // la carte : tout le plan d'eau, de près, masquée
    if (e.KeyU) pr.flag = true;                            // la wing à une main, en drapeau ; encore : la reprendre
    if (e.Enter || e.Space) pr.accept = true;
    if (e.Enter) pr.action = true;
    if (e.ArrowUp) pr.menuUp = true; if (e.ArrowDown) pr.menuDown = true;
    if (e.ArrowLeft) pr.menuLeft = true; if (e.ArrowRight) pr.menuRight = true;
    if (e.KeyV) pr.windUp = true;
    if (e.KeyQ) pr.tabPrev = true; if (e.KeyE) pr.tabNext = true;
    this.keyEdges = {};

    // ----- clavier → commandes analogiques lissées
    var kl = (k.KeyW ? 1 : 0) - (k.KeyS ? 1 : 0);
    if (opts.leanPersistent) {
      kb.leanTrim = clamp(kb.leanTrim + kl * 0.55 * dt, -1, 1);
      if (k.KeyZ) kb.leanTrim = approach(kb.leanTrim, 0, 3, 3, dt);
      kb.lean = kb.leanTrim;
    } else {
      kb.leanTrim = 0;
      kb.lean = approach(kb.lean, kl, 4.0, 6.0, dt);
    }
    var kr = (k.KeyD ? 1 : 0) - (k.KeyA ? 1 : 0);
    if (opts.rollPersistent) {
      if (kr) kb.rollTrim = clamp(kb.rollTrim + kr * (kb.rollTrim * kr < 0 ? 2.4 : 0.6) * dt, -1, 1);
      if (k.KeyZ) kb.rollTrim = approach(kb.rollTrim, 0, 3, 3, dt);
      kb.roll = kb.rollTrim;
    } else {
      kb.rollTrim = 0;
      kb.roll = approach(kb.roll, kr, 2.8, 5.0, dt);
    }
    kb.sheetBase = clamp(kb.sheetBase + ((k.KeyE ? 1 : 0) - (k.KeyQ ? 1 : 0)) * 0.75 * dt, 0, 1);
    if (k.KeyX) kb.sheetBase = 0;
    kb.pump = approach(kb.pump, k.Space ? 1 : 0, 9, 9, dt);
    kb.crouch = approach(kb.crouch, (k.ShiftLeft || k.ShiftRight) ? 1 : 0, 10, 10, dt);
    kb.fa = approach(kb.fa, (k.ArrowUp ? 1 : 0) - (k.ArrowDown ? 1 : 0), 2.5, 4, dt);
    kb.lat = approach(kb.lat, (k.ArrowRight ? 1 : 0) - (k.ArrowLeft ? 1 : 0), 2.5, 4, dt);

    // ----- manette
    var g = null, M = this.mains;
    if (pad) {
      var L = stick(pad.lx, pad.ly, 0.14), R = stick(pad.rx, pad.ry, 0.18), bt = pad.btn;
      // Toute la planche au stick gauche. Son axe vertical porte le poids (vers le haut : sur le pied avant, le foil
      // descend ; vers le bas : sur le pied arrière, il monte), sans rien qui dépende de la position ; son axe
      // horizontal, la carre. Chaque axe a sa propre zone morte (18 % et 14 % de la course) et aucun ne dépend de
      // l'autre. Les jambes fléchissent quand on enfonce LB ou RB, et poussent quand on le relâche.
      this.jambes = approach(this.jambes, (bt.lb || bt.rb) ? 1 : 0, 10, 10, dt);
      var pompe = this.jambes, d = -axe(pad.ly, 0.18), carre = expo(axe(pad.lx, 0.14), 1.5), lt = gachette(pad.lt), rt = gachette(pad.rt);
      // Les mains aux gâchettes (voir en tête) : la force de chacune suit la sienne, vite quand elle tire, plus lentement
      // quand elle se détend ; la main arrière est celle du côté de la queue : la droite quand la wing est à tribord
      // (opts.cote = +1), la gauche à bâbord. (Des gâchettes tout ou rien donnent des mains tout ou rien : leur appui est
      // pris tel qu'il est lu, sans la rampe de doser, qui étoufferait les coups de pompe.)
      var cibG = gachette(pad.ltBrut === undefined ? pad.lt : pad.ltBrut), cibD = gachette(pad.rtBrut === undefined ? pad.rt : pad.rtBrut);
      M.g += (cibG - M.g) * (1 - Math.exp(-dt / (cibG > M.g ? TAU_TIRE : TAU_LACHE)));
      M.d += (cibD - M.d) * (1 - Math.exp(-dt / (cibD > M.d ? TAU_TIRE : TAU_LACHE)));
      var cote = clamp(opts.cote === undefined ? 1 : opts.cote, -1, 1);
      var arr = 0.5 * ((1 + cote) * M.d + (1 - cote) * M.g), av = 0.5 * ((1 - cote) * M.d + (1 + cote) * M.g);
      // quatre tenues, fondues entre elles : aucune main, main arrière seule, les deux, main avant seule.
      // Jambes fléchies, les deux mains qui tirent ne retiennent plus la wing à mi-ouverture : elles la ramènent à fond,
      // comme la main arrière seule. C'est le coup de pompe, et l'on peut donc pomper en serrant tout et en relâchant
      // tout, sans se demander quelle main est derrière.
      var k0 = (1 - av) * (1 - arr), kArr = arr * (1 - av) + pompe * av * arr, kDeux = (1 - pompe) * av * arr, kAv = av * (1 - arr);
      g = { lean: expo(clamp(d, -1, 1), 1.5), roll: carre, crouch: pompe, lt: lt, rt: rt, mg: M.g, md: M.d, grip: GRIP_MIN * (k0 + kAv) + kArr + GRIP_DEUX * kDeux,
            sheet: WING_MIN * k0 + WING_MAX * kArr + WING_C * kDeux,
            wingUp: UP_MIN * k0 + UP_ARR * (1 - clamp(opts.genoux || 0, 0, 1)) * kArr + UP_AV * kAv, wingFA: 0, wingLat: 0 };
      // Le stick droit est la caméra (vers la droite, vers le bas : positifs), dès qu'on peut s'y fier (voir readPad).
      // Un clic du stick la recentre.
      if (pad.rsFiable === true) cam = [expo(R[0], 1.5), expo(R[1], 1.5)];
      g.flip = bt.x; g.feet = bt.y; g.action = bt.a;
      var pb = this.gpPrev;
      for (name in bt) { if (bt[name] && !pb[name]) pr['gp_' + name] = true; }
      this.gpPrev = bt;
      if (pr.gp_x) pr.flip = true;
      if (pr.gp_y) pr.feet = true;
      if (pr.gp_b) { pr.reset = true; pr.back = true; }
      if (pr.gp_a) { pr.accept = true; pr.action = true; }
      if (pr.gp_start) pr.pause = true;
      if (pr.gp_back) pr.carte = true;                     // (jusqu'à la version 4.7, Back changeait de vue, comme la croix →)
      if (pr.gp_rs) pr.camReset = true;
      if (pr.gp_ls) pr.flag = true;                        // clic du stick gauche : la wing à une main
      if (pr.gp_lb) pr.tabPrev = true;
      if (pr.gp_rb) pr.tabNext = true;
      if (pr.gp_right) pr.camera = true;                   // la croix : changer de vue (→), l'aide (←)
      if (pr.gp_left) pr.help = true;
      if (pr.gp_up) { pr.menuUp = true; pr.windUp = true; }
      if (pr.gp_down) { pr.menuDown = true; pr.windDown = true; }
      if (pr.gp_left) pr.menuLeft = true;
      if (pr.gp_right) pr.menuRight = true;
      // stick gauche comme une croix : un front quand il dépasse 60 % de sa course, réarmé sous 35 %
      var sp = this.stickPrev, cx = Math.abs(pad.lx) > 0.6 ? (pad.lx > 0 ? 1 : -1) : (Math.abs(pad.lx) < 0.35 ? 0 : sp[0]),
          cy = Math.abs(pad.ly) > 0.6 ? (pad.ly > 0 ? 1 : -1) : (Math.abs(pad.ly) < 0.35 ? 0 : sp[1]);
      if (cx !== sp[0] && cx) pr[cx > 0 ? 'stickRight' : 'stickLeft'] = true;
      if (cy !== sp[1] && cy) pr[cy > 0 ? 'stickDown' : 'stickUp'] = true;
      this.stickPrev = [cx, cy];
      // (le stick droit ne compte que si l'on peut s'y fier : mal lu, il ne doit pas retenir la main au clavier)
      var active = Math.abs(L[0]) > 0.05 || Math.abs(L[1]) > 0.05 || (pad.rsFiable === true && (Math.abs(R[0]) > 0.05 || Math.abs(R[1]) > 0.05)) || pad.lt > 0.09 || pad.rt > 0.09;
      for (name in bt) if (bt[name]) active = true;
      if (active) this.device = 'gamepad';
    } else { M.g = 0; M.d = 0; this.jambes = 0; if (this.device === 'gamepad' && !(this.source && this.source.pad !== undefined)) this.device = 'keyboard'; }

    if (this.device === 'gamepad' && g) {
      o.lean = g.lean; o.roll = g.roll; o.sheet = g.sheet; o.crouch = g.crouch;
      o.wingFA = g.wingFA; o.wingLat = g.wingLat; o.wingUp = g.wingUp; o.flip = !!g.flip; o.feet = !!g.feet; o.action = !!g.action || !!k.Enter || !!pr.action;
      o.lt = g.lt; o.rt = g.rt; o.mg = g.mg; o.md = g.md; o.grip = g.grip; o.camX = cam[0]; o.camY = cam[1];
    } else {
      o.lt = null; o.rt = null; o.mg = null; o.md = null; o.grip = null; o.wingUp = null; o.camX = 0; o.camY = 0;
      o.lean = kb.lean; o.roll = kb.roll; o.sheet = clamp(kb.sheetBase + 0.45 * kb.pump, 0, 1); o.crouch = kb.crouch;
      o.wingFA = kb.fa; o.wingLat = kb.lat; o.flip = !!k.KeyF; o.feet = !!k.KeyG; o.action = !!k.Enter || !!pr.action;      // un appui plus bref qu'une image compte aussi
    }
    o.resetHeld = !!(k.KeyR || k.Backspace || (pad && pad.btn.b));
    this.pressed = pr;
    this.pad = pad;
    return o;
  };

  // ------------------------------------------------------------------
  // Un joueur sur l'eau : lire ses commandes, puis en faire les gestes du rider
  // ------------------------------------------------------------------
  // o : { net : le rider vient d'être posé, actif : il navigue }. Rend les commandes (voir poll).
  // La main arrière est celle du côté de la queue, donc la droite quand la wing est à tribord, la gauche quand elle est à bâbord. Ce rôle
  // suit les changements de mains en un tiers de seconde, en passant par zéro : la wing ne saute pas d'une commande à son contraire.
  FoilInput.prototype.naviguer = function (sim, dt, o) {
    this.horsVol = sim.tel.flying ? 0 : this.horsVol + dt;
    if (o.net || !o.actif) this.coteW = sim.sigma;
    else this.coteW = this.coteW < sim.sigma ? Math.min(sim.sigma, this.coteW + 6 * dt) : Math.max(sim.sigma, this.coteW - 6 * dt);
    // au clavier, la carre reste où on l'a mise quand c'est elle qui tient le cap (en vol, Réaliste et Expert) ; sur une vague, c'est le rider qui le
    // tient, et A/D choisissent sa ligne : relâchées, il y revient
    var surLaVague = sim.surfN > 0.6 && sim.assist.surfK > 0;
    return this.poll(dt, { leanPersistent: sim.assist.trimK === 0 && !!o.actif, rollPersistent: sim.assist.rollTrimK === 0 && !!o.actif && this.horsVol < 1.5 && !surLaVague,
                           cote: this.coteW, genoux: sim.tel.kn || 0 });
  };
  // Remplit ctl, ce que reçoit la simulation, à partir des commandes lues.
  FoilInput.prototype.gestes = function (sim, ctl) {
    var o = this.out, t = sim.tel, pad = this.device === 'gamepad', debout = t.posture === 'stand' && !sim.crashed;
    ctl.lean = o.lean; ctl.roll = o.roll; ctl.sheet = o.sheet; ctl.crouch = o.crouch; ctl.grip = o.grip;
    // La wing le long de la planche. À la manette, aucune commande ne la place : sur l'eau, où c'est elle qui fait tourner la planche, le rider
    // la déplace de lui-même quand le joueur demande à tourner au stick gauche (vers le nez pour abattre, vers la queue pour lofer) ; en vol,
    // elle reste au milieu et c'est la carre qui tourne.
    ctl.wingFA = o.wingFA + (pad ? 0.5 * o.roll * sim.sigma * (1 - (t.foil || 0)) : 0);
    // hauteur de la wing : à la manette, donnée par les mains (elle monte quand la main avant l'ouvre, descend un peu quand la main arrière la
    // ferme) ; au clavier, → = plus haute, ← = plus basse
    ctl.wingUp = (o.wingUp !== null && o.wingUp !== undefined) ? o.wingUp : o.wingLat;
    ctl.flip = o.flip; ctl.feet = o.feet;
    // La wing dans une main, « en drapeau » (touche U, clic du stick gauche) : un appui la lâche, un autre la reprend. On la reprend aussi en
    // tirant la main arrière : sa gâchette à la manette, la touche E au clavier.
    ctl.flag = this.uneMain(!!this.pressed.flag && debout, pad ? (this.coteW >= 0 ? o.md : o.mg) : (this.keys.KeyE ? 1 : 0), debout);
    // le bouton d'action ne compte qu'après avoir été relâché une fois (il a pu servir à lancer la partie)
    if (!o.action) this.actArme = true;
    ctl.action = this.actArme && o.action;
  };

  // Remet à zéro les réglages mémorisés du clavier (après une chute, un départ) : assiette, carre et bordé
  FoilInput.prototype.resetStates = function () {
    this.kb.leanTrim = 0; this.kb.lean = 0; this.kb.sheetBase = 0; this.kb.roll = 0; this.kb.rollTrim = 0; this.kb.pump = 0;
    this.flag = false; this.flagArme = false; this.actArme = false;
  };

  // La wing à une main, « en drapeau » : pour surfer une vague, le rider lâche la poignée arrière et tient la wing par
  // la poignée du bord d'attaque ; elle suit le vent et ne tire plus.
  //   appui    : la touche U ou le clic du stick gauche vient d'être pressé (un appui la lâche, le suivant la reprend) ;
  //   tire     : ce que tire la main arrière, de 0 à 1 (sa gâchette ; au clavier, la touche E) ;
  //   possible : le rider est debout sur sa planche (à genoux ou à l'eau, on tient la wing à deux mains).
  // On la reprend aussi en tirant la main arrière, comme on le ferait pour repartir : il faut l'avoir relâchée depuis
  // qu'on a lâché la wing, sans quoi la gâchette encore tenue au moment du clic la reprendrait aussitôt.
  // Renvoie vrai tant que la wing est tenue d'une main.
  FoilInput.prototype.uneMain = function (appui, tire, possible) {
    if (!possible) { this.flag = false; this.flagArme = false; return false; }
    if (appui) {
      this.flag = !this.flag; this.flagArme = false;
      if (this.flag) this.kb.sheetBase = 0;                // au clavier, le bordé mémorisé repart de zéro : on la reprendra ouverte
    } else if (this.flag) {
      if (tire < 0.2) this.flagArme = true;
      else if (this.flagArme && tire > 0.55) { this.flag = false; this.flagArme = false; }
    }
    return this.flag;
  };

  FoilInput.prototype.rumble = function (strong, weak, ms) {
    try {
      var p = this.pad && this.pad.pad;
      if (!p || this.device !== 'gamepad') return;
      if (p.vibrationActuator && p.vibrationActuator.playEffect) {
        p.vibrationActuator.playEffect('dual-rumble', { startDelay: 0, duration: ms || 120, strongMagnitude: clamp(strong, 0, 1), weakMagnitude: clamp(weak, 0, 1) });
      }
    } catch (err) { /* vibrations non disponibles */ }
  };

  // Ce que le navigateur donne de la manette et ce que le jeu en fait, en clair : un texte à copier pour signaler un souci.
  FoilInput.prototype.diagnostic = function () {
    var L = [], pads = this.manettes(), i, j, gp, n = 0, f = function (x) { return String(Math.round((x || 0) * 100) / 100); };
    L.push('Navigateur : ' + (typeof navigator !== 'undefined' && navigator.userAgent ? navigator.userAgent : 'inconnu'));
    for (i = 0; i < pads.length; i++) {
      gp = pads[i]; if (!gp) continue; n++;
      var bs = [], v;
      for (j = 0; j < gp.buttons.length; j++) { v = gp.buttons[j] ? (typeof gp.buttons[j] === 'object' ? gp.buttons[j].value : gp.buttons[j]) : 0; if (v > 0.02) bs.push(j + '=' + f(v)); }
      L.push('Manette ' + i + (i === this.gpIndex ? ' (celle qui commande)' : '') + ' : « ' + gp.id + ' » · disposition annoncée : ' + (gp.mapping || 'aucune') +
             ' · ' + gp.axes.length + ' axes, ' + gp.buttons.length + ' boutons' + (gp.connected ? '' : ' · débranchée'));
      L.push('  axes : ' + Array.prototype.map.call(gp.axes, f).join('  '));
      L.push('  boutons enfoncés : ' + (bs.length ? bs.join(', ') : 'aucun'));
      if (/remapper|forwarded|virtual|virtuel|antimicro|steam|uinput/i.test(gp.id || '')) L.push('  (son nom indique une manette virtuelle, créée par un autre logiciel : si ce logiciel garde une commande pour lui, le jeu ne la reçoit pas)');
    }
    if (!n) L.push(this.gpDenied ? 'Aucune manette : la page qui contient le jeu ne l\'autorise pas.' : 'Aucune manette vue par le navigateur (il faut appuyer sur un de ses boutons).');
    L.push('Lecture retenue : ' + (PROFILS[this.gpProfil] || this.gpProfil || 'aucune'));
    var st = this.etats[this.gpIndex + '|' + this.gpName], vus = [], q;
    if (st) {
      for (q in st.vu) vus.push(q);
      L.push('  indices : axes 2 et 3 ' + (st.vivant23 ? 'ont bougé' : (st.droit23 ? 'tenus pour le stick droit (pas encore vus bouger)' : 'jamais sortis de zéro')) + ' · axes 4 et 5 ' + (st.vivant45 ? 'ont bougé' : 'jamais sortis de zéro') + ' · gâchettes sur les axes 6 et 7 ' + (st.hid ? 'oui' : 'non') +
             ' · boutons 6 et 7 ' + (st.gachB ? 'deux gâchettes (elles reposent à 0)' : (st.hidb ? 'le stick droit (il repose à mi-course)' : ((st.parleB6 || st.parleB7) ? 'vus, pas encore tranchés' : 'jamais vus'))) +
             ' · gâchettes dosables : LT ' + (st.analog.lt ? 'oui' : 'non') + ', RT ' + (st.analog.rt ? 'oui' : 'non') + ' · axes de gâchette vus bouger : ' + (vus.length ? vus.join(', ') : 'aucun'));
    }
    if (this.gpName && this.liens[this.gpName]) L.push('Réglage à la main : ' + JSON.stringify(this.liens[this.gpName]));
    var p = this.pad;
    if (p) L.push('Ce que le jeu lit : LT ' + f(p.lt) + ' · RT ' + f(p.rt) + ' · LB ' + (p.btn.lb ? 'enfoncé' : 'relâché') + ' · RB ' + (p.btn.rb ? 'enfoncé' : 'relâché') +
                  ' · stick gauche ' + f(p.lx) + ' / ' + f(p.ly) + ' · stick droit ' + f(p.rx) + ' / ' + f(p.ry) +
                  ' (vu au repos au centre : ' + (p.rsFiable ? 'oui' : 'non') + ' ; figé loin du centre : ' + (p.rsFige ? 'oui' : 'non') + ' ; vu bouger : ' + (this.vus.d ? 'oui' : 'non') + ')');
    if (p && !this.vus.d) L.push('Stick droit : aucun mouvement vu depuis le chargement de la page. S\'il a été bougé et que les valeurs des axes ci-dessus n\'ont pas changé, le navigateur ne le transmet pas au jeu.');
    L.push('Appareil qui commande : ' + (this.device === 'gamepad' ? 'la manette' : 'le clavier'));
    return L.join('\n');
  };
  // une ligne de l'état de la manette, pour le journal de la partie (valeurs brutes des axes, boutons enfoncés)
  FoilInput.prototype.ligneBrute = function () {
    var r = this.raw, bb = [], i;
    for (i = 0; i < r.buttons.length; i++) if (r.buttons[i] > 0.05) bb.push(i);
    return (this.device === 'gamepad' ? 'manette' : 'clavier') + ' ' + (this.gpProfil || '-') + ' axes[' + r.axes.map(function (x) { return (Math.round(x * 10) / 10).toString(); }).join(' ') + '] boutons[' + bb.join(' ') + ']';
  };

  FoilInput.PROFILS = PROFILS;
  FoilInput.ETAPES = ETAPES;
  FoilInput.WING = { min: WING_MIN, centre: WING_C, max: WING_MAX, hautMin: UP_MIN, gripMin: GRIP_MIN, gripDeux: GRIP_DEUX };
  root.FoilInput = FoilInput;
})(typeof self !== 'undefined' ? self : this);
