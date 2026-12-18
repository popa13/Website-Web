/* =============================================================================
   Champs vectoriels et théorème de Green (MAP1007, sections 9.1 à 9.4)
   Remplace la figure Desmos alvazltxo2 (« Est-ce que F est conservatif ? »)
   et les démonstrations des sections 9.1 (champs) et 9.2 (travail).
   Une seule vue dans les quatre onglets : le champ, avec la courbe, les deux
   chemins ou la région D ; les valeurs (travail, circulation) sont dans le panneau.
   ============================================================================= */
'use strict';

(function () {
  const { K, fmt, clamp, el, Graphe2D } = Cadre;
  const E = Expr, G = Geo;
  const PI = Math.PI;
  const $ = (s) => document.querySelector(s);
  const COUL = { C: '#1C1C1A', C1: '#0E8954', C2: '#C48F16', F: '#2563A8', T: '#C48F16', plus: '#0E8954', moins: '#C0392B', P: '#1C1C1A' };
  const tx = (v) => E.texNombre(v, { d: 3 });
  const txa = (v) => E.texNombre(v, { d: 3, approx: true });

  const etat = {
    mode: 'champ',
    F: ['-y', 'x'],
    fen0: { xmin: -3, xmax: 3, ymin: -3, ymax: 3 },
    sonde: [1.5, 1],
    ecoulement: !Cadre.REDUIT, fleches: true, rot: true, pot: true,
    // les flèches du champ : leur nombre sur la hauteur de la vue ; longueur ∝ ‖F‖ ('prop') ou la même ('egale')
    nFleches: 15, longueur: 'prop',
    C: { x: 'cos(t)', y: 'sin(t)', a: '0', b: 'pi/2' }, t: 0.6,
    ch: { A: [-0.97, -0.97], B: [0.97, 0.97], K1: [0, 0], K2: [0.97, -0.97] }, s: 1,
    Gr: { type: 'param', x: 'cos(t)', y: 'sin(t)', a: '0', b: '2pi', poly: '(0, 0); (1, 0); (0, 1)', sens: 1 }, tg: 0.3, cellules: true,
    exemple: null,
  };

  // ===========================================================================
  //  Le champ : compilation, dérivées, potentiel (polynômes)
  // ===========================================================================
  let champ = null;
  function compilerChamp() {
    const err = $('#erreur-f');
    err.hidden = true;
    ['#champ-p', '#champ-q'].forEach((s) => $(s).classList.remove('invalide'));
    const arbres = [];
    for (let i = 0; i < 2; i++) {
      try { arbres.push(E.analyser(etat.F[i], ['x', 'y'])); } catch (e) {
        $(i ? '#champ-q' : '#champ-p').classList.add('invalide');
        err.innerHTML = K(i ? 'Q' : 'P') + ' : ' + (e.code === 'lettre' ? 'la lettre ' + K(e.details.lettre) + ' n’est pas permise (variables : ' + K('x') + ' et ' + K('y') + ').' : 'expression incomplète ou mal écrite.');
        err.hidden = false;
        return false;
      }
    }
    const [aP, aQ] = arbres;
    const d = (a, v) => E.simplifier(E.deriver(a, v));
    const Py = d(aP, 'y'), Qx = d(aQ, 'x');
    const rot = E.simplifier({ t: '-', a: Qx, b: Py });
    const C = (a) => E.compiler(a, ['x', 'y']);
    champ = { aP, aQ, P: C(aP), Q: C(aQ), Py, Qx, rot, rotf: C(rot), pot: potentiel(aP, aQ) };
    champ.F = (x, y) => [champ.P(x, y), champ.Q(x, y)];
    champ.rotNul = rot.t === 'n' && Math.abs(rot.v) < 1e-12;
    $('#apercu-f').innerHTML = K('\\vec{F}(x, y) = ' + vecteurTex(E.simplifier(aP), E.simplifier(aQ)), true);
    return true;
  }
  function vecteurTex(aP, aQ) {
    const terme = (a, u, premier) => {
      const v = E.valeurConstante(a);
      if (v === 0) return '';
      let s = E.tex(a);
      const somme = a.t === '+' || a.t === '-';
      if (v === 1) s = ''; else if (v === -1) s = '-';
      else if (somme) s = '\\left(' + s + '\\right)';
      if (!premier && !s.startsWith('-')) s = '+ ' + s;
      else if (!premier) s = '- ' + s.slice(1);
      return s + '\\,' + u + ' ';
    };
    const a = terme(aP, '\\vec{\\imath}', true), b = terme(aQ, '\\vec{\\jmath}', !a);
    return (a + b).trim() || '\\vec{0}';
  }
  // potentiel f (F = ∇f) quand P et Q sont des polynômes
  function polyDe(n) {
    const cle = (a, b) => a + ',' + b;
    const ajouter = (A, B, s) => { const R = new Map(A); for (const [k, c] of B) R.set(k, (R.get(k) || 0) + s * c); return R; };
    const mul = (A, B) => { const R = new Map(); for (const [k1, c1] of A) for (const [k2, c2] of B) { const [a1, b1] = k1.split(',').map(Number), [a2, b2] = k2.split(',').map(Number); const k = cle(a1 + a2, b1 + b2); R.set(k, (R.get(k) || 0) + c1 * c2); } return R; };
    const f = (m) => {
      switch (m.t) {
        case 'n': return new Map([[cle(0, 0), m.v]]);
        case 'c': return new Map([[cle(0, 0), m.n === 'pi' ? PI : Math.E]]);
        case 'v': return new Map([[m.n === 'x' ? cle(1, 0) : cle(0, 1), 1]]);
        case '+': { const a = f(m.a), b = f(m.b); return a && b ? ajouter(a, b, 1) : null; }
        case '-': { const a = f(m.a), b = f(m.b); return a && b ? ajouter(a, b, -1) : null; }
        case 'neg': { const a = f(m.a); return a ? ajouter(new Map(), a, -1) : null; }
        case '*': { const a = f(m.a), b = f(m.b); return a && b ? mul(a, b) : null; }
        case '/': { const a = f(m.a), c = E.valeurConstante(m.b); return a && c ? ajouter(new Map(), a, 1 / c) : null; }
        case '^': {
          const k = E.valeurConstante(m.b), a = f(m.a);
          if (!a || k === null || !Number.isInteger(k) || k < 0 || k > 12) return null;
          let R = new Map([[cle(0, 0), 1]]);
          for (let i = 0; i < k; i++) R = mul(R, a);
          return R;
        }
        default: return null;
      }
    };
    const R = f(n);
    if (!R) return null;
    for (const [k, c] of R) if (Math.abs(c) < 1e-14) R.delete(k);
    return R;
  }
  function arbreDePoly(R) {
    let a = null;
    const termes = [...R.entries()].sort((p, q) => { const [a1, b1] = p[0].split(',').map(Number), [a2, b2] = q[0].split(',').map(Number); return (a2 + b2) - (a1 + b1) || a2 - a1; });
    for (const [k, c] of termes) {
      const [ex, ey] = k.split(',').map(Number);
      let m = null;
      const fac = (v, e) => (e === 0 ? null : e === 1 ? { t: 'v', n: v } : { t: '^', a: { t: 'v', n: v }, b: { t: 'n', v: e } });
      for (const q of [fac('x', ex), fac('y', ey)]) if (q) m = m ? { t: '*', a: m, b: q } : q;
      const ac = Math.abs(c);
      const fr = E.fraction(ac, 60);
      let terme;
      if (!m) terme = { t: 'n', v: ac };
      else if (Math.abs(ac - 1) < 1e-12) terme = m;
      else if (fr && fr[1] !== 1) terme = { t: '/', a: fr[0] === 1 ? m : { t: '*', a: { t: 'n', v: fr[0] }, b: m }, b: { t: 'n', v: fr[1] } };
      else terme = { t: '*', a: { t: 'n', v: ac }, b: m };
      if (!a) a = c < 0 ? { t: 'neg', a: terme } : terme;
      else a = { t: c < 0 ? '-' : '+', a, b: terme };
    }
    return a || { t: 'n', v: 0 };
  }
  function potentiel(aP, aQ) {
    const P = polyDe(aP), Q = polyDe(aQ);
    if (!P || !Q) return null;
    // I = ∫ P dx ; f = I + ∫ (Q − ∂I/∂y) dy, si Q − ∂I/∂y ne dépend pas de x
    const I = new Map();
    for (const [k, c] of P) { const [a, b] = k.split(',').map(Number); I.set((a + 1) + ',' + b, (I.get((a + 1) + ',' + b) || 0) + c / (a + 1)); }
    const R = new Map(Q);
    for (const [k, c] of I) { const [a, b] = k.split(',').map(Number); if (b > 0) { const kk = a + ',' + (b - 1); R.set(kk, (R.get(kk) || 0) - c * b); } }
    for (const [k, c] of R) { const a = +k.split(',')[0]; if (a > 0 && Math.abs(c) > 1e-10) return null; }
    const f = new Map(I);
    for (const [k, c] of R) { if (Math.abs(c) < 1e-14) continue; const b = +k.split(',')[1]; const kk = '0,' + (b + 1); f.set(kk, (f.get(kk) || 0) + c / (b + 1)); }
    for (const [k, c] of f) if (Math.abs(c) < 1e-14) f.delete(k);
    const arbre = arbreDePoly(f);
    return { arbre, f: E.compiler(arbre, ['x', 'y']) };
  }

  // ===========================================================================
  //  La vue du champ
  // ===========================================================================
  const gChamp = new Graphe2D($('#v-champ'), {
    fenetre: Object.assign({}, etat.fen0), dessiner: dessinerChamp, zoom: true, deplacer: true,
    onClic: (x, y) => {
      if (etat.mode !== 'champ') return false;
      etat.sonde = [x, y]; gChamp.redessiner(); majSonde();
      return true;
    },
    onGlisser: (x, y) => { etat.sonde = [x, y]; gChamp.redessiner(); majSonde(); },
    onZoom: () => { normeMax = null; },
  });
  let normeMax = null;
  function echelleFleches(g, pas) {
    // la plus longue flèche de la grille mesure 0,9 pas
    let m = 0;
    const v = g.vis;
    for (let i = 0; i <= 16; i++) for (let j = 0; j <= 16; j++) {
      const F = champ.F(v.xmin + (v.xmax - v.xmin) * i / 16, v.ymin + (v.ymax - v.ymin) * j / 16);
      const n = Math.hypot(F[0], F[1]);
      if (Number.isFinite(n)) m = Math.max(m, n);
    }
    normeMax = m || 1;
    return 0.9 * pas / normeMax;
  }
  // couleur selon la norme : une seule teinte, du vert pâle (petite norme) au vert foncé (grande norme) ;
  // la clarté décroît régulièrement (échelle séquentielle, pas d'arc-en-ciel)
  const RAMPE = ['#9AD4B4', '#6CBF92', '#41A872', '#1D8F57', '#0E7442', '#0B5A30', '#02411E'].map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  function couleurNorme(t) {
    t = clamp(t, 0, 1) * (RAMPE.length - 1);
    const i = Math.min(RAMPE.length - 2, Math.floor(t)), f = t - i, a = RAMPE[i], b = RAMPE[i + 1];
    return 'rgb(' + a.map((v, k) => Math.round(v + (b[k] - v) * f)).join(',') + ')';
  }
  const degradeNorme = 'linear-gradient(90deg, ' + RAMPE.map((c) => 'rgb(' + c.join(',') + ')').join(', ') + ')';
  function dessinerChamp(g) {
    if (!champ) return;
    g.calculer();
    const v = g.vis;
    // fond : le rotationnel (onglet 3)
    if (etat.mode === 'conservatif' && etat.rot) dessinerRotationnel(g);
    if (etat.mode === 'green') dessinerRegionGreen(g);
    g.grilleAxes({ noms: ['x', 'y'] });
    // potentiel : courbes de niveau
    if (etat.mode === 'conservatif' && etat.pot && champ.pot) {
      const f = champ.pot.f;
      let mn = Infinity, mx = -Infinity;
      for (let i = 0; i <= 20; i++) for (let j = 0; j <= 20; j++) { const z = f(v.xmin + (v.xmax - v.xmin) * i / 20, v.ymin + (v.ymax - v.ymin) * j / 20); if (Number.isFinite(z)) { mn = Math.min(mn, z); mx = Math.max(mx, z); } }
      const niv = G.graduations(mn, mx, 14).valeurs;
      const lignes = G.isolignes(f, v.xmin, v.xmax, v.ymin, v.ymax, 90, 90, niv);
      lignes.forEach((l) => g.chemin(l, { stroke: '#7B4BAE', 'stroke-width': 1.2, opacity: 0.55 }));
    }
    // flèches (point initial en (x, y)) : leur nombre sur la hauteur de la vue se règle (onglet 1) ;
    // longueur proportionnelle à ‖F‖ ou la même pour toutes : la couleur donne alors la norme
    const pasPx = clamp(Math.min(v.W, v.H) / etat.nFleches, 12, 90);
    const pas = pasPx / v.sx;
    const lam = echelleFleches(g, pas);
    if (etat.fleches) {
      const gr = g.groupe({ class: 'g-champ' });
      const egales = etat.longueur === 'egale', teteEgale = clamp(0.72 * pasPx * 0.3, 3.5, 7.5);
      const x0 = Math.ceil(v.xmin / pas) * pas, y0 = Math.ceil(v.ymin / pas) * pas;
      for (let x = x0; x <= v.xmax; x += pas) for (let y = y0; y <= v.ymax; y += pas) {
        const F = champ.F(x, y);
        const n = Math.hypot(F[0], F[1]);
        if (!Number.isFinite(n) || n < 1e-9 * normeMax) continue;
        const c = couleurNorme(n / normeMax), k = egales ? 0.72 * pas / n : lam;
        g.fleche([x, y], [x + F[0] * k, y + F[1] * k], { stroke: c, fill: c, 'stroke-width': 1.6 }, gr, egales ? teteEgale : clamp(n * lam * v.sx * 0.38, 3, 7.5));
      }
    }
    if (etat.mode === 'champ') dessinerSonde(g);
    else if (etat.mode === 'travail') dessinerCourbe(g, lam);
    else if (etat.mode === 'green') dessinerGreen(g);
    else dessinerChemins(g, lam);
    redemarrerParticules();
  }
  const toileRot = document.createElement('canvas');
  function dessinerRotationnel(g) {
    const v = g.vis, n = 48, nh = Math.max(8, Math.round(n * v.H / v.W));
    let m = 0;
    const vals = new Float64Array(n * nh);
    for (let i = 0; i < n; i++) for (let j = 0; j < nh; j++) {
      const [x, y] = g.versMonde((i + 0.5) * v.W / n, (j + 0.5) * v.H / nh);
      const r = champ.rotf(x, y);
      vals[j * n + i] = r;
      if (Number.isFinite(r)) m = Math.max(m, Math.abs(r));
    }
    if (m < 1e-9) return;
    toileRot.width = n; toileRot.height = nh;
    const c = toileRot.getContext('2d'), img = c.createImageData(n, nh);
    for (let k = 0; k < n * nh; k++) {
      const r = vals[k], a = Number.isFinite(r) ? Math.abs(r) / m : 0;
      const col = r > 0 ? [192, 57, 43] : [37, 99, 168];
      img.data.set([col[0], col[1], col[2], Math.round(255 * 0.26 * a)], 4 * k);
    }
    c.putImageData(img, 0, 0);
    g.el('image', { href: toileRot.toDataURL(), x: 0, y: 0, width: v.W, height: v.H, preserveAspectRatio: 'none', class: 'g-rot' });
  }
  // échelle d'un vecteur isolé : sa vraie longueur, au plus 35 % de la fenêtre
  function echelleVraie(g, n) {
    const L = 0.35 * Math.min(g.vis.xmax - g.vis.xmin, g.vis.ymax - g.vis.ymin);
    return n > L ? L / n : 1;
  }
  function dessinerSonde(g) {
    const [x, y] = etat.sonde, F = champ.F(x, y);
    const lam = echelleVraie(g, Math.hypot(F[0], F[1]));
    if (Number.isFinite(F[0]) && Number.isFinite(F[1])) g.fleche([x, y], [x + F[0] * lam, y + F[1] * lam], { stroke: COUL.F, fill: COUL.F, 'stroke-width': 3 }, null, 10);
    g.poignee({ x, y, couleur: COUL.P, titre: 'La sonde', deplacer: (a, b) => { etat.sonde = [a, b]; gChamp.redessiner(); majSonde(); } });
    g.etiquette(x, y, K('\\vec{F}(' + fmtTex(x) + ',\\ ' + fmtTex(y) + ')'), 'ombre boite', 0, -22);
    $('#tete-champ').innerHTML = '<span><b>Le champ</b> ' + K('\\vec{F}(x, y)') + ' : un clic place la sonde</span>' +
      '<span class="droite legende-norme" title="La couleur des flèches donne la norme de F">' + K('\\|\\vec{F}\\|') + '<span>0</span><span class="barre-norme" style="background:' + degradeNorme + '"></span><span>' + fmt(normeMax, 2) + '</span></span>';
  }
  const fmtTex = (v) => fmt(v, 2).replace(',', '{,}').replace('−', '-');
  function majSonde() {
    if (!champ) return;
    const [x, y] = etat.sonde, F = champ.F(x, y);
    const n = Math.hypot(F[0], F[1]);
    $('#sonde').innerHTML = 'Sonde : ' + K('\\vec{F}(' + fmtTex(x) + ',\\ ' + fmtTex(y) + ') = ' + E.decimal(F[0], 2) + '\\,\\vec{\\imath} ' + (F[1] < 0 ? '- ' + E.decimal(-F[1], 2) : '+ ' + E.decimal(F[1], 2)) + '\\,\\vec{\\jmath}') + ', ' + K('\\|\\vec{F}\\| \\approx ' + E.decimal(n, 3)) + '.';
  }

  // ===========================================================================
  //  Onglet 2 : le travail le long d'une courbe r(t)
  // ===========================================================================
  let courbe = null;
  function compilerCourbe() {
    const err = $('#erreur-c');
    err.hidden = true;
    const ids = ['#champ-xt', '#champ-yt', '#champ-ta', '#champ-tb'];
    ids.forEach((s) => $(s).classList.remove('invalide'));
    const vals = [etat.C.x, etat.C.y, etat.C.a, etat.C.b];
    const arbres = [];
    for (let i = 0; i < 4; i++) {
      try { arbres.push(E.analyser(vals[i], i < 2 ? ['t'] : [])); } catch (e) {
        $(ids[i]).classList.add('invalide');
        err.innerHTML = 'Expression invalide' + (e.code === 'lettre' ? ' : la lettre ' + K(e.details.lettre) + ' n’est pas permise (variable : ' + K('t') + ').' : '.');
        err.hidden = false;
        return false;
      }
    }
    const a = E.valeurConstante(arbres[2]), b = E.valeurConstante(arbres[3]);
    if (!(b > a)) { err.innerHTML = 'Il faut ' + K('a < b') + '.'; err.hidden = false; return false; }
    const dx = E.simplifier(E.deriver(arbres[0], 't')), dy = E.simplifier(E.deriver(arbres[1], 't'));
    const C = (n) => E.compiler(n, ['t']);
    courbe = { ax: arbres[0], ay: arbres[1], aa: arbres[2], ab: arbres[3], a, b, x: C(arbres[0]), y: C(arbres[1]), dx: C(dx), dy: C(dy), tdx: dx, tdy: dy };
    courbe.r = (t) => [courbe.x(t), courbe.y(t)];
    courbe.g = (t) => { const p = courbe.r(t), F = champ.F(p[0], p[1]); return F[0] * courbe.dx(t) + F[1] * courbe.dy(t); };
    return true;
  }
  const tCourant = () => courbe.a + (courbe.b - courbe.a) * etat.t;
  function dessinerCourbe(g, lam) {
    if (!courbe) return;
    // la courbe, colorée selon le signe de F·T
    const n = 240;
    const pts = [];
    for (let i = 0; i <= n; i++) { const t = courbe.a + (courbe.b - courbe.a) * i / n; pts.push({ p: courbe.r(t), g: courbe.g(t), v: Math.hypot(courbe.dx(t), courbe.dy(t)) }); }
    const gr = g.groupe({ class: 'g-courbe-c' });
    g.chemin(pts.map((q) => q.p), { stroke: '#1C1C1A', 'stroke-width': 6.5, opacity: 0.12, 'stroke-linecap': 'round' }, gr);
    let m = 0;
    for (const q of pts) if (q.v > 0) m = Math.max(m, Math.abs(q.g / q.v));
    for (let i = 0; i < n; i++) {
      const q = pts[i], r = pts[i + 1];
      const ft = q.v > 0 ? (q.g / q.v + r.g / Math.max(r.v, 1e-12)) / 2 : 0;
      const c = Math.abs(ft) < 1e-9 * (m || 1) ? '#6B6A63' : ft > 0 ? COUL.plus : COUL.moins;
      g.chemin([q.p, r.p], { stroke: c, 'stroke-width': 3.6, 'stroke-linecap': 'round' }, gr);
    }
    // le sens de parcours
    for (const s of [0.3, 0.7]) {
      const t = courbe.a + (courbe.b - courbe.a) * s, p = courbe.r(t), d = [courbe.dx(t), courbe.dy(t)], l = Math.hypot(d[0], d[1]) || 1;
      const e = 0.001 / g.vis.sx * 60;
      g.fleche([p[0] - d[0] / l * e, p[1] - d[1] / l * e], [p[0] + d[0] / l * e * 0.2, p[1] + d[1] / l * e * 0.2], { stroke: '#1C1C1A', fill: '#1C1C1A', 'stroke-width': 0 }, gr, 11);
    }
    // la particule, F et T
    const t = tCourant(), p = courbe.r(t), F = champ.F(p[0], p[1]);
    const d = [courbe.dx(t), courbe.dy(t)], l = Math.hypot(d[0], d[1]) || 1, T = [d[0] / l, d[1] / l];
    lam = echelleVraie(g, Math.max(1, Math.hypot(F[0], F[1])));
    const longT = lam;
    g.fleche(p, [p[0] + T[0] * longT, p[1] + T[1] * longT], { stroke: COUL.T, fill: COUL.T, 'stroke-width': 3 }, null, 10);
    g.fleche(p, [p[0] + F[0] * lam, p[1] + F[1] * lam], { stroke: COUL.F, fill: COUL.F, 'stroke-width': 3 }, null, 10);
    g.point(p, { r: 6, fill: '#1C1C1A', stroke: '#fff', 'stroke-width': 2 });
    g.etiquette(p[0] + F[0] * lam, p[1] + F[1] * lam, K('\\vec{F}'), 'ombre', 10, -10);
    g.etiquette(p[0] + T[0] * longT, p[1] + T[1] * longT, K('\\vec{T}'), 'ombre', 10, 10);
    const a0 = courbe.r(courbe.a), b0 = courbe.r(courbe.b);
    g.point(a0, { r: 4, fill: '#fff', stroke: '#1C1C1A', 'stroke-width': 1.6 });
    g.point(b0, { r: 4, fill: '#1C1C1A' });
    $('#tete-champ').innerHTML = '<b>La courbe</b> ' + K('C : \\vec{r}(t)') + '<span class="droite leg"><span style="--c:' + COUL.plus + '"><span class="pastille-c"></span>' + K('\\vec{F}\\cdot\\vec{T} > 0') + '</span><span style="--c:' + COUL.moins + '"><span class="pastille-c"></span>' + K('\\vec{F}\\cdot\\vec{T} < 0') + '</span></span>';
  }
  function travailPartiel(t1) {
    return E.integrer(courbe.g, courbe.a, t1, 12);
  }
  function majTravail() {
    if (!courbe) return;
    const W = travailPartiel(courbe.b);
    const subs = (a) => substituer(a, { x: courbe.ax, y: courbe.ay });
    let integrande = null;
    try {
      integrande = E.simplifier({ t: '+', a: { t: '*', a: subs(champ.aP), b: courbe.tdx }, b: { t: '*', a: subs(champ.aQ), b: courbe.tdy } });
    } catch (e) { integrande = null; }
    let it = integrande ? E.tex(integrande) : '';
    if (it.length > 90) it = '\\vec{F}(\\vec{r}(t))\\cdot\\vec{r}\\,\'(t)';
    else if (/[+-]/.test(it.replace(/^-/, ''))) it = '\\left(' + it + '\\right)';
    $('#formule-travail').innerHTML = K('\\vec{r}\\,\'(t) = ' + vecteurTex(courbe.tdx, courbe.tdy), true) + K('W = \\int_C \\vec{F}\\cdot d\\vec{r} = \\int_{' + E.tex(courbe.aa) + '}^{' + E.tex(courbe.ab) + '} ' + it + '\\, dt', true);
    $('#resultat-travail').innerHTML = K('W = ' + txa(W), true) + '<p class="indice">À ' + K('t = ' + E.decimal(tCourant(), 2)) + ' : ' + K('W(t) \\approx ' + E.decimal(travailPartiel(tCourant()), 4)) + '.</p>';
  }
  function substituer(n, vals) {
    if (n.t === 'v' && vals[n.n]) return vals[n.n];
    const r = Object.assign({}, n);
    if (n.a) r.a = substituer(n.a, vals);
    if (n.b) r.b = substituer(n.b, vals);
    return r;
  }
  // ===========================================================================
  //  Onglet 3 : deux chemins de A à B (courbes de Bézier), rotationnel, potentiel
  // ===========================================================================
  const bez = (A, K1, B) => (s) => [(1 - s) * (1 - s) * A[0] + 2 * (1 - s) * s * K1[0] + s * s * B[0], (1 - s) * (1 - s) * A[1] + 2 * (1 - s) * s * K1[1] + s * s * B[1]];
  const bezD = (A, K1, B) => (s) => [2 * (1 - s) * (K1[0] - A[0]) + 2 * s * (B[0] - K1[0]), 2 * (1 - s) * (K1[1] - A[1]) + 2 * s * (B[1] - K1[1])];
  function travailChemin(K1, s1) {
    const { A, B } = etat.ch, r = bez(A, K1, B), d = bezD(A, K1, B);
    return E.integrer((s) => { const p = r(s), F = champ.F(p[0], p[1]), v = d(s); return F[0] * v[0] + F[1] * v[1]; }, 0, s1 === undefined ? 1 : s1, 12);
  }
  function dessinerChemins(g, lam) {
    const { A, B, K1, K2 } = etat.ch;
    const s = etat.s;
    [[K1, COUL.C1, 'C_1'], [K2, COUL.C2, 'C_2']].forEach(([Kc, c, nom], k) => {
      const r = bez(A, Kc, B);
      const pts = [...Array(101)].map((_, i) => r(i / 100));
      g.chemin([A, Kc, B], { stroke: c, 'stroke-width': 1, 'stroke-dasharray': '3 3', opacity: 0.6 });
      g.chemin(pts, { stroke: c, 'stroke-width': 4, 'stroke-linecap': 'round' });
      const m = r(0.5), m2 = r(0.53);
      g.fleche(m, m2, { stroke: c, fill: c, 'stroke-width': 0 }, null, 12);
      const lab = r(0.5);
      g.etiquette(lab[0], lab[1], K(nom), 'ombre', k ? 14 : -14, k ? 14 : -14).style.color = c;
      // la particule sur chaque chemin
      if (s < 0.999) {
        const p = r(s);
        g.point(p, { r: 5.5, fill: c, stroke: '#fff', 'stroke-width': 2 });
      }
      g.poignee({ x: Kc[0], y: Kc[1], couleur: c, rayon: 5, titre: 'Point de contrôle de ' + nom, deplacer: (x, y) => { Kc[0] = x; Kc[1] = y; majChemins(); } });
    });
    g.poignee({ x: A[0], y: A[1], couleur: COUL.P, titre: 'A', deplacer: (x, y) => { A[0] = x; A[1] = y; majChemins(); } });
    g.poignee({ x: B[0], y: B[1], couleur: COUL.P, titre: 'B', deplacer: (x, y) => { B[0] = x; B[1] = y; majChemins(); } });
    g.etiquette(A[0], A[1], K('A'), 'ombre', -14, 12);
    g.etiquette(B[0], B[1], K('B'), 'ombre', 14, -12);
    void lam;
    const W1 = travailChemin(K1), W2 = travailChemin(K2);
    const valeur = (c, nom, W) => '<span class="w-chemin" style="--c:' + c + '"><span class="pastille-c"></span>' + K(nom + ' = ' + txa(W)) + '</span>';
    $('#tete-champ').innerHTML = '<span><b>Deux chemins</b> de ' + K('A') + ' à ' + K('B') + ' : ' + valeur(COUL.C1, 'W_1', W1) + valeur(COUL.C2, 'W_2', W2) + '</span>' + (etat.rot ? '<span class="droite leg"><span style="--c:#C0392B"><span class="pastille-c"></span>' + K('\\operatorname{rot} > 0') + '</span><span style="--c:#2563A8"><span class="pastille-c"></span>' + K('\\operatorname{rot} < 0') + '</span></span>' : '');
  }
  function majChemins() {
    gChamp.redessiner(); panneauChemins();
  }
  function panneauChemins() {
    const W1 = travailChemin(etat.ch.K1), W2 = travailChemin(etat.ch.K2);
    $('#deux-w').innerHTML = '<div style="--c:' + COUL.C1 + '">' + K('W_1 = ' + txa(W1)) + '</div><div style="--c:' + COUL.C2 + '">' + K('W_2 = ' + txa(W2)) + '</div>';
    const egal = Math.abs(W1 - W2) < 1e-6 * (1 + Math.abs(W1));
    $('#verdict-chemins').innerHTML = '<div class="verdict ' + (egal ? 'oui' : 'non') + '">' + (egal ? K('W_1 = W_2') + ' pour ces deux chemins.' : K('W_1 \\neq W_2') + ' : le travail dépend du chemin, donc ' + K('\\vec{F}') + ' <b>n’est pas conservatif</b>. Le travail sur le chemin fermé ' + K('C_1 - C_2') + ' vaut ' + K(txa(W1 - W2)) + '.') + '</div>';
    // le test des dérivées croisées
    const tP = E.tex(champ.Py), tQ = E.tex(champ.Qx);
    $('#formule-test').innerHTML = K('\\frac{\\partial P}{\\partial y} = ' + tP + ',\\qquad \\frac{\\partial Q}{\\partial x} = ' + tQ, true);
    let html;
    if (champ.rotNul) {
      html = '<div class="verdict oui">' + K('\\tfrac{\\partial P}{\\partial y} = \\tfrac{\\partial Q}{\\partial x}') + ' sur ' + K('\\mathbb{R}^2') + ' : ' + K('\\vec{F}') + ' <b>est conservatif</b>.';
      if (champ.pot) {
        const { A, B } = etat.ch, f = champ.pot.f;
        html += ' Un potentiel : ' + K('f(x, y) = ' + E.tex(champ.pot.arbre)) + ', et ' + K('W = f(B) - f(A) = ' + txa(f(B[0], B[1]) - f(A[0], A[1]))) + '.';
      }
      html += '</div>';
    } else {
      html = '<div class="verdict non">' + K('\\tfrac{\\partial Q}{\\partial x} - \\tfrac{\\partial P}{\\partial y} = ' + E.tex(champ.rot) + ' \\neq 0') + ' : ' + K('\\vec{F}') + ' <b>n’est pas conservatif</b> (aucune fonction ' + K('f') + ' ne vérifie ' + K('\\nabla f = \\vec{F}') + ').</div>';
    }
    $('#verdict-test').innerHTML = html;
  }

  // ===========================================================================
  //  Onglet 4 : le théorème de Green (section 9.4)
  // ===========================================================================
  let CG = null;
  const integrerMorceaux = (f, cps, n) => { let s = 0; for (let i = 0; i + 1 < cps.length; i++) s += E.integrer(f, cps[i], cps[i + 1], n); return s; };
  function lireSommets(txt) {
    const morceaux = String(txt).split(';').map((m) => m.trim()).filter(Boolean);
    // un sommet : « (x, y) » ; une virgule suivie d'une espace sépare les coordonnées
    // (sinon la virgule seule), pour garder la virgule décimale : (0,5, 1)
    const pts = morceaux.map((m) => {
      const c = m.replace(/^[(\[]\s*/, '').replace(/\s*[)\]]$/, '');
      const parts = /,\s/.test(c) ? c.split(/,\s+/) : c.split(',');
      if (parts.length !== 2) throw new Error('sommet');
      return parts.map((t) => {
        const v = E.valeurConstante(E.analyser(t, []));
        if (v === null) throw new Error('nombre');
        return v;
      });
    });
    if (pts.length < 3) throw Object.assign(new Error(), { msg: 'Il faut au moins trois sommets.' });
    return pts;
  }
  function courbePolygone(P) {
    const n = P.length;
    const arete = (t) => Math.min(n - 1, Math.max(0, Math.floor(t)));
    const r = (t) => { const i = arete(t), s = t - i, A = P[i], B = P[(i + 1) % n]; return [A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s]; };
    const d = (t) => { const i = arete(t), A = P[i], B = P[(i + 1) % n]; return [B[0] - A[0], B[1] - A[1]]; };
    return { r, d, a: 0, b: n, coupures: [...Array(n + 1)].map((_, i) => i), sommets: P };
  }
  function compilerGreen() {
    const err = $('#erreur-green');
    err.hidden = true;
    ['#gx', '#gy', '#ga', '#gb', '#gpoly'].forEach((s) => $(s).classList.remove('invalide'));
    const G0 = etat.Gr;
    try {
      if (G0.type === 'poly') {
        try { CG = courbePolygone(lireSommets(G0.poly)); } catch (e) { $('#gpoly').classList.add('invalide'); throw Object.assign(new Error(), { msg: e.msg || 'Écrivez les sommets comme (0, 0); (1, 0); (0, 1).' }); }
      } else {
        const ids = ['#gx', '#gy', '#ga', '#gb'], src = [G0.x, G0.y, G0.a, G0.b], arbres = [];
        for (let i = 0; i < 4; i++) {
          try { arbres.push(E.analyser(src[i], i < 2 ? ['t'] : [])); } catch (e) { $(ids[i]).classList.add('invalide'); throw Object.assign(new Error(), { msg: 'Expression invalide' + (e.code === 'lettre' ? ' : la lettre ' + K(e.details.lettre) + ' n’est pas permise (variable : ' + K('t') + ').' : '.') }); }
        }
        const a = E.valeurConstante(arbres[2]), b = E.valeurConstante(arbres[3]);
        if (!(b > a)) throw Object.assign(new Error(), { msg: 'Il faut ' + K('a < b') + '.' });
        const C = (n) => E.compiler(n, ['t']);
        const x = C(arbres[0]), y = C(arbres[1]), dx = C(E.simplifier(E.deriver(arbres[0], 't'))), dy = C(E.simplifier(E.deriver(arbres[1], 't')));
        CG = { r: (t) => [x(t), y(t)], d: (t) => [dx(t), dy(t)], a, b, coupures: [a, b] };
      }
    } catch (e) { err.innerHTML = e.msg || 'La courbe est mal écrite.'; err.hidden = false; CG = null; return false; }
    // la courbe et son ouverture : elle doit être fermée
    const p0 = CG.r(CG.a), p1 = CG.r(CG.b);
    const L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
    if (L > 1e-6 * (1 + Math.hypot(p0[0], p0[1]))) { err.innerHTML = 'La courbe n’est pas fermée : ' + K('\\vec{r}(a) \\neq \\vec{r}(b)') + '.'; err.hidden = false; }
    if (G0.sens < 0) {
      const { r, d, a, b } = CG;
      CG = { r: (t) => r(a + b - t), d: (t) => { const v = d(a + b - t); return [-v[0], -v[1]]; }, a, b, coupures: CG.coupures.map((t) => a + b - t).reverse(), sommets: CG.sommets };
    }
    analyserGreen();
    return true;
  }
  function analyserGreen() {
    if (!CG || !champ) return;
    const C = CG, N = 500;
    C.pts = [];
    for (let i = 0; i <= N; i++) C.pts.push(C.r(C.a + (C.b - C.a) * i / N));
    // aire signée : ½ ∮ x dy − y dx (> 0 dans le sens antihoraire)
    const aireSignee = 0.5 * integrerMorceaux((t) => { const p = C.r(t), v = C.d(t); return p[0] * v[1] - p[1] * v[0]; }, C.coupures, 24);
    C.sigma = aireSignee >= 0 ? 1 : -1;
    C.aire = Math.abs(aireSignee);
    // ∮_C P dx + Q dy
    C.g = (t) => { const p = C.r(t), v = C.d(t), Fp = champ.F(p[0], p[1]); return Fp[0] * v[0] + Fp[1] * v[1]; };
    C.circ = integrerMorceaux(C.g, C.coupures, 24);
    // ∬_D rot dA : si D est étoilée par rapport à un point c, (t, s) ↦ c + s (r(t) − c)
    const bb = boiteDe(C.pts);
    const moy = C.pts.reduce((m, p) => [m[0] + p[0] / C.pts.length, m[1] + p[1] / C.pts.length], [0, 0]);
    C.centre = [moy, [0, 0], [(bb.x0 + bb.x1) / 2, (bb.y0 + bb.y1) / 2]].find((c) => etoilee(C, c)) || null;
    if (C.centre) {
      const c = C.centre;
      C.dbl = C.sigma * integrerMorceaux((t) => {
        const p = C.r(t), v = C.d(t), w = [p[0] - c[0], p[1] - c[1]];
        const cr = w[0] * v[1] - w[1] * v[0];
        if (Math.abs(cr) < 1e-15) return 0;
        return cr * E.integrer((s) => { const r = champ.rotf(c[0] + s * w[0], c[1] + s * w[1]); return Number.isFinite(r) ? r * s : 0; }, 0, 1, 4);
      }, C.coupures, 16);
      C.approx = false;
    } else { C.dbl = grilleRot(C, bb); C.approx = true; }
    C.singulier = singulierDans(C, bb) || Math.abs(C.circ - C.sigma * C.dbl) > 1e-5 * (1 + Math.abs(C.circ));
  }
  function boiteDe(pts) {
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const p of pts) if (Number.isFinite(p[0]) && Number.isFinite(p[1])) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
    return { x0, x1, y0, y1 };
  }
  function etoilee(C, c) {
    if (!dansPolygone(C.pts, c[0], c[1]) && !surBord(C.pts, c)) return false;
    let mx = 0;
    const vals = [];
    for (let i = 0; i <= 600; i++) {
      const t = C.a + (C.b - C.a) * i / 600, p = C.r(t), v = C.d(t);
      const cr = (p[0] - c[0]) * v[1] - (p[1] - c[1]) * v[0];
      vals.push(cr); mx = Math.max(mx, Math.abs(cr));
    }
    return vals.every((x) => C.sigma * x >= -1e-9 * (mx || 1));
  }
  function surBord(pts, c) { return pts.some((p) => Math.hypot(p[0] - c[0], p[1] - c[1]) < 1e-9); }
  function dansPolygone(pts, x, y) {
    let dedans = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const [xi, yi] = pts[i], [xj, yj] = pts[j];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) dedans = !dedans;
    }
    return dedans;
  }
  function grilleRot(C, bb) {
    const n = 220, hx = (bb.x1 - bb.x0) / n, hy = (bb.y1 - bb.y0) / n;
    let s = 0;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const x = bb.x0 + (i + 0.5) * hx, y = bb.y0 + (j + 0.5) * hy;
      if (!dansPolygone(C.pts, x, y)) continue;
      const r = champ.rotf(x, y);
      if (Number.isFinite(r)) s += r;
    }
    return s * hx * hy;
  }
  // F non défini (ou qui explose) dans D : une hypothèse du théorème manque
  function singulierDans(C, bb) {
    const n = 80, F = [];
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) {
      const x = bb.x0 + (bb.x1 - bb.x0) * i / n, y = bb.y0 + (bb.y1 - bb.y0) * j / n;
      if (!dansPolygone(C.pts, x, y)) continue;
      const v = champ.F(x, y), m = Math.hypot(v[0], v[1]);
      if (!Number.isFinite(m)) return true;
      F.push(m);
    }
    if (F.length < 10) return false;
    F.sort((p, q) => p - q);
    return F[F.length - 1] > 200 * (F[Math.floor(F.length / 2)] + 1e-12);
  }
  const tGreen = () => CG.a + (CG.b - CG.a) * etat.tg;
  function cheminD(g) { return g.d(CG.pts, true); }
  // la région D, avec le rotationnel en couleur de fond (sous la grille et les flèches)
  function dessinerRegionGreen(g) {
    if (!CG) return;
    const defs = g.el('defs', {});
    const clip = g.el('clipPath', { id: 'clip-green' }, defs);
    g.el('path', { d: cheminD(g) }, clip);
    g.el('path', { d: cheminD(g), fill: 'rgba(219,163,38,.14)', stroke: 'none' });
    if (etat.rot) {
      const avant = g.svg.lastChild;
      dessinerRotationnel(g);
      const img = g.svg.lastChild;
      if (img !== avant && img.tagName === 'image') img.setAttribute('clip-path', 'url(#clip-green)');
    }
  }
  function dessinerGreen(g) {
    if (!CG) return;
    const v = g.vis;
    // les petites cellules : leur circulation (sens antihoraire si rot > 0)
    if (etat.cellules) {
      const pas = clamp(Math.min(v.W, v.H) / 13, 30, 48) / v.sx;
      const cells = [];
      let mx = 0;
      for (let x = Math.ceil(v.xmin / pas) * pas; x <= v.xmax; x += pas) for (let y = Math.ceil(v.ymin / pas) * pas; y <= v.ymax; y += pas) {
        if (!dansPolygone(CG.pts, x, y)) continue;
        const r = champ.rotf(x, y);
        if (!Number.isFinite(r)) continue;
        cells.push([x, y, r]); mx = Math.max(mx, Math.abs(r));
      }
      const gr = g.groupe({ class: 'g-cellules' });
      for (const [x, y, r] of cells) {
        if (mx < 1e-12 || Math.abs(r) < 1e-6 * mx) { g.el('circle', { cx: g.X(x), cy: g.Y(y), r: 1.6, fill: '#6B6A63' }, gr); continue; }
        const rp = 4 + 8 * Math.sqrt(Math.abs(r) / mx), cx = g.X(x), cy = g.Y(y), coul = r > 0 ? '#C0392B' : '#2563A8';
        // arc de 300° ; écran : y vers le bas, donc « antihoraire » = sens trigonométrique inversé
        const sens = r > 0 ? -1 : 1, a0 = 0, a1 = sens * 5.2;
        const P0 = [cx + rp * Math.cos(a0), cy + rp * Math.sin(a0)], P1 = [cx + rp * Math.cos(a1), cy + rp * Math.sin(a1)];
        g.el('path', { d: `M${P0[0].toFixed(1)} ${P0[1].toFixed(1)}A${rp.toFixed(1)} ${rp.toFixed(1)} 0 1 ${sens > 0 ? 1 : 0} ${P1[0].toFixed(1)} ${P1[1].toFixed(1)}`, fill: 'none', stroke: coul, 'stroke-width': 1.5 }, gr);
        const tg = [-Math.sin(a1) * sens, Math.cos(a1) * sens], w = 3.2;
        g.el('path', { d: `M${(P1[0] + tg[0] * w).toFixed(1)} ${(P1[1] + tg[1] * w).toFixed(1)}L${(P1[0] - tg[0] * w - tg[1] * w).toFixed(1)} ${(P1[1] - tg[1] * w + tg[0] * w).toFixed(1)}L${(P1[0] - tg[0] * w + tg[1] * w).toFixed(1)} ${(P1[1] - tg[1] * w - tg[0] * w).toFixed(1)}Z`, fill: coul }, gr);
      }
    }
    // la courbe C, orientée
    g.chemin(CG.pts, { stroke: '#0B6E43', 'stroke-width': 3.6, 'stroke-linejoin': 'round' }, null, true);
    for (const s of [0.12, 0.37, 0.62, 0.87]) {
      const t = CG.a + (CG.b - CG.a) * s, p = CG.r(t), d = CG.d(t), l = Math.hypot(d[0], d[1]) || 1;
      const e = 14 / v.sx;
      g.fleche([p[0] - d[0] / l * e * 0.3, p[1] - d[1] / l * e * 0.3], [p[0] + d[0] / l * e * 0.7, p[1] + d[1] / l * e * 0.7], { stroke: '#0B6E43', fill: '#0B6E43', 'stroke-width': 0 }, null, 13);
    }
    // la particule et F
    const t = tGreen(), p = CG.r(t), Fp = champ.F(p[0], p[1]);
    const lam = echelleVraie(g, Math.hypot(Fp[0], Fp[1]));
    if (Number.isFinite(Fp[0]) && Number.isFinite(Fp[1])) g.fleche(p, [p[0] + Fp[0] * lam, p[1] + Fp[1] * lam], { stroke: COUL.F, fill: COUL.F, 'stroke-width': 3 }, null, 10);
    g.point(p, { r: 6, fill: '#1C1C1A', stroke: '#fff', 'stroke-width': 2 });
    $('#tete-champ').innerHTML = '<span><b>La courbe</b> ' + K('C') + ', ' + (CG.sigma > 0 ? 'sens antihoraire (positif)' : 'sens horaire (négatif)') + ', et la région ' + K('D') + '</span>' + (etat.rot ? '<span class="droite leg"><span style="--c:#C0392B"><span class="pastille-c"></span>' + K('\\operatorname{rot} > 0') + '</span><span style="--c:#2563A8"><span class="pastille-c"></span>' + K('\\operatorname{rot} < 0') + '</span></span>' : '');
  }
  function panneauGreen() {
    if (!CG) { $('#resultat-green').innerHTML = ''; return; }
    const rotTex = E.tex(champ.rot);
    const egal = Math.abs(CG.circ - CG.sigma * CG.dbl) < 1e-6 * (1 + Math.abs(CG.circ));
    let html = K('\\oint_C P\\,dx + Q\\,dy = ' + txa(CG.circ), true) +
      K('\\iint_D \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right) dA = \\iint_D ' + (/[+-]/.test(rotTex.replace(/^-/, '')) ? '\\left(' + rotTex + '\\right)' : rotTex) + '\\, dA ' + (CG.approx ? '\\approx ' + E.decimal(CG.dbl, 3) : '= ' + txa(CG.dbl)), true);
    if (CG.singulier && !egal) {
      html += '<div class="verdict non">Les deux valeurs diffèrent : ' + K('\\vec{F}') + ' n’est pas défini (ou n’est pas continûment dérivable) en un point de ' + K('D') + '. Une hypothèse du théorème de Green manque.</div>';
    } else if (CG.sigma < 0) {
      html += '<div class="verdict non">' + K('C') + ' est parcourue dans le sens <b>horaire</b> : ' + K('\\oint_C = -\\iint_D') + '. Le théorème de Green suppose le sens positif (antihoraire).</div>';
    } else {
      html += '<div class="verdict oui">Les deux intégrales sont égales : c’est le théorème de Green.</div>';
    }
    html += '<p class="indice">Aire de ' + K('D') + ' : ' + K('A = \\tfrac{1}{2}\\oint_C x\\,dy - y\\,dx = ' + txa(CG.aire)) + '.' + (CG.approx ? ' L’intégrale double est calculée sur une grille (région non étoilée).' : '') + '</p>';
    $('#resultat-green').innerHTML = html;
  }

  // ===========================================================================
  //  Écoulement : particules entraînées par le champ
  // ===========================================================================
  const toile = $('#particules');
  const ctx = toile.getContext('2d');
  let parts = [], animParts = null, dernier = null;
  function redemarrerParticules() {
    const v = gChamp.vis;
    if (!v) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (toile.width !== Math.round(v.W * dpr) || toile.height !== Math.round(v.H * dpr)) { toile.width = Math.round(v.W * dpr); toile.height = Math.round(v.H * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, v.W, v.H);
    if (!etat.ecoulement) { if (animParts) cancelAnimationFrame(animParts); animParts = null; return; }
    if (!parts.length) parts = [...Array(420)].map(() => nouvelle(Math.random() * 80));
    if (!animParts) { dernier = null; animParts = requestAnimationFrame(pas); }
  }
  function nouvelle(age) {
    const v = gChamp.vis;
    return { x: v.xmin + Math.random() * (v.xmax - v.xmin), y: v.ymin + Math.random() * (v.ymax - v.ymin), age: age || 0, vie: 60 + Math.random() * 90 };
  }
  function pas(t) {
    animParts = requestAnimationFrame(pas);
    const v = gChamp.vis;
    if (!v || !champ || document.hidden) return;
    const dt = dernier === null ? 16 : Math.min(40, t - dernier);
    dernier = t;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0,0,0,0.075)';
    ctx.fillRect(0, 0, v.W, v.H);
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = 'rgba(11,110,67,0.55)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    // vitesse : la plus grande norme parcourt un quart de la fenêtre par seconde
    const k = (v.xmax - v.xmin) * 0.25 / (normeMax || 1) * dt / 1000;
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      const F1 = champ.F(p.x, p.y);
      const xm = p.x + F1[0] * k / 2, ym = p.y + F1[1] * k / 2;
      const F2 = champ.F(xm, ym);
      const nx = p.x + F2[0] * k, ny = p.y + F2[1] * k;
      p.age++;
      if (!Number.isFinite(nx) || !Number.isFinite(ny) || p.age > p.vie || nx < v.xmin || nx > v.xmax || ny < v.ymin || ny > v.ymax) { parts[i] = nouvelle(); continue; }
      ctx.moveTo(gChamp.X(p.x), gChamp.Y(p.y));
      ctx.lineTo(gChamp.X(nx), gChamp.Y(ny));
      p.x = nx; p.y = ny;
    }
    ctx.stroke();
  }

  // ===========================================================================
  //  Commandes, onglets, exemples
  // ===========================================================================
  let curseurs = [];
  function construireCommande() {
    curseurs.forEach((c) => c.arreter());
    curseurs = [];
    const box = $('#commande');
    box.innerHTML = '';
    if (etat.mode === 'champ') {
      // les flèches : combien (sur la hauteur de la vue), et leur longueur ; ces réglages valent pour les quatre onglets
      curseurs.push(Cadre.curseur({
        nom: '\\text{flèches}', couleur: '#1D8F57', min: 6, max: 30, valeur: etat.nFleches, balayer: false, arrondir: (v) => Math.round(v),
        format: (v) => K(String(Math.round(v))), etiquette: 'Nombre de flèches sur la hauteur de la vue',
        changer: (v) => { v = Math.round(v); if (v !== etat.nFleches) { etat.nFleches = v; gChamp.redessiner(); } }, parent: box,
      }));
      const segL = el('div', { class: 'segment', role: 'group', 'aria-label': 'Longueur des flèches' }, box,
        '<button type="button" data-valeur="prop" title="La longueur des flèches est proportionnelle à ‖F‖">Longueur ∝ ‖F‖</button><button type="button" data-valeur="egale" title="Toutes les flèches ont la même longueur : la couleur donne ‖F‖">Même longueur</button>');
      Cadre.segments(segL, (v) => { etat.longueur = v; gChamp.redessiner(); }).choisir(etat.longueur, true);
    } else if (etat.mode === 'travail') {
      curseurs.push(Cadre.curseur({
        nom: 't', couleur: '#1C1C1A', min: 0, max: 1, valeur: etat.t, duree: 5000,
        format: (s) => K(E.decimal(courbe ? courbe.a + (courbe.b - courbe.a) * s : s, 2)), titreBalayer: 'La particule parcourt la courbe',
        changer: (s) => { etat.t = s; gChamp.redessiner(); majTravail(); },
        parent: box,
      }));
    } else if (etat.mode === 'green') {
      curseurs.push(Cadre.curseur({
        nom: 't', couleur: '#0B6E43', min: 0, max: 1, valeur: etat.tg, duree: 6000,
        format: (s) => K(E.decimal(CG ? CG.a + (CG.b - CG.a) * s : s, 2)), titreBalayer: 'La particule fait le tour de C',
        changer: (s) => { etat.tg = s; gChamp.redessiner(); },
        parent: box,
      }));
      const b = el('button', { type: 'button', class: 'btn', title: 'Parcourir C dans l’autre sens' }, box, '⇄ Inverser le sens');
      b.addEventListener('click', () => { etat.Gr.sens = -etat.Gr.sens; if (compilerGreen()) majTout(); });
    } else {
      curseurs.push(Cadre.curseur({
        nom: 's', couleur: '#1C1C1A', min: 0, max: 1, valeur: etat.s, duree: 4000,
        format: (s) => K(E.decimal(s, 2)), titreBalayer: 'Les particules parcourent les deux chemins',
        changer: (s) => { etat.s = s; gChamp.redessiner(); },
        parent: box,
      }));
    }
  }
  const EXEMPLES = {
    champ: [
      { titre: 'Section 9.1', items: [
        { id: 'f1', tex: '-y\\,\\vec{\\imath} + x\\,\\vec{\\jmath}', F: ['-y', 'x'], titre: 'Exemple 1 : chaque flèche est tangente à un cercle centré à l’origine' },
        { id: 'f2', tex: 'x\\,\\vec{\\imath} + y\\,\\vec{\\jmath}', F: ['x', 'y'], titre: 'Un champ radial' },
        { id: 'f3', tex: '\\nabla(x^2y - y^3)', F: ['2xy', 'x^2 - 3y^2'], titre: 'Un champ de gradient : ∇f = 2xy i + (x² − 3y²) j' },
        { id: 'f4', tex: '\\frac{-x\\,\\vec{\\imath} - y\\,\\vec{\\jmath}}{(x^2+y^2)^{3/2}}', F: ['-x/(x^2+y^2)^(3/2)', '-y/(x^2+y^2)^(3/2)'], titre: 'Le champ gravitationnel (dans le plan)' },
        { id: 'f5', tex: 'y\\,\\vec{\\imath} + \\sin x\\,\\vec{\\jmath}', F: ['y', 'sin(x)'], titre: 'Un champ avec des tourbillons' },
      ] },
    ],
    travail: [
      { titre: 'Section 9.2', items: [
        { id: 't1', tex: 'x^2\\vec{\\imath} - xy\\,\\vec{\\jmath},\\ \\text{quart de cercle}', F: ['x^2', '-x y'], C: { x: 'cos(t)', y: 'sin(t)', a: '0', b: 'pi/2' }, fen: 1.6, titre: 'Le travail de F = x² i − xy j le long du quart de cercle (W = −2/3)' },
        { id: 't2', tex: '-y\\,\\vec{\\imath} + x\\,\\vec{\\jmath},\\ \\text{cercle}', F: ['-y', 'x'], C: { x: 'cos(t)', y: 'sin(t)', a: '0', b: '2pi' }, fen: 1.8, titre: 'Le champ tourne avec la particule : W = 2π' },
        { id: 't3', tex: 'x\\,\\vec{\\imath} + y\\,\\vec{\\jmath},\\ \\text{cercle}', F: ['x', 'y'], C: { x: 'cos(t)', y: 'sin(t)', a: '0', b: '2pi' }, fen: 1.8, titre: 'Champ perpendiculaire au mouvement : W = 0' },
        { id: 't4', tex: 'y\\,\\vec{\\imath} + x\\,\\vec{\\jmath},\\ y = x^2', F: ['y', 'x'], C: { x: 't', y: 't^2', a: '0', b: '1' }, fen: 1.6, titre: 'Le long de la parabole y = x², de (0, 0) à (1, 1)' },
        { id: 't5', tex: '-y\\,\\vec{\\imath} + x\\,\\vec{\\jmath},\\ \\text{segment}', F: ['-y', 'x'], C: { x: '-1 + 2t', y: '1 - t', a: '0', b: '1' }, fen: 2, titre: 'Le long d’un segment' },
      ] },
    ],
    conservatif: [
      { titre: 'Section 9.3 (diapositive)', items: [
        { id: 'c1', tex: '-x\\,\\vec{\\imath} + x\\,\\vec{\\jmath}', F: ['-x', 'x'], ch: { A: [-0.97, -0.97], B: [0.97, 0.97], K1: [0, 0], K2: [0.97, -0.97] }, fen: 1.25, titre: 'Est-ce que F est conservatif ? (la figure de la diapositive, F = −x i + x j)' },
      ] },
      { titre: 'Manuel', items: [
        { id: 'c2', tex: '(x - y)\\,\\vec{\\imath} + (x - 2)\\,\\vec{\\jmath}', F: ['x - y', 'x - 2'], ch: { A: [-2, -1], B: [2, 1.5], K1: [-1.5, 2], K2: [2, -2] }, fen: 3, titre: 'Exemple : ∂P/∂y = −1 et ∂Q/∂x = 1' },
        { id: 'c3', tex: '(3 + 2xy)\\,\\vec{\\imath} + (x^2 - 3y^2)\\,\\vec{\\jmath}', F: ['3 + 2xy', 'x^2 - 3y^2'], ch: { A: [0, 1], B: [1.5, -1], K1: [1.5, 2], K2: [-1, -1.5] }, fen: 2.5, titre: 'Exemple : conservatif, f = 3x + x²y − y³' },
        { id: 'c4', tex: '\\nabla(x^2y - y^3)', F: ['2xy', 'x^2 - 3y^2'], ch: { A: [-1.5, -1], B: [1.5, 1], K1: [-1.5, 2], K2: [2, -2] }, fen: 2.5, titre: 'Un champ de gradient : le travail ne dépend que des extrémités' },
      ] },
    ],
    green: [
      { titre: 'Section 9.4', items: [
        { id: 'v1', tex: '\\oint_C x^4\\,dx + xy\\,dy,\\ \\text{triangle}', F: ['x^4', 'x y'], Gr: { type: 'poly', poly: '(0, 0); (1, 0); (0, 1)' }, fen: 1.4, titre: 'Exemple 1 : le triangle de sommets (0, 0), (1, 0) et (0, 1) ; la valeur est 1/6' },
        { id: 'v2', tex: '(3y - e^{\\sin x})\\,dx + (7x + \\sqrt{y^4 + 1})\\,dy', F: ['3y - e^(sin(x))', '7x + sqrt(y^4 + 1)'], Gr: { type: 'param', x: '3cos(t)', y: '3sin(t)', a: '0', b: '2pi' }, fen: 4, titre: 'Exemple 2 : le cercle x² + y² = 9 ; la valeur est 36π' },
        { id: 'v3', tex: '\\text{aire d’une ellipse}', F: ['-y/2', 'x/2'], Gr: { type: 'param', x: '3cos(t)', y: '2sin(t)', a: '0', b: '2pi' }, fen: 3.6, titre: 'Le calcul des aires : A = ½ ∮ x dy − y dx = πab = 6π' },
        { id: 'v4', tex: '\\text{aire d’une cardioïde}', F: ['-y/2', 'x/2'], Gr: { type: 'param', x: '(1 + cos(t)) cos(t)', y: '(1 + cos(t)) sin(t)', a: '0', b: '2pi' }, fen: 2.4, titre: 'L’aire de la cardioïde r = 1 + cos θ : 3π/2' },
        { id: 'v5', tex: '-y\\,\\vec{\\imath} + x\\,\\vec{\\jmath},\\ \\text{cercle}', F: ['-y', 'x'], Gr: { type: 'param', x: 'cos(t)', y: 'sin(t)', a: '0', b: '2pi' }, fen: 1.6, titre: 'Rotationnel constant égal à 2 : la circulation vaut deux fois l’aire' },
        { id: 'v6', tex: 'xy\\,\\vec{\\imath} + x^2\\,\\vec{\\jmath},\\ \\text{rectangle}', F: ['x y', 'x^2'], Gr: { type: 'poly', poly: '(0, 0); (2, 0); (2, 1); (0, 1)' }, fen: 2.4, titre: 'Le rectangle [0, 2] × [0, 1] : ∬ x dA = 2' },
        { id: 'v7', tex: '\\frac{-y\\,\\vec{\\imath} + x\\,\\vec{\\jmath}}{x^2 + y^2}', F: ['-y/(x^2 + y^2)', 'x/(x^2 + y^2)'], Gr: { type: 'param', x: 'cos(t)', y: 'sin(t)', a: '0', b: '2pi' }, fen: 1.6, titre: 'Attention : F n’est pas défini à l’origine, qui est dans D' },
      ] },
    ],
  };
  let ex = null;
  function construireExemples() {
    const box = $('#exemples'), nouveau = box.cloneNode(false);
    box.replaceWith(nouveau);
    ex = Cadre.exemples(nouveau, EXEMPLES[etat.mode], choisirExemple);
    ex.marquer(etat.exemple);
  }
  function choisirExemple(id) {
    let tr = null;
    for (const mode in EXEMPLES) for (const g of EXEMPLES[mode]) for (const x of g.items) if (x.id === id) tr = { mode, x };
    if (!tr) return;
    const { mode, x } = tr;
    etat.exemple = id;
    etat.F = x.F.slice();
    $('#champ-p').value = x.F[0]; $('#champ-q').value = x.F[1];
    if (x.C) { etat.C = Object.assign({}, x.C); ['x', 'y', 'a', 'b'].forEach((k, i) => { $(['#champ-xt', '#champ-yt', '#champ-ta', '#champ-tb'][i]).value = x.C[k]; }); etat.t = 0.6; }
    if (x.ch) { etat.ch = JSON.parse(JSON.stringify(x.ch)); etat.s = 1; }
    if (x.Gr) { etat.Gr = Object.assign({ sens: 1, poly: '', x: '', y: '', a: '0', b: '2pi' }, x.Gr); etat.tg = 0.3; remplirGreen(); }
    const f = x.fen || 3;
    etat.fen0 = { xmin: -f, xmax: f, ymin: -f, ymax: f };
    gChamp.fen = Object.assign({}, etat.fen0);
    compilerChamp();
    if (x.C) compilerCourbe();
    if (x.Gr) compilerGreen();
    parts = [];
    if (etat.mode !== mode) { etat.mode = mode; ongl.choisir(mode, true); }
    construireExemples();
    construireCommande();
    majTout();
  }
  function appliquerDisposition() {
    const m = etat.mode;
    $('#bascule-rot').hidden = !(m === 'conservatif' || m === 'green');
    $('#bascule-pot').hidden = m !== 'conservatif';
    $('#bascule-cellules').hidden = m !== 'green';
    document.querySelectorAll('[data-pour]').forEach((c) => { c.hidden = !c.dataset.pour.split(' ').includes(m); });
  }
  function majTout() {
    appliquerDisposition();
    if (!champ) return;
    gChamp.redessiner();
    if (etat.mode === 'champ') majSonde();
    else if (etat.mode === 'travail') { if (courbe) majTravail(); }
    else if (etat.mode === 'green') panneauGreen();
    else panneauChemins();
  }
  function changerMode(m) {
    if (etat.mode === m) return;
    etat.mode = m;
    ongl.choisir(m, true);
    if (m === 'travail' && !courbe) compilerCourbe();
    if (m === 'green' && !CG) compilerGreen();
    construireExemples();
    construireCommande();
    majTout();
  }

  // ===========================================================================
  //  Démarrage
  // ===========================================================================
  const ongl = Cadre.onglets($('.onglets'), changerMode);
  Cadre.rendreMaths(document);
  Cadre.aide($('#btn-aide'), $('#aide'));
  Cadre.pleinEcran($('#btn-plein-ecran'));
  Cadre.panneau($('#btn-panneau'));
  const zoomer = (f) => {
    const F = gChamp.fen, cx = (F.xmin + F.xmax) / 2, cy = (F.ymin + F.ymax) / 2;
    gChamp.fen = { xmin: cx + (F.xmin - cx) * f, xmax: cx + (F.xmax - cx) * f, ymin: cy + (F.ymin - cy) * f, ymax: cy + (F.ymax - cy) * f };
    parts = []; majTout();
  };
  $('#btn-zoom-moins').addEventListener('click', () => zoomer(1.25));
  $('#btn-zoom-plus').addEventListener('click', () => zoomer(0.8));
  $('#btn-recadrer').addEventListener('click', () => { gChamp.fen = Object.assign({}, etat.fen0); parts = []; majTout(); });
  $('#case-ecoulement').checked = etat.ecoulement;
  $('#case-ecoulement').addEventListener('change', (e) => { etat.ecoulement = e.target.checked; redemarrerParticules(); });
  $('#case-fleches').addEventListener('change', (e) => { etat.fleches = e.target.checked; majTout(); });
  $('#case-rot').addEventListener('change', (e) => { etat.rot = e.target.checked; majTout(); });
  $('#case-pot').addEventListener('change', (e) => { etat.pot = e.target.checked; majTout(); });
  const appliquerF = () => { etat.F = [$('#champ-p').value, $('#champ-q').value]; if (compilerChamp()) { parts = []; if (CG) analyserGreen(); majTout(); } };
  // la courbe fermée du théorème de Green
  function remplirGreen() {
    const G0 = etat.Gr;
    $('#gx').value = G0.x; $('#gy').value = G0.y; $('#ga').value = G0.a; $('#gb').value = G0.b; $('#gpoly').value = G0.poly;
    segGreen.choisir(G0.type, true);
    $('#green-param').hidden = G0.type !== 'param';
    $('#green-poly').hidden = G0.type !== 'poly';
  }
  const segGreen = Cadre.segments($('#green-type'), (v) => { etat.Gr.type = v; remplirGreen(); if (compilerGreen()) majTout(); });
  const appliquerGr = () => { Object.assign(etat.Gr, { x: $('#gx').value, y: $('#gy').value, a: $('#ga').value, b: $('#gb').value, poly: $('#gpoly').value }); if (compilerGreen()) majTout(); };
  ['#gx', '#gy', '#ga', '#gb', '#gpoly'].forEach((sel) => { $(sel).addEventListener('change', appliquerGr); $(sel).addEventListener('keydown', (e) => { if (e.key === 'Enter') appliquerGr(); }); });
  $('#case-cellules').addEventListener('change', (e) => { etat.cellules = e.target.checked; majTout(); });
  remplirGreen();
  ['#champ-p', '#champ-q'].forEach((s) => { $(s).addEventListener('change', appliquerF); $(s).addEventListener('keydown', (e) => { if (e.key === 'Enter') appliquerF(); }); });
  const appliquerC = () => { etat.C = { x: $('#champ-xt').value, y: $('#champ-yt').value, a: $('#champ-ta').value, b: $('#champ-tb').value }; if (compilerCourbe()) majTout(); };
  ['#champ-xt', '#champ-yt', '#champ-ta', '#champ-tb'].forEach((s) => { $(s).addEventListener('change', appliquerC); $(s).addEventListener('keydown', (e) => { if (e.key === 'Enter') appliquerC(); }); });
  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea, select') && e.target.type !== 'range' && e.target.type !== 'checkbox') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (['1', '2', '3', '4'].includes(k)) changerMode(['champ', 'travail', 'conservatif', 'green'][+k - 1]);
    else if (k === 'e') $('#case-ecoulement').click();
    else if (k === 'v') $('#case-fleches').click();
    else if (k === 'f') $('#btn-recadrer').click();
    else if (k === 'p') $('#btn-panneau').click();
    else if (k === ' ') { e.preventDefault(); if (curseurs[0] && curseurs[0].bouton) curseurs[0].bouton.click(); } else return;
  });
  $('#champ-p').value = etat.F[0]; $('#champ-q').value = etat.F[1];
  ['x', 'y', 'a', 'b'].forEach((k, i) => { $(['#champ-xt', '#champ-yt', '#champ-ta', '#champ-tb'][i]).value = etat.C[k]; });
  compilerChamp();
  compilerCourbe();
  construireExemples();
  construireCommande();
  majTout();
  window.__champs = { etat, choisirExemple, changerMode, champ: () => champ, courbe: () => courbe, curseurs: () => curseurs, travailChemin, CG: () => CG };
})();
