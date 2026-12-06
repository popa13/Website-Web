/*
 * FoilRecit — « Une saison à Anse-au-Vent » à l'écran : le hameau à pied, les dialogues, la boutique,
 * la carte du port, les défis sur l'eau et leurs résultats.
 * ------------------------------------------------------------------
 * Les règles sont dans js/histoire.js, le plan du hameau et la marche dans js/village.js. Ce fichier ne fait
 * que l'affichage (dans #histoire, par-dessus le rendu) et les commandes. js/game.js lui passe la main :
 *   recit.ouvrir()                 depuis le menu du jeu
 *   recit.image(dt, pr)            à chaque image quand le joueur est à terre ou devant un écran → vue pour le rendu
 *   recit.enCourse(dt, pr)         à chaque image pendant une navigation de l'histoire (après le pas de simulation)
 *   recit.evenement(e)             pour chaque événement de la simulation pendant une navigation
 *   recit.apres(dt)                après le rendu : pose les étiquettes sur le monde (personnages, prochaine marque)
 * et il rappelle le jeu par l'objet `api` : garer(), equiper(fiche), lancer({ vent, kit, depart, titre, defi }),
 * reprendre(), quitter(), message(texte, durée, genre).
 *
 * Tout se dessine dans #histoire, pensé pour 960 × 540 et mis à l'échelle de la fenêtre (facteur k).
 */
