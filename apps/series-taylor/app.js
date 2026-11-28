/* =============================================================================
   Séries de Taylor — application interactive (UQTR, MPU1054, section 4.3)
   Application autonome (HTML/CSS/JS) : il suffit d'ouvrir index.html.
   Calculs : taylor-core.js (analyse de la formule f(x), coefficients de Taylor
   par l'arithmétique des séries tronquées, exacts lorsque c'est possible) et
   catalogue.js (les fonctions des notes de cours de la section 4.3, avec leur
   rayon de convergence et leur raisonnement). KaTeX (vendor/katex) écrit les formules.

   L'idée : la série de Taylor de f en c est la suite de ses polynômes de
   Taylor P_n. En haut, les courbes (P_n en or, f en vert, le reste en rouge,
   comme dans les figures des notes) ; en bas, la suite de nombres qui décide.
   Chaque onglet illustre un résultat de la section 4.3 :
     polynomes   : P_n(x_0) → f(x_0), c'est-à-dire R_n(x_0) → 0 ;
     reste       : théorème de Taylor, R_n(x) et sa majoration de Lagrange ;
     convergence : l'intervalle |x − c| < R et la suite |a_n|^(1/n).

   Paramètres d'adresse : ?lang=fr|en
                          ?t=polynomes|reste|convergence
                          ?s=<fonction du catalogue>  ou  ?f=<formule>
                          ?c=<centre> &m=<paramètre> &n=<degré> &x0=<x_0> &eps=<ε>
                          ?log=1 (échelle log) &prec=0 (sans les polynômes précédents)
                          ?embed=1 (dans une page de mathopo.ca)  ?test=1 (tests)
   ============================================================================= */
'use strict';

