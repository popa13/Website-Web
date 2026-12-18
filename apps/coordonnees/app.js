/* =============================================================================
   Coordonnées et changements de variables — prototype (MAP1007, 6.4, 7.2–7.5)
   Remplace les figures Desmos : tpw94oi0r5, it0cdi2ebn, b16o1rkevy, uzxm11qxp8,
   nuomue8wwx (3D) et cwfkque1kk (transformation polaire).
   ============================================================================= */
'use strict';

(function () {
  const { K, fmt, clamp, el, Vue3D, Graphe2D } = Cadre;
  const E = Expr, G = Geo, V3 = Geo.V3;
  const PI = Math.PI, TAU = 2 * Math.PI;
  const COUL = { r: '#C0392B', theta: '#2563A8', z: '#C48F16', rho: '#C0392B', phi: '#7B4BAE', gris: '#6B6A63', vert: '#0E8954', P: '#1C1C1A' };
  const SYS = {
    cyl: { noms: ['r', 'theta', 'z'], tex: ['r', '\\theta', 'z'], coul: [COUL.r, COUL.theta, COUL.z], nom: 'cylindriques' },
    sph: { noms: ['rho', 'theta', 'phi'], tex: ['\\rho', '\\theta', '\\phi'], coul: [COUL.rho, COUL.theta, COUL.phi], nom: 'sphériques' },
  };
  const $ = (s) => document.querySelector(s);
  const tx = (v) => E.texNombre(v, { d: 3 });
  const txb = (v) => E.texNombre(v, { d: 2, barre: true });
  const txa = (v) => E.texNombre(v, { d: 3, approx: true });
  const txp = (v) => { const s = tx(v); return s.startsWith('-') ? '\\left(' + s + '\\right)' : s; };
  const norm2pi = (a) => { a %= TAU; if (a < 0) a += TAU; if (TAU - a < 1e-9) a = 0; return a; };
  const lisse = (u) => u * u * (3 - 2 * u);

  // ===========================================================================
  //  État
  // ===========================================================================
  const etat = {
    mode: 'point', sys: 'cyl',
    c: { cyl: [3 * Math.SQRT2, 7 * PI / 4, 1], sph: [0, 0, 0] },
    B: 5,
    surf: [true, true, true],
    maillage: true, translucide: false,
    reg: {
      cyl: { a: '0', b: '2pi', c: '1', d: '2', e: '0', f: '1' },
      sph: { a: '0', b: '2pi', c: '0', d: 'pi/4', e: '0', f: 'cos(phi)' },
      fx: '1', m: 1, s0: 0.75, coupe: true, remplir: false,
    },
    pl: { tx: 'r cos(theta)', ty: 'r sin(theta)', ext: 1, a: '0', b: 'pi/2', g1: '1', g2: '2', f: '1', m: 1, cel: null },
    exemple: null,
  };
  // le point : les coordonnées du système actif ; l'autre système en découle
  function cart(sys, c) {
    if (sys === 'cyl') return [c[0] * Math.cos(c[1]), c[0] * Math.sin(c[1]), c[2]];
    return [c[0] * Math.sin(c[2]) * Math.cos(c[1]), c[0] * Math.sin(c[2]) * Math.sin(c[1]), c[0] * Math.cos(c[2])];
  }
  function curv(sys, P, thetaPrec) {
    const [x, y, z] = P;
    const s = Math.hypot(x, y);
    const th = s < 1e-12 ? (thetaPrec || 0) : norm2pi(Math.atan2(y, x));
    if (sys === 'cyl') return [s, th, z];
    const rho = Math.hypot(x, y, z);
    return [rho, th, rho < 1e-12 ? 0 : Math.acos(clamp(z / rho, -1, 1))];
  }
  const P = () => nettoyer(cart(etat.sys, etat.c[etat.sys]));
  // 1e-15 → 0 (cos(π/2) n'est pas exactement nul)
  function nettoyer(p) { return p.map((v) => (Math.abs(v) < 1e-12 ? 0 : v)); }
  function definirPoint(Pc, sysSource) {
    const th = etat.c[etat.sys][1];
    if (sysSource) {
      etat.c[sysSource] = Pc;
      const autre = sysSource === 'cyl' ? 'sph' : 'cyl';
      etat.c[autre] = curv(autre, nettoyer(cart(sysSource, Pc)), Pc[1]);
    } else {
      etat.c.cyl = curv('cyl', Pc, th);
      etat.c.sph = curv('sph', Pc, th);
    }
  }
  // aimanter : angles vers les multiples de π/12, longueurs vers les dixièmes
  function aimanter(v, type) {
    if (type === 'angle') { const k = Math.round(v / (PI / 12)); return Math.abs(v - k * PI / 12) < 0.03 ? k * PI / 12 : v; }
    const k = Math.round(v * 10); return Math.abs(v - k / 10) < 0.025 ? k / 10 : v;
  }

  // ===========================================================================
  //  Vues
  // ===========================================================================
  const zone = $('#zone');
  const vue = new Vue3D($('#c3d'), { vue: { theta: 0.72, phi: 0.42 }, distance: 4.2 });
  const R = vue.rendu;
  const gDessus = new Graphe2D($('#v-dessus'), { fenetre: { xmin: -5, xmax: 5, ymin: -5, ymax: 5 }, dessiner: dessinerDessus });
  const gDemi = new Graphe2D($('#v-demi'), { fenetre: { xmin: -1, xmax: 5.5, ymin: -5, ymax: 5 }, dessiner: dessinerDemi });
  const gCoupe = new Graphe2D($('#v-coupe'), { fenetre: { xmin: -0.3, xmax: 3, ymin: -0.5, ymax: 1.5 }, dessiner: dessinerCoupe });
  const gUV = new Graphe2D($('#v-uv'), { fenetre: { xmin: 0, xmax: 1, ymin: 0, ymax: 1 }, memeEchelle: false, dessiner: dessinerUV, marge: 22 });
  const gXY = new Graphe2D($('#v-xy'), { fenetre: { xmin: -2, xmax: 2, ymin: -2, ymax: 2 }, dessiner: dessinerXY, marge: 18 });

  function viderScene() {
    R.retirerLignes('sc'); R.retirerSurfaces('sc'); R.retirerFleches('sc');
    R.definirPoints([]); R.definirPlans([]); R.definirSurface(null);
  }
  function boiteCube(B) { return { min: [-B, -B, -B], max: [B, B, B] }; }

  // ===========================================================================
  //  Onglet 1 : le point
  // ===========================================================================
  function scenePoint() {
    R.retirerLignes('sc'); R.retirerFleches('sc'); R.retirerSurfaces('sc');
    const sys = etat.sys, c = etat.c[sys], p = P(), B = etat.B;
    R.definirBoite(boiteCube(B), [1, 1, 1]);
    vue.axes(boiteCube(B));
    const O = [0, 0, 0], Q = [p[0], p[1], 0];
    const s = Math.hypot(p[0], p[1]);
    const th = c[1];
    const et = [];
    const L = (nom, pts, coul, larg, opts) => R.definirLignes('sc:' + nom, pts, Object.assign({ couleur: coul, largeur: larg || 3.2, cachee: 'aucune', couper: false }, opts || {}));
    const aTh = clamp(0.4 * Math.max(s, 1.2), 0.55, 1.4) * B / 5;
    // l'angle θ dans le plan xy
    const arcTh = G.arc(O, [1, 0, 0], [0, 1, 0], aTh, 0, th);
    L('theta', [arcTh], COUL.theta, 3);
    if (th > 0.12) {
      const fin = arcTh[arcTh.length - 1], av = arcTh[arcTh.length - 2];
      R.definirFleches('sc:theta', [{ pointe: fin, dir: V3.mul(V3.unit(V3.sub(fin, av)), 0.12) }], COUL.theta, 5.5);
    }
    et.push({ p: [aTh * 1.32 * Math.cos(th / 2), aTh * 1.32 * Math.sin(th / 2), 0], html: K('\\theta'), classe: 'ombre sc-theta' });
    // projections pointillées vers les axes x et y
    L('proj', [[Q, [p[0], 0, 0]], [Q, [0, p[1], 0]]], COUL.gris, 1.3, { pointille: 0.05, alpha: 0.7 });
    if (sys === 'cyl') {
      L('r', [[O, Q]], COUL.r);
      L('z', [[Q, p]], COUL.z);
      const cercle = G.arc(O, [1, 0, 0], [0, 1, 0], s, 0, TAU, 96);
      L('cercle', [cercle, cercle.map((q) => [q[0], q[1], p[2]])], COUL.r, 1.4, { alpha: 0.35 });
      et.push({ p: V3.mul(Q, 0.5), html: K('r'), classe: 'ombre sc-r', dy: 12 });
      if (Math.abs(p[2]) > 0.05) et.push({ p: [Q[0], Q[1], p[2] / 2], html: K('z'), classe: 'ombre sc-z', dx: 12 });
    } else {
      const phi = c[2], rho = c[0];
      L('rho', [[O, p]], COUL.rho);
      L('pied', [[O, Q], [Q, p]], COUL.gris, 1.3, { pointille: 0.05, alpha: 0.75 });
      const eth = [Math.cos(th), Math.sin(th), 0];
      const aPhi = clamp(0.38 * Math.max(rho, 1.2), 0.5, 1.4) * B / 5;
      const arcPhi = G.arc(O, [0, 0, 1], eth, aPhi, 0, phi);
      L('phi', [arcPhi], COUL.phi, 3);
      if (phi > 0.12) {
        const fin = arcPhi[arcPhi.length - 1], av = arcPhi[arcPhi.length - 2];
        R.definirFleches('sc:phi', [{ pointe: fin, dir: V3.mul(V3.unit(V3.sub(fin, av)), 0.12) }], COUL.phi, 5.5);
      }
      const mPhi = V3.add(V3.mul([0, 0, 1], Math.cos(phi / 2) * aPhi * 1.35), V3.mul(eth, Math.sin(phi / 2) * aPhi * 1.35));
      et.push({ p: mPhi, html: K('\\phi'), classe: 'ombre sc-phi' });
      et.push({ p: V3.mul(p, 0.55), html: K('\\rho'), classe: 'ombre sc-rho', dx: 10, dy: -6 });
      // l'axe des z jusqu'à la hauteur du point (repère de φ)
      L('axeZ', [[O, [0, 0, Math.max(p[2], aPhi * 1.2)]]], COUL.phi, 1.2, { alpha: 0.45 });
    }
    R.definirPoints([{ p, couleur: COUL.P, taille: 10 }, { p: Q, couleur: '#8B8A83', taille: 6 }]);
    et.push({ p, html: K('P'), classe: 'ombre point', dx: 12, dy: -12 });
    vue.definirEtiquettes(et);
    $('#titre-3d').innerHTML = K('P = ' + texTriplet(p));
  }
  function texTriplet(v) { return '\\left(' + v.map(tx).join(',\\ ') + '\\right)'; }

  // vue de dessus : le plan xy
  function dessinerDessus(g) {
    if (etat.mode !== 'point' && etat.mode !== 'surfaces') return;
    const sys = etat.sys, c = etat.c[sys], p = P(), B = etat.B;
    g.fen = { xmin: -B, xmax: B, ymin: -B, ymax: B };
    g.calculer();
    g.grilleAxes({ noms: ['x', 'y'] });
    const s = Math.hypot(p[0], p[1]), th = c[1];
    const cercle = G.arc([0, 0, 0], [1, 0, 0], [0, 1, 0], s, 0, TAU, 120).map((q) => [q[0], q[1]]);
    const surfaces = etat.mode === 'surfaces';
    if (surfaces) {
      // les traces dans le plan xy : le rayon θ = b et (cylindriques) le cercle r = a
      const Rm = B * 1.5;
      if (etat.surf[1]) g.chemin([[0, 0], [Rm * Math.cos(th), Rm * Math.sin(th)]], { stroke: COUL.theta, 'stroke-width': 3, 'stroke-linecap': 'round' });
      if (sys === 'cyl' && etat.surf[0]) g.chemin(cercle, { stroke: COUL.r, 'stroke-width': 3 });
      if (sys === 'sph') g.chemin(cercle, { stroke: COUL.theta, 'stroke-width': 1.6, 'stroke-dasharray': '5 4', opacity: 0.7 });
    } else {
      g.chemin(cercle, { stroke: sys === 'cyl' ? COUL.r : COUL.gris, 'stroke-width': 1.3, 'stroke-dasharray': '5 4', opacity: 0.6 });
      g.chemin([[p[0], p[1]], [p[0], 0]], { stroke: COUL.gris, 'stroke-width': 1.2, 'stroke-dasharray': '4 3' });
      g.chemin([[p[0], p[1]], [0, p[1]]], { stroke: COUL.gris, 'stroke-width': 1.2, 'stroke-dasharray': '4 3' });
      g.chemin([[0, 0], [p[0], p[1]]], { stroke: sys === 'cyl' ? COUL.r : COUL.gris, 'stroke-width': sys === 'cyl' ? 3.2 : 1.6, 'stroke-linecap': 'round', 'stroke-dasharray': sys === 'cyl' ? '' : '5 4' });
      if (sys === 'cyl' && s > 0.3) g.etiquette(p[0] / 2, p[1] / 2, K('r'), 'ombre', -10 * Math.sin(th), 10 * Math.cos(th));
    }
    // l'angle θ
    const a = clamp(0.35 * s, 0.5, 1.2) * B / 5 * 1.2;
    const arc = G.arc([0, 0, 0], [1, 0, 0], [0, 1, 0], a, 0, th, 60).map((q) => [q[0], q[1]]);
    g.chemin(arc, { stroke: COUL.theta, 'stroke-width': 2.6 });
    if (th > 0.15) {
      const f = arc[arc.length - 1], av = arc[arc.length - 3];
      g.fleche(av, f, { stroke: COUL.theta, fill: COUL.theta, 'stroke-width': 2.2 }, null, 8);
    }
    g.etiquette(a * 1.45 * Math.cos(th / 2), a * 1.45 * Math.sin(th / 2), K('\\theta'), 'ombre');
    // le point (x, y), à glisser : P se déplace horizontalement
    g.etiquette(p[0], p[1], K('(' + tx(p[0]) + ',\\ ' + tx(p[1]) + ')'), 'ombre boite', 0, p[1] >= 0 ? -20 : 20);
    g.poignee({
      x: p[0], y: p[1], couleur: COUL.P, titre: 'Glisser : déplace le point horizontalement',
      deplacer: (x, y) => {
        const Bm = etat.B;
        x = aimanter(clamp(x, -Bm, Bm)); y = aimanter(clamp(y, -Bm, Bm));
        definirPoint([x, y, P()[2]]);
        majPoint(true);
      },
    });
  }
  // le demi-plan vertical θ = cte : horizontalement la distance à l'axe des z
  function dessinerDemi(g) {
    if (etat.mode !== 'point' && etat.mode !== 'surfaces') return;
    const sys = etat.sys, c = etat.c[sys], p = P(), B = etat.B;
    g.fen = { xmin: -0.25 * B, xmax: 1.15 * B, ymin: -B, ymax: B };
    g.calculer();
    g.grilleAxes({ noms: ['r', 'z'] });
    const s = Math.hypot(p[0], p[1]), z = p[2];
    const surfaces = etat.mode === 'surfaces';
    if (sys === 'cyl') {
      if (surfaces) {
        if (etat.surf[0]) g.chemin([[s, -B * 2], [s, B * 2]], { stroke: COUL.r, 'stroke-width': 3 });
        if (etat.surf[2]) g.chemin([[-B, z], [B * 2, z]], { stroke: COUL.z, 'stroke-width': 3 });
      } else {
        g.chemin([[0, 0], [s, 0]], { stroke: COUL.r, 'stroke-width': 3.2, 'stroke-linecap': 'round' });
        g.chemin([[s, 0], [s, z]], { stroke: COUL.z, 'stroke-width': 3.2, 'stroke-linecap': 'round' });
        g.chemin([[0, z], [s, z]], { stroke: COUL.gris, 'stroke-width': 1.2, 'stroke-dasharray': '4 3' });
        if (s > 0.3) g.etiquette(s / 2, 0, K('r'), 'ombre', 0, -12);
        if (Math.abs(z) > 0.3) g.etiquette(s, z / 2, K('z'), 'ombre', 12, 0);
      }
    } else {
      const rho = c[0], phi = c[2];
      if (surfaces) {
        if (etat.surf[0]) g.chemin(G.arc([0, 0, 0], [0, 1, 0], [1, 0, 0], rho, 0, PI, 90).map((q) => [q[0], q[1]]), { stroke: COUL.rho, 'stroke-width': 3 });
        if (etat.surf[2]) g.chemin([[0, 0], [3 * B * Math.sin(phi), 3 * B * Math.cos(phi)]], { stroke: COUL.phi, 'stroke-width': 3 });
      } else {
        g.chemin(G.arc([0, 0, 0], [0, 1, 0], [1, 0, 0], rho, 0, PI, 90).map((q) => [q[0], q[1]]), { stroke: COUL.rho, 'stroke-width': 1.2, 'stroke-dasharray': '5 4', opacity: 0.5 });
        g.chemin([[0, 0], [s, z]], { stroke: COUL.rho, 'stroke-width': 3.2, 'stroke-linecap': 'round' });
        g.chemin([[s, 0], [s, z]], { stroke: COUL.gris, 'stroke-width': 1.2, 'stroke-dasharray': '4 3' });
        g.chemin([[0, z], [s, z]], { stroke: COUL.gris, 'stroke-width': 1.2, 'stroke-dasharray': '4 3' });
        if (rho > 0.3) g.etiquette(s / 2, z / 2, K('\\rho'), 'ombre', -10 * Math.cos(phi), 10 * Math.sin(phi) - 4);
      }
      const a = clamp(0.32 * rho, 0.45, 1.2) * B / 5 * 1.2;
      const arc = G.arc([0, 0, 0], [0, 1, 0], [1, 0, 0], a, 0, phi, 60).map((q) => [q[0], q[1]]);
      g.chemin(arc, { stroke: COUL.phi, 'stroke-width': 2.6 });
      if (phi > 0.15) g.fleche(arc[arc.length - 3], arc[arc.length - 1], { stroke: COUL.phi, fill: COUL.phi, 'stroke-width': 2.2 }, null, 8);
      g.etiquette(a * 1.45 * Math.sin(phi / 2), a * 1.45 * Math.cos(phi / 2), K('\\phi'), 'ombre');
    }
    g.etiquette(s, z, K('(' + tx(s) + ',\\ ' + tx(z) + ')'), 'ombre boite', s > B * 0.7 ? -40 : 0, z >= 0 ? -20 : 20);
    g.poignee({
      x: s, y: z, couleur: COUL.P, titre: 'Glisser : déplace le point dans son demi-plan',
      deplacer: (x, y) => {
        const Bm = etat.B, th = etat.c[etat.sys][1];
        x = aimanter(clamp(x, 0, Bm)); y = aimanter(clamp(y, -Bm, Bm));
        definirPoint([x * Math.cos(th), x * Math.sin(th), y]);
        etat.c.cyl[1] = th; etat.c.sph[1] = th;
        majPoint(true);
      },
    });
  }

  // le calcul, comme dans les diapositives
  function etapes() {
    const sys = etat.sys, p = P(), [x, y, z] = p;
    const c = etat.c[sys];
    const li = [];
    const s2 = x * x + y * y;
    const quadrant = () => {
      const s = Math.hypot(x, y);
      if (s < 1e-12) return 'Le point est sur l’axe des ' + K('z') + ' : ' + K('\\theta') + ' est quelconque (on garde ' + K('\\theta = ' + tx(c[1])) + ').';
      if (Math.abs(x) < 1e-12) return K('x = 0') + ' et ' + K(y > 0 ? 'y > 0' : 'y < 0') + ', donc ' + K('\\theta = ' + tx(c[1])) + '.';
      const q = y >= 0 ? (x > 0 ? (Math.abs(y) < 1e-12 ? 'sur la partie positive de l’axe des ' + K('x') : 'dans le 1<sup>er</sup> quadrant') : (Math.abs(y) < 1e-12 ? 'sur la partie négative de l’axe des ' + K('x') : 'dans le 2<sup>e</sup> quadrant')) : (x < 0 ? 'dans le 3<sup>e</sup> quadrant' : 'dans le 4<sup>e</sup> quadrant');
      return K('\\tan\\theta = \\frac{y}{x} = \\frac{' + tx(y) + '}{' + tx(x) + '} = ' + tx(y / x)) + ' ; le point ' + K('(x, y) = (' + tx(x) + ',\\ ' + tx(y) + ')') + ' est ' + q + ', donc ' + K('\\theta = ' + tx(c[1])) + '.';
    };
    if (sys === 'cyl') {
      li.push(K('r = \\sqrt{x^2 + y^2} = \\sqrt{' + tx(x * x) + ' + ' + tx(y * y) + '} = ' + tx(Math.sqrt(s2))) + ' ;');
      li.push(quadrant());
      li.push(K('z = ' + tx(z)) + '.');
      li.push('<span class="indice">Retour :</span> ' + K('x = r\\cos\\theta = ' + tx(c[0]) + '\\cos ' + txp(c[1]) + ' = ' + tx(x)) + ', ' + K('y = r\\sin\\theta = ' + tx(y)) + '.');
    } else {
      const rho = c[0], phi = c[2];
      li.push(K('\\rho = \\sqrt{x^2 + y^2 + z^2} = \\sqrt{' + tx(x * x) + ' + ' + tx(y * y) + ' + ' + tx(z * z) + '} = ' + tx(rho)) + ' ;');
      if (rho < 1e-12) li.push('À l’origine, ' + K('\\phi') + ' et ' + K('\\theta') + ' sont quelconques.');
      else li.push(K('\\cos\\phi = \\frac{z}{\\rho} = \\frac{' + tx(z) + '}{' + tx(rho) + '} = ' + tx(z / rho)) + ', donc ' + K('\\phi = ' + tx(phi)) + ' (car ' + K('0 \\le \\phi \\le \\pi') + ') ;');
      li.push(quadrant());
      li.push('<span class="indice">Retour :</span> ' + K('x = \\rho\\sin\\phi\\cos\\theta = ' + tx(x)) + ', ' + K('y = \\rho\\sin\\phi\\sin\\theta = ' + tx(y)) + ', ' + K('z = \\rho\\cos\\phi = ' + tx(z)) + '.');
    }
    $('#etapes').innerHTML = li.map((l) => '<li>' + l + '</li>').join('');
  }
  function fiche() {
    const p = P(), cy = etat.c.cyl, sp = etat.c.sph;
    const ligne = (nom, tete, vals, actif) => '<span class="tete' + (actif ? ' actif' : '') + '">' + nom + '</span>' + vals.map((v, i) => '<span class="val">' + K(tete[i] + ' = ' + tx(v)) + '</span>').join('');
    $('#fiche-coord').innerHTML = ligne('Cart.', ['x', 'y', 'z'], p) + ligne('Cyl.', ['r', '\\theta', 'z'], cy, etat.sys === 'cyl') + ligne('Sph.', ['\\rho', '\\theta', '\\phi'], sp, etat.sys === 'sph');
    // les champs (sans toucher celui que l'on tape)
    const ecrire = (id, v) => { const i = $(id); if (document.activeElement !== i) { i.value = texteSaisie(v); i.classList.remove('invalide'); } };
    ecrire('#sx', p[0]); ecrire('#sy', p[1]); ecrire('#sz', p[2]);
    const c = etat.c[etat.sys];
    ecrire('#s1', c[0]); ecrire('#s2', c[1]); ecrire('#s3', c[2]);
  }
  // une valeur exacte en texte simple : 3sqrt(2), 7pi/4
  function texteSaisie(v) {
    const e = E.exacte(v);
    if (!e) return fmt(v, 4).replace('−', '-');
    let s = e.tex.replace(/\\sqrt\{(\d+)\}/g, 'sqrt($1)').replace(/\\pi/g, 'pi');
    s = s.replace(/\\tfrac\{([^{}]*)\}\{([^{}]*)\}/g, (m, a, b) => (/^[\w()]+$/.test(a) ? a : '(' + a + ')') + '/' + b);
    return s.replace(/\\/g, '');
  }

  // ===========================================================================
  //  Onglet 2 : les surfaces de coordonnées
  // ===========================================================================
  function sceneSurfaces() {
    R.retirerLignes('sc'); R.retirerFleches('sc'); R.retirerSurfaces('sc');
    const sys = etat.sys, c = etat.c[sys], p = P(), B = etat.B;
    R.definirBoite(boiteCube(B), [1, 1, 1]);
    vue.axes(boiteCube(B));
    const et = [];
    const st = (coul, pasUV) => ({ couleur: coul, alpha: 0.48, pasUV: etat.maillage ? pasUV : [0, 0], maille: '#1C1C1A', alphaMaille: 0.4, couper: true });
    const th = c[1];
    const demiPlan = G.maillerParametrique((s, z) => [s * Math.cos(th), s * Math.sin(th), z], [0, B * 1.45, 12], [-B, B, 12]);
    const L = (nom, pts, coul) => R.definirLignes('sc:' + nom, pts, { couleur: coul, largeur: 3.6, cachee: 'aucune', couper: true });
    if (sys === 'cyl') {
      const [r, , z] = c;
      if (etat.surf[0] && r > 1e-3) R.definirSurfaceNommee('sc:s0', G.maillerParametrique((t, zz) => [r * Math.cos(t), r * Math.sin(t), zz], [0, TAU, 72], [-B, B, 16]), st(COUL.r, [PI / 6, 1]));
      if (etat.surf[1]) R.definirSurfaceNommee('sc:s1', demiPlan, st(COUL.theta, [1, 1]));
      if (etat.surf[2]) R.definirSurfaceNommee('sc:s2', G.maillerParametrique((x, y) => [x, y, z], [-B, B, 10], [-B, B, 10]), st(COUL.z, [1, 1]));
      // courbes de coordonnées : une seule coordonnée varie
      if (etat.surf[0] && etat.surf[2]) L('cTheta', [G.arc([0, 0, z], [1, 0, 0], [0, 1, 0], r, 0, TAU, 120)], COUL.theta);
      if (etat.surf[0] && etat.surf[1]) L('cZ', [[[p[0], p[1], -B], [p[0], p[1], B]]], COUL.z);
      if (etat.surf[1] && etat.surf[2]) L('cR', [[[0, 0, z], [B * 1.45 * Math.cos(th), B * 1.45 * Math.sin(th), z]]], COUL.r);
    } else {
      const [rho, , phi] = c;
      if (etat.surf[0] && rho > 1e-3) R.definirSurfaceNommee('sc:s0', G.maillerParametrique((t, f) => [rho * Math.sin(f) * Math.cos(t), rho * Math.sin(f) * Math.sin(t), rho * Math.cos(f)], [0, TAU, 72], [0, PI, 36]), st(COUL.rho, [PI / 6, PI / 6]));
      if (etat.surf[1]) R.definirSurfaceNommee('sc:s1', demiPlan, st(COUL.theta, [1, 1]));
      if (etat.surf[2] && Math.abs(phi - PI / 2) > 1e-6) R.definirSurfaceNommee('sc:s2', G.maillerParametrique((t, rr) => [rr * Math.sin(phi) * Math.cos(t), rr * Math.sin(phi) * Math.sin(t), rr * Math.cos(phi)], [0, TAU, 72], [0, B * 1.8, 18]), st(COUL.phi, [PI / 6, 1]));
      else if (etat.surf[2]) R.definirSurfaceNommee('sc:s2', G.maillerParametrique((x, y) => [x, y, 0], [-B, B, 10], [-B, B, 10]), st(COUL.phi, [1, 1]));
      const eth = [Math.cos(th), Math.sin(th), 0];
      if (etat.surf[0] && etat.surf[2]) L('cTheta', [G.arc([0, 0, rho * Math.cos(phi)], [1, 0, 0], [0, 1, 0], rho * Math.sin(phi), 0, TAU, 120)], COUL.theta);
      if (etat.surf[0] && etat.surf[1]) L('cPhi', [G.arc([0, 0, 0], [0, 0, 1], eth, rho, 0, PI, 90)], COUL.phi);
      if (etat.surf[1] && etat.surf[2]) L('cRho', [[[0, 0, 0], V3.mul([Math.sin(phi) * eth[0], Math.sin(phi) * eth[1], Math.cos(phi)], B * 1.8)]], COUL.rho);
    }
    R.definirPoints([{ p, couleur: COUL.P, taille: 11 }]);
    et.push({ p, html: K('P'), classe: 'ombre point', dx: 12, dy: -12 });
    vue.definirEtiquettes(et);
    const S = SYS[sys];
    $('#titre-3d').innerHTML = K(S.tex.map((n, i) => n + ' = ' + tx(c[i])).join(',\\ '));
    listeSurfaces();
  }
  function listeSurfaces() {
    const sys = etat.sys, c = etat.c[sys];
    const lignes = [];
    const ajouter = (coul, eq, nom, cart, actif) => lignes.push('<div class="surf-ligne" style="--c:' + coul + ';opacity:' + (actif ? 1 : 0.45) + '"><span class="pastille-c"></span><div><div class="eq">' + K(eq) + ' <span class="nom">' + nom + '</span></div><div class="eq">' + K(cart) + '</div></div></div>');
    const th = c[1];
    const tanB = Math.tan(th);
    const coefX = Math.abs(tanB - 1) < 1e-12 ? 'x' : Math.abs(tanB + 1) < 1e-12 ? '-x' : tx(tanB) + '\\,x';
    const demiPlan = Math.abs(Math.cos(th)) < 1e-9 ? 'x = 0,\\ ' + (Math.sin(th) > 0 ? 'y \\ge 0' : 'y \\le 0') : 'y = ' + (Math.abs(tanB) < 1e-12 ? '0' : coefX) + ',\\ ' + (Math.cos(th) > 0 ? 'x \\ge 0' : 'x \\le 0');
    if (sys === 'cyl') {
      const [r, , z] = c;
      ajouter(COUL.r, 'r = ' + tx(r), 'cylindre de rayon ' + K(tx(r)) + ', d’axe ' + K('Oz'), 'x^2 + y^2 = ' + tx(r * r), etat.surf[0]);
      ajouter(COUL.theta, '\\theta = ' + tx(th), 'demi-plan vertical', demiPlan, etat.surf[1]);
      ajouter(COUL.z, 'z = ' + tx(z), 'plan horizontal', 'z = ' + tx(z), etat.surf[2]);
      $('#indice-surfaces').innerHTML = 'Les courbes épaisses : le cercle où seul ' + K('\\theta') + ' varie (bleu), la droite verticale où seul ' + K('z') + ' varie (or) et la demi-droite où seul ' + K('r') + ' varie (rouge). Elles se croisent en ' + K('P') + '.';
    } else {
      const [rho, , phi] = c;
      ajouter(COUL.rho, '\\rho = ' + tx(rho), 'sphère de rayon ' + K(tx(rho)), 'x^2 + y^2 + z^2 = ' + tx(rho * rho), etat.surf[0]);
      ajouter(COUL.theta, '\\theta = ' + tx(th), 'demi-plan vertical', demiPlan, etat.surf[1]);
      let cone;
      if (Math.abs(phi - PI / 2) < 1e-9) cone = 'z = 0 \\quad \\text{(le plan } xy\\text{)}';
      else if (phi < 1e-9) cone = 'x = y = 0,\\ z \\ge 0';
      else if (PI - phi < 1e-9) cone = 'x = y = 0,\\ z \\le 0';
      else cone = 'z^2 = ' + tx(1 / Math.tan(phi) ** 2) + '\\,(x^2 + y^2),\\ ' + (phi < PI / 2 ? 'z \\ge 0' : 'z \\le 0');
      ajouter(COUL.phi, '\\phi = ' + tx(phi), Math.abs(phi - PI / 2) < 1e-9 ? 'plan' : 'cône (une nappe)', cone, etat.surf[2]);
      $('#indice-surfaces').innerHTML = 'Comme dans la diapositive : ' + K('\\rho = a \\Rightarrow x^2+y^2+z^2 = a^2') + ', ' + K('\\theta = b \\Rightarrow y = \\tan(b)\\,x') + ' et ' + K('\\phi = c \\Rightarrow z^2 = \\cot^2(c)\\,(x^2+y^2)') + '. Les courbes épaisses : le cercle où seul ' + K('\\theta') + ' varie, le méridien où seul ' + K('\\phi') + ' varie et la demi-droite où seul ' + K('\\rho') + ' varie.';
    }
    $('#liste-surfaces').innerHTML = lignes.join('');
  }

  // ===========================================================================
  //  Onglet 3 : régions et intégrales
  // ===========================================================================
  const CHAMPS_REGION = {
    cyl: [['\\theta', 'a', 'b', []], ['r', 'c', 'd', ['theta']], ['z', 'e', 'f', ['r', 'theta']]],
    sph: [['\\theta', 'a', 'b', []], ['\\phi', 'c', 'd', ['theta']], ['\\rho', 'e', 'f', ['theta', 'phi']]],
  };
  let region = null;   // région compilée
  function construireChampsRegion() {
    const sys = etat.sys, R0 = etat.reg[sys];
    const box = $('#champs-region');
    box.innerHTML = CHAMPS_REGION[sys].map(([v, b1, b2]) => '<span class="lib">' + K(v) + '</span><div class="ligne-bornes"><input data-borne="' + b1 + '" type="text" spellcheck="false" autocomplete="off" value="' + Cadre.echapper(R0[b1]) + '"><span class="rel">' + K('\\le ' + v + ' \\le') + '</span><input data-borne="' + b2 + '" type="text" spellcheck="false" autocomplete="off" value="' + Cadre.echapper(R0[b2]) + '"></div>').join('');
    box.querySelectorAll('input').forEach((i) => {
      const appliquer = () => { etat.reg[etat.sys][i.dataset.borne] = i.value; compilerRegion(); majTout(); };
      i.addEventListener('change', appliquer);
      i.addEventListener('keydown', (e) => { if (e.key === 'Enter') appliquer(); });
    });
  }
  function compilerRegion() {
    const sys = etat.sys, R0 = etat.reg[sys];
    const err = $('#erreur-region');
    err.hidden = true;
    $('#champs-region').querySelectorAll('input').forEach((i) => i.classList.remove('invalide'));
    const vars = ['r', 'theta', 'rho', 'phi'];
    const res = {};
    try {
      for (const [v, b1, b2, permis] of CHAMPS_REGION[sys]) {
        for (const b of [b1, b2]) {
          let a;
          try { a = E.analyser(R0[b], permis); } catch (e) {
            $('#champs-region').querySelector('[data-borne="' + b + '"]').classList.add('invalide');
            throw Object.assign(new Error(), { msg: 'La borne ' + K(b === b1 ? v + '_{\\min}' : v + '_{\\max}') + ' : ' + messageErreur(e, permis) });
          }
          res[b] = { arbre: a, f: E.compiler(a, vars) };
        }
      }
      // α, β et (sphériques) c, d sont des nombres
      const num = (b) => { const v = E.valeurConstante(res[b].arbre); if (v === null) throw Object.assign(new Error(), { msg: 'Les bornes de ' + K('\\theta') + ' doivent être des nombres.' }); return v; };
      res.alpha = num('a'); res.beta = num('b');
      if (!(res.beta > res.alpha)) throw Object.assign(new Error(), { msg: 'Il faut ' + K('\\theta_{\\min} < \\theta_{\\max}') + '.' });
      if (res.beta - res.alpha > TAU + 1e-9) throw Object.assign(new Error(), { msg: 'On prend ' + K('\\theta_{\\max} - \\theta_{\\min} \\le 2\\pi') + '.' });
      if (sys === 'sph') {
        const cc = E.valeurConstante(res.c.arbre), dd = E.valeurConstante(res.d.arbre);
        res.cst = cc !== null && dd !== null;
      }
      const fx = E.analyser(etat.reg.fx, ['x', 'y', 'z']);
      res.fx = { arbre: fx, f: E.compiler(fx, ['x', 'y', 'z']) };
      $('#champ-f3').classList.remove('invalide');
      $('#erreur-f3').hidden = true;
    } catch (e) {
      if (e.msg) { err.innerHTML = e.msg; err.hidden = false; return; }
      $('#champ-f3').classList.add('invalide');
      $('#erreur-f3').innerHTML = messageErreur(e, ['x', 'y', 'z']);
      $('#erreur-f3').hidden = false;
      if (!region) return;
      res.fx = region.fx;
    }
    res.sys = sys;
    region = res;
    region.boites = null;
  }
  function messageErreur(e, permis) {
    const vars = (permis || []).map((v) => K(E.GRECS[v] || v)).join(', ');
    switch (e.code) {
      case 'vide': return 'Le champ est vide.';
      case 'lettre': return 'La lettre ' + K(e.details.lettre) + ' n’est pas permise ici' + (vars ? ' (variables : ' + vars + ').' : ' (un nombre est attendu).');
      case 'parenthese': return 'Une parenthèse n’est pas fermée.';
      case 'parentheseEnTrop': return 'Une parenthèse fermante est en trop.';
      default: return 'L’expression est incomplète ou mal écrite.';
    }
  }
  // un point de Ẽ à partir de (s, t, w) ∈ [0, 1]³ : (r, θ, z) ou (ρ, θ, φ)
  function pointTilde(s, t, w, sMax) {
    const Rg = region;
    const th = Rg.alpha + (Rg.beta - Rg.alpha) * s * (sMax === undefined ? 1 : sMax);
    if (Rg.sys === 'cyl') {
      const h1 = Rg.c.f(0, th), h2 = Rg.d.f(0, th);
      const r = h1 + (h2 - h1) * t;
      const u1 = Rg.e.f(r, th), u2 = Rg.f.f(r, th);
      return [r, th, u1 + (u2 - u1) * w];
    }
    const c = Rg.c.f(0, th), d = Rg.d.f(0, th);
    const phi = c + (d - c) * t;
    const g1 = Rg.e.f(0, th, 0, phi), g2 = Rg.f.f(0, th, 0, phi);
    return [g1 + (g2 - g1) * w, th, phi];
  }
  const plonger = (q) => q.slice();          // Ẽ dans son propre espace : (r, θ, z) ou (ρ, θ, φ)
  const imageQ = (q) => cart(region.sys, q);
  function positionM(q, m) { return m <= 0 ? plonger(q) : m >= 1 ? imageQ(q) : V3.mix(plonger(q), imageQ(q), lisse(m)); }
  // boîtes englobantes de Ẽ (m = 0) et de E (m = 1)
  function boitesRegion() {
    if (region.boites) return region.boites;
    const bx = [0, 1].map(() => ({ min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] }));
    const n = 14;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) for (let k = 0; k <= n; k++) {
      const q = pointTilde(i / n, j / n, k / n);
      [plonger(q), imageQ(q)].forEach((p, m) => { if (G.finie(p)) for (let a = 0; a < 3; a++) { bx[m].min[a] = Math.min(bx[m].min[a], p[a]); bx[m].max[a] = Math.max(bx[m].max[a], p[a]); } });
    }
    // une marge, l'origine incluse (les axes partent de l'origine)
    for (const b of bx) for (let a = 0; a < 3; a++) {
      b.min[a] = Math.min(b.min[a], 0); b.max[a] = Math.max(b.max[a], 0);
      const h = Math.max(0.2, (b.max[a] - b.min[a]) * 0.12);
      b.min[a] -= h; b.max[a] += h;
    }
    region.boites = bx;
    return bx;
  }
  function sceneRegion() {
    if (!region) { viderScene(); return; }
    const sys = region.sys, m = etat.reg.m, S = SYS[sys];
    const bx = boitesRegion();
    const L = lisse(m);
    const boite = { min: [0, 1, 2].map((a) => bx[0].min[a] + (bx[1].min[a] - bx[0].min[a]) * L), max: [0, 1, 2].map((a) => bx[0].max[a] + (bx[1].max[a] - bx[0].max[a]) * L) };
    R.definirBoite(boite, [1, 1, 1]);
    const nomsE = sys === 'cyl' ? ['r', '\\theta', 'z'] : ['\\rho', '\\theta', '\\phi'];
    vue.axes(boite, { noms: m < 0.5 ? nomsE : ['x', 'y', 'z'], opacite: Math.abs(m - 0.5) * 2 * 0.9 + 0.1 });
    const plein = region.beta - region.alpha >= TAU - 1e-6;
    const s0 = etat.reg.s0;
    const remplir = etat.reg.remplir;
    const sMax = remplir ? Math.max(0.002, s0) : 1;
    const alpha = etat.translucide ? 0.5 : 1;
    const nTh = Math.max(8, Math.round(64 * (region.beta - region.alpha) / TAU * sMax));
    // les six faces : (paramètres libres, couleur, pas du maillage)
    const pasL = G.pasJoli(Math.max(...[0, 1, 2].map((a) => bx[1].max[a] - bx[1].min[a])), 6);
    const faces = [];
    const coulQ = sys === 'cyl' ? [COUL.r, COUL.theta, COUL.z] : [COUL.rho, COUL.theta, COUL.phi];
    const pasQ = sys === 'cyl' ? [pasL, PI / 6, pasL] : [pasL, PI / 6, PI / 12];
    // face où la coordonnée « fixe » (0 : s ; 1 : t ; 2 : w) vaut « val »
    const ajouterFace = (fixe, val, nom) => {
      const libres = [0, 1, 2].filter((k) => k !== fixe);
      const n0 = libres[0] === 0 ? nTh : 16, n1 = libres[1] === 0 ? nTh : 16;
      const pt = (a, b) => { const v = [0, 0, 0]; v[fixe] = val; v[libres[0]] = a; v[libres[1]] = b; return pointTilde(v[0], v[1], v[2], sMax); };
      // indices de Ẽ selon s, t, w : s ↔ θ ; t ↔ r (cyl) / φ (sph) ; w ↔ z (cyl) / ρ (sph)
      const idxQ = sys === 'cyl' ? [1, 0, 2] : [1, 2, 0];
      const M = G.maillerParametrique((a, b) => positionM(pt(a, b), m), [0, 1, n0], [0, 1, n1], { uv: (a, b) => { const q = pt(a, b); return [q[idxQ[libres[0]]], q[idxQ[libres[1]]]]; } });
      const q = idxQ[fixe];
      faces.push(nom);
      R.definirSurfaceNommee('sc:' + nom, M, { couleur: fixe === 0 && remplir && val === 1 ? '#3FA877' : coulQ[q], alpha, pasUV: etat.maillage ? [pasQ[idxQ[libres[0]]], pasQ[idxQ[libres[1]]]] : [0, 0], maille: '#20201C', alphaMaille: 0.22, couper: false });
    };
    R.retirerSurfaces('sc');
    if (!plein || remplir || m < 0.999) { ajouterFace(0, 0, 'f0'); ajouterFace(0, 1, 'f1'); }
    ajouterFace(1, 0, 'f2'); ajouterFace(1, 1, 'f3');
    ajouterFace(2, 0, 'f4'); ajouterFace(2, 1, 'f5');
    // la coupe θ = θ0 : son contour
    R.retirerLignes('sc');
    const et = [];
    if (etat.reg.coupe) {
      const s = remplir ? 1 : s0;
      const bord = [];
      const n = 40;
      for (let i = 0; i <= n; i++) bord.push(positionM(pointTilde(s, i / n, 0, sMax), m));
      for (let i = 0; i <= n; i++) bord.push(positionM(pointTilde(s, 1, i / n, sMax), m));
      for (let i = n; i >= 0; i--) bord.push(positionM(pointTilde(s, i / n, 1, sMax), m));
      for (let i = n; i >= 0; i--) bord.push(positionM(pointTilde(s, 0, i / n, sMax), m));
      R.definirLignes('sc:coupe', [bord.filter(G.finie)], { couleur: '#0B6E43', largeur: 3.4, cachee: 'tirets', couper: false });
      // le demi-plan θ = θ0 lui-même, translucide
      const th0p = region.alpha + (region.beta - region.alpha) * s0;
      const b0 = bx[0];
      const q1max = Math.max(b0.max[0], 0.5) * 1.1;
      const qDemi = sys === 'cyl' ? (a, b) => [q1max * a, th0p, b0.min[2] + (b0.max[2] - b0.min[2]) * b] : (a, b) => [q1max * a, th0p, PI * b];
      R.definirSurfaceNommee('sc:demi', G.maillerParametrique((a, b) => positionM(qDemi(a, b), m), [0, 1, 6], [0, 1, sys === 'cyl' ? 4 : 24]), { couleur: '#3FA877', alpha: 0.17, couper: false, uni: 0.6 });
      const th0 = region.alpha + (region.beta - region.alpha) * s0;
      const c = positionM(pointTilde(s, 1, 1, sMax), m);
      if (G.finie(c)) et.push({ p: c, html: K('\\theta = ' + tx(th0)), classe: 'boite', dx: 0, dy: -16 });
    }
    vue.definirEtiquettes(et);
    const titre = m >= 0.999 ? K('E') + ' dans l’espace ' + K('xyz') : m <= 0.001 ? K('\\tilde{E}') + ' dans l’espace ' + K(sys === 'cyl' ? 'r\\theta z' : '\\rho\\theta\\phi') : K('\\tilde{E} \\to E') + ' : ' + fmt(m * 100, 0) + ' %';
    $('#titre-3d').innerHTML = titre;
  }
  // la coupe de la région par le demi-plan θ = θ0
  function dessinerCoupe(g) {
    if (etat.mode !== 'regions' || !region) return;
    const s0 = etat.reg.s0, th0 = region.alpha + (region.beta - region.alpha) * s0;
    // contour dans le demi-plan : horizontalement la distance à l'axe des z, verticalement z
    const vers = (q) => { const p = cart(region.sys, q); return [Math.hypot(p[0], p[1]), p[2]]; };
    const n = 60;
    const cotes = [
      [...Array(n + 1)].map((_, i) => vers(pointTilde(s0, i / n, 0))),
      [...Array(n + 1)].map((_, i) => vers(pointTilde(s0, 1, i / n))),
      [...Array(n + 1)].map((_, i) => vers(pointTilde(s0, 1 - i / n, 1))),
      [...Array(n + 1)].map((_, i) => vers(pointTilde(s0, 0, 1 - i / n))),
    ];
    const tous = cotes.flat().filter((p) => Number.isFinite(p[0]) && Number.isFinite(p[1]));
    if (!tous.length) return;
    let xmax = Math.max(...tous.map((p) => p[0])), zmin = Math.min(...tous.map((p) => p[1])), zmax = Math.max(...tous.map((p) => p[1]));
    xmax = Math.max(xmax, 0.5); zmin = Math.min(zmin, 0); zmax = Math.max(zmax, 0);
    const h = Math.max(xmax, zmax - zmin) * 0.14;
    g.fen = { xmin: -h, xmax: xmax + h, ymin: zmin - h, ymax: zmax + h };
    g.calculer();
    g.grilleAxes({ noms: ['r', 'z'] });
    g.chemin(cotes.flat(), { fill: 'rgba(14,137,84,.13)', stroke: 'none' }, null, true);
    // les côtés : couleur de la coordonnée constante
    const coul = region.sys === 'cyl' ? [COUL.z, COUL.r, COUL.z, COUL.r] : [COUL.rho, COUL.phi, COUL.rho, COUL.phi];
    cotes.forEach((c, i) => g.chemin(c, { stroke: coul[i], 'stroke-width': 3, 'stroke-linecap': 'round' }));
    if (region.sys === 'sph') {
      // les demi-droites φ = c et φ = d, en pâle
      for (const t of [0, 1]) {
        const q = pointTilde(s0, t, 1), phi = q[2];
        const Lr = Math.max(xmax, zmax - zmin) * 3;
        g.chemin([[0, 0], [Lr * Math.sin(phi), Lr * Math.cos(phi)]], { stroke: COUL.phi, 'stroke-width': 1.2, 'stroke-dasharray': '5 4', opacity: 0.6 });
      }
    }
    $('#tete-coupe').innerHTML = '<b>Coupe</b> par le demi-plan ' + K('\\theta = ' + tx(th0)) + '<span class="droite">' + legendeCoupe() + '</span>';
  }
  function legendeCoupe() {
    const s = region.sys === 'cyl' ? [[COUL.r, 'r = h(\\theta)'], [COUL.z, 'z = u(r, \\theta)']] : [[COUL.rho, '\\rho = g(\\theta, \\phi)'], [COUL.phi, '\\phi = \\text{cte}']];
    return s.map(([c, t]) => '<span style="--c:' + c + '"><span class="pastille-c"></span>' + K(t) + '</span>').join(' ');
  }
  function integraleRegion() {
    if (!region) return;
    const sys = region.sys, f = region.fx.f;
    const g3 = (q) => { const p = cart(sys, q); return f(p[0], p[1], p[2]); };
    let I;
    try {
      I = E.integrer((th) => {
        if (sys === 'cyl') {
          const h1 = region.c.f(0, th), h2 = region.d.f(0, th);
          return E.integrer((r) => {
            const u1 = region.e.f(r, th), u2 = region.f.f(r, th);
            return E.integrer((z) => g3([r, th, z]) * r, u1, u2, 3);
          }, h1, h2, 3);
        }
        const c = region.c.f(0, th), d = region.d.f(0, th);
        return E.integrer((phi) => {
          const g1 = region.e.f(0, th, 0, phi), g2 = region.f.f(0, th, 0, phi);
          return E.integrer((rho) => g3([rho, th, phi]) * rho * rho * Math.sin(phi), g1, g2, 3);
        }, c, d, 4);
      }, region.alpha, region.beta, 4);
    } catch (e) { I = NaN; }
    const T = (b) => E.tex(region[b].arbre);
    const un = Number.isFinite(E.valeurConstante(region.fx.arbre)) && E.valeurConstante(region.fx.arbre) === 1;
    const fTex = un ? '' : (sys === 'cyl' ? 'f(r\\cos\\theta,\\, r\\sin\\theta,\\, z)\\,' : 'f(\\rho\\sin\\phi\\cos\\theta,\\, \\dots)\\,');
    const corps = sys === 'cyl'
      ? '\\int_{' + T('a') + '}^{' + T('b') + '}\\!\\int_{' + T('c') + '}^{' + T('d') + '}\\!\\int_{' + T('e') + '}^{' + T('f') + '} ' + fTex + 'r \\, dz\\, dr\\, d\\theta'
      : '\\int_{' + T('a') + '}^{' + T('b') + '}\\!\\int_{' + T('c') + '}^{' + T('d') + '}\\!\\int_{' + T('e') + '}^{' + T('f') + '} ' + fTex + '\\rho^2\\sin\\phi \\, d\\rho\\, d\\phi\\, d\\theta';
    $('#formule-region').innerHTML = K((un ? 'V(E) = \\iiint_E dV' : '\\iiint_E ' + E.tex(region.fx.arbre) + '\\, dV') + ' = ' + corps, true);
    const jac = sys === 'cyl' ? 'Le jacobien de la transformation cylindrique est ' + K('\\mathcal{J} = r') + '.' : 'Le jacobien de la transformation sphérique est ' + K('\\mathcal{J} = -\\rho^2\\sin\\phi') + ', donc ' + K('|\\mathcal{J}| = \\rho^2\\sin\\phi') + '.';
    $('#resultat-region').innerHTML = Number.isFinite(I) ? K((un ? 'V(E)' : '\\iiint_E f\\,dV') + ' = ' + txa(I), true) + '<p class="indice">' + jac + ' Valeur calculée numériquement (quadrature de Gauss), reconnue exactement quand c’est une fraction, un multiple de ' + K('\\pi') + ' ou une racine.</p>' : 'L’intégrale n’a pas pu être calculée.';
    $('#resultat-region').classList.toggle('alerte', !Number.isFinite(I));
  }

  // ===========================================================================
  //  Onglet 4 : transformations du plan
  // ===========================================================================
  const PAIRES = [['u', 'v'], ['r', 'theta'], ['s', 't']];
  let plan = null;
  function compilerPlan() {
    const P0 = etat.pl;
    const errT = $('#erreur-t'), errD = $('#erreur-plan'), errF = $('#erreur-f2');
    [errT, errD, errF].forEach((e) => { e.hidden = true; });
    ['#champ-tx', '#champ-ty', '#champ-f2'].forEach((i) => $(i).classList.remove('invalide'));
    $('#champs-plan').querySelectorAll('input').forEach((i) => i.classList.remove('invalide'));
    const toutes = ['u', 'v', 'r', 'theta', 's', 't'];
    let ax, ay;
    try { ax = E.analyser(P0.tx, toutes); } catch (e) { $('#champ-tx').classList.add('invalide'); errT.innerHTML = K('x') + ' : ' + messageErreur(e, toutes); errT.hidden = false; return; }
    try { ay = E.analyser(P0.ty, toutes); } catch (e) { $('#champ-ty').classList.add('invalide'); errT.innerHTML = K('y') + ' : ' + messageErreur(e, toutes); errT.hidden = false; return; }
    const util = new Set([...E.variables(ax), ...E.variables(ay)]);
    const paire = PAIRES.find((p) => [...util].every((v) => p.includes(v)));
    if (!paire) { errT.innerHTML = 'Utilisez deux variables : ' + K('u') + ' et ' + K('v') + ', ou ' + K('r') + ' et ' + K('\\theta') + '.'; errT.hidden = false; return; }
    if (plan && plan.paire !== paire.join()) {
      // nouvelles variables : une région par défaut, le carré [0, 1]²
      Object.assign(P0, { ext: 0, a: '0', b: '1', g1: '0', g2: '1' });
      construireChampsPlan(paire);
    }
    const [U, V] = paire;
    const d = (a, v) => E.simplifier(E.deriver(a, v));
    const xu = d(ax, U), xv = d(ax, V), yu = d(ay, U), yv = d(ay, V);
    const J = E.simplifier({ t: '-', a: { t: '*', a: xu, b: yv }, b: { t: '*', a: xv, b: yu } });
    const C = (a) => E.compiler(a, [U, V]);
    const res = { paire: paire.join(), U, V, ax, ay, x: C(ax), y: C(ay), xu: C(xu), xv: C(xv), yu: C(yu), yv: C(yv), J, Jf: C(J), tJ: { xu, xv, yu, yv } };
    // la région : variable extérieure W ∈ [a, b], intérieure I ∈ [g1(W), g2(W)]
    const W = paire[P0.ext], I = paire[1 - P0.ext];
    try {
      const num = (k) => { const a = E.analyser(P0[k], []); return { arbre: a, v: E.valeurConstante(a) }; };
      const fn = (k) => { const a = E.analyser(P0[k], [W]); return { arbre: a, f: E.compiler(a, [W]) }; };
      let k = 'a';
      try { res.a = num('a'); k = 'b'; res.b = num('b'); k = 'g1'; res.g1 = fn('g1'); k = 'g2'; res.g2 = fn('g2'); } catch (e) {
        $('#champs-plan').querySelector('[data-borne="' + k + '"]').classList.add('invalide');
        throw Object.assign(new Error(), { msg: messageErreur(e, k.startsWith('g') ? [W] : []) });
      }
      if (!(res.b.v > res.a.v)) throw Object.assign(new Error(), { msg: 'Il faut que la borne inférieure de ' + K(E.GRECS[W] || W) + ' soit plus petite que la borne supérieure.' });
    } catch (e) { errD.innerHTML = e.msg || 'Région invalide.'; errD.hidden = false; return; }
    res.W = W; res.I = I;
    try { const af = E.analyser(P0.f, ['x', 'y']); res.f = { arbre: af, f: E.compiler(af, ['x', 'y']) }; } catch (e) {
      $('#champ-f2').classList.add('invalide'); errF.innerHTML = messageErreur(e, ['x', 'y']); errF.hidden = false;
      res.f = plan ? plan.f : { arbre: E.analyser('1', []), f: () => 1 };
    }
    // (U, V) d'un point de la région : t ∈ [0, 1] le long de W, w ∈ [0, 1] le long de I
    res.uv = (t, w) => {
      const Wv = res.a.v + (res.b.v - res.a.v) * t;
      const g1 = res.g1.f(Wv), g2 = res.g2.f(Wv);
      const Iv = g1 + (g2 - g1) * w;
      return P0.ext === 0 ? [Wv, Iv] : [Iv, Wv];
    };
    res.T = (u, v) => [res.x(u, v), res.y(u, v)];
    plan = res;
    // étendue de la région dans le plan uv et de son image
    const bU = [Infinity, -Infinity], bV = [Infinity, -Infinity], bX = [Infinity, -Infinity], bY = [Infinity, -Infinity];
    for (let i = 0; i <= 30; i++) for (let j = 0; j <= 30; j++) {
      const [u, v] = res.uv(i / 30, j / 30);
      if (!Number.isFinite(u) || !Number.isFinite(v)) continue;
      bU[0] = Math.min(bU[0], u); bU[1] = Math.max(bU[1], u); bV[0] = Math.min(bV[0], v); bV[1] = Math.max(bV[1], v);
      const [x, y] = res.T(u, v);
      if (Number.isFinite(x) && Number.isFinite(y)) { bX[0] = Math.min(bX[0], x); bX[1] = Math.max(bX[1], x); bY[0] = Math.min(bY[0], y); bY[1] = Math.max(bY[1], y); }
    }
    res.bU = bU; res.bV = bV; res.bX = bX; res.bY = bY;
    if (!P0.cel || P0.cel.paire !== res.paire) P0.cel = { paire: res.paire, uv: res.uv(0.55, 0.6) };
  }
  function construireChampsPlan(paire) {
    const P0 = etat.pl;
    paire = paire || (plan ? [plan.U, plan.V] : ['r', 'theta']);
    const W = paire[P0.ext], I = paire[1 - P0.ext];
    const tW = E.GRECS[W] || W, tI = E.GRECS[I] || I;
    const ligne = (v, b1, b2) => '<span class="lib">' + K(v) + '</span><div class="ligne-bornes"><input data-borne="' + b1 + '" type="text" spellcheck="false" autocomplete="off" value="' + Cadre.echapper(P0[b1]) + '"><span class="rel">' + K('\\le ' + v + ' \\le') + '</span><input data-borne="' + b2 + '" type="text" spellcheck="false" autocomplete="off" value="' + Cadre.echapper(P0[b2]) + '"></div>';
    const box = $('#champs-plan');
    box.innerHTML = ligne(tW, 'a', 'b') + ligne(tI, 'g1', 'g2');
    box.querySelectorAll('input').forEach((i) => {
      const appliquer = () => { etat.pl[i.dataset.borne] = i.value; compilerPlan(); majTout(); };
      i.addEventListener('change', appliquer);
      i.addEventListener('keydown', (e) => { if (e.key === 'Enter') appliquer(); });
    });
  }
  // grille de la région : courbes U = cte et V = cte (dans le plan uv)
  function grillePlan() {
    const res = plan, gu = G.graduations(res.bU[0], res.bU[1], 9).valeurs, gv = G.graduations(res.bV[0], res.bV[1], 9).valeurs;
    const dans = (u, v) => {
      const Wv = etat.pl.ext === 0 ? u : v, Iv = etat.pl.ext === 0 ? v : u;
      if (Wv < res.a.v - 1e-9 || Wv > res.b.v + 1e-9) return false;
      const g1 = res.g1.f(Wv), g2 = res.g2.f(Wv);
      return Iv >= Math.min(g1, g2) - 1e-9 && Iv <= Math.max(g1, g2) + 1e-9;
    };
    const lignes = (fixe, valeurs) => valeurs.map((c) => {
      const pts = [];
      const [l0, l1] = fixe === 0 ? res.bV : res.bU;
      const n = 140;
      for (let i = 0; i <= n; i++) {
        const t = l0 + (l1 - l0) * i / n;
        const [u, v] = fixe === 0 ? [c, t] : [t, c];
        pts.push(dans(u, v) ? [u, v] : null);
      }
      return pts;
    });
    return { U: lignes(0, gu), V: lignes(1, gv) };
  }
  function bordPlan(n) {
    n = n || 80;
    const pts = [];
    for (let i = 0; i <= n; i++) pts.push(plan.uv(i / n, 0));
    for (let i = 0; i <= n; i++) pts.push(plan.uv(1, i / n));
    for (let i = n; i >= 0; i--) pts.push(plan.uv(i / n, 1));
    for (let i = n; i >= 0; i--) pts.push(plan.uv(0, i / n));
    return pts;
  }
  const nomV = (v) => E.GRECS[v] || v;
  function dessinerUV(g) {
    if (etat.mode !== 'plan' || !plan) return;
    const { bU, bV, U, V } = plan;
    const hU = Math.max(0.1, (bU[1] - bU[0]) * 0.12), hV = Math.max(0.1, (bV[1] - bV[0]) * 0.12);
    g.fen = { xmin: Math.min(0, bU[0]) - hU, xmax: bU[1] + hU, ymin: Math.min(0, bV[0]) - hV, ymax: bV[1] + hV };
    g.calculer();
    g.grilleAxes({ noms: [nomV(U), nomV(V)], graduationsY: V !== 'theta' });
    if (V === 'theta') {
      // graduations en multiples de π/4 (ou π/2) sur l'axe des θ
      const pas = g.vis.ymax - g.vis.ymin > 3.5 ? PI / 2 : PI / 4;
      const ox = g.X(clamp(0, g.vis.xmin, g.vis.xmax));
      for (let k = Math.ceil(g.vis.ymin / pas); k * pas <= g.vis.ymax; k++) {
        if (!k) continue;
        g.el('line', { x1: ox - 3, x2: ox + 3, y1: g.Y(k * pas), y2: g.Y(k * pas), class: 'g-axe' });
        g.etiquette(g.vis.xmin, k * pas, K(E.texNombre(k * pas, { barre: true })), 'grad-pi', 0, 0).style.left = (ox - 6) + 'px';
      }
    }
    g.chemin(bordPlan(), { fill: 'rgba(219,163,38,.16)', stroke: '#9C7414', 'stroke-width': 1.6 }, null, true);
    const gr = grillePlan();
    gr.U.forEach((l) => g.chemin(l, { stroke: COUL.r, 'stroke-width': 1.3, opacity: 0.75 }));
    gr.V.forEach((l) => g.chemin(l, { stroke: COUL.theta, 'stroke-width': 1.3, opacity: 0.75 }));
    // la cellule
    const c = cellule();
    g.chemin(c.rect, { fill: 'rgba(14,137,84,.28)', stroke: COUL.vert, 'stroke-width': 2 }, null, true);
    g.poignee({
      x: c.u0, y: c.v0, couleur: COUL.vert, titre: 'Glisser la cellule',
      deplacer: (u, v) => { etat.pl.cel.uv = [clamp(u, g.vis.xmin, g.vis.xmax), clamp(v, g.vis.ymin, g.vis.ymax)]; gUV.redessiner(); gXY.redessiner(); indiceCellule(); },
    });
    $('#tete-uv').innerHTML = '<b>Plan ' + K(nomV(U) + nomV(V)) + '</b> : la région ' + K('\\tilde{D}') + '<span class="droite leg"><span style="--c:' + COUL.r + '"><span class="pastille-c"></span>' + K(nomV(U) + ' = \\text{cte}') + '</span><span style="--c:' + COUL.theta + '"><span class="pastille-c"></span>' + K(nomV(V) + ' = \\text{cte}') + '</span></span>';
  }
  function cellule() {
    const [u0, v0] = etat.pl.cel.uv;
    const du = G.pasJoli(plan.bU[1] - plan.bU[0], 10), dv = G.pasJoli(plan.bV[1] - plan.bV[0], 10);
    const rect = [[u0, v0], [u0 + du, v0], [u0 + du, v0 + dv], [u0, v0 + dv]];
    return { u0, v0, du, dv, rect };
  }
  function dessinerXY(g) {
    if (etat.mode !== 'plan' || !plan) return;
    const m = lisse(etat.pl.m);
    const T = (u, v) => { const p = plan.T(u, v); return [u + (p[0] - u) * m, v + (p[1] - v) * m]; };
    // fenêtre : de la région D̃ (m = 0) à son image D (m = 1)
    const b0 = [plan.bU, plan.bV], b1 = [plan.bX, plan.bY];
    const f = [0, 1].map((k) => [b0[k][0] + (b1[k][0] - b0[k][0]) * m, b0[k][1] + (b1[k][1] - b0[k][1]) * m]);
    const h = Math.max(f[0][1] - f[0][0], f[1][1] - f[1][0]) * 0.1 + 0.05;
    g.fen = { xmin: Math.min(0, f[0][0]) - h, xmax: Math.max(0, f[0][1]) + h, ymin: Math.min(0, f[1][0]) - h, ymax: Math.max(0, f[1][1]) + h };
    g.calculer();
    g.grilleAxes({ noms: m > 0.5 ? ['x', 'y'] : [nomV(plan.U), nomV(plan.V)] });
    const image = (pts) => pts.map((p) => (p ? T(p[0], p[1]) : null));
    g.chemin(image(bordPlan(120)), { fill: 'rgba(219,163,38,.16)', stroke: '#9C7414', 'stroke-width': 1.6 }, null, true);
    const gr = grillePlan();
    gr.U.forEach((l) => g.chemin(image(l), { stroke: COUL.r, 'stroke-width': 1.3, opacity: 0.75 }));
    gr.V.forEach((l) => g.chemin(image(l), { stroke: COUL.theta, 'stroke-width': 1.3, opacity: 0.75 }));
    // la cellule : son image (courbe) et le parallélogramme du jacobien
    const c = cellule();
    const cote = (a, b) => [...Array(13)].map((_, i) => [a[0] + (b[0] - a[0]) * i / 12, a[1] + (b[1] - a[1]) * i / 12]);
    const bordC = [...cote(c.rect[0], c.rect[1]), ...cote(c.rect[1], c.rect[2]), ...cote(c.rect[2], c.rect[3]), ...cote(c.rect[3], c.rect[0])];
    g.chemin(image(bordC), { fill: 'rgba(14,137,84,.3)', stroke: COUL.vert, 'stroke-width': 2 }, null, true);
    if (m > 0.98) {
      const o = plan.T(c.u0, c.v0);
      const a = [plan.xu(c.u0, c.v0) * c.du, plan.yu(c.u0, c.v0) * c.du], b = [plan.xv(c.u0, c.v0) * c.dv, plan.yv(c.u0, c.v0) * c.dv];
      g.chemin([o, [o[0] + a[0], o[1] + a[1]], [o[0] + a[0] + b[0], o[1] + a[1] + b[1]], [o[0] + b[0], o[1] + b[1]]], { stroke: '#1C1C1A', 'stroke-width': 1.3, 'stroke-dasharray': '4 3' }, null, true);
      g.fleche(o, [o[0] + a[0], o[1] + a[1]], { stroke: COUL.r, fill: COUL.r, 'stroke-width': 2 }, null, 7);
      g.fleche(o, [o[0] + b[0], o[1] + b[1]], { stroke: COUL.theta, fill: COUL.theta, 'stroke-width': 2 }, null, 7);
    }
    $('#tete-xy').innerHTML = m > 0.98 ? '<b>Plan ' + K('xy') + '</b> : ' + K('D = T(\\tilde{D})') : '<b>Déformation</b> ' + K('\\tilde{D} \\to D') + ' : ' + fmt(etat.pl.m * 100, 0) + ' %';
  }
  function aireImage(c) {
    // aire de l'image de la cellule (formule du lacet sur le bord)
    const cote = (a, b) => [...Array(40)].map((_, i) => [a[0] + (b[0] - a[0]) * i / 40, a[1] + (b[1] - a[1]) * i / 40]);
    const pts = [...cote(c.rect[0], c.rect[1]), ...cote(c.rect[1], c.rect[2]), ...cote(c.rect[2], c.rect[3]), ...cote(c.rect[3], c.rect[0])].map((p) => plan.T(p[0], p[1]));
    let A = 0;
    for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; A += p[0] * q[1] - q[0] * p[1]; }
    return Math.abs(A) / 2;
  }
  function indiceCellule() {
    if (!plan) return;
    const c = cellule();
    const J = plan.Jf(c.u0, c.v0);
    const U = nomV(plan.U), V = nomV(plan.V);
    $('#indice-cellule').innerHTML = 'La cellule verte : ' + K('\\Delta ' + U + '\\,\\Delta ' + V + ' = ' + tx(c.du) + ' \\times ' + tx(c.dv)) + ' en ' + K('(' + U + ', ' + V + ') = (' + fmt(c.u0, 2).replace(',', '{,}').replace('−', '-') + ',\\ ' + fmt(c.v0, 2).replace(',', '{,}').replace('−', '-') + ')') + '. Son image a une aire ' + K('\\approx ' + E.decimal(aireImage(c), 4)) + ', et ' + K('|\\mathcal{J}|\\,\\Delta ' + U + '\\,\\Delta ' + V + ' \\approx ' + E.decimal(Math.abs(J) * c.du * c.dv, 4)) + ' (le parallélogramme pointillé).';
  }
  function integralePlan() {
    if (!plan) return;
    const P0 = etat.pl, res = plan;
    const W = nomV(res.W), I = nomV(res.I);
    // |J| ou J (si J ≥ 0 sur la région)
    let minJ = Infinity;
    for (let i = 0; i <= 12; i++) for (let j = 0; j <= 12; j++) { const [u, v] = res.uv(i / 12, j / 12); const J = res.Jf(u, v); if (Number.isFinite(J)) minJ = Math.min(minJ, J); }
    const jTex = E.tex(res.J);
    const absJ = minJ >= -1e-12 ? jTex : '\\left|' + jTex + '\\right|';
    $('#formule-jacobien').innerHTML = K('\\mathcal{J} = \\frac{\\partial(x, y)}{\\partial(' + nomV(res.U) + ', ' + nomV(res.V) + ')} = \\begin{vmatrix} ' + E.tex(E.simplifier(res.tJ.xu)) + ' & ' + E.tex(E.simplifier(res.tJ.xv)) + ' \\\\ ' + E.tex(E.simplifier(res.tJ.yu)) + ' & ' + E.tex(E.simplifier(res.tJ.yv)) + ' \\end{vmatrix} = ' + jTex, true);
    const fUn = E.valeurConstante(res.f.arbre) === 1;
    let I2;
    try {
      I2 = E.integrer((Wv) => {
        const g1 = res.g1.f(Wv), g2 = res.g2.f(Wv);
        return E.integrer((Iv) => {
          const [u, v] = P0.ext === 0 ? [Wv, Iv] : [Iv, Wv];
          const [x, y] = res.T(u, v);
          return res.f.f(x, y) * Math.abs(res.Jf(u, v));
        }, g1, g2, 6);
      }, res.a.v, res.b.v, 6);
    } catch (e) { I2 = NaN; }
    const fTex = fUn ? '' : 'f\\big(x(' + nomV(res.U) + ',' + nomV(res.V) + '),\\, y(' + nomV(res.U) + ',' + nomV(res.V) + ')\\big)\\,';
    const jPar = /[+-]/.test(absJ.replace(/^-/, '')) && !absJ.startsWith('\\left|') ? '\\left(' + absJ + '\\right)' : absJ;
    const integr = fTex + (absJ === '1' ? '' : absJ.length < 40 ? jPar + '\\,' : '|\\mathcal{J}|\\,');
    $('#formule-plan').innerHTML = K((fUn ? 'A(D) = \\iint_D dA' : '\\iint_D ' + E.tex(res.f.arbre) + '\\, dA') + ' = \\int_{' + E.tex(res.a.arbre) + '}^{' + E.tex(res.b.arbre) + '}\\!\\int_{' + E.tex(res.g1.arbre) + '}^{' + E.tex(res.g2.arbre) + '} ' + (integr || '1\\,') + 'd' + I + '\\, d' + W, true);
    $('#resultat-plan').innerHTML = Number.isFinite(I2) ? K((fUn ? 'A(D)' : '\\iint_D f\\,dA') + ' = ' + txa(I2), true) : 'L’intégrale n’a pas pu être calculée.';
    $('#resultat-plan').classList.toggle('alerte', !Number.isFinite(I2));
    indiceCellule();
  }

  // ===========================================================================
  //  Commandes (curseurs) selon l'onglet
  // ===========================================================================
  let curseurs = [];
  function construireCommande() {
    curseurs.forEach((c) => c.arreter && c.arreter());
    const box = $('#commande');
    box.innerHTML = '';
    curseurs = [];
    const sys = etat.sys, S = SYS[sys];
    if (etat.mode === 'point' || etat.mode === 'surfaces') {
      const bornes = sys === 'cyl' ? [[0, etat.B], [0, TAU], [-etat.B, etat.B]] : [[0, etat.B], [0, TAU], [0, PI]];
      const types = sys === 'cyl' ? ['long', 'angle', 'long'] : ['long', 'angle', 'angle'];
      S.noms.forEach((nom, i) => {
        const c = Cadre.curseur({
          nom: S.tex[i], couleur: S.coul[i], min: bornes[i][0], max: bornes[i][1], valeur: etat.c[sys][i],
          format: (v) => K(txb(v)), arrondir: (v) => aimanter(v, types[i]), boucle: i === 1, duree: i === 1 ? 7000 : 5000,
          case: etat.mode === 'surfaces', actif: etat.surf[i], basculer: (oui) => { etat.surf[i] = oui; majTout(); },
          titreBalayer: 'Animer ' + nom,
          changer: (v) => { const c0 = etat.c[sys].slice(); c0[i] = v; definirPoint(c0, sys); majPoint(false); },
          parent: box,
        });
        curseurs.push(c);
      });
    } else if (etat.mode === 'regions') {
      const th = (s) => (region ? region.alpha + (region.beta - region.alpha) * s : 0);
      const cCoupe = Cadre.curseur({
        nom: '\\theta_0', couleur: COUL.theta, min: 0, max: 1, valeur: etat.reg.s0, case: true, actif: etat.reg.coupe,
        basculer: (oui) => { etat.reg.coupe = oui; majTout(); },
        format: (s) => K(txb(th(s))), titreBalayer: 'Construire le solide par révolution autour de l’axe des z',
        arrondir: (s) => { if (!region) return s; const d = region.beta - region.alpha; return clamp((aimanter(region.alpha + d * s, 'angle') - region.alpha) / d, 0, 1); },
        changer: (s) => { etat.reg.s0 = s; majRegionVue(); },
        parent: box,
      });
      // ▶ : le solide se construit en tournant autour de l'axe des z
      cCoupe.bouton.addEventListener('click', () => {
        if (cCoupe.anim) return;
        // la révolution recommence à θ = θ_min
        etat.reg.remplir = true;
        cCoupe.definir(0, true);
        etat.reg.s0 = 0;
        const cb = document.querySelector('#case-remplir');
        if (cb) cb.checked = true;
      }, true);
      const cM = Cadre.curseur({
        nom: '\\tilde{E} \\to E', couleur: COUL.vert, min: 0, max: 1, valeur: etat.reg.m, duree: 3200,
        format: (m) => fmt(m * 100, 0) + '&nbsp;%', titreBalayer: 'Transformer la boîte Ẽ en la région E',
        changer: (m) => { etat.reg.m = m; majRegionVue(true); },
        parent: box,
      });
      const lab = el('label', { class: 'bascule', title: 'Ne montrer le solide que jusqu’au demi-plan θ = θ₀' }, box, '<input type="checkbox" id="case-remplir"' + (etat.reg.remplir ? ' checked' : '') + '><span>Jusqu’à ' + K('\\theta_0') + '</span>');
      lab.querySelector('input').addEventListener('change', (e) => { etat.reg.remplir = e.target.checked; majTout(); });
      curseurs.push(cCoupe, cM);
    } else if (etat.mode === 'plan') {
      const cM = Cadre.curseur({
        nom: '\\tilde{D} \\to D', couleur: COUL.vert, min: 0, max: 1, valeur: etat.pl.m, duree: 3200,
        format: (m) => fmt(m * 100, 0) + '&nbsp;%', titreBalayer: 'Transformer la région D̃ en son image D',
        changer: (m) => { etat.pl.m = m; gXY.redessiner(); },
        parent: box,
      });
      el('p', { class: 'note-commande' }, box, 'Glissez la cellule verte dans le plan ' + K(plan ? nomV(plan.U) + nomV(plan.V) : 'uv') + ' : son image a une aire voisine de ' + K('|\\mathcal{J}|\\,\\Delta u\\,\\Delta v') + '.');
      curseurs.push(cM);
    }
  }

  // ===========================================================================
  //  Mises à jour
  // ===========================================================================
  function majPoint(depuisVue) {
    if (depuisVue) curseurs.forEach((c, i) => c.definir && etat.c[etat.sys][i] !== undefined && c.definir(etat.c[etat.sys][i], true));
    if (etat.mode === 'point') scenePoint(); else sceneSurfaces();
    gDessus.redessiner(); gDemi.redessiner();
    fiche();
    if (etat.mode === 'point') etapes();
  }
  function majRegionVue(seulement3D) {
    sceneRegion();
    if (!seulement3D) gCoupe.redessiner();
  }
  function appliquerDisposition() {
    const m = etat.mode;
    zone.dataset.dispo = m === 'regions' ? 'duo1' : m === 'plan' ? 'deux' : 'duo';
    $('#c3d').hidden = m === 'plan';
    $('#v-uv').hidden = m !== 'plan';
    $('#v-dessus').hidden = $('#v-demi').hidden = !(m === 'point' || m === 'surfaces');
    $('#v-coupe').hidden = m !== 'regions';
    $('#v-xy').hidden = m !== 'plan';
    $('#systeme').hidden = m === 'plan';
    $('#bascule-translucide').hidden = m !== 'regions';
    document.querySelectorAll('[data-pour]').forEach((c) => { c.hidden = !c.dataset.pour.split(' ').includes(m); });
    const S = SYS[etat.sys];
    $('#formule-point').innerHTML = K('(' + S.tex.join(', ') + ')');
    $('#formule-surfaces').innerHTML = K(S.tex[0] + ' = a,\\ \\theta = b,\\ ' + S.tex[2] + ' = c');
    $('#lib-curv').innerHTML = K('(' + S.tex.join(',') + ')');
  }
  function majTout() {
    appliquerDisposition();
    viderScene();
    if (etat.mode === 'point' || etat.mode === 'surfaces') {
      majPoint(false);
    } else if (etat.mode === 'regions') {
      sceneRegion(); gCoupe.redessiner(); integraleRegion();
    } else {
      gUV.redessiner(); gXY.redessiner(); integralePlan();
    }
  }
  function changerMode(m) {
    if (etat.mode === m) return;
    etat.mode = m;
    vue.opts.distance = m === 'regions' ? 4.6 : 4.2;
    ongl.choisir(m, true);
    if (m === 'regions') { construireChampsRegion(); compilerRegion(); }
    if (m === 'plan') { compilerPlan(); construireChampsPlan(); }
    construireCommande();
    construireExemples();
    majTout();
    if (m !== 'plan') vue.recadrer(0);
  }
  function changerSysteme(s) {
    if (etat.sys === s) return;
    etat.sys = s;
    seg.choisir(s, true);
    if (etat.mode === 'regions') { construireChampsRegion(); compilerRegion(); }
    construireCommande();
    construireExemples();
    majTout();
  }

  // ===========================================================================
  //  Exemples (diapositives de 6.4 et 7.2 à 7.5, manuel)
  // ===========================================================================
  const S3 = Math.sqrt(3), S2 = Math.SQRT2;
  const EXEMPLES = {
    point: [
      { titre: 'Section 7.2 (diapositives)', items: [
        { id: 'pc1', tex: '(3,\\,-3,\\,1) \\to (r,\\theta,z)', sys: 'cyl', cart: [3, -3, 1], titre: 'Exemple : les coordonnées cylindriques du point (3, −3, 1)' },
        { id: 'ps1', tex: '(0,\\,2\\sqrt{3},\\,2) \\to (\\rho,\\theta,\\phi)', sys: 'sph', cart: [0, 2 * S3, 2], titre: 'Exemple : les coordonnées sphériques du point (0, 2√3, 2)' },
      ] },
      { titre: 'Manuel', items: [
        { id: 'pc2', tex: '(r,\\theta,z) = (2,\\,\\tfrac{2\\pi}{3},\\,1)', sys: 'cyl', curv: [2, 2 * PI / 3, 1] },
        { id: 'pc3', tex: '(3,\\,-3,\\,-7)', sys: 'cyl', cart: [3, -3, -7] },
        { id: 'ps2', tex: '(\\rho,\\theta,\\phi) = (2,\\,\\tfrac{\\pi}{4},\\,\\tfrac{\\pi}{3})', sys: 'sph', curv: [2, PI / 4, PI / 3] },
        { id: 'ps3', tex: '(0,\\,2\\sqrt{3},\\,-2)', sys: 'sph', cart: [0, 2 * S3, -2] },
      ] },
    ],
    surfaces: [
      { titre: 'Section 7.2 : quelques surfaces', items: [
        { id: 'ss1', tex: '\\rho = 2,\\ \\theta = \\tfrac{\\pi}{4},\\ \\phi = \\tfrac{\\pi}{3}', sys: 'sph', curv: [2, PI / 4, PI / 3], titre: 'Sphère, demi-plan et cône (diapositive « Voici quelques exemples »)' },
        { id: 'ss2', tex: '\\rho = 3,\\ \\theta = \\tfrac{5\\pi}{6},\\ \\phi = \\tfrac{2\\pi}{3}', sys: 'sph', curv: [3, 5 * PI / 6, 2 * PI / 3], titre: 'Un cône tourné vers le bas (φ > π/2)' },
        { id: 'sc1', tex: 'r = 2,\\ \\theta = \\tfrac{\\pi}{3},\\ z = 1', sys: 'cyl', curv: [2, PI / 3, 1], titre: 'Cylindre, demi-plan et plan horizontal' },
        { id: 'sc2', tex: 'r = 3\\sqrt{2},\\ \\theta = \\tfrac{7\\pi}{4},\\ z = 1', sys: 'cyl', curv: [3 * S2, 7 * PI / 4, 1] },
      ] },
    ],
    regions: [
      { titre: 'Sections 7.2 et 7.3', items: [
        { id: 'r1', tex: '1 \\le r \\le 2,\\ 0 \\le z \\le 1', sys: 'cyl', bornes: { a: '0', b: '2pi', c: '1', d: '2', e: '0', f: '1' }, fx: '1', titre: 'Le cylindre troué (rectangle cylindrique) : V = 3π' },
      ] },
      { titre: 'Section 7.4', items: [
        { id: 'r2', tex: '0 \\le \\phi \\le \\tfrac{\\pi}{4},\\ 0 \\le \\rho \\le \\cos\\phi', sys: 'sph', bornes: { a: '0', b: '2pi', c: '0', d: 'pi/4', e: '0', f: 'cos(phi)' }, fx: '1', titre: 'Exemple 2 : le solide entre z = √(x² + y²) et x² + y² + z² = z (V = π/8)' },
      ] },
      { titre: 'Manuel et autres', items: [
        { id: 'r3', tex: '1 - r^2 \\le z \\le 4,\\ f = \\sqrt{x^2+y^2}', sys: 'cyl', bornes: { a: '0', b: '2pi', c: '0', d: '1', e: '1 - r^2', f: '4' }, fx: 'sqrt(x^2 + y^2)', titre: 'Sous le plan z = 4, au-dessus du paraboloïde z = 1 − x² − y², dans le cylindre x² + y² = 1' },
        { id: 'r4', tex: '0 \\le z \\le 4 - r^2', sys: 'cyl', bornes: { a: '0', b: '2pi', c: '0', d: '2', e: '0', f: '4 - r^2' }, fx: '1', titre: 'Sous le paraboloïde z = 4 − x² − y² (V = 8π)' },
        { id: 'r5', tex: '0 \\le \\rho \\le 2', sys: 'sph', bornes: { a: '0', b: '2pi', c: '0', d: 'pi', e: '0', f: '2' }, fx: '1', titre: 'La boule de rayon 2 (V = 32π/3)' },
        { id: 'r6', tex: '0 \\le \\theta \\le \\tfrac{\\pi}{2},\\ 0 \\le \\phi \\le \\tfrac{\\pi}{2}', sys: 'sph', bornes: { a: '0', b: 'pi/2', c: '0', d: 'pi/2', e: '1', f: '2' }, fx: '1', titre: 'Un huitième de coquille sphérique (1 ≤ ρ ≤ 2)' },
      ] },
    ],
    plan: [
      { titre: 'Section 6.4 : coordonnées polaires', items: [
        { id: 'q1', tex: '0 \\le r \\le 1', T: ['r cos(theta)', 'r sin(theta)'], ext: 1, d: ['0', '2pi', '0', '1'], f: '1', titre: 'Le disque unité (aire π)' },
        { id: 'q2', tex: '1 \\le r \\le 2,\\ 0 \\le \\theta \\le \\pi', T: ['r cos(theta)', 'r sin(theta)'], ext: 1, d: ['0', 'pi', '1', '2'], f: '3x + 4y^2', titre: 'Le demi-anneau de la diapositive ; ∬ (3x + 4y²) dA = 15π/2' },
        { id: 'q3', tex: 'r \\le \\cos 2\\theta', T: ['r cos(theta)', 'r sin(theta)'], ext: 1, d: ['-pi/4', 'pi/4', '0', 'cos(2theta)'], f: '1', titre: 'Une boucle de la rose à quatre pétales (aire π/8)' },
        { id: 'q4', tex: 'r \\le 2\\cos\\theta', T: ['r cos(theta)', 'r sin(theta)'], ext: 1, d: ['-pi/2', 'pi/2', '0', '2cos(theta)'], f: 'x^2 + y^2', titre: 'Dans le cercle x² + y² = 2x ; ∬ (x² + y²) dA = 3π/2' },
      ] },
      { titre: 'Section 7.5', items: [
        { id: 'q5', tex: 'x = r\\cos\\theta,\\ y = r\\sin\\theta', T: ['r cos(theta)', 'r sin(theta)'], ext: 1, d: ['0', 'pi/2', '1', '2'], f: '1', titre: 'La transformation polaire (figure Desmos de la section 7.5)' },
        { id: 'q6', tex: 'x = u^2 - v^2,\\ y = 2uv', T: ['u^2 - v^2', '2uv'], ext: 0, d: ['0', '1', '0', '1'], f: '1', titre: 'Le carré [0, 1] × [0, 1] ; aire de D = 8/3' },
        { id: 'q7', tex: 'x = 2u - v,\\ y = u + v', T: ['2u - v', 'u + v'], ext: 0, d: ['0', '1', '0', '1'], f: '1', titre: 'Une transformation linéaire : 𝒥 = 3' },
      ] },
    ],
  };
  let ex = null;
  function construireExemples() {
    const liste = EXEMPLES[etat.mode].map((g) => ({ titre: g.titre, items: g.items }));
    const box = $('#exemples');
    const nouveau = box.cloneNode(false);
    box.replaceWith(nouveau);
    ex = Cadre.exemples(nouveau, liste, choisirExemple);
    ex.marquer(etat.exemple);
  }
  function trouverExemple(id) {
    for (const mode in EXEMPLES) for (const g of EXEMPLES[mode]) for (const x of g.items) if (x.id === id) return { mode, x };
    return null;
  }
  function choisirExemple(id) {
    const tr = trouverExemple(id);
    if (!tr) return;
    const { mode, x } = tr;
    etat.exemple = id;
    if (mode === 'point' || mode === 'surfaces') {
      if (x.sys !== etat.sys) { etat.sys = x.sys; seg.choisir(x.sys, true); }
      const Pc = x.cart || nettoyer(cart(x.sys, x.curv));
      etat.B = Math.max(3, Math.ceil(Math.max(...Pc.map(Math.abs), x.curv ? x.curv[0] : 0, Math.hypot(Pc[0], Pc[1])) + 0.6));
      if (x.curv) definirPoint(x.curv.slice(), x.sys); else definirPoint(Pc);
      if (mode === 'surfaces') etat.surf = [true, true, true];
    } else if (mode === 'regions') {
      if (x.sys !== etat.sys) { etat.sys = x.sys; seg.choisir(x.sys, true); }
      Object.assign(etat.reg[x.sys], x.bornes);
      etat.reg.fx = x.fx; $('#champ-f3').value = x.fx;
      etat.reg.remplir = false; etat.reg.m = 1;
      { const a = E.valeurConstante(E.analyser(x.bornes.a, [])), b = E.valeurConstante(E.analyser(x.bornes.b, [])); etat.reg.s0 = b - a >= TAU - 1e-9 ? 0.75 : 0.5; }
      construireChampsRegion(); compilerRegion();
    } else {
      Object.assign(etat.pl, { tx: x.T[0], ty: x.T[1], ext: x.ext, a: x.d[0], b: x.d[1], g1: x.d[2], g2: x.d[3], f: x.f, cel: null });
      $('#champ-tx').value = x.T[0]; $('#champ-ty').value = x.T[1]; $('#champ-f2').value = x.f;
      plan = null;
      compilerPlan(); construireChampsPlan();
    }
    if (etat.mode !== mode) { etat.mode = mode; ongl.choisir(mode, true); construireExemples(); }
    vue.opts.distance = mode === 'regions' ? 4.6 : 4.2;
    ex.marquer(id);
    construireCommande();
    majTout();
    if (mode !== 'plan') vue.recadrer();
  }

  // ===========================================================================
  //  Saisies du panneau
  // ===========================================================================
  function lireNombre(i) {
    try { const v = E.valeurConstante(E.analyser(i.value, [])); if (v === null) throw new Error(); i.classList.remove('invalide'); return v; } catch (e) { i.classList.add('invalide'); return null; }
  }
  function brancherSaisies() {
    const err = $('#erreur-pt');
    const cartesiennes = () => {
      const v = ['#sx', '#sy', '#sz'].map((s) => lireNombre($(s)));
      if (v.some((x) => x === null)) { err.textContent = 'Tapez des nombres (par exemple 2sqrt(3) ou -3).'; err.hidden = false; return; }
      err.hidden = true;
      etat.B = Math.max(etat.B, Math.ceil(Math.max(...v.map(Math.abs)) + 1));
      definirPoint(v);
      construireCommande(); majTout();
    };
    const curvilignes = () => {
      const v = ['#s1', '#s2', '#s3'].map((s) => lireNombre($(s)));
      if (v.some((x) => x === null)) { err.textContent = 'Tapez des nombres (par exemple 7pi/4).'; err.hidden = false; return; }
      if (v[0] < 0) { $('#s1').classList.add('invalide'); err.textContent = 'La distance doit être positive ou nulle.'; err.hidden = false; return; }
      if (etat.sys === 'sph' && (v[2] < 0 || v[2] > PI + 1e-12)) { $('#s3').classList.add('invalide'); err.innerHTML = 'On prend ' + K('0 \\le \\phi \\le \\pi') + '.'; err.hidden = false; return; }
      err.hidden = true;
      v[1] = norm2pi(v[1]);
      etat.B = Math.max(etat.B, Math.ceil(Math.max(v[0], etat.sys === 'cyl' ? Math.abs(v[2]) : 0) + 1));
      definirPoint(v, etat.sys);
      construireCommande(); majTout();
    };
    ['#sx', '#sy', '#sz'].forEach((s) => { $(s).addEventListener('keydown', (e) => { if (e.key === 'Enter') cartesiennes(); }); $(s).addEventListener('change', cartesiennes); });
    ['#s1', '#s2', '#s3'].forEach((s) => { $(s).addEventListener('keydown', (e) => { if (e.key === 'Enter') curvilignes(); }); $(s).addEventListener('change', curvilignes); });
    const f3 = () => { etat.reg.fx = $('#champ-f3').value; compilerRegion(); majTout(); };
    $('#champ-f3').addEventListener('change', f3);
    $('#champ-f3').addEventListener('keydown', (e) => { if (e.key === 'Enter') f3(); });
    const tr = () => { etat.pl.tx = $('#champ-tx').value; etat.pl.ty = $('#champ-ty').value; etat.pl.f = $('#champ-f2').value; compilerPlan(); majTout(); };
    ['#champ-tx', '#champ-ty', '#champ-f2'].forEach((s) => { $(s).addEventListener('change', tr); $(s).addEventListener('keydown', (e) => { if (e.key === 'Enter') tr(); }); });
  }

  // ===========================================================================
  //  Démarrage
  // ===========================================================================
  const ongl = Cadre.onglets($('.onglets'), changerMode);
  const seg = Cadre.segments($('#systeme'), changerSysteme);
  Cadre.rendreMaths(document);
  Cadre.aide($('#btn-aide'), $('#aide'));
  Cadre.pleinEcran($('#btn-plein-ecran'));
  Cadre.panneau($('#btn-panneau'));
  document.querySelectorAll('.vues-rapides [data-vue]').forEach((b) => b.addEventListener('click', () => vue.regarder(b.dataset.vue)));
  $('#btn-recadrer').addEventListener('click', () => { if (etat.mode === 'plan') { gUV.redessiner(); gXY.redessiner(); } else vue.recadrer(); });
  $('#case-maillage').addEventListener('change', (e) => { etat.maillage = e.target.checked; majTout(); });
  $('#case-translucide').addEventListener('change', (e) => { etat.translucide = e.target.checked; majTout(); });
  $('#case-rotation').addEventListener('change', (e) => vue.tourner(e.target.checked));
  $('#champ-tx').value = etat.pl.tx; $('#champ-ty').value = etat.pl.ty;
  brancherSaisies();
  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea, select') && e.target.type !== 'range' && e.target.type !== 'checkbox') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (['1', '2', '3', '4'].includes(k)) changerMode(['point', 'surfaces', 'regions', 'plan'][+k - 1]);
    else if (k === 'c' && etat.mode !== 'plan') changerSysteme('cyl');
    else if (k === 's' && etat.mode !== 'plan') changerSysteme('sph');
    else if (k === 'f') { if (etat.mode !== 'plan') vue.recadrer(); }
    else if (k === 'r') { const c = $('#case-rotation'); c.checked = !c.checked; vue.tourner(c.checked); }
    else if (k === 'm') { const c = $('#case-maillage'); c.checked = !c.checked; etat.maillage = c.checked; majTout(); }
    else if (k === 't' && etat.mode === 'regions') { const c = $('#case-translucide'); c.checked = !c.checked; etat.translucide = c.checked; majTout(); }
    else if (k === 'p') $('#btn-panneau').click();
    else if (k === ' ') {
      e.preventDefault();
      const c = etat.mode === 'regions' ? curseurs[1] : etat.mode === 'plan' ? curseurs[0] : curseurs[1];
      if (c && c.bouton) c.bouton.click();
    } else return;
  });

  definirPoint(etat.c.cyl.slice(), 'cyl');
  construireCommande();
  construireExemples();
  majTout();
  vue.recadrer(0);
  // pour les tests
  window.__coord = { etat, choisirExemple, changerMode, changerSysteme, region: () => region, plan: () => plan, P, curseurs: () => curseurs, vue };
})();
