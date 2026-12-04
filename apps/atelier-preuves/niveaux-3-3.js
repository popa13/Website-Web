/* Atelier des preuves — les niveaux de la section 3.3 (tests de convergence absolue) : les
   démonstrations des notes de cours et les exercices théoriques T1 et T2, d'après les notes
   (diapo3-3.tex) et le solutionnaire (exo-sols3-3.tex). Même format que niveaux.js. */
(function (G) {
  'use strict';
  const R = String.raw;
  const { T, natureSerie } = G.Atelier;

  const NIVEAUX = [
    {
      id: 'comparaison-limite-absolue', section: '3.3', source: 'Notes', numero: 'Théorème 3.10', titre: R`Comparaison par limite, version absolue`,
      enonce: R`Soient $(x_n)$ et $(y_n)$ deux suites de nombres réels non nuls, telles que la limite $r := \lim \big| \frac{x_n}{y_n} \big|$ existe dans $\bR$. (a) Si $r \neq 0$, alors $\sum x_n$ est absolument convergente si et seulement si $\sum y_n$ l'est. (b) Si $r = 0$ et si $\sum y_n$ est absolument convergente, alors $\sum x_n$ est absolument convergente.`,
      cadre: {
        hyp: [R`$x_n \neq 0$ et $y_n \neq 0$ pour tout $n$`, R`la limite $r := \lim \big| \frac{x_n}{y_n} \big|$ existe dans $\bR$`, R`en (a) : $r \neq 0$`, R`en (b) : $r = 0$, et la série $\sum y_n$ est absolument convergente`],
        noteHyp: R`En (a), on ne sépare pas les sens ($\Ra$) et ($\Leftarrow$) : la démonstration applique le Théorème 3.4 aux suites $(|x_n|)$ et $(|y_n|)$, ce qui donne les deux sens d'un coup. Aucun des deux côtés n'y est donc supposé.`,
        pieges: [
          { t: R`$x_n > 0$ et $y_n > 0$ pour tout $n$`, fb: R`Les termes sont seulement non nuls, de signes quelconques : c'est pourquoi on passe aux valeurs absolues.` },
          { t: R`en (b) : la série $\sum x_n$ est absolument convergente`, fb: R`En (b), la convergence absolue de $\sum x_n$ est la conclusion ; c'est celle de $\sum y_n$ qui est supposée.` },
        ],
        but: R`(a) $\sum x_n$ est absolument convergente si et seulement si $\sum y_n$ l'est. (b) $\sum x_n$ est absolument convergente.`,
        autres: [
          { t: R`(a) $\sum x_n$ converge si et seulement si $\sum y_n$ converge. (b) $\sum x_n$ converge.`, fb: R`L'énoncé porte sur la convergence absolue. Pour la simple convergence, (a) serait faux : avec $x_n = \frac{(-1)^n}{n}$ et $y_n = \frac1n$, on a $r = 1$, mais seule $\sum x_n$ converge.` },
          { t: R`$\sum |x_n| = r \sum |y_n|$.`, fb: R`C'est faux en général : la limite du quotient ne donne pas les sommes.` },
          { t: R`(a) $r \neq 0$. (b) $r = 0$.`, fb: R`Ce sont des hypothèses des deux parties, pas leurs conclusions.` },
        ],
      },
      etapes: [
        {
          q: R`Quelle idée suffit ?`,
          options: [
            { v: 'ok', t: R`Appliquer le test de comparaison par limite de la section 3.1 aux suites $(|x_n|)$ et $(|y_n|)$, strictement positives, avec $\frac{|x_n|}{|y_n|} = \big| \frac{x_n}{y_n} \big| \ra r$.`, fb: R`C'est toute la démonstration des notes.` },
            { v: 'non', t: R`Appliquer le test de comparaison par limite de la section 3.1 aux suites $(x_n)$ et $(y_n)$.`, fb: R`Ce test demande des termes strictement positifs : ici, ils sont de signes quelconques.` },
            { v: 'non', t: R`Appliquer le test du quotient à la série $\sum x_n$.`, fb: R`L'hypothèse porte sur le quotient de deux suites différentes, pas sur $\frac{x_{n+1}}{x_n}$.` },
          ],
          ecrit: R`Les suites $(|x_n|)$ et $(|y_n|)$ sont strictement positives, et $\frac{|x_n|}{|y_n|} = \big| \frac{x_n}{y_n} \big| \ra r$.`,
        },
        {
          q: R`Que donnent alors les deux parties du test de la section 3.1 ?`,
          options: [
            { v: 'ok', t: R`Si $r \neq 0$, donc $r > 0$ : $\sum |x_n|$ et $\sum |y_n|$ ont la même nature. Si $r = 0$ et si $\sum |y_n|$ converge, alors $\sum |x_n|$ converge.`, fb: R`Comme $r$ est la limite de nombres positifs, $r \neq 0$ veut dire $r > 0$.` },
            { v: 'non', t: R`Seulement la partie (a) : la partie (2) du test de la section 3.1 demande $r > 0$.`, fb: R`La partie (2) de ce test traite justement le cas $r = 0$.` },
            { v: 'non', t: R`Que $\sum x_n$ et $\sum y_n$ ont la même nature.`, fb: R`Le test, appliqué aux valeurs absolues, parle de $\sum |x_n|$ et de $\sum |y_n|$ : de convergence absolue.` },
          ],
          ecrit: R`Par le test de comparaison par limite de la section 3.1, appliqué aux séries $\sum |x_n|$ et $\sum |y_n|$ : si $r \neq 0$ (donc $r > 0$), ces deux séries ont la même nature ; si $r = 0$ et si $\sum |y_n|$ converge, alors $\sum |x_n|$ converge. $\square$`,
        },
      ],
    },

    {
      id: 'test-racine', section: '3.3', source: 'Notes', numero: 'Théorème 3.11', titre: R`Test de la racine`,
      enonce: R`Soit $(x_n)$ une suite de nombres réels. (a) S'il existe $r < 1$ et $K \in \bN$ tels que $|x_n|^{1/n} \leq r$ pour tout $n \geq K$, alors la série $\sum x_n$ est absolument convergente. (b) S'il existe $K \in \bN$ tel que $|x_n|^{1/n} \geq 1$ pour tout $n \geq K$, alors la série $\sum x_n$ est divergente.`,
      cadre: {
        hyp: [R`en (a) : il existe $r < 1$ et $K \in \bN$ tels que $|x_n|^{1/n} \leq r$ pour tout $n \geq K$`, R`en (b) : il existe $K \in \bN$ tel que $|x_n|^{1/n} \geq 1$ pour tout $n \geq K$`],
        pieges: [
          { t: R`la limite $\lim |x_n|^{1/n}$ existe`, fb: R`Aucune limite n'est supposée : c'est la version limite du test (le corollaire) qui la demande.` },
          { t: R`en (a) : $|x_n|^{1/n} < 1$ pour tout $n \geq K$`, fb: R`C'est moins que l'hypothèse, et ce serait insuffisant : il faut une borne $r < 1$ fixe. Pour $x_n = \frac1n$, on a $|x_n|^{1/n} < 1$, et la série diverge.` },
          { t: R`$x_n \geq 0$ pour tout $n$`, fb: R`Aucun signe n'est supposé : le test porte sur $|x_n|$.` },
        ],
        but: R`(a) La série $\sum x_n$ est absolument convergente. (b) La série $\sum x_n$ diverge.`,
        autres: [
          { t: R`(a) La série $\sum x_n$ converge, peut-être pas absolument. (b) Elle diverge.`, fb: R`La partie (a) affirme davantage : la convergence absolue.` },
          { t: R`(a) $x_n \ra 0$. (b) $x_n \nra 0$.`, fb: R`Ce sont des étapes, pas les conclusions : (a) porte sur la convergence absolue de la série, (b) sur sa divergence.` },
          { t: R`(a) La série diverge. (b) Elle est absolument convergente.`, fb: R`C'est l'inverse : de petites racines $n$-ièmes rendent les termes petits.` },
        ],
      },
      etapes: [
        {
          q: R`(a) Pour $n \geq K$, majorez $|x_n|$ à l'aide de $r$ et de $n$.`,
          saisie: {
            invite: R`$|x_n| \leq$`, vars: { r: ['r'], n: ['n'] },
            solution: 'r^n', faux: ['r', 'r n', '1'],
            tests: [
              T.vrai(R`$|x_n| \leq$ votre majorant, quand $|x_n|^{1/n} \leq r$`, (A) => {
                const r = A.u(0.01, 0.99), n = A.i(1, 40);
                return { r, n, gauche: Math.pow(r * A.u(0.2, 1), n) };
              }, (v, c) => v >= c.gauche * (1 - 1e-12) || R`votre majorant est plus petit que $|x_n|$.`, 300),
              T.fn(R`La série $\sum_n$ (votre majorant) converge`, (A) => ({ r: A.u(0.1, 0.95) }), (f, c) => natureSerie((n) => f({ r: c.r, n })) === 'converge' || R`la série de vos majorants diverge : on ne pourra pas comparer.`, 6),
            ],
          },
          ecrit: R`(a) Comme $|x_n|^{1/n} \geq 0$, on a $0 \leq r < 1$, et $|x_n| \leq r^n$ pour tout $n \geq K$.`,
          indice: R`Élevez l'inégalité $|x_n|^{1/n} \leq r$ à la puissance $n$.`,
        },
        {
          q: R`Comment conclure (a) ?`,
          options: [
            { v: 'ok', t: R`La série géométrique $\sum r^n$ converge, car $0 \leq r < 1$ ; par le test de comparaison, $\sum |x_n|$ converge.`, fb: R`C'est le raisonnement des notes.` },
            { v: 'non', t: R`Comme $r^n \ra 0$, la série $\sum |x_n|$ converge.`, fb: R`Des termes qui tendent vers $0$ ne suffisent pas : c'est la convergence de la série géométrique qui compte.` },
            { v: 'non', t: R`Par le test du quotient.`, fb: R`On ne sait rien des quotients $\frac{x_{n+1}}{x_n}$ : on a seulement une majoration de chaque terme.` },
          ],
          ecrit: R`La série géométrique $\sum r^n$ converge (section 3.1). Par le test de comparaison, $\sum |x_n|$ converge.`,
        },
        {
          q: R`(b) Pour $n \geq K$, on a $|x_n|^{1/n} \geq 1$. Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Alors $|x_n| \geq 1$, donc $x_n \nra 0$ : par le test du terme général, $\sum x_n$ diverge.`, fb: R`Des termes qui ne tendent pas vers $0$ rendent la série divergente.` },
            { v: 'non', t: R`Alors $|x_n| \geq 1$, et la partie (2) du test de comparaison, avec $\sum 1$, montre que $\sum x_n$ diverge.`, fb: R`La comparaison montrerait seulement que $\sum |x_n|$ diverge, ce qui n'entraîne pas la divergence de $\sum x_n$. Le test du terme général conclut directement.` },
            { v: 'non', t: R`Par la version limite du test de la racine.`, fb: R`Aucune limite n'est supposée ; et c'est la version limite qui découle de ce test, pas l'inverse.` },
          ],
          ecrit: R`(b) Pour $n \geq K$, on a $|x_n| \geq 1$, donc $x_n \nra 0$. Par le test du terme général, $\sum x_n$ diverge. $\square$`,
        },
      ],
    },

    {
      id: 'racine-limite', section: '3.3', source: 'Notes', numero: 'Corollaire 3.12', titre: R`Test de la racine, version limite`,
      enonce: R`Soit $(x_n)$ une suite de nombres réels telle que la limite $r := \lim |x_n|^{1/n}$ existe dans $\bR$. Alors $\sum x_n$ est (a) absolument convergente si $r < 1$, (b) divergente si $r > 1$.`,
      cadre: {
        hyp: [R`la limite $r := \lim |x_n|^{1/n}$ existe dans $\bR$`, R`en (a) : $r < 1$`, R`en (b) : $r > 1$`],
        pieges: [
          { t: R`il existe $K$ tel que $|x_n|^{1/n} \leq r$ pour tout $n \geq K$`, fb: R`Ce n'est pas supposé : $|x_n|^{1/n}$ peut rester au-dessus de sa limite. C'est pourquoi la preuve prend un $r_1$ un peu plus grand que $r$.` },
          { t: R`$x_n \neq 0$ pour tout $n$`, fb: R`Ce n'est pas nécessaire pour le test de la racine (contrairement au test du quotient).` },
          { t: R`en (a) : la série $\sum x_n$ est absolument convergente`, fb: R`En (a), la convergence absolue est la conclusion.` },
        ],
        but: R`(a) La série $\sum x_n$ est absolument convergente. (b) La série $\sum x_n$ diverge.`,
        autres: [
          { t: R`(a) La série est absolument convergente. (b) Elle diverge, et de même si $r = 1$.`, fb: R`Pour $r = 1$, on ne peut rien conclure : pour $\sum \frac1n$ (divergente) et $\sum \frac{1}{n^2}$ (convergente), on a $r = 1$ dans les deux cas.` },
          { t: R`(a) $r < 1$. (b) $r > 1$.`, fb: R`Ce sont les hypothèses des deux cas.` },
          { t: R`(a) La série converge, peut-être pas absolument. (b) Elle diverge.`, fb: R`La partie (a) affirme davantage : la convergence absolue.` },
        ],
      },
      etapes: [
        {
          q: R`(a) Soit $r < 1$. Choisissez un nombre $r_1$, en fonction de $r$, tel que $r < r_1 < 1$.`,
          saisie: {
            invite: R`$r_1 =$`, vars: { r: ['r'] },
            solution: '(r + 1)/2', faux: ['r', '1', 'r^2'],
            tests: [
              T.vrai(R`$r < r_1 < 1$ pour tout $r \in [0, 1)$`, (A, i) => ({ r: i % 5 === 0 ? 0 : A.u(0, 0.999) }),
                (v, c) => (v > c.r && v < 1) || (v <= c.r ? R`on n'a pas $r < r_1$.` : R`on n'a pas $r_1 < 1$.`), 300),
            ],
          },
          ecrit: (l) => R`(a) Soit $r < 1$, et prenons $r_1 := ` + l + R`$, de sorte que $r < r_1 < 1$.`,
          indice: R`Le milieu de $r$ et de $1$ convient.`,
        },
        {
          q: R`Que donne la définition de la limite, avec $\eps := r_1 - r$ ?`,
          options: [
            { v: 'ok', t: R`Il existe $K$ tel que $|x_n|^{1/n} < r_1$ pour tout $n \geq K$ : la partie (a) du test de la racine s'applique avec $r_1 < 1$.`, fb: R`D'où la convergence absolue.` },
            { v: 'non', t: R`Il existe $K$ tel que $|x_n|^{1/n} \leq r$ pour tout $n \geq K$.`, fb: R`On n'obtient pas la borne $r$ elle-même : les valeurs peuvent rester au-dessus de leur limite. C'est la raison d'être de $r_1$.` },
            { v: 'non', t: R`Il existe $K$ tel que $|x_n| < r_1$ pour tout $n \geq K$.`, fb: R`C'est la racine $n$-ième de $|x_n|$ que la limite contrôle, pas $|x_n|$ lui-même.` },
          ],
          ecrit: R`Avec $\eps := r_1 - r > 0$, la définition de la limite fournit $K \in \bN$ tel que $|x_n|^{1/n} < r_1$ pour tout $n \geq K$ : la partie (a) du test de la racine s'applique avec $r_1 < 1$, et $\sum x_n$ est absolument convergente.`,
        },
        {
          q: R`(b) Soit $r > 1$. Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Avec $\eps := r - 1$, il existe $K$ tel que $|x_n|^{1/n} > 1$ pour tout $n \geq K$ : la partie (b) du test de la racine s'applique.`, fb: R`C'est le raisonnement des notes.` },
            { v: 'detour', t: R`Comme $r > 1$, on a $|x_n| \ra +\infty$, donc $x_n \nra 0$.`, fb: R`Juste : à partir d'un rang, $|x_n| \geq \big( \frac{1 + r}{2} \big)^n$. Les notes se ramènent plutôt à la partie (b) du test de la racine.` },
            { v: 'non', t: R`Avec $\eps := r - 1$, il existe $K$ tel que $|x_n| > r$ pour tout $n \geq K$.`, fb: R`La limite contrôle $|x_n|^{1/n}$, pas $|x_n|$.` },
          ],
          ecrit: R`(b) Soit $r > 1$. Avec $\eps := r - 1$, la définition de la limite fournit $K \in \bN$ tel que $|x_n|^{1/n} > 1$ pour tout $n \geq K$ : par la partie (b) du test de la racine, $\sum x_n$ diverge. $\square$`,
        },
      ],
    },

    {
      id: 'test-quotient', section: '3.3', source: 'Notes', numero: 'Théorème 3.13', titre: R`Test du quotient`,
      enonce: R`Soit $(x_n)$ une suite de nombres réels non nuls. (a) S'il existe $r$ avec $0 < r < 1$ et $K \in \bN$ tels que $\big| \frac{x_{n+1}}{x_n} \big| \leq r$ pour tout $n \geq K$, alors la série $\sum x_n$ est absolument convergente. (b) S'il existe $K \in \bN$ tel que $\big| \frac{x_{n+1}}{x_n} \big| \geq 1$ pour tout $n \geq K$, alors la série $\sum x_n$ est divergente.`,
      cadre: {
        hyp: [R`$x_n \neq 0$ pour tout $n$`, R`en (a) : il existe $0 < r < 1$ et $K \in \bN$ tels que $\big| \frac{x_{n+1}}{x_n} \big| \leq r$ pour tout $n \geq K$`, R`en (b) : il existe $K \in \bN$ tel que $\big| \frac{x_{n+1}}{x_n} \big| \geq 1$ pour tout $n \geq K$`],
        pieges: [
          { t: R`la limite $\lim \big| \frac{x_{n+1}}{x_n} \big|$ existe`, fb: R`Aucune limite n'est supposée : c'est la version limite du test (le corollaire) qui la demande.` },
          { t: R`en (a) : $\big| \frac{x_{n+1}}{x_n} \big| < 1$ pour tout $n \geq K$`, fb: R`C'est moins que l'hypothèse, et ce serait insuffisant : il faut une borne $r < 1$ fixe. Pour $x_n = \frac1n$, les quotients $\frac{n}{n+1}$ sont $< 1$, et la série diverge.` },
          { t: R`$x_n > 0$ pour tout $n$`, fb: R`Les termes sont non nuls, de signes quelconques : le test porte sur les valeurs absolues.` },
        ],
        but: R`(a) La série $\sum x_n$ est absolument convergente. (b) La série $\sum x_n$ diverge.`,
        autres: [
          { t: R`(a) La série $\sum x_n$ converge, peut-être pas absolument. (b) Elle diverge.`, fb: R`La partie (a) affirme davantage : la convergence absolue.` },
          { t: R`(a) La suite $(|x_n|)$ est décroissante à partir du rang $K$. (b) Elle est croissante.`, fb: R`Ce sont des conséquences immédiates des hypothèses, pas les conclusions, qui portent sur la série.` },
          { t: R`(a) La série diverge. (b) Elle est absolument convergente.`, fb: R`C'est l'inverse : des quotients petits font décroître les termes comme une suite géométrique.` },
        ],
      },
      etapes: [
        {
          q: R`(a) Montrons par récurrence une majoration de $|x_{K+m}|$ valable pour tout $m \in \bN$. Proposez-la en fonction de $|x_K|$ (tapez <code>X</code>), de $r$ et de $m$.`,
          saisie: {
            invite: R`$|x_{K+m}| \leq$`, vars: { X: ['X'], r: ['r'], m: ['m'] }, noms: { X: '|x_K|' },
            solution: 'X r^m', faux: ['X', 'r^m', 'X r'],
            tests: [
              T.vrai(R`$|x_{K+m}| \leq$ votre majorant, quand chaque quotient est au plus $r$`, (A) => {
                const r = A.u(0.05, 0.95), m = A.i(1, 30), X = A.u(0.01, 20);
                let x = X;
                for (let j = 0; j < m; j++) x *= r * A.parmi([1, 1, A.u(0, 1)]);
                return { X, r, m, gauche: x };
              }, (v, c) => v >= c.gauche * (1 - 1e-12) - 1e-300 || R`votre majorant est plus petit que $|x_{K+m}|$.`, 300),
              T.fn(R`La série $\sum_m$ (votre majorant) converge`, (A) => ({ X: A.u(0.5, 5), r: A.u(0.1, 0.95) }), (f, c) => natureSerie((m) => f({ X: c.X, r: c.r, m })) === 'converge' || R`la série de vos majorants diverge : on ne pourra pas comparer.`, 6),
            ],
          },
          ecrit: R`(a) Montrons par récurrence que $|x_{K+m}| \leq |x_K| \, r^m$ pour tout $m \in \bN$. Pour $m = 1$, c'est l'hypothèse avec $n = K$. Si c'est vrai pour $m$, l'hypothèse avec $n = K + m$ donne $|x_{K+m+1}| \leq |x_{K+m}| \, r \leq |x_K| \, r^{m+1}$.`,
          indice: R`Chaque pas multiplie la valeur absolue du terme par au plus $r$.`,
        },
        {
          q: R`Comment conclure (a) ?`,
          options: [
            { v: 'ok', t: R`La série géométrique $\sum_m |x_K| \, r^m$ converge ($0 < r < 1$) : par le test de comparaison, $\sum |x_n|$ converge.`, fb: R`Les termes d'indices inférieurs à $K$ ne changent pas la nature de la série.` },
            { v: 'non', t: R`La suite $(|x_n|)$ décroît à partir du rang $K$, donc la série converge.`, fb: R`Des termes décroissants ne suffisent pas : $\frac1n$ décroît, et la série harmonique diverge.` },
            { v: 'non', t: R`Par le test de la racine.`, fb: R`On n'a pas de borne sur $|x_n|^{1/n}$ en main ; la comparaison avec la série géométrique suffit.` },
          ],
          ecrit: R`Comme la série $\sum_m |x_K| \, r^m$ converge, le test de comparaison implique que $\sum |x_n|$ converge.`,
        },
        {
          q: R`(b) Pour $n \geq K$, on a $|x_{n+1}| \geq |x_n|$. Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Par récurrence, $|x_n| \geq |x_K| > 0$ pour tout $n \geq K$ : $x_n \nra 0$, et le test du terme général montre que $\sum x_n$ diverge.`, fb: R`C'est ici que sert $x_K \neq 0$.` },
            { v: 'non', t: R`Alors $|x_n| \geq 1$ pour tout $n \geq K$, et la série diverge.`, fb: R`Rien n'impose $|x_n| \geq 1$ : la borne est $|x_K|$, qui peut être petite, mais elle est $> 0$.` },
            { v: 'non', t: R`La suite $(|x_n|)$ est croissante, donc elle tend vers $+\infty$.`, fb: R`Une suite croissante peut converger : $1 - \frac{1}{2n}$. Il suffit ici que $x_n \nra 0$.` },
          ],
          ecrit: R`(b) Par récurrence, $|x_n| \geq |x_K| > 0$ pour tout $n \geq K$. Donc $x_n \nra 0$ et, par le test du terme général, $\sum x_n$ diverge. $\square$`,
        },
      ],
    },

    {
      id: 'quotient-limite', section: '3.3', source: 'Notes', numero: 'Corollaire 3.14', titre: R`Test du quotient, version limite`,
      enonce: R`Soit $(x_n)$ une suite de nombres réels non nuls telle que la limite $r := \lim \big| \frac{x_{n+1}}{x_n} \big|$ existe dans $\bR$. Alors $\sum x_n$ est (a) absolument convergente si $r < 1$, (b) divergente si $r > 1$.`,
      cadre: {
        hyp: [R`$x_n \neq 0$ pour tout $n$`, R`la limite $r := \lim \big| \frac{x_{n+1}}{x_n} \big|$ existe dans $\bR$`, R`en (a) : $r < 1$`, R`en (b) : $r > 1$`],
        pieges: [
          { t: R`la limite $\lim |x_n|^{1/n}$ existe`, fb: R`C'est l'hypothèse de la version limite du test de la racine, pas de celle-ci.` },
          { t: R`$\big| \frac{x_{n+1}}{x_n} \big| \leq r$ pour tout $n$`, fb: R`Ce n'est pas supposé : les quotients peuvent rester au-dessus de leur limite. D'où le $r_1$ un peu plus grand que $r$ dans la preuve.` },
        ],
        but: R`(a) La série $\sum x_n$ est absolument convergente. (b) La série $\sum x_n$ diverge.`,
        autres: [
          { t: R`(a) La série est absolument convergente. (b) Elle diverge, et de même si $r = 1$.`, fb: R`Pour $r = 1$, on ne peut rien conclure : $r = 1$ pour $\sum \frac1n$ (divergente) comme pour $\sum \frac{1}{n^2}$ (convergente).` },
          { t: R`(a) $r < 1$. (b) $r > 1$.`, fb: R`Ce sont les hypothèses des deux cas.` },
          { t: R`(a) La série converge, peut-être pas absolument. (b) Elle diverge.`, fb: R`La partie (a) affirme davantage : la convergence absolue.` },
        ],
      },
      etapes: [
        {
          q: R`(a) Si $r < 1$, comment se ramener au test du quotient ?`,
          options: [
            { v: 'ok', t: R`Choisir $r_1$ avec $r < r_1 < 1$ ; la définition de la limite donne $K$ tel que $\big| \frac{x_{n+1}}{x_n} \big| < r_1$ pour $n \geq K$, et la partie (a) du test s'applique avec $r_1$.`, fb: R`Comme $r \geq 0$, on a bien $0 < r_1 < 1$.` },
            { v: 'non', t: R`Appliquer la partie (a) du test avec $r$ lui-même.`, fb: R`Les quotients peuvent rester au-dessus de $r$ : avec $\big| \frac{x_{n+1}}{x_n} \big| = r + \frac1n$, aucun ne vérifie $\leq r$.` },
            { v: 'non', t: R`Choisir $r_1 := 1$.`, fb: R`La partie (a) du test demande une borne $r_1 < 1$.` },
          ],
          ecrit: R`(a) Si $r < 1$, choisissons $r_1$ tel que $r < r_1 < 1$. La définition de la limite (avec $\eps := r_1 - r$) donne $K$ tel que $\big| \frac{x_{n+1}}{x_n} \big| < r_1$ pour tout $n \geq K$. Par la partie (a) du test du quotient, $\sum x_n$ est absolument convergente.`,
        },
        {
          q: R`(b) Si $r > 1$, quel $\eps > 0$ choisir, en fonction de $r$, pour obtenir $\big| \frac{x_{n+1}}{x_n} \big| \geq 1$ à partir d'un rang ?`,
          saisie: {
            invite: R`$\eps =$`, vars: { r: ['r'] },
            solution: 'r - 1', faux: ['r', 'r + 1', '1'],
            tests: [
              T.vrai(R`$\eps > 0$ et $r - \eps \geq 1$, pour tout $r > 1$`, (A) => ({ r: A.u(1.001, 20) }),
                (e, c) => (e > 0 && c.r - e >= 1 - 1e-12) || (e <= 0 ? R`votre $\eps$ n'est pas $> 0$.` : R`on n'a pas $r - \eps \geq 1$ : les quotients pourraient être $< 1$.`), 300),
            ],
          },
          ecrit: R`(b) Si $r > 1$, la définition de la limite, avec $\eps := r - 1$, fournit $K$ tel que $\big| \frac{x_{n+1}}{x_n} \big| > 1$ pour tout $n \geq K$. La partie (b) du test du quotient implique que $\sum x_n$ diverge. $\square$`,
          indice: R`Si $\big| \frac{x_{n+1}}{x_n} \big|$ est à moins de $\eps$ de $r$, alors il dépasse $r - \eps$.`,
        },
      ],
    },

    {
      id: 'lemme-integrale', section: '3.3', source: 'Notes', numero: 'Lemme 3.15', titre: R`Intégrales impropres de fonctions positives`,
      enonce: R`Soient $a \in \bR$ et $f : [a, \infty) \ra [0, \infty)$ intégrable sur $[a, b]$ pour tout $b > a$. Alors $\int_a^\infty f$ converge si et seulement si $\sup \{ \int_a^b f : b > a \} < \infty$.`,
      // Une équivalence démontrée un sens à la fois : chaque sens a ses hypothèses (celles de l'énoncé
      // et le côté supposé) et son but (l'autre côté).
      cadres: [
        {
          sens: '⇒', avant: 0,
          hyp: [R`$f(x) \geq 0$ pour tout $x \geq a$`, R`$f$ est intégrable sur $[a, b]$ pour tout $b > a$`, R`l'intégrale $\int_a^\infty f$ converge`],
          pieges: [
            { t: R`$\sup \{ \int_a^b f : b > a \} < \infty$`, fb: R`Dans le sens ($\Ra$), c'est ce qu'il faut démontrer : on ne peut pas le supposer.` },
            { t: R`$f$ est décroissante`, fb: R`Seule la positivité est supposée ; c'est le test de l'intégrale qui demandera la décroissance.` },
            { t: R`$f(x) \ra 0$ quand $x \ra \infty$`, fb: R`Rien n'est supposé sur le comportement de $f$ à l'infini (et la convergence de l'intégrale ne l'entraîne même pas).` },
          ],
          but: R`L'ensemble $\{ \int_a^b f : b > a \}$ est majoré : $\sup \{ \int_a^b f : b > a \} < \infty$.`,
          autres: [
            { t: R`L'intégrale $\int_a^\infty f$ converge.`, fb: R`Dans le sens ($\Ra$), c'est une hypothèse : on la suppose.` },
            { t: R`$\int_a^\infty f$ converge si et seulement si $\sup \{ \int_a^b f : b > a \} < \infty$.`, fb: R`C'est l'énoncé entier ; dans le sens ($\Ra$), on n'en démontre qu'une moitié.` },
            { t: R`$f$ est bornée sur $[a, \infty)$.`, fb: R`Ce n'est pas l'énoncé, et c'est faux en général : une fonction positive non bornée, faite de pics de plus en plus hauts et de plus en plus étroits, peut avoir une intégrale convergente.` },
          ],
        },
        {
          sens: '⇐', avant: 1,
          hyp: [R`$f(x) \geq 0$ pour tout $x \geq a$`, R`$f$ est intégrable sur $[a, b]$ pour tout $b > a$`, R`$\sup \{ \int_a^b f : b > a \} < \infty$`],
          pieges: [
            { t: R`l'intégrale $\int_a^\infty f$ converge`, fb: R`Dans le sens ($\Leftarrow$), c'est ce qu'il faut démontrer : on ne peut pas le supposer.` },
            { t: R`le supremum est atteint : $\int_a^b f = \sup \{ \int_a^b f : b > a \}$ pour un certain $b > a$`, fb: R`Rien ne le garantit : pour $f(x) = e^{-x}$ sur $[0, \infty)$, on a $\int_0^b f = 1 - e^{-b} < 1$ pour tout $b$, alors que le supremum vaut $1$.` },
          ],
          but: R`L'intégrale $\int_a^\infty f$ converge.`,
          autres: [
            { t: R`$\sup \{ \int_a^b f : b > a \} < \infty$.`, fb: R`Dans le sens ($\Leftarrow$), c'est une hypothèse : on la suppose.` },
            { t: R`Si $\int_a^\infty f$ converge, alors $\sup \{ \int_a^b f : b > a \} < \infty$.`, fb: R`C'est le sens ($\Ra$), déjà démontré.` },
            { t: R`$f(x) \ra 0$ quand $x \ra \infty$.`, fb: R`Ce n'est pas l'énoncé, et ce n'est pas vrai en général, même quand l'intégrale converge.` },
          ],
        },
      ],
      etapes: [
        {
          q: R`($\Ra$) Supposons que $\int_a^\infty f$ converge. Pourquoi l'ensemble $\{ \int_a^b f : b > a \}$ est-il borné ?`,
          options: [
            { v: 'ok', t: R`Par définition, $\lim_{b \ra \infty} \int_a^b f$ existe ; comme $f \geq 0$, la fonction $b \mapsto \int_a^b f$ est croissante, donc majorée par cette limite.`, fb: R`C'est le détail derrière la phrase des notes : la limite existe, donc l'ensemble est borné.` },
            { v: 'non', t: R`Parce que $f$ est bornée.`, fb: R`Une fonction bornée peut avoir des intégrales non bornées : $f = 1$.` },
            { v: 'non', t: R`Parce que $f(x) \ra 0$ quand $x \ra \infty$.`, fb: R`Ce n'est pas supposé, et ce ne suffirait pas : pour $f(x) = \frac1x$, les intégrales $\int_1^b f = \log b$ ne sont pas bornées.` },
          ],
          ecrit: R`($\Ra$) Supposons que $\int_a^\infty f$ converge : par définition, $\lim_{b \ra \infty} \int_a^b f$ existe. Comme $f \geq 0$, la fonction $b \mapsto \int_a^b f$ est croissante, donc majorée par cette limite : l'ensemble $\{ \int_a^b f : b > a \}$ est borné.`,
        },
        {
          q: R`($\Leftarrow$) Posons $B := \sup \{ \int_a^b f : b > a \}$, fini par hypothèse. Pour montrer que $\int_a^\infty f$ converge, que suffit-il d'établir ?`,
          options: [
            { v: 'ok', t: R`Montrer que $\int_a^b f \ra B$ quand $b \ra \infty$.`, fb: R`On montre que la limite existe en devinant sa valeur : le supremum.` },
            { v: 'non', t: R`Montrer que $f(x) \ra 0$ quand $x \ra \infty$.`, fb: R`Ce ne serait ni nécessaire ni suffisant pour la convergence de l'intégrale.` },
            { v: 'non', t: R`Montrer que $\int_a^b f = B$ pour $b$ assez grand.`, fb: R`Le supremum n'est pas forcément atteint : pour $f(x) = \frac{1}{x^2}$ sur $[1, \infty)$, $\int_1^b f = 1 - \frac1b < 1 = B$.` },
          ],
          ecrit: R`($\Leftarrow$) Supposons que $B := \sup \{ \int_a^b f : b > a \} < \infty$. Montrons que $\int_a^b f \ra B$ quand $b \ra \infty$.`,
        },
        {
          q: R`Remettez la fin de la démonstration dans l'ordre. Certaines lignes sont des pièges.`,
          ordre: {
            lignes: [
              { id: 'eps', t: R`Soit $\eps > 0$.`, req: [] },
              { id: 'sup', t: R`Par définition du supremum, il existe $M > a$ tel que $B - \eps < \int_a^M f$.`, req: ['eps'] },
              { id: 'mono', t: R`Pour $b > M$, comme $f \geq 0$, on a $\int_a^M f \leq \int_a^b f \leq B$.`, req: ['sup'] },
              { id: 'fin', t: R`Ainsi, $0 \leq B - \int_a^b f < \eps$ dès que $b > M$ : $\int_a^b f \ra B$ quand $b \ra \infty$. $\square$`, req: ['mono'] },
            ],
            pieges: [
              { id: 'p1', t: R`Par définition du supremum, $\int_a^b f = B$ pour un certain $b > a$.`, fb: R`Le supremum n'est pas forcément atteint : pour $f(x) = \frac{1}{x^2}$ sur $[1, \infty)$, on a $\int_1^b f = 1 - \frac1b < 1$ pour tout $b$.` },
              { id: 'p2', t: R`Pour $b > M$, on a $\int_a^b f \leq \int_a^M f$.`, fb: R`C'est l'inverse : comme $f \geq 0$, l'intégrale grandit avec $b$.` },
            ],
          },
          ecrit: null,
          indice: R`On fixe $\eps$, on approche le supremum, puis on se sert de la croissance de $b \mapsto \int_a^b f$.`,
        },
      ],
    },

    {
      id: 'test-integrale', section: '3.3', source: 'Notes', numero: 'Théorème 3.16', titre: R`Test de l'intégrale`,
      enonce: R`Soit $f : [1, \infty) \ra \bR$ une fonction positive et décroissante. Alors la série $\sum_{k=1}^\infty f(k)$ converge si et seulement si l'intégrale impropre $\int_1^\infty f$ converge.`,
      // Une équivalence démontrée un sens à la fois, après un encadrement commun : le cadre de l'énoncé
      // entier, puis celui de chaque sens (les hypothèses de l'énoncé et le côté supposé ; l'autre côté).
      cadres: [
        {
          avant: 0,
          hyp: [R`$f(x) \geq 0$ pour tout $x \geq 1$`, R`$f$ est décroissante sur $[1, \infty)$`],
          pieges: [
            { t: R`$f$ est dérivable`, fb: R`Aucune dérivabilité n'est supposée : la monotonie suffit, et elle assure même l'intégrabilité sur chaque $[1, b]$.` },
            { t: R`la série $\sum f(k)$ converge`, fb: R`C'est l'un des deux côtés de l'équivalence : on ne le supposera que dans le sens ($\Ra$). Les hypothèses de l'énoncé, elles, valent pour toute la démonstration.` },
            { t: R`$f(x) \ra 0$ quand $x \ra \infty$`, fb: R`Ce n'est pas supposé : une fonction positive et décroissante a une limite $\geq 0$, pas forcément nulle.` },
          ],
          but: R`$\sum_{k=1}^\infty f(k)$ converge si et seulement si $\int_1^\infty f$ converge.`,
          noteBut: R`On la démontrera un sens à la fois, après un encadrement qui sert aux deux sens.`,
          autres: [
            { t: R`$\sum_{k=1}^\infty f(k) = \int_1^\infty f$.`, fb: R`C'est faux en général : pour $f(x) = \frac{1}{x^2}$, la série vaut $\frac{\pi^2}{6}$ et l'intégrale vaut $1$. Seule la nature est la même.` },
            { t: R`Si $\int_1^\infty f$ converge, alors $\sum f(k)$ converge.`, fb: R`C'est un seul sens de l'équivalence.` },
            { t: R`$f$ est positive et décroissante.`, fb: R`Ce sont les hypothèses.` },
          ],
        },
        {
          sens: '⇒', avant: 1,
          hyp: [R`$f(x) \geq 0$ pour tout $x \geq 1$`, R`$f$ est décroissante sur $[1, \infty)$`, R`la série $\sum_{k=1}^\infty f(k)$ converge`],
          pieges: [
            { t: R`l'intégrale $\int_1^\infty f$ converge`, fb: R`Dans le sens ($\Ra$), c'est ce qu'il faut démontrer : on ne peut pas le supposer.` },
            { t: R`$f$ est dérivable`, fb: R`Aucune dérivabilité n'est supposée : la monotonie suffit.` },
            { t: R`$\int_1^\infty f = \sum_{k=1}^\infty f(k)$`, fb: R`Ce n'est pas une hypothèse, et c'est faux en général : pour $f(x) = \frac{1}{x^2}$, l'intégrale vaut $1$ et la série $\frac{\pi^2}{6}$.` },
          ],
          but: R`L'intégrale $\int_1^\infty f$ converge.`,
          autres: [
            { t: R`La série $\sum_{k=1}^\infty f(k)$ converge.`, fb: R`Dans le sens ($\Ra$), c'est une hypothèse : on la suppose.` },
            { t: R`$\sum_{k=1}^\infty f(k)$ converge si et seulement si $\int_1^\infty f$ converge.`, fb: R`C'est l'énoncé entier ; dans le sens ($\Ra$), on n'en démontre qu'une moitié.` },
            { t: R`$f(x) \ra 0$ quand $x \ra \infty$.`, fb: R`C'est vrai dans ce sens (car $f(k) \ra 0$ et $f$ est décroissante), mais ce n'est pas le but.` },
          ],
        },
        {
          sens: '⇐', avant: 2,
          hyp: [R`$f(x) \geq 0$ pour tout $x \geq 1$`, R`$f$ est décroissante sur $[1, \infty)$`, R`l'intégrale $\int_1^\infty f$ converge`],
          pieges: [
            { t: R`la série $\sum_{k=1}^\infty f(k)$ converge`, fb: R`Dans le sens ($\Leftarrow$), c'est ce qu'il faut démontrer : on ne peut pas le supposer.` },
            { t: R`les sommes partielles $s_n$ sont bornées`, fb: R`Ce n'est pas supposé : c'est la clé de ce sens, à démontrer à l'aide de l'encadrement établi plus haut.` },
          ],
          but: R`La série $\sum_{k=1}^\infty f(k)$ converge.`,
          autres: [
            { t: R`L'intégrale $\int_1^\infty f$ converge.`, fb: R`Dans le sens ($\Leftarrow$), c'est une hypothèse : on la suppose.` },
            { t: R`Si $\sum f(k)$ converge, alors $\int_1^\infty f$ converge.`, fb: R`C'est le sens ($\Ra$), déjà démontré.` },
            { t: R`$\sum_{k=1}^\infty f(k) \leq \int_1^\infty f$.`, fb: R`C'est faux en général : pour $f(x) = \frac{1}{x^2}$, la série vaut $\frac{\pi^2}{6} > 1$. Le but est la convergence de la série.` },
          ],
        },
      ],
      etapes: [
        {
          q: R`Comme $f$ est positive et décroissante, comment encadrer $\int_k^{k+1} f$ ?`,
          options: [
            { v: 'ok', t: R`$f(k+1) \leq \int_k^{k+1} f \leq f(k)$, car $f(k+1) \leq f(x) \leq f(k)$ pour $k \leq x \leq k + 1$.`, fb: R`En sommant, on compare les sommes partielles aux intégrales.` },
            { v: 'non', t: R`$\int_k^{k+1} f = f(k)$.`, fb: R`Seulement si $f$ est constante sur $[k, k+1]$.` },
            { v: 'non', t: R`$f(k) \leq \int_k^{k+1} f \leq f(k+1)$.`, fb: R`C'est l'encadrement d'une fonction croissante ; ici, $f$ décroît.` },
          ],
          ecrit: R`Comme $f \geq 0$ est décroissante, $f(k+1) \leq f(x) \leq f(k)$ pour $k \leq x \leq k + 1$, d'où $f(k+1) \leq \int_k^{k+1} f \leq f(k)$. En sommant de $k = 1$ à $n$ : $\sum_{k=1}^n f(k+1) \leq \int_1^{n+1} f \leq \sum_{k=1}^n f(k) = s_n$.`,
        },
        {
          q: R`($\Ra$) Supposons que $\sum f(k)$ converge. Par le lemme sur les intégrales de fonctions positives, il suffit de majorer $\int_1^b f$ indépendamment de $b > 1$. Comment ?`,
          options: [
            { v: 'ok', t: R`Avec $n := \lfloor b \rfloor$ : $\int_1^b f \leq \int_1^{n+1} f \leq s_n \leq B$, où $B$ borne la suite convergente $(s_n)$.`, fb: R`Comme $f \geq 0$ et $b < \lfloor b \rfloor + 1$, on peut prolonger l'intégrale jusqu'à $\lfloor b \rfloor + 1$.` },
            { v: 'non', t: R`$\int_1^b f \leq f(1) \, (b - 1)$.`, fb: R`C'est vrai, mais cette borne grandit avec $b$ : elle n'est pas indépendante de $b$.` },
            { v: 'non', t: R`Avec $n := \lfloor b \rfloor - 1$ : $\int_1^b f \leq \int_1^{n+1} f \leq s_n$.`, fb: R`La première inégalité échoue : $n + 1 = \lfloor b \rfloor$ peut être $< b$, et il manque alors le morceau de $\lfloor b \rfloor$ à $b$.` },
          ],
          ecrit: R`($\Ra$) Supposons que $\sum f(k)$ converge : la suite $(s_n)$ converge, donc elle est bornée, disons par $B$. Pour $b > 1$, avec $n := \lfloor b \rfloor$, on a $\int_1^b f \leq \int_1^{n+1} f \leq s_n \leq B$. Par le lemme sur les intégrales de fonctions positives, $\int_1^\infty f$ converge.`,
        },
        {
          q: R`($\Leftarrow$) Supposons que $\int_1^\infty f$ converge : il existe $B$ tel que $\int_1^b f \leq B$ pour tout $b > 1$. Comment borner les sommes partielles ?`,
          options: [
            { v: 'ok', t: R`$s_{n+1} - s_1 = \sum_{k=1}^n f(k+1) \leq \int_1^{n+1} f \leq B$, donc $s_{n+1} \leq B + s_1$.`, fb: R`C'est l'autre moitié de l'encadrement.` },
            { v: 'non', t: R`$s_n \leq \int_1^{n+1} f \leq B$.`, fb: R`C'est l'inverse : $\int_1^{n+1} f \leq s_n$. Il faut l'autre moitié de l'encadrement, celle des $f(k+1)$.` },
            { v: 'non', t: R`$s_n \leq \int_1^n f$.`, fb: R`C'est faux : pour $f = 1$, $s_n = n > n - 1 = \int_1^n f$.` },
          ],
          ecrit: R`($\Leftarrow$) Supposons que $\int_1^\infty f$ converge : il existe $B$ tel que $\int_1^b f \leq B$ pour tout $b > 1$. Alors $s_{n+1} - s_1 = \sum_{k=1}^n f(k+1) \leq \int_1^{n+1} f \leq B$, donc $s_{n+1} \leq B + s_1$ pour tout $n$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`La série $\sum f(k)$ est à termes positifs et ses sommes partielles sont bornées : elle converge (section 3.1).`, fb: R`C'est le théorème sur les séries à termes positifs.` },
            { v: 'non', t: R`Par le test du terme général.`, fb: R`Ce test ne sert qu'à montrer une divergence.` },
            { v: 'non', t: R`Les sommes partielles sont bornées, donc elles convergent.`, fb: R`Borné ne suffit pas : il faut aussi la monotonie, que donne la positivité des termes.` },
          ],
          ecrit: R`La série $\sum f(k)$ est à termes positifs et ses sommes partielles sont bornées : elle converge. $\square$`,
        },
      ],
    },

    {
      id: 'reste-racine', section: '3.3', source: 'Exercice T1', titre: R`Majorer le reste : test de la racine`,
      enonce: R`Soient $s$ la valeur de $\sum x_n$ (lorsqu'elle converge) et $s_n$ ses sommes partielles. On suppose qu'il existe $r \in (0, 1)$ et $K \in \bN$ tels que $|x_n|^{1/n} \leq r$ pour tout $n \geq K$. Montrer que $|s - s_n| \leq \frac{r^{n+1}}{1 - r}$ pour tout $n \geq K$.`,
      cadre: {
        hyp: [R`il existe $r \in (0, 1)$ et $K \in \bN$ tels que $|x_n|^{1/n} \leq r$ pour tout $n \geq K$`],
        pieges: [
          { t: R`la série $\sum x_n$ converge, de somme $s$`, fb: R`La convergence n'est pas une hypothèse : elle découle de l'hypothèse, par le test de la racine. C'est la première chose à établir.` },
          { t: R`$|s - s_n| \leq \frac{r^{n+1}}{1 - r}$ pour tout $n \geq K$`, fb: R`C'est la conclusion.` },
          { t: R`la limite $\lim |x_n|^{1/n}$ existe et vaut $r$`, fb: R`On suppose seulement une majoration à partir du rang $K$, pas l'existence d'une limite.` },
        ],
        but: R`$|s - s_n| \leq \frac{r^{n+1}}{1 - r}$ pour tout $n \geq K$.`,
        autres: [
          { t: R`La série $\sum x_n$ converge.`, fb: R`C'est vrai (test de la racine), mais ce n'est qu'une première étape : l'énoncé majore l'erreur $|s - s_n|$.` },
          { t: R`$|s - s_n| \leq r^{n+1}$ pour tout $n \geq K$.`, fb: R`Il manque le facteur $\frac{1}{1 - r}$ : l'erreur est majorée par toute la queue géométrique $r^{n+1} + r^{n+2} + \cdots$.` },
          { t: R`$|x_n| \leq r^n$ pour tout $n \geq K$.`, fb: R`C'est une conséquence immédiate de l'hypothèse, pas la conclusion.` },
        ],
      },
      etapes: [
        {
          q: R`Que donne d'abord l'hypothèse ?`,
          options: [
            { v: 'ok', t: R`$|x_n| \leq r^n$ pour $n \geq K$ ; par le test de la racine, $\sum x_n$ converge absolument : notons $s$ sa valeur.`, fb: R`Il faut que $s$ existe avant de majorer $|s - s_n|$.` },
            { v: 'non', t: R`La série converge, par le test du quotient.`, fb: R`On ne sait rien des quotients $\frac{x_{n+1}}{x_n}$ ; c'est le test de la racine qui s'applique.` },
            { v: 'non', t: R`$s = \sum r^n = \frac{1}{1 - r}$.`, fb: R`On a seulement $|x_n| \leq r^n$ : la somme $s$ n'est pas celle de la série géométrique.` },
          ],
          ecrit: R`Pour $n \geq K$, on a $|x_n|^{1/n} \leq r$, donc $|x_n| \leq r^n$. Par le test de la racine, la série $\sum x_n$ converge absolument ; notons $s$ sa valeur.`,
        },
        {
          q: R`Soient $n \geq K$ et $m > n$. On a $|s_m - s_n| \leq |x_{n+1}| + \cdots + |x_m| \leq r^{n+1} + \cdots + r^m$. Calculez cette somme géométrique en fonction de $r$, de $n$ et de $m$.`,
          saisie: {
            invite: R`$r^{n+1} + \cdots + r^m =$`, vars: { r: ['r'], n: ['n'], m: ['m'] },
            solution: 'r^(n+1) (1 - r^(m-n))/(1 - r)', faux: ['r^(n+1)/(1 - r)', 'r^n (1 - r^m)/(1 - r)', '(1 - r^(m-n))/(1 - r)'],
            tests: [
              T.egal(R`Égalité pour des valeurs de $r$, $n$ et $m$ tirées au hasard`, (A) => { const n = A.i(1, 20); return { r: A.u(0.05, 0.95), n, m: n + A.i(1, 30) }; },
                (c) => { let s = 0; for (let k = c.n + 1; k <= c.m; k++) s += Math.pow(c.r, k); return s; }, 300),
            ],
          },
          ecrit: R`Soient $n \geq K$ et $m > n$. Par l'inégalité triangulaire et la somme d'une progression géométrique, $|s_m - s_n| \leq |x_{n+1}| + \cdots + |x_m| \leq r^{n+1} + \cdots + r^m = r^{n+1} \, \frac{1 - r^{m-n}}{1 - r} \leq \frac{r^{n+1}}{1 - r}$.`,
          indice: R`Mettez $r^{n+1}$ en facteur : il reste $1 + r + \cdots + r^{m-n-1}$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Fixer $n$ et faire $m \ra \infty$ : $|s_m - s_n| \ra |s - s_n|$, et le passage à la limite conserve l'inégalité large.`, fb: R`C'est ce que fait le solutionnaire.` },
            { v: 'non', t: R`Prendre $m = n + 1$.`, fb: R`On majorerait seulement $|x_{n+1}|$, pas l'erreur $|s - s_n|$, qui fait intervenir tous les termes suivants.` },
            { v: 'non', t: R`Faire $n \ra \infty$.`, fb: R`On veut une majoration pour chaque $n \geq K$ fixé ; c'est $m$ qu'il faut faire tendre vers l'infini.` },
          ],
          ecrit: R`Fixons $n$ et faisons $m \ra \infty$. Comme $s_m \ra s$, on a $|s_m - s_n| \ra |s - s_n|$, et le passage à la limite conserve le sens de l'inégalité : $|s - s_n| \leq \frac{r^{n+1}}{1 - r}$ pour tout $n \geq K$. $\square$`,
        },
      ],
    },

    {
      id: 'reste-quotient', section: '3.3', source: 'Exercice T2', titre: R`Majorer le reste : test du quotient`,
      enonce: R`Soient $s$ la valeur de $\sum x_n$ (lorsqu'elle converge) et $s_n$ ses sommes partielles. On suppose qu'il existe $r \in (0, 1)$ et $K \in \bN$ tels que $\big| \frac{x_{n+1}}{x_n} \big| \leq r$ pour tout $n \geq K$. Montrer que $|s - s_n| \leq \frac{r \, |x_n|}{1 - r}$ pour tout $n \geq K$.`,
      cadre: {
        hyp: [R`il existe $r \in (0, 1)$ et $K \in \bN$ tels que $\big| \frac{x_{n+1}}{x_n} \big| \leq r$ pour tout $n \geq K$ (les $x_n$ sont non nuls)`],
        pieges: [
          { t: R`la série $\sum x_n$ converge, de somme $s$`, fb: R`La convergence découle de l'hypothèse, par le test du quotient : c'est à établir.` },
          { t: R`$|x_n| \leq r^n$ pour tout $n \geq K$`, fb: R`C'est l'hypothèse de l'exercice T1 (racines), pas de celui-ci : ici, on compare chaque terme au précédent.` },
          { t: R`$|s - s_n| \leq \frac{r \, |x_n|}{1 - r}$ pour tout $n \geq K$`, fb: R`C'est la conclusion.` },
        ],
        but: R`$|s - s_n| \leq \frac{r \, |x_n|}{1 - r}$ pour tout $n \geq K$.`,
        autres: [
          { t: R`$|s - s_n| \leq \frac{r^{n+1}}{1 - r}$ pour tout $n \geq K$.`, fb: R`C'est la majoration de l'exercice T1, sous l'hypothèse du test de la racine.` },
          { t: R`$|x_{n+1}| \leq r \, |x_n|$ pour tout $n \geq K$.`, fb: R`C'est l'hypothèse, réécrite.` },
          { t: R`La série $\sum x_n$ converge absolument.`, fb: R`C'est vrai (test du quotient), mais ce n'est qu'une étape.` },
        ],
      },
      etapes: [
        {
          q: R`Soit $n \geq K$. Majorez $|x_{n+j}|$, pour $j \geq 0$, en fonction de $|x_n|$ (tapez <code>X</code>), de $r$ et de $j$.`,
          saisie: {
            invite: R`$|x_{n+j}| \leq$`, vars: { X: ['X'], r: ['r'], j: ['j'] }, noms: { X: '|x_n|' },
            solution: 'X r^j', faux: ['X r', 'r^j', 'X r^(j-1)'],
            tests: [
              T.vrai(R`$|x_{n+j}| \leq$ votre majorant, quand chaque quotient est au plus $r$`, (A) => {
                const r = A.u(0.05, 0.95), j = A.i(0, 30), X = A.u(0.01, 20);
                let x = X;
                for (let k = 0; k < j; k++) x *= r * A.parmi([1, 1, A.u(0, 1)]);
                return { X, r, j, gauche: x };
              }, (v, c) => v >= c.gauche * (1 - 1e-12) - 1e-300 || R`votre majorant est plus petit que $|x_{n+j}|$.`, 300),
              T.vrai(R`Votre majorant est atteint quand chaque quotient vaut exactement $r$ (il n'est pas trop grand)`, (A) => ({ X: A.u(0.01, 20), r: A.u(0.05, 0.95), j: A.i(0, 30) }),
                (v, c) => v <= c.X * Math.pow(c.r, c.j) * (1 + 1e-9) || R`votre majorant dépasse $|x_n| \, r^j$ : il donnerait une moins bonne majoration du reste.`, 300),
            ],
          },
          ecrit: R`Soit $n \geq K$. Par récurrence sur $j \geq 0$, $|x_{n+j}| \leq r^j \, |x_n|$ : c'est une égalité pour $j = 0$ et, si c'est vrai pour $j$, alors $|x_{n+j+1}| = \big| \frac{x_{n+j+1}}{x_{n+j}} \big| \, |x_{n+j}| \leq r \, |x_{n+j}| \leq r^{j+1} \, |x_n|$, car $n + j \geq K$.`,
          indice: R`Chaque pas multiplie la valeur absolue par au plus $r$.`,
        },
        {
          q: R`Que sait-on de la série $\sum x_n$ ?`,
          options: [
            { v: 'ok', t: R`Par le test du quotient, elle converge absolument : notons $s$ sa valeur.`, fb: R`La somme $s$ existe : on peut parler de l'erreur $|s - s_n|$.` },
            { v: 'non', t: R`Rien : il faut d'abord majorer $|s - s_n|$.`, fb: R`On ne peut pas majorer $|s - s_n|$ avant de savoir que $s$ existe.` },
            { v: 'non', t: R`Elle converge par le test de la racine.`, fb: R`L'hypothèse porte sur les quotients : c'est le test du quotient qui s'applique directement.` },
          ],
          ecrit: R`Par le test du quotient, la série $\sum x_n$ converge absolument ; notons $s$ sa valeur.`,
        },
        {
          q: R`Pour $m > n$, on a $|s_m - s_n| \leq \sum_{j=1}^{m-n} |x_{n+j}| \leq |x_n| \, (r + r^2 + \cdots + r^{m-n})$. Calculez ce majorant en fonction de $|x_n|$ (tapez <code>X</code>), de $r$, de $m$ et de $n$.`,
          saisie: {
            invite: R`$|x_n| \, (r + \cdots + r^{m-n}) =$`, vars: { X: ['X'], r: ['r'], m: ['m'], n: ['n'] }, noms: { X: '|x_n|' },
            solution: 'X r (1 - r^(m-n))/(1 - r)', faux: ['X/(1 - r)', 'X r/(1 - r)', 'X (1 - r^(m-n))/(1 - r)'],
            tests: [
              T.egal(R`Égalité pour des valeurs tirées au hasard`, (A) => { const n = A.i(1, 20); return { X: A.u(0.01, 20), r: A.u(0.05, 0.95), n, m: n + A.i(1, 30) }; },
                (c) => { let s = 0; for (let j = 1; j <= c.m - c.n; j++) s += Math.pow(c.r, j); return c.X * s; }, 300),
            ],
          },
          ecrit: R`Pour $m > n$, l'inégalité triangulaire donne $|s_m - s_n| \leq \sum_{j=1}^{m-n} |x_{n+j}| \leq |x_n| \, (r + r^2 + \cdots + r^{m-n}) = |x_n| \, r \, \frac{1 - r^{m-n}}{1 - r} \leq \frac{r \, |x_n|}{1 - r}$.`,
          indice: R`Mettez $r$ en facteur : il reste $1 + r + \cdots + r^{m-n-1}$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Faire $m \ra \infty$, comme à l'exercice T1 : $|s - s_n| \leq \frac{r \, |x_n|}{1 - r}$.`, fb: R`Le passage à la limite conserve l'inégalité large.` },
            { v: 'non', t: R`Faire $n \ra \infty$.`, fb: R`On veut une majoration pour chaque $n \geq K$ fixé ; c'est $m$ qui tend vers l'infini.` },
            { v: 'non', t: R`Prendre $m = n + 1$.`, fb: R`On majorerait seulement $|x_{n+1}|$, pas toute l'erreur $|s - s_n|$.` },
          ],
          ecrit: R`En faisant $m \ra \infty$, comme à l'exercice T1, on obtient $|s - s_n| \leq \frac{r \, |x_n|}{1 - r}$ pour tout $n \geq K$. $\square$`,
        },
      ],
    },
  ];

  (G.NIVEAUX = G.NIVEAUX || []).push(...NIVEAUX);
})(typeof window !== 'undefined' ? window : globalThis);
