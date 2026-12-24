/*
 * FoilYeux — la vue à travers les yeux du rider (cinquième caméra du jeu : R.camMode === FoilYeux.MODE)
 * ------------------------------------------------------------------
 * L'œil est posé dans la tête du rider que dessine js/render.js (poserRider) : il en suit donc tous les mouvements. Le regard, lui, va où
 * va le rider : il devance les virages, garde l'horizon presque droit, et le joueur le tourne au stick droit ou à la souris (R.camOrb).
 *   viser      où est l'œil et où il regarde, à chaque image ; la chute, le plongeon et le retour à la surface
 *   passeSoi   le corps, la wing et la planche du joueur, vus de tout près : un tracé à part, avec sa propre profondeur (de 4 cm à 14 m).
 *              Le corps est un modèle plus fin, sans la tête (js/corps_yeux.js, chargé à la première utilisation) ; la montre est au poignet gauche.
 *   plonge, verre   le bleu sous la surface ; les gouttes et la nappe d'eau sur les lunettes (embruns : ce qui les mouille)
 * Ce que le rider entend se règle dans js/game.js (updateAudio, ouir) ; ce qu'il lit à l'écran, dans js/hud.js (visiere).
 */
(function (root) {
  'use strict';
  var F = root.FoilFormes, K = root.FoilCorps, DEG = Math.PI / 180, MODE = 4, PRES = 0.05;                     // PRES : la part de la profondeur réservée à ce qui est tout près
  var add = F.add, sub = F.sub, scl = F.scl, mad = F.mad, dot = F.dot, cross = F.cross, nrm = F.nrm, lerp = F.lerp, clamp = F.clamp, smooth = F.smooth, basis = F.basis;
  function wrap(a) { return Math.atan2(Math.sin(a), Math.cos(a)); }
  function vers(x, but, dt, tau) { return x + (but - x) * (1 - Math.exp(-dt / tau)); }
  function versA(x, but, dt, tau) { return x + wrap(but - x) * (1 - Math.exp(-dt / tau)); }

  // ------------------------------------------------------------------
  // Le regard
  // ------------------------------------------------------------------
  // o : { cap, tan : où regarde le rider de lui-même ; av : ce que son regard prend d'avance dans un virage ; roul : ce qu'il laisse passer de la gîte ;
  //       h : la hauteur de l'œil, adoucie ; champ ; oeil, dir, haut : la dernière visée ; chute, sous, nappe, G : la chute et l'eau sur les lunettes }
  function neuf() { return { orb: [0, 0], cap: 0, tan: 0, av: 0, roul: 0, h: null, champ: 0, oeil: null, chute: null, sous: 0, nappe: 0, G: [], t: 0, tG: 0, sec: 0 }; }
  function direction(cap, tan) { return [Math.sin(cap) * Math.cos(tan), Math.sin(tan), -Math.cos(cap) * Math.cos(tan)]; }

  // Champ vertical : large, comme le regard ; jamais plus de 112° en largeur, ni moins de 50° dans une fenêtre en hauteur
  function champ(v, asp) {
    var t = Math.tan(v * DEG / 2), h = t * asp, m = Math.tan(56 * DEG), n = Math.tan(25 * DEG);
    if (h > m) t = m / asp; else if (h < n) t = Math.min(n / asp, Math.tan(46 * DEG));
    return 2 * Math.atan(t);
  }

  function viser(R, sim, view, origin, O, seaY, dt) {
    var tel = sim.tel, f = R.moi, q = f.sq, o = R.oeil, net = view.snap || !o, orb, psi = tel.heading, v = tel.speed || 0, swim = tel.posture === 'swim', chute = !!sim.crashed, pm, w, k;
    if (!o) o = R.oeil = neuf();
    o.t += dt; orb = o.orb; for (w = 0; w < 2; w++) orb[w] = net ? R.camOrb[w] : vers(orb[w], R.camOrb[w], dt, 0.055);      // la tête a de l'inertie
    function mer(x, z) { return sim.eta(x + origin[0], z + origin[2]); }

    // ----- où regarde le rider : là où il va. En virage, il regarde déjà la sortie ; dans l'eau, la planche.
    var vdir = Math.atan2(sim.v[0], -sim.v[2]), capT = v > 1.5 ? psi + 0.5 * clamp(wrap(vdir - psi), -0.3, 0.3) : psi, avT = clamp((tel.psiDot || 0) * 0.42, -0.42, 0.42), tanT, roulT = 0.28 * (tel.roll || 0);
    if (swim || chute) {
      pm = swim && tel.mountT > 0 ? smooth(1 - tel.mountT / (tel.mountDur || 1.6)) : 0;
      var cx = O[0] + 0.55 * Math.sin(psi) - q.c[0], cz = O[2] - 0.55 * Math.cos(psi) - q.c[2];
      capT = pm < 1 ? psi + wrap(Math.atan2(cx, -cz) - psi) * (1 - pm) * 0.80 : psi; avT = 0; tanT = lerp(-5, -20, Math.sin(pm * Math.PI)) * DEG; roulT = 0.035 * Math.sin(sim.t * 1.7);
    } else tanT = (tel.kn > 0.5 ? -17 : (tel.flying ? lerp(-15, -20, clamp(tel.flag || 0, 0, 1)) : -18)) * DEG + 0.25 * clamp(tel.pitch || 0, -0.2, 0.2);
    if (net) { o.cap = capT; o.av = avT; o.tan = tanT; o.roul = roulT; o.h = null; }
    o.cap = versA(o.cap, capT, dt, swim ? 0.45 : 0.16); o.av = vers(o.av, avT, dt, 0.28); o.tan = vers(o.tan, tanT, dt, 0.45); o.roul = vers(o.roul, roulT, dt, 0.11);
    // le foil qui ventile ou qui décroche se sent jusque dans la tête
    var tr = Math.min(1, 0.5 * (tel.breach || 0) + 0.8 * Math.max(0, (tel.stall || 0) - 0.3)) * (tel.flying ? 1 : 0), dtr = 0.0045 * tr * Math.sin(sim.t * 71), rtr = 0.0055 * tr * Math.sin(sim.t * 57 + 1);

    // ----- l'œil, au bout du cou. En regardant devant, le rider penche la tête au vent, à côté de son bras avant et de la wing ; quand il se tourne
    // vers elle, ou baisse les yeux, sa tête revient devant sa poitrine : c'est elle qu'il voit alors, et ses mains.
    var cap = o.cap + o.av + orb[0], tan = clamp(o.tan + orb[1] + dtr, -80 * DEG, 72 * DEG), d = direction(cap, tan), dr = [Math.cos(cap), 0, Math.sin(cap)], up = cross(dr, d), lat = [Math.cos(psi), 0, Math.sin(psi)];
    o.cote = net || !o.cote ? tel.sigma : vers(o.cote, tel.sigma, dt, 0.3);
    var tourne = Math.max(smooth((orb[0] * o.cote - 0.35) / 0.9), smooth((Math.abs(orb[0]) - 1.2) / 0.8), smooth((-tan - 0.60) / 0.55)), dehors = swim || chute ? 0 : (1 - tourne) * (1 - f.leveY / 1.15) * (1 - 0.40 * clamp(2 * (tel.kn || 0), 0, 1)) * (tel.kn > 0.5 ? smooth(1 - f.leveY / 0.5) : 1);      // (à genoux, il fait face à la route : la tête reste entre les deux bras)
    var oeil = mad(mad(mad(q.c, q.th, -0.045), up, 0.060), d, lerp(0.095, 0.02, dehors)); oeil = add(mad(oeil, lat, -0.20 * o.cote * dehors), [0, 0.05 * dehors, 0]);
    if (!swim && !chute) oeil = mad(oeil, q.a, 0.07 * smooth((-tan - 0.60) / 0.55));                      // on se penche un peu pour regarder ses pieds
    // se lever, se remettre à genoux, revenir sur la planche : la tête y va, elle n'y saute pas
    w = sub(oeil, O); if (!net && !chute && o.rel && dt < 0.2) { dr = sub(w, o.rel); k = Math.sqrt(dot(dr, dr)); if (k > 0.075) { o.glD = sub(o.relV, w); o.glT = 0; o.glN = clamp(0.25 + 0.6 * k, 0.28, 0.75); } } else o.glD = null;
    o.rel = w; if (o.glD) { o.glT += dt; k = 1 - smooth(o.glT / o.glN); if (k > 0) oeil = mad(oeil, o.glD, k); else o.glD = null; } o.relV = sub(oeil, O);
    // les jambes et la nuque amortissent le clapot : l'œil suit la hauteur de la tête avec un léger retard, de 3,5 cm au plus
    if (o.h === null || Math.abs(o.h - oeil[1]) > 0.6) o.h = oeil[1];
    o.h = clamp(vers(o.h, oeil[1], dt, 0.055), oeil[1] - 0.035, oeil[1] + 0.035); oeil[1] = o.h;

    var roul = o.roul + rtr;
    if (chute && !o.tombe && o.oeil && !net) basculer(o, sim);
    if (!chute && !swim && o.chute) { o.chute = null; o.sous = 0; }                                       // remis debout sur la planche avant d'avoir refait surface
    if (o.tombe && !chute && !swim) o.nappe = Math.max(o.nappe, 0.8);
    o.tombe = chute; o.vole = false; w = tomber(o, sim, oeil, cap, tan, roul, origin, dt); o.cache = !!o.chute; if (w) { oeil = w.oeil; d = w.dir; roul = w.roul; }
    // jamais sous la surface (le bleu du plongeon est un voile : plonge), ni sous une dune
    w = mer(oeil[0], oeil[2]); o.auRas = oeil[1] - w; if (oeil[1] < w + 0.12) oeil[1] = w + 0.12;
    if (sim.lieu) { w = sim.lieu.alt(oeil[0] + origin[0], oeil[2] + origin[2]) + 0.35; if (oeil[1] < w) oeil[1] = w; }
    embruns(o, sim, dt, cap);
    w = add(oeil, [origin[0], 0, origin[2]]); if (o.oeil && !net && dt > 0 && !o.chute) { var vv = scl(sub(w, o.oeil), 1 / dt); if (dot(vv, vv) < 900) o.vit = o.vit ? add(scl(o.vit, 0.8), scl(vv, 0.2)) : vv; }

    // la vitesse ouvre un peu le regard
    o.champ = net || !o.champ ? 76 : vers(o.champ, 76 + 5 * clamp((v - 5) / 7, 0, 1), dt, 0.6);
    R.camPos = oeil; R.camTgt = add(oeil, d); R.lastOrigin = origin; R.camYaw = o.cap; R.camEl0 = 0.25; o.oeil = w; o.dir = d;
    dr = nrm(cross(d, [0, 1, 0])); up = cross(dr, d); up = add(scl(up, Math.cos(roul)), scl(dr, Math.sin(roul)));                     // gîte à tribord : la tête penche à tribord
    var fov = champ(o.champ, R.aspect); R.cadre(oeil, R.camTgt, fov, swim || chute ? 0.10 : 0.3, up);
    // la même vue, pour ce qui est tout près : de 4 cm à 14 m
    R.vpPres = R.vpPres || new Float32Array(16); R.projP = R.projP || new Float32Array(16); F.mul(R.vpPres, F.perspective(R.projP, fov, R.aspect, 0.04, 14), R.view);
    // la dernière pose debout, telle qu'on la voyait : au début d'une chute, c'est encore elle que l'on a sous les yeux
    if (!chute && !swim && f.os) { w = o.pose = o.pose || { os: new Float32Array(f.os.length), vp: new Float32Array(16), cam: null }; w.os.set(f.os); w.vp.set(R.vpPres); w.cam = oeil; w.P = [poignet(q, 0), poignet(q, 1)]; }
    // le niveau de l'eau autour du rider, comme un plan : ce qui est dessous n'est pas dessiné par-dessus l'eau
    var ax = q.H[0], az = q.H[2], e0 = mer(ax, az), ex = (mer(ax + 0.9, az) - mer(ax - 0.9, az)) / 1.8, ez = (mer(ax, az + 0.9) - mer(ax, az - 0.9)) / 1.8;
    R.planEau = [ex, ez, e0 - ex * ax - ez * az, 1];
  }

  // ------------------------------------------------------------------
  // La chute, vue de l'intérieur : l'œil part de là où il était, sur son élan, tombe, passe sous l'eau, et refait surface à côté de la planche.
  //   0 → t1 : la chute (le temps de tomber de cette hauteur) ; t1 → t2 : dessous ; ensuite l'eau ruisselle sur les lunettes.
  // Le corps dessiné par js/render.js, lui, est dans l'eau dès le début : on ne le montre pas avant d'avoir refait surface (o.cache).
  // ------------------------------------------------------------------
  var DESSOUS = 1.05;
  function tomber(o, sim, tete, cap, tan, roul, origin, dt) {
    var c = o.chute, h, k, p, vy; if (!c || !sim) return null;
    c.t += dt; o.vole = c.t < c.t1;
    if (o.vole) {
      k = smooth(c.t / c.t1); vy = c.v[1] * c.t - 4.905 * c.t * c.t;
      p = [c.e[0] + c.v[0] * c.t * 0.85 - origin[0], c.e[1] + vy, c.e[2] + c.v[2] * c.t * 0.85 - origin[2]];
      return { oeil: p, dir: direction(c.cap + 0.45 * c.cote * k, lerp(c.tan, -0.62, k)), roul: c.roul + 0.75 * c.cote * k };
    }
    if (!c.mouille) { c.mouille = true; o.sous = 1; o.bulles = 1; o.nappe = 0; o.G.length = 0; o.plouf = (o.plouf || 0) + 1; }
    k = clamp((c.t - c.t1) / DESSOUS, 0, 1); h = 1 - smooth(k * 1.25);
    o.bulles = Math.max(0.12, 1 - 1.15 * k);
    if (k >= 1) {                                                                                         // la tête sort : tout ruisselle
      o.chute = null; o.nappe = 1; o.sortie = (o.sortie || 0) + 1; for (k = 0; k < 24; k++) goutte(o, 0.020 + 0.050 * Math.pow(Math.random(), 2), 1.4 + 3.2 * Math.random());
      return null;
    }
    return { oeil: tete, dir: direction(cap + (0.45 * c.cote + wrap(c.cap - cap)) * h, tan - 0.55 * h + 1.05 * Math.sin(Math.PI * Math.min(1, k * 1.06))), roul: roul + (0.75 * c.cote) * h + 0.10 * Math.sin(k * 9) };
  }
  // le début d'une chute : d'où l'on part, à quelle vitesse, de quel côté on tombe, et combien de temps on met à toucher l'eau
  function basculer(o, sim) {
    var v = o.vit || [0, 0, 0], h = Math.max(0.15, o.oeil[1] - sim.eta(o.oeil[0], o.oeil[2])), g = 9.81, vy = clamp(v[1], -2, 1.4), n = Math.max(1, Math.sqrt(v[0] * v[0] + v[2] * v[2]) / 11), r = sim.tel.roll || 0;
    o.chute = { t: 0, e: o.oeil, v: [v[0] / n, vy, v[2] / n], cap: Math.atan2(o.dir[0], -o.dir[2]), tan: Math.asin(clamp(o.dir[1], -1, 1)), roul: o.roul, cote: Math.abs(r) > 0.14 ? (r > 0 ? 1 : -1) : -(sim.tel.sigma || 1), t1: clamp((vy + Math.sqrt(vy * vy + 2 * g * h)) / g, 0.22, 0.66), mouille: false };
  }

  // ------------------------------------------------------------------
  // Ce qui mouille les lunettes. Les gouttes : place (x : de -1 à 1 sur la largeur, y : de -1 à 1 sur la hauteur), rayon (en demi-hauteurs), graine, âge, vie.
  // ------------------------------------------------------------------
  var GMAX = 46;
  function goutte(o, r, vie, x, y) { if (o.G.length >= GMAX) o.G.shift(); o.G.push({ x: x === undefined ? -1 + 2 * Math.random() : x, y: y === undefined ? -0.95 + 1.9 * Math.random() : y, r: r, s: Math.random() * 40, t: 0, v: vie, vx: 0, vy: 0, d: 0 }); }
  function pluie(o, n, r) { for (var i = 0; i < n; i++) goutte(o, r * (0.45 + 0.9 * Math.random()), 2.2 + 3 * Math.random()); }
  function embruns(o, sim, dt, cap) {
    var t = sim.tel, v = t.speed || 0, vol = !!t.flying, nage = t.posture === 'swim' && !sim.crashed, taux, i, g, L = o.G, W = sim.env || {}, coule, lat, k;
    // d'où elles viennent : l'étrave qui tape tant que la planche touche l'eau, le mât qui ventile ; en vol, presque rien
    taux = nage ? 0.35 : (vol ? 0.05 + 1.3 * Math.min(1, t.breach || 0) + 0.10 * clamp(((W.windSpeed || 0) - 9) / 5, 0, 1) : 0.75 * clamp((v - 1.8) / 2.5, 0, 1) * clamp((t.support || 0) / 350, 0.3, 1.2));
    if (!sim.crashed && Math.random() < taux * dt) goutte(o, 0.011 + 0.022 * Math.random() * Math.random(), 2.4 + 3 * Math.random());
    if (o.vol && !vol && !sim.crashed && v > 2.2) pluie(o, 7, 0.026);                                     // la planche retombe
    o.vol = vol;
    o.laveT = Math.max(0, (o.laveT || 0) - dt);
    if (nage && o.auRas < 0.055 && !o.laveT) { o.laveT = 1.5; o.nappe = Math.max(o.nappe, 0.62); pluie(o, 5, 0.034); }      // une vague passe sur la tête
    if (o.chute) return;
    if (o.sous > 0) o.sous = Math.max(0, o.sous - dt / 0.17);
    o.nappe = Math.max(0, o.nappe - dt / (o.nappe > 0.5 ? 1.0 : 1.5));
    // elles coulent par à-coups, poussées de côté par le vent apparent, en laissant de petites gouttes derrière elles
    lat = clamp((t.aws || 0) * Math.sin((t.heading || 0) + (t.awa || 0) + Math.PI - cap) / 14, -1, 1);
    for (i = 0; i < L.length; i++) {
      g = L[i]; g.t += dt; coule = g.r > 0.019 ? clamp((g.r - 0.016) / 0.045, 0.1, 1) * (0.35 + 0.65 * Math.max(0, Math.sin(g.t * (2.2 + 0.09 * g.s) + g.s))) : 0;
      g.vy += (-0.95 * coule - g.vy) * Math.min(1, dt * 7); g.vx += (0.30 * lat * (0.15 + coule) - g.vx) * Math.min(1, dt * 7); g.x += g.vx * dt; g.y += g.vy * dt; g.d += Math.abs(g.vy) * dt;
      if (g.d > 0.075 && g.r > 0.024 && L.length < GMAX) { g.d = 0; k = g.r * (0.22 + 0.16 * Math.random()); goutte(o, k, 0.9 + 1.3 * Math.random(), g.x + 0.01 * (Math.random() - 0.5), g.y + g.r); g.r *= 0.955; }
      if (g.t > g.v || g.y < -1.12 || Math.abs(g.x) > 1.08) L.splice(i--, 1);
    }
  }

  // ------------------------------------------------------------------
  // Le corps du joueur, sa wing et sa planche, vus de ses yeux
  // ------------------------------------------------------------------
  var etat = 0, attente = [];                                                                             // js/corps_yeux.js : 0 pas demandé, 1 en route, 2 là, 3 introuvable
  function charger(fait) {
    if (fait) attente.push(fait);
    if (root.FoilCorpsModele.niveaux[2]) etat = 2;
    if (etat >= 2) { fin(); return; }
    if (etat === 1 || !root.document) return;
    etat = 1; var s = root.document.createElement('script'); s.src = 'js/corps_yeux.js';
    s.onload = function () { etat = root.FoilCorpsModele.niveaux[2] ? 2 : 3; fin(); }; s.onerror = function () { etat = 3; fin(); }; root.document.head.appendChild(s);
  }
  function fin() { var L = attente; attente = []; L.forEach(function (g) { g(etat === 2); }); }

  // Le maillage sans la tête : le modèle fin s'il est là, sinon le modèle ordinaire dont on retire les triangles de la tête et du cou.
  // tete : l'inverse, la tête seule (pour l'ombre portée).
  function maillages(R) {
    var gl = R.gl, Y = R.yeux; if (!Y || Y.gl !== R.tex) Y = R.yeux = { gl: R.tex, fin: null, corps: null, tete: null };      // (R.tex change quand la carte graphique a tout perdu)
    if (!Y.corps) {
      var D = K.decoder(0), o = new Uint8Array(D.v), A = [], B = [], i, k, b, s;
      function deTete(s) { var t = 0; for (b = 0; b < 4; b++) if (o[s * 28 + 20 + b] === 5 || o[s * 28 + 20 + b] === 4) t += o[s * 28 + 24 + b]; return t > 150; }
      for (i = 0; i < D.ix.length; i += 3) { s = 0; for (k = 0; k < 3; k++) if (deTete(D.ix[i + k])) s++; (s === 3 ? B : A).push(D.ix[i], D.ix[i + 1], D.ix[i + 2]); }
      Y.corps = R.meshOs({ v: D.v, ix: new Uint16Array(A) }); Y.tete = { b: Y.corps.b, ix: gl.createBuffer(), n: B.length };
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, Y.tete.ix); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(B), gl.STATIC_DRAW);
    }
    if (!Y.fin && root.FoilCorpsModele.niveaux[2]) Y.fin = R.meshOs(K.decoder(2)); else if (!Y.fin) charger();
    return Y;
  }

  // Ce qui n'existe que vu de près : la wing détaillée (une par rider que l'on voit de l'intérieur), les poignets de la combinaison, la montre.
  var GRIS = [0.34, 0.62, 0, 0.06], VERNI = [1.3, 0.22, 0, 0], CAOUTCHOUC = [0.5, 0.52, 0, 0.04], ID = [0, 0, 0];
  function wing(R, f, geo) {
    var W = f.mFin, cle = geo.key + '|' + f.livree.nom; if (W && W.cle === cle) return W.m;
    if (W) R.free(W.m); f.mFin = { cle: cle, m: R.mesh(F.buildWing(geo, false, f.livree, true)) }; return f.mFin.m;
  }
  // une surface de révolution un peu aplatie : profil = [[le long, rayon]], (a, b) : ce qu'elle a de large et d'épais
  function tour(mb, profil, a, b, col, n, axe) {
    var P = profil.map(function (p) { var q = [], k, t; for (k = 0; k < n; k++) { t = 2 * Math.PI * k / n; q.push(axe ? [p[1] * a * Math.cos(t), p[1] * b * Math.sin(t), p[0]] : [p[1] * a * Math.cos(t), p[0], p[1] * b * Math.sin(t)]); } return q; });
    mb.nappe(P, col, { ferme: true, sens: 1 });
  }
  function accessoires(R) {
    var Y = R.yeux, mb, gl = R.gl, k, t, V, n = 48; if (Y.poignet) return Y;
    // le bas de la manche : un poignet serré, qui cache le bord du néoprène (repère de l'avant-bras : le long, 0 au coude)
    mb = new F.MeshBuilder(); tour(mb, [[0.2190, 0.965], [0.2200, 1.015], [0.2240, 1.03], [0.2380, 1.01], [0.2440, 0.985], [0.2468, 0.93], [0.2472, 0.86], [0.2455, 0.70]], 0.0352, 0.0306, function (i) { return i === 2 ? [0.20, 0.22, 0.25] : [0.13, 0.145, 0.175]; }, 40); Y.poignet = R.mesh(mb);
    // la montre, au poignet gauche. Repère : x vers la droite de l'écran, y vers le haut (la main), z vers celui qui la lit ; l'axe du bras est à z = 0
    mb = new F.MeshBuilder(); var noir = [0.045, 0.05, 0.058], acier = [0.30, 0.32, 0.34];
    tour(mb, [[-0.0112, 0.96], [-0.0118, 1.02], [-0.0085, 1.055], [0.0085, 1.055], [0.0118, 1.02], [0.0112, 0.96]], 0.0384, 0.0342, noir, 44);
    Y.bracelet = R.mesh(mb); mb = new F.MeshBuilder();
    tour(mb, [[0.0318, 0.0205], [0.0340, 0.0222], [0.0368, 0.0232], [0.0410, 0.0232], [0.0430, 0.0226], [0.0442, 0.0212], [0.0442, 0.0196], [0.0434, 0.0188]], 1, 1, function (i) { return i === 4 || i === 5 ? acier : [0.10, 0.11, 0.12]; }, n, true);
    [0.55, 0, -0.55, Math.PI - 0.55, Math.PI + 0.55].forEach(function (a) { mb.tube([0.0225 * Math.cos(a), 0.0225 * Math.sin(a), 0.0390], [0.0250 * Math.cos(a), 0.0250 * Math.sin(a), 0.0390], 0.0021, 0.0019, acier, 10); mb.tuyau([[0.0243 * Math.cos(a), 0.0243 * Math.sin(a), 0.0390], [0.0252 * Math.cos(a), 0.0252 * Math.sin(a), 0.0390]], 0.0021, acier, 10); });
    Y.boitier = R.mesh(mb);
    // l'écran : un disque, (x, y, z, u, v)
    V = []; for (k = 0; k < n; k++) [null, k, k + 1].forEach(function (q) { t = q === null ? 0 : 1; var a = 2 * Math.PI * (q || 0) / n, x = t * Math.cos(a), y = t * Math.sin(a); V.push(0.0190 * x, 0.0190 * y, 0.0436, 0.5 + 0.5 * x, 0.5 - 0.5 * y); });
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(V), gl.STATIC_DRAW); Y.ecran = { b: b, n: n * 3 };
    return Y;
  }
  // le repère du bas de l'avant-bras c (0 droit, 1 gauche) : coude, le long, dos de la main (le même que js/corps.js, reperes)
  function poignet(q, c) {
    var y = nrm(sub(q.M[c], q.E[c])), x = sub(q.ax[c], scl(y, dot(q.ax[c], y))), n; if (dot(x, x) < 0.003) x = Math.abs(y[1]) < 0.9 ? cross(y, [0, 1, 0]) : [1, 0, 0];
    x = nrm(x); n = cross(x, y); if (dot(n, q.dm[c]) < 0) n = scl(n, -1); return { E: q.E[c], y: y, n: n };
  }

  // La montre affiche ce que donne un GPS : la vitesse, l'état du vol et, sur le tour, la vitesse comparée à la meilleure de la session
  function cadran(R, f, sim) {
    var M = f.montre, tel = sim.tel, gl = R.gl, g, kn = tel.speedKn || 0, vol = !!tel.flying, txt, cle, a;
    if (!root.document) return null;
    if (!M) { M = f.montre = { c: root.document.createElement('canvas'), max: 10, cle: '', t: null }; M.c.width = M.c.height = 256; M.t = gl.createTexture(); }
    M.max = Math.max(M.max, kn); txt = kn.toFixed(1).replace('.', ','); cle = txt + vol + Math.round((tel.boardH || 0) * 20) + Math.round(M.max);
    if (cle !== M.cle && !(M.vu && Math.abs(sim.t - M.vu) < 0.18)) {
      M.cle = cle; M.vu = sim.t; g = M.c.getContext('2d'); g.fillStyle = '#05090c'; g.fillRect(0, 0, 256, 256); g.textAlign = 'center'; g.lineCap = 'butt';
      g.lineWidth = 15; g.strokeStyle = '#1d2a33'; g.beginPath(); g.arc(128, 128, 114, 0.75 * Math.PI, 2.25 * Math.PI); g.stroke();
      a = clamp(kn / Math.max(10, M.max), 0, 1); g.strokeStyle = vol ? '#4fe08a' : '#4fb4e0'; g.beginPath(); g.arc(128, 128, 114, 0.75 * Math.PI, (0.75 + 1.5 * a) * Math.PI); g.stroke();
      g.fillStyle = '#ffffff'; g.font = '700 98px system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif'; g.fillText(txt, 128, 158);
      g.fillStyle = '#9fb6c4'; g.font = '600 30px system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif'; g.fillText('n\u0153uds', 128, 198);
      g.fillStyle = vol ? '#4fe08a' : '#9fb6c4'; g.fillText(vol ? Math.round((tel.boardH || 0) * 20) * 5 + ' cm' : 'sur l\u2019eau', 128, 74);
      R.unite(9, M.t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, M.c); gl.generateMipmap(gl.TEXTURE_2D);
      if (!M.pret) { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); M.pret = true; }
    }
    return M.t;
  }

  // les poignets et la montre, d'après les repères des deux avant-bras ; t : la texture de l'écran
  function bijoux(R, Y, P, t) {
    var gl = R.gl, m = R.m, i, p, u;
    for (i = 0; i < 2; i++) {
      p = P[i]; R.drawMesh(Y.poignet, basis(m, cross(p.n, p.y), p.y, p.n, p.E), null, GRIS); if (i === 0) continue;
      basis(m, cross(p.y, p.n), p.y, p.n, mad(p.E, p.y, 0.190)); R.drawMesh(Y.bracelet, m, null, CAOUTCHOUC); R.drawMesh(Y.boitier, m, null, VERNI);
      if (!t) continue;
      u = R.emploie(R.prog(['VS_MONTRE', 'FS_MONTRE'], ['aPos', 'aUv'], (R.env && R.complet() ? 'HQ ' : '') + (R.ombres ? 'OMBRES' : ''))); R.uAir(u); R.unite(9, t);
      gl.uniformMatrix4fv(u.uVP, false, R.vp); gl.uniformMatrix4fv(u.uModel, false, m); gl.uniform3fv(u.uCam, R.camPos); if (u.uEauP) gl.uniform4fv(u.uEauP, R.planEau);
      if (u.uOmbM) { gl.uniformMatrix4fv(u.uOmbM, false, R.omb.M); gl.uniform1f(u.uOmbPx, 1.1 / R.omb.n); R.unite(5, R.omb.t); }
      gl.bindBuffer(gl.ARRAY_BUFFER, Y.ecran.b); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 12); gl.drawArrays(gl.TRIANGLES, 0, Y.ecran.n);
    }
  }

  // Dessine ce qui est au joueur (les objets de la liste marqués soi), tout près : profondeur à part, et rien de ce qui est sous l'eau (R.planEau)
  function passeSoi(R, sim, f, origin) {
    var gl = R.gl, vp = R.vp, i, o, u, Y = maillages(R), q = f.sq, t = cadran(R, f, sim); accessoires(R); void origin; void ID;
    gl.depthRange(0, PRES); R.vp = R.vpPres; R.soi = true;
    var E = R.oeil, la = !E.cache, cam = R.camPos, plan = R.planEau, osI;
    if (E.vole && E.pose) {                                                                               // on tombe : les bras sont encore là (la wing, lâchée, part de son côté : js/render.js, glisserWing)
      R.vp = E.pose.vp; R.camPos = E.pose.cam; R.planEau = [0, 0, -50, 1];
      for (i = 0; i < R.nListe; i++) { o = R.liste[i]; if (o.soi && o.os) { osI = o.os; o.os = E.pose.os; R.passeCorps(true, Y.fin || Y.corps); o.os = osI; } }
      u = R.objets(); if (Y.fin) bijoux(R, Y, E.pose.P, t);
      R.camPos = cam; R.planEau = plan; R.vp = vp; R.soi = false; gl.depthRange(PRES, 1); u = R.objets(); gl.uniform1f(u.uWaterY, -50); return;
    }
    if (la) R.passeCorps(true, Y.fin || Y.corps); u = R.objets();
    for (i = 0; i < R.nListe; i++) { o = R.liste[i]; if (!o.soi || o.os) continue; gl.uniform1f(u.uWaterY, o.eau); R.drawMesh(o.m, o.M, o.tint, o.mat); }
    if (Y.fin && la) bijoux(R, Y, [poignet(q, 0), poignet(q, 1)], t);
    R.vp = vp; R.soi = false; gl.depthRange(PRES, 1); u = R.objets(); gl.uniform1f(u.uWaterY, -50);
  }

  // ------------------------------------------------------------------
  // Les lunettes et l'eau. En rendu complet, les gouttes sont d'abord dessinées dans une image à part, qui dit de combien elles dévient la lumière ;
  // l'image finale la lit (js/shaders.js, FS_FINAL, VERRE). En rendu direct, elles sont posées sur l'image comme de petits disques clairs.
  // ------------------------------------------------------------------
  function plonge(R, sim) {
    var o = R.oeil, gl = R.gl, u, ax = R.axes, n = o && o.sous; if (!n) return;
    gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    u = R.emploie(R.prog(['VS_PLEIN', 'FS_PLONGE'], ['aGrid'])); R.uAir(u); R.unite(0, R.tex); gl.uniform3fv(u.uFx, ax[0]); gl.uniform3fv(u.uFy, ax[1]); gl.uniform3fv(u.uFz, ax[2]);
    gl.uniform4f(u.uEtat, sim.t % 600, smooth(n), o.bulles || 0, o.chute ? clamp(1 - (o.chute.t - o.chute.t1) / 0.42, 0, 1) : 0); gl.uniform3fv(u.uFondE, R.couleurEau || [0.01, 0.10, 0.12]); gl.uniform1f(u.uAsp, R.aspect); R.quad();
    gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true);
  }
  function sommets(R, o) {
    var L = o.G, n = L.length, V = R.vG = R.vG || new Float32Array(GMAX * 6 * 7), i, k, g, a, q, c = [-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1], p = 0, asp = R.aspect;
    for (i = 0; i < n; i++) {
      g = L[i]; a = Math.min(1, g.t / 0.06) * (1 - smooth((g.t - g.v + 0.9) / 0.9)); q = 1 + clamp(-g.vy * 0.9, 0, 0.55);      // celles qui coulent s'allongent
      for (k = 0; k < 6; k++) { V[p++] = g.x + c[k * 2] * g.r / asp / Math.sqrt(q) * 1.15; V[p++] = g.y + c[k * 2 + 1] * g.r * q * 1.15; V[p++] = c[k * 2] * 1.15; V[p++] = c[k * 2 + 1] * 1.15; V[p++] = g.s; V[p++] = a; V[p++] = g.r; }
    }
    return p;
  }
  function gouttes(R, o, direct) {
    var gl = R.gl, n = sommets(R, o), u; if (!n) return;
    R.bG = R.bG && R.bG.de === R.tex ? R.bG : { de: R.tex, b: gl.createBuffer() };
    u = R.emploie(R.prog(['VS_GOUTTE', 'FS_GOUTTE'], ['aP', 'aQ', 'aS'])); R.uAir(u); void direct;
    gl.bindBuffer(gl.ARRAY_BUFFER, R.bG.b); gl.bufferData(gl.ARRAY_BUFFER, R.vG.subarray(0, n), gl.DYNAMIC_DRAW);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 28, 0); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 28, 8); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 28, 16); gl.drawArrays(gl.TRIANGLES, 0, n / 7);
  }
  // l'image de ce que dévient les lunettes : rend sa texture, ou null si elles sont sèches
  function verre(R, C) {
    var o = R.oeil, gl = R.gl, V = C.verre, u, w = Math.max(2, C.w >> 1), h = Math.max(2, C.h >> 1); if (!o || (!o.G.length && o.nappe <= 0.01)) return null;
    if (!V) {
      V = C.verre = { t: gl.createTexture(), fb: gl.createFramebuffer() }; R.unite(11, V.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.bindFramebuffer(gl.FRAMEBUFFER, V.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, V.t, 0); V.bon = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    }
    if (!V.bon) return null;
    gl.bindFramebuffer(gl.FRAMEBUFFER, V.fb); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.disable(gl.BLEND);
    if (o.nappe > 0.01) { u = R.emploie(R.prog(['VS_PLEIN', 'FS_NAPPE'], ['aGrid'])); R.unite(0, R.tex); gl.uniform3f(u.uEtat, o.t % 600, o.nappe, R.aspect); R.quad(); }
    gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gouttes(R, o); gl.disable(gl.BLEND);
    return V.t;
  }
  function verreDirect(R) {
    var o = R.oeil, gl = R.gl; if (!o || !o.G.length) return;
    gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gouttes(R, o, true); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true);
  }

  // Compile d'avance ce que cette vue demande à la carte graphique (sous l'écran d'attente, ou un programme à la fois derrière la page d'accueil : doucement) :
  // y passer ne fait pas saccader l'image. Ce qui est déjà compilé ne l'est pas deux fois.
  function chauffer(R, doucement) {
    var hq = R.complet() ? 'HQ ' : '', om = R.ombres ? 'OMBRES ' : '', A = ['aPos', 'aNor', 'aCol'], P = ['VS_PLEIN', 'FS_FINAL'], G = ['aGrid'], L = [
      [['VS_OBJ', 'FS_OBJ'], A, hq + om + 'SOI '], [['VS_OBJ', 'FS_OBJ'], A.concat(['aOs', 'aPds']), hq + om + 'SOI OS'], [['VS_MONTRE', 'FS_MONTRE'], ['aPos', 'aUv'], hq + (R.ombres ? 'OMBRES' : '')],
      [['VS_GOUTTE', 'FS_GOUTTE'], ['aP', 'aQ', 'aS']], [['VS_PLEIN', 'FS_PLONGE'], G]];
    if (!R.direct) L.push([['VS_PLEIN', 'FS_NAPPE'], G], [P, G, 'VERRE']);
    function suite() { var p = L.shift(); if (!p) return; R.prog(p[0], p[1], p[2]); if (doucement) setTimeout(suite, 150); else suite(); }
    suite();
  }

  root.FoilYeux = { MODE: MODE, PRES: PRES, viser: viser, passeSoi: passeSoi, wing: wing, plonge: plonge, verre: verre, verreDirect: verreDirect, maillages: maillages, charger: charger, chauffer: chauffer, champ: champ };
})(typeof self !== 'undefined' ? self : this);
