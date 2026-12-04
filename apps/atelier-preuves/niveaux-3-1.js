/* Atelier des preuves — les niveaux de la section 3.1 (introduction aux séries numériques) :
   les démonstrations des notes de cours et les exercices théoriques T1 à T5, d'après les notes
   (diapo3-1.tex) et le solutionnaire (exo-sols3-1.tex). Même format que niveaux.js. */
(function (G) {
  'use strict';
  const R = String.raw;
  const { T, natureSerie } = G.Atelier;
  const proche = (v, w) => Math.abs(v - w) <= 1e-9 * (1 + Math.abs(w));

  const NIVEAUX = [
    {
      id: 'terme-general', section: '3.1', source: 'Notes', numero: 'Théorème 3.1', titre: R`Test du terme général`,
      enonce: R`Si la série $\sum x_n$ converge, alors $x_n \ra 0$.`,
      cadre: {
        hyp: [R`la série $\sum x_n$ converge`],
        pieges: [
          { t: R`$x_n \ra 0$`, fb: R`$x_n \ra 0$ est la conclusion : on ne peut pas la supposer.` },
          { t: R`$x_n \geq 0$ pour tout $n$`, fb: R`L'énoncé ne suppose rien sur le signe des termes.` },
          { t: R`la série $\sum |x_n|$ converge`, fb: R`L'énoncé suppose la convergence de $\sum x_n$, pas sa convergence absolue.` },
        ],
        but: R`$x_n \ra 0$.`,
        autres: [
          { t: R`La série $\sum x_n$ converge.`, fb: R`C'est l'hypothèse.` },
          { t: R`Si $x_n \ra 0$, alors $\sum x_n$ converge.`, fb: R`C'est la réciproque, et elle est fausse : $\frac1n \ra 0$, mais la série harmonique $\sum \frac1n$ diverge.` },
          { t: R`$s_n \ra 0$, où $s_n := x_1 + \cdots + x_n$.`, fb: R`Les sommes partielles tendent vers la somme de la série, qui n'est pas $0$ en général : pour $\sum_{n \geq 1} \frac{1}{2^n}$, on a $s_n \ra 1$.` },
        ],
      },
      etapes: [
        {
          q: R`Que veut dire « la série $\sum x_n$ converge » ?`,
          options: [
            { v: 'ok', t: R`La suite $(s_n)$ des sommes partielles, $s_n := x_1 + \cdots + x_n$, converge : $s_n \ra s$ pour un certain $s \in \bR$.`, fb: R`C'est la définition : une série est la suite de ses sommes partielles.` },
            { v: 'non', t: R`La suite $(x_n)$ converge.`, fb: R`La convergence d'une série porte sur ses sommes partielles. D'ailleurs, $x_n = 1$ définit une suite convergente, mais $\sum 1$ diverge.` },
            { v: 'non', t: R`La suite $(s_n)$ des sommes partielles est bornée.`, fb: R`Borné ne suffit pas : pour $x_n = (-1)^n$, les sommes partielles valent $-1, 0, -1, 0, \ldots$ ; elles sont bornées, mais ne convergent pas.` },
          ],
          ecrit: R`Supposons que $\sum x_n$ converge : la suite $(s_n)$ de ses sommes partielles converge, disons $s_n \ra s$.`,
          indice: R`Une série est la suite de ses sommes partielles.`,
        },
        {
          q: R`Pour $n \geq 2$, exprimez $x_n$ à l'aide des sommes partielles. Tapez <code>s</code> pour $s_n$ et <code>p</code> pour $s_{n-1}$.`,
          saisie: {
            invite: R`$x_n =$`, vars: { s: ['s', 's_n'], p: ['p'] }, noms: { s: 's_n', p: 's_{n-1}' },
            solution: 's - p', faux: ['p - s', 's + p', 's'],
            tests: [
              T.vrai(R`$x_n =$ votre expression, pour des suites $(x_n)$ tirées au hasard`, (A) => {
                const n = A.i(2, 15), x = Array.from({ length: n }, () => A.u(-5, 5)), s = x.reduce((a, b) => a + b, 0);
                return { s, p: s - x[n - 1], _xn: x[n - 1] };
              }, (v, c) => proche(v, c._xn) || R`votre expression ne donne pas $x_n$.`, 200),
            ],
          },
          ecrit: R`Pour $n \geq 2$, on a $x_n = s_n - s_{n-1}$.`,
          indice: R`$s_n$ et $s_{n-1}$ ne diffèrent que par un terme.`,
        },
        {
          q: R`Que vaut $\lim s_{n-1}$, et comment conclure ?`,
          options: [
            { v: 'ok', t: R`$s_{n-1} \ra s$ aussi (c'est la suite $(s_n)$, décalée d'un rang), donc $x_n = s_n - s_{n-1} \ra s - s = 0$.`, fb: R`C'est la conclusion des notes.` },
            { v: 'non', t: R`$s_{n-1} \ra s - x_n$, donc $x_n \ra 0$.`, fb: R`$s - x_n$ dépend de $n$ : ce n'est pas une limite. La suite $(s_{n-1})$ a la même limite que $(s_n)$.` },
            { v: 'non', t: R`On ne sait rien de $(s_{n-1})$ tant qu'on n'a pas montré que $x_n \ra 0$.`, fb: R`Ce serait tourner en rond. La suite $(s_{n-1})_{n \geq 2}$ est la suite $(s_n)$ décalée d'un rang : elle a la même limite.` },
          ],
          ecrit: R`Comme $s_{n-1} \ra s$ aussi, on obtient $\lim x_n = \lim s_n - \lim s_{n-1} = s - s = 0$. $\square$`,
          indice: R`Une suite décalée d'un rang converge vers la même limite.`,
        },
      ],
    },

    {
      id: 'sommes-bornees', section: '3.1', source: 'Notes', numero: 'Théorème 3.2', titre: R`Termes positifs et sommes partielles bornées`,
      enonce: R`Soit $(x_n)$ une suite de nombres non négatifs ($x_n \geq 0$). La série $\sum x_n$ converge si et seulement si la suite $(s_n)$ de ses sommes partielles est bornée. Dans ce cas, $\sum x_n = \sup \{ s_n : n \in \bN \}$.`,
      // Une équivalence démontrée un sens à la fois : chaque sens a ses hypothèses (celles de l'énoncé
      // et le côté supposé) et son but (l'autre côté).
      cadres: [
        {
          sens: '⇒', avant: 0,
          hyp: [R`$x_n \geq 0$ pour tout $n$`, R`la série $\sum x_n$ converge`],
          pieges: [
            { t: R`la suite $(s_n)$ est bornée`, fb: R`Dans le sens ($\Ra$), c'est ce qu'il faut démontrer : on ne peut pas le supposer.` },
            { t: R`$x_n \ra 0$`, fb: R`C'est vrai dans ce sens (test du terme général), mais c'est une conséquence de la convergence, pas une hypothèse.` },
            { t: R`la suite $(x_n)$ est décroissante`, fb: R`Seul le signe des termes est supposé, pas leur monotonie.` },
          ],
          but: R`La suite $(s_n)$ est bornée.`,
          autres: [
            { t: R`$\sum x_n$ converge si et seulement si $(s_n)$ est bornée.`, fb: R`C'est l'énoncé entier. Dans le sens ($\Ra$), on suppose que la série converge, et on montre seulement que $(s_n)$ est bornée.` },
            { t: R`La série $\sum x_n$ converge.`, fb: R`Dans le sens ($\Ra$), c'est une hypothèse : on la suppose.` },
            { t: R`$\sum x_n = \sup \{ s_n : n \in \bN \}$.`, fb: R`Cette égalité s'obtient dans l'autre sens, ($\Leftarrow$), où l'on montre que $(s_n)$ converge vers son supremum.` },
          ],
        },
        {
          sens: '⇐', avant: 1,
          hyp: [R`$x_n \geq 0$ pour tout $n$`, R`la suite $(s_n)$ est bornée`],
          pieges: [
            { t: R`la série $\sum x_n$ converge`, fb: R`Dans le sens ($\Leftarrow$), c'est ce qu'il faut démontrer : on ne peut pas le supposer.` },
            { t: R`la suite $(s_n)$ est croissante`, fb: R`C'est vrai, et ce sera la première étape de ce sens (grâce à $x_n \geq 0$) ; mais il faut le démontrer : ce n'est pas une hypothèse.` },
            { t: R`$x_n \ra 0$`, fb: R`Rien de tel n'est supposé. (Ce sera une conséquence de la convergence, par le test du terme général.)` },
          ],
          but: R`La série $\sum x_n$ converge, et $\sum x_n = \sup \{ s_n : n \in \bN \}$.`,
          autres: [
            { t: R`La suite $(s_n)$ est bornée.`, fb: R`Dans le sens ($\Leftarrow$), c'est une hypothèse.` },
            { t: R`La série $\sum x_n$ converge.`, fb: R`C'est une partie du but, mais il manque l'égalité $\sum x_n = \sup \{ s_n : n \in \bN \}$, qui se démontre dans ce sens.` },
            { t: R`La suite $(s_n)$ est croissante.`, fb: R`C'est vrai, et ce sera une étape de la preuve, mais ce n'est pas le but.` },
          ],
        },
      ],
      etapes: [
        {
          q: R`($\Ra$) Supposons que $\sum x_n$ converge. Pourquoi la suite $(s_n)$ est-elle bornée ?`,
          options: [
            { v: 'ok', t: R`La suite $(s_n)$ converge, et toute suite convergente est bornée.`, fb: R`C'est tout : ce sens n'utilise même pas $x_n \geq 0$.` },
            { v: 'non', t: R`Parce que $x_n \geq 0$ pour tout $n$.`, fb: R`Le signe ne borne rien : pour $x_n = 1$, les termes sont positifs et $s_n = n$ n'est pas bornée.` },
            { v: 'non', t: R`Parce que $x_n \ra 0$.`, fb: R`Pour $x_n = \frac1n$, on a $x_n \ra 0$, mais $(s_n)$ n'est pas bornée (série harmonique).` },
          ],
          ecrit: R`($\Ra$) Si $\sum x_n$ converge, la suite $(s_n)$ converge ; une suite convergente est bornée.`,
        },
        {
          q: R`($\Leftarrow$) Supposons que $(s_n)$ est bornée. Que donne l'hypothèse $x_n \geq 0$ sur la suite $(s_n)$ ?`,
          options: [
            { v: 'ok', t: R`Elle est croissante : $s_{n+1} = s_n + x_{n+1} \geq s_n$.`, fb: R`C'est là que sert la positivité des termes.` },
            { v: 'non', t: R`Elle est décroissante.`, fb: R`C'est l'inverse : on ajoute des termes positifs, $s_{n+1} = s_n + x_{n+1} \geq s_n$.` },
            { v: 'non', t: R`Elle est de Cauchy.`, fb: R`C'est vrai à la fin, mais c'est ce qu'il faudrait démontrer ; la positivité donne directement autre chose.` },
            { v: 'non', t: R`La suite $(x_n)$ est décroissante.`, fb: R`Rien ne l'impose : $1, 0, 1, 0, \ldots$ n'est pas décroissante. C'est la suite $(s_n)$ qu'il faut regarder.` },
          ],
          ecrit: R`($\Leftarrow$) Supposons $(s_n)$ bornée. Comme $x_n \geq 0$, on a $s_{n+1} = s_n + x_{n+1} \geq s_n$ pour tout $n$ : la suite $(s_n)$ est croissante.`,
          indice: R`Comparez $s_{n+1}$ et $s_n$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Croissante et bornée, la suite $(s_n)$ converge, vers $\sup \{ s_n : n \in \bN \}$ (théorème de la convergence monotone).`, fb: R`On obtient du même coup la valeur de la série.` },
            { v: 'non', t: R`Bornée, la suite $(s_n)$ converge.`, fb: R`Borné ne suffit pas : $\big( (-1)^n \big)$ est bornée et diverge. Il faut aussi la monotonie.` },
            { v: 'non', t: R`Par le théorème de Bolzano-Weierstrass, $(s_n)$ converge.`, fb: R`Ce théorème donne seulement une sous-suite convergente. C'est la monotonie qui conclut.` },
          ],
          ecrit: R`Croissante et bornée, la suite $(s_n)$ converge, et $\lim s_n = \sup \{ s_n : n \in \bN \}$. Ainsi, $\sum x_n$ converge et $\sum x_n = \sup \{ s_n : n \in \bN \}$. $\square$`,
        },
      ],
    },

    {
      id: 'comparaison', section: '3.1', source: 'Notes', numero: 'Théorème 3.3', titre: R`Test de comparaison`,
      enonce: R`Soient $(x_n)$ et $(y_n)$ deux suites de nombres réels, et $N \in \bN$ tel que $0 \leq x_n \leq y_n$ lorsque $n \geq N$. (1) Si $\sum y_n$ converge, alors $\sum x_n$ converge. (2) Si $\sum x_n$ diverge, alors $\sum y_n$ diverge.`,
      cadre: {
        hyp: [R`il existe $N \in \bN$ tel que $0 \leq x_n \leq y_n$ pour tout $n \geq N$`, R`en (1) : la série $\sum y_n$ converge`, R`en (2) : la série $\sum x_n$ diverge`],
        pieges: [
          { t: R`$0 \leq x_n \leq y_n$ pour tout $n \geq 1$`, fb: R`L'encadrement n'est supposé qu'à partir du rang $N$ : les premiers termes peuvent être quelconques.` },
          { t: R`en (1) : la série $\sum x_n$ converge`, fb: R`En (1), la convergence de $\sum x_n$ est la conclusion ; c'est celle de $\sum y_n$ qui est supposée.` },
          { t: R`la limite $\lim \frac{x_n}{y_n}$ existe`, fb: R`L'existence de $\lim \frac{x_n}{y_n}$ est l'hypothèse du test de comparaison par limite, pas de celui-ci.` },
        ],
        but: R`(1) La série $\sum x_n$ converge. (2) La série $\sum y_n$ diverge.`,
        autres: [
          { t: R`(1) La série $\sum y_n$ converge. (2) La série $\sum x_n$ diverge.`, fb: R`Ce sont les hypothèses des deux parties, pas leurs conclusions.` },
          { t: R`(1) La série $\sum x_n$ diverge. (2) La série $\sum y_n$ converge.`, fb: R`C'est l'inverse : une série plus petite qu'une série convergente converge, et une série plus grande qu'une série divergente diverge.` },
          { t: R`$\sum x_n \leq \sum y_n$.`, fb: R`Cette inégalité n'a de sens que si les deux séries convergent ; l'énoncé porte sur la convergence elle-même.` },
        ],
      },
      etapes: [
        {
          q: R`(1) Supposons que $\sum y_n$ converge. Quel chemin suivent les notes ?`,
          options: [
            { v: 'ok', t: R`Montrer que la suite $(s_n)$ des sommes partielles de $\sum x_n$ est une suite de Cauchy.`, fb: R`On se servira du fait que $(t_n)$, la suite des sommes partielles de $\sum y_n$, est de Cauchy.` },
            { v: 'detour', t: R`Montrer que $(s_n)$ est croissante à partir du rang $N$, et majorée.`, fb: R`Juste : pour $n \geq N$, on a $s_n \leq s_{N-1} + \sum_{k \geq N} y_k$, et une suite croissante et majorée converge. Les notes passent plutôt par le critère de Cauchy.` },
            { v: 'non', t: R`Montrer que $x_n \ra 0$.`, fb: R`Ce ne serait pas suffisant : $\frac1n \ra 0$, et pourtant la série harmonique diverge.` },
          ],
          ecrit: R`Notons $(s_n)$ et $(t_n)$ les sommes partielles de $\sum x_n$ et de $\sum y_n$. (1) Supposons que $\sum y_n$ converge ; montrons que $(s_n)$ est une suite de Cauchy.`,
          indice: R`On ne connaît pas la somme de $\sum x_n$ : quel critère établit la convergence d'une suite sans connaître sa limite ?`,
        },
        {
          q: R`Soit $\eps > 0$. Que fournit la convergence de $\sum y_n$ ?`,
          options: [
            { v: 'ok', t: R`$(t_n)$ est de Cauchy : il existe $M$ tel que $\big| \sum_{k=n+1}^{n+m} y_k \big| < \eps$ pour tout $n \geq M$ et tout $m \in \bN$.`, fb: R`C'est le critère de Cauchy, écrit avec $t_{n+m} - t_n = \sum_{k=n+1}^{n+m} y_k$.` },
            { v: 'non', t: R`Il existe $M$ tel que $y_n < \eps$ pour tout $n \geq M$.`, fb: R`C'est vrai ($y_n \ra 0$), mais pas assez : il faut contrôler des sommes d'un nombre quelconque de termes, pas un terme à la fois.` },
            { v: 'non', t: R`Il existe $M$ tel que $t_n < \eps$ pour tout $n \geq M$.`, fb: R`La suite $(t_n)$ tend vers la somme de la série, pas vers $0$. Ce sont les écarts $|t_{n+m} - t_n|$ qui deviennent petits.` },
          ],
          ecrit: R`Soit $\eps > 0$. Comme $(t_n)$ est de Cauchy, il existe $M \in \bN$ tel que $\big| \sum_{k=n+1}^{n+m} y_k \big| < \eps$ pour tout $n \geq M$ et tout $m \in \bN$.`,
        },
        {
          q: R`Posez un rang $K$, en fonction de $N$ et de $M$, à partir duquel l'encadrement $0 \leq x_k \leq y_k$ et l'inégalité de Cauchy valent tous les deux.`,
          saisie: {
            invite: R`$K =$`, vars: { N: ['N'], M: ['M'] },
            solution: 'max(N, M)', faux: ['N', 'M', 'min(N, M)'],
            tests: [
              T.vrai(R`$K$ est un entier, $K \geq N$ et $K \geq M$`, (A) => ({ N: A.i(1, 60), M: A.i(1, 60) }),
                (K, c) => (!Number.isInteger(K) ? R`un rang doit être un entier.` : K < c.N ? R`on n'a pas $K \geq N$ : l'encadrement peut échouer.` : K < c.M ? R`on n'a pas $K \geq M$ : l'inégalité de Cauchy peut échouer.` : true), 300),
            ],
          },
          ecrit: (l) => R`Posons $K := ` + l + R`$.`,
          indice: R`Il faut à la fois $n \geq N$ et $n \geq M$.`,
        },
        {
          q: R`Soient $n \geq K$ et $m \in \bN$. Comment comparer les deux sommes ?`,
          options: [
            { v: 'ok', t: R`Comme $0 \leq x_k \leq y_k$ pour $k > n \geq N$ : $\big| \sum_{k=n+1}^{n+m} x_k \big| = \sum_{k=n+1}^{n+m} x_k \leq \sum_{k=n+1}^{n+m} y_k < \eps$.`, fb: R`La positivité permet d'enlever la valeur absolue ; l'inégalité $x_k \leq y_k$ permet de passer à la somme des $y_k$.` },
            { v: 'non', t: R`$\big| \sum_{k=n+1}^{n+m} x_k \big| \leq \big| \sum_{k=n+1}^{n+m} y_k \big|$, car $x_k \leq y_k$.`, fb: R`Il faut aussi $x_k \geq 0$ : avec $x_k = -2$ et $y_k = 1$, on a $x_k \leq y_k$, mais $|x_k| > |y_k|$.` },
            { v: 'non', t: R`Chaque $x_k$ est $< \eps$, donc leur somme aussi.`, fb: R`Une somme de $m$ termes plus petits que $\eps$ peut valoir presque $m \, \eps$ : il faut contrôler la somme d'un coup.` },
          ],
          ecrit: R`Pour $n \geq K$ et $m \in \bN$, comme $0 \leq x_k \leq y_k$ pour $k > n$, on a $\big| \sum_{k=n+1}^{n+m} x_k \big| = \sum_{k=n+1}^{n+m} x_k \leq \sum_{k=n+1}^{n+m} y_k < \eps$. Ainsi, $(s_n)$ est de Cauchy, et $\sum x_n$ converge.`,
        },
        {
          q: R`(2) Comment obtenir la partie (2) ?`,
          options: [
            { v: 'ok', t: R`C'est la contraposée de (1).`, fb: R`« Si $\sum y_n$ converge, alors $\sum x_n$ converge » équivaut à « si $\sum x_n$ diverge, alors $\sum y_n$ diverge ».` },
            { v: 'non', t: R`C'est la réciproque de (1).`, fb: R`La réciproque de (1) serait « si $\sum x_n$ converge, alors $\sum y_n$ converge », qui est fausse ($x_n = \frac{1}{n^2}$ et $y_n = \frac1n$).` },
            { v: 'non', t: R`On refait la preuve de (1) en échangeant les rôles de $x_n$ et de $y_n$.`, fb: R`L'encadrement $0 \leq x_n \leq y_n$ n'est pas symétrique : on ne peut pas échanger les rôles.` },
          ],
          ecrit: R`(2) C'est la contraposée de l'énoncé (1). $\square$`,
        },
      ],
    },

    {
      id: 'comparaison-limite', section: '3.1', source: 'Notes', numero: 'Théorème 3.4', titre: R`Test de comparaison par limite`,
      enonce: R`Soient $(x_n)$ et $(y_n)$ deux suites telles que $x_n > 0$ et $y_n > 0$ pour tout $n \in \bN$, et telles que la limite $r := \lim \frac{x_n}{y_n}$ existe. Si $r > 0$, alors $\sum x_n$ converge si et seulement si $\sum y_n$ converge. (C'est la partie (1) du théorème ; la partie (2), pour $r = 0$, est laissée en exercice dans les notes.)`,
      // Une équivalence démontrée un sens à la fois, après un encadrement commun : le cadre de l'énoncé
      // entier, puis celui de chaque sens (les hypothèses de l'énoncé et le côté supposé ; l'autre côté).
      cadres: [
        {
          avant: 0,
          hyp: [R`$x_n > 0$ et $y_n > 0$ pour tout $n$`, R`la limite $r := \lim \frac{x_n}{y_n}$ existe`, R`$r > 0$`],
          pieges: [
            { t: R`$x_n \leq y_n$ pour tout $n$`, fb: R`$x_n \leq y_n$ est l'hypothèse du test de comparaison. Ici, on ne connaît que la limite du quotient, qui peut dépasser $1$.` },
            { t: R`la série $\sum y_n$ converge`, fb: R`C'est l'un des deux côtés de l'équivalence : on ne le supposera que dans le sens ($\Leftarrow$). Les hypothèses de l'énoncé, elles, valent pour toute la démonstration.` },
            { t: R`$r = 1$`, fb: R`$r$ est un nombre $> 0$ quelconque.` },
          ],
          but: R`$\sum x_n$ converge si et seulement si $\sum y_n$ converge.`,
          noteBut: R`On la démontrera un sens à la fois, après un encadrement de $x_n$ qui sert aux deux sens.`,
          autres: [
            { t: R`Si $\sum y_n$ converge, alors $\sum x_n$ converge.`, fb: R`C'est un seul sens : l'énoncé est une équivalence.` },
            { t: R`$\sum x_n = r \sum y_n$.`, fb: R`C'est faux en général : pour $x_n = \frac{1}{n^2}$ et $y_n = \frac{1}{n^2} + \frac{1}{n^3}$, on a $r = 1$, mais les sommes diffèrent.` },
            { t: R`$\frac{x_n}{y_n} \ra r > 0$.`, fb: R`C'est l'hypothèse.` },
          ],
        },
        {
          sens: '⇒', avant: 2,
          hyp: [R`$x_n > 0$ et $y_n > 0$ pour tout $n$`, R`la limite $r := \lim \frac{x_n}{y_n}$ existe`, R`$r > 0$`, R`la série $\sum x_n$ converge`],
          pieges: [
            { t: R`la série $\sum y_n$ converge`, fb: R`Dans le sens ($\Ra$), c'est ce qu'il faut démontrer : on ne peut pas le supposer.` },
            { t: R`$y_n \leq x_n$ pour tout $n$`, fb: R`Ce n'est pas supposé. On dispose seulement de l'encadrement établi plus haut, $\frac{r}{2} \, y_n < x_n < \frac{3r}{2} \, y_n$ pour $n \geq N$.` },
          ],
          but: R`La série $\sum y_n$ converge.`,
          autres: [
            { t: R`La série $\sum x_n$ converge.`, fb: R`Dans le sens ($\Ra$), c'est une hypothèse : on la suppose.` },
            { t: R`$\sum x_n$ converge si et seulement si $\sum y_n$ converge.`, fb: R`C'est le but de l'énoncé entier ; dans le sens ($\Ra$), on n'en démontre qu'une moitié.` },
            { t: R`$\frac{y_n}{x_n} \ra \frac{1}{r}$.`, fb: R`C'est vrai, mais ce n'est pas le but : il faut montrer que la série $\sum y_n$ converge.` },
          ],
        },
        {
          sens: '⇐', avant: 3,
          hyp: [R`$x_n > 0$ et $y_n > 0$ pour tout $n$`, R`la limite $r := \lim \frac{x_n}{y_n}$ existe`, R`$r > 0$`, R`la série $\sum y_n$ converge`],
          pieges: [
            { t: R`la série $\sum x_n$ converge`, fb: R`Dans le sens ($\Leftarrow$), c'est ce qu'il faut démontrer : on ne peut pas le supposer.` },
            { t: R`$r = 1$`, fb: R`$r$ est un nombre $> 0$ quelconque.` },
          ],
          but: R`La série $\sum x_n$ converge.`,
          autres: [
            { t: R`La série $\sum y_n$ converge.`, fb: R`Dans le sens ($\Leftarrow$), c'est une hypothèse : on la suppose.` },
            { t: R`Si $\sum x_n$ converge, alors $\sum y_n$ converge.`, fb: R`C'est le sens ($\Ra$), déjà démontré.` },
            { t: R`$\sum x_n = r \sum y_n$.`, fb: R`C'est faux en général : pour $x_n = \frac{1}{n^2}$ et $y_n = \frac{1}{n^2} + \frac{1}{n^3}$, on a $r = 1$, mais les sommes diffèrent. Le but est la convergence.` },
          ],
        },
      ],
      etapes: [
        {
          q: R`Pour tout $\eps > 0$, il existe $N$ tel que $\big| \frac{x_n}{y_n} - r \big| < \eps$ pour tout $n \geq N$. Choisissez $\eps$, en fonction de $r$, pour que la borne inférieure $r - \eps$ reste strictement positive.`,
          saisie: {
            invite: R`$\eps =$`, vars: { r: ['r'] },
            solution: 'r/2', faux: ['r', '2r', 'r + 1'],
            tests: [
              T.vrai(R`$\eps > 0$ et $r - \eps > 0$, pour tout $r > 0$`, (A) => ({ r: A.u(0.01, 20) }),
                (e, c) => (e > 0 && c.r - e > 0) || (e <= 0 ? R`votre $\eps$ n'est pas $> 0$.` : R`on n'a pas $r - \eps > 0$.`), 300),
            ],
          },
          ecrit: (l) => (l === R`\frac{r}{2}` ? R`Avec $\eps := \frac{r}{2}$, il existe $N \in \bN$ tel que $\big| \frac{x_n}{y_n} - r \big| < \frac{r}{2}$ pour $n \geq N$.`
            : R`Tout $\eps$ tel que $0 < \eps < r$ convient, par exemple $\eps := ` + l + R`$ ; les notes prennent $\eps := \frac{r}{2}$ : il existe $N \in \bN$ tel que $\big| \frac{x_n}{y_n} - r \big| < \frac{r}{2}$ pour $n \geq N$.`),
          indice: R`L'inégalité $\big| \frac{x_n}{y_n} - r \big| < \eps$ donne $\frac{x_n}{y_n} > r - \eps$.`,
        },
        {
          q: R`Pour $n \geq N$, on a donc $\frac{r}{2} < \frac{x_n}{y_n} < \frac{3r}{2}$. Majorez $y_n$ par un multiple de $x_n$. Tapez <code>x</code> pour $x_n$.`,
          saisie: {
            invite: R`$y_n <$`, vars: { x: ['x', 'x_n'], r: ['r'] }, noms: { x: 'x_n' },
            interdites: { y: 'Le majorant doit s’écrire avec x_n et r seulement.', y_n: 'Le majorant doit s’écrire avec x_n et r seulement.' },
            solution: '2x/r', faux: ['r x/2', 'x', '3 r x/2'],
            tests: [
              T.vrai(R`$y_n <$ votre majorant, dès que $\frac{r}{2} < \frac{x_n}{y_n} < \frac{3r}{2}$`, (A) => {
                const r = A.u(0.05, 10), y = A.u(0.01, 10), q = A.u(0.5001, 1.4999) * r;
                return { r, x: q * y, gauche: y };
              }, (v, c) => v > c.gauche * (1 - 1e-12) || R`votre majorant est plus petit que $y_n$.`, 300),
              T.fn(R`Votre majorant est de la forme $C \, x_n$`, (A) => ({ r: A.u(0.05, 10) }), (f, c) => {
                const a = f({ r: c.r, x: 1 }), b = f({ r: c.r, x: 3.7 });
                return (Number.isFinite(a) && proche(b, 3.7 * a)) || R`votre majorant n'est pas un multiple constant de $x_n$ : on ne pourrait pas le comparer à la série $\sum x_n$.`;
              }, 20),
            ],
          },
          ecrit: R`Pour $n \geq N$, on a $\frac{r}{2} < \frac{x_n}{y_n} < \frac{3r}{2}$, c'est-à-dire $\frac{r}{2} \, y_n < x_n < \frac{3r}{2} \, y_n$ ; en particulier, $y_n < \frac{2}{r} \, x_n$.`,
          indice: R`Partez de $\frac{r}{2} < \frac{x_n}{y_n}$ et multipliez par $\frac{2 y_n}{r} > 0$.`,
        },
        {
          q: R`($\Ra$) Supposons que $\sum x_n$ converge. Comment conclure ?`,
          options: [
            { v: 'ok', t: R`La série $\sum \frac{2}{r} \, x_n$ converge (linéarité) ; comme $0 < y_n < \frac{2}{r} \, x_n$ pour $n \geq N$, le test de comparaison montre que $\sum y_n$ converge.`, fb: R`C'est le raisonnement des notes.` },
            { v: 'non', t: R`Comme $y_n < \frac{2}{r} \, x_n$, on a $\sum y_n \leq \frac{2}{r} \sum x_n$, donc $\sum y_n$ converge.`, fb: R`On ne peut pas écrire $\sum y_n$ avant de savoir que cette série converge : c'est le test de comparaison qui le donne.` },
            { v: 'non', t: R`Comme $x_n \ra 0$, on a $y_n \ra 0$, donc $\sum y_n$ converge.`, fb: R`Des termes qui tendent vers $0$ ne suffisent pas (série harmonique).` },
          ],
          ecrit: R`($\Ra$) Si $\sum x_n$ converge, la série $\sum \frac{2}{r} \, x_n$ converge aussi. Comme $0 < y_n < \frac{2}{r} \, x_n$ pour $n \geq N$, le test de comparaison montre que $\sum y_n$ converge.`,
        },
        {
          q: R`($\Leftarrow$) Supposons que $\sum y_n$ converge. Comment conclure ?`,
          options: [
            { v: 'ok', t: R`La série $\sum \frac{3r}{2} \, y_n$ converge ; comme $0 < x_n < \frac{3r}{2} \, y_n$ pour $n \geq N$, le test de comparaison montre que $\sum x_n$ converge.`, fb: R`On se sert de l'autre moitié de l'encadrement.` },
            { v: 'detour', t: R`On applique ($\Ra$) en échangeant les rôles de $x_n$ et de $y_n$.`, fb: R`Juste : $\frac{y_n}{x_n} \ra \frac1r > 0$, et ($\Ra$) s'applique aux deux suites échangées. Les notes utilisent directement l'autre moitié de l'encadrement.` },
            { v: 'non', t: R`Comme $x_n < y_n$, le test de comparaison conclut.`, fb: R`On n'a pas $x_n < y_n$ en général : si $r > 1$, c'est même faux pour $n$ grand.` },
          ],
          ecrit: R`($\Leftarrow$) Si $\sum y_n$ converge, la série $\sum \frac{3r}{2} \, y_n$ converge aussi. Comme $0 < x_n < \frac{3r}{2} \, y_n$ pour $n \geq N$, le test de comparaison montre que $\sum x_n$ converge. $\square$`,
        },
      ],
    },

    {
      id: 'queue', section: '3.1', source: 'Exercice T1', titre: R`Les premiers termes ne comptent pas`,
      enonce: R`Soit $N \in \bN$. Montrer que $\sum_{n=1}^\infty x_n$ converge si et seulement si $\sum_{n=N}^\infty x_n$ converge.`,
      // Une équivalence démontrée un sens à la fois, après une relation commune : le cadre de l'énoncé
      // entier, puis celui de chaque sens (les hypothèses de l'énoncé et le côté supposé ; l'autre côté).
      cadres: [
        {
          avant: 0,
          hyp: [R`$N \in \bN$ est fixé, et $(x_n)$ est une suite de réels quelconque`],
          pieges: [
            { t: R`$x_n \geq 0$ pour tout $n$`, fb: R`L'énoncé ne suppose rien sur le signe des termes.` },
            { t: R`la série $\sum_{n=1}^\infty x_n$ converge`, fb: R`C'est l'un des deux côtés de l'équivalence : on ne le supposera que dans le sens ($\Ra$). Les hypothèses de l'énoncé, elles, valent pour toute la démonstration.` },
            { t: R`$N = 1$`, fb: R`$N$ est quelconque. (Pour $N = 1$, il n'y a d'ailleurs rien à démontrer.)` },
          ],
          but: R`$\sum_{n=1}^\infty x_n$ converge si et seulement si $\sum_{n=N}^\infty x_n$ converge.`,
          noteBut: R`On la démontrera un sens à la fois, après avoir relié les sommes partielles des deux séries.`,
          autres: [
            { t: R`$\sum_{n=1}^\infty x_n = \sum_{n=N}^\infty x_n$.`, fb: R`C'est faux en général : les deux sommes diffèrent de $x_1 + \cdots + x_{N-1}$. L'énoncé porte sur la convergence.` },
            { t: R`Si $\sum_{n=N}^\infty x_n$ converge, alors $\sum_{n=1}^\infty x_n$ converge.`, fb: R`C'est un seul sens : l'énoncé est une équivalence.` },
            { t: R`$x_n \ra 0$.`, fb: R`Ce n'est pas l'énoncé, et ce n'est pas toujours vrai : rien n'est supposé sur la série.` },
          ],
        },
        {
          sens: '⇒', avant: 1,
          hyp: [R`$N \in \bN$ est fixé, et $(x_n)$ est une suite de réels quelconque`, R`la série $\sum_{n=1}^\infty x_n$ converge`],
          pieges: [
            { t: R`la série $\sum_{n=N}^\infty x_n$ converge`, fb: R`Dans le sens ($\Ra$), c'est ce qu'il faut démontrer : on ne peut pas le supposer.` },
            { t: R`$x_n \geq 0$ pour tout $n$`, fb: R`L'énoncé ne suppose rien sur le signe des termes.` },
            { t: R`$\sum_{n=1}^\infty x_n = \sum_{n=N}^\infty x_n$`, fb: R`Ce n'est pas une hypothèse, et c'est faux en général : les deux sommes diffèrent de $x_1 + \cdots + x_{N-1}$.` },
          ],
          but: R`La série $\sum_{n=N}^\infty x_n$ converge.`,
          autres: [
            { t: R`La série $\sum_{n=1}^\infty x_n$ converge.`, fb: R`Dans le sens ($\Ra$), c'est une hypothèse : on la suppose.` },
            { t: R`$\sum_{n=N}^\infty x_n = \sum_{n=1}^\infty x_n$.`, fb: R`C'est faux en général : les deux sommes diffèrent de $x_1 + \cdots + x_{N-1}$. Le but porte sur la convergence.` },
            { t: R`$x_n \ra 0$.`, fb: R`C'est vrai dans ce sens (test du terme général), mais ce n'est pas ce qu'il faut démontrer.` },
          ],
        },
        {
          sens: '⇐', avant: 2,
          hyp: [R`$N \in \bN$ est fixé, et $(x_n)$ est une suite de réels quelconque`, R`la série $\sum_{n=N}^\infty x_n$ converge`],
          pieges: [
            { t: R`la série $\sum_{n=1}^\infty x_n$ converge`, fb: R`Dans le sens ($\Leftarrow$), c'est ce qu'il faut démontrer : on ne peut pas le supposer.` },
            { t: R`$N = 1$`, fb: R`$N$ est quelconque. (Pour $N = 1$, il n'y a d'ailleurs rien à démontrer.)` },
          ],
          but: R`La série $\sum_{n=1}^\infty x_n$ converge.`,
          autres: [
            { t: R`La série $\sum_{n=N}^\infty x_n$ converge.`, fb: R`Dans le sens ($\Leftarrow$), c'est une hypothèse : on la suppose.` },
            { t: R`Si $\sum_{n=1}^\infty x_n$ converge, alors $\sum_{n=N}^\infty x_n$ converge.`, fb: R`C'est le sens ($\Ra$), déjà démontré.` },
            { t: R`$\sum_{n=1}^\infty x_n = x_1 + \cdots + x_{N-1} + \sum_{n=N}^\infty x_n$.`, fb: R`C'est vrai une fois la convergence établie (la preuve le montre en passant), mais l'énoncé demande la convergence.` },
          ],
        },
      ],
      etapes: [
        {
          q: R`Notons $(s_n)$ et $(t_n)$ les sommes partielles de $\sum_{n=1}^\infty x_n$ et de $\sum_{n=N}^\infty x_n$, de sorte que $t_n = x_N + x_{N+1} + \cdots + x_{N+n-1}$. Pour quel indice $j$, en fonction de $n$ et de $N$, a-t-on $t_n = s_j - (x_1 + \cdots + x_{N-1})$ ?`,
          saisie: {
            invite: R`$j =$`, vars: { n: ['n'], N: ['N'] },
            solution: 'n + N - 1', faux: ['n + N', 'n', 'n - N + 1'],
            tests: [
              T.vrai(R`$t_n = s_j - (x_1 + \cdots + x_{N-1})$ pour des suites tirées au hasard`, (A) => ({ n: A.i(1, 10), N: A.i(1, 8), _x: Array.from({ length: 40 }, () => A.u(-5, 5)) }),
                (j, c) => {
                  const J = Math.round(j);
                  if (!Number.isFinite(j) || Math.abs(j - J) > 1e-9 || J < 0 || J > 40) return R`votre $j$ n'est pas un indice possible.`;
                  const x = (k) => c._x[k - 1];
                  let t = 0, s = 0, d = 0;
                  for (let k = c.N; k <= c.N + c.n - 1; k++) t += x(k);
                  for (let k = 1; k <= J; k++) s += x(k);
                  for (let k = 1; k < c.N; k++) d += x(k);
                  return proche(t, s - d) || R`l'égalité n'a pas lieu.`;
                }, 300),
            ],
          },
          ecrit: R`Notons $(s_n)$ et $(t_n)$ les sommes partielles de $\sum_{n=1}^\infty x_n$ et de $\sum_{n=N}^\infty x_n$. Pour tout $n$, on a $t_n = s_{n+N-1} - (x_1 + \cdots + x_{N-1})$ (la parenthèse est vide si $N = 1$).`,
          indice: R`Le dernier terme de $t_n$ est $x_{N+n-1}$.`,
        },
        {
          q: R`($\Ra$) Supposons que $s_n \ra s$. Pourquoi la suite $(t_n)$ converge-t-elle ?`,
          options: [
            { v: 'ok', t: R`$s_{n+N-1} \ra s$ (suite décalée) et $x_1 + \cdots + x_{N-1}$ est une constante : par linéarité de la limite, $t_n \ra s - (x_1 + \cdots + x_{N-1})$.`, fb: R`C'est la deuxième solution du solutionnaire. (La première passe par le critère de Cauchy.)` },
            { v: 'non', t: R`Parce que $t_n \leq s_n$.`, fb: R`Sans hypothèse de signe, cette inégalité est fausse ; et même vraie, une majoration ne donne pas la convergence.` },
            { v: 'non', t: R`Parce que $t_n = s_n$ pour $n$ assez grand.`, fb: R`Les deux suites diffèrent par un décalage d'indice et par la constante $x_1 + \cdots + x_{N-1}$.` },
          ],
          ecrit: R`($\Ra$) Si $s_n \ra s$, alors $s_{n+N-1} \ra s$ et, par linéarité de la limite, $t_n \ra s - (x_1 + \cdots + x_{N-1})$ : la série $\sum_{n=N}^\infty x_n$ converge.`,
        },
        {
          q: R`($\Leftarrow$) Supposons que $t_n \ra t$. Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Par linéarité, $s_{n+N-1} = t_n + (x_1 + \cdots + x_{N-1}) \ra t + x_1 + \cdots + x_{N-1}$ ; la suite $(s_n)$, dont $(s_{n+N-1})$ est la suite décalée, converge vers la même limite.`, fb: R`Et l'on obtient la valeur : $\sum_{n=1}^\infty x_n = x_1 + \cdots + x_{N-1} + \sum_{n=N}^\infty x_n$.` },
            { v: 'non', t: R`On a $s_n \geq t_n$, donc $(s_n)$ converge.`, fb: R`Sans hypothèse de signe, cette inégalité est fausse ; et une minoration ne donne pas la convergence.` },
            { v: 'non', t: R`Ce sens est faux : les premiers termes peuvent rendre la série divergente.`, fb: R`Un nombre fini de termes ne change pas la nature d'une série : ils ajoutent seulement une constante aux sommes partielles.` },
          ],
          ecrit: R`($\Leftarrow$) Si $t_n \ra t$, alors $s_{n+N-1} = t_n + (x_1 + \cdots + x_{N-1}) \ra t + x_1 + \cdots + x_{N-1}$. Comme $(s_{n+N-1})$ est la suite $(s_n)$ décalée, $(s_n)$ converge vers la même limite : la série $\sum_{n=1}^\infty x_n$ converge. $\square$`,
        },
      ],
    },

    {
      id: 'linearite', section: '3.1', source: 'Exercice T2', titre: R`Linéarité`,
      enonce: R`Montrer que si $\sum_{n=1}^\infty x_n$ et $\sum_{n=1}^\infty y_n$ convergent et si $a, b \in \bR$, alors $\sum_{n=1}^\infty (a x_n + b y_n)$ est convergente.`,
      cadre: {
        hyp: [R`les séries $\sum x_n$ et $\sum y_n$ convergent`, R`$a, b \in \bR$`],
        pieges: [
          { t: R`$x_n \geq 0$ et $y_n \geq 0$ pour tout $n$`, fb: R`L'énoncé ne suppose rien sur le signe des termes.` },
          { t: R`la série $\sum (a x_n + b y_n)$ converge`, fb: R`La convergence de $\sum (a x_n + b y_n)$ est la conclusion.` },
          { t: R`les séries $\sum |x_n|$ et $\sum |y_n|$ convergent`, fb: R`L'énoncé suppose la convergence des séries, pas leur convergence absolue.` },
        ],
        but: R`La série $\sum (a x_n + b y_n)$ converge (et sa somme vaut $a \sum x_n + b \sum y_n$).`,
        autres: [
          { t: R`La série $\sum x_n y_n$ converge.`, fb: R`C'est une autre question, et c'est faux en général : avec $x_n = y_n = \frac{(-1)^n}{\sqrt n}$, la série $\sum x_n y_n = \sum \frac1n$ diverge.` },
          { t: R`La série $\sum (a x_n + b y_n)$ converge absolument.`, fb: R`C'est plus fort, et faux en général : avec $a = 1$, $b = 0$ et $x_n = \frac{(-1)^n}{n}$, la série converge, mais pas absolument.` },
          { t: R`Les séries $\sum x_n$ et $\sum y_n$ convergent.`, fb: R`C'est l'hypothèse.` },
        ],
      },
      etapes: [
        {
          q: R`Notons $(X_n)$ et $(Y_n)$ les sommes partielles de $\sum x_n$ et de $\sum y_n$. Exprimez la somme partielle $\sum_{k=1}^n (a x_k + b y_k)$ à l'aide de $X_n$ et de $Y_n$ (tapez <code>X</code> et <code>Y</code>), et de $a$ et $b$.`,
          saisie: {
            invite: R`$\sum_{k=1}^n (a x_k + b y_k) =$`, vars: { X: ['X', 'X_n'], Y: ['Y', 'Y_n'], a: ['a'], b: ['b'] }, noms: { X: 'X_n', Y: 'Y_n' },
            solution: 'a X + b Y', faux: ['X + Y', 'a X + Y', '(a + b)(X + Y)'],
            tests: [
              T.vrai(R`Égalité pour des suites et des nombres $a$, $b$ tirés au hasard`, (A) => {
                const n = A.i(1, 12), a = A.u(-4, 4), b = A.u(-4, 4);
                let X = 0, Y = 0, S = 0;
                for (let k = 0; k < n; k++) { const x = A.u(-3, 3), y = A.u(-3, 3); X += x; Y += y; S += a * x + b * y; }
                return { a, b, X, Y, _S: S };
              }, (v, c) => proche(v, c._S) || R`votre expression ne donne pas la somme partielle.`, 300),
            ],
          },
          ecrit: R`Soient $(X_n)$ et $(Y_n)$ les sommes partielles de $\sum x_n$ et de $\sum y_n$. Alors $\sum_{k=1}^n (a x_k + b y_k) = a \sum_{k=1}^n x_k + b \sum_{k=1}^n y_k = a X_n + b Y_n$.`,
          indice: R`Une somme finie se sépare en deux sommes, et les constantes sortent.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Par linéarité de la limite, $a X_n + b Y_n \ra a \sum x_n + b \sum y_n$ : la série converge, de somme $a \sum x_n + b \sum y_n$.`, fb: R`Tout repose sur la linéarité de la limite des suites.` },
            { v: 'non', t: R`Par le test de comparaison.`, fb: R`Les termes n'ont pas de signe : le test de comparaison ne s'applique pas.` },
            { v: 'non', t: R`Parce que $a x_n + b y_n \ra 0$.`, fb: R`Des termes qui tendent vers $0$ ne suffisent pas (série harmonique).` },
          ],
          ecrit: R`Par linéarité de la limite, $a X_n + b Y_n \ra a \sum x_n + b \sum y_n$ : la série $\sum (a x_n + b y_n)$ converge, et $\sum (a x_n + b y_n) = a \sum x_n + b \sum y_n$. $\square$`,
        },
      ],
    },

    {
      id: 'carres', section: '3.1', source: 'Exercice T3', titre: R`La série des carrés`,
      enonce: R`Si $\sum x_n$ est convergente avec $x_n > 0$ pour tout $n \in \bN$, est-ce que $\sum_{n=1}^\infty x_n^2$ est convergente ?`,
      cadre: {
        hyp: [R`$x_n > 0$ pour tout $n$`, R`la série $\sum x_n$ converge`],
        pieges: [
          { t: R`la série $\sum x_n^2$ converge`, fb: R`La convergence de $\sum x_n^2$ est justement la question posée.` },
          { t: R`$x_n < 1$ pour tout $n$`, fb: R`Rien ne l'assure pour les premiers termes : $x_1$ peut valoir $100$. On sait seulement que $x_n \ra 0$.` },
          { t: R`la suite $(x_n)$ est décroissante`, fb: R`Rien n'est supposé sur la monotonie des termes.` },
        ],
        but: R`Décider si $\sum x_n^2$ converge toujours : le démontrer, ou donner un contre-exemple.`,
        autres: [
          { t: R`Démontrer que $x_n^2 \ra 0$.`, fb: R`C'est vrai, mais insuffisant : des termes qui tendent vers $0$ ne garantissent pas la convergence.` },
          { t: R`Démontrer que $\sum x_n^2 = \big( \sum x_n \big)^2$.`, fb: R`C'est faux : pour $x_n = \frac{1}{2^n}$, on a $\sum x_n^2 = \frac13$, mais $\big( \sum x_n \big)^2 = 1$.` },
          { t: R`Démontrer que $\sum x_n$ converge.`, fb: R`C'est une hypothèse.` },
        ],
      },
      etapes: [
        {
          q: R`Quelle est la réponse ?`,
          options: [
            { v: 'ok', t: R`Oui : $\sum x_n^2$ converge toujours.`, fb: R`Il reste à le démontrer.` },
            { v: 'non', t: R`Non : avec $x_n = \frac1n$, la série $\sum x_n^2$ converge, mais pas $\sum x_n$.`, fb: R`Ce n'est pas un contre-exemple : $\sum \frac1n$ diverge, donc les hypothèses ne sont pas satisfaites.` },
            { v: 'non', t: R`Cela dépend de la suite $(x_n)$.`, fb: R`La réponse est toujours la même ; on va la démontrer.` },
          ],
          ecrit: R`La réponse est oui : montrons que $\sum x_n^2$ converge.`,
        },
        {
          q: R`Quelle inégalité entre sommes partielles établir ?`,
          options: [
            { v: 'ok', t: R`$x_1^2 + \cdots + x_n^2 \leq (x_1 + \cdots + x_n)^2$ pour tout $n \geq 1$, par récurrence.`, fb: R`C'est le chemin du solutionnaire.` },
            { v: 'non', t: R`$x_1^2 + \cdots + x_n^2 \geq (x_1 + \cdots + x_n)^2$ pour tout $n \geq 1$.`, fb: R`C'est l'inverse : pour $n = 2$ et $x_1 = x_2 = 1$, on a $2 < 4$.` },
            { v: 'detour', t: R`Comme $x_n \ra 0$, on a $x_n^2 \leq x_n$ pour $n$ assez grand.`, fb: R`Juste : dès que $x_n \leq 1$, et le test de comparaison conclut aussitôt. Le solutionnaire passe par une inégalité entre sommes partielles.` },
          ],
          ecrit: R`Montrons par récurrence que $x_1^2 + \cdots + x_n^2 \leq (x_1 + \cdots + x_n)^2$ pour tout $n \geq 1$. Pour $n = 1$, c'est une égalité.`,
        },
        {
          q: R`Hérédité : supposons l'inégalité vraie au rang $k$ et posons $a := x_1 + \cdots + x_k$, $b := x_{k+1}$. Pourquoi $(a + b)^2 \geq x_1^2 + \cdots + x_{k+1}^2$ ?`,
          options: [
            { v: 'ok', t: R`$(a + b)^2 = a^2 + 2ab + b^2$, avec $a^2 \geq x_1^2 + \cdots + x_k^2$ (récurrence), $2ab > 0$ et $b^2 = x_{k+1}^2$.`, fb: R`La positivité des termes sert ici : $2ab > 0$.` },
            { v: 'non', t: R`$(a + b)^2 = a^2 + b^2$, et l'on conclut par récurrence.`, fb: R`Il manque le double produit : $(a + b)^2 = a^2 + 2ab + b^2$.` },
            { v: 'non', t: R`Parce que $a + b \geq b$.`, fb: R`Cela donne seulement $(a + b)^2 \geq x_{k+1}^2$ : il faut aussi les $k$ premiers carrés.` },
          ],
          ecrit: R`Hérédité : avec $a := x_1 + \cdots + x_k$ et $b := x_{k+1}$, l'hypothèse de récurrence et $2ab > 0$ donnent $(a + b)^2 = a^2 + 2ab + b^2 \geq x_1^2 + \cdots + x_k^2 + x_{k+1}^2$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Les sommes partielles $s_n$ de $\sum x_n$ sont bornées, disons par $B$ ; celles de $\sum x_n^2$ sont donc bornées par $B^2$, et une série à termes positifs dont les sommes partielles sont bornées converge.`, fb: R`C'est le théorème sur les séries à termes positifs, dans les deux sens.` },
            { v: 'non', t: R`Par le test du terme général, puisque $x_n^2 \ra 0$.`, fb: R`Le test du terme général ne sert qu'à montrer une divergence.` },
            { v: 'non', t: R`Les sommes partielles de $\sum x_n^2$ sont croissantes, donc elles convergent.`, fb: R`Croissante ne suffit pas : il faut aussi qu'elle soit bornée.` },
          ],
          ecrit: R`Comme $\sum x_n$ converge, ses sommes partielles sont bornées : $0 < s_n \leq B$. Par l'inégalité, $x_1^2 + \cdots + x_n^2 \leq s_n^2 \leq B^2$ : les sommes partielles de la série à termes positifs $\sum x_n^2$ sont bornées, donc elle converge. $\square$`,
        },
      ],
    },

    {
      id: 'racines', section: '3.1', source: 'Exercice T4', titre: R`La série des racines carrées`,
      enonce: R`Si $\sum x_n$ est convergente avec $x_n > 0$ pour tout $n \in \bN$, est-ce que $\sum_{n=1}^\infty \sqrt{x_n}$ est convergente ?`,
      cadre: {
        hyp: [R`$x_n > 0$ pour tout $n$`, R`la série $\sum x_n$ converge`],
        pieges: [
          { t: R`la série $\sum \sqrt{x_n}$ converge`, fb: R`La convergence de $\sum \sqrt{x_n}$ est justement la question posée.` },
          { t: R`$x_n = \frac{1}{n^2}$`, fb: R`$x_n = \frac{1}{n^2}$ est un exemple possible, pas une hypothèse : l'énoncé porte sur toutes les suites qui vérifient les hypothèses.` },
          { t: R`$x_n \leq 1$ pour tout $n$`, fb: R`Rien ne l'assure pour les premiers termes. On sait seulement que $x_n \ra 0$.` },
        ],
        but: R`Décider si $\sum \sqrt{x_n}$ converge toujours : le démontrer, ou donner un contre-exemple.`,
        autres: [
          { t: R`Démontrer que $\sum \sqrt{x_n}$ diverge toujours.`, fb: R`Pas toujours : pour $x_n = \frac{1}{n^4}$, la série $\sum \sqrt{x_n} = \sum \frac{1}{n^2}$ converge. La question est de savoir si elle converge <i>toujours</i>.` },
          { t: R`Démontrer que $\sqrt{x_n} \ra 0$.`, fb: R`C'est vrai, mais ce n'est pas la question : des termes qui tendent vers $0$ ne disent rien de la convergence.` },
          { t: R`Démontrer que $\sum x_n$ converge.`, fb: R`C'est une hypothèse.` },
        ],
      },
      etapes: [
        {
          q: R`Quelle est la réponse ?`,
          options: [
            { v: 'ok', t: R`Non, pas toujours : il suffit d'un contre-exemple.`, fb: R`Pour réfuter « toujours », un seul exemple suffit.` },
            { v: 'non', t: R`Oui, car $\sqrt{x_n} \ra 0$.`, fb: R`Des termes qui tendent vers $0$ ne suffisent pas : $\frac1n \ra 0$, et la série harmonique diverge.` },
            { v: 'non', t: R`Oui, car $\sqrt{x_n} \leq x_n$.`, fb: R`C'est l'inverse pour les petits nombres : $\sqrt{\frac14} = \frac12 > \frac14$. Or $x_n \ra 0$.` },
          ],
          ecrit: R`La réponse est non : cherchons un contre-exemple.`,
        },
        {
          q: R`Proposez une suite $x_n > 0$ telle que $\sum x_n$ converge, mais pas $\sum \sqrt{x_n}$.`,
          saisie: {
            invite: R`$x_n =$`, vars: { n: ['n'] },
            solution: '1/n^2', faux: ['1/n', '1/n^4', '1/2^n', '1/(n-5)^2'],
            tests: [
              T.fn(R`$x_n > 0$ pour $n = 1, \ldots, 2000$`, () => ({}), (f) => {
                for (let n = 1; n <= 2000; n++) { const v = f({ n }); if (!(v > 0) || !Number.isFinite(v)) return R`votre terme n'est pas $> 0$ pour $n = ` + n + R`$.`; }
                return true;
              }, 1),
              T.fn(R`La série $\sum x_n$ converge`, () => ({}), (f) => natureSerie((n) => f({ n })) === 'converge' || R`les sommes partielles de $\sum x_n$ ne se stabilisent pas : $\sum x_n$ diverge.`, 1),
              T.fn(R`La série $\sum \sqrt{x_n}$ diverge`, () => ({}), (f) => natureSerie((n) => Math.sqrt(f({ n }))) === 'diverge' || R`la série $\sum \sqrt{x_n}$ converge : ce n'est pas un contre-exemple.`, 1),
            ],
          },
          ecrit: (l) => R`Prenons $x_n := ` + l + R`$ : on a $x_n > 0$ et la série $\sum x_n$ converge, mais $\sum \sqrt{x_n}$ diverge. (Pour $x_n = \frac{1}{n^2}$ : la $p$-série $\sum \frac{1}{n^2}$ converge, et $\sum \sqrt{x_n} = \sum \frac1n$ est la série harmonique.) La réponse est donc non. $\square$`,
          indice: R`Pensez aux $p$-séries $\sum \frac{1}{n^p}$ : laquelle converge, alors que la série des racines carrées de ses termes diverge ?`,
        },
      ],
    },

    {
      id: 'moyennes-geometriques', section: '3.1', source: 'Exercice T5', titre: R`Moyennes géométriques`,
      enonce: R`Si $\sum x_n$ est convergente avec $x_n > 0$ pour tout $n \in \bN$, est-ce que $\sum_{n=1}^\infty \sqrt{x_n x_{n+1}}$ est convergente ?`,
      cadre: {
        hyp: [R`$x_n > 0$ pour tout $n$`, R`la série $\sum x_n$ converge`],
        pieges: [
          { t: R`la série $\sum \sqrt{x_n x_{n+1}}$ converge`, fb: R`La convergence de $\sum \sqrt{x_n x_{n+1}}$ est justement la question posée.` },
          { t: R`la suite $(x_n)$ est décroissante`, fb: R`Rien n'est supposé sur la monotonie des termes. (Si elle l'était, on aurait tout de suite $\sqrt{x_n x_{n+1}} \leq x_n$.)` },
          { t: R`la série $\sum \sqrt{x_n}$ converge`, fb: R`La convergence de $\sum \sqrt{x_n}$ n'est pas supposée, et elle est fausse en général (exercice T4).` },
        ],
        but: R`Décider si $\sum \sqrt{x_n x_{n+1}}$ converge toujours : le démontrer, ou donner un contre-exemple.`,
        autres: [
          { t: R`Démontrer que $\sqrt{x_n x_{n+1}} \ra 0$.`, fb: R`C'est vrai, mais insuffisant pour la convergence de la série.` },
          { t: R`Démontrer que $\sum x_n x_{n+1}$ converge.`, fb: R`C'est une autre série, sans la racine carrée.` },
          { t: R`Démontrer que $\sum x_n$ converge.`, fb: R`C'est une hypothèse.` },
        ],
      },
      etapes: [
        {
          q: R`Quelle est la réponse ?`,
          options: [
            { v: 'ok', t: R`Oui : la série converge toujours.`, fb: R`Il reste à le démontrer, par comparaison.` },
            { v: 'non', t: R`Non, comme à l'exercice T4 : la racine carrée peut tout gâcher.`, fb: R`Ici, on prend la racine d'un produit de <i>deux</i> termes de la série : une moyenne géométrique, que l'on peut contrôler par une moyenne arithmétique.` },
            { v: 'non', t: R`Oui, mais seulement si $(x_n)$ est décroissante.`, fb: R`La monotonie n'est pas nécessaire : une inégalité entre $\sqrt{ab}$ et $a + b$ suffit.` },
          ],
          ecrit: R`La réponse est oui : montrons que $\sum \sqrt{x_n x_{n+1}}$ converge.`,
        },
        {
          q: R`Trouvez une constante $C$ telle que $\sqrt{ab} \leq C \, (a + b)$ pour tous les nombres $a, b > 0$.`,
          saisie: {
            invite: R`$C =$`, vars: {},
            interdites: { a: 'C doit être un nombre : il ne peut pas dépendre de a ni de b.', b: 'C doit être un nombre : il ne peut pas dépendre de a ni de b.' },
            solution: '1/sqrt(2)', faux: ['1/4', '1/3'],
            tests: [
              T.vrai(R`$\sqrt{ab} \leq C \, (a + b)$ pour des $a, b > 0$ tirés au hasard, dont des cas $a = b$`, (A, i) => { const a = A.u(0.001, 50); return { a, b: i % 3 === 0 ? a : A.u(0.001, 50) }; },
                (C, c) => Math.sqrt(c.a * c.b) <= C * (c.a + c.b) * (1 + 1e-12) || R`l'inégalité échoue.`, 300),
            ],
          },
          ecrit: (l) => R`Pour $a, b > 0$, on a $\sqrt{ab} \leq C \, (a + b)$ avec $C := ` + l + R`$. (Par exemple, $(a + b)^2 = a^2 + 2ab + b^2 \geq 2ab$ donne $\sqrt{ab} \leq \frac{a + b}{\sqrt 2}$.)`,
          indice: R`Développez $(a + b)^2$ : on y trouve $2ab$.`,
        },
        {
          q: R`Avec $a := x_n$ et $b := x_{n+1}$, comment conclure ?`,
          options: [
            { v: 'ok', t: R`$\sqrt{x_n x_{n+1}} \leq C \, (x_n + x_{n+1})$, et $\sum (x_n + x_{n+1})$ converge (exercices T1 et T2) : le test de comparaison conclut.`, fb: R`La série $\sum x_{n+1} = \sum_{n \geq 2} x_n$ converge par l'exercice T1, puis la somme converge par l'exercice T2.` },
            { v: 'non', t: R`$\sqrt{x_n x_{n+1}} \leq C \, x_n$, et le test de comparaison avec $\sum x_n$ conclut.`, fb: R`Cette majoration n'est pas acquise : elle demande $x_{n+1} \leq C^2 x_n$, or $x_{n+1}$ peut être bien plus grand que $x_n$.` },
            { v: 'non', t: R`La série $\sum (x_n + x_{n+1})$ diverge, car chaque terme y est compté deux fois.`, fb: R`Compter chaque terme deux fois ne rend pas la somme infinie : $\sum (x_n + x_{n+1}) = 2 \sum x_n - x_1$.` },
          ],
          ecrit: R`Avec $a := x_n$ et $b := x_{n+1}$ : $0 < \sqrt{x_n x_{n+1}} \leq C \, (x_n + x_{n+1})$. La série $\sum_{n \geq 1} x_{n+1} = \sum_{n \geq 2} x_n$ converge (exercice T1), donc $\sum (x_n + x_{n+1})$ converge (exercice T2). Par le test de comparaison, $\sum \sqrt{x_n x_{n+1}}$ converge. $\square$`,
        },
      ],
    },
  ];

  (G.NIVEAUX = G.NIVEAUX || []).push(...NIVEAUX);
})(typeof window !== 'undefined' ? window : globalThis);