(function () {
  const S = window.SeriesTaylorNoyau;
  const C = window.SeriesTaylorCatalogue;
  const Q = S.Q;
  const MODE_TEST = /[?&]test=1\b/.test(location.search);
  const INTEGRE = document.documentElement.classList.contains('integre');   // dans une page de mathopo.ca
  if (MODE_TEST) {
    window.addEventListener('error', (e) => {
      const pre = document.getElementById('tests') || document.body.appendChild(Object.assign(document.createElement('pre'), { id: 'tests' }));
      pre.textContent += '\nERREUR : ' + e.message + ' (ligne ' + e.lineno + ')';
    });
  }

  // ===========================================================================
  //  Constantes
  // ===========================================================================
  const NS = 'http://www.w3.org/2000/svg';
  const REDUIT = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const etroit = () => !!(window.matchMedia && window.matchMedia('(max-width: 560px)').matches);
  const MODES = ['polynomes', 'reste', 'convergence'];
  const FONCTION_DEFAUT = 'exp';
  const MARGE = { g: 52, d: 16, h: 38, b: 26 };     // marges des deux graphes
  const N_MAX = 40;                                  // plus grand degré n
  const K_COEF = 60;                                 // coefficients calculés (suites du bas, rayon estimé)
  const EPS_MIN = 1e-8, EPS_MAX = 100;               // bornes de ε (curseur logarithmique)
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const $ = (id) => document.getElementById(id);
  const R = String.raw;

  // ===========================================================================
  //  Langue (fr par défaut ; ?lang=en ou bouton EN/FR)
  //  Le français est le texte du HTML (capturé au démarrage) ; l'anglais est
  //  donné ici avec les mêmes clés. MSG : les chaînes produites par le code
  //  (formules entre $, rendues par rendreTexte).
  // ===========================================================================
  const TRAD = {
    fr: {},
    en: {
      titre: 'Taylor series',
      sousTitre: 'Taylor polynomials, remainder and interval of convergence: the standard expansions of Section 4.3, or a function of your own.',
      btnAide: '?&nbsp;Help', 'title:btnAide': 'Help (key ?)',
      btnPanneau: 'Panel', 'title:btnPanneau': 'Show or hide the panel (key P)',
      btnPleinEcran: '⛶<span class="libelle">&nbsp;Full screen</span>', 'title:btnPleinEcran': 'Full screen',
      'aria:zoneGraphe': 'Graphs of the function and of its Taylor polynomials', 'aria:onglets': 'What is studied',
      nomPolynomes: '<span class="long">Taylor polynomials</span><span class="court">Polynomials</span>',
      nomReste: '<span class="long">The remainder</span><span class="court">Remainder</span>',
      nomConvergence: '<span class="long">Interval of convergence</span><span class="court">Convergence</span>',
      'title:ongletPolynomes': 'The Taylor polynomials and the function (key 1)',
      'title:ongletReste': 'The remainder and its Lagrange bound (key 2)',
      'title:ongletConvergence': 'The interval and the radius of convergence (key 3)',
      'aria:grapheCourbes': 'The function and its Taylor polynomials',
      'aria:grapheSuite': 'The sequence that decides',
      'title:libelleN': 'Degree of the Taylor polynomial (keys ← and →)',
      'title:btnNMoins': 'One term fewer (key ←)', 'title:btnNPlus': 'One more term (key →)',
      'title:btnAdditionner': 'Add up the terms one by one, starting from the first (Space)', additionner: 'Add up the terms',
      'title:btnZoomMoins': 'Zoom out (mouse wheel)', 'title:btnZoomPlus': 'Zoom in (mouse wheel)',
      btnRecadrer: 'Reset view', 'title:btnRecadrer': 'Back to the initial view (double-click, key F)',
      precedents: 'Earlier polynomials', 'title:btnPrecedents': 'Also show the earlier Taylor polynomials, as in the figures of the notes (key S)',
      echelleLog: 'Log scale', 'title:btnLog': 'Logarithmic scale for the bottom graph (key L)',
      btnLien: '🔗&nbsp;Copy link', 'title:btnLien': 'Copy the address of this configuration',
      carteFonction: 'The function',
      libelleCentre: 'Centre', 'title:libelleC': 'The centre of the expansion: a number or an expression such as pi/2 (you can also drag the point c on the graph)',
      btnCZero: '<i>c</i> = 0', 'title:btnCZero': 'Back to c = 0 (Maclaurin series)',
      carteRaisonnement: 'The reasoning',
      pied: 'Taylor series · UQTR · P.-O. Parisé · 2026',
      btnFermer: 'Close',
      aide: `
    <h2>Taylor series</h2>
    <p>The <b>Taylor series</b> of a function <span class="m">\\(f\\)</span> at a point <span class="m">\\(c\\)</span> is the power series <span class="m">\\(\\sum_{n \\ge 0} a_n (x - c)^n\\)</span>, where <span class="m">\\(a_n = \\frac{f^{(n)}(c)}{n!}\\)</span>. Its partial sums are the <b>Taylor polynomials</b> <span class="m">\\(P_n\\)</span>. The application draws <span class="m">\\(P_n\\)</span> (gold) and <span class="m">\\(f\\)</span> (green) for the functions of the lecture notes of Section 4.3, or for a function you type in. You choose the centre <span class="m">\\(c\\)</span>, the degree <span class="m">\\(n\\)</span> and a point <span class="m">\\(x_0\\)</span>.</p>
    <ul>
      <li><b>Taylor polynomials:</b> near <span class="m">\\(c\\)</span>, the graph of <span class="m">\\(P_n\\)</span> hugs that of <span class="m">\\(f\\)</span>, better and better as <span class="m">\\(n\\)</span> grows. The red segment is the <b>remainder</b> <span class="m">\\(R_n(x_0) = f(x_0) - P_n(x_0)\\)</span>. At the bottom, the sequence <span class="m">\\(P_n(x_0)\\)</span>: the Taylor series converges to <span class="m">\\(f(x_0)\\)</span> if and only if <span class="m">\\(R_n(x_0) \\to 0\\)</span>.</li>
      <li><b>The remainder:</b> the top graph shows <span class="m">\\(R_n(x)\\)</span>. By Taylor's theorem (Lagrange remainder), <span class="m">\\(|R_n(x)| \\le \\frac{M}{(n + 1)!} \\, |x - c|^{n + 1}\\)</span> as soon as <span class="m">\\(|f^{(n + 1)}| \\le M\\)</span> between <span class="m">\\(c\\)</span> and <span class="m">\\(x\\)</span>: this is the green envelope. The green bar on the axis is the set where <span class="m">\\(|R_n(x)| &lt; \\varepsilon\\)</span>; what goes beyond <span class="m">\\(\\pm \\varepsilon\\)</span> is red. At the bottom, the sequence <span class="m">\\(|R_n(x_0)|\\)</span> and its bound.</li>
      <li><b>Interval of convergence:</b> the Taylor series converges if <span class="m">\\(|x - c| &lt; R\\)</span> and diverges if <span class="m">\\(|x - c| &gt; R\\)</span>, where <span class="m">\\(R\\)</span> is its radius of convergence (Section 4.2). At the bottom, the sequence <span class="m">\\(|a_n|^{1/n}\\)</span> of the root formula. Beware: a Taylor series may diverge where <span class="m">\\(f\\)</span> is nevertheless defined, or even converge to something other than <span class="m">\\(f\\)</span>.</li>
    </ul>
    <h3>The graphs</h3>
    <ul>
      <li><b>Top:</b> drag the point <span class="m">\\(c\\)</span> along the axis, the line <span class="m">\\(x_0\\)</span> or, in the remainder tab, the lines <span class="m">\\(\\pm \\varepsilon\\)</span>. A click places <span class="m">\\(x_0\\)</span>. Mouse wheel = zoom (with <kbd>Shift</kbd>: horizontally only), drag = pan, double-click or <kbd>F</kbd> = reset the view.</li>
      <li><b>Bottom:</b> the sequence of numbers that decides. Drag the line <span class="m">\\(n\\)</span>, or click to place it; the logarithmic scale shows the very small values.</li>
      <li><b>“Add up the terms”</b> starts again from <span class="m">\\(P_0\\)</span> and adds the terms one by one. “Earlier polynomials” also shows the polynomials of smaller degree, as in the figures of the notes.</li>
      <li><b>Keyboard:</b> <kbd>1</kbd> to <kbd>3</kbd>: the tab · <kbd>←</kbd> <kbd>→</kbd>: <span class="m">\\(n\\)</span> · <kbd>↑</kbd> <kbd>↓</kbd>: <span class="m">\\(x_0\\)</span> (or <span class="m">\\(\\varepsilon\\)</span>, in the remainder tab) · <kbd>Space</kbd>: add up · <kbd>S</kbd>: earlier polynomials · <kbd>L</kbd>: logarithmic scale · <kbd>P</kbd>: panel.</li>
    </ul>
    <h3>Writing the function</h3>
    <p>In terms of <span class="m">\\(x\\)</span>: <code>+ - * / ^</code>, parentheses, <code>sqrt</code>, <code>log</code> (natural logarithm, as in the notes; also <code>ln</code>), <code>exp</code> or <code>e^</code>, <code>sin</code>, <code>cos</code>, <code>tan</code>, <code>arctan</code>, <code>arcsin</code>, <code>sinh</code>, <code>cosh</code>, <code>|x|</code>, <code>pi</code>. The product may be implicit: <code>x e^x</code>, <code>sin(x)/x</code>, <code>1/(1+x^2)</code>. The letter <code>m</code> is a parameter, set with a slider: <code>(1+x)^m</code>. The centre <span class="m">\\(c\\)</span> may be a number or an expression such as <code>pi/2</code> or <code>1/3</code>.</p>
    <p class="indice">The Taylor coefficients are computed from the formula, without differentiating: the application expands each operation (sum, product, quotient, <span class="m">\\(\\exp\\)</span>, <span class="m">\\(\\log\\)</span>, <span class="m">\\(\\sin\\)</span>…) term by term, as one does by hand in Section 4.3. Whenever possible, they are <b>exact</b> (fractions). For a function of the catalogue, the radius of convergence and the reasoning are those of the notes. For a function of your own, the radius of convergence is <b>estimated</b> from the coefficients and the Lagrange bound is computed on a grid of points: the application shows values, but proves nothing.</p>
    `,
    },
  };

  const MSG = {
    fr: {
      titrePage: 'Séries de Taylor — UQTR',
      btnLangue: 'EN', btnLangueTitre: 'English version',
      arreter: 'Arrêter', lienCopie: '✓&nbsp;Lien copié', lienEchec: 'Copie impossible : copiez l’adresse de la page.',
      titreTest: { polynomes: 'Polynômes de Taylor', reste: 'Le reste', convergence: 'Intervalle de convergence' },
      enonce: {
        polynomes: R`<b>Définition.</b> La <b>série de Taylor</b> de $f$ en $c$ est $\sum_{n = 0}^\infty a_n (x - c)^n$, où $a_n := \frac{f^{(n)}(c)}{n!}$.<span class="partie">Le <b>polynôme de Taylor</b> $P_n$ est sa $n$-ième somme partielle, et $R_n := f - P_n$ est le <b>reste</b> d'ordre $n$.</span>`,
        reste: R`<b>Théorème de Taylor, reste de Lagrange.</b> Si $f$ possède des dérivées jusqu'à l'ordre $n + 1$ sur un intervalle ouvert contenant $c$ et $x$, il existe $\xi$ strictement entre $c$ et $x$ tel que $R_n(x) = \frac{f^{(n + 1)}(\xi)}{(n + 1)!} \, (x - c)^{n + 1}$.<span class="partie">Ainsi, si $|f^{(n + 1)}| \le M$ entre $c$ et $x$, alors $|R_n(x)| \le \frac{M}{(n + 1)!} \, |x - c|^{n + 1}$.</span>`,
        convergence: R`<b>Convergence de la série de Taylor.</b> Soient $0 < r \le +\infty$ et $I := (c - r, c + r)$, où $f$ possède des dérivées de tous les ordres. Alors $f(x) = \sum_{n = 0}^\infty a_n (x - c)^n$ pour tout $x \in I$ si et seulement si $\lim_{n \to \infty} R_n(x) = 0$ pour tout $x \in I$.<span class="partie">La série de Taylor est une série de puissances centrée en $c$ : elle converge si $|x - c| < R$ et diverge si $|x - c| > R$, où $R$ est son rayon de convergence (section 4.2).</span>`,
      },
      // titres des graphes
      tPolynome: R`Degré <b>$n = {n}$</b> : $P_{{n}}({x0}) \approx {p}$`,
      tPolynomeSeul: R`Degré <b>$n = {n}$</b>`,
      tReste: R`Le reste : $|R_{{n}}({x0})| \approx {r}$`,
      tResteNul: R`Le reste : $R_{{n}}({x0}) = 0$`,
      tResteSeul: R`Le reste $R_{{n}} = f - P_{{n}}$`,
      tRayon: R`Rayon de convergence : <b>$R {R}$</b>`,
      tRayonEstime: R`Rayon de convergence estimé : <b>$R \approx {R}$</b>`,
      tRayonInconnu: 'Rayon de convergence : non estimé',
      tRayonSemble: 'Rayon de convergence : semble infini (estimation)',
      tSansSerie: R`Pas de série de Taylor en $c = {c}$`,
      tSuitePoly: R`La suite $P_n({x0})$`,
      tSuiteReste: R`La suite $|R_n({x0})|$ et sa majoration`,
      tSuiteResteSeule: R`La suite $|R_n({x0})|$`,
      tSuiteRacine: R`La suite $|a_n|^{1/n}$ (formule de la racine)`,
      // légende
      legP: R`$P_{{n}}$`, legF: R`$f$`, legPrecedents: 'polynômes précédents', legReste: R`reste $R_{{n}}({x0})$`,
      legR: R`$R_{{n}}$`, legBorne: 'majoration de Lagrange', legHors: R`$|R_{{n}}| \ge \varepsilon$`,
      legZone: 'convergence', legLimite: R`$f({x0})$`,
      // étiquettes du graphe
      zoneConv: 'convergence', zoneDiv: 'divergence', zoneConvCond: R`convergence pour $ {cond}$`,
      zoneTout: R`convergence pour tout $x \in \bR$`, zoneEstimee: 'convergence (estimée)',
      zonePlate: R`la série converge, mais vers $0 \ne f(x)$`,
      etiqApprox: R`$|R_{{n}}(x)| < \varepsilon$`,
      msgSansSerie: R`$f$ n'a pas de série de Taylor en $c = {c}$ : glissez le point $c$.`,
      // bulles
      bHorsDomaine: R`$f$ n'est pas définie ici`, bBorne: R`majoration : $ {b}$`, bNul: R`coefficient nul`,
      bEstime: 'estimée sur une grille',
      // aperçu de la fonction
      natCatalogue: '<b>{source}</b> — {nom}',
      natValable: R`Valable pour $ {v}$.`,
      natValableC: R`Série de Taylor en $c = {c}$ ; valable pour $ {v}$.`,
      natValableCTout: R`Série de Taylor en $c = {c}$ ; valable pour tout $x \in \bR$.`,
      natNonValable: R`Série de Taylor en $c = {c}$ : elle ne représente pas $f$.`,
      natPerso: '<b>Fonction au choix</b>',
      natPersoExact: R`Série de Taylor en $c = {c}$ : coefficients exacts, calculés par l'application.`,
      natPersoNum: R`Série de Taylor en $c = {c}$ : coefficients calculés par l'application (valeurs décimales).`,
      natSansSerie: R`Pas de série de Taylor en $c = {c}$.`,
      nPaire: R`$f$ est paire : en $c = 0$, $a_n = 0$ pour tout $n$ impair (exercice T1).`,
      nImpaire: R`$f$ est impaire : en $c = 0$, $a_n = 0$ pour tout $n$ pair (comme à l'exercice T1).`,
      nParam: R`Le paramètre $m$ se règle avec le curseur ; avec $m = \frac{1}{2}$, c'est $\sqrt{1 + x}$.`,
      nParamPerso: R`Le paramètre $m$ se règle avec le curseur.`,
      nInstable: R`Calcul en virgule flottante : en $c = {c}$, seuls les coefficients $a_n$ avec $n \le {k}$ sont fiables (la formule contient des termes qui se compensent, comme une division $\frac{0}{0}$). Le degré est limité à $ {k}$.`,
      // polynôme
      polyEgal: R`P_{{n}}(x) = {p}`,
      // statut
      sPoly: R`En $x_0 = {x0}$ : $P_{{n}}(x_0) \approx {p}$ et $f(x_0) \approx {f}$ ; le reste vaut $R_{{n}}(x_0) \approx {r}$.`,
      sPolySansF: R`En $x_0 = {x0}$ : $P_{{n}}(x_0) \approx {p}$, mais $f$ n'est pas définie en $x_0$.`,
      sPolyCentre: R`En $x_0 = c$ : $P_n(c) = f(c) \approx {f}$ pour tout $n$ ; le reste est nul.`,
      sPolyExact: R`En $x_0 = {x0}$ : $P_{{n}}(x_0) = f(x_0) \approx {f}$ ; le reste est nul, car $P_{{n}} = f$.`,
      sPolyEgal: R` Ici, $P_{{n}} = P_{{k}}$, car $a_{{n}} = 0$.`,
      sReste: R`En $x_0 = {x0}$ : $|R_{{n}}(x_0)| \approx {r}$.`,
      sBorne: R` Majoration de Lagrange : $|R_{{n}}(x_0)| \le \frac{M}{{{n1}}!} \, |x_0 - c|^{{{n1}}} \approx {b}$, avec $M \approx {Mv}$.`,
      sBorneEstimee: R` ($M$ est estimé sur une grille de points.)`,
      sBorneStagne: R` Ici, les majorations de Lagrange ne décroissent pas lorsque $n$ augmente (points creux) : elles ne permettent pas de conclure.`,
      sBorneStagneMais: R` Pourtant, $R_n(x_0) \to 0$ : la série de Taylor converge vers $f(x_0)$ (voir le raisonnement).`,
      sBorneStagneNum: R` Pourtant, les restes calculés deviennent très petits (points pleins).`,
      sResteCentre: R`En $x_0 = c$, le reste est nul : $R_n(c) = f(c) - P_n(c) = 0$ pour tout $n$.`,
      sSansBorne: R` Le théorème de Taylor ne s'applique pas : $f$ n'a pas de dérivées sur tout l'intervalle d'extrémités $c$ et $x_0$.`,
      sRang: R` On a $|R_n(x_0)| < \varepsilon$ dès que $n \ge {N}$.`,
      sRangAucun: R` Pour $n \le {K}$, $|R_n(x_0)|$ ne reste pas sous $\varepsilon$.`,
      sApprox: R` Avec $n = {n}$, $|R_{{n}}(x)| < \varepsilon$ pour $ {g} < x < {d}$ (barre verte).`,
      sConvTout: R`La série de Taylor de $f$ en $c = {c}$ converge pour tout $x \in \bR$ : $R = + \infty$.`,
      sConvFini: R`La série de Taylor de $f$ en $c = {c}$ converge si $ {g} < x < {d}$ et diverge si $x < {g}$ ou $x > {d}$ : $R {R}$.`,
      sExtConv: R` En $x = {x}$, elle converge.`, sExtDiv: R` En $x = {x}$, elle diverge.`,
      sConvEstime: R`D'après ses coefficients, la série de Taylor de $f$ en $c = {c}$ a un rayon de convergence $R \approx {R}$ : elle convergerait pour $ {g} < x < {d}$ (estimation numérique).`,
      sConvEstimeInfini: R`Les coefficients de Taylor de $f$ en $c = {c}$ décroissent très vite : le rayon de convergence semble infini (estimation numérique).`,
      sConvInconnu: R`Les $ {K}$ premiers coefficients ne permettent pas d'estimer le rayon de convergence.`,
      sConvPolynome: R`$f$ est un polynôme de degré $ {d}$ : sa série de Taylor n'a qu'un nombre fini de termes non nuls, et $R = + \infty$.`,
      sConvPlate: R`La série de Taylor de $f$ en $0$ est la série nulle : elle converge pour tout $x \in \bR$, mais vers $0$ et non vers $f(x)$.`,
      sSansSerie: R`{raison} Glissez le point $c$ sur le graphe, ou changez sa valeur.`,
      // verdicts
      vConvX0: R`La série de Taylor converge vers $f$ en $x_0$ : $P_n(x_0) \to f(x_0)$.`,
      vConvX0Sous: R`Car $|x_0 - c| < R$.`, vConvX0SousTout: R`C'est vrai pour tout $x_0 \in \bR$.`,
      vCentre: R`En $x_0 = c$, on a $P_n(c) = f(c)$ pour tout $n$.`,
      vDivX0: R`La série de Taylor diverge en $x_0$.`,
      vDivX0Sous: R`Car $|x_0 - c| > R$ : les nombres $P_n(x_0)$ ne s'approchent pas de $f(x_0)$.`,
      vDivX0SousSansF: R`Car $|x_0 - c| > R$.`,
      vBordConv: R`En cette extrémité de l'intervalle de convergence, la série converge encore vers $f(x_0)$.`,
      vBordDiv: R`En cette extrémité de l'intervalle de convergence, la série diverge.`,
      vBordInconnu: R`$x_0$ est une extrémité de l'intervalle de convergence.`,
      vBordInconnuSous: R`Aux extrémités, tout peut arriver (section 4.2).`,
      vPlate: R`La série de Taylor converge en $x_0$, mais vers $0 \ne f(x_0)$.`,
      vPlateSous: R`Ici, $R_n(x_0) = f(x_0)$ ne tend pas vers $0$.`,
      vPolynome: R`$f$ est un polynôme de degré $ {d}$ : $P_n = f$ dès que $n \ge {d}$.`,
      vNum: 'Valeurs numériques seulement.',
      vNumConvSous: R`Elles suggèrent que $P_n(x_0) \to f(x_0)$ ; pour conclure, il faut montrer que $R_n(x_0) \to 0$.`,
      vNumDivSous: R`Elles suggèrent que la série diverge en $x_0$ ; pour conclure, il faut connaître le rayon de convergence.`,
      vNumBordSous: R`$x_0$ est près du bord de l'intervalle de convergence estimé : les valeurs ne permettent pas de trancher.`,
      vNumInconnuSous: R`Pour conclure, il faut montrer que $R_n(x_0) \to 0$.`,
      vTout: R`$f$ est la somme de sa série de Taylor en $c$ pour tout $x \in \bR$.`,
      vIntervalle: R`$f$ est la somme de sa série de Taylor en $c$ pour $ {I}$.`,
      vIntervalleSous: R`Hors de cet intervalle, la série ne représente plus $f$ : elle diverge si $|x - c| > R$.`,
      vPlate3: R`$f$ n'est la somme de sa série de Taylor en $0$ sur aucun intervalle $(-r, r)$.`,
      vPlate3Sous: R`La série converge pourtant pour tout $x$ : les deux obstacles de la section sont distincts.`,
      vNum3Sous: R`Pour conclure, il faut un raisonnement : majorer le reste, ou reconnaître une série connue.`,
      vSansSerie: R`Pas de série de Taylor en $c = {c}$.`,
      // raisonnement d'une fonction au choix
      gCoefsExact: R`<b>Coefficients.</b> L'application développe la formule terme à terme : les coefficients $a_n = \frac{f^{(n)}(c)}{n!}$ sont exacts. Par exemple, $ {ex}$.`,
      gCoefsNum: R`<b>Coefficients.</b> L'application développe la formule terme à terme : elle obtient des valeurs décimales des coefficients $a_n = \frac{f^{(n)}(c)}{n!}$. Par exemple, $ {ex}$.`,
      gRayon: R`<b>Rayon de convergence.</b> D'après les $ {K}$ premiers coefficients, $R \approx {R}$ : c'est une estimation, tirée de la suite $|a_n|^{1/n}$ (section 4.2).`,
      gRayonInfini: R`<b>Rayon de convergence.</b> Les coefficients décroissent très vite : $R$ semble infini (estimation numérique).`,
      gRayonInconnu: R`<b>Rayon de convergence.</b> Les $ {K}$ premiers coefficients ne permettent pas de l'estimer.`,
      gPolynome: R`<b>Un polynôme.</b> $f$ est un polynôme de degré $ {d}$ : sa série de Taylor en $c$ est $f$ elle-même, réécrite en puissances de $x - c$.`,
      gPolynomeFin: R`<b>Conclusion.</b> $P_n = f$ dès que $n \ge {d}$ : le reste est nul.`,
      gSomme: R`<b>Somme.</b> Aux points calculés de l'intervalle estimé, $P_{{K}}$ et $f$ coïncident à $ {e}$ près.`,
      gSommeNon: R`<b>Attention.</b> Aux points calculés de l'intervalle estimé, $P_{{K}}$ ne s'approche pas de $f$ (écart de $ {e}$).`,
      gcCoefs: R`<b>Coefficients.</b> Les coefficients $a_n = \frac{f^{(n)}(c)}{n!}$ sont calculés en $c = {c}$ par l'application.`,
      gcEntiere: R`<b>Rayon de convergence.</b> $f$ est la somme d'une série de puissances de rayon de convergence infini. On peut montrer que sa série de Taylor en tout point $c$ a aussi un rayon de convergence infini.`,
      gcConclusion: R`<b>Conclusion.</b> $f$ est la somme de sa série de Taylor en $c$ pour tout $x \in \bR$.`,
      // sous les étapes : ce que montre le graphe du bas
      iPolynomes: R`En bas : la suite $P_n(x_0)$ ; la ligne pointillée est $f(x_0)$.`,
      iReste: R`En bas : $|R_n(x_0)|$ (points pleins) et sa majoration de Lagrange (points creux) ; la zone verte est $|R_n(x_0)| < \varepsilon$.`,
      iResteSeul: R`En bas : $|R_n(x_0)|$ ; la zone verte est $|R_n(x_0)| < \varepsilon$.`,
      iConvergence: R`En bas : la suite $|a_n|^{1/n}$ de la formule de la racine (section 4.2). Si elle a une limite $L$, alors $R = \frac{1}{L}$ ; sinon, c'est sa limite supérieure qui compte (théorème de Cauchy–Hadamard, exercices défis de la section 4.2).`,
      // annonces
      aFonction: 'Fonction : {f}', aDegre: 'Degré {n}',
      erreurs: {
        vide: 'Tapez la formule de la fonction, en fonction de <i>x</i>.',
        caractere: 'Caractère non reconnu : <code>{texte}</code>.',
        fin: 'L’expression est incomplète.',
        parenthese: 'Il manque une parenthèse fermante <code>)</code>.',
        barre: 'Il manque une barre fermante <code>|</code>.',
        inattendu: '<code>{texte}</code> est inattendu ici.',
        fonctionParenthese: 'Mettez l’argument de <code>{texte}</code> entre parenthèses : <code>{texte}(x)</code>.',
        variable: 'La variable est <i>x</i> (et <i>m</i> est un paramètre) : <code>{texte}</code> n’est pas reconnu.',
        inconnu: 'Nom inconnu : <code>{texte}</code>.',
        constante: 'Le centre <i>c</i> est un nombre : il ne peut pas dépendre de <i>x</i> ni de <i>m</i>.',
        centre: 'Le centre <i>c</i> doit être un nombre, par exemple <code>0</code>, <code>1/2</code> ou <code>pi/2</code>.',
        factorielle: 'La factorielle ne s’applique qu’à un entier naturel, comme dans <code>x^3/3!</code>.',
        interne: 'Expression non reconnue.',
      },
      sansSerie: {
        pole: R`$f$ n'est pas définie en $c = {c}$.`,
        horsDomaine: R`$c = {c}$ n'est pas dans le domaine de $f$.`,
        nonLisse: R`$f$ ne possède pas de dérivées de tous les ordres sur un intervalle ouvert contenant $c = {c}$.`,
        factorielle: R`La factorielle ne s'applique qu'à un entier naturel.`,
        interne: R`$f$ n'a pas de développement en $c = {c}$.`,
      },
    },
    en: {
      titrePage: 'Taylor series — UQTR',
      btnLangue: 'FR', btnLangueTitre: 'Version française',
      arreter: 'Stop', lienCopie: '✓&nbsp;Link copied', lienEchec: 'Could not copy: copy the address of the page.',
      titreTest: { polynomes: 'Taylor polynomials', reste: 'The remainder', convergence: 'Interval of convergence' },
      enonce: {
        polynomes: R`<b>Definition.</b> The <b>Taylor series</b> of $f$ at $c$ is $\sum_{n = 0}^\infty a_n (x - c)^n$, where $a_n := \frac{f^{(n)}(c)}{n!}$.<span class="partie">The <b>Taylor polynomial</b> $P_n$ is its $n$-th partial sum, and $R_n := f - P_n$ is the <b>remainder</b> of order $n$.</span>`,
        reste: R`<b>Taylor's theorem, Lagrange remainder.</b> If $f$ has derivatives up to order $n + 1$ on an open interval containing $c$ and $x$, there is a $\xi$ strictly between $c$ and $x$ such that $R_n(x) = \frac{f^{(n + 1)}(\xi)}{(n + 1)!} \, (x - c)^{n + 1}$.<span class="partie">Thus, if $|f^{(n + 1)}| \le M$ between $c$ and $x$, then $|R_n(x)| \le \frac{M}{(n + 1)!} \, |x - c|^{n + 1}$.</span>`,
        convergence: R`<b>Convergence of the Taylor series.</b> Let $0 < r \le +\infty$ and $I := (c - r, c + r)$, where $f$ has derivatives of all orders. Then $f(x) = \sum_{n = 0}^\infty a_n (x - c)^n$ for all $x \in I$ if and only if $\lim_{n \to \infty} R_n(x) = 0$ for all $x \in I$.<span class="partie">The Taylor series is a power series centred at $c$: it converges if $|x - c| < R$ and diverges if $|x - c| > R$, where $R$ is its radius of convergence (Section 4.2).</span>`,
      },
      tPolynome: R`<span>Degree <b>$n = {n}$</b>:</span> $P_{{n}}({x0}) \approx {p}$`,   // le deux-points collé au degré (les éléments du titre sont espacés)
      tPolynomeSeul: R`Degree <b>$n = {n}$</b>`,
      tReste: R`The remainder: $|R_{{n}}({x0})| \approx {r}$`,
      tResteNul: R`The remainder: $R_{{n}}({x0}) = 0$`,
      tResteSeul: R`The remainder $R_{{n}} = f - P_{{n}}$`,
      tRayon: R`Radius of convergence: <b>$R {R}$</b>`,
      tRayonEstime: R`Estimated radius of convergence: <b>$R \approx {R}$</b>`,
      tRayonInconnu: 'Radius of convergence: not estimated',
      tRayonSemble: 'Radius of convergence: seems infinite (estimate)',
      tSansSerie: R`No Taylor series at $c = {c}$`,
      tSuitePoly: R`The sequence $P_n({x0})$`,
      tSuiteReste: R`The sequence $|R_n({x0})|$ and its bound`,
      tSuiteResteSeule: R`The sequence $|R_n({x0})|$`,
      tSuiteRacine: R`The sequence $|a_n|^{1/n}$ (root formula)`,
      legP: R`$P_{{n}}$`, legF: R`$f$`, legPrecedents: 'earlier polynomials', legReste: R`remainder $R_{{n}}({x0})$`,
      legR: R`$R_{{n}}$`, legBorne: 'Lagrange bound', legHors: R`$|R_{{n}}| \ge \varepsilon$`,
      legZone: 'convergence', legLimite: R`$f({x0})$`,
      zoneConv: 'convergence', zoneDiv: 'divergence', zoneConvCond: R`convergence for $ {cond}$`,
      zoneTout: R`convergence for all $x \in \bR$`, zoneEstimee: 'convergence (estimated)',
      zonePlate: R`the series converges, but to $0 \ne f(x)$`,
      etiqApprox: R`$|R_{{n}}(x)| < \varepsilon$`,
      msgSansSerie: R`$f$ has no Taylor series at $c = {c}$: drag the point $c$.`,
      bHorsDomaine: R`$f$ is not defined here`, bBorne: R`bound: $ {b}$`, bNul: R`zero coefficient`,
      bEstime: 'estimated on a grid',
      natCatalogue: '<b>{source}</b> — {nom}',
      natValable: R`Valid for $ {v}$.`,
      natValableC: R`Taylor series at $c = {c}$; valid for $ {v}$.`,
      natValableCTout: R`Taylor series at $c = {c}$; valid for all $x \in \bR$.`,
      natNonValable: R`Taylor series at $c = {c}$: it does not represent $f$.`,
      natPerso: '<b>A function of your own</b>',
      natPersoExact: R`Taylor series at $c = {c}$: exact coefficients, computed by the application.`,
      natPersoNum: R`Taylor series at $c = {c}$: coefficients computed by the application (decimal values).`,
      natSansSerie: R`No Taylor series at $c = {c}$.`,
      nPaire: R`$f$ is even: at $c = 0$, $a_n = 0$ for all odd $n$ (Exercise T1).`,
      nImpaire: R`$f$ is odd: at $c = 0$, $a_n = 0$ for all even $n$ (as in Exercise T1).`,
      nParam: R`The parameter $m$ is set with the slider; with $m = \frac{1}{2}$, this is $\sqrt{1 + x}$.`,
      nParamPerso: R`The parameter $m$ is set with the slider.`,
      nInstable: R`Floating-point computation: at $c = {c}$, only the coefficients $a_n$ with $n \le {k}$ are reliable (the formula contains terms that cancel each other, such as a division $\frac{0}{0}$). The degree is limited to $ {k}$.`,
      polyEgal: R`P_{{n}}(x) = {p}`,
      sPoly: R`At $x_0 = {x0}$: $P_{{n}}(x_0) \approx {p}$ and $f(x_0) \approx {f}$; the remainder is $R_{{n}}(x_0) \approx {r}$.`,
      sPolySansF: R`At $x_0 = {x0}$: $P_{{n}}(x_0) \approx {p}$, but $f$ is not defined at $x_0$.`,
      sPolyCentre: R`At $x_0 = c$: $P_n(c) = f(c) \approx {f}$ for all $n$; the remainder is zero.`,
      sPolyExact: R`At $x_0 = {x0}$: $P_{{n}}(x_0) = f(x_0) \approx {f}$; the remainder is zero, since $P_{{n}} = f$.`,
      sPolyEgal: R` Here, $P_{{n}} = P_{{k}}$, since $a_{{n}} = 0$.`,
      sReste: R`At $x_0 = {x0}$: $|R_{{n}}(x_0)| \approx {r}$.`,
      sBorne: R` Lagrange bound: $|R_{{n}}(x_0)| \le \frac{M}{{{n1}}!} \, |x_0 - c|^{{{n1}}} \approx {b}$, with $M \approx {Mv}$.`,
      sBorneEstimee: R` ($M$ is estimated on a grid of points.)`,
      sBorneStagne: R` Here, the Lagrange bounds do not decrease as $n$ increases (hollow dots): they do not allow us to conclude.`,
      sBorneStagneMais: R` Yet $R_n(x_0) \to 0$: the Taylor series converges to $f(x_0)$ (see the reasoning).`,
      sBorneStagneNum: R` Yet the computed remainders become very small (solid dots).`,
      sResteCentre: R`At $x_0 = c$, the remainder is zero: $R_n(c) = f(c) - P_n(c) = 0$ for all $n$.`,
      sSansBorne: R` Taylor's theorem does not apply: $f$ does not have derivatives on the whole interval with endpoints $c$ and $x_0$.`,
      sRang: R` We have $|R_n(x_0)| < \varepsilon$ as soon as $n \ge {N}$.`,
      sRangAucun: R` For $n \le {K}$, $|R_n(x_0)|$ does not stay below $\varepsilon$.`,
      sApprox: R` With $n = {n}$, $|R_{{n}}(x)| < \varepsilon$ for $ {g} < x < {d}$ (green bar).`,
      sConvTout: R`The Taylor series of $f$ at $c = {c}$ converges for all $x \in \bR$: $R = + \infty$.`,
      sConvFini: R`The Taylor series of $f$ at $c = {c}$ converges if $ {g} < x < {d}$ and diverges if $x < {g}$ or $x > {d}$: $R {R}$.`,
      sExtConv: R` At $x = {x}$, it converges.`, sExtDiv: R` At $x = {x}$, it diverges.`,
      sConvEstime: R`Judging from its coefficients, the Taylor series of $f$ at $c = {c}$ has radius of convergence $R \approx {R}$: it would converge for $ {g} < x < {d}$ (numerical estimate).`,
      sConvEstimeInfini: R`The Taylor coefficients of $f$ at $c = {c}$ decrease very fast: the radius of convergence seems to be infinite (numerical estimate).`,
      sConvInconnu: R`The first $ {K}$ coefficients do not allow an estimate of the radius of convergence.`,
      sConvPolynome: R`$f$ is a polynomial of degree $ {d}$: its Taylor series has only finitely many nonzero terms, and $R = + \infty$.`,
      sConvPlate: R`The Taylor series of $f$ at $0$ is the zero series: it converges for all $x \in \bR$, but to $0$ and not to $f(x)$.`,
      sSansSerie: R`{raison} Drag the point $c$ on the graph, or change its value.`,
      vConvX0: R`The Taylor series converges to $f$ at $x_0$: $P_n(x_0) \to f(x_0)$.`,
      vConvX0Sous: R`Because $|x_0 - c| < R$.`, vConvX0SousTout: R`This holds for every $x_0 \in \bR$.`,
      vCentre: R`At $x_0 = c$, we have $P_n(c) = f(c)$ for all $n$.`,
      vDivX0: R`The Taylor series diverges at $x_0$.`,
      vDivX0Sous: R`Because $|x_0 - c| > R$: the numbers $P_n(x_0)$ do not approach $f(x_0)$.`,
      vDivX0SousSansF: R`Because $|x_0 - c| > R$.`,
      vBordConv: R`At this endpoint of the interval of convergence, the series still converges to $f(x_0)$.`,
      vBordDiv: R`At this endpoint of the interval of convergence, the series diverges.`,
      vBordInconnu: R`$x_0$ is an endpoint of the interval of convergence.`,
      vBordInconnuSous: R`At the endpoints, anything can happen (Section 4.2).`,
      vPlate: R`The Taylor series converges at $x_0$, but to $0 \ne f(x_0)$.`,
      vPlateSous: R`Here, $R_n(x_0) = f(x_0)$ does not tend to $0$.`,
      vPolynome: R`$f$ is a polynomial of degree $ {d}$: $P_n = f$ as soon as $n \ge {d}$.`,
      vNum: 'Numerical values only.',
      vNumConvSous: R`They suggest that $P_n(x_0) \to f(x_0)$; to conclude, one must show that $R_n(x_0) \to 0$.`,
      vNumDivSous: R`They suggest that the series diverges at $x_0$; to conclude, one must know the radius of convergence.`,
      vNumBordSous: R`$x_0$ is near the edge of the estimated interval of convergence: the values do not settle the question.`,
      vNumInconnuSous: R`To conclude, one must show that $R_n(x_0) \to 0$.`,
      vTout: R`$f$ is the sum of its Taylor series at $c$ for all $x \in \bR$.`,
      vIntervalle: R`$f$ is the sum of its Taylor series at $c$ for $ {I}$.`,
      vIntervalleSous: R`Outside this interval, the series no longer represents $f$: it diverges if $|x - c| > R$.`,
      vPlate3: R`$f$ is not the sum of its Taylor series at $0$ on any interval $(-r, r)$.`,
      vPlate3Sous: R`Yet the series converges for all $x$: the two obstacles of the section are distinct.`,
      vNum3Sous: R`To conclude, an argument is needed: bound the remainder, or recognize a known series.`,
      vSansSerie: R`No Taylor series at $c = {c}$.`,
      gCoefsExact: R`<b>Coefficients.</b> The application expands the formula term by term: the coefficients $a_n = \frac{f^{(n)}(c)}{n!}$ are exact. For example, $ {ex}$.`,
      gCoefsNum: R`<b>Coefficients.</b> The application expands the formula term by term: it obtains decimal values of the coefficients $a_n = \frac{f^{(n)}(c)}{n!}$. For example, $ {ex}$.`,
      gRayon: R`<b>Radius of convergence.</b> Judging from the first $ {K}$ coefficients, $R \approx {R}$: this is an estimate, drawn from the sequence $|a_n|^{1/n}$ (Section 4.2).`,
      gRayonInfini: R`<b>Radius of convergence.</b> The coefficients decrease very fast: $R$ seems to be infinite (numerical estimate).`,
      gRayonInconnu: R`<b>Radius of convergence.</b> The first $ {K}$ coefficients do not allow an estimate.`,
      gPolynome: R`<b>A polynomial.</b> $f$ is a polynomial of degree $ {d}$: its Taylor series at $c$ is $f$ itself, rewritten in powers of $x - c$.`,
      gPolynomeFin: R`<b>Conclusion.</b> $P_n = f$ as soon as $n \ge {d}$: the remainder is zero.`,
      gSomme: R`<b>Sum.</b> At the computed points of the estimated interval, $P_{{K}}$ and $f$ agree to within $ {e}$.`,
      gSommeNon: R`<b>Beware.</b> At the computed points of the estimated interval, $P_{{K}}$ does not approach $f$ (gap of $ {e}$).`,
      gcCoefs: R`<b>Coefficients.</b> The coefficients $a_n = \frac{f^{(n)}(c)}{n!}$ are computed at $c = {c}$ by the application.`,
      gcEntiere: R`<b>Radius of convergence.</b> $f$ is the sum of a power series with infinite radius of convergence. One can show that its Taylor series at any point $c$ also has an infinite radius of convergence.`,
      gcConclusion: R`<b>Conclusion.</b> $f$ is the sum of its Taylor series at $c$ for all $x \in \bR$.`,
      iPolynomes: R`Bottom: the sequence $P_n(x_0)$; the dashed line is $f(x_0)$.`,
      iReste: R`Bottom: $|R_n(x_0)|$ (solid dots) and its Lagrange bound (hollow dots); the green zone is $|R_n(x_0)| < \varepsilon$.`,
      iResteSeul: R`Bottom: $|R_n(x_0)|$; the green zone is $|R_n(x_0)| < \varepsilon$.`,
      iConvergence: R`Bottom: the sequence $|a_n|^{1/n}$ of the root formula (Section 4.2). If it has a limit $L$, then $R = \frac{1}{L}$; otherwise, its limit superior is what matters (Cauchy–Hadamard theorem, challenge exercises of Section 4.2).`,
      aFonction: 'Function: {f}', aDegre: 'Degree {n}',
      erreurs: {
        vide: 'Type the formula of the function, in terms of <i>x</i>.',
        caractere: 'Unrecognized character: <code>{texte}</code>.',
        fin: 'The expression is incomplete.',
        parenthese: 'A closing parenthesis <code>)</code> is missing.',
        barre: 'A closing bar <code>|</code> is missing.',
        inattendu: '<code>{texte}</code> is unexpected here.',
        fonctionParenthese: 'Put the argument of <code>{texte}</code> in parentheses: <code>{texte}(x)</code>.',
        variable: 'The variable is <i>x</i> (and <i>m</i> is a parameter): <code>{texte}</code> is not recognized.',
        inconnu: 'Unknown name: <code>{texte}</code>.',
        constante: 'The centre <i>c</i> is a number: it cannot depend on <i>x</i> or on <i>m</i>.',
        centre: 'The centre <i>c</i> must be a number, for example <code>0</code>, <code>1/2</code> or <code>pi/2</code>.',
        factorielle: 'The factorial only applies to a natural number, as in <code>x^3/3!</code>.',
        interne: 'Unrecognized expression.',
      },
      sansSerie: {
        pole: R`$f$ is not defined at $c = {c}$.`,
        horsDomaine: R`$c = {c}$ is not in the domain of $f$.`,
        nonLisse: R`$f$ does not have derivatives of all orders on an open interval containing $c = {c}$.`,
        factorielle: R`The factorial only applies to a natural number.`,
        interne: R`$f$ has no expansion at $c = {c}$.`,
      },
    },
  };

  // ===========================================================================
  //  État
  // ===========================================================================
  const el = {
    zone: document.querySelector('.zone-graphe'),
    onglets: Array.from(document.querySelectorAll('.onglet')),
    courbes: $('graphe-courbes'), consCourbes: $('conteneur-courbes'), etiqCourbes: $('etiq-courbes'),
    titreCourbes: $('titre-courbes'), legende: $('legende-courbes'),
    suite: $('graphe-suite'), consSuite: $('conteneur-suite'), etiqSuite: $('etiq-suite'), titreSuite: $('titre-suite'),
    curseurN: $('curseur-n'), valN: $('val-n'), btnNMoins: $('btn-n-moins'), btnNPlus: $('btn-n-plus'),
    btnAdditionner: $('btn-additionner'),
    btnZoomMoins: $('btn-zoom-moins'), btnZoomPlus: $('btn-zoom-plus'), btnRecadrer: $('btn-recadrer'),
    casePrecedents: $('case-precedents'), caseLog: $('case-log'), btnLien: $('btn-lien'), bulle: $('bulle'),
    champFonction: $('champ-fonction'), apercu: $('apercu-fonction'), erreur: $('erreur-fonction'),
    champC: $('champ-c'), btnCZero: $('btn-c-zero'), erreurC: $('erreur-c'),
    paramM: $('param-m'), curseurM: $('curseur-m'), valM: $('val-m'), noteFonction: $('note-fonction'),
    exemples: $('exemples'),
    titreTest: $('titre-test'), enonce: $('enonce'), apercuPoly: $('apercu-polynome'), statut: $('statut'),
    paramX0: $('param-x0'), curseurX0: $('curseur-x0'), valX0: $('val-x0'),
    paramEps: $('param-eps'), curseurEps: $('curseur-eps'), valEps: $('val-eps'),
    etapes: $('etapes'), verdict: $('verdict'), infoSuite: $('info-suite'),
    btnAide: $('btn-aide'), btnPanneau: $('btn-panneau'), btnPleinEcran: $('btn-plein-ecran'), btnLangue: $('btn-langue'),
    aide: $('aide'), btnFermerAide: $('btn-fermer-aide'), annonce: $('annonce'),
  };

  const etat = {
    langue: 'fr',
    mode: 'polynomes',
    src: 'e^x',
    Fo: null,                                   // la fonction courante (construireFonction)
    D: null,                                    // ce qui dépend du centre : coefficients, rayon… (calculerCentre)
    c: 0, cSrc: '0', cQ: null, cArbre: null,    // le centre : valeur, texte du champ, valeur exacte, arbre
    m: 0.5,                                     // le paramètre m (formules qui en dépendent)
    n: 3,
    x0: 2, eps: 0.1,
    vue: { xmin: -3.2, xmax: 2.7, ymin: -0.7, ymax: 6.2 },
    vueN: { a: -0.6, b: 19.4 }, vueNAuto: true,
    log: false, precedents: true,
    survol: null,                               // { x } sur le graphe du haut
    survolK: null,                              // indice survolé sur le graphe du bas
    glisse: null,                               // { type, … } pendant un glissement
    anim: null, addition: null, flash: null, accent: null,
    tailles: { courbes: { W: 800, H: 320 }, suite: { W: 800, H: 180 } },
    affinage: null, grossier: false,            // pendant un geste : grille grossière pour la majoration numérique
  };

  // ===========================================================================
  //  Traductions et formats
  // ===========================================================================
  function remplir(s, params) {
    if (!params) return s;
    return s.replace(/\{([A-Za-z0-9]+)\}/g, (tout, k) => (Object.prototype.hasOwnProperty.call(params, k) ? String(params[k]) : tout));
  }
  function t(cle, params) {
    let s = MSG[etat.langue][cle];
    if (s === undefined) s = MSG.fr[cle];
    if (s === undefined) return cle;
    return typeof s === 'string' ? remplir(s, params) : s;
  }
  function tErreur(code, details) {
    const d = details || {}, sur = {};
    for (const k in d) sur[k] = echapper(String(d[k]));
    return remplir(MSG[etat.langue].erreurs[code] || MSG.fr.erreurs[code] || MSG[etat.langue].erreurs.interne, sur);
  }
  function echapper(s) { return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  const fr = () => etat.langue === 'fr';
  const L = (o) => (o ? (o[etat.langue] !== undefined ? o[etat.langue] : o.fr) : '');

  // Nombre décimal : virgule en français, vrai signe moins
  function exposantTexte(e) {
    const sup = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
    return String(e).split('').map((c) => sup[c] || c).join('');
  }
  // Valeur courte (chiffres significatifs), en LaTeX : 0,75 ; 0,3679 ; 1,2 · 10⁻⁵
  function fmtCourt(v, sig) {
    if (v === Infinity) return '+\\infty';
    if (v === -Infinity) return '-\\infty';
    if (!Number.isFinite(v)) return '\\text{—}';
    const a = Math.abs(v);
    let s;
    if (a !== 0 && (a < 1e-3 || a >= 1e6)) {
      const [m, e] = v.toExponential((sig || 3) - 1).split('e');
      s = String(Number(m)) + ' \\cdot 10^{' + Number(e) + '}';
    } else s = String(Number(v.toPrecision(sig || 4)));
    if (fr()) s = s.replace('.', '{,}');
    return s;
  }
  // La même, en texte (étiquettes des axes, annonces)
  function fmtTexte(v, sig) {
    if (v === Infinity) return '+∞';
    if (v === -Infinity) return '−∞';
    if (!Number.isFinite(v)) return '—';
    const a = Math.abs(v);
    let s;
    if (a !== 0 && (a < 1e-3 || a >= 1e6)) {
      const [m, e] = v.toExponential((sig || 3) - 1).split('e');
      s = String(Number(m)) + ' × 10' + exposantTexte(Number(e));
    } else s = String(Number(v.toPrecision(sig || 4)));
    if (fr()) s = s.replace('.', ',');
    return s.replace(/^-/, '−');
  }
  // Graduation : juste assez de décimales pour le pas
  function fmtGrad(v, pas) {
    if (Math.abs(v) < pas / 1e6) v = 0;
    let d = 0;
    while (d < 8 && Math.abs(pas * 10 ** d - Math.round(pas * 10 ** d)) > 1e-9 * 10 ** d) d++;
    let s = v.toFixed(d);
    if (fr()) s = s.replace('.', ',');
    return s.replace(/^-/, '−');
  }
  // Paramètre (m, ε) : nombre de décimales fixe
  function fmtParam(v, d) {
    let s = Number(v).toFixed(d === undefined ? 2 : d);
    if (fr()) s = s.replace('.', '{,}');
    return s;
  }
  // Un nombre « propre » : sans zéros inutiles (0,5 ; 2 ; 1,5708)
  function fmtNet(v, sig) { return fmtCourt(+Number(v).toPrecision(sig || 5), sig || 5); }
  // ε : 0,1 ; 0,001 ; 2 · 10⁻⁵
  function fmtEps(e) { return fmtCourt(+e.toPrecision(2), 2); }

  // Un entier (BigInt) en LaTeX, par tranches de trois chiffres à partir de cinq chiffres
  function texEntier(nb) {
    const s = String(nb);
    if (s.length < 5) return s;
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, fr() ? '\\,' : '{,}');
  }
  // Un rationnel exact en LaTeX : -\frac{5}{128} ; null si les nombres sont trop longs pour être lus
  function texQ(q, sansSigne) {
    const neg = q.n < 0, num = neg ? -q.n : q.n;
    if (String(num).length > 13 || String(q.d).length > 13) return null;
    const corps = String(q.d) === '1' ? texEntier(num) : '\\frac{' + texEntier(num) + '}{' + texEntier(q.d) + '}';
    return (neg && !sansSigne ? '-' : '') + corps;
  }

  // ===========================================================================
  //  KaTeX : formules et textes
  // ===========================================================================
  const MACROS = { '\\eps': '\\varepsilon', '\\bR': '\\mathbb{R}', '\\bN': '\\mathbb{N}' };
  const memoTex = new Map();
  function katexHTML(tex, affichage) {
    const cle = (affichage ? 'D' : 'I') + tex;
    let h = memoTex.get(cle);
    if (h === undefined) {
      try {
        h = katex.renderToString(tex, { displayMode: !!affichage, throwOnError: false, strict: 'ignore', output: 'html', macros: Object.assign({}, MACROS) });
      } catch (_) { h = echapper(tex); }
      if (memoTex.size > 4000) memoTex.clear();
      memoTex.set(cle, h);
    }
    return h;
  }
  const K_ = (tex) => katexHTML(tex, false);
  // Typographie française hors des formules : espaces insécables avant : ; ? ! » et après «
  function typo(s) {
    if (!fr()) return s;
    return s.replace(/ ([:;?!»])/g, ' $1').replace(/« /g, '« ');
  }
  // Texte HTML contenant des formules entre $ … $
  function rendreTexte(str) {
    if (str == null) return '';
    const s = String(str);
    let out = '', i = 0;
    while (i < s.length) {
      const j = s.indexOf('$', i);
      if (j < 0) { out += typo(s.slice(i)); break; }
      out += typo(s.slice(i, j));
      const fin = s.indexOf('$', j + 1);
      if (fin < 0) { out += typo(s.slice(j)); break; }
      out += K_(s.slice(j + 1, fin));
      i = fin + 1;
    }
    return out;
  }
  function rendreMaths(racine) {
    racine.querySelectorAll('.m').forEach((e) => {
      const src = e.dataset.tex || e.textContent.replace(/^\s*\\\(|\\\)\s*$/g, '');
      e.dataset.tex = src;
      e.innerHTML = katexHTML(src, false);
    });
  }
  // Un message traduit, avec ses paramètres, rendu en HTML
  const M_ = (cle, params) => rendreTexte(t(cle, params));

  // ===========================================================================
  //  Le centre c et le paramètre m, en LaTeX
  // ===========================================================================
  // Le centre a-t-il été donné en décimales (« 0.55 » : saisi, ou glissé sur le graphe) ? Il
  // s'écrit alors en décimales, comme les nombres qui en découlent (R = 0,45 plutôt que 9/20).
  function centreDecimal() {
    return /^[+\-−]?\d*[.,]\d+$/.test(String(etat.cSrc || '').trim()) && !Number.isInteger(etat.c);
  }
  // v en décimales s'il s'écrit avec six décimales au plus (et si le centre est décimal), sinon null
  function decimalCourt(v) {
    if (!centreDecimal() || !Number.isFinite(v)) return null;
    const r = Math.round(v * 1e6) / 1e6;
    return Math.abs(r - v) <= 1e-12 * Math.max(1, Math.abs(v)) ? fmtNet(r, 9) : null;
  }
  // |c|, pour écrire (x − c) : décimales, fraction, ou null (centre irrationnel)
  function texAbsCentre() {
    const dc = decimalCourt(Math.abs(etat.c));
    if (dc) return dc;
    return etat.cQ ? texQ(etat.cQ, true) : null;
  }
  // Le centre : sa valeur exacte si elle est rationnelle, la formule tapée (π/2) sinon
  function texCentre() {
    const dc = decimalCourt(etat.c);
    if (dc) return dc;
    if (etat.cQ) { const s = texQ(etat.cQ); if (s) return s; }
    if (etat.cArbre && !/^[\s\d.,+\-]+$/.test(etat.cSrc)) return S.texFormule(etat.cArbre, { virgule: fr() });
    return fmtNet(etat.c, 5);
  }
  // (x − c)^k
  function texPuissance(k) {
    if (k === 0) return '';
    let base;
    if (etat.c === 0) base = 'x';
    else {
      const A = etat.cArbre ? S.sansPar(etat.cArbre) : null;
      if (etat.cQ || !A || /^[\s\d.,+\-]+$/.test(etat.cSrc)) {
        base = '(x ' + (etat.c < 0 ? '+ ' : '- ') + (texAbsCentre() || fmtNet(Math.abs(etat.c), 5)) + ')';
      } else if (A.t === 'neg') base = '\\left(x + ' + S.texFormule(A.a, { virgule: fr() }) + '\\right)';
      else base = '\\left(x - ' + S.texFormule(A, { virgule: fr() }) + '\\right)';
    }
    return k === 1 ? base : base + '^{' + k + '}';
  }
  // Un nombre du graphe (extrémité de l'intervalle de convergence, rayon…) : exact s'il est simple
  function texValeur(v, sig) {
    if (v === Infinity) return '+\\infty';
    if (v === -Infinity) return '-\\infty';
    const dc = decimalCourt(v);
    if (dc) return dc;
    if (Q) { const q = Q.deNombre(v, 64); if (q) { const s = texQ(q); if (s) return s; } }
    const r = texRacine(Math.abs(v));
    if (r) return (v < 0 ? '-' : '') + r;
    return fmtNet(v, sig || 4);
  }
  // √(p/q) pour un rationnel simple p/q qui n'est pas un carré : les rayons du type √(1 + c²)
  function texRacine(v) {
    if (!Q || !(v > 0) || !Number.isFinite(v)) return null;
    const q = Q.deNombre(+(v * v).toPrecision(13), 64);
    if (!q) return null;
    const p = Number(q.n), d = Number(q.d);
    if (!(p > 0) || Math.abs(Math.sqrt(p / d) - v) > 1e-12 * v) return null;
    const rp = Math.round(Math.sqrt(p)), rd = Math.round(Math.sqrt(d));
    if (rp * rp === p && rd * rd === d) return null;        // un rationnel : pas de racine à écrire
    if (d === 1) return '\\sqrt{' + p + '}';
    if (rd * rd === d) return '\\frac{\\sqrt{' + p + '}}{' + rd + '}';
    return '\\sqrt{\\frac{' + p + '}{' + d + '}}';
  }
  // Le nombre v s'écrit-il exactement (rationnel simple, racine d'un rationnel simple, ±∞) ?
  function valeurExacte(v) {
    if (!Number.isFinite(v)) return true;
    if (decimalCourt(v) || (Q && Q.deNombre(v, 64))) return true;
    return texRacine(Math.abs(v)) !== null;
  }
  // La valeur avec sa relation : « = 1 », « = \sqrt{2} \approx 1{,}414 » ou « \approx 0{,}5708 »
  function texEgal(v) {
    if (!Number.isFinite(v) || decimalCourt(v) || (Q && Q.deNombre(v, 64))) return '= ' + texValeur(v);
    const r = texRacine(Math.abs(v));
    if (r) return '= ' + (v < 0 ? '-' : '') + r + ' \\approx ' + fmtNet(v, 4);
    return '\\approx ' + fmtNet(v, 4);
  }
  // Une extrémité c ± R de l'intervalle de convergence : exacte si possible (« −1 »,
  // « 1 − \sqrt{2} »), sinon « c − R » (le rayon, lui, est donné avec ≈)
  function texBorne(signe) {
    const D = etat.D, c = etat.c, v = c + signe * D.R;
    if (!Number.isFinite(v) || decimalCourt(v) || (Q && Q.deNombre(v, 64))) return texValeur(v);
    if (valeurExacte(D.R) && (c === 0 || etat.cQ)) {
      const Rt = texValeur(D.R);
      if (c === 0) return (signe < 0 ? '-' : '') + Rt;
      const ctex = decimalCourt(c) || texQ(etat.cQ);
      if (ctex) return ctex + (signe < 0 ? ' - ' : ' + ') + Rt;
    }
    return signe < 0 ? 'c - R' : 'c + R';
  }

  // ===========================================================================
  //  La fonction courante
  //    cat : l'entrée du catalogue (ou null pour une fonction au choix) ;
  //    f(x) : sa valeur, pour le paramètre m courant ; avecM ; polynome (certain).
  // ===========================================================================
  function construireFonction(src) {
    const F = S.creerFonction(src);                         // lève ErreurFormule
    const cat = C.reconnaitre(F);
    const Fo = { src: F.src, F, cat, id: cat ? cat.id : null, avecM: F.avecM, tex: (o) => F.tex(o) };
    const brut = cat ? cat.f : F.f;
    Fo.f = (x) => brut(x, etat.m);
    Fo.param = cat && cat.param ? cat.param : (F.avecM ? { min: -3, max: 4, pas: 0.25, defaut: 0.5 } : null);
    return Fo;
  }

  // ===========================================================================
  //  Ce qui dépend du centre c (et de m) : coefficients, rayon de convergence…
  //    D.erreur : code si f n'a pas de développement en c ;
  //    D.a : coefficients flottants a_0 … a_K ; D.R, D.Rmode ('exact', 'estime', 'inconnu') ;
  //    D.polynome : degré si f est un polynôme (certain) ; D.comp : intervalle maximal
  //    contenant c où f a des dérivées de tous les ordres ; D.egale : la somme est-elle f ?
  //    D.ext : convergence aux extrémités { g, d } (true, false ou null : inconnu).
  // ===========================================================================
  function calculerCentre() {
    const Fo = etat.Fo, cat = Fo.cat, c = etat.c, m = etat.m;
    const D = { c, m, erreur: null, a: null, R: NaN, Rmode: 'inconnu', polynome: null, comp: { a: -Infinity, b: Infinity }, egale: null, ext: { g: null, d: null }, estim: null, K: K_COEF, nMax: N_MAX };
    try {
      let a = cat && cat.coefs ? cat.coefs(c, K_COEF, m) : null;
      if (!a) {
        a = S.coefficientsTaylor(Fo.F.arbre, c, K_COEF, Fo.avecM ? m : undefined);
        // Près d'une singularité apparente de la formule (sin(x)/x près de 0), les coefficients
        // d'ordre élevé ne sont que du bruit d'arrondi : on ne garde que ceux qui sont fiables.
        const kf = S.ordreFiable(Fo.F.arbre, c, a, Fo.avecM ? m : undefined);
        if (kf <= K_COEF) {
          for (let k = kf; k <= K_COEF; k++) a[k] = NaN;
          D.K = Math.max(0, kf - 1);
          D.nMax = Math.min(N_MAX, D.K);
        }
      }
      D.a = a;
    } catch (e) {
      if (!(e instanceof S.ErreurFormule)) throw e;
      D.erreur = e.code;
    }
    D.exacts = D.erreur ? null : calculerExacts(D);
    if (D.exacts) {
      // les valeurs exactes remplacent les valeurs flottantes : un coefficient nul vaut 0,
      // et non un résidu d'arrondi (a_3 ≈ −7 · 10⁻¹⁸ pour x/(e^x − 1))
      const N = D.exacts.length - 1;
      for (let k = 0; k <= N; k++) D.a[k] = Q.versNombre(D.exacts[k]);
      if (D.K < N) { D.K = N; D.nMax = Math.min(N_MAX, N); }
    }
    if (!D.erreur) {
      const surs = D.a.subarray(0, D.K + 1);                // les coefficients fiables
      const deg = S.degrePolynome(surs);
      if (S.estPolynome(Fo.F.arbre, m)) D.polynome = Math.max(0, deg);     // un polynôme, à coup sûr
      if (cat) {
        D.R = cat.rayon(c, m); D.Rmode = 'exact';
        D.comp = cat.composante(c, m);
        D.egale = !!cat.egale(c, m);
        D.ext = D.R === Infinity ? { g: null, d: null } : cat.extremites(c, m);
      } else if (D.polynome !== null) {
        D.R = Infinity; D.Rmode = 'exact'; D.egale = true;
      } else {
        const est = S.estimerRayon(surs);
        D.estim = est;
        const sur = D.K === K_COEF || est.fiable;           // peu de coefficients : estimation peu sûre
        if (est.infini && sur) { D.R = Infinity; D.Rmode = 'estime'; }
        else if (Number.isFinite(est.R) && est.R > 0 && sur) { D.R = est.R; D.Rmode = 'estime'; }
        D.ecart = ecartNumerique(D);
      }
    }
    etat.D = D;
    cacheRestes = null; cacheTable = null; cacheGrille = null;
    return D;
  }
  // Fonction au choix : P_K s'approche-t-il de f sur l'intervalle de convergence estimé ?
  //   → le plus grand écart relatif aux points calculés (NaN si aucun point)
  function ecartNumerique(D) {
    const Fo = etat.Fo, c = D.c;
    const demi = D.R === Infinity ? 2 : Number.isFinite(D.R) ? 0.7 * D.R : NaN;
    if (!(demi > 0)) return NaN;
    let pire = NaN;
    for (let i = -8; i <= 8; i++) {
      if (i === 0) continue;
      const x = c + demi * i / 8, f = Fo.f(x);
      if (!Number.isFinite(f)) continue;
      const e = Math.abs(S.valeurPolynome(D.a, D.K, x - c) - f) / (1 + Math.abs(f));
      if (!(e <= pire)) pire = e;
    }
    return pire;
  }

  // Les coefficients exacts a_0 … a_{N_MAX + 1} (rationnels), ou null : centre rationnel et
  // fonction dont le développement n'a que des coefficients rationnels.
  function calculerExacts(D) {
    const Fo = etat.Fo, cat = Fo.cat;
    if (!S.exactDisponible || !etat.cQ) return null;
    const N = N_MAX + 1;
    let ex = null;
    if (cat && cat.coefs && D.c === 0 && D.a.every((v) => v === 0)) ex = Array.from({ length: N + 1 }, () => Q.entier(0));   // la fonction plate
    else if (cat && cat.coefExact && D.c === 0) ex = Array.from({ length: N + 1 }, (_, k) => cat.coefExact(k, Q));
    else {
      const mQ = Fo.avecM ? Q.deNombre(D.m, 1000) : null;
      if (!Fo.avecM || mQ) ex = S.coefficientsExacts(Fo.F.arbre, etat.cQ, N, mQ, 300000);
    }
    if (!ex) return null;
    // garde-fou : les valeurs exactes doivent coïncider avec les valeurs flottantes (à l'arrondi
    // près, mesuré par rapport aux coefficients voisins : un coefficient nul est calculé en
    // virgule flottante comme un résidu minuscule, pas comme 0)
    for (let k = 0; k <= N; k++) {
      const v = Q.versNombre(ex[k]), u = D.a[k];
      if (!Number.isFinite(u)) continue;
      const voisins = Math.max(k > 0 && Number.isFinite(D.a[k - 1]) ? Math.abs(D.a[k - 1]) : 0, k < N && Number.isFinite(D.a[k + 1]) ? Math.abs(D.a[k + 1]) : 0);
      if (Math.abs(v - u) > 1e-8 * (Math.abs(v) + Math.abs(u)) + 1e-6 * voisins + 1e-300) return null;
    }
    return ex;
  }
  function exactsCourants() {
    const D = etat.D;
    return D && !D.erreur ? D.exacts : null;
  }
  // Les coefficients exacts à afficher : aucun si le centre est donné en décimales (on écrit
  // alors 2,222 + 4,938 (x − 0,55), et non 20/9 + 400/81 (x − 0,55))
  function exactsAffiches() { return centreDecimal() ? null : exactsCourants(); }

  // ---------------------------------------------------------------- le point x_0 et les restes
  // Où est x_0 par rapport à l'intervalle de convergence ?
  //   'centre', 'dedans', 'dehors', 'bordG', 'bordD' (extrémité exacte), 'bord' (près du bord estimé)
  function positionX0() {
    const D = etat.D, h = etat.x0 - etat.c, R = D.R;
    if (h === 0) return 'centre';
    if (R === Infinity) return 'dedans';
    if (!Number.isFinite(R)) return 'inconnu';
    const a = Math.abs(h);
    if (D.Rmode === 'exact') {
      if (Math.abs(a - R) <= 1e-9 * Math.max(1, R)) return h < 0 ? 'bordG' : 'bordD';
      return a < R ? 'dedans' : 'dehors';
    }
    return a < 0.9 * R ? 'dedans' : a > 1.1 * R ? 'dehors' : 'bord';
  }
  // P_k(x_0) pour k ≤ K, f(x_0), et les restes R_k(x_0) = f(x_0) − P_k(x_0)
  let cacheRestes = null;
  function restesX0() {
    const D = etat.D, x0 = etat.x0;
    if (cacheRestes && cacheRestes.x0 === x0) return cacheRestes;
    const K = K_COEF, P = new Float64Array(K + 1).fill(NaN), Rk = new Float64Array(K + 1).fill(NaN);
    const h = x0 - etat.c;
    // en x_0 = c : f(c) = a_0 exactement (le reste est nul, sans erreur d'arrondi)
    const f = h === 0 && Number.isFinite(D.a[0]) ? D.a[0] : etat.Fo.f(x0);
    let s = 0, p = 1;
    for (let k = 0; k <= D.K; k++) { s += D.a[k] * p; p *= h; P[k] = s; Rk[k] = f - s; }
    cacheRestes = { x0, f, P, R: Rk };
    return cacheRestes;
  }
  // Le rang N(ε) : |R_k(x_0)| < ε pour tout N ≤ k ≤ K  → { N } ou { aucun: true }
  function rang(eps) {
    const T = restesX0(), K = etat.D.K;
    if (!Number.isFinite(T.f)) return { aucun: true };
    let N = null;
    for (let k = K; k >= 0; k--) {
      if (Math.abs(T.R[k]) < eps) N = k; else break;
    }
    return N === null ? { aucun: true } : { N };
  }

  // ---------------------------------------------------------------- la majoration de Lagrange
  // sup |f^(k)(ξ)| / k! pour ξ entre c et x. Catalogue : formule ; sinon : estimation sur une
  // grille de points où l'on développe f (les coefficients d'ordre k en chaque point).
  let cacheTable = null;
  function tableDerivees() {
    const v = etat.vue, G = etat.grossier ? 48 : 160;
    const lo = Math.min(v.xmin, etat.c, etat.x0), hi = Math.max(v.xmax, etat.c, etat.x0);
    const cle = [lo, hi, G, etat.Fo.src, etat.m].join('|');
    if (cacheTable && cacheTable.cle === cle) return cacheTable;
    const xs = new Float64Array(G + 1);
    for (let i = 0; i <= G; i++) xs[i] = lo + (hi - lo) * i / G;
    const jets = S.developpementsSurGrille(etat.Fo.F.arbre, xs, N_MAX + 1, etat.Fo.avecM ? etat.m : undefined);
    const cat = etat.Fo.cat;
    if (cat && cat.supNegligeable) for (let i = 0; i <= G; i++) if (cat.supNegligeable(xs[i])) jets[i] = new Float64Array(N_MAX + 2);
    cacheTable = { cle, xs, jets, lo, hi, G, env: new Map() };
    return cacheTable;
  }
  // Pour un ordre k : E[i] = sup des |coefficient d'ordre k| entre c et le point i de la grille
  // (une maille de plus de chaque côté ; +∞ dès qu'un point n'a pas de développement)
  function enveloppeTable(k) {
    const T = tableDerivees();
    const cle = k + '|' + etat.c;
    let E = T.env.get(cle);
    if (E) return E;
    const G = T.G, pas = (T.hi - T.lo) / G;
    const ic = clamp((etat.c - T.lo) / pas, 0, G);
    const i0 = Math.floor(ic), i1 = Math.min(G, Math.ceil(ic));
    const val = (i) => (T.jets[i] && Number.isFinite(T.jets[i][k]) ? Math.abs(T.jets[i][k]) : Infinity);
    E = new Float64Array(G + 1);
    const base = Math.max(Math.abs(etat.D.a[k] || 0), val(i0), val(i1));
    let cur = base;                                         // à droite de c
    for (let i = i1; i <= G; i++) { cur = Math.max(cur, val(i)); E[i] = Math.max(cur, i < G ? val(i + 1) : 0); }
    cur = base;                                             // à gauche de c
    for (let i = i0; i >= 0; i--) {
      cur = Math.max(cur, val(i));
      const e = Math.max(cur, i > 0 ? val(i - 1) : 0);
      E[i] = i === i1 ? Math.max(E[i], e) : e;
    }
    T.env.set(cle, E);
    if (T.env.size > 40) T.env.delete(T.env.keys().next().value);
    return E;
  }
  // { v, estime } : la borne B_n(x) ≥ |R_n(x)| donnée par le théorème de Taylor (v = +∞ : il ne s'applique pas)
  function borneLagrange(n, x) {
    const D = etat.D, cat = etat.Fo.cat, c = etat.c, k = n + 1;
    if (x === c) return { v: 0, estime: false };
    if (!(x > D.comp.a && x < D.comp.b)) return { v: Infinity, estime: false };
    if (D.polynome !== null && k > D.polynome) return { v: 0, estime: false };
    let s, estime = false;
    if (cat && cat.supCoef) s = cat.supCoef(k, c, x, etat.m);
    else {
      const T = tableDerivees(), E = enveloppeTable(k);
      const u = clamp((x - T.lo) / (T.hi - T.lo) * T.G, 0, T.G);
      s = Math.max(E[Math.floor(u)], E[Math.min(T.G, Math.ceil(u))]);
      estime = true;
    }
    return { v: s * Math.pow(Math.abs(x - c), k), estime, sup: s };
  }
  // La même, sur toute la grille du graphe (Float64Array ; +∞ là où le théorème ne s'applique pas)
  function bornesSurGrille(n, xs) {
    const res = new Float64Array(xs.length);
    for (let i = 0; i < xs.length; i++) res[i] = borneLagrange(n, xs[i]).v;
    return res;
  }

  // Les majorations de Lagrange en x_0 décroissent-elles lorsque n augmente ? On compare deux
  // ordres élevés : true si elles stagnent ou croissent (1/(1 − x) en x_0 = 1/2 : la majoration
  // vaut 2 pour tout n), false si elles décroissent, null si on ne sait pas.
  function borneStagne() {
    const D = etat.D, k2 = Math.min(D.K - 1, N_MAX), k1 = k2 - 10;   // la table numérique s'arrête à l'ordre N_MAX + 1
    if (D.erreur || k1 < 8 || etat.x0 === etat.c) return null;
    const b1 = borneLagrange(k1, etat.x0).v, b2 = borneLagrange(k2, etat.x0).v;
    if (!Number.isFinite(b1)) return null;
    if (b1 === 0) return false;
    return !(b2 < 0.999 * b1);
  }

  // ---------------------------------------------------------------- les coefficients nuls
  // a_k est-il nul ? La valeur exacte tranche lorsqu'elle est connue. Sinon, a_k est nul s'il
  // vaut 0 ou s'il est négligeable devant ses voisins (le résidu d'arrondi d'un coefficient
  // nul : cos en c = π/2). La comparaison est locale : pour e^x, a_20 = 1/20! est minuscule
  // devant a_0, mais pas devant a_19 ni a_21 ; ce n'est pas un coefficient nul.
  function coefNul(k) {
    const D = etat.D, a = D.a;
    if (D.exacts && k < D.exacts.length) return Q.nul(D.exacts[k]);
    const v = Math.abs(a[k]);
    if (!(v > 0)) return true;                              // 0, ou inconnu (au-delà des coefficients fiables)
    const g = k > 0 && Number.isFinite(a[k - 1]) ? Math.abs(a[k - 1]) : 0;
    const d = k < D.K && Number.isFinite(a[k + 1]) ? Math.abs(a[k + 1]) : 0;
    return v <= 1e-12 * Math.max(g, d);
  }

  // ---------------------------------------------------------------- les polynômes précédents
  // Les degrés des polynômes précédents distincts (P_k ≠ P_{k+1}, soit a_{k+1} ≠ 0), du plus récent au plus ancien
  function degresPrecedents(n) {
    const res = [];
    for (let k = degreEffectif(n) - 1; k >= 0 && res.length < 3; k--) {
      if (k === 0 || !coefNul(k)) res.push(k);
    }
    return res;
  }
  // Le degré « effectif » de P_n : le plus grand k ≤ n avec a_k ≠ 0 (P_n = P_k si a_n = 0)
  function degreEffectif(n) {
    let d = Math.min(n, etat.D.K);
    while (d > 0 && coefNul(d)) d--;
    return d;
  }

  // ===========================================================================
  //  Le polynôme de Taylor en LaTeX
  // ===========================================================================
  const FACT_BIG = (() => { if (!Q) return []; const T = [Q.entier(1)]; for (let k = 1; k <= 25; k++) T.push(Q.mul(T[k - 1], Q.entier(k))); return T; })();
  // Écrit-on x^k/k! ? Seulement si c'est la forme de tous les coefficients (e^x, sin x, cos x) :
  // pour log(1 + x), on veut x − x²/2 + x³/3, et non x − x²/2! + x³/3.
  function styleFactoriel(ex) {
    const D = etat.D;
    if (D.styleFact !== undefined) return D.styleFact;
    let nb = 0, bon = true;
    for (let k = 2; k <= 12 && k < ex.length && bon; k++) {
      if (Q.nul(ex[k])) continue;
      const abs = ex[k].n < 0 ? Q.neg(ex[k]) : ex[k];
      if (Q.egal(abs, Q.div(Q.entier(1), FACT_BIG[k]))) nb++; else bon = false;
    }
    D.styleFact = bon && nb >= 2;
    return D.styleFact;
  }
  // Un terme a_k (x − c)^k : { neg, corps } ou null si a_k = 0
  function texTermeExact(q, k, fact) {
    if (Q.nul(q)) return null;
    const neg = q.n < 0, abs = neg ? Q.neg(q) : q, V = texPuissance(k);
    const un = String(abs.n) === '1', entier = String(abs.d) === '1';
    let corps;
    if (k === 0) corps = texQ(abs);
    else if (un && entier) corps = V;
    else if (entier) corps = texEntier(abs.n) + ' \\, ' + V;
    else if (fact && un && k >= 2 && k <= 25 && Q.egal(abs, Q.div(Q.entier(1), FACT_BIG[k]))) corps = '\\frac{' + V + '}{' + k + '!}';
    else {
      const num = texEntier(abs.n), den = texEntier(abs.d);
      if (String(abs.n).length > 13 || String(abs.d).length > 13) return { neg, corps: fmtCourt(Math.abs(Q.versNombre(q)), 4) + ' \\, ' + V, approx: true };
      corps = un ? '\\frac{' + V + '}{' + den + '}' : '\\frac{' + num + '}{' + den + '} \\, ' + V;
    }
    return { neg, corps };
  }
  function texTermeFlottant(a, k) {
    if (coefNul(k)) return null;
    const V = texPuissance(k), abs = Math.abs(a);
    let corps;
    if (k === 0) corps = fmtCourt(abs, 4);
    else if (Math.abs(abs - 1) < 1e-12) corps = V;
    else corps = fmtCourt(abs, 4) + ' \\, ' + V;
    return { neg: a < 0, corps };
  }
  // P_n(x) = … (au plus `max` termes non nuls : les premiers, des points de suspension, le dernier)
  // insecable : chaque terme est un groupe { … }, pour que KaTeX ne passe à la ligne qu'entre deux
  // termes (et pas au milieu de « (x − 0,55) »)
  function texPolynome(n, max, insecable) {
    const D = etat.D, ex = exactsAffiches(), termes = [];
    const fact = ex ? styleFactoriel(ex) : false;
    for (let k = 0; k <= n; k++) {
      const T = ex ? texTermeExact(ex[k], k, fact) : texTermeFlottant(D.a[k], k);
      if (T) termes.push(T);
    }
    if (!termes.length) return '0';
    const lim = max || 7;
    let choisis = termes, coupe = -1;
    if (termes.length > lim) { choisis = termes.slice(0, lim - 2).concat([termes[termes.length - 1]]); coupe = lim - 2; }
    let s = '';
    choisis.forEach((T, i) => {
      if (i === coupe) s += ' + \\cdots';
      const corps = insecable ? '{' + T.corps + '}' : T.corps;
      s += i === 0 ? (T.neg ? '-' : '') + corps : (T.neg ? ' - ' : ' + ') + corps;
    });
    return s;
  }
  // Un coefficient : « \frac{1}{6} » (exact) ou « \approx 0,1667 »
  function texCoef(k) {
    const ex = exactsAffiches();
    if (ex && k < ex.length) { const s = texQ(ex[k]); if (s) return { tex: s, exact: true }; }
    return { tex: coefNul(k) ? '0' : fmtCourt(etat.D.a[k], 5), exact: false };
  }
  // f^(k)(c) = k! a_k
  function texDerivee(k) {
    const ex = exactsAffiches();
    if (ex && k < ex.length && k <= 25) { const s = texQ(Q.mul(ex[k], FACT_BIG[k])); if (s) return { tex: s, exact: true }; }
    let f = etat.D.a[k];
    for (let i = 2; i <= k; i++) f *= i;
    return { tex: fmtCourt(f, 5), exact: false };
  }

  // ===========================================================================
  //  La vue du graphe du haut (x et y) et celle du graphe du bas (les indices)
  // ===========================================================================
  // Étendue robuste : sans les valeurs extrêmes d'une courbe qui explose
  function etendue(tableaux, inclure) {
    const vals = [];
    for (const T of tableaux) for (let i = 0; i < T.length; i++) if (Number.isFinite(T[i])) vals.push(T[i]);
    if (inclure) for (const v of inclure) if (Number.isFinite(v)) vals.push(v);
    if (!vals.length) return { lo: -1, hi: 1 };
    vals.sort((p, q) => p - q);
    const q = (u) => vals[Math.min(vals.length - 1, Math.max(0, Math.round(u * (vals.length - 1))))];
    let lo = vals[0], hi = vals[vals.length - 1];
    const qlo = q(0.03), qhi = q(0.97), coeur = Math.max(qhi - qlo, 1e-12);
    if (hi - lo > 4 * coeur) { lo = Math.max(lo, qlo - 0.6 * coeur); hi = Math.min(hi, qhi + 0.6 * coeur); }
    if (inclure) for (const v of inclure) if (Number.isFinite(v)) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
    if (hi - lo < 1e-9) { const d = Math.max(1e-3, Math.abs(hi) * 0.5); lo -= d; hi += d; }
    return { lo, hi };
  }
  function grilleSimple(xmin, xmax, N) {
    const xs = new Float64Array(N + 1);
    for (let i = 0; i <= N; i++) xs[i] = xmin + (xmax - xmin) * i / N;
    return xs;
  }
  // Fenêtre de départ : celle du catalogue (déplacée si le centre en sort) ; calculée pour une fonction au choix
  function vueDefaut() {
    const Fo = etat.Fo, D = etat.D, c = etat.c, cat = Fo.cat;
    let x0, x1, fenetreCat = false;
    if (cat && cat.fenetre) {
      x0 = cat.fenetre.xmin; x1 = cat.fenetre.xmax; fenetreCat = true;
      const larg = x1 - x0;
      if (c < x0 + 0.12 * larg || c > x1 - 0.12 * larg) { x0 = c - larg / 2; x1 = c + larg / 2; fenetreCat = false; }
    } else {
      const demi = D && Number.isFinite(D.R) ? clamp(2.3 * D.R, 0.6, 60) : 4.2;
      x0 = c - demi; x1 = c + demi;
    }
    if (etat.mode === 'reste') return { xmin: x0, xmax: x1, ymin: -3 * etat.eps, ymax: 3 * etat.eps };
    if (fenetreCat) return { xmin: x0, xmax: x1, ymin: cat.fenetre.ymin, ymax: cat.fenetre.ymax };
    const xs = grilleSimple(x0, x1, 240);
    const F = Array.from(xs, (x) => Fo.f(x));
    const { lo, hi } = etendue([F], D && D.a ? [D.a[0]] : null);
    const dy = hi - lo;
    return { xmin: x0, xmax: x1, ymin: lo - 0.3 * dy, ymax: hi + 0.34 * dy };
  }
  function recadrer(immediat) {
    etat.vueNAuto = true;
    ajusterVueN();
    allerVers(vueDefaut(), immediat);
  }
  function allerVers(v, immediat) {
    const cible = { xmin: v.xmin, xmax: v.xmax, ymin: v.ymin, ymax: v.ymax };
    if (!(cible.xmax - cible.xmin > 1e-9) || !(cible.ymax - cible.ymin > 1e-12)) return;
    if (immediat || REDUIT || MODE_TEST) { etat.vue = cible; etat.anim = null; dessiner(); majCurseurX0(); return; }
    etat.anim = { de: Object.assign({}, etat.vue), vers: cible, debut: performance.now() };
    requestAnimationFrame(animerVue);
  }
  function animerVue(maintenant) {
    const A = etat.anim;
    if (!A) return;
    const u = clamp((maintenant - A.debut) / 300, 0, 1);
    const e = 1 - Math.pow(1 - u, 3);
    const mel = (k) => A.de[k] + (A.vers[k] - A.de[k]) * e;
    etat.vue = { xmin: mel('xmin'), xmax: mel('xmax'), ymin: mel('ymin'), ymax: mel('ymax') };
    etat.grossier = u < 1;
    dessiner();
    if (u < 1) requestAnimationFrame(animerVue); else { etat.anim = null; majCurseurX0(); }
  }
  // Zoom autour du point (cx, cy) ; fx, fy : facteurs sur chaque axe
  function zoomer(fx, fy, cx, cy) {
    const v = etat.anim ? etat.anim.vers : etat.vue;
    if (cx === undefined) cx = (v.xmin + v.xmax) / 2;
    if (cy === undefined) cy = (v.ymin + v.ymax) / 2;
    const larg = (v.xmax - v.xmin) * fx, haut = (v.ymax - v.ymin) * fy;
    if (larg < 1e-7 || larg > 1e7 || haut < 1e-12 || haut > 1e12) return;
    allerVers({ xmin: cx - (cx - v.xmin) * fx, xmax: cx + (v.xmax - cx) * fx, ymin: cy - (cy - v.ymin) * fy, ymax: cy + (v.ymax - cy) * fy }, false);
    marquerGeste();
  }
  // Graphe du bas : les indices visibles
  function vueNDefaut() {
    const n = etat.n;
    return { a: -0.6, b: Math.min(K_COEF + 0.6, Math.max(19.4, n + 0.15 * n + 3.4)) };
  }
  function ajusterVueN() {
    if (etat.vueNAuto) { etat.vueN = vueNDefaut(); return; }
    const v = etat.vueN;                                     // la ligne n doit rester visible
    if (etat.n > v.b - 0.5) etat.vueN = { a: v.a, b: Math.min(K_COEF + 0.6, etat.n + 2.4) };
    if (etat.n < v.a + 0.5) etat.vueN = { a: etat.n - 0.6, b: v.b };
  }
  function zoomerN(facteur, centre) {
    const v = etat.vueN;
    const c = centre === undefined ? (v.a + v.b) / 2 : centre;
    let a = Math.max(-0.6, c - (c - v.a) * facteur), b = Math.min(K_COEF + 0.6, c + (v.b - c) * facteur);
    if (b - a < 4) { b = Math.min(K_COEF + 0.6, a + 4); a = Math.max(-0.6, b - 4); }
    etat.vueN = { a, b };
    etat.vueNAuto = false;
    dessinerSuite();
  }

  // ===========================================================================
  //  Dessin : outils
  // ===========================================================================
  function svg(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function etiquette(couche, x, y, html, classe) {
    const d = document.createElement('div');
    d.className = 'etiq ' + (classe || '');
    d.style.left = Math.round(x) + 'px';
    d.style.top = Math.round(y) + 'px';
    d.innerHTML = html;
    couche.appendChild(d);
    return d;
  }
  // Une graduation verticale : notation scientifique pour toutes les graduations d'un axe dès
  // que le pas est très petit ou les valeurs très grandes (et « 0 » pour zéro, pas « 0,00000 »).
  function texteGraduation(y, pas, maxAbs) {
    if (!(pas < 1e-3 || maxAbs >= 1e5)) return fmtGrad(y, pas);
    return Math.abs(y) < pas / 1e6 ? '0' : fmtTexte(y, 3);
  }
  function geoCourbes() {
    const T = etat.tailles.courbes, v = etat.vue;
    const x0 = MARGE.g, x1 = T.W - MARGE.d, y0 = T.H - MARGE.b, y1 = MARGE.h;
    const ex = (x1 - x0) / (v.xmax - v.xmin), ey = (y0 - y1) / (v.ymax - v.ymin);
    return {
      W: T.W, H: T.H, x0, x1, y0, y1, ex, ey,
      X: (x) => x0 + (x - v.xmin) * ex, Y: (y) => y0 - (y - v.ymin) * ey,
      xDe: (px) => v.xmin + (px - x0) / ex, yDe: (py) => v.ymin + (y0 - py) / ey,
    };
  }
  function geoSuite() {
    const T = etat.tailles.suite, v = etat.vueN;
    const x0 = MARGE.g, x1 = T.W - MARGE.d, y0 = T.H - MARGE.b, y1 = MARGE.h;
    const w = (x1 - x0) / (v.b - v.a);
    return { W: T.W, H: T.H, x0, x1, y0, y1, w, X: (k) => x0 + (k - v.a) * w, kDe: (px) => v.a + (px - x0) / w };
  }

  // La grille des abscisses : points réguliers, plus les points particuliers (c, x_0, les
  // extrémités de l'intervalle de convergence, les bords du domaine).
  //   coupe[i] = 1 : les courbes sont interrompues entre x_i et x_{i+1} (bord du domaine)
  let cacheGrille = null;
  function grilleX(g) {
    const v = etat.vue, D = etat.D;
    const N = clamp(Math.round(g.x1 - g.x0), 240, 1400);
    const cle = [v.xmin, v.xmax, N, etat.Fo.src, etat.c, etat.m, etat.x0].join('|');
    if (cacheGrille && cacheGrille.cle === cle) return cacheGrille;
    const larg = v.xmax - v.xmin, d = 2e-7 * larg;
    const pts = [];
    for (let i = 0; i <= N; i++) pts.push(v.xmin + larg * i / N);
    const dedans = (p) => Number.isFinite(p) && p > v.xmin && p < v.xmax;
    const bords = [D.comp.a, D.comp.b].filter(dedans);
    for (const p of bords) pts.push(p - d, p, p + d);
    for (const p of [etat.c, etat.x0, etat.c - D.R, etat.c + D.R]) if (dedans(p)) pts.push(p);
    pts.sort((p, q) => p - q);
    const xs = [];
    for (const p of pts) if (!xs.length || p - xs[xs.length - 1] > 1e-12 * Math.max(1, Math.abs(p))) xs.push(p);
    const X = Float64Array.from(xs), n = X.length;
    const coupe = new Uint8Array(n);
    for (const p of bords) {
      let lo = 0, hi = n - 1;
      while (lo < hi) { const mi = (lo + hi) >> 1; if (X[mi] < p) lo = mi + 1; else hi = mi; }
      if (lo > 0) coupe[lo - 1] = 1;
      coupe[lo] = 1;
    }
    cacheGrille = { cle, xs: X, coupe, F: null };
    return cacheGrille;
  }
  // La fonction f sur la grille. En c, une singularité apparente (sin(x)/x en 0) est comblée par a_0.
  function valeursF(G) {
    if (G.F) return G.F;
    const n = G.xs.length, F = new Float64Array(n), D = etat.D, f = etat.Fo.f;
    const bouche = D && !D.erreur && !Number.isFinite(f(etat.c));
    const rayon = bouche ? 1e-3 * Math.min(1, Number.isFinite(D.R) ? D.R : 1) : 0;
    for (let i = 0; i < n; i++) {
      const x = G.xs[i];
      if (bouche && Math.abs(x - etat.c) <= rayon) F[i] = S.valeurPolynome(D.a, 12, x - etat.c);
      else F[i] = f(x);
      if (!Number.isFinite(F[i])) F[i] = NaN;
    }
    G.F = F;
    return F;
  }
  // f(x) en un point (même convention que valeursF)
  function valeurF(x) {
    const D = etat.D, f = etat.Fo.f;
    let v = f(x);
    if (!Number.isFinite(v) && D && !D.erreur && x === etat.c) v = D.a[0];
    return Number.isFinite(v) ? v : NaN;
  }

  // Le chemin SVG d'une courbe (interrompue aux valeurs non finies et aux coupures)
  function chemin(G, ys, g, coupe) {
    const xs = G.xs, haut = g.y1 - 2500, bas = g.y0 + 2500;
    let d = '', ouvert = false, yPrec = 0;
    for (let i = 0; i < xs.length; i++) {
      const y = ys[i];
      if (!Number.isFinite(y)) { ouvert = false; continue; }
      const py = clamp(g.Y(y), haut, bas);
      // une asymptote : deux points consécutifs hors du cadre, de part et d'autre
      if (ouvert && ((yPrec < g.y1 - 40 && py > g.y0 + 40) || (yPrec > g.y0 + 40 && py < g.y1 - 40))) ouvert = false;
      d += (ouvert ? 'L' : 'M') + g.X(xs[i]).toFixed(1) + ' ' + py.toFixed(1);
      ouvert = !(coupe && coupe[i]);
      yPrec = py;
    }
    return d;
  }
  // L'aire entre deux courbes (animation « additionner les termes »)
  function cheminEntre(G, y1s, y2s, g) {
    const xs = G.xs, lim = (y) => clamp(g.Y(y), g.y1 - 400, g.y0 + 400);
    let d = '', i = 0;
    const n = xs.length, ok = (j) => Number.isFinite(y1s[j]) && Number.isFinite(y2s[j]);
    while (i < n) {
      if (!ok(i)) { i++; continue; }
      let j = i;
      while (j + 1 < n && ok(j + 1)) j++;
      if (j > i) {
        for (let k = i; k <= j; k++) d += (k === i ? 'M' : 'L') + g.X(xs[k]).toFixed(1) + ' ' + lim(y1s[k]).toFixed(1);
        for (let k = j; k >= i; k--) d += 'L' + g.X(xs[k]).toFixed(1) + ' ' + lim(y2s[k]).toFixed(1);
        d += 'Z';
      }
      i = j + 1;
    }
    return d;
  }
  // L'enveloppe de Lagrange ±B(x) : { aire, haut, bas } (chemins SVG), là où B est fini
  function cheminsEnveloppe(G, B, g) {
    const xs = G.xs, lim = (y) => clamp(g.Y(y), g.y1 - 60, g.y0 + 60);
    let aire = '', haut = '', bas = '', i = 0;
    const n = xs.length;
    while (i < n) {
      if (!Number.isFinite(B[i])) { i++; continue; }
      let j = i;
      while (j + 1 < n && Number.isFinite(B[j + 1])) j++;
      if (j > i) {
        let h = '', b = '';
        for (let k = i; k <= j; k++) h += (k === i ? 'M' : 'L') + g.X(xs[k]).toFixed(1) + ' ' + lim(B[k]).toFixed(1);
        for (let k = j; k >= i; k--) b += 'L' + g.X(xs[k]).toFixed(1) + ' ' + lim(-B[k]).toFixed(1);
        aire += h + b + 'Z';
        haut += h;
        bas += 'M' + b.slice(1);
      }
      i = j + 1;
    }
    return { aire, haut, bas };
  }
  // Les morceaux de la courbe du reste où |R_n(x)| ≥ ε
  function cheminHors(G, ys, seuil, g) {
    const xs = G.xs;
    let d = '', ouvert = false;
    for (let i = 0; i < xs.length; i++) {
      if (!(Number.isFinite(ys[i]) && Math.abs(ys[i]) >= seuil)) { ouvert = false; continue; }
      const py = clamp(g.Y(ys[i]), g.y1 - 2500, g.y0 + 2500);
      d += (ouvert ? 'L' : 'M') + g.X(xs[i]).toFixed(1) + ' ' + py.toFixed(1);
      ouvert = true;
    }
    return d;
  }

  // Graduations en multiples de π (sinus, cosinus)
  function gradPi(xmin, xmax, cible) {
    const larg = xmax - xmin;
    let den = 4;
    for (const d of [4, 2, 1]) if (larg / (Math.PI / d) <= cible) { den = d; break; } else den = 0;
    if (!den) return null;
    const pas = Math.PI / den, res = [];
    for (let k = Math.ceil(xmin / pas - 1e-9); k * pas <= xmax + 1e-9; k++) {
      let num = k, dd = den;
      while (dd > 1 && num % 2 === 0) { num /= 2; dd /= 2; }
      const txt = num === 0 ? '0' : (num === 1 ? '' : num === -1 ? '−' : String(num).replace('-', '−')) + 'π' + (dd > 1 ? '/' + dd : '');
      res.push({ x: k * pas, txt });
    }
    return res;
  }

  // Le repère : grille, axes, graduations
  function dessinerRepere(g, gr, couche) {
    const v = etat.vue;
    const cibleX = Math.max(3, (g.x1 - g.x0) / 86);
    let gx = null;
    if (etat.Fo.cat && etat.Fo.cat.pi) gx = gradPi(v.xmin, v.xmax, cibleX + 3);
    if (!gx) {
      const pas = S.pasJoli(v.xmax - v.xmin, cibleX);
      gx = [];
      for (let k = Math.ceil(v.xmin / pas - 1e-9); k * pas <= v.xmax + 1e-9 * pas; k++) gx.push({ x: k * pas, txt: fmtGrad(k * pas, pas) });
    }
    for (const q of gx) {
      const X = g.X(q.x);
      if (X < g.x0 - 0.5 || X > g.x1 + 0.5) continue;
      svg('line', { x1: X, x2: X, y1: g.y1, y2: g.y0, class: 'grille' }, gr);
      svg('line', { x1: X, x2: X, y1: g.y0, y2: g.y0 + 4, class: 'axe' }, gr);
      if (X < g.x1 - 14) etiquette(couche, X, g.y0 + 5, q.txt, 'axe axe-x');
    }
    etiquette(couche, g.x1 - 2, g.y0 + 5, '<i>x</i>', 'axe axe-x');
    const pasY = S.pasJoli(v.ymax - v.ymin, Math.max(2, (g.y0 - g.y1) / 44));
    for (let k = Math.ceil(v.ymin / pasY - 1e-9); k * pasY <= v.ymax + 1e-9 * pasY; k++) {
      const y = k * pasY, Y = g.Y(y);
      if (Y > g.y0 + 0.5 || Y < g.y1 - 0.5) continue;
      svg('line', { x1: g.x0, x2: g.x1, y1: Y, y2: Y, class: 'grille' }, gr);
      etiquette(couche, g.x0 - 6, Y, texteGraduation(y, pasY, Math.max(Math.abs(v.ymin), Math.abs(v.ymax))), 'axe axe-y');
    }
    if (v.ymin < 0 && v.ymax > 0) svg('line', { x1: g.x0, x2: g.x1, y1: g.Y(0), y2: g.Y(0), class: 'axe-zero' }, gr);
    if (v.xmin < 0 && v.xmax > 0) svg('line', { x1: g.X(0), x2: g.X(0), y1: g.y1, y2: g.y0, class: 'axe-zero' }, gr);
    svg('line', { x1: g.x0, x2: g.x0, y1: g.y1, y2: g.y0, class: 'axe' }, gr);
    svg('line', { x1: g.x0, x2: g.x1, y1: g.y0, y2: g.y0, class: 'axe' }, gr);
  }
  // Une extrémité d'intervalle sur l'axe : « [ » si elle est comprise, « ( » sinon
  function crochet(gr, X, y, cote, ferme) {
    const s = cote === 'g' ? 1 : -1;
    // de y − 10 à y + 4 : le crochet déborde peu sous l'axe, pour ne pas couvrir les graduations
    const h = y - 10, b = y + 4, m = (h + b) / 2;
    const d = ferme
      ? 'M' + (X + 5 * s) + ' ' + h + 'L' + X + ' ' + h + 'L' + X + ' ' + b + 'L' + (X + 5 * s) + ' ' + b
      : 'M' + (X + 5 * s) + ' ' + h + 'Q' + (X - 3 * s) + ' ' + m + ' ' + (X + 5 * s) + ' ' + b;
    svg('path', { d, class: 'bout-I' }, gr);
  }

  // ===========================================================================
  //  Les données du graphe du haut, selon l'onglet
  //    F : f ; cur : P_n ; fantomes : [{ k, ys }] ; avant : le polynôme précédent (terme ajouté) ;
  //    onglet du reste : reste = f − P_n, borne = B_n (Lagrange), approx : { g, d } où |R_n| < ε
  // ===========================================================================
  let donnees = null;
  function calculerDonnees(G) {
    const D = etat.D, n = etat.n, mode = etat.mode, xs = G.xs;
    const res = { mode, n, F: valeursF(G), cur: null, fantomes: [], avant: null, reste: null, borne: null, approx: null };
    if (D.erreur) return res;
    const prec = mode !== 'reste' && etat.precedents ? degresPrecedents(n) : [];
    const ks = [n].concat(prec);
    const fl = etat.flash;
    if (fl && fl.de >= 0 && fl.de !== n) ks.push(fl.de);
    const P = S.polynomesSurGrille(D.a, etat.c, xs, ks);
    res.cur = P.get(n);
    res.fantomes = prec.map((k) => ({ k, ys: P.get(k) }));
    if (fl && fl.de >= 0 && fl.de !== n) res.avant = P.get(fl.de);
    if (mode === 'reste') {
      const Rn = new Float64Array(xs.length);
      for (let i = 0; i < xs.length; i++) Rn[i] = res.F[i] - res.cur[i];
      res.reste = Rn;
      res.borne = bornesSurGrille(n, xs);
      res.approx = intervalleApprox(G, Rn);
    }
    return res;
  }
  // Le plus grand intervalle contenant c où |R_n(x)| < ε (sur la grille, bords interpolés)
  function intervalleApprox(G, Rn) {
    const xs = G.xs, eps = etat.eps, n = xs.length;
    let ic = 0;
    for (let i = 1; i < n; i++) if (Math.abs(xs[i] - etat.c) < Math.abs(xs[ic] - etat.c)) ic = i;
    if (!(Math.abs(xs[ic] - etat.c) <= (xs[n - 1] - xs[0]) / (n - 1) * 1.01)) return null;   // c hors de la vue
    const dans = (i) => Number.isFinite(Rn[i]) && Math.abs(Rn[i]) < eps;
    if (!dans(ic)) return null;
    let il = ic, ir = ic;
    while (il > 0 && dans(il - 1)) il--;
    while (ir < n - 1 && dans(ir + 1)) ir++;
    const bord = (i, j) => {                                 // |R_n| = ε entre x_i (dedans) et x_j (dehors)
      if (!Number.isFinite(Rn[j])) return xs[i];
      const u = (eps - Math.abs(Rn[i])) / (Math.abs(Rn[j]) - Math.abs(Rn[i]));
      return xs[i] + clamp(u, 0, 1) * (xs[j] - xs[i]);
    };
    return {
      g: il > 0 ? bord(il, il - 1) : xs[0], d: ir < n - 1 ? bord(ir, ir + 1) : xs[n - 1],
      ouvertG: il === 0, ouvertD: ir === n - 1,
    };
  }

  // ===========================================================================
  //  Le graphe du haut
  // ===========================================================================
  function dessinerCourbes() {
    const svgEl = el.courbes, couche = el.etiqCourbes, T = etat.tailles.courbes;
    const g = geoCourbes();
    etat.geoCourbes = g;
    svgEl.setAttribute('viewBox', '0 0 ' + T.W + ' ' + T.H);
    while (svgEl.firstChild) svgEl.removeChild(svgEl.firstChild);
    couche.innerHTML = '';
    const D = etat.D, mode = etat.mode, n = etat.n, c = etat.c, v = etat.vue;
    const defs = svg('defs', {}, svgEl);
    const motif = svg('pattern', { id: 'hachures', width: 7, height: 7, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
    svg('rect', { width: 7, height: 7, fill: '#FBFAF6' }, motif);
    svg('line', { x1: 0, y1: 0, x2: 0, y2: 7, stroke: '#E9E4D2', 'stroke-width': 2.2 }, motif);
    const clip = svg('clipPath', { id: 'cadre-courbes' }, defs);
    svg('rect', { x: g.x0, y: g.y1 - 1, width: g.x1 - g.x0, height: g.y0 - g.y1 + 2 }, clip);

    const fond = svg('g', {}, svgEl);
    const G = grilleX(g);
    const Dn = calculerDonnees(G);
    donnees = Dn;
    etat.poignees = [];

    // --- l'intervalle de convergence (onglet « convergence ») : zones, bords
    const Rfini = !D.erreur && Number.isFinite(D.R);
    const xg = c - D.R, xd = c + D.R;
    if (mode === 'convergence' && !D.erreur) {
      if (Rfini) {
        const Xg = clamp(g.X(xg), g.x0, g.x1), Xd = clamp(g.X(xd), g.x0, g.x1);
        if (Xg > g.x0) svg('rect', { x: g.x0, y: g.y1, width: Xg - g.x0, height: g.y0 - g.y1, class: 'zone-div' }, fond);
        if (Xd < g.x1) svg('rect', { x: Xd, y: g.y1, width: g.x1 - Xd, height: g.y0 - g.y1, class: 'zone-div' }, fond);
        if (Xd > Xg) svg('rect', { x: Xg, y: g.y1, width: Xd - Xg, height: g.y0 - g.y1, class: 'zone-conv' }, fond);
      } else if (D.R === Infinity && D.egale !== false) {
        svg('rect', { x: g.x0, y: g.y1, width: g.x1 - g.x0, height: g.y0 - g.y1, class: 'zone-conv' }, fond);
      }
    }
    const gr = svg('g', {}, svgEl);
    dessinerRepere(g, gr, couche);
    if (mode === 'convergence' && Rfini) {
      for (const xb of [xg, xd]) if (xb > v.xmin && xb < v.xmax) svg('line', { x1: g.X(xb), x2: g.X(xb), y1: g.y1, y2: g.y0, class: 'bord-conv' }, gr);
    }

    const tr = svg('g', { 'clip-path': 'url(#cadre-courbes)' }, svgEl);
    if (D.erreur) {
      // f seule : pas de série de Taylor en c
      svg('path', { d: chemin(G, Dn.F, g, G.coupe), class: 'courbe-f' }, tr);
      etiquette(couche, (g.x0 + g.x1) / 2, (g.y0 + g.y1) / 2, M_('msgSansSerie', { c: texCentre() }), 'message-graphe');
    } else if (mode === 'reste') {
      dessinerReste(g, G, Dn, tr, gr, couche);
    } else {
      // --- les polynômes précédents, f, le terme ajouté, P_n
      for (const F of Dn.fantomes) svg('path', { d: chemin(G, F.ys, g), class: 'courbe-fantome' }, tr);
      svg('path', { d: chemin(G, Dn.F, g, G.coupe), class: 'courbe-f' }, tr);
      if (Dn.avant) svg('path', { d: cheminEntre(G, Dn.avant, Dn.cur, g), class: 'ajout' }, tr);
      const dCur = chemin(G, Dn.cur, g);
      svg('path', { d: dCur, class: 'courbe-s contour' }, tr);
      svg('path', { d: dCur, class: 'courbe-s' }, tr);
      // les étiquettes des zones (onglet « convergence ») d'abord : celles des courbes les évitent
      const prises = mode === 'convergence' ? etiqueterZones(g, couche, xg, xd, Rfini) : [];
      etiqueterCourbes(G, Dn, g, couche, prises);
    }

    // --- sur l'axe : l'intervalle de convergence (ou, dans l'onglet du reste, l'ensemble |R_n| < ε)
    const dessus = svg('g', {}, svgEl);
    if (!D.erreur) {
      if (mode === 'reste') {
        const A = Dn.approx;
        if (A && A.d > A.g) {
          svg('line', { x1: g.X(A.g), x2: g.X(A.d), y1: g.y0, y2: g.y0, class: 'barre-I' }, dessus);
          if (!A.ouvertG) crochet(dessus, g.X(A.g), g.y0, 'g', false);
          if (!A.ouvertD) crochet(dessus, g.X(A.d), g.y0, 'd', false);
          const Xm = (g.X(A.g) + g.X(A.d)) / 2;
          if (g.X(A.d) - g.X(A.g) > 96) etiquette(couche, Xm, g.y0 - 24, M_('etiqApprox', { n }), 'ens');
        }
      } else if (Rfini) {
        const a = Math.max(xg, v.xmin), b = Math.min(xd, v.xmax);
        if (b > a) svg('line', { x1: g.X(a), x2: g.X(b), y1: g.y0, y2: g.y0, class: 'barre-I' + (D.Rmode === 'estime' ? ' estime' : '') }, dessus);
        if (xg > v.xmin && xg < v.xmax) crochet(dessus, g.X(xg), g.y0, 'g', D.ext.g === true);
        if (xd > v.xmin && xd < v.xmax) crochet(dessus, g.X(xd), g.y0, 'd', D.ext.d === true);
      }
    }

    // --- le centre c : sa droite, le point (c, f(c)) et sa poignée sur l'axe
    if (c > v.xmin && c < v.xmax) {
      const Xc = g.X(c), fc = D.erreur ? NaN : (mode === 'reste' ? 0 : D.a[0]);
      if (Number.isFinite(fc)) {
        const Yc = clamp(g.Y(fc), g.y1, g.y0);
        svg('line', { x1: Xc, x2: Xc, y1: g.y0, y2: Yc, class: 'ligne-c' }, dessus);
        if (g.Y(fc) >= g.y1 - 1 && g.Y(fc) <= g.y0 + 1) svg('circle', { cx: Xc, cy: g.Y(fc), r: 4.6, class: 'point-c' }, dessus);
      }
      svg('circle', { cx: Xc, cy: g.y0, r: 6.5, class: 'poignee-c' + (etat.glisse && etat.glisse.type === 'c' ? ' active' : '') }, dessus);
      etat.poignees.push({ X: Xc, type: 'c' });
      const pc = etiquette(couche, Xc, g.y0 - 46, K_('c = ' + texCentre()), 'c');
      pc.style.pointerEvents = 'none';
    }

    // --- le point x_0 : sa droite, les points de f et de P_n, le reste en rouge
    if (!D.erreur && mode !== 'convergence' && Number.isFinite(etat.x0) && etat.x0 >= v.xmin && etat.x0 <= v.xmax) {
      const X0 = g.X(etat.x0), Tr = restesX0();
      svg('line', { x1: X0, x2: X0, y1: g.y1, y2: g.y0, class: 'ligne-x0' }, dessus);
      const dansCadre = (Y) => Y >= g.y1 - 1 && Y <= g.y0 + 1;
      if (mode === 'polynomes') {
        const Yp = g.Y(Tr.P[n]), Yf = g.Y(Tr.f), PR = placeReste(g, n);
        if (PR) {
          svg('line', { x1: X0, x2: X0, y1: PR.ya, y2: PR.yb, class: 'reste-seg' }, dessus);
          etiquette(couche, X0, PR.Y, K_('R_{' + n + '}(x_0)'), 'ecart' + (PR.gauche ? ' gauche' : ''));
        }
        if (Number.isFinite(Tr.f) && dansCadre(Yf)) svg('circle', { cx: X0, cy: Yf, r: 4.2, class: 'pt-x0 f' }, dessus);
        if (dansCadre(Yp)) svg('circle', { cx: X0, cy: Yp, r: 4.2, class: 'pt-x0 s' }, dessus);
      } else {
        const Yr = g.Y(Tr.R[n]);
        if (Number.isFinite(Tr.R[n])) {
          const ya = clamp(Yr, g.y1, g.y0), yz = clamp(g.Y(0), g.y1, g.y0);
          if (Math.abs(ya - yz) > 1.5) svg('line', { x1: X0, x2: X0, y1: ya, y2: yz, class: 'reste-seg' }, dessus);
          if (dansCadre(Yr)) svg('circle', { cx: X0, cy: Yr, r: 4.2, class: 'pt-x0 s' }, dessus);
        }
      }
      etiquette(couche, X0, g.y1 + 4, K_('x_0 = ' + fmtNet(etat.x0, 4)), 'x0').style.pointerEvents = 'none';
    }

    // --- la ligne de survol
    etat.gSurvol = svg('g', {}, svgEl);
    majSurvol();
    majLegende();
  }

  // L'onglet du reste : l'enveloppe de Lagrange, les droites ±ε, R_n (en rouge là où |R_n| ≥ ε)
  function dessinerReste(g, G, Dn, tr, gr, couche) {
    const eps = etat.eps, n = etat.n;
    const E = cheminsEnveloppe(G, Dn.borne, g);
    if (E.aire) {
      svg('path', { d: E.aire, class: 'bande' }, tr);
      svg('path', { d: E.haut, class: 'bord-bande' }, tr);
      svg('path', { d: E.bas, class: 'bord-bande' }, tr);
    }
    for (const s of [1, -1]) {
      const Y = g.Y(s * eps);
      if (Y > g.y1 && Y < g.y0) svg('line', { x1: g.x0, x2: g.x1, y1: Y, y2: Y, class: 'ligne-niveau' }, tr);
    }
    const Ye = g.Y(eps);
    if (Ye > g.y1 + 14 && Ye < g.y0) etiquette(couche, g.x1 - 4, Ye - 1, K_('\\varepsilon = ' + fmtEps(eps)), 'eps');
    const Ym = g.Y(-eps);
    if (Ym > g.y1 && Ym < g.y0 - 16) etiquette(couche, g.x1 - 4, Ym + 1, K_('-\\varepsilon'), 'eps dessous');
    const d = chemin(G, Dn.reste, g, G.coupe);
    svg('path', { d, class: 'courbe-s contour' }, tr);
    svg('path', { d, class: 'courbe-s' }, tr);
    const dh = cheminHors(G, Dn.reste, eps, g);
    if (dh) svg('path', { d: dh, class: 'courbe-hors' }, tr);
    etat.bandeEps = { Yh: Ye, Yb: Ym };
  }

  // Les étiquettes des courbes : P_n et les polynômes précédents là où ils quittent le cadre
  // (comme dans les figures des notes), f près du bord gauche.
  // Le segment rouge du reste en x_0 (onglet des polynômes) et la place de son étiquette :
  //   { X0, ya, yb, Y, gauche } ou null. L'étiquette se met à droite de la droite x_0 (à gauche près
  //   du bord droit), et s'écarte de la pastille « c = … » si elle la touche.
  function placeReste(g, n) {
    if (etat.mode !== 'polynomes' || etat.D.erreur || !Number.isFinite(etat.x0) || etat.x0 < etat.vue.xmin || etat.x0 > etat.vue.xmax) return null;
    const Tr = restesX0(), X0 = g.X(etat.x0);
    if (!Number.isFinite(Tr.f) || !Number.isFinite(Tr.P[n])) return null;
    const Yp = g.Y(Tr.P[n]), Yf = g.Y(Tr.f);
    if (Math.abs(Yp - Yf) <= 1.5) return null;
    const ya = clamp(Yp, g.y1, g.y0), yb = clamp(Yf, g.y1, g.y0);
    if (Math.abs(ya - yb) <= 1.5) return null;
    let gauche = X0 > g.x1 - 130, Y = (ya + yb) / 2;
    // la pastille du centre : autour de (X(c), y0 − 36)
    const Xc = g.X(etat.c), Yc = g.y0 - 36;
    const touche = (aGauche, y) => Math.abs((X0 + (aGauche ? -40 : 40)) - Xc) < 66 && Math.abs(y - Yc) < 24;
    if (touche(gauche, Y)) {
      if (!touche(!gauche, Y) && (gauche || X0 < g.x1 - 80) && (!gauche || X0 > g.x0 + 80)) gauche = !gauche;
      else Y = Math.max(g.y1 + 12, Yc - 26);
    }
    return { X0, ya, yb, Y, gauche };
  }
  // prises : des zones déjà occupées (les étiquettes « convergence », « divergence »)
  function etiqueterCourbes(G, Dn, g, couche, prises) {
    const xs = G.xs, n = xs.length;
    // les zones déjà prises : la pastille de x_0 (en haut), celle de c (en bas)…
    const poses = (prises || []).slice();
    if (Number.isFinite(etat.x0)) poses.push({ X: g.X(etat.x0), Y: g.y1 + 14, lx: 52, ly: 20 });
    poses.push({ X: g.X(etat.c), Y: g.y0 - 36, lx: 46, ly: 20 });
    // … et l'étiquette du reste R_n(x_0), à côté du segment rouge
    const PR = placeReste(g, Dn.n);
    if (PR) poses.push({ X: PR.X0 + (PR.gauche ? -40 : 40), Y: PR.Y, lx: 50, ly: 19 });
    const libre = (X, Y) => poses.every((p) => Math.abs(p.X - X) > (p.lx || 34) || Math.abs(p.Y - Y) > (p.ly || 15));
    const poser = (X, Y, html, classe) => { poses.push({ X, Y }); etiquette(couche, X, Y, html, 'courbe ' + classe); };
    const ic = (() => { let b = 0; for (let i = 1; i < n; i++) if (Math.abs(xs[i] - etat.c) < Math.abs(xs[b] - etat.c)) b = i; return b; })();
    const dedans = (Y) => Y > g.y1 + 2 && Y < g.y0 - 2;
    // la sortie du cadre, en s'éloignant de c vers la droite (sens = 1) ou vers la gauche (sens = −1)
    function sortie(ys, sens) {
      let dernier = -1;
      for (let i = ic; i >= 0 && i < n; i += sens) {
        const Y = g.Y(ys[i]);
        if (!Number.isFinite(ys[i])) break;
        if (dedans(Y)) dernier = i; else if (dernier >= 0) return { i: dernier, haut: Y <= g.y1 + 2, bord: false };
      }
      return dernier >= 0 ? { i: dernier, bord: true } : null;
    }
    function placer(ys, html, classe, sensPrefere) {
      for (const sens of [sensPrefere, -sensPrefere]) {
        const s = sortie(ys, sens);
        if (!s) continue;
        let X = g.X(xs[s.i]), Y;
        if (s.bord) { X = sens > 0 ? g.x1 - 22 : g.x0 + 24; const j = clamp(Math.round(s.i - sens * n * 0.03), 0, n - 1); Y = clamp(g.Y(ys[j]) - 12, g.y1 + 12, g.y0 - 30); }
        else { Y = s.haut ? g.y1 + 12 : g.y0 - 32; X = clamp(X - sens * 4, g.x0 + 20, g.x1 - 22); }
        for (let essai = 0; essai < 6; essai++) {
          if (libre(X, Y) && X > g.x0 + 14 && X < g.x1 - 14) { poser(X, Y, html, classe); return true; }
          // on recule le long de la courbe, vers c
          X -= sens * 26;
          if (!s.bord) {
            const j = indexProche(xs, g.xDe(X)), Yc = g.Y(ys[j]);
            if (Number.isFinite(Yc)) Y = clamp(Yc + (s.haut ? 14 : -14), g.y1 + 12, g.y0 - 32);
          }
        }
      }
      return false;
    }
    placer(Dn.cur, K_('P_{' + Dn.n + '}'), '', 1);
    Dn.fantomes.forEach((F, j) => placer(F.ys, K_('P_{' + F.k + '}'), 'fantome', j % 2 ? -1 : 1));
    // f : là où elle s'écarte le plus de P_n, loin du bord
    let meilleur = -1, ecart = -1;
    for (let i = Math.floor(n * 0.04); i < n * 0.96; i++) {
      const Y = g.Y(Dn.F[i]);
      if (!Number.isFinite(Dn.F[i]) || !(Y > g.y1 + 16 && Y < g.y0 - 34)) continue;
      const e = Math.min(60, Math.abs(Y - clamp(g.Y(Dn.cur[i]), g.y1, g.y0))) + 0.02 * Math.abs(g.X(xs[i]) - g.X(etat.c));
      if (e > ecart && libre(g.X(xs[i]), Y - 13)) { ecart = e; meilleur = i; }
    }
    if (meilleur >= 0) poser(g.X(xs[meilleur]), g.Y(Dn.F[meilleur]) - 13, K_('f'), 'f');
  }

  // Les étiquettes « convergence » et « divergence »
  // Renvoie les zones occupées par ces étiquettes : [{ X, Y, lx, ly }] (centre et demi-dimensions
  // augmentées de celles d'une étiquette de courbe)
  function etiqueterZones(g, couche, xg, xd, Rfini) {
    const D = etat.D, c = etat.c, Y = g.y1 + 30, prises = [];
    const poser = (X, html, classe) => {
      const e = etiquette(couche, X, Y, html, classe), w = e.offsetWidth || 120, h = e.offsetHeight || 18;
      prises.push({ X, Y: Y + h / 2, lx: w / 2 + 18, ly: h / 2 + 12 });
    };
    if (D.egale === false && D.R === Infinity) {
      poser((g.x0 + g.x1) / 2, M_('zonePlate'), 'zone div');
      return prises;
    }
    if (!Rfini) {
      if (D.R === Infinity) poser((g.x0 + g.x1) / 2, D.Rmode === 'estime' ? echapper(t('zoneEstimee')) : M_('zoneTout'), 'zone conv');
      return prises;
    }
    const Xg = clamp(g.X(xg), g.x0, g.x1), Xd = clamp(g.X(xd), g.x0, g.x1);
    if (Xd - Xg > 60) {
      let html;
      if (D.Rmode === 'estime') html = echapper(t('zoneEstimee'));
      else if (Xd - Xg > 190) {
        const Rt = valeurExacte(D.R) ? texValeur(D.R) : 'R';
        const ctex = texAbsCentre();
        const cond = c === 0 ? '|x| < ' + Rt : ctex ? '|x ' + (c < 0 ? '+ ' : '- ') + ctex + '| < ' + Rt : '|x - c| < ' + Rt;
        html = M_('zoneConvCond', { cond });
      } else html = echapper(t('zoneConv'));
      poser((Xg + Xd) / 2, html, 'zone conv');
    }
    if (Xg - g.x0 > 84) poser((g.x0 + Xg) / 2, echapper(t('zoneDiv')), 'zone div');
    if (g.x1 - Xd > 84) poser((Xd + g.x1) / 2, echapper(t('zoneDiv')), 'zone div');
    return prises;
  }

  // La ligne verticale du survol
  function majSurvol() {
    const gs = etat.gSurvol, g = etat.geoCourbes;
    if (!gs || !g) return;
    while (gs.firstChild) gs.removeChild(gs.firstChild);
    const s = etat.survol;
    if (!s) return;
    const X = g.X(s.x);
    svg('line', { x1: X, x2: X, y1: g.y1, y2: g.y0, class: 'ligne-survol' }, gs);
  }

  function majLegende() {
    const D = etat.D, mode = etat.mode, n = etat.n;
    if (D.erreur) { el.legende.innerHTML = '<span class="leg leg-f"><i></i>' + M_('legF') + '</span>'; return; }
    const items = [];
    if (mode === 'reste') {
      items.push('<span class="leg leg-s"><i></i>' + M_('legR', { n }) + '</span>');
      items.push('<span class="leg leg-borne"><i></i>' + echapper(t('legBorne')) + '</span>');
      items.push('<span class="leg leg-rouge"><i></i>' + M_('legHors', { n }) + '</span>');
    } else {
      items.push('<span class="leg leg-s"><i></i>' + M_('legP', { n }) + '</span>');
      items.push('<span class="leg leg-f"><i></i>' + M_('legF') + '</span>');
      if (mode === 'polynomes') items.push('<span class="leg leg-rouge"><i></i>' + M_('legReste', { n, x0: 'x_0' }) + '</span>');
      else if (Number.isFinite(D.R) || D.egale !== false) items.push('<span class="leg leg-zone"><i></i>' + echapper(t('legZone')) + '</span>');
      if (etat.precedents && donnees && donnees.fantomes.length) items.push('<span class="leg leg-fantome"><i></i>' + echapper(t('legPrecedents')) + '</span>');
    }
    el.legende.innerHTML = items.join('');
  }

  // ===========================================================================
  //  Le graphe du bas : la suite qui décide
  //    polynomes   : P_k(x_0), et la droite f(x_0) ;
  //    reste       : |R_k(x_0)| (points pleins), sa majoration de Lagrange (points creux), ε ;
  //    convergence : |a_k|^(1/k) (formule de la racine), et la droite 1/R.
  //  V : { v, w (majorations), nuls, niveau (ε), limite, limiteTex, message }
  // ===========================================================================
  function valeursSuite(deb, fin) {
    const D = etat.D, mode = etat.mode;
    const V = { v: new Float64Array(fin + 1).fill(NaN), w: null, nuls: null, niveau: null, limite: NaN, limiteTex: null, message: null };
    if (D.erreur) { V.message = t('msgSansSerie', { c: texCentre() }); return V; }
    if (mode === 'convergence') {
      V.nuls = new Uint8Array(fin + 1);
      for (let k = Math.max(1, deb); k <= Math.min(fin, D.K); k++) {
        if (coefNul(k)) { V.v[k] = 0; V.nuls[k] = 1; } else V.v[k] = Math.pow(Math.abs(D.a[k]), 1 / k);
      }
      if (D.R === Infinity) { V.limite = 0; V.limiteTex = D.Rmode === 'exact' ? R`\frac{1}{R} = 0` : null; }
      else if (Number.isFinite(D.R) && D.R > 0) {
        V.limite = 1 / D.R;
        // « = » seulement pour une valeur rationnelle simple (1/√2 s'écrit ≈ 0,7071)
        V.limiteTex = D.Rmode === 'exact'
          ? R`\frac{1}{R} ` + (decimalCourt(1 / D.R) || (!centreDecimal() && Q && Q.deNombre(1 / D.R, 64)) ? '= ' + texValeur(1 / D.R) : R`\approx ` + fmtCourt(1 / D.R, 4))
          : R`\frac{1}{R} \approx ` + fmtCourt(1 / D.R, 2);
      }
      return V;
    }
    const T = restesX0();
    if (mode === 'polynomes') {
      for (let k = Math.max(0, deb); k <= Math.min(fin, D.K); k++) V.v[k] = T.P[k];
      if (Number.isFinite(T.f)) { V.limite = T.f; V.limiteTex = 'f(x_0) \\approx ' + fmtCourt(T.f, 5); }
      return V;
    }
    // le reste
    if (!Number.isFinite(T.f)) { V.message = t('bHorsDomaine'); return V; }
    V.niveau = etat.eps;
    let bornes = false;
    V.w = new Float64Array(fin + 1).fill(NaN);
    for (let k = Math.max(0, deb); k <= Math.min(fin, D.K); k++) {
      V.v[k] = Math.abs(T.R[k]);
      if (k <= N_MAX) { const b = borneLagrange(k, etat.x0).v; V.w[k] = b; if (Number.isFinite(b)) bornes = true; }
    }
    if (!bornes) V.w = null;
    return V;
  }

  // L'échelle des ordonnées : linéaire (à partir de 0 si les valeurs sont positives) ou logarithmique
  function echelleSuite(g, vals, inclure, log) {
    let lo = Infinity, hi = -Infinity, minPos = Infinity;
    const voir = (v) => { if (Number.isFinite(v)) { if (v < lo) lo = v; if (v > hi) hi = v; if (v > 0 && v < minPos) minPos = v; } };
    vals.forEach(voir);
    (inclure || []).forEach(voir);
    if (lo === Infinity) { lo = 0; hi = 1; }
    if (log) {
      if (!(minPos < Infinity)) minPos = Math.max(hi, 1e-3) / 10;
      let e0 = Math.floor(Math.log10(minPos) + 1e-9), e1 = Math.ceil(Math.log10(Math.max(hi, minPos)) + 0.02);
      if (e1 - e0 < 1) e0 = e1 - 1;
      if (e1 - e0 > 18) e0 = e1 - 18;
      const Y = (v) => (v > 0 ? clamp(g.y0 - (Math.log10(v) - e0) / (e1 - e0) * (g.y0 - g.y1), g.y1 - 20, g.y0 + 2) : g.y0 + 2);
      const inv = (py) => 10 ** (e0 + (g.y0 - py) / (g.y0 - g.y1) * (e1 - e0));
      const grad = [];
      const pasDec = Math.max(1, Math.ceil((e1 - e0) / 5));
      for (let d = e0; d <= e1; d += pasDec) grad.push({ v: 10 ** d, html: K_('10^{' + d + '}') });
      return { Y, inv, grad, log: true, bas: 10 ** e0, haut: 10 ** e1 };
    }
    // une suite constante (P_n(c) = f(c), par exemple) : une étendue de l'ordre de sa valeur
    const ech = Math.max(Math.abs(hi), Math.abs(lo));
    if (hi - lo <= 1e-9 * ech) { const d = ech > 0 ? 0.5 * ech : 0.5; lo -= d; hi += d; }
    if (lo >= 0) lo = 0;
    if (hi <= lo) hi = lo + 1;
    const marge = (hi - lo) * 0.09;
    let bas = lo < 0 ? lo - marge : 0, haut = hi + marge;
    const pas = S.pasJoli(haut - bas, Math.max(2, (g.y0 - g.y1) / 34));
    if (bas === 0) haut = Math.max(haut, pas);
    const Y = (v) => g.y0 - (v - bas) / (haut - bas) * (g.y0 - g.y1);
    const inv = (py) => bas + (g.y0 - py) / (g.y0 - g.y1) * (haut - bas);
    const grad = [];
    for (let k = Math.ceil(bas / pas - 1e-9); k * pas <= haut + 1e-9 * pas; k++) grad.push({ v: k * pas, html: texteGraduation(k * pas, pas, Math.max(Math.abs(bas), Math.abs(haut))) });
    return { Y, inv, grad, log: false, bas, haut };
  }

  // Place l'étiquette d'une droite horizontale du graphe du bas (la limite, ε) : au-dessus ou
  // au-dessous de la droite, à droite ou à gauche, au premier endroit où elle ne couvre aucun
  // point de la suite (ni la pastille du degré n, en haut du cadre).
  function placerNiveau(e, g, E_, V, deb, fin, Y, log, dessousDAbord) {
    const w = e.offsetWidth || 70, h = e.offsetHeight || 22;
    const pts = [];
    for (let k = deb; k <= fin; k++) {
      const X = g.X(k);
      if (X < g.x0 - 2 || X > g.x1 + 2) continue;
      for (const T of [V.v, V.w]) {
        if (!T || !Number.isFinite(T[k])) continue;
        pts.push([X, E_.Y(log ? Math.max(T[k], E_.bas) : T[k])]);
      }
    }
    const Xn = g.X(etat.n);
    for (const dx of [-24, 0, 24]) pts.push([Xn + dx, g.y1 - 2]);
    const libre = (x, y) => y >= g.y1 + 1 && y + h <= g.y0 - 1
      && !pts.some(([X, Yp]) => X > x - 7 && X < x + w + 7 && Yp > y - 6 && Yp < y + h + 6);
    const haut = Y - 7 - h, bas = Y + 8, droite = g.x1 - 4 - w, gauche = g.x0 + 6;
    const essais = dessousDAbord
      ? [[droite, bas], [droite, haut], [gauche, bas], [gauche, haut]]
      : [[droite, haut], [droite, bas], [gauche, haut], [gauche, bas]];
    const choix = essais.find(([x, y]) => libre(x, y)) || [droite, haut >= g.y1 + 1 ? haut : bas];
    e.style.left = Math.round(choix[0]) + 'px';
    e.style.top = Math.round(choix[1]) + 'px';
    e.style.transform = 'none';
  }

  function dessinerSuite() {
    const svgEl = el.suite, couche = el.etiqSuite;
    svgEl.textContent = '';
    couche.textContent = '';
    const g = geoSuite();
    svgEl.setAttribute('viewBox', '0 0 ' + g.W + ' ' + g.H);
    const mode = etat.mode, n = etat.n, v = etat.vueN;
    const deb = Math.max(0, Math.ceil(v.a - 0.5)), fin = Math.min(K_COEF, Math.floor(v.b + 0.5));
    const V = valeursSuite(deb, fin);
    const gr = svg('g', {}, svgEl);
    const signe = mode === 'polynomes';

    // l'échelle
    let visibles = [];
    for (let k = deb; k <= fin; k++) if (Number.isFinite(V.v[k])) visibles.push(V.v[k]);
    const log = etat.log && !signe;
    const inclure = [];
    if (V.niveau != null) inclure.push(V.niveau);
    if (Number.isFinite(V.limite)) inclure.push(V.limite);
    if ((signe || (mode === 'convergence' && !log)) && visibles.length && Number.isFinite(V.limite)) {
      // de la place pour écrire la limite (f(x_0) ou 1/R) du côté où les points ne sont pas :
      // une fraction de l'étendue, et au moins la hauteur de l'étiquette (44 px)
      const lo = Math.min(V.limite, ...visibles), hi = Math.max(V.limite, ...visibles), d = Math.max(hi - lo, 1e-12);
      const proches = visibles.slice(-4), moy = proches.reduce((s, x) => s + x, 0) / proches.length;
      const tq = Math.min(0.5, 44 / Math.max(60, g.y0 - g.y1)), base = Math.min(lo, 0);
      V.dessous = signe && moy > V.limite;
      if (V.dessous) inclure.push(V.limite - Math.max(0.24 * d, 1.1 * tq / (1 - tq) * (hi - V.limite)));
      else inclure.push(V.limite + Math.max(signe ? 0.24 * d : 0, 1.1 * tq / (1 - tq) * (V.limite - base)));
    }
    if (signe) {
      // (rien d'autre : la suite P_n(x_0) est tracée avec son signe)
    } else if (mode === 'reste' && visibles.length) {
      const maxV = Math.max(...visibles, V.niveau);
      if (V.w) for (let k = deb; k <= fin; k++) if (Number.isFinite(V.w[k]) && (log || V.w[k] <= 3 * maxV)) inclure.push(V.w[k]);
      if (log) {
        // en échelle logarithmique : pas plus bas que le bruit d'arrondi
        const plancher = Math.max(1e-17 * Math.max(1, Math.abs(restesX0().f)), 1e-300);
        visibles = visibles.map((x) => Math.max(x, plancher));
      }
    } else if (mode === 'convergence' && log) {
      const pos = visibles.filter((x) => x > 0);
      visibles = pos.length ? pos : [1];
    }
    const E_ = echelleSuite(g, visibles, inclure.filter((x) => !log || x > 0), log);
    etat.geoSuite = { g, E: E_, deb, fin, V };

    // grille et graduations
    for (const q of E_.grad) {
      const Y = E_.Y(q.v);
      if (Y < g.y1 - 1 || Y > g.y0 + 1) continue;
      svg('line', { x1: g.x0, x2: g.x1, y1: Y, y2: Y, class: 'grille' }, gr);
      etiquette(couche, g.x0 - 6, Y, q.html, 'axe axe-y');
    }
    const pasK = Math.max(1, S.pasJoli(fin - deb + 1, (g.x1 - g.x0) / 56));
    for (let k = Math.ceil(deb / pasK) * pasK; k <= fin; k += pasK) {
      const X = g.X(k);
      if (X < g.x0 - 1 || X > g.x1 + 1) continue;
      svg('line', { x1: X, x2: X, y1: g.y0, y2: g.y0 + 4, class: 'axe' }, gr);
      if (X + 3.4 * String(k).length <= g.x1 - 8) etiquette(couche, X, g.y0 + 5, String(k), 'axe axe-x');
    }
    etiquette(couche, g.x1 - 2, g.y0 + 5, '<i>n</i>', 'axe axe-x');
    if (signe && E_.bas < 0 && E_.haut > 0) svg('line', { x1: g.x0, x2: g.x1, y1: E_.Y(0), y2: E_.Y(0), class: 'axe-zero' }, gr);

    // la zone sous ε, la limite
    if (V.niveau != null && !V.message) {
      const Y = clamp(E_.Y(V.niveau), g.y1, g.y0);
      svg('rect', { x: g.x0, y: Y, width: g.x1 - g.x0, height: g.y0 - Y, class: 'zone-ok' }, gr);
      svg('line', { x1: g.x0, x2: g.x1, y1: Y, y2: Y, class: 'ligne-eps' }, gr);
      placerNiveau(etiquette(couche, g.x1 - 4, Y, K_('\\varepsilon = ' + fmtEps(V.niveau)), 'niveau'), g, E_, V, deb, fin, Y, log, false);
    }
    if (Number.isFinite(V.limite) && !V.message && !(log && V.limite <= 0)) {
      const Y = E_.Y(V.limite);
      if (Y >= g.y1 - 1 && Y <= g.y0 + 1) {
        svg('line', { x1: g.x0, x2: g.x1, y1: Y, y2: Y, class: 'ligne-limite' }, gr);
        if (V.limiteTex) placerNiveau(etiquette(couche, g.x1 - 4, Y, K_(V.limiteTex), 'niveau'), g, E_, V, deb, fin, Y, log, !!V.dessous);
      }
    }
    // la colonne survolée
    if (etat.survolK != null && etat.survolK >= deb && etat.survolK <= fin) {
      svg('rect', { x: g.X(etat.survolK - 0.5), y: g.y1, width: g.w, height: g.y0 - g.y1, class: 'colonne-survol' }, gr);
    }

    if (V.message) {
      etiquette(couche, (g.x0 + g.x1) / 2, (g.y0 + g.y1) / 2, rendreTexte(V.message), 'message-graphe');
    } else {
      const r = clamp(g.w * 0.3, 1.7, 5);
      // les majorations de Lagrange (points creux, reliés)
      if (V.w) {
        let d = '';
        const cercles = [];
        for (let k = deb; k <= fin; k++) {
          const b = V.w[k], X = g.X(k);
          if (!Number.isFinite(b) || X < g.x0 - 2 || X > g.x1 + 2) { if (d) d += ' '; continue; }
          const Y = E_.Y(log ? Math.max(b, E_.bas) : b);
          if (Y < g.y1 - 4) { continue; }
          d += (d && !d.endsWith(' ') ? 'L' : 'M') + X.toFixed(1) + ' ' + Y.toFixed(1);
          cercles.push([X, Math.min(Y, g.y0 + 2)]);
        }
        if (d.trim()) svg('path', { d: d.trim(), class: 'lien-bornes' }, gr);
        for (const [X, Y] of cercles) svg('circle', { cx: X, cy: Y, r: Math.max(1.6, r - 0.6), class: 'pt borne' }, gr);
      }
      let d = '';
      const premier = gr.lastChild;
      for (let k = deb; k <= fin; k++) {
        const val = V.v[k], X = g.X(k);
        if (X < g.x0 - 2 || X > g.x1 + 2) continue;
        if (!Number.isFinite(val)) continue;
        const Y = E_.Y(val);
        let cls = 'ok';
        if (V.niveau != null) cls = val < V.niveau ? 'ok' : 'echec';
        if (V.nuls && V.nuls[k]) cls = 'nul';
        if (k === n) cls += ' courant';
        if (Y < g.y1 - 4) { fleche(gr, X, g.y1 + 12, cls.indexOf('echec') >= 0, false); continue; }
        if (Y > g.y0 + 4 && !log) { fleche(gr, X, g.y0 - 12, false, true); continue; }
        if (signe) d += (d ? 'L' : 'M') + X.toFixed(1) + ' ' + Y.toFixed(1);
        svg('circle', { cx: X, cy: Math.min(Y, g.y0 + 2), r: cls.indexOf('courant') >= 0 ? r + 1.6 : r, class: 'pt ' + cls }, gr);
      }
      if (d) gr.insertBefore(svg('path', { d, class: 'lien-pts' }), premier ? premier.nextSibling : gr.firstChild);
    }
    svg('line', { x1: g.x0, x2: g.x0, y1: g.y1, y2: g.y0, class: 'axe' }, gr);
    svg('line', { x1: g.x0, x2: g.x1, y1: g.y0, y2: g.y0, class: 'axe' }, gr);

    // les lignes des rangs : n (que l'on peut glisser) et N(ε)
    const ligne = (k, tex, cls, niveau) => {
      const X = g.X(k);
      if (X < g.x0 - 1 || X > g.x1 + 1) return;
      svg('line', { x1: X, x2: X, y1: g.y1 - 6, y2: g.y0, class: 'ligne-rang ' + cls }, gr);
      if (cls !== 'seuil') svg('circle', { cx: X, cy: g.y0, r: 5, class: 'poignee-rang ' + cls }, gr);
      etiquette(couche, clamp(X, g.x0 + 26, g.x1 - 30), g.y1 - 4 + (niveau || 0) * 21, K_(tex), 'rang ' + cls);
    };
    if (mode === 'reste' && !V.message) {
      const rg = rang(etat.eps);
      if (rg.N != null && rg.N !== n) ligne(rg.N, 'N(\\varepsilon) = ' + rg.N, 'seuil', 1);
    }
    ligne(n, 'n = ' + n, '', 0);
  }
  function fleche(gr, X, Y, echec, bas) {
    const s = bas ? -1 : 1;
    svg('path', { d: 'M' + (X - 5) + ' ' + (Y + 6 * s) + 'L' + X + ' ' + (Y - 5 * s) + 'L' + (X + 5) + ' ' + (Y + 6 * s) + 'Z', class: 'fleche-hors' + (echec ? ' echec' : '') }, gr);
  }

  // ===========================================================================
  //  Titres des graphes
  // ===========================================================================
  function majTitres() {
    const D = etat.D, mode = etat.mode, n = etat.n;
    const x0 = fmtNet(etat.x0, 4);
    let haut, bas;
    if (D.erreur) {
      haut = M_('tSansSerie', { c: texCentre() });
      bas = mode === 'convergence' ? M_('tSuiteRacine') : mode === 'reste' ? M_('tSuiteResteSeule', { x0 }) : M_('tSuitePoly', { x0 });
    } else if (mode === 'polynomes') {
      const T = restesX0();
      haut = M_('tPolynome', { n, x0, p: fmtCourt(T.P[n], 5) });
      bas = M_('tSuitePoly', { x0 });
    } else if (mode === 'reste') {
      const T = restesX0();
      haut = !Number.isFinite(T.R[n]) ? M_('tResteSeul', { n })
        : etat.x0 === etat.c ? M_('tResteNul', { n, x0 }) : M_('tReste', { n, x0, r: fmtCourt(Math.abs(T.R[n]), 4) });
      bas = etat.geoSuite && etat.geoSuite.V.w ? M_('tSuiteReste', { x0 }) : M_('tSuiteResteSeule', { x0 });
    } else {
      if (D.Rmode === 'exact') haut = M_('tRayon', { R: texEgal(D.R) });
      else if (D.Rmode === 'estime') haut = D.R === Infinity ? echapper(t('tRayonSemble')) : M_('tRayonEstime', { R: fmtCourt(D.R, 2) });
      else haut = echapper(t('tRayonInconnu'));
      bas = M_('tSuiteRacine');
    }
    el.titreCourbes.innerHTML = haut;
    el.titreSuite.innerHTML = bas;
  }

  // ===========================================================================
  //  Le panneau : la fonction
  // ===========================================================================
  // La condition |x − c| < R, en LaTeX
  function texCondition() {
    const D = etat.D, c = etat.c;
    const Rt = D.Rmode === 'exact' ? (valeurExacte(D.R) ? texValeur(D.R) : 'R') : fmtCourt(D.R, 2);
    if (c === 0) return '|x| < ' + Rt;
    const ctex = texAbsCentre();
    return ctex ? '|x ' + (c < 0 ? '+ ' : '- ') + ctex + '| < ' + Rt : '|x - c| < ' + Rt;
  }
  // g < x < d (avec ≤ aux extrémités où la série converge vers f)
  function texIntervalle() {
    const D = etat.D;
    return texBorne(-1) + (D.ext.g === true ? ' \\le ' : ' < ') + 'x' + (D.ext.d === true ? ' \\le ' : ' < ') + texBorne(1);
  }
  function majPanneauFonction() {
    const Fo = etat.Fo, D = etat.D, cat = Fo.cat, c = etat.c, ct = texCentre();
    const lignes = [];
    let tex;
    if (cat && !D.erreur && c === 0) {
      tex = cat.tex + (D.egale === false ? R` \;\ne\; ` + cat.serie + R` \quad (x \ne 0)` : ' = ' + cat.serie);
    } else if (cat && !D.erreur) {
      tex = cat.tex + R` = \sum_{n = 0}^\infty a_n \, ` + texPuissance(1) + '^n';
      if (D.egale === false) tex = cat.tex;
    } else tex = 'f(x) = ' + (cat ? cat.tex : Fo.tex({ virgule: fr() }));
    let html = katexHTML(tex, true);
    if (cat) lignes.push(remplir(t('natCatalogue'), { source: echapper(L(cat.source)), nom: echapper(L(cat.nom)) }));
    else lignes.push(t('natPerso'));
    if (D.erreur) lignes.push(M_('natSansSerie', { c: ct }));
    else if (cat) {
      if (D.egale === false) lignes.push(M_('natNonValable', { c: ct }));
      else if (c === 0) lignes.push(M_('natValable', { v: D.polynome !== null ? R`x \in \bR` : cat.validite }));
      else if (D.R === Infinity) lignes.push(M_('natValableCTout', { c: ct }));
      else lignes.push(M_('natValableC', { c: ct, v: texCondition() }));
    } else lignes.push(M_(exactsAffiches() ? 'natPersoExact' : 'natPersoNum', { c: ct }));
    html += lignes.map((l) => '<span class="nature">' + l + '</span>').join('');
    el.apercu.innerHTML = html;
    el.apercu.classList.remove('perime');

    // le paramètre m
    el.paramM.hidden = !Fo.avecM;
    if (Fo.avecM) {
      const P = Fo.param;
      el.curseurM.min = P.min; el.curseurM.max = P.max; el.curseurM.step = P.pas;
      el.curseurM.value = clamp(etat.m, P.min, P.max);
      el.valM.innerHTML = K_(texValeur(etat.m));
    }
    // les notes
    const notes = [];
    if (cat && cat.prolongee) notes.push(rendreTexte('$f$ : ' + L(cat.prolongee) + '.'));
    if (cat && cat.champ) notes.push(rendreTexte(L(cat.champ)));
    if (Fo.avecM) notes.push(M_(cat ? 'nParam' : 'nParamPerso'));
    if (cat && cat.parite && c === 0 && !D.erreur && D.egale !== false) notes.push(M_(cat.parite === 'paire' ? 'nPaire' : 'nImpaire'));
    if (!D.erreur && D.K < K_COEF) notes.push(M_('nInstable', { c: ct, k: D.K }));
    el.noteFonction.hidden = !notes.length;
    el.noteFonction.innerHTML = notes.join(' ');
    // les pastilles
    el.exemples.querySelectorAll('.exemple').forEach((b) => b.setAttribute('aria-pressed', cat && b.dataset.id === cat.id ? 'true' : 'false'));
    if (document.activeElement !== el.champC) el.champC.value = etat.cSrc;
    el.btnCZero.disabled = c === 0;
  }
  function construireExemples() {
    let html = '';
    for (const G of C.GROUPES) {
      html += '<div class="exemples-tete">' + echapper(L(G.titre)) + '</div><div class="exemples" role="group" aria-label="' + echapper(L(G.titre)) + '">';
      for (const c of C.CATALOGUE) {
        if (c.groupe !== G.id) continue;
        html += '<button type="button" class="exemple" data-id="' + c.id + '" aria-pressed="false" title="' + echapper(L(c.nom)) + '">' + katexHTML(c.tex, false) + '</button>';
      }
      html += '</div>';
    }
    el.exemples.innerHTML = html;
  }

  // ===========================================================================
  //  Le panneau : l'énoncé de l'onglet, le polynôme, le statut
  // ===========================================================================
  let cleEnonce = null;
  function majCurseurX0() {
    const v = etat.vue;
    el.curseurX0.value = Math.round(clamp((etat.x0 - v.xmin) / (v.xmax - v.xmin), 0, 1) * 1000);
    el.valX0.innerHTML = K_(fmtNet(etat.x0, 4));
  }
  const epsDeCurseur = (u) => Math.pow(10, Math.log10(EPS_MIN) + (u / 1000) * (Math.log10(EPS_MAX) - Math.log10(EPS_MIN)));
  const curseurDeEps = (e) => Math.round(1000 * (Math.log10(e) - Math.log10(EPS_MIN)) / (Math.log10(EPS_MAX) - Math.log10(EPS_MIN)));
  function majPanneauTest() {
    const D = etat.D, mode = etat.mode, n = etat.n;
    el.titreTest.textContent = t('titreTest')[mode];
    const cle = mode + '|' + etat.langue;
    if (cle !== cleEnonce) { el.enonce.innerHTML = rendreTexte(t('enonce')[mode]); cleEnonce = cle; }
    // le polynôme P_n
    const avecPoly = !D.erreur && mode !== 'reste';
    el.apercuPoly.hidden = !avecPoly;
    if (avecPoly) {
      // Formule « en ligne » (en grand, \displaystyle) : KaTeX peut alors passer à la ligne après
      // un + ou un −, et un long polynôme tient dans le panneau sur deux lignes.
      el.apercuPoly.innerHTML = katexHTML('\\displaystyle ' + remplir(t('polyEgal'), { n, p: texPolynome(n, etroit() ? 5 : 7, true) }), false);
    }
    // les curseurs
    el.paramX0.hidden = !!D.erreur || mode === 'convergence';
    el.paramEps.hidden = !!D.erreur || mode !== 'reste';
    majCurseurX0();
    el.curseurEps.value = curseurDeEps(etat.eps);
    el.valEps.innerHTML = K_(fmtEps(etat.eps));
    el.statut.innerHTML = statut();
  }
  function statut() {
    const D = etat.D, mode = etat.mode, n = etat.n, ct = texCentre();
    if (D.erreur) return M_('sSansSerie', { raison: remplir((MSG[etat.langue].sansSerie[D.erreur] || MSG[etat.langue].sansSerie.interne), { c: ct }) });
    const x0 = fmtNet(etat.x0, 4);
    if (mode === 'polynomes') {
      const T = restesX0();
      if (!Number.isFinite(T.f)) return M_('sPolySansF', { x0, n, p: fmtCourt(T.P[n], 5) });
      if (etat.x0 === etat.c) return M_('sPolyCentre', { f: fmtCourt(T.f, 5) });
      if (D.polynome !== null && n >= D.polynome) return M_('sPolyExact', { x0, n, f: fmtCourt(T.f, 5) });
      let s = M_('sPoly', { x0, n, p: fmtCourt(T.P[n], 5), f: fmtCourt(T.f, 5), r: fmtCourt(T.R[n], 4) });
      const d = degreEffectif(n);
      if (d < n && D.polynome === null) s += M_('sPolyEgal', { n, k: d });
      return s;
    }
    if (mode === 'reste') {
      const T = restesX0();
      if (!Number.isFinite(T.f)) return M_('sPolySansF', { x0, n, p: fmtCourt(T.P[n], 5) });
      const centre = etat.x0 === etat.c;
      let s = centre ? M_('sResteCentre') : M_('sReste', { x0, n, r: fmtCourt(Math.abs(T.R[n]), 4) });
      if (!centre) {
        const B = borneLagrange(n, etat.x0);
        if (Number.isFinite(B.v)) {
          let M = B.sup;
          for (let i = 2; i <= n + 1 && Number.isFinite(M); i++) M *= i;
          if (Number.isFinite(M)) s += M_('sBorne', { n, n1: n + 1, b: fmtCourt(B.v, 4), Mv: fmtCourt(M, 4) });
          if (B.estime) s += M_('sBorneEstimee');
          if (borneStagne()) {
            // la forme de Lagrange ne conclut pas toujours : 1/(1 − x) pour x ≥ 1/2, log(1 + x) pour x < −1/2
            s += M_('sBorneStagne');
            const pos = positionX0(), cat = etat.Fo.cat;
            const converge = D.egale !== false && (pos === 'dedans' || (pos === 'bordG' && D.ext.g === true) || (pos === 'bordD' && D.ext.d === true));
            if (cat && converge) s += M_('sBorneStagneMais');
            else if (!cat && Math.abs(T.R[D.K]) <= 1e-6 * (1 + Math.abs(T.f))) s += M_('sBorneStagneNum');
          }
        } else s += M_('sSansBorne');
        const rg = rang(etat.eps);
        s += rg.N != null ? M_('sRang', { N: rg.N }) : M_('sRangAucun', { K: D.K });
      }
      const A = donnees && donnees.approx;
      if (A && !A.ouvertG && !A.ouvertD && A.d > A.g) s += M_('sApprox', { n, g: fmtNet(A.g, 3), d: fmtNet(A.d, 3) });
      return s;
    }
    // l'intervalle de convergence
    if (D.egale === false && D.R === Infinity) return M_('sConvPlate');
    if (D.polynome !== null) return M_('sConvPolynome', { d: D.polynome });
    const g = etat.c - D.R, d = etat.c + D.R;
    if (D.Rmode === 'exact') {
      if (D.R === Infinity) return M_('sConvTout', { c: ct });
      let s = M_('sConvFini', { c: ct, g: texBorne(-1), d: texBorne(1), R: texEgal(D.R) });
      if (D.ext.g !== null) s += M_(D.ext.g ? 'sExtConv' : 'sExtDiv', { x: texBorne(-1) });
      if (D.ext.d !== null) s += M_(D.ext.d ? 'sExtConv' : 'sExtDiv', { x: texBorne(1) });
      return s;
    }
    if (D.Rmode === 'estime') {
      if (D.R === Infinity) return M_('sConvEstimeInfini', { c: ct });
      // les extrémités avec la précision du rayon estimé (deux chiffres) : R ≈ 1,6 → −1,6 < x < 1,6
      const Rr = +D.R.toPrecision(2);
      return M_('sConvEstime', { c: ct, R: fmtCourt(D.R, 2), g: fmtNet(etat.c - Rr, 4), d: fmtNet(etat.c + Rr, 4) });
    }
    return M_('sConvInconnu', { K: D.K + 1 });
  }

  // ===========================================================================
  //  Le panneau : le raisonnement et le verdict
  // ===========================================================================
  // Le verdict : { classe: 'conv' | 'div' | 'aucune', html, sous }
  function verdict() {
    const D = etat.D, mode = etat.mode, cat = etat.Fo.cat, ct = texCentre();
    if (D.erreur) return { classe: 'aucune', html: M_('vSansSerie', { c: ct }), sous: '' };
    if (D.polynome !== null) return { classe: 'conv', html: M_('vPolynome', { d: D.polynome }), sous: '' };
    const numerique = !cat;
    if (mode === 'convergence') {
      if (numerique) return { classe: 'aucune', html: echapper(t('vNum')), sous: M_('vNum3Sous') };
      if (D.egale === false) return { classe: 'div', html: M_('vPlate3'), sous: M_('vPlate3Sous') };
      if (D.R === Infinity) return { classe: 'conv', html: M_('vTout'), sous: '' };
      return { classe: 'conv', html: M_('vIntervalle', { I: texIntervalle() }), sous: M_('vIntervalleSous') };
    }
    const pos = positionX0(), T = restesX0();
    if (numerique) {
      let sous = 'vNumInconnuSous';
      if (pos === 'centre') return { classe: 'conv', html: M_('vCentre'), sous: '' };
      if (pos === 'dedans') sous = Number.isFinite(T.f) && Math.abs(T.R[D.K]) <= 1e-6 * (1 + Math.abs(T.f)) ? 'vNumConvSous' : 'vNumInconnuSous';
      else if (pos === 'dehors') sous = 'vNumDivSous';
      else if (pos === 'bord') sous = 'vNumBordSous';
      return { classe: 'aucune', html: echapper(t('vNum')), sous: M_(sous) };
    }
    if (pos === 'centre') return { classe: 'conv', html: M_('vCentre'), sous: '' };
    if (D.egale === false) return { classe: 'div', html: M_('vPlate'), sous: M_('vPlateSous') };
    if (pos === 'dedans') return { classe: 'conv', html: M_('vConvX0'), sous: M_(D.R === Infinity ? 'vConvX0SousTout' : 'vConvX0Sous') };
    if (pos === 'dehors') return { classe: 'div', html: M_('vDivX0'), sous: M_(Number.isFinite(T.f) ? 'vDivX0Sous' : 'vDivX0SousSansF') };
    const e = pos === 'bordG' ? D.ext.g : D.ext.d;
    if (e === true) return { classe: 'conv', html: M_('vBordConv'), sous: '' };
    if (e === false) return { classe: 'div', html: M_('vBordDiv'), sous: '' };
    return { classe: 'aucune', html: M_('vBordInconnu'), sous: M_('vBordInconnuSous') };
  }
  // Les étapes : [{ html, cible, attention }]
  function etapes() {
    const D = etat.D, Fo = etat.Fo, cat = Fo.cat, ct = texCentre();
    if (D.erreur) return [];
    const deCatalogue = (Rz) => L(Rz).map((s, i) => ({ html: rendreTexte(s), cible: Rz.cibles ? Rz.cibles[i] : null, attention: Rz.attention === i }));
    if (cat) {
      if (etat.c === 0) return deCatalogue(D.polynome !== null && cat.raisonNaturel ? cat.raisonNaturel : cat.raison0);
      if (D.polynome !== null) return [{ html: M_('gPolynome', { d: D.polynome }), cible: 'f' }, { html: M_('gPolynomeFin', { d: D.polynome }), cible: 's' }];
      if (cat.raisonC) return deCatalogue(cat.raisonC);
      return [{ html: M_('gcCoefs', { c: ct }), cible: 'coefs' }, { html: M_('gcEntiere'), cible: 'intervalle' }, { html: M_('gcConclusion'), cible: 'f' }];
    }
    if (D.polynome !== null) return [{ html: M_('gPolynome', { d: D.polynome }), cible: 'f' }, { html: M_('gPolynomeFin', { d: D.polynome }), cible: 's' }];
    // une fonction au choix : des valeurs, pas une démonstration
    const ex = [];
    for (let k = 0; k <= 3; k++) { const q = texCoef(k); ex.push('a_{' + k + '} ' + (q.exact ? '= ' : '\\approx ') + q.tex); }
    const res = [{ html: M_(exactsAffiches() ? 'gCoefsExact' : 'gCoefsNum', { ex: ex.join(', \\; ') }), cible: 'coefs' }];
    if (D.Rmode === 'estime') res.push({ html: D.R === Infinity ? M_('gRayonInfini') : M_('gRayon', { K: D.K + 1, R: fmtCourt(D.R, 2) }), cible: 'intervalle' });
    else res.push({ html: M_('gRayonInconnu', { K: D.K + 1 }), cible: 'intervalle' });
    if (Number.isFinite(D.ecart)) {
      const bon = D.ecart <= 1e-6;
      res.push({ html: M_(bon ? 'gSomme' : 'gSommeNon', { K: D.K, e: fmtCourt(Math.max(D.ecart, 1e-16), 1) }), cible: 'f', attention: !bon });
    }
    return res;
  }
  let cleRaison = null;
  function majRaisonnement() {
    const D = etat.D, mode = etat.mode;
    const cle = [etat.Fo.src, etat.c, etat.m, etat.langue, D.erreur].join('|');
    if (cle !== cleRaison) {
      const E = etapes();
      el.etapes.innerHTML = E.map((e) => '<li class="' + (e.cible ? 'lie' : '') + (e.attention ? ' attention' : '') + '"' + (e.cible ? ' data-cible="' + e.cible + '"' : '') + '>' + e.html + '</li>').join('');
      el.etapes.hidden = !E.length;
      cleRaison = cle;
    }
    const Vd = verdict();
    const html = Vd.html + (Vd.sous ? '<span class="sous">' + Vd.sous + '</span>' : '');
    if (el.verdict.dataset.cle !== Vd.classe + html) {
      el.verdict.className = 'verdict ' + Vd.classe;
      el.verdict.innerHTML = html;
      el.verdict.dataset.cle = Vd.classe + html;
    }
    let info = '';
    if (!D.erreur) info = mode === 'polynomes' ? M_('iPolynomes') : mode === 'convergence' ? M_('iConvergence') : M_(etat.geoSuite && etat.geoSuite.V.w ? 'iReste' : 'iResteSeul');
    el.infoSuite.hidden = !info;
    el.infoSuite.innerHTML = info;
  }

  // ===========================================================================
  //  Tout redessiner
  // ===========================================================================
  function dessiner() {
    dessinerCourbes();
    dessinerSuite();
    majTitres();
  }
  function majCommande() {
    const nMax = etat.D.erreur ? N_MAX : etat.D.nMax;
    el.curseurN.max = nMax;
    el.curseurN.value = etat.n;
    el.valN.textContent = String(etat.n);
    el.btnNMoins.disabled = etat.n <= 0;
    el.btnNPlus.disabled = etat.n >= nMax;
    const sans = !!etat.D.erreur;
    el.curseurN.disabled = sans;
    el.btnAdditionner.disabled = sans;
  }
  function majOnglets() {
    el.onglets.forEach((b) => b.setAttribute('aria-selected', b.dataset.mode === etat.mode ? 'true' : 'false'));
  }
  function appliquerAccent() {
    const a = etat.accent || '';
    // la courbe (haut) ou la suite (bas), selon la cible
    el.courbes.dataset.accent = a === 'coefs' && etat.mode === 'convergence' ? '' : a;
    el.suite.dataset.accent = a === 'coefs' || a === 'suite' ? 'coefs' : '';
  }
  function majTout() {
    ajusterVueN();
    majCommande();
    majOnglets();
    dessiner();
    majPanneauTest();
    majRaisonnement();
    majURLDiffere();
  }

  // ===========================================================================
  //  Charger une fonction, changer le centre, le paramètre
  // ===========================================================================
  function montrerErreur(e, zone) {
    const code = e && e.code ? e.code : 'interne';
    const cible = zone === 'c' ? el.erreurC : el.erreur, champ = zone === 'c' ? el.champC : el.champFonction;
    cible.innerHTML = tErreur(zone === 'c' && code === 'vide' ? 'centre' : code, e && e.details);
    cible.hidden = false;
    champ.classList.add('invalide');
    if (zone !== 'c') el.apercu.classList.add('perime');
  }
  function cacherErreur(zone) {
    if (zone === 'c') { el.erreurC.hidden = true; el.champC.classList.remove('invalide'); return; }
    el.erreur.hidden = true;
    el.champFonction.classList.remove('invalide');
  }
  // Le centre : un nombre ou une expression sans x (1/2, pi/2) ; renvoie false si elle est invalide
  function definirCentre(src) {
    let Cst;
    try { Cst = S.evaluerConstante(String(src).trim() || '0'); } catch (e) {
      if (!(e instanceof S.ErreurFormule)) throw e;
      montrerErreur(e.code === 'constante' || e.code === 'variable' ? e : { code: 'centre' }, 'c');
      return false;
    }
    if (Math.abs(Cst.v) > 1e6) { montrerErreur({ code: 'centre' }, 'c'); return false; }
    etat.c = Cst.v === 0 ? 0 : Cst.v;                         // pas de −0
    etat.cSrc = String(src).trim() || '0';
    etat.cQ = Cst.q;
    etat.cArbre = Cst.arbre;
    cacherErreur('c');
    return true;
  }
  // Les réglages de départ d'une fonction : degré, point x_0, ε
  function reglagesDepart() {
    const cat = etat.Fo.cat, D = etat.D, c = etat.c;
    etat.n = cat ? cat.nDefaut : 4;
    etat.eps = cat && cat.epsDefaut ? cat.epsDefaut : 0.1;
    if (cat && c === 0) etat.x0 = cat.x0Defaut;
    else {
      // à mi-chemin du bord de l'intervalle de convergence, arrondi à un chiffre (R ≈ 6,28 → 3)
      const demi = D && Number.isFinite(D.R) && D.R > 0 ? +(0.5 * D.R).toPrecision(1) : 1;
      etat.x0 = +(c + demi).toPrecision(6);
    }
  }
  // opts : { c (texte du centre), m, garderC }
  function chargerFonction(src, opts) {
    const o = opts || {};
    let Fo;
    try { Fo = construireFonction(src); } catch (e) {
      if (!(e instanceof S.ErreurFormule)) throw e;
      montrerErreur(e);
      return false;
    }
    arreterAddition();
    etat.Fo = Fo;
    etat.src = Fo.src;
    if (Fo.avecM) {
      if (Number.isFinite(o.m)) etat.m = o.m;
      else if (Fo.cat && Fo.cat.param) etat.m = Fo.cat.param.defaut;
      else if (!Number.isFinite(etat.m)) etat.m = 0.5;
    }
    if (o.c !== undefined) { if (!definirCentre(o.c)) definirCentre('0'); }
    else if (!o.garderC) definirCentre('0');
    calculerCentre();
    reglagesDepart();
    if (!etat.D.erreur && etat.n > etat.D.nMax) etat.n = etat.D.nMax;
    etat.vueNAuto = true;
    etat.vue = vueDefaut();
    cacherErreur();
    cleRaison = null;
    majPanneauFonction();
    majTout();
    annoncer(remplir(t('aFonction'), { f: Fo.src }));
    return true;
  }
  function choisirExemple(id) {
    const cat = C.parId(id);
    if (!cat) return;
    el.champFonction.value = cat.src;
    chargerFonction(cat.src, { c: '0' });
  }
  // Nouveau centre. opts.glisse : pendant un glissement (la vue ne bouge pas)
  function changerCentre(src, opts) {
    if (!definirCentre(src)) return false;
    arreterAddition();
    calculerCentre();
    if (!etat.D.erreur && etat.n > etat.D.nMax) etat.n = etat.D.nMax;
    if (!(opts && opts.glisse) && (etat.c <= etat.vue.xmin || etat.c >= etat.vue.xmax)) etat.vue = vueDefaut();
    cleRaison = null;
    majPanneauFonction();
    majTout();
    return true;
  }
  function changerParametre(m) {
    if (!Number.isFinite(m)) return;
    etat.m = m;
    arreterAddition();
    calculerCentre();
    if (!etat.D.erreur && etat.n > etat.D.nMax) etat.n = etat.D.nMax;
    cleRaison = null;
    majPanneauFonction();
    majTout();
  }

  // ===========================================================================
  //  Onglet, degré, point x_0, ε
  // ===========================================================================
  function changerMode(mode) {
    if (!MODES.includes(mode) || mode === etat.mode) return;
    arreterAddition();
    const avant = etat.mode;
    etat.mode = mode;
    etat.vueNAuto = true;
    // l'onglet du reste a sa propre échelle verticale
    if (mode === 'reste' || avant === 'reste') etat.vue = vueDefaut();
    majTout();
  }
  function changerN(n, opts) {
    n = clamp(Math.round(n), 0, etat.D && !etat.D.erreur ? etat.D.nMax : N_MAX);
    if (!Number.isFinite(n) || n === etat.n) return;
    const avant = etat.n;
    etat.n = n;
    clearTimeout(changerN.m);
    etat.flash = opts && opts.ajout && n === avant + 1 && !REDUIT ? { de: avant } : null;
    if (etat.flash) changerN.m = setTimeout(() => { etat.flash = null; }, 700);
    majTout();
    annoncer(remplir(t('aDegre'), { n }));
  }
  function changerX0(x) {
    if (!Number.isFinite(x)) return;
    const v = etat.vue;
    etat.x0 = clamp(x, v.xmin, v.xmax);
    cacheRestes = null;
    dessiner();
    majPanneauTest();
    majRaisonnement();
    majURLDiffere();
  }
  function changerEps(e) {
    if (!(e > 0)) return;
    etat.eps = clamp(e, EPS_MIN, EPS_MAX);
    dessiner();
    majPanneauTest();
    majRaisonnement();
    majURLDiffere();
  }

  // ===========================================================================
  //  « Additionner les termes » : de P_0 au degré courant, un terme à la fois
  // ===========================================================================
  function lancerAddition() {
    if (etat.addition) { arreterAddition(); return; }
    if (etat.D.erreur) return;
    const fin = etat.n >= 2 ? etat.n : Math.min(etat.D.nMax, 8);
    etat.addition = { fin, delai: 620, prochain: 0 };
    el.btnAdditionner.classList.add('en-cours');
    el.btnAdditionner.innerHTML = '■&nbsp;<span>' + echapper(t('arreter')) + '</span>';
    changerN(0);
    if (MODE_TEST || REDUIT) { changerN(fin); arreterAddition(); return; }
    etat.addition.prochain = performance.now() + 620;
    requestAnimationFrame(pasAddition);
  }
  function pasAddition(maintenant) {
    const A = etat.addition;
    if (!A) return;
    if (maintenant >= A.prochain) {
      const n = etat.n + 1;
      changerN(n, { ajout: true });
      if (n >= A.fin) { arreterAddition(); return; }
      A.delai = Math.max(150, A.delai * 0.9);
      A.prochain = maintenant + A.delai;
    }
    requestAnimationFrame(pasAddition);
  }
  function arreterAddition() {
    if (!etat.addition) return;
    etat.addition = null;
    el.btnAdditionner.classList.remove('en-cours');
    el.btnAdditionner.innerHTML = '▶&nbsp;<span data-i18n="additionner">' + (TRAD[etat.langue].additionner || TRAD.fr.additionner) + '</span>';
  }
  // Pendant un geste (zoom, déplacement) : la majoration numérique sur une grille grossière, puis affinée
  function marquerGeste() {
    if (etat.mode !== 'reste' || !etat.Fo || (etat.Fo.cat && etat.Fo.cat.supCoef)) return;
    etat.grossier = true;
    clearTimeout(etat.affinage);
    etat.affinage = setTimeout(() => {
      etat.grossier = false;
      dessiner();
      majPanneauTest();
    }, 260);
  }

  // ===========================================================================
  //  Souris : survol, glisser (centre c, point x_0, ε, n, déplacement), molette, clic
  // ===========================================================================
  function posDans(svgEl, ev) {
    const r = svgEl.getBoundingClientRect();
    return { x: ev.clientX - r.left, y: ev.clientY - r.top };
  }
  function indexProche(xs, x) {
    let lo = 0, hi = xs.length - 1;
    while (hi - lo > 1) { const mi = (lo + hi) >> 1; if (xs[mi] < x) lo = mi; else hi = mi; }
    return Math.abs(xs[lo] - x) <= Math.abs(xs[hi] - x) ? lo : hi;
  }
  // Arrondi « propre » d'une abscisse glissée : le pas dépend de la largeur de la vue
  function arrondiVue(x, finesse) {
    const pas = S.pasJoli(etat.vue.xmax - etat.vue.xmin, finesse || 200);
    return Number((Math.round(x / pas) * pas).toPrecision(12));
  }
  // Ce que l'on saisit sur le graphe du haut
  function priseCourbes(p) {
    const g = etat.geoCourbes;
    if (!g) return null;
    const Xc = g.X(etat.c);
    if (Xc > g.x0 - 2 && Xc < g.x1 + 2) {
      if (Math.abs(p.x - Xc) <= 11 && Math.abs(p.y - g.y0) <= 13) return { type: 'c' };
      if (Math.abs(p.x - Xc) <= 30 && p.y >= g.y0 - 48 && p.y <= g.y0 - 24) return { type: 'c' };
    }
    if (p.x < g.x0 - 4 || p.x > g.x1 + 4 || p.y < g.y1 - 4 || p.y > g.y0 + 4) return null;
    if (etat.D.erreur) return null;
    if (etat.mode !== 'convergence' && Number.isFinite(etat.x0) && Math.abs(p.x - g.X(etat.x0)) <= 8) return { type: 'x0' };
    if (etat.mode === 'reste' && (Math.abs(p.y - g.Y(etat.eps)) <= 7 || Math.abs(p.y - g.Y(-etat.eps)) <= 7)) return { type: 'eps' };
    return null;
  }
  function brancherCourbes() {
    const svgEl = el.courbes;
    svgEl.addEventListener('pointerdown', (ev) => {
      if (ev.button !== 0) return;
      const p = posDans(svgEl, ev), pr = priseCourbes(p);
      svgEl.setPointerCapture(ev.pointerId);
      etat.glisse = pr ? Object.assign({ svg: svgEl }, pr) : { type: 'pan', svg: svgEl, depart: p, vue: Object.assign({}, etat.vue), bouge: false };
      svgEl.classList.add('glisse');
      cacherBulle();
      etat.survol = null;
      majSurvol();
    });
    svgEl.addEventListener('pointermove', (ev) => {
      const p = posDans(svgEl, ev), G_ = etat.glisse, g = etat.geoCourbes;
      if (!g) return;
      if (G_ && G_.svg === svgEl) {
        if (G_.type === 'c') {
          const x = arrondiVue(g.xDe(clamp(p.x, g.x0, g.x1)), 100);
          if (x !== etat.c) changerCentre(String(x), { glisse: true });
        } else if (G_.type === 'x0') changerX0(arrondiVue(g.xDe(p.x), 400));
        else if (G_.type === 'eps') changerEps(Math.abs(g.yDe(p.y)));
        else if (G_.type === 'pan') {
          const dx = p.x - G_.depart.x, dy = p.y - G_.depart.y;
          if (Math.abs(dx) + Math.abs(dy) > 4) G_.bouge = true;
          if (G_.bouge) {
            const v = G_.vue, ddx = -dx / g.ex, ddy = ev.pointerType === 'touch' ? 0 : dy / g.ey;
            etat.anim = null;
            etat.vue = { xmin: v.xmin + ddx, xmax: v.xmax + ddx, ymin: v.ymin + ddy, ymax: v.ymax + ddy };
            svgEl.classList.add('deplace');
            marquerGeste();
            dessiner();
            majCurseurX0();
          }
        }
        return;
      }
      // survol
      const pr = priseCourbes(p);
      svgEl.classList.toggle('sur-poignee', !!pr && (pr.type === 'c' || pr.type === 'x0'));
      svgEl.classList.toggle('sur-bande', !!pr && pr.type === 'eps');
      const dedans = p.x >= g.x0 && p.x <= g.x1 && p.y >= g.y1 && p.y <= g.y0;
      if (dedans && !pr) montrerBulleCourbes(p, ev); else { cacherBulle(); if (etat.survol) { etat.survol = null; majSurvol(); } }
    });
    const fin = (ev) => {
      const G_ = etat.glisse;
      if (!G_ || G_.svg !== svgEl) return;
      etat.glisse = null;
      svgEl.classList.remove('glisse', 'deplace');
      if (G_.type === 'pan' && !G_.bouge && ev.type === 'pointerup' && etat.mode !== 'convergence' && !etat.D.erreur) {
        // un clic : le point x_0
        const g = etat.geoCourbes, p = posDans(svgEl, ev);
        if (p.x >= g.x0 && p.x <= g.x1 && p.y >= g.y1 && p.y <= g.y0) changerX0(arrondiVue(g.xDe(p.x), 400));
      } else if (G_.type === 'c') { majURLDiffere(); dessiner(); }
    };
    svgEl.addEventListener('pointerup', fin);
    svgEl.addEventListener('pointercancel', fin);
    svgEl.addEventListener('pointerleave', () => {
      if (etat.glisse) return;
      cacherBulle();
      if (etat.survol) { etat.survol = null; majSurvol(); }
    });
    svgEl.addEventListener('wheel', (ev) => {
      ev.preventDefault();
      const g = etat.geoCourbes, p = posDans(svgEl, ev);
      const f = Math.exp(clamp(ev.deltaY, -120, 120) * 0.0022);
      zoomer(f, ev.shiftKey ? 1 : f, g.xDe(p.x), g.yDe(p.y));
    }, { passive: false });
    svgEl.addEventListener('dblclick', () => recadrer(false));
  }
  function montrerBulleCourbes(p, ev) {
    const g = etat.geoCourbes, G = cacheGrille, Dn = donnees, n = etat.n, D = etat.D;
    if (!G || !Dn) return;
    const i = indexProche(G.xs, g.xDe(p.x)), x = G.xs[i];
    const lignes = [K_('x = ' + fmtCourt(x, 4))];
    const f = Dn.F[i];
    let hors = false;
    if (D.erreur) {
      lignes.push(Number.isFinite(f) ? K_('f(x) \\approx ' + fmtCourt(f, 5)) : '<span class="petit">' + M_('bHorsDomaine') + '</span>');
    } else if (etat.mode === 'reste') {
      const r = Dn.reste[i], b = Dn.borne[i];
      if (Number.isFinite(r)) { lignes.push(K_('R_{' + n + '}(x) \\approx ' + fmtCourt(r, 4))); hors = Math.abs(r) >= etat.eps; }
      else lignes.push('<span class="petit">' + M_('bHorsDomaine') + '</span>');
      if (Number.isFinite(b)) lignes.push('<span class="petit">' + M_('bBorne', { b: fmtCourt(b, 3) }) + '</span>');
    } else {
      const cur = Dn.cur[i];
      lignes.push(K_('P_{' + n + '}(x) \\approx ' + fmtCourt(cur, 5)));
      if (Number.isFinite(f)) {
        lignes.push(K_('f(x) \\approx ' + fmtCourt(f, 5)));
        lignes.push('<span class="petit">' + K_('|R_{' + n + '}(x)| \\approx ' + fmtCourt(Math.abs(f - cur), 3)) + '</span>');
      } else lignes.push('<span class="petit">' + M_('bHorsDomaine') + '</span>');
    }
    el.bulle.className = 'bulle' + (hors ? ' echec' : '');
    el.bulle.innerHTML = lignes.join('<br>');
    el.bulle.hidden = false;
    placerBulle(ev);
    etat.survol = { x };
    majSurvol();
  }
  function placerBulle(ev) {
    const zone = el.zone.getBoundingClientRect();
    const bw = el.bulle.offsetWidth, bh = el.bulle.offsetHeight;
    let left = ev.clientX - zone.left + 16, top = ev.clientY - zone.top + 14;
    if (left + bw > zone.width - 6) left = ev.clientX - zone.left - bw - 16;
    if (top + bh > zone.height - 6) top = ev.clientY - zone.top - bh - 12;
    el.bulle.style.left = Math.max(4, left) + 'px';
    el.bulle.style.top = Math.max(4, top) + 'px';
  }
  function cacherBulle() { el.bulle.hidden = true; }

  // Le graphe du bas
  function priseSuite(p) {
    const S_ = etat.geoSuite;
    if (!S_ || etat.D.erreur) return null;
    const g = S_.g;
    if (p.y < g.y1 - 12 || p.y > g.y0 + 10) return null;
    if (Math.abs(p.x - g.X(etat.n)) <= 9) return { type: 'n' };
    if (S_.V.niveau != null && !S_.V.message && Math.abs(p.y - S_.E.Y(S_.V.niveau)) <= 7) return { type: 'eps' };
    return null;
  }
  function brancherSuite() {
    const svgEl = el.suite;
    svgEl.addEventListener('pointerdown', (ev) => {
      if (ev.button !== 0) return;
      const p = posDans(svgEl, ev), pr = priseSuite(p);
      svgEl.setPointerCapture(ev.pointerId);
      etat.glisse = pr ? Object.assign({ svg: svgEl }, pr) : { type: 'pan', svg: svgEl, depart: p, vue: Object.assign({}, etat.vueN), bouge: false };
      svgEl.classList.add('glisse');
      cacherBulle();
    });
    svgEl.addEventListener('pointermove', (ev) => {
      const p = posDans(svgEl, ev), G_ = etat.glisse, S_ = etat.geoSuite;
      if (!S_) return;
      const g = S_.g;
      if (G_ && G_.svg === svgEl) {
        if (G_.type === 'n') { arreterAddition(); changerN(Math.round(g.kDe(p.x))); }
        else if (G_.type === 'eps') changerEps(S_.E.inv(clamp(p.y, g.y1, g.y0)));
        else if (G_.type === 'pan') {
          const dx = p.x - G_.depart.x;
          if (Math.abs(dx) > 4) G_.bouge = true;
          if (G_.bouge) {
            const larg = G_.vue.b - G_.vue.a;
            const a = clamp(G_.vue.a - dx / g.w, -0.6, Math.max(-0.6, K_COEF + 0.6 - larg));
            etat.vueN = { a, b: a + larg };
            etat.vueNAuto = false;
            svgEl.classList.add('deplace');
            dessinerSuite();
          }
        }
        return;
      }
      const pr = priseSuite(p);
      svgEl.classList.toggle('sur-ligne-v', !!pr && pr.type !== 'eps');
      svgEl.classList.toggle('sur-ligne-h', !!pr && pr.type === 'eps');
      const k = Math.round(g.kDe(p.x));
      const dedans = p.x >= g.x0 && p.x <= g.x1 && p.y >= g.y1 - 8 && p.y <= g.y0 && k >= S_.deb && k <= S_.fin && !etat.D.erreur;
      const ks = dedans ? k : null;
      if (ks !== etat.survolK) { etat.survolK = ks; dessinerSuite(); }
      if (ks !== null && !pr) montrerBulleSuite(ks, ev); else cacherBulle();
    });
    const fin = (ev) => {
      const G_ = etat.glisse;
      if (!G_ || G_.svg !== svgEl) return;
      etat.glisse = null;
      svgEl.classList.remove('glisse', 'deplace');
      if (G_.type === 'pan' && !G_.bouge && ev.type === 'pointerup' && etat.geoSuite && !etat.D.erreur) {
        // un clic : le degré n
        const g = etat.geoSuite.g, p = posDans(svgEl, ev), k = Math.round(g.kDe(p.x));
        if (p.x >= g.x0 && p.x <= g.x1) { arreterAddition(); changerN(k); }
      }
    };
    svgEl.addEventListener('pointerup', fin);
    svgEl.addEventListener('pointercancel', fin);
    svgEl.addEventListener('pointerleave', () => {
      if (etat.glisse) return;
      if (etat.survolK !== null) { etat.survolK = null; dessinerSuite(); }
      cacherBulle();
    });
    svgEl.addEventListener('wheel', (ev) => {
      ev.preventDefault();
      const g = etat.geoSuite.g, p = posDans(svgEl, ev);
      zoomerN(Math.exp(clamp(ev.deltaY, -120, 120) * 0.0022), g.kDe(p.x));
    }, { passive: false });
    svgEl.addEventListener('dblclick', () => { etat.vueNAuto = true; ajusterVueN(); dessinerSuite(); });
  }
  function montrerBulleSuite(k, ev) {
    const S_ = etat.geoSuite, V = S_.V, mode = etat.mode;
    const v = V.v[k];
    const val = (x) => (x === Infinity ? '= +\\infty' : '\\approx ' + fmtCourt(x, 4));
    const lignes = [];
    if (mode === 'polynomes') {
      if (!Number.isFinite(v)) { cacherBulle(); return; }
      lignes.push(K_('P_{' + k + '}(x_0) ' + val(v)));
      const T = restesX0();
      if (Number.isFinite(T.f)) lignes.push('<span class="petit">' + K_('R_{' + k + '}(x_0) ' + val(T.R[k])) + '</span>');
    } else if (mode === 'reste') {
      if (!Number.isFinite(v)) { cacherBulle(); return; }
      lignes.push(K_('|R_{' + k + '}(x_0)| ' + val(v)));
      if (V.w && Number.isFinite(V.w[k])) lignes.push('<span class="petit">' + M_('bBorne', { b: fmtCourt(V.w[k], 3) }) + '</span>');
    } else {
      // les coefficients : a_k, f^(k)(c) = k! a_k et |a_k|^(1/k)
      const q = texCoef(k), d = texDerivee(k);
      lignes.push(K_('a_{' + k + '} ' + (q.exact ? '= ' : '\\approx ') + q.tex));
      lignes.push('<span class="petit">' + K_('f^{(' + k + ')}(c) = ' + k + '! \\, a_{' + k + '} ' + (d.exact ? '= ' : '\\approx ') + d.tex) + '</span>');
      if (k >= 1) lignes.push('<span class="petit">' + (V.nuls && V.nuls[k] ? M_('bNul') : K_('|a_{' + k + '}|^{1/' + k + '} ' + val(v))) + '</span>');
    }
    el.bulle.className = 'bulle' + (V.niveau != null && !(v < V.niveau) ? ' echec' : '');
    el.bulle.innerHTML = lignes.join('<br>');
    el.bulle.hidden = false;
    placerBulle(ev);
  }

  // ===========================================================================
  //  Adresse (partage), annonces
  // ===========================================================================
  function adresse() {
    const Fo = etat.Fo, cat = Fo.cat, q = new URLSearchParams();
    q.set('lang', etat.langue);
    if (etat.mode !== 'polynomes') q.set('t', etat.mode);
    if (cat) { if (cat.id !== FONCTION_DEFAUT) q.set('s', cat.id); } else q.set('f', etat.src);
    if (etat.c !== 0) q.set('c', etat.cSrc);
    if (Fo.avecM && !(cat && cat.param && etat.m === cat.param.defaut)) q.set('m', String(etat.m));
    if (etat.n !== (cat ? cat.nDefaut : 4)) q.set('n', String(etat.n));
    const x0Defaut = cat && etat.c === 0 ? cat.x0Defaut : null;
    if (etat.mode !== 'convergence' && Number.isFinite(etat.x0) && etat.x0 !== x0Defaut) q.set('x0', String(+etat.x0.toPrecision(6)));
    if (etat.mode === 'reste' && etat.eps !== (cat && cat.epsDefaut ? cat.epsDefaut : 0.1)) q.set('eps', String(+etat.eps.toPrecision(3)));
    if (etat.log) q.set('log', '1');
    if (!etat.precedents) q.set('prec', '0');
    if (INTEGRE) q.set('embed', '1');
    if (MODE_TEST) q.set('test', '1');
    return location.pathname + '?' + q.toString() + location.hash;
  }
  function majURL() {
    try { history.replaceState(null, '', adresse()); } catch (_) { /* file:// */ }
  }
  function majURLDiffere() {
    clearTimeout(majURLDiffere.m);
    majURLDiffere.m = setTimeout(majURL, 400);
  }
  // Dans une page de mathopo.ca, le lien est celui de la page (series-taylor.html?s=…&n=…),
  // qui passe ces paramètres à l'application ; sinon, celui de l'application.
  function lienAPartager() {
    if (INTEGRE && window.parent !== window) {
      try {
        const q = new URL(adresse(), location.href).searchParams;
        q.delete('lang'); q.delete('test'); q.delete('embed');
        const s = q.toString();
        return parent.location.origin + parent.location.pathname + (s ? '?' + s : '');
      } catch (_) { /* page d'une autre origine */ }
    }
    return location.href;
  }
  async function copierLien() {
    majURL();
    const url = lienAPartager();
    try {
      await navigator.clipboard.writeText(url);
      el.btnLien.innerHTML = t('lienCopie');
      el.btnLien.classList.add('confirme');
      setTimeout(() => { el.btnLien.innerHTML = (TRAD[etat.langue].btnLien || TRAD.fr.btnLien); el.btnLien.classList.remove('confirme'); }, 1800);
    } catch (_) {
      el.btnLien.title = t('lienEchec');
    }
  }
  function annoncer(texte) {
    clearTimeout(annoncer.m);
    annoncer.m = setTimeout(() => { el.annonce.textContent = texte; }, 120);
  }

  // ===========================================================================
  //  Langue
  // ===========================================================================
  function capturerFrancais() {
    document.querySelectorAll('[data-i18n]').forEach((e) => { TRAD.fr[e.dataset.i18n] = e.innerHTML; });
    document.querySelectorAll('[data-i18n-title]').forEach((e) => { TRAD.fr['title:' + e.dataset.i18nTitle] = e.title; });
    document.querySelectorAll('[data-i18n-aria]').forEach((e) => { TRAD.fr['aria:' + e.dataset.i18nAria] = e.getAttribute('aria-label'); });
  }
  function appliquerLangue(lang) {
    etat.langue = TRAD[lang] ? lang : 'fr';
    document.documentElement.lang = etat.langue;
    const d = Object.assign({}, TRAD.fr, TRAD[etat.langue]);
    arreterAddition();
    document.querySelectorAll('[data-i18n]').forEach((e) => { const v = d[e.dataset.i18n]; if (v !== undefined) e.innerHTML = v; });
    document.querySelectorAll('[data-i18n-title]').forEach((e) => { const v = d['title:' + e.dataset.i18nTitle]; if (v !== undefined) e.title = v; });
    document.querySelectorAll('[data-i18n-aria]').forEach((e) => { const v = d['aria:' + e.dataset.i18nAria]; if (v !== undefined) e.setAttribute('aria-label', v); });
    document.title = t('titrePage');
    el.btnLangue.textContent = t('btnLangue');
    el.btnLangue.title = t('btnLangueTitre');
    rendreMaths(el.aide);
    construireExemples();
    cleEnonce = null; cleRaison = null;
    if (etat.Fo) { majPanneauFonction(); majTout(); }
  }
  function changerLangue(lang) {
    appliquerLangue(lang);
    majURLDiffere();
  }

  // ===========================================================================
  //  Événements
  // ===========================================================================
  function brancher() {
    el.onglets.forEach((b) => b.addEventListener('click', () => changerMode(b.dataset.mode)));
    el.onglets.forEach((b, i) => b.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopPropagation();
        const j = (i + (e.key === 'ArrowRight' ? 1 : MODES.length - 1)) % MODES.length;
        el.onglets[j].focus();
        changerMode(el.onglets[j].dataset.mode);
      }
    }));
    el.exemples.addEventListener('click', (e) => { const b = e.target.closest('.exemple'); if (b) choisirExemple(b.dataset.id); });

    // la formule : analysée pendant la frappe, chargée après une courte pause ou sur Entrée
    let minut = null;
    const appliquer = () => {
      const src = el.champFonction.value.trim();
      if (src === etat.src) { cacherErreur(); el.apercu.classList.remove('perime'); return; }
      chargerFonction(src, { garderC: true });
    };
    el.champFonction.addEventListener('input', () => {
      clearTimeout(minut);
      minut = setTimeout(() => {
        try { S.creerFonction(el.champFonction.value); } catch (e) { montrerErreur(e); return; }
        appliquer();
      }, 420);
    });
    el.champFonction.addEventListener('keydown', (e) => { if (e.key === 'Enter') { clearTimeout(minut); appliquer(); el.champFonction.blur(); } });

    // le centre : appliqué après une courte pause, sur Entrée ou en quittant le champ
    let minutC = null;
    const appliquerC = () => {
      const src = el.champC.value.trim() || '0';
      if (src === etat.cSrc) { cacherErreur('c'); return; }
      changerCentre(src);
    };
    el.champC.addEventListener('input', () => { clearTimeout(minutC); minutC = setTimeout(appliquerC, 520); });
    el.champC.addEventListener('keydown', (e) => { if (e.key === 'Enter') { clearTimeout(minutC); appliquerC(); el.champC.blur(); } });
    el.champC.addEventListener('blur', () => { clearTimeout(minutC); appliquerC(); if (el.erreurC.hidden) el.champC.value = etat.cSrc; });
    el.btnCZero.addEventListener('click', () => { el.champC.value = '0'; changerCentre('0'); });
    el.curseurM.addEventListener('input', () => changerParametre(+el.curseurM.value));

    el.curseurN.addEventListener('input', () => { arreterAddition(); changerN(+el.curseurN.value); });
    el.btnNMoins.addEventListener('click', () => { arreterAddition(); changerN(etat.n - 1); });
    el.btnNPlus.addEventListener('click', () => { arreterAddition(); changerN(etat.n + 1, { ajout: true }); });
    el.btnAdditionner.addEventListener('click', lancerAddition);

    el.curseurX0.addEventListener('input', () => changerX0(arrondiVue(etat.vue.xmin + (+el.curseurX0.value / 1000) * (etat.vue.xmax - etat.vue.xmin), 400)));
    el.curseurEps.addEventListener('input', () => changerEps(+epsDeCurseur(+el.curseurEps.value).toPrecision(2)));
    const versOnglet = (e) => { const b = e.target.closest('[data-mode]'); if (b) changerMode(b.dataset.mode); };
    el.verdict.addEventListener('click', versOnglet);
    el.etapes.addEventListener('click', versOnglet);

    el.btnZoomMoins.addEventListener('click', () => zoomer(1.5, 1.5));
    el.btnZoomPlus.addEventListener('click', () => zoomer(1 / 1.5, 1 / 1.5));
    el.btnRecadrer.addEventListener('click', () => recadrer(false));
    el.casePrecedents.addEventListener('change', () => { etat.precedents = el.casePrecedents.checked; majTout(); });
    el.caseLog.addEventListener('change', () => { etat.log = el.caseLog.checked; majTout(); });
    el.btnLien.addEventListener('click', copierLien);

    // les étapes du raisonnement mettent en valeur une partie des graphes
    el.etapes.addEventListener('pointerover', (e) => {
      const li = e.target.closest('li[data-cible]');
      const c = li ? li.dataset.cible : null;
      if (c !== etat.accent) { etat.accent = c; appliquerAccent(); }
    });
    el.etapes.addEventListener('pointerleave', () => { etat.accent = null; appliquerAccent(); });

    brancherCourbes();
    brancherSuite();

    el.btnAide.addEventListener('click', ouvrirAide);
    el.btnFermerAide.addEventListener('click', () => el.aide.close());
    el.aide.addEventListener('click', (e) => { if (e.target === el.aide) el.aide.close(); });
    el.btnPanneau.addEventListener('click', basculerPanneau);
    el.btnPleinEcran.addEventListener('click', () => {
      try {
        if (document.fullscreenElement) document.exitFullscreen();
        else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
      } catch (_) { /* plein écran refusé */ }
    });
    el.btnLangue.addEventListener('click', () => changerLangue(etat.langue === 'fr' ? 'en' : 'fr'));

    document.addEventListener('keydown', (e) => {
      if (el.aide.open) return;
      const cible = e.target;
      if (cible && (cible.tagName === 'INPUT' && cible.type !== 'range' && cible.type !== 'checkbox' || cible.tagName === 'TEXTAREA' || cible.isContentEditable)) return;
      if (cible && cible.type === 'range') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const mode = etat.mode;
      switch (e.key) {
        case '1': case '2': case '3': changerMode(MODES[+e.key - 1]); break;
        case 'ArrowLeft': e.preventDefault(); arreterAddition(); changerN(etat.n - 1); break;
        case 'ArrowRight': e.preventDefault(); arreterAddition(); changerN(etat.n + 1, { ajout: true }); break;
        case 'ArrowUp': case 'ArrowDown': {
          const s = e.key === 'ArrowUp' ? 1 : -1;
          if (etat.D.erreur) break;
          if (mode === 'reste') { e.preventDefault(); changerEps(+(etat.eps * (s > 0 ? 1.25 : 0.8)).toPrecision(3)); }
          else if (mode === 'polynomes') { e.preventDefault(); changerX0(arrondiVue(etat.x0 + s * (etat.vue.xmax - etat.vue.xmin) / 100, 400)); }
          break;
        }
        case 'l': case 'L': el.caseLog.checked = !el.caseLog.checked; etat.log = el.caseLog.checked; majTout(); break;
        case 's': case 'S': el.casePrecedents.checked = !el.casePrecedents.checked; etat.precedents = el.casePrecedents.checked; majTout(); break;
        case 'f': case 'F': recadrer(false); break;
        case '+': case '=': zoomer(1 / 1.5, 1 / 1.5); break;
        case '-': zoomer(1.5, 1.5); break;
        case ' ': if (cible && cible.tagName === 'BUTTON') return; e.preventDefault(); lancerAddition(); break;
        case 'Escape': arreterAddition(); break;
        case '?': ouvrirAide(); break;
        case 'p': case 'P': basculerPanneau(); break;
        default: break;
      }
    });

    const ro = window.ResizeObserver ? new ResizeObserver(redimensionner) : null;
    if (ro) { ro.observe(el.consCourbes); ro.observe(el.consSuite); }
    else window.addEventListener('resize', redimensionner);
  }
  function ouvrirAide() {
    el.aide.showModal();
    el.aide.scrollTop = 0;
    el.btnFermerAide.focus({ preventScroll: true });
  }
  function basculerPanneau() {
    document.body.classList.toggle('sans-panneau');
    el.btnPanneau.setAttribute('aria-pressed', document.body.classList.contains('sans-panneau') ? 'false' : 'true');
  }
  function redimensionner() {
    const rc = el.consCourbes.getBoundingClientRect(), rs = el.consSuite.getBoundingClientRect();
    const T = {
      courbes: { W: Math.max(220, Math.round(rc.width)), H: Math.max(150, Math.round(rc.height)) },
      suite: { W: Math.max(220, Math.round(rs.width)), H: Math.max(110, Math.round(rs.height)) },
    };
    const A = etat.tailles;
    if (T.courbes.W === A.courbes.W && T.courbes.H === A.courbes.H && T.suite.W === A.suite.W && T.suite.H === A.suite.H) return;
    etat.tailles = T;
    if (etat.Fo) { dessiner(); if (!el.apercuPoly.hidden) majPanneauTest(); }
  }

  // ===========================================================================
  //  Démarrage
  // ===========================================================================
  const params = new URLSearchParams(location.search);
  capturerFrancais();
  etat.langue = params.get('lang') === 'en' ? 'en' : 'fr';
  const t0 = params.get('t');
  if (MODES.includes(t0)) etat.mode = t0;
  rendreMaths(document.querySelector('.onglets'));
  brancher();
  redimensionner();
  appliquerLangue(etat.langue);
  {
    const s0 = params.get('s'), f0 = params.get('f');
    const cat0 = s0 ? C.parId(s0) : null;
    const src0 = cat0 ? cat0.src : (f0 || C.parId(FONCTION_DEFAUT).src);
    const m0 = parseFloat(params.get('m')), c0 = params.get('c');
    el.champFonction.value = src0;
    if (!chargerFonction(src0, { c: c0 === null ? '0' : c0, m: Number.isFinite(m0) ? clamp(m0, -50, 50) : undefined })) {
      el.champFonction.value = C.parId(FONCTION_DEFAUT).src;
      chargerFonction(el.champFonction.value);
    }
    // les autres paramètres de l'adresse
    const n0 = parseInt(params.get('n'), 10), e0 = parseFloat(params.get('eps')), x0 = parseFloat(params.get('x0'));
    if (Number.isFinite(n0)) etat.n = clamp(n0, 0, etat.D.erreur ? N_MAX : etat.D.nMax);
    if (Number.isFinite(e0) && e0 > 0) etat.eps = clamp(e0, EPS_MIN, EPS_MAX);
    if (Number.isFinite(x0)) etat.x0 = x0;
    if (params.get('log') === '1') { etat.log = true; el.caseLog.checked = true; }
    if (params.get('prec') === '0') { etat.precedents = false; el.casePrecedents.checked = false; }
    etat.vue = vueDefaut();
    if (Number.isFinite(x0)) { etat.x0 = clamp(x0, etat.vue.xmin, etat.vue.xmax); cacheRestes = null; }
    cleRaison = null;
    majTout();
  }

  // Accès pour les tests automatisés (Playwright) et la console
  window.__st = {
    etat, S, C, changerMode, choisirExemple, chargerFonction, changerCentre, changerParametre, changerN, changerX0, changerEps,
    lancerAddition, arreterAddition, recadrer, zoomer, changerLangue, rang, adresse, borneLagrange, restesX0, positionX0,
    exactsCourants, texPolynome, donnees: () => donnees, majTout, lienAPartager, verdict, etapes, degresPrecedents, borneStagne, coefNul, degreEffectif,
  };

  // ===========================================================================
  //  Tests automatiques (index.html?test=1)
  // ===========================================================================
  if (MODE_TEST) setTimeout(lancerTests, 50);
  function lancerTests() {
    const sortie = [];
    let ok = 0, ko = 0;
    const verifier = (nom, cond, detail) => {
      if (cond) ok++; else { ko++; sortie.push('✗ ' + nom + (detail !== undefined ? ' — ' + detail : '')); }
    };
    const pres = (a, b, tol) => Math.abs(a - b) <= (tol || 1e-9) * (1 + Math.abs(b));
    const classeVerdict = () => ['conv', 'div', 'aucune'].find((c) => el.verdict.classList.contains(c));
    const taper = (src, opts) => { el.champFonction.value = src; return chargerFonction(src, opts); };
    const propre = (e) => !/NaN|undefined|\[object|\{[a-zA-Z0-9]+\}|Infinity/.test(e.textContent) && !e.querySelector('.katex-error');
    const compte = (sel) => el.courbes.querySelectorAll(sel).length;
    try {
      // les tests lisent des textes en français, quelle que soit la langue de départ (elle est rétablie à la fin)
      const langueDepart = etat.langue;
      if (etat.langue !== 'fr') changerLangue('fr');

      // 1. Au départ : l'exponentielle, comme dans la figure des notes
      choisirExemple('exp');
      if (etat.mode !== 'polynomes') changerMode('polynomes');
      verifier('exp reconnue', etat.Fo.id === 'exp' && etat.c === 0);
      verifier('n = 2 et x_0 = 1,5 au départ', etat.n === 2 && etat.x0 === 1.5);
      verifier('P_2 comme dans les notes', texPolynome(2) === '1 + x + \\frac{x^{2}}{2!}', texPolynome(2));
      verifier('courbes : f, P_2, P_1, P_0', compte('.courbe-f') === 1 && compte('.courbe-s') === 2 && compte('.courbe-fantome') === 2);
      verifier('polynômes précédents : P_1, P_0', JSON.stringify(degresPrecedents(2)) === '[1,0]');
      verifier('statut : P_2(1,5) ≈ 3,625 et e^1,5 ≈ 4,4817', /3,625/.test(el.statut.textContent) && /4,4817/.test(el.statut.textContent), el.statut.textContent);
      verifier('reste en rouge', compte('.reste-seg') === 1);
      verifier('verdict : convergence en x_0', classeVerdict() === 'conv');
      verifier('aperçu : série des notes', /Notes de cours/.test(el.apercu.textContent) && el.apercu.querySelector('.katex-display'));
      verifier('coefficients exacts', exactsCourants() !== null && String(exactsCourants()[5].d) === '120');
      changerN(3);
      verifier('P_3', texPolynome(3) === '1 + x + \\frac{x^{2}}{2!} + \\frac{x^{3}}{3!}', texPolynome(3));
      changerX0(1);
      verifier('P_3(1) = 8/3', pres(restesX0().P[3], 8 / 3) && pres(restesX0().f, Math.E));
      changerN(12);
      verifier('P_12 abrégé', /\\cdots/.test(texPolynome(12, 7)) && /12!/.test(texPolynome(12, 7)), texPolynome(12, 7));
      changerN(0);
      verifier('P_0 = 1', texPolynome(0) === '1' && compte('.courbe-fantome') === 0);
      changerN(N_MAX + 5);
      verifier('degré plafonné', etat.n === N_MAX);
      // un coefficient minuscule n'est pas un coefficient nul : 1/20! ≠ 0
      changerN(20);
      verifier('exp : P_20 ≠ P_19', degreEffectif(20) === 20 && JSON.stringify(degresPrecedents(20)) === '[19,18,17]' && !/P_\{?20\}? = P/.test(el.statut.textContent), el.statut.textContent);
      verifier('exp : aucun coefficient nul', !coefNul(17) && !coefNul(40) && !coefNul(0));
      changerMode('convergence');
      verifier('exp : pas de point « nul » dans la suite |a_n|^(1/n)', el.suite.querySelectorAll('.pt.nul').length === 0 && pres(etat.geoSuite.V.v[19], Math.pow(1 / 121645100408832000, 1 / 19), 1e-9));
      changerCentre('1');
      verifier('exp en c = 1 (valeurs décimales) : P_20 complet', degreEffectif(20) === 20 && texPolynome(20, 40).includes('(x - 1)^{20}') && el.suite.querySelectorAll('.pt.nul').length === 0, texPolynome(20, 40).slice(-80));
      changerCentre('0');
      changerMode('polynomes');

      // 2. Le reste : enveloppe de Lagrange, ε, rang
      choisirExemple('exp');
      changerMode('reste');
      changerX0(1);
      verifier('reste : enveloppe et droites ±ε', compte('.bande') === 1 && compte('.bord-bande') === 2 && compte('.ligne-niveau') === 2);
      changerEps(0.5);
      verifier('rang N(0,5) = 2 en x_0 = 1', rang(0.5).N === 2, JSON.stringify(rang(0.5)));
      verifier('rang N(10⁻⁵) = 8 (calcul de e des notes)', rang(1e-5).N === 8, JSON.stringify(rang(1e-5)));
      let borneOk = true;
      for (const n of [0, 1, 2, 5, 9]) for (const x of [-2, -0.5, 0.7, 1, 2.5]) {
        const B = borneLagrange(n, x), r = Math.abs(Math.exp(x) - S.valeurPolynome(etat.D.a, n, x));
        if (!(r <= B.v * (1 + 1e-9))) borneOk = false;
      }
      verifier('exp : |R_n(x)| ≤ majoration de Lagrange', borneOk);
      verifier('exp : majoration des notes en x = 1, n = 2', pres(borneLagrange(2, 1).v, Math.E / 6));
      verifier('statut du reste', /Majoration de Lagrange/.test(el.statut.textContent) && /dès que/.test(el.statut.textContent), el.statut.textContent);
      verifier('barre de l’approximation', compte('.barre-I') === 1 && donnees.approx && donnees.approx.g < 0 && donnees.approx.d > 0);
      verifier('vue du reste : ±3ε', pres(etat.vue.ymax, 3 * 0.5) || pres(etat.vue.ymax, 1.5));
      verifier('graphe du bas : majorations', el.suite.querySelectorAll('.pt.borne').length > 3 && el.suite.querySelectorAll('.zone-ok').length === 1);
      choisirExemple('sin');
      verifier('sin : majoration |x|^(n+1)/(n+1)!', pres(borneLagrange(4, 2).v, 32 / 120));
      verifier('sin : la majoration décroît', borneStagne() === false);
      choisirExemple('log'); changerX0(-0.75);
      verifier('log, x_0 = −0,75 : la majoration croît', borneStagne() === true && /ne décroissent pas/.test(el.statut.textContent));
      changerX0(-0.4);
      verifier('log, x_0 = −0,4 : la majoration décroît', borneStagne() === false);
      choisirExemple('geometrique');
      // la forme de Lagrange ne conclut pas toujours : en x_0 = 1/2, la majoration vaut 2 pour tout n
      changerX0(0.5);
      verifier('géométrique, x_0 = 0,5 : la majoration stagne', borneStagne() === true && pres(borneLagrange(30, 0.5).v, 2) && /ne décroissent pas/.test(el.statut.textContent) && /Pourtant/.test(el.statut.textContent), el.statut.textContent);
      changerX0(0.25);
      verifier('géométrique, x_0 = 0,25 : la majoration décroît', borneStagne() === false && !/ne décroissent pas/.test(el.statut.textContent));
      changerX0(-0.75);
      verifier('géométrique, x_0 = −0,75 : la majoration décroît', borneStagne() === false && pres(borneLagrange(3, -0.75).v, Math.pow(0.75, 4)));
      changerX0(0);
      verifier('reste en x_0 = c : nul', /=\s*0\s*$/.test(el.titreCourbes.textContent) && !/≈/.test(el.titreCourbes.textContent) && /le reste est nul/.test(el.statut.textContent) && !/dès que/.test(el.statut.textContent), el.titreCourbes.textContent + ' | ' + el.statut.textContent);
      verifier('géométrique : pas de majoration au-delà de 1', borneLagrange(3, 1.5).v === Infinity && Number.isFinite(borneLagrange(3, 0.5).v));
      verifier('géométrique : majoration 1/δ^(n+2) |x|^(n+1)', pres(borneLagrange(3, 0.5).v, Math.pow(2, 5) * Math.pow(0.5, 4)));
      // majoration numérique (grille) : e^(−x²)
      choisirExemple('gauss');
      let num = true;
      for (const n of [1, 3, 6]) for (const x of [-1.5, 0.8, 2]) {
        const B = borneLagrange(n, x), r = Math.abs(Math.exp(-x * x) - S.valeurPolynome(etat.D.a, n, x));
        if (!(B.estime && r <= B.v * 1.0001)) num = false;
      }
      verifier('gauss : majoration numérique ≥ |R_n|', num);
      verifier('statut : « estimé sur une grille »', /grille/.test(el.statut.textContent), el.statut.textContent);

      // 3. L'intervalle de convergence
      changerMode('convergence');
      choisirExemple('sin');
      verifier('sin : R = +∞', etat.D.R === Infinity && etat.D.Rmode === 'exact' && classeVerdict() === 'conv');
      verifier('sin : P_5 avec factorielles', texPolynome(5) === 'x - \\frac{x^{3}}{3!} + \\frac{x^{5}}{5!}', texPolynome(5));
      verifier('sin : zone de convergence partout', compte('.zone-conv') === 1 && compte('.zone-div') === 0);
      verifier('sin : graduations en π', /π/.test(el.etiqCourbes.textContent));
      verifier('sin : coefficients pairs nuls', el.suite.querySelectorAll('.pt.nul').length >= 8);
      choisirExemple('geometrique');
      verifier('géométrique : R = 1, deux zones de divergence', etat.D.R === 1 && compte('.zone-div') === 2 && compte('.zone-conv') === 1 && compte('.bord-conv') === 2);
      verifier('géométrique : statut', /converge si/.test(el.statut.textContent) && /diverge/.test(el.statut.textContent));
      verifier('géométrique : verdict −1 < x < 1', classeVerdict() === 'conv' && /seulement|Hors de cet intervalle/.test(el.verdict.textContent));
      verifier('géométrique : |a_n|^(1/n) = 1', pres(etat.geoSuite.V.v[5], 1) && pres(etat.geoSuite.V.limite, 1));
      choisirExemple('log');
      verifier('log : P_4 sans factorielles', texPolynome(4) === 'x - \\frac{x^{2}}{2} + \\frac{x^{3}}{3} - \\frac{x^{4}}{4}', texPolynome(4));
      verifier('log : −1 < x ≤ 1', texIntervalle() === '-1 < x \\le 1', texIntervalle());
      verifier('log : extrémités', etat.D.ext.g === false && etat.D.ext.d === true && /elle converge/.test(el.statut.textContent) && /elle diverge/.test(el.statut.textContent));
      choisirExemple('lorentz');
      verifier('1/(1 + x²) : R = 1, f définie partout', etat.D.R === 1 && etat.D.comp.a === -Infinity);
      changerCentre('1');
      verifier('1/(1 + x²) en c = 1 : R = √2', pres(etat.D.R, Math.SQRT2) && compte('.zone-conv') === 1);
      verifier('R = √2 écrit exactement', texEgal(etat.D.R) === (etat.langue === 'fr' ? '= \\sqrt{2} \\approx 1{,}414' : '= \\sqrt{2} \\approx 1.414') && texIntervalle() === '1 - \\sqrt{2} < x < 1 + \\sqrt{2}' && texCondition() === '|x - 1| < \\sqrt{2}', texEgal(etat.D.R) + ' ; ' + texIntervalle() + ' ; ' + texCondition());
      changerCentre('1/2');
      verifier('R = √5/2 en c = 1/2', texValeur(etat.D.R) === '\\frac{\\sqrt{5}}{2}' && texBorne(1) === '\\frac{1}{2} + \\frac{\\sqrt{5}}{2}', texValeur(etat.D.R) + ' ; ' + texBorne(1));
      choisirExemple('geometrique'); changerCentre('pi/2');
      verifier('R non exact : ≈, extrémité 1 exacte et extrémité c + R', /^\\approx 0[{,.}]+5708$/.test(texEgal(etat.D.R)) && texBorne(-1) === '1' && texBorne(1) === 'c + R' && texCondition() === '|x - c| < R' && /c\+R/.test(el.statut.textContent.replace(/[\u200b\s]/g, '')), texEgal(etat.D.R) + ' ; ' + texBorne(-1) + ' ; ' + texCondition() + ' ; ' + el.statut.textContent);
      changerCentre('0');
      verifier('valeurs simples : exactes', texEgal(1) === '= 1' && texEgal(0.5) === '= \\frac{1}{2}' && texEgal(Infinity) === '= +\\infty' && texValeur(2) === '2' && valeurExacte(Math.sqrt(5)) && !valeurExacte(Math.PI));
      choisirExemple('plate');
      verifier('fonction plate : la série ne représente pas f', etat.D.egale === false && classeVerdict() === 'div' && etat.D.a.every((v) => v === 0));
      verifier('fonction plate : P_n = 0', texPolynome(4) === '0');
      changerCentre('1');
      verifier('fonction plate en c = 1 : R = 1', etat.D.R === 1 && etat.D.egale === true && classeVerdict() === 'conv');

      // 4. Le point x_0 et le verdict
      changerMode('polynomes');
      choisirExemple('geometrique');
      changerX0(0.5);
      verifier('géométrique, x_0 = 0,5 : convergence', positionX0() === 'dedans' && classeVerdict() === 'conv');
      etat.vue = { xmin: -3, xmax: 3, ymin: -4, ymax: 8 }; changerX0(2);
      verifier('géométrique, x_0 = 2 : divergence', positionX0() === 'dehors' && classeVerdict() === 'div');
      changerX0(-1);
      verifier('géométrique, x_0 = −1 : extrémité divergente', positionX0() === 'bordG' && classeVerdict() === 'div');
      choisirExemple('log');
      changerX0(1);
      verifier('log, x_0 = 1 : extrémité convergente', positionX0() === 'bordD' && classeVerdict() === 'conv');
      changerX0(0);
      verifier('x_0 = c', positionX0() === 'centre' && classeVerdict() === 'conv');
      choisirExemple('plate');
      verifier('fonction plate, x_0 = 2 : converge vers 0 ≠ f', classeVerdict() === 'div' && /mais vers/.test(el.verdict.textContent));

      // 5. Le centre
      choisirExemple('geometrique');
      verifier('centre invalide refusé', changerCentre('x+1') === false && !el.erreurC.hidden);
      verifier('centre 1 : f non définie', changerCentre('1') === true && etat.D.erreur === 'pole' && /pas de série|Pas de série/.test(el.verdict.textContent + el.apercu.textContent));
      verifier('sans série : le degré est désactivé', el.curseurN.disabled && el.paramX0.hidden);
      changerCentre('-1');
      verifier('géométrique en c = −1 : R = 2', etat.D.R === 2 && etat.D.erreur === null && pres(etat.D.a[3], 1 / 16));
      verifier('P_2 en c = −1 : puissances de (x + 1)', texPolynome(2).includes('(x + 1)') && texPolynome(2).includes('\\frac{1}{2}'), texPolynome(2));
      // un centre donné en décimales (saisi ou glissé) s'écrit en décimales, avec ce qui en découle
      changerCentre('0.55');
      verifier('centre décimal : 0,55 et non 11/20', centreDecimal() && texCentre() === '0{,}55' && texPuissance(2) === '(x - 0{,}55)^{2}' && texEgal(etat.D.R) === '= 0{,}45' && texIntervalle() === '0{,}1 < x < 1' && texCondition() === '|x - 0{,}55| < 0{,}45', [texCentre(), texPuissance(2), texEgal(etat.D.R), texIntervalle(), texCondition()].join(' ; '));
      verifier('centre décimal : coefficients exacts en interne, décimales à l’écran', exactsCourants() !== null && pres(etat.D.a[0], 1 / 0.45) && /^2[{,}]+222 \+ 4[{,}]+938/.test(texPolynome(2)) && !texCoef(0).exact, texPolynome(2));
      changerN(12);
      verifier('le polynôme ne déborde pas du panneau', el.apercuPoly.scrollWidth <= el.apercuPoly.clientWidth + 1, el.apercuPoly.scrollWidth + ' > ' + el.apercuPoly.clientWidth);
      changerCentre('1/3');
      verifier('le polynôme ne déborde pas (fractions)', el.apercuPoly.scrollWidth <= el.apercuPoly.clientWidth + 1 && /\\frac/.test(texPolynome(3)), el.apercuPoly.scrollWidth + ' > ' + el.apercuPoly.clientWidth);
      changerN(4); changerCentre('0.55');
      changerCentre('-0.5');
      verifier('centre −0,5', texCentre() === '-0{,}5' && texPuissance(1) === '(x + 0{,}5)' && texEgal(etat.D.R) === '= 1{,}5' && texIntervalle() === '-2 < x < 1', [texCentre(), texPuissance(1), texEgal(etat.D.R), texIntervalle()].join(' ; '));
      changerCentre('1/2');
      verifier('centre 1/2 : en fraction', !centreDecimal() && texCentre() === '\\frac{1}{2}' && texEgal(etat.D.R) === '= \\frac{1}{2}' && texIntervalle() === '0 < x < 1', [texCentre(), texEgal(etat.D.R), texIntervalle()].join(' ; '));
      changerCentre('2.0');
      verifier('centre « 2.0 » : un entier', !centreDecimal() && texCentre() === '2');
      choisirExemple('exp');
      changerCentre('1');
      verifier('exp en c = 1 : a_n = e/n!', pres(etat.D.a[3], Math.E / 6) && exactsCourants() === null);
      verifier('exp en c = 1 : raisonnement de la substitution', /Substitution/.test(el.etapes.textContent) && el.etapes.children.length === 3);
      changerCentre('pi/2');
      verifier('centre π/2', pres(etat.c, Math.PI / 2) && etat.cQ === null && /\\pi/.test(texCentre()) && /\\pi/.test(texPuissance(2)));
      choisirExemple('sin');
      changerCentre('pi/2');
      verifier('sin en π/2 : coefficients du cosinus', pres(etat.D.a[0], 1) && Math.abs(etat.D.a[1]) < 1e-15 && pres(etat.D.a[2], -0.5));
      verifier('sin en π/2 : les résidus d’arrondi sont des coefficients nuls', coefNul(1) && coefNul(3) && !coefNul(2) && degreEffectif(5) === 4 && texCoef(1).tex === '0', texPolynome(5));
      changerCentre('0');

      // 6. Le paramètre m
      choisirExemple('binome');
      verifier('binôme : m = 1/2', etat.m === 0.5 && !el.paramM.hidden && texPolynome(3) === '1 + \\frac{x}{2} - \\frac{x^{2}}{8} + \\frac{x^{3}}{16}', texPolynome(3));
      verifier('binôme : R = 1', etat.D.R === 1 && etat.D.polynome === null);
      changerX0(0.1); changerN(2);
      verifier('√1,1 ≈ 1,04875 (notes)', pres(restesX0().P[2], 1.04875, 1e-12));
      changerParametre(3);
      verifier('binôme, m = 3 : un polynôme', etat.D.polynome === 3 && etat.D.R === Infinity && classeVerdict() === 'conv' && /Newton/.test(el.etapes.textContent));
      verifier('binôme, m = 3 : P_5 = (1 + x)³', texPolynome(5) === '1 + 3 \\, x + 3 \\, x^{2} + x^{3}', texPolynome(5));
      changerParametre(-1);
      verifier('binôme, m = −1 : 1 − x + x² − …', pres(etat.D.a[3], -1) && etat.D.R === 1);

      // 7. Une fonction au choix
      verifier('sin(x)/x acceptée', taper('sin(x)/x') === true && etat.Fo.cat === null);
      verifier('sin(x)/x : coefficients exacts', exactsCourants() !== null && texPolynome(4) === '1 - \\frac{x^{2}}{6} + \\frac{x^{4}}{120}', texPolynome(4));
      verifier('sin(x)/x : rayon estimé infini', etat.D.R === Infinity && etat.D.Rmode === 'estime');
      verifier('sin(x)/x : verdict numérique', classeVerdict() === 'aucune' && /Valeurs numériques/.test(el.verdict.textContent));
      verifier('sin(x)/x : valeur en 0 comblée', pres(valeurF(0), 1));
      changerCentre('1');
      verifier('sin(x)/x en c = 1 : coefficients fiables limités', etat.D.K < K_COEF && etat.D.nMax < N_MAX && etat.D.nMax >= 8 && /virgule flottante/.test(el.noteFonction.textContent), etat.D.K);
      changerN(40);
      verifier('degré limité aux coefficients fiables', etat.n === etat.D.nMax);
      // les coefficients nuls sont exactement nuls (et non un résidu d'arrondi)
      verifier('x/(e^x − 1) : nombres de Bernoulli', taper('x/(e^x-1)') && exactsCourants() !== null && etat.D.a[3] === 0 && etat.D.a[5] === 0 && texPolynome(4) === '1 - \\frac{x}{2} + \\frac{x^{2}}{12} - \\frac{x^{4}}{720}', texPolynome(4));
      verifier('x/(e^x − 1) : R ≈ 2π', Math.abs(etat.D.R - 2 * Math.PI) < 0.2 && etat.D.Rmode === 'estime', etat.D.R);
      verifier('x/(e^x − 1) : x_0 de départ = 3', etat.x0 === 3, etat.x0);
      verifier('x/(e^x − 1) : a_3 = 0 exactement', texCoef(3).tex === '0' && texCoef(3).exact && texCoef(2).tex === '\\frac{1}{12}' && /exacts/.test(el.etapes.children[0].textContent), texCoef(3).tex + ' ' + texCoef(2).tex);
      // majorations numériques qui croissent : 1/(2 − x) en x_0 = 1,5 (la série converge pourtant : R = 2)
      taper('1/(2-x)'); changerMode('reste'); changerX0(1.5);
      verifier('1/(2 − x), x_0 = 1,5 : la majoration numérique croît', borneStagne() === true && /ne décroissent pas/.test(el.statut.textContent) && /deviennent très petits/.test(el.statut.textContent), el.statut.textContent);
      changerX0(0.5);
      verifier('1/(2 − x), x_0 = 0,5 : la majoration numérique décroît', borneStagne() === false && !/ne décroissent pas/.test(el.statut.textContent));
      changerMode('polynomes');
      verifier('tan(x) : R ≈ π/2', taper('tan(x)') && Math.abs(etat.D.R - Math.PI / 2) < 0.03 && etat.D.Rmode === 'estime');
      changerMode('convergence');
      verifier('tan(x) : zone estimée', compte('.barre-I.estime') === 1 && /estim/.test(el.titreCourbes.textContent));
      verifier('tan(x) : extrémités à la précision du rayon', /−1,6\s*<\s*x\s*<\s*1,6/.test(el.statut.textContent.replace(/\u200b/g, '')), el.statut.textContent);
      changerMode('polynomes');
      verifier('polynôme reconnu', taper('x^3-2x+1') && etat.D.polynome === 3 && classeVerdict() === 'conv' && /polynôme/.test(el.verdict.textContent));
      changerCentre('1');
      verifier('polynôme en c = 1', texPolynome(3) === '(x - 1) + 3 \\, (x - 1)^{2} + (x - 1)^{3}', texPolynome(3));
      changerN(4); changerX0(2);
      verifier('polynôme : le reste est nul dès que n ≥ 3', /le reste est nul, car/.test(el.statut.textContent), el.statut.textContent);
      changerN(2);
      verifier('polynôme : P_2 ≠ f', /le reste vaut/.test(el.statut.textContent));
      changerX0(1);
      verifier('x_0 = c : P_n(c) = f(c)', /pour tout n/.test(el.statut.textContent.replace(/\u200b/g, '')) && /le reste est nul/.test(el.statut.textContent), el.statut.textContent);
      verifier('sqrt(x) en 0 : pas de série', taper('sqrt(x)') && etat.D.erreur === 'nonLisse' && compte('.courbe-f') === 1 && compte('.courbe-s') === 0);
      changerCentre('4');
      verifier('sqrt(x) en 4 : exact', etat.D.erreur === null && texPolynome(2) === '2 + \\frac{(x - 4)}{4} - \\frac{(x - 4)^{2}}{64}', texPolynome(2));
      verifier('1/x en 0 : pas de série', taper('1/x') && etat.D.erreur === 'pole');
      verifier('log(x) en 0 : hors du domaine', taper('log(x)') && etat.D.erreur === 'horsDomaine');
      verifier('|x| en 0', taper('|x|') && etat.D.erreur === 'nonLisse');
      verifier('paramètre m dans une formule au choix', taper('sin(m x)') && etat.Fo.avecM && !el.paramM.hidden && pres(etat.D.a[1], etat.m));
      verifier('erreur : expression incomplète', taper('sin(') === false && !el.erreur.hidden && /incompl/.test(el.erreur.textContent));
      verifier('erreur : autre variable', taper('t^2') === false && /variable/.test(el.erreur.textContent));
      verifier('formule tapée = fonction du catalogue', taper('ln(1 + x)') && etat.Fo.id === 'log' && taper('exp(-x^2)') && etat.Fo.id === 'gauss');
      verifier('erreur effacée', el.erreur.hidden);

      // 8. Les applications des notes
      choisirExemple('integrale');
      verifier('∫_0^1 e^(−t²) dt ≈ 0,7468', etat.x0 === 1 && Math.abs(restesX0().f - 0.7468) < 5e-5 && /0,7468/.test(el.etapes.textContent));
      verifier('intégrale : coefficients exacts', exactsCourants() !== null && texPolynome(5) === 'x - \\frac{x^{3}}{3} + \\frac{x^{5}}{10}', texPolynome(5));
      choisirExemple('limiteSin');
      verifier('limite : a_0 = −1/6', pres(etat.D.a[0], -1 / 6) && texPolynome(2) === '-\\frac{1}{6} + \\frac{x^{2}}{120}' && pres(restesX0().P[2], -1 / 6), texPolynome(2));
      changerCentre('2');
      verifier('limite en c = 2 : coefficients stables', etat.D.K === K_COEF && Math.abs(etat.D.a[40]) < 1e-40);
      choisirExemple('limiteExp');
      verifier('limite : a_0 = 1/2', pres(etat.D.a[0], 0.5) && texPolynome(1) === '\\frac{1}{2} + \\frac{x}{6}');
      choisirExemple('gauss');
      changerMode('convergence');
      verifier('f^(10)(0) = −30 240', texDerivee(10).tex.replace(/[^0-9-]/g, '') === '-30240' && texDerivee(10).exact, texDerivee(10).tex);
      changerMode('polynomes');

      // 9. « Additionner les termes », cases, vue
      choisirExemple('sin');
      changerN(7);
      lancerAddition();
      verifier('addition : revient à n = 7', etat.n === 7 && etat.addition === null);
      el.casePrecedents.click();
      verifier('sans les polynômes précédents', compte('.courbe-fantome') === 0);
      el.casePrecedents.click();
      verifier('avec les polynômes précédents (P_5, P_3, P_1)', compte('.courbe-fantome') === 3 && JSON.stringify(degresPrecedents(7)) === '[5,3,1]');
      changerN(8);
      verifier('sin : P_8 = P_7', degreEffectif(8) === 7 && /a_\{?8\}? = 0|P_8 = P_7|car/.test(el.statut.textContent));
      const v0 = Object.assign({}, etat.vue);
      zoomer(0.5, 0.5); verifier('zoom', etat.vue.xmax - etat.vue.xmin < (v0.xmax - v0.xmin) * 0.6);
      recadrer(true); verifier('recadrer', pres(etat.vue.xmin, v0.xmin) && pres(etat.vue.ymax, v0.ymax));

      // 10. Balayage : toutes les fonctions du catalogue, tous les onglets, deux centres, deux langues
      let balayage = 0;
      const AUTRES = { exp: '1', sin: '1', cos: '-1', geometrique: '-1', log: '1', binome: '1', gauss: '1', lorentz: '1', plate: '1', integrale: '1', limiteSin: '2', limiteExp: '-1' };
      for (const lang of ['fr', 'en']) {
        changerLangue(lang);
        for (const cat of C.CATALOGUE) {
          for (const centre of ['0', AUTRES[cat.id]]) {
            choisirExemple(cat.id);
            if (centre !== '0') changerCentre(centre);
            for (const mode of MODES) {
              etat.mode = MODES[(MODES.indexOf(mode) + 1) % 3]; changerMode(mode);
              const ou = cat.id + ' / c = ' + centre + ' / ' + mode + ' / ' + lang;
              balayage++;
              verifier('balayage : pas d’erreur ' + ou, etat.D.erreur === null, etat.D.erreur);
              verifier('balayage : textes propres ' + ou, propre(el.statut) && propre(el.etapes) && propre(el.verdict) && propre(el.apercu) && propre(el.titreCourbes) && propre(el.titreSuite) && propre(el.enonce) && propre(el.infoSuite) && propre(el.noteFonction) && propre(el.legende) && propre(el.etiqCourbes) && propre(el.etiqSuite),
                [el.statut, el.etapes, el.verdict, el.apercu, el.titreCourbes, el.titreSuite, el.noteFonction, el.etiqCourbes, el.etiqSuite].map((e) => e.textContent).find((s) => /NaN|undefined|\[object|\{[a-zA-Z0-9]+\}|Infinity/.test(s)));
              verifier('balayage : trois étapes et un verdict ' + ou, el.etapes.children.length === 3 && !!classeVerdict() && el.verdict.textContent.length > 10);
              verifier('balayage : courbes ' + ou, compte('.courbe-s') === 2 && (mode === 'reste' || compte('.courbe-f') === 1) && el.suite.querySelectorAll('.pt').length > 3);
              verifier('balayage : chemins sans NaN ' + ou, !Array.from(el.courbes.querySelectorAll('path')).concat(Array.from(el.suite.querySelectorAll('path'))).some((p) => /NaN|Infinity/.test(p.getAttribute('d') || '')));
              if (mode !== 'reste') verifier('balayage : polynôme ' + ou, !el.apercuPoly.hidden && propre(el.apercuPoly) && el.apercuPoly.textContent.length > 3);
              if (mode === 'reste') {
                // la majoration de Lagrange majore bien le reste, sur la grille du graphe
                let pire = 0;
                const Dn = donnees;
                for (let i = 0; i < Dn.reste.length; i += 7) if (Number.isFinite(Dn.reste[i]) && Number.isFinite(Dn.borne[i])) pire = Math.max(pire, Math.abs(Dn.reste[i]) - Dn.borne[i] * 1.001 - 1e-12);
                verifier('balayage : |R_n| ≤ majoration ' + ou, pire <= 0, pire);
              }
            }
          }
        }
      }
      verifier('balayage complet', balayage === 2 * 12 * 2 * 3, balayage);
      changerLangue('en');
      changerMode('polynomes');
      choisirExemple('exp');
      verifier('anglais : textes', /Taylor polynomials/.test(el.titreTest.textContent + document.querySelector('.onglet').textContent) && /Lecture notes/.test(el.apercu.textContent) && document.title === 'Taylor series — UQTR');
      verifier('anglais : point décimal', /3\.625/.test(el.statut.textContent), el.statut.textContent);
      changerLangue('fr');

      // 11. L'adresse
      choisirExemple('log'); changerMode('reste'); changerN(6); changerX0(0.75); changerEps(0.01);
      let q = new URL(adresse(), location.href).searchParams;
      verifier('adresse : s, t, n, x0, eps', q.get('s') === 'log' && q.get('t') === 'reste' && q.get('n') === '6' && q.get('x0') === '0.75' && q.get('eps') === '0.01', adresse());
      taper('x e^x', { c: '1/2' });
      q = new URL(adresse(), location.href).searchParams;
      verifier('adresse : f et c', q.get('f') === 'x e^x' && q.get('c') === '1/2' && q.get('s') === null, adresse());
      choisirExemple('binome'); changerParametre(-0.5);
      verifier('adresse : m', new URL(adresse(), location.href).searchParams.get('m') === '-0.5');
      choisirExemple('exp'); changerMode('polynomes');
      q = new URL(adresse(), location.href).searchParams;
      verifier('adresse par défaut : courte', !q.get('s') && !q.get('t') && !q.get('n') && !q.get('c'), adresse());

      if (langueDepart !== 'fr') changerLangue(langueDepart);
    } catch (e) {
      ko++;
      sortie.push('ERREUR : ' + (e && e.stack ? e.stack : e));
    }
    const pre = document.getElementById('tests') || document.body.appendChild(Object.assign(document.createElement('pre'), { id: 'tests' }));
    pre.textContent = (ko ? '✗ ' : '✓ ') + ok + ' réussis, ' + ko + ' échecs\n' + sortie.join('\n');
    window.__resultatTests = { ok, ko, sortie };
  }
})();
