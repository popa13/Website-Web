/* Atelier des preuves — les niveaux de la section 4.1 (séries de fonctions) : les démonstrations des
   notes de cours et deux exemples démontrés dans les notes (diapo4-1.tex). La section n'a pas
   d'exercice théorique : T1 est retiré des diapositives. Même format que niveaux.js. */
(function (G) {
  'use strict';
  const R = String.raw;
  const { T } = G.Atelier;

  const NIVEAUX = [
    {
      id: 'continuite-somme', section: '4.1', source: 'Notes', numero: 'Théorème 4.1', titre: R`Continuité de la somme`,
      enonce: R`Soient $A \subseteq \bR$ et $(f_n)$ une suite de fonctions continues sur $A$. Si la série $\sum f_n$ converge uniformément vers $f$ sur $A$, alors $f$ est continue sur $A$.`,
      cadre: {
        hyp: [R`chaque $f_n$ est continue sur $A$`, R`la série $\sum f_n$ converge uniformément vers $f$ sur $A$`],
        pieges: [
          { t: R`la série $\sum f_n$ converge simplement vers $f$ sur $A$`, fb: R`C'est vrai, mais plus faible que l'hypothèse : l'énoncé suppose la convergence uniforme, et c'est elle qui servira. (La convergence simple ne suffirait pas : $\sum x^n (1 - x)$ converge simplement sur $[0, 1]$ vers une fonction discontinue en $1$.)` },
          { t: R`$f$ est continue sur $A$`, fb: R`La continuité de $f$ est la conclusion.` },
          { t: R`$A$ est un intervalle fermé et borné`, fb: R`$A \subseteq \bR$ est quelconque.` },
        ],
        but: R`La somme $f$ est continue sur $A$.`,
        autres: [
          { t: R`Chaque somme partielle $s_n := f_1 + \cdots + f_n$ est continue sur $A$.`, fb: R`C'est une étape de la preuve (une somme finie de fonctions continues est continue), pas la conclusion.` },
          { t: R`La série $\sum f_n$ converge uniformément sur $A$.`, fb: R`C'est une hypothèse.` },
          { t: R`La somme $f$ est dérivable sur $A$.`, fb: R`C'est plus fort, et faux en général : une série de fonctions continues qui converge uniformément peut avoir une somme dérivable nulle part (exemple de van der Waerden).` },
        ],
      },
      etapes: [
        {
          q: R`Que dire des sommes partielles $s_n := f_1 + \cdots + f_n$ ?`,
          options: [
            { v: 'ok', t: R`Chaque $s_n$ est continue sur $A$ (somme finie de fonctions continues), et $s_n \cvu f$ sur $A$ (c'est l'hypothèse).`, fb: R`Tout le chapitre 2 s'applique à la suite $(s_n)$.` },
            { v: 'non', t: R`Chaque $s_n$ est continue parce que $f$ l'est.`, fb: R`La continuité de $f$ est ce qu'on veut démontrer.` },
            { v: 'non', t: R`La suite $(s_n)$ converge simplement vers $f$.`, fb: R`C'est vrai, mais insuffisant : seule la convergence uniforme transmet la continuité.` },
          ],
          ecrit: R`Chaque $s_n = f_1 + \cdots + f_n$ est continue sur $A$ (somme finie de fonctions continues) et, par hypothèse, $s_n \cvu f$ sur $A$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Par le théorème de continuité de la limite uniforme (section 2.2), $f$ est continue sur $A$.`, fb: R`C'est toute la démonstration des notes.` },
            { v: 'non', t: R`Une somme de fonctions continues est continue, même infinie.`, fb: R`C'est faux pour une somme infinie : $\sum x^n (1 - x)$ a des termes continus, et sa somme est discontinue en $1$.` },
            { v: 'non', t: R`Par le théorème des valeurs intermédiaires.`, fb: R`Ce théorème part d'une fonction continue ; il ne sert pas à établir la continuité.` },
          ],
          ecrit: R`Par le théorème de continuité de la limite uniforme (section 2.2), $f$ est continue sur $A$. $\square$`,
        },
      ],
    },

    {
      id: 'integration-terme', section: '4.1', source: 'Notes', numero: 'Théorème 4.2', titre: R`Intégration terme à terme`,
      enonce: R`Soit $(f_n)$ une suite de fonctions intégrables sur $[a, b]$. Si la série $\sum f_n$ converge uniformément vers $f$ sur $[a, b]$, alors $f \in \mathcal{R}[a, b]$ et $\int_a^b f = \sum_{n \geq 1} \int_a^b f_n$.`,
      cadre: {
        hyp: [R`chaque $f_n$ est intégrable sur $[a, b]$`, R`la série $\sum f_n$ converge uniformément vers $f$ sur $[a, b]$`],
        pieges: [
          { t: R`les $f_n$ sont continues`, fb: R`On suppose seulement les $f_n$ intégrables ; la continuité n'est pas nécessaire.` },
          { t: R`$f$ est intégrable sur $[a, b]$`, fb: R`L'intégrabilité de $f$ fait partie de la conclusion.` },
          { t: R`la série numérique $\sum \int_a^b f_n$ converge`, fb: R`C'est une conséquence du théorème, pas une hypothèse.` },
        ],
        but: R`$f \in \mathcal{R}[a, b]$ et $\int_a^b f = \sum_{n \geq 1} \int_a^b f_n$.`,
        autres: [
          { t: R`$\int_a^b f = \sum_{n \geq 1} \int_a^b f_n$, sans rien dire de l'intégrabilité de $f$.`, fb: R`L'intégrale de $f$ n'a de sens que si $f$ est intégrable : cela fait partie de la conclusion.` },
          { t: R`$f$ est dérivable et $f' = \sum f_n'$.`, fb: R`C'est le théorème de dérivation terme à terme, sous d'autres hypothèses.` },
          { t: R`$\int_a^b |f| = \sum_{n \geq 1} \int_a^b |f_n|$.`, fb: R`Ce n'est pas l'énoncé, et c'est faux en général.` },
        ],
      },
      etapes: [
        {
          q: R`Que dire des sommes partielles $s_n := f_1 + \cdots + f_n$ ?`,
          options: [
            { v: 'ok', t: R`Par linéarité (section 1.4), $s_n \in \mathcal{R}[a, b]$ et $\int_a^b s_n = \sum_{k=1}^n \int_a^b f_k$.`, fb: R`Une somme finie s'intègre terme à terme : seul le passage à la limite demande un théorème.` },
            { v: 'non', t: R`Chaque $s_n$ est continue sur $[a, b]$.`, fb: R`Les $f_k$ sont seulement intégrables, pas forcément continues.` },
            { v: 'non', t: R`$\int_a^b s_n = \int_a^b f$ pour tout $n$.`, fb: R`L'égalité n'a lieu qu'à la limite.` },
          ],
          ecrit: R`Par linéarité (section 1.4), $s_n := f_1 + \cdots + f_n \in \mathcal{R}[a, b]$ et $\int_a^b s_n = \sum_{k=1}^n \int_a^b f_k$.`,
        },
        {
          q: R`Quel théorème du chapitre 2 appliquer ?`,
          options: [
            { v: 'ok', t: R`L'interversion de la limite et de l'intégrale (section 2.4) : comme $s_n \cvu f$ sur $[a, b]$, on a $f \in \mathcal{R}[a, b]$ et $\int_a^b f = \lim \int_a^b s_n$.`, fb: R`Il fournit à la fois l'intégrabilité de $f$ et la valeur de son intégrale.` },
            { v: 'non', t: R`Le théorème de continuité de la limite uniforme.`, fb: R`Les $f_n$ ne sont pas supposées continues, et il faut une conclusion sur l'intégrale.` },
            { v: 'non', t: R`Le théorème fondamental du calcul.`, fb: R`Il relie intégrale et primitive ; ici, il faut passer à la limite sous l'intégrale.` },
          ],
          ecrit: R`Comme $s_n \cvu f$ sur $[a, b]$, le théorème d'interversion de la limite et de l'intégrale (section 2.4) donne $f \in \mathcal{R}[a, b]$ et $\int_a^b f = \lim_{n \ra \infty} \int_a^b s_n$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$\int_a^b f = \lim_{n \ra \infty} \sum_{k=1}^n \int_a^b f_k = \sum_{n \geq 1} \int_a^b f_n$ : la série numérique converge, vers $\int_a^b f$.`, fb: R`On peut intervertir les symboles $\int$ et $\sum$.` },
            { v: 'non', t: R`$\int_a^b f = \sum_{n \geq 1} \int_a^b f_n$, à condition de montrer d'abord que cette série converge.`, fb: R`Sa convergence découle de l'égalité : la suite de ses sommes partielles est $\big( \int_a^b s_n \big)$, qui converge.` },
            { v: 'non', t: R`$\int_a^b f = \int_a^b f_1$, car les autres termes tendent vers $0$.`, fb: R`Tous les termes comptent : c'est une somme infinie.` },
          ],
          ecrit: R`Ainsi, $\int_a^b f = \lim_{n \ra \infty} \int_a^b s_n = \lim_{n \ra \infty} \sum_{k=1}^n \int_a^b f_k = \sum_{n=1}^\infty \int_a^b f_n$. $\square$`,
        },
      ],
    },

    {
      id: 'derivation-terme', section: '4.1', source: 'Notes', numero: 'Théorème 4.3', titre: R`Dérivation terme à terme`,
      enonce: R`Soient $J := [a, b]$ et $(f_n)$ une suite de fonctions dérivables sur $J$. On suppose que (i) il existe $x_0 \in J$ tel que la série numérique $\sum f_n(x_0)$ converge, et (ii) la série des dérivées $\sum f_n'$ converge uniformément sur $J$. Alors il existe $f : J \ra \bR$ telle que $\sum f_n$ converge uniformément vers $f$ sur $J$ ; de plus, $f$ est dérivable sur $J$ et $f' = \sum f_n'$.`,
      cadre: {
        hyp: [R`$J := [a, b]$ et chaque $f_n$ est dérivable sur $J$`, R`(i) il existe $x_0 \in J$ tel que la série $\sum f_n(x_0)$ converge`, R`(ii) la série $\sum f_n'$ converge uniformément sur $J$`],
        pieges: [
          { t: R`la série $\sum f_n$ converge uniformément sur $J$`, fb: R`La convergence uniforme de $\sum f_n$ fait partie de la conclusion ; et elle ne suffirait pas à dériver : $\sum \frac{\sin (nx)}{n^2}$ converge uniformément sur $\bR$, mais sa série dérivée diverge en $0$.` },
          { t: R`les dérivées $f_n'$ sont continues`, fb: R`Seule la dérivabilité des $f_n$ est supposée.` },
          { t: R`la série $\sum f_n'$ converge seulement au point $x_0$`, fb: R`L'hypothèse (ii) est bien plus forte : la convergence uniforme de $\sum f_n'$ sur tout $J$.` },
        ],
        but: R`Il existe $f : J \ra \bR$ telle que $\sum f_n$ converge uniformément vers $f$ sur $J$ ; de plus, $f$ est dérivable sur $J$ et $f' = \sum f_n'$.`,
        autres: [
          { t: R`La série $\sum f_n'$ converge uniformément sur $J$.`, fb: R`C'est l'hypothèse (ii).` },
          { t: R`La somme $f$ est continue sur $J$.`, fb: R`C'est vrai, mais bien plus faible : l'énoncé affirme la dérivabilité, avec $f' = \sum f_n'$.` },
          { t: R`Pour tout $x \in \bR$, $\big( \sum f_n \big)'(x) = \sum f_n'(x)$.`, fb: R`L'énoncé porte sur l'intervalle borné $J$, où les hypothèses sont faites.` },
        ],
      },
      etapes: [
        {
          q: R`Que dire des sommes partielles $s_n := f_1 + \cdots + f_n$ ?`,
          options: [
            { v: 'ok', t: R`Chaque $s_n$ est dérivable et $s_n' = f_1' + \cdots + f_n'$ ; par (i), $(s_n(x_0))$ converge ; par (ii), $s_n' \cvu g := \sum f_n'$ sur $J$.`, fb: R`Ce sont exactement les hypothèses du théorème d'interversion de la limite et de la dérivée.` },
            { v: 'non', t: R`La suite $(s_n)$ converge uniformément sur $J$.`, fb: R`C'est une partie de la conclusion : on l'obtiendra du théorème du chapitre 2.` },
            { v: 'non', t: R`La suite $(s_n)$ converge simplement sur $J$, par (i).`, fb: R`L'hypothèse (i) ne parle que du point $x_0$.` },
          ],
          ecrit: R`Chaque $s_n := f_1 + \cdots + f_n$ est dérivable sur $J$ et $s_n' = f_1' + \cdots + f_n'$. Par (i), la suite $(s_n(x_0))$ converge. Par (ii), la suite $(s_n')$ converge uniformément sur $J$ vers $g := \sum f_n'$.`,
        },
        {
          q: R`Quel théorème appliquer, et que demande-t-il ?`,
          options: [
            { v: 'ok', t: R`L'interversion de la limite et de la dérivée (section 2.3), sur un intervalle borné : elle fournit $f : J \ra \bR$ dérivable, avec $s_n \cvu f$ sur $J$ et $f' = g$.`, fb: R`C'est pourquoi l'énoncé se place sur un intervalle borné $J = [a, b]$.` },
            { v: 'non', t: R`Le théorème de continuité de la limite uniforme.`, fb: R`Il donnerait au mieux la continuité ; on veut la dérivabilité, avec la formule de la dérivée.` },
            { v: 'non', t: R`Le théorème d'interversion de la limite et de l'intégrale.`, fb: R`On veut dériver, pas intégrer.` },
          ],
          ecrit: R`Comme $J$ est un intervalle borné, le théorème d'interversion de la limite et de la dérivée (section 2.3) s'applique : il existe $f : J \ra \bR$ dérivable telle que $s_n \cvu f$ sur $J$ et $f' = g = \sum f_n'$. $\square$`,
        },
      ],
    },

    {
      id: 'cauchy-uniforme', section: '4.1', source: 'Notes', numero: 'Théorème 4.4', titre: R`Critère de Cauchy pour les séries de fonctions`,
      enonce: R`Soit $(f_n)$ une suite de fonctions $f_n : A \ra \bR$. La série $\sum f_n$ est uniformément convergente sur $A$ si et seulement si, pour tout $\eps > 0$, il existe $M(\eps) \in \bN$ tel que $m > n \geq M(\eps) \Ra |f_{n+1}(x) + \cdots + f_m(x)| < \eps$ pour tout $x \in A$.`,
      cadre: {
        hyp: [], aucune: R`Aucune : l'énoncé vaut pour toute suite de fonctions $f_n : A \ra \bR$.`,
        noteHyp: R`On ne sépare pas ici les sens ($\Ra$) et ($\Leftarrow$) : la démonstration procède par une chaîne d'équivalences, qui établit les deux sens d'un coup. Aucun des deux côtés n'est donc supposé.`,
        pieges: [
          { t: R`la série $\sum f_n$ converge uniformément sur $A$`, fb: R`C'est l'un des deux côtés de l'équivalence. Ici, la démonstration procède par équivalences et établit les deux sens d'un coup : on ne suppose ni l'un ni l'autre côté.` },
          { t: R`les $f_n$ sont continues`, fb: R`Aucune continuité n'est supposée.` },
          { t: R`une suite de fonctions converge uniformément si et seulement si elle est uniformément de Cauchy`, fb: R`C'est le critère de Cauchy uniforme (section 2.1), un résultat dont la preuve se servira ; ce n'est pas une hypothèse de l'énoncé.` },
        ],
        but: R`$\sum f_n$ converge uniformément sur $A$ si et seulement si : pour tout $\eps > 0$, il existe $M(\eps)$ tel que $|f_{n+1}(x) + \cdots + f_m(x)| < \eps$ pour tout $x \in A$, dès que $m > n \geq M(\eps)$.`,
        autres: [
          { t: R`$\sum f_n$ converge uniformément sur $A$ si et seulement si, pour chaque $x \in A$, la série $\sum f_n(x)$ converge.`, fb: R`La convergence en chaque point (simple) est plus faible que la convergence uniforme : $\sum x^n$ converge en chaque point de $(-1, 1)$, mais pas uniformément.` },
          { t: R`Si $\sum f_n$ converge uniformément sur $A$, alors $\lVert f_n \rVert_A \ra 0$.`, fb: R`C'est le test du terme général, version uniforme : une conséquence du critère.` },
          { t: R`$\sum f_n$ converge uniformément sur $A$ si et seulement si $\sum \lVert f_n \rVert_A$ converge.`, fb: R`C'est faux : la convergence de $\sum \lVert f_n \rVert_A$ (test $M$) est suffisante, mais pas nécessaire.` },
        ],
      },
      etapes: [
        {
          q: R`Notons $s_n := f_1 + \cdots + f_n$. Que vaut $s_m(x) - s_n(x)$ pour $m > n$ ?`,
          options: [
            { v: 'ok', t: R`$f_{n+1}(x) + \cdots + f_m(x)$.`, fb: R`Les termes communs aux deux sommes partielles s'annulent.` },
            { v: 'non', t: R`$f_m(x) - f_n(x)$.`, fb: R`Ce sont des sommes, pas des termes : $s_m - s_n$ contient tous les termes d'indices $n + 1$ à $m$.` },
            { v: 'non', t: R`$f_n(x) + \cdots + f_m(x)$.`, fb: R`Le terme $f_n$ appartient aussi à $s_n$ : il s'annule. La somme commence à $f_{n+1}$.` },
          ],
          ecrit: R`Notons $s_n := f_1 + \cdots + f_n$. Pour $m > n$, on a $s_m(x) - s_n(x) = f_{n+1}(x) + \cdots + f_m(x)$ pour tout $x \in A$.`,
        },
        {
          q: R`La condition de l'énoncé dit donc exactement que…`,
          options: [
            { v: 'ok', t: R`… la suite $(s_n)$ est uniformément de Cauchy sur $A$ : le même $M(\eps)$ convient pour tous les $x \in A$.`, fb: R`Par symétrie, on peut supposer $m > n$.` },
            { v: 'non', t: R`… pour chaque $x \in A$, la suite $(s_n(x))$ est de Cauchy.`, fb: R`C'est plus faible : ici, $M(\eps)$ ne dépend pas de $x$. C'est ce qui fait la convergence uniforme.` },
            { v: 'non', t: R`… la suite $(f_n)$ est uniformément de Cauchy.`, fb: R`C'est la suite des sommes partielles qui doit être de Cauchy, pas celle des termes.` },
          ],
          ecrit: R`La condition dit donc exactement que $(s_n)$ est uniformément de Cauchy sur $A$ : le même $M(\eps)$ convient pour tous les $x \in A$ (par symétrie, on peut supposer $m > n$).`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Par le critère de Cauchy uniforme (section 2.1), cela équivaut à la convergence uniforme de $(s_n)$ sur $A$.`, fb: R`C'est la démonstration des notes.` },
            { v: 'non', t: R`Par le critère de Cauchy pour les séries numériques, appliqué en chaque point $x$.`, fb: R`Cela donnerait seulement la convergence simple : il faut le critère de Cauchy uniforme.` },
            { v: 'non', t: R`Par le test $M$ de Weierstrass.`, fb: R`Le test $M$ est une conséquence de ce critère ; il ne sert pas à le démontrer.` },
          ],
          ecrit: R`Par le critère de Cauchy uniforme (section 2.1), cela équivaut à la convergence uniforme de $(s_n)$ sur $A$, c'est-à-dire de la série $\sum f_n$. $\square$`,
        },
      ],
    },

    {
      id: 'terme-general-uniforme', section: '4.1', source: 'Notes', numero: 'Corollaire 4.5', titre: R`Test du terme général, version uniforme`,
      enonce: R`Si la série $\sum f_n$ est uniformément convergente sur $A$, alors $f_n \cvu 0$ sur $A$, c'est-à-dire $\lVert f_n \rVert_A \ra 0$.`,
      cadre: {
        hyp: [R`la série $\sum f_n$ converge uniformément sur $A$`],
        pieges: [
          { t: R`$\lVert f_n \rVert_A \ra 0$`, fb: R`$\lVert f_n \rVert_A \ra 0$ est la conclusion.` },
          { t: R`la série $\sum \lVert f_n \rVert_A$ converge`, fb: R`Ce n'est pas supposé : c'est l'hypothèse du test $M$ (avec $M_n = \lVert f_n \rVert_A$).` },
          { t: R`la série $\sum f_n$ converge absolument sur $A$`, fb: R`Seule la convergence uniforme est supposée.` },
        ],
        but: R`$f_n \cvu 0$ sur $A$, c'est-à-dire $\lVert f_n \rVert_A \ra 0$.`,
        autres: [
          { t: R`Si $\lVert f_n \rVert_A \ra 0$, alors $\sum f_n$ converge uniformément sur $A$.`, fb: R`C'est la réciproque, fausse : pour les fonctions constantes $f_n = \frac1n$, on a $\lVert f_n \rVert_{\bR} \ra 0$, mais la série diverge en chaque point.` },
          { t: R`Pour chaque $x \in A$, $f_n(x) \ra 0$.`, fb: R`C'est vrai, mais plus faible : l'énoncé affirme la convergence uniforme vers $0$.` },
          { t: R`La série $\sum f_n$ converge uniformément sur $A$.`, fb: R`C'est l'hypothèse.` },
        ],
      },
      etapes: [
        {
          q: R`Soit $\eps > 0$. Quel choix de $m$ faire dans le critère de Cauchy pour les séries de fonctions ?`,
          options: [
            { v: 'ok', t: R`$m = n + 1$ : pour $n \geq M(\eps)$, on obtient $|f_{n+1}(x)| < \eps$ pour tout $x \in A$.`, fb: R`Un bloc d'un seul terme.` },
            { v: 'non', t: R`$m = n$.`, fb: R`Le critère demande $m > n$ (et la somme de $f_{n+1}$ à $f_n$ est vide).` },
            { v: 'non', t: R`$m = 2n$.`, fb: R`On contrôlerait la somme $f_{n+1} + \cdots + f_{2n}$, pas un terme seul.` },
          ],
          ecrit: R`Soit $\eps > 0$. Avec $m = n + 1$, le critère de Cauchy pour les séries de fonctions donne $|f_{n+1}(x)| < \eps$ pour tout $x \in A$ et tout $n \geq M(\eps)$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`En prenant le supremum sur $x \in A$ : $\lVert f_k \rVert_A \leq \eps$ pour tout $k > M(\eps)$, donc $\lVert f_n \rVert_A \ra 0$.`, fb: R`Le supremum de nombres $< \eps$ est $\leq \eps$, ce qui suffit.` },
            { v: 'non', t: R`$\lVert f_k \rVert_A < \eps$ pour tout $k > M(\eps)$.`, fb: R`Le supremum de nombres $< \eps$ peut valoir $\eps$ : on obtient $\leq \eps$ (ce qui suffit d'ailleurs).` },
            { v: 'non', t: R`On obtient seulement $f_n(x) \ra 0$ pour chaque $x$.`, fb: R`On obtient plus : le rang $M(\eps)$ ne dépend pas de $x$, d'où la convergence uniforme.` },
          ],
          ecrit: R`En prenant le supremum sur $x \in A$, on obtient $\lVert f_k \rVert_A \leq \eps$ pour tout $k > M(\eps)$ : $\lVert f_n \rVert_A \ra 0$, c'est-à-dire $f_n \cvu 0$ sur $A$. $\square$`,
        },
      ],
    },

    {
      id: 'test-m', section: '4.1', source: 'Notes', numero: 'Théorème 4.6', titre: R`Test $M$ de Weierstrass`,
      enonce: R`Soient $(f_n)$ une suite de fonctions $f_n : A \ra \bR$ et $(M_n)$ une suite de nombres réels tels que $|f_n(x)| \leq M_n$ pour tout $x \in A$ et tout $n \in \bN$. Si la série numérique $\sum M_n$ converge, alors la série $\sum f_n$ est uniformément convergente sur $A$.`,
      cadre: {
        hyp: [R`$|f_n(x)| \leq M_n$ pour tout $x \in A$ et tout $n \in \bN$`, R`la série numérique $\sum M_n$ converge`],
        pieges: [
          { t: R`les $f_n$ sont continues`, fb: R`Aucune continuité n'est supposée.` },
          { t: R`$M_n$ peut dépendre de $x$`, fb: R`Justement non : $M_n$ est un nombre, le même pour tous les $x \in A$. C'est tout l'intérêt du test.` },
          { t: R`la série $\sum f_n$ converge uniformément sur $A$`, fb: R`La convergence uniforme est la conclusion.` },
        ],
        but: R`La série $\sum f_n$ est uniformément convergente sur $A$.`,
        autres: [
          { t: R`Pour chaque $x \in A$, la série $\sum f_n(x)$ converge.`, fb: R`C'est vrai (et même absolument), mais plus faible : l'énoncé affirme la convergence uniforme.` },
          { t: R`$\sum f_n(x) = \sum M_n$ pour tout $x \in A$.`, fb: R`Ce n'est pas l'énoncé, et c'est faux en général : on a seulement une majoration.` },
          { t: R`La série $\sum M_n$ converge.`, fb: R`C'est une hypothèse.` },
        ],
      },
      etapes: [
        {
          q: R`Quel chemin suivent les notes ?`,
          options: [
            { v: 'ok', t: R`Vérifier le critère de Cauchy pour les séries de fonctions.`, fb: R`On n'a pas besoin de connaître la somme.` },
            { v: 'detour', t: R`Nommer la somme $f$, puis montrer que $|f(x) - s_n(x)| \leq \sum_{k > n} M_k \ra 0$.`, fb: R`Juste aussi : la série converge en chaque point (test de comparaison), et la majoration du reste est uniforme. C'est la note qui suit le théorème ; la démonstration passe par le critère de Cauchy.` },
            { v: 'non', t: R`Montrer que $\lVert f_n \rVert_A \ra 0$.`, fb: R`C'est nécessaire, mais pas suffisant : les fonctions constantes $f_n = \frac1n$ le vérifient, et la série diverge.` },
          ],
          ecrit: R`Montrons que le critère de Cauchy pour les séries de fonctions est satisfait.`,
        },
        {
          q: R`Soit $\eps > 0$. Que fournit la convergence de $\sum M_n$ ?`,
          options: [
            { v: 'ok', t: R`Par le critère de Cauchy pour les séries (section 3.2), il existe $M(\eps)$ tel que $M_{n+1} + \cdots + M_m < \eps$ dès que $m > n \geq M(\eps)$.`, fb: R`Les $M_k$ sont positifs (ils majorent des valeurs absolues) : pas besoin de valeur absolue.` },
            { v: 'non', t: R`Il existe $M(\eps)$ tel que $M_n < \eps$ pour tout $n \geq M(\eps)$.`, fb: R`Un terme à la fois ne suffit pas : il faut contrôler des blocs de termes.` },
            { v: 'non', t: R`On a $\sum M_n < \eps$.`, fb: R`La somme $\sum M_n$ est un nombre fixé, qui n'a aucune raison d'être petit.` },
          ],
          ecrit: R`Soit $\eps > 0$. Comme $\sum M_n$ converge, le critère de Cauchy pour les séries (section 3.2) fournit $M(\eps) \in \bN$ tel que $M_{n+1} + \cdots + M_m < \eps$ dès que $m > n \geq M(\eps)$.`,
        },
        {
          q: R`Pour $m > n \geq M(\eps)$ et $x \in A$, comment majorer $|f_{n+1}(x) + \cdots + f_m(x)|$ ?`,
          options: [
            { v: 'ok', t: R`Par l'inégalité triangulaire : $|f_{n+1}(x) + \cdots + f_m(x)| \leq |f_{n+1}(x)| + \cdots + |f_m(x)| \leq M_{n+1} + \cdots + M_m < \eps$.`, fb: R`Et le rang $M(\eps)$ ne dépend pas de $x$ : le critère de Cauchy uniforme est satisfait.` },
            { v: 'non', t: R`$|f_{n+1}(x) + \cdots + f_m(x)| \leq M_{n+1}$.`, fb: R`Il faut tous les termes du bloc : $M_{n+1} + \cdots + M_m$.` },
            { v: 'non', t: R`$|f_{n+1}(x) + \cdots + f_m(x)| \leq \max \{ M_{n+1}, \ldots, M_m \}$.`, fb: R`La valeur absolue d'une somme est majorée par la somme des valeurs absolues, pas par le maximum.` },
          ],
          ecrit: R`Pour de tels $m$ et $n$, et pour tout $x \in A$, l'inégalité triangulaire donne $|f_{n+1}(x) + \cdots + f_m(x)| \leq |f_{n+1}(x)| + \cdots + |f_m(x)| \leq M_{n+1} + \cdots + M_m < \eps$. Par le critère de Cauchy, la série $\sum f_n$ converge uniformément sur $A$. $\square$`,
        },
      ],
    },

    {
      id: 'serie-logarithme', section: '4.1', source: 'Exemple', apres: 'Théorème 4.2', titre: R`La série du logarithme`,
      enonce: R`Montrer que, pour tout $x \in [0, 1)$, $-\log(1 - x) = \sum_{n \geq 1} \frac{x^n}{n} = x + \frac{x^2}{2} + \frac{x^3}{3} + \cdots$`,
      cadre: {
        hyp: [], aucune: R`Aucune : l'énoncé vaut pour tout $x \in [0, 1)$.`,
        pieges: [
          { t: R`la série $\sum \frac{x^n}{n}$ converge vers $-\log(1 - x)$`, fb: R`C'est ce qu'il faut démontrer.` },
          { t: R`la série géométrique $\sum t^n$ converge uniformément sur $[0, x]$`, fb: R`C'est vrai, et la preuve s'en servira (exemple de la série géométrique), mais ce n'est pas une hypothèse de l'énoncé.` },
          { t: R`$-1 < x < 1$`, fb: R`L'énoncé porte sur $x \in [0, 1)$.` },
        ],
        but: R`Pour tout $x \in [0, 1)$, $-\log(1 - x) = \sum_{n \geq 1} \frac{x^n}{n}$.`,
        autres: [
          { t: R`Pour tout $x \in [0, 1)$, $\log(1 - x) = \sum_{n \geq 1} \frac{x^n}{n}$.`, fb: R`Attention au signe : pour $0 < x < 1$, on a $\log(1 - x) < 0$, alors que la série est positive.` },
          { t: R`Pour tout $x \in [0, 1)$, la série $\sum \frac{x^n}{n}$ converge.`, fb: R`C'est plus faible : il faut aussi identifier sa somme.` },
          { t: R`Pour tout $x \in [0, 1)$, $\frac{1}{1 - x} = \sum_{n \geq 0} x^n$.`, fb: R`C'est la série géométrique, l'outil de la preuve, pas la conclusion.` },
        ],
      },
      etapes: [
        {
          q: R`Le cas $x = 0$ est évident. Soit $0 < x < 1$. Sur quel intervalle la série géométrique $\sum t^n$ converge-t-elle uniformément vers $\frac{1}{1 - t}$ ?`,
          options: [
            { v: 'ok', t: R`Sur $[-x, x]$ (exemple de la série géométrique, avec $r := x$), donc sur $[0, x]$.`, fb: R`On reste à distance de $1$ : c'est ce qui rend la convergence uniforme.` },
            { v: 'non', t: R`Sur $[0, 1)$.`, fb: R`La convergence n'est pas uniforme près de $1$ : le reste $\frac{t^{n+1}}{1 - t}$ n'est pas borné sur $[0, 1)$.` },
            { v: 'non', t: R`Sur $[0, 1]$.`, fb: R`En $t = 1$, la série géométrique diverge.` },
          ],
          ecrit: R`Le cas $x = 0$ est évident. Soit $0 < x < 1$. Par l'exemple de la série géométrique (avec $r := x$), la série $\sum_{n \geq 0} t^n$ converge uniformément vers $\frac{1}{1 - t}$ sur $[-x, x]$, donc sur $[0, x]$.`,
        },
        {
          q: R`Ses termes sont continus, donc intégrables. Calculez $\int_0^x t^n \, dt$ en fonction de $x$ et de $n$.`,
          saisie: {
            invite: R`$\int_0^x t^n \, dt =$`, vars: { x: ['x'], n: ['n'] },
            solution: 'x^(n+1)/(n+1)', faux: ['x^n/n', 'x^(n+1)', 'n x^(n-1)'],
            tests: [
              T.egal(R`Égalité pour des valeurs de $x \in (0, 1)$ et de $n \geq 0$ tirées au hasard`, (A) => ({ x: A.u(0.01, 0.99), n: A.i(0, 30) }), (c) => Math.pow(c.x, c.n + 1) / (c.n + 1), 300),
            ],
          },
          ecrit: R`Ses termes sont continus, donc intégrables sur $[0, x]$, et $\int_0^x t^n \, dt = \frac{x^{n+1}}{n+1}$.`,
          indice: R`Une primitive de $t^n$ est $\frac{t^{n+1}}{n+1}$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Par l'intégration terme à terme, $\int_0^x \frac{dt}{1 - t} = \sum_{n \geq 0} \frac{x^{n+1}}{n+1} = \sum_{n \geq 1} \frac{x^n}{n}$ ; et, par le TFC, $\int_0^x \frac{dt}{1 - t} = -\log(1 - x)$.`, fb: R`Avec $x = \frac12$, on obtient $\log 2 = \sum_{n \geq 1} \frac{1}{n \, 2^n}$.` },
            { v: 'non', t: R`Par la dérivation terme à terme de la série géométrique.`, fb: R`Dériver $\sum t^n$ donnerait $\sum n t^{n-1} = \frac{1}{(1 - t)^2}$ : ici, il faut intégrer.` },
            { v: 'non', t: R`Par le test $M$ de Weierstrass.`, fb: R`Le test $M$ donne une convergence uniforme, pas la valeur de la somme.` },
          ],
          ecrit: R`Par le théorème d'intégration terme à terme, $\int_0^x \frac{dt}{1 - t} = \sum_{n=0}^\infty \int_0^x t^n \, dt = \sum_{n=0}^\infty \frac{x^{n+1}}{n+1} = \sum_{n=1}^\infty \frac{x^n}{n}$. Par le TFC, première forme, $\int_0^x \frac{dt}{1 - t} = \big[ -\log(1 - t) \big]_0^x = -\log(1 - x)$. $\square$`,
        },
      ],
    },

    {
      id: 'derivee-sinus-n3', section: '4.1', source: 'Exemple', apres: 'Théorème 4.6', titre: R`Dériver $\sum \frac{\sin (nx)}{n^3}$`,
      enonce: R`Posons $S(x) := \sum_{n \geq 1} \frac{\sin (nx)}{n^3}$ pour $x \in \bR$. Montrer que $S$ est dérivable sur $\bR$ et que $S'(x) = \sum_{n \geq 1} \frac{\cos (nx)}{n^2}$.`,
      cadre: {
        hyp: [R`$S(x) := \sum_{n \geq 1} \frac{\sin (nx)}{n^3}$ pour $x \in \bR$`],
        pieges: [
          { t: R`la série $\sum \frac{\cos (nx)}{n^2}$ converge vers $S'(x)$`, fb: R`C'est la conclusion.` },
          { t: R`$S$ est dérivable sur $\bR$`, fb: R`La dérivabilité de $S$ fait partie de la conclusion.` },
          { t: R`$|\sin| \leq 1$ et $|\cos| \leq 1$`, fb: R`C'est vrai, et la preuve s'en servira, mais ce sont des propriétés connues, pas des hypothèses de l'énoncé.` },
        ],
        but: R`$S$ est dérivable sur $\bR$ et $S'(x) = \sum_{n \geq 1} \frac{\cos (nx)}{n^2}$ pour tout $x \in \bR$.`,
        autres: [
          { t: R`$S$ est continue sur $\bR$.`, fb: R`C'est vrai (test $M$ et continuité de la somme), mais plus faible : l'énoncé affirme la dérivabilité, avec la formule de $S'$.` },
          { t: R`$S'(x) = \sum_{n \geq 1} \frac{\cos (nx)}{n^3}$.`, fb: R`La dérivée de $\frac{\sin (nx)}{n^3}$ est $\frac{n \cos (nx)}{n^3} = \frac{\cos (nx)}{n^2}$ : il manque un facteur $n$.` },
          { t: R`La série $\sum \frac{\sin (nx)}{n^3}$ converge uniformément sur $\bR$.`, fb: R`C'est vrai, mais insuffisant pour dériver : il faut la convergence uniforme de la série des dérivées.` },
        ],
      },
      etapes: [
        {
          q: R`Posons $f_n(x) := \frac{\sin (nx)}{n^3}$. Calculez $f_n'(x)$.`,
          saisie: {
            invite: R`$f_n'(x) =$`, vars: { x: ['x'], n: ['n'] },
            solution: 'cos(n x)/n^2', faux: ['cos(n x)/n^3', 'cos(x)/n^3', 'n cos(n x)'],
            tests: [
              T.egal(R`Égalité pour des valeurs de $x$ et de $n$ tirées au hasard`, (A) => ({ x: A.u(-10, 10), n: A.i(1, 40) }), (c) => Math.cos(c.n * c.x) / (c.n * c.n), 300),
            ],
          },
          ecrit: R`Posons $f_n(x) := \frac{\sin (nx)}{n^3}$ : chaque $f_n$ est dérivable sur $\bR$ et $f_n'(x) = \frac{\cos (nx)}{n^2}$.`,
          indice: R`La dérivée de $\sin (nx)$ est $n \cos (nx)$.`,
        },
        {
          q: R`Sur quel intervalle appliquer le théorème de dérivation terme à terme ?`,
          options: [
            { v: 'ok', t: R`Sur $J := [-b, b]$, pour un $b > 0$ quelconque : le théorème demande un intervalle fermé et borné.`, fb: R`On obtiendra tout $\bR$ à la fin, puisque $b$ est arbitraire.` },
            { v: 'non', t: R`Sur $\bR$ directement.`, fb: R`Le théorème est énoncé sur un intervalle borné $J = [a, b]$.` },
            { v: 'non', t: R`Sur $[0, 2\pi]$ seulement, par périodicité.`, fb: R`L'idée de périodicité pourrait servir, mais il faudrait encore la justifier pour $S'$. Les notes prennent $[-b, b]$ avec $b$ arbitraire.` },
          ],
          ecrit: R`Soient $b > 0$ et $J := [-b, b]$ : vérifions les hypothèses du théorème de dérivation terme à terme sur $J$.`,
        },
        {
          q: R`Vérifiez les hypothèses (i) et (ii) du théorème.`,
          options: [
            { v: 'ok', t: R`(i) En $x_0 = 0$, $\sum f_n(0) = \sum 0$ converge. (ii) Pour $x \in J$, $|f_n'(x)| \leq \frac{1}{n^2}$ et $\sum \frac{1}{n^2}$ converge : par le test $M$, $\sum f_n'$ converge uniformément sur $J$.`, fb: R`Les deux hypothèses sont vérifiées.` },
            { v: 'detour', t: R`(i) Pour tout $x$, $|f_n(x)| \leq \frac{1}{n^3}$, donc $\sum f_n(x)$ converge. (ii) Comme ci-dessus, par le test $M$.`, fb: R`Juste, mais (i) ne demande qu'un point : $x_0 = 0$ suffit, et c'est immédiat.` },
            { v: 'non', t: R`(ii) Pour $x \in J$, $|f_n(x)| \leq \frac{1}{n^3}$ : par le test $M$, $\sum f_n$ converge uniformément sur $J$.`, fb: R`C'est la série des <i>dérivées</i> qui doit converger uniformément.` },
          ],
          ecrit: R`(i) En $x_0 = 0$, la série $\sum f_n(0) = \sum 0$ converge. (ii) Pour tout $x \in J$, $|f_n'(x)| \leq \frac{1}{n^2}$, et $\sum \frac{1}{n^2}$ converge : par le test $M$ de Weierstrass, la série $\sum f_n'$ converge uniformément sur $J$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Par le théorème, $\sum f_n$ converge uniformément sur $J$ vers une fonction dérivable, qui est $S$, et $S' = \sum f_n'$ sur $J$ ; comme $b > 0$ est arbitraire, la conclusion vaut sur $\bR$.`, fb: R`C'est la conclusion des notes.` },
            { v: 'non', t: R`La formule vaut sur $J$ seulement.`, fb: R`Tout $x \in \bR$ appartient à un $J = [-b, b]$ : il suffit de prendre $b > |x|$.` },
            { v: 'non', t: R`Par le théorème, $S$ est continue sur $J$.`, fb: R`Le théorème donne davantage : la dérivabilité, et la formule de $S'$.` },
          ],
          ecrit: R`Par le théorème, $\sum f_n$ converge uniformément sur $J$ vers une fonction dérivable, qui est $S$, et $S'(x) = \sum_{n \geq 1} \frac{\cos (nx)}{n^2}$ pour tout $x \in J$. Comme $b > 0$ est arbitraire, la conclusion vaut pour tout $x \in \bR$. $\square$`,
        },
      ],
    },
  ];

  (G.NIVEAUX = G.NIVEAUX || []).push(...NIVEAUX);
})(typeof window !== 'undefined' ? window : globalThis);
