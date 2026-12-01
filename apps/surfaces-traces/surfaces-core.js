/* =============================================================================
   Surfaces et traces — noyau mathématique (UQTR, MAP1007, sections 3.1 à 3.3)
   Sans dépendance : window.SurfacesNoyau dans le navigateur, require() dans
   Node (tests).

   - analyse d'une équation en x, y, z : z = f(x, y), x = g(y, z), y = h(x, z)
     (graphes) ou F(x, y, z) = 0 (surface implicite) ; arbre syntaxique,
     fonction JavaScript compilée, TeX ;
   - polynômes à plusieurs variables : identification des cylindres et des
     surfaces quadriques (tableau 3.5), forme standard, coniques (type d'une
     trace ou d'une courbe de niveau), équation simplifiée d'une trace ;
   - limites le long de chemins (section 3.2) : exactes pour une fonction
     rationnelle (on garde les termes de plus bas degré en t), numériques sinon.

   Les maillages et les traces (carrés marchants) sont dans surfaces-maillage.js.
   ============================================================================= */
'use strict';

(function (racine) {
  // ===========================================================================
  //  Erreurs : un code (traduit par l'application) et des détails
  // ===========================================================================
  function Erreur(code, details) {
    const e = new Error(code);
    e.code = code;
    e.details = details || {};
    return e;
  }

  const VARS = ['x', 'y', 'z'];
  const FONCTIONS = {
    sqrt: 'sqrt', racine: 'sqrt', exp: 'exp', ln: 'ln', log: 'ln',
    sin: 'sin', cos: 'cos', tan: 'tan', cot: 'cot', sec: 'sec', csc: 'csc',
    arcsin: 'arcsin', asin: 'arcsin', arccos: 'arccos', acos: 'arccos', arctan: 'arctan', atan: 'arctan',
    sinh: 'sinh', cosh: 'cosh', tanh: 'tanh', abs: 'abs',
  };
  const CONSTANTES = { pi: 'pi', e: 'e' };
  // noms reconnus dans une suite de lettres, du plus long au plus court (exp avant e)
  const NOMS = Object.keys(FONCTIONS).concat(Object.keys(CONSTANTES)).sort((a, b) => b.length - a.length);

  // ===========================================================================
  //  Saisie : normalisation, jetons, arbre syntaxique
  // ===========================================================================
  function normaliser(src) {
    let s = String(src == null ? '' : src).toLowerCase();
    s = s.replace(/[−‐‒–—]/g, '-')
      .replace(/[×·∙⋅]/g, '*').replace(/÷/g, '/').replace(/\*\*/g, '^')
      .replace(/²/g, '^2').replace(/³/g, '^3').replace(/⁴/g, '^4')
      .replace(/π/g, 'pi').replace(/√/g, 'sqrt')
      .replace(/[[{]/g, '(').replace(/[\]}]/g, ')')
      .replace(/(\d),(?=\d)/g, '$1.');
    // f(x, y) = …  ou  f(x,y) = …  :  z = …
    s = s.replace(/^\s*[a-z]\s*\(\s*x\s*,\s*y\s*\)\s*=/, 'z =');
    return s;
  }

  function decouper(s) {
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
          const nom = NOMS.find((n) => reste.startsWith(n));
          if (nom) {
            if (FONCTIONS[nom]) jetons.push({ k: 'fn', v: FONCTIONS[nom], pos: i + j });
            else jetons.push({ k: 'const', v: CONSTANTES[nom], pos: i + j });
            j += nom.length;
          } else {
            const l = reste[0];
            if (!VARS.includes(l)) throw Erreur('lettre', { lettre: l, pos: i + j });
            jetons.push({ k: 'var', v: l, pos: i + j });
            j++;
          }
        }
        i += mot.length;
        continue;
      }
      if ('+-*/^()|='.includes(c)) { jetons.push({ k: c, pos: i }); i++; continue; }
      throw Erreur('caractere', { car: c, pos: i });
    }
    jetons.push({ k: 'fin', pos: s.length });
    return jetons;
  }

  // Grammaire (descente récursive), avec produit sous-entendu :
  //   somme    := produit (('+' | '-') produit)*
  //   produit  := unaire (('*' | '/') unaire | puissance)*
  //   unaire   := ('-' | '+') unaire | puissance
  //   puissance:= primaire ('^' unaire)?            (à droite : e^-x^2 = e^(-(x^2)))
  //   primaire := nombre | variable | constante | fonction argument | '(' somme ')' | '|' somme '|'
  // Nœuds : n (nombre ; s = écriture tapée), v (variable), c (pi, e), + - * / ^,
  //         neg, f (fonction ; n = nom), abs.
  function Parseur(jetons) {
    let p = 0, profAbs = 0;
    const voir = () => jetons[p];
    const prendre = () => jetons[p++];

    function somme() {
      let a = produit();
      for (;;) {
        const j = voir();
        if (j.k === '+') { prendre(); a = { t: '+', a, b: produit() }; }
        else if (j.k === '-') { prendre(); a = { t: '-', a, b: produit() }; }
        else return a;
      }
    }
    const debutFacteur = (j) => j.k === 'num' || j.k === 'var' || j.k === 'const' || j.k === 'fn' || j.k === '(' ||
      (j.k === '|' && profAbs === 0);
    function produit() {
      let a = unaire();
      for (;;) {
        const j = voir();
        if (j.k === '*') { prendre(); a = { t: '*', a, b: unaire() }; }
        else if (j.k === '/') { prendre(); a = { t: '/', a, b: unaire() }; }
        else if (debutFacteur(j)) a = { t: '*', a, b: puissance(), imp: true };
        else return a;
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
      if (voir().k === '^') {
        prendre();
        if (voir().k === 'fin' || voir().k === ')') throw Erreur('exposant', { pos: voir().pos });
        return { t: '^', a: base, b: unaire() };
      }
      return base;
    }
    // sin x, sin 2x, sin xy, sin x^2 : sans parenthèses, l'argument est un produit
    // sous-entendu de nombres, de variables et de constantes (avec leurs exposants)
    function argumentNu() {
      const simple = (j) => j.k === 'num' || j.k === 'var' || j.k === 'const';
      if (!simple(voir())) throw Erreur('argument', { pos: voir().pos });
      let a = puissance();
      while (simple(voir())) a = { t: '*', a, b: puissance(), imp: true };
      return a;
    }
    function primaire() {
      const j = prendre();
      switch (j.k) {
        case 'num': return { t: 'n', v: j.v, s: j.s };
        case 'var': return { t: 'v', n: j.v };
        case 'const': return { t: 'c', n: j.v };
        case 'fn': {
          let exposant = null;
          if (voir().k === '^') {          // sin^2 x = (sin x)^2
            prendre();
            const je = voir();
            if (je.k === 'num') { prendre(); exposant = { t: 'n', v: je.v, s: je.s }; }
            else if (je.k === '(') exposant = primaire();
            else throw Erreur('exposant', { pos: je.pos });
          }
          if (voir().k === 'fin') throw Erreur('argument', { pos: voir().pos, fn: j.v });
          const arg = voir().k === '(' ? primaire() : argumentNu();
          const f = j.v === 'abs' ? { t: 'abs', a: arg } : { t: 'f', n: j.v, a: arg };
          return exposant ? { t: '^', a: f, b: exposant } : f;
        }
        case '(': {
          if (voir().k === ')') throw Erreur('vide', { pos: j.pos });
          const sauve = profAbs;
          profAbs = 0;
          const a = somme();
          profAbs = sauve;
          if (voir().k !== ')') throw Erreur('parenthese', { pos: voir().pos });
          prendre();
          return a;
        }
        case '|': {
          profAbs++;
          const a = somme();
          profAbs--;
          if (voir().k !== '|') throw Erreur('barre', { pos: voir().pos });
          prendre();
          return { t: 'abs', a };
        }
        case 'fin': throw Erreur('incomplet', { pos: j.pos });
        case ')': throw Erreur('parentheseEnTrop', { pos: j.pos });
        case '=': throw Erreur('membreVide', { pos: j.pos });
        default: throw Erreur('syntaxe', { pos: j.pos, car: j.k });
      }
    }
    return { somme, voir, prendre };
  }

  // Une saisie : « gauche = droite », ou une expression seule.
  function analyserSaisie(src) {
    const s = normaliser(src);
    if (!s.trim()) throw Erreur('vide');
    const jetons = decouper(s);
    const P = Parseur(jetons);
    if (P.voir().k === '=') throw Erreur('membreVide', { pos: 0 });
    const gauche = P.somme();
    let droite = null;
    if (P.voir().k === '=') {
      P.prendre();
      if (P.voir().k === 'fin') throw Erreur('membreVide', { pos: P.voir().pos });
      droite = P.somme();
    }
    const j = P.voir();
    if (j.k === '=') throw Erreur('deuxEgal', { pos: j.pos });
    if (j.k === ')') throw Erreur('parentheseEnTrop', { pos: j.pos });
    if (j.k !== 'fin') throw Erreur('syntaxe', { pos: j.pos });
    return { gauche, droite };
  }

  // ===========================================================================
  //  Arbres : variables, substitution, évaluation, compilation
  // ===========================================================================
  function variables(n, ens) {
    ens = ens || new Set();
    if (!n) return ens;
    if (n.t === 'v') ens.add(n.n);
    if (n.a) variables(n.a, ens);
    if (n.b) variables(n.b, ens);
    return ens;
  }
  const contient = (n, v) => variables(n).has(v);
  const N = (v, s) => ({ t: 'n', v, s });
  const estNombre = (n, v) => n.t === 'n' && (v === undefined || n.v === v);

  function substituer(n, valeurs) {
    switch (n.t) {
      case 'v': return valeurs[n.n] !== undefined ? (typeof valeurs[n.n] === 'object' ? valeurs[n.n] : N(valeurs[n.n])) : n;
      case 'n': case 'c': return n;
      default: {
        const m = Object.assign({}, n);
        if (n.a) m.a = substituer(n.a, valeurs);
        if (n.b) m.b = substituer(n.b, valeurs);
        return m;
      }
    }
  }

  const JS_FONCTIONS = {
    sqrt: 'Math.sqrt', exp: 'Math.exp', ln: 'Math.log', sin: 'Math.sin', cos: 'Math.cos', tan: 'Math.tan',
    arcsin: 'Math.asin', arccos: 'Math.acos', arctan: 'Math.atan', sinh: 'Math.sinh', cosh: 'Math.cosh', tanh: 'Math.tanh',
  };
  // x^(p/q) avec q impair : racine réelle d'un nombre négatif (x^(1/3) = racine cubique)
  function racineImpaire(a, p, q) {
    const r = Math.pow(Math.abs(a), p / q);
    return a < 0 && p % 2 !== 0 ? -r : r;
  }
  // exposant constant rationnel p/q (nombre, fraction de nombres, opposé) : [p, q] ou null
  function exposantRationnel(n) {
    if (n.t === 'n') { const f = fractionSimple(n.v, 1000); return f; }
    if (n.t === 'neg') { const f = exposantRationnel(n.a); return f ? [-f[0], f[1]] : null; }
    if (n.t === '/' && n.a.t === 'n' && n.b.t === 'n' && Number.isInteger(n.a.v) && Number.isInteger(n.b.v) && n.b.v !== 0) {
      const g = pgcd(n.a.v, n.b.v);
      return [n.a.v / g, n.b.v / g];
    }
    return null;
  }
  function js(n) {
    switch (n.t) {
      case 'n': return '(' + n.v + ')';
      case 'v': return n.n;
      case 'c': return n.n === 'pi' ? 'Math.PI' : 'Math.E';
      case '+': return '(' + js(n.a) + '+' + js(n.b) + ')';
      case '-': return '(' + js(n.a) + '-' + js(n.b) + ')';
      case '*': return '(' + js(n.a) + '*' + js(n.b) + ')';
      case '/': return '(' + js(n.a) + '/' + js(n.b) + ')';
      case 'neg': return '(-' + js(n.a) + ')';
      case 'abs': return 'Math.abs(' + js(n.a) + ')';
      case '^': {
        const r = estConstant(n.b) ? exposantRationnel(n.b) : null;
        if (r && Number.isInteger(r[0]) && r[1] === 1) {
          const k = r[0];
          if (k === 2) return '(function(u){return u*u;})(' + js(n.a) + ')';
          return 'Math.pow(' + js(n.a) + ',' + k + ')';
        }
        if (r && r[1] % 2 === 1) return 'R(' + js(n.a) + ',' + r[0] + ',' + r[1] + ')';
        return 'Math.pow(' + js(n.a) + ',' + js(n.b) + ')';
      }
      case 'f':
        if (n.n === 'cot') return '(1/Math.tan(' + js(n.a) + '))';
        if (n.n === 'sec') return '(1/Math.cos(' + js(n.a) + '))';
        if (n.n === 'csc') return '(1/Math.sin(' + js(n.a) + '))';
        return JS_FONCTIONS[n.n] + '(' + js(n.a) + ')';
      default: throw Erreur('interne');
    }
  }
  // Fonction compilée des variables noms (par défaut x, y, z). Le code est produit
  // à partir de l'arbre (noms permis seulement), jamais à partir du texte tapé.
  function compiler(n, noms) {
    noms = noms || VARS;
    // eslint-disable-next-line no-new-func
    const f = new Function('R', ...noms, '"use strict"; return ' + js(n) + ';');
    return (...args) => f(racineImpaire, ...args);
  }
  function estConstant(n) { return variables(n).size === 0; }
  function evaluer(n, valeurs) {
    valeurs = valeurs || {};
    return compiler(n, VARS)(valeurs.x, valeurs.y, valeurs.z);
  }

  // ===========================================================================
  //  Nombres : fractions simples, écriture (virgule décimale en français)
  // ===========================================================================
  function pgcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a || 1; }

  // p/q (q ≤ denMax) égal à v à 1e-9 près (fractions continues), sinon null
  function fractionSimple(v, denMax) {
    denMax = denMax || 100;
    if (!Number.isFinite(v)) return null;
    if (Number.isInteger(v)) return [v, 1];
    const tol = 1e-9 * Math.max(1, Math.abs(v));
    let x = v, h0 = 0, h1 = 1, k0 = 1, k1 = 0;
    for (let i = 0; i < 24; i++) {
      const a = Math.floor(x);
      const h2 = a * h1 + h0, k2 = a * k1 + k0;
      if (k2 > denMax) break;
      h0 = h1; h1 = h2; k0 = k1; k1 = k2;
      if (Math.abs(v - h1 / k1) <= tol) return [h1, k1];
      const f = x - a;
      if (f < 1e-13) break;
      x = 1 / f;
    }
    return null;
  }
  // décimal court : au plus d décimales (0,25 ; 2,7225)
  function decimalesCourtes(v, d) {
    d = d === undefined ? 4 : d;
    for (let k = 0; k <= d; k++) {
      const p = Math.pow(10, k), w = v * p;
      if (Math.abs(w - Math.round(w)) <= 1e-9 * Math.max(1, Math.abs(w))) return k;
    }
    return -1;
  }
  // Écriture d'un nombre (texte ou TeX) : entiers exacts, sinon sig chiffres significatifs.
  function ecrireNombre(v, langue, opts) {
    opts = opts || {};
    const sig = opts.sig || 4;
    if (!Number.isFinite(v)) return v > 0 ? (opts.tex ? '\\infty' : '∞') : v < 0 ? (opts.tex ? '-\\infty' : '−∞') : '?';
    if (Math.abs(v) < 1e-12) v = 0;
    let s;
    const a = Math.abs(v);
    if (Number.isInteger(v) && a < 1e15) s = String(v);
    else if (a >= 1e6 || a < 1e-4) {
      const [m, e] = v.toExponential(sig - 1).split('e');
      const mm = String(+m);
      if (opts.tex) return (langue === 'fr' ? mm.replace('.', '{,}') : mm) + ' \\times 10^{' + (+e) + '}';
      return (langue === 'fr' ? mm.replace('.', ',') : mm) + ' × 10^' + (+e);
    } else s = String(+v.toPrecision(Math.max(sig, Math.ceil(Math.log10(a + 1e-300)) + 1)));
    if (opts.approx && !Number.isInteger(v) && Math.abs(+s - v) > 1e-12 * Math.max(1, a)) opts.approx.vrai = true;
    if (langue === 'fr') s = s.replace('.', opts.tex ? '{,}' : ',');
    if (!opts.tex) s = s.replace('-', '−');
    return s;
  }
  // nombre « joli » en TeX : entier, petite fraction ou décimal
  function texNombreJoli(v, langue, ctx) {
    if (Number.isInteger(v) || Math.abs(v - Math.round(v)) < 1e-11 * Math.max(1, Math.abs(v))) return String(Math.round(v));
    const f = fractionSimple(v, 100);
    const dec = decimalesCourtes(v, 4);
    if (f && (f[1] <= 12 || dec < 0)) {
      const s = '\\frac{' + Math.abs(f[0]) + '}{' + f[1] + '}';
      return f[0] < 0 ? '-' + s : s;
    }
    return ecrireNombre(v, langue, { tex: true, sig: 4, approx: ctx && ctx.approx });
  }

  // ===========================================================================
  //  TeX d'un arbre
  //  niveau : 0 = somme permise ; 1 = terme d'un produit (somme entre parenthèses) ;
  //           2 = base d'une puissance (tout ce qui n'est pas atomique entre parenthèses)
  // ===========================================================================
  const TEX_FONCTIONS = {
    sin: '\\sin', cos: '\\cos', tan: '\\tan', cot: '\\cot', sec: '\\sec', csc: '\\csc',
    arcsin: '\\arcsin', arccos: '\\arccos', arctan: '\\arctan', sinh: '\\sinh', cosh: '\\cosh', tanh: '\\tanh', ln: '\\ln',
  };
  const parens = (s) => '\\left(' + s + '\\right)';
  function texArbre(n, langue, ctx) { return tx(n, 0, { langue: langue || 'fr', approx: ctx && ctx.approx }); }
  function texNombreNoeud(n, ctx) {
    if (n.s !== undefined) return ctx.langue === 'fr' ? n.s.replace('.', '{,}') : n.s;
    if (n.v < 0) return '-' + texNombreJoli(-n.v, ctx.langue, ctx);
    return texNombreJoli(n.v, ctx.langue, ctx);
  }
  function termesSomme(n, signe, liste) {
    if (n.t === '+') { termesSomme(n.a, signe, liste); termesSomme(n.b, signe, liste); }
    else if (n.t === '-') { termesSomme(n.a, signe, liste); termesSomme(n.b, -signe, liste); }
    else if (n.t === 'neg') termesSomme(n.a, -signe, liste);
    else if (n.t === 'n' && n.v < 0) liste.push([-signe, N(-n.v)]);
    else liste.push([signe, n]);
  }
  function facteursProduit(n, liste) {
    if (n.t === '*') { facteursProduit(n.a, liste); facteursProduit(n.b, liste); }
    else liste.push(n);
    return liste;
  }
  function tx(n, niveau, ctx) {
    switch (n.t) {
      case 'n': {
        const s = texNombreNoeud(n, ctx);
        return (s[0] === '-' && niveau >= 1) ? parens(s) : s;
      }
      case 'v': return n.n;
      case 'c': return n.n === 'pi' ? '\\pi' : 'e';
      case 'poly': {
        const s = texPoly(n.P, n.V || VARS, ctx);
        const nb = n.P.size;
        if (nb > 1 && niveau >= 1) return parens(s);
        if (nb === 1 && niveau >= 2 && !/^[a-z]$/.test(s) && !/^\d+$/.test(s)) return parens(s);
        if (nb === 1 && niveau >= 1 && s[0] === '-') return parens(s);
        return s;
      }
      case '+': case '-': case 'neg': {
        const liste = [];
        termesSomme(n, 1, liste);
        let s = '';
        liste.forEach(([sg, m], i) => {
          const t = tx(m, 1, ctx);
          if (i === 0) s += (sg < 0 ? '-' : '') + t;
          else s += (sg < 0 ? ' - ' : ' + ') + t;
        });
        return niveau >= 1 ? parens(s) : s;
      }
      case '*': {
        const fs = facteursProduit(n, []);
        let s = '';
        fs.forEach((f, i) => {
          // sin x y serait ambigu : parenthèses si un facteur autre qu'une fonction suit
          const suivant = fs[i + 1];
          const t = f.t === 'f' && suivant && suivant.t !== 'f' ? texFonction(f, ctx, 1, true) : tx(f, 1, ctx);
          if (i > 0 && /^\d/.test(t)) s += ' \\cdot ';
          s += t;
        });
        return niveau >= 2 ? parens(s) : s;
      }
      case '/': {
        const s = '\\frac{' + tx(n.a, 0, ctx) + '}{' + tx(n.b, 0, ctx) + '}';
        return niveau >= 2 ? parens(s) : s;
      }
      case '^': {
        if (n.a.t === 'c' && n.a.n === 'e') return 'e^{' + tx(n.b, 0, ctx) + '}';
        return tx(n.a, 2, ctx) + '^{' + tx(n.b, 0, ctx) + '}';
      }
      case 'f': return texFonction(n, ctx, niveau, false);
      case 'abs': return '\\left|' + tx(n.a, 0, ctx) + '\\right|';
      default: return '?';
    }
  }
  function texFonction(n, ctx, niveau, forcerParentheses) {
    let s;
    if (n.n === 'sqrt') s = '\\sqrt{' + tx(n.a, 0, ctx) + '}';
    else if (n.n === 'exp') s = 'e^{' + tx(n.a, 0, ctx) + '}';
    else {
      const a = n.a;
      const atome = !forcerParentheses && (a.t === 'v' || a.t === 'c' || (a.t === 'n' && a.v >= 0));
      s = TEX_FONCTIONS[n.n] + (atome ? ' ' + tx(a, 2, ctx) : parens(tx(a, 0, ctx)));
    }
    return niveau >= 2 ? parens(s) : s;
  }
  function texEquation(eq, langue) {
    const ctx = { langue: langue || 'fr' };
    return tx(eq.gauche, 0, ctx) + (eq.droite ? ' = ' + tx(eq.droite, 0, ctx) : '');
  }

  // ===========================================================================
  //  Polynômes à plusieurs variables : Map « e1,e2,… » → coefficient (nombre)
  // ===========================================================================
  const cle = (exps) => exps.join(',');
  const exps = (k) => k.split(',').map(Number);
  function polyConst(c, n) { const P = new Map(); if (c !== 0) P.set(cle(new Array(n).fill(0)), c); return P; }
  function polyVar(i, n) { const e = new Array(n).fill(0); e[i] = 1; return new Map([[cle(e), 1]]); }
  function polyAjouter(P, Q, s) {
    s = s === undefined ? 1 : s;
    const R = new Map(P);
    for (const [k, c] of Q) {
      const v = (R.get(k) || 0) + s * c;
      if (v === 0) R.delete(k); else R.set(k, v);
    }
    return R;
  }
  function polyEchelle(P, s) { const R = new Map(); if (s === 0) return R; for (const [k, c] of P) R.set(k, c * s); return R; }
  function polyMul(P, Q) {
    const R = new Map();
    for (const [k1, c1] of P) {
      const e1 = exps(k1);
      for (const [k2, c2] of Q) {
        const e2 = exps(k2);
        const k = cle(e1.map((e, i) => e + e2[i]));
        const v = (R.get(k) || 0) + c1 * c2;
        if (v === 0) R.delete(k); else R.set(k, v);
      }
    }
    return R;
  }
  function polyPuissance(P, k, n) {
    let R = polyConst(1, n);
    for (let i = 0; i < k; i++) R = polyMul(R, P);
    return R;
  }
  function polyDegre(P) { let d = -Infinity; for (const k of P.keys()) d = Math.max(d, exps(k).reduce((a, b) => a + b, 0)); return d; }
  function polyDegreEn(P, i) { let d = -Infinity; for (const k of P.keys()) d = Math.max(d, exps(k)[i]); return d; }
  function polyCoef(P, e) { return P.get(cle(e)) || 0; }
  function polyMax(P) { let m = 0; for (const c of P.values()) m = Math.max(m, Math.abs(c)); return m; }
  // coefficients négligeables (erreurs d'arrondi) retirés
  function polyNettoyer(P, tol) {
    const m = polyMax(P), R = new Map();
    tol = (tol || 1e-11) * Math.max(m, 1e-300);
    for (const [k, c] of P) if (Math.abs(c) > tol) R.set(k, Math.abs(c - Math.round(c)) < 1e-12 * Math.max(1, Math.abs(c)) ? Math.round(c) : c);
    return R;
  }
  function polyEvaluer(P, valeurs) {
    let s = 0;
    for (const [k, c] of P) {
      const e = exps(k);
      let t = c;
      e.forEach((ei, i) => { if (ei) t *= Math.pow(valeurs[i], ei); });
      s += t;
    }
    return s;
  }
  // Fixe la variable i à la valeur v : polynôme des autres variables
  function polyFixer(P, i, v) {
    const R = new Map();
    for (const [k, c] of P) {
      const e = exps(k);
      const t = c * Math.pow(v, e[i]);
      e.splice(i, 1);
      const kk = cle(e);
      const s = (R.get(kk) || 0) + t;
      if (s === 0) R.delete(kk); else R.set(kk, s);
    }
    return polyNettoyer(R, 1e-12);
  }

  // Polynôme de l'arbre en les variables noms (null si ce n'en est pas un)
  const DEGRE_MAX = 12;
  function polyDe(n, noms) {
    noms = noms || VARS;
    const nv = noms.length;
    function p(m) {
      switch (m.t) {
        case 'n': return polyConst(m.v, nv);
        case 'c': return polyConst(m.n === 'pi' ? Math.PI : Math.E, nv);
        case 'v': { const i = noms.indexOf(m.n); return i < 0 ? null : polyVar(i, nv); }
        case 'poly': return m.P;
        case '+': case '-': {
          const A = p(m.a); if (!A) return null;
          const B = p(m.b); if (!B) return null;
          return polyAjouter(A, B, m.t === '+' ? 1 : -1);
        }
        case 'neg': { const A = p(m.a); return A ? polyEchelle(A, -1) : null; }
        case '*': {
          const A = p(m.a); if (!A) return null;
          const B = p(m.b); if (!B) return null;
          const R = polyMul(A, B);
          return R.size > 400 ? null : R;
        }
        case '/': {
          const B = p(m.b);
          if (!B || polyDegre(B) > 0 || B.size === 0) return null;
          const A = p(m.a); if (!A) return null;
          return polyEchelle(A, 1 / B.values().next().value);
        }
        case '^': {
          if (!estConstant(m.b)) return null;
          const k = evaluer(m.b);
          if (!Number.isInteger(k) || k < 0 || k > DEGRE_MAX) {
            if (estConstant(m.a) && Number.isFinite(Math.pow(evaluer(m.a), k))) return polyConst(evaluer(m), nv);
            return null;
          }
          const A = p(m.a); if (!A) return null;
          if (polyDegre(A) * k > DEGRE_MAX) return null;
          return polyPuissance(A, k, nv);
        }
        default:
          if (estConstant(m)) { const v = evaluer(m); return Number.isFinite(v) ? polyConst(v, nv) : null; }
          return null;
      }
    }
    const R = p(n);
    return R ? polyNettoyer(R, 1e-13) : null;
  }

  // Fraction rationnelle {N, D} de l'arbre (null si ce n'en est pas une)
  function ratDe(n, noms) {
    noms = noms || VARS;
    const nv = noms.length;
    const un = polyConst(1, nv);
    function r(m) {
      const P = (m.t === '/' || m.t === '^' || m.t === '+' || m.t === '-' || m.t === '*' || m.t === 'neg') ? null : polyDe(m, noms);
      if (P) return { N: P, D: un };
      switch (m.t) {
        case '+': case '-': {
          const A = r(m.a); if (!A) return null;
          const B = r(m.b); if (!B) return null;
          const s = m.t === '+' ? 1 : -1;
          if (A.D === un && B.D === un) return { N: polyAjouter(A.N, B.N, s), D: un };
          return { N: polyAjouter(polyMul(A.N, B.D), polyMul(B.N, A.D), s), D: polyMul(A.D, B.D) };
        }
        case 'neg': { const A = r(m.a); return A ? { N: polyEchelle(A.N, -1), D: A.D } : null; }
        case '*': {
          const A = r(m.a); if (!A) return null;
          const B = r(m.b); if (!B) return null;
          return { N: polyMul(A.N, B.N), D: A.D === un && B.D === un ? un : polyMul(A.D, B.D) };
        }
        case '/': {
          const A = r(m.a); if (!A) return null;
          const B = r(m.b); if (!B) return null;
          if (B.N.size === 0) return null;
          return { N: polyMul(A.N, B.D), D: polyMul(A.D, B.N) };
        }
        case '^': {
          if (!estConstant(m.b)) return null;
          const k = evaluer(m.b);
          if (!Number.isInteger(k) || Math.abs(k) > DEGRE_MAX) return null;
          const A = r(m.a); if (!A) return null;
          if (k >= 0) return { N: polyPuissance(A.N, k, nv), D: polyPuissance(A.D, k, nv) };
          if (A.N.size === 0) return null;
          return { N: polyPuissance(A.D, -k, nv), D: polyPuissance(A.N, -k, nv) };
        }
        default: return null;
      }
    }
    const R = r(n);
    if (!R) return null;
    if (polyDegre(R.N) > 3 * DEGRE_MAX || polyDegre(R.D) > 3 * DEGRE_MAX) return null;
    return { N: polyNettoyer(R.N, 1e-13), D: R.D === un ? un : polyNettoyer(R.D, 1e-13) };
  }

  // ---------------------------------------------------------------------------
  //  TeX d'un polynôme : degrés décroissants, x avant y avant z ; constante à la
  //  fin, sauf pour éviter un signe « − » en tête (z = 3 − 2y, z = 4 − y²).
  //  Coefficients : entiers, petites fractions (y²/9), décimaux courts (0,37x).
  // ---------------------------------------------------------------------------
  function texMonome(e, noms) {
    let s = '';
    const ordre = noms.map((_, i) => i);
    const im = noms.indexOf('m');
    if (im > 0) { ordre.splice(im, 1); ordre.unshift(im); }     // m²x, comme dans le manuel
    ordre.forEach((i) => { const k = e[i]; if (k === 1) s += noms[i]; else if (k > 1) s += noms[i] + '^{' + k + '}'; });
    return s;
  }
  function texCoefTerme(c, m, langue, ctx) {
    // c > 0 ; m : TeX du monôme ('' pour une constante)
    if (m === '') return texNombreJoli(c, langue, ctx);
    if (Math.abs(c - 1) < 1e-12) return m;
    if (Number.isInteger(c) || Math.abs(c - Math.round(c)) < 1e-11 * c) return Math.round(c) + m;
    const f = fractionSimple(c, 100);
    const dec = decimalesCourtes(c, 4);
    if (f && (f[1] <= 12 || dec < 0)) return '\\frac{' + (f[0] === 1 ? '' : f[0]) + m + '}{' + f[1] + '}';
    const inv = 1 / c;
    if (c < 1 && decimalesCourtes(inv, 4) >= 0) return '\\frac{' + m + '}{' + ecrireNombre(inv, langue, { tex: true, sig: 6 }) + '}';
    return ecrireNombre(c, langue, { tex: true, sig: 4, approx: ctx && ctx.approx }) + m;
  }
  function termesOrdonnes(P, noms) {
    const T = [...P.entries()].map(([k, c]) => ({ e: exps(k), c })).filter((t) => t.c !== 0);
    T.sort((A, B) => {
      const dA = A.e.reduce((a, b) => a + b, 0), dB = B.e.reduce((a, b) => a + b, 0);
      if (dA !== dB) return dB - dA;
      if ((A.c > 0) !== (B.c > 0)) return A.c > 0 ? -1 : 1;     // y² − x² plutôt que −x² + y²
      for (let i = 0; i < A.e.length; i++) if (A.e[i] !== B.e[i]) return B.e[i] - A.e[i];
      return 0;
    });
    // la constante devant si le terme de tête est négatif et la constante positive
    if (T.length > 1) {
      const der = T[T.length - 1];
      if (der.e.every((k) => k === 0) && der.c > 0 && T[0].c < 0) { T.pop(); T.unshift(der); }
    }
    return T;
  }
  function texPoly(P, noms, ctx) {
    ctx = ctx || { langue: 'fr' };
    noms = noms || VARS;
    const T = termesOrdonnes(P, noms);
    if (!T.length) return '0';
    let s = '';
    T.forEach((t, i) => {
      const corps = texCoefTerme(Math.abs(t.c), texMonome(t.e, noms), ctx.langue, ctx);
      if (i === 0) s += (t.c < 0 ? '-' : '') + corps;
      else s += (t.c < 0 ? ' - ' : ' + ') + corps;
    });
    return s;
  }
  // « partie variable = constante », de préférence avec plus de termes positifs que négatifs
  function texEquationPoly(P, noms, ctx) {
    ctx = ctx || { langue: 'fr' };
    const zero = cle(new Array(noms.length).fill(0));
    const c0 = P.get(zero) || 0;
    let V = new Map(P); V.delete(zero);
    if (!V.size) return null;
    let droite = -c0;
    // on garde le côté qui a le moins de termes négatifs, puis une constante positive
    // (y² − x² = 1 plutôt que x² − y² = −1), puis un terme de tête positif
    const T = termesOrdonnes(V, noms);
    const negatifs = T.filter((t) => t.c < 0).length, positifs = T.length - negatifs;
    const retourner = negatifs > positifs ||
      (negatifs === positifs && (droite < 0 || (droite === 0 && T[0].c < 0)));
    if (retourner) {
      V = polyEchelle(V, -1);
      droite = -droite;
    }
    return texPoly(V, noms, ctx) + ' = ' + (droite < 0 ? '-' + texNombreJoli(-droite, ctx.langue, ctx) : texNombreJoli(droite, ctx.langue, ctx));
  }

  // ===========================================================================
  //  Simplification (équation d'une trace) : constantes calculées, sous-arbres
  //  polynomiaux réécrits (√(9 − 1² − y²) → √(8 − y²)), x·1, x + 0, x^1…
  // ===========================================================================
  function simplifier(n, noms) {
    noms = noms || VARS;
    if (n.t === 'n' || n.t === 'v') return n;
    if (estConstant(n)) {
      if (n.t === 'c') return n;
      const v = evaluer(n);
      if (!Number.isFinite(v)) return n;
      return N(v);
    }
    const P = polyDe(n, noms);
    if (P) return { t: 'poly', P, V: noms };
    const m = Object.assign({}, n);
    if (n.a) m.a = simplifier(n.a, noms);
    if (n.b) m.b = simplifier(n.b, noms);
    // petits nettoyages
    if (m.t === '*' && (estNombre(m.a, 1))) return m.b;
    if (m.t === '*' && (estNombre(m.b, 1))) return m.a;
    if (m.t === '^' && estNombre(m.b, 1)) return m.a;
    if (m.t === '/' && estNombre(m.b, 1)) return m.a;
    if (m.t === 'neg' && m.a.t === 'neg') return m.a.a;
    return m;
  }

  // ===========================================================================
  //  Valeurs propres d'une matrice symétrique (Jacobi) : { vals, vecs (colonnes) }
  // ===========================================================================
  function jacobi(A) {
    const n = A.length;
    const a = A.map((l) => l.slice());
    const V = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
    for (let iter = 0; iter < 60; iter++) {
      let p = 0, q = 1, max = 0;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.abs(a[i][j]) > max) { max = Math.abs(a[i][j]); p = i; q = j; }
      if (max < 1e-14) break;
      const theta = (a[q][q] - a[p][p]) / (2 * a[p][q]);
      const t = Math.sign(theta || 1) / (Math.abs(theta) + Math.sqrt(theta * theta + 1));
      const c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) {
        const akp = a[k][p], akq = a[k][q];
        a[k][p] = c * akp - s * akq; a[k][q] = s * akp + c * akq;
      }
      for (let k = 0; k < n; k++) {
        const apk = a[p][k], aqk = a[q][k];
        a[p][k] = c * apk - s * aqk; a[q][k] = s * apk + c * aqk;
      }
      for (let k = 0; k < n; k++) {
        const vkp = V[k][p], vkq = V[k][q];
        V[k][p] = c * vkp - s * vkq; V[k][q] = s * vkp + c * vkq;
      }
    }
    return { vals: a.map((l, i) => l[i]), vecs: V };
  }

  // Partie quadratique (A symétrique), linéaire (b) et constante d'un polynôme de degré ≤ 2
  function formeQuadratique(P, n) {
    const A = Array.from({ length: n }, () => new Array(n).fill(0)), b = new Array(n).fill(0);
    let c = 0;
    for (const [k, v] of P) {
      const e = exps(k), d = e.reduce((s, x) => s + x, 0);
      if (d === 0) c += v;
      else if (d === 1) b[e.indexOf(1)] += v;
      else {
        const i = e.indexOf(2);
        if (i >= 0) A[i][i] += v;
        else { const [p, q] = e.map((x, j) => (x === 1 ? j : -1)).filter((j) => j >= 0); A[p][q] += v / 2; A[q][p] += v / 2; }
      }
    }
    return { A, b, c };
  }

  // Réduction d'une forme quadratique : coordonnées principales u = Vᵀ x,
  // Σ λ_k (u_k − u0_k)² (λ_k ≠ 0) + β w + d = 0, w unitaire dans le noyau.
  function reduire(P, n) {
    const { A, b, c } = formeQuadratique(P, n);
    const echelle = Math.max(polyMax(P), 1e-300);
    const tol = 1e-11 * echelle;
    const { vals, vecs } = jacobi(A);
    const col = (k) => vecs.map((l) => l[k]);
    const bp = vals.map((_, k) => col(k).reduce((s, v, i) => s + v * b[i], 0));
    let d = c;
    const nonNuls = [], nuls = [];
    vals.forEach((l, k) => { if (Math.abs(l) > tol) { nonNuls.push(k); d -= bp[k] * bp[k] / (4 * l); } else nuls.push(k); });
    // partie linéaire restante (dans le noyau de A)
    const lin = new Array(n).fill(0);
    nuls.forEach((k) => { const v = col(k); for (let i = 0; i < n; i++) lin[i] += bp[k] * v[i]; });
    const beta = Math.hypot(...lin);
    return { A, b, c, vals, vecs, col, bp, d: Math.abs(d) < tol ? 0 : d, nonNuls, nuls, lin, beta: beta < tol ? 0 : beta, tol };
  }
  // direction alignée sur un axe de coordonnées ? (indice, sinon -1)
  function axeDe(v) {
    const m = Math.hypot(...v);
    if (!(m > 0)) return -1;
    for (let i = 0; i < v.length; i++) if (Math.abs(Math.abs(v[i]) / m - 1) < 1e-7) return i;
    return -1;
  }

  // ---------------------------------------------------------------------------
  //  Surfaces quadriques (et dégénérées) : polynôme de degré ≤ 2 en x, y, z.
  //  type : ellipsoide, sphere, cone, hyperboloide1, hyperboloide2,
  //  paraboloideElliptique, paraboloideHyperbolique, cylindreElliptique,
  //  cylindreHyperbolique, cylindreParabolique, plan, plansSecants,
  //  plansParalleles, droite, point, vide, espace.
  //  axe : indice de l'axe (0, 1, 2) de la surface quand il est parallèle à un
  //  axe de coordonnées (-1 sinon) ; circulaire : sections circulaires.
  // ---------------------------------------------------------------------------
  function classerQuadrique(P) {
    const res0 = classerQuadrique0(P);
    if (!res0) return null;
    if (res0.aligne && res0.axe >= 0) {
      const { b } = formeQuadratique(P, 3);
      const m = Math.max(polyMax(P), 1e-300);
      res0.surAxe = [0, 1, 2].every((i) => i === res0.axe || Math.abs(b[i]) < 1e-12 * m);
    } else res0.surAxe = false;
    return res0;
  }
  function classerQuadrique0(P) {
    const deg = polyDegre(P);
    if (deg > 2) return null;
    const R = reduire(P, 3);
    const { vals, nonNuls, d, beta, tol } = R;
    const res = { rang: nonNuls.length, axe: -1, circulaire: false, aligne: croisementsNuls(R.A) };
    const signes = nonNuls.map((k) => Math.sign(vals[k]));
    const egaux = (i, j) => Math.abs(vals[i] - vals[j]) < 1e-9 * Math.max(Math.abs(vals[i]), Math.abs(vals[j]));
    if (res.rang === 0) {
      if (Math.hypot(...R.b) > tol) return Object.assign(res, { type: 'plan' });
      return Object.assign(res, { type: Math.abs(R.c) < tol ? 'espace' : 'vide' });
    }
    if (res.rang === 3) {
      let pos = signes.filter((s) => s > 0).length;
      let dd = d, sg = signes.slice();
      if (pos < 2) { pos = 3 - pos; dd = -dd; sg = sg.map((s) => -s); }
      if (pos === 3) {
        if (dd < 0) {
          const sphere = egaux(0, 1) && egaux(1, 2);
          return Object.assign(res, { type: sphere ? 'sphere' : 'ellipsoide', centre: centreQuadrique(R) });
        }
        return Object.assign(res, { type: dd === 0 ? 'point' : 'vide', centre: centreQuadrique(R) });
      }
      // deux signes + et un signe − : l'axe est la direction du signe isolé
      const k = nonNuls[sg.indexOf(-1)];
      const autres = nonNuls.filter((j) => j !== k);
      res.axe = axeDe(R.col(k));
      res.circulaire = egaux(autres[0], autres[1]);
      res.centre = centreQuadrique(R);
      if (dd === 0) return Object.assign(res, { type: 'cone' });
      return Object.assign(res, { type: dd < 0 ? 'hyperboloide1' : 'hyperboloide2' });
    }
    if (res.rang === 2) {
      const [i, j] = nonNuls;
      const memeSigne = signes[0] === signes[1];
      const k = R.nuls[0];
      if (beta > 0) {
        res.axe = axeDe(R.lin);
        res.circulaire = memeSigne && egaux(i, j);
        return Object.assign(res, { type: memeSigne ? 'paraboloideElliptique' : 'paraboloideHyperbolique' });
      }
      res.axe = axeDe(R.col(k));            // génératrices
      if (memeSigne) {
        const dd = signes[0] > 0 ? d : -d;
        if (dd < 0) { res.circulaire = egaux(i, j); return Object.assign(res, { type: 'cylindreElliptique' }); }
        return Object.assign(res, { type: dd === 0 ? 'droite' : 'vide' });
      }
      return Object.assign(res, { type: d === 0 ? 'plansSecants' : 'cylindreHyperbolique' });
    }
    // rang 1
    const k = nonNuls[0];
    if (beta > 0) {
      // génératrices : orthogonales à la direction du carré et à la partie linéaire
      const u = R.col(k), w = R.lin;
      const g = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
      res.axe = axeDe(g);
      return Object.assign(res, { type: 'cylindreParabolique' });
    }
    const r = -d / vals[k];
    return Object.assign(res, { type: r > 0 ? 'plansParalleles' : r === 0 ? 'plan' : 'vide' });
  }
  function croisementsNuls(A) {
    const m = Math.max(...A.map((l) => Math.max(...l.map(Math.abs))), 1e-300);
    for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) if (Math.abs(A[i][j]) > 1e-12 * m) return false;
    return true;
  }
  // centre (Ax + b/2 = 0) quand A est inversible
  function centreQuadrique(R) {
    const n = R.vals.length;
    const x = new Array(n).fill(0);
    R.nonNuls.forEach((k) => {
      const v = R.col(k), coef = -R.bp[k] / (2 * R.vals[k]);
      for (let i = 0; i < n; i++) x[i] += coef * v[i];
    });
    return x.map((v) => (Math.abs(v) < 1e-12 ? 0 : v));
  }

  // ---------------------------------------------------------------------------
  //  Forme standard (quadrique sans terme croisé), comme dans le manuel :
  //  -x² + y²/4 - z²/2 = 1 ; y - 1 = (x - 3)² + 2z² ; z²/c² = x²/a² + y²/b².
  // ---------------------------------------------------------------------------
  function texCarreDecale(i, centre, langue) {
    const v = VARS[i], c = centre;
    if (Math.abs(c) < 1e-12) return v + '^{2}';
    return parens(v + (c > 0 ? ' - ' : ' + ') + texNombreJoli(Math.abs(c), langue)) + '^{2}';
  }
  function texLineaireDecale(i, w0, langue) {
    const v = VARS[i];
    if (Math.abs(w0) < 1e-12) return v;
    return v + (w0 > 0 ? ' - ' : ' + ') + texNombreJoli(Math.abs(w0), langue);
  }
  function termeCarre(i, coef, centre, langue) {
    // coef > 0 : coef (x_i − c)²  écrit  (x − c)²/(1/coef)  ou  k (x − c)²
    const carre = texCarreDecale(i, centre, langue);
    if (Math.abs(coef - 1) < 1e-12) return carre;
    const inv = 1 / coef;
    if (coef < 1 && (Number.isInteger(+inv.toFixed(9)) || decimalesCourtes(inv, 4) >= 0)) return '\\frac{' + carre + '}{' + texNombreJoli(inv, langue) + '}';
    const f = fractionSimple(coef, 100);
    if (f && f[1] > 1) return '\\frac{' + f[0] + carre + '}{' + f[1] + '}';
    return texNombreJoli(coef, langue) + carre;
  }
  function formeStandard(P, Q, langue) {
    if (!Q || !Q.aligne) return null;
    const { A, b, c } = formeQuadratique(P, 3);
    const lam = [A[0][0], A[1][1], A[2][2]];
    const tol = 1e-9 * Math.max(polyMax(P), 1e-300);
    const carres = [0, 1, 2].filter((i) => Math.abs(lam[i]) > tol);
    const lineaires = [0, 1, 2].filter((i) => Math.abs(lam[i]) <= tol && Math.abs(b[i]) > tol);
    const centre = [0, 1, 2].map((i) => (carres.includes(i) ? -b[i] / (2 * lam[i]) : 0));
    let d = c;
    carres.forEach((i) => { d -= b[i] * b[i] / (4 * lam[i]); });
    if (Math.abs(d) < tol) d = 0;
    const joindre = (termes) => termes.reduce((s, [sg, t], k) => s + (k === 0 ? (sg < 0 ? '-' : '') : (sg < 0 ? ' - ' : ' + ')) + t, '');
    const types1 = ['ellipsoide', 'sphere', 'hyperboloide1', 'hyperboloide2', 'cylindreElliptique', 'cylindreHyperbolique'];
    if (types1.includes(Q.type) && d !== 0) {
      // Σ λ_i (x_i − c_i)² = −d, divisé par −d
      const termes = carres.map((i) => [Math.sign(-lam[i] / d), termeCarre(i, Math.abs(lam[i] / d), centre[i], langue)]);
      // les termes positifs d'abord (x²/a² + y²/b² − z²/c² = 1) seulement si tous ne sont pas négatifs
      return joindre(termes) + ' = 1';
    }
    if (Q.type === 'cone' && d === 0) {
      // le terme de signe isolé à gauche : z²/c² = x²/a² + y²/b²
      const pos = carres.filter((i) => lam[i] > 0), neg = carres.filter((i) => lam[i] < 0);
      const [seul, autres] = pos.length === 1 ? [pos, neg] : [neg, pos];
      const s = Math.abs(lam[seul[0]]);
      return termeCarre(seul[0], 1, centre[seul[0]], langue) + ' = ' +
        joindre(autres.map((i) => [1, termeCarre(i, Math.abs(lam[i]) / s, centre[i], langue)]));
    }
    if ((Q.type === 'paraboloideElliptique' || Q.type === 'paraboloideHyperbolique' || Q.type === 'cylindreParabolique') && lineaires.length === 1) {
      // β (w − w0) = −Σ λ (x − c)²  →  w − w0 = Σ (−λ/β)(x − c)²
      const w = lineaires[0], beta = b[w];
      const w0 = -d / beta;
      const termes = carres.map((i) => [Math.sign(-lam[i] / beta), termeCarre(i, Math.abs(lam[i] / beta), centre[i], langue)]);
      // terme positif en tête si possible (z = y² − x²)
      termes.sort((p, q) => q[0] - p[0]);
      return texLineaireDecale(w, w0, langue) + ' = ' + joindre(termes);
    }
    return null;
  }

  // ---------------------------------------------------------------------------
  //  Coniques (une trace dans un plan, une courbe de niveau) : polynôme de degré
  //  ≤ 2 en deux variables. type : ellipse, cercle, hyperbole, parabole,
  //  droitesSecantes, droitesParalleles, droite, point, vide, plan (toute la
  //  trace : le plan est contenu dans la surface).
  // ---------------------------------------------------------------------------
  function classerConique(P2) {
    const P = polyNettoyer(P2, 1e-12);
    if (P.size === 0) return { type: 'plan' };
    const deg = polyDegre(P);
    if (deg > 2) return null;
    if (deg === 0) return { type: 'vide' };
    if (deg === 1) return { type: 'droite' };
    const R = reduire(P, 2);
    const { vals, nonNuls, d, beta } = R;
    if (nonNuls.length === 2) {
      const [i, j] = nonNuls;
      if (Math.sign(vals[i]) === Math.sign(vals[j])) {
        const dd = vals[i] > 0 ? d : -d;
        if (dd < 0) {
          const cercle = Math.abs(vals[i] - vals[j]) < 1e-9 * Math.max(Math.abs(vals[i]), Math.abs(vals[j]));
          return { type: cercle ? 'cercle' : 'ellipse', centre: centreQuadrique(R) };
        }
        return { type: dd === 0 ? 'point' : 'vide', centre: centreQuadrique(R) };
      }
      return { type: d === 0 ? 'droitesSecantes' : 'hyperbole', centre: centreQuadrique(R) };
    }
    // un seul carré
    if (beta > 0) return { type: 'parabole' };
    const k = nonNuls[0];
    const r = -d / vals[k];
    return { type: r > 0 ? 'droitesParalleles' : r === 0 ? 'droite' : 'vide' };
  }

  // ===========================================================================
  //  Analyse d'une équation : graphe (une variable isolée) ou surface implicite
  // ===========================================================================
  // Termes d'une somme (signe, nœud), pour isoler une variable apparaissant
  // seulement comme « constante × v »
  function isoler(F, v) {
    const liste = [];
    termesSomme(F, 1, liste);
    let coef = 0;
    const reste = [];
    for (const [sg, m] of liste) {
      if (!contient(m, v)) { reste.push([sg, m]); continue; }
      const fs = facteursProduit(m, []);
      const avecV = fs.filter((f) => contient(f, v));
      if (avecV.length !== 1 || avecV[0].t !== 'v') return null;
      const autres = fs.filter((f) => !contient(f, v));
      if (!autres.every(estConstant)) return null;
      coef += sg * autres.reduce((p, f) => p * evaluer(f), 1);
    }
    if (!Number.isFinite(coef) || Math.abs(coef) < 1e-12) return null;
    // v = −(reste)/coef
    let s = null;
    for (const [sg, m] of reste) {
      const t = sg < 0 ? { t: 'neg', a: m } : m;
      s = s ? (sg < 0 ? { t: '-', a: s, b: m } : { t: '+', a: s, b: m }) : t;
    }
    if (!s) s = N(0);
    let expr;
    if (Math.abs(coef + 1) < 1e-15) expr = s;                       // −v + reste = 0
    else if (Math.abs(coef - 1) < 1e-15) expr = { t: 'neg', a: s };
    else expr = { t: '/', a: s, b: N(-coef) };
    return expr;
  }
  const AUTRES = [[1, 2], [0, 2], [0, 1]];   // variables indépendantes d'un graphe w = f(u, v)

  function analyserEquation(src) {
    const eq = analyserSaisie(src);
    let { gauche, droite } = eq;
    let F;                                   // F(x, y, z) = 0
    let graphe = null;                       // { axe : indice de w, expr : f(u, v) }
    if (!droite) {
      if (!contient(gauche, 'z')) {           // z = expression
        droite = gauche; gauche = { t: 'v', n: 'z' };
      } else droite = N(0);
    }
    F = { t: '-', a: gauche, b: droite };
    const varsF = variables(F);
    if (varsF.size === 0) throw Erreur('sansVariable');
    // une variable seule d'un côté, absente de l'autre : graphe
    for (const [cote, autre] of [[gauche, droite], [droite, gauche]]) {
      if (graphe) break;
      if (cote.t === 'v' && !contient(autre, cote.n)) graphe = { axe: VARS.indexOf(cote.n), expr: autre, isole: false };
    }
    if (!graphe) {
      for (const v of ['z', 'y', 'x']) {
        if (!varsF.has(v)) continue;
        const e = isoler(F, v);
        if (e) { graphe = { axe: VARS.indexOf(v), expr: e, isole: true }; break; }
      }
    }
    const res = { src, eq: { gauche, droite }, F, vars: varsF };
    res.Ffn = compiler(F);
    res.poly = polyDe(F);
    res.degre = res.poly ? polyDegre(res.poly) : null;
    res.absentes = VARS.filter((v) => !varsF.has(v));
    if (graphe) {
      const [iu, iv] = AUTRES[graphe.axe];
      const nu = VARS[iu], nv = VARS[iv];
      res.forme = 'graphe';
      res.axe = graphe.axe;
      res.expr = graphe.expr;
      res.isole = graphe.isole;
      const f = compiler(graphe.expr, [nu, nv]);
      res.f = f;
      res.texF = texArbre(simplifierAffichage(graphe.expr));
    } else {
      res.forme = 'implicite';
      res.axe = -1;
    }
    if (res.poly && res.degre <= 2 && res.degre >= 1) {
      res.quadrique = classerQuadrique(res.poly);
    }
    return res;
  }
  // l'expression d'un graphe obtenu en isolant une variable : polynôme réécrit
  function simplifierAffichage(n) {
    const P = polyDe(n);
    return P ? { t: 'poly', P, V: VARS } : n;
  }
  function texSurface(S, langue) {
    if (S.forme === 'graphe' && S.isole) {
      const P = polyDe(S.expr);
      const droite = P ? texPoly(P, VARS, { langue }) : texArbre(S.expr, langue);
      return VARS[S.axe] + ' = ' + droite;
    }
    return texEquation(S.eq, langue);
  }

  // z = √X (X polynôme de degré ≤ 2) : la partie w ≥ 0 de la quadrique w² = X.
  // Renvoie { poly (w² − X), quadrique, tex (w² = X) } ou null.
  function quadriqueRacine(S, langue) {
    if (S.forme !== 'graphe' || S.expr.t !== 'f' || S.expr.n !== 'sqrt') return null;
    const X = polyDe(S.expr.a);
    if (!X || polyDegre(X) > 2) return null;
    const W = polyVar(S.axe, 3);
    const P = polyAjouter(polyMul(W, W), X, -1);
    const Q = classerQuadrique(P);
    if (!Q) return null;
    const w = VARS[S.axe];
    return { poly: P, quadrique: Q, tex: w + '^{2} = ' + texPoly(X, VARS, { langue: langue || 'fr' }), texPoly: texEquationPoly(P, VARS, { langue: langue || 'fr' }) };
  }

  // ===========================================================================
  //  Équation d'une trace dans le plan « variable i = valeur »
  //  Renvoie { tex, approx, conique } ; tex sans le plan lui-même.
  // ===========================================================================
  function equationTrace(S, i, valeur, langue) {
    const r = equationTrace0(S, i, valeur, langue);
    // w = √X, X polynôme de degré ≤ 2 : une partie de la quadrique w² = X (w ≥ 0) ;
    // courbe de niveau √X = k : X = k² (vide si k < 0) ; trace verticale : une demi-conique
    if (S.forme === 'graphe' && !r.conique && S.expr.t === 'f' && S.expr.n === 'sqrt') {
      const [iu, iv] = AUTRES[S.axe];
      const X = polyDe(S.expr.a);
      if (X && polyDegre(X) <= 2) {
        if (i === S.axe) {
          if (valeur < 0) r.conique = { type: 'vide' };
          else {
            const nomsUV = [VARS[iu], VARS[iv]];
            const P2 = polyFixer(polyAjouter(X, polyConst(valeur * valeur, 3), -1), S.axe, 0);
            r.conique = classerConique(P2);
            const t2 = texEquationPoly(P2, nomsUV, { langue, approx: { vrai: false } });
            if (t2 && valeur >= 0) r.texEquivalente = t2;
          }
        } else {
          // w² − X(…, valeur, …) = 0 dans les variables (s, t) du plan
          const W = polyVar(S.axe, 3);
          const P3 = polyAjouter(polyMul(W, W), X, -1);
          const P2 = polyFixer(P3, i, valeur);
          const c = classerConique(P2);
          if (c) { r.conique = Object.assign({}, c, { demi: true }); }
        }
      }
    }
    return r;
  }
  function equationTrace0(S, i, valeur, langue) {
    const ctx = { langue, approx: { vrai: false } };
    const noms = VARS.filter((_, j) => j !== i);
    let tex = null, conique = null;
    // polynôme de la trace (deux variables), pour le type de courbe
    let P2 = null;
    if (S.poly && S.degre <= 2) {
      P2 = polyFixer(S.poly, i, valeur);
      conique = classerConique(P2);
    }
    if (S.forme === 'graphe' && S.axe !== i) {
      // w = f(…, valeur, …)
      const sub = substituer(S.expr, { [VARS[i]]: N(valeur) });
      const simp = simplifier(sub, noms);
      tex = VARS[S.axe] + ' = ' + tx(simp, 0, ctx);
    } else if (S.forme === 'graphe') {
      // courbe de niveau f(u, v) = valeur
      const P = polyDe(S.expr, noms);
      if (P) {
        const Pc = polyAjouter(P, polyConst(valeur, 2), -1);
        tex = texEquationPoly(Pc, noms, ctx);
        if (!conique && polyDegre(Pc) <= 2) conique = classerConique(Pc);
      } else {
        tex = tx(simplifier(S.expr, noms), 0, ctx) + ' = ' + texNombreJoli(valeur, langue, ctx);
      }
    } else if (P2) {
      tex = texEquationPoly(P2, noms, ctx);
    } else if (S.poly) {
      const P = polyFixer(S.poly, i, valeur);
      tex = texEquationPoly(P, noms, ctx);
    } else {
      const g = simplifier(substituer(S.eq.gauche, { [VARS[i]]: N(valeur) }), noms);
      const d = simplifier(substituer(S.eq.droite, { [VARS[i]]: N(valeur) }), noms);
      tex = tx(g, 0, ctx) + ' = ' + tx(d, 0, ctx);
    }
    if (tex === null) tex = conique && conique.type === 'plan' ? '0 = 0' : null;
    return { tex: tex ? (ctx.approx.vrai ? tex.replace(' = ', ' \\approx ') : tex) : null, conique, approx: ctx.approx.vrai };
  }

  // ===========================================================================
  //  Trace générale dans le plan « variable i = k » (k reste une lettre), comme
  //  dans le manuel : z = y² + 4k² ; x² + y²/9 = 1 − k²/4 ; 4x² + y² = k.
  // ===========================================================================
  function renommer(P, i) {
    // polynôme en (x, y, z) → polynôme en (u, v, k) : les variables libres d'abord, k à la fin
    const R = new Map();
    for (const [kk, c] of P) {
      const e = exps(kk);
      const f = e.filter((_, j) => j !== i);
      f.push(e[i]);
      R.set(cle(f), c);
    }
    return R;
  }
  function texTraceGenerale(S, i, langue) {
    const ctx = { langue: langue || 'fr' };
    const noms = VARS.filter((_, j) => j !== i).concat(['k']);
    if (S.forme === 'graphe' && S.axe !== i) {
      const P = polyDe(S.expr);
      const w = VARS[S.axe];
      if (P) {
        // f est un polynôme en (u, v) ; on le réécrit en (variable libre, k)
        const Pw = polyAjouter(renommer(polyAjouter(P, polyVar(S.axe, 3), -1), i), new Map(), 1);
        // Pw = f − w en (u', v', k) : on isole w
        const iw = noms.indexOf(w);
        const sansW = new Map();
        for (const [kk, c] of Pw) { const e = exps(kk); if (e[iw] === 0) sansW.set(kk, c); }
        return w + ' = ' + texPoly(sansW, noms, ctx);
      }
      return w + ' = ' + tx(substituer(S.expr, { [VARS[i]]: { t: 'v', n: 'k' } }), 0, ctx);
    }
    if (S.forme === 'graphe') {
      const noms2 = VARS.filter((_, j) => j !== i);
      const P = polyDe(S.expr, noms2);
      return (P ? texPoly(P, noms2, ctx) : tx(S.expr, 0, ctx)) + ' = k';
    }
    if (S.poly) {
      const R = renommer(S.poly, i);
      const gauche = new Map(), droite = new Map();
      for (const [kk, c] of R) {
        const e = exps(kk);
        if (e[0] || e[1]) gauche.set(kk, c); else droite.set(kk, -c);
      }
      if (!gauche.size) return null;
      let G = gauche, D = droite;
      const T = termesOrdonnes(G, noms);
      const neg = T.filter((t) => t.c < 0).length;
      if (neg > T.length - neg || (neg * 2 === T.length && T[0].c < 0 && [...D.values()].every((c) => c <= 0))) {
        G = polyEchelle(G, -1); D = polyEchelle(D, -1);
      }
      return texPoly(G, noms, ctx) + ' = ' + texPoly(D, noms, ctx);
    }
    const k = { t: 'v', n: 'k' };
    return tx(substituer(S.eq.gauche, { [VARS[i]]: k }), 0, ctx) + ' = ' + tx(substituer(S.eq.droite, { [VARS[i]]: k }), 0, ctx);
  }

  // ---------------------------------------------------------------------------
  //  Types des traces x_i = k quand k parcourt [kmin, kmax] (surface de degré ≤ 2) :
  //  [{ type, de, a }] (intervalle ouvert) ou [{ type, k }] (valeur isolée), seuils
  //  trouvés par dichotomie. Exemple, ellipsoïde et z = k : vide, point (k = −2),
  //  ellipse (−2 < k < 2), point (k = 2), vide.
  // ---------------------------------------------------------------------------
  function typesTraces(S, i, kmin, kmax) {
    if (!S.poly || S.degre > 2) return null;
    return typesTracesFn((k) => { const c = classerConique(polyFixer(S.poly, i, k)); return c ? c.type : 'courbe'; }, kmin, kmax);
  }
  // même chose avec une fonction k → type quelconque (par exemple, les demi-coniques de z = √X)
  function typesTracesFn(type, kmin, kmax) {
    const n = 240;
    const ks = Array.from({ length: n + 1 }, (_, j) => kmin + (kmax - kmin) * j / n);
    const ts = ks.map(type);
    const morceaux = [];
    let debut = kmin, tCour = ts[0], fermeDe = true;
    for (let j = 1; j <= n; j++) {
      if (ts[j] === tCour) continue;
      // seuil entre ks[j − 1] et ks[j]
      let a = ks[j - 1], b = ks[j];
      for (let it = 0; it < 50; it++) { const m = (a + b) / 2; if (type(m) === tCour) a = m; else b = m; }
      const seuil = valeurRemarquable((a + b) / 2);
      const tSeuil = type(seuil);
      // le seuil appartient-il au morceau de gauche, à celui de droite, ou est-il isolé ?
      morceaux.push({ type: tCour, de: debut, a: seuil, fermeDe, fermeA: tSeuil === tCour });
      if (tSeuil !== tCour && tSeuil !== ts[j]) morceaux.push({ type: tSeuil, k: seuil });
      fermeDe = tSeuil === ts[j] && tSeuil !== tCour;
      debut = seuil; tCour = ts[j];
    }
    morceaux.push({ type: tCour, de: debut, a: kmax, fermeDe, fermeA: true });
    // un morceau de largeur nulle (valeur isolée tombée sur la grille) devient une valeur isolée
    return morceaux.map((m) => (m.k === undefined && m.a - m.de <= 1e-9 * (1 + Math.abs(kmax - kmin)) ? { type: m.type, k: m.de } : m));
  }
  // seuil arrondi à une valeur remarquable proche (p/q, ou √(p/q)), à 1e-4 près
  function valeurRemarquable(v) {
    const proche = (w) => Math.abs(v - w) < 1e-4 * (1 + Math.abs(v));
    for (let q = 1; q <= 24; q++) { const p = Math.round(v * q); if (proche(p / q)) return p / q; }
    for (let q = 1; q <= 24; q++) {
      const p = Math.round(v * v * q);
      if (p > 0 && proche(Math.sign(v) * Math.sqrt(p / q))) return Math.sign(v) * Math.sqrt(p / q);
    }
    return v;
  }

  // ===========================================================================
  //  Limites le long de chemins vers (a, b) — section 3.2
  //  Un chemin : x = a + X(t), y = b + Y(t) avec X, Y polynômes en t (t → 0).
  //    axeX : (t, 0)   axeY : (0, t)   droite : (t, m t)
  //    parabole : (t, k t²)   paraboleX : (k t², t)
  // ===========================================================================
  function cheminPolys(ch) {
    // polynômes en (t, m) : variables ['t', 'm'] ; m reste symbolique si ch.symbolique
    const T = polyVar(0, 2), M = polyVar(1, 2), un = polyConst(1, 2), zero = new Map();
    const k = ch.k === undefined ? 1 : ch.k;
    const pente = ch.symbolique ? M : polyConst(ch.m === undefined ? 1 : ch.m, 2);
    switch (ch.type) {
      case 'axeX': return [T, zero];
      case 'axeY': return [zero, T];
      case 'droite': return [T, polyMul(pente, T)];
      case 'parabole': return [T, polyEchelle(polyMul(T, T), k)];
      case 'paraboleX': return [polyEchelle(polyMul(T, T), k), T];
      default: return [T, zero];
      // eslint-disable-next-line no-unreachable
      void un;
    }
  }
  function cheminPoint(ch, a, b, t) {
    const k = ch.k === undefined ? 1 : ch.k, m = ch.m === undefined ? 1 : ch.m;
    switch (ch.type) {
      case 'axeX': return [a + t, b];
      case 'axeY': return [a, b + t];
      case 'droite': return [a + t, b + m * t];
      case 'parabole': return [a + t, b + k * t * t];
      case 'paraboleX': return [a + k * t * t, b + t];
      default: return [a + t, b];
    }
  }
  // composition : P(x, y) avec x = a + X(t, m), y = b + Y(t, m)  →  polynôme en (t, m)
  function composer(P, a, b, X, Y) {
    const xa = polyAjouter(X, polyConst(a, 2)), yb = polyAjouter(Y, polyConst(b, 2));
    let R = new Map();
    const pX = [polyConst(1, 2)], pY = [polyConst(1, 2)];
    for (const [k, c] of P) {
      const e = exps(k);
      while (pX.length <= e[0]) pX.push(polyMul(pX[pX.length - 1], xa));
      while (pY.length <= e[1]) pY.push(polyMul(pY[pY.length - 1], yb));
      R = polyAjouter(R, polyEchelle(polyMul(pX[e[0]], pY[e[1]]), c));
    }
    return polyNettoyer(R, 1e-12);
  }
  // plus petit degré en t et coefficient (polynôme en m) correspondant
  function basDegre(P) {
    let d = Infinity;
    for (const k of P.keys()) d = Math.min(d, exps(k)[0]);
    if (!Number.isFinite(d)) return { d: Infinity, C: new Map() };
    const C = new Map();
    for (const [k, c] of P) { const e = exps(k); if (e[0] === d) C.set(cle([0, e[1]]), c); }
    return { d, C };
  }
  function decaler(P, d) {
    const R = new Map();
    for (const [k, c] of P) { const e = exps(k); R.set(cle([e[0] - d, e[1]]), c); }
    return R;
  }
  // Limite exacte d'une fonction rationnelle f = N/D (en x, y) le long d'un chemin.
  // Renvoie { type: 'valeur'|'infini'|'aucune', valeur, texReduite, texLimite, dependM }
  function limiteRationnelle(rat, a, b, ch, langue) {
    const [X, Y] = cheminPolys(ch);
    const NN = composer(rat.N, a, b, X, Y), DD = composer(rat.D, a, b, X, Y);
    if (DD.size === 0) return { type: 'indefini' };
    const n0 = basDegre(NN), d0 = basDegre(DD);
    const res = {};
    const nomT = ch.type === 'paraboleX' || ch.type === 'axeY' ? 'y' : 'x';
    const nomsTM = [nomT, 'm'];
    // la fonction restreinte au chemin, après simplification par t^min
    const q = Math.min(n0.d, d0.d);
    const Nr = Number.isFinite(q) ? decaler(NN, q) : NN, Dr = decaler(DD, q);
    const ctx = { langue: langue || 'fr' };
    const texN = texPoly(Nr, nomsTM, ctx), texD = texPoly(Dr, nomsTM, ctx);
    const decaleDeT = Math.abs(a) > 1e-12 || Math.abs(b) > 1e-12;   // t ≠ x quand (a, b) ≠ (0, 0)
    res.texReduite = Dr.size === 1 && texD === '1' ? texN : '\\frac{' + texN + '}{' + texD + '}';
    res.variableT = decaleDeT ? 't' : nomT;
    if (decaleDeT) res.texReduite = res.texReduite.replace(new RegExp(nomT, 'g'), 't');
    if (n0.d === Infinity) return Object.assign(res, { type: 'valeur', valeur: 0, texLimite: '0', dependM: false });
    if (n0.d > d0.d) return Object.assign(res, { type: 'valeur', valeur: 0, texLimite: '0', dependM: false, zeroDen: d0.C });
    if (n0.d < d0.d) return Object.assign(res, { type: 'infini', texLimite: '\\infty', dependM: false });
    // même degré : limite = C_N(m) / C_D(m)
    const dep = polyDegreEn(n0.C, 1) > 0 || polyDegreEn(d0.C, 1) > 0;
    if (!dep) {
      const v = n0.C.values().next().value / d0.C.values().next().value;
      return Object.assign(res, { type: 'valeur', valeur: v, texLimite: texNombreJoli(v, langue), dependM: false });
    }
    // rapport constant ? (C_N · D(1) == C_D · N(1) pour plusieurs m)
    const essais = [0.3, 1.7, -2.2, 0.9].map((m) => polyEvaluer(n0.C, [0, m]) / polyEvaluer(d0.C, [0, m]));
    const constant = essais.every((v) => Math.abs(v - essais[0]) < 1e-9 * (1 + Math.abs(essais[0])));
    if (constant) return Object.assign(res, { type: 'valeur', valeur: essais[0], texLimite: texNombreJoli(essais[0], langue), dependM: false });
    const tN = texPoly(n0.C, nomsTM, ctx), tD = texPoly(d0.C, nomsTM, ctx);
    return Object.assign(res, { type: 'depend', dependM: true, texLimite: tD === '1' ? tN : '\\frac{' + tN + '}{' + tD + '}' });
  }

  // Limite numérique le long d'un chemin, des deux côtés (t → 0⁺ et t → 0⁻)
  function limiteNumerique(f, a, b, ch) {
    const cotes = [1, -1].map((sg) => {
      const pts = [];
      for (let k = 1; k <= 7; k++) {
        const t = sg * Math.pow(10, -k);
        const [x, y] = cheminPoint(ch, a, b, t);
        pts.push({ t, v: f(x, y) });
      }
      return pts;
    });
    const verdictCote = (pts) => {
      const v = pts.map((p) => p.v);
      const fin = v.slice(2, 6);   // t = 10^-3 … 10^-6
      if (fin.some((w) => !Number.isFinite(w))) {
        if (fin.every((w) => w === Infinity) || fin.every((w) => w === -Infinity)) return { type: 'infini', signe: Math.sign(fin[0]) };
        return { type: 'indefini' };
      }
      const [v3, v4, v5, v6] = fin;
      const echelle = 1 + Math.abs(v6);
      if (Math.abs(v5 - v6) < 1e-5 * echelle && Math.abs(v4 - v5) < 1e-4 * echelle) {
        let L = v6;
        const fr = fractionSimple(L, 100);
        if (fr && Math.abs(L - fr[0] / fr[1]) < 1e-5 * echelle) L = fr[0] / fr[1];
        return { type: 'valeur', valeur: L };
      }
      if (Math.abs(v6) > 10 * Math.abs(v4) && Math.abs(v6) > 1e3) return { type: 'infini', signe: Math.sign(v6) };
      void v3;
      return { type: 'aucune' };
    };
    const [dr, ga] = cotes.map(verdictCote);
    return { droite: dr, gauche: ga, echantillons: cotes };
  }

  // ===========================================================================
  //  Exports
  // ===========================================================================
  const API = {
    VARS, AUTRES, Erreur,
    normaliser, decouper, analyserSaisie, analyserEquation, variables, contient, substituer, compiler, evaluer, estConstant,
    texArbre, texEquation, texSurface, texPoly, texEquationPoly, texNombreJoli, ecrireNombre, fractionSimple, decimalesCourtes,
    polyDe, ratDe, polyDegre, polyFixer, quadriqueRacine, polyEvaluer, polyConst, polyAjouter, classerQuadrique, classerConique, formeStandard,
    simplifier, equationTrace, texTraceGenerale, typesTraces, typesTracesFn, valeurRemarquable, limiteRationnelle, limiteNumerique, cheminPoint, jacobi,
  };
  racine.SurfacesNoyau = API;
  if (typeof module === 'object' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
