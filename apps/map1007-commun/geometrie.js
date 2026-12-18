/* =============================================================================
   MAP1007 — géométrie des prototypes : surfaces paramétrées (maillage avec
   paramètres u, v pour les courbes de grille), courbes, arcs, graduations.
   ============================================================================= */
'use strict';

(function (racine) {
  const finie = (p) => p && Number.isFinite(p[0]) && Number.isFinite(p[1]) && Number.isFinite(p[2]);

  // Surface paramétrée F(u, v) → [x, y, z] sur [u0, u1] × [v0, v1] (nu × nv mailles).
  // Retourne { positions, normales, indices, uv } ; les normales sont la moyenne des normales
  // des triangles voisins (les pôles et les arêtes dégénérées sont bien traités).
  // opts.uv : fonction (u, v) → [U, V] pour le maillage tracé (par défaut (u, v)).
  function maillerParametrique(F, U, V, opts) {
    opts = opts || {};
    const [u0, u1, nu] = U, [v0, v1, nv] = V;
    const nb = (nu + 1) * (nv + 1);
    const pos = new Float32Array(3 * nb), uv = new Float32Array(2 * nb), ok = new Uint8Array(nb);
    for (let i = 0; i <= nu; i++) {
      const u = u0 + (u1 - u0) * i / nu;
      for (let j = 0; j <= nv; j++) {
        const v = v0 + (v1 - v0) * j / nv;
        const k = i * (nv + 1) + j;
        let p = null;
        try { p = F(u, v); } catch (e) { p = null; }
        if (finie(p)) { pos[3 * k] = p[0]; pos[3 * k + 1] = p[1]; pos[3 * k + 2] = p[2]; ok[k] = 1; }
        const w = opts.uv ? opts.uv(u, v) : [u, v];
        uv[2 * k] = w[0]; uv[2 * k + 1] = w[1];
      }
    }
    const tri = [];
    const nor = new Float32Array(3 * nb);
    const ajouterTri = (a, b, c) => {
      const ax = pos[3 * a], ay = pos[3 * a + 1], az = pos[3 * a + 2];
      const e1 = [pos[3 * b] - ax, pos[3 * b + 1] - ay, pos[3 * b + 2] - az];
      const e2 = [pos[3 * c] - ax, pos[3 * c + 1] - ay, pos[3 * c + 2] - az];
      const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
      const aire = Math.hypot(n[0], n[1], n[2]);
      if (!(aire > 1e-14)) return;
      tri.push(a, b, c);
      for (const q of [a, b, c]) { nor[3 * q] += n[0]; nor[3 * q + 1] += n[1]; nor[3 * q + 2] += n[2]; }
    };
    for (let i = 0; i < nu; i++) {
      for (let j = 0; j < nv; j++) {
        const a = i * (nv + 1) + j, b = a + 1, c = a + nv + 1, d = c + 1;
        if (ok[a] && ok[b] && ok[c] && ok[d]) { ajouterTri(a, c, d); ajouterTri(a, d, b); } else if (ok[a] && ok[c] && ok[d]) ajouterTri(a, c, d);
        else if (ok[a] && ok[d] && ok[b]) ajouterTri(a, d, b);
        else if (ok[a] && ok[c] && ok[b]) ajouterTri(a, c, b);
        else if (ok[b] && ok[c] && ok[d]) ajouterTri(b, c, d);
      }
    }
    for (let k = 0; k < nb; k++) {
      const l = Math.hypot(nor[3 * k], nor[3 * k + 1], nor[3 * k + 2]);
      if (l > 0) { nor[3 * k] /= l; nor[3 * k + 1] /= l; nor[3 * k + 2] /= l; } else nor[3 * k + 2] = 1;
    }
    return { positions: pos, normales: nor, indices: new Uint32Array(tri), uv };
  }

  // Plusieurs maillages en un seul
  function fusionner(liste) {
    liste = liste.filter((M) => M && M.indices && M.indices.length);
    let np = 0, ni = 0;
    for (const M of liste) { np += M.positions.length / 3; ni += M.indices.length; }
    const pos = new Float32Array(3 * np), nor = new Float32Array(3 * np), uv = new Float32Array(2 * np), ind = new Uint32Array(ni);
    let p = 0, i = 0;
    for (const M of liste) {
      pos.set(M.positions, 3 * p); nor.set(M.normales, 3 * p);
      if (M.uv) uv.set(M.uv, 2 * p);
      for (let k = 0; k < M.indices.length; k++) ind[i + k] = M.indices[k] + p;
      p += M.positions.length / 3; i += M.indices.length;
    }
    return { positions: pos, normales: nor, indices: ind, uv };
  }

  // Courbe t ↦ f(t) échantillonnée : liste de polylignes (coupée là où f n'est pas définie
  // ou fait un saut, opts.saut = longueur maximale d'un segment)
  function courbe(f, t0, t1, n, opts) {
    opts = opts || {};
    const res = [];
    let cour = [];
    let prec = null;
    for (let i = 0; i <= n; i++) {
      const t = t0 + (t1 - t0) * i / n;
      let p = null;
      try { p = f(t); } catch (e) { p = null; }
      if (p && p.length === 2) p = [p[0], p[1], 0];
      if (!finie(p) || (opts.saut && prec && Math.hypot(p[0] - prec[0], p[1] - prec[1], p[2] - prec[2]) > opts.saut)) {
        if (cour.length > 1) res.push(cour);
        cour = finie(p) ? [p] : [];
        prec = finie(p) ? p : null;
        continue;
      }
      cour.push(p);
      prec = p;
    }
    if (cour.length > 1) res.push(cour);
    return res;
  }

  // Arc de cercle de centre c, de rayon r, dans le plan des vecteurs unitaires e1, e2, de a0 à a1
  function arc(c, e1, e2, r, a0, a1, n) {
    n = n || Math.max(8, Math.ceil(Math.abs(a1 - a0) * 24));
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const a = a0 + (a1 - a0) * i / n, ca = Math.cos(a) * r, sa = Math.sin(a) * r;
      pts.push([c[0] + ca * e1[0] + sa * e2[0], c[1] + ca * e1[1] + sa * e2[1], c[2] + ca * e1[2] + sa * e2[2]]);
    }
    return pts;
  }

  function pasJoli(etendue, nb) {
    const brut = etendue / Math.max(1, nb || 8);
    const p = Math.pow(10, Math.floor(Math.log10(brut)));
    const m = brut / p;
    return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
  }
  function graduations(a, b, nb) {
    const pas = pasJoli(b - a, nb);
    const res = [];
    for (let k = Math.ceil(a / pas - 1e-9); k * pas <= b + 1e-9 * pas; k++) res.push(+(k * pas).toPrecision(12));
    return { pas, valeurs: res };
  }

  // petites opérations sur les vecteurs
  const V3 = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
    sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
    mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s],
    dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
    cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    norme: (a) => Math.hypot(a[0], a[1], a[2]),
    unit: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
    mix: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
  };

  // Courbes de niveau f = L sur [x0, x1] × [y0, y1] (carrés marchants, grille nx × ny).
  // Retourne, pour chaque niveau, une liste de points [p, q, null, p, q, null, …] (segments).
  function isolignes(f, x0, x1, y0, y1, nx, ny, niveaux) {
    const V = new Float64Array((nx + 1) * (ny + 1));
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) {
      let v;
      try { v = f(x0 + (x1 - x0) * i / nx, y0 + (y1 - y0) * j / ny); } catch (e) { v = NaN; }
      V[i * (ny + 1) + j] = v;
    }
    const res = niveaux.map(() => []);
    const X = (i) => x0 + (x1 - x0) * i / nx, Y = (j) => y0 + (y1 - y0) * j / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const va = V[i * (ny + 1) + j], vb = V[(i + 1) * (ny + 1) + j], vc = V[(i + 1) * (ny + 1) + j + 1], vd = V[i * (ny + 1) + j + 1];
      if (!(Number.isFinite(va) && Number.isFinite(vb) && Number.isFinite(vc) && Number.isFinite(vd))) continue;
      const mn = Math.min(va, vb, vc, vd), mx = Math.max(va, vb, vc, vd);
      niveaux.forEach((L, k) => {
        if (L < mn || L > mx) return;
        const pts = [];
        const cote = (v1, v2, p1, p2) => {
          if ((v1 - L) * (v2 - L) < 0 || (v1 === L && v2 !== L)) {
            const t = (L - v1) / (v2 - v1);
            pts.push([p1[0] + (p2[0] - p1[0]) * t, p1[1] + (p2[1] - p1[1]) * t]);
          }
        };
        const A = [X(i), Y(j)], B = [X(i + 1), Y(j)], C = [X(i + 1), Y(j + 1)], D = [X(i), Y(j + 1)];
        cote(va, vb, A, B); cote(vb, vc, B, C); cote(vc, vd, C, D); cote(vd, va, D, A);
        if (pts.length >= 2) res[k].push(pts[0], pts[1], null);
        if (pts.length === 4) res[k].push(pts[2], pts[3], null);
      });
    }
    return res;
  }

  const API = { maillerParametrique, fusionner, courbe, arc, pasJoli, graduations, V3, finie, isolignes };
  racine.Geo = API;
  if (typeof module === 'object' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
