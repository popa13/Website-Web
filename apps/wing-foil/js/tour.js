/*
 * FoilTour — le Tour du monde : le mode à un joueur, étape par étape. La carte d'un lieu, vue du ciel, avec ses épreuves ; le matériel à
 * débloquer ; les courses contre les rivaux et les Grands Prix ; les résultats. Il n'y a pas à marcher : on choisit une épreuve, on la court.
 * ------------------------------------------------------------------
 * Les règles et la progression sont dans js/defis.js, l'épreuve en cours dans js/course.js. js/game.js prête son rider, ses instruments et sa
 * boucle (jeu), et appelle : entree (les touches), image (la vue à dessiner hors de l'eau), enCourse (après chaque pas de la simulation),
 * apres (par-dessus l'image).
 */
(function (root) {
  'use strict';
  var D = root.FoilDefis, C = root.FoilCourse, UI = root.FoilUI, F = root.FoilFormes, P = root.FoilPhysics, LIEUX = root.FoilLieux.LIEUX, MERS = root.FoilSpots.MERS, esc = UI.esc, clamp = UI.clamp;
  var CLE = 'foilgame.v7.tour', CLE_V4 = 'foilgame.v4.histoire', CLE_MES = 'foilgame.v7.mesures', VERSION_MES = 'physique 7.0';      // (à changer avec la physique : les mesures gardées sont alors refaites)
  var PILOTAGE = { assiste: ['Assisté', '× 1'], realiste: ['Réaliste', '× 1,25'], expert: ['Expert', '× 1,5'] }, SUITE = { assiste: 'realiste', realiste: 'expert', expert: 'assiste' };
  var MEDAILLES = ['Pas de médaille', 'Médaille de bronze', 'Médaille d’argent', 'Médaille d’or'], APRES = {
    ines: ['On remet ça quand tu veux.', 'Tu perds de la vitesse quand tu corriges ta hauteur.', 'Ça, c’est une course. Je l’écris à la craie, en gros.'],
    gaspard: ['Un parcours, ça se finit. Reviens quand tu veux.', 'Tes virages te coûtent cher : garde ta vitesse.', 'Bravo ! Le club n’avait pas vu ça depuis longtemps.'],
    nour: ['La prochaine fois, regarde la bouée suivante, pas celle que tu tournes.', 'Joli. Borde un peu plus tôt en sortie de virage.', 'Je n’ai plus rien à t’apprendre.'],
    basile: ['La mer ne t’attend pas, mais moi oui : recommence.', 'Du travail propre. Il te manque juste un peu de calme.', 'Voilà quelqu’un qui sait où il va.'],
    odile: ['Change donc de foil : j’ai ce qu’il te faut.', 'Pas mal. Avec une autre wing, tu serais devant.', 'Ce matériel-là, c’est moi qui te l’ai choisi !']
  };

  function creer(jeu) {
    var B = document.getElementById('tour'), nav = new UI.Nav(B), S = jeu.reglages, sim = jeu.sim, R = jeu.rendu, hud = jeu.hud, partie = lire() || D.nouvellePartie(), etat = 'ferme', lieu = partie.lieu, choix = null, course = null, gp = null, moi = null, dernier = null;
    var cam = null, tImage = 0, u = 1, pions = [], menuDe = 'carte', mes = {}, travail = null;
    try { var o = JSON.parse(localStorage.getItem(CLE_MES) || 'null'); if (o && o.v === VERSION_MES && o.m) mes = o.m; } catch (e) { mes = {}; }

    // ---------------- la partie ----------------
    // (rien de gardé, ou un navigateur qui refuse le stockage : null, et la partie en cours tient tant que la page est ouverte)
    function lire() { try { var t = localStorage.getItem(CLE) || localStorage.getItem(CLE_V4); return t ? D.valider(JSON.parse(t)) : null; } catch (e) { return null; } }
    function sauver() { try { localStorage.setItem(CLE, JSON.stringify(partie)); } catch (e) { /* ignoré */ } }
    function kit() { return D.kitSpec(partie.monte); }
    function bouton(a, v, texte, cl, off) { return '<button type="button" class="nv ' + (cl || '') + '" data-a="' + a + '"' + (v !== undefined && v !== null ? ' data-v="' + v + '"' : '') + (off ? ' disabled' : '') + '>' + texte + '</button>'; }
    function touches(t) { return '<div class="ui-aide">' + t + '</div>'; }
    function manette() { return jeu.input.device === 'gamepad'; }

    // ---------------- la carte ----------------
    function pastilles(p, l) { var e = D.liste(l), h = ''; e.forEach(function (id) { h += '<i class="m' + D.medailleDe(p, id) + '"></i>'; }); return h; }
    function carte(id) {
      etat = 'carte'; course = null; gp = null; choix = id && D.EPREUVES[id] && D.EPREUVES[id].lieu === lieu ? id : conseil(); B.hidden = false; B.className = 'ui t-carte'; u = UI.echelle(B); jeu.preparer(); R.setMarks([]);
      var E = D.ETAPES[lieu], h = '<div class="t-voile"></div><header class="t-haut">' + bouton('accueil', null, 'Accueil', 'ui-retour') + '<div class="t-etapes">';
      D.ORDRE_ETAPES.forEach(function (l, i) {
        var ok = D.ouvertLieu(partie, l), e = D.ETAPES[l];
        h += '<button type="button" class="nv t-etape' + (l === lieu ? ' ici' : '') + (ok ? '' : ' ferme') + '" data-a="lieu" data-v="' + l + '"><b>' + esc(e.court) + '</b>' + (ok ? '<span class="t-points">' + pastilles(partie, l) + '</span>' : UI.icone('cadenas')) + '</button>';
      });
      var c = D.medailles(partie);
      h += '</div><div class="t-bourse">' + UI.credits(partie.credits) + '<span class="t-meds">' + UI.medaille(3) + c[3] + UI.medaille(2) + c[2] + UI.medaille(1) + c[1] + '</span></div></header>';
      h += '<div class="t-titre"><small>Étape ' + (D.ORDRE_ETAPES.indexOf(lieu) + 1) + ' sur ' + D.ORDRE_ETAPES.length + '</small><h2>' + esc(E.nom) + '</h2><p>' + esc(E.mot) + '</p></div><div class="t-pions"></div><aside class="t-fiche ui-carton"></aside>';
      h += '<footer class="t-pied">' + bouton('materiel', null, 'Matériel', 'ui-b') + bouton('pilotage', null, '', 'ui-b t-pil') + '<div class="ui-aide"></div></footer>';
      B.innerHTML = h; pilote(); var z = B.querySelector('.t-pions'); pions = [];
      D.liste(lieu).forEach(function (id) {
        var d = D.EPREUVES[id], ok = D.ouvert(partie, id), b = document.createElement('button'); b.type = 'button'; b.className = 'nv t-pion g-' + d.genre + ' m' + D.medailleDe(partie, id) + (ok ? '' : ' ferme'); b.setAttribute('data-a', 'epreuve'); b.setAttribute('data-v', id);
        b.innerHTML = '<span class="t-rond">' + UI.icone(ok ? d.genre : 'cadenas') + '</span>' + (D.medailleDe(partie, id) ? UI.medaille(D.medailleDe(partie, id)) : '') + '<em>' + esc(d.titre) + '</em>'; b.setAttribute('aria-label', d.titre); z.appendChild(b);
        pions.push({ id: id, b: b, p: position(id), x: null, y: null });
      });
      cam = null; montrer(choix, true);
      if (!partie.vu.intro) intro();
    }
    // la place d'une épreuve sur la carte ; le Grand Prix se tient devant la plage du départ, ou au milieu des autres
    function position(id) {
      var d = D.EPREUVES[id], p = D.place(d), l = LIEUX[lieu], x = 0, z = 0, n = 0; if (p) return p;
      if (D.ETAPES[lieu].cadre.gp) return D.ETAPES[lieu].cadre.gp; if (l) return l.depart.r; D.ETAPES[lieu].defis.forEach(function (q) { var a = D.place(D.EPREUVES[q]); x += a[0]; z += a[1]; n++; }); return [x / n, z / n];
    }
    // l'épreuve à proposer : la première, dans l'ordre, qui n'a pas de médaille
    function conseil() { var L = D.liste(lieu), i; for (i = 0; i < L.length; i++) if (D.ouvert(partie, L[i]) && !D.medailleDe(partie, L[i])) return L[i]; return L[L.length - 1]; }
    function pilote() { var b = B.querySelector('.t-pil'); if (b) b.innerHTML = 'Pilotage : <b>' + PILOTAGE[S.assist][0] + '</b> <small>gains ' + PILOTAGE[S.assist][1] + '</small>'; }
    function montrer(id, vise) {
      choix = id; pions.forEach(function (q) { q.b.classList.toggle('choisi', q.id === id); }); B.querySelector('.t-fiche').innerHTML = fiche(id);
      if (vise) { var q = pions.filter(function (x) { return x.id === id; })[0]; if (q) nav.viser(q.b, true); }
    }
    nav.surChoix = function (e) { if (etat === 'carte' && e.getAttribute('data-a') === 'epreuve' && e.getAttribute('data-v') !== choix) { montrer(e.getAttribute('data-v')); jeu.son('choix'); } };
    function ventDe(d) { var l = LIEUX[d.lieu], v = l ? l.vents[d.v].nom : 'Vent'; return v + ' ' + d.vent + ' nœuds'; }
    function fiche(id) {
      var d = D.EPREUVES[id], e = partie.res[id], m = D.medailleDe(partie, id), g = D.gains(d), ok = D.ouvert(partie, id), h, i, besoin = D.manque(partie, id), b = D.BONUS[S.assist];
      h = '<div class="t-genre">' + UI.icone(d.genre) + esc(D.GENRES[d.genre]) + '</div><h3>' + esc(d.titre) + '</h3><p class="t-regle">' + esc(d.regle) + '</p>';
      if (d.genre === 'gp') { h += '<ol class="t-manches">'; d.manches.forEach(function (k) { var x = D.EPREUVES[k]; h += '<li>' + esc(x.titre) + '<small>' + esc(ventDe(x)) + '</small></li>'; }); h += '</ol>'; }
      else h += '<p class="t-faits"><span>' + esc(ventDe(d)) + '</span><span>' + esc(MERS[d.mer].label) + '</span>' + (d.longueur ? '<span>' + (d.longueur >= 1000 ? D.fr(d.longueur / 1000, 1) + ' km' : d.longueur + ' m') + (d.nTours > 1 ? ', ' + d.nTours + ' tours' : '') + '</span>' : '') + '</p>';
      if (d.genre === 'course' || d.genre === 'gp') { h += '<div class="t-rivaux">'; D.RIVAUX.forEach(function (r) { h += '<span title="' + esc(r.nom + '. ' + r.mot) + '">' + UI.portrait(r.id, F.LIVREES[couleur(r)].css) + esc(r.nom) + '</span>'; }); h += '</div>'; }
      h += '<div class="t-seuils">'; for (i = 0; i < 3; i++) h += '<div class="' + (m >= 3 - i ? 'fait' : '') + '">' + UI.medaille(3 - i) + '<b>' + (d.mesure === 'rang' ? C.ordinal(i + 1) : esc(D.ecrireSeuil(d, i)) + (d.mesure === 'vitesse' ? ' nd' : (d.mesure === 'fautes' ? (d.seuils[i] > 1 ? ' fautes' : ' faute') : (d.unite === 'm' ? ' m' : '')))) + '</b><small>+' + Math.round(g[3 - i] * b) + '</small></div>'; h += '</div>';
      h += '<p class="t-record">' + (e && e.record !== null ? 'Ton record : <b>' + esc(D.ecrire(d, e.record)) + '</b>' : (e && e.essais ? 'Pas encore de résultat' : 'Pas encore tentée')) + '</p>';
      if (d.genre === 'gp' && !m) { i = D.ORDRE_ETAPES.indexOf(lieu); h += '<p class="t-prix">' + (i < D.ORDRE_ETAPES.length - 1 ? 'Un podium ouvre <b>' + esc(D.ETAPES[D.ORDRE_ETAPES[i + 1]].nom) + '</b> et donne un coloris de wing.' : 'Un podium boucle le Tour du monde, et donne un coloris de wing.') + '</p>'; }
      if (ok) h += bouton('partir', id, 'C’est parti', 'ui-or t-partir'); else h += '<p class="t-clos">' + UI.icone('cadenas') + 'Encore ' + besoin + (besoin > 1 ? ' médailles' : ' médaille') + ' à gagner ici pour l’ouvrir</p>';
      return h;
    }
    function intro() {
      var d = document.createElement('div'); d.className = 't-intro ui-modal'; d.innerHTML = '<div class="ui-carton"><h3>Le Tour du monde</h3><p>Sept étapes, d’Anse-au-Vent au Cap. À chaque lieu, des défis contre la montre, de vitesse et de précision, une course contre cinq rivaux et un <b>Grand Prix</b> en trois manches.</p>' +
        '<p>Les médailles rapportent des crédits : dans <b>Matériel</b>, ils débloquent des wings, des foils et des planches. Un podium au Grand Prix ouvre l’étape suivante.</p><h4>Comment veux-tu piloter ?</h4><div class="t-pilotes">' +
        [['assiste', 'Le rider tient sa hauteur et son cap. Pour commencer.'], ['realiste', 'Tu gères la hauteur, la puissance et le cap.'], ['expert', 'Des réflexes plus lents : tout se pilote.']].map(function (p) { return bouton('compris', p[0], '<b>' + PILOTAGE[p[0]][0] + '</b><span>' + p[1] + '</span><small>gains ' + PILOTAGE[p[0]][1] + '</small>'); }).join('') +
        '</div><p class="t-note">Tu peux changer d’avis quand tu veux, en bas de la carte.</p></div>'; B.appendChild(d); etat = 'intro'; nav.poser('.t-intro .nv[data-v="' + (jeu.neuf ? 'assiste' : S.assist) + '"]');
    }
    // la carte vue du ciel : la caméra se tient au sud du lieu, et glisse un peu vers l'épreuve choisie
    function camera(dt) {
      var c = D.ETAPES[lieu].cadre, p = choix ? position(choix) : c.c, d = c.d * (root.innerWidth / root.innerHeight < 1.5 ? 1.2 : 1), etroit = root.innerWidth / root.innerHeight <= 1.25, but = [c.c[0] + 0.34 * (p[0] - c.c[0]) + (etroit ? 0 : 0.20) * d, c.c[1] + 0.34 * (p[1] - c.c[1]) + (etroit ? 0.30 : 0.02) * d, d], k = 1 - Math.exp(-dt / 0.45);
      if (!cam) cam = but.slice(); else for (var i = 0; i < 3; i++) cam[i] += (but[i] - cam[i]) * k;
      cam.bouge = Math.abs(but[0] - cam[0]) + Math.abs(but[1] - cam[1]) > 0.4;
      return { eye: [cam[0], cam[2] * 0.74, cam[1] + cam[2] * 0.98], tgt: [cam[0], 0, cam[1]], fov: 42 };
    }
    // les pions suivent la carte, sans se chevaucher
    function poserPions() {
      // (dans une fenêtre étroite, la fiche est en bas, sur toute la largeur : les pions restent au-dessus d'elle)
      var W = root.innerWidth, H = root.innerHeight, g = 58 * u, f = B.querySelector('.t-fiche'), r = f.getBoundingClientRect(), large = r.width > 0.75 * W, droite = large ? W - 42 * u : W - 392 * u, bas = large ? r.top - 40 * u : H - 96 * u, i, j, k, a, b, dx, dy, d, q;
      pions.forEach(function (x) { q = R.project([x.p[0], 4, x.p[1]]); x.px = q.x; x.py = q.y; x.x = clamp(q.x, 42 * u, droite); x.y = clamp(q.y, 170 * u, bas); });
      for (k = 0; k < 24; k++) for (i = 0; i < pions.length; i++) for (j = i + 1; j < pions.length; j++) {
        a = pions[i]; b = pions[j]; dx = b.x - a.x; dy = b.y - a.y; d = Math.sqrt(dx * dx + dy * dy); if (d >= g) continue; if (d < 0.01) { dx = 1; dy = 0.3 * (i - j); d = 1; }
        d = (g - d) / d * 0.5; a.x = clamp(a.x - dx * d, 42 * u, droite); a.y = clamp(a.y - dy * d, 170 * u, bas); b.x = clamp(b.x + dx * d, 42 * u, droite); b.y = clamp(b.y + dy * d, 170 * u, bas);
      }
      pions.forEach(function (x) { x.b.style.transform = 'translate(' + x.x.toFixed(1) + 'px,' + x.y.toFixed(1) + 'px)'; });
    }
    // le parcours de l'épreuve choisie, posé sur l'eau
    function tracer() {
      var g = hud.g, s = hud.s, kx = hud.w / (hud.c.clientWidth || hud.w), d = D.EPREUVES[choix], l = d.genre === 'gp' ? [] : D.chemin(d), i, j, n, a, b, q, pts = [], ok = false; pions.forEach(function (x) { if (Math.abs(x.x - x.px) + Math.abs(x.y - x.py) < 14 * u || Math.abs(x.x - x.px) + Math.abs(x.y - x.py) > 110 * u) return; g.beginPath(); g.moveTo(x.px * kx, x.py * kx); g.lineTo(x.x * kx, x.y * kx); g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 1.4 * s; g.stroke(); });
      if (l.length < 2) return;
      for (i = 0; i + 1 < l.length; i++) { a = l[i]; b = l[i + 1]; n = Math.max(1, Math.round(D.dist(a, b) / 30)); for (j = i ? 1 : 0; j <= n; j++) { q = R.project([a[0] + (b[0] - a[0]) * j / n, 2, a[1] + (b[1] - a[1]) * j / n]); if (q.w > 0) { pts.push([q.x * kx, q.y * kx, j === n || (!i && !j)]); ok = true; } } }
      if (!ok) return; g.lineJoin = 'round'; g.lineCap = 'round';
      [['rgba(3,36,58,0.75)', 7], ['#ffb640', 3.6]].forEach(function (c) { g.beginPath(); pts.forEach(function (p, k) { if (k) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.strokeStyle = c[0]; g.lineWidth = c[1] * s; g.stroke(); });
      pts.forEach(function (p, k) { if (!p[2]) return; g.beginPath(); g.arc(p[0], p[1], (k === 0 ? 5 : 4) * s, 0, 7); g.fillStyle = k === 0 ? '#fff' : (k === pts.length - 1 ? '#7fe6a4' : '#ff7a2e'); g.fill(); g.strokeStyle = '#03293f'; g.lineWidth = 1.6 * s; g.stroke(); });
    }
    function aller(l, id) { if (!D.ouvertLieu(partie, l)) { var i = D.ORDRE_ETAPES.indexOf(l); jeu.message('Un podium au ' + D.EPREUVES[D.ETAPES[D.ORDRE_ETAPES[i - 1]].gp].titre + ' ouvre cette étape', 'info', 2.6); jeu.son('faute'); return; }
      etat = 'voyage'; B.hidden = true; jeu.aller(l, 0, function (err) { if (err) { etat = 'voyage'; if (l !== lieu) { aller(lieu, null); return; } quitter(); return; } lieu = l; partie.lieu = l; sauver(); carte(id); }); }

    // ---------------- le matériel ----------------
    function materiel(vise) {
      etat = 'materiel'; B.className = 'ui t-materiel'; var h = '<header class="t-haut">' + bouton('carte', null, 'Carte', 'ui-retour') + '<h2>Matériel</h2><div class="t-bourse">' + UI.credits(partie.credits) + '</div></header><div class="t-rayons">';
      D.RAYONS.forEach(function (r) {
        h += '<section><h4>' + r[1] + '</h4>';
        D.ORDRE[r[0]].forEach(function (id) {
          var p = D.PIECES[id], a = partie.possede.indexOf(id) >= 0, mis = partie.monte[r[0]] === id;
          h += '<button type="button" class="nv t-piece' + (mis ? ' mis' : '') + (a ? ' a' : '') + '" data-a="piece" data-v="' + id + '">' + UI.silhouette(id) + '<b>' + esc(p.nom) + '</b><small>' + (mis ? 'monté' : (a ? 'à toi' : UI.credits(p.prix))) + '</small></button>';
        }); h += '</section>';
      });
      h += '<section class="t-coloris"><h4>Coloris</h4>'; F.LIVREES.forEach(function (l, n) {
        var a = partie.livrees.indexOf(n) >= 0, ou = D.ORDRE_ETAPES.filter(function (x) { return D.ETAPES[x].livree === n; })[0], css = function (c) { return 'rgb(' + c.map(function (v) { return Math.round(255 * Math.pow(clamp(v, 0, 1), 0.75)); }).join(',') + ')'; };
        h += '<button type="button" class="nv t-couleur' + (partie.livree === n ? ' mis' : '') + (a ? ' a' : '') + '" data-a="couleur" data-v="' + n + '"><i style="background:linear-gradient(100deg,' + css(l.n) + ' 0 12%,' + css(l.a) + ' 12% 42%,' + css(l.c) + ' 42% 58%,' + css(l.b) + ' 58%)"></i><b>' + l.nom + '</b><small>' + (partie.livree === n ? 'en cours' : (a ? 'à toi' : esc('Grand Prix : ' + D.ETAPES[ou].court))) + '</small></button>';
      }); h += '</section></div><div class="t-detail ui-carton"></div>' + touches('');
      B.innerHTML = h; UI.echelle(B); nav.poser(vise ? '[data-v="' + vise + '"]' : '.t-piece.mis'); detail();
    }
    var ancien = nav.surChoix; nav.surChoix = function (e, s) { ancien(e, s); if (etat === 'materiel') detail(); };
    function cle(monte) { return D.cleKit(monte) + (S.physics === 'avance' ? '|A' : ''); }
    function mesurer(monte) { var k = cle(monte); if (mes[k]) return mes[k]; if (!travail || travail.k !== k) travail = { k: k, m: new D.Mesure(P, D.kitSpec(monte), S.physics) }; return null; }
    function detail() {
      var e = nav.cur, z = B.querySelector('.t-detail'); if (!z) return; var a = e && e.getAttribute('data-a'), v = e && e.getAttribute('data-v');
      if (a === 'piece') {
        var p = D.PIECES[v], essai = {}, k, act = mesurer(partie.monte), m; for (k in partie.monte) essai[k] = partie.monte[k]; essai[p.rayon] = v; m = act ? mesurer(essai) : null; var mis = partie.monte[p.rayon] === v, eu = partie.possede.indexOf(v) >= 0;
        var ligne = function (nom, x, y, unite, bas) { var d = x !== null && y !== null && x !== undefined && y !== undefined ? x - y : 0, c = Math.abs(d) < 0.05 ? '' : ((d < 0) === bas ? 'mieux' : 'moins'); return '<div><small>' + nom + '</small><b>' + (x === null || x === undefined ? '…' : D.fr(x, x % 1 ? 1 : 0) + ' ' + unite) + '</b>' + (c ? '<span class="' + c + '">' + (d > 0 ? '+' : '−') + D.fr(Math.abs(d), Math.abs(d) % 1 ? 1 : 0) + '</span>' : '') + '</div>'; };
        z.innerHTML = '<div class="t-dtxt"><b>' + esc(p.nom) + '</b> <small>' + esc(UI.fiches(v)) + '</small><p>' + esc(p.mot) + '</p></div><div class="t-mes">' + ligne('décolle sans pomper dès', m && m.vent, act && act.vent, 'nœuds', true) + ligne('vitesse de pointe par 18 nœuds', m && m.pointe, act && act.pointe, 'nœuds', false) + '</div><div class="t-act">' +
          (mis ? 'Monté sur ta planche' : (eu ? 'Entrée ou A : <b>le monter</b>' : (partie.credits >= p.prix ? 'Entrée ou A : <b>débloquer</b> pour ' + UI.credits(p.prix) : 'Il te manque ' + UI.credits(p.prix - partie.credits)))) + '</div>';
      } else if (a === 'couleur') { var n = +v, q = partie.livrees.indexOf(n) >= 0, ou = D.ORDRE_ETAPES.filter(function (x) { return D.ETAPES[x].livree === n; })[0]; z.innerHTML = '<div class="t-dtxt"><b>Coloris ' + esc(F.LIVREES[n].nom) + '</b><p>' + (q ? 'La wing, la planche, le gilet et le casque.' : 'À gagner : un podium au ' + esc(D.EPREUVES[D.ETAPES[ou].gp].titre) + '.') + '</p></div><div class="t-act">' + (partie.livree === n ? 'C’est le tien en ce moment' : (q ? 'Entrée ou A : <b>le porter</b>' : '')) + '</div>'; }
      else z.innerHTML = '<div class="t-dtxt"><p>Choisis une pièce : tu vois ce qu’elle change avant de la débloquer.</p></div>';
    }
    function piece(id) {
      var p = D.PIECES[id], r; if (partie.monte[p.rayon] === id) return;
      if (partie.possede.indexOf(id) >= 0) { D.monter(partie, id); jeu.son('passage'); } else { r = D.acheter(partie, id); if (!r.ok) { jeu.son('faute'); jeu.message('Il te manque ' + r.manque + ' crédits', 'info', 1.6); return; } jeu.son('arrivee'); jeu.message(p.nom + ' : débloqué !', 'good', 2.2); }
      sauver(); materiel(id);
    }
    function habiller() { R.habiller(R.fig0, F.LIVREES[partie.livree]); }

    // ---------------- une épreuve ----------------
    // le coloris d'un rival : le sien, sauf si le joueur le porte
    function couleur(r) { return r.livree === partie.livree ? 0 : r.livree; }
    function lancer(id, grand) {
      var d = D.EPREUVES[id], E = D.ETAPES[d.lieu], riders; gp = grand || null; dernier = id;
      function vas() {
        jeu.meteo(d); jeu.preparer(); habiller(); sim.setModel(S.physics); sim.setGear(kit()); sim.stance = S.stance;
        riders = [{ nom: 'Toi', livree: partie.livree, humain: true, externe: true, sim: sim, fig: R.fig0, input: jeu.input, pilotage: S.assist }];
        if (d.genre === 'course' || d.genre === 'manche') D.RIVAUX.forEach(function (r) { var n = E.niveau + r.h; riders.push({ nom: r.nom, id: r.id, livree: couleur(r), niveau: n, kit: D.kitSpec(D.kitDe(n, d.vent)) }); });
        course = new C.Course({ def: d, riders: riders, rendu: R, modele: sim, son: jeu.son, rangs: riders.length > 1 }); moi = course.riders[0]; etat = 'course'; B.hidden = true; jeu.reprendre();
      }
      etat = 'voyage'; B.hidden = true; jeu.aller(d.lieu, d.v, function (err) { if (err) { quitter(); return; } vas(); });
    }
    function partir(id) {
      var d = D.EPREUVES[id]; if (!D.ouvert(partie, id)) { jeu.son('faute'); return; } partie.dernier = id; sauver(); jeu.son('top');
      if (d.genre === 'gp') lancer(d.manches[0], { id: id, n: 0, points: {}, livrees: {} }); else lancer(id);
    }
    function terminer() {
      var T = course.tableau(), d = course.def, m = T.filter(function (x) { return x.humain; })[0], res; course.fermer(); etat = 'resultat';
      if (gp) {
        T.forEach(function (x) { gp.points[x.nom] = (gp.points[x.nom] || 0) + (x.rate ? 0 : D.POINTS[x.rang - 1] || 0); }); gp.dernier = T; gp.n++;
        manche(T, d); return;
      }
      var v = d.genre === 'course' ? (m.rate ? null : m.rang) : m.valeur; res = D.enregistrer(partie, d.id, v, S.assist); sauver(); resultat(d, T, m, res, v); son(res.medaille);
    }
    function son(m) { jeu.son(m === 3 ? 'or' : (m ? 'arrivee' : 'faute')); }
    function ouvertures(res) {
      return res.ouvre.map(function (o) { return '<li>' + (o.t === 'epreuve' ? UI.icone(D.EPREUVES[o.id].genre) + 'Nouvelle épreuve : <b>' + esc(D.EPREUVES[o.id].titre) + '</b>' : (o.t === 'lieu' ? UI.icone('monde') + 'Nouvelle étape : <b>' + esc(D.ETAPES[o.id].nom) + '</b>' : '<i class="t-pastille" style="background:' + F.LIVREES[o.n].css + '"></i>Nouveau coloris : <b>' + esc(F.LIVREES[o.n].nom) + '</b>')) + '</li>'; }).join('');
    }
    function lignes(T, points) {
      return '<ol class="ui-rangs">' + T.map(function (x, i) { return '<li class="' + (x.humain ? 'moi' : '') + '"><span>' + (i + 1) + '</span>' + (x.id ? UI.portrait(x.id, x.css) : '<i class="ui-jeton" style="background:' + x.css + '"></i>') + '<b>' + esc(x.nom) + '</b><em>' + esc(points ? x.pts + (x.pts > 1 ? ' points' : ' point') : x.texte) + '</em></li>'; }).join('') + '</ol>';
    }
    function motDe(T, m) { var q = T.filter(function (x) { return x.id; }), r; if (!q.length) return ''; r = q[Math.floor((T.length * 7 + m.rang * 3) % q.length)]; return '<div class="t-mot">' + UI.portrait(r.id, r.css) + '<p>' + esc(APRES[r.id][m.rate || m.rang > 3 ? 0 : (m.rang > 1 ? 1 : 2)]) + '</p></div>'; }
    function resultat(d, T, m, res, v) {
      B.hidden = false; B.className = 'ui t-fin'; UI.echelle(B); var c = d.genre === 'course', s = d.seuils, i, suite = '', h;
      if (!m.rate && res.medaille < 3) for (i = 3 - res.medaille - 1; i >= 0; i--) { suite = 'Pour ' + ['l’or', 'l’argent', 'le bronze'][i] + ' : ' + (c ? 'finis ' + C.ordinal(i + 1) : D.ecrire(d, s[i])); break; }
      h = '<div class="ui-carton t-bilan"><div class="t-genre">' + UI.icone(d.genre) + esc(D.ETAPES[d.lieu].nom) + ' · ' + esc(d.titre) + '</div><div class="t-gros">' + UI.medaille(res.medaille, 'grande') + '<div><h2>' + (m.rate ? esc(D.RAISONS[m.raison] || 'Terminé') : (c ? C.ordinal(m.rang) + ' sur ' + T.length : esc(D.ecrire(d, v)))) + '</h2><p>' + (c && !m.rate ? esc(m.texte) + ' · ' : '') + MEDAILLES[res.medaille] + (res.record && res.avant !== undefined && !m.rate ? ' · <b class="t-neuf">nouveau record</b>' : '') + '</p>' + (suite ? '<small>' + esc(suite) + '</small>' : '') + '</div></div>';
      if (c) h += lignes(T) + motDe(T, m);
      h += '<ul class="t-gains">' + (res.gain ? '<li>' + UI.credits('+' + res.gain) + ' crédits</li>' : '') + ouvertures(res) + '</ul><div class="ui-boutons">' + bouton('carte', null, 'Continuer', 'ui-or') + bouton('encore', null, 'Recommencer', 'ui-b') + bouton('materiel', null, 'Matériel', 'ui-b') + '</div></div>';
      B.innerHTML = h; nav.poser('.ui-boutons .nv');
    }
    function cumul() { var T = course.riders.map(function (r) { return { nom: r.nom, id: r.id, css: r.css, humain: r.humain, pts: gp.points[r.nom] || 0, der: gp.dernier.filter(function (x) { return x.nom === r.nom; })[0].rang }; }); T.sort(function (a, b) { return b.pts - a.pts || a.der - b.der; }); T.forEach(function (x, i) { x.rang = i + 1; }); return T; }
    function manche(T, d) {
      var G = D.EPREUVES[gp.id], n = G.manches.length, fin = gp.n >= n, K = cumul(), m = K.filter(function (x) { return x.humain; })[0], h; gp.table = K;
      B.hidden = false; B.className = 'ui t-fin'; UI.echelle(B);
      if (fin) { podium(G, K, m); return; }
      h = '<div class="ui-carton t-bilan"><div class="t-genre">' + UI.icone('gp') + esc(G.titre) + ' · manche ' + gp.n + ' sur ' + n + '</div><h2>' + esc(d.titre) + '</h2><div class="t-deux"><div><h4>À l’arrivée</h4>' + lignes(T) + '</div><div><h4>Au classement</h4>' + lignes(K, true) + '</div></div><p class="t-suite">Manche suivante : <b>' + esc(D.EPREUVES[G.manches[gp.n]].titre) + '</b>, ' + esc(ventDe(D.EPREUVES[G.manches[gp.n]])) + '</p><div class="ui-boutons">' + bouton('manche', null, 'Manche suivante', 'ui-or') + bouton('abandon', null, 'Abandonner', 'ui-b') + '</div></div>';
      B.innerHTML = h; nav.poser('.ui-boutons .nv'); jeu.son('arrivee');
    }
    function podium(G, K, m) {
      var res = D.enregistrer(partie, G.id, m.rang, S.assist), h; sauver();
      h = '<div class="ui-carton t-bilan t-podium"><div class="t-genre">' + UI.icone('gp') + esc(G.titre) + '</div><h2>' + (m.rang === 1 ? 'Victoire !' : (m.rang < 4 ? 'Sur le podium !' : C.ordinal(m.rang) + ' au classement')) + '</h2><div class="t-marches">' + [1, 0, 2].map(function (i) { var x = K[i]; return '<div class="p' + (i + 1) + (x.humain ? ' moi' : '') + '">' + (x.id ? UI.portrait(x.id, x.css) : '<i class="ui-jeton grand" style="background:' + x.css + '"></i>') + '<b>' + esc(x.nom) + '</b><span>' + (i + 1) + '<small>' + x.pts + ' pts</small></span></div>'; }).join('') + '</div>' + lignes(K.slice(3), true).replace('<ol class="ui-rangs">', '<ol class="ui-rangs" start="4">').replace(/<span>(\d)<\/span>/g, function (_, n) { return '<span>' + (+n + 3) + '</span>'; });
      h += '<ul class="t-gains">' + (res.gain ? '<li>' + UI.credits('+' + res.gain) + ' crédits</li>' : '') + ouvertures(res) + (res.tour ? '<li>' + UI.medaille(3) + '<b>Tu as bouclé le Tour du monde !</b></li>' : '') + '</ul>' + (res.medaille ? '' : '<p class="t-suite">Il faut un podium pour ouvrir la suite. Une autre wing, peut-être ?</p>') + '<div class="ui-boutons">' + (res.ouvre.some(function (o) { return o.t === 'lieu'; }) ? bouton('lieu', res.ouvre.filter(function (o) { return o.t === 'lieu'; })[0].id, 'En route vers ' + esc(D.ETAPES[res.ouvre.filter(function (o) { return o.t === 'lieu'; })[0].id].nom), 'ui-or') : '') + bouton('carte', null, 'Carte', res.ouvre.length ? 'ui-b' : 'ui-or') + bouton('encoregp', null, 'Recommencer', 'ui-b') + '</div></div>';
      B.innerHTML = h; nav.poser('.ui-boutons .nv'); son(res.medaille); gp = null;
    }

    // ---------------- la pause ----------------
    function pause() {
      if (etat !== 'course') return; etat = 'pause'; B.hidden = false; B.className = 'ui t-fin'; UI.echelle(B);
      B.innerHTML = '<div class="ui-carton t-pause"><div class="t-genre">' + UI.icone(course.def.genre === 'manche' ? 'gp' : course.def.genre) + esc(course.def.titre) + '</div><h2>Pause</h2><p>' + esc(course.def.regle) + '</p><div class="ui-boutons debout">' + bouton('reprendre', null, 'Reprendre', 'ui-or') + (gp ? '' : bouton('encore', null, 'Recommencer', 'ui-b')) + bouton('abandon', null, gp ? 'Abandonner le Grand Prix' : 'Abandonner', 'ui-b') + '</div></div>'; nav.poser('.ui-boutons .nv');
    }
    function quitter() { if (course) course.fermer(); course = null; gp = null; etat = 'ferme'; B.hidden = true; B.innerHTML = ''; R.habiller(R.fig0, F.LIVREES[0]); jeu.quitter(1); }

    // ---------------- les boutons ----------------
    B.addEventListener('click', function (ev) {
      var e = ev.target.closest && ev.target.closest('.nv'), a, v; if (!e || e.disabled) return; a = e.getAttribute('data-a'); v = e.getAttribute('data-v');
      if (a === 'accueil') quitter();
      else if (a === 'lieu') { if (v !== lieu || etat !== 'carte') aller(v, null); }
      else if (a === 'epreuve') { if (v !== choix) montrer(v); else partir(v); }
      else if (a === 'partir') partir(v);
      else if (a === 'materiel') { menuDe = 'carte'; materiel(); }
      else if (a === 'pilotage') { S.assist = SUITE[S.assist]; jeu.sauver(); pilote(); B.querySelector('.t-fiche').innerHTML = fiche(choix); }
      else if (a === 'piece') piece(v);
      else if (a === 'couleur') { if (partie.livrees.indexOf(+v) >= 0) { partie.livree = +v; sauver(); jeu.son('passage'); materiel(v); nav.poser('.t-couleur[data-v="' + v + '"]'); detail(); } else jeu.son('faute'); }
      else if (a === 'compris') { if (v && v !== S.assist) { S.assist = v; jeu.sauver(); pilote(); } partie.vu.intro = true; sauver(); jeu.son('passage'); var i = B.querySelector('.t-intro'); if (i) i.parentNode.removeChild(i); etat = 'carte'; montrer(choix, true); }
      else if (a === 'carte') { if (lieu !== partie.lieu) lieu = partie.lieu; retourCarte(); }
      else if (a === 'encore') { course.fermer(); lancer(dernier); }
      else if (a === 'encoregp') partir(partie.dernier);
      else if (a === 'manche') { var g = gp; lancer(D.EPREUVES[g.id].manches[g.n], g); }
      else if (a === 'reprendre') { B.hidden = true; etat = 'course'; jeu.reprendre(); }
      else if (a === 'abandon') { course.fermer(); retourCarte(); }
    });
    // (une manche s'est peut-être courue par un autre vent : on remet le lieu tel qu'on le voit d'habitude)
    function retourCarte() { var l = lieu; etat = 'voyage'; B.hidden = true; jeu.aller(l, 0, function (err) { if (err) { quitter(); return; } carte(partie.dernier && D.medailleDe(partie, partie.dernier) ? null : partie.dernier); }); }
    root.addEventListener('resize', function () { if (etat !== 'ferme' && !B.hidden) u = UI.echelle(B); });

    return {
      nom: 'tour', ouvrir: function () { partie = lire() || partie; lieu = partie.lieu; aller(lieu, partie.dernier && !D.medailleDe(partie, partie.dernier) ? partie.dernier : null); },
      etat: function () { return etat; }, enMer: function () { return etat === 'course'; }, pause: pause, partie: function () { return partie; }, course: function () { return course; },
      titre: function () { return course ? D.ETAPES[course.def.lieu].nom + ' · ' + course.def.titre : ''; },
      // les touches, hors de l'eau
      entree: function (pr, dt) {
        var t; if (etat === 'voyage' || etat === 'ferme') return;
        if (etat === 'carte') {
          if (pr.tabPrev || pr.tabNext) { var L = D.ORDRE_ETAPES, i = L.indexOf(lieu) + (pr.tabNext ? 1 : -1); if (i >= 0 && i < L.length) { aller(L[i], null); return; } }
          if (pr.gp_x) { materiel(); return; } if (pr.back || pr.pause) { quitter(); return; }
          t = manette() ? 'Croix ou stick : choisir · A : partir · LB RB : l’étape · X : matériel · B : accueil' : 'Flèches : choisir · Entrée : partir · Q E : l’étape · Échap : accueil';
        } else if (etat === 'materiel') { if (pr.back || pr.pause) { retourCarte(); return; } t = manette() ? 'Croix ou stick : choisir · A : débloquer ou monter · B : retour' : 'Flèches : choisir · Entrée : débloquer ou monter · Échap : retour'; }
        else if (etat === 'pause') { if (pr.pause || pr.back) { B.hidden = true; etat = 'course'; jeu.reprendre(); return; } }
        else if (etat === 'resultat' && pr.back && !gp) { retourCarte(); return; }
        else if (etat === 'intro' && (pr.back || pr.pause)) { nav.cur.click(); return; }
        if (t) { var z = B.querySelector('.ui-aide'); if (z && z.textContent !== t) z.textContent = t; }
        nav.entree(pr);
        // les mesures du matériel, un essai simulé à la fois
        if (etat === 'materiel' && travail) { if (travail.m.pas()) { mes[travail.k] = travail.m.resultat(); travail = null; try { localStorage.setItem(CLE_MES, JSON.stringify({ v: VERSION_MES, m: mes })); } catch (e) { /* ignoré */ } detail(); } } void dt;
      },
      // la vue à dessiner hors de l'eau ; null : garder l'image précédente (la carte est immobile, inutile de la redessiner à chaque fois)
      image: function (dt) {
        if (etat === 'carte' || etat === 'intro') { var c = camera(dt); tImage += dt; if (!cam.bouge && tImage < 0.05) return null; tImage = 0; return { dt: dt, snap: true, vide: true, noGrid: true, cam: c, centre: [c.tgt[0], c.tgt[2]] }; }
        if (etat === 'materiel') return { dt: dt, snap: false, noGrid: true };
        return { dt: 0, snap: false, noGrid: true, autres: course ? autres() : null, passage: course ? moi.ep.i : 0 };
      },
      commandes: function (ctl, dt) { return course.commandes(moi, ctl, dt); },
      vue: function (view) { view.autres = autres(); view.noGrid = true; view.passage = moi.ep.i; if (moi.net) view.snap = true; return view; },
      enCourse: function (dt, pr) { course.apres(dt); if (pr.pause) { pause(); return; } if (course.phase === 'finie') terminer(); },
      evenement: function (e) { if (course) course.evenement(moi, e); },
      // le coach se tait pendant le départ lancé et après l'arrivée
      conseils: function () { return !!course && course.t > 1.5 && !moi.fini; },
      // pour la carte des instruments (js/hud.js) : le parcours, et les autres riders
      defi: function () { var d = course.def; return { passages: d.passages, i: moi.ep.i, fini: moi.fini, cible: d.cible, rayon: d.rayon, axe: d.axe, marques: d.marques, depart: d.depart, cadre: true }; },
      points: function () { return course.riders.filter(function (r) { return r !== moi; }).map(function (r) { var t = r.sim.tel; return { x: t.O[0], z: t.O[2], cap: t.heading, css: r.css }; }); },
      apres: function () {
        if (etat === 'carte' || etat === 'intro') { poserPions(); tracer(); return; }
        if (!course || (etat !== 'course' && etat !== 'pause')) return;
        course.riders.forEach(function (r) { r.net = false; });
        var s = hud.s, V = { x: 0, y: 0, w: hud.w, h: hud.h, mg: (course.rangs ? 272 : 140) * s, md: 232 * s }, haut; if (etat === 'pause') return;
        course.noms(hud, moi, V, null); course.repere(hud, moi, V, null); haut = course.bandeau(hud, moi, V, false); this.haut = haut; course.annonces(hud, moi, V, haut + (hud.coachShown ? 50 * s : 0)); course.classement(hud, (hud.allege ? 16 : 142) * s, (hud.allege ? 16 : 188) * s, 124 * s);
      },
      hautConseil: function () { return ((this.haut || 88) + 8 * hud.s) * (hud.c.clientWidth || hud.w) / hud.w; }
    };
    function autres() { return course ? course.riders.filter(function (r) { return r !== moi; }).map(function (r) { return { sim: r.sim, fig: r.fig, net: r.net }; }) : []; }
  }
  root.FoilTour = { creer: creer };
})(window);
