/*
 * FoilHUD — instruments en surimpression (canvas 2D)
 * Vitesse, hauteur de vol sur le mât, appuis des pieds, gîte, wing (bordé, traction),
 * compas ou rose des vents (vent réel / apparent, allure), carte (le trajet parcouru, les repères du plan d'eau, les marques
 * d'un défi), posture (dans l'eau, à genoux, debout), conseils du coach, messages.
 */
(function (root) {
  'use strict';
  var DEG = Math.PI / 180, KN = 0.514444;
  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function fr(x, d) { return x.toFixed(d === undefined ? 1 : d).replace('.', ','); }
  function mmss(t) { t = Math.max(0, Math.floor(t)); var m = Math.floor(t / 60), s = t % 60; return m + ':' + (s < 10 ? '0' : '') + s; }

  var COL = {
    panel: 'rgba(4,24,40,0.74)', line: 'rgba(255,255,255,0.22)', txt: '#f4f8fb', dim: 'rgba(230,242,249,0.86)',
    good: '#4fd68a', warn: '#ffc14d', bad: '#ff5d5d', blue: '#55b7ff', teal: '#27c9c9', water: 'rgba(40,150,210,0.55)'
  };
  var JAUGE = { l: 114, h: 266 };      // la jauge du foil sur l'écran allégé

  // ------------------------------------------------------------------
  // La carte : le trajet et le cadrage. Ces fonctions ne dessinent rien : tests/carte.js les essaie sous Node.
  // Repères du jeu : x = est, z = sud, en mètres ; la carte a le nord en haut.
  // ------------------------------------------------------------------
  // Le trajet est une liste à plat [x, z, e, x, z, e, …]. e dit comment le rider est arrivé au point : 0 sur l'eau,
  // 1 en vol, 2 pour le premier point d'un trait (le départ, ou après un déplacement du rider : on ne relie pas).
  // Un point tous les TRAJET_PAS mètres (12 km tiennent ainsi dans TRAJET_MAX points). Au-delà, le trajet perd un point
  // sur deux et le pas double (6 m jusqu'à 24 km, 12 m ensuite…) : tout le trajet reste sur la carte, à la même finesse
  // d'un bout à l'autre.
  var TRAJET_PAS = 3, TRAJET_SAUT = 60, TRAJET_MAX = 4000;
  function trajetNeuf() { return { p: [], pas: TRAJET_PAS, xa: 0, xb: 0, za: 0, zb: 0 }; }
  function trajetAlleger(T) {
    var p = T.p, n = p.length / 3, q = [], i;
    for (i = 0; i < n; i++) {
      // gardés : un point sur deux, le dernier, les débuts de trait et le point qui les précède
      if (i % 2 === 0 || i === n - 1 || p[3 * i + 2] === 2 || p[3 * i + 5] === 2) q.push(p[3 * i], p[3 * i + 1], p[3 * i + 2]);
    }
    T.p = q; T.pas *= 2;
  }
  // ajoute la position du rider au trajet si elle s'est assez éloignée du dernier point ; renvoie true si un point est ajouté
  function trajetPoint(T, x, z, vol) {
    var p = T.p, n = p.length, e = vol ? 1 : 0, dx, dz, d2;
    if (!n) { p.push(x, z, 2); T.xa = T.xb = x; T.za = T.zb = z; return true; }
    dx = x - p[n - 3]; dz = z - p[n - 2]; d2 = dx * dx + dz * dz;
    if (d2 < T.pas * T.pas) return false;
    if (d2 > TRAJET_SAUT * TRAJET_SAUT) e = 2;
    p.push(x, z, e);
    if (x < T.xa) T.xa = x; if (x > T.xb) T.xb = x; if (z < T.za) T.za = z; if (z > T.zb) T.zb = z;
    if (p.length > 3 * TRAJET_MAX) trajetAlleger(T);
    return true;
  }
  // Cadrage : le centre (x, z) et l'échelle e (pixels par mètre) d'une carte de mw × mh pixels, marges comprises
  // (marge sur les quatre bords ; margeBas, si elle est donnée, remplace celle du bas, où loge la barre d'échelle).
  //   C.mode 'pres' : le rider au centre, 320 m dans la largeur.
  //   C.mode 'tout' : tout tient dans le cadre — les marques du défi s'il en a (C.defi.cadre), sinon les repères du
  //   plan d'eau (C.marques) ou les abords du départ d'une destination (C.terrain, C.centre, C.portee) ; et, toujours, le
  //   trajet et le rider (O = [x, y, z]).
  function cadrage(C, O, mw, mh, marge, margeBas) {
    if (C.mode === 'pres') return { x: O[0], z: O[2], e: mw / 320 };
    var xa = O[0], xb = O[0], za = O[2], zb = O[2], T = C.trajet, D = C.defi, M = C.marques || [], i, q, vx, vz;
    function inc(x, z, r) { if (x - r < xa) xa = x - r; if (x + r > xb) xb = x + r; if (z - r < za) za = z - r; if (z + r > zb) zb = z + r; }
    if (T && T.p.length) { inc(T.xa, T.za, 0); inc(T.xb, T.zb, 0); }
    if (C.terrain && !(D && D.cadre)) inc(C.centre ? C.centre[0] : 0, C.centre ? C.centre[1] : 0, C.portee || 600);      // une destination : les abords du départ
    if (D && D.cadre) {
      for (i = 0; i < D.passages.length; i++) { q = D.passages[i]; inc(q.a[0], q.a[1], 0); if (q.genre !== 'virage') inc(q.b[0], q.b[1], 0); }
      if (D.cible) inc(D.cible[0], D.cible[1], D.rayon || 0);
      if (D.depart) inc(D.depart.x, D.depart.z, 0);
    } else {
      for (i = 0; i < M.length; i++) {
        q = M[i];
        if (q.t === 'island') inc(q.x, q.z, q.r * 1.35);        // le rivage va jusqu'à 1,26 fois le rayon, les hauts-fonds 7 % plus loin
        else if (q.t === 'reef' || q.t === 'pier') {
          vx = Math.sin(q.dir * DEG); vz = -Math.cos(q.dir * DEG);
          if (q.t === 'reef') { inc(q.x - vx * q.len / 2, q.z - vz * q.len / 2, 9); inc(q.x + vx * q.len / 2, q.z + vz * q.len / 2, 9); }
          else { inc(q.x, q.z, 4); inc(q.x + vx * q.len, q.z + vz * q.len, 4); }
        } else inc(q.x, q.z, q.t === 'boat' ? q.len / 2 : 2);
      }
    }
    var lx = Math.max(xb - xa, 200), lz = Math.max(zb - za, 200 * mh / mw);     // jamais plus serré que 200 m de large
    var mb = margeBas === undefined ? marge : margeBas, e = Math.min((mw - 2 * marge) / lx, (mh - marge - mb) / lz);
    return { x: (xa + xb) / 2, z: (za + zb) / 2 + (mb - marge) / (2 * e), e: e };
  }
  // la longueur ronde (en mètres) dont la barre d'échelle tient dans un tiers de la carte
  function echelleCarte(e, mw) {
    var L = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000], r = L[0], i;
    for (i = 0; i < L.length; i++) if (L[i] * e <= mw * 0.34) r = L[i];
    return r;
  }
  var MARQUE = { orange: '#fa6b10', jaune: '#ffd21a', rouge: '#e6392f', vert: '#3fbf6f', blanc: '#f4f4f0', bleu: '#3d7fe0', red: '#e6392f', green: '#3fbf6f', yellow: '#ffd21a' };
  var TERRE = { sand: '#e2d3a2', green: '#4f8455', rock: '#7f8a92' };
  // Une destination (js/lieux.js) vue de dessus : la terre selon ce qui la couvre, l'eau de plus en plus sombre avec le fond, et en clair
  // les hauts-fonds où le foil touche (moins d'un mètre d'eau). Dessinée une fois par lieu, une case de 12 m par pixel.
  var SOLS = ['#8f9a7c', '#e8d8ac', '#cdbf88', '#86a765', '#4d7f52', '#33624a', '#8c8f8c', '#b8a996', '#a9a75e', '#eef2f5', '#b0563a', '#8f9159', '#8b9096', '#6fa257', '#a7a8a8', '#9b9ea0'];
  function rvb(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function imageTerrain(T) {
    if (T.vueCarte) return T.vueCarte;
    var N = T.constructor.N, NS = T.constructor.NS, c = document.createElement('canvas'), g = c.getContext('2d'), im, i, j, k, h, q, d, S = SOLS.map(rvb), F = [[196, 236, 232], [98, 178, 190], [44, 118, 152], [22, 76, 112]]; c.width = c.height = N; im = g.createImageData(N, N); d = im.data;
    for (i = 0; i < N; i++) for (j = 0; j < N; j++) {
      k = i * N + j; h = T.h[k];
      if (h > 0) q = S[T.classes[(i >> 1) * NS + (j >> 1)]] || S[3];
      else if (h > -1) q = F[0]; else if (h > -2.4) q = mel(F[1], F[2], (-h - 1) / 1.4); else q = mel(F[2], F[3], (-h - 2.4) / 9);
      d[k * 4] = q[0]; d[k * 4 + 1] = q[1]; d[k * 4 + 2] = q[2]; d[k * 4 + 3] = 255;
    }
    g.putImageData(im, 0, 0); return (T.vueCarte = c);
  }
  function mel(a, b, t) { t = clamp(t, 0, 1); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }

  function FoilHUD(canvas) {
    this.c = canvas; this.g = canvas.getContext('2d');
    this.toasts = []; this.coachText = ''; this.coachShown = ''; this.coachA = 0;
    this.s = 1; this.w = 1; this.h = 1;
    this.cv = null;                                         // cadrage de la carte en cours (il glisse vers sa cible)
  }
  FoilHUD.carte = { image: imageTerrain, MARQUE: MARQUE, trajet: trajetNeuf, point: trajetPoint, cadrage: cadrage, echelle: echelleCarte, bord: bordCarte, PAS: TRAJET_PAS, SAUT: TRAJET_SAUT, MAX: TRAJET_MAX };

  FoilHUD.prototype.resize = function () {
    var c = this.c, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.max(2, Math.floor(c.clientWidth * dpr)), h = Math.max(2, Math.floor(c.clientHeight * dpr));
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    this.w = w; this.h = h;
    this.s = clamp(Math.min(w / 1280, h / 720), 0.55, 2.6);
  };

  FoilHUD.prototype.toast = function (text, kind, dur) {
    this.toasts.push({ text: text, kind: kind || 'info', t: 0, dur: dur || 2.8 });
    if (this.toasts.length > 4) this.toasts.shift();
  };
  FoilHUD.prototype.setCoach = function (text) { this.coachText = text || ''; };

  FoilHUD.prototype.rr = function (x, y, w, h, r) {
    var g = this.g; g.beginPath();
    g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
    g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r);
    g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath();
  };
  FoilHUD.prototype.panel = function (x, y, w, h) {
    var g = this.g; this.rr(x, y, w, h, 10 * this.s); g.fillStyle = COL.panel; g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.10)'; g.lineWidth = 1 * this.s; g.stroke();
  };
  FoilHUD.prototype.text = function (t, x, y, size, color, align, weight) {
    var g = this.g;
    g.font = (weight || '600') + ' ' + Math.round(size * this.s) + 'px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
    g.textAlign = align || 'left'; g.textBaseline = 'alphabetic';
    g.fillStyle = color || COL.txt; g.fillText(t, x, y);
  };

  // Où poser une montagne sur le bord d'une carte de mw × mh pixels : toujours dans sa direction, vue du rider (px, py), le plus loin
  // possible sans sortir de la carte ni couvrir le nord (en haut à droite) ou l'échelle (en bas à gauche, large de lb). Si elle tient dans la
  // carte, à sa place (mx, my). null : il n'y a pas la place entre le rider et le bord.
  function bordCarte(px, py, mx, my, mw, mh, s, lb) {
    var a = 11 * s, h = 10 * s, dx = mx - px, dy = my - py, k = 1;
    function vers(v, but, d) { return (but - v) / d; }
    if (dx > 0) k = Math.min(k, vers(px, mw - a, dx)); else if (dx < 0) k = Math.min(k, vers(px, a, dx));
    if (dy > 0) k = Math.min(k, vers(py, mh - h, dy)); else if (dy < 0) k = Math.min(k, vers(py, h, dy));
    // les deux coins : on s'arrête là où l'on y entrerait
    var xn = mw - 40 * s, yn = 23 * s, xe = lb + 8 * s, ye = mh - 27 * s, x = px + dx * k, y = py + dy * k;
    if (x > xn && y < yn && (px <= xn || py >= yn)) k = Math.max(px <= xn ? vers(px, xn, dx) : 0, py >= yn ? vers(py, yn, dy) : 0);
    if (x < xe && y > ye && (px >= xe || py <= ye)) k = Math.max(px >= xe ? vers(px, xe, dx) : 0, py <= ye ? vers(py, ye, dy) : 0);
    return k >= 1 || k * Math.sqrt(dx * dx + dy * dy) > 15 * s ? [px + dx * k, py + dy * k] : null;
  }

  // ---------- la carte (à droite, sous le compas) : le plan d'eau vu de dessus, le nord en haut.
  // G.carte = { mode : 'tout' | 'pres' | 'non', marques : les repères du plan d'eau (js/spots.js), terrain : celui d'une
  //             destination (js/lieux.js), ou null, trajet, dist (m),
  //             defi : null, ou les marques d'un parcours { passages, i (le prochain), fini, cible, rayon,
  //             axe, marques, depart, cadre },
  //             vue : { cap, demi }, où regarde la caméra et la moitié de ce qu'elle embrasse (radians), ou null,
  //             sommets : les montagnes que l'on voit ({ x, z }, js/lieux.js), ou null }.  haut, bas : la place libre, en pixels.
  FoilHUD.prototype.carte = function (sim, G, dt, haut, bas) {
    var C = G.carte, tel = sim.tel, O = tel.O;
    if (!C || C.mode === 'non' || !O) { this.cv = null; return; }
    var g = this.g, s = this.s, self = this, m = 16 * s, wP = 212 * s, mw = wP - 16 * s, mh = Math.min(160 * s, bas - haut - 66 * s);
    if (mh < 84 * s) return;                               // fenêtre trop basse : pas la place
    var hP = mh + 50 * s, px = this.w - m - wP, py = haut + 10 * s, x0 = px + 8 * s, y0 = py + 26 * s, i, q, n, L, vx, vz;
    // le cadrage glisse vers sa cible (le trajet s'allonge, on change de zoom) ; au début d'une navigation, il s'y pose
    var but = cadrage(C, O, mw, mh, 16 * s, 28 * s), v = this.cv;      // marges : une bouée de parcours fait 7 pixels de rayon ; en bas, la barre d'échelle
    if (!v || v.de !== C.trajet) v = this.cv = { x: but.x, z: but.z, e: but.e, de: C.trajet };
    else { var k1 = 1 - Math.exp(-dt / 0.15), k2 = 1 - Math.exp(-dt / 0.3); v.x += (but.x - v.x) * k1; v.z += (but.z - v.z) * k1; v.e *= Math.pow(but.e / v.e, k2); }
    var e = v.e, cx = x0 + mw / 2, cy = y0 + mh / 2;
    function X(x) { return cx + (x - v.x) * e; }
    function Y(z) { return cy + (z - v.z) * e; }
    function disque(x, y, r, col, bord, lw) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = col; g.fill(); if (bord) { g.strokeStyle = bord; g.lineWidth = lw; g.stroke(); } }

    this.panel(px, py, wP, hP);
    // en-tête : le titre, le vent (la flèche va où il souffle ; la carte a le nord en haut), le rappel de la touche
    this.text('CARTE', px + 12 * s, py + 18 * s, 11.5, COL.dim, 'left', '700');
    var vxh = px + 12 * s + g.measureText('CARTE').width + 17 * s;
    g.save(); g.translate(vxh, py + 14 * s); g.rotate(sim.env.windDir + Math.PI);
    g.strokeStyle = '#ffd98a'; g.lineWidth = 1.6 * s; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(0, 6.5 * s); g.lineTo(0, -6.5 * s); g.moveTo(-3.2 * s, -2.4 * s); g.lineTo(0, -7.4 * s); g.lineTo(3.2 * s, -2.4 * s); g.stroke(); g.restore();
    this.text('vent', vxh + 11 * s, py + 18 * s, 10.5, '#ffd98a', 'left', '700');
    this.text((G.device === 'gamepad' ? 'Back' : 'T') + (C.mode === 'pres' ? ' : masquer' : ' : de près'), px + wP - 12 * s, py + 18 * s, 10.5, COL.dim, 'right', '600');
    g.save(); this.rr(x0, y0, mw, mh, 7 * s); g.clip();
    g.fillStyle = 'rgba(20,70,104,0.62)'; g.fillRect(x0, y0, mw, mh);

    if (C.terrain) {                                       // une destination : la côte et les fonds
      var K = C.terrain.constructor, co = K.C0 - K.PAS / 2, lg = K.N * K.PAS; g.fillStyle = 'rgb(22,76,112)'; g.fillRect(x0, y0, mw, mh);
      g.imageSmoothingEnabled = true; g.drawImage(imageTerrain(C.terrain), X(co), Y(co), lg * e, lg * e);
    }
    // ----- la terre : îles (et leurs hauts-fonds, où le foil touche), récif, jetée
    var M = C.marques || [], isl = root.FoilVillage && root.FoilVillage.islandR;
    function contour(mk, k) {                               // le rivage d'une île (k = 1) ; k = 1,07 : là où le foil touche le fond
      var j, a, r; g.beginPath();
      for (j = 0; j < 40; j++) {
        a = j * Math.PI / 20; r = (isl ? isl(mk.r, mk.seed || 0, a) : mk.r) * k;
        if (j) g.lineTo(X(mk.x + r * Math.cos(a)), Y(mk.z + r * Math.sin(a))); else g.moveTo(X(mk.x + r * Math.cos(a)), Y(mk.z + r * Math.sin(a)));
      }
      g.closePath();
    }
    for (i = 0; i < M.length; i++) {
      q = M[i];
      if (q.t === 'island') {
        contour(q, 1.07); g.fillStyle = 'rgba(160,222,228,0.36)'; g.fill();
        contour(q, 1); g.fillStyle = TERRE[q.kind] || TERRE.green; g.fill(); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 0.7 * s; g.stroke();
        if (q.lighthouse || q.tower) disque(X(q.x), Y(q.z), (q.lighthouse ? 2.8 : 2.2) * s, '#f4f4f0', q.lighthouse ? '#c8443c' : '#4d5660', 1.2 * s);
      } else if (q.t === 'reef' || q.t === 'pier') {
        vx = Math.sin(q.dir * DEG); vz = -Math.cos(q.dir * DEG); L = q.t === 'reef' ? [-q.len / 2, q.len / 2] : [0, q.len];
        g.beginPath(); g.moveTo(X(q.x + vx * L[0]), Y(q.z + vz * L[0])); g.lineTo(X(q.x + vx * L[1]), Y(q.z + vz * L[1])); g.lineCap = 'butt';
        if (q.t === 'reef') { g.strokeStyle = 'rgba(232,205,160,0.9)'; g.lineWidth = Math.max(18 * e, 2.6 * s); g.setLineDash([2.5 * s, 2 * s]); }
        else { g.strokeStyle = '#c9a877'; g.lineWidth = Math.max(8.4 * e, 2 * s); }
        g.stroke(); g.setLineDash([]);
      }
    }
    // ----- une épreuve : la route à tenir, la cible
    var D = C.defi;
    if (D && D.axe) {
      g.beginPath(); g.moveTo(X(D.axe[0][0]), Y(D.axe[0][1])); g.lineTo(X(D.axe[1][0]), Y(D.axe[1][1]));
      g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 1 * s; g.setLineDash([3 * s, 3 * s]); g.stroke(); g.setLineDash([]);
    }
    if (D && D.cible) {
      disque(X(D.cible[0]), Y(D.cible[1]), Math.max(3 * s, (D.rayon || 0) * e), 'rgba(255,193,77,0.25)', '#ffc14d', 1.4 * s);
      disque(X(D.cible[0]), Y(D.cible[1]), 1.6 * s, '#ffc14d');
    }

    // ----- ce que montre l'écran : un secteur clair, du rider vers où regarde la caméra. Il suit la flèche du rider, sauf quand le joueur a
    // tourné la caméra ou choisi une autre vue : on voit alors que l'image et le cap ne sont pas du même côté.
    if (C.vue) {
      var gx = X(O[0]), gy = Y(O[2]), rg = 44 * s, av = C.vue.cap - Math.PI / 2, gr = g.createRadialGradient(gx, gy, 3 * s, gx, gy, rg);
      gr.addColorStop(0, 'rgba(255,244,200,0.62)'); gr.addColorStop(0.55, 'rgba(255,244,200,0.30)'); gr.addColorStop(1, 'rgba(255,244,200,0)');
      g.beginPath(); g.moveTo(gx, gy); g.arc(gx, gy, rg, av - C.vue.demi, av + C.vue.demi); g.closePath(); g.fillStyle = gr; g.fill();
    }

    // ----- le trajet : un tracé pour l'eau, un pour le vol, puis le dernier bout jusqu'au rider
    var T = C.trajet, p = T ? T.p : [], f, ouvert, dxr, dzr, relie = false;
    n = p.length;
    if (n) { dxr = O[0] - p[n - 3]; dzr = O[2] - p[n - 2]; relie = dxr * dxr + dzr * dzr < TRAJET_SAUT * TRAJET_SAUT; }
    g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = 1.7 * s;
    for (f = 0; f < 2; f++) {
      g.beginPath(); ouvert = false;
      for (i = 3; i < n; i += 3) {
        if (p[i + 2] !== f) { ouvert = false; continue; }
        if (!ouvert) { g.moveTo(X(p[i - 3]), Y(p[i - 2])); ouvert = true; }
        g.lineTo(X(p[i]), Y(p[i + 1]));
      }
      if (relie && (tel.flying ? 1 : 0) === f) { if (!ouvert) g.moveTo(X(p[n - 3]), Y(p[n - 2])); g.lineTo(X(O[0]), Y(O[2])); }
      g.strokeStyle = f ? COL.teal : 'rgba(255,255,255,0.88)'; g.stroke();
    }

    // ----- ce qui flotte : bateaux au mouillage, balises ; les bouées et les portes d'un défi
    for (i = 0; i < M.length; i++) {
      q = M[i];
      if (q.t === 'boat') {
        L = Math.max(q.len * e, 7 * s);
        g.save(); g.translate(X(q.x), Y(q.z)); g.rotate((q.dir || 0) * DEG);
        g.beginPath(); g.moveTo(0, -L / 2); g.quadraticCurveTo(L * 0.27, -L * 0.1, L * 0.18, L / 2); g.lineTo(-L * 0.18, L / 2); g.quadraticCurveTo(-L * 0.27, -L * 0.1, 0, -L / 2); g.closePath();
        g.fillStyle = q.col ? 'rgb(' + Math.round(255 * q.col[0]) + ',' + Math.round(255 * q.col[1]) + ',' + Math.round(255 * q.col[2]) + ')' : '#f2f2ee'; g.fill();
        g.strokeStyle = '#0b2233'; g.lineWidth = 0.8 * s; g.stroke(); g.restore();
      } else if (q.t === 'beacon') disque(X(q.x), Y(q.z), 2.7 * s, MARQUE[q.col] || MARQUE.jaune, '#0b2233', 0.8 * s);
    }
    if (D) {
      // un parcours à bouées : sa route en pointillé, du départ à la ligne par chaque bouée dans l'ordre (version 5.1)
      var circuit = false, rx, rz;
      for (i = 0; i < D.passages.length; i++) if (D.passages[i].genre === 'virage') circuit = true;
      if (circuit) {
        g.beginPath();
        if (D.depart) g.moveTo(X(D.depart.x), Y(D.depart.z));
        for (i = 0; i < D.passages.length; i++) {
          q = D.passages[i]; rx = q.genre === 'virage' ? q.a[0] : (q.a[0] + q.b[0]) / 2; rz = q.genre === 'virage' ? q.a[1] : (q.a[1] + q.b[1]) / 2;
          if (i === 0 && !D.depart) g.moveTo(X(rx), Y(rz)); else g.lineTo(X(rx), Y(rz));
        }
        g.setLineDash([3 * s, 3.5 * s]); g.strokeStyle = 'rgba(255,255,255,0.42)'; g.lineWidth = 1.1 * s; g.lineCap = 'butt'; g.stroke(); g.setLineDash([]);
      }
      for (i = 0; i < (D.marques || []).length; i++) { q = D.marques[i]; if (q.t === 'bouee') disque(X(q.x), Y(q.z), 2 * s, MARQUE[q.col] || MARQUE.jaune, '#0b2233', 0.6 * s); }
      for (i = 0; i < D.passages.length; i++) {
        q = D.passages[i];
        // une bouée tournée plusieurs fois : on ne dessine que son prochain passage, ou le dernier s'ils sont tous faits
        if (D.passages.some(function (o, j) { return o.a === q.a && o.genre === q.genre && (i < D.i ? j > i : (j < i && j >= D.i)); })) continue;
        var prochain = i === D.i && !D.fini;                // la prochaine marque à passer est cerclée de blanc
        if (q.genre === 'virage') {
          if (prochain && q.rayon && q.rayon * e > 9.5 * s) {             // carte assez grande : le cercle de la bouée, à l'échelle
            g.beginPath(); g.arc(X(q.a[0]), Y(q.a[1]), q.rayon * e, 0, 7); g.setLineDash([2.6 * s, 2.6 * s]); g.strokeStyle = 'rgba(255,209,71,0.95)'; g.lineWidth = 1.3 * s; g.stroke(); g.setLineDash([]);
          }
          disque(X(q.a[0]), Y(q.a[1]), 6.6 * s, i < D.i ? '#2f9e62' : MARQUE.orange, '#fff', (prochain ? 2.2 : 0.9) * s);      // verte une fois passée
          this.text(q.nom.replace(/\D/g, ''), X(q.a[0]), Y(q.a[1]) + 3.3 * s, 9.5, '#fff', 'center', '800');
        } else {
          g.lineCap = 'round';
          if (prochain) { g.beginPath(); g.moveTo(X(q.a[0]), Y(q.a[1])); g.lineTo(X(q.b[0]), Y(q.b[1])); g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 5.4 * s; g.stroke(); }
          g.beginPath(); g.moveTo(X(q.a[0]), Y(q.a[1])); g.lineTo(X(q.b[0]), Y(q.b[1])); g.strokeStyle = '#ffc14d'; g.lineWidth = 2.8 * s; g.stroke();
        }
      }
    }
    // ----- les autres riders d'une course
    (C.autres || []).forEach(function (r) { g.save(); g.translate(X(r.x), Y(r.z)); g.rotate(r.cap || 0); g.beginPath(); g.moveTo(0, -6 * s); g.lineTo(3.9 * s, 4.2 * s); g.lineTo(-3.9 * s, 4.2 * s); g.closePath(); g.fillStyle = r.css; g.fill(); g.strokeStyle = '#062431'; g.lineWidth = 0.8 * s; g.stroke(); g.restore(); });
    // ----- le départ (un rond vide) et le rider (une flèche dans son cap)
    if (n) { g.beginPath(); g.arc(X(p[0]), Y(p[1]), 3 * s, 0, 7); g.strokeStyle = '#fff'; g.lineWidth = 1.3 * s; g.stroke(); }
    g.save(); g.translate(X(O[0]), Y(O[2])); g.rotate(tel.heading || 0);
    g.beginPath(); g.moveTo(0, -7.5 * s); g.lineTo(4.8 * s, 5 * s); g.lineTo(0, 2.2 * s); g.lineTo(-4.8 * s, 5 * s); g.closePath();
    g.fillStyle = '#fff'; g.fill(); g.strokeStyle = '#062431'; g.lineWidth = 0.9 * s; g.lineJoin = 'miter'; g.stroke(); g.restore();

    // ----- le nord et l'échelle, chacun sur un fond sombre pour rester lisible sur une île. Le cadrage « tout le plan
    // d'eau » leur laisse la marge du haut et la bande du bas : ce qui cadre la carte ne passe pas dessous.
    var Lm = echelleCarte(e, mw), lb = Lm * e, bx = x0 + 9 * s, by = y0 + mh - 9 * s, lt = Lm >= 1000 ? (Lm / 1000) + ' km' : Lm + ' m', sombre = 'rgba(8,20,32,0.46)';
    g.font = '600 ' + Math.round(9.5 * s) + 'px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
    // les montagnes que l'on voit au loin, sur le bord de la carte, dans leur direction
    (C.sommets || []).forEach(function (q) {
      var b = bordCarte(X(O[0]) - x0, Y(O[2]) - y0, X(q.x) - x0, Y(q.z) - y0, mw, mh, s, lb + g.measureText(lt).width + 24 * s);
      if (!b) return;
      g.save(); g.translate(x0 + b[0], y0 + b[1]); g.lineJoin = 'round';
      g.beginPath(); g.moveTo(-8 * s, 5 * s); g.lineTo(-2.2 * s, -5.6 * s); g.lineTo(0.9 * s, -0.6 * s); g.lineTo(3 * s, -3.2 * s); g.lineTo(8 * s, 5 * s); g.closePath();
      g.strokeStyle = 'rgba(6,24,38,0.85)'; g.lineWidth = 2.4 * s; g.stroke(); g.fillStyle = '#b9c2c4'; g.fill();
      g.beginPath(); g.moveTo(-4.3 * s, -1.8 * s); g.lineTo(-2.2 * s, -5.6 * s); g.lineTo(-0.1 * s, -2.2 * s); g.lineTo(-1.6 * s, -1.1 * s); g.lineTo(-2.7 * s, -2.1 * s); g.closePath(); g.fillStyle = '#fff'; g.fill(); g.restore();
    });
    g.fillStyle = sombre;
    this.rr(x0 + mw - 29 * s, y0 + 2 * s, 26 * s, 12.5 * s, 5 * s); g.fill();            // le nord tient dans la marge du haut
    this.rr(bx - 5 * s, by - 10 * s, lb + g.measureText(lt).width + 15 * s, 16 * s, 5 * s); g.fill();
    var nx = x0 + mw - 22 * s, blanc = 'rgba(255,255,255,0.85)';
    g.beginPath(); g.moveTo(nx, y0 + 4.6 * s); g.lineTo(nx - 3.2 * s, y0 + 11.6 * s); g.lineTo(nx + 3.2 * s, y0 + 11.6 * s); g.closePath(); g.fillStyle = blanc; g.fill();
    this.text('N', nx + 11 * s, y0 + 11.8 * s, 9.5, blanc, 'center', '800');
    g.strokeStyle = blanc; g.lineWidth = 1.2 * s; g.lineCap = 'butt'; g.lineJoin = 'miter';
    g.beginPath(); g.moveTo(bx, by - 3.5 * s); g.lineTo(bx, by); g.lineTo(bx + lb, by); g.lineTo(bx + lb, by - 3.5 * s); g.stroke();
    this.text(lt, bx + lb + 5 * s, by + 1 * s, 9.5, blanc, 'left', '600');
    g.restore();
    this.rr(x0, y0, mw, mh, 7 * s); g.strokeStyle = 'rgba(255,255,255,0.16)'; g.lineWidth = 1 * s; g.stroke();

    // ----- sous la carte : la légende du trajet, et la distance parcourue
    var ly = y0 + mh + 15.5 * s, lx = px + 12 * s, d = C.dist || 0;
    function trait(col, nom) {
      g.strokeStyle = col; g.lineWidth = 2 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(lx, ly - 3.6 * s); g.lineTo(lx + 11 * s, ly - 3.6 * s); g.stroke();
      self.text(nom, lx + 15 * s, ly, 10.5, COL.dim, 'left', '600'); lx += 15 * s + g.measureText(nom).width + 9 * s;
    }
    trait(COL.teal, 'en vol'); trait('rgba(255,255,255,0.88)', 'sur l\'eau');
    this.text(d >= 1000 ? fr(d / 1000, 2) + ' km' : Math.round(d) + ' m', px + wP - 12 * s, ly, 11.5, COL.txt, 'right', '700');
  };

  // ---------- les instruments d'une vue d'écran partagé (js/versus.js), dans le rectangle V, à l'échelle this.s : le nom du joueur, la
  // vitesse, la hauteur sur le mât, la wing, et d'où vient le vent. o = { nom, css, ctl, mains : ce que serrent les mains (js/game.js, roles) ou null }
  FoilHUD.prototype.compact = function (sim, V, o) {
    var g = this.g, s = this.s, t = sim.tel, m = 9 * s, x = V.x + m, y = V.y + V.h - m, f, i, a, b, w, col, cx, cy, R, tw;
    // la vitesse, en bas à gauche, et la hauteur au-dessus
    this.panel(x, y - 50 * s, 148 * s, 50 * s); this.text(fr(t.speedKn || 0), x + 11 * s, y - 14 * s, 32, COL.txt, 'left', '700'); w = g.measureText(fr(t.speedKn || 0)).width; this.text('nœuds', x + 16 * s + w, y - 14 * s, 12, COL.dim, 'left', '600');
    g.beginPath(); g.arc(x + 136 * s, y - 38 * s, 4.5 * s, 0, 7); g.fillStyle = t.crashed ? COL.bad : (t.flying ? COL.good : COL.blue); g.fill();
    a = y - 58 * s; b = 92 * s; this.panel(x, a - b, 34 * s, b); f = clamp(t.rideFrac || 0, 0, 1); cx = x + 17 * s; var h0 = a - b + 10 * s, h = b - 20 * s;
    g.lineCap = 'butt'; g.lineWidth = 6 * s; [[0, 0.15, COL.warn], [0.15, 0.80, COL.good], [0.80, 1, COL.bad]].forEach(function (q) { g.beginPath(); g.moveTo(cx, h0 + h * q[0]); g.lineTo(cx, h0 + h * q[1]); g.strokeStyle = q[2]; g.globalAlpha = 0.55; g.stroke(); g.globalAlpha = 1; });
    g.beginPath(); g.moveTo(cx - 12 * s, h0 + h * f); g.lineTo(cx + 12 * s, h0 + h * f); g.lineWidth = 3 * s; g.strokeStyle = '#fff'; g.stroke();
    // la wing, en bas à droite : de combien elle est fermée, et la traction
    w = 158 * s; x = V.x + V.w - m - w; this.panel(x, y - 50 * s, w, 50 * s); tw = clamp((t.wingForce || 0) / (t.Fhold || 380), 0, 1); col = t.overpower ? COL.bad : (tw > 0.8 ? COL.warn : COL.teal);
    [['wing', clamp(t.sheet || 0, 0, 1), (t.flag || 0) > 0.5 ? COL.teal : '#fff'], ['force', tw, col]].forEach(function (q, k) {
      var yy = y - (35 - 21 * k) * s, xa = x + 46 * s, L = w - 57 * s; this.text(q[0], x + 41 * s, yy + 4 * s, 11, COL.dim, 'right', '600'); g.lineWidth = 7 * s; g.strokeStyle = 'rgba(255,255,255,0.15)'; g.beginPath(); g.moveTo(xa, yy); g.lineTo(xa + L, yy); g.stroke(); g.strokeStyle = q[2]; g.beginPath(); g.moveTo(xa, yy); g.lineTo(xa + L * q[1], yy); g.stroke();
      if (!k) { i = xa + L * clamp(o.ctl.sheet || 0, 0, 1); g.fillStyle = COL.warn; g.beginPath(); g.moveTo(i, yy + 4 * s); g.lineTo(i - 4 * s, yy + 10 * s); g.lineTo(i + 4 * s, yy + 10 * s); g.closePath(); g.fill(); }
    }, this);
    // d'où vient le vent, en haut à droite : le nez de la planche est vers le haut, le secteur rouge ne se remonte pas
    R = 27 * s; cx = V.x + V.w - m - R - 5 * s; cy = V.y + m + R + 5 * s; a = t.twa || 0; g.beginPath(); g.arc(cx, cy, R + 5 * s, 0, 7); g.fillStyle = COL.panel; g.fill();
    g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R, a - 42 * DEG - Math.PI / 2, a + 42 * DEG - Math.PI / 2); g.closePath(); g.fillStyle = 'rgba(255,93,93,0.28)'; g.fill(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.lineWidth = 1.2 * s; g.strokeStyle = COL.line; g.stroke();
    g.beginPath(); g.moveTo(cx, cy - 11 * s); g.quadraticCurveTo(cx + 6 * s, cy, cx + 4 * s, cy + 10 * s); g.lineTo(cx - 4 * s, cy + 10 * s); g.quadraticCurveTo(cx - 6 * s, cy, cx, cy - 11 * s); g.fillStyle = '#f2f2ee'; g.fill();
    g.save(); g.translate(cx, cy); g.rotate(a); g.strokeStyle = COL.blue; g.fillStyle = COL.blue; g.lineWidth = 3 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -R + 2 * s); g.lineTo(0, -R * 0.52); g.stroke(); g.beginPath(); g.moveTo(0, -R * 0.36); g.lineTo(-4.6 * s, -R * 0.62); g.lineTo(4.6 * s, -R * 0.62); g.closePath(); g.fill(); g.restore();
    // le nom du joueur, en haut à gauche, à sa couleur
    g.font = '800 ' + Math.round(14 * s) + 'px system-ui, sans-serif'; w = g.measureText(o.nom).width + 20 * s; this.rr(V.x + m, V.y + m, w, 24 * s, 7 * s); g.fillStyle = o.css; g.fill(); this.text(o.nom, V.x + m + w / 2, V.y + m + 17 * s, 14, '#06202f', 'center', '800');
  };

  // Où l'on est sur la vague : son profil, vu de côté (elle court vers la droite), et la planche dessus. En vert, la partie de sa face avant
  // qui porte ; la flèche dit si l'on va plus vite qu'elle (on file vers le creux) ou moins vite (on recule vers la crête).
  FoilHUD.prototype.vague = function (sim, x, y, w, h) {
    var g = this.g, s = this.s, tel = sim.tel, O = tel.O || [0, 0, 0], V = sim.surLaVague(O[0], O[2]), m = null, i, X, Y, t, c, n, wr, wi;
    this.panel(x, y, w, h); this.text('VAGUE', x + 14 * s, y + 22 * s, 11.5, COL.dim, 'left', '700');
    for (i = 0; i < sim.wv.length; i++) if (sim.wv[i].forme) m = sim.wv[i];
    if (!m || V.a < 0.06) { this.text('pas de houle ici', x + 66 * s, y + 22 * s, 12, COL.dim, 'left', '600'); return; }
    var x0 = x + 12 * s, x1 = x + w - 12 * s, d0 = -165 * DEG, d1 = 195 * DEG, yc = y + 68 * s, ha = clamp(8 + 11 * V.a, 9, 21) * s, flying = tel.flying;
    function haut(q) { c = Math.cos(q); n = Math.sin(q); wr = m.bc * c - m.bs * n; wi = m.bc * n + m.bs * c; return c * (1 + wr + wr * wr - wi * wi) - n * (wi + 2 * wr * wi); }
    function px(q) { return x0 + (q - d0) / (d1 - d0) * (x1 - x0); }
    function ligne(a, b, k) { for (var j = 0; j <= k; j++) { t = a + (b - a) * j / k; X = px(t); Y = yc - ha * haut(t); if (j) g.lineTo(X, Y); else g.moveTo(X, Y); } }
    g.save(); this.rr(x + 1, y + 1, w - 2, h - 2, 10 * s); g.clip();
    g.fillStyle = COL.water; g.globalAlpha = 0.75; g.beginPath(); ligne(d0, d1, 48); g.lineTo(x1, y + h - 24 * s); g.lineTo(x0, y + h - 24 * s); g.closePath(); g.fill(); g.globalAlpha = 1; g.restore();
    g.lineCap = 'round'; g.lineWidth = 2 * s; g.strokeStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); ligne(d0, d1, 48); g.stroke();
    g.lineWidth = 5 * s; g.strokeStyle = COL.good; g.beginPath(); ligne(35 * DEG, 150 * DEG, 24); g.stroke();
    // la planche : à sa place sur le profil, penchée comme l'eau
    var q = V.ph < d0 ? V.ph + 2 * Math.PI : V.ph, e = 0.05, pe = Math.atan2(-ha * (haut(q + e) - haut(q - e)), px(q + e) - px(q - e)), ec = Math.atan2(Math.sin((tel.heading || 0) - V.cap), Math.cos((tel.heading || 0) - V.cap)), dv = (tel.speed || 0) * Math.cos(ec) - V.c, sens = Math.abs(ec) < 85 * DEG;
    var pk = flying ? (tel.wavePush || 0) / 9.81 : 0, bon = q > 35 * DEG && q < 150 * DEG;
    g.save(); g.translate(px(q), yc - ha * haut(q)); g.rotate(pe); g.fillStyle = '#f2f2ee'; this.rr(-13 * s, -15 * s, 26 * s, 5 * s, 2.5 * s); g.fill(); g.fillStyle = '#20242b'; g.fillRect(-1.2 * s, -10 * s, 2.4 * s, 16 * s); g.fillRect(-8 * s, 5 * s, 16 * s, 2.4 * s);
    g.fillStyle = COL.warn; g.beginPath(); g.arc(0, -25 * s, 4 * s, 0, 7); g.fill(); g.strokeStyle = COL.warn; g.lineWidth = 3.4 * s; g.beginPath(); g.moveTo(0, -21 * s); g.lineTo(0, -15 * s); g.stroke();
    if (sens && flying && Math.abs(dv) > 0.35) { var dr = dv > 0 ? 1 : -1, lg = clamp(6 + 5 * Math.abs(dv), 7, 20) * s, ax = dr * 18 * s, col = (dr > 0) === (q > 95 * DEG) ? COL.warn : COL.good; g.strokeStyle = g.fillStyle = col; g.lineWidth = 2.6 * s; g.beginPath(); g.moveTo(ax, -20 * s); g.lineTo(ax + dr * lg, -20 * s); g.stroke(); g.beginPath(); g.moveTo(ax + dr * (lg + 6 * s), -20 * s); g.lineTo(ax + dr * lg, -24.5 * s); g.lineTo(ax + dr * lg, -15.5 * s); g.closePath(); g.fill(); }
    g.restore();
    this.text(fr(2 * V.a) + ' m · ' + fr(V.c / KN, 0) + ' nœuds', x + 66 * s, y + 22 * s, 12.5, COL.txt, 'left', '700');
    this.text(pk > 0.5 ? '+' + Math.round(pk) + ' kg de poussée' : (pk < -0.5 ? '−' + Math.round(-pk) + ' kg : elle freine' : ''), x + w - 14 * s, y + 22 * s, 12.5, pk > 0.5 ? COL.good : COL.warn, 'right', '700');
    // (seul : le rider tient la vague de lui-même, la wing dans une main ou ouverte ; voir tenirLaVague dans js/physics.js)
    var mot = '', mc = COL.dim, seul = sim.surfN > 0.6 && sim.assist.surfK > 0;
    if (!flying) mot = 'à prendre en vol, dans son sens';
    else if (sim.abatT > 0) { mot = 'le rider tourne vers elle, puis lâche la wing'; mc = COL.good; }
    else if (seul && sim.quitT > 1.2) { mot = 'tu la quittes'; mc = COL.warn; }
    else if (seul && sim.passe) { mot = 'elle est passée : le rider attend la suivante'; mc = COL.warn; }
    else if (!sens) mot = 'tu vas contre elle : abats pour la surfer';
    else if (Math.abs(ec) > 57 * DEG) { mot = seul ? 'le rider se tourne dans son sens' : 'tourne-toi davantage dans son sens'; mc = seul ? COL.good : COL.warn; }
    else if (sim.pompe > 0) { mot = 'le rider pompe pour rester avec elle'; mc = COL.good; }
    else if (bon && (seul || Math.abs(dv) < 0.9)) { mot = 'bien placé : elle te porte'; mc = COL.good; }
    else if (seul) { mot = q > 95 * DEG ? 'il coupe en travers pour l\'attendre' : 'il descend droit pour rester devant'; mc = COL.good; }
    else if (q > 95 * DEG && dv > -0.5) { mot = 'tu la dépasses : coupe en travers pour l\'attendre'; mc = COL.warn; }
    else if (q > 95 * DEG) { mot = 'elle te rattrape : laisse-la venir'; mc = COL.good; }
    else if (q > -20 * DEG && dv > 0.2) { mot = 'tu descends sur sa face'; mc = COL.good; }
    else if (q > -20 * DEG) { mot = 'elle te laisse derrière : droit dans son sens, et pompe'; mc = COL.warn; }
    else mot = dv > -1.5 ? 'sur son dos : pompe, ou attends la suivante' : 'sur son dos : attends la suivante';
    this.text(mot, x + w / 2, y + h - 8 * s, 12.5, mc, 'center', '700');
  };

  // ---------- la hauteur du foil : la planche en haut, le mât, l'aile en bas, et l'eau. Plus on vole haut, plus l'eau descend le long du mât, vers l'aile.
  // Le trait de couleur dit où l'on en est : en vert, le bon niveau ; en rouge, le foil va sortir de l'eau ; en orange, la planche va la toucher.
  // leger : sur l'écran allégé de la vue par les yeux du rider, sans titre, plus grosse ; un curseur au bord, et sous la hauteur, un mot.
  FoilHUD.prototype.jauge = function (sim, gx, gy, leger) {
    var g = this.g, s = this.s, A = g.globalAlpha, tel = sim.tel, flying = tel.flying, f = clamp(tel.rideFrac || 0, -0.12, 1.08);      // 0 = planche sur l'eau, 1 = foil en surface
    var gw = (leger ? JAUGE.l : 118) * s, gh = (leger ? JAUGE.h : 244) * s, mx = gx + (leger ? 43 : 40) * s, top = gy + (leger ? 26 : 50) * s, bot = gy + gh - (leger ? 62 : 34) * s, ml = bot - top, wy = top + f * ml, zx = mx + (leger ? 42 : 22) * s;
    var h = this.jaugeZ || 0, z = this.jaugeZ = !flying ? 0 : (f > (h > 0 ? 0.80 : 0.82) ? 1 : (f < (h < 0 ? 0.17 : 0.15) ? -1 : 0)), sort = flying && tel.breach > 0, col = !flying ? COL.dim : (z > 0 || (leger && sort) ? COL.bad : (z < 0 ? COL.warn : COL.good));      // (sort : penchée, elle peut avoir un bout d'aile dehors avant d'être si haut)
    this.panel(gx, gy, gw, gh);
    if (leger && (z || sort)) {      // le cadre s'allume quand il faut réagir ; il bat quand le foil va sortir
      this.rr(gx, gy, gw, gh, 10 * s); g.strokeStyle = col; g.globalAlpha = A * (z > 0 || sort ? 0.65 + 0.35 * Math.sin(9 * (sim.t || 0)) : 0.6); g.lineWidth = 3 * s; g.stroke(); g.globalAlpha = A;
    }
    if (!leger) this.text('HAUTEUR', gx + 12 * s, gy + 22 * s, 11.5, COL.dim, 'left', '700');
    // la ligne d'eau le long du mât
    g.save(); this.rr(gx + 8 * s, top - 14 * s, gw - 16 * s, ml + (leger ? 24 : 40) * s, 6 * s); g.clip();
    g.fillStyle = COL.water; g.fillRect(gx + 8 * s, wy, gw - 16 * s, bot + 40 * s - wy);
    g.restore();
    // les zones : trop bas, bien, trop haut
    g.lineWidth = (leger ? 9 : 5) * s; g.lineCap = 'round';
    [[COL.warn, 0, 0.15, -1], [COL.good, 0.19, 0.78, 0], [COL.bad, 0.82, 1, 1]].forEach(function (q) {
      g.globalAlpha = leger && flying && q[3] !== z ? 0.42 * A : A; g.strokeStyle = q[0]; g.beginPath(); g.moveTo(zx, top + q[1] * ml); g.lineTo(zx, top + q[2] * ml); g.stroke();
    }); g.globalAlpha = A;
    // planche, mât, foil
    g.fillStyle = '#f2f2ee'; this.rr(mx - 26 * s, top - 9 * s, 52 * s, 9 * s, 4 * s); g.fill();
    g.fillStyle = leger ? '#c3d0da' : '#20242b'; g.fillRect(mx - 2.5 * s, top, 5 * s, ml);
    this.rr(mx - 20 * s, bot - 3 * s, 34 * s, 6 * s, 3 * s); g.fill();
    this.rr(mx - 9 * s, bot - 2 * s, 30 * s, 4 * s, 2 * s); g.fill();
    g.strokeStyle = '#ffffff'; g.lineWidth = 2 * s; g.beginPath(); g.moveTo(gx + 10 * s, wy); g.lineTo(gx + gw - 10 * s, wy); g.stroke();
    var cm = Math.round((tel.boardH || 0) * 100) + ' cm', gc = gx + gw / 2;
    if (leger) {
      g.beginPath(); g.moveTo(zx + 7 * s, wy); g.lineTo(zx + 17 * s, wy - 6.5 * s); g.lineTo(zx + 17 * s, wy + 6.5 * s); g.closePath(); g.fillStyle = '#fff'; g.fill();      // un curseur, au bord
      this.text(flying ? cm : 'sur l\'eau', gc, gy + gh - (flying ? 27 : 20) * s, flying ? 20 : 14, col, 'center', '700');
      if (flying) this.text(sort ? 'foil en surface' : (z > 0 ? 'le foil va sortir' : (z < 0 ? 'près de l\'eau' : 'bon niveau')), gc, gy + gh - 10 * s, 12, col, 'center', '700');
      return;
    }
    this.text(flying ? cm : (tel.posture === 'swim' ? 'planche vide' : 'sur l\'eau'), gc, gy + gh - 10 * s, 15, col, 'center', '700');
    if (sort) this.text('FOIL EN SURFACE', gc, gy + 38 * s, 10.5, COL.bad, 'center', '800');
    else if (tel.stall > 0.4 && flying) this.text('DÉCROCHAGE', gc, gy + 38 * s, 10.5, COL.warn, 'center', '800');
  };

  // ---------- le compas, ou rose des vents (en haut à droite, au même endroit dans toutes les vues). Le nez de la planche est vers le haut ; la flèche
  // bleue est le vent réel, la blanche le vent apparent ; on n'avance pas dans le secteur rouge.
  // leger : sur l'écran allégé de la vue par les yeux du rider, le cadran sur un fond rond, et dessous l'allure et la force du vent, sans panneau.
  // Rend le bas de ce qu'il occupe, en pixels.
  FoilHUD.prototype.rose = function (sim, G, leger) {
    var g = this.g, s = this.s, W = this.w, tel = sim.tel, m = 16 * s, i, R = 78 * s, rcx = W - m - R - 14 * s, rcy = m + R + 14 * s;
    if (leger) { g.beginPath(); g.arc(rcx, rcy, R + 8 * s, 0, 7); g.fillStyle = COL.panel; g.fill(); } else this.panel(W - m - 2 * R - 28 * s, m, 2 * R + 28 * s, 2 * R + 108 * s);
    // la tête tournée (vue par les yeux) : un secteur clair, comme sur la carte, montre de quel côté de la planche il regarde
    var vue = G.yeux && G.carte && G.carte.vue, ec = vue ? Math.atan2(Math.sin(vue.cap - (tel.heading || 0)), Math.cos(vue.cap - (tel.heading || 0))) : 0, cl = clamp((Math.abs(ec) - 0.45) / 0.3, 0, 1);
    if (cl) {
      var gr = g.createRadialGradient(rcx, rcy, 4 * s, rcx, rcy, R); gr.addColorStop(0, 'rgba(255,244,200,0.55)'); gr.addColorStop(1, 'rgba(255,244,200,0.10)');
      g.globalAlpha = cl; g.beginPath(); g.moveTo(rcx, rcy); g.arc(rcx, rcy, R, ec - vue.demi - Math.PI / 2, ec + vue.demi - Math.PI / 2); g.closePath(); g.fillStyle = gr; g.fill(); g.globalAlpha = 1;
    }
    g.strokeStyle = COL.line; g.lineWidth = 1.5 * s; g.beginPath(); g.arc(rcx, rcy, R, 0, 7); g.stroke();
    for (i = 0; i < 12; i++) { var a = i * 30 * DEG; g.beginPath(); g.moveTo(rcx + Math.sin(a) * R, rcy - Math.cos(a) * R); g.lineTo(rcx + Math.sin(a) * (R - 6 * s), rcy - Math.cos(a) * (R - 6 * s)); g.stroke(); }
    var twa = tel.twa || 0;                                         // d'où vient le vent réel, relatif au nez (+ tribord)
    // secteur face au vent (on n'y avance pas)
    g.fillStyle = 'rgba(255,93,93,0.20)'; g.beginPath(); g.moveTo(rcx, rcy);
    g.arc(rcx, rcy, R, twa - 42 * DEG - Math.PI / 2, twa + 42 * DEG - Math.PI / 2); g.closePath(); g.fill();
    // planche au centre
    g.fillStyle = '#f2f2ee'; g.beginPath(); g.moveTo(rcx, rcy - 26 * s); g.quadraticCurveTo(rcx + 11 * s, rcy - 4 * s, rcx + 8 * s, rcy + 22 * s);
    g.lineTo(rcx - 8 * s, rcy + 22 * s); g.quadraticCurveTo(rcx - 11 * s, rcy - 4 * s, rcx, rcy - 26 * s); g.fill();
    function arrow(ang, r0, r1, col, lw) {
      var sx0 = rcx + Math.sin(ang) * r0, sy0 = rcy - Math.cos(ang) * r0, ex0 = rcx + Math.sin(ang) * r1, ey0 = rcy - Math.cos(ang) * r1;
      g.strokeStyle = col; g.fillStyle = col; g.lineWidth = lw; g.lineCap = 'round';
      var d = Math.atan2(ey0 - sy0, ex0 - sx0), hl = 4 * s + 2.4 * lw, pt = hl * 0.8;                // la pointe grandit avec le trait, qui s'arrête à sa base
      g.beginPath(); g.moveTo(sx0, sy0); g.lineTo(ex0 - pt * Math.cos(d), ey0 - pt * Math.sin(d)); g.stroke();
      g.beginPath(); g.moveTo(ex0, ey0); g.lineTo(ex0 - hl * Math.cos(d - 0.48), ey0 - hl * Math.sin(d - 0.48)); g.lineTo(ex0 - hl * Math.cos(d + 0.48), ey0 - hl * Math.sin(d + 0.48)); g.closePath(); g.fill();
    }
    arrow(twa, R - 2 * s, R * 0.42, COL.blue, 4.5 * s);             // vent réel : souffle du bord vers le centre
    if ((tel.aws || 0) > 0.5) arrow(tel.awa || 0, R - 2 * s, R * 0.56, 'rgba(255,255,255,0.9)', 2.5 * s);
    var at = Math.abs(twa) / DEG, allure = at < 35 ? 'Face au vent' : (at < 65 ? 'Près' : (at < 105 ? 'Travers' : (at < 150 ? 'Largue' : 'Vent arrière')));
    var angle = allure + ' · ' + Math.round(at) + '°', reel = 'réel ' + fr((tel.tws || 0) / KN, 0) + ' kn', app = 'apparent ' + fr((tel.aws || 0) / KN, 0);
    if (leger) {                                                    // (la couleur des mots est celle des flèches)
      this.grave(angle, rcx, rcy + R + 28 * s, 16, at < 35 ? '#ff9a9a' : '#fff', 'center', '700', 0.72);
      g.font = '700 ' + Math.round(12 * s) + 'px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
      var lr = g.measureText(reel).width, xr = rcx - (lr + 10 * s + g.measureText(app).width) / 2, yr = rcy + R + 46 * s;
      this.grave(reel, xr, yr, 12, '#a6dbff', 'left', '700', 0.80); this.grave(app, xr + lr + 10 * s, yr, 12, '#fff', 'left', '700', 0.80);
      return yr + 8 * s;
    }
    this.text(angle, rcx, rcy + R + 24 * s, 15, at < 35 ? COL.bad : COL.txt, 'center', '700');
    this.text((twa > 0 ? 'tribord amures' : 'bâbord amures'), rcx, rcy + R + 41 * s, 11.5, COL.dim, 'center', '500');
    g.fillStyle = COL.blue; g.fillRect(rcx - R, rcy + R + 53 * s, 10 * s, 3 * s);
    this.text(reel, rcx - R + 14 * s, rcy + R + 58 * s, 11.5, COL.txt, 'left', '600');
    g.fillStyle = '#fff'; g.fillRect(rcx + 4 * s, rcy + R + 53 * s, 10 * s, 3 * s);
    this.text(app, rcx + 18 * s, rcy + R + 58 * s, 11.5, COL.txt, 'left', '600');
    // terrain gagné au vent (ou perdu sous le vent) depuis le départ
    var upw = Math.round(G.stats.upwind || 0), uy = rcy + R + 82 * s, ucol = upw > 0 ? COL.good : (upw < 0 ? COL.warn : COL.dim);
    var uabs = Math.abs(upw), udist = uabs >= 1000 ? fr(uabs / 1000) + ' km' : uabs + ' m';
    var utxt = upw === 0 ? 'à la hauteur du départ' : udist + (upw > 0 ? ' gagnés au vent' : ' perdus sous le vent');
    g.font = '700 ' + Math.round(12.5 * s) + 'px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
    var uw = g.measureText(utxt).width, ux = rcx - uw / 2 + (upw !== 0 ? 9 * s : 0), ud = upw > 0 ? -1 : 1;
    if (upw !== 0) { g.fillStyle = ucol; g.beginPath(); g.moveTo(ux - 14 * s, uy - 4.5 * s + ud * 5 * s); g.lineTo(ux - 19 * s, uy - 4.5 * s - ud * 4 * s); g.lineTo(ux - 9 * s, uy - 4.5 * s - ud * 4 * s); g.closePath(); g.fill(); }
    this.text(utxt, ux, uy, 12.5, ucol, 'left', '700');
    return m + 2 * R + 108 * s;
  };

  // Tous les instruments, dans leurs panneaux : la vitesse, la hauteur sur le mât, les appuis, la vague, la wing, le compas, la carte
  FoilHUD.prototype.instruments = function (sim, G, dt) {
    var g = this.g, s = this.s, W = this.w, H = this.h, tel = sim.tel, m = 16 * s, i, flying = tel.flying, crashed = !!tel.crashed, swim = tel.posture === 'swim', kneel = tel.posture === 'kneel';
    // ---------- vitesse (haut gauche)
    var pw = 236 * s, ph = 118 * s;
    this.panel(m, m, pw, ph);
    this.text(fr(tel.speedKn || 0), m + 16 * s, m + 62 * s, 58, COL.txt, 'left', '700');
    var wNum = g.measureText(fr(tel.speedKn || 0)).width;
    this.text('nœuds', m + 22 * s + wNum, m + 62 * s, 17, COL.dim);
    this.text(fr((tel.speedKn || 0) * 1.852, 0) + ' km/h', m + 22 * s + wNum, m + 38 * s, 13, COL.dim, 'left', '500');
    var chip = crashed ? 'À L\'EAU' : (swim ? 'DANS L\'EAU' : (flying ? ((tel.flag || 0) > 0.9 ? 'EN VOL · UNE MAIN  ' + mmss(G.stats.surf || 0) : 'EN VOL  ' + mmss(G.stats.flight)) : (kneel ? 'À GENOUX' : 'DEBOUT · SUR L\'EAU')));
    var chipCol = (crashed || swim) ? COL.bad : (flying ? COL.good : (kneel ? COL.warn : COL.blue));
    this.rr(m + 14 * s, m + 76 * s, pw - 28 * s, 28 * s, 14 * s); g.fillStyle = 'rgba(255,255,255,0.08)'; g.fill();
    g.beginPath(); g.arc(m + 30 * s, m + 90 * s, 5 * s, 0, 7); g.fillStyle = chipCol; g.fill();
    this.text(chip, m + 44 * s, m + 95.5 * s, 14, COL.txt, 'left', '700');

    // statistiques de session
    // (sur un fond à leur mesure : sur l'eau claire, ces deux lignes se lisaient mal)
    var stTxt = 'Meilleur vol ' + mmss(G.stats.bestFlight) + '   ·   V max ' + fr(G.stats.vmax) + ' kn   ·   Virements ' + G.stats.tacks +
                (G.stats.jibes ? '   ·   Empannages ' + G.stats.jibes : '') +
                ((G.stats.bestSurf || 0) >= 1 ? '   ·   Meilleur surf ' + mmss(G.stats.bestSurf) : '');
    g.font = '500 ' + Math.round(12.5 * s) + 'px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
    var stW = g.measureText(stTxt).width;
    if (G.place) { g.font = '600 ' + Math.round(12.5 * s) + 'px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'; stW = Math.max(stW, g.measureText(G.place).width); }
    this.panel(m, m + ph + 6 * s, stW + 22 * s, (G.place ? 43 : 25) * s);
    this.text(stTxt, m + 11 * s, m + ph + 23 * s, 12.5, COL.dim, 'left', '500');
    if (G.place) this.text(G.place, m + 11 * s, m + ph + 41 * s, 12.5, COL.dim, 'left', '600');

    // ---------- hauteur de vol sur le mât (gauche)
    this.jauge(sim, m, m + ph + 54 * s, false);

    // ---------- appuis (bas gauche)
    var ax = m, aw = 330 * s, ah = 146 * s, ay = H - m - ah;
    this.panel(ax, ay, aw, ah);
    this.text(G.feet ? 'APPUIS · stick gauche' : 'APPUIS', ax + 14 * s, ay + 22 * s, 11.5, COL.dim, 'left', '700');
    // pied arrière ↔ pied avant
    var bx = ax + 62 * s, bw = aw - 124 * s, by = ay + 46 * s;
    this.text('pied AR', bx - 8 * s, by + 5 * s, 12, COL.dim, 'right', '600');
    this.text('pied AV', bx + bw + 8 * s, by + 5 * s, 12, COL.dim, 'left', '600');
    g.lineWidth = 8 * s; g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,0.16)';
    g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + bw, by); g.stroke();
    var ffp = clamp(tel.frontFoot === undefined ? 0.5 : tel.frontFoot, 0, 1), sat = ffp < 0.03 || ffp > 0.97;
    g.strokeStyle = sat ? COL.bad : COL.teal; g.beginPath(); g.moveTo(bx + bw * 0.5, by); g.lineTo(bx + bw * ffp, by); g.stroke();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(bx + bw * ffp, by, 7 * s, 0, 7); g.fill();
    // consigne du joueur
    var lc = bx + bw * clamp(0.5 + 0.5 * (G.ctl.lean || 0), 0, 1);
    g.fillStyle = COL.warn; g.beginPath(); g.moveTo(lc, by + 11 * s); g.lineTo(lc - 5 * s, by + 19 * s); g.lineTo(lc + 5 * s, by + 19 * s); g.closePath(); g.fill();
    this.text(Math.round(ffp * 100) + ' % avant', bx + bw / 2, by - 12 * s, 12, COL.txt, 'center', '600');
    // une pastille par commande de la manette : son nom, son effet, allumée selon l'appui
    // (jauge : la pastille se remplit de gauche à droite selon l'appui, pour une commande qui se dose ; sinon elle s'allume)
    var self = this, pastille = function (nom, x, y, w, p, jauge) {
      p = clamp(p || 0, 0, 1);
      self.rr(x, y, w, 16 * s, 5 * s);
      if (jauge) {
        // le texte est écrit deux fois : clair sur le fond, sombre sur la partie remplie (il reste lisible à tout appui)
        g.fillStyle = 'rgba(39,201,201,0.10)'; g.fill();
        self.text(nom, x + w / 2, y + 12 * s, 10.5, COL.txt, 'center', '800');
        if (p > 0.02) {
          g.save(); self.rr(x, y, w, 16 * s, 5 * s); g.clip(); g.beginPath(); g.rect(x, y, w * p, 16 * s); g.clip();
          g.fillStyle = '#27c9c9'; g.fillRect(x, y, w * p, 16 * s);
          self.text(nom, x + w / 2, y + 12 * s, 10.5, '#062431', 'center', '800');
          g.restore();
        }
        self.rr(x, y, w, 16 * s, 5 * s);
        g.strokeStyle = 'rgba(255,255,255,' + (p > 0.05 ? '0.85' : '0.35') + ')'; g.lineWidth = 1 * s; g.stroke();
        return;
      }
      g.fillStyle = 'rgba(39,201,201,' + (0.08 + 0.88 * p).toFixed(2) + ')'; g.fill();
      g.strokeStyle = 'rgba(255,255,255,' + (p > 0.05 ? '0.85' : '0.35') + ')'; g.lineWidth = 1 * s; g.stroke();
      self.text(nom, x + w / 2, y + 12 * s, 10.5, p > 0.5 ? '#062431' : COL.txt, 'center', '800');
    };
    // manette : sous chaque pied, sa commande : le stick gauche vers le bas, le pied arrière ; vers le haut, le pied avant
    if (G.feet) {
      pastille('stick ↓', ax + 8 * s, by + 11 * s, 48 * s, G.feet.pb);
      pastille('stick ↑', bx + bw + 6 * s, by + 11 * s, 48 * s, G.feet.pf);
    }
    // gîte : coupe de la planche vue de l'arrière
    var cx0 = ax + 80 * s, cy0 = ay + 98 * s, roll = tel.roll || 0;
    g.save(); g.translate(cx0, cy0);
    g.strokeStyle = COL.water; g.lineWidth = 2 * s; g.beginPath(); g.moveTo(-52 * s, 12 * s); g.lineTo(52 * s, 12 * s); g.stroke();
    g.rotate(roll);
    g.fillStyle = '#f2f2ee'; this.rr(-30 * s, -5 * s, 60 * s, 8 * s, 4 * s); g.fill();
    g.fillStyle = '#20242b'; g.fillRect(-1.5 * s, 3 * s, 3 * s, 20 * s); g.fillRect(-18 * s, 22 * s, 36 * s, 3 * s);
    // corps du rider (inclinaison)
    var lean = clamp((tel.cz || 0) * 1.6, -1, 1);
    g.strokeStyle = COL.warn; g.lineWidth = 4 * s; g.lineCap = 'round';
    g.beginPath(); g.moveTo(0, -6 * s); g.lineTo(lean * 22 * s, -34 * s); g.stroke();
    g.fillStyle = COL.warn; g.beginPath(); g.arc(lean * 24 * s, -39 * s, 5 * s, 0, 7); g.fill();
    g.restore();
    // carre demandée par le joueur (au clavier, en vol, elle reste où on l'a mise)
    var rc = clamp(G.ctl.roll || 0, -1, 1);
    g.strokeStyle = 'rgba(255,255,255,0.16)'; g.lineWidth = 3 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx0 - 44 * s, cy0 + 34 * s); g.lineTo(cx0 + 44 * s, cy0 + 34 * s); g.stroke();
    g.fillStyle = COL.warn; g.beginPath(); g.moveTo(cx0 + rc * 44 * s, cy0 + 29 * s); g.lineTo(cx0 + rc * 44 * s - 5 * s, cy0 + 38 * s); g.lineTo(cx0 + rc * 44 * s + 5 * s, cy0 + 38 * s); g.closePath(); g.fill();
    var windward = (roll * (tel.sigma || 1)) < 0;
    this.text('gîte ' + Math.round(Math.abs(roll) / DEG) + '°' + (Math.abs(roll) > 3 * DEG ? (windward ? ' au vent' : ' sous le vent') : ''), ax + 150 * s, ay + 92 * s, 13, COL.txt, 'left', '600');
    this.text((tel.heelside ? 'heelside (talons au vent)' : 'toeside (orteils au vent)'), ax + 150 * s, ay + 110 * s, 12, tel.heelside ? COL.dim : COL.warn, 'left', '600');
    if ((tel.unstable || 0) > 0.3 && !flying) {
      if (Math.sin(sim.t * 9) > -0.3) this.text('ÉQUILIBRE PRÉCAIRE', ax + 150 * s, ay + 126 * s, 12, COL.bad, 'left', '800');
    } else if (kneel) this.text(tel.knT === 0 ? 'tu te lèves…' : 'à genoux : planche stable', ax + 150 * s, ay + 126 * s, 12, COL.warn, 'left', '700');
    else if (tel.feetT > 0) this.text('changement de pieds…', ax + 150 * s, ay + 126 * s, 12, COL.warn, 'left', '700');
    else this.text((tel.stance > 0 ? 'regular' : 'goofy') + ' · tangage ' + fr((tel.pitch || 0) / DEG) + '°', ax + 150 * s, ay + 126 * s, 11.5, COL.dim, 'left', '500');

    // ---------- la vague (à gauche, au-dessus des appuis), quand la mer en a
    if (G.houle) this.vague(sim, ax, ay - 126 * s, aw, 118 * s);

    // ---------- wing (bas droite)
    // (à la manette, une ligne de plus : les deux mains)
    // (uneMain : la wing est tenue d'une main, en drapeau)
    var dm = G.mains ? 26 * s : 0, ww = 330 * s, wh = 132 * s + dm, wx = W - m - ww, wy2 = H - m - wh;
    var uneMain = (tel.flag || 0) > 0.5;
    this.panel(wx, wy2, ww, wh);
    this.text('WING', wx + 14 * s, wy2 + 22 * s, 11.5, COL.dim, 'left', '700');
    if (uneMain) this.text('dans une main · elle suit le vent', wx + ww - 14 * s, wy2 + 22 * s, 12, COL.teal, 'right', '700');
    else this.text((tel.sigma > 0 ? 'à tribord' : 'à bâbord') + (tel.flipT > 0 ? ' · changement de mains…' : ''), wx + ww - 14 * s, wy2 + 22 * s, 12, tel.flipT > 0 ? COL.warn : COL.dim, 'right', '600');
    // manette : les deux mains, posées comme sur la manette (LT à gauche, RT à droite), chacune avec son rôle du moment ;
    // la pastille se remplit selon la force de la main
    if (G.mains) {
      var mw = (ww - 38 * s) / 2, mgAr = !G.mains.droiteArriere;
      if (uneMain) {                                         // d'une main : tirer la main arrière reprend la wing
        pastille('LT' + (mgAr ? ' · tirer : la reprendre' : ' · main avant'), wx + 14 * s, wy2 + 32 * s, mw, mgAr ? G.mains.par : 0, true);
        pastille('RT' + (mgAr ? ' · main avant' : ' · tirer : la reprendre'), wx + 24 * s + mw, wy2 + 32 * s, mw, mgAr ? 0 : G.mains.par, true);
      } else {
        pastille('LT · main ' + (mgAr ? 'arrière : tire' : 'avant : ouvre'), wx + 14 * s, wy2 + 32 * s, mw, mgAr ? G.mains.par : G.mains.pav, true);
        pastille('RT · main ' + (mgAr ? 'avant : ouvre' : 'arrière : tire'), wx + 24 * s + mw, wy2 + 32 * s, mw, mgAr ? G.mains.pav : G.mains.par, true);
      }
    }
    // bordé : de combien la wing est fermée sur le vent (c'est la main arrière qui la ferme)
    var mainsW = !!G.mains;
    var sx = wx + 70 * s, sw = ww - 94 * s, sy = wy2 + 48 * s + dm;
    this.text(uneMain ? 'ouverte' : (mainsW ? 'fermée' : 'bordé'), sx - 8 * s, sy + 5 * s, 12, COL.dim, 'right', '600');
    g.lineWidth = 10 * s; g.lineCap = 'butt';
    g.strokeStyle = 'rgba(255,255,255,0.14)'; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + sw, sy); g.stroke();
    g.strokeStyle = 'rgba(79,214,138,0.35)'; g.beginPath(); g.moveTo(sx + sw * 0.55, sy); g.lineTo(sx + sw * 0.86, sy); g.stroke();
    g.strokeStyle = 'rgba(255,93,93,0.45)'; g.beginPath(); g.moveTo(sx + sw * 0.90, sy); g.lineTo(sx + sw, sy); g.stroke();
    var sh = clamp(tel.sheet || 0, 0, 1);
    g.strokeStyle = (tel.wingStall > 0.4) ? COL.bad : '#ffffff'; g.lineWidth = 5 * s;
    g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + sw * sh, sy); g.stroke();
    var cmd = uneMain ? 0 : clamp(G.ctl.sheet || 0, 0, 1);
    g.fillStyle = COL.warn; g.beginPath(); g.moveTo(sx + sw * cmd, sy + 8 * s); g.lineTo(sx + sw * cmd - 5 * s, sy + 16 * s); g.lineTo(sx + sw * cmd + 5 * s, sy + 16 * s); g.closePath(); g.fill();
    if (tel.wingStall > 0.4 && sh > 0.5 && !mainsW) this.text('sur-bordé', sx + sw, sy - 9 * s, 11, COL.bad, 'right', '800');
    // traction, rapportée à ce que tiennent les bras. Au-delà, la main arrière cède et la wing s'ouvre d'elle-même :
    // à la manette, c'est la façon normale de naviguer (la main arrière à fond, les bras donnent ce qu'ils peuvent) ; la
    // barre ne vire au rouge que si la wing a dû s'ouvrir de plus de moitié.
    var ty = wy2 + 82 * s + dm, frc = clamp((tel.wingForce || 0) / (tel.Fhold || 380), 0, 1.05), trop = mainsW ? (tel.sheetCap || 1) < 0.42 : !!tel.overpower;
    this.text('traction', sx - 8 * s, ty + 5 * s, 12, COL.dim, 'right', '600');
    g.lineWidth = 10 * s; g.strokeStyle = 'rgba(255,255,255,0.14)'; g.beginPath(); g.moveTo(sx, ty); g.lineTo(sx + sw, ty); g.stroke();
    g.strokeStyle = trop ? COL.bad : (frc > 0.8 ? COL.warn : COL.teal); g.beginPath(); g.moveTo(sx, ty); g.lineTo(sx + sw * Math.min(frc, 1), ty); g.stroke();
    this.text(Math.round((tel.wingForce || 0) / 9.81) + ' kg' + (mainsW && tel.overpower ? ' · tes bras donnent tout' : ''), sx + sw, ty - 9 * s, 11, trop ? COL.bad : COL.dim, 'right', '700');
    // position de la wing : élévation et avant/arrière
    var ex = wx + 34 * s, ey = wy2 + 116 * s + dm;
    g.strokeStyle = COL.line; g.lineWidth = 2 * s; g.beginPath(); g.arc(ex, ey, 20 * s, Math.PI, 1.5 * Math.PI); g.stroke();
    var ea = tel.eps || 0.78; g.fillStyle = '#fff'; g.beginPath(); g.arc(ex - 20 * s * Math.cos(ea), ey - 20 * s * Math.sin(ea), 4.5 * s, 0, 7); g.fill();
    this.text('hauteur ' + Math.round(ea / DEG) + '°', ex + 12 * s, ey + 2 * s, 11.5, COL.dim, 'left', '600');
    var fx = wx + 200 * s, fa = clamp((tel.fa || 0) / 0.55, -1, 1);
    g.strokeStyle = COL.line; g.beginPath(); g.moveTo(fx, ey - 4 * s); g.lineTo(fx + 84 * s, ey - 4 * s); g.stroke();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(fx + 42 * s + fa * 42 * s, ey - 4 * s, 4.5 * s, 0, 7); g.fill();
    this.text('queue', fx - 6 * s, ey, 10.5, COL.dim, 'right', '600'); this.text('nez', fx + 90 * s, ey, 10.5, COL.dim, 'left', '600');

    // ---------- compas (haut droite), et la carte dessous, jusqu'à la wing
    this.carte(sim, G, dt, this.rose(sim, G, false), wy2);

  };

  // ---------- la vue par les yeux du rider, écran allégé : presque rien, comme écrit sur ses lunettes ----------
  // En bas, au milieu : un ruban du cap (ce que l'on regarde est au centre ; le vent, d'où il vient ; la route, quand on regarde ailleurs),
  // la vitesse, l'état. À gauche, la hauteur du foil, et la vague quand on la surfe. Le compas et la carte gardent leur coin (la carte, si le joueur l'affiche).
  FoilHUD.prototype.grave = function (t, x, y, taille, col, al, poids, lisere) {      // un texte sans panneau : un liseré sombre le détache de l'eau claire
    var g = this.g, s = this.s; g.font = (poids || '600') + ' ' + Math.round(taille * s) + 'px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'; g.textAlign = al || 'left'; g.lineJoin = 'round';
    g.strokeStyle = 'rgba(2,20,34,' + (lisere || 0.50) + ')'; g.lineWidth = Math.max(2, 3.4 * s); g.strokeText(t, x, y); g.fillStyle = col || '#fff'; g.fillText(t, x, y);
  };
  FoilHUD.prototype.visiere = function (sim, G, dt) {
    var g = this.g, s = this.s, W = this.w, H = this.h, t = sim.tel, m = 16 * s, vue = (G.carte && G.carte.vue) || { cap: t.heading || 0 }, cap = vue.cap, L = 168 * s, ouv = 62 * DEG, cx = W / 2, i, a, x, k, al, self = this;
    // (fenêtre étroite, un téléphone debout : la carte et la vague prennent toute la largeur du bas ; le ruban et la vitesse passent au-dessus)
    var aide = G.showHelp && W - 2 * (m + 340 * s) > 0 ? 224 * s : (W < 2 * (m + 212 * s) + 2 * (L + 60 * s) ? 178 * s : 0), y = H - m - 86 * s - aide, nom = { 0: 'N', 45: 'NE', 90: 'E', 135: 'SE', 180: 'S', 225: 'SO', 270: 'O', 315: 'NO' };
    function ec(b) { return Math.atan2(Math.sin(b - cap), Math.cos(b - cap)); }
    if (!t.crashed) {
      // le ruban
      g.lineCap = 'butt';
      for (i = 0; i < 24; i++) {
        a = ec(i * 15 * DEG); if (Math.abs(a) > ouv) continue; x = cx + a / ouv * L; al = 1 - Math.pow(Math.abs(a) / ouv, 3); g.globalAlpha = al;
        k = nom[i * 15]; if (k) this.grave(k, x, y + 5 * s, k.length > 1 ? 10.5 : 13, k === 'N' ? '#ffd98a' : '#fff', 'center', '700');
        else { g.beginPath(); g.moveTo(x, y - 5 * s); g.lineTo(x, y + 4 * s); g.strokeStyle = 'rgba(2,20,34,0.45)'; g.lineWidth = 3.4 * s; g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 1.4 * s; g.stroke(); }
      }
      g.globalAlpha = 1;
      var repere = function (b, col, mot, haut) {                                              // un repère au-dessus du ruban ; hors du ruban, une flèche au bout
        var e = ec(b), q = Math.abs(e) > ouv ? (e > 0 ? 1 : -1) : 0, X = cx + (q ? q * (L + 13 * s) : e / ouv * L), Y = y - 15 * s;
        g.beginPath(); if (q) { g.moveTo(X + q * 7 * s, y); g.lineTo(X, y - 6 * s); g.lineTo(X, y + 6 * s); } else { g.moveTo(X, Y + 6 * s); g.lineTo(X - 5.5 * s, Y - 4 * s); g.lineTo(X + 5.5 * s, Y - 4 * s); }
        g.closePath(); g.strokeStyle = 'rgba(2,20,34,0.5)'; g.lineWidth = 3 * s; g.stroke(); g.fillStyle = col; g.fill();
        if (mot) self.grave(mot, X + (q ? q * 11 * s : 0), q ? y + 4 * s : Y - 8 * s, 11, col, q ? (q > 0 ? 'left' : 'right') : 'center', '700'); void haut;
      };
      repere(sim.env.windDir, COL.blue, 'vent');
      if (Math.abs(ec(t.heading || 0)) > 0.30) repere(t.heading || 0, '#ffffff', 'ta route');
      // la vitesse, la hauteur, l'état
      var kn = fr(t.speedKn || 0), nage = t.posture === 'swim', etat = nage ? 'dans l\'eau' : (t.flying ? ((t.flag || 0) > 0.9 ? 'une main  ' + mmss(G.stats.surf || 0) : 'en vol  ' + mmss(G.stats.flight)) : (t.posture === 'kneel' ? 'à genoux' : 'sur l\'eau')), y2 = y + 40 * s;
      this.grave(kn, cx - 4 * s, y2, 32, '#fff', 'right', '700'); this.grave('nœuds', cx + 2 * s, y2, 13, '#dff1fb', 'left', '700');
      this.grave(etat, cx + 62 * s, y2, 13, t.flying ? COL.good : (nage ? COL.bad : '#dff1fb'), 'left', '700');
      if (t.breach > 0 && t.flying) this.grave('FOIL EN SURFACE', cx, y - 36 * s, 13, COL.bad, 'center', '800'); else if (t.stall > 0.4 && t.flying) this.grave('DÉCROCHAGE', cx, y - 36 * s, 13, COL.warn, 'center', '800');
    }
    // à gauche, à mi-hauteur, la jauge du foil : elle s'efface dans l'eau
    this.jaugeA = clamp((this.jaugeA || 0) + (t.crashed || t.posture === 'swim' ? -dt : dt) * 4, 0, 1);
    if (this.jaugeA > 0) { g.save(); g.globalAlpha = this.jaugeA; this.jauge(sim, m, H * 0.47 - JAUGE.h / 2 * s, true); g.restore(); }
    if (G.houle && t.flying && ((t.flag || 0) > 0.5 || Math.abs(t.wavePush || 0) > 90)) { this.s = s * 0.86; this.vague(sim, m, H - m - 118 * this.s, 330 * this.s, 118 * this.s); this.s = s; }
    this.carte(sim, G, dt, Math.max(this.rose(sim, G, true), H - m - 220 * s), H - m + 6 * s);
  };

  FoilHUD.prototype.draw = function (sim, G, dt) {
    this.resize();
    var g = this.g, s = this.s, W = this.w, H = this.h, tel = sim.tel, geo = sim.geo, m = 16 * s, i;
    g.clearRect(0, 0, W, H);
    this.zoneAide = null;                                  // le bouton de l'aide des commandes, en pixels de la page (pour le clic)
    if (G.state === 'menu') return;
    var flying = tel.flying, crashed = !!tel.crashed;

    var swim = tel.posture === 'swim', visiere = this.allege = G.yeux === 'leger';
    if (visiere) this.visiere(sim, G, dt); else this.instruments(sim, G, dt);

    // ---------- coach (haut centre)
    if (this.coachText !== this.coachShown) { this.coachA -= dt * 5; if (this.coachA <= 0) { this.coachShown = this.coachText; this.coachA = 0; } }
    else if (this.coachShown) this.coachA = Math.min(1, this.coachA + dt * 4);
    var coachBas = 0;                                    // bas de la bulle du conseil : les messages se placent dessous
    if (this.coachShown && this.coachA > 0.01 && !crashed && G.state === 'play') {      // pas de conseil derrière un menu
      g.globalAlpha = this.coachA;
      g.font = '600 ' + Math.round(17 * s) + 'px system-ui, sans-serif';
      // Le conseil tient entre l'instrument de vitesse et la rose des vents : trop long pour une ligne, il passe sur
      // deux ou trois, coupées entre deux mots, de longueurs voisines.
      var cMax = Math.max(260 * s, W - 2 * (m + 262 * s)), cTxt = this.coachShown, cW = g.measureText(cTxt).width, cL = [cTxt];
      if (cW > cMax) {
        var nL = Math.min(3, Math.ceil(cW / cMax)), mots = cTxt.split(' '), cible = cW / nL + 12 * s, cur = '';
        cL = [];
        for (i = 0; i < mots.length; i++) {
          var essai = cur ? cur + ' ' + mots[i] : mots[i];
          if (cur && cL.length < nL - 1 && g.measureText(essai).width > cible) { cL.push(cur); cur = mots[i]; } else cur = essai;
        }
        cL.push(cur);
      }
      var tw = 0; for (i = 0; i < cL.length; i++) tw = Math.max(tw, g.measureText(cL[i]).width);
      tw += 44 * s;
      // G.coachTop (pixels CSS) : le conseil se place sous le bandeau d'une épreuve
      var cxp = W / 2 - tw / 2, cyp = G.coachTop ? G.coachTop * W / (this.c.clientWidth || W) : m + 6 * s, cH = (16 + 24 * cL.length) * s;
      coachBas = cyp + cH;
      this.rr(cxp, cyp, tw, cH, Math.min(20 * s, cH / 2)); g.fillStyle = 'rgba(4,24,40,0.80)'; g.fill();
      g.strokeStyle = 'rgba(255,193,77,0.55)'; g.lineWidth = 1.5 * s; g.stroke();
      for (i = 0; i < cL.length; i++) this.text(cL[i], W / 2, cyp + (26 + 24 * i) * s, 17, '#ffe7b0', 'center', '600');
      g.globalAlpha = 1;
    }

    // ---------- messages
    // (plus petits et plus haut qu'avant, pour dégager le rider ; jamais sur la bulle du conseil)
    var ty0 = Math.max(H * 0.22, coachBas + 38 * s);
    for (i = this.toasts.length - 1; i >= 0; i--) {
      var t = this.toasts[i]; t.t += dt;
      if (t.t > t.dur) { this.toasts.splice(i, 1); continue; }
    }
    for (i = 0; i < this.toasts.length; i++) {
      var to = this.toasts[i], al = Math.min(1, to.t * 6) * Math.min(1, (to.dur - to.t) * 2.5);
      g.globalAlpha = al;
      var col = to.kind === 'good' ? COL.good : (to.kind === 'bad' ? COL.bad : (to.kind === 'warn' ? COL.warn : '#ffffff'));
      g.font = '800 ' + Math.round(22 * s) + 'px system-ui, sans-serif';
      var tw2 = g.measureText(to.text).width + 42 * s;
      this.rr(W / 2 - tw2 / 2, ty0 + i * 45 * s - 26 * s, tw2, 38 * s, 13 * s); g.fillStyle = 'rgba(4,24,40,0.80)'; g.fill();
      this.text(to.text, W / 2, ty0 + i * 45 * s, 22, col, 'center', '800');
      g.globalAlpha = 1;
    }

    // ---------- chute
    if (crashed && visiere) this.grave(G.crashText || '', W / 2, H - m - 46 * s, 18, '#ffffff', 'center', '700');
    else if (crashed) {
      this.text('À l\'eau !', W / 2, H * 0.44, 54, '#fff', 'center', '800');
      this.text(G.crashText || '', W / 2, H * 0.44 + 34 * s, 20, '#ffd9d9', 'center', '600');
      this.text(G.fullStart ? 'Tu refais surface…' : 'Retour sur la planche…', W / 2, H * 0.44 + 62 * s, 15, COL.dim, 'center', '500');
    } else if (swim && G.state === 'play') {
      var up = (tel.mountT || 0) > 0, asked = !!tel.wantMount, key = G.device === 'gamepad' ? 'A' : 'Entrée';
      var yN = visiere ? H * 0.70 : H * 0.44; if (visiere) { if (up || asked) this.grave(up ? 'Tu remontes sur la planche…' : 'Tu récupères ta wing…', W / 2, yN + 30 * s, 20, '#fff', 'center', '700'); }
      else this.text(up ? 'Tu remontes sur la planche…' : (asked ? 'Tu récupères ta wing…' : 'Dans l\'eau'), W / 2, yN, (up || asked) ? 30 : 44, '#fff', 'center', '800');
      if (!up && !asked) {
        g.font = '700 ' + Math.round(19 * s) + 'px system-ui, sans-serif';
        var pt = key + ' : remonter sur la planche', pw2 = g.measureText(pt).width + 44 * s;
        this.rr(W / 2 - pw2 / 2, yN + 16 * s, pw2, 40 * s, 20 * s); g.fillStyle = 'rgba(8,20,32,0.72)'; g.fill();
        g.strokeStyle = 'rgba(255,193,77,0.75)'; g.lineWidth = 1.5 * s; g.stroke();
        this.text(pt, W / 2, yN + 42 * s, 19, '#ffe7b0', 'center', '700');
      }
    }

    // ---------- aide des commandes (bas centre)
    var aideVue = false;
    if (G.showHelp) {
      var pad = G.device === 'gamepad';
      // à la manette, les lignes nomment la gâchette de la main arrière et celle de la main avant, en ce moment
      var Ma = G.mains || { ar: 'RT', av: 'LT' };
      var lines = pad ? [
        ['A', 'remonter sur la planche · se lever · se remettre à genoux'],
        ['Stick gauche ↑ ↓', 'poids vers l\'avant : descendre · vers l\'arrière : monter · relâché : à plat'],
        ['Stick gauche ← →', G.rollPersist ? 'tourner : carre du côté du vent pour tenir ton cap' : 'tourner (carre à gauche / à droite)'],
        [Ma.ar + ' · ' + Ma.av, 'main arrière : la wing tire, selon l\'appui · main avant : elle se vide'],
        ['LT + RT', 'les deux mains à fond : mi-puissance · aucune : tu la tiens à peine'],
        ['LB ou RB', 'fléchir les jambes · tout serrer, tout relâcher, en rythme : pomper'],
        ['Clic stick gauche', 'la wing dans une main, pour surfer · encore : la reprendre'],
        G.yeux ? ['Stick droit', 'tourner la tête · lâché : tu regardes où tu vas'] : ['Stick droit', 'la caméra, autour de toi · lâché : elle revient derrière toi'],
        G.noReset ? ['X · Y · Back', 'changer de mains · changer de pieds · la carte'] : ['X · Y · B · Back', 'changer de mains · de pieds · repartir · la carte'],
        ['Croix → · Start', 'changer de vue · ' + (G.epreuve ? 'pause' : 'pause et réglages')]
      ] : [
        ['Entrée', 'remonter sur la planche · se lever · se remettre à genoux'],
        ['W / S', G.persist ? 'pied avant / arrière (réglage mémorisé, Z = recentrer)' : 'pied avant / pied arrière'],
        ['A / D', G.rollPersist ? 'carre gauche / droite (en vol, elle reste où tu la mets)' : 'carre à gauche / à droite'],
        ['E / Q · X', 'border / choquer la wing · tout lâcher'],
        ['Espace · Maj', 'pomper la wing · fléchir les jambes (relâcher = pousser)'],
        ['Flèches', '↑ ↓ wing vers le nez / la queue · ← → plus basse / plus haute'],
        ['U', 'la wing dans une main, pour surfer · encore, ou E : la reprendre'],
        G.noReset ? ['F · G', 'changer de mains · changer de pieds'] : ['F · G · R', 'changer de mains · changer de pieds · repartir'],
        ['Souris · C', 'glisser : regarder autour de toi · changer de vue'],
        ['T · Échap', 'la carte · ' + (G.epreuve ? 'pause' : 'pause et réglages')]
      ];
      // Le bouton qui masque l'aide : un onglet posé sur le coin droit du panneau (il ne le grandit pas). Il porte la
      // commande qui fait la même chose (la croix ← ou la touche H) et se clique.
      // zoneAide donne sa place à la page, pour le clic.
      var toucheAide = pad ? 'Croix ←' : 'H', kpx = (this.c.clientWidth || W) / W;
      var lh = 18 * s, hw2 = Math.min(560 * s, W - 2 * (m + 340 * s)), hh2 = lines.length * lh + 20 * s, hx = W / 2 - hw2 / 2, hy = H - m - hh2;
      // fenêtre trop étroite pour le loger entre les instruments du bas : le panneau passe au-dessus d'eux, sur la largeur
      if (hw2 <= 380 * s) { hw2 = Math.min(560 * s, W - 2 * m); hx = W / 2 - hw2 / 2; hy = H - m - 164 * s - hh2; }
      if (hw2 > 380 * s) {
        aideVue = true;
        var tb = '✕  masquer  ·  ' + toucheAide;
        g.font = '700 ' + Math.round(11.5 * s) + 'px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
        var bwA = g.measureText(tb).width + 22 * s, bhA = 22 * s, bxA = hx + hw2 - bwA, byA = hy - bhA - 4 * s;
        this.rr(bxA, byA, bwA, bhA, 11 * s); g.fillStyle = COL.panel; g.fill();
        g.strokeStyle = 'rgba(255,231,176,0.55)'; g.lineWidth = 1.2 * s; g.stroke();
        this.text(tb, bxA + bwA / 2, byA + 15.2 * s, 11.5, '#ffe7b0', 'center', '700');
        this.zoneAide = { x: (bxA - 4 * s) * kpx, y: (byA - 4 * s) * kpx, w: (bwA + 8 * s) * kpx, h: (bhA + 8 * s) * kpx };
        this.panel(hx, hy, hw2, hh2);
        for (i = 0; i < lines.length; i++) {
          this.text(lines[i][0], hx + 118 * s, hy + 22 * s + i * lh, 11.5, '#ffe7b0', 'right', '700');
          this.text(lines[i][1], hx + 128 * s, hy + 22 * s + i * lh, 11.5, COL.txt, 'left', '500');
        }
      }
    }
    if (!aideVue) {
      // aide masquée, ou fenêtre vraiment trop petite : une pastille discrète la rappelle (même commande, ou un clic)
      var ta = (G.device === 'gamepad' ? 'Manette' : 'Clavier') + ' · ' + G.assistLabel + ' · ' + (G.device === 'gamepad' ? 'Croix ←' : 'H') + ' : commandes';
      g.font = '600 ' + Math.round(12 * s) + 'px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
      var twA = g.measureText(ta).width + 24 * s, txA = W / 2 - twA / 2, tyA = H - m - 20 * s, kpx2 = (this.c.clientWidth || W) / W;
      this.rappelT = visiere ? (this.rappelT || 0) + dt : 0; g.globalAlpha = visiere ? clamp(1 - (this.rappelT - 9) / 1.5, 0, 1) : 1;      // (écran allégé : elle s'efface après quelques secondes)
      this.rr(txA, tyA, twA, 22 * s, 11 * s); g.fillStyle = 'rgba(4,24,40,0.55)'; g.fill();
      this.text(ta, W / 2, tyA + 15.5 * s, 12, COL.dim, 'center', '600'); g.globalAlpha = 1;
      this.zoneAide = { x: (txA - 4 * s) * kpx2, y: (tyA - 4 * s) * kpx2, w: (twA + 8 * s) * kpx2, h: 30 * s * kpx2 };
    }
    void geo;
  };

  root.FoilHUD = FoilHUD;
})(typeof self !== 'undefined' ? self : this);
