/* =============================================================================
   Surfaces et traces — maillages et traces (UQTR, MAP1007, sections 3.1 à 3.3)
   Sans dépendance : window.SurfacesMaillage dans le navigateur, require() dans
   Node (tests). Travaille sur l'objet « surface » de surfaces-core.js :
     S.forme = 'graphe'    : w = S.f(u, v), w = la variable d'indice S.axe,
                             (u, v) = les deux autres, dans l'ordre x, y, z ;
     S.forme = 'implicite' : S.Ffn(x, y, z) = 0.
   Une boîte : { min: [x0, y0, z0], max: [x1, y1, z1] }.

   - maillerGraphe : grille (u, v), bord du domaine de f suivi par dichotomie
     (le bord d'un hémisphère est un vrai cercle), parois des pôles retirées ;
   - maillerImplicite : « surface nets » (un sommet par cellule traversée, des
     quadrilatères autour des arêtes traversées), sommets ramenés sur la surface
     par la méthode de Newton, normales données par le gradient de F ;
   - tracePlan : la trace dans le plan x_i = valeur (polylignes 3D et 2D) ;
     graphe coupé verticalement : échantillonnage de w ; sinon carrés marchants
     avec racines raffinées par dichotomie et fausses racines (pôles) rejetées.
   ============================================================================= */
'use strict';