(function () {
  'use strict';
  var H = window.FoilHistoire, V = window.FoilVillage, P = window.FoilPhysics, DEG = Math.PI / 180;
  var CLE = 'foilgame.v4.histoire', CLE_MES = 'foilgame.v4.mesures', VERSION_MES = 'physique 3.1';
  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  // ---------- portraits (bustes à plat, mêmes couleurs que les personnages du décor) ----------
  var TETES = {
    odile: { bg: '#24506b', top: '#38618f', skin: '#dba885', hair: '#d2d2d6', x: 'bun', apron: '#d19e47' },
    nour: { bg: '#195257', top: '#1a9ea8', skin: '#b88561', hair: '#1a1412', x: 'tail' },
    basile: { bg: '#5a5122', top: '#f2cc1f', skin: '#dba885', hair: '#dbdbdb', x: 'cap', hat: '#1f2e52', beard: '#eeeee9' },
    ines: { bg: '#5c2525', top: '#e03833', skin: '#cc9975', hair: '#1f1714', x: 'tail' },
    gaspard: { bg: '#1d2b4b', top: '#263a6e', skin: '#9e7052', hair: '#85858a', x: 'captain' }
  };
  var nPortrait = 0;
  function portrait(q, taille) {
    var a = TETES[q], id = 'hp' + (nPortrait++);
    var h = '<svg width="' + taille + '" height="' + taille + '" viewBox="0 0 64 64" style="flex:none;border-radius:50%;border:1.5px solid rgba(255,255,255,0.30)"><defs><clipPath id="' + id + '"><circle cx="32" cy="32" r="32"/></clipPath></defs><g clip-path="url(#' + id + ')">';
    h += '<rect width="64" height="64" fill="' + a.bg + '"/>';
    if (a.x === 'tail') h += '<path d="M41 19 C51 21 52 36 47 45 C47 36 45 29 40 27 Z" fill="' + a.hair + '"/>';
    if (a.x === 'bun') h += '<circle cx="43.5" cy="16" r="5.2" fill="' + a.hair + '"/>';
    h += '<path d="M7 66 C7 49 19 43.5 32 43.5 C45 43.5 57 49 57 66 Z" fill="' + a.top + '"/>';
    if (a.apron) h += '<path d="M24.5 47 L39.5 47 L42 66 L22 66 Z" fill="' + a.apron + '"/><path d="M25 47 L28 40 M39 47 L36 40" stroke="' + a.apron + '" stroke-width="2" fill="none"/>';
    if (a.x === 'captain') h += '<path d="M28 44 L32 51 L36 44 Z" fill="#f2f2ee"/>';
    h += '<rect x="27.5" y="34" width="9" height="11" rx="4" fill="' + a.skin + '"/><ellipse cx="32" cy="27" rx="10.5" ry="12" fill="' + a.skin + '"/>';
    if (a.beard) h += '<path d="M21.8 28 C21.5 43 42.5 43 42.2 28 C39 34.5 25 34.5 21.8 28 Z" fill="' + a.beard + '"/>';
    if (a.x === 'cap') h += '<path d="M21 24 C21 10.5 43 10.5 43 24 Z" fill="' + a.hat + '"/><rect x="19.5" y="22" width="29" height="3.4" rx="1.7" fill="#141b2e"/>';
    else if (a.x === 'captain') h += '<path d="M18.5 20.5 C17.5 9.5 46.5 9.5 45.5 20.5 Z" fill="#f2f2ee"/><rect x="20.5" y="19.3" width="23" height="4.2" fill="#141b2e"/><path d="M20 23.5 L44 23.5 L47.5 26.8 L21 26.8 Z" fill="#0d1322"/><rect x="29.5" y="19.9" width="5" height="3" rx="1" fill="#e2b33c"/>';
    else h += '<path d="M21.2 28 C19.5 11.5 44.5 11.5 42.8 28 C41.5 20.5 36.5 17.2 32 17.2 C27.5 17.2 22.5 20.5 21.2 28 Z" fill="' + a.hair + '"/>';
    h += '<circle cx="28" cy="28" r="1.25" fill="#1b2530"/><circle cx="36" cy="28" r="1.25" fill="#1b2530"/>';
    if (!a.beard) h += '<path d="M28.6 33 Q32 35.6 35.4 33" stroke="#7a4b3a" stroke-width="1.3" fill="none" stroke-linecap="round"/>';
    return h + '</g></svg>';
  }
  function touches() { var h = '', i; for (i = 0; i < arguments.length; i++) h += '<span class="k">' + arguments[i] + '</span>'; return h; }
  function pastilles(d) { return '<span class="med m3"></span>' + H.ecrireSeuil(d, 0) + '<span class="med m2"></span>' + H.ecrireSeuil(d, 1) + '<span class="med m1"></span>' + H.ecrireSeuil(d, 2); }
  var MEDAILLE = ['Pas de médaille', 'Médaille de bronze', 'Médaille d’argent', 'Médaille d’or'];
  function dessinMedaille(m) {
    var c = [['#5d6b78', '#8696a3'], ['#8a5a2c', '#c98a4b'], ['#8e99a3', '#d5dde4'], ['#b9811c', '#f2c544']][m];
    return '<svg width="84" height="96" viewBox="0 0 92 104" style="flex:none"><path d="M24 0 L42 0 L50 38 L36 44 Z" fill="#c8443c"/><path d="M68 0 L50 0 L42 38 L56 44 Z" fill="#2f6fb5"/><circle cx="46" cy="66" r="34" fill="' + c[0] +
      '"/><circle cx="46" cy="66" r="30" fill="' + c[1] + '"/><circle cx="46" cy="66" r="24" fill="none" stroke="' + c[0] + '" stroke-width="1.5"/><path d="M33 72 Q46 46 59 72 Q46 62 33 72 Z" fill="' + c[0] + '"/></svg>';
  }

  function creer(api) {
    var racine = document.getElementById('histoire');
    var sim = api.sim, renderer = api.renderer, input = api.input, S = api.reglages;
    var ile = null, jetee = null;
    api.spot.marks.forEach(function (q) { if (q.village) ile = q; if (q.t === 'pier' && !jetee) jetee = q; });
    var pl = V.plan(ile, jetee), ox = ile.x, oz = ile.z;
    var partie, mesures = {}, etat = 'ferme', ecran = null, k = 1;
    var m = null, cam = { cap: 0, recul: 4.8, haut: 2.5, manuel: 9 }, pnj = {}, ronds = [], proche = null, lieuT = 0, dtImage = 0.016;
    var ep = null, defi = null, attente = 0, poseVue = false, miniT = 0, mini = null, fonduT = 0, apresFondu = null, hautConseil = 0, appareil = '';
    var file = [], mesure = null;                          // mesures de la boutique en attente

    // ---------- sauvegarde ----------
    function lire() { try { return H.valider(JSON.parse(localStorage.getItem(CLE) || 'null')); } catch (e) { return H.nouvellePartie(); } }
    function sauver() { try { localStorage.setItem(CLE, JSON.stringify(partie)); } catch (e) { /* stockage indisponible : la partie dure le temps de la page */ } }
    (function () { try { var o = JSON.parse(localStorage.getItem(CLE_MES) || 'null'); if (o && o.v === VERSION_MES && o.m) mesures = o.m; } catch (e) { mesures = {}; } })();
    function sauverMesures() { try { localStorage.setItem(CLE_MES, JSON.stringify({ v: VERSION_MES, m: mesures })); } catch (e) { /* ignoré */ } }
    partie = lire();
    Object.keys(pl.pnj).forEach(function (n) { pnj[n] = { cap: pl.pnj[n].cap }; ronds.push({ x: pl.pnj[n].x, z: pl.pnj[n].z, r: 0.42 }); });

    // ---------- mise en page ----------
    racine.innerHTML = '<div id="hMonde" hidden></div><div id="hCourse" hidden></div><div id="hEcran"></div><div class="fondu" id="hFondu"></div>';
    var zMonde = document.getElementById('hMonde'), zCourse = document.getElementById('hCourse'), zEcran = document.getElementById('hEcran'), zFondu = document.getElementById('hFondu');
    function $(id) { return document.getElementById(id); }
    function echelle() {
      var W = window.innerWidth, Hh = window.innerHeight;
      k = clamp(Math.min(W / 960, Hh / 540), 0.6, 2.6);
      racine.style.width = (W / k) + 'px'; racine.style.height = (Hh / k) + 'px'; racine.style.transform = 'scale(' + k + ')';
      hautConseil = 0;
    }
    window.addEventListener('resize', echelle); echelle();
    function largeur() { return window.innerWidth / k; }
    function hauteur() { return window.innerHeight / k; }
    function credits() { return '<span class="coin"></span>' + partie.credits + (partie.credits > 1 ? ' crédits' : ' crédit'); }
    function tk(manette, clavier) { return touches(input.device === 'gamepad' ? manette : clavier); }      // la touche de l'appareil en main
    function surface(nom) { for (var i = 0; i < pl.surfaces.length; i++) if (pl.surfaces[i].nom === nom) return pl.surfaces[i]; return null; }
    function cleMes(monte) { return (S.physics === 'avance' ? 'A|' : '') + H.cleKit(monte); }             // les mesures dépendent du modèle physique
    function fondu(fn) { zFondu.classList.add('on'); fonduT = 0.24; apresFondu = fn; }

    // =====================================================================================
    // À pied dans le hameau
    // =====================================================================================
    function matMonde() { var q = pl.materiel; return { x: q.x + ox, y: q.y, z: q.z + oz, cap: q.cap, wing: [q.wing[0] + ox, q.wing[1], q.wing[2] + oz] }; }
    function gens() {                                       // les gens du port, pour le rendu (repère du jeu)
      var o = {}, n; for (n in pl.pnj) o[n] = { x: pl.pnj[n].x + ox, y: pl.pnj[n].y, z: pl.pnj[n].z + oz, cap: pnj[n].cap };
      return o;
    }
    function vue() {
      // pendant un dialogue, la caméra vise plus bas : les deux personnages restent visibles au-dessus du texte
      var vise = etat === 'ecran' && ecran && ecran.genre === 'dialogue' ? 0.1 : 1.25;
      cam.vise = cam.vise === undefined ? vise : cam.vise + (vise - cam.vise) * (1 - Math.exp(-dtImage / 0.25));
      var c = V.camera(pl, m, cam, ronds, dtImage);
      return { dt: dtImage, snap: false, cam: { eye: [c.eye[0] + ox, c.eye[1], c.eye[2] + oz], tgt: [c.tgt[0] + ox, c.tgt[1], c.tgt[2] + oz], fov: 55 },
               pied: { x: m.x + ox, y: m.yVu, z: m.z + oz, cap: m.cap, phase: m.phase, v: m.v }, pnj: gens(), materiel: partie.drapeaux.kit ? matMonde() : null,
               centre: [m.x + ox, m.z + oz], noGrid: true, hud: 'menu' };
    }
    function but() {
      var n = H.boueesPosees(partie);
      if (!partie.drapeaux.kit) return 'Va voir Odile, au grand hangar rouge.';
      if (n === 0) return 'Mets à l’eau à la cale, ou relève un défi : Basile au phare, Inès au bout de la jetée, Gaspard au club.';
      if (n >= 9) return 'Les neuf bouées de la Traversée sont à l’eau. Va voir Gaspard.';
      return 'La Traversée du Phare : ' + n + (n > 1 ? ' bouées remouillées' : ' bouée remouillée') + ' sur 9.';
    }
    function lieu() {
      function pres(p, r) { return (m.x - p[0]) * (m.x - p[0]) + (m.z - p[2]) * (m.z - p[2]) < r * r; }
      if (pl.jetee && V.dansBoite(surface('jetee').boite, m.x, m.z, 0)) return 'La jetée';
      if (V.dansBoite(pl.quai.boite, m.x, m.z, 1.5)) return 'Le parvis du Hangar';
      if (pres([pl.materiel.x, 0, pl.materiel.z], 7)) return 'La cale';
      if (pres(pl.club.rep.P(0, -3, 0), 8)) return 'Le club nautique';
      if (pres(pl.ecole.rep.P(0, -3, 0), 7)) return 'L’école de wing';
      if (pres([0, 0, 0], 12)) return 'Le phare';
      return 'Le hameau';
    }
    function planVillage() {                               // petite carte du hameau, le nord en haut
      var e = 1.22, W = 160, Hh = 150, s, i, d = '', a, r, q;
      function X(x) { return ((x + 112) * e).toFixed(1); } function Z(z) { return ((z + 14) * e).toFixed(1); }
      s = '<svg width="' + W + '" height="' + Hh + '" viewBox="0 0 ' + W + ' ' + Hh + '" style="display:block"><defs><clipPath id="hpv"><rect width="' + W + '" height="' + Hh + '" rx="9"/></clipPath></defs><g clip-path="url(#hpv)"><rect width="' + W + '" height="' + Hh + '" fill="rgba(20,70,104,0.75)"/>';
      for (i = 0; i <= 72; i++) { a = i * 5 * DEG; r = V.islandR(ile.r, ile.seed, a); d += (i ? ' L ' : 'M ') + X(r * Math.cos(a)) + ' ' + Z(r * Math.sin(a)); }
      s += '<path d="' + d + ' Z" fill="#4f8455" stroke="rgba(255,255,255,0.55)" stroke-width="0.8"/>';
      pl.chemins.forEach(function (c) { var dd = ''; c.pts.forEach(function (p, j) { dd += (j ? ' L ' : 'M ') + X(p[0]) + ' ' + Z(p[1]); }); s += '<path d="' + dd + '" fill="none" stroke="#cdbf9a" stroke-width="1.6" stroke-linejoin="round"/>'; });
      if (pl.jetee) { var j0 = pl.jetee.rep.P(pl.jetee.terre, 0, 0), j1 = pl.jetee.rep.P(pl.jetee.len, 0, 0); s += '<path d="M ' + X(j0[0]) + ' ' + Z(j0[2]) + ' L ' + X(j1[0]) + ' ' + Z(j1[2]) + '" stroke="#c9a877" stroke-width="3.2"/>'; }
      s += '<path d="M ' + X(pl.cale.a[0]) + ' ' + Z(pl.cale.a[2]) + ' L ' + X(pl.cale.b[0]) + ' ' + Z(pl.cale.b[2]) + '" stroke="#c4c4c0" stroke-width="3"/>';
      function bati(b, w, dp, col) { var c = b.rep.P(0, dp / 2, 0); s += '<rect x="' + (X(c[0]) - w * e / 2).toFixed(1) + '" y="' + (Z(c[2]) - dp * e / 2).toFixed(1) + '" width="' + (w * e).toFixed(1) + '" height="' + (dp * e).toFixed(1) + '" rx="1" fill="' + col +
        '" transform="rotate(' + (b.rep.face / DEG - 90).toFixed(0) + ' ' + X(c[0]) + ' ' + Z(c[2]) + ')"/>'; }
      pl.maisons.forEach(function (h) { bati(h, h.w, h.d, '#d9d6cc'); });
      bati(pl.hangar, 12, 10, '#b23a30'); bati(pl.ecole, 5, 4, '#38adb8'); bati(pl.club, 8.5, 6, '#f1f1ee');
      s += '<circle cx="' + X(0) + '" cy="' + Z(0) + '" r="4.2" fill="#f4f4f0" stroke="#c8443c" stroke-width="1.6"/>';
      for (q in pl.pnj) s += '<circle cx="' + X(pl.pnj[q].x) + '" cy="' + Z(pl.pnj[q].z) + '" r="6.2" fill="' + TETES[q].top + '" stroke="#fff" stroke-width="1"/><text x="' + X(pl.pnj[q].x) + '" y="' + (parseFloat(Z(pl.pnj[q].z)) + 2.9).toFixed(1) +
        '" text-anchor="middle" font-size="8" font-weight="800" fill="' + (q === 'basile' ? '#1b2530' : '#fff') + '">' + H.GENS[q].nom[0] + '</text>';
      s += '<path id="hMoi" d="M 0 -8 L 5 5 L 0 2 L -5 5 Z" fill="#ffd98a" stroke="#062431" stroke-width="1"/></g></svg>';
      return { svg: s, X: function (x) { return (x + 112) * e; }, Z: function (z) { return (z + 14) * e; } };
    }
    var planV = null;
    function entrerVillage(ou) {
      etat = 'village'; ecran = null; zEcran.innerHTML = ''; zCourse.hidden = true; zMonde.hidden = false; racine.hidden = false;
      renderer.setMarks([]);
      api.garer();
      if (ou || !m) { m = V.nouveauMarcheur(pl, ou || pl.depart); cam.cap = m.cap; cam.vu = undefined; }
      planV = planVillage();
      var h = '<div class="chip" style="left:14px;top:12px;max-width:340px;"><div class="t0">Anse-au-Vent · à pied</div><div class="t1" id="hLieu"></div><div class="dim" id="hBut" style="font-size:11px;margin-top:3px;"></div></div>';
      h += '<div class="chip" style="right:14px;top:12px;text-align:right;"><div style="font-size:15px;font-weight:800;" id="hCred"></div><div style="font-size:11px;margin-top:3px;" id="hMed"></div></div>';
      h += '<div id="hTags">'; Object.keys(pl.pnj).forEach(function (n) { h += '<div class="tag" id="hTag_' + n + '" hidden>' + H.GENS[n].nom + '<small></small><span class="bang" hidden>!</span></div>'; }); h += '<div class="tag" id="hTag_mat" hidden>Ton matériel<small></small></div></div>';
      h += '<div class="chip invite" id="hInvite" hidden></div>';
      h += '<div class="chip" style="left:14px;bottom:14px;padding:5px;">' + planV.svg + '</div>';
      h += '<div class="chip aide" id="hAide"></div>';
      zMonde.innerHTML = h;
      majEntete(); lieuT = 0; appareil = '';
    }
    function majEntete() {
      var c = H.compte(partie);
      if ($('hCred')) $('hCred').innerHTML = credits();
      if ($('hMed')) $('hMed').innerHTML = '<span class="med m3"></span>' + c[3] + '<span class="med m2"></span>' + c[2] + '<span class="med m1"></span>' + c[1];
      if ($('hBut')) $('hBut').textContent = but();
    }
    // un personnage a-t-il du nouveau pour le joueur ?
    function duNeuf(n) {
      if (n === 'odile') return !partie.drapeaux.kit;
      if (n === 'nour' || !partie.drapeaux.kit) return false;
      return H.ORDRE_DEFIS[n].some(function (id) { return H.ouvert(partie, id) && !H.medailleDe(partie, id); });
    }
    function marche() {                                     // commandes de marche : { x : à droite, y : en avant, cam : tourner la caméra }
      var kk = input.keys, pad = input.pad, o = { x: 0, y: 0, cam: 0 };
      if (input.device === 'gamepad' && pad) {
        var mg = Math.sqrt(pad.lx * pad.lx + pad.ly * pad.ly);
        if (mg > 0.18) { var g = Math.min(1, (mg - 0.18) / 0.72) / mg; o.x = pad.lx * g; o.y = -pad.ly * g; }
        if (pad.rsFiable === true && Math.abs(pad.rx) > 0.2) o.cam = pad.rx;      // (un stick droit jamais vu au centre : on ne s'y fie pas)
      } else {
        o.x = (kk.KeyD ? 1 : 0) - (kk.KeyA ? 1 : 0); o.y = clamp((kk.KeyW || kk.ArrowUp ? 1 : 0) - (kk.KeyS || kk.ArrowDown ? 1 : 0), -1, 1);
        o.cam = (kk.ArrowRight ? 1 : 0) - (kk.ArrowLeft ? 1 : 0);
      }
      return o;
    }
    function imageVillage(dt, pr) {
      var mv = marche(), n, q, dx, dz, d, dmin = 1e9, cible;
      if (appareil !== input.device) {                     // l'aide montre les touches de l'appareil en main
        appareil = input.device;
        $('hAide').innerHTML = tk('Stick gauche', 'W A S D') + 'Marcher' + tk('Stick droit', '← →') + 'Regarder' + tk('Y', 'G') + 'Carte' + tk('Start', 'Échap') + 'Menu';
      }
      if (Math.abs(mv.cam) > 0.05) { cam.cap += mv.cam * 2.3 * dt; cam.manuel = 0; } else cam.manuel += dt;
      var fx = Math.sin(cam.cap), fz = -Math.cos(cam.cap);
      V.marcher(pl, m, { dx: fx * mv.y - fz * mv.x, dz: fz * mv.y + fx * mv.x }, dt, ronds);
      if (m.v > 0.6 && cam.manuel > 0.7) { d = V.wrapPi(m.cap - cam.cap); if (Math.abs(d) < 2.3) cam.cap += d * (1 - Math.exp(-dt / 0.8)); }
      proche = null;
      for (n in pl.pnj) {
        q = pl.pnj[n]; dx = m.x - q.x; dz = m.z - q.z; d = Math.sqrt(dx * dx + dz * dz);
        cible = d < 7 ? Math.atan2(dx, -dz) : q.cap;
        pnj[n].cap += V.wrapPi(cible - pnj[n].cap) * (1 - Math.exp(-dt / 0.25));
        if (d < 2.8 && d < dmin) { dmin = d; proche = { type: 'pnj', nom: n }; }
      }
      if (partie.drapeaux.kit) { dx = m.x - pl.materiel.x; dz = m.z - pl.materiel.z; d = Math.sqrt(dx * dx + dz * dz); if (d < 2.7 && d < dmin) proche = { type: 'materiel' }; }
      var v = vue();
      if (pr.accept && proche) { if (proche.type === 'pnj') parler(proche.nom); else ouvrirCale(); }
      else if (pr.feet) ouvrirCarte();
      else if (pr.pause || pr.back) ouvrirMenu();
      return v;
    }
    function majVillage(dt) {
      var n, q, p, el, d, W = largeur(), Hh = hauteur(), inv = $('hInvite');
      lieuT -= dt;
      if (lieuT <= 0) { lieuT = 0.3; $('hLieu').textContent = lieu(); }
      function pose(el, pt, haut, texte, sel, neuf) {
        p = renderer.project(pt);
        var x = p.x / k, y = p.y / k;
        if (p.w < 0.5 || x < 30 || x > W - 30 || y < 70 || y > Hh - 40) { el.hidden = true; return null; }
        el.hidden = false; el.style.left = x.toFixed(1) + 'px'; el.style.top = (y - haut).toFixed(1) + 'px';
        el.classList.toggle('sel', !!sel);
        if (el.children[0].textContent !== texte) el.children[0].textContent = texte;
        if (el.children[1]) el.children[1].hidden = !neuf;
        return [x, y];
      }
      inv.hidden = true;
      for (n in pl.pnj) {
        q = pl.pnj[n]; d = Math.sqrt((m.x - q.x) * (m.x - q.x) + (m.z - q.z) * (m.z - q.z));
        var ici = proche && proche.type === 'pnj' && proche.nom === n;
        el = $('hTag_' + n);
        if (d > 95 && !ici) { el.hidden = true; continue; }
        p = pose(el, [q.x + ox, q.y + 1.97, q.z + oz], ici ? 26 : 5, ici ? H.GENS[n].lieu : Math.round(d) + ' m', ici, duNeuf(n));
        if (ici && p) { inv.hidden = false; inv.innerHTML = tk('A', 'Entrée') + 'Parler'; inv.style.left = p[0].toFixed(1) + 'px'; inv.style.top = (p[1] - 22).toFixed(1) + 'px'; }
      }
      el = $('hTag_mat');
      if (partie.drapeaux.kit) {
        d = Math.sqrt((m.x - pl.materiel.x) * (m.x - pl.materiel.x) + (m.z - pl.materiel.z) * (m.z - pl.materiel.z));
        var la = proche && proche.type === 'materiel';
        if (d > 25 && !la) el.hidden = true;
        else {
          p = pose(el, [pl.materiel.x + ox, pl.materiel.y + 1.35, pl.materiel.z + oz], la ? 26 : 5, la ? H.ligneKit(partie.monte) : Math.round(d) + ' m', la, false);
          if (la && p) { inv.hidden = false; inv.innerHTML = tk('A', 'Entrée') + 'Mettre à l’eau'; inv.style.left = p[0].toFixed(1) + 'px'; inv.style.top = (p[1] - 22).toFixed(1) + 'px'; }
        }
      } else el.hidden = true;
      var moi = $('hMoi'); if (moi) moi.setAttribute('transform', 'translate(' + planV.X(m.x).toFixed(1) + ' ' + planV.Z(m.z).toFixed(1) + ') rotate(' + (m.cap / DEG).toFixed(0) + ')');
    }

    // =====================================================================================
    // Écrans : une liste de choix (flèches ou croix, A ou Entrée), B ou Échap pour revenir
    // =====================================================================================
    // ecran = { genre, choix: [{ t, a, ... }], sel, retour: fonction, horizontal }
    function montrer(e, html) {
      ecran = e; e.sel = e.sel || 0; e.age = 0; etat = 'ecran'; zMonde.hidden = true;
      zEcran.innerHTML = (e.voile === false ? '' : '<div class="voile"></div>') + html;
      marquer();
    }
    function marquer() {
      var l = zEcran.querySelectorAll('[data-i]'), i;
      for (i = 0; i < l.length; i++) l[i].classList.toggle(l[i].classList.contains('it') ? 'sel' : 'on', +l[i].dataset.i === ecran.sel);
    }
    function fermer() { ecran = null; zEcran.innerHTML = ''; etat = 'village'; zMonde.hidden = false; cam.cible = null; cam.manuel = 0; majEntete(); }
    function choix(liste, cls) {
      var h = '', i, c;
      for (i = 0; i < liste.length; i++) { c = liste[i]; h += '<span class="opt' + (c.ferme ? ' off' : '') + '" data-i="' + i + '">' + (c.html || esc(c.t)) + '</span>'; }
      return '<div class="' + (cls || '') + '">' + h + '</div>';
    }
    function imageEcran(pr) {
      var e = ecran, n = e.choix.length;
      if (e.genre === 'boutique') { boutiqueCommandes(pr); return; }
      if (n) {                                               // croix, flèches ou stick gauche, dans les deux sens
        if (pr.menuRight || pr.menuDown || pr.stickRight || pr.stickDown) { e.sel = (e.sel + 1) % n; marquer(); }
        else if (pr.menuLeft || pr.menuUp || pr.stickLeft || pr.stickUp) { e.sel = (e.sel + n - 1) % n; marquer(); }
      }
      if (e.verrou && e.age < e.verrou) return;              // un écran qui surgit en pleine navigation n'obéit pas tout de suite
      if (pr.accept && n) agir(e.choix[e.sel]);
      else if (pr.back || pr.pause) { if (e.retour) e.retour(); else fermer(); }
    }
    racine.addEventListener('click', function (ev) {
      if (!ecran || !ev.target.closest) return;
      var t = ev.target.closest('[data-i]'), r = ev.target.closest('[data-rayon]');
      if (r && ecran.genre === 'boutique') { ecran.rayon = +r.dataset.rayon; ecran.sel = 0; boutique(); return; }
      if (!t) return;
      var deja = ecran.sel === +t.dataset.i;
      ecran.sel = +t.dataset.i;
      if (ecran.genre !== 'boutique') { marquer(); agir(ecran.choix[ecran.sel]); }
      else if (deja) boutiqueAgir(); else boutique();          // à la souris : un clic choisit la pièce, un second l'achète ou la monte
    });
    function agir(c) {
      if (!c) return;
      if (typeof c.a === 'function') { c.a(); return; }
      switch (c.a) {
        case 'fin': fermer(); break;
        case 'kit': partie.drapeaux.kit = true; sauver(); api.equiper(H.kitSpec(partie.monte));
          dire('odile', ['Marché conclu. Le kit t’attend en haut de la cale, à côté de la jetée : c’est là que tu mets à l’eau.',
            'Va voir Basile au phare, Inès au bout de la jetée et Gaspard au club. Ils ont tous quelque chose à te faire faire.'], [{ t: 'Voir le matériel', a: 'boutique' }, { t: 'À plus tard', a: 'fin' }]); break;
        case 'traversee': dire('odile', H.TRAVERSEE, H.dialogue(partie, 'odile').choix.filter(function (x) { return x.a !== 'traversee'; })); break;
        case 'boutique': ecran = { genre: 'boutique', rayon: 0, sel: 0, choix: [] }; boutique(); break;
        case 'aide': aide(function () { parler('nour'); }); break;
        case 'defi': fiche(c.id); break;
        case 'ferme': dire(H.DEFIS[c.id].qui, ['Chaque chose en son temps : rapporte-moi d’abord une médaille du défi précédent.'], H.dialogue(partie, H.DEFIS[c.id].qui).choix); break;
        default: fermer();
      }
    }
    // ---------- dialogue ----------
    function dire(qui, texte, ch) {
      var g = H.GENS[qui], liste = ch.map(function (c) {
        var o = {}, x; for (x in c) o[x] = c[x];
        if (c.a === 'defi') o.html = esc(c.t) + ' <span class="med m' + c.m + '" style="margin:0 0 0 8px"></span>' + (c.neuf ? ' <b class="gold" style="font-size:10px;">NOUVEAU</b>' : '');
        if (c.ferme) o.html = esc(c.t) + ' <span class="dim" style="font-size:10.5px;">· fermé</span>';
        return o;
      });
      var h = '<div class="hc" style="left:70px;right:70px;bottom:22px;padding:14px 18px 12px;"><div class="dit">' + portrait(qui, 78) + '<div style="flex:1;min-width:0;">' +
        '<div><b class="gold" style="font-size:15px;">' + g.nom + '</b> <span class="dim" style="font-size:11px;">· ' + g.role + '</span></div>';
      texte.forEach(function (t) { h += '<p>« ' + esc(t) + ' »</p>'; });
      h += '<div style="text-align:right;margin-top:10px;">' + choix(liste) + '</div></div></div>' +
        '<div class="dim" style="font-size:10.5px;margin-top:7px;text-align:right;">' + tk('Croix', '← →') + 'Choisir' + tk('A', 'Entrée') + 'Répondre' + tk('B', 'Échap') + 'Partir</div></div>';
      montrer({ genre: 'dialogue', choix: liste, horizontal: true, voile: false, sel: 0 }, h);
    }
    function parler(qui) {
      var d = H.dialogue(partie, qui), q = pl.pnj[qui];
      if (m && etat === 'village') {                         // le joueur se tourne vers la personne ; la caméra se décale pour qu'on la voie
        m.cap = Math.atan2(q.x - m.x, -(q.z - m.z)); m.v = 0;
        cam.cible = m.cap + (V.wrapPi(cam.cap - m.cap) < 0 ? -0.55 : 0.55);
      }
      if (d.vu && !partie.drapeaux[d.vu]) { partie.drapeaux[d.vu] = true; sauver(); }
      dire(qui, d.texte, d.choix);
    }
    // ---------- fiche d'un défi ----------
    function ventDuKit() { var r = mesures[cleMes(partie.monte)]; return r && r.vent ? r.vent : null; }
    function fiche(id, retour) {
      var d = H.DEFIS[id], e = partie.defis[id], vm = ventDuKit(), avis = '';
      retour = retour || function () { parler(d.qui); };
      if (vm === null) { demander(partie.monte); avis = '<span class="dim">Calcul du vent minimal de ton matériel…</span>'; }
      else if (vm >= 99) avis = '<span class="bad">Ton matériel ne décolle pas : change de wing ou de foil chez Odile.</span>';
      else if (d.vent < vm - 2) avis = '<span class="bad">Ton matériel décolle sans pomper dès ' + vm + ' nœuds : ce sera très difficile par ' + d.vent + '.</span>';
      else if (d.vent < vm) avis = '<span class="gold">Ton matériel décolle sans pomper dès ' + vm + ' nœuds : par ' + d.vent + ', il faudra pomper.</span>';
      else if (d.vent > vm + 8) avis = '<span class="gold">Ton matériel décolle dès ' + vm + ' nœuds : par ' + d.vent + ', tu seras surtoilé.</span>';
      else avis = '<span class="good">Ton matériel décolle sans pomper dès ' + vm + ' nœuds : bon vent pour lui.</span>';
      var ch = [{ t: 'Retour', a: retour }, { t: 'C’est parti', a: function () { lancerDefi(id); } }];
      var h = '<div class="hc" style="left:50%;top:50%;transform:translate(-50%,-50%);width:620px;padding:16px 22px 14px;">' +
        '<div style="display:flex;gap:14px;align-items:center;">' + portrait(d.qui, 56) + '<div style="flex:1;"><div class="t0">' + H.GENS[d.qui].nom + ' · ' + H.GENRES[d.genre] + '</div><div class="titre">' + esc(d.titre) + '</div></div>' +
        '<div style="text-align:right;"><div class="t0">Vent</div><div style="font-size:17px;font-weight:800;">' + d.vent + ' nœuds</div><div class="dim" style="font-size:10.5px;">de nord-ouest, clapot</div></div></div>' +
        '<p style="font-size:13.5px;line-height:1.45;margin:12px 0 10px;">« ' + esc(d.regle) + ' »</p>' +
        '<div style="display:flex;gap:10px;"><div class="boite"><div class="st">Médailles</div><div style="font-size:12.5px;">' + pastilles(d) + ' <span class="dim">' + (d.mesure === 'temps' ? '' : d.unite + (d.mesure === 'fautes' ? 's' : '')) + '</span></div>' +
        '<div class="dim" style="font-size:10.5px;margin-top:3px;">Or : ' + H.GAINS[3] + ' crédits · argent : ' + H.GAINS[2] + ' · bronze : ' + H.GAINS[1] + (H.BONUS[S.assist] > 1 ? ' · +' + Math.round((H.BONUS[S.assist] - 1) * 100) + ' % en pilotage ' + (S.assist === 'expert' ? 'Expert' : 'Réaliste') : '') + '</div></div>' +
        '<div class="boite"><div class="st">Ton record</div><div style="font-size:12.5px;font-weight:700;">' + (e && e.record !== null ? H.ecrire(d, e.record) + ' <span class="med m' + e.m + '" style="margin:0 0 0 6px"></span>' : 'Pas encore tenté') + '</div>' +
        '<div class="dim" style="font-size:10.5px;margin-top:3px;">' + (e ? e.essais + (e.essais > 1 ? ' tentatives' : ' tentative') : 'Premier essai') + '</div></div></div>' +
        '<div class="boite" style="margin-top:10px;font-size:11.5px;"><div class="st">Ton matériel</div>' + esc(H.ligneKit(partie.monte)) + '<div id="hAvis" style="margin-top:2px;">' + avis + '</div></div>' +
        '<div style="text-align:right;margin-top:12px;">' + choix(ch) + '</div></div>';
      montrer({ genre: 'fiche', id: id, choix: ch, horizontal: true, sel: 1, retour: retour }, h);
    }
    // ---------- carte du port, menu, aide, arrivée ----------
    function allerVoir(n) {
      var q = n === 'cale' ? pl.retour : pl.pnj[n], cap = n === 'cale' ? q.cap : q.cap, x = q.x, z = q.z;
      if (n !== 'cale') { x += Math.sin(q.cap) * 2.3 + Math.cos(q.cap) * 0.5; z += -Math.cos(q.cap) * 2.3 + Math.sin(q.cap) * 0.5; cap = Math.atan2(q.x - x, -(q.z - z)); }
      fondu(function () { m = V.nouveauMarcheur(pl, { x: x, z: z, cap: cap }); cam.cap = cap + (n === 'cale' ? 0 : 0.5); cam.vu = undefined; fermer(); });
    }
    function ouvrirCarte() {
      var c = H.compte(partie), n = H.boueesPosees(partie), ch = [], h;
      Object.keys(pl.pnj).forEach(function (q) {
        var etatQ = q === 'odile' ? (partie.drapeaux.kit ? 'La boutique' : 'Elle t’attend') : (q === 'nour' ? 'Les gestes du wing foil' : (!partie.drapeaux.kit ? 'Va d’abord voir Odile' :
          H.ORDRE_DEFIS[q].map(function (id) { return '<span class="med m' + H.medailleDe(partie, id) + '" style="margin:0 3px 0 0"></span>'; }).join('') + ' ' + H.ORDRE_DEFIS[q].filter(function (id) { return H.ouvert(partie, id); }).length + ' défis ouverts sur 3'));
        ch.push({ a: function () { allerVoir(q); }, html: '<span style="display:flex;align-items:center;gap:10px;">' + portrait(q, 34) + '<span><b style="font-size:13px;">' + H.GENS[q].nom + '</b> <span class="dim" style="font-size:10.5px;">· ' + H.GENS[q].lieu + '</span><br><span class="dim" style="font-size:10.5px;font-weight:500;">' + etatQ + '</span></span></span>' +
          (duNeuf(q) ? '<b class="gold" style="font-size:10px;">NOUVEAU</b>' : '') });
      });
      if (partie.drapeaux.kit) ch.push({ a: function () { allerVoir('cale'); }, html: '<span><b style="font-size:13px;">La cale</b><br><span class="dim" style="font-size:10.5px;font-weight:500;">' + esc(H.ligneKit(partie.monte)) + '</span></span>' });
      h = '<div class="hc" style="left:50%;top:50%;transform:translate(-50%,-50%);width:520px;padding:16px 20px 14px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-start;"><div><div class="t0">Une saison à Anse-au-Vent</div><div class="titre">La carte du port</div></div>' +
        '<div style="text-align:right;"><div style="font-size:15px;font-weight:800;">' + credits() + '</div><div style="font-size:11px;margin-top:3px;"><span class="med m3"></span>' + c[3] + '<span class="med m2"></span>' + c[2] + '<span class="med m1"></span>' + c[1] + '</div></div></div>' +
        '<div class="st" style="margin-top:10px;">La Traversée du Phare</div><div class="bar" style="margin:3px 0;"><i style="width:' + Math.round(n / 9 * 100) + '%"></i></div><div class="dim" style="font-size:10.5px;">' + n + (n > 1 ? ' bouées remouillées' : ' bouée remouillée') + ' sur 9</div>' +
        choix(ch, 'liste') + '<div class="dim" style="font-size:10.5px;margin-top:10px;text-align:right;">' + tk('Croix', '↑ ↓') + 'Choisir' + tk('A', 'Entrée') + 'Y aller' + tk('B', 'Échap') + 'Fermer</div></div>';
      montrer({ genre: 'carte', choix: ch }, h);
    }
    function ouvrirMenu() {
      var ch = [{ t: 'Reprendre', a: 'fin' }, { t: 'La carte du port', a: ouvrirCarte }, { t: 'Les commandes', a: function () { aide(ouvrirMenu); } },
                { t: 'Retour au menu du jeu', a: function () { quitter(); } }, { t: 'Recommencer l’histoire…', a: confirmerEffacement }];
      montrer({ genre: 'menu', choix: ch }, '<div class="hc" style="left:50%;top:50%;transform:translate(-50%,-50%);width:340px;padding:16px 20px 14px;"><div class="t0">Une saison à Anse-au-Vent</div><div class="titre">Pause</div>' +
        '<div class="dim" style="font-size:11px;margin-top:4px;">Ta progression est enregistrée dans ce navigateur. Pilotage ' + ({ assiste: 'Assisté', realiste: 'Réaliste', expert: 'Expert' }[S.assist] || '') +
        (S.physics === 'avance' ? ', physique avancée' : '') + ' : ils se règlent dans le menu du jeu.</div>' + choix(ch, 'liste') + '</div>');
    }
    function confirmerEffacement() {
      var ch = [{ t: 'Non, je garde ma partie', a: ouvrirMenu }, { t: 'Oui, tout effacer', a: function () { partie = H.nouvellePartie(); sauver(); api.equiper(H.kitSpec(partie.monte)); m = null; entrerVillage(); arrivee(); } }];
      montrer({ genre: 'menu', choix: ch, retour: ouvrirMenu }, '<div class="hc" style="left:50%;top:50%;transform:translate(-50%,-50%);width:380px;padding:16px 20px 14px;"><div class="titre">Recommencer l’histoire ?</div>' +
        '<div style="font-size:12.5px;margin-top:6px;">Tes crédits, ton matériel et tes médailles seront effacés.</div>' + choix(ch, 'liste') + '</div>');
    }
    function aide(retour) {
      var ch = [{ t: 'Compris', a: retour || 'fin' }];
      function l(a, b, c) { return '<tr><td style="padding:2px 14px 2px 0;white-space:nowrap;">' + a + '</td><td style="padding:2px 14px 2px 0;color:#cfe0ec;white-space:nowrap;">' + b + '</td><td style="padding:2px 0;color:#cfe0ec;white-space:nowrap;">' + c + '</td></tr>'; }
      var h = '<div class="hc" style="left:50%;top:50%;transform:translate(-50%,-50%);width:800px;padding:16px 22px 14px;"><div class="titre">Les commandes</div>' +
        '<div style="display:flex;gap:30px;margin-top:8px;"><div style="flex:none;"><div class="st">À pied</div><table style="font-size:11.5px;width:auto;">' +
        l('Marcher', 'Stick gauche', 'W A S D') + l('Regarder autour', 'Stick droit', '← →') + l('Parler, mettre à l’eau', 'A', 'Entrée') + l('Carte du port', 'Y', 'G') + l('Menu', 'Start', 'Échap') + '</table></div>' +
        '<div style="flex:none;"><div class="st">Sur l’eau' + (S.manette === 'classique' ? ' · manette classique' : '') + '</div><table style="font-size:11.5px;width:auto;">' +
        (S.manette === 'classique'
          ? l('Pied avant / arrière', 'Stick gauche ↑ ↓', 'W / S') + l('Carre : se pencher au vent', 'Stick gauche ← →', 'A / D') + l('Border / choquer', 'Gâchette droite', 'E / Q') + l('Pomper wing et planche', 'Les deux gâchettes', 'Espace + Maj')
          : (S.manette === 'stick'
              ? l('Descendre / monter', 'Stick gauche ↑ / ↓ : poids avant / arrière', 'W / S : pied avant / arrière') +
                l('Main gauche / main droite', 'LT / RT, dosées', 'E / Q : border / choquer') +
                l('La wing tire / se vide', 'la main arrière / la main avant', 'E / Q') +
                l('Fléchir les jambes', 'LB ou RB', 'Maj')
              : (S.manette === 'gachettes'
                  ? l('Monter / descendre', 'LT / RT', 'S / W : pied arrière / avant') + l('La wing tire / se vide', 'RB / LB', 'E / Q : border / choquer')
                  : l('Pied gauche / pied droit', 'LT / RT', 'W / S : pied avant / arrière') + l('Main gauche / main droite', 'LB / RB', 'E / Q : border / choquer') +
                    l('Monter / descendre', 'le pied arrière / le pied avant', 'S / W') + l('La wing tire / se vide', 'la main arrière / la main avant', 'E / Q'))) +
            l('Mi-puissance', S.manette === 'stick' ? 'LT + RT à fond, ou la main arrière à moitié' : 'LB + RB', '') + l('Tourner : carre au vent', 'Stick gauche ← →', 'A / D') +
            l('Pomper wing et planche', 'LB + RB + LT + RT : tout serrer', 'Espace + Maj')) +
        (S.manette === 'classique' ? l('Placer la wing', 'Stick droit', 'Flèches') : l('Placer la wing', 'elle suit tes mains', 'Flèches') + l('Tourner la caméra', 'Stick droit (clic : recentrer)', '')) +
        l('Changer de mains, de pieds', 'X, Y', 'F, G') + l('Se lever, se mettre à genoux', 'A', 'Entrée') +
        (S.manette === 'classique' ? l('Tout lâcher', 'Relâcher la gâchette', 'X') : '') + l('Pause, rentrer au port', 'Start', 'Échap') + '</table></div></div>' +
        '<div class="dim" style="font-size:11px;margin-top:8px;">' + (S.manette === 'corps' ? 'Le pied avant et la main arrière changent de côté avec les pieds et les mains : l’écran dit qui est qui. ' : '') +
        (S.manette === 'stick' ? 'La main arrière change de côté à chaque changement de mains : l’écran dit qui est qui. ' : '') +
        'En vol, sans carre du côté du vent, la wing t’emmène sous le vent. Le menu du jeu détaille toutes les commandes.</div>' +
        '<div style="text-align:right;margin-top:10px;">' + choix(ch) + '</div></div>';
      montrer({ genre: 'aide', choix: ch, horizontal: true, retour: retour }, h);
    }
    function arrivee() {
      var ch = [{ t: 'Descendre sur la jetée', a: function () { partie.drapeaux.intro = true; sauver(); fermer(); } }];
      montrer({ genre: 'intro', choix: ch, horizontal: true, retour: ch[0].a }, '<div class="hc" style="left:50%;top:50%;transform:translate(-50%,-50%);width:560px;padding:18px 24px 16px;"><div class="t0">Une saison à</div><div class="titre" style="font-size:26px;">Anse-au-Vent</div>' +
        '<p style="font-size:13.5px;line-height:1.5;margin:10px 0 0;">Tu débarques en début de saison, un sac sur l’épaule et pas de matériel. Le hameau tient en dix maisons au pied du phare ; le vent de nord-ouest y souffle chaque après-midi.</p>' +
        '<p style="font-size:13.5px;line-height:1.5;margin:8px 0 0;">Le club du village s’est endormi : sa grande course, la Traversée du Phare, n’a plus été courue depuis qu’une tempête a emporté ses bouées. Commence par le grand hangar rouge. Odile, la marchande, saura quoi faire de toi.</p>' +
        '<div style="text-align:right;margin-top:14px;">' + choix(ch) + '</div></div>');
    }
    // ---------- la cale : mise à l'eau ----------
    function ouvrirCale() {
      var ch = [{ t: 'Balade dans la baie', a: function () { lancerDefi(null); } }];
      if (partie.dernier && H.ouvert(partie, partie.dernier)) ch.push({ t: 'Rejouer : ' + H.DEFIS[partie.dernier].titre, a: function () { fiche(partie.dernier, ouvrirCale); } });
      ch.push({ t: 'Rester à terre', a: 'fin' });
      montrer({ genre: 'cale', choix: ch }, '<div class="hc" style="left:50%;top:50%;transform:translate(-50%,-50%);width:400px;padding:16px 20px 14px;"><div class="t0">La cale</div><div class="titre">Mettre à l’eau</div>' +
        '<div style="font-size:12px;margin-top:6px;">' + esc(H.ligneKit(partie.monte)) + '</div><div class="dim" style="font-size:11px;margin-top:2px;">Vent de nord-ouest, 18 nœuds, clapot. Les défis se prennent auprès de Basile, d’Inès et de Gaspard.</div>' + choix(ch, 'liste') + '</div>');
    }

    // =====================================================================================
    // La boutique d'Odile
    // =====================================================================================
    function demander(monte) {                             // mesure d'un kit par la simulation, en tâche de fond
      var cle = cleMes(monte), i;
      if (mesures[cle] || (mesure && mesure.cle === cle)) return;
      for (i = 0; i < file.length; i++) if (file[i].cle === cle) return;
      var c = {}, r; for (r in monte) c[r] = monte[r];
      file.push({ cle: cle, monte: c, modele: S.physics });
    }
    function mesurer() {                                    // un essai simulé par image, jamais pendant la navigation
      if (!mesure) { if (!file.length) return; var f = file.shift(); mesure = { cle: f.cle, job: new H.Mesure(P, H.kitSpec(f.monte), f.modele) }; }
      if (mesure.job.pas()) {
        mesures[mesure.cle] = mesure.job.resultat(); mesure = null; sauverMesures();
        if (ecran && ecran.genre === 'boutique') boutique(true);
        else if (ecran && ecran.genre === 'fiche') fiche(ecran.id, ecran.retour);
      }
    }
    function silhouette(id) {                               // dessin de la pièce, à l'échelle dans son rayon
      var p = H.PIECES[id], s = p.spec, col = { wing: '#27c9c9', foil: '#e9b949', planche: '#f2f2ee', mat: '#9fb4c4', stab: '#e06a4e' }[p.rayon], d = '', i, u, e, w, c;
      if (p.rayon === 'foil' || p.rayon === 'stab') {
        var S2 = (s.foilArea || s.stabArea) / 10000, AR = s.foilAR || 7, b = Math.sqrt(AR * S2), c0 = 4 * S2 / (Math.PI * b), ech = p.rayon === 'foil' ? 118 : 190;
        w = b * ech; c = c0 * ech;
        for (i = 0; i <= 24; i++) { u = -1 + 2 * i / 24; e = Math.sqrt(Math.max(0, 1 - u * u)); d += (i ? ' L ' : 'M ') + (66 + u * w / 2).toFixed(1) + ' ' + (14 + c * 0.30 * (1 - e) + 0.18 * c * u * u).toFixed(1); }
        for (i = 24; i >= 0; i--) { u = -1 + 2 * i / 24; e = Math.sqrt(Math.max(0, 1 - u * u)); d += ' L ' + (66 + u * w / 2).toFixed(1) + ' ' + (14 + c * 0.30 + c * 0.70 * e + 0.18 * c * u * u).toFixed(1); }
        return '<svg width="132" height="50" viewBox="0 0 132 50"><path d="' + d + ' Z" fill="' + col + '" stroke="rgba(255,255,255,0.55)" stroke-width="1"/></svg>';
      }
      if (p.rayon === 'wing') {                             // demi-lune : l'envergure suit la racine de la surface
        w = Math.sqrt(2.05 * s.wingArea) * 30; c = s.wingArea / Math.sqrt(2.05 * s.wingArea) * 26;
        return '<svg width="132" height="50" viewBox="0 0 132 50"><path d="M ' + (66 - w / 2) + ' 40 Q 66 ' + (40 - c * 1.5) + ' ' + (66 + w / 2) + ' 40 Q 66 ' + (40 - c * 0.45) + ' ' + (66 - w / 2) + ' 40 Z" fill="' + col + '" stroke="rgba(255,255,255,0.55)" stroke-width="1"/></svg>';
      }
      if (p.rayon === 'planche') {
        w = s.boardLen * 0.58; c = clamp(0.36 + 0.0031 * s.boardVol, 0.46, 0.86) * 58;
        return '<svg width="132" height="50" viewBox="0 0 132 50"><rect x="' + (66 - w / 2) + '" y="' + (25 - c / 2) + '" width="' + w + '" height="' + c + '" rx="' + (c * 0.42) + '" fill="' + col + '" stroke="rgba(255,255,255,0.55)" stroke-width="1"/></svg>';
      }
      w = s.mastLen * 0.42;
      return '<svg width="132" height="50" viewBox="0 0 132 50"><rect x="63.5" y="' + (46 - w) + '" width="5" height="' + w + '" rx="2" fill="' + col + '"/><rect x="48" y="44" width="36" height="3" rx="1.5" fill="' + col + '"/></svg>';
    }
    function fiches(id) {                                   // caractéristiques d'une pièce, en clair
      var s = H.PIECES[id].spec;
      if (s.wingArea) return H.fr(s.wingArea, s.wingArea % 1 ? 1 : 0) + ' m² · envergure ' + H.fr(Math.sqrt(2.05 * s.wingArea), 1) + ' m';
      if (s.foilArea) return s.foilArea + ' cm² · allongement ' + H.fr(s.foilAR, 1);
      if (s.boardVol) return s.boardVol + ' litres · ' + s.boardLen + ' cm';
      if (s.mastLen) return s.mastLen + ' cm';
      return s.stabArea + ' cm² · calage ' + H.fr(s.stabInc, 1) + '°';
    }
    function avec(id) { var c = {}, r; for (r in partie.monte) c[r] = partie.monte[r]; c[H.PIECES[id].rayon] = id; return c; }
    function boutique(garde) {
      var e = ecran, ray = H.RAYONS[e.rayon][0], ids = H.ORDRE[ray], h, i;
      e.ids = ids; if (!garde) e.confirme = null;
      e.sel = clamp(e.sel, 0, ids.length - 1);
      h = '<div class="voile"></div><div class="hc" style="left:36px;right:36px;top:24px;bottom:24px;display:flex;flex-direction:column;">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-start;"><div><div class="t0">Anse-au-Vent · chez Odile</div><div class="titre">Le Hangar</div></div>' +
        '<div style="text-align:right;"><div style="font-size:17px;font-weight:800;">' + credits() + '</div><div class="dim" style="font-size:10.5px;">Odile reprend à moitié prix ce que tu ne montes plus</div></div></div><div style="margin:9px 0 9px;">';
      for (i = 0; i < H.RAYONS.length; i++) h += '<span class="seg' + (i === e.rayon ? ' on' : '') + '" data-rayon="' + i + '">' + H.RAYONS[i][1] + '</span>';
      h += '</div><div style="display:flex;gap:9px;flex:1;min-height:0;">';
      ids.forEach(function (id, j) {
        var p = H.PIECES[id], kit = avec(id), spec = H.kitSpec(kit), geo = P.buildGeometry(spec), ms = mesures[cleMes(kit)], a = partie.possede.indexOf(id) >= 0, mo = partie.monte[ray] === id, bouton;
        if (!ms) demander(kit);
        if (mo) bouton = '<div class="btn mis">Dans ton kit</div>';
        else if (a) bouton = '<div class="btn">' + (p.ecole ? 'École' : 'À toi') + ' · l’utiliser</div>';
        else if (partie.credits >= p.prix) bouton = '<div class="btn buy"><span class="coin"></span>' + p.prix + ' · Acheter</div>';
        else bouton = '<div class="btn no"><span class="coin" style="opacity:.6"></span>' + p.prix + ' crédits</div>';
        var vol = geo.vStall / H.KN;
        h += '<div class="it" data-i="' + j + '"><div style="text-align:center;height:52px;">' + silhouette(id) + '</div><div class="nm">' + esc(p.nom) + '</div><div class="sp">' + fiches(id) + '</div>' +
          '<div class="ms"><span class="dim">Vole dès</span><span><b>' + H.fr(vol, 1) + '</b> nœuds</span></div><div class="bar"><i style="width:' + Math.round(clamp((9.5 - vol) / 5, 0.04, 1) * 100) + '%;background:#4fd68a"></i></div>' +
          '<div class="ms"><span class="dim">Vent mini</span><span>' + (ms ? (ms.vent >= 99 ? '<b class="bad">ne décolle pas</b>' : '<b>' + ms.vent + '</b> nœuds') : '<span class="dim">calcul…</span>') + '</span></div><div class="bar"><i style="width:' + (ms && ms.vent < 99 ? Math.round(clamp((24 - ms.vent) / 13, 0.04, 1) * 100) : 0) + '%;background:#ffc14d"></i></div>' +
          '<div class="ms"><span class="dim">Pointe</span><span>' + (ms ? (ms.pointe ? '<b>' + H.fr(ms.pointe, 1) + '</b> nœuds' : '<b class="bad">ne tient pas</b>') : '<span class="dim">calcul…</span>') + '</span></div><div class="bar" style="margin-bottom:8px;"><i style="width:' + (ms && ms.pointe ? Math.round(clamp((ms.pointe - 12) / 9, 0.04, 1) * 100) : 0) + '%;background:#55b7ff"></i></div>' +
          bouton + '</div>';
      });
      var id = ids[e.sel], p = H.PIECES[id], possede = partie.possede.indexOf(id) >= 0, monte = partie.monte[ray] === id, mv = mesures[cleMes(partie.monte)], vend = possede && !monte && !p.ecole;
      if (!mv) demander(partie.monte);
      h += '</div><div style="display:flex;gap:12px;margin-top:10px;align-items:stretch;"><div class="boite" style="flex:1.2;display:flex;gap:10px;align-items:center;">' + portrait('odile', 44) +
        '<div style="font-size:12.5px;line-height:1.4;"><b class="gold">Odile</b> — « ' + esc(e.confirme === id ? 'Je te ' + (ray === 'wing' || ray === 'planche' ? 'la' : 'le') + ' reprends ' + H.reprise(id) + ' crédits. Appuie encore pour me ' + (ray === 'wing' || ray === 'planche' ? 'la' : 'le') + ' laisser.' : p.mot) + ' »</div></div>' +
        '<div class="boite" style="font-size:11px;"><div class="st">Ton matériel</div>' + esc(H.ligneKit(partie.monte)) + '<div class="dim" style="margin-top:2px;">' +
        (mv ? (mv.vent >= 99 ? 'Il ne décolle pas, même par 32 nœuds.' : 'Il décolle sans pomper dès <b style="color:#f4f8fb">' + mv.vent + ' nœuds</b>' + (mv.pointe ? ', et tient <b style="color:#f4f8fb">' + H.fr(mv.pointe, 1) + ' nœuds</b> par 18 nœuds de vent.' : '.')) : 'Odile fait ses calculs…') +
        '</div></div></div><div class="dim" style="font-size:10px;margin-top:7px;white-space:nowrap;">Vole dès : vitesse de décollage · Vent mini : pour décoller sans pomper · Pointe : vitesse tenue par 18 nœuds de vent' + (S.physics === 'avance' ? ' · physique avancée' : '') + '</div>' +
        '<div class="dim" style="font-size:10.5px;margin-top:5px;text-align:right;white-space:nowrap;">' + tk('Croix', '← →') + 'Pièce' + tk('LB RB', 'Q E') + 'Rayon' + (monte ? '' : tk('A', 'Entrée') + (possede ? 'Utiliser' : (partie.credits >= p.prix ? 'Acheter' : 'Il manque ' + (p.prix - partie.credits) + ' crédits'))) +
        (vend ? tk('X', 'F') + 'Revendre (+' + H.reprise(id) + ')' : '') + tk('B', 'Échap') + 'Retour</div></div>';
      zEcran.innerHTML = h; etat = 'ecran'; zMonde.hidden = true; marquer();
    }
    function boutiqueAgir() {
      var e = ecran, id = e.ids[e.sel], r;
      if (partie.possede.indexOf(id) >= 0) r = H.monter(partie, id); else r = H.acheter(partie, id);
      if (r.ok) { sauver(); api.equiper(H.kitSpec(partie.monte)); }
      boutique();
    }
    function boutiqueCommandes(pr) {
      var e = ecran, n = e.ids.length, id = e.ids[e.sel], p = H.PIECES[id];
      if (pr.menuRight || pr.stickRight) { e.sel = (e.sel + 1) % n; boutique(); }
      else if (pr.menuLeft || pr.stickLeft) { e.sel = (e.sel + n - 1) % n; boutique(); }
      else if (pr.tabNext || pr.menuDown || pr.stickDown) { e.rayon = (e.rayon + 1) % H.RAYONS.length; e.sel = 0; boutique(); }
      else if (pr.tabPrev || pr.menuUp || pr.stickUp) { e.rayon = (e.rayon + H.RAYONS.length - 1) % H.RAYONS.length; e.sel = 0; boutique(); }
      else if (pr.accept) boutiqueAgir();
      else if (pr.flip && partie.possede.indexOf(id) >= 0 && !p.ecole && partie.monte[p.rayon] !== id) {
        if (e.confirme === id) { H.revendre(partie, id); sauver(); boutique(); } else { e.confirme = id; boutique(true); }
      } else if (pr.back || pr.pause) parler('odile');
    }

    // =====================================================================================
    // Sur l'eau : un défi, ou une balade dans la baie
    // =====================================================================================
    function lancerDefi(id) {
      fondu(function () {
        defi = id ? H.DEFIS[id] : null; ep = defi ? new H.Epreuve(defi) : null; attente = 0; poseVue = false; hautConseil = 0;
        ecran = null; zEcran.innerHTML = ''; zMonde.hidden = true; zCourse.hidden = false; etat = 'course';
        renderer.setMarks(defi ? defi.marques : [], H.VENT * DEG);
        api.lancer({ vent: defi ? defi.vent : 18, kit: H.kitSpec(partie.monte), depart: defi ? defi.depart : { x: 303, z: -263, cap: 225, genoux: true },
                     titre: defi ? defi.titre : 'Balade dans la baie', defi: !!defi });
        var unite = defi ? (defi.mesure === 'temps' ? '' : defi.unite + (defi.mesure === 'fautes' ? 's' : '')) : '';
        var h = '<div class="chip bandeau" id="hBandeau"><div style="display:flex;align-items:center;gap:9px;">' + (defi ? portrait(defi.qui, 30) : '') + '<div style="flex:1;"><div class="t0">' + (defi ? H.GENS[defi.qui].nom + ' · ' + H.GENRES[defi.genre] : 'Anse-au-Vent') + '</div>' +
          '<div style="font-size:14px;font-weight:800;line-height:1.15;">' + esc(defi ? defi.titre : 'Balade dans la baie') + '</div></div>' + (defi ? '<div style="text-align:right;"><div class="big" id="hGros"></div><div class="t0" id="hSous"></div></div>' : '') + '</div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:18px;margin-top:6px;font-size:11px;white-space:nowrap;">' +
          (defi ? '<span>' + pastilles(defi) + ' <span class="dim">' + unite + '</span></span><span class="dim" id="hLigne"></span>'
                : '<span class="dim">Vent de nord-ouest, 18 nœuds, clapot</span><span class="dim">' + tk('Start', 'Échap') + 'Rentrer au port</span>') +
          '</div><div class="bar" id="hBarre" style="margin-top:5px;" hidden><i style="width:0;background:#ffc14d"></i></div></div>' +
          '<div class="lbl" id="hLbl" hidden><span></span><i></i></div>' +
          (defi && (defi.passages.length || defi.cible) ? '<div class="chip" id="hMini" style="right:12px;top:226px;padding:5px;"></div>' : '');
        zCourse.innerHTML = h;
        mini = null; miniT = 0; if ($('hMini')) construireMini();
        if (defi) api.message(defi.type === 'parcours' || defi.type === 'alignement' ? 'Le chrono part à la première porte' : 'C’est parti !', 3);
      });
    }
    function evenement(e) { if (e.type === 'touchdown') poseVue = true; }
    // petite carte du défi : les marques, la trace du joueur, le vent ; le nord en haut
    function construireMini() {
      var pts = [], e = 1, x0, z0, W = 152, Hh = 124, s, d = defi;
      d.passages.forEach(function (p) { pts.push(p.a); if (p.genre !== 'virage') pts.push(p.b); });
      if (d.cible) pts.push(d.cible);
      pts.push([d.depart.x, d.depart.z]);
      var xa = 1e9, xb = -1e9, za = 1e9, zb = -1e9;
      pts.forEach(function (p) { xa = Math.min(xa, p[0]); xb = Math.max(xb, p[0]); za = Math.min(za, p[1]); zb = Math.max(zb, p[1]); });
      e = Math.min((W - 34) / Math.max(40, xb - xa), (Hh - 34) / Math.max(40, zb - za)); x0 = (xa + xb) / 2 - W / 2 / e; z0 = (za + zb) / 2 - Hh / 2 / e;
      function X(x) { return ((x - x0) * e).toFixed(1); } function Z(z) { return ((z - z0) * e).toFixed(1); }
      s = '<svg width="' + W + '" height="' + Hh + '" viewBox="0 0 ' + W + ' ' + Hh + '" style="display:block"><defs><clipPath id="hpm"><rect width="' + W + '" height="' + Hh + '" rx="9"/></clipPath></defs><g clip-path="url(#hpm)"><rect width="' + W + '" height="' + Hh + '" fill="rgba(20,70,104,0.55)"/>';
      var c = '', i, a, r;                                  // le contour de la pointe du phare
      for (i = 0; i <= 48; i++) { a = i * 7.5 * DEG; r = V.islandR(ile.r, ile.seed, a); c += (i ? ' L ' : 'M ') + X(ile.x + r * Math.cos(a)) + ' ' + Z(ile.z + r * Math.sin(a)); }
      s += '<path d="' + c + ' Z" fill="#4f8455" stroke="rgba(255,255,255,0.5)" stroke-width="0.7"/><circle cx="' + X(ile.x) + '" cy="' + Z(ile.z) + '" r="1.7" fill="#fff"/>';
      if (jetee) s += '<path d="M ' + X(jetee.x) + ' ' + Z(jetee.z) + ' L ' + X(jetee.x + Math.sin(jetee.dir * DEG) * jetee.len) + ' ' + Z(jetee.z - Math.cos(jetee.dir * DEG) * jetee.len) + '" stroke="#c9a877" stroke-width="1.6"/>';
      if (d.axe) s += '<path d="M ' + X(d.axe[0][0]) + ' ' + Z(d.axe[0][1]) + ' L ' + X(d.axe[1][0]) + ' ' + Z(d.axe[1][1]) + '" stroke="rgba(255,255,255,0.7)" stroke-width="1" stroke-dasharray="3 3"/>';
      s += '<path id="hTrace" d="" fill="none" stroke="#27c9c9" stroke-width="1.5" stroke-linejoin="round"/>';
      d.passages.forEach(function (p) {
        if (p.genre === 'virage') s += '<circle cx="' + X(p.a[0]) + '" cy="' + Z(p.a[1]) + '" r="5.4" fill="#fa6b10" stroke="#fff" stroke-width="0.8"/><text x="' + X(p.a[0]) + '" y="' + (parseFloat(Z(p.a[1])) + 2.8).toFixed(1) + '" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fff">' + p.nom.replace(/\D/g, '') + '</text>';
        else s += '<path d="M ' + X(p.a[0]) + ' ' + Z(p.a[1]) + ' L ' + X(p.b[0]) + ' ' + Z(p.b[1]) + '" stroke="#ffc14d" stroke-width="2.4" stroke-linecap="round"/>';
      });
      if (d.cible) s += '<circle cx="' + X(d.cible[0]) + '" cy="' + Z(d.cible[1]) + '" r="' + Math.max(3, d.rayon * e).toFixed(1) + '" fill="rgba(255,193,77,0.25)" stroke="#ffc14d" stroke-width="1.4"/><circle cx="' + X(d.cible[0]) + '" cy="' + Z(d.cible[1]) + '" r="1.5" fill="#ffc14d"/>';
      // flèche du vent : il vient du nord-ouest et souffle vers le sud-est
      s += '<g transform="translate(16 18) rotate(' + (H.VENT + 180) + ')"><path d="M 0 8 L 0 -8 M -3.5 -3.5 L 0 -9 L 3.5 -3.5" stroke="#ffd98a" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><text x="29" y="15" font-size="7.5" fill="#ffd98a" font-weight="700">vent</text>';
      s += '<path id="hMoi2" d="M 0 -7 L 4.5 4.5 L 0 2 L -4.5 4.5 Z" fill="#fff" stroke="#062431" stroke-width="0.8"/></g></svg>';
      $('hMini').innerHTML = s;
      mini = { X: function (x) { return (x - x0) * e; }, Z: function (z) { return (z - z0) * e; } };
    }
    // une image de navigation (le jeu vient de faire avancer la simulation)
    function enCourse(dt, pr) {
      var t = sim.tel, O = t.O, i, ev;
      if (pr.pause) { pause(); return; }
      if (attente > 0) { attente -= dt; if (attente <= 0) resultat(); return; }
      if (ep && O) {
        ev = ep.pas({ x: O[0], z: O[2], v: t.speed || 0, vol: !!t.flying, chute: !!sim.crashed, posture: t.posture, pose: poseVue }, dt); poseVue = false;
        for (i = 0; i < ev.length; i++) {
          if (ev[i].type === 'depart' && (defi.type === 'parcours' || defi.type === 'alignement')) api.message('Chrono lancé !', 1.6);
          else if (ev[i].type === 'passage' && ep.etat === 'course' && ev[i].i > 0 && !ev[i].manque) api.message(ev[i].nom + (ev[i].nom.indexOf('Bouée') === 0 ? ' virée' : ' passée'), 1.6, 'good');
          else if (ev[i].type === 'faute') { api.message({ touches: 'Bouée touchée : une faute', manques: 'Porte manquée : une faute', poses: 'Planche posée : une faute' }[ev[i].genre], 2, 'bad'); input.rumble(0.5, 0.5, 160); }
          else if (ev[i].type === 'fini') { attente = 0.7; api.message('Terminé !', 1.6, 'good'); }
          else if (ev[i].type === 'rate') attente = ev[i].raison === 'chute' ? 1.8 : 0.7;
        }
      }
      if (defi) majCourse(dt);
    }
    function majCourse(dt) {
      var t = sim.tel, O = t.O, d = defi, gros = $('hGros'), sous = $('hSous'), ligne = $('hLigne'), barre = $('hBarre'), txt = '', s2 = '', l = '', dd;
      if (!O || !gros) return;
      var n = d.passages.length;
      if (ep.etat === 'fini' || ep.etat === 'rate') {        // la tentative est terminée : le bandeau garde le résultat
        txt = ep.etat === 'fini' ? H.ecrire(d, ep.valeur) : '—'; s2 = ep.etat === 'fini' ? 'résultat' : 'défi manqué'; l = ep.etat === 'fini' ? 'Terminé' : esc(H.RAISONS[ep.raison] || '');
      } else if (d.type === 'parcours' && d.mesure === 'temps') {
        txt = ep.t0 === null ? '0:00,0' : H.temps(ep.chrono); s2 = 'chrono';
        var nb = d.passages.filter(function (q) { return q.genre === 'virage'; }).length, fait = d.passages.slice(0, ep.i).filter(function (q) { return q.genre === 'virage'; }).length;
        l = ep.t0 === null ? 'Coupe la ligne de départ' : (nb ? (fait >= nb ? 'Toutes les bouées virées : à la ligne !' : 'Bouée ' + (fait + 1) + ' sur ' + nb + ', à laisser à ' + d.cote) : 'L’arrivée est à 300 m au vent');
      } else if (d.type === 'parcours' && d.mesure === 'vitesse') {
        txt = ep.etat === 'course' ? H.fr(ep.moy, 1) : '—'; s2 = 'nœuds de moyenne';
        dd = ep.etat === 'course' ? Math.max(0, d.longueur - ep.chrono * ep.moy * H.KN) : d.longueur;
        l = ep.etat === 'course' ? H.fr(ep.chrono, 1) + ' s · reste <b style="color:#f4f8fb">' + Math.round(dd / 5) * 5 + ' m</b>' : 'Entre dans la base entre les bouées rouges';
        barre.hidden = false; barre.firstChild.style.width = Math.round(100 * (1 - dd / d.longueur)) + '%';
      } else if (d.mesure === 'fautes') {
        txt = ep.i + ' / ' + n; s2 = 'portes passées';
        l = (ep.t0 === null ? '' : H.temps(ep.chrono) + ' · ') + (ep.fautes ? '<b class="bad">' + ep.fautes + (ep.fautes > 1 ? ' fautes' : ' faute') + '</b>' : '<b class="good">aucune faute</b>');
      } else if (d.type === 'alignement') {
        txt = ep.etat === 'course' ? H.fr(Math.abs(ep.ecart), 1) + ' m' : '—'; s2 = ep.etat === 'course' ? (Math.abs(ep.ecart) < 0.5 ? 'sur la ligne' : (ep.ecart > 0 ? 'trop à droite' : 'trop à gauche')) : 'écart à la ligne';
        l = ep.etat === 'course' ? 'Plus grand écart : <b style="color:#f4f8fb">' + H.fr(ep.ecartMax, 1) + ' m</b>' : 'Entre par la porte aux fanions rouges';
      } else if (d.type === 'accostage') {
        txt = Math.round(ep.dCible || 0) + ' m'; s2 = 'de la cible';
        l = H.fr(t.speedKn || 0, 1) + ' nœuds · ' + (t.flying ? 'en vol' : (t.posture === 'kneel' ? 'à genoux' : (t.posture === 'swim' ? 'dans l’eau' : 'sur l’eau'))) + ((ep.dCible || 99) <= d.zone ? ' · <b class="good">dans la zone</b>' : '');
      } else if (d.type === 'dix') {
        txt = H.fr(ep.meilleur, 1); s2 = 'nœuds · meilleure moyenne';
        l = 'En ce moment : <b style="color:#f4f8fb">' + (ep.moy ? H.fr(ep.moy, 1) : '—') + '</b> · reste ' + H.temps(Math.max(0, d.duree - ep.chrono)).replace(/,\d$/, '');
        barre.hidden = false; barre.firstChild.style.width = Math.round(100 * clamp(ep.chrono / d.duree, 0, 1)) + '%';
      }
      if (gros.textContent !== txt) gros.textContent = txt;
      if (sous.textContent !== s2) sous.textContent = s2;
      if (ligne.dataset.l !== l) { ligne.dataset.l = l; ligne.innerHTML = l; }
      miniT -= dt;
      if (miniT <= 0) {
        miniT = 0.5; hautConseil = 0;
        if (mini) { var tr = ''; ep.trace.forEach(function (q, j) { tr += (j ? ' L ' : 'M ') + mini.X(q[0]).toFixed(1) + ' ' + mini.Z(q[1]).toFixed(1); }); $('hTrace').setAttribute('d', tr); }
      }
      if (mini) $('hMoi2').setAttribute('transform', 'translate(' + mini.X(O[0]).toFixed(1) + ' ' + mini.Z(O[2]).toFixed(1) + ') rotate(' + (t.heading / DEG).toFixed(0) + ')');
    }
    // étiquette sur la prochaine marque (ou au bord de l'écran, du côté où elle se trouve) ; après le rendu
    function majEtiquette() {
      var t = sim.tel, O = t.O, d = defi, lbl = $('hLbl'), pas, c = null, dd, p;
      if (!hautConseil && $('hBandeau')) hautConseil = $('hBandeau').getBoundingClientRect().bottom + 8;    // le conseil du coach passe sous le bandeau
      if (!lbl || !d || !O || !ep) return;
      pas = ep.suivant();
      if (pas) c = pas.genre === 'virage' ? pas.a : [(pas.a[0] + pas.b[0]) / 2, (pas.a[1] + pas.b[1]) / 2]; else if (d.type === 'accostage') c = d.cible;
      if (!c || ep.etat === 'fini' || ep.etat === 'rate') { lbl.hidden = true; return; }
      dd = Math.sqrt((c[0] - O[0]) * (c[0] - O[0]) + (c[1] - O[2]) * (c[1] - O[2]));
      var nom = (pas ? pas.nom.toUpperCase() + (pas.genre === 'virage' ? ' · à ' + pas.cote : '') : 'CIBLE') + ' · ' + (dd < 30 ? Math.round(dd) : Math.round(dd / 5) * 5) + ' m';
      p = renderer.project([c[0], pas && pas.genre === 'virage' ? 4.6 : 5.4, c[1]]);
      var x = p.x / k, y = p.y / k, W = largeur(), cote = Math.sin(Math.atan2(c[0] - O[0], -(c[1] - O[2])) - t.heading), bord;
      lbl.hidden = false;
      if (p.w > 1 && x > 70 && x < W - 70) { bord = ''; lbl.style.left = x.toFixed(1) + 'px'; lbl.style.right = 'auto'; lbl.style.top = Math.max(150, y).toFixed(1) + 'px'; }
      else { bord = cote < 0 ? 'g' : 'd'; lbl.style.left = cote < 0 ? '268px' : 'auto'; lbl.style.right = cote < 0 ? 'auto' : '268px'; lbl.style.top = '188px'; nom = (cote < 0 ? '◄ ' : '') + nom + (cote < 0 ? '' : ' ►'); }
      if (lbl.dataset.b !== bord) { lbl.dataset.b = bord; lbl.className = bord ? 'lbl bord' : 'lbl'; }
      if (lbl.firstChild.textContent !== nom) lbl.firstChild.textContent = nom;
    }


    // ---------- pause et résultat ----------
    function rentrer() { fondu(function () { entrerVillage(pl.retour); }); }
    function pause() {
      var ch = [{ t: 'Reprendre', a: function () { ecran = null; zEcran.innerHTML = ''; etat = 'course'; api.reprendre(); } }];
      if (defi) ch.push({ t: 'Recommencer le défi', a: function () { lancerDefi(defi.id); } });
      ch.push({ t: 'Rentrer au port', a: rentrer });
      montrer({ genre: 'pause', choix: ch, retour: ch[0].a }, '<div class="hc" style="left:50%;top:50%;transform:translate(-50%,-50%);width:340px;padding:16px 20px 14px;"><div class="t0">' + esc(defi ? defi.titre : 'Balade dans la baie') + '</div><div class="titre">Pause</div>' +
        (defi ? '<div class="dim" style="font-size:11px;margin-top:4px;">Rentrer au port abandonne la tentative en cours.</div>' : '') + choix(ch, 'liste') + '</div>');
      etat = 'ecran';
    }
    function resultat() {
      var d = defi, ok = ep.etat === 'fini', r = H.enregistrer(partie, d.id, ok ? ep.valeur : null, S.assist), e = partie.defis[d.id], h, ch;
      sauver();
      ch = [{ t: 'Recommencer', a: function () { lancerDefi(d.id); } }, { t: 'Rentrer au port', a: rentrer }];
      h = '<div class="hc" style="left:50%;top:50%;transform:translate(-50%,-50%);width:660px;padding:18px 24px 16px;"><div style="display:flex;gap:20px;align-items:center;">' + dessinMedaille(r.medaille) +
        '<div style="flex:1;"><div class="t0">' + H.GENS[d.qui].nom + ' · ' + H.GENRES[d.genre] + '</div><div class="titre">' + esc(d.titre) + '</div>' +
        '<div style="display:flex;gap:34px;margin-top:9px;align-items:flex-start;"><div><div class="big' + (r.medaille ? ' gold' : '') + '" style="white-space:nowrap;">' + (ok ? MEDAILLE[r.medaille] : 'Défi manqué') + '</div><div style="font-size:11px;margin-top:4px;">' + pastilles(d) + '</div></div>' +
        '<div><div class="big" style="white-space:nowrap;">' + (ok ? H.ecrire(d, ep.valeur) : '—') + '</div><div class="dim" style="font-size:11px;margin-top:4px;white-space:nowrap;">' + (ok ? (r.record ? '<b class="good">Ton meilleur résultat</b>' : 'Ton record : ' + H.ecrire(d, e.record)) : esc(H.RAISONS[ep.raison] || '')) + '</div></div></div></div></div>' +
        '<div style="display:flex;gap:10px;margin-top:15px;"><div class="boite"><div class="st">Gains</div><div style="font-size:16px;font-weight:800;white-space:nowrap;"><span class="coin"></span>+' + r.gain + (r.gain > 1 ? ' crédits' : ' crédit') + '</div><div class="dim" style="font-size:11px;white-space:nowrap;">' +
        (r.gain ? 'Tu as maintenant ' + partie.credits + ' crédits' : (r.medaille ? 'Déjà gagné pour cette médaille' : 'Une médaille rapporte des crédits')) + '</div></div>' +
        '<div class="boite"><div class="st">La Traversée du Phare</div><div style="font-size:12.5px;font-weight:700;white-space:nowrap;">' + (r.bouee ? 'Basile remouille une bouée' : r.bouees + (r.bouees > 1 ? ' bouées en place' : ' bouée en place')) + '</div><div class="dim" style="font-size:11px;">' + (r.bouee ? r.bouees + ' en place sur 9' : 'sur 9') + '</div></div>' +
        '<div class="boite"><div class="st">' + (r.ouvre ? 'Nouveau défi' : 'Détail') + '</div><div style="font-size:12.5px;font-weight:700;">' + (r.ouvre ? esc(H.DEFIS[r.ouvre].titre) : (d.mesure === 'fautes' && ok ? ep.detail.touches + ' touchée' + (ep.detail.touches > 1 ? 's' : '') + ' · ' + ep.detail.manques + ' manquée' + (ep.detail.manques > 1 ? 's' : '') + ' · ' + ep.detail.poses + ' posé' + (ep.detail.poses > 1 ? 's' : '') : (ep.t0 !== null ? 'Chrono ' + H.temps(ep.chrono) : '—'))) +
        '</div><div class="dim" style="font-size:11px;white-space:nowrap;">' + (r.ouvre ? 'chez ' + H.GENS[d.qui].nom : (e.essais + (e.essais > 1 ? ' tentatives' : ' tentative'))) + '</div></div></div>' +
        '<div class="dit" style="margin-top:13px;align-items:center;">' + portrait(d.qui, 42) + '<div style="font-size:12.5px;line-height:1.4;"><b class="gold">' + H.GENS[d.qui].nom + '</b> — « ' + esc(H.APRES[d.qui][ok ? r.medaille : 0]) + ' »</div></div>' +
        '<div style="text-align:right;margin-top:13px;">' + choix(ch) + '</div></div>';
      montrer({ genre: 'resultat', choix: ch, horizontal: true, sel: r.medaille ? 1 : 0, retour: rentrer, verrou: 0.9 }, h);
    }

    // =====================================================================================
    // Entrées et sorties
    // =====================================================================================
    function ouvrir() {
      partie = lire(); racine.hidden = false; echelle();
      api.equiper(H.kitSpec(partie.monte));
      m = null; entrerVillage(partie.drapeaux.kit ? pl.retour : null);         // avec son matériel : en haut de la cale ; sinon, sur la jetée
      if (!partie.drapeaux.intro) arrivee();
    }
    function quitter() { fondu(function () { etat = 'ferme'; ecran = null; zEcran.innerHTML = ''; zMonde.hidden = true; zCourse.hidden = true; racine.hidden = true; renderer.setMarks([]); api.quitter(); }); }
    // une image à terre ou devant un écran ; renvoie la vue pour le rendu
    function image(dt, pr) {
      dtImage = dt;
      if (fonduT > 0) {                                      // pendant un fondu, les commandes attendent
        fonduT -= dt;
        if (fonduT <= 0) { var f = apresFondu; apresFondu = null; if (f) f(); setTimeout(function () { zFondu.classList.remove('on'); }, 60); }
      } else if (etat === 'village') return imageVillage(dt, pr);
      else if (etat === 'ecran' && ecran) { ecran.age = (ecran.age || 0) + dt; imageEcran(pr); if (ecran && (ecran.genre === 'boutique' || ecran.genre === 'fiche')) mesurer(); }
      if (m && zCourse.hidden) {                             // le hameau, derrière un écran ou pendant un fondu
        if (etat === 'ecran' && cam.cible !== undefined && cam.cible !== null) cam.cap += V.wrapPi(cam.cible - cam.cap) * (1 - Math.exp(-dt / 0.22));
        return vue();
      }
      return { dt: dt, snap: false, pnj: gens(), noGrid: true, hud: 'pause' };          // écran par-dessus une navigation figée
    }
    // après le rendu : les étiquettes se posent là où l'image vient d'être dessinée
    function apres(dt) {
      if (etat === 'village' && fonduT <= 0) majVillage(dt);
      else if (etat === 'course') majEtiquette();
    }

    return { ouvrir: ouvrir, image: image, enCourse: enCourse, evenement: evenement, apres: apres, pause: pause, gens: gens, hautConseil: function () { return zCourse.hidden ? 0 : hautConseil; },
             etat: function () { return etat; }, partie: function () { return partie; }, ecran: function () { return ecran; }, marcheur: function () { return m; }, camera: function () { return cam; }, plan: pl, epreuve: function () { return ep; },
             defi: function () { return defi; }, mesures: function () { return mesures; }, allerVoir: allerVoir, parler: parler, lancerDefi: lancerDefi, sauver: sauver, enregistre: function () { partie = lire(); } };
  }
  window.FoilRecit = { creer: creer };
})();
