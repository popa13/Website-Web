/* Atelier des preuves — les niveaux de la section 1.1 (sommes de Riemann) : la démonstration des
   notes (diapo1-1.tex) et les exercices théoriques T1 et T2 (exo-sols1-1.tex). Même format que
   niveaux.js. */
(function (G) {
  'use strict';
  const R = String.raw;
  const { T } = G.Atelier;

  const NIVEAUX = [
    {
      id: 'riemann-bornee', section: '1.1', source: 'Notes', numero: 'Théorème 1.1', titre: R`Une fonction Riemann-intégrable est bornée`,
      enonce: R`Si $f : [a, b] \ra \bR$ est Riemann-intégrable, alors $f$ est bornée sur $[a, b]$.`,
      cadre: {
        hyp: [R`$f : [a, b] \ra \bR$ est Riemann-intégrable`],
        pieges: [
          { t: R`$f$ est bornée sur $[a, b]$`, fb: R`C'est la conclusion.` },
          { t: R`$f$ est continue sur $[a, b]$`, fb: R`Rien de tel n'est supposé.` },
        ],
        but: R`$f$ est bornée sur $[a, b]$.`,
        autres: [
          { t: R`$f$ est intégrable au sens de Darboux.`, fb: R`C'est une autre notion (section 1.2) ; l'énoncé affirme seulement que $f$ est bornée.` },
          { t: R`$f$ est continue sur $[a, b]$.`, fb: R`Ce n'est pas la conclusion, et c'est faux : les fonctions en escalier sont intégrables (section 1.3).` },
        ],
        noteBut: R`On procède par contraposée : on suppose $f$ non bornée, et on montre qu'aucun nombre $A$ ne satisfait la définition de l'intégrale.`,
      },
      etapes: [
        {
          q: R`Par contraposée, supposons $f$ non bornée et soit $A \in \bR$. Que faut-il montrer pour que $A$ ne convienne pas ?`,
          options: [
            { v: 'ok', t: R`Il existe $\eps > 0$ tel que, pour tout $\delta > 0$, il existe une partition marquée $\pP$ avec $\pas{\pP} < \delta$ et $\big| \SR{f}{\pP} - A \big| \geq \eps$.`, fb: R`C'est la négation de la définition, pour ce nombre $A$.` },
            { v: 'non', t: R`Il existe $\eps > 0$ tel que $\big| \SR{f}{\pP} - A \big| \geq \eps$ pour toute partition marquée $\pP$.`, fb: R`C'est trop demander : il suffit, pour chaque $\delta$, d'une partition de pas $< \delta$ qui fait échouer l'inégalité.` },
            { v: 'non', t: R`Pour tout $\eps > 0$, il existe $\delta > 0$ tel que $\big| \SR{f}{\pP} - A \big| \geq \eps$ dès que $\pas{\pP} < \delta$.`, fb: R`Ce n'est pas la négation : « $\forall \eps \; \exists \delta \; \forall \pP$ » devient « $\exists \eps \; \forall \delta \; \exists \pP$ ».` },
          ],
          ecrit: R`Par contraposée : supposons $f$ non bornée et montrons qu'aucun nombre $A \in \bR$ ne convient. <i>But :</i> $\exists \eps > 0$ t.q. $\forall \delta > 0$, $\exists \pP$ t.q. $\pas{\pP} < \delta$ et $\big| \SR{f}{\pP} - A \big| \geq \eps$.`,
        },
        {
          q: R`Soient $A \in \bR$ et $\delta > 0$. Par la propriété d'Archimède, on choisit $n \in \bN$ tel que $h := \frac{b - a}{n} < \delta$, et la partition uniforme $x_k := a + k h$, de pas $h < \delta$. Comment exploiter que $f$ n'est pas bornée ?`,
          options: [
            { v: 'ok', t: R`$f$ n'est pas bornée sur un certain sous-intervalle $[x_{k-1}, x_k]$ : bornée sur chacun des $n$ morceaux, elle le serait sur $[a, b]$.`, fb: R`On travaillera sur ce sous-intervalle-là.` },
            { v: 'non', t: R`$f$ n'est bornée sur aucun des sous-intervalles.`, fb: R`On ne le sait pas : $f$ peut n'être non bornée qu'au voisinage d'un point. Un seul sous-intervalle suffit.` },
            { v: 'non', t: R`$f$ prend la valeur $+\infty$ en un point.`, fb: R`La fonction est à valeurs réelles : elle prend des valeurs aussi grandes qu'on veut, sans jamais être infinie.` },
          ],
          ecrit: R`Soit $A \in \bR$ et $\delta > 0$. Par la propriété d'Archimède, choisissons $n \in \bN$ tel que $h := \frac{b - a}{n} < \delta$. Posons $\cP = \{ x_0, \ldots, x_n \}$ la partition uniforme, $x_k := a + k h$ ; ainsi $\pas{\cP} = h < \delta$. Comme $f$ n'est pas bornée, elle ne l'est pas sur un certain sous-intervalle $[x_{k-1}, x_k]$.`,
        },
        {
          q: R`On fixe des marques $t_i$ pour $i \neq k$ et on pose $B := \sum_{i \neq k} f(t_i) \, h$, de sorte que $\SR{f}{\pP} - A = f(t_k) \, h + B - A$. Minorez $\big| \SR{f}{\pP} - A \big|$. Tapez <code>y</code> pour $f(t_k)$, <code>h</code> et <code>c</code> pour $B - A$.`,
          saisie: {
            invite: R`$\big| \SR{f}{\pP} - A \big| \geq$`, vars: { y: ['y'], h: ['h'], c: ['c'] }, noms: { y: 'f(t_k)', c: R`(B - A)` },
            solution: '|y| h - |c|', faux: ['|y| h + |c|', '|y h|', '|c| - |y| h'],
            tests: [
              T.vrai(R`Votre minorant est $\leq |y \, h + c|$, pour tous $y$, $c$ et $h > 0$`, (Z) => ({ y: Z.u(-100, 100), h: Z.u(0.001, 2), c: Z.u(-100, 100) }),
                (v, c) => v <= Math.abs(c.y * c.h + c.c) * (1 + 1e-9) + 1e-9 || R`votre expression dépasse $\big| \SR{f}{\pP} - A \big|$ dans ce cas : ce n'est pas un minorant.`, 400),
              T.fn(R`Votre minorant devient grand lorsque $|f(t_k)|$ est grand`, (Z) => ({ h: Z.u(0.01, 1), c: Z.u(-50, 50) }),
                (f, c) => f({ y: 1e7, h: c.h, c: c.c }) > 1e3 || R`même avec $|f(t_k)|$ très grand, votre minorant reste petit : on ne pourra pas le rendre $\geq 1$.`, 20),
            ],
          },
          ecrit: R`Fixons des marques $t_i$ pour $i \neq k$, et réservons le choix de $t_k \in [x_{k-1}, x_k]$ pour plus tard. En posant $B := \sum_{i \neq k} f(t_i) \, h$, on obtient $\SR{f}{\pP} - A = f(t_k) \, h + B - A$, donc $\big| \SR{f}{\pP} - A \big| \geq |f(t_k)| \, h - |B - A|$.`,
          indice: R`Inégalité triangulaire renversée : $|u + v| \geq |u| - |v|$.`,
        },
        {
          q: R`Comment choisir $t_k$, et conclure ?`,
          options: [
            { v: 'ok', t: R`Comme $f$ n'est pas bornée sur $[x_{k-1}, x_k]$, on choisit $t_k$ tel que $|f(t_k)| \, h \geq |B - A| + 1$ ; alors $\big| \SR{f}{\pP} - A \big| \geq 1$ : la définition échoue avec $\eps = 1$, quels que soient $\delta$ et $A$.`, fb: R`C'est la conclusion des notes.` },
            { v: 'non', t: R`On choisit $t_k := x_k$.`, fb: R`Rien ne dit que $|f(x_k)|$ est grand ; c'est la non-bornitude sur le sous-intervalle qui fournit un point où $|f|$ est assez grand.` },
            { v: 'non', t: R`On choisit $t_k$ tel que $f(t_k) = B - A$.`, fb: R`Un tel point n'existe pas forcément, et il ne servirait pas : on veut rendre $|f(t_k)| \, h$ grand devant $|B - A|$.` },
          ],
          ecrit: R`Choisissons $t_k \in [x_{k-1}, x_k]$ tel que $|f(t_k)| \, h \geq |B - A| + 1$. Par conséquent, $\big| \SR{f}{\pP} - A \big| \geq |f(t_k)| \, h - |B - A| \geq 1$. La définition échoue donc avec $\eps = 1$, quels que soient $\delta$ et $A$. $\square$`,
        },
      ],
    },

    {
      id: 'riemann-constante', section: '1.1', source: 'Exercice T1', titre: R`Les fonctions constantes sont Riemann-intégrables`,
      enonce: R`Soit $f(x) := c$ une fonction constante sur $[a, b]$. Montrer que toutes les sommes de Riemann de $f$ valent $c (b - a)$ et en déduire, directement à partir de la définition, que $f$ est Riemann-intégrable avec $\int_a^b c \, dx = c (b - a)$.`,
      cadre: {
        hyp: [R`$f(x) = c$ pour tout $x \in [a, b]$`],
        pieges: [
          { t: R`$f$ est Riemann-intégrable`, fb: R`C'est ce qu'il faut démontrer.` },
          { t: R`$c > 0$`, fb: R`La constante $c$ est quelconque.` },
        ],
        but: R`$\SR{f}{\pP} = c (b - a)$ pour toute partition marquée $\pP$, et $f$ est Riemann-intégrable, avec $\int_a^b c \, dx = c (b - a)$.`,
        autres: [
          { t: R`$\int_a^b c \, dx = c (b - a)$, sans rien dire des sommes de Riemann.`, fb: R`Il faut d'abord calculer les sommes de Riemann ; l'intégrale s'en déduit par la définition.` },
          { t: R`$f$ est intégrable au sens de Darboux.`, fb: R`L'exercice demande de passer directement par la définition de la section 1.1.` },
        ],
      },
      etapes: [
        {
          q: R`Soit $\pP$ une partition marquée de $[a, b]$, de points $a = x_0 < \cdots < x_n = b$ et de marques $t_k$. Calculez $\SR{f}{\pP} = \sum_{k=1}^n c \, (x_k - x_{k-1})$. Tapez <code>c</code>, <code>a</code> et <code>b</code>.`,
          saisie: {
            invite: R`$\SR{f}{\pP} =$`, vars: { c: ['c'], a: ['a'], b: ['b'] },
            solution: 'c (b - a)', faux: ['c', 'c b', 'b - a'],
            tests: [
              T.egal(R`Votre expression égale la somme de Riemann, pour des partitions tirées au hasard`, (Z) => {
                const a = Z.u(-5, 5), b = a + Z.u(0.1, 5), n = Z.i(1, 12), c = Z.u(-10, 10);
                const x = [a, ...Array.from({ length: n - 1 }, () => Z.u(a, b)).sort((u, v) => u - v), b];
                let s = 0;
                for (let k = 1; k <= n; k++) s += c * (x[k] - x[k - 1]);
                return { a, b, c, _s: s };
              }, (c) => c._s, 200),
            ],
          },
          ecrit: R`Soit $\pP$ une partition marquée quelconque de $[a, b]$, de points $a = x_0 < x_1 < \cdots < x_n = b$ et de marques $t_k$. Comme $f(t_k) = c$ pour tout $k$, la somme est télescopique : $\SR{f}{\pP} = \sum_{k=1}^n c \Dx{k} = c \, (x_n - x_0) = c \, (b - a)$.`,
          indice: R`$\sum_{k=1}^n (x_k - x_{k-1})$ est télescopique.`,
        },
        {
          q: R`Montrons que $A := c (b - a)$ satisfait la définition. Soit $\eps > 0$. Quel $\delta$ choisir ?`,
          options: [
            { v: 'ok', t: R`N'importe quel $\delta > 0$, par exemple $\delta := 1$ : pour toute partition marquée de pas $< \delta$, $\big| \SR{f}{\pP} - A \big| = 0 < \eps$.`, fb: R`Toutes les sommes de Riemann valent exactement $A$.` },
            { v: 'non', t: R`$\delta := \eps / c$.`, fb: R`Inutile, et impossible si $c = 0$ : l'écart est nul pour toute partition.` },
            { v: 'non', t: R`Il faut $\delta < \frac{b - a}{2}$, sinon aucune partition n'a un pas $< \delta$.`, fb: R`C'est l'inverse : plus $\delta$ est grand, plus il y a de partitions de pas $< \delta$. Et la partition $\{ a, b \}$ a un pas $b - a$.` },
          ],
          ecrit: R`Montrons que $A := c \, (b - a)$ satisfait la définition. Soit $\eps > 0$. Prenons $\delta := 1$ (n'importe quel $\delta > 0$ convient). Pour toute partition marquée $\pP$ de pas $< \delta$, on a $\big| \SR{f}{\pP} - A \big| = |c (b - a) - c (b - a)| = 0 < \eps$. Donc $f$ est Riemann-intégrable et $\int_a^b c \, dx = c \, (b - a)$. $\square$`,
        },
      ],
    },

    {
      id: 'riemann-linearite', section: '1.1', source: 'Exercice T2', titre: R`Linéarité de l'intégrale de Riemann`,
      enonce: R`Soient $f, g : [a, b] \ra \bR$ et $\lambda \in \bR$. Montrer que $\SR{f + g}{\pP} = \SR{f}{\pP} + \SR{g}{\pP}$ et $\SR{\lambda f}{\pP} = \lambda \, \SR{f}{\pP}$ pour toute partition marquée $\pP$, puis que si $f$ et $g$ sont Riemann-intégrables, $f + g$ et $\lambda f$ le sont aussi, avec $\int_a^b (f + g) = \int_a^b f + \int_a^b g$ et $\int_a^b \lambda f = \lambda \int_a^b f$.`,
      cadre: {
        hyp: [R`$f, g : [a, b] \ra \bR$ et $\lambda \in \bR$`, R`dans la seconde partie : $f$ et $g$ sont Riemann-intégrables`],
        pieges: [
          { t: R`$\lambda \neq 0$`, fb: R`Le nombre $\lambda$ est quelconque ; le cas $\lambda = 0$ se traite à part.` },
          { t: R`$f + g$ est Riemann-intégrable`, fb: R`C'est une partie de la conclusion.` },
        ],
        but: R`Les deux identités sur les sommes de Riemann ; puis $f + g$ et $\lambda f$ sont Riemann-intégrables, avec $\int_a^b (f + g) = \int_a^b f + \int_a^b g$ et $\int_a^b \lambda f = \lambda \int_a^b f$.`,
        autres: [
          { t: R`Seulement les identités sur les sommes de Riemann.`, fb: R`Ce n'est que la première partie : il faut aussi l'intégrabilité de $f + g$ et de $\lambda f$, avec les intégrales.` },
          { t: R`$f + g$ et $\lambda f$ sont bornées.`, fb: R`Ce n'est pas le but (et c'est une conséquence du Théorème 1.1 une fois l'intégrabilité établie).` },
        ],
      },
      etapes: [
        {
          q: R`Pourquoi $\SR{f + g}{\pP} = \SR{f}{\pP} + \SR{g}{\pP}$ et $\SR{\lambda f}{\pP} = \lambda \, \SR{f}{\pP}$ ?`,
          options: [
            { v: 'ok', t: R`Parce que $(f + g)(t_k) = f(t_k) + g(t_k)$ et $(\lambda f)(t_k) = \lambda f(t_k)$ : on sépare la somme finie en deux, et on sort $\lambda$.`, fb: R`Ce sont des propriétés des sommes finies.` },
            { v: 'non', t: R`Par la linéarité de l'intégrale.`, fb: R`On n'a pas encore d'intégrale à ce stade : ce sont des sommes finies.` },
          ],
          ecrit: R`Soit $\pP$ une partition marquée de $[a, b]$, de points $x_0 < \cdots < x_n$ et de marques $t_k$. Comme $(f + g)(t_k) = f(t_k) + g(t_k)$ et $(\lambda f)(t_k) = \lambda f(t_k)$, on a $\SR{f + g}{\pP} = \sum_{k=1}^n \big( f(t_k) + g(t_k) \big) \Dx{k} = \SR{f}{\pP} + \SR{g}{\pP}$ et, de même, $\SR{\lambda f}{\pP} = \lambda \, \SR{f}{\pP}$.`,
        },
        {
          q: R`<i>Somme.</i> Posons $A := \int_a^b f$ et $B := \int_a^b g$, et soit $\eps > 0$. La définition, avec $\frac{\eps}{2}$, donne $\delta_1$ pour $f$ et $\delta_2$ pour $g$. Quel $\delta > 0$ garantit les deux inégalités à la fois ? Tapez <code>d1</code> et <code>d2</code>.`,
          saisie: {
            invite: R`$\delta =$`, vars: { d1: ['d1', 'delta1'], d2: ['d2', 'delta2'] }, noms: { d1: R`\delta_1`, d2: R`\delta_2` },
            solution: 'min(d1, d2)', faux: ['max(d1, d2)', 'd1', 'd1 + d2'],
            tests: [
              T.vrai(R`$0 < \delta \leq \delta_1$ et $\delta \leq \delta_2$`, (Z) => ({ d1: Z.u(0.001, 2), d2: Z.u(0.001, 2) }),
                (v, c) => (v > 0 && v <= c.d1 * (1 + 1e-12) && v <= c.d2 * (1 + 1e-12)) || R`une partition de pas $< \delta$ pourrait avoir un pas $\geq \delta_1$ ou $\geq \delta_2$.`, 300),
            ],
          },
          ecrit: (l) => R`<i>Somme.</i> Supposons $f$ et $g$ Riemann-intégrables, et posons $A := \int_a^b f$ et $B := \int_a^b g$. Soit $\eps > 0$. Il existe $\delta_1 > 0$ tel que $\big| \SR{f}{\pP} - A \big| < \frac{\eps}{2}$ dès que $\pas{\pP} < \delta_1$, et $\delta_2 > 0$ tel que $\big| \SR{g}{\pP} - B \big| < \frac{\eps}{2}$ dès que $\pas{\pP} < \delta_2$. ` +
            (l === R`\min\{\delta_1, \delta_2\}` ? '' : R`Tout $\delta$ tel que $0 < \delta \leq \min \{ \delta_1, \delta_2 \}$ convient, par exemple $\delta := ` + l + R`$. `) +
            R`Posons $\delta := \min \{ \delta_1, \delta_2 \} > 0$. Si $\pas{\pP} < \delta$, l'inégalité triangulaire donne $\big| \SR{f + g}{\pP} - (A + B) \big| \leq \big| \SR{f}{\pP} - A \big| + \big| \SR{g}{\pP} - B \big| < \eps$. Donc $f + g$ est Riemann-intégrable et $\int_a^b (f + g) = A + B$.`,
          indice: R`Il faut $\delta \leq \delta_1$ et $\delta \leq \delta_2$.`,
        },
        {
          q: R`<i>Produit par un scalaire.</i> Le cas $\lambda = 0$ est l'exercice T1. Si $\lambda \neq 0$, à quel nombre appliquer la définition pour $f$ ?`,
          options: [
            { v: 'ok', t: R`$\frac{\eps}{|\lambda|}$ : alors $\big| \SR{\lambda f}{\pP} - \lambda A \big| = |\lambda| \, \big| \SR{f}{\pP} - A \big| < \eps$.`, fb: R`Le facteur $|\lambda|$ se compense exactement.` },
            { v: 'non', t: R`$\frac{\eps}{\lambda}$.`, fb: R`Si $\lambda < 0$, ce nombre est négatif : la définition demande un nombre strictement positif.` },
            { v: 'non', t: R`$\eps$.`, fb: R`On obtiendrait seulement $\big| \SR{\lambda f}{\pP} - \lambda A \big| < |\lambda| \, \eps$, qui peut dépasser $\eps$.` },
          ],
          ecrit: R`<i>Produit par un scalaire.</i> Si $\lambda = 0$, la fonction $\lambda f$ est la constante $0$ : par l'exercice T1, elle est Riemann-intégrable d'intégrale $0 = \lambda A$. Si $\lambda \neq 0$, soit $\eps > 0$ ; la définition, appliquée à $f$ avec $\frac{\eps}{|\lambda|} > 0$, fournit $\delta > 0$ tel que $\big| \SR{f}{\pP} - A \big| < \frac{\eps}{|\lambda|}$ dès que $\pas{\pP} < \delta$. Pour une telle partition marquée, $\big| \SR{\lambda f}{\pP} - \lambda A \big| = |\lambda| \, \big| \SR{f}{\pP} - A \big| < \eps$. Donc $\lambda f$ est Riemann-intégrable et $\int_a^b \lambda f = \lambda \int_a^b f$. $\square$`,
        },
      ],
    },
  ];

  (G.NIVEAUX = G.NIVEAUX || []).push(...NIVEAUX);
})(typeof window !== 'undefined' ? window : globalThis);
