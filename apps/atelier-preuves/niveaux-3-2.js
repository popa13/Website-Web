/* Atelier des preuves — les niveaux de la section 3.2 (convergence absolue) : les démonstrations des
   notes de cours et les exercices théoriques T1 à T4, d'après les notes (diapo3-2.tex) et le
   solutionnaire (exo-sols3-2.tex). Même format que niveaux.js. */
(function (G) {
  'use strict';
  const R = String.raw;
  const { T, natureSerie, natureSigne } = G.Atelier;
  const proche = (v, w) => Math.abs(v - w) <= 1e-9 * (1 + Math.abs(w));
  // Une suite (b_n) semble bornée si ses valeurs pour 1000 < n <= 64 000 ne dépassent pas nettement
  // celles des 1000 premiers termes.
  function semblBornee(b) {
    let m1 = 0, m2 = 0;
    for (let n = 1; n <= 64000; n++) {
      const v = Math.abs(b(n));
      if (!Number.isFinite(v)) return false;
      if (n <= 1000) m1 = Math.max(m1, v); else m2 = Math.max(m2, v);
    }
    return m2 <= 1.05 * m1 + 1e-9;
  }

  const NIVEAUX = [
    {
      id: 'cauchy-series', section: '3.2', source: 'Notes', numero: 'Théorème 3.5', titre: R`Critère de Cauchy pour les séries`,
      enonce: R`La série $\sum x_n$ converge si et seulement si, pour tout $\eps > 0$, il existe $M \in \bN$ tel que $m > n \geq M \Ra |x_{n+1} + x_{n+2} + \cdots + x_m| < \eps$.`,
      cadre: {
        hyp: [], aucune: R`Aucune : l'énoncé vaut pour toute série $\sum x_n$.`,
        noteHyp: R`On ne sépare pas ici les sens ($\Ra$) et ($\Leftarrow$) : la démonstration procède par une chaîne d'équivalences, qui établit les deux sens d'un coup. Aucun des deux côtés n'est donc supposé.`,
        pieges: [
          { t: R`la série $\sum x_n$ converge`, fb: R`C'est l'un des deux côtés de l'équivalence. Ici, la démonstration procède par équivalences et établit les deux sens d'un coup : on ne suppose ni l'un ni l'autre côté.` },
          { t: R`$x_n \geq 0$ pour tout $n$`, fb: R`L'énoncé vaut pour toute série, sans condition de signe.` },
          { t: R`une suite de réels converge si et seulement si elle est de Cauchy`, fb: R`C'est le critère de Cauchy pour les suites (MPU1045), un résultat dont la preuve se servira ; ce n'est pas une hypothèse de l'énoncé.` },
        ],
        but: R`$\sum x_n$ converge si et seulement si : pour tout $\eps > 0$, il existe $M$ tel que $|x_{n+1} + \cdots + x_m| < \eps$ dès que $m > n \geq M$.`,
        autres: [
          { t: R`$\sum x_n$ converge si et seulement si $x_n \ra 0$.`, fb: R`C'est faux (série harmonique). Le critère porte sur des blocs de termes consécutifs, pas sur un terme à la fois.` },
          { t: R`Si $\sum x_n$ converge, alors $x_n \ra 0$.`, fb: R`C'est le test du terme général, une conséquence du critère (le cas $m = n + 1$). L'énoncé est une équivalence, avec des blocs de termes.` },
          { t: R`La suite $(x_n)$ est une suite de Cauchy.`, fb: R`C'est la suite des sommes partielles qui doit être de Cauchy, pas celle des termes : $x_n = 1$ définit une suite de Cauchy, mais $\sum 1$ diverge.` },
        ],
      },
      etapes: [
        {
          q: R`Notons $s_n := x_1 + \cdots + x_n$. Pour $m > n$, exprimez $x_{n+1} + \cdots + x_m$ à l'aide des sommes partielles. Tapez <code>sm</code> pour $s_m$ et <code>sn</code> pour $s_n$.`,
          saisie: {
            invite: R`$x_{n+1} + \cdots + x_m =$`, vars: { sm: ['sm', 's_m'], sn: ['sn', 's_n'] }, noms: { sm: 's_m', sn: 's_n' },
            solution: 'sm - sn', faux: ['sn - sm', 'sm + sn', 'sm'],
            tests: [
              T.vrai(R`Égalité pour des suites tirées au hasard`, (A) => {
                const m = A.i(2, 20), n = A.i(1, m - 1), x = Array.from({ length: m }, () => A.u(-5, 5));
                const s = (k) => x.slice(0, k).reduce((a, b) => a + b, 0);
                return { sm: s(m), sn: s(n), _bloc: s(m) - s(n) };
              }, (v, c) => proche(v, c._bloc) || R`votre expression ne donne pas $x_{n+1} + \cdots + x_m$.`, 200),
            ],
          },
          ecrit: R`Notons $s_n := x_1 + \cdots + x_n$. Pour $m > n$, on a $s_m - s_n = x_{n+1} + \cdots + x_m$.`,
          indice: R`$s_m$ contient tous les termes de $s_n$, et d'autres.`,
        },
        {
          q: R`La condition de l'énoncé dit donc exactement que…`,
          options: [
            { v: 'ok', t: R`… la suite $(s_n)$ des sommes partielles est une suite de Cauchy (par symétrie, on peut supposer $m > n$).`, fb: R`Les écarts $|s_m - s_n|$ deviennent petits dès que $m$ et $n$ sont grands.` },
            { v: 'non', t: R`… la suite $(x_n)$ est une suite de Cauchy.`, fb: R`Ce sont les sommes partielles, pas les termes : $x_n = 1$ définit une suite de Cauchy, mais $\sum 1$ diverge.` },
            { v: 'non', t: R`… la suite $(s_n)$ est bornée.`, fb: R`C'est plus faible, et cela ne donnerait pas la convergence : pour $x_n = (-1)^n$, les sommes partielles sont bornées et la série diverge.` },
          ],
          ecrit: R`La condition dit donc exactement que $(s_n)$ est une suite de Cauchy (par symétrie, on peut supposer $m > n$).`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Par le critère de Cauchy (MPU1045), la suite $(s_n)$ converge si et seulement si elle est de Cauchy : c'est l'équivalence voulue.`, fb: R`Le critère de Cauchy pour les séries n'est que le critère de Cauchy pour la suite des sommes partielles.` },
            { v: 'non', t: R`Une suite de Cauchy est bornée, donc $(s_n)$ converge.`, fb: R`Borné ne suffit pas pour converger. C'est le critère de Cauchy qui donne l'équivalence.` },
            { v: 'non', t: R`Il faut encore montrer que $x_n \ra 0$.`, fb: R`C'est déjà dans la condition : avec $m = n + 1$, elle donne $|x_{n+1}| < \eps$ pour $n \geq M$.` },
          ],
          ecrit: R`Par le critère de Cauchy (MPU1045), $(s_n)$ converge si et seulement si elle est de Cauchy : $\sum x_n$ converge si et seulement si la condition est satisfaite. $\square$`,
        },
      ],
    },

    {
      id: 'absolue-converge', section: '3.2', source: 'Notes', numero: 'Théorème 3.6', titre: R`La convergence absolue entraîne la convergence`,
      enonce: R`Toute série absolument convergente est convergente : si la série $\sum |x_n|$ converge, alors la série $\sum x_n$ converge.`,
      cadre: {
        hyp: [R`la série $\sum |x_n|$ converge`],
        pieges: [
          { t: R`la série $\sum x_n$ converge`, fb: R`La convergence de $\sum x_n$ est la conclusion.` },
          { t: R`$x_n \geq 0$ pour tout $n$`, fb: R`Aucun signe n'est supposé (sinon, il n'y aurait rien à démontrer : $|x_n| = x_n$).` },
          { t: R`$x_n \ra 0$ et la suite $(|x_n|)$ est décroissante`, fb: R`Rien de tel n'est supposé ; ce sont des hypothèses du test des séries alternées (section 3.4).` },
        ],
        but: R`La série $\sum x_n$ converge.`,
        autres: [
          { t: R`Si $\sum x_n$ converge, alors $\sum |x_n|$ converge.`, fb: R`C'est la réciproque, fausse : la série harmonique alternée converge, mais pas absolument.` },
          { t: R`$\big| \sum x_n \big| = \sum |x_n|$.`, fb: R`C'est faux en général : pour $x_n = \frac{(-1)^{n+1}}{2^n}$, on a $\sum x_n = \frac13$ et $\sum |x_n| = 1$.` },
          { t: R`La série $\sum |x_n|$ converge.`, fb: R`C'est l'hypothèse.` },
        ],
      },
      etapes: [
        {
          q: R`Quel est le but intermédiaire ?`,
          options: [
            { v: 'ok', t: R`Montrer que la suite des sommes partielles de $\sum x_n$ est de Cauchy, avec le critère de Cauchy pour les séries.`, fb: R`On ne connaît pas la somme : le critère de Cauchy est l'outil naturel.` },
            { v: 'detour', t: R`Comparer $0 \leq x_n + |x_n| \leq 2 \, |x_n|$, puis soustraire $\sum |x_n|$.`, fb: R`Juste : le test de comparaison donne la convergence de $\sum (x_n + |x_n|)$, et la linéarité celle de $\sum x_n$. Les notes passent par le critère de Cauchy.` },
            { v: 'non', t: R`Montrer que les sommes partielles de $\sum x_n$ sont croissantes et bornées.`, fb: R`Les termes $x_n$ peuvent être négatifs : les sommes partielles ne sont pas monotones en général.` },
            { v: 'non', t: R`Appliquer le test de comparaison à $x_n \leq |x_n|$.`, fb: R`Le test de comparaison demande $0 \leq x_n$ : ici, les $x_n$ peuvent être négatifs.` },
          ],
          ecrit: R`Soit $\sum x_n$ une série telle que $\sum |x_n|$ converge. Montrons que la suite des sommes partielles de $\sum x_n$ est de Cauchy.`,
        },
        {
          q: R`Soit $\eps > 0$. Que fournit la convergence de $\sum |x_n|$ ?`,
          options: [
            { v: 'ok', t: R`Il existe $M$ tel que $|x_{n+1}| + \cdots + |x_m| < \eps$ dès que $m > n \geq M$ (critère de Cauchy pour la série $\sum |x_n|$).`, fb: R`Le critère s'applique à la série convergente $\sum |x_n|$, dont les termes sont positifs.` },
            { v: 'non', t: R`Il existe $M$ tel que $|x_n| < \eps$ pour tout $n \geq M$.`, fb: R`Vrai, mais insuffisant : il faut contrôler des sommes d'un nombre quelconque de termes.` },
            { v: 'non', t: R`On a $\sum |x_n| < \eps$.`, fb: R`La somme $\sum |x_n|$ est un nombre fixé, qui n'a aucune raison d'être petit.` },
          ],
          ecrit: R`Soit $\eps > 0$. Par le critère de Cauchy pour la série $\sum |x_n|$, il existe $M \in \bN$ tel que $|x_{n+1}| + \cdots + |x_m| < \eps$ dès que $m > n \geq M$.`,
        },
        {
          q: R`Soient $m > n \geq M$. Comment majorer $|x_{n+1} + \cdots + x_m|$ ?`,
          options: [
            { v: 'ok', t: R`Par l'inégalité triangulaire : $|x_{n+1} + \cdots + x_m| \leq |x_{n+1}| + \cdots + |x_m| < \eps$.`, fb: R`Et le critère de Cauchy pour les séries conclut.` },
            { v: 'non', t: R`$|x_{n+1} + \cdots + x_m| = |x_{n+1}| + \cdots + |x_m|$.`, fb: R`L'égalité est fausse quand les signes diffèrent : $|1 - 1| = 0$, mais $|1| + |-1| = 2$.` },
            { v: 'non', t: R`$|x_{n+1} + \cdots + x_m| \geq |x_{n+1}| + \cdots + |x_m|$.`, fb: R`C'est l'inégalité dans le mauvais sens.` },
          ],
          ecrit: R`Soient $m > n \geq M$. Par l'inégalité triangulaire, $|x_{n+1} + \cdots + x_m| \leq |x_{n+1}| + \cdots + |x_m| < \eps$. Par le critère de Cauchy pour les séries, $\sum x_n$ converge. $\square$`,
        },
      ],
    },

    {
      id: 'groupement', section: '3.2', source: 'Notes', numero: 'Théorème 3.7', titre: R`Groupement des termes`,
      enonce: R`Soient $\sum x_n$ une série et $0 = k_0 < k_1 < k_2 < \cdots$ des entiers. La série $\sum_{j \geq 1} y_j$, où $y_j := x_{k_{j-1}+1} + \cdots + x_{k_j}$, est obtenue de $\sum x_n$ par groupement des termes. Si $\sum x_n$ converge, alors $\sum y_j$ converge, et vers la même valeur.`,
      cadre: {
        hyp: [R`$0 = k_0 < k_1 < k_2 < \cdots$ et $y_j := x_{k_{j-1}+1} + \cdots + x_{k_j}$`, R`la série $\sum x_n$ converge`],
        pieges: [
          { t: R`la série $\sum y_j$ converge`, fb: R`La convergence de la série groupée est la conclusion.` },
          { t: R`la série $\sum x_n$ converge absolument`, fb: R`Seule la convergence est supposée. (C'est le réarrangement, pas le groupement, qui demande la convergence absolue.)` },
          { t: R`$k_j = 2j$ pour tout $j$`, fb: R`Les groupes peuvent avoir n'importe quelles tailles : $k_j = 2j$ n'est qu'un exemple.` },
        ],
        but: R`La série $\sum y_j$ converge, et $\sum y_j = \sum x_n$.`,
        autres: [
          { t: R`Si $\sum y_j$ converge, alors $\sum x_n$ converge.`, fb: R`C'est la réciproque, fausse : $(1 - 1) + (1 - 1) + \cdots$ converge vers $0$, alors que la série de Grandi $\sum (-1)^n$ diverge.` },
          { t: R`Tout réarrangement de $\sum x_n$ converge vers la même valeur.`, fb: R`C'est un autre théorème, qui demande la convergence absolue. Grouper ne change pas l'ordre des termes.` },
          { t: R`La série $\sum y_j$ converge, peut-être vers une autre valeur.`, fb: R`C'est plus faible : l'énoncé affirme que la valeur ne change pas.` },
        ],
      },
      etapes: [
        {
          q: R`Supposons que $s_n := x_1 + \cdots + x_n \ra s$. Quel est le but intermédiaire ?`,
          options: [
            { v: 'ok', t: R`Montrer que la suite des sommes partielles de $\sum y_j$ est une sous-suite de $(s_n)$.`, fb: R`Une sous-suite d'une suite convergente converge vers la même limite.` },
            { v: 'non', t: R`Montrer que $y_j \ra 0$.`, fb: R`Ce ne serait pas suffisant : des termes qui tendent vers $0$ ne garantissent pas la convergence.` },
            { v: 'non', t: R`Montrer que $\sum |y_j|$ converge.`, fb: R`C'est faux en général : avec des groupes d'un seul terme, la série harmonique alternée donne $\sum |y_j| = \sum \frac1j$, qui diverge.` },
          ],
          ecrit: R`Supposons que $\sum x_n$ converge : $s_n := x_1 + \cdots + x_n \ra s$. Montrons que la suite des sommes partielles de $\sum y_j$ est une sous-suite de $(s_n)$.`,
        },
        {
          q: R`Posons $t_J := y_1 + \cdots + y_J$. On a $t_J = s_i$ pour un certain indice $i$ : lequel ? Tapez <code>k_J</code> pour $k_J$.`,
          saisie: {
            invite: R`$t_J = s_i$ avec $i =$`, vars: { kJ: ['k_J', 'kJ'], J: ['J'] }, noms: { kJ: 'k_J' },
            solution: 'k_J', faux: ['J', 'k_J - 1', 'k_J + J'],
            tests: [
              T.vrai(R`$t_J = s_i$ pour des groupements et des suites tirés au hasard`, (A) => {
                const J = A.i(1, 6), k = [0];
                for (let j = 1; j <= J; j++) k.push(k[j - 1] + A.i(1, 4));
                return { J, kJ: k[J], _k: k, _x: Array.from({ length: 60 }, () => A.u(-5, 5)) };
              }, (i, c) => {
                const I = Math.round(i);
                if (!Number.isFinite(i) || Math.abs(i - I) > 1e-9 || I < 0 || I > 60) return R`votre indice n'est pas possible.`;
                const s = (n) => c._x.slice(0, n).reduce((a, b) => a + b, 0);
                let t = 0;
                for (let j = 1; j <= c.J; j++) t += s(c._k[j]) - s(c._k[j - 1]);
                return proche(s(I), t) || R`l'égalité $t_J = s_i$ n'a pas lieu.`;
              }, 300),
            ],
          },
          ecrit: R`Posons $t_J := y_1 + \cdots + y_J$. Alors $t_J = (x_1 + \cdots + x_{k_1}) + \cdots + (x_{k_{J-1}+1} + \cdots + x_{k_J}) = s_{k_J}$.`,
          indice: R`Mis bout à bout, les $J$ premiers groupes contiennent les termes $x_1, x_2, \ldots$ jusqu'à quel indice ?`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Comme $(k_J)$ est strictement croissante, $(t_J) = (s_{k_J})$ est une sous-suite de $(s_n)$ : elle converge vers $s$ (MPU1045).`, fb: R`D'où la convergence de $\sum y_j$, et la même valeur.` },
            { v: 'non', t: R`La suite $(t_J)$ est bornée, donc elle converge.`, fb: R`Borné ne suffit pas pour converger.` },
            { v: 'non', t: R`La suite $(t_J)$ converge, car $y_j \ra 0$.`, fb: R`Des termes qui tendent vers $0$ ne suffisent pas (série harmonique).` },
          ],
          ecrit: R`Comme $(k_J)$ est strictement croissante, $(t_J) = (s_{k_J})$ est une sous-suite de $(s_n)$. Puisque $s_n \ra s$, on a $t_J \ra s$ (MPU1045) : $\sum y_j$ converge, et $\sum y_j = \sum x_n$. $\square$`,
        },
      ],
    },

    {
      id: 'rearrangement', section: '3.2', source: 'Notes', numero: 'Théorème 3.9', titre: R`Réarrangement d'une série absolument convergente`,
      enonce: R`Une série $\sum_{k \geq 1} y_k$ est un réarrangement de $\sum_{n \geq 1} x_n$ s'il existe une bijection $f : \bN \ra \bN$ telle que $y_k = x_{f(k)}$ pour tout $k$. Si la série $\sum x_n$ est absolument convergente, alors tout réarrangement $\sum y_k$ de $\sum x_n$ converge, et vers la même valeur.`,
      cadre: {
        hyp: [R`la série $\sum x_n$ est absolument convergente ; notons $x := \sum x_n$`, R`$y_k = x_{f(k)}$ pour tout $k$, où $f : \bN \ra \bN$ est une bijection`],
        pieges: [
          { t: R`$f$ est croissante`, fb: R`Une bijection croissante de $\bN$ dans $\bN$ est l'identité : il n'y aurait rien à réarranger. $f$ est une bijection quelconque.` },
          { t: R`la série $\sum y_k$ converge`, fb: R`La convergence du réarrangement est la conclusion.` },
          { t: R`la série $\sum x_n$ est conditionnellement convergente`, fb: R`Au contraire, elle est absolument convergente. (Pour une série conditionnellement convergente, le théorème de Riemann montre que la conclusion est fausse.)` },
        ],
        but: R`$t_m := y_1 + \cdots + y_m \ra x$ : le réarrangement converge, et vers la même valeur.`,
        autres: [
          { t: R`Le réarrangement converge, peut-être vers une autre valeur.`, fb: R`C'est plus faible : l'énoncé affirme que la valeur ne change pas.` },
          { t: R`Tout réarrangement d'une série convergente converge vers la même valeur.`, fb: R`C'est faux : réarranger la série harmonique alternée peut changer sa valeur (théorème de Riemann). La convergence absolue est essentielle.` },
          { t: R`$f$ est une bijection.`, fb: R`C'est une hypothèse (la définition d'un réarrangement).` },
        ],
      },
      etapes: [
        {
          q: R`Soient $s_n := x_1 + \cdots + x_n$ et $\eps > 0$. Comment choisir un rang $N$ ?`,
          options: [
            { v: 'ok', t: R`Assez grand pour que $|s_N - x| < \eps$ et $|x_{N+1}| + \cdots + |x_q| < \eps$ pour tout $q > N$.`, fb: R`La première condition vient de $s_n \ra x$, la seconde du critère de Cauchy pour la série $\sum |x_n|$.` },
            { v: 'non', t: R`Assez grand pour que $|x_n| < \eps$ pour tout $n > N$.`, fb: R`Insuffisant : la différence $t_m - s_N$ est une somme de nombreux termes, qu'il faut contrôler d'un coup.` },
            { v: 'non', t: R`$N := f(1)$.`, fb: R`Ce choix ne dit rien de la taille des termes. Il faut un $N$ qui contrôle à la fois $s_N - x$ et la queue de $\sum |x_n|$.` },
          ],
          ecrit: R`Soient $s_n := x_1 + \cdots + x_n$ et $\eps > 0$. Comme $s_n \ra x$ et que $\sum |x_n|$ satisfait le critère de Cauchy, il existe $N \in \bN$ tel que $|s_N - x| < \eps$ et $|x_{N+1}| + \cdots + |x_q| < \eps$ pour tout $q > N$.`,
        },
        {
          q: R`Comment choisir un rang $M$ à partir duquel les termes $x_1, \ldots, x_N$ figurent tous parmi $y_1, \ldots, y_m$ ?`,
          options: [
            { v: 'ok', t: R`$M := \max \{ f^{-1}(1), \ldots, f^{-1}(N) \}$ : la position, dans le réarrangement, du dernier des termes $x_1, \ldots, x_N$.`, fb: R`Le terme $x_n$ apparaît dans $\sum y_k$ à la position $k = f^{-1}(n)$.` },
            { v: 'non', t: R`$M := N$.`, fb: R`Les $N$ premiers termes du réarrangement ne sont pas forcément $x_1, \ldots, x_N$ : si $f(1) = 5$, le terme $x_1$ est peut-être loin.` },
            { v: 'non', t: R`$M := \max \{ f(1), \ldots, f(N) \}$.`, fb: R`C'est le plus grand indice d'origine parmi $y_1, \ldots, y_N$. Il faut plutôt les positions de $x_1, \ldots, x_N$ dans le réarrangement, données par $f^{-1}$.` },
          ],
          ecrit: R`Posons $M := \max \{ f^{-1}(1), \ldots, f^{-1}(N) \}$. Pour $m \geq M$, les termes $x_1, \ldots, x_N$ figurent tous parmi $y_1, \ldots, y_m$.`,
          indice: R`Le terme $x_n$ se trouve à la position $f^{-1}(n)$ du réarrangement.`,
        },
        {
          q: R`Remettez l'estimation dans l'ordre. Touchez les lignes pour les ajouter ; certaines sont des pièges.`,
          ordre: {
            lignes: [
              { id: 'q', t: R`Soit $m \geq M$ et posons $q := \max \{ f(1), \ldots, f(m) \}$.`, req: [] },
              { id: 'cont', t: R`Les indices $f(1), \ldots, f(m)$ sont distincts et contiennent $1, \ldots, N$ : $t_m - s_N$ est une somme de termes $x_i$ d'indices distincts compris entre $N + 1$ et $q$.`, req: ['q'] },
              { id: 'maj', t: R`Ainsi, $|t_m - s_N| \leq |x_{N+1}| + \cdots + |x_q| < \eps$ (si $q = N$, alors $t_m = s_N$).`, req: ['cont'] },
              { id: 'tri', t: R`Par l'inégalité triangulaire, $|t_m - x| \leq |t_m - s_N| + |s_N - x| < 2 \eps$ pour tout $m \geq M$.`, req: ['maj'] },
              { id: 'fin', t: R`Comme $\eps > 0$ était arbitraire, $t_m \ra x$. $\square$`, req: ['tri'] },
            ],
            pieges: [
              { id: 'p1', t: R`Ainsi, $t_m = s_m$ pour tout $m \geq M$.`, fb: R`Les sommes $t_m$ et $s_m$ n'ont pas les mêmes termes en général : seuls $x_1, \ldots, x_N$ sont sûrement dans $t_m$.` },
              { id: 'p2', t: R`Ainsi, $|t_m - s_N| \leq |x_{N+1} + \cdots + x_q| < \eps$.`, fb: R`La différence $t_m - s_N$ ne contient peut-être pas tous les termes d'indices $N + 1$ à $q$ : seule la somme des valeurs absolues la majore à coup sûr.` },
            ],
          },
          ecrit: null,
          indice: R`D'abord $q$, puis ce que contient $t_m - s_N$, puis la majoration, puis l'inégalité triangulaire.`,
        },
      ],
    },

    {
      id: 'produit-borne', section: '3.2', source: 'Exercice T1', titre: R`Produit par une suite bornée`,
      enonce: R`(a) Montrer que si la série $\sum a_n$ est absolument convergente et si la suite $(b_n)$ est bornée, alors la série $\sum a_n b_n$ est absolument convergente. (b) Donner un exemple d'une série $\sum a_n$ conditionnellement convergente et d'une suite bornée $(b_n)$ telles que $\sum a_n b_n$ diverge.`,
      cadre: {
        hyp: [R`en (a) : la série $\sum a_n$ est absolument convergente`, R`en (a) : la suite $(b_n)$ est bornée`],
        pieges: [
          { t: R`la série $\sum b_n$ converge`, fb: R`Seule la suite $(b_n)$ est supposée bornée ; la série $\sum b_n$ peut diverger ($b_n = 1$).` },
          { t: R`$b_n \ra 0$`, fb: R`La suite $(b_n)$ est seulement bornée : elle peut ne pas converger, comme $\big( (-1)^n \big)$.` },
          { t: R`la série $\sum a_n b_n$ est absolument convergente`, fb: R`C'est la conclusion de (a).` },
        ],
        but: R`(a) La série $\sum a_n b_n$ est absolument convergente. (b) Un exemple : $\sum a_n$ conditionnellement convergente, $(b_n)$ bornée et $\sum a_n b_n$ divergente.`,
        autres: [
          { t: R`(a) La série $\sum a_n b_n$ converge, peut-être pas absolument. (b) Un exemple.`, fb: R`C'est plus faible que (a), qui affirme la convergence absolue.` },
          { t: R`(a) La suite $(a_n b_n)$ est bornée. (b) Un exemple.`, fb: R`C'est vrai, mais bien plus faible : (a) porte sur la convergence absolue de la série.` },
          { t: R`(a) La série $\sum b_n$ converge. (b) Un exemple.`, fb: R`Rien de tel : $(b_n)$ est seulement bornée.` },
        ],
      },
      etapes: [
        {
          q: R`(a) Soit $B > 0$ tel que $|b_n| \leq B$ pour tout $n$. Majorez $|a_n b_n|$ à l'aide de $B$ et de $|a_n|$ (tapez <code>a</code> pour $|a_n|$).`,
          saisie: {
            invite: R`$|a_n b_n| \leq$`, vars: { B: ['B'], a: ['a'] }, noms: { a: '|a_n|' },
            solution: 'B a', faux: ['a', 'B', 'B + a'],
            tests: [
              T.vrai(R`$|a_n b_n| \leq$ votre majorant, quand $|b_n| \leq B$`, (A) => {
                const B = A.u(0.1, 10), a = A.u(0, 10), b = A.u(-1, 1) * B;
                return { B, a, gauche: a * Math.abs(b) };
              }, (v, c) => v >= c.gauche * (1 - 1e-12) - 1e-12 || R`votre majorant est plus petit que $|a_n b_n|$.`, 300),
              T.fn(R`Votre majorant est un multiple constant de $|a_n|$`, (A) => ({ B: A.u(0.1, 10) }), (f, c) => {
                const u = f({ B: c.B, a: 1 }), w = f({ B: c.B, a: 3.7 });
                return (Number.isFinite(u) && proche(w, 3.7 * u)) || R`votre majorant n'est pas de la forme $C \, |a_n|$ : on ne pourrait pas le comparer à la série $\sum |a_n|$.`;
              }, 20),
            ],
          },
          ecrit: R`(a) Comme $(b_n)$ est bornée, il existe $B > 0$ tel que $|b_n| \leq B$ pour tout $n$. Ainsi, $0 \leq |a_n b_n| = |a_n| \, |b_n| \leq B \, |a_n|$ pour tout $n$.`,
        },
        {
          q: R`Comment conclure (a) ?`,
          options: [
            { v: 'ok', t: R`La série $\sum B \, |a_n|$ converge (linéarité) ; par le test de comparaison, $\sum |a_n b_n|$ converge.`, fb: R`C'est la solution du solutionnaire.` },
            { v: 'non', t: R`Par le test de comparaison avec la série $\sum b_n$.`, fb: R`La série $\sum b_n$ peut diverger : $(b_n)$ est seulement bornée.` },
            { v: 'non', t: R`Comme $a_n b_n \ra 0$, la série $\sum |a_n b_n|$ converge.`, fb: R`Des termes qui tendent vers $0$ ne suffisent pas (série harmonique).` },
          ],
          ecrit: R`Par hypothèse, $\sum |a_n|$ converge ; par linéarité (exercice T2 de la section 3.1), $\sum B \, |a_n|$ converge aussi. Le test de comparaison montre que $\sum |a_n b_n|$ converge : la série $\sum a_n b_n$ est absolument convergente.`,
        },
        {
          q: R`(b) Avec $a_n := \frac{(-1)^{n+1}}{n}$ (la série harmonique alternée, conditionnellement convergente), proposez une suite bornée $(b_n)$ telle que $\sum a_n b_n$ diverge.`,
          saisie: {
            invite: R`$b_n =$`, vars: { n: ['n'] },
            solution: '(-1)^(n+1)', faux: ['1', 'n', '1/n'],
            tests: [
              T.fn(R`La suite $(b_n)$ est bornée`, () => ({}), (f) => semblBornee((n) => f({ n })) || R`les valeurs de $b_n$ grandissent : la suite ne semble pas bornée.`, 1),
              T.fn(R`La série $\sum a_n b_n$ diverge`, () => ({}), (f) => natureSigne((n) => ((n % 2 ? 1 : -1) / n) * f({ n })) === 'diverge' || R`les sommes partielles de $\sum a_n b_n$ se stabilisent : la série semble converger.`, 1),
            ],
          },
          ecrit: (l) => R`(b) Prenons $a_n := \frac{(-1)^{n+1}}{n}$ et $b_n := ` + l + R`$. La série $\sum a_n$ converge, mais pas absolument ; la suite $(b_n)$ est bornée ; et la série $\sum a_n b_n$ diverge (pour $b_n = (-1)^{n+1}$, on a $a_n b_n = \frac1n$ : c'est la série harmonique). $\square$`,
          indice: R`Choisissez $b_n$ pour que $a_n b_n$ garde toujours le même signe.`,
        },
      ],
    },

    {
      id: 'carres-divergent', section: '3.2', source: 'Exercice T2', titre: R`Une série convergente dont les carrés divergent`,
      enonce: R`Donner un exemple d'une série convergente $\sum a_n$ telle que la série $\sum a_n^2$ diverge. Comparer avec l'exercice T3 de la section 3.1.`,
      cadre: {
        hyp: [], aucune: R`Aucune : il s'agit de trouver un exemple.`,
        pieges: [
          { t: R`$a_n > 0$ pour tout $n$`, fb: R`Aucun signe n'est imposé ; d'ailleurs, avec des termes positifs, c'est impossible (exercice T3 de la section 3.1).` },
          { t: R`la série $\sum a_n^2$ converge`, fb: R`Au contraire : on cherche une série $\sum a_n^2$ qui diverge.` },
          { t: R`la série $\sum a_n$ est absolument convergente`, fb: R`Ce serait impossible : si $\sum |a_n|$ converge, alors $|a_n| \leq 1$ pour $n$ assez grand, et $a_n^2 \leq |a_n|$ donne la convergence de $\sum a_n^2$.` },
        ],
        but: R`Trouver une suite $(a_n)$ telle que $\sum a_n$ converge et $\sum a_n^2$ diverge.`,
        autres: [
          { t: R`Démontrer que si $\sum a_n$ converge, alors $\sum a_n^2$ converge.`, fb: R`C'est faux en général, et c'est justement ce que l'exemple doit montrer. (C'est vrai pour des termes positifs : exercice T3 de la section 3.1.)` },
          { t: R`Trouver une suite $(a_n)$ telle que $\sum a_n^2$ converge et $\sum a_n$ diverge.`, fb: R`C'est l'inverse de la question (et $a_n = \frac1n$ conviendrait).` },
          { t: R`Trouver une suite $(a_n)$ telle que $\sum a_n$ et $\sum a_n^2$ divergent.`, fb: R`Ce n'est pas la question : la série $\sum a_n$ doit converger.` },
        ],
      },
      etapes: [
        {
          q: R`D'après l'exercice T3 de la section 3.1, que doit avoir la suite $(a_n)$ ?`,
          options: [
            { v: 'ok', t: R`Des termes de signes variés : pour une série à termes positifs, la convergence de $\sum a_n$ entraîne celle de $\sum a_n^2$.`, fb: R`Il faut donc une série qui converge sans converger absolument.` },
            { v: 'non', t: R`Des termes positifs et décroissants.`, fb: R`Avec des termes positifs, l'exercice T3 de la section 3.1 montre que $\sum a_n^2$ converge.` },
            { v: 'non', t: R`Une série absolument convergente.`, fb: R`Si $\sum |a_n|$ converge, alors $a_n^2 \leq |a_n|$ pour $n$ grand, et $\sum a_n^2$ converge.` },
          ],
          ecrit: R`Par l'exercice T3 de la section 3.1, il faut des termes de signes variés : pour une série à termes positifs, la convergence de $\sum a_n$ entraîne celle de $\sum a_n^2$.`,
        },
        {
          q: R`Proposez $a_n$ tel que $\sum a_n$ converge, mais pas $\sum a_n^2$.`,
          saisie: {
            invite: R`$a_n =$`, vars: { n: ['n'] },
            solution: '(-1)^n/sqrt(n)', faux: ['(-1)^n/n', '1/sqrt(n)', '(-1)^n'],
            tests: [
              T.fn(R`La série $\sum a_n$ converge`, () => ({}), (f) => natureSigne((n) => f({ n })) === 'converge' || R`les sommes partielles de $\sum a_n$ ne se stabilisent pas : la série semble diverger.`, 1),
              T.fn(R`La série $\sum a_n^2$ diverge`, () => ({}), (f) => natureSerie((n) => f({ n }) ** 2) === 'diverge' || R`la série $\sum a_n^2$ converge.`, 1),
            ],
          },
          ecrit: (l) => R`Prenons $a_n := ` + l + R`$ : la série $\sum a_n$ converge, mais $\sum a_n^2$ diverge. (Pour $a_n = \frac{(-1)^n}{\sqrt n}$ : la série $\sum a_n$ converge par l'exercice P2 (f) de la section 3.1, et $a_n^2 = \frac1n$ donne la série harmonique.)`,
          indice: R`Pensez à une série alternée dont les termes tendent lentement vers $0$.`,
        },
        {
          q: R`Comparez avec l'exercice T3 de la section 3.1 : qu'est-ce qui fait la différence ?`,
          options: [
            { v: 'ok', t: R`Le signe des termes : dans T3, ils sont positifs ; ici, ils alternent, et $\sum a_n$ converge sans converger absolument.`, fb: R`Pour des termes positifs, convergence et convergence absolue sont la même chose.` },
            { v: 'non', t: R`Rien : les deux exercices se contredisent.`, fb: R`Ils ne portent pas sur les mêmes séries : T3 suppose des termes strictement positifs.` },
            { v: 'non', t: R`Ici, la suite $(|a_n|)$ n'est pas décroissante.`, fb: R`Elle l'est, pour $a_n = \frac{(-1)^n}{\sqrt n}$ ; et T3 ne supposait aucune monotonie.` },
          ],
          ecrit: R`Contrairement à l'exercice T3 de la section 3.1, les termes ne sont pas positifs : la série $\sum a_n$ converge sans converger absolument, et c'est ce qui permet à $\sum a_n^2$ de diverger. $\square$`,
        },
      ],
    },

    {
      id: 'n-an', section: '3.2', source: 'Exercice T3', titre: R`Des termes négligeables devant $\frac1n$`,
      enonce: R`Soit $(a_n)$ une suite décroissante de nombres strictement positifs. Montrer que si $\sum a_n$ converge, alors $\lim_{n \ra \infty} n a_n = 0$. (Indication : critère de Cauchy pour les séries ; minorer $a_{n+1} + \cdots + a_k$ à l'aide de $a_k$.)`,
      cadre: {
        hyp: [R`$(a_n)$ est décroissante et $a_n > 0$ pour tout $n$`, R`la série $\sum a_n$ converge`],
        pieges: [
          { t: R`$n a_n \ra 0$`, fb: R`$n a_n \ra 0$ est la conclusion.` },
          { t: R`$a_n = \frac{1}{n^2}$`, fb: R`$a_n = \frac{1}{n^2}$ est un exemple, pas une hypothèse : l'énoncé porte sur toute suite décroissante positive dont la série converge.` },
          { t: R`la suite $(n a_n)$ est décroissante`, fb: R`Rien n'est supposé sur la suite $(n a_n)$.` },
        ],
        but: R`$\lim_{n \ra \infty} n a_n = 0$.`,
        autres: [
          { t: R`$\lim a_n = 0$.`, fb: R`C'est le test du terme général : vrai, mais plus faible. L'énoncé dit que $a_n$ tend vers $0$ plus vite que $\frac1n$.` },
          { t: R`La série $\sum n a_n$ converge.`, fb: R`C'est faux en général : pour $a_n = \frac{1}{n^2}$, la série $\sum n a_n = \sum \frac1n$ diverge.` },
          { t: R`Si $n a_n \ra 0$, alors $\sum a_n$ converge.`, fb: R`C'est la réciproque, fausse : pour $a_n = \frac{1}{n \log n}$ ($n \geq 2$), on a $n a_n \ra 0$, mais la série diverge.` },
        ],
      },
      etapes: [
        {
          q: R`Soit $\eps > 0$. Que fournit le critère de Cauchy pour les séries ?`,
          options: [
            { v: 'ok', t: R`Il existe $M$ tel que $a_{n+1} + \cdots + a_m < \frac{\eps}{2}$ dès que $m > n \geq M$.`, fb: R`Les termes sont positifs : la somme est positive, pas besoin de valeur absolue. Le $\frac{\eps}{2}$ servira plus loin.` },
            { v: 'non', t: R`Il existe $M$ tel que $a_n < \frac{\eps}{2}$ pour tout $n \geq M$.`, fb: R`C'est vrai, mais un seul terme ne suffit pas à contrôler $k \, a_k$ : il faut une somme de nombreux termes.` },
            { v: 'non', t: R`Il existe $M$ tel que $n a_n < \eps$ pour tout $n \geq M$.`, fb: R`C'est la conclusion : on ne peut pas la tirer directement du critère.` },
          ],
          ecrit: R`Soit $\eps > 0$. Par le critère de Cauchy pour les séries, il existe $M \in \bN$ tel que $a_{n+1} + a_{n+2} + \cdots + a_m < \frac{\eps}{2}$ dès que $m > n \geq M$ (cette somme est positive).`,
        },
        {
          q: R`Soit $k \geq 2M$ et posons $n := \lfloor k / 2 \rfloor$, de sorte que $M \leq n < k$. Minorez $a_{n+1} + \cdots + a_k$ à l'aide de $a_k$, de $k$ et de $n$. Tapez <code>a</code> pour $a_k$.`,
          saisie: {
            invite: R`$a_{n+1} + \cdots + a_k \geq$`, vars: { a: ['a', 'a_k'], k: ['k'], n: ['n'] }, noms: { a: 'a_k' },
            solution: '(k - n) a', faux: ['a', 'k a', '(k - n - 1) a'],
            tests: [
              T.vrai(R`Votre minorant est $\leq a_{n+1} + \cdots + a_k$ pour des suites décroissantes positives`, (A) => {
                const k = A.i(2, 60), n = Math.floor(k / 2), x = [];
                let v = A.u(0.01, 5);
                for (let j = 1; j <= k; j++) { x.push(v); v *= A.parmi([1, 1, A.u(0.3, 1)]); }
                return { k, n, a: x[k - 1], gauche: x.slice(n, k).reduce((s, t) => s + t, 0) };
              }, (v, c) => v <= c.gauche * (1 + 1e-12) || R`votre minorant dépasse la somme $a_{n+1} + \cdots + a_k$.`, 300),
              T.vrai(R`Votre minorant est au moins $\frac{k}{2} \, a_k$ (assez fort pour conclure)`, (A) => { const k = A.i(2, 200); return { k, n: Math.floor(k / 2), a: A.u(0.001, 5) }; },
                (v, c) => v >= (c.k / 2) * c.a * (1 - 1e-12) || R`votre minorant est plus petit que $\frac{k}{2} \, a_k$ : il ne permettra pas de majorer $k \, a_k$.`, 300),
            ],
          },
          ecrit: R`Soit $k \geq 2M$ et posons $n := \lfloor k / 2 \rfloor$. Alors $M \leq n \leq \frac{k}{2} < k$, donc $k - n \geq \frac{k}{2}$. Comme $(a_j)$ est décroissante, $a_j \geq a_k$ pour $n + 1 \leq j \leq k$, d'où $a_{n+1} + \cdots + a_k \geq (k - n) \, a_k \geq \frac{k}{2} \, a_k$.`,
          indice: R`La somme compte $k - n$ termes, et chacun est au moins égal au dernier, $a_k$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Par le choix de $M$ (avec $m = k > n \geq M$), $\frac{k}{2} \, a_k < \frac{\eps}{2}$, donc $0 < k \, a_k < \eps$ pour tout $k \geq 2M$.`, fb: R`Comme $\eps > 0$ était arbitraire, $k \, a_k \ra 0$.` },
            { v: 'non', t: R`On obtient $k \, a_k < \eps$ pour tout $k \geq M$.`, fb: R`Il faut $k \geq 2M$, pour que $n = \lfloor k / 2 \rfloor$ soit au moins $M$ et que le critère s'applique.` },
            { v: 'non', t: R`Donc la série $\sum k \, a_k$ converge.`, fb: R`Ce n'est pas la conclusion, et c'est faux en général ($a_k = \frac{1}{k^2}$).` },
          ],
          ecrit: R`Par le choix de $M$ (avec $m = k > n \geq M$), $\frac{k}{2} \, a_k \leq a_{n+1} + \cdots + a_k < \frac{\eps}{2}$, donc $0 < k \, a_k < \eps$ pour tout $k \geq 2M$. Comme $\eps > 0$ était arbitraire, $\lim k \, a_k = 0$. $\square$`,
        },
      ],
    },

    {
      id: 'n2-an', section: '3.2', source: 'Exercice T4', titre: R`Si $n^2 a_n$ converge`,
      enonce: R`Soit $(a_n)$ une suite telle que la limite $\lim_{n \ra \infty} n^2 a_n$ existe dans $\bR$. Montrer que la série $\sum a_n$ est absolument convergente.`,
      cadre: {
        hyp: [R`la limite $\lim n^2 a_n$ existe dans $\bR$`],
        pieges: [
          { t: R`$a_n \geq 0$ pour tout $n$`, fb: R`Aucun signe n'est supposé.` },
          { t: R`$\lim n^2 a_n = 0$`, fb: R`La limite existe, mais elle peut valoir n'importe quel réel.` },
          { t: R`la série $\sum a_n$ converge`, fb: R`La convergence de $\sum a_n$ fait partie de la conclusion.` },
        ],
        but: R`La série $\sum a_n$ est absolument convergente : $\sum |a_n|$ converge.`,
        autres: [
          { t: R`La série $\sum a_n$ converge, peut-être pas absolument.`, fb: R`C'est plus faible que l'énoncé.` },
          { t: R`La série $\sum n^2 a_n$ converge.`, fb: R`C'est faux en général : pour $a_n = \frac{1}{n^2}$, la série $\sum n^2 a_n = \sum 1$ diverge.` },
          { t: R`$a_n \ra 0$.`, fb: R`C'est vrai, mais bien plus faible que l'énoncé.` },
        ],
      },
      etapes: [
        {
          q: R`Que tirer de la convergence de la suite $(n^2 a_n)$ ?`,
          options: [
            { v: 'ok', t: R`Une suite convergente est bornée : il existe $K > 0$ tel que $|n^2 a_n| \leq K$ pour tout $n$.`, fb: R`Une borne valable pour tous les $n$ : de quoi comparer.` },
            { v: 'non', t: R`$n^2 a_n \ra 0$.`, fb: R`La limite n'est pas forcément nulle : pour $a_n = \frac{3}{n^2}$, elle vaut $3$.` },
            { v: 'non', t: R`$n^2 a_n \leq 1$ pour $n$ assez grand.`, fb: R`La limite peut dépasser $1$ : pour $a_n = \frac{3}{n^2}$, on a $n^2 a_n = 3$.` },
          ],
          ecrit: R`Par hypothèse, la suite $(n^2 a_n)$ converge ; une suite convergente est bornée (MPU1045) : il existe $K > 0$ tel que $|n^2 a_n| \leq K$ pour tout $n \in \bN$.`,
        },
        {
          q: R`Majorez $|a_n|$ à l'aide de $K$ et de $n$.`,
          saisie: {
            invite: R`$|a_n| \leq$`, vars: { K: ['K'], n: ['n'] },
            solution: 'K/n^2', faux: ['K', 'K/n', 'K n^2'],
            tests: [
              T.vrai(R`$|a_n| \leq$ votre majorant, quand $|n^2 a_n| \leq K$`, (A) => {
                const K = A.u(0.1, 10), n = A.i(1, 500);
                return { K, n, gauche: (K * A.u(0, 1)) / (n * n) };
              }, (v, c) => v >= c.gauche * (1 - 1e-12) || R`votre majorant est plus petit que $|a_n|$.`, 300),
              T.fn(R`La série $\sum_n$ (votre majorant) converge`, (A) => ({ K: A.u(0.1, 10) }), (f, c) => natureSerie((n) => f({ K: c.K, n })) === 'converge' || R`la série de vos majorants diverge : on ne pourra pas comparer.`, 4),
            ],
          },
          ecrit: R`Ainsi, $0 \leq |a_n| \leq \frac{K}{n^2}$ pour tout $n \in \bN$.`,
          indice: R`Divisez l'inégalité $|n^2 a_n| \leq K$ par $n^2$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`La série $\sum \frac{1}{n^2}$ converge, donc $\sum \frac{K}{n^2}$ aussi ; par le test de comparaison, $\sum |a_n|$ converge.`, fb: R`C'est la solution du solutionnaire.` },
            { v: 'detour', t: R`Par le test de comparaison par limite avec $\sum \frac{1}{n^2}$, puisque $\frac{|a_n|}{1/n^2} = |n^2 a_n|$ a une limite.`, fb: R`L'idée est bonne (avec la partie (1) si la limite est $> 0$, la partie (2) si elle est nulle), mais ce test demande des termes non nuls. La majoration évite ces cas.` },
            { v: 'non', t: R`Comme $a_n \ra 0$, la série converge.`, fb: R`Des termes qui tendent vers $0$ ne suffisent pas (série harmonique).` },
          ],
          ecrit: R`La série $\sum \frac{1}{n^2}$ converge (section 3.1), donc $\sum \frac{K}{n^2}$ aussi, par linéarité. Par le test de comparaison, $\sum |a_n|$ converge : la série $\sum a_n$ est absolument convergente. $\square$`,
        },
      ],
    },
  ];

  (G.NIVEAUX = G.NIVEAUX || []).push(...NIVEAUX);
})(typeof window !== 'undefined' ? window : globalThis);