(function (racine) {
  const AUTRES = [[1, 2], [0, 2], [0, 1]];
  const finie = Number.isFinite;

  // point (u, v, w) d'un graphe → (x, y, z)
  function placer(axe, u, v, w, sortie, k) {
    const [iu, iv] = AUTRES[axe];
    sortie[k + iu] = u; sortie[k + iv] = v; sortie[k + axe] = w;
  }

  // ===========================================================================
  //  Graphe w = f(u, v)
  // ===========================================================================
  function maillerGraphe(S, boite, n) {
    n = n || 150;
    const axe = S.axe, f = S.f;
    const [iu, iv] = AUTRES[axe];
    const u0 = boite.min[iu], u1 = boite.max[iu], v0 = boite.min[iv], v1 = boite.max[iv];
    const w0 = boite.min[axe], w1 = boite.max[axe], dw = w1 - w0;
    const lim = 60 * Math.max(dw, 1e-9);
    const du = (u1 - u0) / n, dv = (v1 - v0) / n;
    const W = new Float64Array((n + 1) * (n + 1));
    const idx = (i, j) => j * (n + 1) + i;
    const evaluer = (u, v) => {
      const w = f(u, v);
      if (!finie(w)) return NaN;
      return w > w1 + lim ? w1 + lim : w < w0 - lim ? w0 - lim : w;
    };
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) W[idx(i, j)] = evaluer(u0 + i * du, v0 + j * dv);

    const pos = [], tri = [];
    const sommetGrille = new Int32Array((n + 1) * (n + 1)).fill(-1);
    const sommetBord = new Map();
    const ajouter = (u, v, w) => { const k = pos.length; pos.push(0, 0, 0); placer(axe, u, v, w, pos, k); return k / 3; };
    const sg = (i, j) => {
      const k = idx(i, j);
      if (sommetGrille[k] < 0) sommetGrille[k] = ajouter(u0 + i * du, v0 + j * dv, W[k]);
      return sommetGrille[k];
    };
    // point du bord du domaine sur l'arête (a défini, b non défini), par dichotomie
    const bord = (cleArete, ua, va, ub, vb) => {
      if (sommetBord.has(cleArete)) return sommetBord.get(cleArete);
      let ta = 0, tb = 1, wa = f(ua, va);
      for (let it = 0; it < 16; it++) {
        const tm = (ta + tb) / 2, wm = evaluer(ua + tm * (ub - ua), va + tm * (vb - va));
        if (finie(wm)) { ta = tm; wa = wm; } else tb = tm;
      }
      const s = ajouter(ua + ta * (ub - ua), va + ta * (vb - va), Math.max(w0 - lim, Math.min(w1 + lim, wa)));
      sommetBord.set(cleArete, s);
      return s;
    };
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]];
        const w = c.map(([a, b]) => W[idx(a, b)]);
        const def = w.map(finie);
        const nb = def.filter(Boolean).length;
        if (nb === 0) continue;
        if (nb === 4) {
          // paroi d'un pôle (la fonction passe de −∞ à +∞ dans la maille) : retirée
          const mn = Math.min(...w), mx = Math.max(...w);
          if (mx - mn > 2 * dw && mn < w0 && mx > w1) continue;
          const s = c.map(([a, b]) => sg(a, b));
          // diagonale la plus courte (moins de plis)
          if (Math.abs(w[0] - w[2]) <= Math.abs(w[1] - w[3])) tri.push(s[0], s[1], s[2], s[0], s[2], s[3]);
          else tri.push(s[0], s[1], s[3], s[1], s[2], s[3]);
          continue;
        }
        // maille coupée par le bord du domaine : polygone des coins définis et des points du bord
        const aretes = [`h${i},${j}`, `v${i + 1},${j}`, `h${i},${j + 1}`, `v${i},${j}`];
        const poly = [];
        for (let k = 0; k < 4; k++) {
          const k2 = (k + 1) % 4;
          if (def[k]) poly.push(sg(c[k][0], c[k][1]));
          if (def[k] !== def[k2]) {
            const [a, b] = def[k] ? [c[k], c[k2]] : [c[k2], c[k]];
            poly.push(bord(aretes[k], u0 + a[0] * du, v0 + a[1] * dv, u0 + b[0] * du, v0 + b[1] * dv));
          }
        }
        if (nb === 2 && def[0] === def[2]) {
          // coins opposés : deux petits triangles séparés
          for (let k = 0; k < poly.length; k += 3) if (k + 2 < poly.length) tri.push(poly[k], poly[k + 1], poly[k + 2]);
          continue;
        }
        for (let k = 1; k + 1 < poly.length; k++) tri.push(poly[0], poly[k], poly[k + 1]);
      }
    }
    return finaliser(pos, tri, null);
  }

  // normales (moyenne des faces, pondérée par l'aire) et tableaux typés
  function finaliser(pos, tri, normales) {
    const P = new Float32Array(pos);
    const I = new Uint32Array(tri);
    let Nm = normales;
    if (!Nm) {
      Nm = new Float32Array(P.length);
      for (let t = 0; t < I.length; t += 3) {
        const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3;
        const e1x = P[b] - P[a], e1y = P[b + 1] - P[a + 1], e1z = P[b + 2] - P[a + 2];
        const e2x = P[c] - P[a], e2y = P[c + 1] - P[a + 1], e2z = P[c + 2] - P[a + 2];
        const nx = e1y * e2z - e1z * e2y, ny = e1z * e2x - e1x * e2z, nz = e1x * e2y - e1y * e2x;
        for (const s of [a, b, c]) { Nm[s] += nx; Nm[s + 1] += ny; Nm[s + 2] += nz; }
      }
    }
    for (let k = 0; k < Nm.length; k += 3) {
      const l = Math.hypot(Nm[k], Nm[k + 1], Nm[k + 2]) || 1;
      Nm[k] /= l; Nm[k + 1] /= l; Nm[k + 2] /= l;
    }
    return { positions: P, normales: Nm, indices: I };
  }

  // ===========================================================================
  //  Surface implicite F(x, y, z) = 0 : « surface nets »
  // ===========================================================================
  function maillerImplicite(S, boite, n) {
    n = n || 64;
    const F = S.Ffn;
    const [x0, y0, z0] = boite.min, [x1, y1, z1] = boite.max;
    const hx = (x1 - x0) / n, hy = (y1 - y0) / n, hz = (z1 - z0) / n;
    const n1 = n + 1;
    const V = new Float64Array(n1 * n1 * n1);
    const id = (i, j, k) => (k * n1 + j) * n1 + i;
    for (let k = 0; k <= n; k++) {
      const z = z0 + k * hz;
      for (let j = 0; j <= n; j++) {
        const y = y0 + j * hy;
        for (let i = 0; i <= n; i++) {
          const v = F(x0 + i * hx, y, z);
          V[id(i, j, k)] = finie(v) ? v : NaN;
        }
      }
    }
    const cellule = new Int32Array(n * n * n).fill(-1);
    const idc = (i, j, k) => (k * n + j) * n + i;
    const pos = [];
    const COINS = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
    const ARETES = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
    const val = new Float64Array(8);
    for (let k = 0; k < n; k++) for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      let neg = 0, nan = false;
      for (let c = 0; c < 8; c++) {
        const [a, b, d] = COINS[c];
        const v = V[id(i + a, j + b, k + d)];
        val[c] = v;
        if (Number.isNaN(v)) { nan = true; break; }
        if (v < 0) neg++;
      }
      if (nan || neg === 0 || neg === 8) continue;
      let sx = 0, sy = 0, sz = 0, m = 0;
      for (const [a, b] of ARETES) {
        const va = val[a], vb = val[b];
        if ((va < 0) === (vb < 0)) continue;
        const t = va / (va - vb);
        const A = COINS[a], B = COINS[b];
        sx += A[0] + t * (B[0] - A[0]); sy += A[1] + t * (B[1] - A[1]); sz += A[2] + t * (B[2] - A[2]);
        m++;
      }
      cellule[idc(i, j, k)] = pos.length / 3;
      pos.push(x0 + (i + sx / m) * hx, y0 + (j + sy / m) * hy, z0 + (k + sz / m) * hz);
    }
    // quadrilatères autour des arêtes de la grille traversées par la surface
    const tri = [];
    const quad = (a, b, c, d, sens) => {
      if (a < 0 || b < 0 || c < 0 || d < 0) return;
      if (sens) tri.push(a, b, c, a, c, d); else tri.push(a, c, b, a, d, c);
    };
    for (let k = 1; k < n; k++) for (let j = 1; j < n; j++) for (let i = 0; i < n; i++) {
      // arête selon x entre (i, j, k) et (i + 1, j, k)
      const va = V[id(i, j, k)], vb = V[id(i + 1, j, k)];
      if (Number.isNaN(va) || Number.isNaN(vb) || (va < 0) === (vb < 0)) continue;
      quad(cellule[idc(i, j - 1, k - 1)], cellule[idc(i, j, k - 1)], cellule[idc(i, j, k)], cellule[idc(i, j - 1, k)], va < 0);
    }
    for (let k = 1; k < n; k++) for (let j = 0; j < n; j++) for (let i = 1; i < n; i++) {
      const va = V[id(i, j, k)], vb = V[id(i, j + 1, k)];
      if (Number.isNaN(va) || Number.isNaN(vb) || (va < 0) === (vb < 0)) continue;
      quad(cellule[idc(i - 1, j, k - 1)], cellule[idc(i - 1, j, k)], cellule[idc(i, j, k)], cellule[idc(i, j, k - 1)], va < 0);
    }
    for (let k = 0; k < n; k++) for (let j = 1; j < n; j++) for (let i = 1; i < n; i++) {
      const va = V[id(i, j, k)], vb = V[id(i, j, k + 1)];
      if (Number.isNaN(va) || Number.isNaN(vb) || (va < 0) === (vb < 0)) continue;
      quad(cellule[idc(i - 1, j - 1, k)], cellule[idc(i, j - 1, k)], cellule[idc(i, j, k)], cellule[idc(i - 1, j, k)], va < 0);
    }
    // sommets ramenés sur la surface (Newton le long du gradient) et normales
    const h = Math.min(hx, hy, hz);
    const pas = h * 1e-3;
    const Nm = new Float32Array(pos.length);
    const grad = (x, y, z) => [
      (F(x + pas, y, z) - F(x - pas, y, z)) / (2 * pas),
      (F(x, y + pas, z) - F(x, y - pas, z)) / (2 * pas),
      (F(x, y, z + pas) - F(x, y, z - pas)) / (2 * pas),
    ];
    for (let s = 0; s < pos.length; s += 3) {
      let x = pos[s], y = pos[s + 1], z = pos[s + 2];
      const xd = x, yd = y, zd = z;
      for (let it = 0; it < 3; it++) {
        const v = F(x, y, z), g = grad(x, y, z);
        const g2 = g[0] * g[0] + g[1] * g[1] + g[2] * g[2];
        if (!finie(v) || !finie(g2) || g2 < 1e-20) break;
        let dx = v * g[0] / g2, dy = v * g[1] / g2, dz = v * g[2] / g2;
        const l = Math.hypot(dx, dy, dz);
        if (l > 0.75 * h) { const r = 0.75 * h / l; dx *= r; dy *= r; dz *= r; }
        x -= dx; y -= dy; z -= dz;
      }
      // pas trop loin de la position de départ (sinon on garde celle-ci)
      if (Math.hypot(x - xd, y - yd, z - zd) > 1.5 * Math.max(hx, hy, hz) || !finie(x + y + z)) { x = xd; y = yd; z = zd; }
      pos[s] = x; pos[s + 1] = y; pos[s + 2] = z;
      const g = grad(x, y, z);
      const l = Math.hypot(g[0], g[1], g[2]);
      if (finie(l) && l > 1e-9) { Nm[s] = g[0]; Nm[s + 1] = g[1]; Nm[s + 2] = g[2]; }
    }
    // normales manquantes (gradient nul : sommet d'un cône) : moyenne des faces
    const M = finaliser(pos, tri, null);
    for (let s = 0; s < Nm.length; s += 3) {
      const l = Math.hypot(Nm[s], Nm[s + 1], Nm[s + 2]);
      if (l > 0) {
        // même sens que la normale des faces, pour un éclairage régulier
        const dot = Nm[s] * M.normales[s] + Nm[s + 1] * M.normales[s + 1] + Nm[s + 2] * M.normales[s + 2];
        const sg = dot < 0 ? -1 : 1;
        M.normales[s] = sg * Nm[s] / l; M.normales[s + 1] = sg * Nm[s + 1] / l; M.normales[s + 2] = sg * Nm[s + 2] / l;
      }
    }
    return M;
  }

  // ===========================================================================
  //  Carrés marchants : courbes G(s, t) = 0 sur [s0, s1] × [t0, t1]
  //  Renvoie des polylignes [[s, t], …] ; racines raffinées par dichotomie ;
  //  une « racine » où |G| reste grand (pôle, saut) est rejetée.
  // ===========================================================================
  function carresMarchants(G, s0, s1, t0, t1, ns, nt) {
    const ds = (s1 - s0) / ns, dt = (t1 - t0) / nt;
    const V = new Float64Array((ns + 1) * (nt + 1));
    const id = (i, j) => j * (ns + 1) + i;
    for (let j = 0; j <= nt; j++) for (let i = 0; i <= ns; i++) { const v = G(s0 + i * ds, t0 + j * dt); V[id(i, j)] = finie(v) ? v : NaN; }
    const points = new Map();       // arête → [s, t] (ou null si rejetée)
    const racine = (cleA, ia, ja, ib, jb) => {
      if (points.has(cleA)) return points.get(cleA);
      let sa = s0 + ia * ds, ta = t0 + ja * dt, sb = s0 + ib * ds, tb = t0 + jb * dt;
      let ga = V[id(ia, ja)], gb = V[id(ib, jb)];
      const g0 = Math.max(Math.abs(ga), Math.abs(gb));
      for (let it = 0; it < 14; it++) {
        const sm = (sa + sb) / 2, tm = (ta + tb) / 2, gm = G(sm, tm);
        if (!finie(gm)) break;
        if ((gm < 0) === (ga < 0)) { sa = sm; ta = tm; ga = gm; } else { sb = sm; tb = tm; gb = gm; }
      }
      // interpolation finale
      const r = ga === gb ? 0.5 : ga / (ga - gb);
      const p = [sa + r * (sb - sa), ta + r * (tb - ta)];
      const gp = G(p[0], p[1]);
      const ok = finie(gp) && Math.abs(gp) <= 0.05 * g0 + 1e-9;
      points.set(cleA, ok ? p : null);
      return ok ? p : null;
    };
    const segments = [];
    for (let j = 0; j < nt; j++) for (let i = 0; i < ns; i++) {
      const a = V[id(i, j)], b = V[id(i + 1, j)], c = V[id(i + 1, j + 1)], d = V[id(i, j + 1)];
      if (Number.isNaN(a) || Number.isNaN(b) || Number.isNaN(c) || Number.isNaN(d)) continue;
      const cas = (a < 0 ? 1 : 0) | (b < 0 ? 2 : 0) | (c < 0 ? 4 : 0) | (d < 0 ? 8 : 0);
      if (cas === 0 || cas === 15) continue;
      // arêtes : 0 = bas (a-b), 1 = droite (b-c), 2 = haut (d-c), 3 = gauche (a-d)
      const A = [
        () => racine(`h${i},${j}`, i, j, i + 1, j),
        () => racine(`v${i + 1},${j}`, i + 1, j, i + 1, j + 1),
        () => racine(`h${i},${j + 1}`, i, j + 1, i + 1, j + 1),
        () => racine(`v${i},${j}`, i, j, i, j + 1),
      ];
      const lier = (e1, e2) => {
        const p = A[e1](), q = A[e2]();
        if (p && q) segments.push([`${e1 === 0 ? 'h' + i + ',' + j : e1 === 1 ? 'v' + (i + 1) + ',' + j : e1 === 2 ? 'h' + i + ',' + (j + 1) : 'v' + i + ',' + j}`,
          `${e2 === 0 ? 'h' + i + ',' + j : e2 === 1 ? 'v' + (i + 1) + ',' + j : e2 === 2 ? 'h' + i + ',' + (j + 1) : 'v' + i + ',' + j}`]);
      };
      switch (cas) {
        case 1: case 14: lier(3, 0); break;
        case 2: case 13: lier(0, 1); break;
        case 3: case 12: lier(3, 1); break;
        case 4: case 11: lier(1, 2); break;
        case 6: case 9: lier(0, 2); break;
        case 7: case 8: lier(3, 2); break;
        case 5: case 10: {
          // cas ambigu : valeur au centre
          const m = G(s0 + (i + 0.5) * ds, t0 + (j + 0.5) * dt);
          const centreNeg = finie(m) ? m < 0 : (a + b + c + d) < 0;
          if ((cas === 5) === centreNeg) { lier(3, 2); lier(0, 1); } else { lier(3, 0); lier(1, 2); }
          break;
        }
        default: break;
      }
    }
    return joindre(segments, points);
  }

  // segments (paires de clés d'arêtes) → polylignes de points
  function joindre(segments, points) {
    const voisins = new Map();
    const ajouterVoisin = (a, k) => { if (!voisins.has(a)) voisins.set(a, []); voisins.get(a).push(k); };
    segments.forEach(([a, b], k) => { ajouterVoisin(a, k); ajouterVoisin(b, k); });
    const utilise = new Uint8Array(segments.length);
    const lignes = [];
    const suivre = (depart, k0) => {
      const chaine = [depart];
      let cour = depart, k = k0;
      while (k >= 0 && !utilise[k]) {
        utilise[k] = 1;
        const [a, b] = segments[k];
        const autre = a === cour ? b : a;
        chaine.push(autre);
        cour = autre;
        k = (voisins.get(cour) || []).find((j) => !utilise[j]);
        if (k === undefined) k = -1;
      }
      return chaine;
    };
    // d'abord les extrémités (courbes ouvertes), puis les boucles
    for (const [cleA, ks] of voisins) {
      if (ks.length !== 1 || utilise[ks[0]]) continue;
      lignes.push(suivre(cleA, ks[0]));
    }
    segments.forEach(([a], k) => { if (!utilise[k]) lignes.push(suivre(a, k)); });
    return lignes.map((l) => l.map((c) => points.get(c))).filter((l) => l.length >= 2);
  }

  // ===========================================================================
  //  Trace dans le plan x_i = valeur : { lignes3D: [[ [x,y,z], … ]], lignes2D: [[ [s,t], … ]] }
  //  (s, t) : les deux autres coordonnées, dans l'ordre x, y, z.
  // ===========================================================================
  function tracePlan(S, i, valeur, boite, opts) {
    opts = opts || {};
    const [is, it] = AUTRES[i];
    const s0 = boite.min[is], s1 = boite.max[is], t0 = boite.min[it], t1 = boite.max[it];
    let lignes2D;
    if (S.forme === 'graphe' && S.axe !== i) {
      lignes2D = traceVerticale(S, i, valeur, boite, opts.n || 700);
    } else {
      const res = opts.res || 220;
      let G;
      if (S.forme === 'graphe') {
        // plan w = valeur : courbe de niveau f(u, v) = valeur
        G = (s, t) => S.f(s, t) - valeur;
      } else {
        const p = [0, 0, 0];
        G = (s, t) => { p[i] = valeur; p[is] = s; p[it] = t; return S.Ffn(p[0], p[1], p[2]); };
      }
      lignes2D = carresMarchants(G, s0, s1, t0, t1, res, res);
    }
    const lignes3D = lignes2D.map((l) => l.map(([s, t]) => { const p = [0, 0, 0]; p[i] = valeur; p[is] = s; p[it] = t; return p; }));
    return { lignes2D, lignes3D, plan: i, valeur };
  }
  // graphe w = f(u, v) coupé par le plan u = valeur (ou v = valeur) : w en fonction de l'autre variable
  function traceVerticale(S, i, valeur, boite, n) {
    const axe = S.axe, [iu] = AUTRES[axe];
    const [is, it] = AUTRES[i];                 // coordonnées du plan (dans l'ordre x, y, z)
    const libre = is === axe ? it : is;         // la variable indépendante qui varie
    const a = boite.min[libre], b = boite.max[libre];
    const w0 = boite.min[axe], w1 = boite.max[axe], dw = w1 - w0;
    const evalW = (r) => (i === iu ? S.f(valeur, r) : S.f(r, valeur));
    const pts = [];
    for (let k = 0; k <= n; k++) { const r = a + (b - a) * k / n; pts.push([r, evalW(r)]); }
    // segments gardés : extrémités finies, pas de saut (pôle), coupés à [w0, w1]
    const lignes = [];
    let cour = null;
    const vers2D = (r, w) => (libre === is ? [r, w] : [w, r]);   // (s, t) dans l'ordre des coordonnées
    for (let k = 0; k < n; k++) {
      const [ra, wa] = pts[k], [rb, wb] = pts[k + 1];
      let garde = finie(wa) && finie(wb) && Math.abs(wb - wa) < 1.2 * dw;
      let p = null, q = null;
      if (garde) {
        // découpage par [w0, w1]
        let ta = 0, tb = 1;
        const dwab = wb - wa;
        for (const [lim, sens] of [[w0, 1], [w1, -1]]) {
          if (dwab === 0) { if (sens * (wa - lim) < 0) garde = false; continue; }
          const tl = (lim - wa) / dwab;
          if (sens * dwab > 0) ta = Math.max(ta, tl); else tb = Math.min(tb, tl);
        }
        if (ta > tb) garde = false;
        if (garde) {
          p = vers2D(ra + ta * (rb - ra), wa + ta * dwab);
          q = vers2D(ra + tb * (rb - ra), wa + tb * dwab);
          if (ta > 0 && cour) { lignes.push(cour); cour = null; }
          if (!cour) cour = [p];
          cour.push(q);
          if (tb < 1) { lignes.push(cour); cour = null; }
        }
      }
      if (!garde && cour) { lignes.push(cour); cour = null; }
    }
    if (cour) lignes.push(cour);
    return lignes.filter((l) => l.length >= 2);
  }

  // ===========================================================================
  //  Outils : graduations « jolies », étendue d'un graphe
  // ===========================================================================
  function pasJoli(etendue, nb) {
    const brut = etendue / Math.max(1, nb);
    const p = Math.pow(10, Math.floor(Math.log10(brut)));
    const m = brut / p;
    return (m < 1.5 ? 1 : m < 2.25 ? 2 : m < 3.5 ? 2.5 : m < 7.5 ? 5 : 10) * p;
  }
  function graduations(a, b, nb) {
    const pas = pasJoli(b - a, nb);
    const res = [];
    for (let v = Math.ceil(a / pas - 1e-9) * pas; v <= b + 1e-9 * pas; v += pas) res.push(Math.abs(v) < 1e-12 * pas ? 0 : +v.toPrecision(12));
    return res;
  }
  // valeurs de w sur une grille grossière : quantiles (étendue robuste)
  function etendueGraphe(S, boite, nb) {
    nb = nb || 60;
    const [iu, iv] = AUTRES[S.axe];
    const vals = [];
    for (let j = 0; j <= nb; j++) for (let i = 0; i <= nb; i++) {
      const u = boite.min[iu] + (boite.max[iu] - boite.min[iu]) * i / nb;
      const v = boite.min[iv] + (boite.max[iv] - boite.min[iv]) * j / nb;
      const w = S.f(u, v);
      if (finie(w)) vals.push(w);
    }
    if (!vals.length) return null;
    vals.sort((a, b) => a - b);
    const q = (p) => vals[Math.min(vals.length - 1, Math.max(0, Math.round(p * (vals.length - 1))))];
    return { min: vals[0], max: vals[vals.length - 1], q02: q(0.02), q98: q(0.98), q10: q(0.1), q90: q(0.9) };
  }
  // boîte englobante des sommets d'un maillage
  function englobante(M) {
    const P = M.positions;
    if (!P.length) return null;
    const mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
    for (let k = 0; k < P.length; k += 3) for (let c = 0; c < 3; c++) { mn[c] = Math.min(mn[c], P[k + c]); mx[c] = Math.max(mx[c], P[k + c]); }
    return { min: mn, max: mx };
  }

  const API = { maillerGraphe, maillerImplicite, carresMarchants, tracePlan, pasJoli, graduations, etendueGraphe, englobante };
  racine.SurfacesMaillage = API;
  if (typeof module === 'object' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
