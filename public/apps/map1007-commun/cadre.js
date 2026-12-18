/* =============================================================================
   MAP1007 — cadre commun des prototypes : maths (KaTeX), vue 3D (rotation,
   zoom, étiquettes), graphes 2D en SVG (poignées à glisser, zoom), exemples,
   onglets, curseurs, aide et plein écran.
   ============================================================================= */
'use strict';

(function (racine) {
  // ---------------------------------------------------------------------------
  //  Maths et nombres
  // ---------------------------------------------------------------------------
  function K(tex, display) {
    try { return racine.katex.renderToString(tex, { throwOnError: false, displayMode: !!display, output: 'html' }); } catch (e) { return tex; }
  }
  function rendreMaths(el) {
    (el || document).querySelectorAll('.m').forEach((m) => {
      if (m.dataset.tex) return;
      const tex = m.textContent.replace(/^\\\(|\\\)$/g, '').trim();
      m.dataset.tex = tex;
      m.innerHTML = K(tex);
    });
  }
  // la langue des nombres et des textes communs : le français par défaut ; une application peut
  // passer à l'anglais (Cadre.langue('en') : point décimal)
  let LANGUE = 'fr';
  function langue(l) { if (l !== undefined) LANGUE = l === 'en' ? 'en' : 'fr'; return LANGUE; }
  // nombre pour du texte HTML : virgule décimale (point en anglais), vrai signe moins
  function fmt(v, d) {
    if (!Number.isFinite(v)) return '—';
    d = d === undefined ? 2 : d;
    let s = (+v.toFixed(d)).toString();
    if (s === '-0') s = '0';
    return (LANGUE === 'en' ? s : s.replace('.', ',')).replace('-', '−');
  }
  const echapper = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const REDUIT = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function el(tag, attrs, parent, html) {
    const e = document.createElement(tag);
    for (const k in attrs || {}) {
      if (k === 'class') e.className = attrs[k];
      else if (k === 'style') e.style.cssText = attrs[k];
      else e.setAttribute(k, attrs[k]);
    }
    if (html !== undefined) e.innerHTML = html;
    if (parent) parent.appendChild(e);
    return e;
  }

  // ---------------------------------------------------------------------------
  //  Vue 3D
  // ---------------------------------------------------------------------------
  function Vue3D(conteneur, opts) {
    this.opts = opts = opts || {};
    this.conteneur = conteneur;
    this.canvas = conteneur.querySelector('canvas') || el('canvas', { class: 'vue3d' }, conteneur);
    this.couche = conteneur.querySelector('.etiquettes') || el('div', { class: 'etiquettes', 'aria-hidden': 'true' }, conteneur);
    this.rendu = new racine.Rendu3D(this.canvas);
    this.rendu.apresDessin = () => this.placer();
    this.etiquettes = [];
    this.etiqAxes = [];
    this.pool = [];
    this.vueDefaut = Object.assign({ theta: 0.62, phi: 0.36 }, opts.vue || {});
    this.rotation = false;
    this.brancher();
    if (window.ResizeObserver) new ResizeObserver(() => { this.rendu.redimensionner(); if (this.opts.surRedim) this.opts.surRedim(); }).observe(conteneur);
  }
  Vue3D.prototype.distance = function () {
    const r = this.rendu, a = (r.largeur || 600) / Math.max(1, r.hauteur || 400);
    return (this.opts.distance || 4.4) * Math.max(1, Math.pow(1.3 / a, 0.85));
  };
  Vue3D.prototype.recadrer = function (duree) {
    const v = this.vueDefaut;
    this.rendu.allerVers({ theta: v.theta, phi: v.phi, dist: this.distance() }, duree === undefined ? (REDUIT ? 0 : 600) : duree);
  };
  Vue3D.prototype.regarder = function (nom, zMonde) {
    const V = { '3d': this.vueDefaut, xy: { theta: -Math.PI / 2, phi: Math.PI / 2 - 1e-4 }, yz: { theta: 0, phi: 0 }, xz: { theta: -Math.PI / 2, phi: 0 } }[nom];
    const dist = nom === 'xy' ? this.distanceDessus(zMonde) : this.distance() * (nom === '3d' ? 1 : 0.92);
    if (V) this.rendu.allerVers({ theta: V.theta, phi: V.phi, dist }, REDUIT ? 0 : 650);
  };
  // vue de dessus : la distance qui montre tout le rectangle xy de la boîte (au niveau z = zMonde,
  // ou de sa face du haut si zMonde n'est pas donné), avec une marge pour les noms des axes
  Vue3D.prototype.distanceDessus = function (zMonde) {
    const r = this.rendu, b = r.boite, e = r.echelle;
    const ex = (b.max[0] - b.min[0]) / 2 * e[0], ey = (b.max[1] - b.min[1]) / 2 * e[1], ez = (b.max[2] - b.min[2]) / 2 * e[2];
    const t = Math.tan(14 * Math.PI / 180), a = (r.largeur || 600) / Math.max(1, r.hauteur || 400);
    const z0 = zMonde === undefined ? ez : (zMonde - r.centre[2]) * e[2];
    // marge : les flèches et les noms des axes dépassent la boîte d'environ 0,3
    return Math.max((ex + 0.32) / (t * a), (ey + 0.32) / t) + z0;
  };
  Vue3D.prototype.tourner = function (oui) {
    this.rotation = !!oui;
    let t0 = null;
    this.rendu.surAnimation = oui ? (t) => {
      if (t0 !== null) this.rendu.vue.theta += Math.min(50, t - t0) * 0.00028;
      t0 = t;
    } : null;
    this.rendu.demander();
  };
  Vue3D.prototype.brancher = function () {
    const cv = this.canvas, r = this.rendu;
    const pointeurs = new Map();
    let depart = null, distDepart = 0, deplace = false;
    cv.addEventListener('pointerdown', (e) => {
      if (this.opts.saisir && pointeurs.size === 0) {
        const b = cv.getBoundingClientRect();
        if (this.opts.saisir(e.clientX - b.left, e.clientY - b.top, e)) {
          // une poignée a été saisie : la vue ne tourne pas
          cv.setPointerCapture(e.pointerId);
          this.saisie = e.pointerId;
          return;
        }
      }
      cv.setPointerCapture(e.pointerId);
      pointeurs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointeurs.size === 1) { depart = { x: e.clientX, y: e.clientY, theta: r.vue.theta, phi: r.vue.phi }; deplace = false; }
      if (pointeurs.size === 2) {
        const [p, q] = [...pointeurs.values()];
        distDepart = Math.hypot(p.x - q.x, p.y - q.y);
        depart.dist = r.vue.dist;
      }
    });
    cv.addEventListener('pointermove', (e) => {
      const b = cv.getBoundingClientRect();
      if (this.saisie === e.pointerId) { this.opts.glisser(e.clientX - b.left, e.clientY - b.top, e); return; }
      if (!pointeurs.has(e.pointerId)) { if (this.opts.onSurvol) this.survoler(e.clientX - b.left, e.clientY - b.top, e); return; }
      pointeurs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointeurs.size === 1 && depart) {
        const dx = e.clientX - depart.x, dy = e.clientY - depart.y;
        if (!deplace && Math.hypot(dx, dy) < 4) return;
        deplace = true;
        cv.classList.add('tourne');
        r.vue.theta = depart.theta - dx * 0.0085;
        r.vue.phi = clamp(depart.phi + dy * 0.0085, -Math.PI / 2 + 0.01, Math.PI / 2 - 0.01);
        r.demander();
      } else if (pointeurs.size === 2 && distDepart > 0) {
        const [p, q] = [...pointeurs.values()];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        r.vue.dist = clamp(depart.dist * distDepart / Math.max(1, d), 1.5, 40);
        deplace = true;
        r.demander();
      }
    });
    const fin = (e) => {
      if (this.saisie === e.pointerId) { this.saisie = null; if (this.opts.lacher) this.opts.lacher(e); return; }
      if (!pointeurs.has(e.pointerId)) return;
      pointeurs.delete(e.pointerId);
      if (pointeurs.size === 0) {
        cv.classList.remove('tourne');
        if (!deplace && e.type === 'pointerup' && this.opts.onClic) {
          const b = cv.getBoundingClientRect();
          this.opts.onClic(e.clientX - b.left, e.clientY - b.top, e);
        }
        depart = null;
      }
    };
    cv.addEventListener('pointerup', fin);
    cv.addEventListener('pointercancel', fin);
    cv.addEventListener('pointerleave', () => { if (!pointeurs.size && this.opts.onSurvol) this.opts.onSurvol(null); });
    cv.addEventListener('wheel', (e) => {
      e.preventDefault();
      r.vue.dist = clamp(r.vue.dist * Math.exp(e.deltaY * 0.0012), 1.5, 40);
      r.demander();
    }, { passive: false });
    cv.addEventListener('dblclick', (e) => { e.preventDefault(); this.recadrer(); });
  };
  Vue3D.prototype.survoler = function (x, y, e) {
    if (this.survolPrevu) return;
    this.survolPrevu = true;
    requestAnimationFrame(() => { this.survolPrevu = false; this.opts.onSurvol(x, y, e); });
  };
  Vue3D.prototype.definirEtiquettes = function (liste) { this.etiquettes = liste || []; this.rendu.demander(); };
  Vue3D.prototype.placer = function () {
    const r = this.rendu, W = r.largeur, H = r.hauteur, mat = r.dernieresMatrices;
    let k = 0;
    const tout = this.etiqAxes.concat(this.etiquettes);
    for (const e of tout) {
      const q = r.projeter(e.p, mat);
      let d = this.pool[k];
      if (!d) { d = el('div', {}, this.couche); this.pool[k] = d; }
      k++;
      if (!q || q.x < -40 || q.y < -20 || q.x > W + 40 || q.y > H + 20) { d.hidden = true; continue; }
      d.hidden = false;
      const cls = 'etiq ' + (e.classe || '');
      if (d.className !== cls) d.className = cls;
      if (d._html !== e.html) { d.innerHTML = e.html; d._html = e.html; }
      let dx = e.dx || 0, dy = e.dy || 0;
      // « depuis » : l'étiquette se place dans le prolongement du segment depuis → p, à l'écran,
      // juste au-delà de p (au bout d'une droite, d'une flèche, à côté d'un segment)
      if (e.depuis) {
        const q0 = r.projeter(e.depuis, mat);
        if (q0) {
          const lx = q.x - q0.x, ly = q.y - q0.y, l = Math.hypot(lx, ly);
          if (l > 1) { const ux = lx / l, uy = ly / l, k = 6 + Math.abs(ux) * d.offsetWidth / 2 + Math.abs(uy) * d.offsetHeight / 2; dx += ux * k; dy += uy * k; }
        }
      }
      d.style.left = (q.x + dx) + 'px';
      d.style.top = (q.y + dy) + 'px';
      d.style.opacity = e.opacite === undefined ? '' : e.opacite;
    }
    for (; k < this.pool.length; k++) this.pool[k].hidden = true;
  };
  // Les axes (dans la boîte, par l'origine), flèches et noms
  Vue3D.prototype.axes = function (boite, opts) {
    opts = opts || {};
    const r = this.rendu, noms = opts.noms || ['x', 'y', 'z'];
    const ext = [0, 1, 2].map((i) => 0.17 / r.echelle[i]);
    const o = opts.origine || [0, 1, 2].map((i) => clamp(0, boite.min[i], boite.max[i]));
    const lignes = [], fleches = [];
    this.etiqAxes = [];
    for (let i = 0; i < 3; i++) {
      const p = o.slice(), q = o.slice();
      p[i] = opts.depuisOrigine ? o[i] : boite.min[i]; q[i] = boite.max[i] + ext[i];
      lignes.push([p, q]);
      const d = [0, 0, 0]; d[i] = ext[i] * 0.4;
      fleches.push({ pointe: q, dir: d });
      const lab = o.slice(); lab[i] = boite.max[i] + ext[i] * 1.55;
      this.etiqAxes.push({ p: lab, html: K(noms[i]), classe: 'axe', opacite: opts.opacite });
    }
    r.definirLignes('axes', lignes, { couleur: '#4D4D4D', largeur: 1.35, cachee: 'tirets', tirets: 0.035, couper: false, alpha: opts.alpha === undefined ? 1 : opts.alpha });
    r.definirFleches('axes', fleches, '#4D4D4D', 4.6);
  };

  // ---------------------------------------------------------------------------
  //  Graphe 2D (SVG) : fenêtre, grille, axes, chemins, étiquettes, poignées
  // ---------------------------------------------------------------------------
  const NS = 'http://www.w3.org/2000/svg';
  function Graphe2D(conteneur, opts) {
    this.opts = opts = opts || {};
    this.conteneur = conteneur;
    this.svg = conteneur.querySelector('svg') || document.createElementNS(NS, 'svg');
    if (!this.svg.parentNode) { this.svg.setAttribute('class', 'graphe2d'); conteneur.appendChild(this.svg); }
    this.couche = conteneur.querySelector('.etiquettes') || el('div', { class: 'etiquettes', 'aria-hidden': 'true' }, conteneur);
    this.fen = Object.assign({ xmin: -5, xmax: 5, ymin: -5, ymax: 5 }, opts.fenetre || {});
    this.memeEchelle = opts.memeEchelle !== false;
    this.poignees = [];
    this.brancher();
    if (window.ResizeObserver) new ResizeObserver(() => this.redessiner()).observe(this.svg);
  }
  Graphe2D.prototype.taille = function () {
    const b = this.svg.getBoundingClientRect();
    return { W: Math.max(10, b.width), H: Math.max(10, b.height) };
  };
  Graphe2D.prototype.calculer = function () {
    const { W, H } = this.taille();
    const m = this.opts.marge || 14;
    let { xmin, xmax, ymin, ymax } = this.fen;
    let sx = (W - 2 * m) / (xmax - xmin), sy = (H - 2 * m) / (ymax - ymin);
    if (this.memeEchelle) {
      const s = Math.min(sx, sy);
      const cx = (xmin + xmax) / 2, cy = (ymin + ymax) / 2;
      const hx = (W - 2 * m) / s / 2, hy = (H - 2 * m) / s / 2;
      xmin = cx - hx; xmax = cx + hx; ymin = cy - hy; ymax = cy + hy;
      sx = sy = s;
    }
    this.vis = { xmin, xmax, ymin, ymax, W, H, m, sx, sy };
  };
  Graphe2D.prototype.X = function (x) { return this.vis.m + (x - this.vis.xmin) * this.vis.sx; };
  Graphe2D.prototype.Y = function (y) { return this.vis.H - this.vis.m - (y - this.vis.ymin) * this.vis.sy; };
  Graphe2D.prototype.versMonde = function (px, py) {
    return [this.vis.xmin + (px - this.vis.m) / this.vis.sx, this.vis.ymin + (this.vis.H - this.vis.m - py) / this.vis.sy];
  };
  Graphe2D.prototype.el = function (tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    (parent || this.svg).appendChild(e);
    return e;
  };
  Graphe2D.prototype.groupe = function (attrs) { return this.el('g', attrs || {}); };
  // points [[x, y], …] ; null coupe le tracé
  Graphe2D.prototype.d = function (pts, fermer) {
    let s = '', lev = true;
    for (const p of pts) {
      if (!p || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) { lev = true; continue; }
      s += (lev ? 'M' : 'L') + this.X(p[0]).toFixed(1) + ' ' + this.Y(p[1]).toFixed(1);
      lev = false;
    }
    return s + (fermer && s ? 'Z' : '');
  };
  Graphe2D.prototype.chemin = function (pts, attrs, parent, fermer) {
    return this.el('path', Object.assign({ d: this.d(pts, fermer), fill: 'none' }, attrs || {}), parent);
  };
  Graphe2D.prototype.segment = function (a, b, attrs, parent) { return this.chemin([a, b], attrs, parent); };
  Graphe2D.prototype.point = function (p, attrs, parent) {
    return this.el('circle', Object.assign({ cx: this.X(p[0]), cy: this.Y(p[1]), r: 4.5, class: 'g-point' }, attrs || {}), parent);
  };
  // flèche de a vers b (coordonnées du monde), tête de taille fixe à l'écran
  Graphe2D.prototype.fleche = function (a, b, attrs, parent, tete) {
    const x0 = this.X(a[0]), y0 = this.Y(a[1]), x1 = this.X(b[0]), y1 = this.Y(b[1]);
    const L = Math.hypot(x1 - x0, y1 - y0);
    const g = this.el('g', attrs || {}, parent);
    if (L < 0.5) return g;
    const t = Math.min(tete || 9, L * 0.45), ux = (x1 - x0) / L, uy = (y1 - y0) / L;
    const bx = x1 - ux * t, by = y1 - uy * t;
    this.el('path', { d: `M${x0.toFixed(1)} ${y0.toFixed(1)}L${bx.toFixed(1)} ${by.toFixed(1)}`, fill: 'none' }, g);
    const w = t * 0.48;
    this.el('path', { d: `M${x1.toFixed(1)} ${y1.toFixed(1)}L${(bx - uy * w).toFixed(1)} ${(by + ux * w).toFixed(1)}L${(bx + uy * w).toFixed(1)} ${(by - ux * w).toFixed(1)}Z`, stroke: 'none', class: 'tete' }, g);
    return g;
  };
  Graphe2D.prototype.etiquette = function (x, y, html, classe, dx, dy) {
    const d = el('div', { class: 'etiq2d ' + (classe || '') }, this.couche, html);
    d.style.left = (this.X(x) + (dx || 0)) + 'px';
    d.style.top = (this.Y(y) + (dy || 0)) + 'px';
    return d;
  };
  Graphe2D.prototype.grilleAxes = function (opts) {
    opts = opts || {};
    const v = this.vis;
    const gx = racine.Geo.graduations(v.xmin, v.xmax, Math.max(4, v.W / 70));
    const gy = racine.Geo.graduations(v.ymin, v.ymax, Math.max(4, v.H / 60));
    const g = this.el('g', { class: 'g-fond' });
    if (opts.grille !== false) {
      for (const x of gx.valeurs) this.el('line', { x1: this.X(x), x2: this.X(x), y1: 0, y2: v.H, class: 'g-grille' }, g);
      for (const y of gy.valeurs) this.el('line', { y1: this.Y(y), y2: this.Y(y), x1: 0, x2: v.W, class: 'g-grille' }, g);
    }
    if (opts.axes === false) return;
    const ox = clamp(0, v.xmin, v.xmax), oy = clamp(0, v.ymin, v.ymax);
    this.el('line', { x1: 0, x2: v.W - 2, y1: this.Y(oy), y2: this.Y(oy), class: 'g-axe' }, g);
    this.el('line', { y1: v.H, y2: 2, x1: this.X(ox), x2: this.X(ox), class: 'g-axe' }, g);
    this.el('path', { d: `M${v.W - 1} ${this.Y(oy)}l-8 -3.6v7.2Z`, class: 'g-fleche' }, g);
    this.el('path', { d: `M${this.X(ox)} 1l-3.6 8h7.2Z`, class: 'g-fleche' }, g);
    const noms = opts.noms || ['x', 'y'];
    this.etiquette(v.xmax, oy, K(noms[0]), 'axe', -10 - this.decalNom(noms[0]), -13);
    this.etiquette(ox, v.ymax, K(noms[1]), 'axe', 13 + this.decalNom(noms[1]), 8);
    if (opts.graduations === false) return;
    const tx = opts.formatX || ((x) => fmt(x, 3)), ty = opts.formatY || ((y) => fmt(y, 3));
    for (const x of gx.valeurs) {
      if (opts.graduationsX === false) break;
      if (Math.abs(x) < gx.pas * 1e-6 || this.X(x) > v.W - 26) continue;
      this.el('text', { x: this.X(x), y: this.Y(oy) + 13, class: 'g-grad', 'text-anchor': 'middle' }, g).textContent = tx(x);
    }
    for (const y of gy.valeurs) {
      if (opts.graduationsY === false) break;
      if (Math.abs(y) < gy.pas * 1e-6 || this.Y(y) < 16) continue;
      this.el('text', { x: this.X(ox) - 5, y: this.Y(y) + 4, class: 'g-grad', 'text-anchor': 'end' }, g).textContent = ty(y);
    }
  };
  Graphe2D.prototype.decalNom = function (n) { return n.length > 2 ? 6 : 0; };
  Graphe2D.prototype.redessiner = function () {
    if (!this.svg.isConnected) return;
    this.calculer();
    const v = this.vis;
    this.svg.setAttribute('viewBox', `0 0 ${v.W} ${v.H}`);
    while (this.svg.firstChild) this.svg.removeChild(this.svg.firstChild);
    this.couche.innerHTML = '';
    this.poignees = [];
    if (this.opts.dessiner) this.opts.dessiner(this);
    for (const p of this.poignees) this.dessinerPoignee(p);
  };
  // Poignée à glisser : { x, y, couleur, rayon, deplacer(x, y), titre }
  Graphe2D.prototype.poignee = function (p) { this.poignees.push(p); return p; };
  Graphe2D.prototype.dessinerPoignee = function (p) {
    const g = this.el('g', { class: 'poignee', transform: `translate(${this.X(p.x).toFixed(1)} ${this.Y(p.y).toFixed(1)})` });
    this.el('circle', { r: 13, class: 'poignee-halo' }, g);
    this.el('circle', { r: p.rayon || 6.5, fill: p.couleur || '#1C1C1A', stroke: '#fff', 'stroke-width': 2 }, g);
    if (p.titre) this.el('title', {}, g).textContent = p.titre;
    p.g = g;
  };
  Graphe2D.prototype.brancher = function () {
    const svg = this.svg;
    let saisie = null, pan = null;
    const pos = (e) => { const b = svg.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    svg.addEventListener('pointerdown', (e) => {
      if (!this.vis) return;
      const [px, py] = pos(e);
      let best = null, bd = 16;
      for (const p of this.poignees) {
        const d = Math.hypot(this.X(p.x) - px, this.Y(p.y) - py);
        if (d < bd) { bd = d; best = p; }
      }
      if (best && best.deplacer) {
        saisie = best;
        svg.setPointerCapture(e.pointerId);
        svg.classList.add('glisse');
        e.preventDefault();
        return;
      }
      if (this.opts.onClic) {
        const w = this.versMonde(px, py);
        if (this.opts.onClic(w[0], w[1], e) === true) {
          // le clic commence un glissement géré par l'application
          saisie = { deplacer: this.opts.onGlisser || (() => {}) };
          svg.setPointerCapture(e.pointerId);
          return;
        }
      }
      if (this.opts.deplacer) {
        pan = { px, py, fen: Object.assign({}, this.fen) };
        svg.setPointerCapture(e.pointerId);
      }
    });
    svg.addEventListener('pointermove', (e) => {
      const [px, py] = pos(e);
      if (saisie) {
        const w = this.versMonde(px, py);
        saisie.deplacer(w[0], w[1], e);
        return;
      }
      if (pan) {
        const dx = (px - pan.px) / this.vis.sx, dy = (py - pan.py) / this.vis.sy;
        this.fen = { xmin: pan.fen.xmin - dx, xmax: pan.fen.xmax - dx, ymin: pan.fen.ymin + dy, ymax: pan.fen.ymax + dy };
        this.redessiner();
        return;
      }
      if (this.opts.onSurvol && this.vis) { const w = this.versMonde(px, py); this.opts.onSurvol(w[0], w[1], e); }
      // curseur au-dessus d'une poignée
      let sur = false;
      for (const p of this.poignees) if (p.deplacer && Math.hypot(this.X(p.x) - px, this.Y(p.y) - py) < 16) sur = true;
      svg.classList.toggle('sur-poignee', sur);
    });
    const fin = () => {
      if (saisie && saisie.lacher) saisie.lacher();
      if (saisie && this.opts.onLacher) this.opts.onLacher();
      saisie = null; pan = null; svg.classList.remove('glisse');
    };
    svg.addEventListener('pointerup', fin);
    svg.addEventListener('pointercancel', fin);
    svg.addEventListener('pointerleave', () => { if (this.opts.onSurvol) this.opts.onSurvol(null); });
    if (this.opts.zoom) {
      svg.addEventListener('wheel', (e) => {
        e.preventDefault();
        const [px, py] = pos(e);
        const w = this.versMonde(px, py), f = Math.exp(e.deltaY * 0.0012);
        const F = this.fen;
        this.fen = { xmin: w[0] + (F.xmin - w[0]) * f, xmax: w[0] + (F.xmax - w[0]) * f, ymin: w[1] + (F.ymin - w[1]) * f, ymax: w[1] + (F.ymax - w[1]) * f };
        this.redessiner();
        if (this.opts.onZoom) this.opts.onZoom();
      }, { passive: false });
    }
  };

  // ---------------------------------------------------------------------------
  //  Interface : exemples, onglets, curseurs, segments, aide, plein écran
  // ---------------------------------------------------------------------------
  function exemples(conteneur, groupes, choisir) {
    conteneur.innerHTML = groupes.map((g) => '<div class="exemples-tete">' + echapper(g.titre) + '</div><div class="exemples">' +
      g.items.map((x) => '<button type="button" class="exemple" data-id="' + echapper(x.id) + '" aria-pressed="false"' + (x.titre ? ' title="' + echapper(x.titre) + '"' : '') + '>' + (x.html || K(x.tex)) + '</button>').join('') + '</div>').join('');
    conteneur.addEventListener('click', (e) => {
      const b = e.target.closest('.exemple');
      if (b) choisir(b.dataset.id);
    });
    return {
      marquer(id) { conteneur.querySelectorAll('.exemple').forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === id ? 'true' : 'false')); },
    };
  }
  function onglets(conteneur, changer) {
    const boutons = [...conteneur.querySelectorAll('.onglet')];
    const choisir = (mode, silencieux) => {
      boutons.forEach((b) => b.setAttribute('aria-selected', b.dataset.mode === mode ? 'true' : 'false'));
      if (!silencieux) changer(mode);
    };
    boutons.forEach((b) => b.addEventListener('click', () => choisir(b.dataset.mode)));
    return { choisir };
  }
  // contrôle segmenté : boutons [data-valeur] dans un conteneur
  function segments(conteneur, changer) {
    const boutons = [...conteneur.querySelectorAll('button[data-valeur]')];
    const choisir = (v, silencieux) => {
      boutons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.valeur === v ? 'true' : 'false'));
      if (!silencieux) changer(v);
    };
    boutons.forEach((b) => b.addEventListener('click', () => choisir(b.dataset.valeur)));
    return { choisir };
  }
  // Curseur : une rangée [pastille nom =] [glissière] [valeur] [▶]
  function curseur(o) {
    const r = el('div', { class: 'rangee-plan c', style: '--c:' + (o.couleur || 'var(--vert)') });
    const lab = el(o.case ? 'label' : 'span', { class: 'bascule-plan c' }, r);
    if (o.case) {
      const cb = el('input', { type: 'checkbox' }, lab);
      cb.checked = o.actif !== false;
      cb.addEventListener('change', () => { if (o.basculer) o.basculer(cb.checked); });
      r.caseActive = cb;
    }
    el('span', { class: 'math-libelle' }, lab, K(o.nom + ' ='));
    const inp = el('input', { type: 'range', min: 0, max: 1000, step: 1, 'aria-label': o.etiquette || o.nom }, r);
    const out = el('output', {}, r);
    let btn = null;
    if (o.balayer !== false) {
      btn = el('button', { type: 'button', class: 'btn petit balayer', title: o.titreBalayer || (LANGUE === 'en' ? 'Animate' : 'Animer') }, r, '▶');
    } else el('span', {}, r);
    let min = o.min, max = o.max, val = o.valeur;
    const versPos = (v) => Math.round((v - min) / (max - min) * 1000);
    const deplacer = (v) => (o.arrondir ? o.arrondir(v) : v);
    const affiche = () => { out.innerHTML = o.format ? o.format(val) : fmt(val, 2); };
    const C = {
      el: r, input: inp, sortie: out, bouton: btn,
      get valeur() { return val; },
      definir(v, silencieux) {
        val = clamp(v, min, max);
        inp.value = versPos(val);
        affiche();
        if (!silencieux && o.changer) o.changer(val, false);
      },
      bornes(a, b) { min = a; max = b; C.definir(val, true); },
      get min() { return min; }, get max() { return max; },
      anim: null,
      arreter() { if (C.anim) { cancelAnimationFrame(C.anim); C.anim = null; } if (btn) { btn.textContent = '▶'; btn.classList.remove('en-cours'); } },
      balayer() {
        if (C.anim) { C.arreter(); return; }
        if (btn) { btn.textContent = '❚❚'; btn.classList.add('en-cours'); }
        let t0 = null, dir = 1;
        if (val >= max - 1e-9) val = min;
        const vitesse = (max - min) / (o.duree || 6000);
        const pas = (t) => {
          if (t0 === null) t0 = t;
          const dt = Math.min(50, t - t0); t0 = t;
          let v = val + dir * vitesse * dt;
          if (v >= max) { if (o.boucle) v = min; else { v = max; C.definir(v); C.arreter(); if (o.finBalayage) o.finBalayage(); return; } }
          C.definir(v);
          C.anim = requestAnimationFrame(pas);
        };
        C.anim = requestAnimationFrame(pas);
      },
    };
    inp.addEventListener('input', () => { val = deplacer(min + (max - min) * inp.value / 1000); affiche(); if (o.changer) o.changer(val, true); });
    inp.addEventListener('change', () => { if (o.changer) o.changer(val, false); });
    if (btn) btn.addEventListener('click', () => C.balayer());
    C.definir(val, true);
    if (o.parent) o.parent.appendChild(r);
    return C;
  }
  function aide(bouton, dialogue) {
    if (!bouton || !dialogue) return;
    bouton.addEventListener('click', () => { try { dialogue.showModal(); } catch (e) { dialogue.setAttribute('open', ''); } });
    dialogue.addEventListener('click', (e) => { if (e.target === dialogue || e.target.closest('[data-fermer]')) dialogue.close(); });
  }
  function pleinEcran(bouton) {
    if (!bouton) return;
    bouton.addEventListener('click', () => {
      try {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen().catch(() => {});
      } catch (e) { /* refusé */ }
    });
  }
  function panneau(bouton) {
    if (!bouton) return;
    bouton.addEventListener('click', () => {
      const cache = document.body.classList.toggle('sans-panneau');
      bouton.setAttribute('aria-pressed', cache ? 'false' : 'true');
    });
  }

  const API = { K, rendreMaths, fmt, langue, echapper, clamp, el, REDUIT, Vue3D, Graphe2D, exemples, onglets, segments, curseur, aide, pleinEcran, panneau };
  racine.Cadre = API;
})(typeof window !== 'undefined' ? window : globalThis);
