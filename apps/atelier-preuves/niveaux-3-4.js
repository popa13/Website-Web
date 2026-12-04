/* Atelier des preuves — les niveaux de la section 3.4 (tests de convergence non absolue) : les
   démonstrations des notes de cours et les exercices théoriques T1 et T2, d'après les notes
   (diapo3-4.tex) et le solutionnaire (exo-sols3-4.tex). Même format que niveaux.js. */
(function (G) {
  'use strict';
  const R = String.raw;
  const { T } = G.Atelier;
  const proche = (v, w) => Math.abs(v - w) <= 1e-9 * (1 + Math.abs(w));

  const NIVEAUX = [
    {
      id: 'series-alternees', section: '3.4', source: 'Notes', numero: 'Théorème 3.17', titre: R`Test des séries alternées`,
      enonce: R`Soit $(z_n)$ une suite décroissante de nombres strictement positifs telle que $\lim z_n = 0$. Alors la série alternée $\sum (-1)^{n+1} z_n$ converge.`,
      cadre: {
        hyp: [R`la suite $(z_n)$ est décroissante et $z_n > 0$ pour tout $n$`, R`$z_n \ra 0$`],
        pieges: [
          { t: R`la série $\sum z_n$ converge`, fb: R`La convergence de $\sum z_n$ n'est pas supposée : pour $z_n = \frac1n$, elle diverge, et le test s'applique quand même.` },
          { t: R`la série $\sum (-1)^{n+1} z_n$ converge absolument`, fb: R`Ce n'est pas supposé, et c'est faux en général : la série harmonique alternée converge sans converger absolument.` },
          { t: R`$z_n = \frac1n$`, fb: R`$z_n = \frac1n$ est un exemple, pas une hypothèse.` },
        ],
        but: R`La série $\sum (-1)^{n+1} z_n$ converge.`,
        autres: [
          { t: R`La série $\sum (-1)^{n+1} z_n$ converge absolument.`, fb: R`C'est plus fort, et faux en général : $\sum \frac{(-1)^{n+1}}{n}$ converge, mais pas absolument.` },
          { t: R`La série $\sum z_n$ converge.`, fb: R`C'est faux en général ($z_n = \frac1n$), et ce n'est pas l'énoncé.` },
          { t: R`$z_n \ra 0$.`, fb: R`C'est une hypothèse.` },
        ],
      },
      etapes: [
        {
          q: R`Notons $s_n$ les sommes partielles de $\sum (-1)^{n+1} z_n$. Quelle méthode suivent les notes ?`,
          options: [
            { v: 'ok', t: R`Étudier séparément les sous-suites $(s_{2m})$ et $(s_{2m-1})$ : monotones, bornées, et de même limite.`, fb: R`Les termes alternent : les sommes partielles d'indices pairs montent, celles d'indices impairs descendent.` },
            { v: 'detour', t: R`Montrer que $|s_m - s_n| \leq z_{n+1}$ pour $m > n$, puis appliquer le critère de Cauchy.`, fb: R`Juste, et c'est une belle preuve. Les notes passent plutôt par les sous-suites d'indices pairs et impairs.` },
            { v: 'non', t: R`Comparer avec la série $\sum z_n$.`, fb: R`La série $\sum z_n$ peut diverger ($z_n = \frac1n$) : aucune comparaison utile.` },
          ],
          ecrit: R`Notons $s_n$ les sommes partielles de $\sum (-1)^{n+1} z_n$. Montrons que $(s_{2m})$ est croissante, que $(s_{2m-1})$ est décroissante, qu'elles sont bornées et qu'elles ont la même limite.`,
        },
        {
          q: R`Calculez $s_{2m+2} - s_{2m}$ à l'aide de $z_{2m+1}$ (tapez <code>a</code>) et de $z_{2m+2}$ (tapez <code>b</code>).`,
          saisie: {
            invite: R`$s_{2m+2} - s_{2m} =$`, vars: { a: ['a'], b: ['b'] }, noms: { a: 'z_{2m+1}', b: 'z_{2m+2}' },
            solution: 'a - b', faux: ['b - a', 'a + b', '-a - b'],
            tests: [
              T.vrai(R`Égalité pour des suites tirées au hasard`, (A) => {
                const m = A.i(1, 10), z = Array.from({ length: 2 * m + 2 }, () => A.u(0.01, 5));
                const s = (n) => z.slice(0, n).reduce((t, v, k) => t + ((k + 1) % 2 ? v : -v), 0);
                return { a: z[2 * m], b: z[2 * m + 1], _d: s(2 * m + 2) - s(2 * m) };
              }, (v, c) => proche(v, c._d) || R`votre expression ne donne pas $s_{2m+2} - s_{2m}$.`, 200),
            ],
          },
          ecrit: R`Pour $m \in \bN$, comme $(z_n)$ est décroissante, $s_{2m+2} - s_{2m} = z_{2m+1} - z_{2m+2} \geq 0$ et $s_{2m+1} - s_{2m-1} = -z_{2m} + z_{2m+1} \leq 0$ : la suite $(s_{2m})$ est croissante et la suite $(s_{2m-1})$ est décroissante.`,
          indice: R`Le terme d'indice $k$ est $(-1)^{k+1} z_k$ : positif si $k$ est impair.`,
        },
        {
          q: R`Pourquoi ces deux sous-suites sont-elles bornées ?`,
          options: [
            { v: 'ok', t: R`$s_{2m} = s_{2m-1} - z_{2m} \leq s_{2m-1}$, d'où $s_2 \leq s_{2m} \leq s_{2m-1} \leq s_1$.`, fb: R`Chacune est bornée par le premier terme de l'autre.` },
            { v: 'non', t: R`Parce que $z_n \ra 0$.`, fb: R`Des termes qui tendent vers $0$ ne bornent pas les sommes partielles (série harmonique). C'est l'alternance des signes qui compte.` },
            { v: 'non', t: R`Parce que $|s_n| \leq z_1 + z_2 + \cdots + z_n$.`, fb: R`C'est vrai, mais cette borne grandit avec $n$ si $\sum z_n$ diverge.` },
          ],
          ecrit: R`Comme $s_{2m} = s_{2m-1} - z_{2m} \leq s_{2m-1}$, on a $s_2 \leq s_{2m} \leq s_{2m-1} \leq s_1$ pour tout $m \in \bN$.`,
        },
        {
          q: R`Monotones et bornées, les deux sous-suites convergent : $s_{2m} \ra s$ et $s_{2m-1} \ra s'$. Pourquoi $s = s'$ ?`,
          options: [
            { v: 'ok', t: R`$s_{2m-1} - s_{2m} = z_{2m} \ra 0$, donc $s' - s = 0$.`, fb: R`C'est ici que sert l'hypothèse $z_n \ra 0$.` },
            { v: 'non', t: R`Parce que la suite $(s_n)$ converge.`, fb: R`C'est ce qu'on cherche à montrer : on tournerait en rond.` },
            { v: 'non', t: R`Parce que $s_{2m} \leq s_{2m-1}$ pour tout $m$.`, fb: R`À la limite, cela donne seulement $s \leq s'$.` },
          ],
          ecrit: R`Monotones et bornées, les deux sous-suites convergent (MPU1045) : $s_{2m} \ra s$ et $s_{2m-1} \ra s'$. Comme $s_{2m-1} - s_{2m} = z_{2m} \ra 0$, on obtient $s' - s = 0$, c'est-à-dire $s = s'$.`,
        },
        {
          q: R`Pourquoi la suite $(s_n)$ tout entière converge-t-elle vers $s$ ?`,
          options: [
            { v: 'ok', t: R`Soit $\eps > 0$ et $M$ tel que $|s_{2m} - s| < \eps$ et $|s_{2m-1} - s| < \eps$ pour $m \geq M$. Pour $n \geq 2M$, que $n = 2m$ ou $n = 2m - 1$, on a $m \geq M$, donc $|s_n - s| < \eps$.`, fb: R`Les deux sous-suites couvrent tous les indices et ont la même limite.` },
            { v: 'non', t: R`Une suite dont deux sous-suites convergent est convergente.`, fb: R`Pas en général : pour $\big( (-1)^n \big)$, les sous-suites d'indices pairs et impairs convergent, vers $1$ et $-1$. Il faut ici la même limite, et que ces sous-suites couvrent tous les indices.` },
            { v: 'non', t: R`La suite $(s_n)$ est monotone et bornée.`, fb: R`Elle n'est pas monotone : elle monte et descend à chaque terme.` },
          ],
          ecrit: R`Soit $\eps > 0$ et $M$ tel que $|s_{2m} - s| < \eps$ et $|s_{2m-1} - s| < \eps$ pour tout $m \geq M$. Pour $n \geq 2M$, que $n = 2m$ ou $n = 2m - 1$, on a $m \geq M$, donc $|s_n - s| < \eps$ : la série converge, et sa somme vaut $s$. $\square$`,
        },
      ],
    },

    {
      id: 'sommation-parties', section: '3.4', source: 'Notes', numero: 'Lemme 3.18', titre: R`Lemme d'Abel : la sommation par parties`,
      enonce: R`Soient $(x_n)$ et $(y_n)$ deux suites de nombres réels, $s_n := y_1 + \cdots + y_n$ les sommes partielles de $\sum y_n$ et $s_0 := 0$. Pour tous $m > n \geq 0$, $\sum_{k=n+1}^m x_k y_k = (x_m s_m - x_{n+1} s_n) + \sum_{k=n+1}^{m-1} (x_k - x_{k+1}) \, s_k$.`,
      cadre: {
        hyp: [R`$(x_n)$ et $(y_n)$ sont des suites de réels quelconques ; $s_n := y_1 + \cdots + y_n$ et $s_0 := 0$`],
        pieges: [
          { t: R`la série $\sum y_n$ converge`, fb: R`Rien n'est supposé sur la convergence : c'est une identité entre sommes finies, vraie pour toutes les suites.` },
          { t: R`la suite $(x_n)$ est décroissante`, fb: R`C'est une hypothèse du test de Dirichlet, pas de ce lemme.` },
          { t: R`les sommes partielles $s_n$ sont bornées`, fb: R`C'est une hypothèse du test de Dirichlet, pas de ce lemme.` },
        ],
        but: R`Pour tous $m > n \geq 0$, $\sum_{k=n+1}^m x_k y_k = (x_m s_m - x_{n+1} s_n) + \sum_{k=n+1}^{m-1} (x_k - x_{k+1}) \, s_k$.`,
        autres: [
          { t: R`La série $\sum x_n y_n$ converge.`, fb: R`C'est la conclusion du test de Dirichlet, sous d'autres hypothèses. Le lemme est une identité sur des sommes finies.` },
          { t: R`Pour tous $m > n \geq 0$, $\sum_{k=n+1}^m x_k y_k = x_m s_m - x_{n+1} s_n$.`, fb: R`Il manque la somme des $(x_k - x_{k+1}) \, s_k$ : sans elle, l'identité est fausse.` },
          { t: R`$\sum_{k=n+1}^m x_k y_k = \big( \sum_{k=n+1}^m x_k \big) \big( \sum_{k=n+1}^m y_k \big)$.`, fb: R`La somme d'un produit n'est pas le produit des sommes.` },
        ],
      },
      etapes: [
        {
          q: R`Quelle relation entre $y_k$ et les sommes partielles utiliser ?`,
          options: [
            { v: 'ok', t: R`$y_k = s_k - s_{k-1}$ pour $k \geq 1$ (avec $s_0 = 0$).`, fb: R`C'est l'analogue de $v' $ dans l'intégration par parties, avec $s_k$ dans le rôle de $v$.` },
            { v: 'non', t: R`$y_k = s_{k+1} - s_k$.`, fb: R`$s_{k+1} - s_k = y_{k+1}$ : l'indice est décalé.` },
            { v: 'non', t: R`$y_k = \frac{s_k}{k}$.`, fb: R`$\frac{s_k}{k}$ est la moyenne des $k$ premiers termes, pas le terme $y_k$.` },
          ],
          ecrit: R`Comme $y_k = s_k - s_{k-1}$ pour $k \geq 1$ (avec $s_0 = 0$), on a $\sum_{k=n+1}^m x_k y_k = \sum_{k=n+1}^m x_k s_k - \sum_{k=n+1}^m x_k s_{k-1}$.`,
        },
        {
          q: R`Remettez la fin du calcul dans l'ordre. Certaines lignes sont des pièges.`,
          ordre: {
            lignes: [
              { id: 'dec', t: R`En décalant l'indice ($k - 1$ devient $k$), la deuxième somme s'écrit $\sum_{k=n}^{m-1} x_{k+1} s_k$.`, req: [] },
              { id: 'iso', t: R`On sépare le terme $k = m$ de la première somme et le terme $k = n$ de la seconde : il reste $x_m s_m - x_{n+1} s_n$ et deux sommes de $k = n + 1$ à $m - 1$.`, req: ['dec'] },
              { id: 'reg', t: R`Ces deux sommes se regroupent en $\sum_{k=n+1}^{m-1} (x_k - x_{k+1}) \, s_k$, d'où l'identité. $\square$`, req: ['iso'] },
            ],
            pieges: [
              { id: 'p1', t: R`En décalant l'indice, la deuxième somme s'écrit $\sum_{k=n+1}^{m} x_{k+1} s_k$.`, fb: R`Les bornes changent aussi : quand $k$ va de $n + 1$ à $m$, l'indice $k - 1$ va de $n$ à $m - 1$.` },
              { id: 'p2', t: R`Ces deux sommes se regroupent en $\sum_{k=n+1}^{m-1} (x_{k+1} - x_k) \, s_k$.`, fb: R`Le signe est inversé : c'est la première somme moins la seconde, donc $x_k - x_{k+1}$.` },
            ],
          },
          ecrit: null,
          indice: R`D'abord le changement d'indice, puis les termes de bord, puis le regroupement.`,
        },
      ],
    },

    {
      id: 'dirichlet', section: '3.4', source: 'Notes', numero: 'Théorème 3.19', titre: R`Test de Dirichlet`,
      enonce: R`Soient $(x_n)$ une suite décroissante telle que $x_n \ra 0$, et $(y_n)$ une suite dont les sommes partielles $s_n := y_1 + \cdots + y_n$ sont bornées. Alors la série $\sum x_n y_n$ converge.`,
      cadre: {
        hyp: [R`$(x_n)$ est décroissante et $x_n \ra 0$`, R`les sommes partielles $s_n := y_1 + \cdots + y_n$ sont bornées`],
        pieges: [
          { t: R`la série $\sum y_n$ converge`, fb: R`On suppose seulement que ses sommes partielles sont bornées : pour $y_n = (-1)^{n+1}$, elles valent $1, 0, 1, 0, \ldots$, et la série diverge.` },
          { t: R`la série $\sum x_n$ converge`, fb: R`Ce n'est pas supposé : pour $x_n = \frac1n$, elle diverge, et le test s'applique quand même.` },
          { t: R`$y_n \geq 0$ pour tout $n$`, fb: R`Aucun signe n'est supposé pour $y_n$ (avec $y_n \geq 0$ et des sommes partielles bornées, $\sum y_n$ convergerait).` },
        ],
        but: R`La série $\sum x_n y_n$ converge.`,
        autres: [
          { t: R`La série $\sum x_n y_n$ converge absolument.`, fb: R`C'est plus fort, et faux en général : avec $x_n = \frac1n$ et $y_n = (-1)^{n+1}$, on obtient la série harmonique alternée.` },
          { t: R`La série $\sum y_n$ converge.`, fb: R`C'est faux en général ($y_n = (-1)^{n+1}$), et ce n'est pas l'énoncé.` },
          { t: R`Les sommes partielles de $\sum y_n$ sont bornées.`, fb: R`C'est une hypothèse.` },
        ],
      },
      etapes: [
        {
          q: R`Notons $t_n := x_1 y_1 + \cdots + x_n y_n$. Quel est le but intermédiaire ?`,
          options: [
            { v: 'ok', t: R`Montrer que $(t_n)$ est une suite de Cauchy.`, fb: R`On ne connaît pas la somme : le critère de Cauchy s'impose.` },
            { v: 'non', t: R`Montrer que $(t_n)$ est monotone et bornée.`, fb: R`Les termes $x_n y_n$ n'ont pas de signe fixe : $(t_n)$ n'est pas monotone en général.` },
            { v: 'non', t: R`Comparer $\sum |x_n y_n|$ à $\sum B \, x_n$.`, fb: R`La série $\sum x_n$ peut diverger ; et la convergence absolue est fausse en général.` },
          ],
          ecrit: R`Notons $t_n := x_1 y_1 + \cdots + x_n y_n$ ; montrons que $(t_n)$ est une suite de Cauchy. Par hypothèse, il existe $B > 0$ tel que $|s_n| \leq B$ pour tout $n$. Comme $(x_n)$ décroît vers $0$, on a aussi $x_n \geq 0$ et $x_k - x_{k+1} \geq 0$ pour tous $n, k$.`,
        },
        {
          q: R`Soient $m > n \geq 1$. Par le lemme d'Abel et l'inégalité triangulaire, $|t_m - t_n| \leq x_m \, |s_m| + x_{n+1} \, |s_n| + \sum_{k=n+1}^{m-1} (x_k - x_{k+1}) \, |s_k|$. Majorez ce membre de droite en fonction de $B$ et de $x_{n+1}$ (tapez <code>x</code>).`,
          saisie: {
            invite: R`$|t_m - t_n| \leq$`, vars: { B: ['B'], x: ['x'] }, noms: { x: 'x_{n+1}' },
            interdites: { m: 'Le majorant ne doit dépendre que de B et de x_{n+1}.', n: 'Le majorant ne doit dépendre que de B et de x_{n+1}.' },
            solution: '2 B x', faux: ['B x', 'x', '2 B'],
            tests: [
              T.vrai(R`Le membre de droite est $\leq$ votre majorant, pour des suites tirées au hasard`, (A) => {
                const B = A.u(0.1, 5), L = A.i(2, 20), X = A.u(0.01, 5), xs = [X];
                for (let j = 1; j < L; j++) xs.push(xs[j - 1] * A.parmi([1, A.u(0, 1)]));
                const s = Array.from({ length: L + 1 }, () => (A.r() < 0.5 ? B : A.u(0, 1) * B));
                let d = xs[L - 1] * s[L] + X * s[0];
                for (let k = 0; k < L - 1; k++) d += (xs[k] - xs[k + 1]) * s[k + 1];
                return { B, x: X, gauche: d };
              }, (v, c) => v >= c.gauche * (1 - 1e-12) - 1e-12 || R`votre majorant est plus petit que le membre de droite.`, 400),
              T.vrai(R`Votre majorant tend vers $0$ avec $x_{n+1}$`, (A) => ({ B: A.u(0.1, 5), x: 1e-9 }),
                (v) => Math.abs(v) < 1e-6 || R`votre majorant ne tend pas vers $0$ quand $x_{n+1} \ra 0$ : on ne pourra pas le rendre plus petit que $\eps$.`, 20),
            ],
          },
          ecrit: R`Soient $m > n \geq 1$. Par le lemme d'Abel et l'inégalité triangulaire, $|t_m - t_n| = \big| \sum_{k=n+1}^m x_k y_k \big| \leq x_m \, |s_m| + x_{n+1} \, |s_n| + \sum_{k=n+1}^{m-1} (x_k - x_{k+1}) \, |s_k| \leq B \big( x_m + x_{n+1} + (x_{n+1} - x_m) \big) = 2 B \, x_{n+1}$.`,
          indice: R`Majorez chaque $|s_k|$ par $B$ : la somme des $x_k - x_{k+1}$ se télescope en $x_{n+1} - x_m$.`,
        },
        {
          q: R`Soit $\eps > 0$. Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Comme $x_n \ra 0$, il existe $N$ tel que $x_n < \frac{\eps}{2B}$ pour $n \geq N$ ; pour $m > n \geq N$, $|t_m - t_n| \leq 2B \, x_{n+1} < \eps$. Par le critère de Cauchy, $\sum x_n y_n$ converge.`, fb: R`C'est la conclusion des notes.` },
            { v: 'detour', t: R`Il existe $N$ tel que $x_n < \eps$ pour $n \geq N$ ; alors $|t_m - t_n| < 2B \, \eps$ pour $m > n \geq N$, et $2B \, \eps$ est arbitrairement petit.`, fb: R`Juste aussi. Les notes prennent $\frac{\eps}{2B}$ pour obtenir exactement $\eps$.` },
            { v: 'non', t: R`La suite $(t_n)$ est bornée par $2B \, x_1$, donc elle converge.`, fb: R`Une suite bornée ne converge pas forcément.` },
          ],
          ecrit: R`Soit $\eps > 0$. Comme $x_n \ra 0$, il existe $N \in \bN$ tel que $x_n < \frac{\eps}{2B}$ pour tout $n \geq N$. Pour $m > n \geq N$, on a alors $|t_m - t_n| \leq 2B \, x_{n+1} < \eps$. Par le critère de Cauchy, la série $\sum x_n y_n$ converge. $\square$`,
        },
      ],
    },

    {
      id: 'puissances-p-q', section: '3.4', source: 'Exercice T1', titre: R`Diviser par une plus grande puissance de $n$`,
      enonce: R`Soient $(a_n)$ une suite de nombres réels et $p < q$. Montrer que si la série $\sum \frac{a_n}{n^p}$ converge, alors la série $\sum \frac{a_n}{n^q}$ converge.`,
      cadre: {
        hyp: [R`$p < q$, et $(a_n)$ est une suite de réels quelconque`, R`la série $\sum \frac{a_n}{n^p}$ converge`],
        pieges: [
          { t: R`$a_n \geq 0$ pour tout $n$`, fb: R`Aucun signe n'est supposé. (Avec $a_n \geq 0$, le test de comparaison suffirait : $\frac{a_n}{n^q} \leq \frac{a_n}{n^p}$.)` },
          { t: R`la série $\sum \frac{a_n}{n^p}$ converge absolument`, fb: R`Seule la convergence est supposée.` },
          { t: R`$p > 1$`, fb: R`$p$ est un réel quelconque ; seule compte l'inégalité $p < q$.` },
        ],
        but: R`La série $\sum \frac{a_n}{n^q}$ converge.`,
        autres: [
          { t: R`Si $\sum \frac{a_n}{n^q}$ converge, alors $\sum \frac{a_n}{n^p}$ converge.`, fb: R`C'est la réciproque, fausse : pour $a_n = 1$, $p = 0$ et $q = 2$, la série $\sum \frac{1}{n^2}$ converge, mais pas $\sum 1$.` },
          { t: R`La série $\sum \frac{a_n}{n^q}$ converge absolument.`, fb: R`C'est plus fort, et faux en général : pour $a_n = (-1)^n$, $p = \frac12$ et $q = 1$, la série $\sum \frac{(-1)^n}{n}$ converge, mais pas absolument.` },
          { t: R`$\frac{a_n}{n^q} \leq \frac{a_n}{n^p}$ pour tout $n$.`, fb: R`Ce n'est pas la conclusion, et c'est faux si $a_n < 0$.` },
        ],
      },
      etapes: [
        {
          q: R`On écrit $\frac{a_n}{n^q} = x_n y_n$ avec $y_n := \frac{a_n}{n^p}$. Que vaut $x_n$, en fonction de $n$, de $p$ et de $q$ ?`,
          saisie: {
            invite: R`$x_n =$`, vars: { n: ['n'], p: ['p'], q: ['q'] },
            solution: 'n^(p - q)', faux: ['n^(q - p)', 'n^(-q)', '1/n'],
            tests: [
              T.egal(R`$x_n \, y_n = \frac{a_n}{n^q}$ pour des valeurs tirées au hasard`, (A) => { const p = A.u(-2, 2); return { n: A.i(1, 200), p, q: p + A.u(0.05, 3) }; },
                (c) => Math.pow(c.n, c.p - c.q), 300),
            ],
          },
          ecrit: R`Posons $y_n := \frac{a_n}{n^p}$ et $x_n := n^{p-q}$ ; par les propriétés des puissances réelles (section 1.7), $x_n y_n = \frac{a_n}{n^q}$.`,
          indice: R`Il faut $x_n \cdot \frac{1}{n^p} = \frac{1}{n^q}$.`,
        },
        {
          q: R`Pourquoi la suite $(x_n)$ décroît-elle vers $0$ ?`,
          options: [
            { v: 'ok', t: R`Avec $\alpha := q - p > 0$, $x_n = \exp(-\alpha \log n)$ : $\log$ et $\exp$ sont croissantes, donc $(x_n)$ décroît ; et $\alpha \log n \ra +\infty$, donc $x_n \ra 0$.`, fb: R`C'est la justification du solutionnaire, par les propriétés de l'exponentielle et du logarithme.` },
            { v: 'non', t: R`Parce que $x_n < 1$ pour tout $n \geq 2$.`, fb: R`Être plus petit que $1$ ne dit ni que la suite décroît, ni qu'elle tend vers $0$.` },
            { v: 'non', t: R`Parce que $x_n = \frac1n$.`, fb: R`Seulement si $q - p = 1$ : l'exposant est $p - q$, un réel négatif quelconque.` },
          ],
          ecrit: R`La suite $(x_n)$ décroît vers $0$ : avec $\alpha := q - p > 0$, on a $x_n = \exp(-\alpha \log n)$ ; comme $\log$ et $\exp$ sont croissantes, $(x_n)$ est décroissante, et $\alpha \log n \ra +\infty$ donne $x_n \ra 0$.`,
        },
        {
          q: R`Pourquoi les sommes partielles de $\sum y_n$ sont-elles bornées ?`,
          options: [
            { v: 'ok', t: R`La série $\sum y_n$ converge : la suite de ses sommes partielles converge, donc elle est bornée.`, fb: R`Toute suite convergente est bornée (MPU1045).` },
            { v: 'non', t: R`Parce que $y_n \ra 0$.`, fb: R`Des termes qui tendent vers $0$ ne bornent pas les sommes partielles (série harmonique).` },
            { v: 'non', t: R`Parce que $|y_n| \leq 1$ pour tout $n$.`, fb: R`Ce n'est pas acquis, et des termes bornés ne bornent pas les sommes partielles ($y_n = 1$).` },
          ],
          ecrit: R`Par hypothèse, la série $\sum y_n$ converge : la suite de ses sommes partielles converge, donc elle est bornée (MPU1045).`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Par le test de Dirichlet, $\sum x_n y_n = \sum \frac{a_n}{n^q}$ converge.`, fb: R`Toutes ses hypothèses sont vérifiées.` },
            { v: 'non', t: R`Par le test de comparaison, car $\big| \frac{a_n}{n^q} \big| \leq \big| \frac{a_n}{n^p} \big|$.`, fb: R`Cela donnerait la convergence de $\sum \big| \frac{a_n}{n^q} \big|$ seulement si $\sum \big| \frac{a_n}{n^p} \big|$ convergeait, ce qui n'est pas supposé.` },
            { v: 'non', t: R`Par le test des séries alternées.`, fb: R`Les $a_n$ n'alternent pas forcément de signe.` },
          ],
          ecrit: R`Par le test de Dirichlet, la série $\sum x_n y_n = \sum \frac{a_n}{n^q}$ converge. $\square$`,
        },
      ],
    },

    {
      id: 'amortissement', section: '3.4', source: 'Exercice T2', titre: R`Un facteur d'amortissement $e^{-nt}$`,
      enonce: R`On suppose que les sommes partielles de la série $\sum a_n$ sont bornées. Montrer que la série $\sum_{n=1}^\infty a_n e^{-nt}$ converge pour tout $t > 0$.`,
      cadre: {
        hyp: [R`les sommes partielles de $\sum a_n$ sont bornées`],
        pieges: [
          { t: R`la série $\sum a_n$ converge`, fb: R`On suppose seulement que ses sommes partielles sont bornées : pour $a_n = (-1)^n$, la série diverge.` },
          { t: R`$a_n \ra 0$`, fb: R`Ce n'est pas supposé, et c'est faux pour $a_n = (-1)^n$.` },
          { t: R`$t > 1$`, fb: R`Le nombre $t > 0$ est quelconque, et il apparaît dans la conclusion : « pour tout $t > 0$ ».` },
        ],
        but: R`Pour tout $t > 0$, la série $\sum a_n e^{-nt}$ converge.`,
        autres: [
          { t: R`La série $\sum a_n$ converge.`, fb: R`C'est faux en général, et ce n'est pas l'énoncé.` },
          { t: R`Pour tout $t > 0$, la série $\sum e^{-nt}$ converge.`, fb: R`C'est vrai (série géométrique), mais ce n'est pas l'énoncé : il manque le facteur $a_n$.` },
          { t: R`Pour tout $t \geq 0$, la série $\sum a_n e^{-nt}$ converge.`, fb: R`Pour $t = 0$, c'est la série $\sum a_n$, qui peut diverger.` },
        ],
      },
      etapes: [
        {
          q: R`Soit $t > 0$. Quel test appliquer, et avec quelles suites ?`,
          options: [
            { v: 'ok', t: R`Le test de Dirichlet, avec $x_n := e^{-nt}$ et $y_n := a_n$.`, fb: R`Les sommes partielles de $\sum a_n$ sont bornées : il reste à voir que $(x_n)$ décroît vers $0$.` },
            { v: 'detour', t: R`Le test de comparaison, avec $|a_n e^{-nt}| \leq 2B \, e^{-nt}$, où $B$ borne les sommes partielles.`, fb: R`Juste : $|a_n| = |s_n - s_{n-1}| \leq 2B$, et la série géométrique conclut ; on obtient même la convergence absolue (c'est la remarque du solutionnaire). La solution passe par le test de Dirichlet.` },
            { v: 'non', t: R`Le test des séries alternées.`, fb: R`Les $a_n$ n'alternent pas forcément de signe.` },
          ],
          ecrit: R`Soit $t > 0$. Posons $x_n := e^{-nt} = (e^{-t})^n$ et $y_n := a_n$ : on applique le test de Dirichlet.`,
        },
        {
          q: R`Pourquoi la suite $(x_n)$ décroît-elle vers $0$ ?`,
          options: [
            { v: 'ok', t: R`Comme $\exp$ est strictement croissante, $0 < e^{-t} < 1$ : $x_{n+1} = e^{-t} \, x_n < x_n$, et la suite géométrique $\big( (e^{-t})^n \big)$ tend vers $0$.`, fb: R`C'est ici que sert $t > 0$.` },
            { v: 'non', t: R`Parce que $e^{-nt} \leq 1$.`, fb: R`Être majoré par $1$ ne dit ni que la suite décroît, ni qu'elle tend vers $0$.` },
            { v: 'non', t: R`Parce que $e^{-t} > 1$ quand $t > 0$.`, fb: R`C'est l'inverse : $e^{-t} < e^0 = 1$ quand $t > 0$.` },
          ],
          ecrit: R`Comme $\exp$ est strictement croissante, $0 < e^{-t} < e^0 = 1$. Ainsi, $x_{n+1} = e^{-t} \, x_n < x_n$ : la suite $(x_n)$ est décroissante ; géométrique de raison $e^{-t} \in (0, 1)$, elle tend vers $0$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Les sommes partielles de $\sum a_n$ sont bornées par hypothèse : le test de Dirichlet montre que $\sum a_n e^{-nt}$ converge.`, fb: R`Et ce, pour chaque $t > 0$.` },
            { v: 'non', t: R`Il faut encore montrer que $\sum a_n$ converge.`, fb: R`Le test de Dirichlet ne demande que des sommes partielles bornées.` },
            { v: 'non', t: R`Il faut encore montrer que $a_n \ra 0$.`, fb: R`Ce n'est pas demandé par le test de Dirichlet, et c'est faux en général ($a_n = (-1)^n$).` },
          ],
          ecrit: R`Par hypothèse, les sommes partielles de $\sum a_n$ sont bornées. Par le test de Dirichlet, la série $\sum a_n e^{-nt}$ converge. $\square$`,
        },
      ],
    },
  ];

  (G.NIVEAUX = G.NIVEAUX || []).push(...NIVEAUX);
})(typeof window !== 'undefined' ? window : globalThis);
