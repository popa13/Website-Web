/*
 * FoilUI — ce que partagent les écrans du Tour du monde et du mode Versus : portraits, médailles, icônes, dessins des pièces, et le choix à la
 * manette, au clavier ou à la souris (Nav). Les écrans se dimensionnent d'après la fenêtre : 1 em vaut 16 pixels sur une image de 1280 × 720.
 */
(function (root) {
  'use strict';
  var D = root.FoilDefis;
  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

  // ---------- portraits (bustes à plat, mêmes couleurs que les personnages du décor) ----------
  var TETES = {
    odile: { bg: '#24506b', top: '#38618f', skin: '#dba885', hair: '#d2d2d6', x: 'bun', apron: '#d19e47' },
    nour: { bg: '#195257', top: '#1a9ea8', skin: '#b88561', hair: '#1a1412', x: 'tail' },
    basile: { bg: '#5a5122', top: '#f2cc1f', skin: '#dba885', hair: '#dbdbdb', x: 'cap', hat: '#1f2e52', beard: '#eeeee9' },
    ines: { bg: '#5c2525', top: '#e03833', skin: '#cc9975', hair: '#1f1714', x: 'tail' },
    gaspard: { bg: '#1d2b4b', top: '#263a6e', skin: '#9e7052', hair: '#85858a', x: 'captain' }
  };
  var nPortrait = 0;
  // le buste d'un rival, dans un cercle de sa couleur
  function portrait(q, css) {
    var a = TETES[q], id = 'hp' + (nPortrait++);
    var h = '<svg class="ui-tete" viewBox="0 0 64 64"' + (css ? ' style="border-color:' + css + '"' : '') + '><defs><clipPath id="' + id + '"><circle cx="32" cy="32" r="32"/></clipPath></defs><g clip-path="url(#' + id + ')">';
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

  // une médaille : m = 0 (aucune) à 3 (or)
  function medaille(m, classe) {
    var c = [['#33475a', '#4d6172', '#3d5163'], ['#8a5427', '#cf8b52', '#a86a38'], ['#87939d', '#dbe3e9', '#aab6bf'], ['#b97d13', '#f8cd4c', '#dba02a']][m];
    return '<svg class="ui-med ' + (classe || '') + '" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="' + c[0] + '"/><circle cx="20" cy="20" r="15.4" fill="' + c[1] + '"/><circle cx="20" cy="20" r="11.6" fill="none" stroke="' + c[2] + '" stroke-width="1.6"/>' +
           (m ? '<path d="M12.5 23 Q20 8.5 27.5 23 Q20 17.6 12.5 23 Z" fill="' + c[0] + '"/>' : '') + '</svg>';
  }
  // icônes au trait, 24 × 24
  var TRAITS = {
    chrono: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.2M9.6 2.8h4.8M12 2.8V6M18 6.6l1.6-1.6"/>',
    precision: '<circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="4.3"/><circle cx="12" cy="12" r="0.8" fill="currentColor"/>',
    vitesse: '<path d="M3.2 17a9 9 0 1 1 17.6 0M12 15.5l4.6-5.6"/><circle cx="12" cy="15.8" r="1.5" fill="currentColor"/>',
    course: '<path d="M5 21V3.5M5 4.5c4-2 7 2 14 0v9c-7 2-10-2-14 0"/><path d="M5 9c4-2 7 2 14 0M12 5v9"/>',
    gp: '<path d="M7 3.5h10v5.6a5 5 0 0 1-10 0zM7 5H3.8c0 3.4 1.2 5 3.4 5.2M17 5h3.2c0 3.4-1.2 5-3.4 5.2M12 14.2v3.6M8 20.5h8M9.6 20.5c0-1.8 1-2.7 2.4-2.7s2.4.9 2.4 2.7"/>',
    cadenas: '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8 10.5V7.6a4 4 0 0 1 8 0v2.9"/>',
    manette: '<path d="M7 8h10a5 5 0 0 1 5 5v1a3 3 0 0 1-5.4 1.8L15.5 14h-7l-1.1 1.8A3 3 0 0 1 2 14v-1a5 5 0 0 1 5-5z"/><path d="M7 10.2v2.6M5.7 11.5h2.6M16.3 10.6h.01M18.2 12.4h.01"/>',
    clavier: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
    robot: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4.4M9.4 13h.01M14.6 13h.01M9.5 16h5M2.6 12v3.4M21.4 12v3.4"/><circle cx="12" cy="3.6" r="1" fill="currentColor"/>',
    monde: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'
  };
  function icone(n, classe) { return '<svg class="ui-ic ' + (classe || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (TRAITS[n] || '') + '</svg>'; }
  function piece(c) { return '<span class="ui-cr"><i></i>' + c + '</span>'; }                      // des crédits

  function silhouette(id) {                               // dessin de la pièce, à l'échelle dans son rayon
    var p = D.PIECES[id], s = p.spec, col = { wing: '#27c9c9', foil: '#e9b949', planche: '#f2f2ee', mat: '#9fb4c4', stab: '#e06a4e' }[p.rayon], d = '', i, u, e, w, c;
    if (p.rayon === 'foil' || p.rayon === 'stab') {
      var S2 = (s.foilArea || s.stabArea) / 10000, AR = s.foilAR || 7, b = Math.sqrt(AR * S2), c0 = 4 * S2 / (Math.PI * b), ech = p.rayon === 'foil' ? 118 : 190;
      w = b * ech; c = c0 * ech;
      for (i = 0; i <= 24; i++) { u = -1 + 2 * i / 24; e = Math.sqrt(Math.max(0, 1 - u * u)); d += (i ? ' L ' : 'M ') + (66 + u * w / 2).toFixed(1) + ' ' + (14 + c * 0.30 * (1 - e) + 0.18 * c * u * u).toFixed(1); }
      for (i = 24; i >= 0; i--) { u = -1 + 2 * i / 24; e = Math.sqrt(Math.max(0, 1 - u * u)); d += ' L ' + (66 + u * w / 2).toFixed(1) + ' ' + (14 + c * 0.30 + c * 0.70 * e + 0.18 * c * u * u).toFixed(1); }
      return '<svg class="ui-piece" viewBox="0 0 132 50"><path d="' + d + ' Z" fill="' + col + '" stroke="rgba(255,255,255,0.55)" stroke-width="1"/></svg>';
    }
    if (p.rayon === 'wing') {                             // demi-lune : l'envergure suit la racine de la surface
      w = Math.sqrt(2.05 * s.wingArea) * 30; c = s.wingArea / Math.sqrt(2.05 * s.wingArea) * 26;
      return '<svg class="ui-piece" viewBox="0 0 132 50"><path d="M ' + (66 - w / 2) + ' 40 Q 66 ' + (40 - c * 1.5) + ' ' + (66 + w / 2) + ' 40 Q 66 ' + (40 - c * 0.45) + ' ' + (66 - w / 2) + ' 40 Z" fill="' + col + '" stroke="rgba(255,255,255,0.55)" stroke-width="1"/></svg>';
    }
    if (p.rayon === 'planche') {
      w = s.boardLen * 0.58; c = clamp(0.36 + 0.0031 * s.boardVol, 0.46, 0.86) * 58;
      return '<svg class="ui-piece" viewBox="0 0 132 50"><rect x="' + (66 - w / 2) + '" y="' + (25 - c / 2) + '" width="' + w + '" height="' + c + '" rx="' + (c * 0.42) + '" fill="' + col + '" stroke="rgba(255,255,255,0.55)" stroke-width="1"/></svg>';
    }
    w = s.mastLen * 0.42;
    return '<svg class="ui-piece" viewBox="0 0 132 50"><rect x="63.5" y="' + (46 - w) + '" width="5" height="' + w + '" rx="2" fill="' + col + '"/><rect x="48" y="44" width="36" height="3" rx="1.5" fill="' + col + '"/></svg>';
  }

  function fiches(id) {                                   // caractéristiques d'une pièce, en clair
    var s = D.PIECES[id].spec;
    if (s.wingArea) return D.fr(s.wingArea, s.wingArea % 1 ? 1 : 0) + ' m² · envergure ' + D.fr(Math.sqrt(2.05 * s.wingArea), 1) + ' m';
    if (s.foilArea) return s.foilArea + ' cm² · allongement ' + D.fr(s.foilAR, 1);
    if (s.boardVol) return s.boardVol + ' litres · ' + s.boardLen + ' cm';
    if (s.mastLen) return s.mastLen + ' cm';
    return s.stabArea + ' cm² · calage ' + D.fr(s.stabInc, 1) + '°';
  }

  // l'échelle des écrans : --u, en pixels, pour 1/16 d'em
  function echelle(b) { var u = clamp(Math.min(root.innerWidth / 1280, root.innerHeight / 720), 0.56, 3.2); b.style.fontSize = (16 * u).toFixed(2) + 'px'; return u; }

  // ------------------------------------------------------------------
  // Le choix dans un écran. Tout ce qui se choisit porte la classe « nv » (un bouton) ; les flèches, la croix et le stick gauche passent à
  // l'élément le plus proche dans la direction demandée, Entrée ou A l'active, la souris le désigne en passant dessus.
  // ------------------------------------------------------------------
  function Nav(boite) {
    var self = this; this.b = boite; this.cur = null; this.surChoix = null;
    boite.addEventListener('mousemove', function (e) { var n = e.target.closest && e.target.closest('.nv'); if (n && n !== self.cur && !n.disabled && boite.contains(n)) self.viser(n, true); });
    boite.addEventListener('click', function (e) { var n = e.target.closest && e.target.closest('.nv'); if (n) { self.viser(n, true); if (n.blur) n.blur(); } }, true);
  }
  // (une fenêtre posée par-dessus, .ui-modal, garde les flèches pour elle)
  Nav.prototype.liste = function () { return [].slice.call((this.b.querySelector('.ui-modal') || this.b).querySelectorAll('.nv')).filter(function (e) { return !e.disabled && e.getClientRects().length > 0; }); };
  Nav.prototype.viser = function (e, souris) {
    if (this.cur && this.cur !== e) this.cur.classList.remove('vise');
    this.cur = e || null; if (!e) return; e.classList.add('vise');
    if (!souris) { var p = e.closest('.ui-defile'); if (p) { var a = p.getBoundingClientRect(), r = e.getBoundingClientRect(); if (r.top < a.top + 8) p.scrollTop -= a.top + 8 - r.top; else if (r.bottom > a.bottom - 8) p.scrollTop += r.bottom - a.bottom + 8; } }
    if (this.surChoix) this.surChoix(e, !!souris);
  };
  // vise le premier élément qui répond au sélecteur, ou le premier tout court
  Nav.prototype.poser = function (sel) { var L = this.liste(), e = sel ? this.b.querySelector(sel) : null; this.viser(e && L.indexOf(e) >= 0 ? e : L[0]); };
  Nav.prototype.aller = function (dx, dy) {
    var L = this.liste(), c = this.cur && L.indexOf(this.cur) >= 0 ? this.cur.getBoundingClientRect() : null, m = null, best = 1e9; if (!L.length) return; if (!c) { this.viser(L[0]); return; }
    var cx = c.left + c.width / 2, cy = c.top + c.height / 2;
    L.forEach(function (e) {
      if (e === this.cur) return; var r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, lo, tr, s;
      if (dx) { lo = (x - cx) * dx; tr = Math.max(0, Math.max(r.top - c.bottom, c.top - r.bottom)); s = Math.abs(y - cy); } else { lo = (y - cy) * dy; tr = Math.max(0, Math.max(r.left - c.right, c.left - r.right)); s = Math.abs(x - cx); }
      if (lo < 4) return; var d = lo + 3 * tr + 0.35 * s; if (d < best) { best = d; m = e; }
    }, this);
    if (m) this.viser(m);
  };
  // pr : les touches de cette image (js/input.js). Rend vrai si quelque chose a été activé.
  Nav.prototype.entree = function (pr) {
    if (pr.menuLeft || pr.stickLeft) this.aller(-1, 0); else if (pr.menuRight || pr.stickRight) this.aller(1, 0); else if (pr.menuUp || pr.stickUp) this.aller(0, -1); else if (pr.menuDown || pr.stickDown) this.aller(0, 1);
    if (pr.accept && this.cur && this.liste().indexOf(this.cur) >= 0) { this.cur.click(); return true; }
    return false;
  };

  root.FoilUI = { clamp: clamp, esc: esc, portrait: portrait, medaille: medaille, icone: icone, credits: piece, silhouette: silhouette, fiches: fiches, echelle: echelle, Nav: Nav };
})(window);
