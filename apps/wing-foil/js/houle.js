/*
 * FoilHoule — la houle qui arrive sur un fond : elle ralentit, se raccourcit, se dresse, tourne vers la plage, et casse.
 * ------------------------------------------------------------------
 * Aucune dépendance ; tourne dans le navigateur (window.FoilHoule) et sous Node. Voir PHYSIQUE.md, section 3.
 *
 * En eau profonde, une houle de période T court à g·T/2π et garde sa forme. Dès que la profondeur h descend sous la moitié de sa
 * longueur, elle sent le fond : sa période ne change pas, mais elle ralentit (jusqu'à √(g·h)), donc ses crêtes se rapprochent,
 * sa face se raidit et penche vers l'avant. C'est là, avant même qu'elle casse, qu'un foil la surfe le plus facilement.
 *
 * Champ : tout cela calculé une fois pour un lieu et une houle, sur une grille de 24 m :
 *   psi  retard de phase dû au fond : la phase de l'onde vaut k0·(x, z) − ω·t + φ + psi(x, z) (l'équation |∇(k0·x + psi)| = k(h),
 *        résolue de proche en proche depuis le large : les crêtes tournent d'elles-mêmes vers la plage) ;
 *   A    hauteur de la houle, rapportée à celle du large (elle suit le flux d'énergie ; elle casse quand sa hauteur atteint 0,78 h,
 *        puis perd son énergie jusqu'à 0,40 h : derrière un récif, il n'en reste presque rien) ;
 *   bc, bs   sa forme : harmoniques liées, de rapport b et de déphasage Φ (bc = b·cos Φ, bs = b·sin Φ).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.FoilHoule = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var G = 9.81, N = 256, PAS = 24, X0 = -3060, CASSE = 0.78, STABLE = 0.40, K_CASSE = 0.15;

  // Nombre d'onde à la profondeur h : ω² = g·k·th(k·h), par la formule de Fenton et McKee (1990), exacte à 1,7 % près au pire,
  // puis un pas de Newton (l'erreur tombe sous un millième)
  function nombreOnde(om, h) {
    var a = om * om / G, k, t, kh;
    if (!(h > 0.02)) h = 0.02;
    if (a * h > 12) return a;
    k = a / Math.pow(Math.tanh(Math.pow(om * Math.sqrt(h / G), 1.5)), 2 / 3);
    kh = k * h; t = Math.tanh(kh);
    return k - (k * t - a) / (t + kh * (1 - t * t));
  }
  // vitesse de groupe (celle de l'énergie)
  function vitesseGroupe(om, k, h) { var x = 2 * k * h; return 0.5 * om / k * (1 + (x > 40 ? 0 : x / sinh(x))); }
  function sinh(x) { var e = Math.exp(x); return (e - 1 / e) / 2; }

  // Forme de la vague : η = a·[cos θ + b·cos(2θ + Φ) + b²·cos(3θ + 2Φ)]. Φ = 0 : crêtes pointues, creux plats (Stokes : b = k·a/2 en eau
  // profonde) ; Φ = −90° : la face avant se raidit, comme une vague près de casser. Près du bord, b et Φ suivent le nombre d'Ursell
  // (Ruessink, Ramaekers et van Rijn, 2012, d'après 30 000 mesures sur des plages). Résultat dans F.b, F.phi.
  var F = { b: 0, phi: 0 };
  function forme(a, k, h) {
    var kh = k * h, Ur = 0.75 * a * k / (kh * kh * kh), B, br, bs = 0.5 * k * a;
    B = 0.857 / (1 + Math.exp((-0.471 - Math.log(Math.max(Ur, 1e-9)) / Math.LN10) / 0.297));
    br = Math.SQRT2 * B / Math.sqrt(2 * B * B + 9);
    F.b = Math.min(0.37, Math.sqrt(br * br + bs * bs));
    F.phi = Math.PI / 2 * (Math.tanh(0.815 / Math.pow(Math.max(Ur, 1e-9), 0.672)) - 1);
    return F;
  }
  // demi-hauteur (de creux à crête) de cette forme pour a = 1 : on divise par elle pour que la vague ait la hauteur voulue
  function demiHauteur(b, phi) {
    var i, t, y, hi = -9, lo = 9;
    for (i = 0; i < 48; i++) { t = i * Math.PI / 24; y = Math.cos(t) + b * Math.cos(2 * t + phi) + b * b * Math.cos(3 * t + 2 * phi); if (y > hi) hi = y; if (y < lo) lo = y; }
    return 0.5 * (hi - lo);
  }
  // table de cette demi-hauteur : b de 0 à 0,37 (rangs 0 à 20), Φ de −90° à 0 (rangs 0 à 12)
  var DH = null;
  function normer(b, phi) {
    var i, j, u, v, a, c;
    if (!DH) { DH = new Float32Array(21 * 13); for (i = 0; i < 21; i++) for (j = 0; j < 13; j++) DH[i * 13 + j] = demiHauteur(i * 0.0185, (j - 12) * Math.PI / 24); }
    u = Math.min(19.999, b / 0.0185); v = Math.min(11.999, Math.max(0, 12 + phi * 24 / Math.PI)); i = u | 0; j = v | 0; u -= i; v -= j; a = i * 13 + j; c = a + 13;
    return (DH[a] * (1 - v) + DH[a + 1] * v) * (1 - u) + (DH[c] * (1 - v) + DH[c + 1] * v) * u;
  }

  // T : le terrain (prof(x, z), houle(x, z)) ; dir : où va la houle (radians, 0 = nord) ; om : pulsation de l'onde principale ;
  // a0 : son amplitude au large (m) ; aS : amplitude totale au large (elle décide du déferlement) ; ouvert : la houle vient de la mer et
  // porte jusqu'ici (sinon c'est une mer du vent, née sur place : sa force est celle de la carte T.houle, limitée par le fond)
  function Champ(T, dir, om, a0, aS, ouvert) {
    var n = N, nn = n * n, i, j, q, k, h = new Float32Array(nn), kk = new Float32Array(nn), sx = Math.sin(dir), sz = -Math.cos(dir), k0 = om * om / G, INF = 1e12;
    this.n = n; this.pas = PAS; this.x0 = X0; this.k0 = k0; this.sx = sx; this.sz = sz; this.om = om; this.a0 = a0; this.dir = dir;
    // profondeur, moyennée sur la maille et ses voisines (une vague ne sent pas un rocher isolé)
    var hb = new Float32Array(nn);
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) hb[i * n + j] = T.prof(X0 + j * PAS, X0 + i * PAS);
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) {
      var i0 = i > 0 ? i - 1 : 0, i1 = i < n - 1 ? i + 1 : i, j0 = j > 0 ? j - 1 : 0, j1 = j < n - 1 ? j + 1 : j; q = i * n + j;
      h[q] = 0.25 * hb[q] + 0.125 * (hb[i0 * n + j] + hb[i1 * n + j] + hb[i * n + j0] + hb[i * n + j1]) + 0.0625 * (hb[i0 * n + j0] + hb[i0 * n + j1] + hb[i1 * n + j0] + hb[i1 * n + j1]);
    }
    // nombre d'onde : une vague haute sur peu d'eau court un peu plus vite qu'une petite (la profondeur utile est prise au niveau de la crête)
    // (sous 1,2 m d'eau, la vague est cassée et le foil ne passe plus : on ne la raccourcit pas davantage)
    for (q = 0; q < nn; q++) { var hq = Math.max(h[q], 1.2); kk[q] = nombreOnde(om, hq + 0.5 * Math.min(2 * aS, CASSE * hq)); }
    this.h = h; this.k = kk;

    // --- la phase : |∇φ| = k(h), depuis les bords par où la houle entre (balayages successifs, schéma amont de Godunov)
    var p = new Float64Array(nn), tour, s, a, b, d, f, r, ii, jj; p.fill(INF);
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) if ((i === 0 && sz > 0) || (i === n - 1 && sz < 0) || (j === 0 && sx > 0) || (j === n - 1 && sx < 0)) p[i * n + j] = k0 * (sx * (X0 + j * PAS) + sz * (X0 + i * PAS));
    for (tour = 0; tour < 2; tour++) for (s = 0; s < 4; s++) for (ii = 0; ii < n; ii++) {
      i = (s & 1) ? n - 1 - ii : ii;
      for (jj = 0; jj < n; jj++) {
        j = (s & 2) ? n - 1 - jj : jj; q = i * n + j;
        a = Math.min(j > 0 ? p[q - 1] : INF, j < n - 1 ? p[q + 1] : INF); b = Math.min(i > 0 ? p[q - n] : INF, i < n - 1 ? p[q + n] : INF);
        if (a >= INF && b >= INF) continue;
        f = kk[q] * PAS; d = a - b;
        r = (d >= f || a >= INF) ? b + f : (d <= -f || b >= INF ? a + f : 0.5 * (a + b + Math.sqrt(2 * f * f - d * d)));
        if (r < p[q]) p[q] = r;
      }
    }

    // --- la hauteur : le flux d'énergie H²·cg se conserve le long du trajet ; il se perd là où la vague casse (Dally, Dean et Dalrymple, 1985)
    var A = new Float32Array(nn), fl = new Float32Array(nn), br = new Float32Array(nn), cg0 = 0.5 * om / k0, H0 = 2 * aS, cg, H, Fs, wx, wz, fx, fz, bx, bz, e;
    if (ouvert) {
      var ord = new Float64Array(nn); for (q = 0; q < nn; q++) ord[q] = Math.round((p[q] + 4000) * 1000) * 65536 + q;
      ord.sort();
      for (e = 0; e < nn; e++) {
        q = ord[e] % 65536; i = (q / n) | 0; j = q - i * n;
        if (h[q] < 0.12) { fl[q] = 0; continue; }                       // la terre arrête la houle
        cg = vitesseGroupe(om, kk[q], h[q]);
        // voisines d'où vient la houle
        a = j > 0 ? p[q - 1] : INF; b = j < n - 1 ? p[q + 1] : INF; k = a <= b ? q - 1 : q + 1; wx = p[q] - Math.min(a, b);
        if (wx > 0) { fx = fl[k]; bx = br[k]; } else { wx = 0; fx = 0; bx = 0; }
        a = i > 0 ? p[q - n] : INF; b = i < n - 1 ? p[q + n] : INF; k = a <= b ? q - n : q + n; wz = p[q] - Math.min(a, b);
        if (wz > 0) { fz = fl[k]; bz = br[k]; } else { wz = 0; fz = 0; bz = 0; }
        if (i === 0 || j === 0 || i === n - 1 || j === n - 1) { fl[q] = H0 * H0 * cg0 * (h[q] > 1 ? 1 : 0); br[q] = 0; }
        else { d = wx + wz; if (!(d > 0)) { fl[q] = 0; continue; } fl[q] = (wx * fx + wz * fz) / d; br[q] = (wx * bx + wz * bz) / d; }
        H = Math.sqrt(fl[q] / cg);
        if (H > CASSE * h[q]) { br[q] = 1; H = CASSE * h[q]; fl[q] = H * H * cg; }
        if (br[q] > 0.3) {
          Fs = STABLE * h[q]; Fs = Fs * Fs * cg;
          if (fl[q] > Fs) { d = K_CASSE * PAS / h[q]; fl[q] = (fl[q] + d * Fs) / (1 + d); br[q] = Math.max(br[q], 0.6); } else br[q] = 0;
          H = Math.sqrt(fl[q] / cg);
        }
        A[q] = H / H0;
      }
    } else {
      for (i = 0; i < n; i++) for (j = 0; j < n; j++) {
        q = i * n + j; if (h[q] < 0.12) continue;
        cg = vitesseGroupe(om, kk[q], h[q]); A[q] = Math.min(T.houle(X0 + j * PAS, X0 + i * PAS) * Math.sqrt(cg0 / cg), STABLE * 1.3 * h[q] / H0);
      }
    }

    // --- psi et la forme
    var psi = new Float64Array(nn), bc = new Float32Array(nn), bs = new Float32Array(nn), mi = INF, ma = -INF;
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) {
      q = i * n + j; psi[q] = p[q] - k0 * (sx * (X0 + j * PAS) + sz * (X0 + i * PAS)); if (psi[q] < mi) mi = psi[q]; if (psi[q] > ma) ma = psi[q];
      f = forme(a0 * A[q], kk[q], Math.max(h[q], 0.4)); bc[q] = f.b * Math.cos(f.phi); bs[q] = f.b * Math.sin(f.phi); A[q] /= normer(f.b, f.phi);
    }
    this.psi = psi; this.A = A; this.bc = bc; this.bs = bs; this.min = mi; this.max = ma; this.casse = br;
    this.r = new Float64Array(7);
  }
  Champ.N = N; Champ.PAS = PAS; Champ.X0 = X0;
  // Lecture en un point : r = [psi, ∂psi/∂x, ∂psi/∂z, A, bc, bs, h]. Surface quadratique (B-spline) : la pente ne saute pas d'une maille à
  // l'autre. Le programme graphique fait le même calcul (js/shaders.js) : on voit la vague que le foil sent.
  Champ.prototype.lire = function (x, z) {
    var n = this.n, r = this.r, u = (x - X0) / PAS, v = (z - X0) / PAS, m = n - 2.501, du = 1, dv = 1;
    if (u < 1.5) { u = 1.5; du = 0; } else if (u > m) { u = m; du = 0; } if (v < 1.5) { v = 1.5; dv = 0; } else if (v > m) { v = m; dv = 0; }
    var j = Math.floor(u + 0.5), i = Math.floor(v + 0.5), s = u - j, t = v - i, a = 0.5 - s, b = 0.5 + s, c = 0.5 - t, d = 0.5 + t;
    var w0 = 0.5 * a * a, w1 = 0.75 - s * s, w2 = 0.5 * b * b, y0 = 0.5 * c * c, y1 = 0.75 - t * t, y2 = 0.5 * d * d, q = (i - 1) * n + j - 1, l, P = this.psi, A = this.A, B = this.bc, C = this.bs, H = this.h, wy, gy, l0, l1, l2;
    r[0] = 0; r[1] = 0; r[2] = 0; r[3] = 0; r[4] = 0; r[5] = 0; r[6] = 0;
    for (l = 0; l < 3; l++, q += n) {
      wy = l === 0 ? y0 : (l === 1 ? y1 : y2); gy = l === 0 ? -c : (l === 1 ? -2 * t : d);
      l0 = P[q]; l1 = P[q + 1]; l2 = P[q + 2]; var Lp = w0 * l0 + w1 * l1 + w2 * l2;
      r[0] += wy * Lp; r[1] += wy * (-a * l0 - 2 * s * l1 + b * l2); r[2] += gy * Lp;
      r[3] += wy * (w0 * A[q] + w1 * A[q + 1] + w2 * A[q + 2]); r[4] += wy * (w0 * B[q] + w1 * B[q + 1] + w2 * B[q + 2]);
      r[5] += wy * (w0 * C[q] + w1 * C[q + 1] + w2 * C[q + 2]); r[6] += wy * (w0 * H[q] + w1 * H[q + 1] + w2 * H[q + 2]);
    }
    r[1] *= du / PAS; r[2] *= dv / PAS;
    return r;
  };

  return { Champ: Champ, nombreOnde: nombreOnde, vitesseGroupe: vitesseGroupe, forme: forme, normer: normer, CASSE: CASSE };
});
