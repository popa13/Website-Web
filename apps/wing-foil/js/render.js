/*
 * FoilRenderer — rendu 3D WebGL écrit à la main, sans dépendance ni modèle à charger
 * ------------------------------------------------------------------
 * Les formes viennent de js/formes.js et js/decor.js, les programmes de la carte graphique de js/shaders.js ; ce fichier tient le contexte,
 * les textures, la lumière, la caméra, et dessine l'image. Tout est placé relativement à une origine proche du rider, pour la précision.
 *
 *   Ciel      calculé une fois par lieu (air, brume, nuages) dans un cube ; le même cube donne la brume des lointains et les reflets.
 *   Lumière   en lumière linéaire, à partir de la position du soleil et de la transparence de l'air ; ombres du rider et de sa wing.
 *   Eau       ondes du moteur physique (sim.wv) + vaguelettes d'une texture ; fond et rivage d'après la carte des profondeurs du lieu.
 *   Image     calculée en haute dynamique, puis halo, exposition et courbe de film. En WebGL 1 (ou sans texture à virgule flottante),
 *             rendu direct : mêmes couleurs, sans halo ni ombre portée détaillée.
 *
 * Ordre d'une image : ombre portée → ciel → relief → décors → rider → nuages accrochés → eau → décalques → embruns → image finale.
 */
