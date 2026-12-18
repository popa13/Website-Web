/* =============================================================================
   Plan tangent et gradient (MAP1007, sections 4.1 à 4.5 et 9.1)
   Remplace les démonstrations Desmos des diapositives, en 3D et pas à pas :
   les dérivées partielles (4.1 : on fixe y = b ou x = a, la trace, les
   sécantes PQ, Q → P, la tangente de pente f_x(a, b) ou f_y(a, b)), le plan
   tangent construit à partir des tangentes T₁ et T₂ (4.2), la dérivée
   directionnelle (4.4 : la même construction dans une direction u quelconque,
   puis ∇f · u sur les courbes de niveau), l'approximation de Taylor (4.5) et
   le champ de gradients avec les courbes de niveau (4.4 et 9.1), en 3D ou vu
   de dessus dans la même image.
   ============================================================================= */
'use strict';

(function () {
  const { K, fmt, clamp, el, Vue3D, Graphe2D } = Cadre;
  const E = Expr, G = Geo, V3 = Geo.V3;
  // la langue : le français par défaut, l'anglais avec ?lang=en (ou le bouton EN de l'en-tête).
  // T(fr, en) choisit le texte ; Lg({ fr, en }) aussi (les titres des exemples).
  let LANG = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'fr';
  Cadre.langue(LANG);
  const T = (fr, en) => (LANG === 'en' ? en : fr);
  const Lg = (o) => (o && typeof o === 'object' ? (o[LANG] !== undefined ? o[LANG] : o.fr) : o);
  const PI = Math.PI, TAU = 2 * Math.PI;
  const $ = (s) => document.querySelector(s);
  const COUL = { x: '#C0392B', xF: '#8E2A1F', y: '#2563A8', yF: '#1B4A80', plan: '#6C8EBF', quad: '#7B4BAE', u: '#7B4BAE', grad: '#C0392B', P: '#1C1C1A', champ: '#F28C28', niveau: '#2563A8', niveau0: '#173F75', gradP: '#B42318', Du: '#0E8954', DuPale: '#86C5A6', DuFonce: '#0B6B42', particule: '#4A2306' };
  const tx = (v) => E.texNombre(v, { d: 3, langue: LANG });
  const txa = (v) => E.texNombre(v, { d: 3, approx: true, langue: LANG });
  const txb = (v) => E.texNombre(v, { d: 2, barre: true, langue: LANG });
  const dec = (v, d) => E.decimal(v, d, LANG);
  const texE = (n) => E.tex(n, LANG);
  const coul = (c, html) => '<span style="color:' + c + '">' + html + '</span>';
  // « = valeur » si elle est exacte, sinon « ≈ valeur décimale »
  const egal = (v) => (E.exacte(v, { pi: false }) ? '= ' + txa(v) : '\\approx ' + dec(v, 3));

  const etat = {
    mode: 'part', f: '4 - x^2 - 2y^2', a: 1, b: 1,
    fen0: { x: [-2, 2], y: [-2, 2] }, zoom: 1, theta: PI / 6,
    // les constructions pas à pas : l'étape de chaque onglet ; dérivées partielles : la variable (x ou y) ;
    // h (la distance horizontale de P à Q) et les sécantes déjà parcourues ;
    // les apparitions animées (0 à 1) : la trace qui se dessine, le plan tangent qui grandit
    etapes: { part: 6, plan: 4, dir: 7 }, var: 'x', h: null, trainee: [], trace: 1, croissance: 1,
    // dérivée directionnelle : la vue (3D ou courbes de niveau)
    vueDir: '3d',
    quad: false, maillage: true, exemple: 'q1',
    // champ de gradients : affichages, densité des flèches, écart Δc entre les niveaux (null : automatique)
    graphe: true, niveaux: true, champ: true, gradP: true, nFleches: 15, longueur: 'prop', dc: null, aplat: 0, opacite: 1,
    // des particules qui suivent le champ de gradients (case Particules, touche E)
    particules: false,
  };

  // ===========================================================================
  //  La fonction et ses dérivées
  // ===========================================================================
  let F = null;
  function compiler() {
    const err = $('#erreur-f');
    err.hidden = true;
    $('#champ-f').classList.remove('invalide');
    let a;
    try { a = E.analyser(etat.f, ['x', 'y']); } catch (e) {
      $('#champ-f').classList.add('invalide');
      err.innerHTML = e.code === 'lettre'
        ? T('La lettre ' + K(e.details.lettre) + ' n’est pas permise (variables : ' + K('x') + ' et ' + K('y') + ').', 'The letter ' + K(e.details.lettre) + ' is not allowed (variables: ' + K('x') + ' and ' + K('y') + ').')
        : T('L’expression est incomplète ou mal écrite.', 'The expression is incomplete or badly written.');
      err.hidden = false;
      return false;
    }
    const d = (n, v) => E.simplifier(E.deriver(n, v));
    const ax = d(a, 'x'), ay = d(a, 'y');
    const axx = d(ax, 'x'), axy = d(ax, 'y'), ayy = d(ay, 'y');
    const C = (n) => E.compiler(n, ['x', 'y']);
    F = { a, ax, ay, axx, axy, ayy, f: C(a), fx: C(ax), fy: C(ay), fxx: C(axx), fxy: C(axy), fyy: C(ayy) };
    $('#apercu-f').innerHTML = K('f(x, y) = ' + texE(a), true);
    return true;
  }

  // fenêtre : celle de l'exemple, resserrée autour de (a, b) par le zoom
  function fenetre() {
    const k = etat.zoom, W0 = etat.fen0;
    const cx = (W0.x[0] + W0.x[1]) / 2, cy = (W0.y[0] + W0.y[1]) / 2, hx = (W0.x[1] - W0.x[0]) / 2, hy = (W0.y[1] - W0.y[0]) / 2;
    const ccx = etat.a + k * (cx - etat.a), ccy = etat.b + k * (cy - etat.b);
    return { x: [ccx - hx * k, ccx + hx * k], y: [ccy - hy * k, ccy + hy * k] };
  }
  // étendue des z : valeurs de f sur la fenêtre (sans les valeurs extrêmes isolées)
  function etendueZ(W) {
    const v = [];
    for (let i = 0; i <= 24; i++) for (let j = 0; j <= 24; j++) {
      const z = F.f(W.x[0] + (W.x[1] - W.x[0]) * i / 24, W.y[0] + (W.y[1] - W.y[0]) * j / 24);
      if (Number.isFinite(z)) v.push(z);
    }
    v.sort((p, q) => p - q);
    if (!v.length) return [-1, 1];
    let lo = v[Math.floor(v.length * 0.01)], hi = v[Math.ceil(v.length * 0.99) - 1];
    if (hi - lo < 1e-9) { lo -= 1; hi += 1; }
    const h = (hi - lo) * 0.08;
    return [lo - h, hi + h];
  }

  // ===========================================================================
  //  La vue 3D
  // ===========================================================================
  const vue = new Vue3D($('#c3d'), { vue: { theta: -PI / 2 + 0.5, phi: 0.36 }, distance: 4.9, onClic: cliquer3D, saisir: saisir3D, glisser: glisser3D });
  const R = vue.rendu;
  R.avantDessin = suivreCamera;
  let W = null, Z = null, ZF = null;
  function sceneSurface() {
    W = fenetre(); ZF = etendueZ(W); Z = ZF;
    const grad = etat.mode === 'grad';
    // onglet 4 : la boîte contient le plan z = 0 du champ de gradients
    if (grad) { const h = ZF[1] - ZF[0]; Z = [Math.min(ZF[0], -0.03 * h), Math.max(ZF[1], 0.03 * h)]; pasCourbes = pasNiveaux(); }
    const boite = { min: [W.x[0], W.y[0], Z[0]], max: [W.x[1], W.y[1], Z[1]] };
    const hx = (W.x[1] - W.x[0]) / 2, hz = (Z[1] - Z[0]) / 2;
    R.definirBoite(boite, [1, 1, hx / hz * 0.75]);
    const n = 96;
    if (grad && !etat.graphe) R.definirSurface(null);
    else R.definirSurface(G.maillerParametrique((x, y) => [x, y, F.f(x, y)], [W.x[0], W.x[1], n], [W.y[0], W.y[1], n]));
    const st = R.styleSurface;
    st.pas = etat.maillage ? [G.pasJoli(W.x[1] - W.x[0], 8), G.pasJoli(W.y[1] - W.y[0], 8), 0] : [0, 0, 0];
    if (grad && etat.niveaux) st.pas[2] = pasCourbes;   // les courbes de niveau sont aussi tracées sur le graphe
    // onglets 1 à 3 : le graphe est translucide ; on voit derrière lui les traces, u et ∇f dans le plan xy,
    // et le plan tangent quand il passe sous le graphe
    st.alpha = etat.mode === 'grad' ? 1 : etat.mode === 'plan' ? 0.7 : 0.62;
    styleSurfaceGrad();
    st.bas = Rendu3D.hex('#E9D9A6'); st.haut = Rendu3D.hex('#3E9E72');
    vue.axes(boite);
  }
  const Pt = () => [etat.a, etat.b, F.f(etat.a, etat.b)];
  function L(nom, pts, c, larg, opts) {
    R.definirLignes('sc:' + nom, pts, Object.assign({ couleur: c, largeur: larg || 3.2, cachee: 'tirets', couper: true }, opts || {}));
  }

  // ===========================================================================
  //  Les constructions pas à pas (onglets 1 à 3)
  //  - Dérivées partielles : le point P ; on fixe y = b (ou x = a) : le plan
  //    vertical ; la trace C₁ (ou C₂) ; un point Q de la trace et la sécante
  //    PQ ; Q → P quand h → 0 ; la tangente T₁ (ou T₂), de pente f_x(a, b)
  //    (ou f_y(a, b)).
  //  - Plan tangent : le point P ; la trace C₁ et sa tangente T₁ ; la trace C₂
  //    et sa tangente T₂ ; le plan qui contient T₁ et T₂ ; le zoom sur P.
  //  - Dérivée directionnelle : la construction des dérivées partielles dans la
  //    direction d'un vecteur unitaire u quelconque. La vue « Courbes de
  //    niveau » montre le plan xy, ∇f, u et la projection de ∇f sur la
  //    direction de u : D_u f = ∇f · u = ‖∇f‖ cos α.
  // ===========================================================================
  const NB = { part: 6, plan: 5, dir: 7 };
  let VOILE = 0.25;   // l'opacité du graphe entre l'œil et le plan vertical (coupe)
  // les étapes où apparaissent la direction, le plan vertical, la courbe, la sécante, la limite et la tangente
  const STADES = { part: { plan: 2, courbe: 3, secante: 4, limite: 5, tangente: 6 }, dir: { direction: 2, plan: 3, courbe: 4, secante: 5, limite: 6, tangente: 7 } };
  const etapeCourante = () => etat.etapes[etat.mode] || 1;
  const avecEtapes = () => etat.mode in NB && !(etat.mode === 'dir' && etat.vueDir !== '3d');
  const enX = () => etat.var === 'x';
  // les noms de la dérivée partielle choisie (par rapport à x, on fixe y = b ; par rapport à y, on fixe x = a)
  function noms() {
    const x = enX();
    return {
      v: x ? 'x' : 'y', autre: x ? 'y' : 'x', fixe: x ? 'b' : 'a', valFixe: x ? etat.b : etat.a, valPoint: x ? etat.a : etat.b,
      d: x ? 'f_x' : 'f_y', C: x ? 'C_1' : 'C_2', T: x ? 'T_1' : 'T_2', g: x ? 'g' : 'G', coul: x ? COUL.x : COUL.y, coulF: x ? COUL.xF : COUL.yF, pastille: x ? 'p0' : 'p1',
      Q: x ? 'Q(a + h,\\ b,\\ f(a + h, b))' : 'Q(a,\\ b + h,\\ f(a, b + h))', quotient: x ? '\\frac{f(a + h, b) - f(a, b)}{h}' : '\\frac{f(a, b + h) - f(a, b)}{h}',
    };
  }
  const etapeP = () => T('Le graphe de ' + K('f') + ' et le point ', 'The graph of ' + K('f') + ' and the point ') + K('P(a, b, f(a, b))');
  const etapeQP = () => K('Q') + T(' tend vers ', ' approaches ') + K('P') + T(' : ', ': ') + K('h \\to 0');
  function titresEtapes() {
    if (etat.mode === 'plan') return [
      etapeP(),
      T('La trace ', 'The trace ') + K('C_1') + T(' dans le plan ', ' in the plane ') + K('y = b') + T(' et sa tangente ', ' and its tangent line ') + K('T_1') + T(', de pente ', ', with slope ') + K('f_x(a, b)'),
      T('La trace ', 'The trace ') + K('C_2') + T(' dans le plan ', ' in the plane ') + K('x = a') + T(' et sa tangente ', ' and its tangent line ') + K('T_2') + T(', de pente ', ', with slope ') + K('f_y(a, b)'),
      T('Le plan tangent : le plan qui contient les tangentes ', 'The tangent plane: the plane that contains the tangent lines ') + K('T_1') + T(' et ', ' and ') + K('T_2'),
      T('L’approximation linéaire : près de ' + K('P') + ', le graphe se confond avec le plan tangent', 'The linear approximation: near ' + K('P') + ', the graph merges with the tangent plane'),
    ];
    if (etat.mode === 'dir') return [
      etapeP(),
      T('Une direction : le vecteur unitaire ', 'A direction: the unit vector ') + K('\\vec{u} = \\langle \\cos\\theta, \\sin\\theta \\rangle'),
      T('Le plan vertical qui passe par ' + K('P') + ' dans la direction de ', 'The vertical plane through ' + K('P') + ' in the direction of ') + K('\\vec{u}'),
      T('La courbe ' + K('C') + ' : le plan vertical coupe le graphe', 'The curve ' + K('C') + ': the vertical plane cuts the graph'),
      T('Un point ', 'A point ') + K('Q') + T(' de ', ' of ') + K('C') + T(' et la sécante ', ' and the secant line ') + K('PQ'),
      etapeQP(),
      T('La tangente : sa pente est ', 'The tangent line: its slope is ') + K('D_{\\vec{u}} f(a, b)'),
    ];
    const n = noms();
    return [
      etapeP(),
      T('On fixe ' + K(n.autre + ' = ' + n.fixe) + ' : le plan vertical ', 'We fix ' + K(n.autre + ' = ' + n.fixe) + ': the vertical plane ') + K(n.autre + ' = ' + n.fixe),
      T('La trace ' + K(n.C) + ' : la courbe ', 'The trace ' + K(n.C) + ': the curve ') + K(enX() ? 'z = f(x, b)' : 'z = f(a, y)') + T(', où seul ' + K(n.v) + ' varie', ', where only ' + K(n.v) + ' varies'),
      T('Un point ', 'A point ') + K(n.Q) + T(' de ', ' of ') + K(n.C) + T(' et la sécante ', ' and the secant line ') + K('PQ'),
      etapeQP(),
      T('La tangente ' + K(n.T) + ' : sa pente est ', 'The tangent line ' + K(n.T) + ': its slope is ') + K(n.d + '(a, b)'),
    ];
  }
  // la direction horizontale de la construction : i ou j (dérivées partielles), u (dérivée directionnelle)
  const uDir = () => (etat.mode === 'dir' ? [Math.cos(etat.theta), Math.sin(etat.theta)] : enX() ? [1, 0] : [0, 1]);
  // les s pour lesquels (a, b) + s u reste dans la fenêtre
  function intervalleS(u) {
    const larg = Math.max(W.x[1] - W.x[0], W.y[1] - W.y[0]);
    let s0 = -2 * larg, s1 = 2 * larg;
    [[u[0], etat.a, W.x], [u[1], etat.b, W.y]].forEach(([d, c, I]) => {
      if (Math.abs(d) < 1e-12) return;
      let t0 = (I[0] - c) / d, t1 = (I[1] - c) / d;
      if (t0 > t1) [t0, t1] = [t1, t0];
      s0 = Math.max(s0, t0); s1 = Math.min(s1, t1);
    });
    return [s0, s1];
  }
  // h : la distance horizontale de P à Q, dans la direction de la construction ; Q reste dans la fenêtre
  const hMax = () => 0.42 * Math.min(W.x[1] - W.x[0], W.y[1] - W.y[0]);
  function bornesH() {
    const [s0, s1] = intervalleS(uDir()), m = hMax();
    const lo = Math.min(0, Math.max(-m, 0.97 * s0)), hi = Math.max(0, Math.min(m, 0.97 * s1));
    return hi - lo < 1e-6 * m ? [lo - 1e-3 * m, hi + 1e-3 * m] : [lo, hi];
  }
  // la première sécante : h > 0 si la fenêtre le permet
  function hDepart() {
    const [lo, hi] = bornesH(), m = hMax(), c = 0.75 * m;
    return hi >= 0.35 * m || hi >= -lo ? Math.min(c, hi) : Math.max(-c, lo);
  }
  const penteSecante = (h) => { const u = uDir(); return (F.f(etat.a + h * u[0], etat.b + h * u[1]) - F.f(etat.a, etat.b)) / h; };
  // la pente de la tangente : f_x(a, b), f_y(a, b) ou D_u f(a, b) = ∇f · u
  const penteTangente = () => { const u = uDir(); return F.fx(etat.a, etat.b) * u[0] + F.fy(etat.a, etat.b) * u[1]; };
  // la course du triangle de la pente : 1 si la fenêtre s'y prête
  function longueurUnite() {
    const w = Math.min(W.x[1] - W.x[0], W.y[1] - W.y[0]);
    if (w >= 3 && w <= 12) return 1;
    const l = 0.3 * w, p = Math.pow(10, Math.floor(Math.log10(l)));
    return [5, 2, 1].map((c) => c * p).find((v) => v <= l * 1.0001) || p;
  }
  // le plan xy, au niveau des axes : z = 0 (le bas ou le haut de la boîte si 0 n'y est pas, comme les axes)
  const zXY = () => clamp(0, Z[0], Z[1]);
  // le point P du graphe et son pied (a, b) dans le plan xy
  function pointP(et, pts) {
    const { a, b } = etat, P = Pt(), z0 = zXY();
    L('pied', [[[a, b, z0], P]], '#6B6A63', 1.2, { pointille: 0.05, cachee: 'aucune' });
    pts.push({ p: P, couleur: COUL.P, taille: 10 }, { p: [a, b, z0], couleur: '#6B6A63', taille: 6 });
    et.push({ p: P, html: K('P'), classe: 'ombre point', dx: 12, dy: -12 }, { p: [a, b, z0], html: K('(a, b)'), classe: 'ombre', dx: -16, dy: 16 });
  }
  // un plan vertical par P dans la direction u, limité à la boîte
  function planVertical(nom, u, c, alpha) {
    const { a, b } = etat, [s0, s1] = intervalleS(u), enU = (s, z) => [a + s * u[0], b + s * u[1], z];
    R.definirSurfaceNommee('sc:' + nom, G.maillerParametrique((s, z) => enU(s, z), [s0, s1, 4], [Z[0], Z[1], 4]), { couleur: c, alpha: alpha || 0.16, couper: true, uni: 0.5 });
    L(nom + 'Bord', [[enU(s0, Z[0]), enU(s1, Z[0]), enU(s1, Z[1]), enU(s0, Z[1]), enU(s0, Z[0])]], c, 1.2, { cachee: 'pale', alpha: 0.7 });
    return { s0, s1, enU };
  }
  // la course du triangle de la pente dans la direction u : 1 si possible, vers la droite si la fenêtre le permet
  function courseTriangle(u) {
    const [s0, s1] = intervalleS(u), d = longueurUnite();
    if (d <= s1 * 1.0001) return d;
    if (-d >= s0 * 1.0001) return -d;
    return s1 >= -s0 ? 0.98 * s1 : 0.98 * s0;
  }
  // le triangle de la pente d'une tangente : une course d dans la direction u, puis une montée m d
  function trianglePente(nom, u, m, c, nomPente, et, opts) {
    const P = Pt(), d = courseTriangle(u);
    const ad = Math.abs(d), un = Math.abs(ad - 1) < 1e-9;
    const A = [P[0] + d * u[0], P[1] + d * u[1], P[2]], B = [A[0], A[1], P[2] + m * d];
    L(nom, [[P, A, B]], c, 1.5, Object.assign({ couper: false, cachee: 'pale' }, opts || {}));
    et.push({ p: [(P[0] + A[0]) / 2, (P[1] + A[1]) / 2, P[2]], html: coul(c, K(un ? '1' : dec(ad, 3))), classe: 'ombre', dy: m * d >= 0 ? 13 : -13 });
    if (Math.abs(m * d) > 0.035 * (Z[1] - Z[0])) {
      const zm = P[2] + m * d / 2;
      et.push({ p: [A[0], A[1], zm], depuis: [P[0], P[1], zm], html: coul(c, K((d < 0 ? '-' : '') + (un ? '' : dec(ad, 3) + '\\,') + nomPente)), classe: 'ombre' });
    }
  }
  // une flèche de P à P + v
  function vecteur(nom, v, c, html, et, opts) {
    const P = Pt(), q = [P[0] + v[0], P[1] + v[1], P[2] + v[2]];
    L(nom, [[P, q]], c, 3.6, Object.assign({ couper: false, cachee: 'pale' }, opts || {}));
    R.definirFleches('sc:' + nom, [{ pointe: q, dir: v.map((t) => t * 0.05) }], c, 8);
    et.push({ p: q, depuis: P, html: coul(c, html), classe: 'ombre' });
  }

  // ---------------------------------------------------------------------------
  //  Onglets 1 et 3 : la construction par les sécantes
  // ---------------------------------------------------------------------------
  let animH = null, curseurH = null, btnH = null, navEtapes = null, segVueDir = null, segVar = null;
  function sceneSecantes() {
    const dir = etat.mode === 'dir', S = STADES[etat.mode], n = noms();
    const { a, b } = etat, P = Pt(), u = uDir();
    if (curseurH) ajusterH();
    const k = etapeCourante(), h = etat.h || 0;
    const fx = F.fx(a, b), fy = F.fy(a, b), ng = Math.hypot(fx, fy), m = penteTangente();
    const lu = 0.22 * (W.x[1] - W.x[0]), hM = hMax(), z0 = zXY();
    const cPlan = dir ? COUL.u : n.coul, cTan = dir ? COUL.DuFonce : n.coulF;
    const enU = (s, z) => [a + s * u[0], b + s * u[1], z];
    const surC = (s) => enU(s, F.f(a + s * u[0], b + s * u[1]));
    // la vue de départ (Recadrer, 3D) : presque de face au plan vertical, la direction de la construction vers la droite
    vue.vueDefaut = dir ? { theta: Math.atan2(u[1], u[0]) - PI / 2 + 0.5, phi: 0.36 } : { theta: Math.atan2(u[1], u[0]) - PI / 2 - 0.35, phi: 0.45 };
    const [s0, s1] = intervalleS(u);
    const et = [], pts = [];
    pointP(et, pts);
    // avec la coupe, les lignes posées sur le plan vertical restent nettes, par-dessus le voile
    const net = k >= S.courbe ? { devant: true } : {};
    // dérivée directionnelle : la direction u et sa droite, dans le plan xy (au niveau des axes)
    if (dir && k >= S.direction) {
      L('droiteU', [[enU(s0, z0), enU(s1, z0)]], COUL.u, 1.3, { pointille: 0.05, cachee: 'aucune', alpha: 0.75 });
      // u et ∇f restent nets même sous le graphe translucide : ils sont dessinés par-dessus
      L('u', [[[a, b, z0], enU(lu, z0)]], COUL.u, 3.2, { cachee: 'aucune', devant: true });
      R.definirFleches('sc:u', [{ pointe: enU(lu, z0), dir: [u[0] * lu * 0.05, u[1] * lu * 0.05, 0] }], COUL.u, 7, { devant: true });
      et.push({ p: enU(lu, z0), depuis: [a, b, z0], html: K('\\vec{u}'), classe: 'ombre' });
    }
    // le plan vertical qui contient P : y = b, x = a, ou dans la direction de u
    if (k >= S.plan) {
      planVertical('vertical', u, cPlan);
      if (!dir) et.push({ p: enU(s1, Z[1]), html: K(n.autre + ' = ' + tx(n.valFixe)), classe: 'plan ' + n.pastille, dx: -32, dy: 13 });
    }
    // la courbe où le plan vertical coupe le graphe (la trace) ; elle se dessine à partir de P,
    // et la partie du graphe entre l'œil et le plan vertical devient un voile : on voit la coupe
    if (k >= S.courbe) {
      const p = k === S.courbe ? etat.trace : 1;
      R.styleSurface.voile = { point: [a, b], normale: [-u[1], u[0]], alpha: 0.62 + (VOILE - 0.62) * p };
      if (p > 0.01) L('section', G.courbe(surC, s0 * p, s1 * p, 300), cPlan, 3.4, net);
      const q = surC(s0 + 0.1 * (s1 - s0));
      if (p > 0.99 && q[2] > Z[0] && q[2] < Z[1]) et.push({ p: q, html: coul(cPlan, K(dir ? 'C' : n.C)), classe: 'ombre', dx: -6, dy: -14 });
    }
    // une sécante PQ, prolongée de part et d'autre, dans la fenêtre
    const secante = (hh) => {
      const ms = penteSecante(hh), e = 0.35 * Math.max(Math.abs(hh), 0.4 * hM);
      const t0 = Math.max(Math.min(0, hh) - e, s0), t1 = Math.min(Math.max(0, hh) + e, s1);
      return [enU(t0, P[2] + ms * t0), enU(t1, P[2] + ms * t1)];
    };
    // la suite des sécantes déjà parcourues, pâles
    if (k >= S.limite) {
      const suite = etat.trainee.filter((x) => Math.abs(x) > 1e-9 && Math.abs(x - h) > 1e-9 * hM);
      if (suite.length) L('suite', suite.map(secante), COUL.DuPale, 1.7, Object.assign({ couper: false, cachee: 'pale' }, net));
      pts.push(...suite.map((x) => ({ p: surC(x), couleur: COUL.DuPale, taille: 5 })));
    }
    // Q, le triangle (h, Δz) et la sécante PQ
    if ((k === S.secante || k === S.limite) && Math.abs(h) > 1e-9) {
      const Q = surC(h), Rr = enU(h, P[2]);
      L('secante', [secante(h)], COUL.Du, 2.8, Object.assign({ couper: false, cachee: 'pale' }, net));
      L('course', [[P, Rr]], '#6B6A63', 1.8, Object.assign({ couper: false, cachee: 'pale' }, net));
      L('montee', [[Rr, Q]], '#6B6A63', 1.8, Object.assign({ couper: false, cachee: 'pale', pointille: 0.03 }, net));
      L('piedQ', [[enU(h, z0), Q]], '#6B6A63', 1, { pointille: 0.05, cachee: 'aucune' });
      pts.push({ p: Q, couleur: COUL.Du, taille: 9 });
      et.push({ p: Q, html: K('Q'), classe: 'ombre point', dx: 12, dy: -12 });
      et.push({ p: [(P[0] + Rr[0]) / 2, (P[1] + Rr[1]) / 2, P[2]], html: K('h'), classe: 'ombre', dx: 0, dy: 15 });
      const zm = (P[2] + Q[2]) / 2;
      if (Math.abs(Q[2] - P[2]) > 0.04 * (Z[1] - Z[0])) et.push({ p: [Rr[0], Rr[1], zm], depuis: [P[0], P[1], zm], html: K('\\Delta z'), classe: 'ombre' });
    }
    // la limite : la tangente (T₁, T₂, ou la tangente de pente D_u f(a, b))
    if (k === S.tangente || (k === S.limite && Math.abs(h) <= 1e-9)) {
      const t = Math.max(0.85 * hM, 1.15 * longueurUnite()), t0 = Math.max(-t, s0), t1 = Math.min(t, s1);
      L('tangente', [[enU(t0, P[2] + m * t0), enU(t1, P[2] + m * t1)]], cTan, 3.8, Object.assign({ couper: false, cachee: 'pale' }, net));
      // son nom, au bout opposé au triangle de la pente
      const nom = dir ? T('la tangente', 'tangent line') : (k === S.tangente ? '' : T('la tangente ', 'tangent line ')) + K(n.T);
      const bout = k === S.tangente && courseTriangle(u) > 0 ? t0 : t1;
      et.push({ p: enU(bout, P[2] + m * bout), depuis: P, html: coul(cTan, nom), classe: 'ombre' });
    }
    // la tangente : le triangle de sa pente (une course de 1, une montée égale à la pente) ; ∇f dans le plan xy
    if (k === S.tangente) {
      trianglePente('triangle', u, m, cTan, dir ? 'D_{\\vec{u}} f(a, b)' : n.d + '(a, b)', et, net);
      if (dir && ng > 1e-12) {
        const g = [a + lu * fx / ng, b + lu * fy / ng, z0];
        L('grad', [[[a, b, z0], g]], COUL.grad, 3.2, { cachee: 'aucune', devant: true });
        R.definirFleches('sc:grad', [{ pointe: g, dir: [fx / ng * lu * 0.05, fy / ng * lu * 0.05, 0] }], COUL.grad, 7, { devant: true });
        et.push({ p: g, depuis: [a, b, z0], html: K('\\nabla f'), classe: 'ombre' });
      }
    }
    R.definirPoints(pts);
    vue.definirEtiquettes(et);
    // le titre : l'étape, puis la pente de la sécante ou la valeur de la dérivée
    let fin = '';
    if ((k === S.secante || k === S.limite) && Math.abs(h) > 1e-9) fin = K(T('\\text{pente de } PQ', '\\text{slope of } PQ') + ' = \\tfrac{\\Delta z}{h} \\approx ' + dec(penteSecante(h), 3));
    else if (k >= S.limite) fin = K((dir ? 'D_{\\vec{u}} f' : n.d) + '(' + tx(a) + ',\\ ' + tx(b) + ') ' + egal(m));
    else if (!dir && k >= S.plan) fin = K(n.fixe + ' = ' + tx(n.valFixe));
    // le texte du titre dans un seul span : les espaces viennent du texte (pas d'écart flexible avant « , » ou « : »)
    $('#titre-3d').innerHTML = '<b>' + k + '/' + NB[etat.mode] + '</b> <span>' + titresEtapes()[k - 1] + (fin ? ' · ' + fin : '') + '</span>';
  }
  // les bornes de h suivent la fenêtre, le point (a, b) et la direction : Q reste dans la fenêtre
  function ajusterH() {
    const [lo, hi] = bornesH();
    if (!animH && etat.h !== null) etat.h = clamp(etat.h, lo, hi);
    curseurH.bornes(lo, hi);
    curseurH.definir(etat.h || 0, true);
  }

  // ---------------------------------------------------------------------------
  //  Onglet 2 : le plan tangent, construit à partir des tangentes T₁ et T₂
  // ---------------------------------------------------------------------------
  function scenePlan() {
    const k = etapeCourante(), { a, b } = etat, P = Pt();
    const fx = F.fx(a, b), fy = F.fy(a, b);
    const hx = W.x[1] - W.x[0], hy = W.y[1] - W.y[0], d = longueurUnite();
    // la vue de départ : du côté vers lequel le graphe se tourne en P (sa normale ⟨−f_x, −f_y, 1⟩),
    // en biais par rapport aux deux plans verticaux
    vue.vueDefaut = { theta: Math.atan2(-fy >= 0 ? 1 : -1, -fx >= 0 ? 1 : -1) + 0.16, phi: VUES.plan.phi };
    const et = [], pts = [];
    pointP(et, pts);
    // 2-3. les traces C₁ (dans le plan y = b) et C₂ (dans le plan x = a), leurs tangentes T₁ et T₂
    const traces = [
      { u: [1, 0], m: fx, c: COUL.x, cF: COUL.xF, C: 'C_1', T: 'T_1', pente: 'f_x(a, b)', plan: 'y = ' + tx(b), pastille: 'p0' },
      { u: [0, 1], m: fy, c: COUL.y, cF: COUL.yF, C: 'C_2', T: 'T_2', pente: 'f_y(a, b)', plan: 'x = ' + tx(a), pastille: 'p1' },
    ];
    traces.forEach((t, i) => {
      if (k < 2 + i) return;
      const { s0, s1, enU } = planVertical('v' + i, t.u, t.c, k >= 4 ? 0.05 : 0.1);
      if (k < 4) et.push({ p: enU(s1, Z[1]), html: K(t.plan), classe: 'plan ' + t.pastille, dx: -30, dy: 12 });
      // la trace se dessine à partir de P, puis sa tangente apparaît
      const p = k === 2 + i ? etat.trace : 1;
      const surC = (s) => enU(s, F.f(a + s * t.u[0], b + s * t.u[1]));
      if (p > 0.01) L('c' + i, G.courbe(surC, s0 * p, s1 * p, 200), t.c, 3.2);
      if (p < 0.99) return;
      const q = surC(s0 + 0.08 * (s1 - s0));
      if (q[2] > Z[0] && q[2] < Z[1]) et.push({ p: q, html: coul(t.c, K(t.C)), classe: 'ombre', dy: -13 });
      const tt = Math.max(0.3 * (i ? hy : hx), 1.15 * d), t0 = Math.max(-tt, s0), t1 = Math.min(tt, s1);
      // à partir de l'étape 4, T₁ et T₂ sont dans le plan tangent : un léger décalage les garde devant lui
      const dansPlan = k >= 4 ? { decalage: 0.003 } : {};
      L('t' + i, [[enU(t0, P[2] + t.m * t0), enU(t1, P[2] + t.m * t1)]], t.cF, 3.4, Object.assign({ couper: false, cachee: 'pale' }, dansPlan));
      const bout = k >= 4 || courseTriangle(t.u) > 0 ? t0 : t1;
      et.push({ p: enU(bout, P[2] + t.m * bout), depuis: P, html: coul(t.cF, K(t.T)), classe: 'ombre' });
      // le triangle de la pente, à l'étape où la trace apparaît
      if (k === 2 + i) trianglePente('tri' + i, t.u, t.m, t.cF, t.pente, et);
    });
    // 4. le plan tangent : il contient T₁ et T₂ ; il grandit à partir de P ; les vecteurs directeurs de T₁ et T₂
    if (k >= 4) {
      const c = etat.croissance, h = 0.36 * c;
      if (c > 0.02) R.definirSurfaceNommee('sc:plan', G.maillerParametrique((x, y) => [x, y, P[2] + fx * (x - a) + fy * (y - b)], [a - h * hx, a + h * hx, 6], [b - h * hy, b + h * hy, 6]), { couleur: COUL.plan, alpha: 0.62, pasUV: etat.maillage ? [G.pasJoli(hx, 8), G.pasJoli(hy, 8)] : [0, 0], maille: '#1C1C1A', alphaMaille: 0.3, couper: true });
      vecteur('v1', [d, 0, fx * d], COUL.xF, K('\\vec{v}_1'), et, { decalage: 0.003 });
      vecteur('v2', [0, d, fy * d], COUL.yF, K('\\vec{v}_2'), et, { decalage: 0.003 });
    }
    // l'approximation de Taylor d'ordre 2
    if (k >= 4 && etat.quad) {
      const h = 0.42, fxx = F.fxx(a, b), fxy = F.fxy(a, b), fyy = F.fyy(a, b);
      R.definirSurfaceNommee('sc:quad', G.maillerParametrique((x, y) => { const u = x - a, v = y - b; return [x, y, P[2] + fx * u + fy * v + 0.5 * (fxx * u * u + 2 * fxy * u * v + fyy * v * v)]; }, [a - h * hx, a + h * hx, 30], [b - h * hy, b + h * hy, 30]), { couleur: COUL.quad, alpha: 0.42, couper: true });
    }
    R.definirPoints(pts);
    vue.definirEtiquettes(et);
    let fin = '';
    if (k === 2) fin = K('f_x(' + tx(a) + ',\\ ' + tx(b) + ') = ' + tx(fx));
    else if (k === 3) fin = K('f_y(' + tx(a) + ',\\ ' + tx(b) + ') = ' + tx(fy));
    else if (k >= 4) fin = K('z = ' + texAffine([[fx, 'x'], [fy, 'y']], P[2] - fx * a - fy * b));
    if (etat.zoom < 0.999) fin += ' · zoom × ' + fmt(1 / etat.zoom, 1);
    $('#titre-3d').innerHTML = '<b>' + k + '/' + NB.plan + '</b> <span>' + titresEtapes()[k - 1] + (fin ? ' · ' + fin : '') + '</span>';
  }

  // ---------------------------------------------------------------------------
  //  Les étapes et les animations
  // ---------------------------------------------------------------------------
  function allerEtape(k) {
    const mode = etat.mode;
    if (!(mode in NB)) return;
    k = clamp(Math.round(k), 1, NB[mode]);
    const avant = etapeCourante();
    if (k === avant) return;
    etat.etapes[mode] = k;
    arreterApparitions();
    const S = STADES[mode];
    if (S) {
      // la suite des sécantes commence à l'étape de la sécante ; à l'étape suivante, Q tend vers P
      if (k < S.limite) arreterH();
      if (k < S.secante) etat.trainee = [];
      if (k === S.secante && (avant > S.secante || Math.abs(etat.h || 0) <= 1e-9)) { etat.h = hDepart(); etat.trainee = []; }
      if (k === S.tangente) { arreterH(); etat.h = 0; }
      if (curseurH) curseurH.definir(etat.h || 0, true);
    }
    // plan tangent : en revenant de l'étape 5, on quitte le zoom
    let toutRefaire = false;
    if (mode === 'plan' && avant === 5 && k < 5 && curZoom) {
      curZoom.arreter();
      if (etat.zoom < 0.999) { etat.zoom = 1; curZoom.definir(0, true); toutRefaire = true; }
    }
    majCommandeEtapes();
    if (toutRefaire) majTout(); else majLeger();
    // les animations de l'étape
    if (S) {
      if (k === S.courbe && avant < k) animerValeur('trace', 1000);
      if (k === S.limite && avant === S.secante && Math.abs(etat.h || 0) > 1e-9) animerH();
    } else {
      if ((k === 2 || k === 3) && avant === k - 1) animerValeur('trace', 1000);
      if (k >= 4 && avant < 4) animerValeur('croissance', 1500);
      if (k === 5 && curZoom && etat.zoom > 0.999) { curZoom.definir(0, true); curZoom.balayer(); }
    }
  }
  // une valeur de etat qui passe de 0 à 1 (la trace qui se dessine, le plan qui grandit)
  const anims = {};
  function animerValeur(cle, duree) {
    arreterValeur(cle);
    if (Cadre.REDUIT) return;
    let t0 = null;
    etat[cle] = 0;
    const pas = (t) => {
      if (t0 === null) t0 = t;
      const s = Math.min(1, (t - t0) / duree);
      etat[cle] = 1 - Math.pow(1 - s, 3);
      majLeger();
      anims[cle] = s < 1 ? requestAnimationFrame(pas) : null;
    };
    anims[cle] = requestAnimationFrame(pas);
  }
  function arreterValeur(cle) {
    if (anims[cle]) { cancelAnimationFrame(anims[cle]); anims[cle] = null; }
    etat[cle] = 1;
  }
  const arreterApparitions = () => { arreterValeur('trace'); arreterValeur('croissance'); };
  // Q tend vers P : h décroît vers 0 ; les sécantes déjà parcourues restent, pâles
  function animerH() {
    if (animH) { arreterH(); return; }
    const S = STADES[etat.mode];
    if (!S) return;
    if (etapeCourante() !== S.limite) { etat.etapes[etat.mode] = S.limite; arreterApparitions(); majCommandeEtapes(); }
    const hD = Math.abs(etat.h || 0) > 1e-9 ? etat.h : hDepart();
    etat.trainee = [hD];
    const r = 0.6, duree = Cadre.REDUIT ? 0 : 4800;
    let prochain = hD * r, t0 = null;
    if (btnH) { btnH.textContent = '❚❚'; btnH.classList.add('en-cours'); }
    const pas = (t) => {
      if (t0 === null) t0 = t;
      const s = duree ? Math.min(1, (t - t0) / duree) : 1;
      const h = s >= 1 ? 0 : hD * Math.exp(-4 * s) * (1 - s);
      while (Math.abs(prochain) >= Math.abs(h) && Math.abs(prochain) > Math.abs(hD) * 0.02) { etat.trainee.push(prochain); prochain *= r; }
      etat.h = h;
      if (curseurH) curseurH.definir(h, true);
      majLeger();
      if (s < 1) animH = requestAnimationFrame(pas);
      else { animH = null; if (btnH) { btnH.textContent = '▶'; btnH.classList.remove('en-cours'); } }
    };
    animH = requestAnimationFrame(pas);
  }
  function arreterH() {
    if (animH) { cancelAnimationFrame(animH); animH = null; }
    if (btnH) { btnH.textContent = '▶'; btnH.classList.remove('en-cours'); }
  }
  // dérivées partielles : par rapport à x (y = b fixé) ou à y (x = a fixé)
  function changerVar(v) {
    if (etat.var === v || etat.mode !== 'part') return;
    arreterH(); arreterApparitions();
    etat.var = v; etat.trainee = [];
    if (segVar) segVar.choisir(v, true);
    const S = STADES.part;
    etat.h = etapeCourante() >= S.tangente ? 0 : hDepart();
    if (curseurH) { const [lo, hi] = bornesH(); curseurH.bornes(lo, hi); curseurH.definir(etat.h, true); }
    majLeger();
    majCommandeEtapes();
    vue.recadrer();   // de face au nouveau plan vertical
  }
  function changerVueDir(v) {
    if (etat.vueDir === v) return;
    etat.vueDir = v;
    if (segVueDir) segVueDir.choisir(v, true);
    appliquerDisposition();
    majCommandeEtapes();
    majLeger();
    requestAnimationFrame(() => { gB.redessiner(); R.demander(); });
  }
  function majCommandeEtapes() {
    const S = STADES[etat.mode], k = etapeCourante(), montre = avecEtapes();
    if (curseurH) curseurH.el.hidden = !(montre && S && k >= S.secante);
    if (navEtapes) {
      navEtapes.hidden = !montre;
      navEtapes.querySelector('.etape-num').textContent = k + ' / ' + NB[etat.mode];
      navEtapes.querySelector('[data-pas="-1"]').disabled = k <= 1;
      navEtapes.querySelector('[data-pas="0"]').disabled = k <= 1;
      navEtapes.querySelector('[data-pas="1"]').disabled = k >= NB[etat.mode];
    }
  }
  function definirTheta(t) {
    etat.theta = t; etat.trainee = [];
    if (curseurs[0] && etat.mode === 'dir') curseurs[0].definir(t, true);
    majLeger();
  }
  // un clic sur la surface : (a, b)
  function cliquer3D(px, py) {
    // onglet 4 : un clic dans le plan z = 0 quand le graphe est caché ou aplati
    const dansW = (w) => w && w[0] >= W.x[0] && w[0] <= W.x[1] && w[1] >= W.y[0] && w[1] <= W.y[1];
    const dansPlan = () => { const w = planXY(px, py); if (dansW(w)) definirPoint(arrondirJoli(w[0]), arrondirJoli(w[1])); };
    if (etat.mode === 'grad' && (!etat.graphe || etat.aplat > 0.5)) { dansPlan(); return; }
    const r = R.rayon(px, py);
    if (!r) return;
    let prec = null;
    for (let i = 0; i <= 600; i++) {
      const t = i * 0.02;
      const w = R.versMonde([r.origine[0] + r.dir[0] * t, r.origine[1] + r.dir[1] * t, r.origine[2] + r.dir[2] * t]);
      const dedans = w[0] >= W.x[0] && w[0] <= W.x[1] && w[1] >= W.y[0] && w[1] <= W.y[1];
      const g = dedans ? w[2] - F.f(w[0], w[1]) : NaN;
      if (prec && Number.isFinite(g) && Number.isFinite(prec.g) && prec.g * g <= 0) {
        // bissection
        let t0 = prec.t, t1 = t;
        for (let k = 0; k < 30; k++) {
          const tm = (t0 + t1) / 2, wm = R.versMonde([r.origine[0] + r.dir[0] * tm, r.origine[1] + r.dir[1] * tm, r.origine[2] + r.dir[2] * tm]);
          const gm = wm[2] - F.f(wm[0], wm[1]);
          if (gm * prec.g <= 0) t1 = tm; else t0 = tm;
        }
        const wf = R.versMonde([r.origine[0] + r.dir[0] * t1, r.origine[1] + r.dir[1] * t1, r.origine[2] + r.dir[2] * t1]);
        definirPoint(arrondirJoli(wf[0]), arrondirJoli(wf[1]));
        return;
      }
      prec = { t, g };
    }
    if (etat.mode === 'grad') dansPlan();
  }
  const arrondirJoli = (v) => { const p = G.pasJoli(Math.max(W.x[1] - W.x[0], W.y[1] - W.y[0]), 40); return Math.round(v / p) * p; };

  // ===========================================================================
  //  La vue 2D (onglet 3, vue « Courbes de niveau »)
  // ===========================================================================
  const gB = new Graphe2D($('#vB'), { memeEchelle: true, dessiner: (g) => { if (F && W && etat.mode === 'dir' && etat.vueDir === 'carte') dessinerCarte(g); }, marge: 18 });
  // la vue 2D de l'onglet 3 (plan xy) : les courbes de niveau, ∇f et u au point (a, b)
  function couleurNiveau(t) {
    t = clamp(t, 0, 1);
    const a = [201, 160, 60], b = [14, 137, 84];
    return 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',') + ')';
  }
  function dessinerCarte(g) {
    g.memeEchelle = true;
    g.fen = { xmin: W.x[0], xmax: W.x[1], ymin: W.y[0], ymax: W.y[1] };
    g.calculer();
    g.grilleAxes({ noms: ['x', 'y'] });
    const v = g.vis;
    const niv = G.graduations(Z[0], Z[1], 14).valeurs;
    G.isolignes(F.f, v.xmin, v.xmax, v.ymin, v.ymax, 110, 110, niv).forEach((l, k) => g.chemin(l, { stroke: couleurNiveau((niv[k] - Z[0]) / (Z[1] - Z[0])), 'stroke-width': 1.4 }));
    const { a, b, theta } = etat, P = Pt();
    // la courbe de niveau qui passe par (a, b)
    g.chemin(G.isolignes(F.f, v.xmin, v.xmax, v.ymin, v.ymax, 160, 160, [P[2]])[0], { stroke: '#1C1C1A', 'stroke-width': 2.4 });
    // ∇f (sa direction) et u, de même longueur
    const fx = F.fx(a, b), fy = F.fy(a, b), ng = Math.hypot(fx, fy);
    const u = [Math.cos(theta), Math.sin(theta)], lu = 0.2 * Math.min(v.xmax - v.xmin, v.ymax - v.ymin);
    if (ng > 1e-12) {
      const d = [fx / ng, fy / ng];
      g.fleche([a, b], [a + lu * d[0], b + lu * d[1]], { stroke: COUL.grad, fill: COUL.grad, 'stroke-width': 3 }, null, 10);
      g.etiquette(a + lu * d[0], b + lu * d[1], K('\\nabla f'), 'ombre', 16 * d[0] + 6, -16 * d[1]).style.color = COUL.grad;
    }
    g.fleche([a, b], [a + lu * u[0], b + lu * u[1]], { stroke: COUL.u, fill: COUL.u, 'stroke-width': 3 }, null, 10);
    g.etiquette(a + lu * u[0], b + lu * u[1], K('\\vec{u}'), 'ombre', 15 * u[0] + 5, -15 * u[1]).style.color = COUL.u;
    // glisser la pointe de u : n'importe quelle direction ; glisser (a, b)
    g.poignee({ x: a + lu * u[0], y: b + lu * u[1], couleur: COUL.u, rayon: 3.5, titre: T('Glisser : change la direction de u', 'Drag: changes the direction of u'), deplacer: (x, y) => { let t = Math.atan2(y - b, x - a); if (t < 0) t += TAU; definirTheta(aimanterAngle(t)); } });
    g.poignee({ x: a, y: b, couleur: COUL.P, titre: T('Glisser : déplace (a, b)', 'Drag: moves (a, b)'), deplacer: (x, y) => definirPoint(arrondirJoli(clamp(x, v.xmin, v.xmax)), arrondirJoli(clamp(y, v.ymin, v.ymax)), true) });
    $('#teteB').innerHTML = T('<b>Courbes de niveau</b> ', '<b>Level curves</b> ') + K('\\nabla f \\perp') + T(' la courbe ', ' the curve ') + K('f = ' + txb(P[2]));
  }
  const aimanterAngle = (v) => { const k = Math.round(v / (PI / 12)); return Math.abs(v - k * PI / 12) < 0.04 ? k * PI / 12 : v; };

  // ===========================================================================
  //  Le champ de gradients (sections 4.4 et 9.1) : le graphe de f, les courbes
  //  de niveau et les flèches de ∇f dans le plan xy (z = 0). Quand la caméra
  //  monte vers la vue de dessus, le graphe s'aplatit sur ce plan et devient
  //  une carte de couleurs (la couleur donne la hauteur) : la même image passe
  //  de la 3D à la 2D.
  // ===========================================================================
  const zPlan = 0;
  const facteurAplat = (phi) => { const t = clamp((phi - 1.22) / (1.53 - 1.22), 0, 1); return t * t * (3 - 2 * t); };
  let echelleChamp = 1, cote = 1, pasCourbes = 1, etiqGrad = [], normeChamp = 1;
  // les écarts Δc possibles, du plus grossier au plus fin
  function pasNiveauxPossibles() {
    const r = ZF[1] - ZF[0], L = [];
    for (let n = 3; n <= 60; n++) { const p = +G.pasJoli(r, n).toPrecision(6); if (!L.includes(p)) L.push(p); }
    return L.sort((p, q) => q - p);
  }
  function pasNiveaux() {
    const r = ZF[1] - ZF[0], d = etat.dc;
    return d && r / d >= 2 && r / d <= 80 ? d : G.pasJoli(r, 14);
  }
  function valeursNiveaux() {
    const d = pasCourbes, res = [];
    for (let k = Math.ceil(ZF[0] / d - 1e-9); k * d <= ZF[1] + 1e-9 * d; k++) res.push(+(k * d).toPrecision(12));
    return res;
  }
  // les segments (dans le plan z = 0) des courbes f = c
  function segmentsNiveaux(niv, n) {
    const segs = [];
    G.isolignes(F.f, W.x[0], W.x[1], W.y[0], W.y[1], n, n, niv).forEach((l) => {
      for (let i = 0; i + 1 < l.length; i += 3) if (l[i] && l[i + 1]) segs.push([[l[i][0], l[i][1], zPlan], [l[i + 1][0], l[i + 1][1], zPlan]]);
    });
    return segs;
  }
  // longueur affichée d'une flèche de norme m
  const longueurFleche = (m) => (etat.longueur === 'egale' ? 0.72 * cote : Math.min(echelleChamp * m, 1.15 * cote));
  function sceneChamp() {
    pasCourbes = pasNiveaux();
    if (etat.niveaux) {
      const niv = valeursNiveaux(), autres = niv.filter((c) => Math.abs(c) > 1e-12 * pasCourbes);
      R.definirLignes('gr:niveaux', segmentsNiveaux(autres, 150), { couleur: COUL.niveau, largeur: 1.7, cachee: 'aucune', couper: true, alpha: 0.9 });
      // la courbe f = 0, plus épaisse : le graphe traverse le plan xy le long de cette courbe
      if (autres.length < niv.length) R.definirLignes('gr:niveau0', segmentsNiveaux([0], 170), { couleur: COUL.niveau0, largeur: 3, cachee: 'aucune', couper: true });
    }
    // une flèche par case, du point (x, y) vers (x, y) + k ∇f(x, y)
    const n = etat.nFleches, hx = (W.x[1] - W.x[0]) / n, hy = (W.y[1] - W.y[0]) / n;
    cote = Math.min(hx, hy);
    const pts = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const x = W.x[0] + (i + 0.5) * hx, y = W.y[0] + (j + 0.5) * hy;
      const gx = F.fx(x, y), gy = F.fy(x, y), m = Math.hypot(gx, gy);
      if (Number.isFinite(m)) pts.push({ x, y, gx, gy, m });
    }
    const ms = pts.map((p) => p.m).filter((m) => m > 1e-12).sort((p, q) => p - q);
    let M = ms.length ? ms[ms.length - 1] : 1;
    const p90 = ms.length ? ms[Math.floor((ms.length - 1) * 0.9)] : 1;
    if (M > 3 * p90) M = 1.5 * p90;   // près d'une singularité, les autres flèches restent visibles
    normeChamp = M || 1;
    echelleChamp = 0.9 * cote / (M || 1);
    if (!etat.champ) return;
    const lignes = [], tetes = [], petites = [];
    for (const p of pts) {
      if (p.m < 1e-12) continue;
      const L = longueurFleche(p.m), ux = p.gx / p.m, uy = p.gy / p.m;
      const q = [p.x + L * ux, p.y + L * uy, zPlan];
      lignes.push([[p.x, p.y, zPlan], q]);
      if (L > 0.14 * cote) (L > 0.4 * cote ? tetes : petites).push({ pointe: q, dir: [ux * cote * 0.05, uy * cote * 0.05, 0] });
    }
    R.definirLignes('gr:champ', lignes, { couleur: COUL.champ, largeur: 2, cachee: 'aucune', couper: true });
    const t = clamp(95 / n, 3.4, 6.5);
    R.definirFleches('gr:champ', tetes, COUL.champ, t);
    R.definirFleches('gr:champ2', petites, COUL.champ, t * 0.62);
  }
  // ∇f(a, b), la courbe de niveau qui passe par (a, b), le point P du graphe
  function sceneGrad() {
    const { a, b } = etat;
    const fx = F.fx(a, b), fy = F.fy(a, b), m = Math.hypot(fx, fy);
    etiqGrad = [];
    if (etat.gradP) {
      const c = F.f(a, b);
      if (Number.isFinite(c)) L('niveauP', segmentsNiveaux([c], 170), '#1C1C1A', 2.6, { cachee: 'pale' });
      if (m > 1e-12) {
        const larg = Math.max(W.x[1] - W.x[0], W.y[1] - W.y[0]);
        // la flèche de ∇f(a, b) : à l'échelle du champ, mais au moins une case et demie pour rester visible
        const Lg = etat.longueur === 'egale' ? 1.5 * cote : Math.min(Math.max(echelleChamp * m, 1.5 * cote), 0.45 * larg);
        const ux = fx / m, uy = fy / m, q = [a + Lg * ux, b + Lg * uy, zPlan];
        // derrière le graphe, voilée selon son opacité (pâle s'il est opaque)
        L('gradP', [[[a, b, zPlan], q]], COUL.gradP, 4.6, { cachee: 'pale' });
        R.definirFleches('sc:gradP', [{ pointe: q, dir: [ux * cote * 0.05, uy * cote * 0.05, 0] }], COUL.gradP, 9);
        // le nom au-delà de la pointe, dans la direction de la flèche (vue de dessus)
        etiqGrad.push({ p: q, html: '<span style="color:' + COUL.gradP + '">' + K('\\nabla f(a, b)') + '</span>', classe: 'ombre', dx: 30 * ux, dy: -24 * uy - 4 });
      }
    }
    placerP();
    majTitreGrad();
  }
  // le point (a, b) dans le plan, et P(a, b, f(a, b)) sur le graphe (qui descend avec lui quand il s'aplatit)
  function placerP() {
    const { a, b } = etat, s = etat.aplat;
    const pts = [{ p: [a, b, zPlan], couleur: COUL.P, taille: 10 }];
    const et = etiqGrad.slice();
    let pied = null;
    if (etat.graphe && s < 0.6) {
      const z = F.f(a, b);
      if (Number.isFinite(z) && z >= Z[0] && z <= Z[1]) {
        const zP = z + (zPlan - z) * s;
        pts.push({ p: [a, b, zP], couleur: '#6B6A63', taille: 8 });
        pied = [[[a, b, zPlan], [a, b, zP]]];
        et.push({ p: [a, b, zP], html: K('P'), classe: 'ombre point', dx: 12, dy: -12, opacite: Math.max(0, 1 - s / 0.6) });
      }
    }
    R.definirLignes('sc:pied', pied, { couleur: '#6B6A63', largeur: 1.2, pointille: 0.05, cachee: 'aucune', couper: true });
    R.definirPoints(pts);
    vue.definirEtiquettes(et);
  }
  function majTitreGrad() {
    const { a, b } = etat, fx = F.fx(a, b), fy = F.fy(a, b);
    $('#titre-3d').innerHTML = K('\\nabla f(' + tx(a) + ',\\ ' + tx(b) + ') = \\langle ' + tx(fx) + ',\\ ' + tx(fy) + ' \\rangle') + (etat.aplat > 0.5 ? '<span class="sous-titre-vue"> · ' + T('vue de dessus : la couleur du graphe aplati donne la hauteur', 'top view: the colour of the flattened graph gives the height') + '</span>' : '');
  }
  // à chaque image : l'aplatissement suit la hauteur de la caméra (onglet 4, graphe affiché)
  function suivreCamera() {
    const s = etat.mode === 'grad' ? facteurAplat(R.vue.phi) : 0;
    if (s === etat.aplat) return;
    etat.aplat = s;
    styleSurfaceGrad();
    if (etat.mode !== 'grad' || !F || !W) return;
    placerP();
    majTitreGrad();
    if (segVue) segVue.choisir(s > 0.5 ? '2d' : '3d', true);
  }
  function styleSurfaceGrad() {
    const st = R.styleSurface, grad = etat.mode === 'grad';
    st.aplatir = grad ? etat.aplat : 0;
    st.zPlan = Z ? zPlan - 0.004 * (Z[1] - Z[0]) : 0;
    st.prepasse = true;   // la couche la plus proche du graphe voile ce qui est derrière elle
    if (grad) st.alpha = etat.opacite;
  }
  // le point du plan z = 0 sous le pixel (px, py)
  function planXY(px, py) {
    const r = R.rayon(px, py);
    if (!r || Math.abs(r.dir[2]) < 1e-9) return null;
    const zd = (zPlan - R.centre[2]) * R.echelle[2], t = (zd - r.origine[2]) / r.dir[2];
    if (t < 0) return null;
    return R.versMonde([r.origine[0] + r.dir[0] * t, r.origine[1] + r.dir[1] * t, zd]);
  }
  // glisser le point (a, b) dans le plan, en 3D comme en vue de dessus
  function saisir3D(px, py) {
    if (etat.mode !== 'grad' || !F || !W) return false;
    const q = R.projeter([etat.a, etat.b, zPlan]);
    return !!q && Math.hypot(q.x - px, q.y - py) < 16;
  }
  function glisser3D(px, py) {
    const w = planXY(px, py);
    if (w) definirPoint(arrondirJoli(clamp(w[0], W.x[0], W.x[1])), arrondirJoli(clamp(w[1], W.y[0], W.y[1])), true);
  }
  function majChamp() {
    R.retirerLignes('gr'); R.retirerFleches('gr');
    sceneChamp();
    R.styleSurface.pas = [R.styleSurface.pas[0], R.styleSurface.pas[1], etat.niveaux ? pasCourbes : 0];
    majLeger();
  }

  // ---------------------------------------------------------------------------
  //  Particules : elles suivent le champ de gradients dans le plan xy, comme
  //  l'écoulement des champs de vecteurs du chapitre 9 : leur vitesse est k ∇f
  //  (la plus grande norme du champ parcourt 30 % de la fenêtre par seconde).
  //  Elles montent vers les grandes valeurs de f en traversant les courbes de
  //  niveau à angle droit, et ralentissent là où le graphe est plat. Chacune
  //  laisse une courte traînée qui s'efface ; à la fin de sa vie (ou au bord de
  //  la fenêtre), sa traînée se résorbe et elle renaît ailleurs.
  // ---------------------------------------------------------------------------
  const NB_PARTICULES = 220, NB_TRAINEE = 22;
  let particules = [], animParticules = null, dernierParticules = null, cleParticules = '';
  // une particule au hasard dans la fenêtre, plus souvent là où le champ est fort : là où ∇f ≈ 0,
  // une particule ne bouge presque pas (elle y reste possible, mais plus rare)
  function nouvelleParticule(age) {
    let x, y;
    for (let essai = 0; essai < 6; essai++) {
      x = W.x[0] + Math.random() * (W.x[1] - W.x[0]); y = W.y[0] + Math.random() * (W.y[1] - W.y[0]);
      const m = Math.hypot(F.fx(x, y), F.fy(x, y));
      if (Number.isFinite(m) && Math.random() < m / (0.25 * normeChamp)) break;
    }
    return { x, y, age: age || 0, vie: 70 + Math.random() * 110, trace: [[x, y]], fin: false };
  }
  // démarre ou arrête l'animation selon l'onglet et la case ; une nouvelle fonction ou fenêtre : de nouvelles particules
  function majParticules() {
    const actif = etat.mode === 'grad' && etat.particules && !!F && !!W;
    if (!actif) {
      if (animParticules) cancelAnimationFrame(animParticules);
      animParticules = null; particules = []; cleParticules = '';
      R.retirerLignes('pa');
      return;
    }
    const cle = etat.f + '|' + W.x.join(',') + '|' + W.y.join(',');
    if (cle !== cleParticules) {
      cleParticules = cle;
      particules = Array.from({ length: NB_PARTICULES }, () => nouvelleParticule(Math.random() * 120));
    }
    if (!animParticules) { dernierParticules = null; animParticules = requestAnimationFrame(pasParticules); }
  }
  function pasParticules(t) {
    animParticules = requestAnimationFrame(pasParticules);
    if (document.hidden || !F || !W) return;
    const dt = dernierParticules === null ? 16 : Math.min(40, t - dernierParticules);
    dernierParticules = t;
    avancerParticules(dt);
    dessinerParticules();
  }
  function avancerParticules(dt) {
    const larg = Math.max(W.x[1] - W.x[0], W.y[1] - W.y[0]);
    const k = 0.3 * larg / normeChamp * dt / 1000, dmax = 0.03 * larg;
    for (let i = 0; i < particules.length; i++) {
      const p = particules[i];
      // en fin de vie : la traînée se résorbe dans la tête, puis la particule renaît ailleurs
      if (p.fin) { p.trace.shift(); if (p.trace.length < 2) particules[i] = nouvelleParticule(); continue; }
      // un pas de Runge-Kutta d'ordre 2 (point milieu) le long de ∇f, limité près d'une singularité
      const xm = p.x + F.fx(p.x, p.y) * k / 2, ym = p.y + F.fy(p.x, p.y) * k / 2;
      let dx = F.fx(xm, ym) * k, dy = F.fy(xm, ym) * k;
      const d = Math.hypot(dx, dy);
      if (!Number.isFinite(d)) { particules[i] = nouvelleParticule(); continue; }
      if (d > dmax) { dx *= dmax / d; dy *= dmax / d; }
      const nx = p.x + dx, ny = p.y + dy;
      p.age++;
      if (p.age > p.vie || nx < W.x[0] || nx > W.x[1] || ny < W.y[0] || ny > W.y[1]) { p.fin = true; continue; }
      p.x = nx; p.y = ny;
      p.trace.push([nx, ny]);
      if (p.trace.length > NB_TRAINEE) p.trace.shift();
    }
  }
  // la traînée de chaque particule : la tête (nette), le milieu, puis la queue (presque effacée)
  function dessinerParticules() {
    const groupes = [[], [], []];
    for (const p of particules) {
      const tr = p.trace, n = tr.length;
      if (n < 2) continue;
      const morceau = (i0, i1, g) => { if (i1 > i0) { const l = []; for (let i = i0; i <= i1; i++) l.push([tr[i][0], tr[i][1], zPlan]); groupes[g].push(l); } };
      morceau(Math.max(0, n - 6), n - 1, 0);
      morceau(Math.max(0, n - 14), Math.max(0, n - 6), 1);
      morceau(0, Math.max(0, n - 14), 2);
    }
    const style = (largeur, alpha) => ({ couleur: COUL.particule, largeur, alpha, cachee: 'aucune', couper: true });
    R.definirLignes('pa:tete', groupes[0], style(3, 0.95));
    R.definirLignes('pa:milieu', groupes[1], style(2.2, 0.6));
    R.definirLignes('pa:queue', groupes[2], style(1.6, 0.25));
  }

  // ===========================================================================
  //  Panneau
  // ===========================================================================
  // A x + B y + C (coefficients exacts si possible)
  function texAffine(termes, c) {
    let s = '';
    for (const [k, v] of termes) {
      if (Math.abs(k) < 1e-12) continue;
      const ak = Math.abs(k), t = Math.abs(ak - 1) < 1e-12 ? v : tx(ak) + v;
      s += s ? (k < 0 ? ' - ' : ' + ') + t : (k < 0 ? '-' : '') + t;
    }
    if (Math.abs(c) > 1e-12 || !s) s += s ? (c < 0 ? ' - ' : ' + ') + tx(Math.abs(c)) : tx(c);
    return s;
  }
  // c (x - a)^p (y - b)^q
  function facteur(v, c, p) {
    if (p === 0) return '';
    const base = Math.abs(c) < 1e-12 ? v : '(' + v + (c < 0 ? ' + ' + tx(-c) : ' - ' + tx(c)) + ')';
    return p === 1 ? base : base + '^{' + p + '}';
  }
  // f(x, b) ou f(a, y) : une variable remplacée par un nombre
  function substituer(n, nom, valeur) {
    if (!n || typeof n !== 'object') return n;
    if (n.t === 'v' && n.n === nom) return { t: 'n', v: valeur };
    const r = {};
    for (const c in n) r[c] = c === 'a' || c === 'b' ? substituer(n[c], nom, valeur) : n[c];
    return r;
  }
  // le tableau des pentes des sécantes parcourues ; la dernière ligne : la limite
  function remplirTable(tab, montrer, nomLimite, valeur, limiteVisible) {
    tab.hidden = !montrer;
    if (!montrer) return;
    const h = etat.h || 0, hs = etat.trainee.filter((x) => Math.abs(x) > 1e-9);
    if (Math.abs(h) > 1e-9 && !hs.some((x) => Math.abs(x - h) < 1e-12)) hs.push(h);
    const lignes = hs.slice(-6).map((x) => '<tr' + (Math.abs(x - h) < 1e-12 ? ' class="actuelle"' : '') + '><td>' + K(dec(x, 3)) + '</td><td>' + K(dec(penteSecante(x), 4)) + '</td></tr>');
    tab.innerHTML = '<tr><th>' + K('h') + '</th><th>' + T('pente de la sécante ', 'slope of the secant line ') + K('PQ') + '</th></tr>' + lignes.join('') +
      '<tr class="limite"><td>' + K('h \\to 0') + '</td><td>' + K(nomLimite + (limiteVisible ? ' = ' + dec(valeur, 4) : ' = \\ ?')) + '</td></tr>';
  }
  const textePointP = (P) => T('Le point ' + K('P') + ' est sur le graphe : sa hauteur est ', 'The point ' + K('P') + ' is on the graph: its height is ') + K('f(a, b) = ' + txa(P[2])) + '.';
  function majPanneauPart() {
    const n = noms(), x = enX(), { a, b } = etat, k = etapeCourante(), S = STADES.part, P = Pt();
    const val = penteTangente(), pt = '(' + tx(a) + ', ' + tx(b) + ')';
    $('#titre-part').innerHTML = T('La dérivée partielle par rapport à ', 'The partial derivative with respect to ') + K(n.v);
    $('#formule-partielle').innerHTML = K(n.d + '(a, b) = \\lim_{h \\to 0} ' + n.quotient, true);
    // on fixe l'autre variable : la trace est le graphe d'une fonction d'une seule variable
    let fixe = '';
    if (k >= S.plan) fixe += '<p class="indice">' + T('On fixe ', 'We fix ') + K(n.autre + ' = ' + n.fixe + ' = ' + tx(n.valFixe)) + (k >= S.courbe ? T(' : la trace ' + K(n.C) + ' est le graphe de la fonction d’une variable', ': the trace ' + K(n.C) + ' is the graph of the function of one variable') : '.') + '</p>';
    if (k >= S.courbe) {
      const gA = E.simplifier(substituer(F.a, n.autre, n.valFixe));
      fixe += K(n.g + '(' + n.v + ') = f(' + (x ? 'x,\\ ' + tx(b) : tx(a) + ',\\ y') + ') = ' + texE(gA), true);
      if (k >= S.tangente) {
        const gp = E.simplifier(E.deriver(gA, n.v));
        fixe += K(n.g + "'(" + n.v + ') = ' + texE(gp), true) + K(n.d + pt + ' = ' + n.g + "'(" + tx(n.valPoint) + ') ' + egal(val), true);
      }
    }
    $('#fixe-partielle').innerHTML = fixe;
    remplirTable($('#table-partielle'), k >= S.secante, n.d + '(a, b)', val, k >= S.limite);
    // la règle de calcul
    const res = $('#resultat-partielle');
    res.hidden = k < S.tangente;
    if (!res.hidden) res.innerHTML = '<span class="indice">' + T('En pratique, on considère ' + K(n.autre) + ' comme une constante et on dérive par rapport à ' + K(n.v) + ' :', 'In practice, we treat ' + K(n.autre) + ' as a constant and differentiate with respect to ' + K(n.v) + ':') + '</span>' + K(n.d + '(x, y) = ' + texE(x ? F.ax : F.ay), true) + K(n.d + pt + ' ' + egal(val), true);
    // ce que montre l'étape
    const textes = [
      textePointP(P),
      T('Dans le plan vertical ' + K(n.autre + ' = ' + n.fixe) + ', seul ' + K(n.v) + ' varie : ' + K('f') + ' devient une fonction d’une seule variable.',
        'In the vertical plane ' + K(n.autre + ' = ' + n.fixe) + ', only ' + K(n.v) + ' varies: ' + K('f') + ' becomes a function of one variable.'),
      T('La trace ' + K(n.C) + ' est la courbe où le plan vertical coupe le graphe. ' + K(n.d + '(a, b)') + ' sera la pente de sa tangente en ' + K('P') + '.',
        'The trace ' + K(n.C) + ' is the curve where the vertical plane cuts the graph. ' + K(n.d + '(a, b)') + ' will be the slope of its tangent line at ' + K('P') + '.'),
      T('La pente de la sécante ' + K('PQ') + ' est le taux de variation moyen ' + K('\\frac{\\Delta z}{h} = ' + n.quotient) + '. Le curseur ' + K('h') + ' déplace ' + K('Q') + ' sur la trace.',
        'The slope of the secant line ' + K('PQ') + ' is the average rate of change ' + K('\\frac{\\Delta z}{h} = ' + n.quotient) + '. The slider ' + K('h') + ' moves ' + K('Q') + ' along the trace.'),
      T('Quand ' + K('h \\to 0') + ', ' + K('Q') + ' glisse vers ' + K('P') + ' sur la trace et les pentes des sécantes tendent vers ' + K(n.d + '(a, b)') + ' ; les sécantes parcourues restent, pâles.',
        'As ' + K('h \\to 0') + ', ' + K('Q') + ' slides toward ' + K('P') + ' along the trace and the slopes of the secant lines approach ' + K(n.d + '(a, b)') + '; the secant lines already drawn remain, pale.'),
      T(K(n.d + '(a, b)') + ' est la pente de la tangente ' + K(n.T) + ' à la trace ' + K(n.C) + ' en ' + K('P') + ' : le taux de variation de ' + K('f') + ' quand ' + K(n.v) + ' varie et que ' + K(n.autre) + ' reste égal à ' + K(n.fixe) + '. Dans le triangle, une course de 1 donne une montée de ' + K(n.d + '(a, b)') + '.',
        K(n.d + '(a, b)') + ' is the slope of the tangent line ' + K(n.T) + ' to the trace ' + K(n.C) + ' at ' + K('P') + ': the rate of change of ' + K('f') + ' when ' + K(n.v) + ' varies and ' + K(n.autre) + ' stays equal to ' + K(n.fixe) + '. In the triangle, a run of 1 gives a rise of ' + K(n.d + '(a, b)') + '.'),
    ];
    $('#indice-partielle').innerHTML = textes[k - 1];
  }
  function majPlan() {
    const { a, b } = etat, P = Pt(), k = etapeCourante();
    const fx = F.fx(a, b), fy = F.fy(a, b), pt = '(' + tx(a) + ', ' + tx(b) + ')';
    let der = K('f' + pt + ' = ' + tx(P[2]), true);
    if (k >= 2) der += K('f_x(x, y) = ' + texE(F.ax) + ',\\qquad f_x' + pt + ' = ' + tx(fx), true);
    if (k >= 3) der += K('f_y(x, y) = ' + texE(F.ay) + ',\\qquad f_y' + pt + ' = ' + tx(fy), true);
    $('#formule-derivees').innerHTML = der;
    const res = $('#resultat-plan');
    res.hidden = k < 4;
    if (k >= 4) {
      const eq = 'z - ' + (P[2] < 0 ? '(' + tx(P[2]) + ')' : tx(P[2])) + ' = ' + tx(fx) + facteur('x', a, 1) + ' + ' + tx(fy) + facteur('y', b, 1);
      res.innerHTML = '<span class="indice">' + K('T_1') + T(' et ', ' and ') + K('T_2') + T(' ont pour vecteurs directeurs', ' have direction vectors') + '</span>' +
        K('\\vec{v}_1 = \\langle 1, 0, f_x(a, b) \\rangle = \\langle 1,\\ 0,\\ ' + tx(fx) + ' \\rangle', true) +
        K('\\vec{v}_2 = \\langle 0, 1, f_y(a, b) \\rangle = \\langle 0,\\ 1,\\ ' + tx(fy) + ' \\rangle', true) +
        '<span class="indice">' + T('Un vecteur normal au plan qui les contient :', 'A normal vector to the plane that contains them:') + '</span>' +
        K('\\vec{n} = \\vec{v}_1 \\times \\vec{v}_2 = \\langle ' + tx(-fx) + ',\\ ' + tx(-fy) + ',\\ 1 \\rangle', true) +
        '<span class="indice">' + T('Le plan tangent en ' + K('P') + ' :', 'The tangent plane at ' + K('P') + ':') + '</span>' + K('z = ' + texAffine([[fx, 'x'], [fy, 'y']], P[2] - fx * a - fy * b), true) +
        '<p class="indice">' + T('car ', 'since ') + K(eq.replace(/ \+ -/g, ' - ')) + T('. C’est aussi la linéarisation ' + K('L(x, y)') + ' de ' + K('f') + ' en ', '. It is also the linearization ' + K('L(x, y)') + ' of ' + K('f') + ' at ') + K(pt) + '.</p>';
    }
    if (etat.quad && k >= 4) {
      const fxx = F.fxx(a, b), fxy = F.fxy(a, b), fyy = F.fyy(a, b);
      const termes = [[fx, facteur('x', a, 1)], [fy, facteur('y', b, 1)], [fxx / 2, facteur('x', a, 2)], [fxy, facteur('x', a, 1) + facteur('y', b, 1)], [fyy / 2, facteur('y', b, 2)]];
      const reste = texAffine(termes, 0);
      const debut = Math.abs(P[2]) > 1e-12 ? tx(P[2]) : '';
      const corps = reste === '0' ? (debut || '0') : debut ? debut + (reste.startsWith('-') ? ' - ' + reste.slice(1) : ' + ' + reste) : reste;
      $('#formule-taylor').innerHTML = '<span class="indice">' + T('Taylor d’ordre 2 (en violet) :', 'Second-order Taylor (in purple):') + '</span>' + K('Q(x, y) = ' + corps, true);
    } else $('#formule-taylor').innerHTML = '';
    const textes = [
      textePointP(P),
      T('Dans le plan ' + K('y = b') + ', la trace ' + K('C_1') + ' a une tangente ' + K('T_1') + ' de pente ' + K('f_x(a, b)') + ' (onglet 1).',
        'In the plane ' + K('y = b') + ', the trace ' + K('C_1') + ' has a tangent line ' + K('T_1') + ' with slope ' + K('f_x(a, b)') + ' (tab 1).'),
      T('Dans le plan ' + K('x = a') + ', la trace ' + K('C_2') + ' a une tangente ' + K('T_2') + ' de pente ' + K('f_y(a, b)') + '.',
        'In the plane ' + K('x = a') + ', the trace ' + K('C_2') + ' has a tangent line ' + K('T_2') + ' with slope ' + K('f_y(a, b)') + '.'),
      T('Le plan tangent est le plan qui contient les deux tangentes ' + K('T_1') + ' et ' + K('T_2') + '.',
        'The tangent plane is the plane that contains both tangent lines ' + K('T_1') + ' and ' + K('T_2') + '.'),
      T('Le zoom rapproche la fenêtre de ' + K('P') + ' : le graphe devient presque plan et se confond avec son plan tangent. Près de ' + K('(a, b)') + ', ' + K('f(x, y) \\approx L(x, y)') + '.',
        'The zoom brings the window closer to ' + K('P') + ': the graph becomes almost flat and merges with its tangent plane. Near ' + K('(a, b)') + ', ' + K('f(x, y) \\approx L(x, y)') + '.'),
    ];
    $('#indice-plan').innerHTML = textes[k - 1];
  }
  function majPanneauDir() {
    const { a, b, theta } = etat;
    const fx = F.fx(a, b), fy = F.fy(a, b), ng = Math.hypot(fx, fy);
    const u = [Math.cos(theta), Math.sin(theta)], Du = fx * u[0] + fy * u[1];
    // la définition : la limite des pentes des sécantes
    $('#formule-limite').innerHTML = K('D_{\\vec{u}} f(a, b) = \\lim_{h \\to 0} \\frac{f(a + h\\cos\\theta,\\ b + h\\sin\\theta) - f(a, b)}{h}', true);
    // les pentes des sécantes parcourues (vue 3D, étapes 5 à 7)
    remplirTable($('#table-secantes'), etat.vueDir === '3d' && etapeCourante() >= STADES.dir.secante, 'D_{\\vec{u}} f(a, b)', Du, true);
    // le gradient et le produit scalaire
    $('#formule-gradient').innerHTML = K('\\nabla f(x, y) = \\left\\langle ' + texE(F.ax) + ',\\ ' + texE(F.ay) + ' \\right\\rangle', true) + K('\\nabla f(' + tx(a) + ', ' + tx(b) + ') = \\left\\langle ' + tx(fx) + ',\\ ' + tx(fy) + ' \\right\\rangle,\\quad \\|\\nabla f\\| = ' + txa(ng), true);
    const par = (t) => (/^-/.test(t) ? '\\left(' + t + '\\right)' : t);
    $('#resultat-dir').innerHTML = K('\\vec{u} = \\langle \\cos\\theta, \\sin\\theta \\rangle = \\left\\langle ' + tx(u[0]) + ',\\ ' + tx(u[1]) + ' \\right\\rangle', true) + K('D_{\\vec{u}} f = \\nabla f \\cdot \\vec{u} = ' + tx(fx) + '\\cdot' + par(tx(u[0])) + ' + ' + par(tx(fy)) + '\\cdot' + par(tx(u[1])) + ' = ' + txa(Du), true);
    let tg = Math.atan2(fy, fx); if (tg < 0) tg += TAU;
    let alpha = Math.abs(tg - theta) % TAU; if (alpha > PI) alpha = TAU - alpha;
    $('#indice-dir').innerHTML = ng > 1e-12
      ? K('D_{\\vec{u}} f = \\|\\nabla f\\| \\cos\\alpha') + T(', où ', ', where ') + K('\\alpha \\approx ' + dec(alpha, 3)) +
        T(' est l’angle entre ' + K('\\vec{u}') + ' et ' + K('\\nabla f') + ' : c’est la projection de ' + K('\\nabla f') + ' sur la direction de ' + K('\\vec{u}') + '. Le taux de variation est maximal, égal à ',
          ' is the angle between ' + K('\\vec{u}') + ' and ' + K('\\nabla f') + ': it is the projection of ' + K('\\nabla f') + ' onto the direction of ' + K('\\vec{u}') + '. The rate of change is largest, equal to ') +
        K('\\|\\nabla f(a, b)\\| = ' + txa(ng)) + T(', dans la direction du gradient (', ', in the direction of the gradient (') + K('\\theta \\approx ' + dec(tg, 3)) +
        T('), et nul dans les directions tangentes à la courbe de niveau. Avec ' + K('\\vec{u} = \\vec{\\imath}') + ' ou ' + K('\\vec{\\jmath}') + ', on retrouve ' + K('f_x') + ' et ' + K('f_y') + '.',
          '), and zero in the directions tangent to the level curve. With ' + K('\\vec{u} = \\vec{\\imath}') + ' or ' + K('\\vec{\\jmath}') + ', we get back ' + K('f_x') + ' and ' + K('f_y') + '.')
      : T('Le gradient est nul : ' + K('(a, b)') + ' est un point critique, et ' + K('D_{\\vec{u}} f = 0') + ' dans toutes les directions.',
          'The gradient is zero: ' + K('(a, b)') + ' is a critical point, and ' + K('D_{\\vec{u}} f = 0') + ' in every direction.');
  }
  function majPanneauGrad() {
    const { a, b } = etat;
    const fx = F.fx(a, b), fy = F.fy(a, b), m = Math.hypot(fx, fy), c = F.f(a, b);
    $('#formule-champ').innerHTML = K('\\nabla f(x, y) = \\left\\langle ' + texE(F.ax) + ',\\ ' + texE(F.ay) + ' \\right\\rangle', true);
    $('#resultat-champ').innerHTML = K('\\nabla f(' + tx(a) + ', ' + tx(b) + ') = \\left\\langle ' + tx(fx) + ',\\ ' + tx(fy) + ' \\right\\rangle', true) + K('\\|\\nabla f(' + tx(a) + ', ' + tx(b) + ')\\| = ' + txa(m), true);
    const longueur = etat.longueur === 'egale'
      ? T('Les flèches du champ ont toutes la même longueur : elles ne montrent que la direction de ', 'The arrows of the field all have the same length: they only show the direction of ') + K('\\nabla f') + '.'
      : T('La longueur des flèches est proportionnelle à ' + K('\\|\\nabla f\\|') + ' : elles sont longues là où le graphe est raide.', 'The length of the arrows is proportional to ' + K('\\|\\nabla f\\|') + ': they are long where the graph is steep.');
    $('#indice-champ').innerHTML = (m > 1e-12
      ? T('En ' + K('(a, b)') + ', ' + K('f') + ' augmente le plus vite dans la direction de ' + K('\\nabla f(a, b)') + ', au taux ' + K(txa(m)) + ', et le gradient est perpendiculaire à la courbe de niveau ' + K('f = ' + txb(c)) + ' (en noir). ',
          'At ' + K('(a, b)') + ', ' + K('f') + ' increases fastest in the direction of ' + K('\\nabla f(a, b)') + ', at the rate ' + K(txa(m)) + ', and the gradient is perpendicular to the level curve ' + K('f = ' + txb(c)) + ' (in black). ')
      : K('\\nabla f(a, b) = \\vec{0}') + T(' : ' + K('(a, b)') + ' est un point critique ; le plan tangent y est horizontal. ', ': ' + K('(a, b)') + ' is a critical point; the tangent plane there is horizontal. ')) + longueur +
      (etat.particules ? T(' Les particules suivent le champ (leur vitesse est proportionnelle à ' + K('\\nabla f') + ') : elles traversent les courbes de niveau à angle droit, montent vers les grandes valeurs de ' + K('f') + ' et ralentissent là où le graphe est plat.',
        ' The particles follow the field (their velocity is proportional to ' + K('\\nabla f') + '): they cross the level curves at right angles, climb toward the large values of ' + K('f') + ' and slow down where the graph is flat.') : '');
  }

  // ===========================================================================
  //  Mises à jour, commandes, exemples
  // ===========================================================================
  function definirPoint(a, b) {
    arreterH();
    etat.a = a; etat.b = b; etat.trainee = [];
    $('#champ-a').value = texteNombre(a); $('#champ-b').value = texteNombre(b);
    if (curA) curA.definir(a, true);
    if (curB) curB.definir(b, true);
    if (etat.zoom < 0.999) majTout(); else majLeger();
  }
  const texteNombre = (v) => { const e = E.exacte(v, { pi: false }); return e && !/sqrt/.test(e.tex) ? e.tex.replace(/\\tfrac\{(\d+)\}\{(\d+)\}/, '$1/$2') : fmt(v, 4).replace(',', '.').replace('−', '-'); };
  // sans refaire le maillage de la surface (le point a bougé)
  function majLeger() {
    R.retirerLignes('sc'); R.retirerSurfaces('sc'); R.retirerFleches('sc'); R.definirPlans([]);
    R.styleSurface.voile = null;
    if (etat.mode === 'part') { sceneSecantes(); majPanneauPart(); }
    else if (etat.mode === 'plan') { scenePlan(); majPlan(); }
    else if (etat.mode === 'dir') { sceneSecantes(); majPanneauDir(); if (etat.vueDir === 'carte') gB.redessiner(); }
    else { sceneGrad(); majPanneauGrad(); }
  }
  function majTout() {
    if (!F) return;
    appliquerDisposition();
    R.retirerLignes('sc'); R.retirerSurfaces('sc'); R.retirerFleches('sc'); R.retirerLignes('gr'); R.retirerFleches('gr'); R.definirPlans([]); R.definirPoints([]);
    sceneSurface();
    if (etat.mode === 'grad') sceneChamp();
    majLeger();
    majParticules();
  }
  function appliquerDisposition() {
    // une seule image : la 3D ; onglet 3 : la 3D ou la carte des courbes de niveau
    const carte = etat.mode === 'dir' && etat.vueDir === 'carte';
    $('#c3d').hidden = carte;
    $('#vB').hidden = !carte;
    // onglet 3 : le bouton 3D de la vue 3D est celui de la vue choisie
    $('.vues-rapides [data-vue="3d"]').setAttribute('aria-pressed', etat.mode === 'dir' ? 'true' : 'false');
    document.querySelectorAll('[data-pour]').forEach((c) => { c.hidden = !c.dataset.pour.split(' ').includes(etat.mode); });
  }
  let curseurs = [], segVue = null, curA = null, curB = null, curZoom = null;
  function construireCommande() {
    curseurs.forEach((c) => c.arreter());
    arreterH(); arreterApparitions();
    curseurs = []; segVue = null; segVueDir = null; segVar = null; curseurH = null; btnH = null; navEtapes = null; curA = null; curB = null; curZoom = null;
    const box = $('#commande');
    box.innerHTML = '';
    const W0 = etat.fen0;
    W = fenetre();
    // les curseurs a et b (onglets 1 et 2)
    const curseurPoint = (nom) => {
      const I = nom === 'a' ? W0.x : W0.y;
      return Cadre.curseur({
        nom, couleur: nom === 'a' ? COUL.x : COUL.y, min: I[0], max: I[1], valeur: etat[nom], format: (v) => K(txb(v)), arrondir: (v) => Math.round(v * 20) / 20, titreBalayer: T('Faire varier ', 'Vary ') + nom,
        changer: (v) => { arreterH(); etat[nom] = v; etat.trainee = []; $('#champ-' + nom).value = texteNombre(v); if (etat.zoom < 0.999) majTout(); else majLeger(); }, parent: box,
      });
    };
    if (etat.mode === 'part') {
      const segX = el('div', { class: 'segment', role: 'group', 'aria-label': T('La variable', 'The variable') }, box,
        '<button type="button" data-valeur="x" title="' + T('Par rapport à x : on fixe y = b (touche X)', 'With respect to x: we fix y = b (key X)') + '">' + K('f_x') + '</button><button type="button" data-valeur="y" title="' + T('Par rapport à y : on fixe x = a (touche Y)', 'With respect to y: we fix x = a (key Y)') + '">' + K('f_y') + '</button>');
      segVar = Cadre.segments(segX, changerVar);
      segVar.choisir(etat.var, true);
      curA = curseurPoint('a'); curB = curseurPoint('b');
      curseurs.push(curA, curB);
      construireH(box);
      construireNav(box);
    } else if (etat.mode === 'plan') {
      curA = curseurPoint('a'); curB = curseurPoint('b');
      curZoom = Cadre.curseur({
        nom: '\\text{zoom}', couleur: '#0E8954', min: 0, max: 1, valeur: Math.log(etat.zoom) / Math.log(1 / 40), duree: 4500,
        format: (s) => '×&nbsp;' + fmt(Math.pow(40, s), Math.pow(40, s) < 10 ? 1 : 0), titreBalayer: T('Zoom sur P : la surface devient presque plane', 'Zoom on P: the surface becomes almost flat'),
        changer: (s) => { etat.zoom = Math.pow(1 / 40, s); majTout(); }, parent: box,
      });
      curseurs.push(curA, curB, curZoom);
      construireNav(box);
    } else if (etat.mode === 'dir') {
      curseurs.push(Cadre.curseur({ nom: '\\theta', couleur: COUL.u, min: 0, max: TAU, valeur: etat.theta, boucle: true, duree: 9000, format: (v) => K(txb(v)), arrondir: aimanterAngle, titreBalayer: T('Faire tourner la direction u', 'Rotate the direction u'), changer: (v) => { etat.theta = v; etat.trainee = []; majLeger(); }, parent: box }));
      construireH(box);
      construireNav(box);
    } else {
      // le champ de gradients : densité des flèches, écart entre les courbes de niveau, longueur, point de vue
      ZF = etendueZ(W); pasCourbes = pasNiveaux();
      curseurs.push(Cadre.curseur({ nom: T('\\text{opacité}', '\\text{opacity}'), couleur: '#2F8F64', min: 0, max: 1, valeur: etat.opacite, balayer: false, arrondir: (v) => Math.round(v * 20) / 20, format: (v) => Math.round(v * 100) + T('&nbsp;%', '%'), etiquette: T('Opacité du graphe de f', 'Opacity of the graph of f'), changer: (v) => { etat.opacite = v; styleSurfaceGrad(); R.demander(); }, parent: box }));
      curseurs.push(Cadre.curseur({ nom: T('\\text{flèches}', '\\text{arrows}'), couleur: COUL.champ, min: 5, max: 31, valeur: etat.nFleches, balayer: false, arrondir: (v) => Math.round(v), format: (v) => K(Math.round(v) + ' \\times ' + Math.round(v)), etiquette: T('Nombre de flèches par côté', 'Number of arrows per side'), changer: (v) => { v = Math.round(v); if (v !== etat.nFleches) { etat.nFleches = v; majChamp(); } }, parent: box }));
      const pasL = pasNiveauxPossibles();
      let i0 = 0;
      pasL.forEach((p, i) => { if (Math.abs(p - pasCourbes) < Math.abs(pasL[i0] - pasCourbes)) i0 = i; });
      curseurs.push(Cadre.curseur({ nom: '\\Delta c', couleur: COUL.niveau, min: 0, max: Math.max(1, pasL.length - 1), valeur: i0, balayer: false, arrondir: (v) => Math.round(v), format: (v) => K(dec(pasL[Math.round(v)], 4)), etiquette: T('Écart entre deux courbes de niveau', 'Spacing between two level curves'), changer: (v) => { const d = pasL[Math.round(v)]; if (d !== pasCourbes) { etat.dc = d; majChamp(); } }, parent: box }));
      const segL = el('div', { class: 'segment', role: 'group', 'aria-label': T('Longueur des flèches', 'Length of the arrows') }, box,
        '<button type="button" data-valeur="prop" title="' + T('La longueur des flèches est proportionnelle à ‖∇f‖', 'The length of the arrows is proportional to ‖∇f‖') + '">' + T('Longueur', 'Length') + ' ∝ ‖∇f‖</button>' +
        '<button type="button" data-valeur="egale" title="' + T('Toutes les flèches ont la même longueur : seulement la direction de ∇f', 'All the arrows have the same length: only the direction of ∇f') + '">' + T('Même longueur', 'Same length') + '</button>');
      Cadre.segments(segL, (v) => { etat.longueur = v; majChamp(); }).choisir(etat.longueur, true);
      const segV = el('div', { class: 'segment', role: 'group', 'aria-label': T('Point de vue', 'Viewpoint') }, box,
        '<button type="button" data-valeur="3d" title="' + T('Le graphe de f en 3D au-dessus du plan xy', 'The graph of f in 3D above the xy-plane') + '">3D</button>' +
        '<button type="button" data-valeur="2d" title="' + T('Vue de dessus : le plan xy ; le graphe s’aplatit en carte de couleurs (touche Espace)', 'Top view: the xy-plane; the graph flattens into a colour map (Space key)') + '">' + T('Vue de dessus (2D)', 'Top view (2D)') + '</button>');
      segVue = Cadre.segments(segV, (v) => vue.regarder(v === '2d' ? 'xy' : '3d', zPlan));
      segVue.choisir(etat.aplat > 0.5 ? '2d' : '3d', true);
    }
    majCommandeEtapes();
  }
  // h : la distance horizontale de P à Q ; ▶ fait tendre Q vers P
  function construireH(box) {
    const S = STADES[etat.mode], [lo, hi] = bornesH(), hM = hMax();
    if (etat.h === null) etat.h = etapeCourante() >= S.tangente ? 0 : hDepart();
    etat.h = clamp(etat.h, lo, hi);
    curseurH = Cadre.curseur({
      nom: 'h', couleur: COUL.Du, min: lo, max: hi, valeur: etat.h, balayer: false, format: (v) => K(dec(v, 2)), arrondir: (v) => (Math.abs(v) < 0.01 * hM ? 0 : v), etiquette: T('Distance horizontale de P à Q', 'Horizontal distance from P to Q'),
      changer: (v) => { arreterH(); etat.h = v; if (etapeCourante() === S.tangente && Math.abs(v) > 1e-9) { etat.etapes[etat.mode] = S.limite; majCommandeEtapes(); } majLeger(); }, parent: box,
    });
    btnH = el('button', { type: 'button', class: 'btn petit balayer', title: T('Faire tendre Q vers P : h → 0 (touche Espace)', 'Make Q approach P: h → 0 (Space key)') }, null, '▶');
    curseurH.el.lastChild.replaceWith(btnH);
    btnH.addEventListener('click', animerH);
    curseurs.push(curseurH);
  }
  // les étapes de la construction en 3D
  function construireNav(box) {
    navEtapes = el('div', { class: 'etapes', role: 'group', 'aria-label': T('Étapes de la construction en 3D', 'Steps of the 3D construction') }, box,
      '<span class="etapes-nom">' + T('Étape', 'Step') + '</span><button type="button" class="btn petit" data-pas="0" title="' + T('Recommencer à l’étape 1 (touche Début)', 'Back to step 1 (Home key)') + '">⏮</button>' +
      '<button type="button" class="btn petit" data-pas="-1" title="' + T('Étape précédente (flèche gauche)', 'Previous step (left arrow)') + '">◀</button><span class="etape-num"></span>' +
      '<button type="button" class="btn petit primaire" data-pas="1" title="' + T('Étape suivante (flèche droite)', 'Next step (right arrow)') + '">▶</button>');
    navEtapes.addEventListener('click', (e) => { const bt = e.target.closest('[data-pas]'); if (!bt) return; const p = +bt.dataset.pas; allerEtape(p === 0 ? 1 : etapeCourante() + p); });
  }
  const EXEMPLES = {
    part: [
      { titre: 'Section 4.1', items: [
        { id: 'q1', tex: '4 - x^2 - 2y^2,\\ (1, 1)', f: '4 - x^2 - 2y^2', a: 1, b: 1, fen: [-2, 2, -2, 2], titre: { fr: 'La figure du cours : f_x(1, 1) = −2 et f_y(1, 1) = −4 sont les pentes des tangentes aux traces C₁ et C₂', en: 'The figure from the course: f_x(1, 1) = −2 and f_y(1, 1) = −4 are the slopes of the tangent lines to the traces C₁ and C₂' } },
        { id: 'q2', tex: 'x^3 + x^2y^3 - 2y^2,\\ (2, 1)', f: 'x^3 + x^2 y^3 - 2y^2', a: 2, b: 1, fen: [1, 3, 0, 2], titre: { fr: 'Exemple 1 : f_x(2, 1) = 16 et f_y(2, 1) = 8', en: 'Example 1: f_x(2, 1) = 16 and f_y(2, 1) = 8' } },
        { id: 'q3', tex: '\\sin\\left(\\tfrac{x}{1 + y}\\right),\\ (1, 0)', f: 'sin(x/(1 + y))', a: 1, b: 0, fen: [-1, 3, -0.5, 1.5], titre: { fr: 'Une composée : f_x(1, 0) = cos 1 et f_y(1, 0) = −cos 1', en: 'A composite function: f_x(1, 0) = cos 1 and f_y(1, 0) = −cos 1' } },
        { id: 'q4', tex: '2x^2 + y^2,\\ (1, 1)', f: '2x^2 + y^2', a: 1, b: 1, fen: [-2, 2, -2, 2], titre: { fr: 'Le paraboloïde de l’exemple 1 de la section 4.2 : f_x(1, 1) = 4 et f_y(1, 1) = 2', en: 'The paraboloid of Example 1 in Section 4.2: f_x(1, 1) = 4 and f_y(1, 1) = 2' } },
      ] },
    ],
    plan: [
      { titre: { fr: 'Sections 4.1 et 4.2', en: 'Sections 4.1 and 4.2' }, items: [
        { id: 'p1', tex: 'z = 2x^2 + y^2,\\ (1, 1)', f: '2x^2 + y^2', a: 1, b: 1, fen: [-2, 2, -2, 2], titre: { fr: 'Exemple 1 : le plan tangent z = 4x + 2y − 3', en: 'Example 1: the tangent plane z = 4x + 2y − 3' } },
        { id: 'p2', tex: '4 - x^2 - 2y^2,\\ (1, 1)', f: '4 - x^2 - 2y^2', a: 1, b: 1, fen: [-2, 2, -2, 2], titre: { fr: 'Les pentes des traces : f_x(1, 1) = −2, f_y(1, 1) = −4', en: 'The slopes of the traces: f_x(1, 1) = −2, f_y(1, 1) = −4' } },
        { id: 'p3', tex: 'x e^{xy},\\ (1, 0)', f: 'x e^(xy)', a: 1, b: 0, fen: [-1, 2, -1.5, 1.5], titre: { fr: 'Le plan tangent à z = x e^{xy} en (1, 0)', en: 'The tangent plane to z = x e^{xy} at (1, 0)' } },
      ] },
      { titre: { fr: 'Section 4.5 : Taylor', en: 'Section 4.5: Taylor' }, items: [
        { id: 'p4', tex: 'e^{x-y},\\ (0, 0)', f: 'e^(x - y)', a: 0, b: 0, fen: [-1, 1, -1, 1], quad: true, titre: { fr: 'Exemple 2 : les approximations d’ordre 1 et 2', en: 'Example 2: the first- and second-order approximations' } },
        { id: 'p5', tex: 'x^2 + xy,\\ (1, 2)', f: 'x^2 + x y', a: 1, b: 2, fen: [-1, 3, 0, 4], quad: true, titre: { fr: 'Exemple 1', en: 'Example 1' } },
      ] },
    ],
    dir: [
      { titre: 'Section 4.4', items: [
        { id: 'd1', tex: 'x^3 - 3xy + 4y^2,\\ \\theta = \\tfrac{\\pi}{6}', f: 'x^3 - 3xy + 4y^2', a: 1, b: 2, theta: PI / 6, fen: [-1, 3, 0, 4], titre: { fr: 'Exemple 2 : D_u f(1, 2) avec θ = π/6', en: 'Example 2: D_u f(1, 2) with θ = π/6' } },
        { id: 'd2', tex: '\\sin x + e^{xy},\\ (0, 1)', f: 'sin(x) + e^(xy)', a: 0, b: 1, theta: PI / 4, fen: [-2, 2, -1, 3], titre: { fr: 'Exemple 3 : le gradient', en: 'Example 3: the gradient' } },
        { id: 'd3', tex: 'x^2y^3 - 4y,\\ \\vec{v} = 2\\vec{\\imath} + 5\\vec{\\jmath}', f: 'x^2 y^3 - 4y', a: 2, b: -1, theta: Math.atan2(5, 2), fen: [0, 4, -3, 1], titre: { fr: 'Exemple 4 : au point (2, −1), dans la direction de v = 2i + 5j', en: 'Example 4: at the point (2, −1), in the direction of v = 2i + 5j' } },
        { id: 'd4', tex: 'x e^y,\\ P(2, 0) \\to Q(\\tfrac12, 2)', f: 'x e^y', a: 2, b: 0, theta: Math.atan2(4, -3), fen: [0, 4, -2, 2], titre: { fr: 'Exemple 7 : de P vers Q ; le taux maximal vaut √5', en: 'Example 7: from P toward Q; the maximum rate is √5' } },
      ] },
    ],
    grad: [
      { titre: { fr: 'Section 4.4 : le gradient et les courbes de niveau', en: 'Section 4.4: the gradient and the level curves' }, items: [
        { id: 'g1', tex: 'x^2 - y^2', f: 'x^2 - y^2', a: -1, b: 0.5, fen: [-2, 2, -2, 2], dc: 0.5, titre: { fr: 'La figure Desmos du cours : un point de selle ; les niveaux c = −4,5 ; −4 ; … ; 4,5', en: 'The Desmos figure from the course: a saddle point; the levels c = −4.5, −4, …, 4.5' } },
        { id: 'g2', tex: '4 - x^2 - 2y^2', f: '4 - x^2 - 2y^2', a: 1, b: 0.5, fen: [-2, 2, -2, 2], titre: { fr: 'Une colline : les gradients pointent vers le sommet', en: 'A hill: the gradients point toward the summit' } },
        { id: 'g3', tex: 'x e^y,\\ P(2, 0)', f: 'x e^y', a: 2, b: 0, fen: [0, 4, -2, 2], longueur: 'egale', titre: { fr: 'Exemple 7 : ∇f(2, 0) = i + 2j ; le taux de variation maximal vaut √5', en: 'Example 7: ∇f(2, 0) = i + 2j; the maximum rate of change is √5' } },
      ] },
      { titre: { fr: 'Section 9.1 : les champs de gradients', en: 'Section 9.1: gradient fields' }, items: [
        { id: 'g4', tex: 'x^2 y - y^3', f: 'x^2 y - y^3', a: 1, b: 1, fen: [-2, 2, -2, 2], titre: { fr: 'Un champ de gradients et les courbes de niveau de f', en: 'A gradient field and the level curves of f' } },
        { id: 'g5', tex: 'x e^{-x^2 - y^2}', f: 'x e^(-x^2 - y^2)', a: 0.4, b: 0.5, fen: [-2, 2, -2, 2], titre: { fr: 'Un maximum et un minimum : les flèches montent vers le maximum', en: 'A maximum and a minimum: the arrows climb toward the maximum' } },
        { id: 'g6', tex: '\\sin x \\cos y', f: 'sin(x) cos(y)', a: 0.5, b: 0.5, fen: [-3.2, 3.2, -3.2, 3.2], titre: { fr: 'Des collines et des creux : le champ s’annule aux points critiques', en: 'Hills and hollows: the field vanishes at the critical points' } },
      ] },
    ],
  };
  let ex = null;
  function construireExemples() {
    const box = $('#exemples'), nouveau = box.cloneNode(false);
    box.replaceWith(nouveau);
    // les titres dans la langue courante
    const groupes = EXEMPLES[etat.mode].map((g) => ({ titre: Lg(g.titre), items: g.items.map((x) => Object.assign({}, x, { titre: Lg(x.titre) })) }));
    ex = Cadre.exemples(nouveau, groupes, choisirExemple);
    ex.marquer(etat.exemple);
  }
  function choisirExemple(id) {
    let tr = null;
    for (const mode in EXEMPLES) for (const g of EXEMPLES[mode]) for (const x of g.items) if (x.id === id) tr = { mode, x };
    if (!tr) return;
    const { mode, x } = tr;
    etat.exemple = id;
    etat.f = x.f; $('#champ-f').value = x.f;
    etat.fen0 = { x: [x.fen[0], x.fen[1]], y: [x.fen[2], x.fen[3]] };
    etat.zoom = 1;
    if (x.a !== undefined) { etat.a = x.a; etat.b = x.b; }
    else { etat.a = (x.fen[0] + x.fen[1]) / 2; etat.b = (x.fen[2] + x.fen[3]) / 2; }
    $('#champ-a').value = texteNombre(etat.a); $('#champ-b').value = texteNombre(etat.b);
    if (x.theta !== undefined) etat.theta = x.theta;
    if (mode === 'plan') { etat.quad = !!x.quad; $('#case-quad').checked = etat.quad; if (etat.quad && etat.etapes.plan < 4) etat.etapes.plan = 4; }
    if (mode === 'grad') { etat.dc = x.dc || null; etat.longueur = x.longueur || 'prop'; }
    arreterH(); etat.h = null; etat.trainee = [];
    compiler();
    if (etat.mode !== mode) { etat.mode = mode; ongl.choisir(mode, true); vue.opts.distance = DISTANCES[mode]; }
    vue.vueDefaut = VUES[mode];
    construireExemples();
    construireCommande();
    majTout();
    vue.recadrer();
  }
  const VUES = { part: { theta: -PI / 2 + 0.5, phi: 0.36 }, plan: { theta: -2.2, phi: 0.45 }, dir: { theta: -2.2, phi: 0.45 }, grad: { theta: -2.05, phi: 0.78 } };
  const DISTANCES = { part: 4.9, plan: 4.7, dir: 4.9, grad: 4.1 };
  function changerMode(m) {
    if (etat.mode === m) return;
    arreterH(); arreterApparitions();
    etat.mode = m;
    etat.h = null; etat.trainee = [];
    vue.vueDefaut = VUES[m];
    vue.opts.distance = DISTANCES[m];
    ongl.choisir(m, true);
    if (m !== 'plan') etat.zoom = 1;
    construireExemples();
    construireCommande();
    majTout();
    vue.recadrer();   // le point de vue de l'onglet (onglets 1 et 3 : de face au plan vertical)
  }

  // ===========================================================================
  //  La langue de l'interface. Les textes fixes de la page portent data-i18n
  //  (contenu), data-i18n-title (bulle) ou data-i18n-aria (aria-label) : le
  //  français est lu dans la page au démarrage, l'anglais est ici. Le bouton
  //  EN/FR de l'en-tête change de langue sans recharger (l'adresse garde lang).
  // ===========================================================================
  const TRAD = {
    fr: {},
    en: {
      "titrePage": "Tangent plane and gradient — UQTR",
      "titre": "Tangent plane and gradient",
      "sousTitre": "Partial derivatives and the tangent plane built step by step, Taylor approximations, directional derivative, gradient and gradient field (Sections 4.1 to 4.5 and 9.1).",
      "btnAide": "?&nbsp;Help",
      "title:btnAide": "Help",
      "btnPanneau": "Panel",
      "title:btnPanneau": "Show or hide the panel (key P)",
      "pleinEcran": "&nbsp;Full screen",
      "title:pleinEcran": "Full screen",
      "aria:zone": "Views",
      "aria:onglets": "What we study",
      "title:ongletPart": "Partial derivatives, built step by step: trace, secant lines, limit, tangent line (key 1)",
      "title:ongletPlan": "The tangent plane, built from the tangent lines T₁ and T₂ (key 2)",
      "title:ongletDir": "Directional derivative and gradient (key 3)",
      "title:ongletGrad": "The gradient field and the level curves, in 3D or seen from above (key 4)",
      "nomPart": "Partial derivatives",
      "courtPart": "Partials",
      "nomPlan": "Tangent plane",
      "courtPlan": "Plane",
      "nomDir": "Directional derivative",
      "courtDir": "Direction",
      "nomGrad": "Gradient field",
      "courtGrad": "Field",
      "aria:canvas": "The graph of f in three dimensions",
      "aria:pointsDeVue": "Viewpoints",
      "title:vue3d": "Perspective view",
      "title:vueXY": "Top view",
      "title:vueXZ": "Side view, facing the xz-plane (the plane y = b)",
      "title:vueYZ": "Side view, facing the yz-plane (the plane x = a)",
      "title:basculeCarte": "The 2D view in the xy-plane: the level curves, u and ∇f (key V)",
      "aria:vueB": "View",
      "title:basculeConstruction": "The 3D construction, step by step (key V)",
      "aria:vue2d": "2D view",
      "recadrer": "Reset",
      "title:recadrer": "Back to the initial view (key F)",
      "caseQuad": "2nd order",
      "title:caseQuad": "The second-order Taylor approximation at (a, b), with the tangent plane",
      "caseGraphe": "Graph of f",
      "title:caseGraphe": "The graph of f (flattened into a colour map in the top view)",
      "caseNiveaux": "Level curves",
      "title:caseNiveaux": "The level curves f = c in the xy-plane (and on the graph)",
      "caseChamp": "Gradient field",
      "title:caseChamp": "The arrows of the gradient field in the xy-plane",
      "caseParticules": "Particles",
      "title:caseParticules": "Particles that follow the gradient field: they climb toward the large values of f (key E)",
      "caseGradP": "∇f at (a, b)",
      "title:caseGradP": "The vector ∇f(a, b) and the level curve through (a, b)",
      "caseMaillage": "Mesh",
      "title:caseMaillage": "The mesh curves on the surface",
      "caseRotation": "Rotate",
      "title:caseRotation": "Automatic rotation (key R)",
      "laFonction": "The function",
      "aidePart": "The <b>Step</b> buttons (or the arrow keys) show the construction step by step; at step 5, <b>▶</b> makes <span class=\"m\">Q</span> approach <span class=\"m\">P</span>. The choice <span class=\"m\">f_x</span> | <span class=\"m\">f_y</span> (keys <kbd>X</kbd> and <kbd>Y</kbd>) changes the variable; the sliders <span class=\"m\">a</span> and <span class=\"m\">b</span> move the point and the vertical plane.",
      "titrePlan": "The tangent plane at <span class=\"m\">P</span>",
      "aidePlan": "The <b>Step</b> buttons (or the arrow keys) build the tangent plane: the traces and their tangent lines, then the plane that contains both tangent lines. At step 5, the zoom on <span class=\"m\">P</span> shows the linear approximation.",
      "titreDir": "The directional derivative",
      "aideDir": "In 3D, the <b>Step</b> buttons (or the arrow keys) show the construction step by step; at step 6, <b>▶</b> makes <span class=\"m\">Q</span> approach <span class=\"m\">P</span>. The <b>2D (xy)</b> button, at the top right of the picture (or the <kbd>V</kbd> key), shows the level curves with <span class=\"m\">\\nabla f</span> and <span class=\"m\">\\vec{u}</span>; drag the tip of <span class=\"m\">\\vec{u}</span> to choose any direction, and the <b>3D</b> button brings back the construction.",
      "titreGrad": "The gradient field",
      "legChamp": "field <span class=\"m\">\\nabla f(x, y)</span>",
      "legNiveaux": "level curves <span class=\"m\">f = c</span>",
      "legNiveau0": "<span class=\"m\">f = 0</span>: the graph crosses the <span class=\"m\">xy</span>-plane",
      "legParticules": "particles (<b>Particles</b> box): they follow <span class=\"m\">\\nabla f</span>",
      "legGraphe": "graph: low → high",
      "aideGrad": "The <b>opacity</b> slider sets the transparency of the graph: what is behind it is veiled, what is in front stays sharp (at 100%, it hides everything below it). Raise the camera above the graph (or click <b>Top view</b>): the graph flattens onto the <span class=\"m\">xy</span>-plane and its colour gives the height. The point <span class=\"m\">(a, b)</span> can be dragged in the plane.",
      "exemples": "Examples",
      "pied": "Tangent plane and gradient · UQTR · P.-O. Parisé · 2026",
      "fermer": "Close",
      "aide": "\n    <h2>Tangent plane and gradient</h2>\n    <ul>\n      <li><b>Partial derivatives:</b> the step-by-step construction (<b>Step</b> buttons, arrow keys or a presentation remote) of <span class=\"m\">f_x(a, b)</span> or <span class=\"m\">f_y(a, b)</span> (keys <kbd>X</kbd> and <kbd>Y</kbd>): the point <span class=\"m\">P(a, b, f(a, b))</span>; we fix <span class=\"m\">y = b</span>: the vertical plane <span class=\"m\">y = b</span>; the trace <span class=\"m\">C_1</span>, the graph of <span class=\"m\">g(x) = f(x, b)</span>; a point <span class=\"m\">Q(a + h, b, f(a + h, b))</span> and the secant line <span class=\"m\">PQ</span>, with slope <span class=\"m\">\\Delta z / h</span>; <span class=\"m\">Q \\to P</span> as <span class=\"m\">h \\to 0</span> (<b>▶</b> button or <kbd>Space</kbd>: the secant lines already drawn remain, pale); the tangent line <span class=\"m\">T_1</span>, with slope <span class=\"m\">f_x(a, b) = g'(a)</span>. The sliders <span class=\"m\">a</span> and <span class=\"m\">b</span> move the point and the vertical plane.</li>\n      <li><b>Tangent plane:</b> the trace <span class=\"m\">C_1</span> (plane <span class=\"m\">y = b</span>) and its tangent line <span class=\"m\">T_1</span>, with slope <span class=\"m\">f_x(a, b)</span>; the trace <span class=\"m\">C_2</span> (plane <span class=\"m\">x = a</span>) and its tangent line <span class=\"m\">T_2</span>, with slope <span class=\"m\">f_y(a, b)</span>; the tangent plane, the plane that contains <span class=\"m\">T_1</span> and <span class=\"m\">T_2</span> (direction vectors <span class=\"m\">\\langle 1, 0, f_x \\rangle</span> and <span class=\"m\">\\langle 0, 1, f_y \\rangle</span>); finally the zoom on <span class=\"m\">P</span>: the graph merges with its tangent plane. <b>2nd order</b> adds the second-order Taylor approximation.</li>\n      <li><b>Directional derivative:</b> two views. In <b>3D</b>, the same construction in the direction of <span class=\"m\">\\vec{u} = (\\cos\\theta, \\sin\\theta)</span>: the vertical plane through <span class=\"m\">P</span> in this direction, the curve <span class=\"m\">C</span>, a point <span class=\"m\">Q</span> and the secant line <span class=\"m\">PQ</span>, <span class=\"m\">Q \\to P</span>, then the tangent line, with slope <span class=\"m\">D_{\\vec{u}} f(a, b)</span>. The <b>2D (xy)</b> button, at the top right of the picture (or the <kbd>V</kbd> key), shows the <span class=\"m\">xy</span>-plane: the level curves, <span class=\"m\">\\nabla f</span>, perpendicular to the level curve through <span class=\"m\">(a, b)</span>, and <span class=\"m\">\\vec{u}</span> (drag its tip to change the direction); the <b>3D</b> button brings back the construction.</li>\n      <li><b>Gradient field:</b> the graph of <span class=\"m\">f</span> (its opacity is set with the slider: what is behind it is veiled) above the <span class=\"m\">xy</span>-plane, where the level curves <span class=\"m\">f = c</span> (spacing <span class=\"m\">\\Delta c</span>) and the arrows of the field <span class=\"m\">\\nabla f(x, y)</span> are drawn (the slider sets their number; their length is proportional to <span class=\"m\">\\|\\nabla f\\|</span> or the same for all). The arrows are perpendicular to the level curves and point where <span class=\"m\">f</span> increases fastest. The <b>Particles</b> box (key <kbd>E</kbd>) releases particles that follow the field, like the flow of the vector fields of Chapter 9: their velocity is proportional to <span class=\"m\">\\nabla f</span>; they cross the level curves at right angles and climb toward the large values of <span class=\"m\">f</span>. When the camera rises above the graph (or with <b>Top view</b>), the graph flattens into a colour map: the same picture goes from 3D to 2D. The point <span class=\"m\">(a, b)</span> can be dragged in the plane.</li>\n      <li>A click on the surface moves <span class=\"m\">(a, b)</span>. <b>Keyboard:</b> <kbd>1</kbd>–<kbd>4</kbd> the tab, <kbd>←</kbd> <kbd>→</kbd> the steps (tabs 1 to 3), <kbd>Space</kbd> animate (<span class=\"m\">h \\to 0</span>, the zoom on <span class=\"m\">P</span>, or the top view of tab 4), <kbd>X</kbd> <kbd>Y</kbd> the variable (tab 1), <kbd>V</kbd> 3D or 2D (tab 3), <kbd>E</kbd> particles (tab 4), <kbd>F</kbd> reset the view, <kbd>R</kbd> rotation, <kbd>P</kbd> panel.</li>\n    </ul>\n    ",
    },
  };
  function lireFrancais() {
    document.querySelectorAll('[data-i18n]').forEach((e) => { TRAD.fr[e.dataset.i18n] = e.innerHTML; });
    document.querySelectorAll('[data-i18n-title]').forEach((e) => { TRAD.fr['title:' + e.dataset.i18nTitle] = e.title; });
    document.querySelectorAll('[data-i18n-aria]').forEach((e) => { TRAD.fr['aria:' + e.dataset.i18nAria] = e.getAttribute('aria-label'); });
    TRAD.fr.titrePage = document.title;
  }
  function appliquerLangue() {
    const d = Object.assign({}, TRAD.fr, LANG === 'en' ? TRAD.en : {});
    document.documentElement.lang = LANG;
    document.querySelectorAll('[data-i18n]').forEach((e) => { const v = d[e.dataset.i18n]; if (v !== undefined) e.innerHTML = v; });
    document.querySelectorAll('[data-i18n-title]').forEach((e) => { const v = d['title:' + e.dataset.i18nTitle]; if (v !== undefined) e.title = v; });
    document.querySelectorAll('[data-i18n-aria]').forEach((e) => { const v = d['aria:' + e.dataset.i18nAria]; if (v !== undefined) e.setAttribute('aria-label', v); });
    document.title = d.titrePage;
    const b = $('#btn-langue');
    if (b) { b.textContent = LANG === 'en' ? 'FR' : 'EN'; b.title = LANG === 'en' ? 'Version française' : 'English version'; b.lang = LANG === 'en' ? 'fr' : 'en'; }
    Cadre.rendreMaths(document);
  }
  function changerLangue(l) {
    LANG = l === 'en' ? 'en' : 'fr';
    Cadre.langue(LANG);
    appliquerLangue();
    try {
      const q = new URLSearchParams(location.search);
      q.set('lang', LANG);
      history.replaceState(null, '', location.pathname + '?' + q.toString() + location.hash);
    } catch (e) { /* adresse inchangée */ }
    $('#champ-a').value = texteNombre(etat.a); $('#champ-b').value = texteNombre(etat.b);
    construireExemples();
    construireCommande();
    majTout();
  }

  // ===========================================================================
  //  Démarrage
  // ===========================================================================
  const ongl = Cadre.onglets($('.onglets'), changerMode);
  lireFrancais();
  if (LANG !== 'fr') appliquerLangue();
  Cadre.rendreMaths(document);
  $('#btn-langue').addEventListener('click', () => changerLangue(LANG === 'en' ? 'fr' : 'en'));
  Cadre.aide($('#btn-aide'), $('#aide'));
  Cadre.pleinEcran($('#btn-plein-ecran'));
  Cadre.panneau($('#btn-panneau'));
  document.querySelectorAll('.vues-rapides [data-vue]').forEach((b) => b.addEventListener('click', () => vue.regarder(b.dataset.vue, etat.mode === 'grad' ? zPlan : undefined)));
  // onglet 3 : basculer entre la construction en 3D et la vue 2D (plan xy) des courbes de niveau
  document.querySelectorAll('[data-bascule]').forEach((b) => b.addEventListener('click', () => changerVueDir(b.dataset.bascule)));
  $('#btn-recadrer').addEventListener('click', () => vue.recadrer());
  const bascule = (id, cle) => $(id).addEventListener('change', (e) => { etat[cle] = e.target.checked; majTout(); });
  bascule('#case-maillage', 'maillage');
  bascule('#case-graphe', 'graphe'); bascule('#case-niveaux', 'niveaux'); bascule('#case-champ', 'champ'); bascule('#case-gradP', 'gradP');
  $('#case-particules').addEventListener('change', (e) => { etat.particules = e.target.checked; majParticules(); majPanneauGrad(); });
  // Taylor d'ordre 2 : à partir de l'étape du plan tangent
  $('#case-quad').addEventListener('change', (e) => { etat.quad = e.target.checked; if (etat.quad && etat.etapes.plan < 4) { etat.etapes.plan = 4; majCommandeEtapes(); } majTout(); });
  $('#case-rotation').addEventListener('change', (e) => vue.tourner(e.target.checked));
  const appliquerF = () => { etat.f = $('#champ-f').value; if (compiler()) { etat.trainee = []; majTout(); if (etat.mode === 'grad') construireCommande(); } };
  $('#champ-f').addEventListener('change', appliquerF);
  $('#champ-f').addEventListener('keydown', (e) => { if (e.key === 'Enter') appliquerF(); });
  const appliquerAB = () => {
    const lire = (i) => { try { const v = E.valeurConstante(E.analyser(i.value, [])); if (v === null) throw new Error(); i.classList.remove('invalide'); return v; } catch (e) { i.classList.add('invalide'); return null; } };
    const a = lire($('#champ-a')), b = lire($('#champ-b'));
    if (a === null || b === null) return;
    etat.a = a; etat.b = b; etat.trainee = [];
    construireCommande(); majTout();
  };
  ['#champ-a', '#champ-b'].forEach((s) => { $(s).addEventListener('change', appliquerAB); $(s).addEventListener('keydown', (e) => { if (e.key === 'Enter') appliquerAB(); }); });
  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea, select') && e.target.type !== 'range' && e.target.type !== 'checkbox') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.toLowerCase();
    // les étapes (onglets 1 à 3, vue 3D) : flèches, Page précédente/suivante d'une télécommande, Début, Fin
    const pas = { arrowright: 1, pagedown: 1, arrowleft: -1, pageup: -1 };
    if (avecEtapes() && (k in pas || k === 'home' || k === 'end')) {
      if (e.target.type === 'range') return;
      e.preventDefault();
      allerEtape(k === 'home' ? 1 : k === 'end' ? NB[etat.mode] : etapeCourante() + pas[k]);
      return;
    }
    if (['1', '2', '3', '4'].includes(k)) changerMode(['part', 'plan', 'dir', 'grad'][+k - 1]);
    else if ((k === 'x' || k === 'y') && etat.mode === 'part') changerVar(k);
    else if (k === 'v' && etat.mode === 'dir') changerVueDir(etat.vueDir === '3d' ? 'carte' : '3d');
    else if (k === 'e' && etat.mode === 'grad') $('#case-particules').click();
    else if (k === 'f') vue.recadrer();
    else if (k === 'r') $('#case-rotation').click();
    else if (k === 'p') $('#btn-panneau').click();
    else if (k === ' ') {
      e.preventDefault();
      if (etat.mode === 'grad') { vue.regarder(etat.aplat > 0.5 ? '3d' : 'xy', zPlan); return; }
      const S = STADES[etat.mode];
      if (S && avecEtapes() && etapeCourante() >= S.secante) { animerH(); return; }
      if (etat.mode === 'plan') { if (etapeCourante() === 4) animerValeur('croissance', 1500); else if (curZoom) curZoom.bouton.click(); return; }
      const c = curseurs[0];
      if (c && c.bouton) c.bouton.click();
    } else return;
  });
  $('#champ-f').value = etat.f;
  $('#champ-a').value = texteNombre(etat.a); $('#champ-b').value = texteNombre(etat.b);
  compiler();
  construireExemples();
  construireCommande();
  majTout();
  vue.recadrer(0);
  window.__plan = { voile: (v) => { VOILE = v; majLeger(); }, etat, choisirExemple, changerMode, changerVar, vue, allerEtape, changerVueDir, animerH, penteSecante, penteTangente, F: () => F, curseurs: () => curseurs, champ: () => ({ echelle: echelleChamp, cote, dc: pasCourbes, niveaux: valeursNiveaux(), Z, ZF }),
    particules: () => ({ actif: !!animParticules, n: particules.length, liste: particules, norme: normeChamp }), avancerParticules, zXY: () => zXY() };
})();
