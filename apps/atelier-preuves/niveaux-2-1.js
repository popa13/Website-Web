/* Atelier des preuves — les niveaux de la section 2.1 (convergence simple et convergence uniforme) :
   les démonstrations des notes de cours (diapo2-1.tex), celle du Théorème 2.2 (question 9 du
   minitest 6, où elle avait été reportée), quatre exemples démontrés dans les notes, et les
   exercices théoriques T1 et T2 (exo-sols2-1.tex). Même format que niveaux.js. */
(function (G) {
  'use strict';
  const R = String.raw;
  const { T, proche } = G.Atelier;

  const NIVEAUX = [
    {
      id: 'x-sur-n-uniforme', section: '2.1', source: 'Exemple', apres: 'Définition 2.2', titre: R`$\frac{x}{n}$ converge uniformément sur $[0, 1]$`,
      enonce: R`Soit $f_n(x) := \frac{x}{n}$ sur $[0, 1]$. Montrer que $f_n \cvu 0$ sur $[0, 1]$.`,
      cadre: {
        hyp: [R`$f_n(x) = \frac{x}{n}$ pour $x \in [0, 1]$ et $n \in \bN$`],
        pieges: [
          { t: R`$f_n \cvu 0$ sur $\bR$`, fb: R`Ce n'est pas supposé, et c'est même faux : sur $\bR$, la convergence n'est pas uniforme (prendre $x = n$).` },
          { t: R`$f_n \cvu 0$ sur $[0, 1]$`, fb: R`C'est ce qu'il faut démontrer.` },
        ],
        but: R`Pour tout $\eps > 0$, il existe $N \in \bN$ tel que $\big| \frac{x}{n} - 0 \big| < \eps$ pour tout $n \geq N$ et tout $x \in [0, 1]$.`,
        autres: [
          { t: R`Pour tout $x \in [0, 1]$, $\frac{x}{n} \ra 0$.`, fb: R`C'est la convergence simple ; le but est la convergence uniforme, avec un rang commun à tous les $x$.` },
          { t: R`Pour tout $\eps > 0$ et tout $x \in [0, 1]$, il existe $N \in \bN$ tel que $\big| \frac{x}{n} \big| < \eps$ pour tout $n \geq N$.`, fb: R`Ici, le rang $N$ peut dépendre de $x$ : c'est encore la convergence simple. Dans la convergence uniforme, « $\exists N$ » vient avant « $\forall x$ ».` },
        ],
      },
      etapes: [
        {
          q: R`Soit $\eps > 0$. Majorez $|f_n(x) - 0|$ par une quantité qui ne dépend pas de $x \in [0, 1]$ et qui tend vers $0$. Tapez <code>n</code> pour $n$.`,
          saisie: {
            invite: R`$\big| \frac{x}{n} \big| \leq$`, vars: { n: ['n'] },
            interdites: { x: 'Le majorant ne doit pas dépendre de x : c’est ce qui donnera un rang N commun à tous les points.' },
            solution: '1/n', faux: ['1', 'n', '2'],
            tests: [
              T.majore(R`$\frac{x}{n} \leq$ votre majorant, pour $x \in [0, 1]$ et $n \in \bN$`, (Z) => ({ n: Z.i(1, 10000), _x: Z.parmi([1, Z.r()]) }), (c) => c._x / c.n, 300),
              T.fn(R`Votre majorant tend vers $0$ lorsque $n \ra \infty$`, () => ({}), (f) => {
                const v = f({ n: 1e8 });
                return (Number.isFinite(v) && Math.abs(v) < 1e-3) || R`votre majorant ne tend pas vers $0$ : il ne deviendra pas plus petit que $\eps$.`;
              }, 1),
            ],
          },
          ecrit: (l) => (l === R`\frac{1}{n}` ? R`Soit $\eps > 0$. Pour $x \in [0, 1]$, on a $|f_n(x) - 0| = \frac{x}{n} \leq \frac{1}{n}$.`
            : R`Soit $\eps > 0$. Pour $x \in [0, 1]$, on a $|f_n(x) - 0| = \frac{x}{n} \leq ` + l + R`$ ; les notes utilisent le majorant $\frac{1}{n}$ : $|f_n(x) - 0| \leq \frac{1}{n}$.`),
          indice: R`Sur $[0, 1]$, on a $x \leq 1$.`,
        },
        {
          q: R`Quel rang $N$ choisir ?`,
          options: [
            { v: 'ok', t: R`$N := \lfloor \frac{1}{\eps} \rfloor + 1$ : pour $n \geq N$ et $x \in [0, 1]$, $|f_n(x) - 0| \leq \frac{1}{n} \leq \frac{1}{N} < \eps$.`, fb: R`Ce rang ne dépend que de $\eps$ : la convergence est uniforme.` },
            { v: 'non', t: R`$N := \lfloor \frac{x}{\eps} \rfloor + 1$.`, fb: R`Ce rang dépend de $x$ : il ne prouve que la convergence simple.` },
            { v: 'non', t: R`$N := \lfloor \frac{1}{\eps} \rfloor$.`, fb: R`Pour $\eps = \frac{1}{2}$, on aurait $N = 2$ et $\frac{1}{N} = \frac{1}{2}$, qui n'est pas $< \eps$. Il faut $N > \frac{1}{\eps}$.` },
          ],
          ecrit: R`Posons $N := \lfloor \frac{1}{\eps} \rfloor + 1 > \frac{1}{\eps}$. Pour $n \geq N$ et $x \in [0, 1]$, on a $|f_n(x) - 0| \leq \frac{1}{n} \leq \frac{1}{N} < \eps$. Comme $x$ et $n$ étaient arbitraires, $f_n \cvu 0$ sur $[0, 1]$. $\square$`,
        },
      ],
    },

    {
      id: 'xn-non-uniforme', section: '2.1', source: 'Exemple', apres: 'Définition 2.2', titre: R`$x^n$ ne converge pas uniformément sur $[0, 1]$`,
      enonce: R`Soit $f_n(x) := x^n$ sur $[0, 1]$ ; elle converge simplement vers $f$, où $f(x) = 0$ si $0 \leq x < 1$ et $f(1) = 1$. Montrer que la convergence n'est pas uniforme sur $[0, 1]$.`,
      cadre: {
        hyp: [R`$f_n(x) = x^n$ pour $x \in [0, 1]$`, R`$f_n \ra f$ simplement sur $[0, 1]$, avec $f(x) = 0$ si $0 \leq x < 1$ et $f(1) = 1$`],
        pieges: [
          { t: R`$f_n \cvu f$ sur $[0, 1]$`, fb: R`C'est exactement ce qu'il faut réfuter.` },
          { t: R`$f$ est continue sur $[0, 1]$`, fb: R`Elle ne l'est pas : $f$ saute de $0$ à $1$ en $x = 1$.` },
          { t: R`$f_n \ra 0$ simplement sur $[0, 1]$`, fb: R`En $x = 1$, $f_n(1) = 1$ pour tout $n$ : la limite simple vaut $1$ en ce point.` },
        ],
        but: R`Il existe $\eps > 0$ tel que, pour tout $N \in \bN$, il existe $x \in [0, 1]$ et $n \geq N$ avec $|f_n(x) - f(x)| \geq \eps$.`,
        autres: [
          { t: R`Pour tout $\eps > 0$, il existe $N \in \bN$ tel que $|f_n(x) - f(x)| \geq \eps$ pour tout $n \geq N$ et tout $x \in [0, 1]$.`, fb: R`Ce n'est pas la négation de la convergence uniforme (et c'est faux : en $x = 0$, l'écart est nul). La négation de « $\forall \eps \; \exists N \; \forall x \; \forall n$ … » est « $\exists \eps \; \forall N \; \exists x \; \exists n$ … ».` },
          { t: R`Il existe $x \in [0, 1]$ tel que $f_n(x) \nra f(x)$.`, fb: R`Ce serait nier la convergence simple, qui a lieu. La convergence uniforme échoue autrement : aucun rang ne convient pour tous les $x$ à la fois.` },
          { t: R`La fonction $f$ n'est pas continue en $1$.`, fb: R`C'est vrai, et cela suffira à la section 2.2 (Corollaire 2.5) ; ici, il faut nier directement la définition.` },
        ],
      },
      etapes: [
        {
          q: R`Posons $\eps := \frac{1}{2}$ et soit $N \in \bN$ ; prenons $n := N$. Trouvez un point $x \in [0, 1)$ (donc $f(x) = 0$) tel que $|f_N(x) - f(x)| = x^N \geq \frac{1}{2}$. Tapez <code>N</code> pour $N$.`,
          saisie: {
            invite: R`$x =$`, vars: { N: ['N'] },
            solution: '(1/2)^(1/N)', faux: ['1', '1/2', '1/N', '0'],
            tests: [
              T.vrai(R`$0 \leq x < 1$ et $x^N \geq \frac{1}{2}$, pour tout $N \in \bN$`, (Z) => ({ N: Z.parmi([Z.i(1, 10), Z.i(10, 1000), Z.i(1000, 100000)]) }),
                (x, c) => (!(x >= 0 && x < 1) ? (x >= 1 ? R`en $x = 1$, on a $f(1) = 1$ et l'écart $|f_N(1) - f(1)|$ est nul : il faut $x < 1$.` : R`votre point n'est pas dans $[0, 1)$.`)
                  : (Math.pow(x, c.N) >= 0.5 * (1 - 1e-9) || R`$x^N < \frac{1}{2}$ : votre point est trop loin de $1$.`)), 300),
            ],
          },
          ecrit: (l) => R`Posons $\eps := \frac{1}{2}$ et soit $N \in \bN$. Prenons $n := N$ et $x := ` + l + R`$ : on a $0 \leq x < 1$, donc $f(x) = 0$, et $|f_N(x) - f(x)| = x^N \geq \frac{1}{2} = \eps$.` +
            (l === R`\left(\frac{1}{2}\right)^{\frac{1}{N}}` ? '' : R` (Les notes prennent $x := (\frac{1}{2})^{1/N}$, pour lequel $x^N = \frac{1}{2}$.)`),
          indice: R`Résolvez $x^N = \frac{1}{2}$ : $x$ est une racine $N$-ième.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Pour $\eps = \frac{1}{2}$, aucun rang $N$ ne convient pour tous les $x$ : la convergence n'est pas uniforme sur $[0, 1]$.`, fb: R`On a démontré la négation de la définition.` },
            { v: 'non', t: R`Il faut encore montrer que $|f_n(x) - f(x)| \geq \frac{1}{2}$ pour tout $n \geq N$.`, fb: R`La négation demande seulement un $n \geq N$ (et un $x$) qui fait échouer l'inégalité ; $n = N$ suffit.` },
            { v: 'non', t: R`Le point $x$ dépend de $N$ : le raisonnement n'est pas valable.`, fb: R`Au contraire : dans la négation, « il existe $x$ » vient après « pour tout $N$ », donc $x$ peut dépendre de $N$.` },
          ],
          ecrit: R`Ainsi, pour $\eps = \frac{1}{2}$, aucun rang $N$ ne convient pour tous les $x \in [0, 1]$ : la convergence de $(x^n)$ vers $f$ n'est pas uniforme sur $[0, 1]$. $\square$`,
        },
      ],
    },

    {
      id: 'unif-entraine-simple', section: '2.1', source: 'Notes', numero: 'Théorème 2.1', titre: R`La convergence uniforme entraîne la convergence simple`,
      enonce: R`Si $(f_n)$ converge uniformément vers $f$ sur $A$, alors $(f_n)$ converge simplement vers $f$ sur $A$.`,
      cadre: {
        hyp: [R`$(f_n)$ converge uniformément vers $f$ sur $A$`],
        pieges: [
          { t: R`$(f_n)$ converge simplement vers $f$ sur $A$`, fb: R`C'est la conclusion.` },
          { t: R`chaque $f_n$ est continue sur $A$`, fb: R`L'énoncé ne dit rien de la continuité des $f_n$.` },
          { t: R`$A$ est un intervalle fermé et borné`, fb: R`L'ensemble $A \subseteq \bR$ est quelconque.` },
        ],
        but: R`Pour tout $x \in A$, la suite numérique $(f_n(x))$ converge vers $f(x)$.`,
        autres: [
          { t: R`Pour tout $\eps > 0$, il existe $N \in \bN$ tel que $|f_n(x) - f(x)| < \eps$ pour tout $n \geq N$ et tout $x \in A$.`, fb: R`C'est la définition de la convergence uniforme : l'hypothèse.` },
          { t: R`Il existe $x \in A$ tel que $f_n(x) \ra f(x)$.`, fb: R`La convergence simple demande la convergence en chaque point de $A$, pas en un seul.` },
          { t: R`La suite $(f_n)$ converge uniformément vers $f$ sur $A$.`, fb: R`C'est l'hypothèse ; le but est la convergence simple, plus faible.` },
        ],
      },
      etapes: [
        {
          q: R`Soient $x \in A$ et $\eps > 0$. Que fournit l'hypothèse ?`,
          options: [
            { v: 'ok', t: R`Un rang $N \in \bN$ tel que $|f_n(u) - f(u)| < \eps$ pour tout $n \geq N$ et tout $u \in A$.`, fb: R`Le même rang convient en tous les points de $A$ : c'est ce que dit la convergence uniforme.` },
            { v: 'non', t: R`Un rang $N$ tel que $|f_N(u) - f(u)| < \eps$ pour tout $u \in A$, pour ce seul indice $N$.`, fb: R`La définition donne bien plus : l'inégalité pour tout $n \geq N$, pas seulement pour $n = N$.` },
            { v: 'non', t: R`Un $\delta > 0$ tel que $|f_n(u) - f_n(x)| < \eps$ dès que $|u - x| < \delta$.`, fb: R`C'est une propriété de continuité ; l'énoncé n'en parle pas.` },
          ],
          ecrit: R`Supposons que $f_n \cvu f$ sur $A$, et soient $x \in A$ et $\eps > 0$. Par la convergence uniforme, il existe $N \in \bN$ tel que $|f_n(u) - f(u)| < \eps$ pour tout $n \geq N$ et tout $u \in A$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`En particulier, pour $u = x$ : $|f_n(x) - f(x)| < \eps$ dès que $n \geq N$. Donc $f_n(x) \ra f(x)$, et ce pour tout $x \in A$.`, fb: R`C'est la démonstration des notes : on prend $u = x$.` },
            { v: 'non', t: R`Il reste à trouver un rang qui dépend de $x$.`, fb: R`Inutile : le rang $N$ convient en tous les points, donc en $x$. La convergence simple permet un rang qui dépend de $x$, mais ne l'exige pas.` },
            { v: 'non', t: R`Comme $\eps$ est arbitraire, $f_n = f$ à partir du rang $N$.`, fb: R`Le rang $N$ dépend de $\eps$ : on obtient seulement que $|f_n(x) - f(x)|$ devient plus petit que tout $\eps > 0$, c'est-à-dire la convergence.` },
          ],
          ecrit: R`En particulier, pour $u = x$, on a $|f_n(x) - f(x)| < \eps$ dès que $n \geq N$. Ainsi, $f_n(x) \ra f(x)$ pour tout $x \in A$ : $(f_n)$ converge simplement vers $f$ sur $A$. $\square$`,
        },
      ],
    },

    {
      id: 'unif-norme', section: '2.1', source: 'Notes', numero: 'Théorème 2.2', titre: R`Convergence uniforme et norme uniforme`,
      enonce: R`Soient $f_n : A \ra \bR$ ($n \in \bN$) et $f : A \ra \bR$. Alors $(f_n)$ converge uniformément vers $f$ sur $A$ si et seulement si $\lim_{n \ra \infty} \normu{f_n - f} = 0$, c'est-à-dire : pour tout $\eps > 0$, il existe $N \in \bN$ tel que $\normu{f_n - f} < \eps$ pour tout $n \geq N$ (en particulier, $f_n - f$ est bornée sur $A$ pour $n \geq N$).`,
      // La démonstration, reportée dans les notes, est celle de la question 9 du minitest 6.
      cadres: [
        {
          sens: '⇒', avant: 0,
          hyp: [R`$f_n : A \ra \bR$ ($n \in \bN$) et $f : A \ra \bR$`, R`$(f_n)$ converge uniformément vers $f$ sur $A$`],
          pieges: [
            { t: R`$\lim_{n \ra \infty} \normu{f_n - f} = 0$`, fb: R`Dans le sens ($\Ra$), c'est ce qu'il faut démontrer.` },
            { t: R`chaque $f_n - f$ est bornée sur $A$`, fb: R`Rien de tel n'est supposé ; la démonstration montrera que $f_n - f$ est bornée pour $n$ assez grand.` },
            { t: R`chaque $f_n$ est continue sur $A$`, fb: R`Les $f_n$ et $f$ sont des fonctions quelconques de $A$ dans $\bR$.` },
          ],
          but: R`$\lim_{n \ra \infty} \normu{f_n - f} = 0$ : pour tout $\eps > 0$, il existe $N \in \bN$ tel que $\normu{f_n - f} < \eps$ pour tout $n \geq N$.`,
          autres: [
            { t: R`$(f_n)$ converge uniformément vers $f$ sur $A$.`, fb: R`Dans le sens ($\Ra$), c'est l'hypothèse.` },
            { t: R`$\normu{f_n - f} < \eps$ pour tout $n \in \bN$ et tout $\eps > 0$.`, fb: R`Ce serait dire que $\normu{f_n - f} = 0$, c'est-à-dire $f_n = f$, pour tout $n$ : bien trop fort. La norme doit devenir petite à partir d'un rang.` },
            { t: R`L'énoncé entier : $f_n \cvu f$ si et seulement si $\normu{f_n - f} \ra 0$.`, fb: R`Dans le sens ($\Ra$), on suppose la convergence uniforme et on démontre seulement que $\normu{f_n - f} \ra 0$.` },
          ],
          noteBut: R`Les deux sens reposent sur la propriété du supremum : $|\varphi(x)| \leq \normu{\varphi}$ pour tout $x \in A$, et $\normu{\varphi} \leq K$ dès que $|\varphi(x)| \leq K$ pour tout $x \in A$.`,
        },
        {
          sens: '⇐', avant: 3,
          hyp: [R`$f_n : A \ra \bR$ ($n \in \bN$) et $f : A \ra \bR$`, R`$\lim_{n \ra \infty} \normu{f_n - f} = 0$`],
          pieges: [
            { t: R`$(f_n)$ converge uniformément vers $f$ sur $A$`, fb: R`Dans le sens ($\Leftarrow$), c'est ce qu'il faut démontrer.` },
            { t: R`$\normu{f_n - f} = 0$ pour tout $n$`, fb: R`L'hypothèse dit seulement que la norme tend vers $0$ ; elle peut être non nulle, et même infinie pour les premiers $n$.` },
            { t: R`chaque $f_n$ est bornée sur $A$`, fb: R`Rien de tel : seule $f_n - f$ est bornée, et seulement pour $n$ assez grand.` },
          ],
          but: R`$(f_n)$ converge uniformément vers $f$ sur $A$.`,
          autres: [
            { t: R`$\lim_{n \ra \infty} \normu{f_n - f} = 0$.`, fb: R`Dans le sens ($\Leftarrow$), c'est l'hypothèse.` },
            { t: R`$(f_n)$ converge simplement vers $f$ sur $A$.`, fb: R`C'est vrai, mais plus faible que le but : il faut un rang qui ne dépend pas de $x$.` },
            { t: R`$\lim_{n \ra \infty} \normu{f_n} = \normu{f}$.`, fb: R`Ce n'est pas le but (et ces normes peuvent être infinies). Le but est la convergence uniforme.` },
          ],
        },
      ],
      etapes: [
        {
          q: R`($\Ra$) Supposons $f_n \cvu f$ sur $A$ et soit $\eps > 0$. À quel nombre $\delta > 0$ appliquer la définition de la convergence uniforme, pour obtenir ensuite $\normu{f_n - f} < \eps$ ? Tapez-le en fonction de <code>eps</code> (pour $\eps$).`,
          saisie: {
            invite: R`$\delta =$`, vars: { eps: ['eps', 'epsilon'] }, noms: { eps: R`\eps` },
            solution: 'eps/2', faux: ['eps', '2 eps', '0', 'eps - 1'],
            tests: [
              T.vrai(R`$0 < \delta < \eps$, pour tout $\eps > 0$`, (Z) => ({ eps: Z.parmi([Z.u(1e-4, 0.01), Z.u(0.01, 1), Z.u(1, 50)]) }),
                (d, c) => (d > 0 && d < c.eps * (1 - 1e-12)) || (d <= 0 ? R`votre nombre n'est pas $> 0$ : la définition ne s'applique qu'à un nombre strictement positif.`
                  : proche(d, c.eps, 1e-12) ? R`avec $\delta = \eps$, la propriété du supremum donne seulement $\normu{f_n - f} \leq \eps$ : un supremum de nombres $< \eps$ peut valoir $\eps$.`
                    : R`votre nombre dépasse $\eps$ : on n'obtiendrait que $\normu{f_n - f} \leq \delta$, sans savoir que c'est $< \eps$.`), 300),
            ],
          },
          ecrit: (l) => R`($\Ra$) Supposons que $f_n \cvu f$ sur $A$ et soit $\eps > 0$. ` + (l === R`\frac{\eps}{2}` ? ''
            : R`Tout nombre $\delta$ tel que $0 < \delta < \eps$ convient, par exemple $\delta := ` + l + R`$ ; la démonstration prend $\delta := \eps / 2$. `) +
            R`Par la définition de la convergence uniforme, appliquée au nombre $\eps / 2 > 0$, il existe $N \in \bN$ tel que $|f_n(x) - f(x)| < \eps / 2$ pour tout $n \geq N$ et tout $x \in A$.`,
          indice: R`La propriété du supremum transforme « $|f_n(x) - f(x)| < \delta$ pour tout $x$ » en $\normu{f_n - f} \leq \delta$ : pour obtenir $< \eps$, il faut $\delta < \eps$.`,
        },
        {
          q: R`Fixons $n \geq N$. Que dire de $\normu{f_n - f}$ ?`,
          options: [
            { v: 'ok', t: R`On a $|(f_n - f)(x)| < \eps / 2$ pour tout $x \in A$ ; par la propriété du supremum, $f_n - f$ est bornée sur $A$ et $\normu{f_n - f} \leq \eps / 2 < \eps$.`, fb: R`L'inégalité stricte vient du choix de $\eps / 2$.` },
            { v: 'non', t: R`$\normu{f_n - f} < \eps / 2$, puisque chaque valeur $|f_n(x) - f(x)|$ est $< \eps / 2$.`, fb: R`Un supremum de nombres $< \eps / 2$ peut être égal à $\eps / 2$ : $\sup \{ x : 0 \leq x < 1 \} = 1$. On obtient seulement $\leq$.` },
            { v: 'non', t: R`On ne peut rien dire : $f_n - f$ n'est peut-être pas bornée sur $A$.`, fb: R`Pour $n \geq N$, elle est bornée par $\eps / 2$ sur $A$ : la norme est finie.` },
            { v: 'non', t: R`$\normu{f_n - f} = |f_n(x) - f(x)|$ pour un certain $x \in A$.`, fb: R`Le supremum n'est pas toujours atteint : $\lVert x \rVert_{(0, 1)} = 1$, sans être atteint. On n'en a pas besoin : la propriété du supremum suffit.` },
          ],
          ecrit: R`Fixons $n \geq N$. L'inégalité précédente dit que $|(f_n - f)(x)| < \eps / 2$ pour tout $x \in A$ ; par la propriété du supremum, $f_n - f$ est bornée sur $A$ et $\normu{f_n - f} \leq \eps / 2 < \eps$.`,
        },
        {
          q: R`Que vient-on de montrer ?`,
          options: [
            { v: 'ok', t: R`Pour tout $\eps > 0$, il existe $N \in \bN$ tel que $0 \leq \normu{f_n - f} < \eps$ pour tout $n \geq N$ : c'est la définition de $\lim_{n \ra \infty} \normu{f_n - f} = 0$.`, fb: R`Le sens ($\Ra$) est établi.` },
            { v: 'non', t: R`Que $\normu{f_n - f} = 0$ pour $n \geq N$.`, fb: R`On a seulement $\normu{f_n - f} < \eps$, et le rang $N$ dépend de $\eps$.` },
            { v: 'non', t: R`Que $f_n - f$ est bornée sur $A$ pour tout $n \in \bN$.`, fb: R`Seulement pour $n \geq N$ ; les premières différences peuvent ne pas être bornées.` },
          ],
          ecrit: R`Ainsi, pour tout $\eps > 0$, il existe $N \in \bN$ tel que $0 \leq \normu{f_n - f} < \eps$ pour tout $n \geq N$ : c'est dire que $\lim_{n \ra \infty} \normu{f_n - f} = 0$. Le sens ($\Ra$) est établi.`,
        },
        {
          q: R`($\Leftarrow$) Remettez la démonstration de ce sens dans l'ordre. Touchez les lignes pour les ajouter ; certaines sont des pièges.`,
          ordre: {
            lignes: [
              { id: 'rang', t: R`($\Leftarrow$) Supposons que $\lim_{n \ra \infty} \normu{f_n - f} = 0$ et soit $\eps > 0$. Par définition de cette limite, il existe $N \in \bN$ tel que $\normu{f_n - f} < \eps$ pour tout $n \geq N$.`, req: [] },
              { id: 'point', t: R`Soient $n \geq N$ et $x \in A$. Par la propriété du supremum, $|f_n(x) - f(x)| \leq \normu{f_n - f} < \eps$.`, req: ['rang'] },
              { id: 'fin', t: R`Le rang $N$ ne dépend que de $\eps$, pas de $x$ : c'est la définition de $f_n \cvu f$ sur $A$. Le sens ($\Leftarrow$) est établi, et le théorème est démontré. $\square$`, req: ['point'] },
            ],
            pieges: [
              { id: 'p1', t: R`Soient $n \geq N$ et $x \in A$. Alors $|f_n(x) - f(x)| = \normu{f_n - f}$.`, fb: R`Le supremum n'est pas atteint en tout point (ni même forcément en un point) : on a seulement $|f_n(x) - f(x)| \leq \normu{f_n - f}$.` },
              { id: 'p2', t: R`Soit $x \in A$. Il existe $N_x \in \bN$ tel que $|f_n(x) - f(x)| < \eps$ pour tout $n \geq N_x$.`, fb: R`Un rang qui dépend de $x$ ne donne que la convergence simple. L'hypothèse fournit un rang commun à tous les points.` },
            ],
          },
          ecrit: null,
          indice: R`D'abord le rang $N$ fourni par l'hypothèse, puis l'inégalité en un point, puis la conclusion.`,
        },
      ],
    },

    {
      id: 'xn-fois-1-moins-x', section: '2.1', source: 'Exemple', apres: 'Théorème 2.2', titre: R`$x^n (1 - x)$ converge uniformément sur $[0, 1]$`,
      enonce: R`Soit $f_n(x) := x^n (1 - x)$ sur $[0, 1]$. Étudier la convergence de cette suite : montrer que $f_n \cvu 0$ sur $[0, 1]$.`,
      cadre: {
        hyp: [R`$f_n(x) = x^n (1 - x)$ pour $x \in [0, 1]$ et $n \in \bN$`],
        pieges: [
          { t: R`$x^n \cvu 0$ sur $[0, 1]$`, fb: R`C'est faux : $(x^n)$ ne converge pas uniformément sur $[0, 1]$, et sa limite vaut $1$ en $x = 1$.` },
          { t: R`$f_n \cvu 0$ sur $[0, 1]$`, fb: R`C'est ce qu'il faut démontrer.` },
        ],
        but: R`La limite simple de $(f_n)$ est $0$, et $f_n \cvu 0$ sur $[0, 1]$.`,
        autres: [
          { t: R`$f_n \ra 0$ simplement sur $[0, 1]$, sans plus.`, fb: R`C'est la première étape ; il faut aussi établir que la convergence est uniforme.` },
          { t: R`La convergence n'est pas uniforme sur $[0, 1]$, comme pour $(x^n)$.`, fb: R`Le facteur $1 - x$ change tout près de $x = 1$ : la norme uniforme tend vers $0$.` },
        ],
        noteBut: R`On suit la méthode des notes : la limite simple $f$, puis la norme $\lVert f_n - f \rVert_{[0, 1]}$, puis le Théorème 2.2.`,
      },
      etapes: [
        {
          q: R`Quelle est la limite simple de $(f_n)$ sur $[0, 1]$ ?`,
          options: [
            { v: 'ok', t: R`$f \equiv 0$ : $x^n \ra 0$ si $0 \leq x < 1$, et $f_n(1) = 0$.`, fb: R`En $x = 1$, le facteur $1 - x$ est nul.` },
            { v: 'non', t: R`$f(x) = 0$ si $0 \leq x < 1$ et $f(1) = 1$, comme pour $(x^n)$.`, fb: R`En $x = 1$, le facteur $1 - x$ est nul : $f_n(1) = 0$ pour tout $n$.` },
            { v: 'non', t: R`Il n'y en a pas, car $(x^n)$ ne converge pas uniformément.`, fb: R`La convergence simple a lieu en chaque point ; la question de l'uniformité vient après.` },
          ],
          ecrit: R`<i>Limite simple :</i> $f_n(x) \ra 0$ pour tout $x \in [0, 1]$ (car $x^n \ra 0$ si $x < 1$, et $f_n(1) = 0$).`,
        },
        {
          q: R`Comme $f_n \geq 0$, on a $\lVert f_n - 0 \rVert_{[0, 1]} = \max_{[0, 1]} f_n$. Pour trouver ce maximum, calculez la dérivée $f_n'(x)$. Tapez <code>x</code> et <code>n</code>.`,
          saisie: {
            invite: R`$f_n'(x) =$`, vars: { x: ['x'], n: ['n'] },
            solution: 'x^(n-1) (n - (n+1) x)', faux: ['n x^(n-1) (1 - x)', 'n x^(n-1)', 'n x^(n-1) - x^n', 'x^(n-1) (n - x)'],
            tests: [
              T.egal(R`Votre expression égale $f_n'(x)$, pour $x \in (0, 1)$ et $n \geq 1$`, (Z) => ({ x: Z.u(0.01, 0.99), n: Z.i(1, 30) }),
                (c) => c.n * Math.pow(c.x, c.n - 1) * (1 - c.x) - Math.pow(c.x, c.n), 200),
            ],
          },
          ecrit: R`<i>Norme :</i> $f_n \geq 0$ sur $[0, 1]$ et $f_n'(x) = n x^{n-1} (1 - x) - x^n = x^{n-1} \big( n - (n + 1) x \big)$.`,
          indice: R`Dérivée d'un produit : $(x^n)' \, (1 - x) + x^n \, (1 - x)'$.`,
        },
        {
          q: R`En quel point $x_n$ la fonction $f_n$ atteint-elle son maximum sur $[0, 1]$ ? Tapez <code>n</code> pour $n$.`,
          saisie: {
            invite: R`$x_n =$`, vars: { n: ['n'] },
            solution: 'n/(n+1)', faux: ['1', '1/2', '(n-1)/n', '1/(n+1)'],
            tests: [
              T.vrai(R`$x_n \in [0, 1]$ et $f_n(x_n) = \max_{[0, 1]} f_n$`, (Z) => ({ n: Z.i(1, 80) }), (v, c) => {
                if (!(v >= 0 && v <= 1)) return R`votre point n'est pas dans $[0, 1]$.`;
                const F = (t) => Math.pow(t, c.n) * (1 - t);
                return F(v) >= F(c.n / (c.n + 1)) * (1 - 1e-9) || R`$f_n$ prend une valeur plus grande en un autre point de $[0, 1]$ (étudiez le signe de $f_n'$).`;
              }, 80),
            ],
          },
          ecrit: R`La dérivée est positive sur $[0, \frac{n}{n+1}]$ et négative sur $[\frac{n}{n+1}, 1]$ : le maximum de $f_n$ est atteint en $x_n := \frac{n}{n+1}$.`,
          indice: R`$f_n'(x) = 0$ pour $x \in (0, 1)$ lorsque $n - (n + 1) x = 0$.`,
        },
        {
          q: R`Que vaut alors $\lVert f_n - 0 \rVert_{[0, 1]}$, et comment conclure ?`,
          options: [
            { v: 'ok', t: R`$\lVert f_n - 0 \rVert_{[0, 1]} = f_n(x_n) = \big( \frac{n}{n+1} \big)^n \cdot \frac{1}{n+1} \leq \frac{1}{n+1} \ra 0$ : par le Théorème 2.2, $f_n \cvu 0$ sur $[0, 1]$.`, fb: R`Le facteur $1 - x$ « écrase » les valeurs de $x^n$ près de $1$.` },
            { v: 'non', t: R`$\lVert f_n - 0 \rVert_{[0, 1]} = \big( \frac{n}{n+1} \big)^n \ra \frac{1}{e} \neq 0$ : la convergence n'est pas uniforme.`, fb: R`Il manque le facteur $1 - x_n = \frac{1}{n+1}$, qui tend vers $0$.` },
            { v: 'non', t: R`$f_n(x_n) \ra 0$, donc $f_n \ra 0$ simplement.`, fb: R`La convergence simple était déjà connue ; c'est la norme uniforme qui tend vers $0$, ce qui donne la convergence uniforme (Théorème 2.2).` },
          ],
          ecrit: R`Ainsi, $\lVert f_n - 0 \rVert_{[0, 1]} = f_n(x_n) = \big( \frac{n}{n+1} \big)^n \cdot \frac{1}{n+1} \leq \frac{1}{n+1} \ra 0$. Par le Théorème 2.2, $f_n \cvu 0$ sur $[0, 1]$, bien que $(x^n)$ ne converge pas uniformément : le facteur $1 - x$ « écrase » les valeurs de $x^n$ près de $1$. $\square$`,
        },
      ],
    },

    {
      id: 'cauchy-unif-suites', section: '2.1', source: 'Notes', numero: 'Théorème 2.3', titre: R`Critère de Cauchy uniforme`,
      enonce: R`Soit $(f_n)$ une suite de fonctions $f_n : A \ra \bR$. Alors $(f_n)$ converge uniformément sur $A$ vers une certaine fonction $f : A \ra \bR$ si et seulement si $(f_n)$ est uniformément de Cauchy sur $A$ : pour tout $\eps > 0$, il existe $N \in \bN$ tel que $|f_m(x) - f_n(x)| < \eps$ pour tous $m, n \geq N$ et tout $x \in A$.`,
      cadres: [
        {
          sens: '⇒', avant: 0,
          hyp: [R`$f_n : A \ra \bR$ pour tout $n \in \bN$`, R`$(f_n)$ converge uniformément sur $A$ vers une fonction $f : A \ra \bR$`],
          pieges: [
            { t: R`$(f_n)$ est uniformément de Cauchy sur $A$`, fb: R`Dans le sens ($\Ra$), c'est ce qu'il faut démontrer.` },
            { t: R`chaque $f_n$ est bornée sur $A$`, fb: R`Rien de tel n'est supposé.` },
            { t: R`pour chaque $x \in A$, la suite numérique $(f_n(x))$ est de Cauchy`, fb: R`C'est une conséquence de l'hypothèse (une suite convergente est de Cauchy), pas une hypothèse de l'énoncé ; et elle est plus faible que le but : le rang y dépend de $x$.` },
          ],
          but: R`Pour tout $\eps > 0$, il existe $N \in \bN$ tel que $|f_m(x) - f_n(x)| < \eps$ pour tous $m, n \geq N$ et tout $x \in A$.`,
          autres: [
            { t: R`Pour tout $x \in A$ et tout $\eps > 0$, il existe $N \in \bN$ tel que $|f_m(x) - f_n(x)| < \eps$ pour tous $m, n \geq N$.`, fb: R`Ici, le rang peut dépendre de $x$ : c'est seulement dire que chaque suite $(f_n(x))$ est de Cauchy. Le but demande un rang commun à tous les $x \in A$.` },
            { t: R`$(f_n)$ converge uniformément vers $f$ sur $A$.`, fb: R`Dans le sens ($\Ra$), c'est l'hypothèse.` },
            { t: R`Pour tout $\eps > 0$, il existe $N \in \bN$ tel que $|f_{n+1}(x) - f_n(x)| < \eps$ pour tout $n \geq N$ et tout $x \in A$.`, fb: R`Comparer deux termes consécutifs ne suffit pas : il faut $|f_m(x) - f_n(x)| < \eps$ pour tous $m, n \geq N$.` },
          ],
        },
        {
          sens: '⇐', avant: 2,
          hyp: [R`$f_n : A \ra \bR$ pour tout $n \in \bN$`, R`$(f_n)$ est uniformément de Cauchy sur $A$`],
          pieges: [
            { t: R`$(f_n)$ converge uniformément sur $A$ vers une fonction $f$`, fb: R`Dans le sens ($\Leftarrow$), c'est ce qu'il faut démontrer.` },
            { t: R`on connaît une fonction $f$ telle que $f_n \ra f$ simplement sur $A$`, fb: R`Aucune fonction limite n'est donnée : il faudra la construire, point par point.` },
            { t: R`chaque $f_n$ est continue sur $A$`, fb: R`L'énoncé ne suppose rien de tel.` },
          ],
          but: R`Il existe une fonction $f : A \ra \bR$ telle que $f_n \cvu f$ sur $A$.`,
          autres: [
            { t: R`$(f_n)$ converge simplement sur $A$.`, fb: R`C'est une première étape (la construction de $f$), mais le but est la convergence uniforme.` },
            { t: R`$(f_n)$ est uniformément de Cauchy sur $A$.`, fb: R`Dans le sens ($\Leftarrow$), c'est l'hypothèse.` },
            { t: R`Pour tout $x \in A$, la suite $(f_n(x))$ est de Cauchy.`, fb: R`C'est une conséquence immédiate de l'hypothèse, pas le but.` },
          ],
          noteBut: R`Stratégie des notes : construire la limite simple $f$, puis montrer que la convergence est uniforme.`,
        },
      ],
      etapes: [
        {
          q: R`($\Ra$) Supposons $f_n \cvu f$ sur $A$ et soit $\eps > 0$. On prend $N$ tel que $|f_n(x) - f(x)| < \delta$ pour tout $n \geq N$ et tout $x \in A$. Quel $\delta > 0$ choisir pour que la comparaison de $f_m(x)$ et $f_n(x)$, en passant par $f(x)$, donne moins de $\eps$ ? Tapez-le en fonction de <code>eps</code>.`,
          saisie: {
            invite: R`$\delta =$`, vars: { eps: ['eps', 'epsilon'] }, noms: { eps: R`\eps` },
            solution: 'eps/2', faux: ['eps', '2 eps', '0'],
            tests: [
              T.vrai(R`$\delta > 0$ et $\delta + \delta \leq \eps$, pour tout $\eps > 0$`, (Z) => ({ eps: Z.parmi([Z.u(1e-4, 0.01), Z.u(0.01, 1), Z.u(1, 50)]) }),
                (d, c) => (d > 0 && 2 * d <= c.eps * (1 + 1e-12)) || (d <= 0 ? R`votre nombre n'est pas $> 0$.` : R`les deux écarts $|f_m(x) - f(x)|$ et $|f(x) - f_n(x)|$ peuvent valoir presque $\delta$ chacun : leur somme peut dépasser $\eps$.`), 300),
            ],
          },
          ecrit: (l) => R`($\Ra$) Supposons que $f_n \cvu f$ sur $A$. Soit $\eps > 0$. ` + (l === R`\frac{\eps}{2}` ? ''
            : R`Tout $\delta$ tel que $0 < \delta \leq \eps / 2$ convient, par exemple $\delta := ` + l + R`$ ; les notes prennent $\eps / 2$. `) +
            R`Par hypothèse, il existe $N \in \bN$ tel que $|f_n(x) - f(x)| < \eps / 2$ pour tout $n \geq N$ et tout $x \in A$.`,
          indice: R`$|f_m(x) - f_n(x)| \leq |f_m(x) - f(x)| + |f(x) - f_n(x)|$ : deux écarts, chacun $< \delta$.`,
        },
        {
          q: R`Soient $m, n \geq N$ et $x \in A$. Comment majorer $|f_m(x) - f_n(x)|$ ?`,
          options: [
            { v: 'ok', t: R`Par l'inégalité triangulaire, en passant par $f(x)$ : $|f_m(x) - f_n(x)| \leq |f_m(x) - f(x)| + |f(x) - f_n(x)| < \frac{\eps}{2} + \frac{\eps}{2} = \eps$.`, fb: R`Le rang $N$ ne dépend pas de $x$ : la majoration vaut pour tout $x \in A$.` },
            { v: 'non', t: R`$|f_m(x) - f_n(x)| \leq |f_m(x)| + |f_n(x)|$, qui est petit.`, fb: R`Ces valeurs n'ont aucune raison d'être petites ; il faut passer par la limite $f(x)$.` },
            { v: 'non', t: R`$|f_m(x) - f_n(x)| = |f_m(x) - f(x)| - |f_n(x) - f(x)|$.`, fb: R`Cette égalité est fausse en général ; c'est l'inégalité triangulaire qu'il faut.` },
          ],
          ecrit: R`Pour $m, n \geq N$ et $x \in A$, l'inégalité triangulaire donne $|f_m(x) - f_n(x)| \leq |f_m(x) - f(x)| + |f(x) - f_n(x)| < \frac{\eps}{2} + \frac{\eps}{2} = \eps$. Ainsi, $(f_n)$ est uniformément de Cauchy sur $A$.`,
        },
        {
          q: R`($\Leftarrow$) Supposons $(f_n)$ uniformément de Cauchy sur $A$. Comment construire la limite $f$ ?`,
          options: [
            { v: 'ok', t: R`Pour $x \in A$ fixé, la suite numérique $(f_n(x))$ est de Cauchy, donc converge dans $\bR$ (critère de Cauchy) ; on pose $f(x) := \lim_{n \ra \infty} f_n(x)$.`, fb: R`On obtient une fonction $f : A \ra \bR$, et $f_n \ra f$ simplement sur $A$.` },
            { v: 'non', t: R`On pose $f := f_N$, où $N$ est le rang fourni par l'hypothèse.`, fb: R`Le rang $N$ dépend de $\eps$, et $f_N$ n'est pas la limite : elle en est seulement proche.` },
            { v: 'non', t: R`On pose $f(x) := \sup_n f_n(x)$.`, fb: R`Rien ne dit que la suite $(f_n(x))$ est croissante : son supremum n'est pas sa limite en général (pour $f_n := \frac{(-1)^n}{n}$, constante en $x$, le supremum vaut $\frac{1}{2}$ et la limite $0$).` },
          ],
          ecrit: R`($\Leftarrow$) Supposons $(f_n)$ uniformément de Cauchy sur $A$. <i>Construction de $f$.</i> Soit $x \in A$. La suite numérique $(f_n(x))_n$ est de Cauchy, donc elle converge dans $\bR$ ; posons $f(x) := \lim_{n \ra \infty} f_n(x)$. Ceci définit une fonction $f : A \ra \bR$, et $f_n \ra f$ simplement sur $A$.`,
        },
        {
          q: R`<i>Convergence uniforme.</i> Soit $\eps > 0$. Il existe $N \in \bN$ tel que $|f_m(x) - f_n(x)| < \frac{\eps}{2}$ pour tous $m, n \geq N$ et tout $x \in A$. Fixons $n \geq N$ et $x \in A$. Que donne le passage à la limite $m \ra \infty$ ?`,
          options: [
            { v: 'ok', t: R`Comme $f_m(x) \ra f(x)$, on obtient $|f(x) - f_n(x)| \leq \frac{\eps}{2} < \eps$.`, fb: R`Le passage à la limite conserve les inégalités larges ; la stricte devient $\leq$, d'où l'intérêt de $\frac{\eps}{2}$.` },
            { v: 'non', t: R`On obtient $|f(x) - f_n(x)| < \frac{\eps}{2}$.`, fb: R`Le passage à la limite ne conserve pas les inégalités strictes ($\frac{1}{m} > 0$, mais $\lim \frac{1}{m} = 0$) : on obtient seulement $\leq \frac{\eps}{2}$.` },
            { v: 'non', t: R`On ne peut pas passer à la limite : $m$ et $n$ sont liés.`, fb: R`Ils sont indépendants : $n \geq N$ est fixé, et $m$ peut tendre vers l'infini.` },
          ],
          ecrit: R`<i>Convergence uniforme.</i> Soit $\eps > 0$. Par hypothèse, il existe $N \in \bN$ tel que $|f_m(x) - f_n(x)| < \frac{\eps}{2}$ pour tous $m, n \geq N$ et tout $x \in A$. Fixons $n \geq N$ et $x \in A$. Comme $f_m(x) \ra f(x)$ lorsque $m \ra \infty$, le passage à la limite fournit $|f(x) - f_n(x)| \leq \frac{\eps}{2} < \eps$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`L'inégalité vaut pour tout $n \geq N$ et tout $x \in A$, avec un rang $N$ qui ne dépend que de $\eps$ : $f_n \cvu f$ sur $A$.`, fb: R`Les deux sens sont démontrés.` },
            { v: 'non', t: R`Elle montre que $f_n \ra f$ simplement.`, fb: R`On le savait déjà ; elle montre bien plus, car le rang $N$ ne dépend pas de $x$.` },
            { v: 'non', t: R`Il faut encore vérifier que $f$ est continue.`, fb: R`L'énoncé ne parle pas de continuité, et les $f_n$ ne sont pas supposées continues.` },
          ],
          ecrit: R`Ceci vaut pour tout $n \geq N$ et tout $x \in A$ : $f_n \cvu f$ sur $A$. $\square$`,
        },
      ],
    },

    {
      id: 'somme-xk-sur-k2', section: '2.1', source: 'Exemple', apres: 'Théorème 2.3', titre: R`$\sum_{k=1}^n \frac{x^k}{k^2}$ converge uniformément sur $[-1, 1]$`,
      enonce: R`Pour $n \in \bN$ et $x \in [-1, 1]$, posons $f_n(x) := \sum_{k=1}^n \frac{x^k}{k^2}$. Montrer que $(f_n)$ converge uniformément sur $[-1, 1]$.`,
      cadre: {
        hyp: [R`$f_n(x) = \sum_{k=1}^n \frac{x^k}{k^2}$ pour $x \in [-1, 1]$ et $n \in \bN$`],
        pieges: [
          { t: R`on connaît la limite $f$ de $(f_n)$`, fb: R`Sa limite n'a pas d'expression simple : c'est tout l'intérêt du critère de Cauchy uniforme, qui ne demande pas de la connaître.` },
          { t: R`$(f_n)$ est uniformément de Cauchy sur $[-1, 1]$`, fb: R`C'est ce qu'on va démontrer, pour appliquer le critère.` },
        ],
        but: R`La suite $(f_n)$ converge uniformément sur $[-1, 1]$ (vers une certaine fonction).`,
        autres: [
          { t: R`$f_n \cvu 0$ sur $[-1, 1]$.`, fb: R`La limite n'est pas nulle : $f_n(1) = 1 + \frac{1}{4} + \cdots \geq 1$.` },
          { t: R`$(f_n)$ converge simplement sur $[-1, 1]$, sans plus.`, fb: R`Le but est la convergence uniforme.` },
        ],
        noteBut: R`La limite n'ayant pas d'expression simple, on montre que $(f_n)$ est uniformément de Cauchy (Théorème 2.3).`,
      },
      etapes: [
        {
          q: R`Pour $n > m$ et $|x| \leq 1$, majorez $|f_n(x) - f_m(x)|$ par une somme qui ne dépend pas de $x$.`,
          options: [
            { v: 'ok', t: R`$|f_n(x) - f_m(x)| = \big| \sum_{k=m+1}^n \frac{x^k}{k^2} \big| \leq \sum_{k=m+1}^n \frac{|x|^k}{k^2} \leq \sum_{k=m+1}^n \frac{1}{k^2}$.`, fb: R`Inégalité triangulaire, puis $|x|^k \leq 1$.` },
            { v: 'non', t: R`$|f_n(x) - f_m(x)| \leq \sum_{k=1}^n \frac{1}{k^2}$.`, fb: R`C'est vrai, mais trop grossier : cette borne ne tend pas vers $0$. Les termes d'indices $1$ à $m$ disparaissent dans la différence.` },
            { v: 'non', t: R`$|f_n(x) - f_m(x)| = \frac{|x|^n}{n^2}$.`, fb: R`La différence contient tous les termes d'indices $m + 1$ à $n$, pas seulement le dernier.` },
          ],
          ecrit: R`Pour $n > m$ et $|x| \leq 1$, on a $|f_n(x) - f_m(x)| = \big| \sum_{k=m+1}^n \frac{x^k}{k^2} \big| \leq \sum_{k=m+1}^n \frac{|x|^k}{k^2} \leq \sum_{k=m+1}^n \frac{1}{k^2}$.`,
        },
        {
          q: R`Pour $k \geq 2$, on a $k (k - 1) < k^2$, donc $\frac{1}{k^2} < \frac{1}{k (k-1)} = \frac{1}{k-1} - \frac{1}{k}$. Calculez la somme télescopique $\sum_{k=m+1}^n \big( \frac{1}{k-1} - \frac{1}{k} \big)$. Tapez <code>m</code> et <code>n</code>.`,
          saisie: {
            invite: R`$\sum_{k=m+1}^n \Big( \frac{1}{k-1} - \frac{1}{k} \Big) =$`, vars: { m: ['m'], n: ['n'] },
            solution: '1/m - 1/n', faux: ['1/m', '1/(m+1) - 1/n', '1 - 1/n', '1/n - 1/m'],
            tests: [
              T.egal(R`Votre expression égale la somme, pour $1 \leq m < n$`, (Z) => { const m = Z.i(1, 40); return { m, n: m + Z.i(1, 40) }; }, (c) => {
                let s = 0;
                for (let k = c.m + 1; k <= c.n; k++) s += 1 / (k - 1) - 1 / k;
                return s;
              }, 200, 1e-9),
            ],
          },
          ecrit: R`Pour $k \geq 2$, on a $k (k - 1) < k^2$, donc $\frac{1}{k^2} < \frac{1}{k (k - 1)} = \frac{1}{k - 1} - \frac{1}{k}$ ; en sommant de $k = m + 1$ à $k = n$, la somme étant télescopique, $\sum_{k=m+1}^n \frac{1}{k^2} \leq \sum_{k=m+1}^n \Big( \frac{1}{k-1} - \frac{1}{k} \Big) = \frac{1}{m} - \frac{1}{n} < \frac{1}{m}$.`,
          indice: R`Écrivez les premiers termes : $\big( \frac{1}{m} - \frac{1}{m+1} \big) + \big( \frac{1}{m+1} - \frac{1}{m+2} \big) + \cdots$`,
        },
        {
          q: R`Soit $\eps > 0$. Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Avec $N \in \bN$ tel que $\frac{1}{N} < \eps$ : pour $n > m \geq N$ et $x \in [-1, 1]$, $|f_n(x) - f_m(x)| < \frac{1}{m} \leq \frac{1}{N} < \eps$. La suite est uniformément de Cauchy, donc elle converge uniformément (Théorème 2.3).`, fb: R`La borne $\frac{1}{m}$ ne dépend pas de $x$ : c'est ce qui rend la suite uniformément de Cauchy.` },
            { v: 'non', t: R`Comme $\frac{1}{m} \ra 0$, la suite $(f_n(x))$ converge pour chaque $x$ : c'est terminé.`, fb: R`Cela ne donne que la convergence simple ; il faut souligner que la borne ne dépend pas de $x$, puis appliquer le critère de Cauchy uniforme.` },
            { v: 'non', t: R`Il faut d'abord calculer la limite $f$, puis $\lVert f_n - f \rVert_{[-1, 1]}$.`, fb: R`La limite n'a pas d'expression simple ; le critère de Cauchy uniforme évite justement de la connaître.` },
          ],
          ecrit: R`Soit $\eps > 0$, et soit $N \in \bN$ tel que $\frac{1}{N} < \eps$. Pour $n > m \geq N$ et $x \in [-1, 1]$, on a $|f_n(x) - f_m(x)| < \frac{1}{m} \leq \frac{1}{N} < \eps$. Donc $(f_n)$ est uniformément de Cauchy sur $[-1, 1]$ et, par le Théorème 2.3, $(f_n)$ converge uniformément sur $[-1, 1]$. $\square$`,
        },
      ],
    },

    {
      id: 'somme-multiple-unif', section: '2.1', source: 'Exercice T1', titre: R`Somme et multiple de limites uniformes`,
      enonce: R`Soient $f_n \cvu f$ et $g_n \cvu g$ sur $A$, et $c \in \bR$. Montrer que $f_n + g_n \cvu f + g$ et $c f_n \cvu c f$ sur $A$.`,
      cadre: {
        hyp: [R`$f_n \cvu f$ sur $A$`, R`$g_n \cvu g$ sur $A$`, R`$c \in \bR$`],
        pieges: [
          { t: R`$c \neq 0$`, fb: R`Le nombre $c$ est quelconque ; le cas $c = 0$ se traite à part, mais il n'est pas exclu.` },
          { t: R`les fonctions $f$ et $g$ sont bornées sur $A$`, fb: R`Rien de tel n'est supposé (ce sera nécessaire pour le produit $f_n g_n$ : exercice D1).` },
          { t: R`$f_n + g_n \cvu f + g$ sur $A$`, fb: R`C'est une partie de la conclusion.` },
        ],
        but: R`$f_n + g_n \cvu f + g$ et $c f_n \cvu c f$ sur $A$.`,
        autres: [
          { t: R`$f_n g_n \cvu f g$ sur $A$.`, fb: R`Le produit demande des hypothèses de plus (exercice D1) ; l'exercice porte sur la somme et les multiples.` },
          { t: R`$f_n + g_n \ra f + g$ et $c f_n \ra c f$ simplement sur $A$.`, fb: R`C'est plus faible que le but : on veut la convergence uniforme.` },
        ],
      },
      etapes: [
        {
          q: R`<i>Somme.</i> Soit $\eps > 0$. Il existe $N_1$ tel que $|f_n(x) - f(x)| < \eps / 2$ pour $n \geq N_1$, et $N_2$ tel que $|g_n(x) - g(x)| < \eps / 2$ pour $n \geq N_2$ (pour tout $x \in A$). Quel rang $N$ garantit les deux inégalités à la fois ? Tapez <code>N1</code> et <code>N2</code>.`,
          saisie: {
            invite: R`$N =$`, vars: { N1: ['N1', 'N_1'], N2: ['N2', 'N_2'] }, noms: { N1: 'N_1', N2: 'N_2' },
            solution: 'max(N1, N2)', faux: ['N1', 'N2', 'min(N1, N2)'],
            tests: [
              T.vrai(R`$N \geq N_1$ et $N \geq N_2$`, (Z) => ({ N1: Z.i(1, 500), N2: Z.i(1, 500) }),
                (v, c) => (v >= c.N1 && v >= c.N2) || R`pour $n = N$, l'une des deux inégalités n'est pas garantie : il faut $N \geq N_1$ et $N \geq N_2$.`, 200),
            ],
          },
          ecrit: (l) => R`<i>Somme.</i> Soit $\eps > 0$. Par hypothèse, il existe $N_1, N_2 \in \bN$ tels que $|f_n(x) - f(x)| < \eps / 2$ pour tout $n \geq N_1$ et tout $x \in A$, et $|g_n(x) - g(x)| < \eps / 2$ pour tout $n \geq N_2$ et tout $x \in A$. Posons ` +
            (l === R`\max\{N_1, N_2\}` ? R`$N := \max \{ N_1, N_2 \}$.` : R`$N := ` + l + R`$ (les notes prennent $N := \max \{ N_1, N_2 \}$).`),
          indice: R`Il faut $N \geq N_1$ et $N \geq N_2$.`,
        },
        {
          q: R`Pour $n \geq N$ et $x \in A$, comment conclure pour la somme ?`,
          options: [
            { v: 'ok', t: R`Par l'inégalité triangulaire, $|(f_n + g_n)(x) - (f + g)(x)| \leq |f_n(x) - f(x)| + |g_n(x) - g(x)| < \frac{\eps}{2} + \frac{\eps}{2} = \eps$.`, fb: R`Le rang $N$ ne dépend pas de $x$ : $f_n + g_n \cvu f + g$.` },
            { v: 'non', t: R`$|(f_n + g_n)(x) - (f + g)(x)| = |f_n(x) - f(x)| + |g_n(x) - g(x)|$.`, fb: R`Ce n'est qu'une inégalité ($\leq$) : les deux écarts peuvent se compenser.` },
            { v: 'non', t: R`$|(f_n + g_n)(x) - (f + g)(x)| \leq |f_n(x)| + |g_n(x)| + |f(x)| + |g(x)|$.`, fb: R`C'est vrai, mais inutile : ces valeurs ne deviennent pas petites.` },
          ],
          ecrit: R`Pour $n \geq N$ et $x \in A$, l'inégalité triangulaire donne $|(f_n + g_n)(x) - (f + g)(x)| \leq |f_n(x) - f(x)| + |g_n(x) - g(x)| < \frac{\eps}{2} + \frac{\eps}{2} = \eps$. Ainsi, $f_n + g_n \cvu f + g$ sur $A$.`,
        },
        {
          q: R`<i>Multiple.</i> Si $c = 0$, il n'y a rien à montrer. Supposons $c \neq 0$ et soit $\eps > 0$. À quel nombre $\delta > 0$ appliquer la convergence uniforme de $(f_n)$ pour obtenir $|c f_n(x) - c f(x)| < \eps$ ? Tapez-le en fonction de <code>eps</code> et <code>c</code>.`,
          saisie: {
            invite: R`$\delta =$`, vars: { eps: ['eps', 'epsilon'], c: ['c'] }, noms: { eps: R`\eps` },
            solution: 'eps/|c|', faux: ['eps/c', 'eps', 'c eps', 'eps |c|'],
            tests: [
              T.vrai(R`$\delta > 0$ et $|c| \, \delta \leq \eps$, pour tous $c \neq 0$ et $\eps > 0$`, (Z) => ({ eps: Z.u(0.001, 10), c: Z.nz(0.01, 50) }),
                (v, c) => (v > 0 && Math.abs(c.c) * v <= c.eps * (1 + 1e-12)) || (v <= 0 ? R`votre nombre n'est pas $> 0$ (pensez au cas $c < 0$).` : R`on aurait seulement $|c f_n(x) - c f(x)| < |c| \, \delta$, qui peut dépasser $\eps$.`), 300),
            ],
          },
          ecrit: (l) => R`<i>Multiple.</i> Si $c = 0$, les fonctions $c f_n$ et $c f$ sont nulles et il n'y a rien à montrer. Supposons $c \neq 0$ et soit $\eps > 0$. ` +
            (l === R`\frac{\eps}{\left|c\right|}` ? '' : R`Tout $\delta$ tel que $0 < \delta \leq \eps / |c|$ convient, par exemple $\delta := ` + l + R`$ ; les notes prennent $\eps / |c|$. `) +
            R`Il existe $N \in \bN$ tel que $|f_n(x) - f(x)| < \eps / |c|$ pour tout $n \geq N$ et tout $x \in A$.`,
          indice: R`$|c f_n(x) - c f(x)| = |c| \, |f_n(x) - f(x)|$.`,
        },
        {
          q: R`Comment conclure pour le multiple ?`,
          options: [
            { v: 'ok', t: R`Pour $n \geq N$ et $x \in A$, $|c f_n(x) - c f(x)| = |c| \, |f_n(x) - f(x)| < |c| \cdot \frac{\eps}{|c|} = \eps$ : $c f_n \cvu c f$ sur $A$.`, fb: R`Les deux parties sont démontrées.` },
            { v: 'non', t: R`$|c f_n(x) - c f(x)| = c \, |f_n(x) - f(x)| < \eps$.`, fb: R`Si $c < 0$, le membre de droite est négatif : il faut $|c|$, pas $c$.` },
            { v: 'non', t: R`Il faut supposer en plus que $f$ est bornée.`, fb: R`Inutile pour un multiple : le facteur $|c|$ est une constante.` },
          ],
          ecrit: R`Pour de tels $n$ et $x$, $|c f_n(x) - c f(x)| = |c| \, |f_n(x) - f(x)| < |c| \cdot \frac{\eps}{|c|} = \eps$. Ainsi, $c f_n \cvu c f$ sur $A$. $\square$`,
        },
      ],
    },

    {
      id: 'bornee-unif', section: '2.1', source: 'Exercice T2', titre: R`Limite uniforme de fonctions bornées`,
      enonce: R`Soient $f_n : A \ra \bR$ des fonctions bornées telles que $f_n \cvu f$ sur $A$. (a) Montrer que $f$ est bornée sur $A$. (b) Montrer qu'il existe $K > 0$ tel que $|f_n(x)| \leq K$ pour tout $n \in \bN$ et tout $x \in A$. (c) Le résultat (b) reste-t-il vrai pour la convergence simple ?`,
      cadre: {
        hyp: [R`chaque $f_n : A \ra \bR$ est bornée sur $A$`, R`$f_n \cvu f$ sur $A$`],
        pieges: [
          { t: R`il existe $K > 0$ tel que $|f_n(x)| \leq K$ pour tous $n \in \bN$ et $x \in A$`, fb: R`C'est la conclusion de (b) : une borne commune à toutes les $f_n$. L'hypothèse donne une borne $K_n$ propre à chaque $f_n$.` },
          { t: R`$f$ est bornée sur $A$`, fb: R`C'est la conclusion de (a).` },
          { t: R`chaque $f_n$ est continue sur $A$`, fb: R`L'énoncé ne suppose rien de tel.` },
        ],
        but: R`(a) $f$ est bornée sur $A$ ; (b) il existe $K > 0$ tel que $|f_n(x)| \leq K$ pour tous $n \in \bN$ et $x \in A$ ; (c) une réponse justifiée pour la convergence simple.`,
        autres: [
          { t: R`(a) $f$ est bornée sur $A$ ; (b) pour chaque $n$, il existe $K_n > 0$ tel que $|f_n(x)| \leq K_n$ pour tout $x \in A$ ; (c) une réponse justifiée.`, fb: R`En (b), une constante par fonction, c'est l'hypothèse. Le but est une seule constante $K$ pour toutes les $f_n$.` },
          { t: R`(a) $f$ est bornée sur $A$ ; (b) $f_n \cvu f$ sur $A$ ; (c) une réponse justifiée.`, fb: R`En (b), la convergence uniforme est l'hypothèse ; il faut une borne commune à toutes les $f_n$.` },
        ],
      },
      etapes: [
        {
          q: R`(a) Par la convergence uniforme (avec $\eps = 1$), il existe $N$ tel que $|f_n(x) - f(x)| < 1$ pour tout $n \geq N$ et tout $x \in A$. Soit $K_N > 0$ une borne de $|f_N|$ sur $A$. Majorez $|f(x)|$, pour $x \in A$. Tapez <code>K</code> pour $K_N$.`,
          saisie: {
            invite: R`$|f(x)| \leq$`, vars: { K: ['K', 'K_N', 'KN'] }, noms: { K: 'K_N' },
            interdites: { x: 'La borne ne doit pas dépendre de x.' },
            solution: '1 + K', faux: ['K', '1', 'K - 1'],
            tests: [
              T.vrai(R`$|f(x)| \leq$ votre borne, dès que $|f_N(x)| \leq K_N$ et $|f_N(x) - f(x)| < 1$`, (Z) => {
                const K = Z.u(0.1, 100), fN = Z.parmi([K, -K, Z.u(-K, K)]), e = Z.parmi([0.9999, -0.9999, Z.u(-0.9999, 0.9999)]);
                return { K, _f: fN + e };
              }, (v, c) => v >= Math.abs(c._f) * (1 - 1e-12) || R`$|f(x)|$ peut dépasser votre borne.`, 400),
            ],
          },
          ecrit: R`(a) Par la convergence uniforme (avec $\eps = 1$), il existe $N \in \bN$ tel que $|f_n(x) - f(x)| < 1$ pour tout $n \geq N$ et tout $x \in A$. La fonction $f_N$ est bornée : il existe $K_N > 0$ tel que $|f_N(x)| \leq K_N$ pour tout $x \in A$. Ainsi, pour tout $x \in A$, $|f(x)| \leq |f(x) - f_N(x)| + |f_N(x)| < 1 + K_N$, et $f$ est bornée sur $A$.`,
          indice: R`$|f(x)| \leq |f(x) - f_N(x)| + |f_N(x)|$.`,
        },
        {
          q: R`(b) Pour $n \geq N$ et $x \in A$, on a de même $|f_n(x)| \leq |f_n(x) - f(x)| + |f(x)| < 1 + (1 + K_N) = K_N + 2$. Comment obtenir une borne commune à toutes les $f_n$ ?`,
          options: [
            { v: 'ok', t: R`Pour $n < N$, $f_n$ est bornée par un certain $K_n > 0$ ; on pose $K := \max \{ K_1, \ldots, K_{N-1}, K_N + 2 \}$, le maximum d'un nombre fini de nombres.`, fb: R`Seul un nombre fini de fonctions échappe à la borne $K_N + 2$ : un maximum fini suffit.` },
            { v: 'non', t: R`On pose $K := \sup \{ K_n : n \in \bN \}$.`, fb: R`Ce supremum peut être infini : rien ne borne les $K_n$ a priori. Il faut se ramener à un nombre fini de constantes.` },
            { v: 'non', t: R`On pose $K := K_N + 2$.`, fb: R`Cette borne ne vaut que pour $n \geq N$ ; les premières fonctions $f_1, \ldots, f_{N-1}$ peuvent être plus grandes.` },
          ],
          ecrit: R`(b) Pour $n \geq N$ et $x \in A$, on a de même $|f_n(x)| \leq |f_n(x) - f(x)| + |f(x)| < 1 + (1 + K_N) = K_N + 2$. Pour $n < N$, la fonction $f_n$ est bornée par un certain $K_n > 0$. Posons $K := \max \{ K_1, \ldots, K_{N-1}, K_N + 2 \}$. Alors $|f_n(x)| \leq K$ pour tout $n \in \bN$ et tout $x \in A$ : la suite est uniformément bornée.`,
        },
        {
          q: R`(c) Pour la convergence simple, considérons $f_n(x) := \min \{ 1/x, n \}$ sur $(0, 1]$. Que montre cet exemple ?`,
          options: [
            { v: 'ok', t: R`Chaque $f_n$ est bornée par $n$, et $f_n(x) = 1/x$ dès que $n \geq 1/x$ : $f_n \ra 1/x$ simplement, une limite non bornée ; de plus, $f_n(1/n) = n \ra \infty$. Les résultats (a) et (b) sont faux pour la convergence simple.`, fb: R`Un seul exemple réfute les deux affirmations.` },
            { v: 'non', t: R`Rien : la convergence de $(f_n)$ est uniforme, donc (b) s'applique.`, fb: R`La convergence n'est pas uniforme : sinon, (a) dirait que la limite $1/x$ est bornée sur $(0, 1]$.` },
            { v: 'non', t: R`Chaque $f_n$ est non bornée, donc l'exemple ne convient pas.`, fb: R`Au contraire : $0 < f_n \leq n$ sur $(0, 1]$, chaque $f_n$ est bornée.` },
          ],
          ecrit: R`(c) Non : le résultat (b) est faux pour la convergence simple (et (a) aussi). Pour $f_n(x) := \min \{ 1/x, n \}$ sur $(0, 1]$, chaque $f_n$ est bornée par $n$. Fixons $x \in (0, 1]$ : pour $n \geq 1/x$, on a $f_n(x) = 1/x$ ; ainsi, $f_n \ra 1/x$ simplement sur $(0, 1]$, et cette limite n'est pas bornée. De plus, avec $x_n := 1/n$, on a $f_n(x_n) = n \ra \infty$ : la suite $(f_n)$ n'est pas uniformément bornée. $\square$`,
        },
      ],
    },
  ];

  (G.NIVEAUX = G.NIVEAUX || []).push(...NIVEAUX);
})(typeof window !== 'undefined' ? window : globalThis);
