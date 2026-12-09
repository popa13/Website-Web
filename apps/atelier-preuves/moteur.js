/* Atelier des preuves — le moteur.
   1. Lecture des expressions tapées par l'étudiant : syntaxe souple (2n, M q^n, |x|/|x0|, (n+1)!),
      évaluation numérique et écriture en LaTeX pour l'aperçu.
   2. Banc d'essai : chaque étape « saisie » donne une liste de tests ; chaque test tire des centaines
      de cas au hasard (générateur à graine, donc reproductible) et cherche un contre-exemple.
   3. Vérification d'un ordre de lignes (preuve à remettre en ordre) par prérequis.
   4. Rendu des textes : $...$ et $$...$$ passés à KaTeX. */
(function (G) {
  'use strict';

  // ---------------------------------------------------------------- lecture
  const FONCTIONS = { abs: 1, sqrt: 1, exp: 1, log: 1, ln: 1, sin: 1, cos: 1, max: 2, min: 2 };
  const GRECS = { alpha: '\\alpha', beta: '\\beta', xi: '\\xi', rho: '\\rho', eps: '\\varepsilon', epsilon: '\\varepsilon', lambda: '\\lambda', mu: '\\mu' };

  class ErreurSaisie extends Error {}
  const erreur = (m) => new ErreurSaisie(m);

  function lexer(src) {
    const t = [];
    let i = 0;
    const s = String(src);
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if (/[0-9.]/.test(c)) {
        let j = i;
        while (j < s.length && /[0-9.]/.test(s[j])) j++;
        const txt = s.slice(i, j);
        if ((txt.match(/\./g) || []).length > 1 || txt === '.') throw erreur('Nombre mal écrit : « ' + txt + ' » (utilisez le point décimal : 0.5).');
        t.push({ k: 'num', v: parseFloat(txt), txt });
        i = j; continue;
      }
      if (/[A-Za-z]/.test(c)) {
        let j = i;
        while (j < s.length && /[A-Za-z0-9_']/.test(s[j])) j++;
        t.push({ k: 'id', v: s.slice(i, j) });
        i = j; continue;
      }
      if ('+-*/^!(),|'.includes(c)) { t.push({ k: c }); i++; continue; }
      if (c === '·' || c === '×') { t.push({ k: '*' }); i++; continue; }
      if (c === '−' || c === '–') { t.push({ k: '-' }); i++; continue; }
      throw erreur('Caractère non reconnu : « ' + c + ' ».');
    }
    return t;
  }

  function lire(src) {
    const tk = lexer(src);
    if (!tk.length) throw erreur('Tapez une expression.');
    let p = 0, abs = 0;
    const voir = () => tk[p];
    const prendre = () => tk[p++];
    const attendre = (k) => {
      const t = prendre();
      if (!t || t.k !== k) throw erreur(k === ')' ? 'Une parenthèse fermante manque.' : k === '|' ? 'Une barre de valeur absolue fermante manque.' : '« ' + k + ' » attendu.');
    };
    const debut = (t) => t && (t.k === 'num' || t.k === 'id' || t.k === '(' || (t.k === '|' && abs === 0));
    function expr() {
      let a = terme();
      while (voir() && (voir().k === '+' || voir().k === '-')) { const op = prendre().k; a = { t: op, a, b: terme() }; }
      return a;
    }
    function terme() {
      let a = unaire();
      for (;;) {
        const t = voir();
        if (t && (t.k === '*' || t.k === '/')) { prendre(); a = { t: t.k, a, b: unaire() }; }
        else if (debut(t)) a = { t: '*', a, b: puissance(), impl: true };
        else break;
      }
      return a;
    }
    function unaire() {
      if (voir() && voir().k === '-') { prendre(); return { t: 'neg', a: unaire() }; }
      if (voir() && voir().k === '+') { prendre(); return unaire(); }
      return puissance();
    }
    function puissance() {
      const b = postfixe();
      if (voir() && voir().k === '^') { prendre(); return { t: '^', a: b, b: unaire() }; }
      return b;
    }
    function postfixe() {
      let a = primaire();
      while (voir() && voir().k === '!') { prendre(); a = { t: '!', a }; }
      return a;
    }
    function primaire() {
      const t = prendre();
      if (!t) throw erreur('Expression incomplète.');
      if (t.k === 'num') return { t: 'num', v: t.v, txt: t.txt };
      if (t.k === '(') { const a = expr(); attendre(')'); return { t: 'par', a }; }
      if (t.k === '|') { abs++; const a = expr(); abs--; attendre('|'); return { t: 'f', f: 'abs', args: [a] }; }
      if (t.k === 'id') {
        if (FONCTIONS[t.v] !== undefined) {
          if (!voir() || voir().k !== '(') throw erreur('La fonction ' + t.v + ' demande des parenthèses : ' + t.v + '(…).');
          prendre();
          const args = [expr()];
          while (voir() && voir().k === ',') { prendre(); args.push(expr()); }
          attendre(')');
          if (args.length !== FONCTIONS[t.v]) throw erreur(t.v + ' attend ' + FONCTIONS[t.v] + ' argument' + (FONCTIONS[t.v] > 1 ? 's' : '') + '.');
          return { t: 'f', f: t.v === 'ln' ? 'log' : t.v, args };
        }
        return { t: 'id', v: t.v };
      }
      if (t.k === ')') throw erreur('Parenthèse fermante en trop.');
      throw erreur('« ' + t.k + ' » inattendu.');
    }
    const a = expr();
    if (p < tk.length) {
      const t = tk[p];
      throw erreur(t.k === ')' ? 'Parenthèse fermante en trop.' : t.k === '|' ? 'Barre « | » inattendue (pour des valeurs absolues imbriquées, utilisez abs(…)).' : '« ' + (t.k === 'id' ? t.v : t.k) + ' » inattendu.');
    }
    return a;
  }

  // Remplace les noms tapés par les noms canoniques de l'étape ; refuse les inconnus.
  function resoudre(ast, vars, interdites) {
    const alias = {};
    for (const [nom, liste] of Object.entries(vars)) for (const a of liste) alias[a] = nom;
    const permis = Object.values(vars).map((l) => l[0]);
    (function visite(n) {
      if (!n) return;
      if (n.t === 'id') {
        if (alias[n.v] !== undefined) { n.nom = alias[n.v]; return; }
        if (n.v === 'pi') { n.c = Math.PI; return; }
        if (n.v === 'e') { n.c = Math.E; return; }
        if (interdites && interdites[n.v]) throw erreur(interdites[n.v]);
        const proche = permis.find((p) => n.v.startsWith(p) && n.v.length > p.length);
        throw erreur('Variable inconnue « ' + n.v + ' ». Permises : ' + permis.join(', ') + '.' + (proche ? ' Pour un produit, écrivez ' + proche + '*' + n.v.slice(proche.length) + '.' : ''));
      }
      if (n.a) visite(n.a);
      if (n.b) visite(n.b);
      if (n.args) n.args.forEach(visite);
    })(ast);
    return ast;
  }

  function fact(x) {
    if (!Number.isInteger(x) || x < 0) return NaN;
    if (x > 170) return Infinity;
    let r = 1;
    for (let i = 2; i <= x; i++) r *= i;
    return r;
  }

  function compiler(n) {
    switch (n.t) {
      case 'num': return () => n.v;
      case 'id': return n.c !== undefined ? () => n.c : (e) => e[n.nom];
      case 'par': return compiler(n.a);
      case 'neg': { const a = compiler(n.a); return (e) => -a(e); }
      case '+': { const a = compiler(n.a), b = compiler(n.b); return (e) => a(e) + b(e); }
      case '-': { const a = compiler(n.a), b = compiler(n.b); return (e) => a(e) - b(e); }
      case '*': { const a = compiler(n.a), b = compiler(n.b); return (e) => a(e) * b(e); }
      case '/': { const a = compiler(n.a), b = compiler(n.b); return (e) => a(e) / b(e); }
      case '^': { const a = compiler(n.a), b = compiler(n.b); return (e) => Math.pow(a(e), b(e)); }
      case '!': { const a = compiler(n.a); return (e) => fact(a(e)); }
      case 'f': {
        const g = n.args.map(compiler);
        const F = { abs: Math.abs, sqrt: Math.sqrt, exp: Math.exp, log: Math.log, sin: Math.sin, cos: Math.cos, max: Math.max, min: Math.min }[n.f];
        return g.length === 1 ? (e) => F(g[0](e)) : (e) => F(g[0](e), g[1](e));
      }
    }
    throw new Error('nœud inconnu');
  }

  // ---------------------------------------------------------------- LaTeX
  function texNom(nom, noms) {
    if (noms && noms[nom]) return noms[nom];
    if (GRECS[nom]) return GRECS[nom];
    const m = /^([A-Za-z]+?)_?([0-9]+|[a-z])$/.exec(nom);
    if (m && nom.length <= 4 && m[1].length === 1) return m[1] + '_{' + m[2] + '}';
    return nom.replace(/'/g, "'");
  }
  function sansPar(n) { return n.t === 'par' ? n.a : n; }
  function tex(n, noms) {
    const T = (m) => tex(m, noms);
    const base = (m) => (m.t === 'id' || m.t === 'par' || (m.t === 'num' && m.v >= 0) || (m.t === 'f' && m.f === 'abs')) ? T(m) : '\\left(' + T(m) + '\\right)';
    const facteur = (m) => (m.t === '+' || m.t === '-') ? '\\left(' + T(m) + '\\right)' : T(m);
    switch (n.t) {
      case 'num': return n.txt.replace('.', '{,}');
      case 'id': return n.c !== undefined ? (n.v === 'pi' ? '\\pi' : 'e') : texNom(n.nom, noms);
      case 'par': return '\\left(' + T(n.a) + '\\right)';
      case 'neg': return '-' + facteur(n.a);
      case '+': return T(n.a) + ' + ' + T(n.b);
      case '-': return T(n.a) + ' - ' + facteur(n.b);
      case '*': {
        const point = n.b.t === 'num' || (n.b.t === 'neg') || (!n.impl && n.a.t === 'num' && n.b.t === 'num');
        return facteur(n.a) + (point ? ' \\cdot ' : ' \\, ') + facteur(n.b);
      }
      case '/': return '\\frac{' + T(sansPar(n.a)) + '}{' + T(sansPar(n.b)) + '}';
      case '^': return base(n.a) + '^{' + T(sansPar(n.b)) + '}';
      case '!': return base(n.a) + '!';
      case 'f': {
        const a = n.args.map((m) => T(sansPar(m)));
        if (n.f === 'abs') return '\\left|' + a[0] + '\\right|';
        if (n.f === 'sqrt') return '\\sqrt{' + a[0] + '}';
        if (n.f === 'exp') return 'e^{' + a[0] + '}';
        if (n.f === 'max' || n.f === 'min') return '\\' + n.f + '\\{' + a[0] + ', ' + a[1] + '\\}';
        return '\\' + n.f + '\\left(' + a[0] + '\\right)';
      }
    }
    return '?';
  }

  // ---------------------------------------------------------------- hasard à graine
  function aleatoire(graine) {
    let s = (graine >>> 0) || 1;
    const u = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
    return {
      r: u,
      u: (a, b) => a + (b - a) * u(),
      i: (a, b) => a + Math.floor((b - a + 1) * u()),
      signe: () => (u() < 0.5 ? -1 : 1),
      nz: (a, b) => (u() < 0.5 ? -1 : 1) * (a + (b - a) * u()),
      parmi: (l) => l[Math.floor(u() * l.length)],
    };
  }
  function hacher(txt) {
    let h = 2166136261;
    for (let i = 0; i < txt.length; i++) { h ^= txt.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h;
  }

  // ---------------------------------------------------------------- tests
  const proche = (a, b, tol = 1e-7) => Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= tol * (1 + Math.abs(b));
  // Un test : { nom, n, gen(A) -> cas, verif(f, cas) -> true | message }.
  // f(env) évalue l'expression de l'étudiant ; cas : valeurs nommées (les clés commençant par _ sont cachées).
  const T = {
    vrai: (nom, gen, pred, n = 200) => ({ nom, n, gen, verif: (f, c) => pred(f(c), c, f) }),
    fn: (nom, gen, pred, n = 40) => ({ nom, n, gen, verif: (f, c) => pred(f, c) }),
    egal: (nom, gen, cible, n = 150, tol = 1e-7) => ({
      nom, n, gen,
      verif: (f, c) => { const v = f(c), w = cible(c); return proche(v, w, tol) || { msg: 'votre expression vaut $' + texNombre(v) + '$, il faudrait $' + texNombre(w) + '$.' }; },
    }),
    majore: (nom, gen, gauche, n = 300) => ({
      nom, n, gen,
      verif: (f, c) => { const v = f(c), g = gauche(c); return (Number.isFinite(v) && v >= g * (1 - 1e-9) - 1e-12) || { msg: 'votre majorant vaut $' + texNombre(v) + '$, mais la quantité à majorer vaut $' + texNombre(g) + '$.' }; },
    }),
  };
  // Sommes partielles d'une suite de termes positifs : la série semble-t-elle converger ?
  function serieConverge(terme) {
    let s = 0, s800 = NaN;
    for (let k = 0; k <= 3200; k++) {
      const t = Math.abs(terme(k));
      if (!Number.isFinite(t)) return false;
      s += t;
      if (k === 800) s800 = s;
    }
    return Math.abs(s - s800) <= 1e-6 * (1 + Math.abs(s800));
  }

  // Nature d'une série à termes positifs qui peut converger lentement (p-séries, chapitre 3). On compare
  // des blocs D_k = |a_(2^k)| + … + |a_(2^(k+1) - 1)| (l'idée de la condensation de Cauchy) : pour
  // a_n ≈ n^(-p), le rapport D_(k+1) / D_k vaut à peu près 2^(1-p), < 1 si p > 1, 1 si p = 1, > 1 si p < 1.
  // Réponse : 'converge', 'diverge' ou '?' (entre les deux, par exemple 1/(n log n)).
  function natureSerie(terme, kmax = 16) {
    const D = [];
    for (let k = kmax - 2; k <= kmax; k++) {
      let s = 0;
      for (let n = 2 ** k; n < 2 ** (k + 1); n++) {
        const t = Math.abs(terme(n));
        if (!Number.isFinite(t)) return 'diverge';
        s += t;
      }
      D.push(s);
    }
    if (D[2] === 0) return 'converge';
    if (D[1] === 0) return 'diverge';
    const r1 = D[1] / D[0], r2 = D[2] / D[1];
    if (r1 <= 0.9 && r2 <= 0.9) return 'converge';
    if (r2 >= 0.98) return 'diverge';
    return '?';
  }

  // Nature d'une série dont les termes changent de signe : on regarde l'oscillation des sommes
  // partielles S_n pour 2^17 <= n <= 2^18. Petite (< 0,02) : la série converge ; grande (> 0,1) : elle
  // diverge ; entre les deux, '?' (convergence trop lente pour être vue, comme celle de (-1)^n / n^0,1).
  function natureSigne(terme) {
    let s = 0, min = Infinity, max = -Infinity;
    for (let n = 1; n <= 2 ** 18; n++) {
      const t = terme(n);
      if (!Number.isFinite(t)) return 'diverge';
      s += t;
      if (n >= 2 ** 17) { if (s < min) min = s; if (s > max) max = s; }
    }
    const osc = max - min;
    return osc < 0.02 ? 'converge' : osc > 0.1 ? 'diverge' : '?';
  }

  // Les entiers de cinq chiffres ou plus sont groupés par trois, à la française (12 530).
  const grouper = (t, sep) => t.replace(/^(-?)(\d{5,})/, (m, signe, ent) => signe + ent.replace(/\B(?=(\d{3})+(?!\d))/g, sep));
  function nombre(v) {
    if (Number.isNaN(v)) return 'indéfini';
    if (!Number.isFinite(v)) return v > 0 ? '+∞' : '−∞';
    if (Number.isInteger(v) && Math.abs(v) < 1e9) return grouper(String(v), '\u202f').replace('-', '−');
    const a = Math.abs(v);
    let t = (a !== 0 && (a < 1e-3 || a >= 1e6)) ? v.toExponential(2).replace('e', ' × 10^') : grouper(String(Number(v.toPrecision(4))), '\u202f');
    return t.replace('.', ',').replace('^+', '^').replace(/-/g, '−');
  }
  function texNombre(v) {
    if (Number.isNaN(v)) return '\\text{indéfini}';
    if (!Number.isFinite(v)) return v > 0 ? '+\\infty' : '-\\infty';
    if (Number.isInteger(v) && Math.abs(v) < 1e9) return grouper(String(v), '\\,');
    const a = Math.abs(v);
    if (a !== 0 && (a < 1e-3 || a >= 1e6)) {
      const [m, e] = v.toExponential(2).split('e');
      return m.replace('.', '{,}') + ' \\cdot 10^{' + parseInt(e, 10) + '}';
    }
    return grouper(String(Number(v.toPrecision(4))), '\\,').replace('.', '{,}');
  }

  // Exécute les tests d'une étape « saisie » sur le texte tapé.
  function executer(saisie, src) {
    let ast;
    try { ast = resoudre(lire(src), saisie.vars, saisie.interdites); }
    catch (e) { if (e instanceof ErreurSaisie) return { ok: false, erreur: e.message }; throw e; }
    const f = compiler(ast);
    const latex = tex(ast, saisie.noms);
    const resultats = [];
    let ok = true;
    saisie.tests.forEach((test, k) => {
      const A = aleatoire(hacher(src) + 7919 * (k + 1));
      let r = { nom: test.nom, ok: true };
      for (let i = 0; i < test.n; i++) {
        const cas = test.gen(A, i);
        let v;
        try { v = test.verif(f, cas); } catch (e) { v = { msg: 'le calcul a échoué (' + e.message + ').' }; }
        if (v !== true) {
          r = { nom: test.nom, ok: false, cas, msg: typeof v === 'string' ? v : v && v.msg ? v.msg : 'propriété fausse dans ce cas.' };
          break;
        }
      }
      if (!r.ok) ok = false;
      resultats.push(r);
    });
    return { ok, latex, resultats };
  }

  // Aperçu en direct : LaTeX de l'expression ou message d'erreur.
  function apercu(saisie, src) {
    if (!String(src).trim()) return { vide: true };
    try { return { latex: tex(resoudre(lire(src), saisie.vars, saisie.interdites), saisie.noms) }; }
    catch (e) { if (e instanceof ErreurSaisie) return { erreur: e.message }; throw e; }
  }

  // ---------------------------------------------------------------- ordre
  // lignes : [{ id, t, req: [ids] }] ; pieges : [{ id, t, fb }] ; choisies : ids dans l'ordre.
  function verifierOrdre(lignes, pieges, choisies) {
    const parId = Object.fromEntries(lignes.map((l) => [l.id, l]));
    const piege = Object.fromEntries((pieges || []).map((l) => [l.id, l]));
    for (const id of choisies) if (piege[id]) return { ok: false, id, msg: piege[id].fb };
    const vu = new Set();
    for (const id of choisies) {
      const L = parId[id];
      const manque = (L.req || []).find((r) => !vu.has(r));
      if (manque) return { ok: false, id, msg: 'Cette ligne s\'appuie sur « ' + parId[manque].t.replace(/[.\s]+$/, '') + ' », qui n\'est pas encore établie plus haut.' };
      vu.add(id);
    }
    const reste = lignes.filter((l) => !vu.has(l.id));
    if (reste.length) return { ok: false, partiel: true, msg: 'Tout ce qui est écrit est logique, mais la preuve n\'est pas complète : il manque ' + reste.length + ' ligne' + (reste.length > 1 ? 's' : '') + '.' };
    return { ok: true };
  }

  // ---------------------------------------------------------------- rendu
  const MACROS = {
    '\\bR': '\\mathbb{R}', '\\bN': '\\mathbb{N}', '\\ra': '\\to', '\\rra': '\\to', '\\Ra': '\\Rightarrow',
    '\\eps': '\\varepsilon', '\\nra': '\\not\\to', '\\oa': '\\{', '\\fa': '\\}', '\\oc': '[', '\\fc': ']',
    '\\cvu': '\\rightrightarrows',
    // chapitres 1 et 2 (integrale-commands.tex, suites-commands.tex) ; \\normu sans argument optionnel :
    // pour un autre ensemble que A, écrire \\lVert f \\rVert_{[0, 1]}.
    '\\op': '(', '\\fp': ')', '\\bQ': '\\mathbb{Q}', '\\bZ': '\\mathbb{Z}',
    '\\cP': '\\mathcal{P}', '\\cQ': '\\mathcal{Q}', '\\cR': '\\mathcal{R}',
    '\\pP': '\\dot{\\mathcal{P}}', '\\pQ': '\\dot{\\mathcal{Q}}', '\\pas': '\\lVert #1 \\rVert',
    '\\SR': 'S\\!\\left(#1 ; #2\\right)', '\\SDi': 'L\\!\\left(#1 ; #2\\right)', '\\SDs': 'U\\!\\left(#1 ; #2\\right)',
    '\\Rab': '\\mathcal{R}[a, b]', '\\Rint': '\\mathcal{R}[#1]', '\\Dx': '(x_{#1} - x_{#1 - 1})',
    '\\normu': '\\lVert #1 \\rVert_A',
  };
  function math(texte, bloc) {
    if (!G.katex) return '<code>' + echapper(texte) + '</code>';
    return G.katex.renderToString(texte, { displayMode: !!bloc, throwOnError: false, macros: MACROS, strict: false });
  }
  // Texte rédigé (de confiance, il vient des niveaux) : $...$ et $$...$$ -> KaTeX, le reste tel quel.
  function rendre(txt) {
    // Hors des formules : espaces insécables du français (avant : ; ? ! », après «).
    // La ponctuation collée à une formule (« $x$. », et « $x$ : » avec son espace insécable) reste sur la
    // même ligne qu'elle.
    const re = /(?:\$\$([\s\S]+?)\$\$|\$([^$]+?)\$)((?: [:;?!])?[.,;:)]*)/g;
    const texte = (t) => t.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
    let sortie = '', i = 0, m;
    const s = String(txt);
    // La ponctuation collée à une formule entre dans sa dernière « base » KaTeX (insécable), et une
    // parenthèse ouvrante collée, dans sa première : une longue formule peut encore se couper après
    // ses relations, mais ni le point ni la parenthèse ne restent seuls en bout de ligne.
    const debut = '<span class="katex-html" aria-hidden="true"><span class="base">', fin = '</span></span></span>';
    while ((m = re.exec(s))) {
      let avant = s.slice(i, m.index);
      const [, bloc, ligne, ponct] = m;
      if (bloc !== undefined) { sortie += texte(avant) + math(bloc, true) + texte(ponct); i = re.lastIndex; continue; }
      let h = math(ligne, false);
      const ouvre = /\($/.test(avant) && h.includes(debut);
      if (ouvre) { avant = avant.slice(0, -1); h = h.replace(debut, debut + '<span class="ponct">(</span>'); }
      sortie += texte(avant);
      if (!ponct) sortie += h;
      else if (h.endsWith(fin) && h.includes(debut)) sortie += h.slice(0, -fin.length) + '<span class="ponct">' + texte(ponct) + '</span>' + fin;
      else sortie += '<span class="colle">' + h + texte(ponct) + '</span>';
      i = re.lastIndex;
    }
    return sortie + texte(s.slice(i));
  }
  function echapper(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  G.Atelier = { lire, resoudre, compiler, tex, executer, apercu, verifierOrdre, aleatoire, hacher, T, serieConverge, natureSerie, natureSigne, fact, proche, nombre, texNombre, texNom, rendre, math, echapper, MACROS };
})(typeof window !== 'undefined' ? window : globalThis);
