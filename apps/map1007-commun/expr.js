/* =============================================================================
   MAP1007 — expressions (prototypes des applications « ex-Desmos »)
   Analyse d'une saisie (variables au choix : x, y, z, t, u, v, r, θ, φ, ρ…),
   compilation en fonction JavaScript, écriture LaTeX (virgule décimale),
   dérivée symbolique avec simplification, reconnaissance de valeurs exactes
   (fractions, multiples de π, racines carrées).
   ============================================================================= */
'use strict';

(function (racine) {
  function Erreur(code, details) {
    const e = new Error(code);
    e.code = code;
    e.details = details || {};
    return e;
  }

  const FONCTIONS = {
    sqrt: 'sqrt', racine: 'sqrt', exp: 'exp', ln: 'ln', log: 'ln',
    sin: 'sin', cos: 'cos', tan: 'tan', cot: 'cot', sec: 'sec', csc: 'csc',
    arcsin: 'arcsin', asin: 'arcsin', arccos: 'arccos', acos: 'arccos', arctan: 'arctan', atan: 'arctan',
    sinh: 'sinh', cosh: 'cosh', tanh: 'tanh', abs: 'abs',
  };
  const CONSTANTES = { pi: 'pi', e: 'e' };
  const GRECS = { theta: '\\theta', phi: '\\phi', rho: '\\rho', alpha: '\\alpha', beta: '\\beta', lambda: '\\lambda', mu: '\\mu' };

  // ---------------------------------------------------------------------------
  //  Saisie : normalisation, jetons, arbre
  // ---------------------------------------------------------------------------
  function normaliser(src) {
    let s = String(src == null ? '' : src);
    s = s.replace(/θ|ϑ/g, ' theta ').replace(/φ|ϕ/g, ' phi ').replace(/ρ/g, ' rho ').replace(/π/g, ' pi ')
      .replace(/α/g, ' alpha ').replace(/β/g, ' beta ').replace(/λ/g, ' lambda ').replace(/μ/g, ' mu ');
    s = s.toLowerCase();
    s = s.replace(/[−‐‒–—]/g, '-')
      .replace(/[×·∙⋅]/g, '*').replace(/÷/g, '/').replace(/\*\*/g, '^')
      .replace(/²/g, '^2').replace(/³/g, '^3').replace(/⁴/g, '^4')
      .replace(/√/g, 'sqrt')
      .replace(/[[{]/g, '(').replace(/[\]}]/g, ')')
      .replace(/(\d),(?=\d)/g, '$1.');
    return s;
  }

  function decouper(s, variables) {
    const noms = Object.keys(FONCTIONS).concat(Object.keys(CONSTANTES)).concat(variables)
      .sort((a, b) => b.length - a.length);
    const jetons = [];
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if (/[0-9.]/.test(c)) {
        const m = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));
        if (!m) throw Erreur('nombre', { pos: i });
        jetons.push({ k: 'num', v: parseFloat(m[0]), s: m[0].replace(/\.$/, ''), pos: i });
        i += m[0].length;
        continue;
      }
      if (/[a-z]/.test(c)) {
        const mot = /^[a-z]+/.exec(s.slice(i))[0];
        let j = 0;
        while (j < mot.length) {
          const reste = mot.slice(j);
          const nom = noms.find((n) => reste.startsWith(n));
          if (!nom) throw Erreur('lettre', { lettre: reste[0], pos: i + j, mot });
          if (variables.includes(nom)) jetons.push({ k: 'var', v: nom, pos: i + j });
          else if (FONCTIONS[nom]) jetons.push({ k: 'fn', v: FONCTIONS[nom], pos: i + j });
          else jetons.push({ k: 'const', v: CONSTANTES[nom], pos: i + j });
          j += nom.length;
        }
        i += mot.length;
        continue;
      }
      if ('+-*/^()|=,;'.includes(c)) { jetons.push({ k: c, pos: i }); i++; continue; }
      throw Erreur('caractere', { car: c, pos: i });
    }
    jetons.push({ k: 'fin', pos: s.length });
    return jetons;
  }

  // Grammaire (descente récursive), produit sous-entendu :
  //   somme     := produit (('+' | '-') produit)*
  //   produit   := unaire (('*' | '/') unaire | facteur collé)*
  //   unaire    := ('-' | '+') unaire | puissance
  //   puissance := primaire ('^' unaire)?
  //   primaire  := nombre | variable | constante | fonction ['^' n] argument | '(' somme ')' | '|' somme '|'
  function Parseur(jetons) {
    let k = 0;
    const voir = () => jetons[k];
    const prendre = () => jetons[k++];
    const attendre = (t) => { const j = prendre(); if (j.k !== t) throw Erreur(t === ')' ? 'parenthese' : 'syntaxe', { pos: j.pos }); return j; };
    const debutFacteur = (j) => ['num', 'var', 'const', 'fn', '('].includes(j.k);
    let dansAbs = 0;
    function somme() {
      let a = produit();
      for (;;) {
        const j = voir();
        if (j.k === '+') { prendre(); a = { t: '+', a, b: produit() }; } else if (j.k === '-') { prendre(); a = { t: '-', a, b: produit() }; } else return a;
      }
    }
    function produit() {
      let a = unaire();
      for (;;) {
        const j = voir();
        if (j.k === '*') { prendre(); a = { t: '*', a, b: unaire() }; } else if (j.k === '/') { prendre(); a = { t: '/', a, b: unaire() }; } else if (debutFacteur(j) || (j.k === '|' && !dansAbs)) { a = { t: '*', a, b: puissance() }; } else return a;
      }
    }
    function unaire() {
      const j = voir();
      if (j.k === '-') { prendre(); return { t: 'neg', a: unaire() }; }
      if (j.k === '+') { prendre(); return unaire(); }
      return puissance();
    }
    function puissance() {
      const base = primaire();
      if (voir().k === '^') { prendre(); return { t: '^', a: base, b: unaire() }; }
      return base;
    }
    // argument d'une fonction sans parenthèses : sin 2x, cos x y → sin(2x), cos(xy)
    function argumentLibre() {
      let a = puissanceSimple();
      while (['num', 'var', 'const'].includes(voir().k)) a = { t: '*', a, b: puissanceSimple() };
      return a;
    }
    function puissanceSimple() {
      const j = prendre();
      let b;
      if (j.k === 'num') b = { t: 'n', v: j.v, s: j.s };
      else if (j.k === 'var') b = { t: 'v', n: j.v };
      else if (j.k === 'const') b = { t: 'c', n: j.v };
      else throw Erreur('argument', { pos: j.pos });
      if (voir().k === '^') { prendre(); return { t: '^', a: b, b: unaire() }; }
      return b;
    }
    function primaire() {
      const j = prendre();
      switch (j.k) {
        case 'num': return { t: 'n', v: j.v, s: j.s };
        case 'var': return { t: 'v', n: j.v };
        case 'const': return { t: 'c', n: j.v };
        case 'fn': {
          let exposant = null;
          if (voir().k === '^') { prendre(); exposant = primaire(); }
          let a;
          if (voir().k === '(') { prendre(); a = somme(); attendre(')'); } else if (['num', 'var', 'const'].includes(voir().k)) a = argumentLibre();
          else throw Erreur('argument', { pos: voir().pos, fn: j.v });
          const f = j.v === 'abs' ? { t: 'abs', a } : { t: 'f', n: j.v, a };
          return exposant ? { t: '^', a: f, b: exposant } : f;
        }
        case '(': { const a = somme(); attendre(')'); return a; }
        case '|': { dansAbs++; const a = somme(); dansAbs--; attendre('|'); return { t: 'abs', a }; }
        case 'fin': throw Erreur('incomplet', { pos: j.pos });
        default: throw Erreur('syntaxe', { pos: j.pos });
      }
    }
    return { somme, voir, prendre };
  }

  // Une expression ; variables permises : liste de noms (ex. ['x', 'y'] ou ['r', 'theta']).
  function analyser(src, variables) {
    variables = variables || ['x', 'y', 'z'];
    const s = normaliser(src);
    if (!s.trim()) throw Erreur('vide');
    const P = Parseur(decouper(s, variables));
    const a = P.somme();
    const j = P.voir();
    if (j.k === ')') throw Erreur('parentheseEnTrop', { pos: j.pos });
    if (j.k !== 'fin') throw Erreur('syntaxe', { pos: j.pos });
    return a;
  }
  // Une liste d'expressions séparées par « ; » ou « , » hors parenthèses (composantes d'un vecteur)
  function analyserListe(src, variables, n) {
    const s = String(src == null ? '' : src).trim().replace(/^[<(⟨]\s*/, '').replace(/\s*[>)⟩]$/, '');
    const morceaux = [];
    let prof = 0, cour = '';
    for (const c of s) {
      if (c === '(' || c === '[') prof++;
      if (c === ')' || c === ']') prof--;
      if ((c === ';' || (c === ',' && !/\d$/.test(cour.trim()))) && prof === 0) { morceaux.push(cour); cour = ''; } else cour += c;
    }
    morceaux.push(cour);
    if (n && morceaux.length !== n) throw Erreur('composantes', { attendu: n, recu: morceaux.length });
    return morceaux.map((m) => analyser(m, variables));
  }

  // ---------------------------------------------------------------------------
  //  Compilation
  // ---------------------------------------------------------------------------
  function racineImpaire(a, p, q) {
    // a^(p/q) avec q impair : réel aussi pour a < 0
    const r = Math.pow(Math.abs(a), p / q);
    return a < 0 && Math.abs(p) % 2 === 1 ? -r : r;
  }
  function rationnelConstant(n) {
    const v = valeurConstante(n);
    if (v === null) return null;
    for (let q = 1; q <= 12; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-12) return [p, q]; }
    return null;
  }
  const JS_FN = { sqrt: 'Math.sqrt', exp: 'Math.exp', ln: 'Math.log', sin: 'Math.sin', cos: 'Math.cos', tan: 'Math.tan', arcsin: 'Math.asin', arccos: 'Math.acos', arctan: 'Math.atan', sinh: 'Math.sinh', cosh: 'Math.cosh', tanh: 'Math.tanh' };
  function js(n) {
    switch (n.t) {
      case 'n': return '(' + n.v + ')';
      case 'v': return 'v_' + n.n;
      case 'c': return n.n === 'pi' ? 'Math.PI' : 'Math.E';
      case '+': case '-': case '*': case '/': return '(' + js(n.a) + n.t + js(n.b) + ')';
      case 'neg': return '(-' + js(n.a) + ')';
      case 'abs': return 'Math.abs(' + js(n.a) + ')';
      case '^': {
        const r = rationnelConstant(n.b);
        if (r && r[1] === 1) return r[0] === 2 ? '((u)=>u*u)(' + js(n.a) + ')' : 'Math.pow(' + js(n.a) + ',' + r[0] + ')';
        if (r && r[1] % 2 === 1) return 'R(' + js(n.a) + ',' + r[0] + ',' + r[1] + ')';
        return 'Math.pow(' + js(n.a) + ',' + js(n.b) + ')';
      }
      case 'f':
        if (n.n === 'cot') return '(1/Math.tan(' + js(n.a) + '))';
        if (n.n === 'sec') return '(1/Math.cos(' + js(n.a) + '))';
        if (n.n === 'csc') return '(1/Math.sin(' + js(n.a) + '))';
        return JS_FN[n.n] + '(' + js(n.a) + ')';
      default: throw Erreur('interne');
    }
  }
  // Fonction des variables « noms », dans cet ordre. Le code vient de l'arbre, jamais du texte tapé.
  function compiler(n, noms) {
    // eslint-disable-next-line no-new-func
    const f = new Function('R', ...noms.map((x) => 'v_' + x), '"use strict"; return ' + js(n) + ';');
    return (...args) => f(racineImpaire, ...args);
  }
  function variables(n, ens) {
    ens = ens || new Set();
    if (!n) return ens;
    if (n.t === 'v') ens.add(n.n);
    if (n.a) variables(n.a, ens);
    if (n.b) variables(n.b, ens);
    return ens;
  }
  function valeurConstante(n) {
    if (variables(n).size) return null;
    try { const v = compiler(n, [])(); return Number.isFinite(v) ? v : null; } catch (e) { return null; }
  }

  // ---------------------------------------------------------------------------
  //  Dérivée et simplification
  // ---------------------------------------------------------------------------
  const N = (v) => ({ t: 'n', v });
  const estN = (n, v) => n.t === 'n' && (v === undefined || Math.abs(n.v - v) < 1e-15);
  const op = (t, a, b) => ({ t, a, b });
  const fn = (nom, a) => ({ t: 'f', n: nom, a });
  function deriver(n, x) {
    const d = (m) => deriver(m, x);
    switch (n.t) {
      case 'n': case 'c': return N(0);
      case 'v': return N(n.n === x ? 1 : 0);
      case '+': return op('+', d(n.a), d(n.b));
      case '-': return op('-', d(n.a), d(n.b));
      case 'neg': return { t: 'neg', a: d(n.a) };
      case '*': return op('+', op('*', d(n.a), n.b), op('*', n.a, d(n.b)));
      case '/': return op('/', op('-', op('*', d(n.a), n.b), op('*', n.a, d(n.b))), op('^', n.b, N(2)));
      case '^': {
        const cb = !variables(n.b).has(x), ca = !variables(n.a).has(x);
        if (cb) return op('*', op('*', n.b, op('^', n.a, op('-', n.b, N(1)))), d(n.a));
        if (n.a.t === 'c' && n.a.n === 'e') return op('*', n, d(n.b));
        if (ca) return op('*', op('*', n, fn('ln', n.a)), d(n.b));
        // a^b = e^(b ln a)
        return op('*', n, op('+', op('*', d(n.b), fn('ln', n.a)), op('/', op('*', n.b, d(n.a)), n.a)));
      }
      case 'abs': return op('*', op('/', n.a, { t: 'abs', a: n.a }), d(n.a));
      case 'f': {
        const u = n.a, du = d(u);
        let g;
        switch (n.n) {
          case 'sqrt': g = op('/', N(1), op('*', N(2), fn('sqrt', u))); break;
          case 'exp': g = fn('exp', u); break;
          case 'ln': g = op('/', N(1), u); break;
          case 'sin': g = fn('cos', u); break;
          case 'cos': g = { t: 'neg', a: fn('sin', u) }; break;
          case 'tan': g = op('^', fn('sec', u), N(2)); break;
          case 'cot': g = { t: 'neg', a: op('^', fn('csc', u), N(2)) }; break;
          case 'sec': g = op('*', fn('sec', u), fn('tan', u)); break;
          case 'csc': g = { t: 'neg', a: op('*', fn('csc', u), fn('cot', u)) }; break;
          case 'arcsin': g = op('/', N(1), fn('sqrt', op('-', N(1), op('^', u, N(2))))); break;
          case 'arccos': g = { t: 'neg', a: op('/', N(1), fn('sqrt', op('-', N(1), op('^', u, N(2))))) }; break;
          case 'arctan': g = op('/', N(1), op('+', N(1), op('^', u, N(2)))); break;
          case 'sinh': g = fn('cosh', u); break;
          case 'cosh': g = fn('sinh', u); break;
          case 'tanh': g = op('/', N(1), op('^', fn('cosh', u), N(2))); break;
          default: throw Erreur('interne');
        }
        return op('*', g, du);
      }
      default: throw Erreur('interne');
    }
  }

  // forme canonique : sommes = listes de termes (coef, facteurs), produits = coef × facteurs (base^exposant)
  function cle(n) { return JSON.stringify(n, (k, v) => (k === 's' ? undefined : v)); }
  function simplifier(n) {
    for (let i = 0; i < 6; i++) {
      const m = simp1(n);
      if (cle(m) === cle(n)) return m;
      n = m;
    }
    return n;
  }
  function simp1(n) {
    switch (n.t) {
      case 'n': case 'v': case 'c': return n;
      case 'neg': {
        const a = simp1(n.a);
        if (a.t === 'n') return N(-a.v);
        if (a.t === 'neg') return a.a;
        return { t: 'neg', a };
      }
      case 'abs': {
        const a = simp1(n.a);
        if (a.t === 'n') return N(Math.abs(a.v));
        return { t: 'abs', a };
      }
      case 'f': {
        const a = simp1(n.a);
        if (n.n === 'ln' && a.t === 'f' && a.n === 'exp') return a.a;
        if (n.n === 'ln' && a.t === 'c' && a.n === 'e') return N(1);
        if (n.n === 'exp' && estN(a, 0)) return N(1);
        if (n.n === 'ln' && estN(a, 1)) return N(0);
        if ((n.n === 'sin' || n.n === 'tan' || n.n === 'arctan' || n.n === 'arcsin' || n.n === 'sinh' || n.n === 'tanh') && estN(a, 0)) return N(0);
        if ((n.n === 'cos' || n.n === 'cosh') && estN(a, 0)) return N(1);
        return fn(n.n, a);
      }
      case '+': case '-': return reconstruireSomme(termes(n));
      case '*': case '/': return reconstruireProduit(facteurs(n));
      case '^': {
        const a = simp1(n.a), b = simp1(n.b);
        if (estN(b, 0)) return N(1);
        if (estN(b, 1)) return a;
        if (a.t === 'n' && b.t === 'n' && Number.isInteger(b.v) && Math.abs(b.v) <= 8) return N(Math.pow(a.v, b.v));
        if (estN(a, 0)) return N(0);
        if (estN(a, 1)) return N(1);
        if (a.t === '^' && a.b.t === 'n' && b.t === 'n') return op('^', a.a, N(a.b.v * b.v));
        return op('^', a, b);
      }
      default: return n;
    }
  }
  // termes d'une somme : [{ c, f }] où f est un produit sans coefficient (ou null pour une constante)
  function termes(n) {
    const liste = [];
    const ajouter = (m, s) => {
      if (m.t === '+') { ajouter(m.a, s); ajouter(m.b, s); return; }
      if (m.t === '-') { ajouter(m.a, s); ajouter(m.b, -s); return; }
      if (m.t === 'neg') { ajouter(m.a, -s); return; }
      const p = simp1(m);
      if (p.t === '+' || p.t === '-') { ajouter(p, s); return; }
      const { c, reste } = coefficient(p);
      liste.push({ c: c * s, f: reste });
    };
    ajouter(n, 1);
    // regrouper les termes semblables
    const map = new Map();
    for (const t of liste) {
      const k = t.f ? cle(t.f) : '';
      if (map.has(k)) map.get(k).c += t.c; else map.set(k, { c: t.c, f: t.f });
    }
    return pythagore([...map.values()].filter((t) => Math.abs(t.c) > 1e-14));
  }
  // a sin²(A) R + a cos²(A) R = a R
  function pythagore(ts) {
    const decomp = (t) => {
      if (!t.f) return null;
      const F = facteurs(t.f);
      for (let i = 0; i < F.liste.length; i++) {
        const x = F.liste[i];
        if (x.base.t === 'f' && (x.base.n === 'sin' || x.base.n === 'cos') && Math.abs(x.e - 2) < 1e-12) {
          const reste = F.liste.filter((_, j) => j !== i);
          return { trig: x.base.n, cleA: cle(x.base.a), cleR: JSON.stringify(reste.map((y) => [cle(y.base), y.e])) + '|' + F.c, reste: { c: F.c, liste: reste } };
        }
      }
      return null;
    };
    for (let i = 0; i < ts.length; i++) {
      const di = decomp(ts[i]);
      if (!di) continue;
      for (let j = i + 1; j < ts.length; j++) {
        const dj = decomp(ts[j]);
        if (!dj || dj.trig === di.trig || dj.cleA !== di.cleA || dj.cleR !== di.cleR || Math.abs(ts[i].c - ts[j].c) > 1e-12) continue;
        const R = di.reste.liste.length ? reconstruireProduit({ c: di.reste.c, liste: di.reste.liste.slice() }) : null;
        const { c, reste } = R ? coefficient(R) : { c: di.reste.c, reste: null };
        const nouveau = { c: ts[i].c * c, f: reste };
        const autres = ts.filter((_, k) => k !== i && k !== j);
        return pythagore(autres.concat([nouveau]));
      }
    }
    return ts;
  }
  function coefficient(p) {
    if (p.t === 'n') return { c: p.v, reste: null };
    if (p.t === 'neg') { const r = coefficient(p.a); return { c: -r.c, reste: r.reste }; }
    if (p.t === '*' && p.a.t === 'n') return { c: p.a.v, reste: p.b };
    if (p.t === '/' && p.a.t === 'n' && p.a.v !== 1) return { c: p.a.v, reste: op('/', N(1), p.b) };
    if (p.t === '/' && p.b.t === 'n') { const r = coefficient(p.a); return { c: r.c / p.b.v, reste: r.reste }; }
    return { c: 1, reste: p };
  }
  function reconstruireSomme(ts) {
    if (!ts.length) return N(0);
    // les termes non constants d'abord, la constante à la fin
    ts.sort((a, b) => (a.f ? 0 : 1) - (b.f ? 0 : 1));
    let r = null;
    for (const t of ts) {
      const abs = Math.abs(t.c);
      const terme = t.f ? (Math.abs(abs - 1) < 1e-14 ? t.f : op('*', N(abs), t.f)) : N(abs);
      if (!r) r = t.c < 0 ? { t: 'neg', a: terme } : terme;
      else r = op(t.c < 0 ? '-' : '+', r, terme);
    }
    return r;
  }
  // facteurs d'un produit : coefficient numérique et liste de (base, exposant)
  function facteurs(n) {
    let c = 1;
    const liste = [];
    const ajouter = (m, e) => {
      if (m.t === '*') { ajouter(m.a, e); ajouter(m.b, e); return; }
      if (m.t === '/') { ajouter(m.a, e); ajouter(m.b, -e); return; }
      if (m.t === 'neg') { c = -c; ajouter(m.a, e); return; }
      const p = simp1(m);
      if (p.t === 'n') { c *= Math.pow(p.v, e); return; }
      if (p.t === 'neg' || p.t === '*' || p.t === '/') { ajouter(p, e); return; }
      if (p.t === '^' && p.b.t === 'n') { liste.push({ base: p.a, e: p.b.v * e }); return; }
      if (p.t === 'f' && p.n === 'sqrt') { liste.push({ base: p.a, e: 0.5 * e, racine: true }); return; }
      liste.push({ base: p, e });
    };
    ajouter(n, 1);
    const map = new Map();
    for (const f of liste) {
      const k = cle(f.base);
      if (map.has(k)) map.get(k).e += f.e; else map.set(k, { base: f.base, e: f.e });
    }
    return { c, liste: [...map.values()].filter((f) => Math.abs(f.e) > 1e-14) };
  }
  function rang(b) {
    if (b.t === 'v') return 0;
    if (b.t === 'c') return b.n === 'pi' ? -1 : 1;
    if (b.t === 'f' && b.n === 'exp') return 3;
    if (b.t === '+' || b.t === '-') return 4;
    return 2;
  }
  function reconstruireProduit({ c, liste }) {
    if (Math.abs(c) < 1e-15) return N(0);
    liste.sort((a, b) => rang(a.base) - rang(b.base) || (a.base.t === 'v' && b.base.t === 'v' ? (a.base.n < b.base.n ? -1 : 1) : 0));
    const num = [], den = [];
    for (const f of liste) {
      const e = Math.abs(f.e);
      const p = Math.abs(e - 0.5) < 1e-14 ? fn('sqrt', f.base) : Math.abs(e - 1) < 1e-14 ? f.base : op('^', f.base, N(e));
      (f.e > 0 ? num : den).push(p);
    }
    const prod = (l, depart) => l.reduce((a, b) => (a ? op('*', a, b) : b), depart || null);
    let corps = prod(num);
    const ac = Math.abs(c);
    // coefficient fractionnaire simple : p/q
    const fr = fraction(ac, 60);
    if (den.length) {
      const d = prod(den);
      let numer = corps || N(fr ? fr[0] : ac);
      if (corps && fr && fr[0] !== 1) numer = prod(num, N(fr[0]));
      const deno = fr && fr[1] !== 1 ? op('*', N(fr[1]), d) : d;
      corps = op('/', fr ? numer : (corps ? prod(num, N(ac)) : N(ac)), deno);
    } else if (!corps) corps = N(ac);
    else if (Math.abs(ac - 1) > 1e-14) corps = prod(num, N(ac));
    return c < 0 ? { t: 'neg', a: corps } : corps;
  }

  // ---------------------------------------------------------------------------
  //  Nombres : fractions, valeurs exactes, écriture
  // ---------------------------------------------------------------------------
  function fraction(v, denMax) {
    if (!Number.isFinite(v)) return null;
    for (let q = 1; q <= (denMax || 24); q++) {
      const p = Math.round(v * q);
      if (Math.abs(p / q - v) < 1e-9 * Math.max(1, Math.abs(v))) return [p, q];
    }
    return null;
  }
  function pgcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a || 1; }
  function texFraction(p, q, barre) {
    if (q === 1) return String(p);
    if (barre) return (p < 0 ? '-' : '') + Math.abs(p) + '/' + q;
    return (p < 0 ? '-' : '') + '\\tfrac{' + Math.abs(p) + '}{' + q + '}';
  }
  const fracTex = (num, q, barre) => (barre ? num + '/' + q : '\\tfrac{' + num + '}{' + q + '}');
  // valeur exacte reconnue : entier, fraction, (p/q)π, (p/q)√n ; sinon null
  function exacte(v, opts) {
    opts = opts || {};
    if (!Number.isFinite(v)) return null;
    if (Math.abs(v) < 1e-12) return { tex: '0', v: 0 };
    const f = fraction(v, opts.denMax || 12);
    if (f) return { tex: texFraction(f[0], f[1], opts.barre), v };
    if (opts.pi !== false) {
      const g = fraction(v / Math.PI, 12);
      if (g && Math.abs(g[0]) <= 48) {
        const [p, q] = g;
        const s = p < 0 ? '-' : '', ap = Math.abs(p);
        const num = (ap === 1 ? '' : ap) + '\\pi';
        return { tex: q === 1 ? s + num : s + fracTex(num, q, opts.barre), v };
      }
    }
    // (p/q)√n, n sans facteur carré : v² = rationnel
    const c = fraction(v * v, 144);
    if (c && c[0] > 0 && c[0] * c[1] < 100000) {
      // √(a/b) = √(a b) / b
      let n = c[0] * c[1], ext = 1;
      for (let k = 2; k * k <= n; k++) while (n % (k * k) === 0) { n /= k * k; ext *= k; }
      if (n > 1 && n <= 199) {
        let p = ext, q = c[1];
        const g2 = pgcd(p, q); p /= g2; q /= g2;
        const s = v < 0 ? '-' : '';
        const num = (p === 1 ? '' : p) + '\\sqrt{' + n + '}';
        return { tex: q === 1 ? s + num : s + fracTex(num, q, opts.barre), v };
      }
    }
    return null;
  }
  function decimal(v, d, langue) {
    if (!Number.isFinite(v)) return '?';
    d = d === undefined ? 3 : d;
    let s = (+v.toFixed(d)).toString();
    if (s === '-0') s = '0';
    if (/e/.test(s)) s = v.toPrecision(3);
    return langue === 'en' ? s : s.replace('.', '{,}');
  }
  // exacte si possible, sinon décimale ; « approx » ajoute ≈ décimale à une valeur exacte non entière
  function texNombre(v, opts) {
    opts = opts || {};
    const e = opts.exact === false ? null : exacte(v, opts);
    if (e) {
      if (opts.approx && !/^-?\d+$/.test(e.tex)) return e.tex + ' \\approx ' + decimal(v, opts.d, opts.langue);
      return e.tex;
    }
    return (opts.approx === 'signe' ? '\\approx ' : '') + decimal(v, opts.d, opts.langue);
  }

  // ---------------------------------------------------------------------------
  //  LaTeX
  // ---------------------------------------------------------------------------
  const TEX_FN = { sqrt: '\\sqrt', exp: 'e^', ln: '\\ln', sin: '\\sin', cos: '\\cos', tan: '\\tan', cot: '\\cot', sec: '\\sec', csc: '\\csc', arcsin: '\\arcsin', arccos: '\\arccos', arctan: '\\arctan', sinh: '\\sinh', cosh: '\\cosh', tanh: '\\tanh' };
  const par = (s) => '\\left(' + s + '\\right)';
  function texNoeudNombre(n, langue) {
    if (n.s && !/e/.test(n.s)) return langue === 'en' ? n.s : n.s.replace('.', '{,}');
    const e = exacte(n.v, { pi: false, denMax: 12 });
    if (e && !/sqrt/.test(e.tex)) return e.tex;
    return decimal(n.v, 4, langue);
  }
  // niveau : 0 somme, 1 produit, 2 facteur, 3 base de puissance
  function tex(n, langue, niveau) {
    niveau = niveau || 0;
    const T = (m, nv) => tex(m, langue, nv);
    switch (n.t) {
      case 'n': {
        const s = texNoeudNombre(n, langue);
        return (s.startsWith('-') || s.includes('frac')) && niveau >= 2 ? par(s) : s;
      }
      case 'v': return GRECS[n.n] || n.n;
      case 'c': return n.n === 'pi' ? '\\pi' : 'e';
      case '+': {
        const s = T(n.a, 0) + ' + ' + T(n.b, 1);
        return niveau >= 1 ? par(s) : s;
      }
      case '-': {
        const s = T(n.a, 0) + ' - ' + T(n.b, 1);
        return niveau >= 1 ? par(s) : s;
      }
      case 'neg': {
        const s = '-' + T(n.a, 1);
        return niveau >= 1 ? par(s) : s;
      }
      case '*': {
        const a = n.a, b = n.b;
        let sa = T(a, 1), sb = T(b, 2);
        // produit écrit sans point, sauf nombre × nombre (ou nombre après un facteur)
        const nombreApres = b.t === 'n' || (b.t === '^' && b.a.t === 'n') || (b.t === 'neg');
        if (b.t === 'neg') sb = par(T(b, 0));
        const sep = nombreApres ? ' \\cdot ' : (/\\[a-zA-Z]+$/.test(sa) && /^[a-zA-Z]/.test(sb) ? ' ' : '');
        const s = sa + sep + sb;
        return niveau >= 2 ? par(s) : s;
      }
      case '/': {
        const s = '\\frac{' + T(n.a, 0) + '}{' + T(n.b, 0) + '}';
        return niveau >= 3 ? par(s) : s;
      }
      case '^': {
        if (n.a.t === 'c' && n.a.n === 'e') return 'e^{' + T(n.b, 0) + '}';
        if (n.a.t === 'f' && n.a.n !== 'sqrt' && n.a.n !== 'exp' && n.b.t === 'n' && n.b.v > 0 && Number.isInteger(n.b.v)) {
          // sin²(x)
          return TEX_FN[n.a.n] + '^{' + n.b.v + '}' + argFn(n.a.a, langue);
        }
        const r = n.b.t === 'n' ? fraction(n.b.v, 12) : null;
        if (r && r[1] === 2 && r[0] === 1) return '\\sqrt{' + T(n.a, 0) + '}';
        const base = T(n.a, 3);
        return base + '^{' + T(n.b, 0) + '}';
      }
      case 'abs': return '\\left|' + T(n.a, 0) + '\\right|';
      case 'f': {
        if (n.n === 'sqrt') return '\\sqrt{' + T(n.a, 0) + '}';
        if (n.n === 'exp') return 'e^{' + T(n.a, 0) + '}';
        const s = TEX_FN[n.n] + argFn(n.a, langue);
        return niveau >= 3 ? par(s) : s;
      }
      default: return '?';
    }
  }
  function argFn(a, langue) {
    const simple = a.t === 'v' || (a.t === 'n' && a.v >= 0) || (a.t === '*' && a.a.t === 'n' && a.b.t === 'v');
    const s = tex(a, langue, 0);
    return simple ? (a.t === 'v' ? ' ' + s : ' ' + s) : par(s);
  }

  // ---------------------------------------------------------------------------
  //  Petits outils numériques
  // ---------------------------------------------------------------------------
  // Gauss–Legendre à 8 points sur [a, b] (composite sur n morceaux)
  const GL_X = [-0.9602898564975363, -0.7966664774136267, -0.5255324099163290, -0.1834346424956498, 0.1834346424956498, 0.5255324099163290, 0.7966664774136267, 0.9602898564975363];
  const GL_W = [0.1012285362903763, 0.2223810344533745, 0.3137066458778873, 0.3626837833783620, 0.3626837833783620, 0.3137066458778873, 0.2223810344533745, 0.1012285362903763];
  function integrer(f, a, b, n) {
    n = n || 8;
    const h = (b - a) / n;
    let s = 0;
    for (let k = 0; k < n; k++) {
      const c = a + (k + 0.5) * h;
      for (let i = 0; i < 8; i++) s += GL_W[i] * f(c + GL_X[i] * h / 2);
    }
    return s * h / 2;
  }

  const API = { Erreur, normaliser, analyser, analyserListe, compiler, variables, valeurConstante, deriver, simplifier, tex, exacte, texNombre, decimal, fraction, integrer, GRECS };
  racine.Expr = API;
  if (typeof module === 'object' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
