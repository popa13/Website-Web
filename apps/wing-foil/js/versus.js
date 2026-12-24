/*
 * FoilVersus — le mode Versus : de deux à quatre joueurs sur le même écran, chacun sa manette (l'un d'eux peut prendre le clavier), et des
 * rivaux pour compléter. Le salon, le choix de l'épreuve, la course en écran partagé, les résultats. Le jeu en ligne est annoncé, pas encore fait.
 * ------------------------------------------------------------------
 * Les épreuves viennent de js/defis.js, leur déroulement de js/course.js, le dessin des vues de js/render.js (drawVues) et js/hud.js (compact).
 */
(function (root) {
  'use strict';
  var D = root.FoilDefis, C = root.FoilCourse, UI = root.FoilUI, F = root.FoilFormes, LIEUX = root.FoilLieux.LIEUX, MERS = root.FoilSpots.MERS, HUD = root.FoilHUD, esc = UI.esc, clamp = UI.clamp;
  var CLE = 'foilgame.v7.versus', PILOTAGE = ['assiste', 'realiste', 'expert'], NOMP = { assiste: 'Assisté', realiste: 'Réaliste', expert: 'Expert' };
  var KITS = { ecole: ['École', 0.1], polyvalent: ['Polyvalent', 0.4], rapide: ['Rapide', 0.9] }, FORCE = { facile: ['Faciles', 0.05], moyen: ['Moyens', 0.35], fort: ['Forts', 0.75] }, LIVREES = [0, 1, 2, 3], RIV = [4, 5, 6, 7];
  var MOTS = { course: ['Course', 'Tout le monde ensemble, le premier à l’arrivée gagne'], gp: ['Grand Prix', 'Trois manches, des points à chaque arrivée'], defi: ['Défi', 'La même épreuve pour tous, le meilleur résultat gagne'] };

  function creer(jeu) {
    var B = document.getElementById('versus'), nav = new UI.Nav(B), S = jeu.reglages, R = jeu.rendu, hud = jeu.hud, sim = jeu.sim, etat = 'ferme', sources = [], joueurs = [], course = null, vues = [], serie = null, pauseDe = null, avis = '', avisT = 0;
    var ch = lire();
    function lire() {
      var o = {}, d = { type: 'course', lieu: 'baie', epreuve: null, tours: 1, rivaux: 2, force: 'moyen', kit: 'polyvalent', ecran: 'auto' }, k; try { o = JSON.parse(localStorage.getItem(CLE) || '{}') || {}; } catch (e) { o = {}; }
      for (k in d) if (o[k] !== undefined) d[k] = o[k]; if (!MOTS[d.type]) d.type = 'course'; if (!D.ETAPES[d.lieu]) d.lieu = 'baie'; if (!KITS[d.kit]) d.kit = 'polyvalent'; if (!FORCE[d.force]) d.force = 'moyen'; d.rivaux = clamp(Math.round(d.rivaux) || 0, 0, 4); d.tours = clamp(Math.round(d.tours) || 1, 1, 3); return d;
    }
    function sauver() { try { localStorage.setItem(CLE, JSON.stringify(ch)); } catch (e) { /* ignoré */ } }
    function bouton(a, v, texte, cl) { return '<button type="button" class="nv ' + (cl || '') + '" data-a="' + a + '"' + (v !== undefined && v !== null ? ' data-v="' + v + '"' : '') + '>' + texte + '</button>'; }

    // ---------------- les commandes de chacun ----------------
    // une source par manette branchée, et le clavier ; chacune ne lit que la sienne
    function source(id) {
      var s = sources.filter(function (x) { return x.id === id; })[0];
      if (!s) { s = { id: id, input: new root.FoilInput(root, id === 'clavier' ? { clavier: true } : { pad: id }) }; sources.push(s); }
      return s;
    }
    function brancher() { source('clavier'); var p = jeu.input.manettes(), i; for (i = 0; i < p.length; i++) if (p[i] && p[i].connected) source(i); }
    function lireTous(dt) { brancher(); sources.forEach(function (s) { s.input.poll(dt, {}); }); }
    function fermerSources() { sources.forEach(function (s) { s.input.fermer(); }); sources = []; }
    function nomSource(id) { return id === 'clavier' ? 'Clavier' : 'Manette ' + (sources.filter(function (s) { return s.id !== 'clavier' && s.id <= id; }).length); }

    // ---------------- le salon ----------------
    function salon() {
      etat = 'salon'; course = null; serie = null; B.hidden = false; B.className = 'ui v-ecran'; UI.echelle(B); joueurs.forEach(function (j) { j.pret = false; }); jeu.preparer(); dessinerSalon();
    }
    function carteJoueur(k) {
      var j = joueurs[k], c = F.LIVREES[LIVREES[k]].css, w = '<svg class="v-wing" viewBox="0 0 120 62" aria-hidden="true"><path d="M4 56 Q60 -34 116 56 Q60 26 4 56 Z" fill="' + c + '"/><path d="M4 56 Q60 -34 116 56" fill="none" stroke="#0b2338" stroke-width="5" stroke-linecap="round"/><path d="M60 11v30M36 21l6 26M84 21l-6 26" stroke="rgba(255,255,255,0.45)" stroke-width="2"/></svg>';
      if (!j) return '<div class="v-place vide">' + w + '<b>Joueur ' + (k + 1) + '</b><p>' + (k === joueurs.length ? 'Appuie sur <kbd>A</kbd> à la manette, ou sur <kbd>Entrée</kbd> au clavier' : 'Place libre') + '</p></div>';
      return '<div class="v-place' + (j.pret ? ' pret' : '') + '" style="--c:' + c + '">' + w + '<b>Joueur ' + (k + 1) + '</b><span class="v-src">' + UI.icone(j.id === 'clavier' ? 'clavier' : 'manette') + nomSource(j.id) + '</span><span class="v-pil"><i>◂</i>' + NOMP[j.pilotage] + '<i>▸</i></span><em>' + (j.pret ? 'Prêt' : (j.id === 'clavier' ? 'Entrée' : 'A') + ' : prêt') + '</em></div>';
    }
    function dessinerSalon() {
      var h = '<header class="t-haut">' + bouton('accueil', null, 'Accueil', 'ui-retour') + '<h2>Versus</h2><div class="v-onglets"><span class="on">Sur cet écran</span>' + bouton('enligne', null, 'En ligne <small>bientôt</small>', 'v-ligne') + '</div></header><div class="v-places">', k;
      for (k = 0; k < 4; k++) h += carteJoueur(k);
      h += '</div><div class="v-bas"><p class="v-avis">' + (avis || (joueurs.length < 2 ? 'De deux à quatre joueurs, une manette chacun. L’un de vous peut prendre le clavier.' : (joueurs.every(function (j) { return j.pret; }) ? 'Tout le monde est prêt !' : 'Chacun confirme avec A (ou Entrée). ◂ ▸ change le pilotage, B quitte la place.'))) + '</p>' + bouton('continuer', null, 'Choisir l’épreuve', joueurs.length > 1 ? 'ui-or' : 'ui-b v-non') + '</div>';
      B.innerHTML = h;
    }
    function annoncer(t) { avis = t; avisT = 3.2; if (etat === 'salon') dessinerSalon(); }
    // Une manette que le système montre deux fois (un logiciel qui la recopie, input-remapper ou Steam) ne prend qu'une place : même appui, à la
    // même image, avec exactement les mêmes sticks et les mêmes boutons qu'une manette déjà installée.
    function copie(id) {
      var p = jeu.input.manettes(), a = p[id], pareil = function (b) { var i; if (!b || b.axes.length !== a.axes.length || b.buttons.length !== a.buttons.length) return false; for (i = 0; i < a.axes.length; i++) if (a.axes[i] !== b.axes[i]) return false; for (i = 0; i < a.buttons.length; i++) if (a.buttons[i].value !== b.buttons[i].value) return false; return true; };
      return id !== 'clavier' && !!a && joueurs.some(function (j) { return j.id !== 'clavier' && j.input.pressed.accept && pareil(p[j.id]); });
    }
    function entreeSalon(dt) {
      var change = false; lireTous(dt); if (avisT > 0) { avisT -= dt; if (avisT <= 0) { avis = ''; change = true; } }
      sources.forEach(function (s) {
        var pr = s.input.pressed, j = joueurs.filter(function (x) { return x.id === s.id; })[0], i;
        if (!j) { if (pr.accept && joueurs.length < 4 && !copie(s.id)) { joueurs.push({ id: s.id, input: s.input, pilotage: S.assist, pret: false }); jeu.son('passage'); change = true; } else if (pr.back || (s.id === 'clavier' && pr.pause)) { if (!joueurs.length || s.id === 'clavier') quitter(); } return; }
        if (pr.menuLeft || pr.stickLeft || pr.menuRight || pr.stickRight) { i = PILOTAGE.indexOf(j.pilotage) + (pr.menuRight || pr.stickRight ? 1 : 2); j.pilotage = PILOTAGE[i % 3]; jeu.son('choix'); change = true; }
        if (pr.accept) { j.pret = !j.pret; jeu.son(j.pret ? 'passage' : 'choix'); change = true; }
        if (pr.back || (s.id === 'clavier' && pr.pause)) { if (j.pret) j.pret = false; else joueurs.splice(joueurs.indexOf(j), 1); jeu.son('choix'); change = true; }
        else if (pr.gp_start && joueurs.length > 1) { joueurs.forEach(function (q) { q.pret = true; }); change = true; }
      });
      // une manette débranchée libère sa place
      joueurs = joueurs.filter(function (j) { var p = j.id === 'clavier' ? true : jeu.input.manettes()[j.id]; if (!p || p.connected === false) { change = true; return false; } return true; });
      if (etat !== 'salon') return; if (change) dessinerSalon();
      if (joueurs.length > 1 && joueurs.every(function (j) { return j.pret; })) choisir();
    }

    // ---------------- le choix de l'épreuve ----------------
    function possibles(l, type) {
      var e = D.ETAPES[l]; if (type === 'gp') return [e.gp];
      return e.defis.concat([e.course], e.manches).filter(function (id) { var d = D.EPREUVES[id]; return type === 'course' ? d.mesure === 'temps' || d.mesure === 'rang' : (d.mesure === 'vitesse' || d.mesure === 'fautes'); });
    }
    function choisir() {
      etat = 'choix'; course = null; serie = null; B.hidden = false; B.className = 'ui v-ecran'; UI.echelle(B); jeu.preparer(); verifier(); dessinerChoix(); nav.poser('.v-type.on'); jeu.son('arrivee');
    }
    function verifier() { var L = possibles(ch.lieu, ch.type); if (L.indexOf(ch.epreuve) < 0) { ch.epreuve = L.length ? (ch.type === 'course' ? D.ETAPES[ch.lieu].course : L[0]) : null; if (ch.epreuve && D.EPREUVES[ch.epreuve].fermee) ch.tours = clamp(D.EPREUVES[ch.epreuve].nTours, 1, 3); } sauver(); }
    function rangee(titre, a, options, cur) { return '<div class="v-rangee"><h4>' + titre + '</h4><div>' + options.map(function (o) { return bouton(a, o[0], o[1], 'v-opt' + (String(o[0]) === String(cur) ? ' on' : '')); }).join('') + '</div></div>'; }
    function dessinerChoix() {
      var vise = nav.cur ? [nav.cur.getAttribute('data-a'), nav.cur.getAttribute('data-v')] : null, d = ch.epreuve ? D.EPREUVES[ch.epreuve] : null, h, L = possibles(ch.lieu, ch.type);
      h = '<header class="t-haut">' + bouton('salon', null, 'Joueurs', 'ui-retour') + '<h2>Choisis l’épreuve</h2><div class="v-qui">' + joueurs.map(function (j, k) { return '<span style="background:' + F.LIVREES[LIVREES[k]].css + '">J' + (k + 1) + '</span>'; }).join('') + '</div></header><div class="v-choix"><div class="v-gauche"><div class="v-types">';
      ['course', 'gp', 'defi'].forEach(function (t) { h += '<button type="button" class="nv v-type' + (ch.type === t ? ' on' : '') + '" data-a="type" data-v="' + t + '">' + UI.icone(t === 'defi' ? 'vitesse' : t) + '<b>' + MOTS[t][0] + '</b><small>' + MOTS[t][1] + '</small></button>'; });
      h += '</div><div class="v-lieux">'; D.ORDRE_ETAPES.forEach(function (l) { h += '<button type="button" class="nv v-lieu' + (ch.lieu === l ? ' on' : '') + '" data-a="lieu" data-v="' + l + '" style="background-image:linear-gradient(180deg,rgba(2,30,48,0) 45%,rgba(2,30,48,0.85)),url(css/img/lieux/' + l + '.jpg)"><b>' + esc(D.ETAPES[l].court) + '</b></button>'; });
      h += '</div>';
      if (ch.type !== 'gp') h += '<div class="v-parcours">' + L.map(function (id) { var x = D.EPREUVES[id]; return '<button type="button" class="nv v-opt' + (id === ch.epreuve ? ' on' : '') + '" data-a="epreuve" data-v="' + id + '">' + esc(x.titre) + '</button>'; }).join('') + '</div>';
      h += '<div class="v-reglages">'; if (d && d.fermee) h += rangee('Tours', 'tours', [[1, '1'], [2, '2'], [3, '3']], ch.tours);
      h += rangee('Rivaux', 'rivaux', [[0, 'Aucun'], [1, '1'], [2, '2'], [3, '3'], [4, '4']], ch.rivaux); if (ch.rivaux) h += rangee('Leur niveau', 'force', [['facile', FORCE.facile[0]], ['moyen', FORCE.moyen[0]], ['fort', FORCE.fort[0]]], ch.force);
      h += rangee('Matériel, le même pour tous', 'kit', [['ecole', 'École'], ['polyvalent', 'Polyvalent'], ['rapide', 'Rapide']], ch.kit); h += '</div></div><aside class="v-fiche ui-carton"><canvas class="v-plan" width="560" height="380"></canvas><div class="t-genre">' + esc(D.ETAPES[ch.lieu].nom) + '</div>';
      if (d) {
        h += '<h3>' + esc(d.titre) + '</h3><p>' + esc(d.genre === 'gp' ? 'Trois manches, le meilleur total l’emporte.' : d.regle.replace(/contre cinq rivaux|, cinq rivaux( bien réveillés)?|Six au départ, /g, '').replace(/^d/, 'D')) + '</p>';
        if (d.genre === 'gp') h += '<ol class="t-manches">' + d.manches.map(function (k) { return '<li>' + esc(D.EPREUVES[k].titre) + '<small>' + esc(vent(D.EPREUVES[k])) + '</small></li>'; }).join('') + '</ol>';
        else { var e = D.refaire(d, ch.tours); h += '<p class="t-faits"><span>' + esc(vent(d)) + '</span><span>' + esc(MERS[d.mer].label) + '</span>' + (e.longueur ? '<span>' + (e.longueur >= 1000 ? D.fr(e.longueur / 1000, 1) + ' km' : e.longueur + ' m') + '</span>' : '') + '</p>'; }
        h += bouton('partir', null, 'C’est parti', 'ui-or t-partir');
      } else h += '<p>Pas de défi à plusieurs ici : choisis un autre lieu.</p>';
      h += '</aside></div><div class="ui-aide v-aide">' + (jeu.input.device === 'gamepad' ? 'Croix ou stick : choisir · A : valider · Start : partir · B : retour' : 'Flèches : choisir · Entrée : valider · Échap : retour') + '</div>';
      B.innerHTML = h; plan(B.querySelector('.v-plan'), d);
      if (vise) { var q = [].slice.call(B.querySelectorAll('.nv')).filter(function (x) { return x.getAttribute('data-a') === vise[0] && x.getAttribute('data-v') === vise[1]; })[0]; nav.viser(q || B.querySelector('.v-type.on')); }
    }
    function vent(d) { var l = LIEUX[d.lieu]; return (l ? l.vents[d.v].nom : 'Vent') + ' ' + d.vent + ' nœuds'; }
    // le parcours vu de dessus, le nord en haut, avec la flèche du vent
    function plan(cv, d) {
      if (!cv) return; var g = cv.getContext('2d'), W = cv.width, H = cv.height, liste = d ? (d.genre === 'gp' ? d.manches.map(function (k) { return D.EPREUVES[k]; }) : [d]) : [], xa = 1e9, xb = -1e9, za = 1e9, zb = -1e9, e, cx, cz, T = root.FoilLieux.charge && root.FoilLieux.charge(ch.lieu) ? root.FoilLieux.terrain(ch.lieu) : null, K, lg;
      g.fillStyle = '#0c4a6e'; g.fillRect(0, 0, W, H); if (!liste.length) return;
      liste.forEach(function (x) { D.chemin(x).forEach(function (p) { xa = Math.min(xa, p[0]); xb = Math.max(xb, p[0]); za = Math.min(za, p[1]); zb = Math.max(zb, p[1]); }); });
      e = Math.min((W - 90) / Math.max(260, xb - xa), (H - 80) / Math.max(180, zb - za)); cx = (xa + xb) / 2; cz = (za + zb) / 2; function X(x) { return W / 2 + (x - cx) * e; } function Y(z) { return H / 2 + (z - cz) * e; }
      if (T) { K = T.constructor; lg = K.N * K.PAS * e; g.imageSmoothingEnabled = true; g.drawImage(HUD.carte.image(T), X(K.C0 - K.PAS / 2), Y(K.C0 - K.PAS / 2), lg, lg); }
      liste.forEach(function (x, i) {
        var c = D.chemin(x), col = ['#ffb640', '#7fe6a4', '#ff9d86'][i]; g.lineJoin = 'round'; [['rgba(3,36,58,0.8)', 10], [col, 5]].forEach(function (q) { g.beginPath(); c.forEach(function (p, k) { if (k) g.lineTo(X(p[0]), Y(p[1])); else g.moveTo(X(p[0]), Y(p[1])); }); g.strokeStyle = q[0]; g.lineWidth = q[1]; g.stroke(); });
        (x.tours || []).forEach(function (p) { g.beginPath(); g.arc(X(p[0]), Y(p[1]), 7, 0, 7); g.fillStyle = '#fa6b10'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke(); }); if (c.length) { g.beginPath(); g.arc(X(c[0][0]), Y(c[0][1]), 8, 0, 7); g.fillStyle = '#fff'; g.fill(); }
        if (x.type === 'dix') { g.beginPath(); g.arc(X(x.depart.x), Y(x.depart.z), 26, 0, 7); g.strokeStyle = col; g.lineWidth = 4; g.stroke(); }
      });
      g.save(); g.translate(38, 40); g.rotate((liste[0].dir + 180) * Math.PI / 180); g.strokeStyle = '#ffd98a'; g.fillStyle = '#ffd98a'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 20); g.lineTo(0, -10); g.stroke(); g.beginPath(); g.moveTo(0, -24); g.lineTo(-10, -6); g.lineTo(10, -6); g.closePath(); g.fill(); g.restore();
    }

    // ---------------- la course ----------------
    function disposition(n) {
      var a = root.innerWidth / root.innerHeight, t = 1 / 3;
      if (n === 1) return [[0, 0, 1, 1]];
      if (n === 2) return (ch.ecran === 'lignes' || (ch.ecran === 'auto' && a < 1.25)) ? [[0, 0, 1, 0.5], [0, 0.5, 1, 0.5]] : [[0, 0, 0.5, 1], [0.5, 0, 0.5, 1]];
      if (n === 3 && a > 2.3) return [[0, 0, t, 1], [t, 0, t, 1], [2 * t, 0, t, 1]];
      if (n === 4 && a > 3.2) return [[0, 0, 0.25, 1], [0.25, 0, 0.25, 1], [0.5, 0, 0.25, 1], [0.75, 0, 0.25, 1]];
      return [[0, 0, 0.5, 0.5], [0.5, 0, 0.5, 0.5], [0, 0.5, 0.5, 0.5], [0.5, 0.5, 0.5, 0.5]].slice(0, n);
    }
    function partir() {
      if (!ch.epreuve) return; if (!joueurs.length) { salon(); return; } sauver(); var d = D.EPREUVES[ch.epreuve];
      serie = d.genre === 'gp' ? { id: d.id, titre: d.titre, manches: d.manches, n: 0, points: {} } : null; jeu.son('top'); lancer(serie ? D.EPREUVES[serie.manches[0]] : D.refaire(d, ch.tours));
    }
    function lancer(d) {
      etat = 'voyage'; B.hidden = true;
      jeu.aller(d.lieu, d.v, function (err) {
        if (err) { choisir(); return; } jeu.meteo(d); jeu.preparer();
        var kit = D.kitSpec(D.kitDe(KITS[ch.kit][1], d.vent)), riders = joueurs.map(function (j, k) { return { nom: 'Joueur ' + (k + 1), livree: LIVREES[k], humain: true, input: j.input, pilotage: j.pilotage, physique: S.physics, kit: kit }; }), n = FORCE[ch.force][1], i, r;
        for (i = 0; i < ch.rivaux; i++) { r = D.RIVAUX[i]; riders.push({ nom: r.nom, id: r.id, livree: RIV[i], niveau: n + r.h, kit: kit }); }
        course = new C.Course({ def: d, riders: riders, rendu: R, modele: sim, son: jeu.son, rangs: true });
        var D0 = disposition(joueurs.length), un = course.evenement; vues = joueurs.map(function (j, k) { var r0 = course.riders[k], q = D0[k]; r0.cam = R.camera(); r0.joueur = j; r0.cam.camMode = j.vue || 0; return { r: k, sim: r0.sim, cam: r0.cam, view: { dt: 0.016, snap: true, noGrid: true, passage: 0 }, x: q[0], y: q[1], w: q[2], h: q[3] }; });
        course.evenement = function (rr, e) { un.call(course, rr, e); if (rr.humain) { if (e.type === 'crash') { jeu.eclabousser(rr.sim, 110, 1.5); rr.input.rumble(1, 1, 400); } else if (e.type === 'touchdown') { jeu.eclabousser(rr.sim, 30, 0.8); rr.input.rumble(0.6, 0.4, 150); } } };
        course.riders.forEach(function (x) { if (x.input) { x.input.resetStates(); x.input.kb.sheetBase = 0.6; } }); jeu.bruit(course.riders[0].sim, course.riders[0].cam); etat = 'course'; pauseDe = null; jeu.reprendre();
      });
    }
    // une manette débranchée en pleine course met en pause ; si l'on reprend sans elle, on ne le redit pas tant qu'elle n'est pas revenue
    function debranchee() {
      var p = jeu.input.manettes(), k, j, la; for (k = 0; k < joueurs.length; k++) { j = joueurs[k]; if (j.id === 'clavier') continue; la = !!(p[j.id] && p[j.id].connected !== false); if (la) j.absente = false; else if (!j.absente) { j.absente = true; return 'La manette du joueur ' + (k + 1) + ' est débranchée. Rebranche-la, appuie sur un de ses boutons, puis reprends.'; } }
      return '';
    }
    function boucle(dt, raw) {
      if (etat !== 'course' && etat !== 'pause') return false;
      R.tick(raw);
      if (etat === 'course') { var perdue = debranchee(); if (perdue) { pause(perdue); return true; } }
      if (etat === 'pause') { jeu.input.poll(dt, {}); var pm = jeu.input.pressed; if (pm.pause || pm.back) { reprendre(); return true; } nav.entree(pm); if (etat !== 'pause') return true; dessiner(0); return true; }
      course.riders.forEach(function (r) {
        if (!r.humain) return; r.input.naviguer(r.sim, dt, { net: r.net, actif: true }); r.input.gestes(r.sim, r.ctl);
        var pr = r.input.pressed, o = r.input.out; if (pr.pause) pauseDe = r; if (pr.camera) r.joueur.vue = root.FoilRenderer.changerVue(r.cam); if (pr.camReset) r.cam.camOrb = [0, 0]; if (o.camX || o.camY) R.orbite.call(r.cam, o.camX, o.camY, dt);
      });
      sim.t += dt; course.apres(dt); course.riders.forEach(function (r) { if (r.humain) jeu.embruns(dt, r.sim); });
      dessiner(dt);
      if (pauseDe) { pause(); return true; } if (course.phase === 'finie') terminer();
      return true;
    }
    function dessiner(dt) {
      vues.forEach(function (v) { var r = course.riders[v.r]; v.view.dt = dt; v.view.snap = r.net; v.view.passage = r.ep.i; });
      R.drawVues(vues, course.riders, dt); course.riders.forEach(function (r) { r.net = false; });
      hud.resize(); var g = hud.g, W = hud.w, H = hud.h; g.clearRect(0, 0, W, H);
      vues.forEach(function (v) {
        var r = course.riders[v.r], V = { x: Math.round(v.x * W), y: Math.round(v.y * H), w: Math.round(v.w * W), h: Math.round(v.h * H) }, haut; hud.s = clamp(Math.min(V.w / 600, V.h / 380), 0.5, 2.6);
        g.save(); g.beginPath(); g.rect(V.x, V.y, V.w, V.h); g.clip(); course.noms(hud, r, V, v.cam); course.repere(hud, r, V, v.cam); hud.compact(r.sim, V, { nom: r.nom, css: r.css, ctl: r.ctl }); haut = course.bandeau(hud, r, V, true); course.annonces(hud, r, V, haut); g.restore();
      });
      // les séparations, et le tableau dans la case libre (trois joueurs)
      g.fillStyle = '#021a2a'; var e = Math.max(2, Math.round(H / 360)); vues.forEach(function (v) { if (v.x > 0) g.fillRect(Math.round(v.x * W) - e / 2, v.y * H, e, v.h * H); if (v.y > 0) g.fillRect(v.x * W, Math.round(v.y * H) - e / 2, v.w * W, e); });
      if (vues.length === 3 && vues[0].h < 0.9) tableau({ x: W / 2, y: H / 2, w: W / 2, h: H / 2 });
    }
    function tableau(V) {
      var g = hud.g, s = hud.s = clamp(Math.min(V.w / 600, V.h / 380), 0.5, 2.6), d = course.def, c = D.chemin(d), xa = 1e9, xb = -1e9, za = 1e9, zb = -1e9, Z = { x: V.x + 190 * s, y: V.y + 14 * s, w: V.w - 204 * s, h: V.h - 28 * s }, e, cx, cz; g.fillStyle = '#04283f'; g.fillRect(V.x + 1, V.y + 1, V.w, V.h);
      function inclure(x, z) { xa = Math.min(xa, x); xb = Math.max(xb, x); za = Math.min(za, z); zb = Math.max(zb, z); } c.forEach(function (p) { inclure(p[0], p[1]); }); course.riders.forEach(function (r) { inclure(r.sim.tel.O[0], r.sim.tel.O[2]); });
      e = Math.min((Z.w - 50 * s) / Math.max(200, xb - xa), (Z.h - 50 * s) / Math.max(160, zb - za)); cx = (xa + xb) / 2; cz = (za + zb) / 2; function X(x) { return Z.x + Z.w / 2 + (x - cx) * e; } function Y(z) { return Z.y + Z.h / 2 + (z - cz) * e; }
      hud.rr(Z.x, Z.y, Z.w, Z.h, 10 * s); g.fillStyle = '#0c4a6e'; g.fill(); g.beginPath(); c.forEach(function (p, k) { if (k) g.lineTo(X(p[0]), Y(p[1])); else g.moveTo(X(p[0]), Y(p[1])); }); g.setLineDash([5 * s, 5 * s]); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 2 * s; g.stroke(); g.setLineDash([]);
      (d.tours || []).forEach(function (p) { g.beginPath(); g.arc(X(p[0]), Y(p[1]), 5 * s, 0, 7); g.fillStyle = '#fa6b10'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.4 * s; g.stroke(); });
      course.riders.forEach(function (r) { var t = r.sim.tel; g.save(); g.translate(X(t.O[0]), Y(t.O[2])); g.rotate(t.heading || 0); g.beginPath(); g.moveTo(0, -9 * s); g.lineTo(6 * s, 6 * s); g.lineTo(-6 * s, 6 * s); g.closePath(); g.fillStyle = r.css; g.fill(); g.strokeStyle = '#021a2a'; g.lineWidth = 1.4 * s; g.stroke(); g.restore(); });
      course.classement(hud, V.x + 14 * s, V.y + 14 * s, 162 * s);
    }

    // ---------------- la pause, les résultats ----------------
    function pause(mot) {
      if (etat !== 'course') return; etat = 'pause'; B.hidden = false; B.className = 'ui t-fin'; UI.echelle(B); var deux = joueurs.length === 2;
      B.innerHTML = '<div class="ui-carton t-pause"><div class="t-genre">' + UI.icone('course') + esc(course.def.titre) + '</div><h2>Pause</h2>' + (mot ? '<p>' + esc(mot) + '</p>' : '') + '<div class="ui-boutons debout">' + bouton('reprendre', null, 'Reprendre', 'ui-or') + bouton('revanche', null, 'Recommencer', 'ui-b') + (deux ? bouton('ecran', null, 'Écran : ' + (vues[0].w < 0.9 ? 'côte à côte' : 'l’un sur l’autre'), 'ui-b') : '') + bouton('autre', null, 'Changer d’épreuve', 'ui-b') + bouton('accueil', null, 'Accueil', 'ui-b') + '</div></div>'; nav.poser('.ui-boutons .nv'); pauseDe = null; jeu.input.poll(0, {});      // (le bouton encore enfoncé ne compte pas une seconde fois, ici ni au retour)
    }
    function reprendre() { B.hidden = true; etat = 'course'; pauseDe = null; course.riders.forEach(function (r) { if (r.humain) r.input.poll(0, {}); }); jeu.reprendre(); }
    function lignes(T, points) { return '<ol class="ui-rangs">' + T.map(function (x, i) { return '<li class="' + (x.humain ? 'moi' : '') + '" style="--c:' + x.css + '"><span>' + (i + 1) + '</span>' + (x.id ? UI.portrait(x.id, x.css) : '<i class="ui-jeton" style="background:' + x.css + '"></i>') + '<b>' + esc(x.nom) + '</b><em>' + esc(points ? x.pts + (x.pts > 1 ? ' points' : ' point') : x.texte) + '</em></li>'; }).join('') + '</ol>'; }
    function terminer() {
      var T = course.tableau(), d = course.def, h, K, fin, h1 = T.filter(function (x) { return !x.rate; })[0]; course.fermer(); etat = 'resultat'; B.hidden = false; B.className = 'ui t-fin'; UI.echelle(B);
      if (serie) {
        T.forEach(function (x) { serie.points[x.nom] = (serie.points[x.nom] || 0) + (x.rate ? 0 : D.POINTS[x.rang - 1] || 0); }); serie.n++; fin = serie.n >= serie.manches.length;
        K = T.map(function (x) { return { nom: x.nom, id: x.id, css: x.css, humain: x.humain, pts: serie.points[x.nom], der: x.rang }; }).sort(function (a, b) { return b.pts - a.pts || a.der - b.der; });
        if (fin) { podium(K); return; }
        h = '<div class="ui-carton t-bilan"><div class="t-genre">' + UI.icone('gp') + esc(serie.titre) + ' · manche ' + serie.n + ' sur ' + serie.manches.length + '</div><h2>' + esc(d.titre) + '</h2><div class="t-deux"><div><h4>À l’arrivée</h4>' + lignes(T) + '</div><div><h4>Au classement</h4>' + lignes(K, true) + '</div></div><p class="t-suite">Manche suivante : <b>' + esc(D.EPREUVES[serie.manches[serie.n]].titre) + '</b></p><div class="ui-boutons">' + bouton('manche', null, 'Manche suivante', 'ui-or') + bouton('autre', null, 'Arrêter là', 'ui-b') + '</div></div>';
      } else h = '<div class="ui-carton t-bilan"><div class="t-genre">' + UI.icone(ch.type === 'defi' ? 'vitesse' : 'course') + esc(D.ETAPES[d.lieu].nom) + ' · ' + esc(d.titre) + '</div><h2 style="color:' + (h1 ? h1.css : '#fff') + '">' + (h1 ? esc(h1.nom) + ' l’emporte !' : 'Personne n’a fini') + '</h2>' + lignes(T) + '<div class="ui-boutons">' + bouton('revanche', null, 'Revanche', 'ui-or') + bouton('autre', null, 'Autre épreuve', 'ui-b') + bouton('salon', null, 'Joueurs', 'ui-b') + '</div></div>';
      B.innerHTML = h; nav.poser('.ui-boutons .nv'); jeu.son('or');
    }
    function podium(K) {
      var ordre = K.length > 2 ? [1, 0, 2] : [0, 1];
      B.innerHTML = '<div class="ui-carton t-bilan t-podium"><div class="t-genre">' + UI.icone('gp') + esc(serie.titre) + '</div><h2 style="color:' + K[0].css + '">' + esc(K[0].nom) + ' l’emporte !</h2><div class="t-marches">' + ordre.map(function (i) { var x = K[i]; return '<div class="p' + (i + 1) + (x.humain ? ' moi' : '') + '">' + (x.id ? UI.portrait(x.id, x.css) : '<i class="ui-jeton" style="background:' + x.css + '"></i>') + '<b>' + esc(x.nom) + '</b><span>' + (i + 1) + '<small>' + x.pts + ' pts</small></span></div>'; }).join('') + '</div>' +
        (K.length > 3 ? lignes(K.slice(3), true).replace(/<span>(\d)<\/span>/g, function (_, n) { return '<span>' + (+n + 3) + '</span>'; }) : '') + '<div class="ui-boutons">' + bouton('revanchegp', null, 'Revanche', 'ui-or') + bouton('autre', null, 'Autre épreuve', 'ui-b') + bouton('salon', null, 'Joueurs', 'ui-b') + '</div></div>'; nav.poser('.ui-boutons .nv'); jeu.son('or');
    }
    function quitter() { if (course) course.fermer(); course = null; serie = null; joueurs = []; fermerSources(); etat = 'ferme'; B.hidden = true; B.innerHTML = ''; jeu.quitter(2); }

    // ---------------- les boutons ----------------
    B.addEventListener('click', function (ev) {
      var e = ev.target.closest && ev.target.closest('.nv'), a, v; if (!e) { if (etat === 'salon' && ev.target.closest && ev.target.closest('.v-place.vide') && !joueurs.some(function (j) { return j.id === 'clavier'; })) { joueurs.push({ id: 'clavier', input: source('clavier').input, pilotage: S.assist, pret: false }); jeu.son('passage'); dessinerSalon(); } return; }
      a = e.getAttribute('data-a'); v = e.getAttribute('data-v');
      if (a === 'accueil') quitter();
      else if (a === 'enligne') { jeu.son('choix'); annoncer('Le jeu en ligne arrivera dans une prochaine version. En attendant, tout se joue sur cet écran.'); }
      else if (a === 'continuer') { if (joueurs.length > 1) choisir(); else { jeu.son('faute'); annoncer('Il faut au moins deux joueurs : appuie sur A à chaque manette, ou sur Entrée au clavier.'); } }
      else if (a === 'salon') salon();
      else if (a === 'type') { ch.type = v; verifier(); dessinerChoix(); jeu.son('choix'); }
      else if (a === 'lieu') { ch.lieu = v; ch.epreuve = null; verifier(); dessinerChoix(); jeu.son('choix'); if (LIEUX[v] && !root.FoilLieux.charge(v)) root.FoilLieux.charger(v, function (err) { if (!err && etat === 'choix' && ch.lieu === v) plan(B.querySelector('.v-plan'), D.EPREUVES[ch.epreuve]); }); }
      else if (a === 'epreuve') { ch.epreuve = v; if (D.EPREUVES[v].fermee) ch.tours = clamp(D.EPREUVES[v].nTours, 1, 3); sauver(); dessinerChoix(); jeu.son('choix'); }
      else if (a === 'tours' || a === 'rivaux') { ch[a] = +v; sauver(); dessinerChoix(); jeu.son('choix'); }
      else if (a === 'force' || a === 'kit') { ch[a] = v; sauver(); dessinerChoix(); jeu.son('choix'); }
      else if (a === 'partir') partir();
      else if (a === 'reprendre') reprendre();
      else if (a === 'revanche') { course.fermer(); if (serie) { partir(); } else lancer(course.def); }
      else if (a === 'revanchegp') partir();
      else if (a === 'manche') lancer(D.EPREUVES[serie.manches[serie.n]]);
      else if (a === 'autre') { if (course) course.fermer(); choisir(); }
      else if (a === 'ecran') { ch.ecran = vues[0].w < 0.9 ? 'lignes' : 'colonnes'; sauver(); disposition(2).forEach(function (q, k) { vues[k].x = q[0]; vues[k].y = q[1]; vues[k].w = q[2]; vues[k].h = q[3]; course.riders[k].net = true; }); etat = 'course'; pause(); nav.poser('[data-a="ecran"]'); }
    });
    root.addEventListener('resize', function () { if (etat === 'ferme') return; if (!B.hidden) UI.echelle(B); if (vues.length && (etat === 'course' || etat === 'pause')) disposition(vues.length).forEach(function (q, k) { vues[k].x = q[0]; vues[k].y = q[1]; vues[k].w = q[2]; vues[k].h = q[3]; }); });

    return {
      nom: 'versus', ouvrir: function () { joueurs = []; fermerSources(); brancher(); avis = ''; salon(); }, etat: function () { return etat; }, enMer: function () { return etat === 'course'; }, camera: function () { var k, r = null; for (k = 0; k < joueurs.length; k++) if (joueurs[k].id === 'clavier' && course) r = course.riders[k]; return r && r.cam; }, pause: function () { pause(); }, boucle: boucle, course: function () { return course; }, joueurs: function () { return joueurs; }, choix: function () { return ch; },
      titre: function () { return ''; }, evenement: function () { /* chaque rider a les siens */ }, image: function () { return null; }, apres: function () { /* rien */ },
      entree: function (pr, dt) {
        if (etat === 'salon') { entreeSalon(dt); return; }
        if (etat === 'choix') { if (pr.back || pr.pause && !pr.gp_start) { salon(); return; } if (pr.gp_start) { partir(); return; } }
        if (etat === 'resultat' && pr.back) { choisir(); return; }
        if (etat !== 'ferme' && etat !== 'voyage') nav.entree(pr);
      }
    };
  }
  root.FoilVersus = { creer: creer };
})(window);
