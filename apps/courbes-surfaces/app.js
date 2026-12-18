/* =============================================================================
   Courbes et surfaces paramétrées — prototype (MAP1007, 8.2–8.4, 10.1–10.2)
   Remplace les démonstrations Desmos : vecteur tangent (8.2), trièdre de
   Frenet et courbure (8.3), vitesse et accélération (8.4), surfaces
   paramétrées et courbes de grille (10.1), plan tangent et aire (10.2).
   ============================================================================= */
'use strict';

(function () {
  const { K, fmt, clamp, el, Vue3D, Graphe2D } = Cadre;
  const E = Expr, G = Geo, V3 = Geo.V3;
  const PI = Math.PI;
  const $ = (s) => document.querySelector(s);
  const COUL = { C: '#0B6E43', T: '#C0392B', N: '#2563A8', B: '#0E8954', osc: '#C48F16', v: '#7B4BAE', a: '#B03AA0', u: '#C0392B', w: '#2563A8', n: '#1C1C1A', P: '#1C1C1A' };
  const tx = (v) => E.texNombre(v, { d: 3 });
  const txa = (v) => E.texNombre(v, { d: 3, approx: true });
  const txb = (v) => E.texNombre(v, { d: 2, barre: true });
  const vtex = (v) => '\\left\\langle ' + v.map(tx).join(',\\ ') + ' \\right\\rangle';

  const etat = {
    mode: 'courbe',
    C: { x: '1 + t^3', y: 't e^(-t)', z: 'sin(2t)', a: '-1', b: '1.2' }, t: 1 / 2.2,
    S: { x: '(2 + sin(v)) cos(u)', y: '(2 + sin(v)) sin(u)', z: 'u + cos(v)', u0: '0', u1: '4pi', v0: '0', v1: '2pi' }, uv: [0.56, 0.25],
    tnb: true, osc: true, va: false, grille: true, plan: true, exemple: null,
  };

  const vue = new Vue3D($('#c3d'), { vue: { theta: 0.75, phi: 0.38 }, distance: 4.2 });
  const R = vue.rendu;
  const gB = new Graphe2D($('#vB'), { memeEchelle: false, dessiner: (g) => dessiner2D(g, 'B'), marge: 20 });
  const gC = new Graphe2D($('#vC'), { memeEchelle: false, dessiner: (g) => dessiner2D(g, 'C'), marge: 20 });
  function vecteurTex(arbres) {
    return '\\left\\langle ' + arbres.map((a) => E.tex(a)).join(',\\ ') + ' \\right\\rangle';
  }
  function erreurChamp(e, vars) {
    return e.code === 'lettre' ? 'La lettre ' + K(e.details.lettre) + ' n’est pas permise (variables : ' + vars.map(K).join(', ') + ').' : 'Une expression est incomplète ou mal écrite.';
  }
  function boiteDe(pts, min) {
    const b = { min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] };
    for (const p of pts) if (G.finie(p)) for (let i = 0; i < 3; i++) { b.min[i] = Math.min(b.min[i], p[i]); b.max[i] = Math.max(b.max[i], p[i]); }
    const ext = Math.max(...[0, 1, 2].map((i) => b.max[i] - b.min[i]), 1e-6);
    for (let i = 0; i < 3; i++) {
      // l'origine dans la boîte (les axes), une épaisseur minimale, une marge
      b.min[i] = Math.min(b.min[i], 0); b.max[i] = Math.max(b.max[i], 0);
      const e = b.max[i] - b.min[i], m = Math.max(0, (min || 0.35) * ext - e) / 2 + 0.1 * ext;
      b.min[i] -= m; b.max[i] += m;
    }
    return b;
  }

  // ===========================================================================
  //  Courbe r(t)
  // ===========================================================================
  let C = null;
  function compilerCourbe() {
    const err = $('#erreur-c');
    err.hidden = true;
    const ids = ['#cx', '#cy', '#cz', '#ca', '#cb'];
    ids.forEach((s) => $(s).classList.remove('invalide'));
    const src = [etat.C.x, etat.C.y, etat.C.z, etat.C.a, etat.C.b];
    const arbres = [];
    for (let i = 0; i < 5; i++) {
      try { arbres.push(E.analyser(src[i], i < 3 ? ['t'] : [])); } catch (e) { $(ids[i]).classList.add('invalide'); err.innerHTML = erreurChamp(e, ['t']); err.hidden = false; return false; }
    }
    const a = E.valeurConstante(arbres[3]), b = E.valeurConstante(arbres[4]);
    if (!(b > a)) { err.innerHTML = 'Il faut ' + K('a < b') + '.'; err.hidden = false; return false; }
    const d1 = arbres.slice(0, 3).map((n) => E.simplifier(E.deriver(n, 't')));
    const d2 = d1.map((n) => E.simplifier(E.deriver(n, 't')));
    const comp = (l) => l.map((n) => E.compiler(n, ['t']));
    const r = comp(arbres.slice(0, 3)), r1 = comp(d1), r2 = comp(d2);
    C = { arbres: arbres.slice(0, 3), d1, d2, a, b, aa: arbres[3], ab: arbres[4] };
    C.r = (t) => r.map((f) => f(t));
    C.v = (t) => r1.map((f) => f(t));
    C.acc = (t) => r2.map((f) => f(t));
    C.kappa = (t) => { const v = C.v(t), w = V3.cross(v, C.acc(t)), n = V3.norme(v); return V3.norme(w) / (n * n * n); };
    C.vitesse = (t) => V3.norme(C.v(t));
    const pts = [];
    for (let i = 0; i <= 400; i++) pts.push(C.r(a + (b - a) * i / 400));
    C.pts = pts;
    C.boite = boiteDe(pts);
    C.ell = 0.2 * Math.max(...[0, 1, 2].map((i) => C.boite.max[i] - C.boite.min[i]));
    let vm = 0, am = 0;
    for (let i = 0; i <= 100; i++) { const t = a + (b - a) * i / 100; vm = Math.max(vm, V3.norme(C.v(t))); am = Math.max(am, V3.norme(C.acc(t))); }
    C.vMax = vm || 1; C.aMax = am || 1;
    C.L = E.integrer(C.vitesse, a, b, 24);
    return true;
  }
  const t0 = () => C.a + (C.b - C.a) * etat.t;
  function repere(t) {
    const v = C.v(t), acc = C.acc(t);
    const T = V3.unit(v), w = V3.cross(v, acc), nw = V3.norme(w);
    if (nw < 1e-12) return { T, N: null, B: null, kappa: 0 };
    const B = V3.mul(w, 1 / nw), N = V3.cross(B, T);
    return { T, N, B, kappa: nw / Math.pow(V3.norme(v), 3) };
  }
  function sceneCourbe() {
    R.definirSurface(null);
    R.definirBoite(C.boite, [1, 1, 1]);
    vue.axes(C.boite);
    const L = (nom, pts, coul, larg, o) => R.definirLignes('sc:' + nom, pts, Object.assign({ couleur: coul, largeur: larg || 3, cachee: 'aucune', couper: false }, o || {}));
    L('courbe', [C.pts.filter(G.finie)], COUL.C, 3.6);
    const t = t0(), p = C.r(t), F = repere(t), l = C.ell;
    const et = [{ p, html: K('\\vec{r}(t_0)'), classe: 'ombre', dx: -18, dy: 14 }];
    const fleche = (nom, d, coul, lab) => {
      const q = V3.add(p, d);
      L(nom, [[p, q]], coul, 3.2);
      R.definirFleches('sc:' + nom, [{ pointe: q, dir: V3.mul(V3.unit(d), l * 0.05) }], coul, 6.5);
      et.push({ p: q, html: K(lab), classe: 'ombre', dx: 10, dy: -8 });
    };
    if (etat.tnb) {
      fleche('T', V3.mul(F.T, l), COUL.T, '\\vec{T}');
      if (F.N) { fleche('N', V3.mul(F.N, l), COUL.N, '\\vec{N}'); fleche('B', V3.mul(F.B, l), COUL.B, '\\vec{B}'); }
    }
    if (etat.va) {
      const v = C.v(t), a = C.acc(t);
      fleche('v', V3.mul(v, 1.6 * l / C.vMax), COUL.v, '\\vec{v}');
      if (V3.norme(a) > 1e-12) fleche('a', V3.mul(a, 1.6 * l / C.aMax), COUL.a, '\\vec{a}');
    }
    if (etat.osc && F.N && F.kappa > 1e-9) {
      const rho = 1 / F.kappa, c = V3.add(p, V3.mul(F.N, rho));
      if (rho < 40 * l) {
        L('osc', [G.arc(c, V3.mul(F.N, -1), F.T, rho, 0, 2 * PI, 160)], COUL.osc, 2, { alpha: 0.9 });
        L('rayon', [[p, c]], COUL.osc, 1.3, { pointille: 0.04 });
        R.definirPoints([{ p, couleur: COUL.P, taille: 10 }, { p: c, couleur: COUL.osc, taille: 7 }]);
      } else R.definirPoints([{ p, couleur: COUL.P, taille: 10 }]);
    } else R.definirPoints([{ p, couleur: COUL.P, taille: 10 }]);
    vue.definirEtiquettes(et);
    $('#titre-3d').innerHTML = K('t_0 = ' + txb(t) + ',\\ \\ \\kappa = ' + E.decimal(F.kappa, 3));
  }
  function panneauCourbe() {
    $('#formule-courbe').innerHTML = K("\\vec{r}\\,'(t) = " + vecteurTex(C.d1), true) + K("\\vec{r}\\,''(t) = " + vecteurTex(C.d2), true);
    const t = t0(), F = repere(t), v = C.v(t), a = C.acc(t);
    const lignes = [['\\vec{r}(t_0)', vtex(C.r(t))], ["\\vec{r}\\,'(t_0)", vtex(v)], ['\\vec{T}(t_0)', vtex(F.T)]];
    if (F.N) lignes.push(['\\vec{N}(t_0)', vtex(F.N)], ['\\vec{B}(t_0)', vtex(F.B)]);
    if (etat.va) lignes.push(['\\vec{a}(t_0)', vtex(a)], ['\\|\\vec{v}(t_0)\\|', txa(V3.norme(v))]);
    $('#vec-courbe').innerHTML = lignes.map(([n, v2]) => '<span class="lib">' + K(n) + '</span><span class="val">' + K('= ' + v2) + '</span>').join('');
    const Lt = E.integrer(C.vitesse, C.a, t, 16);
    $('#resultat-courbe').innerHTML = K('\\kappa(t_0) = \\frac{\\|\\vec{r}\\,\' \\times \\vec{r}\\,\'\'\\|}{\\|\\vec{r}\\,\'\\|^3} = ' + txa(F.kappa), true) + (F.kappa > 1e-9 ? '<p class="indice">Rayon du cercle osculateur : ' + K('1/\\kappa = ' + txa(1 / F.kappa)) + '.</p>' : '') + K('L = \\int_{' + E.tex(C.aa) + '}^{' + E.tex(C.ab) + '} \\|\\vec{r}\\,\'(t)\\|\\, dt = ' + txa(C.L), true) + '<p class="indice">Parcourue jusqu’à ' + K('t_0') + ' : ' + K('s(t_0) \\approx ' + E.decimal(Lt, 3)) + '.</p>';
  }

  // ===========================================================================
  //  Surface r(u, v)
  // ===========================================================================
  let S = null;
  function compilerSurface() {
    const err = $('#erreur-s');
    err.hidden = true;
    const ids = ['#sx', '#sy', '#sz', '#su0', '#su1', '#sv0', '#sv1'];
    ids.forEach((s) => $(s).classList.remove('invalide'));
    const src = [etat.S.x, etat.S.y, etat.S.z, etat.S.u0, etat.S.u1, etat.S.v0, etat.S.v1];
    const arbres = [];
    for (let i = 0; i < 7; i++) {
      try { arbres.push(E.analyser(src[i], i < 3 ? ['u', 'v'] : [])); } catch (e) { $(ids[i]).classList.add('invalide'); err.innerHTML = erreurChamp(e, ['u', 'v']); err.hidden = false; return false; }
    }
    const [u0, u1, v0, v1] = arbres.slice(3).map(E.valeurConstante);
    if (!(u1 > u0) || !(v1 > v0)) { err.innerHTML = 'Il faut des intervalles non vides.'; err.hidden = false; return false; }
    const du = arbres.slice(0, 3).map((n) => E.simplifier(E.deriver(n, 'u')));
    const dv = arbres.slice(0, 3).map((n) => E.simplifier(E.deriver(n, 'v')));
    const comp = (l) => l.map((n) => E.compiler(n, ['u', 'v']));
    const r = comp(arbres.slice(0, 3)), ru = comp(du), rv = comp(dv);
    S = { arbres: arbres.slice(0, 3), du, dv, U: [u0, u1], V: [v0, v1], tb: arbres.slice(3) };
    S.r = (u, v) => r.map((f) => f(u, v));
    S.ru = (u, v) => ru.map((f) => f(u, v));
    S.rv = (u, v) => rv.map((f) => f(u, v));
    S.M = G.maillerParametrique(S.r, [u0, u1, 90], [v0, v1, 90]);
    const pts = [];
    for (let i = 0; i <= 30; i++) for (let j = 0; j <= 30; j++) pts.push(S.r(u0 + (u1 - u0) * i / 30, v0 + (v1 - v0) * j / 30));
    S.boite = boiteDe(pts, 0.2);
    S.ell = 0.18 * Math.max(...[0, 1, 2].map((i) => S.boite.max[i] - S.boite.min[i]));
    S.aire = E.integrer((u) => E.integrer((v) => V3.norme(V3.cross(S.ru(u, v), S.rv(u, v))), v0, v1, 12), u0, u1, 12);
    return true;
  }
  const uv0 = () => [S.U[0] + (S.U[1] - S.U[0]) * etat.uv[0], S.V[0] + (S.V[1] - S.V[0]) * etat.uv[1]];
  function sceneSurface() {
    R.definirBoite(S.boite, [1, 1, 1]);
    vue.axes(S.boite);
    R.definirSurface(S.M);
    const st = R.styleSurface;
    st.pas = [0, 0, 0]; st.alpha = 1;
    st.bas = Rendu3D.hex('#E9D9A6'); st.haut = Rendu3D.hex('#3E9E72');
    const L = (nom, pts, coul, larg, o) => R.definirLignes('sc:' + nom, pts, Object.assign({ couleur: coul, largeur: larg || 2, cachee: 'tirets', couper: false }, o || {}));
    if (etat.grille) {
      const nb = 12;
      const lu = [], lv = [];
      for (let k = 0; k <= nb; k++) {
        const u = S.U[0] + (S.U[1] - S.U[0]) * k / nb, v = S.V[0] + (S.V[1] - S.V[0]) * k / nb;
        lu.push(...G.courbe((s) => S.r(u, s), S.V[0], S.V[1], 120));
        lv.push(...G.courbe((s) => S.r(s, v), S.U[0], S.U[1], 160));
      }
      L('gu', lu, COUL.u, 1.6, { alpha: 0.8 });
      L('gv', lv, COUL.w, 1.6, { alpha: 0.8 });
    }
    const [u, v] = uv0(), p = S.r(u, v), ru = S.ru(u, v), rv = S.rv(u, v), n = V3.cross(ru, rv);
    // les courbes u = u0 et v = v0 par le point
    L('cu', G.courbe((s) => S.r(u, s), S.V[0], S.V[1], 200), COUL.u, 3.2);
    L('cv', G.courbe((s) => S.r(s, v), S.U[0], S.U[1], 260), COUL.w, 3.2);
    const l = S.ell, m = Math.max(V3.norme(ru), V3.norme(rv), 1e-12), s = l / m;
    const et = [{ p, html: K('P'), classe: 'ombre point', dx: -12, dy: 12 }];
    const fleche = (nom, d, coul, lab) => {
      const q = V3.add(p, d);
      L(nom, [[p, q]], coul, 3.2, { cachee: 'pale', decalage: 0.0004 });
      R.definirFleches('sc:' + nom, [{ pointe: q, dir: V3.mul(V3.unit(d), l * 0.05) }], coul, 6.5);
      et.push({ p: q, html: K(lab), classe: 'ombre', dx: 10, dy: -8 });
    };
    fleche('ru', V3.mul(ru, s), COUL.u, '\\vec{r}_u');
    fleche('rv', V3.mul(rv, s), COUL.w, '\\vec{r}_v');
    if (V3.norme(n) > 1e-12) fleche('n', V3.mul(V3.unit(n), l * 1.1), COUL.n, '\\vec{r}_u \\times \\vec{r}_v');
    if (etat.plan && V3.norme(n) > 1e-12) {
      const e1 = V3.mul(ru, s), e2 = V3.mul(rv, s);
      R.definirSurfaceNommee('sc:plan', G.maillerParametrique((a, b) => V3.add(p, V3.add(V3.mul(e1, a), V3.mul(e2, b))), [-1.4, 1.4, 4], [-1.4, 1.4, 4]), { couleur: '#6C8EBF', alpha: 0.5, couper: false, uni: 0.3 });
    }
    R.definirPoints([{ p, couleur: COUL.P, taille: 10 }]);
    vue.definirEtiquettes(et);
    $('#titre-3d').innerHTML = K('(u_0, v_0) = (' + txb(u) + ',\\ ' + txb(v) + ')');
  }
  function planTex(n, p) {
    // n · (x − p) = 0, coefficients entiers si possible
    let c = n.slice(), d = V3.dot(n, p);
    const ent = (x) => Math.abs(x - Math.round(x)) < 1e-9;
    if ([...c, d].every(ent)) {
      const pg = (a, b) => { a = Math.abs(Math.round(a)); b = Math.abs(Math.round(b)); while (b) [a, b] = [b, a % b]; return a; };
      let g = [...c, d].reduce((a, b) => pg(a, b), 0) || 1;
      const premier = c.find((x) => Math.abs(x) > 1e-9);
      if (premier < 0) g = -g;
      c = c.map((x) => x / g); d /= g;
    }
    let s = '';
    ['x', 'y', 'z'].forEach((v, i) => {
      const k = c[i];
      if (Math.abs(k) < 1e-12) return;
      const ak = Math.abs(k), t = Math.abs(ak - 1) < 1e-12 ? v : tx(ak) + v;
      s += s ? (k < 0 ? ' - ' : ' + ') + t : (k < 0 ? '-' : '') + t;
    });
    if (Math.abs(d) > 1e-12) s += (d > 0 ? ' - ' : ' + ') + tx(Math.abs(d));
    return (s || '0') + ' = 0';
  }
  function panneauSurface() {
    $('#formule-surface').innerHTML = K('\\vec{r}_u = ' + vecteurTex(S.du), true) + K('\\vec{r}_v = ' + vecteurTex(S.dv), true);
    const [u, v] = uv0(), p = S.r(u, v), ru = S.ru(u, v), rv = S.rv(u, v), n = V3.cross(ru, rv);
    $('#vec-surface').innerHTML = [['\\vec{r}(u_0, v_0)', vtex(p)], ['\\vec{r}_u', vtex(ru)], ['\\vec{r}_v', vtex(rv)], ['\\vec{r}_u \\times \\vec{r}_v', vtex(n)]].map(([a, b]) => '<span class="lib">' + K(a) + '</span><span class="val">' + K('= ' + b) + '</span>').join('');
    const T = (k) => E.tex(S.tb[k]);
    $('#resultat-surface').innerHTML = (V3.norme(n) > 1e-12 ? '<span class="indice">Le plan tangent en ' + K('P') + ' :</span>' + K(planTex(n, p), true) : '<p class="indice">' + K('\\vec{r}_u \\times \\vec{r}_v = \\vec{0}') + ' : la surface n’est pas lisse en ce point.</p>') + K('A(S) = \\iint_D \\|\\vec{r}_u \\times \\vec{r}_v\\|\\, dA = \\int_{' + T(0) + '}^{' + T(1) + '}\\!\\int_{' + T(2) + '}^{' + T(3) + '} \\|\\vec{r}_u \\times \\vec{r}_v\\|\\, dv\\, du = ' + txa(S.aire), true);
  }

  // ===========================================================================
  //  Vues 2D
  // ===========================================================================
  function dessiner2D(g, q) {
    if (etat.mode === 'courbe' && C) {
      const a = C.a, b = C.b, t = t0();
      const f = q === 'B' ? C.kappa : C.vitesse;
      const pts = [...Array(301)].map((_, i) => { const s = a + (b - a) * i / 300; return [s, f(s)]; });
      let mx = 0;
      for (const p of pts) if (Number.isFinite(p[1])) mx = Math.max(mx, p[1]);
      mx = Math.min(mx, q === 'B' ? 50 : 1e6) || 1;
      g.fen = { xmin: Math.min(0, a) - (b - a) * 0.05, xmax: b + (b - a) * 0.05, ymin: -mx * 0.08, ymax: mx * 1.15 };
      g.calculer();
      g.grilleAxes({ noms: ['t', q === 'B' ? '\\kappa' : "\\|\\vec{r}\\,'\\|"] });
      if (q === 'C') {
        const sous = pts.filter((p) => p[0] <= t);
        sous.push([t, f(t)]);
        g.chemin([[a, 0], ...sous, [t, 0]], { fill: 'rgba(14,137,84,.2)', stroke: 'none' }, null, true);
      }
      g.chemin(pts.map((p) => (p[1] > g.vis.ymax * 3 ? null : p)), { stroke: q === 'B' ? COUL.osc : COUL.C, 'stroke-width': 2.4 });
      g.chemin([[t, g.vis.ymin], [t, g.vis.ymax]], { stroke: '#6B6A63', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' });
      g.poignee({ x: t, y: Math.min(f(t), g.vis.ymax), couleur: COUL.P, titre: 'Glisser : change t₀', deplacer: (x) => { etat.t = clamp((x - a) / (b - a), 0, 1); if (curseurs[0]) curseurs[0].definir(etat.t, true); majLeger(); } });
      $(q === 'B' ? '#teteB' : '#teteC').innerHTML = q === 'B' ? '<b>Courbure</b> ' + K('\\kappa(t)') + '<span class="droite">' + K('\\kappa(t_0) \\approx ' + E.decimal(C.kappa(t), 3)) + '</span>' : '<b>Vitesse scalaire</b> ' + K("\\|\\vec{r}\\,'(t)\\|") + ' : l’aire est la longueur d’arc<span class="droite">' + K('s(t_0) \\approx ' + E.decimal(E.integrer(C.vitesse, a, t, 16), 3)) + '</span>';
    } else if (etat.mode === 'surface' && S && q === 'B') {
      const [U, V] = [S.U, S.V];
      const hu = (U[1] - U[0]) * 0.08, hv = (V[1] - V[0]) * 0.08;
      g.fen = { xmin: Math.min(0, U[0]) - hu, xmax: U[1] + hu, ymin: Math.min(0, V[0]) - hv, ymax: V[1] + hv };
      g.calculer();
      g.grilleAxes({ noms: ['u', 'v'] });
      g.chemin([[U[0], V[0]], [U[1], V[0]], [U[1], V[1]], [U[0], V[1]]], { fill: 'rgba(219,163,38,.14)', stroke: '#9C7414', 'stroke-width': 1.5 }, null, true);
      for (let k = 0; k <= 12; k++) {
        const u = U[0] + (U[1] - U[0]) * k / 12, v = V[0] + (V[1] - V[0]) * k / 12;
        g.chemin([[u, V[0]], [u, V[1]]], { stroke: COUL.u, 'stroke-width': 1, opacity: 0.6 });
        g.chemin([[U[0], v], [U[1], v]], { stroke: COUL.w, 'stroke-width': 1, opacity: 0.6 });
      }
      const [u, v] = uv0();
      g.chemin([[u, V[0]], [u, V[1]]], { stroke: COUL.u, 'stroke-width': 2.6 });
      g.chemin([[U[0], v], [U[1], v]], { stroke: COUL.w, 'stroke-width': 2.6 });
      g.poignee({ x: u, y: v, couleur: COUL.P, titre: 'Glisser : déplace le point', deplacer: (x, y) => { etat.uv = [clamp((x - U[0]) / (U[1] - U[0]), 0, 1), clamp((y - V[0]) / (V[1] - V[0]), 0, 1)]; curseurs.forEach((c, i) => c.definir(etat.uv[i], true)); majLeger(); } });
      $('#teteB').innerHTML = '<b>Le domaine</b> ' + K('D') + ' des paramètres<span class="droite leg"><span style="--c:' + COUL.u + '"><span class="pastille-c"></span>' + K('u = \\text{cte}') + '</span><span style="--c:' + COUL.w + '"><span class="pastille-c"></span>' + K('v = \\text{cte}') + '</span></span>';
    }
  }

  // ===========================================================================
  //  Mises à jour, commandes, exemples
  // ===========================================================================
  function vider() { R.retirerLignes('sc'); R.retirerSurfaces('sc'); R.retirerFleches('sc'); R.definirPoints([]); }
  function majLeger() {
    vider();
    if (etat.mode === 'courbe') { if (!C) return; sceneCourbe(); panneauCourbe(); } else { if (!S) return; sceneSurface(); panneauSurface(); }
    gB.redessiner(); gC.redessiner();
  }
  function majTout() {
    $('#zone').dataset.dispo = etat.mode === 'courbe' ? 'duo' : 'duo1';
    $('#vC').hidden = etat.mode !== 'courbe';
    document.querySelectorAll('[data-pour]').forEach((c) => { c.hidden = !c.dataset.pour.split(' ').includes(etat.mode); });
    R.definirSurface(null);
    majLeger();
  }
  let curseurs = [];
  function construireCommande() {
    curseurs.forEach((c) => c.arreter());
    curseurs = [];
    const box = $('#commande');
    box.innerHTML = '';
    if (etat.mode === 'courbe') {
      curseurs.push(Cadre.curseur({ nom: 't_0', couleur: COUL.C, min: 0, max: 1, valeur: etat.t, boucle: true, duree: 9000, format: (s) => K(C ? txb(C.a + (C.b - C.a) * s) : '0'), titreBalayer: 'Le point parcourt la courbe avec T, N et B', changer: (s) => { etat.t = s; majLeger(); }, parent: box }));
    } else {
      curseurs.push(Cadre.curseur({ nom: 'u_0', couleur: COUL.u, min: 0, max: 1, valeur: etat.uv[0], duree: 7000, format: (s) => K(S ? txb(S.U[0] + (S.U[1] - S.U[0]) * s) : '0'), changer: (s) => { etat.uv[0] = s; majLeger(); }, parent: box }));
      curseurs.push(Cadre.curseur({ nom: 'v_0', couleur: COUL.w, min: 0, max: 1, valeur: etat.uv[1], duree: 7000, format: (s) => K(S ? txb(S.V[0] + (S.V[1] - S.V[0]) * s) : '0'), changer: (s) => { etat.uv[1] = s; majLeger(); }, parent: box }));
    }
  }
  const EXEMPLES = {
    courbe: [
      { titre: 'Sections 8.1 et 8.2', items: [
        { id: 'c1', tex: '\\langle 1 + t^3,\\ te^{-t},\\ \\sin 2t \\rangle', C: { x: '1 + t^3', y: 't e^(-t)', z: 'sin(2t)', a: '-1', b: '1.2' }, t: 1 / 2.2, titre: 'Exemple 1 : en t = 0, T = (j + 2k)/√5' },
        { id: 'c2', tex: '\\langle \\cos t,\\ \\sin t,\\ t \\rangle', C: { x: 'cos(t)', y: 'sin(t)', z: 't', a: '0', b: '4pi' }, t: 0.25, titre: 'L’hélice : courbure constante 1/2' },
        { id: 'c3', tex: '\\langle 2\\cos t,\\ \\sin t,\\ 2t \\rangle', C: { x: '2cos(t)', y: 'sin(t)', z: '2t', a: '0', b: '2pi' }, t: 0.25, titre: 'Exemple 5' },
      ] },
      { titre: 'Sections 8.3 et 8.4', items: [
        { id: 'c4', tex: '\\text{cercle de rayon } 2', C: { x: '2cos(t)', y: '2sin(t)', z: '0', a: '0', b: '2pi' }, t: 0.1, titre: 'Exemple 4 : la courbure d’un cercle de rayon a est 1/a' },
        { id: 'c5', tex: '\\langle t^3,\\ t^2,\\ 0 \\rangle', C: { x: 't^3', y: 't^2', z: '0', a: '-1.3', b: '1.3' }, t: (1 + 1.3) / 2.6, va: true, titre: 'Exemple 1 (8.4) : vitesse et accélération en t = 1' },
        { id: 'c6', tex: '\\langle t,\\ t^2,\\ t^3 \\rangle', C: { x: 't', y: 't^2', z: 't^3', a: '-1.2', b: '1.2' }, t: 0.5, titre: 'La cubique gauche' },
      ] },
    ],
    surface: [
      { titre: 'Section 10.1', items: [
        { id: 's1', tex: '\\langle 2\\cos u,\\ v,\\ 2\\sin u \\rangle', S: { x: '2cos(u)', y: 'v', z: '2sin(u)', u0: '0', u1: '2pi', v0: '0', v1: '3' }, uv: [0.06, 0.5], titre: 'Exemple 1 : le cylindre x² + z² = 4' },
        { id: 's2', tex: '\\text{tube en spirale}', S: { x: '(2 + sin(v)) cos(u)', y: '(2 + sin(v)) sin(u)', z: 'u + cos(v)', u0: '0', u1: '4pi', v0: '0', v1: '2pi' }, uv: [0.56, 0.25], titre: 'Exemple 2 : les courbes u = cte sont des cercles, les courbes v = cte des spirales' },
        { id: 's3', tex: '\\text{sphère de rayon } 2', S: { x: '2sin(u) cos(v)', y: '2sin(u) sin(v)', z: '2cos(u)', u0: '0', u1: 'pi', v0: '0', v1: '2pi' }, uv: [0.4, 0.12], titre: 'Exemple 4 : u = φ, v = θ ; aire 16π' },
        { id: 's4', tex: 'z = x^2 + y^2 \\le 9', S: { x: 'u cos(v)', y: 'u sin(v)', z: 'u^2', u0: '0', u1: '3', v0: '0', v1: '2pi' }, uv: [0.6, 0.12], titre: 'Exemple 11 : l’aire du paraboloïde sous z = 9' },
        { id: 's6', tex: '\\text{tore}', S: { x: '(2 + cos(v)) cos(u)', y: '(2 + cos(v)) sin(u)', z: 'sin(v)', u0: '0', u1: '2pi', v0: '0', v1: '2pi' }, uv: [0.12, 0.1], titre: 'Un tore' },
      ] },
      { titre: 'Section 10.2', items: [
        { id: 's5', tex: '\\langle u^2,\\ v^2,\\ u + 2v \\rangle,\\ (1, 1)', S: { x: 'u^2', y: 'v^2', z: 'u + 2v', u0: '0', u1: '2', v0: '0', v1: '2' }, uv: [0.5, 0.5], titre: 'Le plan tangent en (1, 1, 3) : x + 2y − 2z + 3 = 0' },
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
  function remplirChamps() {
    ['x', 'y', 'z', 'a', 'b'].forEach((k) => { $('#c' + k).value = etat.C[k]; });
    ['x', 'y', 'z', 'u0', 'u1', 'v0', 'v1'].forEach((k) => { $('#s' + k).value = etat.S[k]; });
  }
  function choisirExemple(id) {
    let tr = null;
    for (const mode in EXEMPLES) for (const g of EXEMPLES[mode]) for (const x of g.items) if (x.id === id) tr = { mode, x };
    if (!tr) return;
    const { mode, x } = tr;
    etat.exemple = id;
    if (x.C) { etat.C = Object.assign({}, x.C); etat.t = x.t; etat.va = !!x.va; $('#case-va').checked = etat.va; compilerCourbe(); }
    if (x.S) { etat.S = Object.assign({}, x.S); etat.uv = x.uv ? x.uv.slice() : [0.3, 0.25]; compilerSurface(); }
    remplirChamps();
    if (etat.mode !== mode) { etat.mode = mode; ongl.choisir(mode, true); }
    construireExemples();
    construireCommande();
    majTout();
    vue.recadrer();
  }
  function changerMode(m) {
    if (etat.mode === m) return;
    etat.mode = m;
    ongl.choisir(m, true);
    if (m === 'surface' && !S) compilerSurface();
    construireExemples();
    construireCommande();
    majTout();
    vue.recadrer();
  }

  // ===========================================================================
  //  Démarrage
  // ===========================================================================
  const ongl = Cadre.onglets($('.onglets'), changerMode);
  Cadre.rendreMaths(document);
  Cadre.aide($('#btn-aide'), $('#aide'));
  Cadre.pleinEcran($('#btn-plein-ecran'));
  Cadre.panneau($('#btn-panneau'));
  document.querySelectorAll('.vues-rapides [data-vue]').forEach((b) => b.addEventListener('click', () => vue.regarder(b.dataset.vue)));
  $('#btn-recadrer').addEventListener('click', () => vue.recadrer());
  [['#case-tnb', 'tnb'], ['#case-osc', 'osc'], ['#case-va', 'va'], ['#case-grille', 'grille'], ['#case-plan', 'plan']].forEach(([id, k]) => $(id).addEventListener('change', (e) => { etat[k] = e.target.checked; majLeger(); }));
  $('#case-rotation').addEventListener('change', (e) => vue.tourner(e.target.checked));
  const appliquerC = () => { ['x', 'y', 'z', 'a', 'b'].forEach((k) => { etat.C[k] = $('#c' + k).value; }); if (compilerCourbe()) majTout(); };
  ['x', 'y', 'z', 'a', 'b'].forEach((k) => { const i = $('#c' + k); i.addEventListener('change', appliquerC); i.addEventListener('keydown', (e) => { if (e.key === 'Enter') appliquerC(); }); });
  const appliquerS = () => { ['x', 'y', 'z', 'u0', 'u1', 'v0', 'v1'].forEach((k) => { etat.S[k] = $('#s' + k).value; }); if (compilerSurface()) majTout(); };
  ['x', 'y', 'z', 'u0', 'u1', 'v0', 'v1'].forEach((k) => { const i = $('#s' + k); i.addEventListener('change', appliquerS); i.addEventListener('keydown', (e) => { if (e.key === 'Enter') appliquerS(); }); });
  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea, select') && e.target.type !== 'range' && e.target.type !== 'checkbox') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === '1' || k === '2') changerMode(k === '1' ? 'courbe' : 'surface');
    else if (k === 'f') vue.recadrer();
    else if (k === 'r') $('#case-rotation').click();
    else if (k === 'p') $('#btn-panneau').click();
    else if (k === ' ') { e.preventDefault(); if (curseurs[0] && curseurs[0].bouton) curseurs[0].bouton.click(); } else return;
  });
  remplirChamps();
  compilerCourbe();
  construireExemples();
  construireCommande();
  majTout();
  vue.recadrer(0);
  window.__param = { etat, choisirExemple, changerMode, C: () => C, S: () => S, curseurs: () => curseurs };
})();
