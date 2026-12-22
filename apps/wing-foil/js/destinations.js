/*
 * FoilDestinations — l'écran « Où vas-tu naviguer ? »
 * ------------------------------------------------------------------
 * Une carte du monde et ses repères, les fiches des six destinations (js/lieux.js), les trois plans d'eau d'entraînement (js/spots.js), et le
 * détail du lieu choisi : photo, vent (il y en a parfois deux), mer, saison. Tout se fait à la souris, au clavier ou à la manette.
 *
 *   var ecran = FoilDestinations.creer({ boite, mer, conditions(id, k), reglage(), aller(id, k), retour() });
 *   ecran.montrer(id, k) ; ecran.cacher() ; ecran.entree(pressed, manette)
 *
 * Les photos (css/img/lieux/<id>.jpg) sont prises dans le jeu ; elles ne se chargent qu'à la première ouverture.
 */
(function (root) {
  'use strict';
  var L = root.FoilLieux.LIEUX, ORDRE = root.FoilLieux.ORDRE, SPOTS = root.FoilSpots.SPOTS, ESSAIS = ['lagon', 'baie', 'large'];
  var ROSE = ['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-ouest', 'ouest', 'nord-ouest'], RAFALES = ['régulier', 'quelques rafales', 'fortes rafales'];
  var ESSAI = {      // ce que js/spots.js ne dit pas
    lagon: { nom: 'Lagon', spot: 'Derrière le récif', niveau: 'Débutant', mot: 'De l\'eau plate, un vent régulier' },
    baie: { nom: 'Baie', spot: 'Devant Anse-au-Vent', niveau: 'Tous niveaux', mot: 'La première étape du Tour du monde' },
    large: { nom: 'Large', spot: 'Entre les îles', niveau: 'Confirmé', mot: 'Du vent et des vagues à surfer' }
  };
  function rose(d) { return ROSE[Math.round((((d % 360) + 360) % 360) / 45) % 8]; }
  function de(d) { var r = rose(d); return /^[eo]/.test(r) ? 'd\'' + r : 'de ' + r; }      // « d'ouest », « de nord-est »
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }
  // projection de Miller, la même que css/img/monde.svg (outils/monde/monde.py) : de 56° S à 76° N
  function my(p) { return 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * p * Math.PI / 180)); }
  function place(lat, lon) { return [(lon + 180) / 3.6, 100 * (my(76) - my(lat)) / (my(76) - my(-56))]; }

  function creer(o) {
    var B = o.boite, id = 'maui', k = 0, fiches = {}, epingles = {}, det = {}, i, e, q, p, garni = false;
    function fiche(cle, petite) {
      var F = L[cle] || ESSAI[cle], b = el('button', 'dst-fiche' + (petite ? ' petite' : '')); b.type = 'button'; b.setAttribute('data-lieu', cle);
      q = el('span', 'dst-vignette'); b.appendChild(q); b.vignette = q;
      b.title = F.nom + ' — ' + F.mot; p = el('span', 'dst-nom', F.court || F.nom); b.appendChild(p); b.appendChild(el('span', 'dst-pays', L[cle] ? F.region || F.pays.replace(/^.*, /, '') : F.niveau));
      b.addEventListener('click', function () { choisir(cle, 0); b.blur(); }); b.addEventListener('dblclick', function () { choisir(cle, k); partir(); });
      fiches[cle] = b; return b;
    }
    // ----- construction, une seule fois
    var tete = el('div', 'dst-tete'), bRetour = el('button', 'dst-retour', 'Retour'), corps = el('div', 'dst-corps'), gauche = el('div', 'dst-gauche'), monde = el('div', 'dst-monde'), carte = el('div', 'dst-carte'), rang = el('div', 'dst-rang'), rang2 = el('div', 'dst-rang2'), d = el('aside', 'dst-detail');
    bRetour.type = 'button'; bRetour.addEventListener('click', function () { o.retour(); });
    tete.appendChild(bRetour); e = el('h2', '', 'Où vas-tu naviguer ?'); tete.appendChild(e); det.alerte = el('p', 'dst-alerte'); det.alerte.hidden = true; tete.appendChild(det.alerte);
    ORDRE.forEach(function (c) {
      var P = place(L[c].lat, L[c].lon), b = el('button', 'dst-pin'); b.type = 'button'; b.style.left = P[0].toFixed(2) + '%'; b.style.top = P[1].toFixed(2) + '%'; b.setAttribute('data-lieu', c);
      b.appendChild(el('i')); b.appendChild(el('span', '', L[c].nom)); b.addEventListener('click', function () { choisir(c, 0); b.blur(); }); b.addEventListener('dblclick', function () { choisir(c, k); partir(); }); carte.appendChild(b); epingles[c] = b; rang.appendChild(fiche(c));
    });
    rang2.appendChild(el('span', 'dst-lab', 'Plans d\'eau d\'entraînement')); ESSAIS.forEach(function (c) { rang2.appendChild(fiche(c, true)); });
    monde.appendChild(carte); gauche.appendChild(monde); gauche.appendChild(rang); gauche.appendChild(rang2);
    det.photo = el('div', 'dst-photo'); det.niveau = el('span', 'dst-niveau'); det.photo.appendChild(det.niveau);
    det.nom = el('h3', 'dst-titre'); det.lieu = el('p', 'dst-lieu'); det.mot = el('p', 'dst-mot'); det.desc = el('p', 'dst-desc'); det.vents = el('div', 'dst-vents'); det.vtxt = el('p', 'dst-vtxt'); det.faits = el('dl', 'dst-faits'); det.aller = el('button', 'dst-aller', 'Y aller'); det.aller.type = 'button'; det.aide = el('p', 'dst-aide');
    det.aller.addEventListener('click', function () { partir(); });
    var bas = el('div', 'dst-bas'), haut = el('div', 'dst-texte'); [det.nom, det.lieu, det.mot, det.desc, det.vents, det.vtxt, det.faits].forEach(function (x) { haut.appendChild(x); }); bas.appendChild(det.aller); bas.appendChild(det.aide);
    d.appendChild(det.photo); d.appendChild(haut); d.appendChild(bas);
    corps.appendChild(gauche); corps.appendChild(d); B.appendChild(tete); B.appendChild(corps);

    function fait(t, v) { det.faits.appendChild(el('dt', '', t)); det.faits.appendChild(el('dd', '', v)); }
    function choisir(cle, rg) {
      var F = L[cle], E = ESSAI[cle], c, n = F ? F.vents.length : 0, x, r = o.reglage(), idem; id = cle; k = Math.max(0, Math.min(n - 1, rg || 0)); if (k < 0) k = 0; c = o.conditions(id, k); idem = r.spot === id && (!F || r.brise === k);
      for (x in fiches) fiches[x].classList.toggle('actif', x === id); for (x in epingles) epingles[x].classList.toggle('actif', x === id);
      det.photo.style.backgroundImage = 'url("css/img/lieux/' + id + '.jpg")'; det.niveau.textContent = (F || E).niveau;
      det.nom.textContent = (F || E).nom; det.lieu.textContent = F ? F.spot + ' · ' + F.pays : E.spot; det.mot.textContent = (F || E).mot; det.desc.textContent = F ? F.desc : SPOTS[id].desc.replace(/^[^:]*: /, '').replace(/^./, function (s) { return s.toUpperCase(); });
      det.vents.textContent = ''; det.vents.hidden = n < 2;
      if (n > 1) F.vents.forEach(function (v, j) { var b = el('button', 'dst-vent' + (j === k ? ' actif' : ''), v.nom); b.type = 'button'; b.addEventListener('click', function () { choisir(id, j); }); det.vents.appendChild(b); });
      det.vtxt.textContent = F ? F.vents[k].txt : ''; det.vtxt.hidden = !F;
      det.faits.textContent = '';
      // le vent, la mer et les rafales des réglages comptent si c'est déjà le lieu réglé : on dit alors ce que l'on aura vraiment
      var w = idem ? r.wind : c.wind, gu = idem ? r.gust : c.gust, me = idem ? r.sea : c.sea;
      fait('Vent', w + ' nœuds, ' + de(c.windDir) + ', ' + RAFALES[gu] + (idem && (w !== c.wind || gu !== c.gust) ? ' (tes réglages)' : '')); fait('Mer', o.mer[me].label + (idem && me !== c.sea ? ' (tes réglages)' : '')); if (F) fait('Saison', F.saison);
      if (F && fiches[id].scrollIntoView && rang.scrollWidth > rang.clientWidth + 4) rang.scrollLeft = fiches[id].offsetLeft - rang.clientWidth / 2 + fiches[id].offsetWidth / 2;
    }
    function partir() { var r = o.reglage(); o.aller(id, k, !(r.spot === id && (!L[id] || r.brise === k))); }
    function voisin(sens) { var R = L[id] ? ORDRE : ESSAIS, j = (R.indexOf(id) + sens + R.length) % R.length; choisir(R[j], 0); }
    return {
      montrer: function (cle, rg) {
        if (!garni) { garni = true; for (var x in fiches) fiches[x].vignette.style.backgroundImage = 'url("css/img/lieux/' + x + '.jpg")'; }
        det.alerte.hidden = true; B.hidden = false; choisir(cle, rg); d.scrollTop = 0; B.scrollTop = 0;
      },
      cacher: function () { B.hidden = true; },
      alerte: function (t) { det.alerte.textContent = t; det.alerte.hidden = !t; },
      choix: function () { return { id: id, vent: k }; },
      choisir: choisir,
      // les touches et la manette : ← → le lieu, ↑ ↓ la rangée, Q E (LB RB) le vent, Entrée (A) y aller, Échap (B) retour
      entree: function (pr, manette) {
        var g = pr.menuLeft || pr.stickLeft, dr = pr.menuRight || pr.stickRight, h = pr.menuUp || pr.stickUp, b = pr.menuDown || pr.stickDown, F = L[id], a = document.activeElement;
        if ((g || dr || h || b) && a && a !== document.body && a.blur) a.blur();
        if (g) voisin(-1); if (dr) voisin(1);
        if (b && F) choisir(ESSAIS[Math.min(2, Math.floor(ORDRE.indexOf(id) / 2))], 0); else if (h && !F) choisir(ORDRE[ESSAIS.indexOf(id) * 2], 0);
        if ((pr.tabPrev || pr.tabNext) && L[id] && L[id].vents.length > 1) choisir(id, (k + (pr.tabNext ? 1 : L[id].vents.length - 1)) % L[id].vents.length);
        var t = manette ? 'Croix ou stick gauche : choisir' + (L[id] && L[id].vents.length > 1 ? ' · LB RB : l\'autre vent' : '') + ' · A : y aller · B : retour' : 'Flèches : choisir' + (L[id] && L[id].vents.length > 1 ? ' · Q E : l\'autre vent' : '') + ' · Entrée : y aller · Échap : retour';
        if (det.aide.textContent !== t) det.aide.textContent = t;
        if (pr.back || pr.pause) { o.retour(); return; }
        if (pr.accept) { a = document.activeElement; if (a && B.contains(a) && a.tagName === 'BUTTON' && a !== det.aller) a.click(); else partir(); }
      }
    };
  }
  root.FoilDestinations = { creer: creer, rose: rose, de: de, ESSAI: ESSAI };
})(window);
