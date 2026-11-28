/* =============================================================================
   Séries de Taylor — noyau de calcul (UQTR, MPU1054, section 4.3)
   Aucune interface ni dépendance : utilisé par catalogue.js et app.js
   (window.SeriesTaylorNoyau) et par les tests (Node : require('./taylor-core.js')).

     1. Analyse d'une formule f(x) : e^x, sin(x)/x, log(1 + x), (1 + x)^m…
        (même grammaire que les applications « Séries de fonctions » et « Tests
        de convergence » : produits sous-entendus, |x|, n!, fonctions sans
        parenthèses ; la lettre m est un paramètre).
     2. La formule en LaTeX.
     3. Compilation en fonction JavaScript (x, m) ↦ f(x).
     4. Nombres rationnels exacts (BigInt).
     5. Coefficients de Taylor par l'arithmétique des séries tronquées : on
        calcule avec les développements eux-mêmes (somme, produit, quotient,
        exp, log, sin, cos, puissances…), sans dériver de formule. Le même code
        sert pour les nombres flottants et pour les rationnels exacts.
     6. Outils : polynômes de Taylor sur une grille, estimation du rayon de
        convergence à partir des coefficients, fonction d'erreur, graduations.
   ============================================================================= */
'use strict';

(function (racine) {

  // ===========================================================================
  //  Erreurs : un code (traduit par app.js) et une position dans l'expression
  // ===========================================================================
  class ErreurFormule extends Error {
    constructor(code, details) {
      super(code);
      this.code = code;
      this.details = details || {};
    }
  }
  const erreur = (code, details) => new ErreurFormule(code, details);

  // ===========================================================================
  //  1. Analyse syntaxique
  //  Grammaire : somme := produit (('+'|'-') produit)*
  //              produit := ('-'|'+') produit | puissance (('*'|'/') unaire | juxtaposition)*
  //              unaire := ('-'|'+') unaire | puissance
  //              puissance := postfixe ('^' exposant)?   (à droite)
  //              exposant := ('-'|'+') exposant | puissance
  //              postfixe := primaire '!'*
  //              primaire := nombre | x | m | pi | e | fonction '(' somme ')'
  //                        | fonction argument | '(' somme ')' | '|' somme '|'
  // ===========================================================================
  const FONCTIONS = {
    sqrt: 'sqrt', racine: 'sqrt', rac: 'sqrt',
    ln: 'ln', log: 'log', exp: 'exp',
    sin: 'sin', cos: 'cos', tan: 'tan',
    arctan: 'arctan', atan: 'arctan', arcsin: 'arcsin', asin: 'arcsin', arccos: 'arccos', acos: 'arccos',
    sinh: 'sinh', cosh: 'cosh', tanh: 'tanh', sh: 'sinh', ch: 'cosh', th: 'tanh',
    abs: 'abs', erf: 'erf',
  };
  const CONSTANTES = { pi: 'pi', e: 'e' };
  const VARIABLES = { x: 'x', m: 'm' };
  // les noms connus, du plus long au plus court : « sinhx » se lit sinh · x, « exp » n'est pas e · x · p
  const NOMS = Object.keys(FONCTIONS).map((v) => ({ v, genre: 'fn' }))
    .concat(Object.keys(CONSTANTES).map((v) => ({ v, genre: 'const' })))
    .concat(Object.keys(VARIABLES).map((v) => ({ v, genre: 'var' })))
    .sort((p, q) => q.v.length - p.v.length);

  function normaliser(src) {
    return String(src)
      .replace(/\*\*/g, '^')
      .replace(/[−–—]/g, '-')
      .replace(/[×·∙⋅]/g, '*')
      .replace(/÷/g, '/')
      .replace(/π/g, 'pi')
      .replace(/√/g, 'sqrt')
      .replace(/[²]/g, '^2').replace(/[³]/g, '^3');
  }

  // « mx » → m, x ; « cosx » → cos, x ; « sinh » → sinh
  function decouperMot(mot, pos) {
    const res = [];
    let i = 0, inconnu = '', posInconnu = -1;
    while (i < mot.length) {
      let trouve = null;
      for (const nom of NOMS) {
        const bout = mot.substr(i, nom.v.length);
        if (bout.length < nom.v.length) continue;
        if (nom.genre === 'var' ? bout === nom.v : bout.toLowerCase() === nom.v) { trouve = nom; break; }
      }
      if (!trouve) {
        if (posInconnu < 0) posInconnu = i;
        inconnu += mot[i];
        i++;
        continue;
      }
      res.push({ t: 'id', v: trouve.v, genre: trouve.genre, pos: pos + i });
      i += trouve.v.length;
    }
    // une lettre seule qui n'est ni x ni m (t, n, X…) : sans doute une autre variable
    if (inconnu.length === 1) throw erreur('variable', { pos: pos + posInconnu, texte: inconnu });
    if (inconnu) throw erreur('inconnu', { pos, texte: mot });
    return res;
  }

  function decouper(src) {
    const s = normaliser(src);
    const jetons = [];
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      let m;
      if ((m = /^(\d+(?:[.,]\d+)?|[.,]\d+)/.exec(s.slice(i)))) {
        jetons.push({ t: 'nb', v: m[1], pos: i });
        i += m[1].length;
        continue;
      }
      if ((m = /^[A-Za-z_À-ſ]+/.exec(s.slice(i)))) {
        for (const j of decouperMot(m[0], i)) jetons.push(j);
        i += m[0].length;
        continue;
      }
      if ('+-*/^()!|[]{}'.includes(c)) {
        const v = c === '[' || c === '{' ? '(' : c === ']' || c === '}' ? ')' : c;
        jetons.push({ t: 'op', v, pos: i });
        i++;
        continue;
      }
      throw erreur('caractere', { pos: i, texte: c });
    }
    return jetons;
  }

  function analyser(src) {
    if (!String(src).trim()) throw erreur('vide');
    const J = decouper(src);
    let k = 0;
    const voir = () => J[k];
    const estOp = (v) => J[k] && J[k].t === 'op' && J[k].v === v;
    const finTexte = String(src).length;

    function somme() {
      let a = produit();
      while (estOp('+') || estOp('-')) {
        const op = J[k++].v;
        const b = produit();
        a = { t: op === '+' ? 'add' : 'sub', a, b };
      }
      return a;
    }
    function commencePrimaire(j) {
      if (!j) return false;
      if (j.t === 'nb' || j.t === 'id') return true;
      return j.t === 'op' && j.v === '(';
    }
    function produit() {
      // le signe moins porte sur tout le produit : −2x² = −(2x²)
      if (estOp('-')) { k++; return { t: 'neg', a: produit() }; }
      if (estOp('+')) { k++; return produit(); }
      let a = puissance();
      for (;;) {
        if (estOp('*') || estOp('/')) {
          const op = J[k++].v;
          const b = unaire();
          a = { t: op === '*' ? 'mul' : 'div', a, b };
        } else if (commencePrimaire(voir())) {
          const b = puissance();          // juxtaposition : 2x, x(1-x), 3sin(2x)
          a = { t: 'mul', a, b, juxt: true };
        } else break;
      }
      return a;
    }
    function unaire() {
      if (estOp('-')) { k++; return { t: 'neg', a: unaire() }; }
      if (estOp('+')) { k++; return unaire(); }
      return puissance();
    }
    function exposant() {
      if (estOp('-')) { k++; return { t: 'neg', a: exposant() }; }
      if (estOp('+')) { k++; return exposant(); }
      return puissance();
    }
    function puissance() {
      const base = postfixe();
      if (estOp('^')) { k++; return { t: 'pow', a: base, b: exposant() }; }
      return base;
    }
    function postfixe() {
      let a = primaire();
      while (estOp('!')) { k++; a = { t: 'fact', a }; }
      return a;
    }
    const estSimple = (j) => !!j && (j.t === 'nb' || (j.t === 'id' && j.genre !== 'fn'));
    function primaire() {
      const j = voir();
      if (!j) throw erreur('fin', { pos: finTexte });
      if (j.t === 'nb') { k++; return { t: 'num', v: Number(j.v.replace(',', '.')), src: j.v.replace(',', '.') }; }
      if (j.t === 'id') {
        k++;
        if (j.genre === 'var') return { t: j.v };
        if (j.genre === 'const') return { t: 'const', nom: CONSTANTES[j.v] };
        const f = FONCTIONS[j.v];
        if (estOp('(')) {
          k++;
          const a = somme();
          if (!estOp(')')) throw erreur('parenthese', { pos: J[k] ? J[k].pos : finTexte });
          k++;
          return { t: 'fn', nom: f, a };
        }
        // Sans parenthèses, comme dans les notes : sin x, cos 2x, log x ;
        // « sin 2x/3 » se lit (sin 2x)/3.
        const s = voir();
        if (estSimple(s) || (s && s.t === 'op' && s.v === '|')) {
          let a = puissance();
          while (estSimple(voir())) a = { t: 'mul', a, b: puissance(), juxt: true };
          return { t: 'fn', nom: f, a };
        }
        throw erreur('fonctionParenthese', { pos: j.pos, texte: j.v });
      }
      if (j.t === 'op' && j.v === '(') {
        k++;
        const a = somme();
        if (!estOp(')')) throw erreur('parenthese', { pos: J[k] ? J[k].pos : finTexte });
        k++;
        return { t: 'par', a };
      }
      if (j.t === 'op' && j.v === '|') {
        k++;
        const a = somme();
        if (!estOp('|')) throw erreur('barre', { pos: J[k] ? J[k].pos : finTexte });
        k++;
        return { t: 'fn', nom: 'abs', a };
      }
      throw erreur('inattendu', { pos: j.pos, texte: j.v });
    }

    const arbre = somme();
    if (k < J.length) throw erreur('inattendu', { pos: J[k].pos, texte: J[k].v });
    return arbre;
  }

  // Parenthèses de l'utilisateur : utiles à l'affichage seulement.
  const sansPar = (a) => (a.t === 'par' ? sansPar(a.a) : a);

  // La formule dépend-elle de x ? du paramètre m ?
  function depend(a, lettre) {
    if (a.t === lettre) return true;
    return (a.a ? depend(a.a, lettre) : false) || (a.b ? depend(a.b, lettre) : false);
  }
  const dependDeX = (a) => depend(a, 'x');
  const dependDeM = (a) => depend(a, 'm');

  // ===========================================================================
  //  2. La formule en LaTeX (telle que tapée, avec les parenthèses utiles)
  //     opts : { virgule: virgule décimale }
  // ===========================================================================
  const NOMS_TEX = {
    ln: '\\ln', log: '\\log', sin: '\\sin', cos: '\\cos', tan: '\\tan', arctan: '\\arctan',
    arcsin: '\\arcsin', arccos: '\\arccos', sinh: '\\sinh', cosh: '\\cosh', tanh: '\\tanh',
    erf: '\\operatorname{erf}',
  };

  function texFormule(arbre, opts) {
    const virgule = !!(opts && opts.virgule);
    // niveau : 1 somme, 2 opposé, 3 produit, 4 puissance, 5 atome
    function niveau(a) {
      a = sansPar(a);
      switch (a.t) {
        case 'add': case 'sub': return 1;
        case 'neg': return 2;
        case 'mul': return 3;
        case 'pow': return 4;
        default: return 5;
      }
    }
    const par = (s) => '\\left(' + s + '\\right)';
    const lettre = (a) => a.t === 'x' || a.t === 'm' || a.t === 'const';
    function tex(a) {
      if (a.t === 'par') return tex(a.a);
      switch (a.t) {
        case 'num': return virgule ? a.src.replace('.', '{,}') : a.src;
        case 'x': return 'x';
        case 'm': return 'm';
        case 'const': return a.nom === 'pi' ? '\\pi' : 'e';
        case 'add': return tex(a.a) + ' + ' + (niveau(a.b) <= 2 ? par(tex(a.b)) : tex(a.b));
        case 'sub': return tex(a.a) + ' - ' + (niveau(a.b) <= 2 ? par(tex(a.b)) : tex(a.b));
        case 'neg': return '-' + (niveau(a.a) <= 2 ? par(tex(a.a)) : tex(a.a));
        case 'mul': {
          const A = sansPar(a.a), B = sansPar(a.b);
          const ga = niveau(a.a) <= 2 ? par(tex(a.a)) : tex(a.a);
          const gb = niveau(a.b) <= 2 || (niveau(a.b) === 3 && a.b.t === 'par') ? par(tex(a.b)) : tex(a.b);
          let lien = ' \\, ';
          if (/^[\d]/.test(gb)) lien = ' \\cdot ';                       // 2 · 3, x · 2^x
          else if ((A.t === 'num' || lettre(A)) && lettre(B)) lien = ' '; // 2x, mx, 2 pi
          else if (A.t === 'num' && /^(\\left\(|\\sqrt)/.test(gb)) lien = ' ';
          return ga + lien + gb;
        }
        case 'div': return '\\frac{' + tex(sansPar(a.a)) + '}{' + tex(sansPar(a.b)) + '}';
        case 'pow': {
          const A = sansPar(a.a);
          const atome = lettre(A) || (A.t === 'num' && !A.src.includes('.'));
          const base = atome ? tex(A) : (A.t === 'fn' && A.nom === 'abs' ? tex(A) : par(tex(A)));
          return base + '^{' + tex(sansPar(a.b)) + '}';
        }
        case 'fact': {
          const A = sansPar(a.a);
          return (lettre(A) || A.t === 'num' ? tex(A) : par(tex(A))) + '!';
        }
        case 'fn': {
          const A = sansPar(a.a);
          if (a.nom === 'sqrt') return '\\sqrt{' + tex(A) + '}';
          if (a.nom === 'abs') return '\\left\\lvert ' + tex(A) + ' \\right\\rvert';
          if (a.nom === 'exp') return 'e^{' + tex(A) + '}';
          const atome = lettre(A) || A.t === 'num';
          return NOMS_TEX[a.nom] + (atome ? ' ' + tex(A) : par(tex(A)));
        }
        default: return '?';
      }
    }
    return tex(arbre);
  }

  // ===========================================================================
  //  3. Compilation : une fonction (x, m) ↦ f(x) en virgule flottante
  // ===========================================================================
  const FACT = [1];
  for (let i = 1; i <= 170; i++) FACT[i] = FACT[i - 1] * i;

  // Fonction d'erreur erf(x) = (2/√π) ∫_0^x e^(−t²) dt : série entière pour |x| < 2,5,
  // fraction continue de erfc au-delà (erreur relative de l'ordre de 10^−15).
  const DEUX_SUR_RACINE_PI = 2 / Math.sqrt(Math.PI);
  function erf(x) {
    if (Number.isNaN(x)) return NaN;
    const a = Math.abs(x);
    if (a < 2.5) {
      let terme = x, somme = x;
      const x2 = x * x;
      for (let n = 1; n < 120; n++) {
        terme *= -x2 / n;
        const ajout = terme / (2 * n + 1);
        somme += ajout;
        if (Math.abs(ajout) < 1e-17 * Math.abs(somme)) break;
      }
      return DEUX_SUR_RACINE_PI * somme;
    }
    if (a > 6) return x > 0 ? 1 : -1;
    let t = a;
    for (let k = 80; k >= 1; k--) t = a + (k / 2) / t;
    const erfc = Math.exp(-a * a) / (Math.sqrt(Math.PI) * t);
    return x > 0 ? 1 - erfc : erfc - 1;
  }

  const AIDES = {
    pow(a, b) {
      if (a < 0 && !Number.isInteger(b)) {
        const r = 1 / b, rr = Math.round(r);
        if (Math.abs(r - rr) < 1e-9 && Math.abs(rr) % 2 === 1) return -Math.pow(-a, b);
        return NaN;
      }
      return Math.pow(a, b);
    },
    fact(v) {
      if (!Number.isInteger(v) || v < 0) return NaN;
      return v <= 170 ? FACT[v] : Infinity;
    },
    erf,
  };
  const FN_JS = {
    sqrt: 'Math.sqrt', ln: 'Math.log', log: 'Math.log', exp: 'Math.exp',
    sin: 'Math.sin', cos: 'Math.cos', tan: 'Math.tan', arctan: 'Math.atan', arcsin: 'Math.asin',
    arccos: 'Math.acos', sinh: 'Math.sinh', cosh: 'Math.cosh', tanh: 'Math.tanh', abs: 'Math.abs',
    erf: 'F.erf',
  };
  function versJS(a) {
    switch (a.t) {
      case 'par': return versJS(a.a);
      case 'num': return '(' + String(a.v) + ')';
      case 'x': return 'x';
      case 'm': return 'm';
      case 'const': return a.nom === 'pi' ? 'Math.PI' : 'Math.E';
      case 'neg': return '(-' + versJS(a.a) + ')';
      case 'add': return '(' + versJS(a.a) + '+' + versJS(a.b) + ')';
      case 'sub': return '(' + versJS(a.a) + '-' + versJS(a.b) + ')';
      case 'mul': return '(' + versJS(a.a) + '*' + versJS(a.b) + ')';
      case 'div': return '(' + versJS(a.a) + '/' + versJS(a.b) + ')';
      case 'pow': return 'F.pow(' + versJS(a.a) + ',' + versJS(a.b) + ')';
      case 'fact': return 'F.fact(' + versJS(a.a) + ')';
      case 'fn': return FN_JS[a.nom] + '(' + versJS(a.a) + ')';
      default: throw erreur('interne');
    }
  }
  // Le code est produit à partir de l'arbre seulement (nombres, x, m et fonctions
  // de Math) : aucune chaîne tapée par l'utilisateur n'y passe telle quelle.
  function compiler(arbre) {
    const code = versJS(arbre);
    // eslint-disable-next-line no-new-func
    return new Function('F', '"use strict"; return function (x, m) { return ' + code + '; };')(AIDES);
  }

  // Une formule tapée : arbre, fonction (x, m) et LaTeX
  function creerFonction(src) {
    const arbre = analyser(src);
    return {
      src: String(src).trim(),
      arbre,
      f: compiler(arbre),
      constante: !dependDeX(arbre),
      avecM: dependDeM(arbre),
      tex: (opts) => texFormule(arbre, opts),
    };
  }

  // ===========================================================================
  //  4. Nombres rationnels exacts (BigInt) : { n, d } avec d > 0 et pgcd(n, d) = 1
  //     (BigInt est construit à l'exécution : sans lui, le mode exact est
  //     simplement désactivé et l'application affiche des valeurs décimales.)
  // ===========================================================================
  const B = typeof BigInt === 'function' ? BigInt : null;
  const B0 = B ? B(0) : null, B1 = B ? B(1) : null, B2 = B ? B(2) : null, B10 = B ? B(10) : null;
  const bAbs = (a) => (a < B0 ? -a : a);
  function pgcd(a, b) {
    a = bAbs(a); b = bAbs(b);
    while (b !== B0) { const r = a % b; a = b; b = r; }
    return a;
  }
  function Q(n, d) {
    if (d === undefined) d = B1;
    if (d === B0) throw erreur('pole');
    if (d < B0) { n = -n; d = -d; }
    if (n === B0) return { n: B0, d: B1 };
    const g = pgcd(n, d);
    return g > B1 ? { n: n / g, d: d / g } : { n, d };
  }
  const qEntier = (k) => ({ n: B(k), d: B1 });
  const qAdd = (a, b) => (a.d === b.d ? Q(a.n + b.n, a.d) : Q(a.n * b.d + b.n * a.d, a.d * b.d));
  const qSub = (a, b) => (a.d === b.d ? Q(a.n - b.n, a.d) : Q(a.n * b.d - b.n * a.d, a.d * b.d));
  const qMul = (a, b) => Q(a.n * b.n, a.d * b.d);
  const qDiv = (a, b) => { if (b.n === B0) throw erreur('pole'); return Q(a.n * b.d, a.d * b.n); };
  const qNeg = (a) => ({ n: -a.n, d: a.d });
  const qNul = (a) => a.n === B0;
  const qEgal = (a, b) => a.n === b.n && a.d === b.d;
  // « 12.50 » → 25/2
  function qDeTexte(s) {
    const t = String(s).replace(',', '.');
    const i = t.indexOf('.');
    if (i < 0) return Q(B(t), B1);
    const dec = t.length - i - 1;
    return Q(B(t.slice(0, i) + t.slice(i + 1) || '0'), B10 ** B(dec));
  }
  // Valeur flottante (même pour de très grands ou de très petits rationnels)
  function qVersNombre(q) {
    if (q.n === B0) return 0;
    const ln = bAbs(q.n).toString().length, ld = q.d.toString().length;
    const k = Math.max(0, ld - ln) + 18;
    const v = Number(q.n * B10 ** B(k) / q.d);
    return v / Math.pow(10, k);
  }
  // Racine k-ième exacte d'un entier (ou null)
  function racineEntiere(N, k) {
    if (N < B0) {
      if (k % 2 === 0) return null;
      const r = racineEntiere(-N, k);
      return r === null ? null : -r;
    }
    if (N < B2) return N;
    const bits = N.toString(2).length;
    let x = B1 << B(Math.ceil(bits / k));
    const kk = B(k);
    for (;;) {                                           // Newton, par valeurs décroissantes
      const y = ((kk - B1) * x + N / x ** (kk - B1)) / kk;
      if (y >= x) break;
      x = y;
    }
    return x ** kk === N ? x : null;
  }
  // a^(p/q) exact, ou null
  function qPuissance(a, r) {
    if (r.d === B1) {
      const p = r.n;
      if (bAbs(p) > B(4000)) return null;
      if (p >= B0) return Q(a.n ** p, a.d ** p);
      if (a.n === B0) throw erreur('pole');
      return Q(a.d ** (-p), a.n ** (-p));
    }
    if (r.d > B(64)) return null;
    const k = Number(r.d);
    const rn = racineEntiere(a.n, k), rd = racineEntiere(a.d, k);
    if (rn === null || rd === null) return null;
    return qPuissance(Q(rn, rd), { n: r.n, d: B1 });
  }
  // Le plus proche rationnel de petit dénominateur (fractions continues), ou null
  function qDeNombre(v, denMax) {
    if (!B || !Number.isFinite(v)) return null;
    if (Number.isInteger(v) && Math.abs(v) < 1e15) return qEntier(v);
    const lim = denMax || 10000;
    let h0 = 0, h1 = 1, k0 = 1, k1 = 0, x = Math.abs(v);
    for (let i = 0; i < 24; i++) {
      const a = Math.floor(x);
      const h2 = a * h1 + h0, k2 = a * k1 + k0;
      if (k2 > lim) break;
      h0 = h1; h1 = h2; k0 = k1; k1 = k2;
      const reste = x - a;
      if (Math.abs(h1 / k1 - Math.abs(v)) <= 4e-16 * Math.max(1, Math.abs(v))) {
        return Q(B(v < 0 ? -h1 : h1), B(k1));
      }
      if (reste < 1e-13) break;
      x = 1 / reste;
    }
    return null;
  }

  // ===========================================================================
  //  5. Séries tronquées (« jets ») : u(c + h) = u_0 + u_1 h + ⋯ + u_{L−1} h^{L−1}
  //     Un jet : { c: [u_0, …, u_{L−1}], ok: nombre de coefficients valides }.
  //     Le corps K fournit l'arithmétique des coefficients : KF (flottants) ou
  //     KQ (rationnels exacts). En mode exact, une valeur irrationnelle
  //     (e^1, sin 1, π…) interrompt le calcul : on se rabat sur les flottants.
  // ===========================================================================
  const IRRATIONNEL = { irrationnel: true };
  const BUDGET = { budget: true };
  let simplifications = 0;                                // quotients simplifiés par une puissance de h (jDiv)
  let credit = 0;                                         // opérations exactes encore permises
  const payer = () => { if (--credit < 0) throw BUDGET; };

  const KF = {
    exact: false,
    zero: 0, un: 1,
    de: (k) => k,
    deTexte: (s) => Number(s),
    add: (a, b) => a + b, sub: (a, b) => a - b, mul: (a, b) => a * b, div: (a, b) => a / b, neg: (a) => -a,
    nul: (a) => a === 0,
    grandeur: (a) => Math.abs(a),
    signe: (a) => (a > 0 ? 1 : a < 0 ? -1 : 0),
    entier: (a) => (Number.isInteger(a) && Math.abs(a) <= 4000 ? a : null),
    constante: (nom) => (nom === 'pi' ? Math.PI : Math.E),
    factorielle: (k) => AIDES.fact(k),
    puissance0(a, r) {
      const v = AIDES.pow(a, r);
      if (!Number.isFinite(v)) throw erreur(a === 0 ? 'nonLisse' : 'horsDomaine');
      return v;
    },
    fonction0(nom, a) {
      switch (nom) {
        case 'exp': return Math.exp(a);
        case 'ln': case 'log':
          if (!(a > 0)) throw erreur('horsDomaine');
          return Math.log(a);
        case 'sin': return Math.sin(a);
        case 'cos': return Math.cos(a);
        case 'sinh': return Math.sinh(a);
        case 'cosh': return Math.cosh(a);
        case 'arctan': return Math.atan(a);
        case 'arcsin': case 'arccos':
          if (Math.abs(a) > 1) throw erreur('horsDomaine');
          if (Math.abs(a) === 1) throw erreur('nonLisse');
          return nom === 'arcsin' ? Math.asin(a) : Math.acos(a);
        case 'erf': return erf(a);
        default: throw erreur('interne');
      }
    },
  };

  const KQ = B ? {
    exact: true,
    zero: { n: B0, d: B1 }, un: { n: B1, d: B1 },
    de: (k) => qEntier(k),
    deTexte: (s) => qDeTexte(s),
    add: (a, b) => { payer(); return qAdd(a, b); },
    sub: (a, b) => { payer(); return qSub(a, b); },
    mul: (a, b) => { payer(); return qMul(a, b); },
    div: (a, b) => { payer(); return qDiv(a, b); },
    neg: qNeg,
    nul: qNul,
    grandeur: () => 1,
    signe: (a) => (a.n > B0 ? 1 : a.n < B0 ? -1 : 0),
    entier: (a) => (a.d === B1 && bAbs(a.n) <= B(4000) ? Number(a.n) : null),
    constante: () => { throw IRRATIONNEL; },
    factorielle(k) {
      if (!Number.isInteger(k) || k < 0 || k > 400) throw IRRATIONNEL;
      let f = B1;
      for (let i = 2; i <= k; i++) f *= B(i);
      return { n: f, d: B1 };
    },
    puissance0(a, r) {
      if (qNul(a)) throw erreur('nonLisse');
      const v = qPuissance(a, r);
      if (v === null) throw IRRATIONNEL;
      return v;
    },
    fonction0(nom, a) {
      const zero = qNul(a), un = a.n === B1 && a.d === B1;
      switch (nom) {
        case 'exp': case 'cos': case 'cosh': if (zero) return KQ.un; break;
        case 'sin': case 'sinh': case 'arctan': case 'arcsin': if (zero) return KQ.zero; break;
        case 'ln': case 'log':
          if (un) return KQ.zero;
          if (a.n <= B0) throw erreur('horsDomaine');
          break;
        default: break;
      }
      throw IRRATIONNEL;
    },
  } : null;

  // Un coefficient est-il nul ? Exactement pour les rationnels ; à 10^−11 près,
  // relativement à l'échelle du jet, pour les flottants (sin(π) n'est pas 0 en machine).
  function echelle(K, u) {
    if (K.exact) return 1;
    let s = 0;
    for (let j = 0; j < u.ok; j++) { const g = Math.abs(u.c[j]); if (g > s && Number.isFinite(g)) s = g; }
    return s;
  }
  const petit = (K, a, ech) => (K.exact ? K.nul(a) : Math.abs(a) <= 1e-11 * ech);

  function jConst(K, L, v) {
    const c = new Array(L).fill(K.zero);
    c[0] = v;
    return { c, ok: L, constant: true };
  }
  function jVar(K, L, centre) {
    const c = new Array(L).fill(K.zero);
    c[0] = centre;
    if (L > 1) c[1] = K.un;
    return { c, ok: L };
  }
  function jAdd(K, u, v) {
    const L = u.c.length, c = new Array(L);
    for (let k = 0; k < L; k++) c[k] = K.add(u.c[k], v.c[k]);
    return { c, ok: Math.min(u.ok, v.ok) };
  }
  function jSub(K, u, v) {
    const L = u.c.length, c = new Array(L);
    for (let k = 0; k < L; k++) c[k] = K.sub(u.c[k], v.c[k]);
    return { c, ok: Math.min(u.ok, v.ok) };
  }
  function jNeg(K, u) {
    return { c: u.c.map((a) => K.neg(a)), ok: u.ok };
  }
  function jEchelle(K, u, s) {
    return { c: u.c.map((a) => K.mul(a, s)), ok: u.ok };
  }
  function jMul(K, u, v) {
    const L = u.c.length, c = new Array(L);
    for (let k = 0; k < L; k++) {
      let s = K.zero;
      for (let j = 0; j <= k; j++) {
        const a = u.c[j];
        if (K.nul(a)) continue;
        const b = v.c[k - j];
        if (K.nul(b)) continue;
        s = K.add(s, K.mul(a, b));
      }
      c[k] = s;
    }
    return { c, ok: Math.min(u.ok, v.ok) };
  }
  // u / v. Si v(c) = 0, on simplifie par la puissance de h commune (singularité
  // apparente, comme sin(x)/x en 0) ; s'il reste une division par zéro, c'est un pôle.
  function jDiv(K, u, v) {
    const L = u.c.length;
    const ev = echelle(K, v), eu = echelle(K, u);
    let p = 0;
    while (p < v.ok && petit(K, v.c[p], ev)) p++;
    if (p >= v.ok) throw erreur('pole');
    if (p > 0) simplifications++;
    for (let j = 0; j < p && j < u.ok; j++) if (!petit(K, u.c[j], Math.max(eu, K.exact ? 1 : 1e-300))) throw erreur('pole');
    const w = new Array(L).fill(K.zero);
    const v0 = v.c[p], n = L - p;
    for (let k = 0; k < n; k++) {
      let s = u.c[k + p];
      for (let j = 1; j <= k; j++) {
        const vj = v.c[j + p];
        if (K.nul(vj)) continue;
        const wk = w[k - j];
        if (K.nul(wk)) continue;
        s = K.sub(s, K.mul(vj, wk));
      }
      w[k] = K.div(s, v0);
    }
    return { c: w, ok: Math.min(u.ok, v.ok) - p };
  }
  // w' = g u' : w_k = (1/k) Σ_{j=1..k} j u_j g_{k−j}
  function jPrimitive(K, g, u, w0) {
    const L = u.c.length, w = new Array(L);
    w[0] = w0;
    for (let k = 1; k < L; k++) {
      let s = K.zero;
      for (let j = 1; j <= k; j++) {
        const uj = u.c[j];
        if (K.nul(uj)) continue;
        s = K.add(s, K.mul(K.mul(K.de(j), uj), g.c[k - j]));
      }
      w[k] = K.div(s, K.de(k));
    }
    return { c: w, ok: Math.min(g.ok, u.ok) };
  }
  // exp u : w' = w u'
  function jExp(K, u) {
    const L = u.c.length, w = new Array(L);
    w[0] = K.fonction0('exp', u.c[0]);
    for (let k = 1; k < L; k++) {
      let s = K.zero;
      for (let j = 1; j <= k; j++) {
        const uj = u.c[j];
        if (K.nul(uj)) continue;
        s = K.add(s, K.mul(K.mul(K.de(j), uj), w[k - j]));
      }
      w[k] = K.div(s, K.de(k));
    }
    return { c: w, ok: u.ok };
  }
  // log u : u w' = u'
  function jLog(K, u) {
    const L = u.c.length, w = new Array(L);
    if (petit(K, u.c[0], echelle(K, u))) throw erreur('horsDomaine');
    w[0] = K.fonction0('ln', u.c[0]);
    for (let k = 1; k < L; k++) {
      let s = K.zero;
      for (let j = 1; j < k; j++) {
        const wj = w[j];
        if (K.nul(wj)) continue;
        s = K.add(s, K.mul(K.mul(K.de(j), wj), u.c[k - j]));
      }
      w[k] = K.div(K.sub(u.c[k], K.div(s, K.de(k))), u.c[0]);
    }
    return { c: w, ok: u.ok };
  }
  // sin u et cos u (ou sinh u et cosh u) ensemble : s' = c u', c' = ∓ s u'
  function jSinCos(K, u, hyper) {
    const L = u.c.length, s = new Array(L), c = new Array(L);
    s[0] = K.fonction0(hyper ? 'sinh' : 'sin', u.c[0]);
    c[0] = K.fonction0(hyper ? 'cosh' : 'cos', u.c[0]);
    for (let k = 1; k < L; k++) {
      let a = K.zero, b = K.zero;
      for (let j = 1; j <= k; j++) {
        const uj = u.c[j];
        if (K.nul(uj)) continue;
        const ju = K.mul(K.de(j), uj);
        a = K.add(a, K.mul(ju, c[k - j]));
        b = K.add(b, K.mul(ju, s[k - j]));
      }
      s[k] = K.div(a, K.de(k));
      c[k] = K.div(hyper ? b : K.neg(b), K.de(k));
    }
    return [{ c: s, ok: u.ok }, { c, ok: u.ok }];
  }
  // u^k, k entier ≥ 0 (multiplications : aucune condition sur u(c))
  function jPuissanceEntiere(K, u, k) {
    const L = u.c.length;
    let res = jConst(K, L, K.un), base = u;
    res.ok = u.ok;
    while (k > 0) {
      if (k & 1) res = jMul(K, res, base);
      k >>= 1;
      if (k) base = jMul(K, base, base);
    }
    return res;
  }
  // u^r, r constant : u w' = r w u'
  function jPuissance(K, u, r) {
    const L = u.c.length;
    const ent = K.entier(r);
    if (ent !== null) {
      if (ent >= 0) return jPuissanceEntiere(K, u, ent);
      return jDiv(K, Object.assign(jConst(K, L, K.un), { ok: u.ok }), jPuissanceEntiere(K, u, -ent));
    }
    if (petit(K, u.c[0], echelle(K, u))) throw erreur('nonLisse');   // √h, h^(1/3)… : pas de dérivées en c
    const w = new Array(L);
    w[0] = K.puissance0(u.c[0], r);
    for (let k = 1; k < L; k++) {
      let s = K.zero;
      for (let j = 1; j <= k; j++) {
        const uj = u.c[j];
        if (K.nul(uj)) continue;
        const coef = K.sub(K.mul(r, K.de(j)), K.de(k - j));
        s = K.add(s, K.mul(K.mul(coef, uj), w[k - j]));
      }
      w[k] = K.div(s, K.mul(K.de(k), u.c[0]));
    }
    return { c: w, ok: u.ok };
  }

  const jUn = (K, u) => Object.assign(jConst(K, u.c.length, K.un), { ok: u.ok });
  function jFonction(K, nom, u) {
    switch (nom) {
      case 'exp': return jExp(K, u);
      case 'ln': case 'log': return jLog(K, u);
      case 'sin': return jSinCos(K, u, false)[0];
      case 'cos': return jSinCos(K, u, false)[1];
      case 'tan': { const [s, c] = jSinCos(K, u, false); return jDiv(K, s, c); }
      case 'sinh': return jSinCos(K, u, true)[0];
      case 'cosh': return jSinCos(K, u, true)[1];
      case 'tanh': { const [s, c] = jSinCos(K, u, true); return jDiv(K, s, c); }
      case 'sqrt': return jPuissance(K, u, K.div(K.un, K.de(2)));
      case 'arctan': {
        const g = jDiv(K, jUn(K, u), jAdd(K, jUn(K, u), jMul(K, u, u)));
        return jPrimitive(K, g, u, K.fonction0('arctan', u.c[0]));
      }
      case 'arcsin': case 'arccos': {
        const w0 = K.fonction0(nom, u.c[0]);
        const g = jPuissance(K, jSub(K, jUn(K, u), jMul(K, u, u)), K.neg(K.div(K.un, K.de(2))));
        return jPrimitive(K, nom === 'arcsin' ? g : jNeg(K, g), u, w0);
      }
      case 'erf': {
        if (K.exact) throw IRRATIONNEL;
        const g = jEchelle(K, jExp(K, jNeg(K, jMul(K, u, u))), DEUX_SUR_RACINE_PI);
        return jPrimitive(K, g, u, erf(u.c[0]));
      }
      case 'abs': {
        let nulle = true;
        for (let j = 0; j < u.ok; j++) if (!K.nul(u.c[j])) { nulle = false; break; }
        if (nulle) return u;
        if (petit(K, u.c[0], echelle(K, u))) throw erreur('nonLisse');
        return K.signe(u.c[0]) > 0 ? u : jNeg(K, u);
      }
      default: throw erreur('interne');
    }
  }

  // Le développement de la formule en c, à L coefficients
  function jetArbre(K, a, ctx) {
    const L = ctx.L;
    switch (a.t) {
      case 'par': return jetArbre(K, a.a, ctx);
      case 'num': return jConst(K, L, K.deTexte(a.src));
      case 'x': return jVar(K, L, ctx.c);
      case 'm':
        if (ctx.m === null || ctx.m === undefined) throw K.exact ? IRRATIONNEL : erreur('interne');
        return jConst(K, L, ctx.m);
      case 'const': return jConst(K, L, K.constante(a.nom));
      case 'neg': return jNeg(K, jetArbre(K, a.a, ctx));
      case 'add': return jAdd(K, jetArbre(K, a.a, ctx), jetArbre(K, a.b, ctx));
      case 'sub': return jSub(K, jetArbre(K, a.a, ctx), jetArbre(K, a.b, ctx));
      case 'mul': return jMul(K, jetArbre(K, a.a, ctx), jetArbre(K, a.b, ctx));
      case 'div': return jDiv(K, jetArbre(K, a.a, ctx), jetArbre(K, a.b, ctx));
      case 'fact': {
        const v = jetArbre(K, a.a, ctx);
        const k = dependDeX(a.a) ? null : K.entier(v.c[0]);
        if (k === null || k < 0) throw erreur('factorielle');
        return jConst(K, L, K.factorielle(k));
      }
      case 'pow': {
        const base = sansPar(a.a);
        if (base.t === 'const' && base.nom === 'e') return jExp(K, jetArbre(K, a.b, ctx));   // e^u
        if (!dependDeX(a.b)) return jPuissance(K, jetArbre(K, a.a, ctx), jetArbre(K, a.b, ctx).c[0]);
        // u^v = exp(v log u)
        return jExp(K, jMul(K, jetArbre(K, a.b, ctx), jLog(K, jetArbre(K, a.a, ctx))));
      }
      case 'fn': return jFonction(K, a.nom, jetArbre(K, a.a, ctx));
      default: throw erreur('interne');
    }
  }

  function developper(K, arbre, c, N, m) {
    let L = N + 1;
    for (let essai = 0; essai < 4; essai++) {
      const j = jetArbre(K, arbre, { L, c, m });
      if (j.ok >= N + 1) return j.c.slice(0, N + 1);
      if (j.ok <= 0) throw erreur('pole');
      L += N + 1 - j.ok;                                  // une simplification a consommé des ordres
    }
    throw erreur('pole');
  }

  // Coefficients de Taylor a_0, …, a_N de f en c (flottants). Lève ErreurFormule :
  //   pole (f n'est pas définie en c), horsDomaine, nonLisse (pas de dérivées de tous les ordres en c)
  function coefficientsTaylor(arbre, c, N, m) {
    simplifications = 0;
    const a = developper(KF, arbre, c, N, m === undefined ? null : m);
    const res = new Float64Array(N + 1);
    for (let k = 0; k <= N; k++) {
      if (!Number.isFinite(a[k])) throw erreur(k === 0 ? 'horsDomaine' : 'nonLisse');
      res[k] = a[k];
    }
    res.simplifie = simplifications > 0;                  // c est une singularité apparente (sin(x)/x en 0)
    return res;
  }
  // Le premier coefficient douteux : a (en c) et b (en un centre voisin) devraient coïncider.
  // Près d'une singularité apparente de la formule (sin(x)/x près de 0, mais pas en 0), le
  // calcul en virgule flottante perd ses chiffres aux ordres élevés : les deux résultats
  // diffèrent alors complètement. Renvoie a.length si tout concorde.
  function premierDouteux(a, b) {
    const N = a.length - 1;
    for (let k = 0; k <= N; k++) {
      const voisins = Math.max(Math.abs(a[k]), k > 0 ? Math.abs(a[k - 1]) : 0, k < N ? Math.abs(a[k + 1]) : 0);
      if (Math.abs(a[k] - b[k]) > 1e-3 * Math.max(Math.abs(a[k]), Math.abs(b[k])) + 1e-9 * voisins) return k;
    }
    return N + 1;
  }
  // Combien de coefficients de a (calculés en c) sont fiables : a_0, …, a_{k − 1}
  function ordreFiable(arbre, c, a, m) {
    if (a.simplifie) return a.length;
    let b;
    try { b = coefficientsTaylor(arbre, c + 1e-12 * Math.max(1, Math.abs(c)), a.length - 1, m); } catch (e) { return a.length; }
    return premierDouteux(a, b);
  }
  // Les mêmes, exacts : un tableau de rationnels, ou null si un coefficient est
  // irrationnel (ou si le calcul devient trop long). c et m : rationnels (ou null).
  function coefficientsExacts(arbre, c, N, m, budget) {
    if (!KQ || !c) return null;
    credit = budget || 400000;
    try {
      return developper(KQ, arbre, c, N, m || null);
    } catch (e) {
      if (e === IRRATIONNEL || e === BUDGET || e instanceof ErreurFormule || e instanceof RangeError) return null;
      throw e;
    }
  }
  // Une expression sans x (le centre c, le paramètre m) : sa valeur et, si possible, sa valeur exacte
  function evaluerConstante(src) {
    const arbre = analyser(src);
    if (dependDeX(arbre) || dependDeM(arbre)) throw erreur('constante');
    const v = developper(KF, arbre, 0, 0, null)[0];
    if (!Number.isFinite(v)) throw erreur('horsDomaine');
    let q = null;
    if (KQ) {
      credit = 20000;
      try { q = developper(KQ, arbre, KQ.zero, 0, null)[0]; } catch (e) { q = null; }
    }
    return { v, q, arbre, tex: (opts) => texFormule(arbre, opts) };
  }
  // La formule est-elle visiblement un polynôme en x ? (sommes, produits, puissances
  // entières ≥ 0, divisions par des constantes) ; m : la valeur courante du paramètre
  function estPolynome(a, m) {
    a = sansPar(a);
    switch (a.t) {
      case 'num': case 'x': case 'm': case 'const': return true;
      case 'neg': return estPolynome(a.a, m);
      case 'add': case 'sub': case 'mul': return estPolynome(a.a, m) && estPolynome(a.b, m);
      case 'div': return estPolynome(a.a, m) && !dependDeX(a.b);
      case 'pow': {
        if (!dependDeX(a.a)) return !dependDeX(a.b);
        if (dependDeX(a.b) || !estPolynome(a.a, m)) return false;
        let e;
        try { e = developper(KF, a.b, 0, 0, m === undefined ? null : m)[0]; } catch (_) { return false; }
        return Number.isInteger(e) && e >= 0 && e <= 4000;
      }
      case 'fact': case 'fn': return !dependDeX(a.a);
      default: return false;
    }
  }
  // Le développement de f en chaque point d'une grille (pour le reste de Lagrange) :
  // un tableau de Float64Array (ou null aux points où f n'a pas de développement).
  // Les coefficients douteux (voir premierDouteux) sont remplacés par NaN (« inconnu »).
  function developpementsSurGrille(arbre, xs, N, m) {
    const res = new Array(xs.length);
    for (let i = 0; i < xs.length; i++) {
      let a;
      try { a = coefficientsTaylor(arbre, xs[i], N, m); } catch (e) { res[i] = null; continue; }
      const k = ordreFiable(arbre, xs[i], a, m);
      for (let j = k; j <= N; j++) a[j] = NaN;
      res[i] = a;
    }
    return res;
  }

  // ===========================================================================
  //  6. Outils
  // ===========================================================================
  // P_n(c + h), par le schéma de Horner
  function valeurPolynome(a, n, h) {
    let s = 0;
    for (let k = Math.min(n, a.length - 1); k >= 0; k--) s = s * h + a[k];
    return s;
  }
  // Les polynômes de Taylor P_k (k dans ks) sur une grille : Map k → Float64Array
  function polynomesSurGrille(a, c, xs, ks) {
    const res = new Map();
    let kmax = 0;
    for (const k of ks) { res.set(k, new Float64Array(xs.length)); if (k > kmax) kmax = k; }
    kmax = Math.min(kmax, a.length - 1);
    const veux = new Uint8Array(kmax + 1);
    for (const k of ks) if (k <= kmax) veux[k] = 1;
    for (let i = 0; i < xs.length; i++) {
      const h = xs[i] - c;
      let p = 1, s = 0;
      for (let k = 0; k <= kmax; k++) {
        s += a[k] * p;
        p *= h;
        if (veux[k]) res.get(k)[i] = s;
      }
      for (const k of ks) if (k > kmax) res.get(k)[i] = s;
    }
    return res;
  }
  // Degré du polynôme si les coefficients s'annulent à partir d'un rang (sinon −1).
  // Des coefficients qui décroissent vite (rayon de convergence grand) ne sont pas nuls :
  // on exige une chute brutale, d'au moins six ordres de grandeur, après le dernier.
  function degrePolynome(a) {
    let ech = 0;
    for (let k = 0; k < a.length; k++) ech = Math.max(ech, Math.abs(a[k]));
    if (ech === 0) return 0;
    let d = a.length - 1;
    while (d > 0 && Math.abs(a[d]) <= 1e-13 * ech) d--;
    if (d > (a.length - 1) / 2) return -1;
    let queue = 0;
    for (let k = d + 1; k < a.length; k++) queue = Math.max(queue, Math.abs(a[k]));
    return queue === 0 || Math.abs(a[d]) >= 1e6 * queue ? d : -1;
  }

  // Rayon de convergence estimé à partir des coefficients a_0, …, a_K.
  // Modèle : ln |a_k| ≈ −k ln R + α ln k + β (singularité algébrique ou logarithmique
  // sur le cercle de convergence). On ne garde que l'enveloppe supérieure des |a_k|
  // (coefficients nuls, oscillations) : c'est une limite supérieure, comme dans le
  // théorème de Cauchy–Hadamard. Si la pente continue de décroître, R = +∞.
  //   → { R, infini, polynome, fiable }
  function estimerRayon(a) {
    const K = a.length - 1;
    const deg = degrePolynome(a);
    if (deg >= 0) return { R: Infinity, infini: true, polynome: true, degre: deg, fiable: true };
    const larg = K >= 40 ? 4 : 2, env = [];
    for (let k0 = Math.max(3, Math.floor(K / 5)); k0 + larg - 1 <= K; k0 += larg) {
      let kb = -1, yb = -Infinity;
      for (let k = k0; k < k0 + larg; k++) {
        const g = Math.abs(a[k]);
        if (g > 0 && Number.isFinite(g)) { const y = Math.log(g); if (y > yb) { yb = y; kb = k; } }
      }
      if (kb > 0) env.push([kb, yb]);
    }
    if (env.length < 5) return { R: NaN, infini: false, polynome: false, fiable: false };
    const pente = (pts) => {
      let sx = 0, sy = 0, sxx = 0, sxy = 0;
      for (const [x, y] of pts) { sx += x; sy += y; sxx += x * x; sxy += x * y; }
      const n = pts.length;
      return (n * sxy - sx * sy) / (n * sxx - sx * sx);
    };
    const mi = Math.floor(env.length / 2);
    const p1 = pente(env.slice(0, mi)), p2 = pente(env.slice(mi));
    if (p2 < p1 - 0.2) return { R: Infinity, infini: true, polynome: false, fiable: p2 < p1 - 0.3 };
    // moindres carrés à trois paramètres sur toute l'enveloppe : y = b0 + b1 k + b2 ln k
    const n = env.length, M = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], V = [0, 0, 0];
    for (const [k, y] of env) {
      const f = [1, k, Math.log(k)];
      for (let i = 0; i < 3; i++) { V[i] += f[i] * y; for (let j = 0; j < 3; j++) M[i][j] += f[i] * f[j]; }
    }
    let b1 = p2;
    const det = (A) => A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]);
    const D = det(M);
    if (n >= 6 && Math.abs(D) > 1e-9) {
      const M1 = M.map((ligne, i) => [ligne[0], V[i], ligne[2]]);
      const cand = det(M1) / D;
      if (Number.isFinite(cand) && Math.abs(cand - p2) < 0.35) b1 = cand;
    }
    const R = Math.exp(-b1);
    return { R, infini: false, polynome: false, fiable: Math.abs(p2 - p1) < 0.12 && Number.isFinite(R) };
  }

  // Pas « joli » (1, 2 ou 5 × 10^k) pour une graduation
  function pasJoli(etendue, cible) {
    const brut = etendue / Math.max(1, cible);
    const p = Math.pow(10, Math.floor(Math.log10(brut)));
    const m = brut / p;
    return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p;
  }

  const SeriesTaylorNoyau = {
    ErreurFormule, analyser, texFormule, compiler, creerFonction, dependDeX, dependDeM, sansPar,
    erf, FACT,
    exactDisponible: !!B,
    Q: B ? { creer: Q, entier: qEntier, add: qAdd, sub: qSub, mul: qMul, div: qDiv, neg: qNeg, nul: qNul, egal: qEgal,
      deTexte: qDeTexte, deNombre: qDeNombre, versNombre: qVersNombre, puissance: qPuissance } : null,
    coefficientsTaylor, coefficientsExacts, evaluerConstante, developpementsSurGrille, estPolynome, ordreFiable,
    valeurPolynome, polynomesSurGrille, degrePolynome, estimerRayon, pasJoli,
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = SeriesTaylorNoyau;
  else racine.SeriesTaylorNoyau = SeriesTaylorNoyau;
})(typeof window !== 'undefined' ? window : globalThis);
