/* =============================================================================
   Séries de Taylor — catalogue (UQTR, MPU1054, section 4.3)
   Les fonctions des notes de cours : les développements usuels du tableau de la
   section, les autres exemples (substitution, rayon de convergence fini, fonction
   plate) et les applications (intégrale sans primitive usuelle, calcul de limites).

   Pour chaque fonction : la formule telle qu'on la tape (src), le développement en
   0 tel qu'il est écrit dans les notes, le rayon de convergence en un centre c
   quelconque, l'intervalle maximal contenant c où f possède des dérivées de tous
   les ordres, une majoration des dérivées (reste de Lagrange) lorsqu'elle est
   simple, la fenêtre de départ et le raisonnement des notes, en français et en
   anglais. Les formules des textes sont entre $ … $ (KaTeX).

   Les coefficients de Taylor eux-mêmes ne sont pas dans ce fichier : ils sont
   calculés par taylor-core.js à partir de src, pour tout centre c.
   ============================================================================= */
'use strict';

(function (racine) {
  const S = racine.SeriesTaylorNoyau || (typeof require === 'function' ? require('./taylor-core.js') : null);
  const R = String.raw;
  const INF = Infinity;
  const estNaturel = (m) => Number.isInteger(m) && m >= 0;
  const TOUT = () => ({ a: -INF, b: INF });

  // (sin x − x)/x³ et (e^x − 1 − x)/x², prolongées par continuité en 0 ; près de 0,
  // la formule perd tous ses chiffres : on prend le début de la série.
  function fLimiteSin(x) {
    if (Math.abs(x) < 0.15) { const u = x * x; return -1 / 6 + u * (1 / 120 - u * (1 / 5040 - u * (1 / 362880 - u / 39916800))); }
    return (Math.sin(x) - x) / (x * x * x);
  }
  function fLimiteExp(x) {
    if (Math.abs(x) < 0.05) return 1 / 2 + x * (1 / 6 + x * (1 / 24 + x * (1 / 120 + x * (1 / 720 + x / 5040))));
    return (Math.exp(x) - 1 - x) / (x * x);
  }

  const CATALOGUE = [
    // ------------------------------------------------------------------ développements usuels
    {
      id: 'exp', groupe: 'usuels', src: 'e^x', tex: 'e^x',
      serie: R`\sum_{n = 0}^\infty \frac{x^n}{n!}`, validite: R`x \in \bR`,
      composante: TOUT, rayon: () => INF,
      supCoef: (k, c, x) => Math.exp(Math.max(c, x) - lnFact(k)),
      fenetre: { xmin: -3.2, xmax: 2.7, ymin: -0.7, ymax: 6.2 }, nDefaut: 2, x0Defaut: 1.5, epsDefaut: 0.5,
      raison0: {
        fr: [
          R`<b>Coefficients.</b> $f^{(n)}(x) = e^x$ pour tout $n$, donc $f^{(n)}(0) = 1$ et $a_n = \frac{1}{n!}$.`,
          R`<b>Reste.</b> Par le théorème de Taylor, $|R_n(x)| = \frac{e^{\xi}}{(n + 1)!} \, |x|^{n + 1} \le e^{|x|} \, \frac{|x|^{n + 1}}{(n + 1)!} \to 0$, car $\frac{A^n}{n!} \to 0$ pour tout $A \ge 0$.`,
          R`<b>Conclusion.</b> Par le théorème sur la convergence de la série de Taylor, $e^x = \sum_{n = 0}^\infty \frac{x^n}{n!}$ pour tout $x \in \bR$.`,
        ],
        en: [
          R`<b>Coefficients.</b> $f^{(n)}(x) = e^x$ for all $n$, so $f^{(n)}(0) = 1$ and $a_n = \frac{1}{n!}$.`,
          R`<b>Remainder.</b> By Taylor's theorem, $|R_n(x)| = \frac{e^{\xi}}{(n + 1)!} \, |x|^{n + 1} \le e^{|x|} \, \frac{|x|^{n + 1}}{(n + 1)!} \to 0$, since $\frac{A^n}{n!} \to 0$ for all $A \ge 0$.`,
          R`<b>Conclusion.</b> By the theorem on the convergence of the Taylor series, $e^x = \sum_{n = 0}^\infty \frac{x^n}{n!}$ for all $x \in \bR$.`,
        ],
        cibles: ['coefs', 'reste', 'f'],
      },
      raisonC: {
        fr: [
          R`<b>Coefficients.</b> $f^{(n)}(c) = e^c$ pour tout $n$, donc $a_n = \frac{e^c}{n!}$.`,
          R`<b>Substitution.</b> En remplaçant $x$ par $x - c$ dans le développement en $0$ : $e^x = e^c \cdot e^{x - c} = \sum_{n = 0}^\infty \frac{e^c}{n!} \, (x - c)^n$.`,
          R`<b>Conclusion.</b> C'est le développement de Taylor de $\exp$ en $c$, valable pour tout $x \in \bR$.`,
        ],
        en: [
          R`<b>Coefficients.</b> $f^{(n)}(c) = e^c$ for all $n$, so $a_n = \frac{e^c}{n!}$.`,
          R`<b>Substitution.</b> Replacing $x$ by $x - c$ in the expansion at $0$: $e^x = e^c \cdot e^{x - c} = \sum_{n = 0}^\infty \frac{e^c}{n!} \, (x - c)^n$.`,
          R`<b>Conclusion.</b> This is the Taylor expansion of $\exp$ at $c$, valid for all $x \in \bR$.`,
        ],
        cibles: ['coefs', 's', 'f'],
      },
    },
    {
      id: 'sin', groupe: 'usuels', src: 'sin(x)', tex: R`\sin x`, pi: true, parite: 'impaire',
      serie: R`\sum_{n = 0}^\infty \frac{(-1)^n}{(2n + 1)!} \, x^{2n + 1}`, validite: R`x \in \bR`,
      composante: TOUT, rayon: () => INF,
      supCoef: (k) => invFact(k),
      fenetre: { xmin: -7.2, xmax: 7.2, ymin: -2.3, ymax: 2.3 }, nDefaut: 5, x0Defaut: 2,
      raison0: {
        fr: [
          R`<b>Coefficients.</b> $f^{(2n)}(x) = (-1)^n \sin x$ et $f^{(2n + 1)}(x) = (-1)^n \cos x$ ; en $0$ : $a_{2n} = 0$ et $a_{2n + 1} = \frac{(-1)^n}{(2n + 1)!}$.`,
          R`<b>Reste.</b> Comme $|\sin| \le 1$ et $|\cos| \le 1$, la forme de Lagrange donne $|R_n(x)| \le \frac{|x|^{n + 1}}{(n + 1)!} \to 0$.`,
          R`<b>Conclusion.</b> $\sin x = \sum_{n = 0}^\infty \frac{(-1)^n}{(2n + 1)!} \, x^{2n + 1}$ pour tout $x \in \bR$.`,
        ],
        en: [
          R`<b>Coefficients.</b> $f^{(2n)}(x) = (-1)^n \sin x$ and $f^{(2n + 1)}(x) = (-1)^n \cos x$; at $0$: $a_{2n} = 0$ and $a_{2n + 1} = \frac{(-1)^n}{(2n + 1)!}$.`,
          R`<b>Remainder.</b> Since $|\sin| \le 1$ and $|\cos| \le 1$, the Lagrange form gives $|R_n(x)| \le \frac{|x|^{n + 1}}{(n + 1)!} \to 0$.`,
          R`<b>Conclusion.</b> $\sin x = \sum_{n = 0}^\infty \frac{(-1)^n}{(2n + 1)!} \, x^{2n + 1}$ for all $x \in \bR$.`,
        ],
        cibles: ['coefs', 'reste', 'f'],
      },
      raisonC: {
        fr: [
          R`<b>Coefficients.</b> Les dérivées de $\sin$ sont $\pm \sin$ et $\pm \cos$ : $a_n = \frac{f^{(n)}(c)}{n!}$, avec $|f^{(n)}(c)| \le 1$.`,
          R`<b>Reste.</b> Toutes les dérivées sont bornées par $1$ : $|R_n(x)| \le \frac{|x - c|^{n + 1}}{(n + 1)!} \to 0$ (c'est la situation de l'exercice T2).`,
          R`<b>Conclusion.</b> $\sin x$ est la somme de sa série de Taylor en $c$ pour tout $x \in \bR$.`,
        ],
        en: [
          R`<b>Coefficients.</b> The derivatives of $\sin$ are $\pm \sin$ and $\pm \cos$: $a_n = \frac{f^{(n)}(c)}{n!}$, with $|f^{(n)}(c)| \le 1$.`,
          R`<b>Remainder.</b> All the derivatives are bounded by $1$: $|R_n(x)| \le \frac{|x - c|^{n + 1}}{(n + 1)!} \to 0$ (this is the situation of Exercise T2).`,
          R`<b>Conclusion.</b> $\sin x$ is the sum of its Taylor series at $c$ for all $x \in \bR$.`,
        ],
        cibles: ['coefs', 'reste', 'f'],
      },
    },
    {
      id: 'cos', groupe: 'usuels', src: 'cos(x)', tex: R`\cos x`, pi: true, parite: 'paire',
      serie: R`\sum_{n = 0}^\infty \frac{(-1)^n}{(2n)!} \, x^{2n}`, validite: R`x \in \bR`,
      composante: TOUT, rayon: () => INF,
      supCoef: (k) => invFact(k),
      fenetre: { xmin: -7.2, xmax: 7.2, ymin: -2.3, ymax: 2.3 }, nDefaut: 4, x0Defaut: 2,
      raison0: {
        fr: [
          R`<b>Dérivation.</b> Par le théorème de dérivation terme à terme (section 4.2), $\cos x = (\sin x)' = \sum_{n = 0}^\infty \frac{(-1)^n}{(2n)!} \, x^{2n}$ pour tout $x \in \bR$.`,
          R`<b>Coefficients.</b> Toute série de puissances est la série de Taylor de sa somme (théorème d'unicité, section 4.2) : $a_{2n} = \frac{(-1)^n}{(2n)!}$ et $a_{2n + 1} = 0$.`,
          R`<b>Reste.</b> Directement : $|\cos| \le 1$ et $|\sin| \le 1$, donc $|R_n(x)| \le \frac{|x|^{n + 1}}{(n + 1)!} \to 0$.`,
        ],
        en: [
          R`<b>Differentiation.</b> By the term-by-term differentiation theorem (Section 4.2), $\cos x = (\sin x)' = \sum_{n = 0}^\infty \frac{(-1)^n}{(2n)!} \, x^{2n}$ for all $x \in \bR$.`,
          R`<b>Coefficients.</b> Every power series is the Taylor series of its sum (uniqueness theorem, Section 4.2): $a_{2n} = \frac{(-1)^n}{(2n)!}$ and $a_{2n + 1} = 0$.`,
          R`<b>Remainder.</b> Directly: $|\cos| \le 1$ and $|\sin| \le 1$, so $|R_n(x)| \le \frac{|x|^{n + 1}}{(n + 1)!} \to 0$.`,
        ],
        cibles: ['f', 'coefs', 'reste'],
      },
      raisonC: {
        fr: [
          R`<b>Coefficients.</b> Les dérivées de $\cos$ sont $\pm \cos$ et $\pm \sin$ : $a_n = \frac{f^{(n)}(c)}{n!}$, avec $|f^{(n)}(c)| \le 1$.`,
          R`<b>Reste.</b> Toutes les dérivées sont bornées par $1$ : $|R_n(x)| \le \frac{|x - c|^{n + 1}}{(n + 1)!} \to 0$ (c'est la situation de l'exercice T2).`,
          R`<b>Conclusion.</b> $\cos x$ est la somme de sa série de Taylor en $c$ pour tout $x \in \bR$.`,
        ],
        en: [
          R`<b>Coefficients.</b> The derivatives of $\cos$ are $\pm \cos$ and $\pm \sin$: $a_n = \frac{f^{(n)}(c)}{n!}$, with $|f^{(n)}(c)| \le 1$.`,
          R`<b>Remainder.</b> All the derivatives are bounded by $1$: $|R_n(x)| \le \frac{|x - c|^{n + 1}}{(n + 1)!} \to 0$ (this is the situation of Exercise T2).`,
          R`<b>Conclusion.</b> $\cos x$ is the sum of its Taylor series at $c$ for all $x \in \bR$.`,
        ],
        cibles: ['coefs', 'reste', 'f'],
      },
    },
    {
      id: 'geometrique', groupe: 'usuels', src: '1/(1-x)', tex: R`\frac{1}{1 - x}`,
      serie: R`\sum_{n = 0}^\infty x^n`, validite: R`|x| < 1`,
      composante: (c) => (c < 1 ? { a: -INF, b: 1 } : { a: 1, b: INF }),
      rayon: (c) => Math.abs(1 - c),
      extremites: () => ({ g: false, d: false }),
      supCoef: (k, c, x) => Math.pow(Math.min(Math.abs(1 - c), Math.abs(1 - x)), -(k + 1)),
      fenetre: { xmin: -2.3, xmax: 2.3, ymin: -3.2, ymax: 6.8 }, nDefaut: 4, x0Defaut: 0.5,
      raison0: {
        fr: [
          R`<b>Série géométrique.</b> $\frac{1}{1 - x} = \sum_{n = 0}^\infty x^n$ pour $|x| < 1$.`,
          R`<b>Coefficients.</b> Par le théorème d'unicité (section 4.2), c'est la série de Taylor de $f$ en $0$ : $a_n = 1$, donc $f^{(n)}(0) = n!$, sans calculer une seule dérivée.`,
          R`<b>Rayon de convergence.</b> $R = 1$ : la série diverge dès que $|x| \ge 1$ (son terme général ne tend pas vers $0$), même là où $f$ est définie.`,
        ],
        en: [
          R`<b>Geometric series.</b> $\frac{1}{1 - x} = \sum_{n = 0}^\infty x^n$ for $|x| < 1$.`,
          R`<b>Coefficients.</b> By the uniqueness theorem (Section 4.2), this is the Taylor series of $f$ at $0$: $a_n = 1$, so $f^{(n)}(0) = n!$, without computing a single derivative.`,
          R`<b>Radius of convergence.</b> $R = 1$: the series diverges as soon as $|x| \ge 1$ (its general term does not tend to $0$), even where $f$ is defined.`,
        ],
        cibles: ['f', 'coefs', 'intervalle'],
      },
      raisonC: {
        fr: [
          R`<b>Réécriture.</b> $\frac{1}{1 - x} = \frac{1}{(1 - c) - (x - c)} = \frac{1}{1 - c} \cdot \frac{1}{1 - q}$, avec $q := \frac{x - c}{1 - c}$.`,
          R`<b>Série géométrique</b> de raison $q$ : $\frac{1}{1 - x} = \sum_{n = 0}^\infty \frac{(x - c)^n}{(1 - c)^{n + 1}}$ ; par le théorème d'unicité (section 4.2), c'est la série de Taylor de $f$ en $c$.`,
          R`<b>Rayon de convergence.</b> Elle converge si et seulement si $|x - c| < |1 - c|$ : $R = |1 - c|$, la distance de $c$ au point $1$, où $f$ n'est pas définie.`,
        ],
        en: [
          R`<b>Rewriting.</b> $\frac{1}{1 - x} = \frac{1}{(1 - c) - (x - c)} = \frac{1}{1 - c} \cdot \frac{1}{1 - q}$, with $q := \frac{x - c}{1 - c}$.`,
          R`<b>Geometric series</b> of ratio $q$: $\frac{1}{1 - x} = \sum_{n = 0}^\infty \frac{(x - c)^n}{(1 - c)^{n + 1}}$; by the uniqueness theorem (Section 4.2), this is the Taylor series of $f$ at $c$.`,
          R`<b>Radius of convergence.</b> It converges if and only if $|x - c| < |1 - c|$: $R = |1 - c|$, the distance from $c$ to the point $1$, where $f$ is not defined.`,
        ],
        cibles: ['f', 'coefs', 'intervalle'],
      },
    },
    {
      id: 'log', groupe: 'usuels', src: 'log(1+x)', tex: R`\log (1 + x)`,
      serie: R`\sum_{n = 1}^\infty \frac{(-1)^{n + 1}}{n} \, x^n`, validite: R`-1 < x \le 1`,
      composante: () => ({ a: -1, b: INF }),
      rayon: (c) => 1 + c,
      extremites: () => ({ g: false, d: true }),
      supCoef: (k, c, x) => (k === 0 ? Math.max(Math.abs(Math.log(1 + c)), Math.abs(Math.log(1 + x))) : Math.pow(Math.min(1 + c, 1 + x), -k) / k),
      fenetre: { xmin: -1.7, xmax: 3.1, ymin: -3.2, ymax: 2.6 }, nDefaut: 4, x0Defaut: 0.5,
      raison0: {
        fr: [
          R`<b>Intégration.</b> $\frac{1}{1 + t} = \sum_{n = 0}^\infty (-1)^n t^n$ pour $|t| < 1$ ; par le théorème d'intégration terme à terme (section 4.2), $\log (1 + x) = \sum_{n = 1}^\infty \frac{(-1)^{n + 1}}{n} \, x^n$ pour $|x| < 1$.`,
          R`<b>Coefficients.</b> Par le théorème d'unicité (section 4.2), c'est la série de Taylor de $f$ en $0$ : $a_0 = 0$ et $a_n = \frac{(-1)^{n + 1}}{n}$.`,
          R`<b>Extrémités.</b> $R = 1$. En $x = 1$, la série converge encore, vers $\log 2$ (section 4.2) ; en $x = -1$, c'est $-\sum \frac{1}{n}$, qui diverge.`,
        ],
        en: [
          R`<b>Integration.</b> $\frac{1}{1 + t} = \sum_{n = 0}^\infty (-1)^n t^n$ for $|t| < 1$; by the term-by-term integration theorem (Section 4.2), $\log (1 + x) = \sum_{n = 1}^\infty \frac{(-1)^{n + 1}}{n} \, x^n$ for $|x| < 1$.`,
          R`<b>Coefficients.</b> By the uniqueness theorem (Section 4.2), this is the Taylor series of $f$ at $0$: $a_0 = 0$ and $a_n = \frac{(-1)^{n + 1}}{n}$.`,
          R`<b>Endpoints.</b> $R = 1$. At $x = 1$, the series still converges, to $\log 2$ (Section 4.2); at $x = -1$, it is $-\sum \frac{1}{n}$, which diverges.`,
        ],
        cibles: ['f', 'coefs', 'intervalle'],
      },
      raisonC: {
        fr: [
          R`<b>Réécriture.</b> $\log (1 + x) = \log (1 + c) + \log (1 + q)$, avec $q := \frac{x - c}{1 + c}$.`,
          R`<b>Développement en $0$</b> de $\log (1 + q)$ : $\log (1 + x) = \log (1 + c) + \sum_{n = 1}^\infty \frac{(-1)^{n + 1}}{n \, (1 + c)^n} \, (x - c)^n$ ; par le théorème d'unicité (section 4.2), c'est la série de Taylor de $f$ en $c$.`,
          R`<b>Rayon de convergence.</b> Valable si $-1 < q \le 1$ : $R = 1 + c$, la distance de $c$ au point $-1$.`,
        ],
        en: [
          R`<b>Rewriting.</b> $\log (1 + x) = \log (1 + c) + \log (1 + q)$, with $q := \frac{x - c}{1 + c}$.`,
          R`<b>Expansion at $0$</b> of $\log (1 + q)$: $\log (1 + x) = \log (1 + c) + \sum_{n = 1}^\infty \frac{(-1)^{n + 1}}{n \, (1 + c)^n} \, (x - c)^n$; by the uniqueness theorem (Section 4.2), this is the Taylor series of $f$ at $c$.`,
          R`<b>Radius of convergence.</b> Valid if $-1 < q \le 1$: $R = 1 + c$, the distance from $c$ to the point $-1$.`,
        ],
        cibles: ['f', 'coefs', 'intervalle'],
      },
    },
    {
      id: 'binome', groupe: 'usuels', src: '(1+x)^m', tex: R`(1 + x)^m`,
      param: { min: -3, max: 4, pas: 0.25, defaut: 0.5 },
      serie: R`\sum_{n = 0}^\infty \binom{m}{n} \, x^n`, validite: R`|x| < 1`,
      composante: (c, m) => (estNaturel(m) ? TOUT() : c > -1 ? { a: -1, b: INF } : { a: -INF, b: -1 }),
      rayon: (c, m) => (estNaturel(m) ? INF : Math.abs(1 + c)),
      // f^(k)(ξ)/k! = C(m, k) (1 + ξ)^(m − k), monotone en ξ : le sup est atteint en c ou en x
      supCoef: (k, c, x, m) => { const b = Math.abs(binomial(m, k)); return b === 0 ? 0 : b * Math.max(Math.pow(Math.abs(1 + c), m - k), Math.pow(Math.abs(1 + x), m - k)); },
      fenetre: { xmin: -1.7, xmax: 3.1, ymin: -0.7, ymax: 2.7 }, nDefaut: 2, x0Defaut: 0.5,
      raison0: {
        fr: [
          R`<b>Coefficients.</b> $f^{(n)}(x) = m (m - 1) \cdots (m - n + 1) \, (1 + x)^{m - n}$ : les coefficients de Taylor en $0$ sont les coefficients binomiaux généralisés $\binom{m}{n} = \frac{m (m - 1) \cdots (m - n + 1)}{n!}$.`,
          R`<b>Rayon de convergence.</b> $\big| \binom{m}{n} \big/ \binom{m}{n + 1} \big| = \frac{n + 1}{|m - n|} \to 1$ : par la formule du quotient (section 4.2), $R = 1$.`,
          R`<b>Somme.</b> La somme $g$ de la série vérifie $(1 + x) \, g'(x) = m \, g(x)$ pour $|x| < 1$ (exercice P2) ; alors $h(x) := g(x) \, (1 + x)^{-m}$ a une dérivée nulle et $h(0) = 1$, d'où $(1 + x)^m = \sum_{n = 0}^\infty \binom{m}{n} \, x^n$ pour $|x| < 1$.`,
        ],
        en: [
          R`<b>Coefficients.</b> $f^{(n)}(x) = m (m - 1) \cdots (m - n + 1) \, (1 + x)^{m - n}$: the Taylor coefficients at $0$ are the generalized binomial coefficients $\binom{m}{n} = \frac{m (m - 1) \cdots (m - n + 1)}{n!}$.`,
          R`<b>Radius of convergence.</b> $\big| \binom{m}{n} \big/ \binom{m}{n + 1} \big| = \frac{n + 1}{|m - n|} \to 1$: by the ratio formula (Section 4.2), $R = 1$.`,
          R`<b>Sum.</b> The sum $g$ of the series satisfies $(1 + x) \, g'(x) = m \, g(x)$ for $|x| < 1$ (Exercise P2); then $h(x) := g(x) \, (1 + x)^{-m}$ has zero derivative and $h(0) = 1$, so $(1 + x)^m = \sum_{n = 0}^\infty \binom{m}{n} \, x^n$ for $|x| < 1$.`,
        ],
        cibles: ['coefs', 'intervalle', 'f'],
      },
      // m entier naturel : la formule du binôme de Newton
      raisonNaturel: {
        fr: [
          R`<b>Coefficients.</b> Ici, $m$ est un entier naturel : $\binom{m}{n} = 0$ dès que $n > m$.`,
          R`<b>Un polynôme.</b> La série de Taylor n'a qu'un nombre fini de termes : c'est la formule du binôme de Newton, $(1 + x)^m = \sum_{n = 0}^m \binom{m}{n} \, x^n$.`,
          R`<b>Conclusion.</b> $P_n = f$ dès que $n \ge m$, et $R = + \infty$.`,
        ],
        en: [
          R`<b>Coefficients.</b> Here, $m$ is a natural number: $\binom{m}{n} = 0$ as soon as $n > m$.`,
          R`<b>A polynomial.</b> The Taylor series has only finitely many terms: this is Newton's binomial formula, $(1 + x)^m = \sum_{n = 0}^m \binom{m}{n} \, x^n$.`,
          R`<b>Conclusion.</b> $P_n = f$ as soon as $n \ge m$, and $R = + \infty$.`,
        ],
        cibles: ['coefs', 's', 'f'],
      },
      raisonC: {
        fr: [
          R`<b>Réécriture.</b> $(1 + x)^m = (1 + c)^m \, (1 + q)^m$, avec $q := \frac{x - c}{1 + c}$.`,
          R`<b>Série du binôme</b> en $q$ : $(1 + x)^m = \sum_{n = 0}^\infty \binom{m}{n} \, (1 + c)^{m - n} \, (x - c)^n$ ; par le théorème d'unicité (section 4.2), c'est la série de Taylor de $f$ en $c$.`,
          R`<b>Rayon de convergence.</b> Valable si $|q| < 1$ : $R = |1 + c|$, la distance de $c$ au point $-1$.`,
        ],
        en: [
          R`<b>Rewriting.</b> $(1 + x)^m = (1 + c)^m \, (1 + q)^m$, with $q := \frac{x - c}{1 + c}$.`,
          R`<b>Binomial series</b> in $q$: $(1 + x)^m = \sum_{n = 0}^\infty \binom{m}{n} \, (1 + c)^{m - n} \, (x - c)^n$; by the uniqueness theorem (Section 4.2), this is the Taylor series of $f$ at $c$.`,
          R`<b>Radius of convergence.</b> Valid if $|q| < 1$: $R = |1 + c|$, the distance from $c$ to the point $-1$.`,
        ],
        cibles: ['f', 'coefs', 'intervalle'],
      },
    },
    // ------------------------------------------------------------------ autres exemples de la section
    {
      id: 'gauss', groupe: 'exemples', src: 'e^(-x^2)', tex: R`e^{-x^2}`, parite: 'paire',
      serie: R`\sum_{n = 0}^\infty \frac{(-1)^n}{n!} \, x^{2n}`, validite: R`x \in \bR`,
      composante: TOUT, rayon: () => INF,
      fenetre: { xmin: -3.1, xmax: 3.1, ymin: -0.6, ymax: 1.6 }, nDefaut: 4, x0Defaut: 1,
      raison0: {
        fr: [
          R`<b>Substitution.</b> En remplaçant $x$ par $-x^2$ dans le développement de l'exponentielle : $e^{-x^2} = \sum_{n = 0}^\infty \frac{(-1)^n}{n!} \, x^{2n}$ pour tout $x \in \bR$.`,
          R`<b>Coefficients.</b> Par le théorème d'unicité (section 4.2), c'est la série de Taylor de $f$ en $0$ : $a_{2n} = \frac{(-1)^n}{n!}$ et $a_{2n + 1} = 0$.`,
          R`<b>Dérivées.</b> On lit $f^{(2n)}(0) = (-1)^n \, \frac{(2n)!}{n!}$ ; par exemple, $f^{(10)}(0) = -\frac{10!}{5!} = -30\,240$, sans calculer une seule dérivée !`,
        ],
        en: [
          R`<b>Substitution.</b> Replacing $x$ by $-x^2$ in the expansion of the exponential: $e^{-x^2} = \sum_{n = 0}^\infty \frac{(-1)^n}{n!} \, x^{2n}$ for all $x \in \bR$.`,
          R`<b>Coefficients.</b> By the uniqueness theorem (Section 4.2), this is the Taylor series of $f$ at $0$: $a_{2n} = \frac{(-1)^n}{n!}$ and $a_{2n + 1} = 0$.`,
          R`<b>Derivatives.</b> We read off $f^{(2n)}(0) = (-1)^n \, \frac{(2n)!}{n!}$; for example, $f^{(10)}(0) = -\frac{10!}{5!} = -30\,240$, without computing a single derivative!`,
        ],
        cibles: ['f', 'coefs', 'coefs'],
      },
    },
    {
      id: 'lorentz', groupe: 'exemples', src: '1/(1+x^2)', tex: R`\frac{1}{1 + x^2}`, parite: 'paire',
      serie: R`\sum_{n = 0}^\infty (-1)^n x^{2n}`, validite: R`|x| < 1`,
      composante: TOUT, rayon: (c) => Math.sqrt(1 + c * c),
      extremites: () => ({ g: false, d: false }),
      fenetre: { xmin: -2.4, xmax: 2.4, ymin: -0.55, ymax: 1.75 }, nDefaut: 4, x0Defaut: 0.8,
      raison0: {
        fr: [
          R`<b>Série géométrique</b> de raison $-x^2$ : $\frac{1}{1 + x^2} = \sum_{n = 0}^\infty (-1)^n x^{2n}$ pour $|x| < 1$.`,
          R`<b>Coefficients.</b> Par le théorème d'unicité (section 4.2), c'est la série de Taylor de $f$ en $0$ : $a_{2n} = (-1)^n$ et $a_{2n + 1} = 0$.`,
          R`<b>Rayon de convergence.</b> $R = 1$ : $f$ possède des dérivées de tous les ordres sur $\bR$, mais sa série de Taylor en $0$ diverge dès que $|x| \ge 1$. Dans le plan complexe, $1 + x^2$ s'annule en $x = \pm i$.`,
        ],
        en: [
          R`<b>Geometric series</b> of ratio $-x^2$: $\frac{1}{1 + x^2} = \sum_{n = 0}^\infty (-1)^n x^{2n}$ for $|x| < 1$.`,
          R`<b>Coefficients.</b> By the uniqueness theorem (Section 4.2), this is the Taylor series of $f$ at $0$: $a_{2n} = (-1)^n$ and $a_{2n + 1} = 0$.`,
          R`<b>Radius of convergence.</b> $R = 1$: $f$ has derivatives of all orders on $\bR$, but its Taylor series at $0$ diverges as soon as $|x| \ge 1$. In the complex plane, $1 + x^2$ vanishes at $x = \pm i$.`,
        ],
        cibles: ['f', 'coefs', 'intervalle'],
      },
      raisonC: {
        fr: [
          R`<b>Coefficients.</b> $f$ possède des dérivées de tous les ordres sur $\bR$ : les coefficients $a_n = \frac{f^{(n)}(c)}{n!}$ existent pour tout $c$.`,
          R`<b>Rayon de convergence.</b> On peut montrer que $R = \sqrt{1 + c^2}$ : c'est la distance, dans le plan complexe, de $c$ aux points $\pm i$ où $1 + x^2$ s'annule.`,
          R`<b>Conclusion.</b> La série converge vers $f(x)$ si $|x - c| < R$ et diverge si $|x - c| > R$ : rien ne l'annonce sur le graphe de $f$.`,
        ],
        en: [
          R`<b>Coefficients.</b> $f$ has derivatives of all orders on $\bR$: the coefficients $a_n = \frac{f^{(n)}(c)}{n!}$ exist for every $c$.`,
          R`<b>Radius of convergence.</b> One can show that $R = \sqrt{1 + c^2}$: it is the distance, in the complex plane, from $c$ to the points $\pm i$ where $1 + x^2$ vanishes.`,
          R`<b>Conclusion.</b> The series converges to $f(x)$ if $|x - c| < R$ and diverges if $|x - c| > R$: nothing on the graph of $f$ announces it.`,
        ],
        cibles: ['coefs', 'intervalle', 'f'],
      },
    },
    {
      id: 'plate', groupe: 'exemples', src: 'e^(-1/x^2)', tex: R`e^{-1/x^2}`, parite: 'paire',
      serie: R`\sum_{n = 0}^\infty 0 \cdot x^n`, validite: R`x = 0`,
      f: (x) => (x === 0 ? 0 : Math.exp(-1 / (x * x))),
      prolongee: { fr: R`avec $f(0) := 0$`, en: R`with $f(0) := 0$` },
      composante: TOUT,
      rayon: (c) => (c === 0 ? INF : Math.abs(c)),
      egale: (c) => c !== 0,
      coefs: (c, K) => (c === 0 ? new Float64Array(K + 1) : null),      // en 0 : tous les coefficients sont nuls
      // tout près de 0, les dérivées de f sont infimes (et incalculables en virgule flottante)
      supNegligeable: (x) => Math.abs(x) < 0.09,
      fenetre: { xmin: -3.4, xmax: 3.4, ymin: -0.3, ymax: 1.3 }, nDefaut: 4, x0Defaut: 2,
      raison0: {
        fr: [
          R`<b>Coefficients.</b> $f$ possède des dérivées de tous les ordres sur $\bR$ et $f^{(n)}(0) = 0$ pour tout $n \ge 0$ (exercice D1) : $a_n = 0$.`,
          R`<b>Série de Taylor.</b> C'est la série nulle $\sum 0 \cdot x^n$ : elle converge pour tout $x \in \bR$, vers $0$.`,
          R`<b>Mise en garde.</b> Mais $f(x) \ne 0$ lorsque $x \ne 0$ : ici, $R_n(x) = f(x)$ ne tend pas vers $0$.`,
        ],
        en: [
          R`<b>Coefficients.</b> $f$ has derivatives of all orders on $\bR$ and $f^{(n)}(0) = 0$ for all $n \ge 0$ (Exercise D1): $a_n = 0$.`,
          R`<b>Taylor series.</b> It is the zero series $\sum 0 \cdot x^n$: it converges for all $x \in \bR$, to $0$.`,
          R`<b>Warning.</b> But $f(x) \ne 0$ when $x \ne 0$: here, $R_n(x) = f(x)$ does not tend to $0$.`,
        ],
        cibles: ['coefs', 's', 'reste'], attention: 2,
      },
      raisonC: {
        fr: [
          R`<b>Coefficients.</b> Près de $c \ne 0$, $f$ est une composée de fonctions usuelles : ses coefficients de Taylor ne sont plus tous nuls.`,
          R`<b>Rayon de convergence.</b> On peut montrer que $R = |c|$, la distance de $c$ à $0$ : la série de Taylor en $c$ ne « traverse » pas le point $0$.`,
          R`<b>Conclusion.</b> Si $|x - c| < |c|$, la série de Taylor de $f$ en $c$ converge vers $f(x)$.`,
        ],
        en: [
          R`<b>Coefficients.</b> Near $c \ne 0$, $f$ is a composition of the usual functions: its Taylor coefficients are no longer all zero.`,
          R`<b>Radius of convergence.</b> One can show that $R = |c|$, the distance from $c$ to $0$: the Taylor series at $c$ does not “cross” the point $0$.`,
          R`<b>Conclusion.</b> If $|x - c| < |c|$, the Taylor series of $f$ at $c$ converges to $f(x)$.`,
        ],
        cibles: ['coefs', 'intervalle', 'f'],
      },
    },
    // ------------------------------------------------------------------ applications
    {
      id: 'integrale', groupe: 'applications', src: 'sqrt(pi)/2*erf(x)', tex: R`\int_0^x e^{-t^2} \, dt`, parite: 'impaire',
      serie: R`\sum_{n = 0}^\infty \frac{(-1)^n}{n! \, (2n + 1)} \, x^{2n + 1}`, validite: R`x \in \bR`,
      champ: {
        fr: R`Dans le champ, $\operatorname{erf}(x) = \frac{2}{\sqrt{\pi}} \int_0^x e^{-t^2} \, dt$ est la « fonction d'erreur ».`,
        en: R`In the field, $\operatorname{erf}(x) = \frac{2}{\sqrt{\pi}} \int_0^x e^{-t^2} \, dt$ is the “error function”.`,
      },
      composante: TOUT, rayon: () => INF,
      coefExact: (k, Q) => {
        if (k % 2 === 0) return Q.entier(0);
        const n = (k - 1) / 2;
        let d = Q.entier(k);
        for (let i = 2; i <= n; i++) d = Q.mul(d, Q.entier(i));
        return Q.div(Q.entier(n % 2 ? -1 : 1), d);
      },
      fenetre: { xmin: -3.1, xmax: 3.1, ymin: -1.3, ymax: 1.3 }, nDefaut: 5, x0Defaut: 1,
      raison0: {
        fr: [
          R`<b>Développement.</b> $e^{-t^2} = \sum_{n = 0}^\infty \frac{(-1)^n}{n!} \, t^{2n}$ pour tout $t \in \bR$ : une série de puissances de rayon de convergence $R = + \infty$.`,
          R`<b>Intégration.</b> Par le théorème d'intégration terme à terme (section 4.2), $\int_0^x e^{-t^2} \, dt = \sum_{n = 0}^\infty \frac{(-1)^n}{n! \, (2n + 1)} \, x^{2n + 1}$ pour tout $x \in \bR$.`,
          R`<b>Valeur.</b> En $x = 1$ : $\int_0^1 e^{-t^2} \, dt = 1 - \frac{1}{3} + \frac{1}{10} - \frac{1}{42} + \frac{1}{216} - \cdots \approx 0{,}7468$, sans primitive usuelle.`,
        ],
        en: [
          R`<b>Expansion.</b> $e^{-t^2} = \sum_{n = 0}^\infty \frac{(-1)^n}{n!} \, t^{2n}$ for all $t \in \bR$: a power series with radius of convergence $R = + \infty$.`,
          R`<b>Integration.</b> By the term-by-term integration theorem (Section 4.2), $\int_0^x e^{-t^2} \, dt = \sum_{n = 0}^\infty \frac{(-1)^n}{n! \, (2n + 1)} \, x^{2n + 1}$ for all $x \in \bR$.`,
          R`<b>Value.</b> At $x = 1$: $\int_0^1 e^{-t^2} \, dt = 1 - \frac{1}{3} + \frac{1}{10} - \frac{1}{42} + \frac{1}{216} - \cdots \approx 0.7468$, with no elementary antiderivative.`,
        ],
        cibles: ['f', 'coefs', 's'],
      },
    },
    {
      id: 'limiteSin', groupe: 'applications', src: '(sin(x)-x)/x^3', tex: R`\frac{\sin x - x}{x^3}`, parite: 'paire',
      serie: R`\sum_{n = 0}^\infty \frac{(-1)^{n + 1}}{(2n + 3)!} \, x^{2n}`, validite: R`x \in \bR`,
      f: fLimiteSin,
      // f(x) = −(1/2) ∫_0^1 (1 − t)² cos(xt) dt, donc |f^(k)(x)| ≤ (1/2) ∫_0^1 (1 − t)² t^k dt = k!/(k + 3)!
      supCoef: (k) => invFact(k + 3),
      // en c ≠ 0, la formule perd ses chiffres aux ordres élevés : on translate la série en 0
      coefs: (c, K) => translater((j) => (j % 2 ? 0 : ((j / 2) % 2 ? 1 : -1) * invFact(j + 3)), c, K),
      prolongee: { fr: R`prolongée par continuité en $0$`, en: R`extended by continuity at $0$` },
      composante: TOUT, rayon: () => INF,
      fenetre: { xmin: -8.2, xmax: 8.2, ymin: -0.225, ymax: 0.065 }, nDefaut: 2, x0Defaut: 0,
      raison0: {
        fr: [
          R`<b>Développement.</b> Pour $x \ne 0$, le développement du sinus donne $\frac{\sin x - x}{x^3} = -\frac{1}{3!} + \frac{x^2}{5!} - \frac{x^4}{7!} + \cdots =: h(x)$.`,
          R`<b>Continuité.</b> La série de droite est une série de puissances qui converge pour tout $x \in \bR$ : sa somme $h$ est continue sur $\bR$ (section 4.2), en particulier en $0$.`,
          R`<b>Limite.</b> $\lim_{x \to 0} \frac{\sin x - x}{x^3} = h(0) = -\frac{1}{3!} = -\frac{1}{6}$ : c'est le coefficient $a_0$.`,
        ],
        en: [
          R`<b>Expansion.</b> For $x \ne 0$, the expansion of the sine gives $\frac{\sin x - x}{x^3} = -\frac{1}{3!} + \frac{x^2}{5!} - \frac{x^4}{7!} + \cdots =: h(x)$.`,
          R`<b>Continuity.</b> The series on the right is a power series that converges for all $x \in \bR$: its sum $h$ is continuous on $\bR$ (Section 4.2), in particular at $0$.`,
          R`<b>Limit.</b> $\lim_{x \to 0} \frac{\sin x - x}{x^3} = h(0) = -\frac{1}{3!} = -\frac{1}{6}$: it is the coefficient $a_0$.`,
        ],
        cibles: ['f', 's', 'coefs'],
      },
    },
    {
      id: 'limiteExp', groupe: 'applications', src: '(e^x-1-x)/x^2', tex: R`\frac{e^x - 1 - x}{x^2}`,
      serie: R`\sum_{n = 0}^\infty \frac{x^n}{(n + 2)!}`, validite: R`x \in \bR`,
      f: fLimiteExp,
      // f(x) = ∫_0^1 (1 − t) e^(xt) dt, donc 0 < f^(k)(ξ) ≤ e^(max(ξ, 0)) ∫_0^1 (1 − t) t^k dt = e^(max(ξ, 0)) k!/(k + 2)!
      supCoef: (k, c, x) => Math.exp(Math.max(c, x, 0) - lnFact(k + 2)),
      coefs: (c, K) => translater((j) => invFact(j + 2), c, K),
      prolongee: { fr: R`prolongée par continuité en $0$`, en: R`extended by continuity at $0$` },
      composante: TOUT, rayon: () => INF,
      fenetre: { xmin: -4.3, xmax: 3.1, ymin: -0.2, ymax: 1.95 }, nDefaut: 2, x0Defaut: 0,
      raison0: {
        fr: [
          R`<b>Développement.</b> Pour $x \ne 0$, le développement de l'exponentielle donne $\frac{e^x - 1 - x}{x^2} = \frac{1}{2!} + \frac{x}{3!} + \frac{x^2}{4!} + \cdots =: h(x)$.`,
          R`<b>Continuité.</b> La série de droite est une série de puissances qui converge pour tout $x \in \bR$ : sa somme $h$ est continue sur $\bR$ (section 4.2), en particulier en $0$.`,
          R`<b>Limite.</b> $\lim_{x \to 0} \frac{e^x - 1 - x}{x^2} = h(0) = \frac{1}{2!} = \frac{1}{2}$ : c'est le coefficient $a_0$.`,
        ],
        en: [
          R`<b>Expansion.</b> For $x \ne 0$, the expansion of the exponential gives $\frac{e^x - 1 - x}{x^2} = \frac{1}{2!} + \frac{x}{3!} + \frac{x^2}{4!} + \cdots =: h(x)$.`,
          R`<b>Continuity.</b> The series on the right is a power series that converges for all $x \in \bR$: its sum $h$ is continuous on $\bR$ (Section 4.2), in particular at $0$.`,
          R`<b>Limit.</b> $\lim_{x \to 0} \frac{e^x - 1 - x}{x^2} = h(0) = \frac{1}{2!} = \frac{1}{2}$: it is the coefficient $a_0$.`,
        ],
        cibles: ['f', 's', 'coefs'],
      },
    },
  ];

  // Les coefficients en c d'une fonction entière dont on connaît les coefficients b_j en 0 :
  // a_k = Σ_{j ≥ k} C(j, k) b_j c^(j − k)  (assez de termes pour |c| modéré)
  function translater(b, c, K) {
    const a = new Float64Array(K + 1);
    if (c === 0) { for (let k = 0; k <= K; k++) a[k] = b(k); return a; }
    const J = K + 90 + Math.ceil(10 * Math.abs(c));
    for (let k = 0; k <= K; k++) {
      let s = 0, bin = 1, pc = 1;                           // bin = C(j, k), pc = c^(j − k)
      for (let j = k; j <= J; j++) {
        s += bin * b(j) * pc;
        bin *= (j + 1) / (j + 1 - k);
        pc *= c;
        if (!Number.isFinite(bin * pc)) break;
      }
      a[k] = s;
    }
    return a;
  }
  // Coefficient binomial généralisé C(m, k) = m (m − 1) ⋯ (m − k + 1) / k!
  function binomial(m, k) {
    let b = 1;
    for (let j = 1; j <= k; j++) b *= (m - j + 1) / j;
    return b;
  }
  // 1/k! (0 au-delà de 170!, qui dépasse les nombres représentables)
  const INVFACT = [1];
  function invFact(k) {
    if (k > 170) return 0;
    for (let i = INVFACT.length; i <= k; i++) { let f = 1; for (let j = 2; j <= i; j++) f *= j; INVFACT[i] = 1 / f; }
    return INVFACT[k];
  }
  // ln(k!) : les majorations de Lagrange se calculent en logarithmes (pas de débordement)
  const LNFACT = [0];
  function lnFact(k) {
    for (let i = LNFACT.length; i <= k; i++) LNFACT[i] = LNFACT[i - 1] + Math.log(i);
    return LNFACT[k];
  }

  // Les fonctions compilées, les valeurs par défaut
  for (const c of CATALOGUE) {
    c.F = S.creerFonction(c.src);
    if (!c.f) c.f = c.F.f;
    if (!c.egale) c.egale = () => true;
    if (!c.extremites) c.extremites = () => ({ g: null, d: null });
  }

  const GROUPES = [
    { id: 'usuels', titre: { fr: 'Développements usuels (tableau de la section 4.3)', en: 'Standard expansions (table of Section 4.3)' } },
    { id: 'exemples', titre: { fr: 'Autres exemples de la section 4.3', en: 'Other examples of Section 4.3' } },
    { id: 'applications', titre: { fr: 'Applications', en: 'Applications' } },
  ];
  const SOURCES = {
    usuels: { fr: 'Notes de cours : développements usuels', en: 'Lecture notes: standard expansions' },
    exemples: { fr: 'Notes de cours, section 4.3', en: 'Lecture notes, Section 4.3' },
    applications: { fr: 'Notes de cours : applications', en: 'Lecture notes: applications' },
  };
  const NOMS = {
    exp: { fr: 'l’exponentielle', en: 'the exponential' },
    sin: { fr: 'le sinus', en: 'the sine' },
    cos: { fr: 'le cosinus', en: 'the cosine' },
    geometrique: { fr: 'la série géométrique', en: 'the geometric series' },
    log: { fr: 'le logarithme', en: 'the logarithm' },
    binome: { fr: 'la série du binôme', en: 'the binomial series' },
    gauss: { fr: 'développement par substitution', en: 'expansion by substitution' },
    lorentz: { fr: 'un rayon de convergence fini', en: 'a finite radius of convergence' },
    plate: { fr: 'mise en garde (exercice D1)', en: 'a warning (Exercise D1)' },
    integrale: { fr: 'une intégrale sans primitive usuelle', en: 'an integral with no elementary antiderivative' },
    limiteSin: { fr: 'calcul de limites', en: 'computing limits' },
    limiteExp: { fr: 'calcul de limites (exercice P4 (a))', en: 'computing limits (Exercise P4 (a))' },
  };
  for (const c of CATALOGUE) { c.nom = NOMS[c.id]; c.source = SOURCES[c.groupe]; }

  const parId = (id) => CATALOGUE.find((c) => c.id === id) || null;

  // Une formule tapée est-elle une fonction du catalogue ? On compare les valeurs en
  // quelques points (et pour deux valeurs du paramètre m, s'il y en a un).
  const POINTS = [0.31, -0.27, 0.62, 0.05, -0.55, 0.83];
  function reconnaitre(F) {
    for (const c of CATALOGUE) {
      if (!!c.param !== !!F.avecM) continue;
      const ms = c.param ? [0.5, -1.25] : [undefined];
      let bons = 0, mauvais = 0;
      for (const m of ms) {
        for (const x of POINTS) {
          const u = c.f(x, m), v = F.f(x, m);
          if (!Number.isFinite(u) && !Number.isFinite(v)) continue;
          if (Number.isFinite(u) && Number.isFinite(v) && Math.abs(u - v) <= 1e-9 * (1 + Math.abs(u))) bons++;
          else mauvais++;
        }
      }
      if (bons >= 4 && mauvais === 0) return c;
    }
    return null;
  }

  const SeriesTaylorCatalogue = { CATALOGUE, GROUPES, parId, reconnaitre, lnFact, estNaturel };
  if (typeof module !== 'undefined' && module.exports) module.exports = SeriesTaylorCatalogue;
  else racine.SeriesTaylorCatalogue = SeriesTaylorCatalogue;
})(typeof window !== 'undefined' ? window : globalThis);