(function (root) {
  'use strict';
  var F = root.FoilFormes, G = root.FoilShaders, K = root.FoilCorps, DEG = Math.PI / 180, NWAVE = G.NONDE;
  var Yeux = root.FoilYeux || null, add = F.add, sub = F.sub, scl = F.scl, mad = F.mad, dot = F.dot, cross = F.cross, len = F.len, nrm = F.nrm, lerp = F.lerp, lerp3 = F.lerp3, clamp = F.clamp, smooth = F.smooth, hash = F.hash,
      ik2 = F.ik2, basis = F.basis, MeshBuilder = F.MeshBuilder, DecalBuilder = F.DecalBuilder, FOAM = F.FOAM, V = root.FoilVillage;
  function lin1(c) { return c * (c * (c * 0.305306011 + 0.682171111) + 0.012522878); }
  function lin(c) { return [lin1(c[0]), lin1(c[1]), lin1(c[2])]; }
  function mulv(a, b) { return [a[0] * b[0], a[1] * b[1], a[2] * b[2]]; }

  // ---------------- textures calculées au démarrage ----------------
  // Une texture répétable de bruit : R, V = pentes d'un champ de vaguelettes, B = sa hauteur, A = bruit fractal (nuages, écume, sols).
  function buildNoise(N) {
    var d = new Uint8Array(N * N * 4), i, j, m, o;
    function lat(oc, x, y, P) { x = ((x % P) + P) % P; y = ((y % P) + P) % P; var n = Math.sin(x * 127.1 + y * 311.7 + oc * 74.7) * 43758.5453; return n - Math.floor(n); }
    function vn(oc, x, y, P) {
      var xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
      return lerp(lerp(lat(oc, xi, yi, P), lat(oc, xi + 1, yi, P), fx), lerp(lat(oc, xi, yi + 1, P), lat(oc, xi + 1, yi + 1, P), fx), fy);
    }
    var Fb = new Float32Array(N * N), f0 = 1e9, f1 = -1e9, v;
    for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
      var amp = 0.5, P = 4; v = 0;
      for (o = 0; o < 6; o++) { v += amp * vn(o, i / N * P, j / N * P, P); amp *= 0.5; P *= 2; }
      Fb[j * N + i] = v; if (v < f0) f0 = v; if (v > f1) f1 = v;
    }
    for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
      m = j * N + i; v = Fb[m];
      var sx = Fb[j * N + (i + 1) % N] - Fb[j * N + (i + N - 1) % N], sy = Fb[((j + 1) % N) * N + i] - Fb[((j + N - 1) % N) * N + i];
      d[m * 4] = Math.round(255 * clamp(0.5 + 5 * sx, 0, 1)); d[m * 4 + 1] = Math.round(255 * clamp(0.5 + 5 * sy, 0, 1));
      d[m * 4 + 2] = Math.round(255 * vn(9, i / N * 64, j / N * 64, 64)); d[m * 4 + 3] = Math.round(255 * (v - f0) / (f1 - f0));
    }
    return d;
  }
  // Les 48 ondes de la texture de vaguelettes : nombres d'onde entiers (donc répétables), directions resserrées autour du lit du vent
  function ondesTexture() {
    var o = new Float32Array(48 * 4), seed = 7, k = 0, s2 = 0, hm = 0, kk, th, ku, kv, a;
    function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
    while (k < 48) {
      kk = 2 + 27 * Math.pow(rnd(), 1.35); th = (rnd() + rnd() + rnd() - 1.5) * 1.45; ku = Math.round(kk * Math.cos(th)); kv = Math.round(kk * Math.sin(th));
      if (!ku && !kv) continue;
      a = Math.pow(ku * ku + kv * kv, -0.68); o[k * 4] = ku; o[k * 4 + 1] = kv; o[k * 4 + 2] = rnd() * 6.2832; o[k * 4 + 3] = a; s2 += 0.5 * a * a * (ku * ku + kv * kv); hm += 0.5 * a * a; k++;
    }
    return { o: o, ks: 0.5 / (3 * Math.sqrt(s2 / 2)), kh: 0.5 / (2.8 * Math.sqrt(hm)) };          // ± 3 écarts types de pente → [0, 1]
  }

  // ---------------- lumière ----------------
  // La même diffusion que dans js/shaders.js (CIEL), pour en tirer la lumière ambiante. Unités : un blanc au soleil vaut à peu près 2.
  var MS = [0.043, 0.053, 0.073];
  function air(sol, visi, eo) {
    var A = { sol: sol, TR: [0.0405, 0.0967, 0.2417], eo: eo || 7.4 }, tm = 1.15 * Math.max(3.912 / visi - 0.013, 0.01), i;
    A.TM = [tm * 0.92, tm, tm * 1.08];
    function masse(s) { s = clamp(s, 0, 1); return 1 / (s + 0.15 * Math.pow(Math.max(93.885 - Math.acos(s) / DEG, 0.5), -1.253)); }
    var ms = masse(sol[1]), T = []; A.Tv = [];
    for (i = 0; i < 3; i++) { T.push(Math.exp(-(A.TR[i] + A.TM[i]) * ms)); A.Tv.push(Math.exp(-(A.TR[i] + A.TM[i]) * ms * 0.72)); }
    A.esol = [A.eo * T[0] / Math.PI, A.eo * T[1] / Math.PI, A.eo * T[2] / Math.PI];
    A.br = [3.912 / visi * 0.94 / 1000 + 5.8e-6, 3.912 / visi / 1000 + 13.5e-6, 3.912 / visi * 1.05 / 1000 + 33.1e-6];
    A.ciel = function (d) {
      var s = Math.max(d[1], 0), mu = dot(d, sol), g = 0.76, m = masse(s), pr = 0.0596831 * (1 + mu * mu), pm = Math.min(1.6, 0.1193662 * (1 - g * g) / (2 + g * g) * (1 + mu * mu) / Math.pow(1 + g * g - 2 * g * mu, 1.5)), c = [], k, t, k2 = smooth(s / 0.5);
      for (k = 0; k < 3; k++) { t = A.TR[k] + A.TM[k]; c.push(A.eo * lerp(Math.pow(A.Tv[k], 0.70), Math.pow(A.Tv[k], 0.45), k2) * ((A.TR[k] * pr + A.TM[k] * lerp(0.92, 0.55, smooth(s / 0.6)) * pm) / t + MS[k] * lerp(A.TR[k] / t, 1, 0.45)) * (1 - Math.exp(-t * m))); }
      return c;
    };
    // lumière du ciel reçue par une surface tournée vers le haut (éclairement / π)
    var h = [0, 0, 0], w = 0, a, e, ce;
    for (e = 0; e < 5; e++) for (a = 0; a < 12; a++) { var el = (e + 0.5) / 5 * Math.PI / 2, az = a / 12 * 2 * Math.PI, p = Math.sin(el) * Math.cos(el); ce = A.ciel([Math.cos(el) * Math.sin(az), Math.sin(el), -Math.cos(el) * Math.cos(az)]); h = mad(h, ce, p); w += p; }
    // un quart de cette lumière vient des nuages et de la brume, plus blancs que le ciel
    h = scl(h, 1 / w); w = (h[0] + h[1] + h[2]) / 3; A.haut = [lerp(h[0], w * 1.08, 0.26), lerp(h[1], w * 1.06, 0.26), lerp(h[2], w, 0.26)]; return A;
  }

  // matériaux : (reflet, rugosité, translucidité, grain)
  // ce que le rendu garde d'un rider d'une image à l'autre (voir figure), et ce qu'il garde d'une caméra : ces champs sont échangés d'un rider,
  // d'une vue à l'autre
  var CH_RIDER = ['angB', 'dirW', 'mainDrap', 'leveDrap', 'tourneW', 'leveW', 'tete', 'sq', 'os', 'pal', 'ptsW', 'ptsWCle', 'wingChordR', 'geoKey', 'mBoard', 'mFoil', 'mWing', 'mHublot', 'hubM', 'liste', 'nListe', 'livree', 'wake', 'eauIci', 'wingPose', 'leveY'];
  var CH_CAM = ['camMode', 'camYaw', 'camPos', 'camTgt', 'camOrb', 'camLib', 'camEl0', 'lastOrigin', 'sigVis', 'oeil'];
  function prendre(R, o, L) { for (var i = 0; i < L.length; i++) R[L[i]] = o[L[i]]; }
  function rendre(R, o, L) { for (var i = 0; i < L.length; i++) o[L[i]] = R[L[i]]; }
  var MAT = { def: [0.35, 0.62, 0, -0.42], gloss: [1.0, 0.30, 0, 0], board: [1.0, 0.26, 0, 0], carbon: [1.6, 0.20, 0, 0], helm: [1.5, 0.16, 0, 0], wing: [0.55, 0.40, 0.62, 0.05], film: [1.3, 0.14, 0.2, 0.03], mat: [0, 1, 0, 0] };
  // le corps : (reflet, rugosité, translucidité, grain) du néoprène, du gilet, de la peau, du casque et des lunettes
  var MATS_CORPS = new Float32Array([0.22, 0.70, 0, 0.15, 0.34, 0.58, 0, 0.12, 0.40, 0.55, 0, 0, 1.4, 0.18, 0, 0, 2.4, 0.08, 0, 0]);
  // le même, vu par ses propres yeux : la peau laisse passer un peu de lumière
  var MATS_SOI = new Float32Array([0.24, 0.66, 0, 0.12, 0.38, 0.52, 0, 0.10, 0.62, 0.44, 0.14, 0, 1.4, 0.18, 0, 0, 2.4, 0.08, 0, 0]);
  var WAKE_MAX = 280, WAKE_E = [-1, -0.6, 0, 0.6, 1];
  // niveaux de rendu, du plus riche au plus léger : programmes complets ou allégés, part de la résolution de l'écran, échantillons par pixel
  var LEVELS = [{ hq: true, sc: 1, ms: 4 }, { hq: true, sc: 0.8, ms: 4 }, { hq: false, sc: 0.8, ms: 2 }, { hq: false, sc: 0.6, ms: 0 }];
  // les plans d'eau d'entraînement gardent les couleurs de leur palette (js/spots.js) ; ceux-ci servent quand elle ne dit rien
  var PAL0 = { deep: [0.015, 0.20, 0.30], light: [0.45, 0.72, 0.35], cloud: 0 };
  // les six faces d'un cube : vers la droite, vers le haut, vers l'avant (convention des cubes OpenGL)
  var FACES = [[[0, 0, -1], [0, -1, 0], [1, 0, 0]], [[0, 0, 1], [0, -1, 0], [-1, 0, 0]], [[1, 0, 0], [0, 0, 1], [0, 1, 0]], [[1, 0, 0], [0, 0, -1], [0, -1, 0]], [[1, 0, 0], [0, -1, 0], [0, 0, 1]], [[-1, 0, 0], [0, -1, 0], [0, 0, -1]]];

  // ------------------------------------------------------------------
  function FoilRenderer(canvas, opts) {
    var self = this; opts = opts || {};
    this.canvas = canvas; this.opts = opts; this.perdu = false;
    this.qMode = 'auto'; this.level = 0; this.scale = 1; this.fN = 0; this.fT = 0; this.warm = 1; this.n = 0;
    var gl = null;
    if (opts.gl !== 1) gl = canvas.getContext('webgl2', { antialias: false, alpha: false, depth: false, powerPreference: 'high-performance' });
    this.gl2 = !!gl;
    if (!gl) gl = canvas.getContext('webgl', { antialias: true, alpha: false, powerPreference: 'high-performance' }) || canvas.getContext('experimental-webgl');
    if (!gl) throw new Error('WebGL indisponible');
    this.gl = gl;
    // caméra
    this.camMode = 0; this.camYaw = null; this.camPos = [0, 3, 8]; this.camTgt = [0, 1, 0]; this.camOrb = [0, 0]; this.camLib = 9; this.camEl0 = 0.25;      // camOrb : cap et hauteur ajoutés par le joueur ; camLib : depuis quand il a lâché le stick
    this.proj = new Float32Array(16); this.view = new Float32Array(16); this.vp = new Float32Array(16); this.m = new Float32Array(16); this.wk = new Float32Array(NWAVE * 4);
    this.oeil = null; this.sigVis = 1; this.curMat = MAT.def; this.liste = []; this.nListe = 0; this.vueListe = []; this.figures = [];
    this.maxPt = 1400; this.pt = []; this.ptData = new Float32Array(this.maxPt * 6);
    this.wakeData = new Float32Array((WAKE_MAX + 2) * 24 * 7); this.wkT = []; for (var a = 0; a < 7; a++) this.wkT.push(new Float32Array(WAKE_MAX + 2));
    this.defSpot = null; this.defMarks = null; this.spotKey = null; this.village = null;
    this.fig0 = this.figure(F.LIVREES[0]);
    this.initGL();
    prendre(this, this.fig0, CH_RIDER);
    // La carte graphique peut nous reprendre le contexte (mise en veille, pilote relancé, trop d'onglets) : le navigateur le rend plus tard, vide.
    // On refait alors tout ce qu'il contenait. (Jusqu'à la 5.1, l'image restait noire jusqu'au rechargement de la page.)
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); self.perdu = true; });
    canvas.addEventListener('webglcontextrestored', function () { self.perdu = false; self.initGL(); });
  }

  // tout ce qui vit dans la carte graphique : appelé au démarrage, et après une perte du contexte
  FoilRenderer.prototype.initGL = function () {
    var gl = this.gl, self = this, x;
    this.progs = {}; this.cib = null; this.geoKey = null; this.meshes = [];
    this.ciel = this.env = this.envPos = this.champ = this.tHou = null;      // le ciel, les reflets et ce que le fond fait à la houle se refont à la première image (jusqu'à la 7.4, la mer restait fausse après une mise en veille)
    this.fl = null; this.direct = true; this.cube8 = true; this.ombres = false;
    if (this.gl2) {
      x = gl.getExtension('EXT_color_buffer_float'); var h = x || gl.getExtension('EXT_color_buffer_half_float');
      if (h) { this.direct = false; this.cube8 = false; this.fl = x ? { i: gl.R11F_G11F_B10F, f: gl.RGB, t: gl.HALF_FLOAT } : { i: gl.RGBA16F, f: gl.RGBA, t: gl.HALF_FLOAT }; }
      this.ombres = !this.opts.sansOmbre;
      this.div = function (a, n) { gl.vertexAttribDivisor(a, n); }; this.drawI = function (n, k) { gl.drawArraysInstanced(gl.TRIANGLES, 0, n, k); };
      this.texV = true;
    } else {
      var ia = gl.getExtension('ANGLE_instanced_arrays');
      this.div = ia ? function (a, n) { ia.vertexAttribDivisorANGLE(a, n); } : null; this.drawI = ia ? function (n, k) { ia.drawArraysInstancedANGLE(gl.TRIANGLES, 0, n, k); } : null;
      this.u32 = !!gl.getExtension('OES_element_index_uint'); this.texV = gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS) > 0;
    }
    // pas de carte graphique (le navigateur calcule tout avec le processeur) : en mode Auto, on part du rendu le plus léger
    x = gl.getExtension('WEBGL_debug_renderer_info'); this.logiciel = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(String((x && gl.getParameter(x.UNMASKED_RENDERER_WEBGL)) || gl.getParameter(gl.RENDERER) || ''));
    this.aniso = gl.getExtension('EXT_texture_filter_anisotropic') || gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
    this.anisoMax = this.aniso ? Math.min(8, gl.getParameter(this.aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT) || 1) : 1;
    gl.disable(gl.CULL_FACE);
    this.tex = this.texture(256, buildNoise(256), true, true);
    this.buildStatic();
    this.texVagues();
    if (this.ombres) this.initOmbre();
    this.ptBuf = gl.createBuffer(); this.wakeBuf = gl.createBuffer();
    for (x = 0; x < this.figures.length; x++) this.monterFigure(this.figures[x]);
    this.applyLevel();
    this.decor = []; this.shore = []; this.marks = []; this.markDecals = []; this.fixe = null; this.mLoin = null; this.cote = null; this.spotKey = null;
    this.setSpot(this.defSpot);
    if (this.defMarks) this.setMarks(this.defMarks[0], this.defMarks[1]);
    this.adapt = null; void self;
  };

  // Un rider à l'écran : ses lissages, ses os (recalculés à chaque image), son matériel aux couleurs de sa livrée (F.LIVREES), son sillage.
  // Celui du joueur est fig0 ; il en faut un de plus par adversaire ou par joueur de plus. oublier(fig) rend sa mémoire.
  FoilRenderer.prototype.figure = function (livree) {
    var f = { livree: livree || F.LIVREES[0], angB: undefined, dirW: [0, 1, 0], mainDrap: 0, leveDrap: 0, tourneW: 0, leveW: 0, tete: null, sq: squelette(), os: null, pal: null, ptsW: null, ptsWCle: null,
              wingChordR: 2, droiteX: null, cd: [null, null], geoKey: null, mBoard: null, mFoil: null, mWing: null, mHublot: null, hubM: null, liste: [], nListe: 0, wake: [], eauIci: 0, wingPose: null, leveY: 0, leveC: 0, haute: false, vuYeux: false, yeux: false, glW: {}, glH: {}, glM: [{}, {}], dou: 0, mFin: null, montre: null, origine: [0, 0, 0], tetard: null, pose: null };
    this.figures.push(f); if (this.progs) this.monterFigure(f); return f;
  };
  FoilRenderer.prototype.monterFigure = function (f) {
    f.geoKey = null; f.mBoard = f.mFoil = f.mWing = f.mHublot = f.mFin = f.montre = null; f.pal = K.palette(f.livree);
  };
  FoilRenderer.prototype.oublier = function (f) {
    var i = this.figures.indexOf(f), R = this; if (i < 0 || f === this.fig0) return; this.figures.splice(i, 1);
    [f.mBoard, f.mFoil, f.mWing, f.mHublot, f.mFin && f.mFin.m].forEach(function (m) { R.free(m); }); if (f.montre) R.gl.deleteTexture(f.montre.t); f.mFin = f.montre = null;
  };
  // change les couleurs d'un rider (un coloris gagné dans le Tour du monde)
  FoilRenderer.prototype.habiller = function (f, livree) {
    if (f.livree === livree) return; f.livree = livree; f.geoKey = null; f.pal = K.palette(livree);
  };
  // une caméra de plus (écran partagé)
  FoilRenderer.prototype.camera = function () { return { camMode: 0, camYaw: null, camPos: [0, 3, 8], camTgt: [0, 1, 0], camOrb: [0, 0], camLib: 9, camEl0: 0.25, lastOrigin: null, sigVis: 1, oeil: null, vp: new Float32Array(16), rect: null }; };

  // ---------------- textures, programmes, maillages ----------------
  FoilRenderer.prototype.texture = function (n, data, rep, mip, o) {
    var gl = this.gl, t = gl.createTexture(), W = gl.TEXTURE_2D; o = o || {};
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(W, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    if (o.l) gl.texImage2D(W, 0, gl.LUMINANCE, n, o.h || n, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, data); else gl.texImage2D(W, 0, gl.RGBA, n, o.h || n, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
    if (mip) gl.generateMipmap(W);
    gl.texParameteri(W, gl.TEXTURE_MIN_FILTER, o.net ? gl.NEAREST : (mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR)); gl.texParameteri(W, gl.TEXTURE_MAG_FILTER, o.net ? gl.NEAREST : gl.LINEAR);
    gl.texParameteri(W, gl.TEXTURE_WRAP_S, rep ? gl.REPEAT : gl.CLAMP_TO_EDGE); gl.texParameteri(W, gl.TEXTURE_WRAP_T, rep ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    if (mip && this.aniso) gl.texParameterf(W, this.aniso.TEXTURE_MAX_ANISOTROPY_EXT, this.anisoMax);
    return t;
  };
  // Filtrage anisotrope : il garde l'eau et le sol nets au ras de l'horizon, mais il coûte cher sans vraie carte graphique. Les rendus légers s'en passent.
  FoilRenderer.prototype.filtrer = function () {
    var gl = this.gl, a = LEVELS[this.level].hq ? this.anisoMax : 1, L = [this.tex, this.vag], i; if (!this.aniso) return; if (this.cote) L.push(this.cote.tRel, this.cote.tSol);
    for (i = 0; i < L.length; i++) if (L[i] && L[i].aniso !== a) { this.unite(0, L[i]); gl.texParameterf(gl.TEXTURE_2D, this.aniso.TEXTURE_MAX_ANISOTROPY_EXT, a); L[i].aniso = a; }
  };
  FoilRenderer.prototype.unite = function (u, t, cube) { var gl = this.gl; gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(cube ? gl.TEXTURE_CUBE_MAP : gl.TEXTURE_2D, t); };
  function compile(gl, type, src) {
    var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error('Programme graphique : ' + gl.getShaderInfoLog(s));
    return s;
  }
  // Programme compilé à la demande et gardé. drap : drapeaux (#define). En WebGL 2, la source est traduite en GLSL 3.00.
  FoilRenderer.prototype.prog = function (nom, attribs, drap) {
    var gl = this.gl, d = drap || '', cle = nom.join('+') + '|' + d, p = this.progs[cle], vs, fs, i, defs = '', u = {}, n;
    if (p) return p;
    d.split(' ').forEach(function (k) { if (k) defs += '#define ' + k.replace('=', ' ') + '\n'; });
    if (this.gl2) defs += '#define GL3\n'; if (this.direct) defs += '#define DIRECT\n'; if (this.cube8) defs += '#define CUBE8\n'; if (this.texV) defs += '#define TEXV\n';
    vs = G[nom[0]]; fs = G[nom[1]];
    if (this.gl2) {
      vs = '#version 300 es\n' + defs + 'precision highp float; precision highp int;\n#define attribute in\n#define varying out\n#define texture2D texture\n#define textureCube texture\n' + vs;
      fs = '#version 300 es\n' + defs + 'precision highp float; precision highp int; precision highp sampler2D; precision highp samplerCube; out vec4 sortie_;\n#define varying in\n#define gl_FragColor sortie_\n#define texture2D texture\n#define textureCube texture\n' + fs;
    } else {
      vs = defs + 'precision highp float;\n' + vs;
      fs = defs + '#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n' + fs;
    }
    p = gl.createProgram(); gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, vs)); gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, fs));
    for (i = 0; i < attribs.length; i++) gl.bindAttribLocation(p, i, attribs[i]);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error('Programme graphique : ' + gl.getProgramInfoLog(p));
    n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0;
    for (i = 0; i < n; i++) { var info = gl.getActiveUniform(p, i); u[info.name.replace('[0]', '')] = gl.getUniformLocation(p, info.name); }
    // unités de texture : toujours les mêmes
    gl.useProgram(p); var T = { uTex: 0, uVag: 1, uCiel: 2, uEnv: 3, uFond: 4, uFondF: 4, uOmb: 5, uRel: 6, uSolC: 7, uHou: 8, uImg: 9, uMontre: 9, uHalo: 10, uGout: 11 };
    for (i in T) if (u[i]) gl.uniform1i(u[i], T[i]);
    return (this.progs[cle] = { p: p, u: u, na: attribs.length });
  };
  FoilRenderer.prototype.emploie = function (pr) {
    var gl = this.gl, i; gl.useProgram(pr.p);
    for (i = 0; i < 5; i++) { if (i < pr.na) gl.enableVertexAttribArray(i); else gl.disableVertexAttribArray(i); }
    return pr.u;
  };
  FoilRenderer.prototype.mesh = function (mb) {
    var gl = this.gl, b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, mb.d instanceof Float32Array ? mb.d : new Float32Array(mb.d), gl.STATIC_DRAW);
    return { b: b, n: mb.n };
  };
  // le corps du rider (js/corps.js) : 28 octets par sommet
  FoilRenderer.prototype.meshOs = function (d) {
    var gl = this.gl, b = gl.createBuffer(), ix = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d.v, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ix); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, d.ix, gl.STATIC_DRAW); return { b: b, ix: ix, n: d.ix.length };
  };
  FoilRenderer.prototype.free = function (m) { if (m && m.b) this.gl.deleteBuffer(m.b); if (m && m.ix) this.gl.deleteBuffer(m.ix); };

  FoilRenderer.prototype.buildStatic = function () {
    var gl = this.gl, mb, i, j, self = this;
    mb = new MeshBuilder(); mb.tube([0, 0, 0], [0, 1, 0], 1, 1, [1, 1, 1], 12); this.mCyl = this.mesh(mb);
    mb = new MeshBuilder(); mb.sphere([0, 0, 0], 1, [1, 1, 1], 16, 12); this.mSph = this.mesh(mb);
    mb = new MeshBuilder(); mb.box([-0.5, -0.5, -0.5], [0.5, 0.5, 0.5], [1, 1, 1]); this.mBox = this.mesh(mb);
    // Grille d'eau, indexée : la maille grandit avec la distance (20 cm près du rider, 4 % de la distance ensuite). Deux finesses.
    this.grilles = [200, 124].map(function (H) {
      if (!self.gl2 && !self.u32) H = 124;
      var N = 2 * H + 1, g = new Float32Array(N * N * 2), ix = new Uint32Array(6 * (N - 1) * (N - 1)), k = 0, a, b = gl.createBuffer(), e = gl.createBuffer();
      for (i = 0; i < N; i++) for (j = 0; j < N; j++) { g[k++] = (j - H) / H; g[k++] = (i - H) / H; }
      k = 0; for (i = 0; i < N - 1; i++) for (j = 0; j < N - 1; j++) { a = i * N + j; ix[k++] = a; ix[k++] = a + N; ix[k++] = a + N + 1; ix[k++] = a; ix[k++] = a + N + 1; ix[k++] = a + 1; }
      gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, g, gl.STATIC_DRAW);
      var gros = N * N > 65535; gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, e); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, gros ? ix : new Uint16Array(ix), gl.STATIC_DRAW);
      var kk = 7.6; return { b: b, ix: e, n: ix.length, t: gros ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, a: 9000 / (Math.exp(kk) - 1), k: kk };
    });
    this.plein = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.plein); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1]), gl.STATIC_DRAW);
    // bouée de repère et son fanion
    mb = new MeshBuilder();
    mb.tuyau([[0, -0.30, 0], [0, 0.10, 0], [0, 0.50, 0], [0, 0.80, 0], [0, 1.0, 0]], function (k) { return [0.24, 0.34, 0.30, 0.17, 0.05][k]; }, [1, 1, 1], 14);
    mb.tube([0, 0.95, 0], [0, 2.1, 0], 0.025, 0.025, [0.25, 0.25, 0.25], 6);
    this.mBuoy = this.mesh(mb);
    mb = new MeshBuilder(); mb.quad([-600, 0, -600], [-600, 0, 600], [600, 0, 600], [600, 0, -600], [1, 1, 1]); this.mFondEau = this.mesh(mb);
    mb = new MeshBuilder(); mb.quad([0, 0, 0], [0.75, -0.08, 0], [0.75, 0.30, 0], [0, 0.38, 0], [1, 1, 1]); this.mFlag = this.mesh(mb);
    // le rider : tête, mains, chaussons
    this.mCorps = [this.meshOs(K.decoder(0)), this.meshOs(K.decoder(1))];
  };
  // la texture de vaguelettes est dessinée une fois par la carte graphique
  FoilRenderer.prototype.texVagues = function () {
    var gl = this.gl, N = 512, t = this.texture(N, null, true, false), fb = gl.createFramebuffer(), w = ondesTexture(), u;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.viewport(0, 0, N, N);
    u = this.emploie(this.prog(['VS_PLEIN', 'FS_VAGUES'], ['aGrid'])); gl.uniform4fv(u.uOn, w.o); gl.uniform1f(u.uKs, w.ks); gl.uniform1f(u.uKh, w.kh);
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); this.quad();
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(fb);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    if (this.aniso) gl.texParameterf(gl.TEXTURE_2D, this.aniso.TEXTURE_MAX_ANISOTROPY_EXT, this.anisoMax);
    this.vag = t;
  };
  FoilRenderer.prototype.quad = function () { var gl = this.gl; gl.bindBuffer(gl.ARRAY_BUFFER, this.plein); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 6); };

  // ---------------- cubes : le ciel, et ce que l'eau reflète ----------------
  FoilRenderer.prototype.cube = function (n) {
    var gl = this.gl, t = gl.createTexture(), W = gl.TEXTURE_CUBE_MAP, i; gl.activeTexture(gl.TEXTURE0 + 2); gl.bindTexture(W, t);
    for (i = 0; i < 6; i++) { if (this.cube8) gl.texImage2D(gl.TEXTURE_CUBE_MAP_POSITIVE_X + i, 0, gl.RGBA, n, n, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); else gl.texImage2D(gl.TEXTURE_CUBE_MAP_POSITIVE_X + i, 0, gl.RGBA16F, n, n, 0, gl.RGBA, gl.HALF_FLOAT, null); }
    gl.texParameteri(W, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(W, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(W, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(W, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return { t: t, n: n, fb: gl.createFramebuffer(), z: null };
  };
  FoilRenderer.prototype.mips = function (c) { var gl = this.gl; gl.activeTexture(gl.TEXTURE0 + 2); gl.bindTexture(gl.TEXTURE_CUBE_MAP, c.t); gl.generateMipmap(gl.TEXTURE_CUBE_MAP); gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); };
  FoilRenderer.prototype.effaceCube = function (c) { var gl = this.gl; if (!c) return; gl.deleteTexture(c.t); gl.deleteFramebuffer(c.fb); if (c.z) gl.deleteRenderbuffer(c.z); };
  FoilRenderer.prototype.cuireCiel = function () {
    var gl = this.gl, N = this.nuages, fin = LEVELS[this.level].hq && this.gl2, n = fin ? 1024 : 512, i, u, f;
    this.effaceCube(this.ciel); var c = this.ciel = this.cube(n);
    this.unite(0, this.tex); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.viewport(0, 0, n, n); gl.bindFramebuffer(gl.FRAMEBUFFER, c.fb);
    u = this.emploie(this.prog(['VS_PLEIN', 'FS_CUIRE'], ['aGrid'], fin ? 'PAS_N=120 PAS_F=0.0048' : 'PAS_N=60 PAS_F=0.0105'));
    this.uAir(u); gl.uniform4f(u.uNu, N.c, N.b, N.e, N.t); gl.uniform4f(u.uNu2, N.dx, N.dz, N.ci, 0);
    for (i = 0; i < 6; i++) {
      f = FACES[i]; gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_CUBE_MAP_POSITIVE_X + i, c.t, 0);
      gl.uniform3fv(u.uFx, f[0]); gl.uniform3fv(u.uFy, f[1]); gl.uniform3fv(u.uFz, f[2]); this.quad();
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); this.mips(c); this.cielVieux = false; this.envPos = null;
  };
  // l'air et la lumière : les mêmes valeurs pour tous les programmes
  FoilRenderer.prototype.uAir = function (u) {
    var gl = this.gl, A = this.air;
    if (u.uSol) gl.uniform3fv(u.uSol, A.sol); if (u.uTR) gl.uniform3fv(u.uTR, A.TR); if (u.uTM) gl.uniform3fv(u.uTM, A.TM); if (u.uTv) gl.uniform3fv(u.uTv, A.Tv); if (u.uEo) gl.uniform1f(u.uEo, A.eo);
    if (u.uEsol) gl.uniform3fv(u.uEsol, A.esol); if (u.uHaut) gl.uniform3fv(u.uHaut, A.haut); if (u.uBas) gl.uniform3fv(u.uBas, this.bas); if (u.uBr) gl.uniform3fv(u.uBr, A.br); if (u.uExpo) gl.uniform1f(u.uExpo, this.expo);
    if (u.uEauR) gl.uniform3fv(u.uEauR, this.eau.r);
  };
  // Ce que l'eau reflète : le ciel, le relief et les décors vus du ras de l'eau, dans un petit cube. k : la face à refaire (toutes si absente).
  FoilRenderer.prototype.cuireReflets = function (sim, pos, k) {
    var gl = this.gl, n = 256, c = this.env, i, i0 = k === undefined ? 0 : k, i1 = k === undefined ? 6 : k + 1, vp = new Float32Array(16), f, u, d0 = this.direct;
    if (!c) { c = this.env = this.cube(n); c.z = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, c.z); gl.renderbufferStorage(gl.RENDERBUFFER, this.gl2 ? gl.DEPTH_COMPONENT24 : gl.DEPTH_COMPONENT16, n, n); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, c.fb); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, c.z); gl.viewport(0, 0, n, n);
    var or = [Math.round(pos[0]), 0, Math.round(pos[1])], o = [pos[0] - or[0], 2, pos[1] - or[2]], zn = 1, zf = 90000, a = (zf + zn) / (zf - zn), b = -2 * zf * zn / (zf - zn), save = [this.vp, this.camPos, this.pixAng];
    for (i = i0; i < i1; i++) {
      f = FACES[i]; gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_CUBE_MAP_POSITIVE_X + i, c.t, 0);
      for (var r = 0; r < 3; r++) { vp[r * 4] = f[0][r]; vp[r * 4 + 1] = f[1][r]; vp[r * 4 + 2] = f[2][r] * a; vp[r * 4 + 3] = f[2][r]; }
      vp[12] = -dot(f[0], o); vp[13] = -dot(f[1], o); vp[14] = -dot(f[2], o) * a + b; vp[15] = -dot(f[2], o);
      this.vp = vp; this.camPos = o; this.cubeEnCours = true;
      gl.clearColor(0, 0, 0, 1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      this.passeCiel(f); if (i !== 3) this.passeDecor(sim, or, [pos[0], 0, pos[1]], true);
      this.cubeEnCours = false;
    }
    this.vp = save[0]; this.camPos = save[1]; this.pixAng = save[2]; void u; void d0;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); this.mips(c); this.envPos = pos;
  };

  // ---------------- ombre portée du rider ----------------
  FoilRenderer.prototype.initOmbre = function () {
    var gl = this.gl, n = 1536, t = gl.createTexture(), W = gl.TEXTURE_2D; gl.activeTexture(gl.TEXTURE0 + 5); gl.bindTexture(W, t);
    gl.texImage2D(W, 0, gl.DEPTH_COMPONENT24, n, n, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    gl.texParameteri(W, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(W, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(W, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(W, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(W, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.texParameteri(W, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
    this.omb = { t: t, n: n, fb: gl.createFramebuffer(), M: new Float32Array(16) };
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.omb.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, W, t, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) { this.ombres = false; this.omb = null; }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  };
  FoilRenderer.prototype.passeOmbre = function (c) {
    var gl = this.gl, O = this.omb, L = this.air.sol, z = L, x = nrm(cross([0, 1, 0], z)), y = cross(z, x), R = 3.9, D = 9, M = O.M, i, j, o, u, Yc, L1;
    if (Math.abs(L[1]) > 0.995) { x = [1, 0, 0]; y = cross(z, x); }
    for (i = 0; i < 3; i++) { M[i * 4] = x[i] / R; M[i * 4 + 1] = y[i] / R; M[i * 4 + 2] = -z[i] / D; M[i * 4 + 3] = 0; }
    M[12] = -dot(x, c) / R; M[13] = -dot(y, c) / R; M[14] = dot(z, c) / D; M[15] = 1;
    gl.bindFramebuffer(gl.FRAMEBUFFER, O.fb); gl.viewport(0, 0, O.n, O.n); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.BLEND); gl.clear(gl.DEPTH_BUFFER_BIT);
    u = this.emploie(this.prog(['VS_OMB', 'FS_OMB'], ['aPos'])); gl.uniformMatrix4fv(u.uVP, false, M);
    for (i = 0; i < this.nListe; i++) { o = this.liste[i]; if (!o.ombre || o.os) continue; gl.uniformMatrix4fv(u.uModel, false, o.M); gl.bindBuffer(gl.ARRAY_BUFFER, o.m.b); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 40, 0); this.tire(o.m); }
    for (i = 0, u = null; i < this.nListe; i++) {
      o = this.liste[i]; if (!o.ombre || !o.os) continue; if (!u) { u = this.emploie(this.prog(['VS_OMB', 'FS_OMB'], ['aPos', 'aOs', 'aPds'], 'OS')); gl.uniformMatrix4fv(u.uVP, false, M); }
      gl.uniformMatrix4fv(u.uModel, false, o.M); gl.uniform4fv(u.uOs, o.os);
      Yc = o.soi ? Yeux.maillages(this) : null; L1 = Yc ? [Yc.fin || Yc.corps, Yc.tete] : [this.mCorps[1]];      // (le corps du joueur vu par ses yeux : l'ombre du modèle fin, et celle de sa tête)
      for (j = 0; j < L1.length; j++) { gl.bindBuffer(gl.ARRAY_BUFFER, L1[j].b); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0); gl.vertexAttribPointer(1, 4, gl.UNSIGNED_BYTE, false, 28, 20); gl.vertexAttribPointer(2, 4, gl.UNSIGNED_BYTE, true, 28, 24); this.tire(L1[j]); }
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  };
  // Les corps, avec leurs os : le modèle complet de près, le modèle allégé au-delà de 24 mètres
  // (soi : seulement celui du joueur, dans le maillage donné ; sinon tous, sauf le sien quand on voit par ses yeux)
  FoilRenderer.prototype.passeCorps = function (soi, maille) {
    var gl = this.gl, i, o, u = null, m, c = this.camPos, dx, dy, dz;
    for (i = 0; i < this.nListe; i++) {
      o = this.liste[i]; if (!o.os || !o.soi !== !soi) continue; if (!u) { u = this.objets(false, true); gl.uniform4fv(u.uMats, this.soi ? MATS_SOI : MATS_CORPS); gl.uniform4fv(u.uTint, BLANC); }
      dx = o.os[3] + o.M[12] - c[0]; dy = o.os[7] + o.M[13] - c[1]; dz = o.os[11] + o.M[14] - c[2]; dx += o.os[1] * 0.8; dy += o.os[5] * 0.8; dz += o.os[9] * 0.8; m = maille || this.mCorps[dx * dx + dy * dy + dz * dz > 576 ? 1 : 0];      // (l'image de la place des hanches au repos)
      gl.uniform1f(u.uWaterY, o.eau); gl.uniformMatrix4fv(u.uModel, false, o.M); gl.uniform4fv(u.uOs, o.os); gl.uniform3fv(u.uPal, o.pal); gl.bindBuffer(gl.ARRAY_BUFFER, m.b);
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0); gl.vertexAttribPointer(1, 3, gl.BYTE, true, 28, 12); gl.vertexAttribPointer(2, 4, gl.UNSIGNED_BYTE, false, 28, 16); gl.vertexAttribPointer(3, 4, gl.UNSIGNED_BYTE, false, 28, 20); gl.vertexAttribPointer(4, 4, gl.UNSIGNED_BYTE, true, 28, 24); this.tire(m);
    }
    return u;
  };
  FoilRenderer.prototype.tire = function (m) { var gl = this.gl; if (m.ix) { gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ix); gl.drawElements(gl.TRIANGLES, m.n, m.t || gl.UNSIGNED_SHORT, 0); } else gl.drawArrays(gl.TRIANGLES, 0, m.n); };

  // ------------------------------------------------------------------
  // Un plan d'eau : lumière, ciel, couleurs de l'eau, côte, repères
  //   def = { key, pal, coast, marks, windDir } pour les plans d'eau d'entraînement (js/spots.js)
  //   def = { key, reel, lieu, terrain, vent, marks, windDir } pour une destination (js/lieux.js, js/decor.js)
  // ------------------------------------------------------------------
  FoilRenderer.prototype.setSpot = function (def) {
    var gl = this.gl, key = def ? def.key : '(aucun)', self = this, i, am, pal = (def && def.pal) || PAL0;
    if (this.spotKey === key || this.perdu) { this.defSpot = def; return; }
    this.spotKey = key; this.defSpot = def; this.reel = !!(def && def.reel);
    // ----- lumière et air
    if (this.reel) {
      var L = def.lieu, s = root.FoilLieux.soleil(L.lat, def.vent.mois, def.vent.heure), ha = Math.max(s.haut, 6) * DEG; am = L.amb;
      this.air = air([Math.sin(s.cap * DEG) * Math.cos(ha), Math.sin(ha), -Math.cos(s.cap * DEG) * Math.cos(ha)], am.brume);
      this.nuages = { c: am.nuages.c, b: am.nuages.b, e: am.nuages.e, t: am.nuages.t, dx: hash(L.lat) * 7, dz: hash(L.lon) * 7, ci: am.nuages.ci === undefined ? 0.5 : am.nuages.ci };
      this.eau = { r: scl(am.eau.r, 1.0), k: am.eau.k, f: am.eau.fond, s: am.eau.s || [0.010, 0.150, 0.120], corail: am.eau.corail || 0 };
    } else {
      this.air = air(nrm(pal.light || PAL0.light), 64);
      this.nuages = { c: 0.30 + 0.42 * (pal.cloud || 0), b: 1100, e: 800 + 300 * (pal.cloud || 0), t: 1, dx: 1.3 + hash((def && def.coast && def.coast.seed) || 0.7) * 5, dz: 2.1, ci: 0.55 };
      var de = lin(pal.deep || PAL0.deep), cl = clamp((de[1] - 0.02) / 0.12, 0, 1);                 // cl : eau claire (le lagon)
      this.eau = { r: [de[0] * 0.55 + 0.0016, de[1] * lerp(1.45, 0.95, cl), de[2] * lerp(1.30, 0.90, cl)], k: [0.45, 0.10, 0.07], f: [0.7, 0.62, 0.45], s: lerp3([0.008, 0.085, 0.080], [0.012, 0.190, 0.150], cl), corail: smooth((cl - 0.35) / 0.5) };
    }
    var A = this.air; this.light = A.sol; this.sun = A.esol;
    this.expo = 0.86 * Math.pow(1.35 / (0.75 * A.esol[1] * Math.max(A.sol[1], 0.3) + A.haut[1] + 0.35), 0.45);
    // ce que renvoient l'eau et le sol, par-dessous
    this.bas = add(mulv(this.eau.r, add(scl(A.esol, A.sol[1]), A.haut)), scl(A.haut, 0.10));
    this.solEau = add(scl(A.esol, 0.25 + 0.72 * A.sol[1]), A.haut);
    this.cielVieux = true;                                  // il sera cuit à la prochaine image dessinée (cuireCiel)
    // ----- côte lointaine, relief
    if (this.mLoin) this.mLoin.secs.forEach(this.free, this); this.mLoin = null; if (this.fixe && root.FoilDecor) root.FoilDecor.liberer(this); this.fixe = null; this.cote = null;
    if (this.reel) { root.FoilDecor.installer(this, def); }
    else if (def && root.FoilDecor) this.mLoin = root.FoilDecor.coteImaginaire(this, def.coast || { seed: 0.7 });
    // ----- repères : un maillage par repère, en coordonnées locales
    for (i = 0; i < this.decor.length; i++) this.free(this.decor[i].m);
    for (i = 0; i < this.shore.length; i++) this.free(this.shore[i].m);
    this.decor = []; this.shore = []; this.village = null;
    var wdirP = ((def && def.windDir) || 0) * DEG;
    function push(m, x, z, bob) { if (m.n) self.decor.push({ m: self.mesh(m), x: x, z: z, bob: !!bob }); }
    function pushShore(m, x, z) { if (m.n) self.shore.push({ m: self.mesh(m), x: x, z: z }); }
    var marks = (def && def.marks) || [], islandH = F.islandH, SHORE = F.SHORE;
    marks.forEach(function (mk, idx) {
      var b = new MeshBuilder(), dm = new DecalBuilder(), sd2 = mk.seed || (idx * 1.37 + 0.6), j, a, r, px, pz;
      if (mk.t === 'island') {
        var mkN = mk.seed ? mk : { r: mk.r, h: mk.h, seed: sd2, kind: mk.kind || 'green' };
        F.buildIsland(b, mkN);
        for (j = 0; j < (mk.palms || 0); j++) {
          a = hash(sd2 * 11 + j * 3.7) * 6.283; r = mk.r * (0.12 + 0.48 * hash(sd2 * 5 + j * 1.9));
          px = r * Math.cos(a); pz = r * Math.sin(a);
          F.buildPalm(b, px, islandH(mk.r, mk.h, sd2, mk.kind || 'green', px, pz), pz, 6.5 + 3.5 * hash(sd2 + j * 7.1), hash(sd2 * 2 + j));
        }
        if (mk.lighthouse) F.buildLighthouse(b, islandH(mk.r, mk.h, sd2, mk.kind || 'green', 0, 0) - 0.4, mk.lighthouse);
        if (mk.tower) F.buildTower(b, islandH(mk.r, mk.h, sd2, mk.kind || 'green', 0, 0) - 0.4, mk.tower);
        if (mk.village) {
          self.village = V.plan(mk, marks.filter(function (q) { return q.t === 'pier'; })[0]);
          F.buildVillage(b, self.village, Math.atan2(Math.cos(wdirP), -Math.sin(wdirP)));
        }
        push(b, mk.x, mk.z);
        F.buildShore(dm, mk.r, sd2, mk.kind || 'green'); pushShore(dm, mk.x, mk.z);
      } else if (mk.t === 'pier') {
        F.buildPier(b, mk.len, Math.sin(mk.dir * DEG), -Math.cos(mk.dir * DEG)); push(b, mk.x, mk.z);
      } else if (mk.t === 'boat') {
        F.buildBoat(b, mk.len, Math.sin((mk.dir || 0) * DEG), -Math.cos((mk.dir || 0) * DEG), !!mk.sail, mk.col); push(b, mk.x, mk.z, true);
      } else if (mk.t === 'beacon') {
        F.buildBeacon(b, mk.col, mk.h); push(b, mk.x, mk.z, true);
      } else if (mk.t === 'reef') {
        // barrière de corail : têtes de roche le long d'une ligne, platier clair et écume autour
        var dx = Math.sin(mk.dir * DEG), dz = -Math.cos(mk.dir * DEG), n = Math.round(mk.len / 14), heads = [];
        for (j = 0; j <= n; j++) {
          var t = (j / n - 0.5) * mk.len, off = (hash(sd2 + j * 2.3) - 0.5) * 9, rr = 2.2 + 3.2 * hash(sd2 * 3 + j);
          var cx = dx * t - dz * off, cz = dz * t + dx * off;
          heads.push([cx, cz, rr]);
          b.tube([cx, -0.8, cz], [cx, 0.25 + 0.5 * hash(sd2 + j), cz], rr, rr * 0.45, [0.36, 0.30, 0.24], 7);
          b.disc([cx, 0.25 + 0.5 * hash(sd2 + j), cz], rr * 0.45, [0.42, 0.35, 0.27], 7);
        }
        for (j = 0; j < heads.length; j++) dm.fan([heads[j][0], heads[j][1]], heads[j][2] * 1.5, heads[j][2] * 6, 0, SHORE.sand.col, 0.50, 10);
        for (j = 0; j < heads.length; j++) dm.fan([heads[j][0], heads[j][1]], heads[j][2] * 1.5, heads[j][2] * 3.0, 2, FOAM, 1.0, 10);
        push(b, mk.x, mk.z); pushShore(dm, mk.x, mk.z);
      }
    });
    this.envPos = null; this.envFace = 0; void gl;
  };

  // maillages dépendant du matériel (planche, foil, wing)
  FoilRenderer.prototype.setGear = function (geo) {
    if (this.geoKey === geo.key) return;
    this.geoKey = geo.key; this.free(this.mBoard); this.free(this.mFoil); this.free(this.mWing); this.free(this.mHublot);
    this.mBoard = this.mesh(F.buildBoard(geo, this.livree)); this.mFoil = this.mesh(F.buildFoil(geo)); this.mWing = this.mesh(F.buildWing(geo, false, this.livree)); this.mHublot = this.mesh(F.buildWing(geo, true, this.livree));
    this.wingChordR = F.cordeWing(geo);
  };

  // ---------------- qualité du rendu ----------------
  FoilRenderer.prototype.complet = function () { return LEVELS[this.level].hq; };
  FoilRenderer.prototype.applyLevel = function () { this.scale = LEVELS[this.level].sc; this.cib = this.libereCibles(); };
  // mode : 'auto' (rendu complet, allégé de lui-même si l'image saccade), 'haut' (toujours complet), 'bas' (allégé)
  FoilRenderer.prototype.setQualityMode = function (mode) {
    var hq = LEVELS[this.level].hq;
    this.qMode = mode === 'haut' || mode === 'bas' ? mode : 'auto';
    this.level = this.qMode === 'bas' ? 2 : (this.qMode === 'auto' && this.logiciel ? 3 : 0); this.fN = 0; this.fT = 0; this.warm = 1;
    this.applyLevel(); if (hq !== LEVELS[this.level].hq) this.cielVieux = true;
  };
  // À appeler à chaque image avec le temps réel écoulé (s). Sur deux secondes, sous ~37 images par seconde : on descend d'un niveau.
  // Renvoie true quand le niveau vient de changer.
  FoilRenderer.prototype.tick = function (dt) {
    if (this.qMode === 'haut' || this.level >= LEVELS.length - 1) return false;
    if (!(dt > 0) || dt > 1) { this.fN = 0; this.fT = 0; return false; }             // onglet masqué, reprise après une pause
    this.fN++; this.fT += dt;
    if (this.fT < 2) return false;
    var ms = 1000 * this.fT / this.fN; this.fN = 0; this.fT = 0;
    if (this.warm > 0) { this.warm--; return false; }                                // le temps que les programmes se compilent
    if (ms <= 27) return false;
    this.level = ms > 55 ? Math.max(this.level + 1, 2) : this.level + 1;             // très lent : on passe tout de suite au rendu allégé
    this.warm = 1; this.applyLevel();
    return true;
  };
  FoilRenderer.prototype.resize = function () {
    var c = this.canvas, dpr = Math.min(window.devicePixelRatio || 1, 2) * this.scale;
    var w = Math.max(2, Math.floor(c.clientWidth * dpr)), h = Math.max(2, Math.floor(c.clientHeight * dpr));
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    this.larg = w; this.haut = h; this.aspect = w / h;
  };

  // ---------------- image intermédiaire en haute dynamique ----------------
  FoilRenderer.prototype.libereCibles = function () {
    var gl = this.gl, C = this.cib; if (!C) return null;
    if (C.ms) { gl.deleteRenderbuffer(C.ms); gl.deleteFramebuffer(C.fbMs); } gl.deleteRenderbuffer(C.z); gl.deleteFramebuffer(C.fb); gl.deleteTexture(C.t);
    C.halo.forEach(function (h) { gl.deleteTexture(h.t); gl.deleteFramebuffer(h.fb); }); if (C.verre) { gl.deleteTexture(C.verre.t); gl.deleteFramebuffer(C.verre.fb); } return null;
  };
  FoilRenderer.prototype.cibles = function () {
    var gl = this.gl, C = this.cib, w = this.larg, h = this.haut, lv = LEVELS[this.level], f = this.fl, self = this, i;
    if (C && C.w === w && C.h === h) return C;
    this.libereCibles(); C = { w: w, h: h, halo: [], ms: null };
    function cible(w, h) {
      var t = gl.createTexture(), fb = gl.createFramebuffer(), W = gl.TEXTURE_2D; gl.activeTexture(gl.TEXTURE0 + 9); gl.bindTexture(W, t); gl.texImage2D(W, 0, f.i, w, h, 0, f.f, f.t, null);
      gl.texParameteri(W, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(W, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(W, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(W, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, W, t, 0); return { t: t, fb: fb, w: w, h: h };
    }
    var p = cible(w, h), n = Math.min(lv.ms, gl.getParameter(gl.MAX_SAMPLES) || 0), sup = gl.getInternalformatParameter(gl.RENDERBUFFER, f.i, gl.SAMPLES); if (sup && sup.length) n = Math.min(n, sup[0]); else n = 0;
    C.t = p.t; C.fb = p.fb; C.z = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, C.z);
    if (n > 1) {
      gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.DEPTH_COMPONENT24, w, h); C.ms = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, C.ms); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, f.i, w, h);
      C.fbMs = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, C.fbMs); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, C.ms); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, C.z);
    } else { gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h); gl.bindFramebuffer(gl.FRAMEBUFFER, C.fb); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, C.z); }
    var bon = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE; gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    if (!bon && !gl.isContextLost()) { this.cib = C; this.libereCibles(); this.cib = null; this.direct = true; this.progs = {}; return null; }      // refusé : rendu direct
    var hw = w, hh = h; for (i = 0; i < 6; i++) { hw = Math.max(2, hw >> 1); hh = Math.max(2, hh >> 1); if (hh < 6) break; C.halo.push(cible(hw, hh)); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); void self; this.cib = C; return C;
  };
  FoilRenderer.prototype.imageFinale = function (C) {
    var gl = this.gl, u, i, h = C.halo, src, ve;
    if (C.ms) { gl.bindFramebuffer(gl.READ_FRAMEBUFFER, C.fbMs); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, C.fb); gl.blitFramebuffer(0, 0, C.w, C.h, 0, 0, C.w, C.h, gl.COLOR_BUFFER_BIT, gl.NEAREST); }
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(false);
    u = this.emploie(this.prog(['VS_PLEIN', 'FS_REDUIT'], ['aGrid']));
    src = { t: C.t, w: C.w, h: C.h };
    for (i = 0; i < h.length; i++) { gl.bindFramebuffer(gl.FRAMEBUFFER, h[i].fb); gl.viewport(0, 0, h[i].w, h[i].h); this.unite(9, src.t); gl.uniform2f(u.uPx, 1 / src.w, 1 / src.h); gl.uniform1f(u.uSeuil, i === 0 ? 2.1 / Math.max(this.expo, 0.3) : 0); this.quad(); src = h[i]; }
    u = this.emploie(this.prog(['VS_PLEIN', 'FS_GRANDIT'], ['aGrid'])); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    for (i = h.length - 1; i > 0; i--) { gl.bindFramebuffer(gl.FRAMEBUFFER, h[i - 1].fb); gl.viewport(0, 0, h[i - 1].w, h[i - 1].h); this.unite(9, h[i].t); gl.uniform2f(u.uPx, 1 / h[i].w, 1 / h[i].h); this.quad(); }
    gl.disable(gl.BLEND); ve = this.yeuxIci ? Yeux.verre(this, C) : null;                  // (les gouttes sur les lunettes, dans la vue du rider)
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(this.coin[0], this.coin[1], C.w, C.h);
    u = this.emploie(this.prog(['VS_PLEIN', 'FS_FINAL'], ['aGrid'], ve ? 'VERRE' : '')); if (ve) { this.unite(11, ve); gl.uniform3fv(u.uClair, add(this.air.haut, scl(this.air.esol, 0.10))); } this.unite(9, C.t); this.unite(10, h[0].t); gl.uniform1f(u.uExpo, this.expo); gl.uniform1f(u.uHaloK, 0.030); gl.uniform1f(u.uAsp, this.aspect); this.quad();
  };

  // ---------------- embruns ----------------
  // genre : 0 gouttes, 1 brume
  FoilRenderer.prototype.emit = function (p, v, size, life, n, spread, genre) {
    for (var i = 0; i < n; i++) {
      if (this.pt.length >= this.maxPt) this.pt.shift();
      var g = genre === undefined ? (Math.random() < 0.22 ? 1 : 0) : genre;
      this.pt.push({ x: p[0] + (Math.random() - 0.5) * spread, y: p[1] + Math.random() * 0.05, z: p[2] + (Math.random() - 0.5) * spread,
        vx: v[0] + (Math.random() - 0.5) * 1.6, vy: v[1] + Math.random() * 1.3, vz: v[2] + (Math.random() - 0.5) * 1.6, g: g,
        s: size * (g ? 2.4 + 2.2 * Math.random() : 0.22 + 0.42 * Math.random()), l: life * (0.6 + 0.8 * Math.random()) * (g ? 1.25 : 1), t: 0 });
    }
  };
  FoilRenderer.prototype.stepParticles = function (dt, sim) {
    var out = [], p, i, w, wx = sim._wx || 0, wz = sim._wz || 0, k;
    for (i = 0; i < this.pt.length; i++) {
      p = this.pt[i]; p.t += dt; if (p.t > p.l) continue;
      p.vy -= (p.g ? 4.5 : 9.81) * dt; k = (p.g ? 2.2 : 0.35) * dt; p.vx += (wx * 0.8 - p.vx) * k; p.vz += (wz * 0.8 - p.vz) * k;      // le vent emporte la brume
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (p.vy < 0) { w = sim.eta(p.x, p.z); if (p.y < w) { if (!p.g) continue; p.y = w; p.vy = 0; p.vx *= 0.5; p.vz *= 0.5; } }
      out.push(p);
    }
    this.pt = out;
  };

  // ---------------- dessin d'un maillage ----------------
  // Les objets mobiles (rider, matériel) sont d'abord mis en liste : ils servent deux fois, pour l'ombre portée et pour l'image.
  FoilRenderer.prototype.poser = function (m, model, tint, mat, sansOmbre) {
    var o = this.liste[this.nListe]; if (!o) o = this.liste[this.nListe] = { M: new Float32Array(16) }; this.nListe++;
    o.m = m; o.M.set(model); o.tint = tint || null; o.mat = mat || this.curMat; o.ombre = !sansOmbre; o.eau = this.eauIci; o.os = null; if (m === this.mWing) this.hubM = o.M;
  };
  var BLANC = [1, 1, 1, 1];
  FoilRenderer.prototype.drawMesh = function (m, model, tint, mat) {
    var gl = this.gl, u = this.uObj;
    gl.uniform4fv(u.uMat, mat || this.curMat);
    gl.bindBuffer(gl.ARRAY_BUFFER, m.b);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 40, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 40, 12); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 40, 24);
    gl.uniformMatrix4fv(u.uModel, false, model); gl.uniform4fv(u.uTint, tint || BLANC);
    this.tire(m);
  };
  // programme des objets, avec la lumière du moment
  FoilRenderer.prototype.objets = function (inst, os) {
    var gl = this.gl, hq = LEVELS[this.level].hq && !this.cubeEnCours, d = (hq ? 'HQ ' : '') + (this.ombres && !this.cubeEnCours && !inst ? 'OMBRES ' : '') + (this.soi ? 'SOI ' : '') + (inst ? 'INST' : (os ? 'OS' : ''));
    var u = this.emploie(this.prog(['VS_OBJ', 'FS_OBJ'], inst ? ['aPos', 'aNor', 'aCol', 'aI0', 'aI1'] : (os ? ['aPos', 'aNor', 'aCol', 'aOs', 'aPds'] : ['aPos', 'aNor', 'aCol']), d));
    if (!inst && !os) this.uObj = u;
    this.uAir(u); gl.uniformMatrix4fv(u.uVP, false, this.vp); gl.uniform3fv(u.uCam, this.camPos); gl.uniform1f(u.uUnlit, 0); gl.uniform1f(u.uWaterY, -50);
    if (u.uVent) gl.uniform3f(u.uVent, this.vent2[0], this.vent2[1], this.temps);
    if (u.uEauP) gl.uniform4fv(u.uEauP, this.planEau);
    if (u.uOmbM) { gl.uniformMatrix4fv(u.uOmbM, false, this.omb.M); gl.uniform1f(u.uOmbPx, 1.1 / this.omb.n); this.unite(5, this.omb.t); }
    return u;
  };

  // ---------------- sillage ----------------
  // Ruban d'écume : cinq sommets en travers de chaque point (bords transparents), largeur et effacement selon l'âge.
  // head : point provisoire à l'endroit où la planche (ou le mât) coupe l'eau en ce moment.
  FoilRenderer.prototype.wakeMesh = function (now, origin, head) {
    var pts = this.wake, np = pts.length, n = np + (head ? 1 : 0), d = this.wakeData, T = this.wkT, k = 0, i, j, c;
    if (n < 2) return 0;
    var X = T[0], Z = T[1], HW = T[2], AL = T[3], CE = T[4], NX = T[5], NZ = T[6];
    for (i = 0; i < n; i++) {
      var p = i < np ? pts[i] : head, age = Math.max(0, now - p.t), fr = clamp(1 - age / p.life, 0, 1);
      X[i] = p.x - origin[0]; Z[i] = p.z - origin[2];
      HW[i] = p.w + p.g * Math.pow(age, 0.75);
      AL[i] = p.s * Math.pow(fr, 1.3);
      CE[i] = p.c * (0.35 + 0.65 * fr);
    }
    function brk(q) { return q < np ? pts[q].brk : head.brk; }
    for (i = 0; i < n; i++) {
      var i0 = (i > 0 && !brk(i)) ? i - 1 : i, i1 = (i < n - 1 && !brk(i + 1)) ? i + 1 : i;
      var dx = X[i1] - X[i0], dz = Z[i1] - Z[i0], l = Math.sqrt(dx * dx + dz * dz);
      if (l < 1e-4) { NX[i] = 0; NZ[i] = 0; } else { NX[i] = -dz / l; NZ[i] = dx / l; }
    }
    for (i = 0; i < n - 1; i++) {
      if (brk(i + 1)) continue;
      for (j = 0; j < 4; j++) for (c = 0; c < 6; c++) {
        var pi = i + (c === 1 || c === 2 || c === 4 ? 1 : 0), pj = j + (c === 2 || c === 4 || c === 5 ? 1 : 0), e = WAKE_E[pj];
        d[k++] = X[pi] + NX[pi] * HW[pi] * e; d[k++] = Z[pi] + NZ[pi] * HW[pi] * e; d[k++] = 1;
        d[k++] = FOAM[0]; d[k++] = FOAM[1]; d[k++] = FOAM[2];
        d[k++] = pj === 0 || pj === 4 ? 0 : AL[pi] * (pj === 2 ? CE[pi] : 1);
      }
    }
    return k / 7;
  };

  // Marques d'un défi : [{ t: 'bouee', x, z, col, forme, fanion, r, h, mat }, { t: 'cible', x, z, r },
  //   { t: 'bande', x, z, x2, z2, w, col, a }, { t: 'pointilles', x, z, x2, z2, w, pas, col, a },
  //   { t: 'zone', x, z, r, etat }] ; liste vide pour les retirer
  FoilRenderer.prototype.setMarks = function (list, windDir) {
    var i, self = this; this.defMarks = [list, windDir];
    for (i = 0; i < this.marks.length; i++) this.free(this.marks[i].m);
    for (i = 0; i < this.markDecals.length; i++) this.free(this.markDecals[i].m);
    this.marks = []; this.markDecals = [];
    (list || []).forEach(function (mk) {
      var b = new MeshBuilder(), dm = new DecalBuilder(), col = mk.col && mk.col.length ? mk.col : [0.97, 0.97, 0.95];
      if (mk.t === 'bouee') F.buildMark(b, mk, windDir || 0);
      else if (mk.t === 'cible') {
        F.decalRing(dm, [0, 0], mk.r * 0.92, mk.r, [0.96, 0.96, 0.94], 0.70, 48); F.decalRing(dm, [0, 0], mk.r * 0.555, mk.r * 0.60, [0.96, 0.96, 0.94], 0.62, 40);
        F.decalRing(dm, [0, 0], mk.r * 0.21, mk.r * 0.25, [0.95, 0.25, 0.20], 0.80, 32); dm.fan([0, 0], mk.r * 0.035, mk.r * 0.05, 0, [0.99, 0.86, 0.10], 0.9, 16);
      } else if (mk.t === 'zone' && mk.pas) {               // le cercle d'une bouée, dans ses trois états : chaque vue prend celui qui répond à son passage (view.passage)
        ['fait', 'prochain', 'apres'].forEach(function (e) { var dz = new DecalBuilder(); F.decalZone(dz, mk.r, e); self.markDecals.push({ m: self.mesh(dz), x: mk.x, z: mk.z, pas: mk.pas, etat: e }); });
      } else if (mk.t === 'zone') F.decalZone(dm, mk.r, mk.etat);
      else if (mk.t === 'bande') F.decalBand(dm, [0, 0], [mk.x2 - mk.x, mk.z2 - mk.z], mk.w || 0.3, col, mk.a || 0.6);
      else if (mk.t === 'pointilles') {
        var dx = mk.x2 - mk.x, dz = mk.z2 - mk.z, L = Math.sqrt(dx * dx + dz * dz), pas = mk.pas || 8, t;
        for (t = 0; t < L; t += pas) F.decalBand(dm, [dx * t / L, dz * t / L], [dx * Math.min(L, t + pas * 0.5) / L, dz * Math.min(L, t + pas * 0.5) / L], mk.w || 0.25, col, mk.a || 0.6);
      }
      if (b.n) self.marks.push({ m: self.mesh(b), x: mk.x, z: mk.z });
      if (dm.n) self.markDecals.push({ m: self.mesh(dm), x: mk.x, z: mk.z });
    });
  };

  // ---------------- caméra ----------------
  // Le joueur tourne la caméra (stick droit) : dx > 0, elle regarde plus à droite (elle tourne autour du rider) ;
  // dy > 0, elle monte. Vitesses à fond de course : 110° et 63° par seconde. Le stick lâché, elle revient (voir retour).
  FoilRenderer.VUES = [0, 4, 1, 2, 3]; FoilRenderer.NOMS_VUES = { 0: 'Vue : derrière toi', 4: 'Vue : à travers tes yeux', 1: 'Vue : de côté', 2: 'Vue : d\'en haut', 3: 'Vue : de face' };
  // la vue suivante d'une caméra (celle du moteur, ou celle d'un joueur en écran partagé)
  FoilRenderer.changerVue = function (cam) { var V = FoilRenderer.VUES; cam.camMode = V[(V.indexOf(cam.camMode) + 1) % V.length]; cam.camOrb = [0, 0]; return cam.camMode; };
  // À la souris (ou du doigt), on glisse : dx, dy en radians. Dans la vue des yeux, c'est la tête qui tourne : ±130° et de quoi voir ses pieds ou le ciel.
  FoilRenderer.prototype.tourner = function (dx, dy) {
    var o = this.camOrb; this.camLib = 0;
    if (this.camMode === 4) { o[0] = clamp(o[0] + dx, -2.27, 2.27); o[1] = clamp(o[1] - dy, -1.12, 1.15); return; }
    o[0] += dx; if (o[0] > Math.PI) o[0] -= 2 * Math.PI; else if (o[0] < -Math.PI) o[0] += 2 * Math.PI;
    o[1] = clamp(o[1] + dy, Math.min(0, 0.03 - this.camEl0), Math.max(0, 1.4 - this.camEl0));
  };
  FoilRenderer.prototype.orbite = function (dx, dy, dt) {
    var o = this.camOrb; this.camLib = 0;
    if (this.camMode === 4) { FoilRenderer.prototype.tourner.call(this, dx * 2.7 * dt, dy * 1.7 * dt); return; }      // tourner la tête va plus vite que tourner autour du rider
    o[0] += dx * 1.9 * dt;
    if (o[0] > Math.PI) o[0] -= 2 * Math.PI; else if (o[0] < -Math.PI) o[0] += 2 * Math.PI;
    o[1] = clamp(o[1] + dy * 1.1 * dt, Math.min(0, 0.03 - this.camEl0), Math.max(0, 1.4 - this.camEl0));
  };
  FoilRenderer.prototype.recentrer = function () { this.camOrb = [0, 0]; };
  // Le stick droit lâché depuis RET_ATT secondes, la caméra revient d'elle-même derrière le rider, sans à-coup et à RET_V radians par seconde au
  // plus : ce que l'on voit droit devant est donc, à cet instant près, ce vers quoi l'on va, et ce que montre la flèche de la carte.
  // (Jusqu'à la version 7.0 elle restait où on l'avait laissée : tournée vers la côte, on croyait y aller alors qu'on allait au large.)
  var RET_ATT = 0.8, RET_V = 2.6;
  // (tete : dans la vue des yeux, on regarde de nouveau devant soi plus tôt)
  function retour(cam, dt, tete) {
    var o = cam.camOrb, i, a, k; cam.camLib += dt; if (!o[0] && !o[1]) return;
    k = clamp((cam.camLib - (tete ? 0.30 : RET_ATT)) / (tete ? 0.35 : 0.5), 0, 1); if (!k) return;
    for (i = 0; i < 2; i++) { a = Math.abs(o[i]); o[i] = a < 0.001 ? 0 : (o[i] < 0 ? -1 : 1) * (a - k * Math.min(a * (1 - Math.exp(-dt / (tete ? 0.24 : 0.35))), (tete ? 4 : RET_V) * dt)); }
  }
  // Où regarde la caméra (cap, en radians) et la moitié de ce qu'elle embrasse en largeur : pour la carte (js/hud.js). cam : une caméra d'écran partagé.
  FoilRenderer.prototype.regard = function (cam) {
    var c = cam || this; return { cap: Math.atan2(c.camTgt[0] - c.camPos[0], c.camPos[2] - c.camTgt[2]), demi: Math.atan(Math.tan((this.fovA || 1) / 2) * this.aspect) };
  };
  // Position à l'écran (pixels CSS) d'un point du monde ; w < 0 : derrière la caméra
  // (cam : une caméra d'écran partagé ; la position est alors celle de sa vue, sur la page)
  FoilRenderer.prototype.project = function (p, cam) {
    var m = cam ? cam.vp : this.vp, o = (cam || this).lastOrigin || [0, 0, 0], R = (cam && cam.rect) || { x: 0, y: 0, w: 1, h: 1 }, x = p[0] - o[0], y = p[1], z = p[2] - o[2];
    var cx = m[0] * x + m[4] * y + m[8] * z + m[12], cy = m[1] * x + m[5] * y + m[9] * z + m[13], cw = m[3] * x + m[7] * y + m[11] * z + m[15];
    return { x: (R.x + (cx / cw * 0.5 + 0.5) * R.w) * this.canvas.clientWidth, y: (R.y + (0.5 - cy / cw * 0.5) * R.h) * this.canvas.clientHeight, w: cw };
  };
  // Champ de vision vertical (radians) pour un champ de base de v degrés. Sur un écran très large, il se resserre pour que le champ
  // horizontal ne dépasse pas 100° ; dans une fenêtre en hauteur, il s'ouvre pour en garder au moins 50°. Sans saut entre les deux.
  // (Jusqu'à la 5.1, il passait d'un coup de 55° à 61° quand la fenêtre dépassait un rapport de 2,1.)
  function champ(v, asp) {
    var t = Math.tan(v * DEG / 2), h = t * asp;
    if (h > Math.tan(50 * DEG)) t = Math.tan(50 * DEG) / asp; else if (h < Math.tan(25 * DEG)) t = Math.min(Math.tan(25 * DEG) / asp, Math.tan(44 * DEG));
    return 2 * Math.atan(t);
  }
  FoilRenderer.champ = champ;
  FoilRenderer.prototype.cadre = function (eye, tgt, fov, pres, haut) {
    F.perspective(this.proj, fov, this.aspect, pres || 0.3, 90000); F.lookAt(this.view, eye, tgt, haut || [0, 1, 0]); F.mul(this.vp, this.proj, this.view);
    this.pixAng = 2 * Math.tan(fov / 2) / this.haut; this.fovA = fov;
    var v = this.view, t = Math.tan(fov / 2), a = t * this.aspect; this.axes = [[v[0] * a, v[4] * a, v[8] * a], [v[1] * t, v[5] * t, v[9] * t], [-v[2], -v[6], -v[10]]];
    // plans de la pyramide de vue (pour ne pas dessiner ce qui est hors champ)
    var m = this.vp, P = [], i, s, l; for (i = 0; i < 3; i++) for (s = -1; s <= 1; s += 2) { if (i === 2 && s > 0) continue; var q = [m[3] - s * m[i], m[7] - s * m[4 + i], m[11] - s * m[8 + i], m[15] - s * m[12 + i]]; l = Math.sqrt(q[0] * q[0] + q[1] * q[1] + q[2] * q[2]) || 1; P.push([q[0] / l, q[1] / l, q[2] / l, q[3] / l]); } this.plans = P;
  };
  // une sphère (repère du rendu) est-elle dans le champ ?
  FoilRenderer.prototype.voit = function (x, y, z, r) { if (this.cubeEnCours) return true; for (var i = 0, P = this.plans; i < P.length; i++) if (P[i][0] * x + P[i][1] * y + P[i][2] * z + P[i][3] < -r) return false; return true; };

  // ---------------- passes ----------------
  FoilRenderer.prototype.passeCiel = function (ax) {
    var gl = this.gl, u; gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.disable(gl.BLEND);
    u = this.emploie(this.prog(['VS_PLEIN', 'FS_CIEL'], ['aGrid'])); this.uAir(u); this.unite(2, this.ciel.t, true);
    gl.uniform3fv(u.uFx, ax[0]); gl.uniform3fv(u.uFy, ax[1]); gl.uniform3fv(u.uFz, ax[2]); this.quad();
    gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL);
  };
  // ce qui ne bouge pas : relief et côte lointaine, repères du plan d'eau ; reflet : pour le cube des reflets, sans les petites choses
  FoilRenderer.prototype.passeDecor = function (sim, origin, Ow, reflet) {
    var gl = this.gl, i, u, ID = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], dc, ddx, ddz, dyb;
    this.unite(0, this.tex); this.unite(2, this.ciel.t, true);
    if (this.mLoin && root.FoilDecor) root.FoilDecor.dessinerLoin(this, origin, Ow);
    if (this.reel && this.cote) root.FoilDecor.dessinerCote(this, origin, reflet);
    u = this.objets(); if (this.env && !this.cubeEnCours) this.unite(3, this.env.t, true); this.curMat = MAT.def;
    for (i = 0; i < this.decor.length; i++) {
      dc = this.decor[i]; ddx = dc.x - Ow[0]; ddz = dc.z - Ow[2];
      if (ddx * ddx + ddz * ddz > 4200 * 4200) continue;
      dyb = dc.bob ? sim.eta(dc.x, dc.z) : 0; gl.uniform1f(u.uWaterY, dyb);
      this.drawMesh(dc.m, basis(this.m, ID[0], ID[1], ID[2], [dc.x - origin[0], dyb, dc.z - origin[2]]));
    }
    if (this.reel && this.fixe) root.FoilDecor.dessinerFixe(this, sim, origin, reflet);
  };

  // Sous la surface, un fond uni de la couleur de l'eau : la transparence qui laisse voir le foil ne montre ainsi ni le ciel, ni le bord d'un morceau de relief
  FoilRenderer.prototype.fondEau = function (sim, origin, Ow) {
    var gl = this.gl, u = this.uObj, A = this.air, E = add(scl(A.esol, 0.97 * Math.max(A.sol[1], 0.05)), A.haut), c = mulv(this.eau.r, E), h = this.reel && sim.lieu ? Math.max(0, sim.lieu.prof(Ow[0], Ow[2])) : 40, f = lin(this.eau.f), k, t;
    if (h < 22) for (k = 0; k < 3; k++) { t = Math.exp(-2.35 * this.eau.k[k] * h); c[k] = c[k] * (1 - t) + 0.8 * f[k] * E[k] * t; }
    this.couleurEau = c; gl.uniform1f(u.uUnlit, 1); this.drawMesh(this.mFondEau, basis(this.m, [1, 0, 0], [0, 1, 0], [0, 0, 1], [Ow[0] - origin[0], -1.6, Ow[2] - origin[2]]), [c[0], c[1], c[2], 1], MAT.mat); gl.uniform1f(u.uUnlit, 0);
  };

  // ---------------- le rider à l'écran ----------------
  var ID3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, 0]];
  // les articulations d'un rider : ce qu'attend FoilCorps.matrices ([0] : la droite, [1] : la gauche)
  function squelette() { var q = {}; ['S', 'E', 'M', 'ax', 'dm', 'he', 'J', 'K', 'A', 'hj', 'P', 'av', 'ph'].forEach(function (k) { q[k] = [null, null]; }); return q; }
  // Ce qui changerait de place d'un coup, d'une image à l'autre (la wing qui passe d'une main à l'autre, ou de l'eau aux mains du rider ; une main qui change
  // de poignée) glisse vers sa nouvelle place. g : l'état gardé ; p : où il devrait être, par rapport à la planche ; seuil (m) : à partir de quand c'est un saut ; T : durée (s).
  // Rend la part qui reste à parcourir (1 : on vient de partir, 0 : on y est), et déplace p d'autant.
  function glisser(g, p, seuil, T, dt, net) {
    var k = 0, i, d;
    if (net || !g.vu) { g.reste = 0; } else { d = sub(p, g.but); if (dot(d, d) > seuil * seuil) { g.de = sub(g.vu, p); g.t = 0; g.T = T; g.reste = 1; } }
    g.but = p.slice();
    if (g.reste > 0) { g.t += dt; k = g.reste = 1 - smooth(g.t / g.T); if (k < 1e-3) k = g.reste = 0; for (i = 0; i < 3; i++) p[i] += g.de[i] * k; }
    g.vu = p.slice(); return k;
  }
  // une jambe : hanche, cheville, où pointe le genou, orteils, dessus du pied
  FoilRenderer.prototype.jambe = function (c, J, A, hint, av, haut) {
    var q = this.sq; q.J[c] = J; q.K[c] = ik2(J, A, K.CUISSE, K.TIBIA, hint); q.A[c] = A; q.hj[c] = hint; q.av[c] = av; q.ph[c] = haut; q.P[c] = mad(mad(A, haut, -0.088), av, 0.030);
  };
  // Un bras : l'épaule S, la main M serrée sur une poignée d'axe ax, le dos de la main vers dos, le coude vers hint.
  // cd (la mémoire des coudes d'un rider) : le coude peut tourner autour de l'axe épaule-main quand la prise le demande, comme celui de tout le monde. L'avant-bras
  // ne se tord que d'un quart de tour de chaque côté, le poignet ne se couche pas le long de la poignée, et le coude ne rentre pas dans les côtes. Il y va en douceur.
  FoilRenderer.prototype.bras = function (c, S, M, ax, hint, dos, cd, dt) {
    var q = this.sq, u = nrm(sub(M, S)), h = nrm(sub(hint, scl(u, dot(u, hint)))), v = cross(u, h), e = [], i, r, m = 0, y, z;
    q.S[c] = S; q.M[c] = M; q.ax[c] = ax; q.dm[c] = dos;
    function coude(r) { q.he[c] = add(scl(h, Math.cos(r)), scl(v, Math.sin(r))); q.E[c] = ik2(S, M, K.BRAS, K.AVANT, q.he[c]); }
    if (!cd) { coude(0); return; }
    for (i = 0; i <= 18; i++) {
      r = 0.16 * (i - 9); coude(r); y = nrm(sub(M, q.E[c])); z = sub(q.E[c], q.H);
      e[i] = 0.05 * r * r + 3 * Math.pow(Math.max(0, Math.abs(K.torsion(q, c) + 0.12) - 1.25), 2) + 8 * Math.pow(Math.max(0, Math.abs(dot(ax, y)) - 0.72), 2) + 30 * Math.pow(Math.max(0, 0.22 - len(sub(z, scl(q.u, clamp(dot(z, q.u), 0, K.EP))))), 2);
      if (e[i] < e[m]) m = i;
    }
    r = 0.16 * (m - 9); if (m > 0 && m < 18 && (y = e[m - 1] - 2 * e[m] + e[m + 1]) > 1e-9) r += 0.08 * (e[m - 1] - e[m + 1]) / y;      // (entre deux essais : le sommet de la parabole)
    if (cd[c] && dt > 0) {      // de là où il était, par le plus court, à 8 radians par seconde au plus
      i = Math.atan2(dot(cd[c], v), dot(cd[c], h)); y = Math.atan2(Math.sin(r - i), Math.cos(r - i)) * (1 - Math.exp(-dt / 0.09)); r = i + clamp(y, -8 * dt, 8 * dt);
    }
    coude(r); cd[c] = q.he[c];
  };
  // tête au bout du cou ; regard : direction (lissée d'une image à l'autre)
  FoilRenderer.prototype.poserTete = function (c, haut, regard, dt, net) {
    var t = this.tete, q = this.sq; if (!t || net) t = regard; else t = nrm(add(t, scl(sub(regard, t), 1 - Math.exp(-dt / 0.18)))); this.tete = t; q.c = c; q.th = haut; q.tz = t;
  };
  FoilRenderer.prototype.poserCorps = function () {
    this.os = K.matrices(this.sq, this.os); this.poser(this.mCorps[0], basis(this.m, ID3[0], ID3[1], ID3[2], ID3[3])); var o = this.liste[this.nListe - 1]; o.os = this.os; o.pal = this.pal;
  };
  // Une image. view : { dt, snap } ; view.autres : [{ sim, fig, net }], les adversaires à dessiner aussi ; view.noGrid : sans les bouées de repère.
  // view.cam = { eye, tgt, fov } et view.centre = [x, z] : la caméra n'est plus celle du rider (carte du Tour du monde) ; view.vide : aucun rider.
  FoilRenderer.prototype.draw = function (sim, view) {
    var riders = view.vide ? [] : [{ sim: sim, fig: this.fig0, net: view.snap }].concat(view.autres || []);
    this.drawVues([{ r: 0, sim: sim, view: view, x: 0, y: 0, w: 1, h: 1 }], riders, view.dt || 0.016);
  };
  // Plusieurs vues à la fois (écran partagé) : vues = [{ r : rang du rider suivi dans riders, sim, view, cam (camera()), x, y, w, h : la part de l'écran }].
  // Les vues ont toutes la même taille : elles sont dessinées l'une après l'autre dans les mêmes cibles, puis posées à leur place.
  FoilRenderer.prototype.drawVues = function (vues, riders, dt) {
    var gl = this.gl, i, v, W, H;
    if (this.perdu || gl.isContextLost()) return;
    this.resize(); W = this.larg; H = this.haut; this.n++; if (this.cielVieux) this.cuireCiel();
    this.nVues = vues.length;
    for (i = 0; i < riders.length; i++) riders[i].fig.yeux = false;
    for (i = 0; i < vues.length; i++) { v = vues[i]; if (Yeux && riders[v.r] && (v.cam || this).camMode === 4 && !v.view.cam && !v.view.centre) riders[v.r].fig.yeux = true; }      // ceux que l'on voit de l'intérieur
    for (i = 0; i < riders.length; i++) this.poserRider(riders[i], dt);
    this.stepParticles(dt, vues[0].sim);
    var mienne = {}; rendre(this, mienne, CH_CAM);
    for (i = 0; i < vues.length; i++) {
      v = vues[i]; this.larg = Math.max(2, Math.floor(W * v.w)); this.haut = Math.max(2, Math.floor(H * v.h)); this.aspect = this.larg / this.haut;
      this.coin = [Math.round(W * v.x), Math.max(0, H - Math.round(H * v.y) - this.haut)];                       // le coin bas gauche de la vue, dans le canevas
      if (v.cam) prendre(this, v.cam, CH_CAM);
      this.dessinerVue(v, riders, dt, i);
      if (v.cam) { rendre(this, v.cam, CH_CAM); v.cam.vp.set(this.vp); v.cam.rect = v; }
    }
    if (vues.length && vues[0].cam) prendre(this, mienne, CH_CAM);      // (la caméra du moteur n'est pas celle du dernier joueur)
    this.larg = W; this.haut = H; this.aspect = W / H;
  };

  // ------------------------------------------------------------------
  // Un rider : sa posture, sa wing, son matériel et son sillage, mis en liste (fig.liste) autour de sa propre origine (fig.origine).
  // Chaque vue décale ensuite ces matrices vers la sienne : un rider se pose une fois par image, quel que soit le nombre de vues.
  //   r = { sim, fig, net } ; net : sans lissage (un départ, un retour sur la planche)
  // ------------------------------------------------------------------
  FoilRenderer.prototype.poserRider = function (r, dt) {
    var sim = r.sim, fig = r.fig, tel = sim.tel, geo = sim.geo, self = this, view = { snap: !!r.net }, i;
    prendre(this, fig, CH_RIDER); this.setGear(geo); this.nListe = 0; this.eauIci = 0; this.hubM = null; this.curMat = MAT.def;
    var wd = sim.env.windDir, wind2 = [-Math.sin(wd), Math.cos(wd)], Ow = tel.O, origin = [Math.round(Ow[0]), 0, Math.round(Ow[2])];

    // orientation de la planche
    var q = sim.q, qw = q[0], qx = q[1], qy = q[2], qz = q[3];
    var Fx = [1 - 2 * (qy * qy + qz * qz), 2 * (qx * qy + qw * qz), 2 * (qx * qz - qw * qy)];
    var U = [2 * (qx * qy - qw * qz), 1 - 2 * (qx * qx + qz * qz), 2 * (qy * qz + qw * qx)];
    var Rt = [2 * (qx * qz + qw * qy), 2 * (qy * qz - qw * qx), 1 - 2 * (qx * qx + qy * qy)];
    var psi = tel.heading, phi = tel.roll, sps = Math.sin(psi), cps = Math.cos(psi), sph = Math.sin(phi), cph = Math.cos(phi);
    var NF = [sps, 0, -cps], NU = [cps * sph, cph, sps * sph], NR = [cps * cph, -sph, sps * cph];   // repère sans tangage
    var O = [Ow[0] - origin[0], Ow[1], Ow[2] - origin[2]], seaY = tel.eta || 0;      // seaY : niveau de l'eau au droit de la planche
    function bp(x, y, z) { return [O[0] + Fx[0] * x + U[0] * y + Rt[0] * z, O[1] + Fx[1] * x + U[1] * y + Rt[1] * z, O[2] + Fx[2] * x + U[2] * y + Rt[2] * z]; }
    function np(x, y, z) { return [O[0] + NF[0] * x + NU[0] * y + NR[0] * z, O[1] + NF[1] * x + NU[1] * y + NR[1] * z, O[2] + NF[2] * x + NU[2] * y + NR[2] * z]; }
    function sea(p) { return sim.eta(p[0] + origin[0], p[2] + origin[2]); }

    // ------------------------------------------------------------------
    // Le rider et son matériel : tout est posé dans la liste, puis dessiné deux fois (ombre, image)
    // ------------------------------------------------------------------
    var wingC, Xw, Yw, Zw, crashed = !!sim.crashed, swim = tel.posture === 'swim', Q = this.sq;
    var allure = crashed || swim ? 1 : ((tel.kn || 0) > 0.5 ? 2 : 3); fig.pas = !!fig.allure && fig.allure !== allure; if (fig.pas) fig.dou = fig.allure; fig.allure = allure;      // (se lever, se remettre à genoux : la pose change de formule)
    this.eauIci = seaY;
    var MB = basis(new Float32Array(16), Fx, U, Rt, O);
    this.poser(this.mBoard, MB, null, MAT.board); this.poser(this.mFoil, MB, null, MAT.carbon);
    var kn = tel.kn || 0, st = tel.stance || 1, face = st;               // regular : face à tribord
    var lift = tel.lift || [0, 1, 0], app = tel.app || [0, 0, 1], al = tel.wingAlpha || 0;
    // Vu par ses yeux, le rider a deux tenues, comme en vrai. Au près, la wing est à côté de lui, et il voit sa route devant le bord d'attaque. Du travers au
    // vent arrière, elle lui boucherait la vue : il la lève à plat au-dessus de lui, les deux mains devant, et regarde entre ses bras. Pas de demi-mesure :
    // entre les deux, c'est son bras avant qui passe devant ses yeux. xN : d'où vient le vent apparent (-1 : de face, 0 : de travers, 1 : de derrière).
    var xN = dot(app, NF), leveY = 0;
    if (fig.yeux) {
      if (view.snap || !fig.vuYeux) fig.haute = xN > -0.69; else if (fig.haute ? xN < -0.72 : xN > -0.66) fig.haute = !fig.haute;
      leveY = fig.haute ? 1.10 * (1 - clamp(tel.flag || 0, 0, 1)) : 0;
    }
    if (view.snap || !fig.yeux || !fig.vuYeux) this.leveY = fig.leveC = leveY;
    else { var kL = 1 - Math.exp(-dt / 0.12); fig.leveC += (leveY - fig.leveC) * kL; this.leveY += (fig.leveC - this.leveY) * kL; }      // (deux filtres à la suite : le geste part et s'arrête en douceur)
    fig.vuYeux = fig.yeux;
    var hY = smooth(this.leveY / 0.7);
    if (hY > 1e-3) {
      // vent dans le dos, une main serait derrière l'autre, dans l'axe de la route : il tient la wing en travers, comme un parachute
      var sgY = tel.sigma || 1, eY = Math.atan2(dot(app, NR) * sgY, xN), dY = sgY * hY * Math.max(0, 1.76 - eY) * smooth((eY + 1.5) / 0.7), cY = Math.cos(dY), sY = Math.sin(dY);
      app = [app[0] * cY - app[2] * sY, app[1], app[0] * sY + app[2] * cY]; lift = [lift[0] * cY - lift[2] * sY, lift[1], lift[0] * sY + lift[2] * cY];
      var kY = cross(app, lift); if (kY[1] < 0) kY = scl(kY, -1);                                   // elle se lève en tournant autour du vent apparent : elle garde son incidence
      var elY = Math.atan2(lift[1], Math.max(1e-6, Math.sqrt(lift[0] * lift[0] + lift[2] * lift[2]))), tY = Math.min(this.leveY, Math.max(0, 1.48 + 0.42 * Math.sqrt(Math.max(0, 1 - dot(app, NF) * dot(app, NF))) - elY));
      lift = nrm(add(scl(lift, Math.cos(tY)), scl(kY, Math.sin(tY))));
    }
    var cxv = clamp(sim.cx, -0.45, 0.3) * 0.75, czv = clamp(sim.cz, -0.6, 0.6) * 0.62;

    // La wing ne traverse pas la planche. sousPont : de combien un point (monde) est enfoncé sous le pont, 0 s'il n'est
    // pas au-dessus de la planche (même contour que son dessin, avec 10 cm de marge autour et 6 cm au-dessus).
    var Bd = geo.gear.board, xQ = geo.xTail;
    var sousPont = function (p) {
      var d = sub(p, O), xb = dot(d, Fx), zb = dot(d, Rt);
      if (xb < xQ - 0.10 || xb > xQ + Bd.L + 0.10) return 0;
      var xi = clamp((xb - xQ) / Bd.L * 2 - 1, -1, 1);
      if (Math.abs(zb) > F.contourPlanche(Bd, xi) + 0.10) return 0;
      var haut = 0.06 + (xi > 0.3 ? 0.0765 * Math.pow((xi - 0.3) / 0.7, 2) : 0), yb = dot(d, U);
      return yb < haut ? haut - yb : 0;
    };
    // Points de la wing à surveiller, dans son repère : la toile, du bord d'attaque au bord de fuite, sur ses deux moitiés
    // extérieures (les mêmes formules que son dessin), et les deux bouts de la latte centrale. Ils sont serrés (15 à
    // 20 cm) : le nez de la planche est étroit, et c'est lui qui perçait la toile. Calculés une fois par wing.
    var bwW = geo.wSpan, cRW = this.wingChordR || 2, ptsW = this.ptsW;
    if (!ptsW || this.ptsWCle !== bwW + '/' + cRW) {
      ptsW = this.ptsW = [[cRW * 0.52, 0, 0], [-cRW * 0.48, 0, 0]]; this.ptsWCle = bwW + '/' + cRW;
      [-1, -0.9, -0.8, -0.7, -0.6, -0.5, -0.4, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1].forEach(function (tq) {
        var b = F.bordsWing(cRW, bwW, tq), uq; for (uq = 0; uq <= 8; uq++) ptsW.push(lerp3(b.le, b.te, uq / 8));
      });
    }
    // le point de la wing (centre C, axes X, Y, Z) le plus enfoncé : sous le pont et, si eau est vrai, sous la surface de l'eau
    var pireW = function (C, X, Y, Z, eau) {
      var k, q, p, e, pire = null, pen = 0;
      for (k = 0; k < ptsW.length; k++) {
        q = ptsW[k]; p = [C[0] + X[0] * q[0] + Y[0] * q[1] + Z[0] * q[2], C[1] + X[1] * q[0] + Y[1] * q[1] + Z[1] * q[2], C[2] + X[2] * q[0] + Y[2] * q[1] + Z[2] * q[2]];
        e = sousPont(p);
        if (eau) e = Math.max(e, sea(p) + 0.10 - p[1]);
        if (e > pen) { pen = e; pire = q; }
      }
      return pire ? { q: pire, pen: pen } : null;
    };

    // La wing passe d'une main à l'autre, de l'eau aux mains du rider, ou change de bord au-dessus de sa tête : elle y va, au lieu d'y sauter. De l'ancienne
    // orientation à la nouvelle, il y a une rotation (axe g.ax, angle g.an) : elle s'annule peu à peu, comme l'écart de position.
    function glisserWing(T) {
      var g = fig.glW, w = sub(wingC, O), X0 = g.X, Y0 = g.Y, vire = !view.snap && g.Xb && dot(g.Xb, Xw) < 0.5, k; g.Xb = Xw; if (vire) g.haut = 0.35; else if (!g.reste) g.haut = 0;      // (en changeant de bord, elle passe plus haut, au-dessus de sa tête)
      k = glisser(g, w, fig.pas ? 0.02 : (vire ? 1e-6 : 0.45), vire ? 0.5 : T, dt, view.snap); var Z0, c, r, n;
      if (g.reste === 0 || !X0) g.ax = null;
      else if (!g.ax || g.t <= dt + 1e-6) {
        Z0 = cross(X0, Y0); c = clamp((dot(Xw, X0) + dot(Yw, Y0) + dot(Zw, Z0) - 1) / 2, -1, 1); g.an = Math.acos(c); g.ax = add(cross(Xw, X0), add(cross(Yw, Y0), cross(Zw, Z0)));
        if (len(g.ax) < 0.1) { g.ax = add(Xw, X0); [add(Yw, Y0), add(Zw, Z0)].forEach(function (v) { if (len(v) > len(g.ax)) g.ax = v; }); }      // (un demi-tour exact)
        g.ax = nrm(g.ax);
      }
      if (k && g.ax) {
        r = k * g.an; c = Math.cos(r); n = Math.sin(r);
        var tourne = function (v) { return add(add(scl(v, c), scl(cross(g.ax, v), n)), scl(g.ax, dot(g.ax, v) * (1 - c))); };
        Xw = nrm(tourne(Xw)); Yw = tourne(Yw); Yw = nrm(sub(Yw, scl(Xw, dot(Yw, Xw)))); Zw = cross(Xw, Yw); w[1] += g.haut * 4 * k * (1 - k); wingC = add(w, O); g.vu = w.slice();
      }
      g.X = Xw; g.Y = Yw; return k;
    }

    // Le bassin et le dos aussi : à genoux et debout, ils ne sont pas au même endroit (15 cm) ; il y va en un cinquième de seconde, et se redresse en une
    // demi-seconde quand il vient de se hisser à bord
    function glisserCorps(p, u) {
      var g = fig.glH, w = sub(p, O), k = glisser(g, w, fig.pas ? 0.02 : 9, fig.dou === 1 ? 0.5 : 0.22, dt, view.snap); if (fig.pas) g.u0 = Q.u.slice();
      for (var i = 0; i < 3; i++) p[i] = w[i] + O[i]; if (k && g.u0) { w = nrm(lerp3(u, g.u0, k)); u[0] = w[0]; u[1] = w[1]; u[2] = w[2]; }
    }

    // où regarde la poitrine : angle depuis le nez de la planche, vers tribord (lissé). Entre le nez et la wing : de trois quarts au travers ;
    // au vent arrière, la wing est devant, et le buste la suit, sinon une main passerait derrière l'épaule. Les pieds, eux, ne tournent pas :
    // debout, on ne se tord que jusqu'à 26° du côté des talons ; à genoux, face à la route, jusqu'à 52° de chaque côté.
    var genoux = kn > 0.5, angD = genoux ? 0 : (tel.sigma === st ? 0.86 * face : 0.20 * tel.sigma), tient = 1 - clamp(tel.flag || 0, 0, 1), dH = nrm([lift[0] + 0.22 * app[0], lift[1] + 0.22 * app[1], lift[2] + 0.22 * app[2]]);
    var tordu = function (b) { return genoux ? clamp(b, -0.9, 0.9) : face * clamp(b * face, -0.45, 1.35); };
    var versN = 0.6 * Math.cos(angD) + tient * (dot(dH, NF) + 1.4 * clamp(tel.fa || 0, -0.55, 0.55)), versT = 0.6 * Math.sin(angD) + tient * dot(dH, NR);
    var cibleB = tordu((1 - 0.15 * tient) * Math.atan2(versT, versN));
    if (fig.yeux) cibleB *= 1 - 0.72 * this.leveY / 1.15;                       // la wing levée devant lui : il se met face à la route, un bras de chaque côté du regard
    // Le boudin central doit rester en travers de ses épaules, une poignée devant chacune : dans l'axe du regard, une main serait devant l'autre, et les
    // bras se toucheraient. Il se tourne donc vers la wing tant qu'elle n'est pas à moins de 54° d'être bien en face.
    var xh = [Math.sin(al) * lift[0] - Math.cos(al) * app[0], 0, Math.sin(al) * lift[2] - Math.cos(al) * app[2]], xhN = dot(xh, NF), xhR = dot(xh, NR);
    if (xhN * xhN + xhR * xhR > 0.05) {
      var ecX = cibleB - Math.atan2(xhR, xhN) - (tel.sigma || 1) * Math.PI / 2; ecX = Math.atan2(Math.sin(ecX), Math.cos(ecX));
      if (Math.abs(ecX) > 0.95) cibleB = tordu(cibleB + tient * ((ecX > 0 ? 0.95 : -0.95) - ecX));
    }
    if (this.angB === undefined || view.snap) this.angB = cibleB; this.angB += (cibleB - this.angB) * (1 - Math.exp(-dt / 0.16));
    // Tronc, tête, bras et wing à partir des hanches. acrossBoard : épaules en travers (à genoux, on regarde devant) ; debout, le buste
    // est tourné vers la wing : de trois quarts quand on navigue talons au vent, vers le nez quand la wing est de l'autre côté.
    var upperBody = function (hips, tors, acrossBoard) {
      var a, ax;
      a = add(scl(NF, Math.cos(self.angB)), scl(NR, Math.sin(self.angB))); a = nrm(sub(a, scl(tors, dot(a, tors))));      // devant la poitrine
      var droite = nrm(cross(a, tors));                                                                                      // le côté droit du rider
      // dirT : direction de la traction. On voit ce que le joueur fait de la wing : rapprochée du corps quand elle est bordée (les bras se
      // plient), éloignée quand elle est choquée (bras tendus) ; emmenée vers le nez ou vers la queue comme il la place (tel.fa, 0,55 m
      // au plus dans la simulation, 0,45 m à l'image).
      var dirT = nrm([lift[0] + 0.22 * app[0], lift[1] + 0.22 * app[1], lift[2] + 0.22 * app[2]]);
      self.dirW = view.snap ? dirT : nrm(add(self.dirW, scl(sub(dirT, self.dirW), 1 - Math.exp(-dt / 0.10))));
      var shC = mad(hips, tors, K.EP);
      wingC = add(mad(shC, self.dirW, 0.72 - 0.34 * clamp(tel.sheet || 0, 0, 1)), scl(NF, 0.82 * clamp(tel.fa || 0, -0.55, 0.55)));
      if (hY > 1e-3) wingC = lerp3(wingC, add(mad(shC, NF, 0.50 - 0.18 * clamp(tel.sheet || 0, 0, 1) + 0.25 * clamp(tel.fa || 0, -0.55, 0.55)), [0, 0.40, 0]), hY);      // la tenue haute : devant ses yeux, à bout de bras
      if (fig.yeux) {                                          // vue de si près, elle vit : elle flotte un peu, et tremble dans ses mains, avec le vent apparent
        var vV = clamp((tel.aws || 0) / 9, 0, 1.3), tV = sim.t;
        wingC = add(wingC, [vV * (0.008 * Math.sin(1.9 * tV) + 0.0020 * Math.sin(31 * tV + 1)), vV * (0.007 * Math.sin(2.7 * tV + 1) + 0.0024 * Math.sin(37 * tV)), vV * 0.008 * Math.cos(1.6 * tV)]);
      }
      Xw = nrm([-Math.cos(al) * app[0] + Math.sin(al) * lift[0], -Math.cos(al) * app[1] + Math.sin(al) * lift[1], -Math.cos(al) * app[2] + Math.sin(al) * lift[2]]);
      Yw = nrm([Math.cos(al) * lift[0] + Math.sin(al) * app[0], Math.cos(al) * lift[1] + Math.sin(al) * app[1], Math.cos(al) * lift[2] + Math.sin(al) * app[2]]);
      Zw = nrm(cross(Xw, Yw)); Yw = cross(Zw, Xw);
      // ax : l'axe des épaules, vers celle qui est du côté du nez (à genoux : vers la droite)
      ax = acrossBoard || dot(droite, NF) >= 0 ? droite : scl(droite, -1);
      var shA = mad(shC, ax, K.DEMI), shB = mad(shC, ax, -K.DEMI), hF, hB, hA, hBk, it, trop;
      // Quelle main tient la poignée du bord d'attaque ? Celle dont l'épaule est de ce côté : les bras ne se croisent pas, quelle que soit l'allure. (Jusqu'à
      // la 7.6, c'était la main du côté du nez de la planche ; vent dans le dos, le bord d'attaque est derrière, et les bras se croisaient.) Quand la wing est
      // dans l'axe du regard, aucune épaule n'est plus près : vent de tribord, c'est la droite ; et il ne change pas de mains pour un rien (fig.droiteX).
      var choisirMain = function (X, net) {
        var veut = tel.sigma < 0, x = veut ? dot(X, droite) : -dot(X, droite);
        if (net || fig.droiteX === null) fig.droiteX = x > -0.15 ? veut : !veut; else if (fig.droiteX !== veut ? x > 0 : x < -0.15) fig.droiteX = !fig.droiteX;
      };
      var prendrePoignees = function (C, X, Y) {
        hF = add(C, add(scl(X, 0.235), scl(Y, -0.103))); hB = add(C, add(scl(X, -0.30), scl(Y, -0.101)));
        var avA = fig.droiteX === (dot(ax, droite) >= 0); hA = avA ? hF : hB; hBk = avA ? hB : hF;
      };
      if (view.snap || fig.droiteX === null) choisirMain(Xw, true);
      // La wing reste devant sa poitrine, même reculée ou avancée au maximum : chaque main reste de son côté, et aucune ne passe derrière une épaule.
      var dvW = dot(sub(wingC, shC), a), ltW = dot(sub(wingC, shC), droite), xD = dot(Xw, droite); if (dvW < 0.20) wingC = mad(wingC, a, 0.20 - dvW);
      wingC = mad(wingC, droite, clamp(ltW, xD > 0 ? -0.235 * xD : 0.30 * xD, xD > 0 ? 0.30 * xD : -0.235 * xD) - ltW);
      for (it = 0; it < 7; it++) {
        prendrePoignees(wingC, Xw, Yw);
        if (it < 3) { trop = 0.30 - Math.min(len(sub(hA, shA)), len(sub(hBk, shB))); if (trop > 0.002) wingC = mad(wingC, a, trop); else it = 3; if (it < 3) continue; }
        // les bras ne s'allongent pas : si une poignée est hors de portée, la wing revient d'autant vers les épaules
        trop = Math.max(len(sub(hA, shA)), len(sub(hBk, shB))) - 0.612;
        if (trop <= 0.002) break;
        wingC = add(wingC, scl(nrm(sub(shC, wingC)), trop));
      }
      // ----- La wing dans une main (tel.flag va de 0 à 1 pendant le geste). Le rider la tient par la poignée du bord
      // d'attaque, le bras levé du côté où le vent l'emporte ; elle se couche dans le vent apparent comme un drapeau,
      // bord d'attaque au vent, retombe quand ce vent faiblit, et bat un peu. L'autre bras est libre.
      var fl = smooth(clamp(tel.flag || 0, 0, 1)), cote1 = 0, appH = nrm([app[0], 0, app[2]]), kq = 1 - Math.exp(-dt / 0.12);
      if (fl > 0.001) {
        var aws = tel.aws || 0, t1 = sim.t, dAx = dot(app, ax);
        if (!self.mainDrap || Math.abs(dAx) > 0.3) self.mainDrap = dAx >= 0 ? 1 : -1;
        cote1 = self.mainDrap;
        var sh1 = cote1 > 0 ? shA : shB, bras = nrm(add(add(scl(NU, 0.80), scl(appH, 0.48)), scl(ax, 0.22 * cote1)));
        // Vu par ses yeux et poussé par le vent, il la tient bas et sur le côté : elle vole à plat devant lui, sous l'horizon, et ne cache pas la vague.
        // Le vent vient de derrière : elle partirait droit devant. Il la laisse aller de côté, à 48° de la route au moins.
        var bas = fig.yeux ? smooth((dot(appH, NF) - 0.10) / 0.5) : 0, coteN = dot(ax, NR) * cote1 >= 0 ? 1 : -1, appD = app;
        if (bas) {
          var ecN = Math.atan2(dot(appH, NR) * coteN, dot(appH, NF)), tN = coteN * bas * Math.max(0, 0.84 - ecN), cN = Math.cos(tN), sN = Math.sin(tN);
          appD = [app[0] * cN - app[2] * sN, app[1], app[0] * sN + app[2] * cN]; appH = nrm([appD[0], 0, appD[2]]);
          bras = nrm(lerp3(bras, nrm(add(add(scl(NU, -0.06), scl(appH, 0.42)), scl(NR, 0.60 * coteN))), bas));
        }
        // lever : de 0 à 1, le bras plus haut et la wing plus à plat, pour qu'elle ne touche ni la planche ni l'eau
        var pose = function (lever) {
          var mainP = mad(mad(sh1, bras, 0.52 + 0.06 * lever), NU, 0.42 * lever * bas);
          var tombe = 0.20 + 1.5 * Math.pow(1 - clamp(aws / 6, 0, 1), 2) - 0.45 * lever, bat = 0.05 * clamp(aws / 5, 0.2, 1);
          if (bas) tombe *= 1 - 0.8 * bas;
          var d = nrm([appD[0] + bat * Math.sin(9.1 * t1) * appH[2], appD[1] - tombe + bat * Math.sin(6.3 * t1 + 1), appD[2] - bat * Math.sin(9.1 * t1) * appH[0]]);
          var X1 = scl(d, -1), Y1 = sub([0, 1, 0], scl(X1, X1[1]));
          if (len(Y1) < 0.25) Y1 = sub(NR, scl(X1, dot(NR, X1)));
          Y1 = nrm(Y1);
          var rou = 0.10 * Math.sin(7.3 * t1 + 0.6) * clamp(aws / 5, 0.2, 1), Z1 = cross(X1, Y1);
          Y1 = nrm(add(scl(Y1, Math.cos(rou)), scl(Z1, Math.sin(rou)))); Z1 = cross(X1, Y1);
          return { X: X1, Y: Y1, Z: Z1, C: sub(mainP, add(scl(X1, cRW * 0.52 + 0.085), scl(Y1, -0.03))) };
        };
        var lv, P1 = null;
        for (lv = 0; lv <= 1.001; lv += 0.25) { P1 = pose(lv); if (!pireW(P1.C, P1.X, P1.Y, P1.Z, true)) break; }
        self.leveDrap += (Math.min(lv, 1) - self.leveDrap) * (view.snap ? 1 : kq);
        P1 = pose(self.leveDrap);
        // fondu entre les deux tenues (si les deux orientations s'opposent, la wing passe par le haut)
        var Xb = lerp3(Xw, P1.X, fl); if (len(Xb) < 0.3) Xb = add(Xb, scl(NU, 0.4));
        Xb = nrm(Xb);
        var Yb = lerp3(Yw, P1.Y, fl); Yb = sub(Yb, scl(Xb, dot(Yb, Xb)));
        if (len(Yb) < 0.2) Yb = sub(NU, scl(Xb, dot(NU, Xb)));
        wingC = lerp3(wingC, P1.C, fl); Xw = Xb; Yw = nrm(Yb); Zw = cross(Xw, Yw);
      } else { self.mainDrap = 0; self.leveDrap = 0; }
      // ----- La wing ne traverse pas la planche. Tenue basse, presque debout sur sa tranche, son bout d'aile du bas
      // descendait dans le pont, devant le rider. Si un de ses points passe sous le pont, le rider la couche davantage
      // au-dessus de lui : elle tourne autour de sa corde, du côté qui relève sa portance, jusqu'au premier angle où plus
      // rien ne touche (par pas de 4°, jusqu'à 80°). Si aucun angle ne suffit, il la lève en plus. La correction vient
      // vite et repart doucement, lissée d'une image à l'autre. (Tenue d'une main, elle est dégagée par le bras levé.)
      var tourne = 0, leve = 0, pr1 = fl < 0.999 ? pireW(wingC, Xw, Yw, Zw, false) : null, cs, sn, kk, th, Yq, Zq, mieux = 9, thM = 0;
      if (pr1) {
        var sens = dot(U, Zw) >= 0 ? 1 : -1;                     // le sens qui redresse l'extrados vers le haut
        mieux = pr1.pen;
        for (kk = 1; kk <= 20; kk++) {
          th = 0.07 * kk * sens; cs = Math.cos(th); sn = Math.sin(th);
          Yq = add(scl(Yw, cs), scl(Zw, sn)); Zq = add(scl(Zw, cs), scl(Yw, -sn));
          pr1 = pireW(wingC, Xw, Yq, Zq, false);
          if (!pr1) { thM = th; mieux = 0; break; }
          if (pr1.pen < mieux) { mieux = pr1.pen; thM = th; }
        }
        tourne = thM * (1 - fl); leve = Math.min(mieux > 0 ? mieux + 0.01 : 0, 0.35) * (1 - fl);
      }
      if (view.snap) { self.tourneW = tourne; self.leveW = leve; }
      else {
        self.tourneW += (tourne - self.tourneW) * (1 - Math.exp(-dt / (Math.abs(tourne) > Math.abs(self.tourneW) ? 0.035 : 0.16)));
        self.leveW += (leve - self.leveW) * (1 - Math.exp(-dt / (leve > self.leveW ? 0.035 : 0.16)));
      }
      if (Math.abs(self.tourneW) > 1e-4 || self.leveW > 1e-4) {
        cs = Math.cos(self.tourneW); sn = Math.sin(self.tourneW);
        var Y3 = add(scl(Yw, cs), scl(Zw, sn)); Zw = nrm(add(scl(Zw, cs), scl(Yw, -sn))); Yw = nrm(Y3);
        wingC = mad(wingC, U, self.leveW);
      }
      // Les mains suivent : poignées de la wing ainsi placée ; d'une main, la poignée du bord d'attaque, et l'autre bras libre. Il choisit ses mains d'après la
      // wing telle qu'on la voit ; pendant qu'il la lâche ou la reprend, il garde son choix. Quand elle change de bord au-dessus de lui (glisserWing), il la
      // laisse tourner : ses mains l'attendent là où les poignées vont revenir, au lieu de lui passer devant les yeux.
      var Cm = wingC, Xm = Xw, Ym = Yw, vire = fig.glW.haut > 0; glisserWing(0.40); vire = !vire && fig.glW.haut > 0;
      if (!(fig.glW.haut > 0)) { Cm = wingC; Xm = Xw; Ym = Yw; }
      if (fl < 0.02) choisirMain(Xm, false); else if (fl > 0.98) fig.droiteX = tel.sigma < 0;
      prendrePoignees(Cm, Xm, Ym);
      if (fl > 0.001) {
        var hLE = add(wingC, add(scl(Xw, cRW * 0.52 + 0.085), scl(Yw, -0.03)));
        var repos = function (sh, sg) { return add(add(sh, scl(NU, -0.40)), add(scl(ax, 0.10 * sg), scl(appH, -0.10))); };
        if (cote1 > 0) { hA = lerp3(hA, hLE, fl); hBk = lerp3(hBk, repos(shB, -1), fl); }
        else { hBk = lerp3(hBk, hLE, fl); hA = lerp3(hA, repos(shA, 1), fl); }
      }
      var eh = add(scl(NU, -0.7), add(scl(self.dirW, -0.2), scl(a, -0.25)));
      // Les coudes tombent, un peu écartés. Les mains prennent les poignées par-dessus, comme un guidon : le dos vers le haut
      // quand les bras sont devant, vers le rider quand ils sont levés. La main libre (la wing dans l'autre)
      // pend, le pouce devant et la paume vers la cuisse.
      var cA = dot(ax, droite) >= 0 ? 0 : 1, prise = nrm(sub(scl(NU, 0.75), scl(a, 0.65)));
      Q.H = hips; Q.u = tors; Q.a = a;
      [[cA, shA, hA, cote1 < 0, 1], [1 - cA, shB, hBk, cote1 > 0, -1]].forEach(function (m) {
        // une main qui change de poignée met un quart de seconde, et passe de son côté : les deux se croisent sans se toucher
        var lib = m[3] ? fl : 0, w = sub(m[2], O), g = fig.glM[m[0]], k = glisser(g, w, fig.pas || vire ? 0.02 : 0.22, fig.pas ? 0.40 : 0.26, dt, view.snap), v, l;
        if (k && !fig.pas && len(g.de) > 0.3) { w = mad(w, droite, (m[0] ? -0.56 : 0.56) * k * (1 - k) * (1 - fl)); g.vu = w.slice(); }
        v = sub(add(w, O), m[1]); l = len(v); m[2] = l > 0.612 ? mad(m[1], v, 0.612 / l) : add(w, O);
        self.bras(m[0], m[1], m[2], lib ? nrm(lerp3(Xm, a, lib)) : Xm, mad(eh, ax, (0.32 + (fig.yeux ? 1.15 * self.leveY : 0)) * m[4]), lerp3(prise, scl(ax, m[4]), lib), fig.cd, view.snap ? 0 : dt);
      });
      var regard = nrm(add(add(scl(NF, 1.0), scl(NR, 0.28 * tel.sigma)), scl(NR, clamp(-(tel.psiDot || 0) * -0.35, -0.5, 0.5)))), hautT = nrm(add(scl(tors, 0.45), [0, 0.75, 0])); regard[1] -= 0.05;
      self.poserTete(add(mad(hips, tors, K.COU), scl(hautT, K.TET)), hautT, nrm(regard), dt, view.snap);
    };

    if (crashed || swim) {
      // Dans l'eau à côté de la planche (au vent), accroché au rail, wing posée sur l'eau sous le vent ; en remontant, on se hisse sur le pont
      var pm = (swim && tel.mountT > 0) ? smooth(1 - tel.mountT / (tel.mountDur || 1.6)) : 0;
      var wob = 0.03 * Math.sin(sim.t * 2.4), ws = -(tel.sigma || 1);
      var hw0 = [O[0] + NR[0] * 0.80 * ws - NF[0] * 0.1, 0, O[2] + NR[2] * 0.80 * ws - NF[2] * 0.1]; hw0[1] = sea(hw0) + wob + 0.10;      // la tête
      var hautN = nrm(lerp3(nrm([-NR[0] * ws * 0.45, 1, -NR[2] * ws * 0.45]), add(scl(NF, 0.95), scl(NU, 0.35)), pm));
      var tete = lerp3(hw0, np(0.50, 0.42, 0), pm); tete[1] += 0.25 * Math.sin(pm * Math.PI);
      var hn = mad(tete, hautN, -K.COU - K.TET), an = nrm(sub(scl(NR, -ws), scl(hautN, dot(scl(NR, -ws), hautN)))); an = nrm(lerp3(an, sub(scl(NU, -1), scl(hautN, dot(scl(NU, -1), hautN))), pm));
      var dn = nrm(cross(an, hautN)), bat1 = Math.sin(sim.t * 4.2) * 0.12 * (1 - pm);
      [-1, 1].forEach(function (sg) {                                                   // les jambes battent doucement sous l'eau
        var hj = mad(hn, dn, sg * K.HAN), ck = add(mad(hj, hautN, -0.80), scl(an, -0.22 + sg * bat1)), bas = nrm(sub(ck, hj));
        self.jambe(sg > 0 ? 0 : 1, hj, ck, an, nrm(add(scl(an, 0.6), scl(bas, 0.7))), nrm(sub(scl(an, 0.7), scl(bas, 0.6))));
      });
      [1, -1].forEach(function (sg) {
        var sj = add(mad(hn, hautN, K.EP), scl(dn, sg * K.DEMI)), av = dot(dn, NF) * sg >= 0 ? 1 : -1, hj = bp(av > 0 ? 0.28 : -0.22, 0.02 + 0.03 * pm, lerp(F.contourPlanche(Bd, 0) * 0.80, 0.12, pm) * ws), v = sub(hj, sj), l = len(v);
        if (l > 0.61) hj = mad(sj, v, 0.61 / l); self.bras(sg > 0 ? 0 : 1, sj, hj, NF, add(scl(hautN, -0.5), scl(dn, sg * 0.8)), U); fig.cd[sg > 0 ? 0 : 1] = Q.he[sg > 0 ? 0 : 1];
      });
      Q.H = hn; Q.u = Q.bh = hautN; Q.a = an; Q.bd = dn;
      fig.glH.reste = 0; fig.glH.vu = sub(hn, O); fig.glH.but = fig.glH.vu.slice();
      this.poserTete(tete, nrm(add(hautN, [0, 0.9, 0])), nrm(add(an, scl(NF, pm))), dt, view.snap);
      var wc0 = [O[0] + wind2[0] * 2.6 + NF[0] * 0.3, 0, O[2] + wind2[1] * 2.6 + NF[2] * 0.3];
      wingC = [wc0[0], sea(wc0) + 0.16 + wob, wc0[2]];
      Xw = [-wind2[0], 0, -wind2[1]]; Yw = [0, 1, 0]; Zw = cross(Xw, Yw); glisserWing(0.55); [0, 1].forEach(function (c) { var g = fig.glM[c]; g.reste = 0; g.vu = sub(Q.M[c], O); g.but = g.vu.slice(); });      // (elle s'envole, puis se pose sur l'eau)
    } else if (kn > 0.5) {
      // à genoux : genoux et tibias sur le pont, buste droit, face à la route
      var upK = (1 - kn) * 2;                                  // 0 = à genoux, 1 = à mi-chemin en se levant
      var hipsK = np(-0.14 + cxv * 0.4, 0.37 + 0.27 * upK, czv * 0.45);
      var torsK = nrm([NU[0] + NF[0] * (0.16 + cxv * 0.25) + NR[0] * czv * 0.5, NU[1], NU[2] + NF[2] * (0.16 + cxv * 0.25) + NR[2] * czv * 0.5]);
      glisserCorps(hipsK, torsK);
      [-1, 1].forEach(function (sg) {
        var hanche = mad(hipsK, NR, sg * K.HAN), genou = bp(0.20, 0.080, sg * 0.14), chev = bp(-0.235, 0.085, sg * 0.13);
        self.jambe(sg > 0 ? 0 : 1, hanche, chev, add(scl(Fx, 0.9), scl(U, -0.3)), nrm(add(scl(Fx, -0.97), scl(U, -0.18))), nrm(add(scl(U, -0.97), scl(Fx, 0.18)))); Q.K[sg > 0 ? 0 : 1] = genou;
      });
      Q.bh = torsK; Q.bd = NR;
      upperBody(hipsK, torsK, true);
    } else {
      // debout
      var legs = sim.s, hipH = (0.52 + (legs - geo.sMin) * 1.35) * (1 - 0.56 * kn);
      var hips = np(cxv, hipH, czv - face * 0.02);
      var tors = nrm([NU[0] + NF[0] * cxv * 0.35 + NR[0] * czv * 0.55, NU[1], NU[2] + NF[2] * cxv * 0.35 + NR[2] * czv * 0.55]);
      glisserCorps(hips, tors);
      // pieds en travers de la planche : l'arrière d'équerre, l'avant ouvert vers le nez
      var pB = bp(-geo.xFoot, 0.009, -face * 0.035), pF = bp(geo.xFoot, 0.009, -face * 0.030), dB = nrm(add(scl(Rt, face * 0.98), scl(Fx, 0.10))), dF = nrm(add(scl(Rt, face * 0.80), scl(Fx, 0.60)));
      var fb = mad(mad(pB, U, 0.088), dB, -0.030), ff = mad(mad(pF, U, 0.088), dF, -0.030);
      // le bassin : en travers de la planche, et tourné d'un tiers vers là où regarde la poitrine ; le dos fait le reste
      var angP = lerp(face * Math.PI / 2, this.angB, 0.35), bd = nrm(cross(add(scl(NF, Math.cos(angP)), scl(NR, Math.sin(angP))), tors));
      var hipB = mad(hips, bd, K.HAN * face), hipF = mad(hips, bd, -K.HAN * face), cB = face > 0 ? 0 : 1; Q.bh = tors; Q.bd = bd;
      var kneeHintB = add(scl(NR, face * 0.8), scl(NF, -0.25)), kneeHintF = add(scl(NR, face * 0.7), scl(NF, 0.7));
      this.jambe(cB, hipB, fb, kneeHintB, dB, U); this.jambe(1 - cB, hipF, ff, kneeHintF, dF, U);
      upperBody(hips, tors, false);
    }
    this.poserCorps();
    this.poser(this.mWing, basis(this.m, Xw, Yw, Zw, wingC), null, MAT.wing);
    this.wingPose = { C: wingC, X: Xw, Y: Yw, Z: Zw, O: O, F: Fx, U: U, R: Rt };      // (pour les essais : où la wing est dessinée)
    this.curMat = MAT.def;

    // ----- sillage : un point tous les 30 cm, là où la planche (trace large) ou le mât (trait fin) coupe la surface
    var wkp = this.wake, now = sim.t, spd = tel.speed || 0, em = null, lastW = wkp.length ? wkp[wkp.length - 1] : null;
    if (view.snap || (lastW && now < lastW.t)) { wkp.length = 0; lastW = null; }
    if (!crashed && !swim && spd > 1.0) {
      if ((tel.support || 0) > 40) {
        em = { p: bp(geo.xTail + 0.3, 0, 0), w: 0.24, g: 0.42, life: 5.0, s: clamp(spd / 6, 0.18, 0.66) * clamp(tel.support / 500, 0.3, 1), c: 0.45 };
      } else if (tel.flying && U[1] > 0.2) {
        var ym = (seaY - O[1] - Fx[1] * geo.xMast) / U[1], nbr = tel.breach || 0;      // le long du mât, là où il perce la surface
        if (ym < -geo.T && ym > geo.yFoil) {
          em = { p: bp(geo.xMast, ym, 0), w: 0.025 + 0.05 * nbr, g: 0.075 + 0.05 * nbr, life: 1.9 + 0.3 * nbr, s: Math.min(1, 0.24 + 0.035 * spd + 0.09 * nbr), c: 1 };
        }
      }
    }
    var head = null;
    if (em) {
      head = { x: em.p[0] + origin[0], z: em.p[2] + origin[2], t: now, w: em.w, g: em.g, life: em.life, s: em.s, c: em.c, brk: !lastW || !!lastW.end || now - lastW.t > 0.6 };
      if (head.brk || (head.x - lastW.x) * (head.x - lastW.x) + (head.z - lastW.z) * (head.z - lastW.z) > 0.09) {
        wkp.push(head); head = null;
      }
    } else if (lastW) lastW.end = true;
    while (wkp.length && now - wkp[0].t > wkp[0].life) wkp.shift();
    if (wkp.length > WAKE_MAX) wkp.splice(0, wkp.length - WAKE_MAX);

    fig.origine = origin; fig.tetard = head; fig.pose = { O: O, Fx: Fx, U: U, wingC: wingC, seaY: seaY, geo: geo, bp: bp }; void i;
    rendre(this, fig, CH_RIDER);
  };

  // La caméra d'une vue : elle suit son rider (caméra du joueur), ou va où view.cam = { eye, tgt, fov } le dit (repère du plan d'eau).
  FoilRenderer.prototype.viser = function (sim, view, origin, O, seaY, dt) {
    var tel = sim.tel;
    if (this.yeuxIci) { retour(this, dt, true); Yeux.viser(this, sim, view, origin, O, seaY, dt); return; }      // par les yeux du rider : js/yeux.js
    this.oeil = null;
    function sea(p) { return sim.eta(p[0] + origin[0], p[2] + origin[2]); }
    // ----- caméra
    var psi = tel.heading, vdir = Math.atan2(sim.v[0], -sim.v[2]);
    var yawT = tel.speed > 1.5 ? psi + clamp(Math.atan2(Math.sin(vdir - psi), Math.cos(vdir - psi)), -0.3, 0.3) * 0.5 : psi;
    if (this.camYaw === null || view.snap) this.camYaw = yawT;
    var dy = Math.atan2(Math.sin(yawT - this.camYaw), Math.cos(yawT - this.camYaw));
    this.camYaw += dy * (1 - Math.exp(-dt / 0.45));
    // (camOrb[0] : le joueur a tourné la caméra autour du rider ; tout le cadrage tourne avec elle)
    retour(this, dt);
    var cy = this.camYaw + this.camOrb[0], cf = [Math.sin(cy), 0, -Math.cos(cy)], cr = [Math.cos(cy), 0, Math.sin(cy)];
    this.sigVis = view.snap ? tel.sigma : this.sigVis + clamp(tel.sigma - this.sigVis, -4 * dt, 4 * dt);
    var eyeT, tgtT, base = [O[0], Math.max(O[1], seaY + 0.1), O[2]];
    if (this.camMode === 1) {          // latérale, côté au vent : on voit bien la hauteur de vol et le rider
      eyeT = add(add(base, scl(cr, -7.5 * this.sigVis)), add(scl(cf, 1.0), [0, 0.9, 0]));
      tgtT = add(base, [0, 0.55, 0]);
    } else if (this.camMode === 2) {   // haute
      eyeT = add(add(base, scl(cf, -13)), [0, 8.5, 0]); tgtT = add(base, add(scl(cf, 6), [0, 0.5, 0]));
    } else if (this.camMode === 3) {   // au ras de l'eau, de face
      eyeT = add(add(base, scl(cf, 8.5)), add(scl(cr, -2.2 * this.sigVis), [0, 0.5 - (base[1] - seaY) * 0.3, 0]));
      tgtT = add(base, [0, 0.7, 0]);
    } else {                           // poursuite
      eyeT = add(add(base, scl(cf, -7.0)), add(scl(cr, -2.0 * this.sigVis), [0, 2.7, 0]));
      tgtT = add(base, add(scl(cf, 2.8), [0, 0.95, 0]));
    }
    // camOrb[1] : le joueur a monté ou descendu la caméra ; elle tourne autour du buste du rider, sans passer sous
    // l'horizon ni à la verticale. Le point visé tourne du même angle : le rider garde sa place à l'écran.
    var pivC = add(base, [0, 0.8, 0]), vC = sub(eyeT, pivC), hC = Math.sqrt(vC[0] * vC[0] + vC[2] * vC[2]) || 1e-6, elC = Math.atan2(vC[1], hC);
    this.camEl0 = elC;
    if (this.camOrb[1]) {
      var rC = len(vC), el2 = clamp(elC + this.camOrb[1], Math.min(elC, 0.03), Math.max(elC, 1.4)), dC = el2 - elC,
          uC = [vC[0] / hC, 0, vC[2] / hC], vT = sub(tgtT, pivC), aT = vT[0] * uC[0] + vT[2] * uC[2], bT = vT[1],
          aT2 = aT * Math.cos(dC) - bT * Math.sin(dC), bT2 = aT * Math.sin(dC) + bT * Math.cos(dC);
      eyeT = [pivC[0] + uC[0] * rC * Math.cos(el2), pivC[1] + rC * Math.sin(el2), pivC[2] + uC[2] * rC * Math.cos(el2)];
      tgtT = [tgtT[0] + (aT2 - aT) * uC[0], pivC[1] + bT2, tgtT[2] + (aT2 - aT) * uC[2]];
    }
    // la caméra est mémorisée relativement à l'origine de rendu : recalage quand l'origine change
    var sh = this.lastOrigin ? [this.lastOrigin[0] - origin[0], 0, this.lastOrigin[2] - origin[2]] : [0, 0, 0];
    this.camPos = add(this.camPos, sh); this.camTgt = add(this.camTgt, sh);
    if (view.cam) { eyeT = [view.cam.eye[0] - origin[0], view.cam.eye[1], view.cam.eye[2] - origin[2]]; tgtT = [view.cam.tgt[0] - origin[0], view.cam.tgt[1], view.cam.tgt[2] - origin[2]]; }
    if (view.snap || view.cam || len(sub(eyeT, this.camPos)) > 40) { this.camPos = eyeT; this.camTgt = tgtT; }
    else {
      var kc = 1 - Math.exp(-dt / 0.14), kt = 1 - Math.exp(-dt / 0.07);
      this.camPos = add(this.camPos, scl(sub(eyeT, this.camPos), kc));
      this.camTgt = add(this.camTgt, scl(sub(tgtT, this.camTgt), kt));
    }
    this.lastOrigin = origin;
    var camSea = sea(this.camPos);
    if (this.camPos[1] < camSea + 0.35) this.camPos[1] = camSea + 0.35;      // jamais sous une vague
    if (sim.lieu && !view.cam) { var solC = sim.lieu.alt(this.camPos[0] + origin[0], this.camPos[2] + origin[2]) + 0.6; if (this.camPos[1] < solC) this.camPos[1] = solC; }      // ni sous une dune
    this.cadre(this.camPos, this.camTgt, champ(view.cam && view.cam.fov ? view.cam.fov : 55, this.aspect));

  };

  // ------------------------------------------------------------------
  // Une vue
  // ------------------------------------------------------------------
  FoilRenderer.prototype.dessinerVue = function (v, riders, dt, rang) {
    var gl = this.gl, sim = v.sim, view = v.view, tel = sim.tel, geo = sim.geo, i, j, f, it, L0, moi = view.vide ? null : riders[v.r].fig, ps = moi && moi.pose;
    var wd = sim.env.windDir, wind2 = this.vent2 = [-Math.sin(wd), Math.cos(wd)]; this.temps = sim.t;
    // l'eau détaillée et le décor proche suivent le rider, ou view.centre
    var Ow = view.centre ? [view.centre[0], tel.O[1], view.centre[1]] : tel.O, origin = moi && !view.centre ? moi.origine : [Math.round(Ow[0]), 0, Math.round(Ow[2])];
    var O = [Ow[0] - origin[0], Ow[1], Ow[2] - origin[2]], seaY = tel.eta || 0, yeux = this.yeuxIci = !!moi && !!Yeux && this.camMode === 4 && !view.cam && !view.centre, nage = yeux && (!tel.flying || !!sim.crashed);      // (la planche, les pieds ou le corps sont en partie sous l'eau)
    this.moi = moi; this.viser(sim, view, origin, O, seaY, dt);
    // les riders, ramenés à l'origine de cette vue
    var liste = this.vueListe, nL = 0, dx, dz;
    for (i = 0; i < riders.length; i++) {
      f = riders[i].fig; dx = f.origine[0] - origin[0]; dz = f.origine[2] - origin[2]; L0 = f.liste; f.dx = dx; f.dz = dz;
      if (dx * dx + dz * dz > 9e6) continue;                                                                        // à plus de 3 km : on ne le voit pas
      for (j = 0; j < f.nListe; j++) { it = liste[nL]; if (!it) it = liste[nL] = { M: new Float32Array(16) }; nL++; it.M.set(L0[j].M); it.M[12] += dx; it.M[14] += dz; it.m = L0[j].m; it.tint = L0[j].tint; it.mat = L0[j].mat; it.ombre = L0[j].ombre; it.eau = L0[j].eau; it.os = L0[j].os; it.pal = L0[j].pal; it.soi = yeux && f === moi && it.m !== f.mFoil; if (it.soi && it.m === f.mWing) it.m = Yeux.wing(this, f, geo); }
    }
    this.liste = liste; this.nListe = nL; this.curMat = MAT.def;

    // ------------------------------------------------------------------
    // Dessin
    // ------------------------------------------------------------------
    this.filtrer(); this.unite(0, this.tex); this.unite(1, this.vag);
    // ce que l'eau reflète : tout le cube au premier passage, puis une face de temps en temps quand on s'est déplacé
    if (rang) void 0;                                       // (les reflets sont ceux de la première vue)
    else if (!this.envPos) this.cuireReflets(sim, [Ow[0], Ow[2]]);
    else if (LEVELS[this.level].hq && this.n % 12 === 0) { this.envFace = (this.envFace + 1) % 6; if (this.envFace !== 3 && (Math.abs(Ow[0] - this.envPos[0]) + Math.abs(Ow[2] - this.envPos[1]) > 60 || this.envReste > 0)) { if (Math.abs(Ow[0] - this.envPos[0]) + Math.abs(Ow[2] - this.envPos[1]) > 60) this.envReste = 6; this.envReste--; this.cuireReflets(sim, [Ow[0], Ow[2]], this.envFace); } }
    var wingC = ps ? ps.wingC : [0, 50, 0];
    if (this.ombres) this.passeOmbre(ps ? [O[0] * 0.5 + wingC[0] * 0.5, (O[1] + wingC[1]) * 0.5, O[2] * 0.5 + wingC[2] * 0.5] : [0, -40, 0]);

    var Cb = this.direct ? null : this.cibles();
    gl.bindFramebuffer(gl.FRAMEBUFFER, Cb ? (Cb.fbMs || Cb.fb) : null); if (Cb) gl.viewport(0, 0, this.larg, this.haut); else { gl.viewport(this.coin[0], this.coin[1], this.larg, this.haut); if (this.nVues > 1) { gl.enable(gl.SCISSOR_TEST); gl.scissor(this.coin[0], this.coin[1], this.larg, this.haut); } }
    gl.depthMask(true); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    if (yeux) gl.depthRange(Yeux.PRES, 1);                  // (tout près de l'œil : le corps et la wing du joueur, voir passeSoi)
    this.passeCiel(this.axes);
    this.passeDecor(sim, origin, Ow, false);

    var um = this.objets(), ID = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], m;
    if (this.env) this.unite(3, this.env.t, true);
    this.fondEau(sim, origin, Ow);
    // marques du défi en cours
    for (i = 0; i < this.marks.length; i++) {
      var mq = this.marks[i], dym = sim.eta(mq.x, mq.z) + 0.03 * Math.sin(sim.t * 1.3 + mq.x);
      gl.uniform1f(um.uWaterY, dym);
      this.drawMesh(mq.m, basis(this.m, ID[0], ID[1], ID[2], [mq.x - origin[0], dym, mq.z - origin[2]]), null, MAT.gloss);
    }
    // bouées : champ périodique de repères, drapeau dans le lit du vent (pas dans les lieux réels, ni pendant un défi)
    if (!view.noGrid && !this.reel) {
      var Gd = 140, gx = Math.round(Ow[0] / Gd), gz = Math.round(Ow[2] / Gd), bx, bz, ob = sim.obstacles || [], k;
      for (bx = gx - 3; bx <= gx + 3; bx++) for (bz = gz - 3; bz <= gz + 3; bz++) {
        var hsh = Math.abs(Math.sin(bx * 127.1 + bz * 311.7) * 43758.5453) % 1, wxp = bx * Gd + (hsh - 0.5) * 50, wzp = bz * Gd + ((hsh * 7.3) % 1 - 0.5) * 50, hidden = false;
        for (k = 0; k < ob.length; k++) { var ox = wxp - ob[k].x, oz = wzp - ob[k].z, orr = (ob[k].rm || ob[k].r) + 6; if (ox * ox + oz * oz < orr * orr) { hidden = true; break; } }
        if (hidden || !this.voit(wxp - origin[0], 1, wzp - origin[2], 3)) continue;      // pas de bouée sur une île
        var bob = sim.eta(wxp, wzp) + 0.04 * Math.sin(sim.t * 1.3 + hsh * 20), pos = [wxp - origin[0], bob, wzp - origin[2]];
        var colB = hsh < 0.33 ? [0.98, 0.18, 0.02, 1] : (hsh < 0.66 ? [0.98, 0.68, 0.02, 1] : [0.80, 0.03, 0.03, 1]);
        gl.uniform1f(um.uWaterY, bob); this.drawMesh(this.mBuoy, basis(this.m, ID[0], ID[1], ID[2], pos), colB, MAT.gloss);
        var fl2 = 0.12 * Math.sin(sim.t * 9 + hsh * 30), fd = nrm([wind2[0] + fl2 * wind2[1], 0, wind2[1] - fl2 * wind2[0]]);
        this.drawMesh(this.mFlag, basis(this.m, fd, [0, 1, 0], cross(fd, [0, 1, 0]), add(pos, [0, 1.70, 0])), [0.90, 0.04, 0.04, 1], MAT.wing);
      }
    }
    // planche, foil, rider, wing
    if (this.passeCorps()) um = this.objets();
    if (nage && !this.oeil.cache && this.passeCorps(true, Yeux.maillages(this).fin || Yeux.maillages(this).corps)) um = this.objets();      // dans l'eau, ce que l'on voit de soi au travers
    for (i = 0; i < this.nListe; i++) { m = this.liste[i]; if (m.os || (m.soi && !nage)) continue; gl.uniform1f(um.uWaterY, m.eau); this.drawMesh(m.m, m.M, m.tint, m.mat); }
    gl.uniform1f(um.uWaterY, -50);
    if (yeux) { Yeux.passeSoi(this, sim, moi, origin); um = this.uObj; }
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
    if (this.reel && this.fixe && this.fixe.bancs) root.FoilDecor.dessinerBancs(this, origin);

    // ----- eau
    var wv = sim.wv || [], wk = this.wk, TWO_PI = 2 * Math.PI, nS = 0, nC = 3, swA = 0, slot, lv = LEVELS[this.level], L = this.light;
    for (i = 0; i < NWAVE * 4; i++) wk[i] = 0;
    this.lireChamp(sim, wv);
    for (i = 0; i < wv.length; i++) {
      var w = wv[i];
      if (w.swell) { if (nS >= 3) continue; slot = nS++; swA += w.a; } else { if (nC >= NWAVE) continue; slot = nC++; }
      wk[slot * 4] = w.kx; wk[slot * 4 + 1] = w.kz; wk[slot * 4 + 2] = (w.kx * origin[0] + w.kz * origin[2] - w.om * sim.t + w.ph) % TWO_PI; wk[slot * 4 + 3] = w.a;
    }
    var lieu = this.reel && this.cote, uw = this.emploie(this.prog(['VS_EAU', 'FS_EAU'], ['aGrid'], (lv.hq ? 'HQ ' : '') + (this.ombres ? 'OMBRES ' : '') + (lieu ? 'LIEU' : ''))), gr = this.grilles[lv.hq ? 0 : 1];
    this.uAir(uw); this.uOndes(uw, origin);
    this.unite(3, this.env.t, true); if (uw.uOmbM) { gl.uniformMatrix4fv(uw.uOmbM, false, this.omb.M); gl.uniform1f(uw.uOmbPx, 1.6 / this.omb.n); this.unite(5, this.omb.t); }
    gl.uniform2f(uw.uOrigin, origin[0], origin[2]); gl.uniform4f(uw.uGr, gr.a, gr.k, wv.length ? wv[0].kx / wv[0].k : 1, wv.length ? wv[0].kz / wv[0].k : 0); gl.uniform1f(uw.uSwA, swA);
    gl.uniform1f(uw.uFoam, swA > 0.05 ? clamp((sim.env.windSpeed - 6.5) / 5, 0, 1) : 0);
    gl.uniform1f(uw.uTime, sim.t % 4000); gl.uniform1f(uw.uPix, this.pixAng); gl.uniform1f(uw.uEnvT, this.env.n);
    gl.uniform2fv(uw.uWind, wind2); gl.uniform1f(uw.uW0, sim.env.windSpeed); gl.uniform1f(uw.uGust, sim.env.gust);
    gl.uniform3fv(uw.uEauK, this.eau.k); gl.uniform3fv(uw.uEauF, lin(this.eau.f)); gl.uniform3fv(uw.uEauS, this.eau.s); gl.uniform1f(uw.uCorail, this.eau.corail);
    // moutons : selon le vent, moins nombreux sur une eau abritée
    gl.uniform1f(uw.uCaps, clamp((sim.env.windSpeed - 4.5) / 9, 0, 1) * (0.55 + 0.45 * clamp(8 * (sim.env.chop || 0) + 1.2 * swA, 0, 1)));
    // l'eau est transparente au-dessus du foil : du point où le mât perce la surface à celui où l'œil voit le foil au travers
    var fA = [1e5, 0, 1e5], fB = fA, hF, hC;
    if (ps && !view.centre) {
      var U = ps.U, Fx = ps.Fx, bp = ps.bp;
      fA = bp(geo.xMast, U[1] > 0.2 ? clamp((seaY - O[1] - Fx[1] * geo.xMast) / U[1], geo.yFoil, 0) : 0, 0); fB = bp(0.5 * (geo.xMast + geo.xWing), geo.yFoil, 0);
      hF = Math.max(0, seaY - fB[1]); hC = Math.max(0.05, this.camPos[1] - seaY); hF = Math.min(0.85, hF / (hF + hC)); fB = [lerp(fB[0], this.camPos[0], hF), 0, lerp(fB[2], this.camPos[2], hF)];
    }
    gl.uniform4f(uw.uFoil, fA[0], fA[2], fB[0], fB[2]);
    if (uw.uShA) {
      var hb = Math.max(0, O[1] - seaY), hwY = Math.max(0, wingC[1] - seaY), Ly = Math.max(L[1], 0.15), on = ps ? 1 : 0;
      gl.uniform4f(uw.uShA, O[0] - L[0] * hb / Ly, O[2] - L[2] * hb / Ly, 1.25, on * 0.45 / (1 + hb * 0.5));
      gl.uniform4f(uw.uShB, wingC[0] - L[0] * hwY / Ly, wingC[2] - L[2] * hwY / Ly, 1.9, on * 0.28 / (1 + hwY * 0.25));
    }
    // L'eau s'inscrit dans la profondeur : une crête cache le creux qui est derrière elle. (Jusqu'à la version 7.2, elle ne s'y inscrivait pas : à
    // droite de l'axe de la grille, on voyait les creux à travers les crêtes, et la mer paraissait plate.)
    gl.bindBuffer(gl.ARRAY_BUFFER, gr.b); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.depthMask(true); this.tire(gr); gl.depthMask(false);

    // ----- décalques posés sur l'eau : hauts-fonds et ressac autour des îles, marques, puis le sillage
    // (rapprochés de l'œil d'un ou deux pixels : la grille de l'eau, faite de triangles plats, passe parfois un peu au-dessus de la vague exacte)
    gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-3, -8);
    var ud = this.emploie(this.prog(['VS_DEC', 'FS_DEC'], ['aP', 'aC'], lieu ? 'LIEU' : '')), sh2, nwv;
    this.uAir(ud); this.uOndes(ud, origin); gl.uniform2f(ud.uOrigin, origin[0], origin[2]); gl.uniform1f(ud.uTime, sim.t % 4000); gl.uniform3fv(ud.uLum, this.solEau);
    function decal(s) {
      gl.uniform2f(ud.uOff, s.x - origin[0], s.z - origin[2]); gl.bindBuffer(gl.ARRAY_BUFFER, s.m.b);
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 28, 12); gl.drawArrays(gl.TRIANGLES, 0, s.m.n);
    }
    for (i = 0; i < this.shore.length; i++) { sh2 = this.shore[i]; if ((sh2.x - Ow[0]) * (sh2.x - Ow[0]) + (sh2.z - Ow[2]) * (sh2.z - Ow[2]) < 3600 * 3600) decal(sh2); }
    for (i = 0; i < this.markDecals.length; i++) {
      sh2 = this.markDecals[i]; if (sh2.pas && (sh2.pas.indexOf(view.passage || 0) >= 0 ? 'prochain' : (sh2.pas[sh2.pas.length - 1] < (view.passage || 0) ? 'fait' : 'apres')) !== sh2.etat) continue;
      decal(sh2);
    }
    for (i = 0; i < riders.length; i++) {
      this.wake = riders[i].fig.wake; nwv = this.wakeMesh(sim.t, origin, riders[i].fig.tetard); if (!(nwv > 0)) continue;
      gl.uniform2f(ud.uOff, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, this.wakeBuf); gl.bufferData(gl.ARRAY_BUFFER, this.wakeData.subarray(0, nwv * 7), gl.DYNAMIC_DRAW);
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 28, 12); gl.drawArrays(gl.TRIANGLES, 0, nwv);
    }

    gl.disable(gl.POLYGON_OFFSET_FILL);

    // ----- les hublots de la wing : du film transparent, on voit l'eau et le ciel au travers
    for (i = 0; i < riders.length; i++) {
      f = riders[i].fig; if (!f.hubM || !f.mHublot) continue;
      this.objets(); this.unite(3, this.env.t, true); this.hubV = this.hubV || new Float32Array(16); this.hubV.set(f.hubM); this.hubV[12] += f.dx; this.hubV[14] += f.dz;
      if (yeux && f === moi && !this.oeil.vole) { gl.depthRange(0, Yeux.PRES); gl.uniformMatrix4fv(this.uObj.uVP, false, this.vpPres); }
      this.drawMesh(f.mHublot, this.hubV, [1, 1, 1, 0.30], MAT.film); if (yeux) gl.depthRange(Yeux.PRES, 1);
    }

    // ----- embruns
    var n = this.pt.length;
    if (n > 0) {
      var d = this.ptData, p, a1;
      for (i = 0; i < n; i++) {
        p = this.pt[i]; a1 = p.t / p.l;
        d[i * 6] = p.x - origin[0]; d[i * 6 + 1] = p.y; d[i * 6 + 2] = p.z - origin[2]; d[i * 6 + 3] = p.s * (p.g ? 0.6 + 1.2 * a1 : 1);
        d[i * 6 + 4] = (p.g ? 0.17 : 0.80) * (1 - a1) * (p.g ? Math.min(1, a1 * 6) : 1); d[i * 6 + 5] = p.g;
      }
      var up = this.emploie(this.prog(['VS_PT', 'FS_PT'], ['aP', 'aA']));
      this.uAir(up); gl.uniformMatrix4fv(up.uVP, false, this.vp); gl.uniform3fv(up.uCam, this.camPos); gl.uniform3fv(up.uOeil, this.camPos); gl.uniform1f(up.uScale, this.haut * 0.5 / Math.tan(this.fovA / 2));
      gl.bindBuffer(gl.ARRAY_BUFFER, this.ptBuf); gl.bufferData(gl.ARRAY_BUFFER, d.subarray(0, n * 6), gl.DYNAMIC_DRAW);
      gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 24, 16); gl.drawArrays(gl.POINTS, 0, n);
    }
    gl.depthMask(true); gl.disable(gl.BLEND); if (yeux) { gl.depthRange(0, 1); Yeux.plonge(this, sim); if (!Cb) Yeux.verreDirect(this); }
    if (Cb) this.imageFinale(Cb); else if (this.nVues > 1) gl.disable(gl.SCISSOR_TEST);
  };
  // les ondes et la carte des fonds, pour les programmes qui suivent la surface de l'eau
  FoilRenderer.prototype.uOndes = function (u, origin) {
    var gl = this.gl, c = this.cote; gl.uniformMatrix4fv(u.uVP, false, this.vp); gl.uniform4fv(u.uWk, this.wk); if (u.uCam) gl.uniform3fv(u.uCam, this.camPos);
    if (c && u.uFoR) { gl.uniform4f(u.uFoR, c.coin - origin[0], c.coin - origin[2], 1 / c.cote, 0); this.unite(4, c.tFond); }
    if (u.uHo) gl.uniform4fv(u.uHo, this.ho);
    if (u.uHoR) { var h = this.champ; if (h) { gl.uniform4f(u.uHoR, h.x0 - origin[0], h.x0 - origin[2], 1 / h.pas, 1); gl.uniform2f(u.uHoP, h.min, h.max - h.min); this.unite(8, this.tHou); } else gl.uniform4f(u.uHoR, 0, 0, 1, 0); }
  };
  // Ce que le fond fait à la houle (js/houle.js), pour les programmes graphiques : une image de 512 × 256, refaite quand la houle change.
  // À gauche : retard de phase sur 24 bits (rouge, vert, bleu) et hauteur (alpha, 0 à 2) ; à droite : la forme (rouge, vert).
  FoilRenderer.prototype.lireChamp = function (sim, wv) {
    var gl = this.gl, h = sim.champ || null, i, j, n, q, d, v, e, k = this.ho = this.ho || new Float32Array(4), nS = 0;
    k[0] = k[1] = k[2] = k[3] = 0; for (i = 0; i < wv.length && nS < 3; i++) if (wv[i].swell) { if (nS === 0) { k[2] = h ? 0 : wv[i].bc; k[3] = h ? 0 : wv[i].bs; } else k[nS - 1] = wv[i].ro; nS++; }
    if (h === (this.champ || null)) return;
    this.champ = h; if (!h) return;
    n = h.n; d = new Uint8Array(n * n * 8); e = h.max - h.min || 1; h.max = h.min + e;
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) {
      q = i * n + j; v = Math.round((h.psi[q] - h.min) / e * 16777215); var a = (i * 2 * n + j) * 4, b = a + n * 4;
      d[a] = v >> 16; d[a + 1] = (v >> 8) & 255; d[a + 2] = v & 255; d[a + 3] = Math.round(clamp(h.A[q] / 2, 0, 1) * 255);
      d[b] = Math.round(128 + 255 * h.bc[q]); d[b + 1] = Math.round(128 + 255 * h.bs[q]); d[b + 3] = 255;
    }
    if (this.tHou) gl.deleteTexture(this.tHou);
    this.tHou = this.texture(2 * n, d, false, false, { h: n, net: true });
  };

  root.FoilRenderer = FoilRenderer;
})(typeof self !== 'undefined' ? self : this);
