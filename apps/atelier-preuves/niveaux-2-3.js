/* Atelier des preuves — les niveaux de la section 2.3 (interversion de la limite et de la
   dérivée) : le théorème d'interversion (diapo2-3.tex), l'exemple de la série du logarithme, et
   les exercices théoriques T1 à T3 (exo-sols2-3.tex). Même format que niveaux.js. */
(function (G) {
  'use strict';
  const R = String.raw;
  const { T } = G.Atelier;

  const NIVEAUX = [
    {
      id: 'interversion-derivee', section: '2.3', source: 'Notes', numero: 'Théorème 2.6', titre: R`Interversion de la limite et de la dérivée`,
      enonce: R`Soient $J \subseteq \bR$ un intervalle borné (non réduit à un point) et $(f_n)$ une suite de fonctions dérivables sur $J$ (dérivées latérales aux extrémités appartenant à $J$). On suppose que (i) il existe $x_0 \in J$ tel que la suite numérique $(f_n(x_0))$ converge, et (ii) la suite des dérivées $(f_n')$ converge uniformément sur $J$ vers une fonction $g : J \ra \bR$. Alors $(f_n)$ converge uniformément sur $J$ vers une fonction $f : J \ra \bR$, la fonction $f$ est dérivable sur $J$ et $f' = g$.`,
      cadre: {
        hyp: [R`$J$ est un intervalle borné, non réduit à un point, et chaque $f_n$ est dérivable sur $J$`, R`(i) il existe $x_0 \in J$ tel que $(f_n(x_0))$ converge`, R`(ii) $f_n' \cvu g$ sur $J$`],
        pieges: [
          { t: R`$f_n \cvu f$ sur $J$`, fb: R`C'est une partie de la conclusion.` },
          { t: R`les dérivées $f_n'$ sont continues`, fb: R`Seule la dérivabilité est supposée ; la preuve utilise le théorème des accroissements finis, qui n'exige pas de dérivée continue.` },
          { t: R`$(f_n(x))$ converge pour tout $x \in J$`, fb: R`L'hypothèse (i) ne porte que sur un point $x_0$ ; la convergence partout découlera de la preuve.` },
        ],
        but: R`$(f_n)$ converge uniformément sur $J$ vers une fonction $f$, dérivable sur $J$, avec $f' = g$.`,
        autres: [
          { t: R`$f_n' \cvu f'$ sur $J$.`, fb: R`La convergence uniforme des dérivées est l'hypothèse (ii) ; et on ne sait pas encore que la limite $f$ existe, ni qu'elle est dérivable.` },
          { t: R`$(f_n)$ converge uniformément vers une fonction continue $f$.`, fb: R`Ce n'est qu'une partie du but ; l'essentiel est la dérivabilité de $f$, avec $f' = g$.` },
          { t: R`$f$ est dérivable et $f' = g$, sans rien dire de la convergence de $(f_n)$.`, fb: R`La fonction $f$ doit d'abord exister : la convergence uniforme de $(f_n)$ fait partie du but.` },
        ],
        noteBut: R`Plan des notes : (1) $(f_n)$ est uniformément de Cauchy sur $J$ ; (2) en tout $c \in J$, le taux d'accroissement de $f$ tend vers $g(c)$ (argument en $\eps / 3$). On note $\ell > 0$ la longueur de $J$.`,
      },
      etapes: [
        {
          q: R`(1) Soit $\eps > 0$. On prendra $N$ tel que, pour $m, n \geq N$, $|f_m(x_0) - f_n(x_0)| < \frac{\eps}{2}$ et $|f_m'(t) - f_n'(t)| < \delta$ pour tout $t \in J$. On majorera ensuite $|f_m(x) - f_n(x)|$ par $|f_m(x_0) - f_n(x_0)| + |f_m'(\xi) - f_n'(\xi)| \, |x - x_0|$, avec $|x - x_0| \leq \ell$. Quel $\delta > 0$ choisir ? Tapez-le en fonction de <code>eps</code> et de <code>l</code> (pour $\ell$).`,
          saisie: {
            invite: R`$\delta =$`, vars: { eps: ['eps', 'epsilon'], l: ['l', 'ell'] }, noms: { eps: R`\eps`, l: R`\ell` },
            solution: 'eps/(2 l)', faux: ['eps/2', 'eps/l', 'eps l/2', '2 eps/l'],
            tests: [
              T.vrai(R`$\delta > 0$ et $\frac{\eps}{2} + \delta \, \ell \leq \eps$, pour tous $\eps > 0$ et $\ell > 0$`, (Z) => ({ eps: Z.u(0.001, 10), l: Z.parmi([Z.u(0.001, 1), Z.u(1, 100)]) }),
                (d, c) => (d > 0 && c.eps / 2 + d * c.l <= c.eps * (1 + 1e-12)) || (d <= 0 ? R`votre nombre n'est pas $> 0$.` : R`avec $|x - x_0|$ jusqu'à $\ell$, l'écart pourrait atteindre $\frac{\eps}{2} + \delta \, \ell > \eps$.`), 300),
            ],
          },
          ecrit: (l) => R`(1) <i>Convergence uniforme de $(f_n)$.</i> Soit $\eps > 0$. ` + (l === R`\frac{\eps}{2 \, \ell}` ? ''
            : R`Tout $\delta$ tel que $0 < \delta \leq \frac{\eps}{2 \ell}$ convient, par exemple $\delta := ` + l + R`$ ; les notes prennent $\frac{\eps}{2 \ell}$. `) +
            R`La suite $(f_n(x_0))$ converge, donc elle est de Cauchy, et $(f_n')$ converge uniformément, donc elle est uniformément de Cauchy sur $J$. Il existe donc $N \in \bN$ tel que, pour tous $m, n \geq N$, $|f_m(x_0) - f_n(x_0)| < \frac{\eps}{2}$ et $|f_m'(t) - f_n'(t)| < \frac{\eps}{2 \ell}$ pour tout $t \in J$.`,
          indice: R`Il faut $\frac{\eps}{2} + \delta \, \ell \leq \eps$.`,
        },
        {
          q: R`Soient $m, n \geq N$ et $x \in J$, $x \neq x_0$. Quel outil relie $f_m - f_n$ à sa dérivée ?`,
          options: [
            { v: 'ok', t: R`Le théorème des accroissements finis, appliqué à $h := f_m - f_n$ entre $x_0$ et $x$ : il existe $\xi$ strictement entre $x_0$ et $x$ tel que $h(x) - h(x_0) = h'(\xi) \, (x - x_0)$.`, fb: R`La fonction $h$ est dérivable sur $J$, donc continue sur l'intervalle fermé d'extrémités $x_0$ et $x$, et dérivable en ses points intérieurs.` },
            { v: 'non', t: R`Le théorème fondamental du calcul : $h(x) - h(x_0) = \int_{x_0}^x h'$.`, fb: R`Il faudrait que $h'$ soit intégrable, ce qui n'est pas supposé ; les accroissements finis ne demandent que la dérivabilité.` },
            { v: 'non', t: R`La continuité uniforme de $h$ sur $J$.`, fb: R`Elle ne relierait pas $h$ à sa dérivée, qui est la seule à être contrôlée.` },
          ],
          ecrit: R`Soient $m, n \geq N$ et $x \in J$, $x \neq x_0$. La fonction $h := f_m - f_n$ est dérivable sur $J$, donc continue sur l'intervalle fermé d'extrémités $x_0$, $x$ et dérivable en ses points intérieurs. Par le théorème des accroissements finis, il existe $\xi$ strictement entre $x_0$ et $x$ tel que $\big( f_m(x) - f_n(x) \big) - \big( f_m(x_0) - f_n(x_0) \big) = \big( f_m'(\xi) - f_n'(\xi) \big) (x - x_0)$.`,
        },
        {
          q: R`Comment terminer la partie (1) ?`,
          options: [
            { v: 'ok', t: R`$|f_m(x) - f_n(x)| \leq |f_m(x_0) - f_n(x_0)| + |f_m'(\xi) - f_n'(\xi)| \, |x - x_0| < \frac{\eps}{2} + \frac{\eps}{2 \ell} \cdot \ell = \eps$, aussi pour $x = x_0$ : $(f_n)$ est uniformément de Cauchy, donc converge uniformément vers une fonction $f$ (Théorème 2.3).`, fb: R`La borne ne dépend pas de $x$.` },
            { v: 'non', t: R`La majoration montre seulement que $(f_n)$ converge simplement.`, fb: R`La borne $\eps$ ne dépend pas de $x$ : on a mieux, une suite uniformément de Cauchy.` },
            { v: 'non', t: R`On en déduit directement que $f$ est dérivable.`, fb: R`La dérivabilité de $f$ demande la partie (2) : comparer les taux d'accroissement.` },
          ],
          ecrit: R`Par l'inégalité triangulaire et $|x - x_0| \leq \ell$, $|f_m(x) - f_n(x)| \leq |f_m(x_0) - f_n(x_0)| + |f_m'(\xi) - f_n'(\xi)| \, |x - x_0| < \frac{\eps}{2} + \frac{\eps}{2 \ell} \cdot \ell = \eps$, et cette inégalité vaut aussi pour $x = x_0$. Ainsi, $(f_n)$ est uniformément de Cauchy sur $J$ ; par le critère de Cauchy uniforme, elle converge uniformément sur $J$ vers une fonction $f : J \ra \bR$.`,
        },
        {
          q: R`(2) Fixons $c \in J$ et $\eps > 0$, et $N_1$ tel que $|f_m'(t) - f_n'(t)| < \eps / 3$ pour tous $m, n \geq N_1$ et $t \in J$. Pour $x \in J$, $x \neq c$, les accroissements finis donnent $\big| \big( f_m(x) - f_m(c) \big) - \big( f_n(x) - f_n(c) \big) \big| < \frac{\eps}{3} \, |x - c|$. Que donnent le passage à la limite $m \ra \infty$, puis la division par $|x - c|$ ?`,
          options: [
            { v: 'ok', t: R`$\Big| \frac{f(x) - f(c)}{x - c} - \frac{f_n(x) - f_n(c)}{x - c} \Big| \leq \frac{\eps}{3}$ pour tout $n \geq N_1$ et tout $x \in J \setminus \{ c \}$.`, fb: R`Le taux d'accroissement de $f$ est proche de celui de $f_n$, uniformément en $x$. C'est l'inégalité (1) des notes.` },
            { v: 'non', t: R`$|f'(c) - f_n'(c)| \leq \frac{\eps}{3}$ pour tout $n \geq N_1$.`, fb: R`On ne sait pas encore que $f$ est dérivable : c'est ce qu'on démontre. On compare les taux d'accroissement.` },
            { v: 'non', t: R`$\Big| \frac{f(x) - f(c)}{x - c} - \frac{f_n(x) - f_n(c)}{x - c} \Big| < \frac{\eps}{3}$, avec une inégalité stricte.`, fb: R`Le passage à la limite ne conserve que les inégalités larges.` },
          ],
          ecrit: R`(2) <i>Dérivabilité de $f$.</i> Fixons $c \in J$ et soit $\eps > 0$. Comme ci-dessus, il existe $N_1 \in \bN$ tel que $|f_m'(t) - f_n'(t)| < \eps / 3$ pour tous $m, n \geq N_1$ et tout $t \in J$. Soient $x \in J$, $x \neq c$, et $m, n \geq N_1$. Le théorème des accroissements finis, appliqué à $f_m - f_n$ entre $c$ et $x$, donne $\big| \big( f_m(x) - f_m(c) \big) - \big( f_n(x) - f_n(c) \big) \big| < \frac{\eps}{3} \, |x - c|$. Faisons $m \ra \infty$, puis divisons par $|x - c|$ : $\Big| \frac{f(x) - f(c)}{x - c} - \frac{f_n(x) - f_n(c)}{x - c} \Big| \leq \frac{\eps}{3}$ pour tout $n \geq N_1$ et tout $x \in J \setminus \{ c \}$. (1)`,
        },
        {
          q: R`Remettez la fin de la démonstration dans l'ordre. Touchez les lignes pour les ajouter ; certaines sont des pièges.`,
          ordre: {
            lignes: [
              { id: 'n2', t: R`Par (ii), il existe $N_2 \in \bN$ tel que $|f_n'(c) - g(c)| < \eps / 3$ pour tout $n \geq N_2$. Fixons $n := \max \{ N_1, N_2 \}$.`, req: [] },
              { id: 'delta', t: R`Comme $f_n$ est dérivable en $c$, il existe $\delta > 0$ tel que $\Big| \frac{f_n(x) - f_n(c)}{x - c} - f_n'(c) \Big| < \eps / 3$ pour tout $x \in J$ avec $0 < |x - c| < \delta$. (2)`, req: ['n2'] },
              { id: 'tri', t: R`Pour un tel $x$, l'inégalité triangulaire, (1), (2) et le choix de $N_2$ donnent $\Big| \frac{f(x) - f(c)}{x - c} - g(c) \Big| < \frac{\eps}{3} + \frac{\eps}{3} + \frac{\eps}{3} = \eps$.`, req: ['delta'] },
              { id: 'fin', t: R`Ainsi, $f$ est dérivable en $c$ (dérivée latérale si $c$ est une extrémité de $J$), avec $f'(c) = g(c)$. $\square$`, req: ['tri'] },
            ],
            pieges: [
              { id: 'p1', t: R`Comme $f_n'(c) \ra g(c)$ et $f_n'(c) \ra f'(c)$, on a $f'(c) = g(c)$.`, fb: R`On ne sait pas encore que $f'(c)$ existe, ni que $f_n'(c) \ra f'(c)$ : c'est exactement ce qu'il faut démontrer.` },
              { id: 'p2', t: R`Il existe $\delta > 0$ tel que $\Big| \frac{f_n(x) - f_n(c)}{x - c} - f_n'(c) \Big| < \eps / 3$ pour tout $n$ et tout $x$ avec $0 < |x - c| < \delta$.`, fb: R`La dérivabilité de chaque $f_n$ donne un $\delta$ qui dépend de $n$ ; c'est pourquoi on fixe d'abord un seul indice $n$.` },
            ],
          },
          ecrit: null,
          indice: R`D'abord fixer l'indice $n$ (avec $N_2$), puis le $\delta$ de la dérivabilité de ce $f_n$, puis l'argument en $\eps / 3$.`,
        },
      ],
    },

    {
      id: 'log-par-derivees', section: '2.3', source: 'Exemple', apres: 'Théorème 2.6', titre: R`La série du logarithme`,
      enonce: R`Pour $x \in (-1, 1)$, considérons $g_n(x) := \sum_{k=1}^n \frac{x^k}{k}$ et $G(x) := \lim_n g_n(x)$. Montrer que $G$ est bien définie et dérivable sur $(-1, 1)$, avec $G'(x) = \frac{1}{1 - x}$, puis que $G(x) = - \log (1 - x)$.`,
      cadre: {
        hyp: [R`$g_n(x) = \sum_{k=1}^n \frac{x^k}{k}$ pour $x \in (-1, 1)$ et $n \in \bN$`],
        pieges: [
          { t: R`$G(x) = - \log (1 - x)$`, fb: R`C'est ce qu'on veut établir.` },
          { t: R`$g_n \cvu G$ sur $(-1, 1)$`, fb: R`Rien de tel n'est supposé ; on travaillera sur les intervalles $[-r, r]$, avec $0 < r < 1$.` },
          { t: R`la suite $(g_n(x))$ converge pour tout $x \in (-1, 1)$`, fb: R`Ce n'est pas supposé : le Théorème 2.6 le donnera.` },
        ],
        but: R`$G$ est bien définie et dérivable sur $(-1, 1)$, avec $G'(x) = \frac{1}{1 - x}$ ; et $G(x) = - \log (1 - x)$ pour tout $x \in (-1, 1)$.`,
        autres: [
          { t: R`$g_n' \cvu \frac{1}{1 - x}$ sur $(-1, 1)$.`, fb: R`C'est faux sur $(-1, 1)$ tout entier (près de $1$, l'écart $\frac{|x|^n}{1 - x}$ n'est pas borné), et ce n'est qu'un outil : le but est l'identification de $G$.` },
          { t: R`$G(x) = \log (1 - x)$ pour tout $x \in (-1, 1)$.`, fb: R`Attention au signe : $G'(x) = \frac{1}{1 - x}$, alors que $\big( \log (1 - x) \big)' = - \frac{1}{1 - x}$.` },
        ],
      },
      etapes: [
        {
          q: R`(i) En quel point $x_0$ la suite $(g_n(x_0))$ converge-t-elle à coup sûr ?`,
          options: [
            { v: 'ok', t: R`En $x_0 = 0$ : $g_n(0) = 0 \ra 0$.`, fb: R`L'hypothèse (i) du Théorème 2.6 est satisfaite, sur tout intervalle contenant $0$.` },
            { v: 'detour', t: R`En $x_0 = - \frac{1}{2}$, par le test des séries alternées.`, fb: R`C'est juste, mais demande un argument ; en $0$, c'est immédiat.` },
            { v: 'non', t: R`En $x_0 = 1$.`, fb: R`Le point $1$ n'est pas dans $(-1, 1)$, et $g_n(1)$ diverge (série harmonique).` },
          ],
          ecrit: R`(i) <i>Convergence en un point.</i> On a $g_n(0) = 0 \ra 0$.`,
        },
        {
          q: R`(ii) Calculez $g_n'(x) = \sum_{k=1}^n x^{k-1}$ sous forme fermée (somme géométrique). Tapez <code>x</code> et <code>n</code>.`,
          saisie: {
            invite: R`$g_n'(x) =$`, vars: { x: ['x'], n: ['n'] },
            solution: '(1 - x^n)/(1 - x)', faux: ['(1 - x^(n+1))/(1 - x)', '1/(1 - x)', 'x^(n-1)', '(1 - x^n)/(1 + x)'],
            tests: [
              T.egal(R`Votre expression égale $\sum_{k=1}^n x^{k-1}$, pour $x \in (-1, 1)$`, (Z) => ({ x: Z.u(-0.99, 0.99), n: Z.i(1, 40) }), (c) => {
                let s = 0;
                for (let k = 1; k <= c.n; k++) s += Math.pow(c.x, k - 1);
                return s;
              }, 200, 1e-9),
            ],
          },
          ecrit: R`(ii) <i>Convergence des dérivées.</i> Un calcul direct donne $g_n'(x) = \sum_{k=1}^n x^{k-1} = 1 + x + \cdots + x^{n-1} = \frac{1 - x^n}{1 - x}$.`,
          indice: R`$1 + x + \cdots + x^{n-1} = \frac{1 - x^n}{1 - x}$ pour $x \neq 1$.`,
        },
        {
          q: R`Soient $0 < r < 1$ et $|x| \leq r$. Majorez $\big| g_n'(x) - \frac{1}{1 - x} \big| = \frac{|x|^n}{1 - x}$ par une quantité qui ne dépend pas de $x$. Tapez <code>r</code> et <code>n</code>.`,
          saisie: {
            invite: R`$\Big| g_n'(x) - \frac{1}{1 - x} \Big| \leq$`, vars: { r: ['r'], n: ['n'] },
            interdites: { x: 'Le majorant ne doit pas dépendre de x.' },
            solution: 'r^n/(1 - r)', faux: ['r^n/(1 + r)', 'r^n', '1/(1 - r)'],
            tests: [
              T.majore(R`$\frac{|x|^n}{1 - x} \leq$ votre majorant, pour $|x| \leq r$`, (Z) => {
                const r = Z.u(0.01, 0.99);
                return { r, n: Z.i(1, 40), _x: Z.parmi([r, -r, Z.u(-r, r)]) };
              }, (c) => Math.pow(Math.abs(c._x), c.n) / (1 - c._x), 400),
              T.fn(R`Votre majorant tend vers $0$ lorsque $n \ra \infty$`, (Z) => ({ r: Z.u(0.05, 0.95) }), (f, c) => {
                const v = f({ r: c.r, n: 5000 });
                return (Number.isFinite(v) && Math.abs(v) < 1e-6) || R`votre majorant ne tend pas vers $0$ : la convergence ne serait pas uniforme.`;
              }, 20),
            ],
          },
          ecrit: R`Pour $0 < r < 1$ et $|x| \leq r$, nous avons $\Big| g_n'(x) - \frac{1}{1 - x} \Big| = \frac{|x|^n}{1 - x} \leq \frac{r^n}{1 - r} \ra 0$, donc $g_n' \cvu \frac{1}{1 - x}$ sur $[-r, r]$, pour tout $0 < r < 1$.`,
          indice: R`Pour $|x| \leq r$ : $|x|^n \leq r^n$ et $1 - x \geq 1 - r > 0$.`,
        },
        {
          q: R`Que donne le Théorème 2.6 ?`,
          options: [
            { v: 'ok', t: R`Pour chaque $r \in (0, 1)$, avec $J = [-r, r]$ : $(g_n)$ converge sur $[-r, r]$ (donc $G$ est bien définie), et $G$ est dérivable sur $(-r, r)$, avec $G'(x) = \lim_n g_n'(x) = \frac{1}{1 - x}$. Comme $r$ est arbitraire, c'est vrai sur $(-1, 1)$.`, fb: R`On applique le théorème sur chaque $[-r, r]$, puis on fait varier $r$.` },
            { v: 'non', t: R`On l'applique directement avec $J = (-1, 1)$.`, fb: R`Les dérivées ne convergent pas uniformément sur $(-1, 1)$ tout entier : il faut se placer sur $[-r, r]$.` },
            { v: 'non', t: R`On peut dériver sans justification : $g_n$ est une somme finie.`, fb: R`Chaque $g_n$ est une somme finie, mais $G$ est une limite : c'est l'interversion de la limite et de la dérivée qui demande le théorème.` },
          ],
          ecrit: R`<i>Conclusion.</i> Pour chaque $r \in (0, 1)$, le Théorème 2.6 avec $J = [-r, r]$ garantit que $(g_n)$ converge sur $[-r, r]$ (donc $G$ est bien définie) et que $G$ est dérivable sur $(-r, r)$. Comme $r$ était arbitraire, $G$ est dérivable sur $(-1, 1)$ et $G'(x) = \lim_{n \ra \infty} g_n'(x) = \frac{1}{1 - x}$ pour $-1 < x < 1$.`,
        },
        {
          q: R`<i>Identification de $G$.</i> Posons $H(x) := G(x) + \log (1 - x)$ pour $x \in (-1, 1)$. Que conclure ?`,
          options: [
            { v: 'ok', t: R`$H'(x) = \frac{1}{1 - x} - \frac{1}{1 - x} = 0$ sur l'intervalle $(-1, 1)$, donc $H$ est constante : $H(x) = H(0) = G(0) + \log 1 = 0$, d'où $G(x) = - \log (1 - x)$.`, fb: R`Par exemple, en $x = \frac{1}{2}$ : $\sum_{k \geq 1} \frac{1}{k \, 2^k} = \log 2$.` },
            { v: 'non', t: R`$H' = 0$, donc $H = 0$.`, fb: R`Une dérivée nulle sur un intervalle donne une fonction constante ; il faut l'évaluer en un point, ici $0$, pour trouver cette constante.` },
            { v: 'non', t: R`$H'(x) = \frac{2}{1 - x}$, donc $H$ n'est pas constante.`, fb: R`Attention au signe : $\big( \log (1 - x) \big)' = \frac{-1}{1 - x}$, par la dérivation en chaîne.` },
          ],
          ecrit: R`<i>Identification de $G$.</i> Posons $H(x) := G(x) + \log (1 - x)$ pour $x \in (-1, 1)$. Par la règle de dérivation en chaîne, $H$ est dérivable et $H'(x) = \frac{1}{1 - x} + \frac{-1}{1 - x} = 0$. Une fonction de dérivée nulle sur un intervalle est constante : $H(x) = H(0) = G(0) + \log 1 = 0$. Ainsi, $\lim_{n \ra \infty} \sum_{k=1}^n \frac{x^k}{k} = - \log (1 - x)$ pour tout $x \in (-1, 1)$. $\square$`,
        },
      ],
    },

    {
      id: 'hypotheses-interversion', section: '2.3', source: 'Exercice T1', titre: R`Les hypothèses du théorème`,
      enonce: R`(a) Avec $f_n(x) := n$ sur $[0, 1]$, montrer que l'hypothèse (i) du Théorème 2.6 ne peut pas être omise. (b) Avec $f_n(x) := x / n$ sur $\bR$, montrer que, si $J$ n'est pas borné, la suite $(f_n)$ peut converger simplement sans converger uniformément sur $J$, les autres hypothèses et conclusions restant vraies.`,
      cadre: {
        hyp: [R`en (a) : $f_n(x) = n$ pour $x \in [0, 1]$`, R`en (b) : $f_n(x) = x / n$ pour $x \in \bR$`],
        pieges: [
          { t: R`en (a) : l'hypothèse (i) du Théorème 2.6 est satisfaite`, fb: R`C'est justement elle qui manque : $(f_n(x)) = (n)$ ne converge en aucun point.` },
          { t: R`en (b) : l'intervalle $J = \bR$ est borné`, fb: R`$\bR$ n'est pas borné : c'est tout le point de (b).` },
        ],
        but: R`(a) Toutes les hypothèses sauf (i) sont satisfaites, et la conclusion est fausse. (b) Toutes les hypothèses sauf « $J$ borné » sont satisfaites ; $(f_n)$ converge simplement, mais pas uniformément, sur $\bR$, et les autres conclusions restent vraies.`,
        autres: [
          { t: R`(a) et (b) : le Théorème 2.6 est faux.`, fb: R`Le théorème est vrai ; les exemples montrent que ses hypothèses ne peuvent pas être omises.` },
          { t: R`(a) La suite $(f_n')$ ne converge pas uniformément. (b) La limite simple n'est pas dérivable.`, fb: R`En (a), $f_n' = 0$ converge uniformément : c'est (i) qui manque. En (b), la limite est la fonction nulle, dérivable.` },
        ],
      },
      etapes: [
        {
          q: R`(a) Pour $f_n(x) := n$ sur $[0, 1]$, quelles hypothèses du Théorème 2.6 sont satisfaites ?`,
          options: [
            { v: 'ok', t: R`$f_n' = 0$ converge uniformément vers $g = 0$ : (ii) est satisfaite. Mais $(f_n(x)) = (n)$ n'est bornée en aucun point : (i) ne l'est pas, et $(f_n)$ ne converge pas.`, fb: R`Sans (i), la conclusion tombe : l'hypothèse (i) ne peut pas être omise.` },
            { v: 'non', t: R`L'hypothèse (i) est satisfaite en $x_0 = 0$.`, fb: R`$f_n(0) = n$ n'est pas bornée, donc ne converge pas.` },
            { v: 'non', t: R`L'hypothèse (ii) n'est pas satisfaite.`, fb: R`$f_n' = 0$ pour tout $n$ : la suite des dérivées converge uniformément vers $0$.` },
          ],
          ecrit: R`(a) Pour $f_n(x) := n$ sur $[0, 1]$, chaque $f_n$ est dérivable, avec $f_n' = 0$, et $(f_n')$ converge uniformément vers $g = 0$ : l'hypothèse (ii) est satisfaite. Mais, pour tout $x \in [0, 1]$, la suite $(f_n(x)) = (n)$ n'est pas bornée, donc ne converge pas : l'hypothèse (i) n'est satisfaite en aucun point, et la conclusion « $(f_n)$ converge uniformément » est fausse. L'hypothèse (i) ne peut donc pas être omise.`,
        },
        {
          q: R`(b) Pour $f_n(x) := x / n$ sur $\bR$, calculez $\lVert f_n' - 0 \rVert_{\bR}$. Tapez <code>n</code> pour $n$.`,
          saisie: {
            invite: R`$\lVert f_n' - 0 \rVert_{\bR} =$`, vars: { n: ['n'] },
            interdites: { x: 'La norme uniforme est un nombre : elle ne dépend pas de x.' },
            solution: '1/n', faux: ['0', 'n', '1/n^2'],
            tests: [
              T.egal(R`Votre expression égale $\sup_{x \in \bR} |f_n'(x)|$`, (Z) => ({ n: Z.i(1, 1000) }), (c) => 1 / c.n, 100),
            ],
          },
          ecrit: R`(b) Pour $f_n(x) := x / n$ sur $J = \bR$, chaque $f_n$ est dérivable, avec $f_n'(x) = 1 / n$ ; on a $\lVert f_n' - 0 \rVert_{\bR} = \frac{1}{n} \ra 0$, donc $f_n' \cvu 0$ sur $\bR$ (hypothèse (ii)), et $f_n(0) = 0$ converge (hypothèse (i)).`,
          indice: R`La dérivée de $x \mapsto \frac{x}{n}$ est constante.`,
        },
        {
          q: R`La suite $(f_n)$ converge-t-elle uniformément sur $\bR$ ?`,
          options: [
            { v: 'ok', t: R`Non : elle converge simplement vers $f \equiv 0$ (dérivable, avec $f' = 0 = \lim f_n'$), mais, avec $x_n := n$, on a $\lVert f_n - 0 \rVert_{\bR} \geq f_n(x_n) = 1$ pour tout $n$.`, fb: R`Seule la conclusion « convergence uniforme » tombe lorsque $J$ n'est pas borné.` },
            { v: 'non', t: R`Oui, par le Théorème 2.6.`, fb: R`Le théorème demande un intervalle $J$ borné, ce que $\bR$ n'est pas.` },
            { v: 'non', t: R`Non, car la limite simple n'est pas dérivable.`, fb: R`La limite est la fonction nulle, dérivable : les autres conclusions restent vraies.` },
          ],
          ecrit: R`La suite $(f_n)$ converge simplement vers $f \equiv 0$ (pour $x$ fixé, $x / n \ra 0$), la fonction $f$ est dérivable et $f' = 0 = \lim_n f_n'$ : les autres conclusions restent vraies. Cependant, la convergence n'est pas uniforme sur $\bR$ : avec $x_n := n$, on a $\lVert f_n - 0 \rVert_{\bR} \geq f_n(x_n) = 1$ pour tout $n$, donc $\lVert f_n - 0 \rVert_{\bR} \nra 0$. La conclusion « convergence uniforme sur $J$ » peut donc être en défaut lorsque $J$ n'est pas borné. $\square$`,
        },
      ],
    },

    {
      id: 'derivees-secondes', section: '2.3', source: 'Exercice T2', titre: R`Dérivées secondes`,
      enonce: R`Soient $f_n : [a, b] \ra \bR$ deux fois dérivables. On suppose que $(f_n(x_0))$ et $(f_n'(x_1))$ convergent pour certains $x_0, x_1 \in [a, b]$, et que $(f_n'')$ converge uniformément sur $[a, b]$ vers une fonction $h$. Montrer que $(f_n)$ converge uniformément sur $[a, b]$ vers une fonction $f$ deux fois dérivable, avec $f'' = h$.`,
      cadre: {
        hyp: [R`chaque $f_n : [a, b] \ra \bR$ est deux fois dérivable`, R`$(f_n(x_0))$ et $(f_n'(x_1))$ convergent, pour certains $x_0, x_1 \in [a, b]$`, R`$f_n'' \cvu h$ sur $[a, b]$`],
        pieges: [
          { t: R`$(f_n')$ converge uniformément sur $[a, b]$`, fb: R`Ce n'est pas supposé : ce sera la première application du théorème.` },
          { t: R`$x_0 = x_1$`, fb: R`Les deux points peuvent différer ; chaque application du théorème utilise le sien.` },
          { t: R`les dérivées secondes $f_n''$ sont continues`, fb: R`Seule leur existence est supposée.` },
        ],
        but: R`$(f_n)$ converge uniformément sur $[a, b]$ vers une fonction $f$ deux fois dérivable, avec $f'' = h$.`,
        autres: [
          { t: R`$(f_n'')$ converge uniformément vers $f''$.`, fb: R`La convergence uniforme de $(f_n'')$ est l'hypothèse ; et on ne sait pas encore que $f$ existe, ni qu'elle est deux fois dérivable.` },
          { t: R`$(f_n')$ converge uniformément vers une fonction dérivable.`, fb: R`C'est une étape (la première application du théorème), pas le but.` },
        ],
        noteBut: R`On applique deux fois le Théorème 2.6 sur l'intervalle borné $J := [a, b]$ : d'abord à $(f_n')$, puis à $(f_n)$.`,
      },
      etapes: [
        {
          q: R`Première application : à quelle suite appliquer le Théorème 2.6 ?`,
          options: [
            { v: 'ok', t: R`À $(f_n')$ : les $f_n'$ sont dérivables, $(f_n'(x_1))$ converge, et $(f_n')' = f_n'' \cvu h$ ; donc $f_n' \cvu \varphi$ sur $[a, b]$, avec $\varphi$ dérivable et $\varphi' = h$.`, fb: R`Les trois hypothèses portent sur la suite $(f_n')$ et sur ses dérivées $(f_n'')$.` },
            { v: 'non', t: R`À $(f_n)$, avec $(f_n(x_0))$ convergente.`, fb: R`Il faudrait savoir que $(f_n')$ converge uniformément, ce qui n'est pas supposé : c'est la première application, à $(f_n')$, qui le donne.` },
            { v: 'non', t: R`À $(f_n'')$, qui converge uniformément.`, fb: R`Le théorème demande la convergence uniforme des dérivées de la suite étudiée ; pour $(f_n'')$, ce seraient les dérivées troisièmes.` },
          ],
          ecrit: R`<i>Première application, à la suite $(f_n')$.</i> Les fonctions $f_n'$ sont dérivables sur $[a, b]$ (car les $f_n$ sont deux fois dérivables), la suite $(f_n'(x_1))$ converge par hypothèse, et $(f_n'') = ((f_n')')$ converge uniformément sur $[a, b]$ vers $h$. Par le Théorème 2.6, $(f_n')$ converge uniformément sur $[a, b]$ vers une fonction $\varphi$, dérivable sur $[a, b]$, avec $\varphi' = h$.`,
        },
        {
          q: R`Seconde application ?`,
          options: [
            { v: 'ok', t: R`À $(f_n)$ : les $f_n$ sont dérivables, $(f_n(x_0))$ converge, et $f_n' \cvu \varphi$ (première étape) ; donc $f_n \cvu f$ sur $[a, b]$, avec $f$ dérivable et $f' = \varphi$.`, fb: R`La première étape fournit exactement l'hypothèse (ii) qui manquait.` },
            { v: 'non', t: R`À $(f_n')$, une seconde fois, avec le point $x_0$.`, fb: R`La première application a déjà tout dit de $(f_n')$ ; il reste à passer à $(f_n)$.` },
          ],
          ecrit: R`<i>Seconde application, à la suite $(f_n)$.</i> Les $f_n$ sont dérivables sur $[a, b]$, la suite $(f_n(x_0))$ converge par hypothèse, et $(f_n')$ converge uniformément sur $[a, b]$ vers $\varphi$ (première étape). Par le Théorème 2.6, $(f_n)$ converge uniformément sur $[a, b]$ vers une fonction $f$, dérivable sur $[a, b]$, avec $f' = \varphi$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`La fonction $f' = \varphi$ est dérivable, donc $f$ est deux fois dérivable, et $f'' = \varphi' = h$.`, fb: R`Les deux applications du théorème s'enchaînent.` },
            { v: 'non', t: R`$f'' = h$, car $f_n'' \ra f''$.`, fb: R`On ne sait pas a priori que $f_n'' \ra f''$ ; c'est la chaîne $f' = \varphi$, $\varphi' = h$ qui le donne.` },
          ],
          ecrit: R`<i>Conclusion.</i> La fonction $f' = \varphi$ est dérivable, donc $f$ est deux fois dérivable, et $f'' = \varphi' = h$. $\square$`,
        },
      ],
    },

    {
      id: 'derivees-bornees-limite', section: '2.3', source: 'Exercice T3', titre: R`Dérivées bornées`,
      enonce: R`Soient $K > 0$ et $f_n : [a, b] \ra \bR$ dérivables, avec $|f_n'(x)| \leq K$ pour tout $n$ et tout $x \in [a, b]$, et telles que $f_n \ra f$ simplement sur $[a, b]$. Montrer que $|f(x) - f(y)| \leq K \, |x - y|$ pour tous $x, y \in [a, b]$.`,
      cadre: {
        hyp: [R`$K > 0$ et chaque $f_n : [a, b] \ra \bR$ est dérivable, avec $|f_n'(x)| \leq K$ pour tous $n$ et $x \in [a, b]$`, R`$f_n \ra f$ simplement sur $[a, b]$`],
        pieges: [
          { t: R`$f_n \cvu f$ sur $[a, b]$`, fb: R`Seule la convergence simple est supposée (la convergence uniforme est vraie, mais c'est l'exercice D2).` },
          { t: R`$f$ est dérivable, avec $|f'| \leq K$`, fb: R`Rien de tel n'est supposé ; $f$ n'est même pas forcément dérivable.` },
          { t: R`$|f(x) - f(y)| \leq K \, |x - y|$ pour tous $x, y$`, fb: R`C'est la conclusion.` },
        ],
        but: R`$|f(x) - f(y)| \leq K \, |x - y|$ pour tous $x, y \in [a, b]$.`,
        autres: [
          { t: R`$f$ est dérivable et $|f'(x)| \leq K$ pour tout $x \in [a, b]$.`, fb: R`C'est plus fort, et faux en général : $\sqrt{x^2 + \frac{1}{n}}$ a des dérivées bornées par $1$ sur $[-1, 1]$, et sa limite $|x|$ n'est pas dérivable en $0$.` },
          { t: R`$|f_n(x) - f_n(y)| \leq K \, |x - y|$ pour tous $n$, $x$ et $y$.`, fb: R`C'est une étape (accroissements finis), pas le but.` },
        ],
      },
      etapes: [
        {
          q: R`Soient $x, y \in [a, b]$ avec $x \neq y$, et $n \in \bN$. Comment majorer $|f_n(x) - f_n(y)|$ ?`,
          options: [
            { v: 'ok', t: R`Par le théorème des accroissements finis : $f_n(x) - f_n(y) = f_n'(\xi_n) \, (x - y)$ pour un $\xi_n$ strictement entre $x$ et $y$, d'où $|f_n(x) - f_n(y)| \leq K \, |x - y|$.`, fb: R`La borne $K$ est commune à toutes les $f_n$.` },
            { v: 'non', t: R`Par l'inégalité triangulaire : $|f_n(x) - f_n(y)| \leq |f_n(x)| + |f_n(y)|$.`, fb: R`Cette borne ne fait pas apparaître $|x - y|$, et rien ne borne les $f_n$.` },
            { v: 'non', t: R`Par le théorème fondamental du calcul : $f_n(x) - f_n(y) = \int_y^x f_n'$.`, fb: R`Il faudrait que $f_n'$ soit intégrable, ce qui n'est pas supposé ; les accroissements finis suffisent.` },
          ],
          ecrit: R`Soient $x, y \in [a, b]$ avec $x \neq y$, et soit $n \in \bN$. La fonction $f_n$ est dérivable sur $[a, b]$, donc continue sur l'intervalle fermé d'extrémités $x$ et $y$ et dérivable en ses points intérieurs. Par le théorème des accroissements finis, il existe $\xi_n$ strictement entre $x$ et $y$ tel que $f_n(x) - f_n(y) = f_n'(\xi_n) \, (x - y)$, d'où $|f_n(x) - f_n(y)| = |f_n'(\xi_n)| \, |x - y| \leq K \, |x - y|$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Par la convergence simple, $|f_n(x) - f_n(y)| \ra |f(x) - f(y)|$ ; le passage à la limite donne $|f(x) - f(y)| \leq K \, |x - y|$ (évident si $x = y$).`, fb: R`La convergence aux deux points $x$ et $y$ suffit.` },
            { v: 'non', t: R`Par le Théorème 2.6, $f$ est dérivable et $|f'| \leq K$.`, fb: R`Le Théorème 2.6 demande la convergence uniforme des dérivées, qui n'est pas supposée.` },
            { v: 'non', t: R`On obtient $|f(x) - f(y)| < K \, |x - y|$.`, fb: R`Le passage à la limite donne une inégalité large.` },
          ],
          ecrit: R`Par la convergence simple, $f_n(x) \ra f(x)$ et $f_n(y) \ra f(y)$, donc $|f_n(x) - f_n(y)| \ra |f(x) - f(y)|$. Par passage à la limite dans l'inégalité précédente, $|f(x) - f(y)| \leq K \, |x - y|$. (Pour $x = y$, l'inégalité est évidente.) $\square$`,
        },
      ],
    },
  ];

  (G.NIVEAUX = G.NIVEAUX || []).push(...NIVEAUX);
})(typeof window !== 'undefined' ? window : globalThis);
