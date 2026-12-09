/* Atelier des preuves — les niveaux de la section 1.2 (sommes de Darboux et critère
   d'intégrabilité) : les démonstrations des notes (diapo1-2.tex), deux exemples, les exercices
   théoriques T1 à T4 (exo-sols1-2.tex) et, en dernier, le supplément de la section (lemme des
   marques, théorème de Darboux, équivalence avec l'intégrale de Riemann). Dans toute la section,
   f est bornée. Même format que niveaux.js. */
(function (G) {
  'use strict';
  const R = String.raw;
  const { T } = G.Atelier;
  // Une partition de [a, b] tirée au hasard (n sous-intervalles).
  const partition = (Z, a, b, n) => [a, ...Array.from({ length: n - 1 }, () => Z.u(a, b)).sort((u, v) => u - v), b];

  const NIVEAUX = [
    {
      id: 'darboux-encadrement', section: '1.2', source: 'Notes', numero: 'Lemme 1.2', titre: R`Encadrement par les sommes de Darboux`,
      enonce: R`Soient $f : [a, b] \ra \bR$ bornée, $\cP$ une partition de $I := [a, b]$, $m := \inf_I f$ et $M := \sup_I f$. (a) Pour toute partition marquée $\pP$ dont les points sont ceux de $\cP$, on a $\SDi{f}{\cP} \leq \SR{f}{\pP} \leq \SDs{f}{\cP}$. (b) $m (b - a) \leq \SDi{f}{\cP} \leq \SDs{f}{\cP} \leq M (b - a)$.`,
      cadre: {
        hyp: [R`$f : [a, b] \ra \bR$ est bornée`, R`$\cP$ est une partition de $I = [a, b]$, $m := \inf_I f$ et $M := \sup_I f$`],
        pieges: [
          { t: R`$f$ est intégrable sur $[a, b]$`, fb: R`Seule la bornitude est supposée.` },
          { t: R`$f$ atteint son infimum et son supremum sur chaque sous-intervalle`, fb: R`Rien ne le garantit : $f$ n'est pas supposée continue. Les bornes $m_k$, $M_k$ existent parce que $f$ est bornée.` },
        ],
        but: R`(a) $\SDi{f}{\cP} \leq \SR{f}{\pP} \leq \SDs{f}{\cP}$ pour toute partition marquée $\pP$ de points ceux de $\cP$ ; (b) $m (b - a) \leq \SDi{f}{\cP} \leq \SDs{f}{\cP} \leq M (b - a)$.`,
        autres: [
          { t: R`$\SR{f}{\pP} = \int_a^b f$ pour toute partition marquée $\pP$.`, fb: R`Rien ne dit que $f$ est intégrable ; et une somme de Riemann n'est pas l'intégrale.` },
          { t: R`(a) seulement.`, fb: R`L'énoncé (b) fait aussi partie du but ; les notes démontrent les deux d'un seul coup.` },
        ],
      },
      etapes: [
        {
          q: R`Soit $\pP$ une partition marquée de points $x_0, \ldots, x_n$ et de marques $t_k \in [x_{k-1}, x_k]$. Comment comparer $m$, $m_k$, $f(t_k)$, $M_k$ et $M$ ?`,
          options: [
            { v: 'ok', t: R`$m \leq m_k \leq f(t_k) \leq M_k \leq M$, car $[x_{k-1}, x_k] \subseteq I$ et $t_k \in [x_{k-1}, x_k]$.`, fb: R`Sur une partie, l'infimum est plus grand et le supremum plus petit.` },
            { v: 'non', t: R`$m_k \leq m \leq f(t_k) \leq M \leq M_k$.`, fb: R`C'est l'inverse : l'infimum sur la partie $[x_{k-1}, x_k]$ est plus grand que l'infimum $m$ sur tout $I$.` },
            { v: 'non', t: R`$m_k = f(t_k) = M_k$.`, fb: R`Seulement si $f$ est constante sur le sous-intervalle.` },
          ],
          ecrit: R`Soit $\pP$ une partition marquée de points $x_0, \ldots, x_n$ et de marques $t_k \in [x_{k-1}, x_k]$. Comme $[x_{k-1}, x_k] \subseteq I$, les définitions des bornes donnent $m \leq m_k \leq f(t_k) \leq M_k \leq M$ pour chaque $k$.`,
        },
        {
          q: R`On multiplie par $x_k - x_{k-1} > 0$ et on somme sur $k$. Que vaut $\sum_{k=1}^n (x_k - x_{k-1})$ ? Tapez <code>a</code> et <code>b</code>.`,
          saisie: {
            invite: R`$\sum_{k=1}^n (x_k - x_{k-1}) =$`, vars: { a: ['a'], b: ['b'] },
            solution: 'b - a', faux: ['a - b', 'b', 'b + a'],
            tests: [
              T.egal(R`Votre expression égale la somme, pour des partitions tirées au hasard`, (Z) => {
                const a = Z.u(-5, 5), b = a + Z.u(0.1, 5), x = partition(Z, a, b, Z.i(1, 12));
                let s = 0;
                for (let k = 1; k < x.length; k++) s += x[k] - x[k - 1];
                return { a, b, _s: s };
              }, (c) => c._s, 200, 1e-9),
            ],
          },
          ecrit: R`Multiplions par $\Dx{k} > 0$ et sommons sur $k = 1, \ldots, n$. Comme $\sum_{k=1}^n \Dx{k} = x_n - x_0 = b - a$, on obtient $m (b - a) \leq \SDi{f}{\cP} \leq \SR{f}{\pP} \leq \SDs{f}{\cP} \leq M (b - a)$, ce qui démontre (a) et (b) d'un seul coup. $\square$`,
          indice: R`La somme est télescopique.`,
        },
      ],
    },

    {
      id: 'raffinement', section: '1.2', source: 'Notes', numero: 'Lemme 1.3', titre: R`Lemme sur les raffinements`,
      enonce: R`Soit $f : [a, b] \ra \bR$ bornée. Si $\cQ$ raffine $\cP$, alors $\SDi{f}{\cP} \leq \SDi{f}{\cQ} \leq \SDs{f}{\cQ} \leq \SDs{f}{\cP}$.`,
      cadre: {
        hyp: [R`$f : [a, b] \ra \bR$ est bornée`, R`$\cQ$ raffine $\cP$ : $\cP \subseteq \cQ$`],
        pieges: [
          { t: R`$\cQ = \cP \cup \{ z \}$ pour un seul point $z$`, fb: R`C'est le cas de base de la récurrence ; $\cQ$ peut contenir un nombre fini quelconque de points de plus.` },
          { t: R`$f$ est intégrable sur $[a, b]$`, fb: R`Seule la bornitude est supposée.` },
        ],
        but: R`$\SDi{f}{\cP} \leq \SDi{f}{\cQ} \leq \SDs{f}{\cQ} \leq \SDs{f}{\cP}$.`,
        autres: [
          { t: R`$\SDi{f}{\cQ} \leq \SDi{f}{\cP}$ et $\SDs{f}{\cP} \leq \SDs{f}{\cQ}$.`, fb: R`C'est l'inverse : en ajoutant des points, la somme inférieure ne peut qu'augmenter et la somme supérieure que diminuer.` },
          { t: R`$\SDi{f}{\cP} = \SDi{f}{\cQ}$.`, fb: R`L'égalité n'a pas lieu en général : raffiner améliore l'approximation.` },
        ],
        noteBut: R`On montre $\SDi{f}{\cP} \leq \SDi{f}{\cQ}$ par récurrence sur le nombre de points ajoutés ; $\SDs{f}{\cQ} \leq \SDs{f}{\cP}$ se démontre de la même façon (exercice), et l'inégalité du milieu est le Lemme 1.2 (b).`,
      },
      etapes: [
        {
          q: R`<i>Cas de base</i> : $\cQ = \cP \cup \{ z \}$, avec $x_{k-1} < z < x_k$. On pose $m_k' := \inf_{[x_{k-1}, z]} f$ et $m_k'' := \inf_{[z, x_k]} f$. Comment comparer $m_k$ à $m_k'$ et $m_k''$ ?`,
          options: [
            { v: 'ok', t: R`$m_k \leq m_k'$ et $m_k \leq m_k''$, d'où $m_k (x_k - x_{k-1}) = m_k (x_k - z) + m_k (z - x_{k-1}) \leq m_k'' (x_k - z) + m_k' (z - x_{k-1})$.`, fb: R`Les autres termes de la somme inférieure sont inchangés.` },
            { v: 'detour', t: R`$m_k = \min \{ m_k', m_k'' \}$.`, fb: R`C'est juste (l'infimum d'une réunion est le plus petit des deux infimums), et cela donne $m_k \leq m_k'$ et $m_k \leq m_k''$ ; les notes disent directement ces deux inégalités.` },
            { v: 'non', t: R`$m_k \geq m_k'$ et $m_k \geq m_k''$.`, fb: R`C'est l'inverse : l'infimum sur un intervalle plus petit est plus grand.` },
          ],
          ecrit: R`Supposons que $\cQ$ raffine $\cP$. <i>Cas de base.</i> Supposons que $\cQ = \cP \cup \{ z \}$ avec $z \neq x_i$ pour tout $i$ : il existe $k$ tel que $x_{k-1} < z < x_k$. Posons $m_k' := \inf \{ f(x) : x \in [x_{k-1}, z] \}$ et $m_k'' := \inf \{ f(x) : x \in [z, x_k] \}$. Comme $m_k \leq m_k'$ et $m_k \leq m_k''$, on a $m_k (x_k - x_{k-1}) = m_k (x_k - z) + m_k (z - x_{k-1}) \leq m_k'' (x_k - z) + m_k' (z - x_{k-1})$. Donc $\SDi{f}{\cP} \leq \SDi{f}{\cQ}$.`,
        },
        {
          q: R`<i>Hérédité</i> : supposons l'inégalité vraie lorsque $\cQ$ compte $m$ points de plus que $\cP$, et soit $\cQ$ qui en compte $m + 1$ de plus, $z_1, \ldots, z_{m+1}$. Comment conclure ?`,
          options: [
            { v: 'ok', t: R`On pose $\cP_m := \cP \cup \{ z_1, \ldots, z_m \}$, de sorte que $\cQ = \cP_m \cup \{ z_{m+1} \}$ : l'hypothèse de récurrence donne $\SDi{f}{\cP} \leq \SDi{f}{\cP_m}$, et le cas de base $\SDi{f}{\cP_m} \leq \SDi{f}{\cQ}$.`, fb: R`On ajoute les points un à la fois.` },
            { v: 'non', t: R`On pose $\cP_m := \cQ \cup \{ z_1, \ldots, z_m \}$.`, fb: R`On aurait $\cQ \cup \{ z_1, \ldots, z_m \} = \cQ$ : il faut partir de $\cP$ et lui ajouter les $m$ premiers points.` },
            { v: 'non', t: R`On applique $m + 1$ fois l'hypothèse de récurrence.`, fb: R`L'hypothèse de récurrence porte sur $m$ points ajoutés d'un coup ; il faut la combiner une fois avec le cas de base.` },
          ],
          ecrit: R`<i>Hérédité.</i> Supposons que $\SDi{f}{\cP} \leq \SDi{f}{\cQ}$ lorsque $\cQ$ compte $m$ points de plus que $\cP$, et soit $\cQ$ qui compte $m + 1$ points de plus, $z_1, \ldots, z_{m+1}$. On peut écrire $\cQ = \cP_m \cup \{ z_{m+1} \}$, où $\cP_m := \cP \cup \{ z_1, \ldots, z_m \}$. L'hypothèse de récurrence et le cas de base donnent $\SDi{f}{\cP} \leq \SDi{f}{\cP_m} \leq \SDi{f}{\cQ}$. Par récurrence, $\SDi{f}{\cP} \leq \SDi{f}{\cQ}$.`,
        },
        {
          q: R`Et les deux autres inégalités ?`,
          options: [
            { v: 'ok', t: R`$\SDs{f}{\cQ} \leq \SDs{f}{\cP}$ s'obtient de même, avec les supremums ; l'inégalité du milieu $\SDi{f}{\cQ} \leq \SDs{f}{\cQ}$ est le Lemme 1.2 (b).`, fb: R`La chaîne est complète.` },
            { v: 'non', t: R`Elles découlent de $\SDi{f}{\cP} \leq \SDi{f}{\cQ}$ en changeant $f$ en $-f$, sans rien d'autre.`, fb: R`C'est possible pour $\SDs{f}{\cQ} \leq \SDs{f}{\cP}$ (avec $\SDs{f}{\cP} = - \SDi{-f}{\cP}$, exercice T1), mais l'inégalité du milieu demande le Lemme 1.2.` },
          ],
          ecrit: R`L'inégalité $\SDs{f}{\cQ} \leq \SDs{f}{\cP}$ se démontre de la même façon, avec les supremums (exercice), et l'inégalité du milieu est le Lemme 1.2 (b). $\square$`,
        },
      ],
    },

    {
      id: 'deux-partitions', section: '1.2', source: 'Notes', numero: 'Lemme 1.4', titre: R`Sommes de Darboux de deux partitions quelconques`,
      enonce: R`Soit $f : [a, b] \ra \bR$ bornée. Si $\cP_1$ et $\cP_2$ sont deux partitions quelconques de $[a, b]$, alors $\SDi{f}{\cP_1} \leq \SDs{f}{\cP_2}$.`,
      cadre: {
        hyp: [R`$f : [a, b] \ra \bR$ est bornée`, R`$\cP_1$ et $\cP_2$ sont deux partitions de $[a, b]$`],
        pieges: [
          { t: R`$\cP_2$ raffine $\cP_1$`, fb: R`Les partitions sont quelconques : aucune ne raffine l'autre en général.` },
          { t: R`$f$ est intégrable sur $[a, b]$`, fb: R`Seule la bornitude est supposée.` },
        ],
        but: R`$\SDi{f}{\cP_1} \leq \SDs{f}{\cP_2}$.`,
        autres: [
          { t: R`$\SDi{f}{\cP_1} \leq \SDs{f}{\cP_1}$.`, fb: R`C'est le Lemme 1.2 ; ici, les deux partitions sont différentes.` },
          { t: R`$\SDi{f}{\cP_1} = \SDi{f}{\cP_2}$.`, fb: R`Ce n'est pas vrai en général, et ce n'est pas l'énoncé.` },
        ],
      },
      etapes: [
        {
          q: R`Quelle partition introduire pour comparer $\SDi{f}{\cP_1}$ et $\SDs{f}{\cP_2}$ ?`,
          options: [
            { v: 'ok', t: R`$\cQ := \cP_1 \cup \cP_2$, qui raffine $\cP_1$ et $\cP_2$ : par le Lemme 1.3, $\SDi{f}{\cP_1} \leq \SDi{f}{\cQ} \leq \SDs{f}{\cQ} \leq \SDs{f}{\cP_2}$.`, fb: R`Le raffinement commun fait le pont entre les deux partitions.` },
            { v: 'non', t: R`$\cQ := \cP_1 \cap \cP_2$.`, fb: R`L'intersection est contenue dans les deux partitions : elle ne les raffine pas, elle en est moins fine.` },
            { v: 'non', t: R`Aucune : on peut supposer $\cP_1 \subseteq \cP_2$.`, fb: R`Ce n'est pas le cas en général ; c'est pourquoi on passe par un raffinement commun.` },
          ],
          ecrit: R`Soient $\cP_1$ et $\cP_2$ deux partitions. Posons $\cQ := \cP_1 \cup \cP_2$. Comme $\cQ$ raffine $\cP_1$ et $\cP_2$, le Lemme 1.3 donne $\SDi{f}{\cP_1} \leq \SDi{f}{\cQ} \leq \SDs{f}{\cQ} \leq \SDs{f}{\cP_2}$. $\square$`,
        },
      ],
    },

    {
      id: 'dirichlet-non-integrable', section: '1.2', source: 'Exemple', apres: 'Lemme 1.4', titre: R`La fonction de Dirichlet n'est pas intégrable`,
      enonce: R`La fonction de Dirichlet $f : [0, 1] \ra \bR$, définie par $f(x) := 1$ si $x \in \bQ$ et $f(x) := 0$ si $x \notin \bQ$, n'est pas intégrable.`,
      cadre: {
        hyp: [R`$f(x) = 1$ si $x \in \bQ$, et $f(x) = 0$ sinon, pour $x \in [0, 1]$`],
        pieges: [
          { t: R`$f$ n'est pas bornée`, fb: R`Elle est bornée : $0 \leq f \leq 1$. C'est l'égalité $L(f) = U(f)$ qui va échouer.` },
          { t: R`$L(f) = U(f)$`, fb: R`C'est ce qu'on va réfuter.` },
        ],
        but: R`$L(f) \neq U(f)$ : $f$ n'est pas intégrable au sens de Darboux.`,
        autres: [
          { t: R`$f$ n'est pas continue en $0$.`, fb: R`C'est vrai (elle n'est continue nulle part), mais ce n'est pas ce qu'on démontre : une fonction discontinue peut être intégrable.` },
          { t: R`$\SDs{f}{\cP} - \SDi{f}{\cP} > 0$ pour une partition $\cP$.`, fb: R`Cela ne suffit pas : il faut que la différence ne puisse pas être rendue petite, pour <i>toutes</i> les partitions.` },
        ],
      },
      etapes: [
        {
          q: R`Soit $\cP$ une partition de $[0, 1]$. Que valent $m_k$ et $M_k$ sur $[x_{k-1}, x_k]$ ?`,
          options: [
            { v: 'ok', t: R`$m_k = 0$ et $M_k = 1$ : par densité, chaque sous-intervalle contient des rationnels et des irrationnels.`, fb: R`Et ce, quelle que soit la partition.` },
            { v: 'non', t: R`Cela dépend de la partition : pour une partition assez fine, $M_k - m_k$ devient petit.`, fb: R`Un sous-intervalle de longueur $> 0$, aussi petit soit-il, contient des rationnels et des irrationnels.` },
            { v: 'non', t: R`$m_k = M_k = \frac{1}{2}$, la moyenne des deux valeurs.`, fb: R`Les bornes $m_k$ et $M_k$ sont un infimum et un supremum, pas une moyenne.` },
          ],
          ecrit: R`Soit $\cP$ une partition de $[0, 1]$. Par densité des rationnels et des irrationnels, tout sous-intervalle $[x_{k-1}, x_k]$ contient des rationnels et des irrationnels. Donc $m_k = 0$ et $M_k = 1$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$\SDi{f}{\cP} = 0$ et $\SDs{f}{\cP} = 1$ pour toute partition ; donc $L(f) = 0 \neq 1 = U(f)$, et $f$ n'est pas intégrable.`, fb: R`La différence vaut $1$ pour toute partition : le critère ne peut pas être satisfait.` },
            { v: 'non', t: R`$\SDs{f}{\cP} - \SDi{f}{\cP} = 1$, donc $f$ n'est pas bornée.`, fb: R`$f$ est bornée ; c'est l'intégrabilité qui échoue.` },
          ],
          ecrit: R`Ainsi $\SDi{f}{\cP} = 0$ et $\SDs{f}{\cP} = 1$ pour <i>toute</i> partition. Par conséquent, $L(f) = 0 \neq 1 = U(f)$ et $f$ n'est pas intégrable. $\square$`,
        },
      ],
    },

    {
      id: 'critere-integrabilite', section: '1.2', source: 'Notes', numero: 'Théorème 1.5', titre: R`Critère d'intégrabilité de Riemann`,
      enonce: R`Une fonction bornée $f : [a, b] \ra \bR$ est intégrable si et seulement si, pour tout $\eps > 0$, il existe une partition $\cP_\eps$ de $[a, b]$ telle que $\SDs{f}{\cP_\eps} - \SDi{f}{\cP_\eps} < \eps$.`,
      cadres: [
        {
          sens: '⇒', avant: 0,
          hyp: [R`$f : [a, b] \ra \bR$ est bornée`, R`$f$ est intégrable : $L(f) = U(f)$`],
          pieges: [
            { t: R`pour tout $\eps > 0$, il existe $\cP_\eps$ telle que $\SDs{f}{\cP_\eps} - \SDi{f}{\cP_\eps} < \eps$`, fb: R`Dans le sens ($\Ra$), c'est ce qu'il faut démontrer.` },
            { t: R`$\SDs{f}{\cP} = \SDi{f}{\cP}$ pour une certaine partition $\cP$`, fb: R`C'est bien plus fort ($f$ serait constante, exercice T3) ; rien de tel n'est supposé.` },
          ],
          but: R`Pour tout $\eps > 0$, il existe une partition $\cP_\eps$ de $[a, b]$ telle que $\SDs{f}{\cP_\eps} - \SDi{f}{\cP_\eps} < \eps$.`,
          autres: [
            { t: R`Pour tout $\eps > 0$ et toute partition $\cP$, $\SDs{f}{\cP} - \SDi{f}{\cP} < \eps$.`, fb: R`C'est faux en général : la partition $\{ a, b \}$ donne $(M - m)(b - a)$. On demande l'existence d'<i>une</i> partition.` },
            { t: R`$L(f) = U(f)$.`, fb: R`Dans le sens ($\Ra$), c'est l'hypothèse.` },
          ],
        },
        {
          sens: '⇐', avant: 2,
          hyp: [R`$f : [a, b] \ra \bR$ est bornée`, R`pour tout $\eps > 0$, il existe une partition $\cP_\eps$ telle que $\SDs{f}{\cP_\eps} - \SDi{f}{\cP_\eps} < \eps$`],
          pieges: [
            { t: R`$f$ est intégrable`, fb: R`Dans le sens ($\Leftarrow$), c'est ce qu'il faut démontrer.` },
            { t: R`une même partition convient pour tous les $\eps > 0$`, fb: R`La partition $\cP_\eps$ dépend de $\eps$.` },
          ],
          but: R`$f$ est intégrable : $L(f) = U(f)$.`,
          autres: [
            { t: R`$\SDs{f}{\cP} = \SDi{f}{\cP}$ pour une certaine partition $\cP$.`, fb: R`C'est bien plus fort, et faux en général ($f(x) = x$ est intégrable, sans qu'aucune partition donne l'égalité).` },
            { t: R`$U(f) - L(f) < \eps$ pour un certain $\eps > 0$.`, fb: R`Il faut $U(f) - L(f) = 0$ ; être plus petit qu'un $\eps$ fixé ne suffit pas.` },
          ],
        },
      ],
      etapes: [
        {
          q: R`($\Ra$) Posons $A := L(f) = U(f)$ et soit $\eps > 0$. Que fournissent les définitions du supremum et de l'infimum ?`,
          options: [
            { v: 'ok', t: R`Une partition $\cP_1$ telle que $\SDi{f}{\cP_1} > A - \eps/2$, et une partition $\cP_2$ telle que $\SDs{f}{\cP_2} < A + \eps/2$.`, fb: R`$A - \eps/2$ ne majore pas les sommes inférieures, et $A + \eps/2$ ne minore pas les sommes supérieures.` },
            { v: 'non', t: R`Une partition $\cP$ telle que $\SDi{f}{\cP} = A$.`, fb: R`Le supremum n'est pas forcément atteint.` },
            { v: 'non', t: R`Une partition $\cP_1$ telle que $\SDi{f}{\cP_1} > A + \eps/2$.`, fb: R`Impossible : $A$ majore toutes les sommes inférieures.` },
          ],
          ecrit: R`($\Ra$) Supposons $f$ intégrable et posons $A := L(f) = U(f)$. Soit $\eps > 0$. Par définition du supremum, il existe une partition $\cP_1$ telle que $\SDi{f}{\cP_1} > A - \eps/2$ ; par définition de l'infimum, il existe $\cP_2$ telle que $\SDs{f}{\cP_2} < A + \eps/2$.`,
        },
        {
          q: R`Quelle partition $\cP_\eps$ prendre ?`,
          options: [
            { v: 'ok', t: R`$\cP_\eps := \cP_1 \cup \cP_2$ : par le Lemme 1.3, $A - \frac{\eps}{2} < \SDi{f}{\cP_1} \leq \SDi{f}{\cP_\eps} \leq \SDs{f}{\cP_\eps} \leq \SDs{f}{\cP_2} < A + \frac{\eps}{2}$.`, fb: R`D'où $\SDs{f}{\cP_\eps} - \SDi{f}{\cP_\eps} < \eps$.` },
            { v: 'non', t: R`$\cP_\eps := \cP_1$.`, fb: R`On ne contrôle pas $\SDs{f}{\cP_1}$ ; il faut une partition qui profite des deux.` },
            { v: 'non', t: R`$\cP_\eps := \cP_1 \cap \cP_2$.`, fb: R`L'intersection est moins fine que $\cP_1$ et $\cP_2$ : les inégalités iraient dans le mauvais sens.` },
          ],
          ecrit: R`Posons $\cP_\eps := \cP_1 \cup \cP_2$, qui raffine $\cP_1$ et $\cP_2$. Par le Lemme 1.3, $A - \frac{\eps}{2} < \SDi{f}{\cP_1} \leq \SDi{f}{\cP_\eps} \leq \SDs{f}{\cP_\eps} \leq \SDs{f}{\cP_2} < A + \frac{\eps}{2}$, d'où $\SDs{f}{\cP_\eps} - \SDi{f}{\cP_\eps} < \eps$.`,
        },
        {
          q: R`($\Leftarrow$) Pour toute partition $\cP$, on a $\SDi{f}{\cP} \leq L(f) \leq U(f) \leq \SDs{f}{\cP}$. Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$0 \leq U(f) - L(f) \leq \SDs{f}{\cP} - \SDi{f}{\cP}$ ; avec $\cP_\eps$, on a $0 \leq U(f) - L(f) < \eps$ pour tout $\eps > 0$, donc $U(f) - L(f) = 0$.`, fb: R`Un nombre $\geq 0$ plus petit que tout $\eps > 0$ est nul.` },
            { v: 'non', t: R`$U(f) - L(f) < \eps$, donc $U(f) < L(f)$.`, fb: R`On a toujours $L(f) \leq U(f)$ ; l'inégalité $U(f) - L(f) < \eps$ pour tout $\eps$ donne l'égalité.` },
            { v: 'non', t: R`Les sommes $\SDs{f}{\cP_\eps}$ et $\SDi{f}{\cP_\eps}$ convergent vers la même limite.`, fb: R`Il n'y a pas de suite ici, et on ne parle pas encore d'intégrale : on compare les nombres $L(f)$ et $U(f)$.` },
          ],
          ecrit: R`($\Leftarrow$) Pour toute partition $\cP$, la chaîne $\SDi{f}{\cP} \leq L(f) \leq U(f) \leq \SDs{f}{\cP}$ donne $0 \leq U(f) - L(f) \leq \SDs{f}{\cP} - \SDi{f}{\cP}$. Sous l'hypothèse, pour tout $\eps > 0$, on a donc $0 \leq U(f) - L(f) < \eps$. Le nombre $U(f) - L(f) \geq 0$ étant plus petit que tout $\eps > 0$, il est nul : $L(f) = U(f)$. $\square$`,
        },
      ],
    },

    {
      id: 'critere-suites', section: '1.2', source: 'Notes', numero: 'Corollaire 1.6', titre: R`Le critère avec une suite de partitions`,
      enonce: R`Soit $f : [a, b] \ra \bR$ bornée. S'il existe une suite $(\cP_n)$ de partitions de $[a, b]$ telle que $\SDs{f}{\cP_n} - \SDi{f}{\cP_n} \ra 0$ lorsque $n \ra \infty$, alors $f \in \Rab$ et $\int_a^b f = \lim_{n \ra \infty} \SDi{f}{\cP_n} = \lim_{n \ra \infty} \SDs{f}{\cP_n}$.`,
      cadre: {
        hyp: [R`$f : [a, b] \ra \bR$ est bornée`, R`il existe une suite $(\cP_n)$ de partitions telle que $\SDs{f}{\cP_n} - \SDi{f}{\cP_n} \ra 0$`],
        pieges: [
          { t: R`les $\cP_n$ sont les partitions uniformes`, fb: R`La suite de partitions est quelconque ; les partitions uniformes ne sont qu'un exemple.` },
          { t: R`la suite $\big( \SDi{f}{\cP_n} \big)$ converge`, fb: R`C'est une partie de la conclusion.` },
        ],
        but: R`$f \in \Rab$ et $\int_a^b f = \lim_{n \ra \infty} \SDi{f}{\cP_n} = \lim_{n \ra \infty} \SDs{f}{\cP_n}$.`,
        autres: [
          { t: R`$f \in \Rab$, sans plus.`, fb: R`Il faut aussi les deux limites, qui permettent de calculer l'intégrale.` },
          { t: R`$\SDs{f}{\cP_n} = \SDi{f}{\cP_n}$ pour $n$ assez grand.`, fb: R`La différence tend vers $0$, sans s'annuler en général.` },
        ],
      },
      etapes: [
        {
          q: R`Pourquoi $f \in \Rab$ ?`,
          options: [
            { v: 'ok', t: R`Pour $\eps > 0$, il existe $N$ tel que $\SDs{f}{\cP_N} - \SDi{f}{\cP_N} < \eps$ : le critère d'intégrabilité (Théorème 1.5) s'applique.`, fb: R`Une seule partition de la suite suffit pour chaque $\eps$.` },
            { v: 'non', t: R`Parce que les partitions $\cP_n$ deviennent de plus en plus fines.`, fb: R`Rien n'est supposé sur leur pas : c'est la différence des sommes qui sert.` },
          ],
          ecrit: R`Soit $\eps > 0$. Par hypothèse, il existe $N$ tel que $\SDs{f}{\cP_N} - \SDi{f}{\cP_N} < \eps$ : le critère d'intégrabilité s'applique et $f \in \Rab$.`,
        },
        {
          q: R`Pourquoi $\SDi{f}{\cP_n} \ra \int_a^b f$ ?`,
          options: [
            { v: 'ok', t: R`Comme $\SDi{f}{\cP_n} \leq \int_a^b f \leq \SDs{f}{\cP_n}$, on a $0 \leq \int_a^b f - \SDi{f}{\cP_n} \leq \SDs{f}{\cP_n} - \SDi{f}{\cP_n} \ra 0$.`, fb: R`Même raisonnement pour $\SDs{f}{\cP_n}$.` },
            { v: 'non', t: R`Parce que la suite $\big( \SDi{f}{\cP_n} \big)$ est croissante et majorée.`, fb: R`Elle n'est pas forcément croissante : les partitions $\cP_n$ ne sont pas supposées emboîtées.` },
          ],
          ecrit: R`Comme $\SDi{f}{\cP_n} \leq L(f) = \int_a^b f = U(f) \leq \SDs{f}{\cP_n}$ pour tout $n$, on a $0 \leq \int_a^b f - \SDi{f}{\cP_n} \leq \SDs{f}{\cP_n} - \SDi{f}{\cP_n} \ra 0$, c'est-à-dire $\SDi{f}{\cP_n} \ra \int_a^b f$. On procède de même pour $\SDs{f}{\cP_n}$. $\square$`,
        },
      ],
    },

    {
      id: 'integrale-de-x', section: '1.2', source: 'Exemple', apres: 'Corollaire 1.6', titre: R`$\int_0^1 x \, dx = \frac{1}{2}$ par les sommes de Darboux`,
      enonce: R`Montrer que la fonction $f(x) := x$ est intégrable sur $[0, 1]$ et que $\int_0^1 x \, dx = \frac{1}{2}$.`,
      cadre: {
        hyp: [R`$f(x) = x$ pour $x \in [0, 1]$`],
        pieges: [
          { t: R`la formule du cégep : $\int_0^1 x \, dx = \big[ \frac{x^2}{2} \big]_0^1$`, fb: R`On ne peut pas l'utiliser : le théorème fondamental n'est démontré qu'à la section 1.5. Ici, on revient aux sommes de Darboux.` },
          { t: R`$f \in \mathcal{R}[0, 1]$`, fb: R`C'est une partie de la conclusion.` },
        ],
        but: R`$f \in \mathcal{R}[0, 1]$ et $\int_0^1 x \, dx = \frac{1}{2}$.`,
        autres: [
          { t: R`$\int_0^1 x \, dx = \frac{1}{2}$, sans justifier l'intégrabilité.`, fb: R`L'intégrale n'a de sens que si $f$ est intégrable ; le Corollaire 1.6 donne les deux à la fois.` },
          { t: R`$\SDi{f}{\cP_n} = \SDs{f}{\cP_n} = \frac{1}{2}$.`, fb: R`Les sommes de Darboux diffèrent : seule leur limite commune vaut $\frac{1}{2}$.` },
        ],
      },
      etapes: [
        {
          q: R`Soit $\cP_n$ la partition uniforme de $[0, 1]$ en $n$ sous-intervalles $[\frac{k-1}{n}, \frac{k}{n}]$. Que valent $m_k$ et $M_k$ ?`,
          options: [
            { v: 'ok', t: R`$m_k = \frac{k-1}{n}$ et $M_k = \frac{k}{n}$, car $f$ est croissante : les bornes sont atteintes aux extrémités.`, fb: R`Pour une fonction croissante, c'est immédiat.` },
            { v: 'non', t: R`$m_k = M_k = \frac{k}{n}$.`, fb: R`Sur $[\frac{k-1}{n}, \frac{k}{n}]$, la fonction prend toutes les valeurs de $\frac{k-1}{n}$ à $\frac{k}{n}$.` },
          ],
          ecrit: R`Soit $\cP_n := \{ 0, \frac{1}{n}, \frac{2}{n}, \ldots, \frac{n}{n} \}$ la partition uniforme de $[0, 1]$. Comme $f$ est croissante, son infimum et son supremum sur $[\frac{k-1}{n}, \frac{k}{n}]$ sont atteints aux extrémités : $m_k = \frac{k-1}{n}$ et $M_k = \frac{k}{n}$.`,
        },
        {
          q: R`Calculez $\SDs{f}{\cP_n} = \sum_{k=1}^n \frac{k}{n} \cdot \frac{1}{n}$ (formule $1 + 2 + \cdots + p = \frac{p (p+1)}{2}$). Tapez <code>n</code> pour $n$.`,
          saisie: {
            invite: R`$\SDs{f}{\cP_n} =$`, vars: { n: ['n'] },
            solution: '(n+1)/(2n)', faux: ['1/2', '(n-1)/(2n)', '(n+1)/n'],
            tests: [
              T.egal(R`Votre expression égale $\sum_{k=1}^n \frac{k}{n^2}$`, (Z) => ({ n: Z.i(1, 200) }), (c) => {
                let s = 0;
                for (let k = 1; k <= c.n; k++) s += k / (c.n * c.n);
                return s;
              }, 100, 1e-9),
            ],
          },
          ecrit: R`Avec la formule $1 + 2 + \cdots + p = \frac{p(p+1)}{2}$, on obtient $\SDi{f}{\cP_n} = \sum_{k=1}^n \frac{k-1}{n} \cdot \frac{1}{n} = \frac{(n-1) n}{2 n^2} = \frac{1}{2} \big( 1 - \frac{1}{n} \big)$ et $\SDs{f}{\cP_n} = \sum_{k=1}^n \frac{k}{n} \cdot \frac{1}{n} = \frac{n (n+1)}{2 n^2} = \frac{1}{2} \big( 1 + \frac{1}{n} \big)$.`,
          indice: R`$\sum_{k=1}^n \frac{k}{n^2} = \frac{1}{n^2} \cdot \frac{n (n+1)}{2}$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$\SDs{f}{\cP_n} - \SDi{f}{\cP_n} = \frac{1}{n} \ra 0$ : par le Corollaire 1.6, $f \in \mathcal{R}[0, 1]$ et $\int_0^1 x \, dx = \lim \frac{1}{2} \big( 1 + \frac{1}{n} \big) = \frac{1}{2}$.`, fb: R`Le corollaire donne l'intégrabilité et la valeur d'un coup.` },
            { v: 'non', t: R`$\SDs{f}{\cP_n} \ra \frac{1}{2}$, donc $\int_0^1 x \, dx = \frac{1}{2}$.`, fb: R`Il faut d'abord savoir que $f$ est intégrable : c'est la différence des sommes, qui tend vers $0$, qui le donne.` },
          ],
          ecrit: R`Donc $\SDs{f}{\cP_n} - \SDi{f}{\cP_n} = \frac{1}{n} \ra 0$. Par le Corollaire 1.6, $f \in \mathcal{R}[0, 1]$ et $\int_0^1 x \, dx = \lim_{n \ra \infty} \frac{1}{2} \big( 1 + \frac{1}{n} \big) = \frac{1}{2}$. $\square$`,
        },
      ],
    },

    {
      id: 'riemann-somme-limite', section: '1.2', source: 'Notes', numero: 'Corollaire 1.8', titre: R`L'intégrale comme limite de sommes de Riemann`,
      enonce: R`Soit $f \in \Rab$. Si $(\pP_n)$ est une suite de partitions marquées de $[a, b]$ telle que $\pas{\pP_n} \ra 0$, alors $\SR{f}{\pP_n} \ra \int_a^b f$. En particulier, $\int_a^b f = \lim_{n \ra \infty} \frac{b - a}{n} \sum_{k=1}^n f \big( a + k \, \frac{b - a}{n} \big)$.`,
      cadre: {
        hyp: [R`$f \in \Rab$`, R`$(\pP_n)$ est une suite de partitions marquées de $[a, b]$ telle que $\pas{\pP_n} \ra 0$`],
        pieges: [
          { t: R`les $\pP_n$ sont uniformes`, fb: R`La suite est quelconque ; la formule finale traite le cas uniforme.` },
          { t: R`$f$ est continue`, fb: R`Seule l'intégrabilité est supposée.` },
        ],
        but: R`$\SR{f}{\pP_n} \ra \int_a^b f$ ; et la formule avec les partitions uniformes.`,
        autres: [
          { t: R`$\SDs{f}{\cP_n} - \SDi{f}{\cP_n} \ra 0$.`, fb: R`Ce n'est pas l'énoncé : il porte sur les sommes de Riemann.` },
          { t: R`$\SR{f}{\pP_n} = \int_a^b f$ pour $n$ assez grand.`, fb: R`Les sommes de Riemann tendent vers l'intégrale, sans l'égaler en général.` },
        ],
      },
      etapes: [
        {
          q: R`Quel résultat permet d'utiliser la définition de l'intégrale de Riemann (section 1.1) ?`,
          options: [
            { v: 'ok', t: R`Le Théorème 1.7 (équivalence) : $f \in \Rab$ est Riemann-intégrable, avec la même intégrale.`, fb: R`C'est ce qui relie Darboux et les sommes de Riemann.` },
            { v: 'non', t: R`Le critère d'intégrabilité (Théorème 1.5).`, fb: R`Le critère porte sur les sommes de Darboux ; ici, il faut contrôler des sommes de Riemann.` },
          ],
          ecrit: R`Par le Théorème 1.7 (équivalence), $f$ est Riemann-intégrable, d'intégrale $\int_a^b f$.`,
        },
        {
          q: R`Soit $\eps > 0$ et $\delta > 0$ donné par la définition de la section 1.1. Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Comme $\pas{\pP_n} \ra 0$, il existe $N$ tel que $\pas{\pP_n} < \delta$ pour $n \geq N$, donc $\big| \SR{f}{\pP_n} - \int_a^b f \big| < \eps$ pour $n \geq N$.`, fb: R`C'est la définition de la limite.` },
            { v: 'non', t: R`$\big| \SR{f}{\pP_n} - \int_a^b f \big| < \eps$ pour tout $n$.`, fb: R`Seulement pour les partitions de pas $< \delta$, donc pour $n$ assez grand.` },
          ],
          ecrit: R`Soit $\eps > 0$ et soit $\delta > 0$ donné par la définition. Par hypothèse, il existe $N$ tel que $\pas{\pP_n} < \delta$ pour $n \geq N$, donc $\big| \SR{f}{\pP_n} - \int_a^b f \big| < \eps$ pour $n \geq N$.`,
        },
        {
          q: R`Et la formule finale ?`,
          options: [
            { v: 'ok', t: R`On prend la partition uniforme, de pas $h := \frac{b - a}{n} \ra 0$, avec les marques $t_k := x_k = a + k h$.`, fb: R`La somme de Riemann est alors $\frac{b - a}{n} \sum_{k=1}^n f \big( a + k \frac{b - a}{n} \big)$.` },
            { v: 'non', t: R`On prend les marques au milieu des sous-intervalles.`, fb: R`Ce serait aussi une limite valable, mais la formule de l'énoncé utilise les extrémités droites $x_k$.` },
          ],
          ecrit: R`Pour la formule, prendre la partition uniforme $\cP_n$ avec les marques $t_k := x_k = a + k h$, où $h := (b - a)/n$. $\square$`,
        },
      ],
    },

    {
      id: 'darboux-moins-f', section: '1.2', source: 'Exercice T1', titre: R`Les sommes de Darboux de $-f$`,
      enonce: R`Soit $f$ bornée sur $[a, b]$. Montrer que $\SDs{-f}{\cP} = - \SDi{f}{\cP}$ et $\SDi{-f}{\cP} = - \SDs{f}{\cP}$ pour toute partition $\cP$. En déduire $U(-f) = -L(f)$, $L(-f) = -U(f)$, puis que $f \in \Rab$ si et seulement si $-f \in \Rab$, auquel cas $\int_a^b (-f) = - \int_a^b f$.`,
      cadre: {
        hyp: [R`$f$ est bornée sur $[a, b]$`],
        pieges: [
          { t: R`$f \in \Rab$`, fb: R`Ce n'est pas supposé : c'est l'un des deux côtés de l'équivalence à établir.` },
          { t: R`$f \geq 0$ sur $[a, b]$`, fb: R`Le signe de $f$ est quelconque.` },
        ],
        but: R`Les identités pour les sommes de Darboux de $-f$, puis $U(-f) = -L(f)$ et $L(-f) = -U(f)$, puis : $f \in \Rab$ si et seulement si $-f \in \Rab$, avec alors $\int_a^b (-f) = - \int_a^b f$.`,
        autres: [
          { t: R`$\SDs{-f}{\cP} = - \SDs{f}{\cP}$.`, fb: R`Le signe échange les rôles : le supremum de $-f$ vient de l'infimum de $f$.` },
          { t: R`$\int_a^b (-f) = - \int_a^b f$, sans plus.`, fb: R`Cette égalité n'a de sens que si les fonctions sont intégrables : il faut d'abord l'équivalence.` },
        ],
        noteHyp: R`On ne sépare pas les sens ($\Ra$) et ($\Leftarrow$) : l'équivalence découle d'une chaîne d'équivalences ($L(f) = U(f)$ si et seulement si $L(-f) = U(-f)$), qui établit les deux sens d'un coup. Aucun des deux côtés n'est donc supposé.`,
      },
      etapes: [
        {
          q: R`Sur $I_k := [x_{k-1}, x_k]$, que vaut $\sup_{I_k} (-f)$ ?`,
          options: [
            { v: 'ok', t: R`$-m_k$ : ce nombre majore $-f$ (car $f \geq m_k$), et aucun plus petit ne le fait (définition de l'infimum).`, fb: R`De même, $\inf_{I_k} (-f) = -M_k$.` },
            { v: 'non', t: R`$-M_k$.`, fb: R`C'est l'infimum de $-f$ : changer de signe échange supremum et infimum.` },
            { v: 'non', t: R`$M_k$.`, fb: R`Pour $f = 1$ constante, $\sup (-f) = -1 \neq 1$.` },
          ],
          ecrit: R`Soit $\cP = \{ x_0, \ldots, x_n \}$ et $I_k := [x_{k-1}, x_k]$. Pour $x \in I_k$, $f(x) \geq m_k$, donc $-f(x) \leq -m_k$ ; et, pour $\eps > 0$, il existe $x \in I_k$ tel que $f(x) < m_k + \eps$, c'est-à-dire $-f(x) > -m_k - \eps$. Donc $\sup_{I_k} (-f) = -m_k$ et, de même, $\inf_{I_k} (-f) = -M_k$. Par conséquent, $\SDs{-f}{\cP} = - \SDi{f}{\cP}$ et $\SDi{-f}{\cP} = - \SDs{f}{\cP}$.`,
        },
        {
          q: R`Que valent alors $U(-f)$ et $L(-f)$ ?`,
          options: [
            { v: 'ok', t: R`$U(-f) = \inf_\cP \big( - \SDi{f}{\cP} \big) = - \sup_\cP \SDi{f}{\cP} = -L(f)$ et, de même, $L(-f) = -U(f)$.`, fb: R`On utilise $\inf (-E) = - \sup E$ pour l'ensemble $E$ des sommes inférieures.` },
            { v: 'non', t: R`$U(-f) = -U(f)$ et $L(-f) = -L(f)$.`, fb: R`Le signe échange encore les rôles de $L$ et de $U$.` },
          ],
          ecrit: R`Comme $\inf (-E) = - \sup E$ pour tout ensemble $E$ non vide et borné, on obtient $U(-f) = \inf_\cP \SDs{-f}{\cP} = \inf_\cP \big( - \SDi{f}{\cP} \big) = - \sup_\cP \SDi{f}{\cP} = - L(f)$, et de même $L(-f) = - U(f)$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$f \in \Rab \iff L(f) = U(f) \iff -U(f) = -L(f) \iff L(-f) = U(-f) \iff -f \in \Rab$ ; et alors $\int_a^b (-f) = L(-f) = -U(f) = - \int_a^b f$.`, fb: R`Une chaîne d'équivalences : les deux sens d'un coup.` },
            { v: 'non', t: R`Par linéarité de l'intégrale, $-f = (-1) f$ est intégrable.`, fb: R`La linéarité (section 1.4) n'est pas encore démontrée ; et elle supposerait $f$ intégrable, alors qu'il faut aussi la réciproque.` },
          ],
          ecrit: R`Enfin, $f \in \Rab$ si et seulement si $L(f) = U(f)$, si et seulement si $-U(f) = -L(f)$, c'est-à-dire $L(-f) = U(-f)$, si et seulement si $-f \in \Rab$ (la fonction $-f$ est bornée en même temps que $f$). Dans ce cas, $\int_a^b (-f) = L(-f) = - U(f) = - \int_a^b f$. $\square$`,
        },
      ],
    },

    {
      id: 'nombre-unique', section: '1.2', source: 'Exercice T2', titre: R`L'intégrale, seul nombre entre les sommes de Darboux`,
      enonce: R`Soit $f$ bornée sur $[a, b]$. Montrer que $f \in \Rab$ si et seulement s'il existe un <i>unique</i> nombre $A$ tel que $\SDi{f}{\cP} \leq A \leq \SDs{f}{\cP}$ pour toute partition $\cP$, et qu'alors $A = \int_a^b f$.`,
      cadre: {
        hyp: [R`$f$ est bornée sur $[a, b]$`],
        pieges: [
          { t: R`$f \in \Rab$`, fb: R`Ce n'est pas supposé : c'est l'un des deux côtés de l'équivalence.` },
          { t: R`il existe un nombre $A$ tel que $\SDi{f}{\cP} \leq A \leq \SDs{f}{\cP}$ pour toute partition`, fb: R`Ce n'est pas une hypothèse ; et un tel nombre existe toujours (par exemple $L(f)$) : c'est l'<i>unicité</i> qui compte.` },
        ],
        but: R`$f \in \Rab$ si et seulement s'il existe un unique $A$ tel que $\SDi{f}{\cP} \leq A \leq \SDs{f}{\cP}$ pour toute $\cP$ ; et alors $A = \int_a^b f$.`,
        autres: [
          { t: R`Il existe un nombre $A$ tel que $\SDi{f}{\cP} \leq A \leq \SDs{f}{\cP}$ pour toute $\cP$.`, fb: R`C'est toujours vrai (prendre $A := L(f)$) ; l'énoncé porte sur l'unicité.` },
          { t: R`$A = \int_a^b f$ pour tout nombre $A$ compris entre les sommes de Darboux.`, fb: R`Sans l'intégrabilité, il peut y avoir plusieurs tels nombres (tout $[L(f), U(f)]$).` },
        ],
        noteHyp: R`On ne sépare pas les sens ($\Ra$) et ($\Leftarrow$) : l'ensemble des nombres $A$ convenables est l'intervalle $[L(f), U(f)]$, et il se réduit à un point si et seulement si $L(f) = U(f)$ ; les deux sens viennent d'un coup.`,
      },
      etapes: [
        {
          q: R`(Indication) Pour quels nombres $A$ a-t-on $\SDi{f}{\cP} \leq A \leq \SDs{f}{\cP}$ pour toute partition $\cP$ ?`,
          options: [
            { v: 'ok', t: R`Exactement ceux de $[L(f), U(f)]$ : $A$ majore toutes les sommes inférieures si et seulement si $A \geq L(f)$, et minore toutes les sommes supérieures si et seulement si $A \leq U(f)$.`, fb: R`C'est la définition du supremum et de l'infimum, et la chaîne $\SDi{f}{\cP} \leq L(f) \leq U(f) \leq \SDs{f}{\cP}$.` },
            { v: 'non', t: R`Seulement $A = L(f)$.`, fb: R`Tout nombre entre $L(f)$ et $U(f)$ convient aussi.` },
          ],
          ecrit: R`Soit $A \in \bR$. Si $\SDi{f}{\cP} \leq A \leq \SDs{f}{\cP}$ pour toute partition $\cP$, alors $A$ majore les sommes inférieures, donc $L(f) \leq A$, et minore les sommes supérieures, donc $A \leq U(f)$. Réciproquement, si $L(f) \leq A \leq U(f)$, alors $\SDi{f}{\cP} \leq L(f) \leq A \leq U(f) \leq \SDs{f}{\cP}$ pour toute $\cP$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`L'ensemble de ces nombres est $[L(f), U(f)]$, non vide ; il se réduit à un point si et seulement si $L(f) = U(f)$, c'est-à-dire $f \in \Rab$, et alors $A = L(f) = U(f) = \int_a^b f$.`, fb: R`Les deux sens viennent de la même description.` },
            { v: 'non', t: R`Le nombre $A$ existe toujours, donc $f$ est toujours intégrable.`, fb: R`L'existence ne suffit pas : c'est l'unicité qui équivaut à l'intégrabilité (fonction de Dirichlet : tout $A \in [0, 1]$ convient).` },
          ],
          ecrit: R`D'après l'indication, l'ensemble des nombres $A$ tels que $\SDi{f}{\cP} \leq A \leq \SDs{f}{\cP}$ pour toute partition $\cP$ est exactement l'intervalle $[L(f), U(f)]$. Cet intervalle est non vide, et il se réduit à un point si et seulement si $L(f) = U(f)$, c'est-à-dire si et seulement si $f \in \Rab$. Dans ce cas, l'unique nombre $A$ est $L(f) = U(f) = \int_a^b f$. $\square$`,
        },
      ],
    },

    {
      id: 'darboux-egales-constante', section: '1.2', source: 'Exercice T3', titre: R`Sommes de Darboux égales`,
      enonce: R`Soit $f$ bornée sur $[a, b]$ et $\cP$ une partition telle que $\SDi{f}{\cP} = \SDs{f}{\cP}$. Montrer que $f$ est constante sur $[a, b]$.`,
      cadre: {
        hyp: [R`$f$ est bornée sur $[a, b]$`, R`$\SDi{f}{\cP} = \SDs{f}{\cP}$ pour une certaine partition $\cP$`],
        pieges: [
          { t: R`$\SDi{f}{\cP} = \SDs{f}{\cP}$ pour toute partition $\cP$`, fb: R`L'égalité n'est supposée que pour une partition (elle en découlera pour toutes).` },
          { t: R`$f$ est continue`, fb: R`Rien de tel n'est supposé.` },
        ],
        but: R`$f$ est constante sur $[a, b]$.`,
        autres: [
          { t: R`$f$ est constante sur chaque sous-intervalle de $\cP$.`, fb: R`C'est une étape ; il faut aussi recoller les sous-intervalles.` },
          { t: R`$f \in \Rab$.`, fb: R`C'est vrai, mais bien plus faible.` },
        ],
      },
      etapes: [
        {
          q: R`L'hypothèse s'écrit $0 = \sum_{k=1}^n (M_k - m_k) (x_k - x_{k-1})$. Qu'en déduire ?`,
          options: [
            { v: 'ok', t: R`Chaque terme est $\geq 0$, donc nul : $M_k = m_k$, et $f$ est constante, égale à $m_k$, sur chaque $[x_{k-1}, x_k]$.`, fb: R`Une somme de termes positifs ou nuls n'est nulle que si chacun l'est.` },
            { v: 'non', t: R`$M_k = m_k$ pour un certain $k$.`, fb: R`C'est vrai pour <i>tous</i> les $k$ : chaque terme est positif ou nul.` },
          ],
          ecrit: R`L'hypothèse s'écrit $0 = \SDs{f}{\cP} - \SDi{f}{\cP} = \sum_{k=1}^n (M_k - m_k) \Dx{k}$. Chaque terme est $\geq 0$, donc nul, et $M_k = m_k$ pour tout $k$. Pour $x \in [x_{k-1}, x_k]$, on a alors $m_k \leq f(x) \leq M_k = m_k$ : $f$ est constante, égale à $m_k$, sur $[x_{k-1}, x_k]$.`,
        },
        {
          q: R`Pourquoi $f$ est-elle constante sur $[a, b]$ tout entier ?`,
          options: [
            { v: 'ok', t: R`Deux sous-intervalles consécutifs ont le point $x_k$ en commun : $m_k = f(x_k) = m_{k+1}$ ; de proche en proche, $m_1 = m_2 = \cdots = m_n$.`, fb: R`Les sous-intervalles sont fermés : c'est ce qui permet de recoller.` },
            { v: 'non', t: R`Parce que $f$ est continue.`, fb: R`La continuité n'est pas supposée ; ce sont les points communs $x_k$ qui recollent les morceaux.` },
          ],
          ecrit: R`Les sous-intervalles consécutifs $[x_{k-1}, x_k]$ et $[x_k, x_{k+1}]$ ont le point $x_k$ en commun, donc $m_k = f(x_k) = m_{k+1}$. De proche en proche, $m_1 = m_2 = \cdots = m_n$, et $f$ est constante sur $[a, b]$. $\square$`,
        },
      ],
    },

    {
      id: 'plus-constante', section: '1.2', source: 'Exercice T4', titre: R`Ajouter une constante`,
      enonce: R`Soit $f$ bornée sur $[a, b]$ et $c \in \bR$. Montrer que $f + c$ est intégrable si et seulement si $f$ l'est, et qu'alors $\int_a^b (f + c) = \int_a^b f + c (b - a)$.`,
      cadre: {
        hyp: [R`$f$ est bornée sur $[a, b]$ et $c \in \bR$`],
        pieges: [
          { t: R`$f \in \Rab$`, fb: R`Ce n'est pas supposé : c'est l'un des côtés de l'équivalence.` },
          { t: R`$c > 0$`, fb: R`La constante $c$ est quelconque.` },
        ],
        but: R`$f + c \in \Rab$ si et seulement si $f \in \Rab$ ; et alors $\int_a^b (f + c) = \int_a^b f + c (b - a)$.`,
        autres: [
          { t: R`$\int_a^b (f + c) = \int_a^b f + c$.`, fb: R`L'intégrale de la constante $c$ vaut $c (b - a)$, pas $c$.` },
          { t: R`Seulement : si $f \in \Rab$, alors $f + c \in \Rab$.`, fb: R`C'est un seul sens ; l'énoncé demande l'équivalence.` },
        ],
        noteHyp: R`On ne sépare pas les sens ($\Ra$) et ($\Leftarrow$) : on montre que $U(f + c) - L(f + c) = U(f) - L(f)$, de sorte que l'une est nulle si et seulement si l'autre l'est ; les deux sens viennent d'un coup.`,
      },
      etapes: [
        {
          q: R`Sur $[x_{k-1}, x_k]$, on a $\sup (f + c) = M_k + c$. Calculez $\SDs{f + c}{\cP}$. Tapez <code>U</code> pour $\SDs{f}{\cP}$, <code>c</code>, <code>a</code> et <code>b</code>.`,
          saisie: {
            invite: R`$\SDs{f + c}{\cP} =$`, vars: { U: ['U'], c: ['c'], a: ['a'], b: ['b'] }, noms: { U: R`\SDs{f}{\cP}` },
            solution: 'U + c (b - a)', faux: ['U + c', 'U', 'U + c b'],
            tests: [
              T.egal(R`Votre expression égale $\sum_k (M_k + c) (x_k - x_{k-1})$, pour des partitions et des $M_k$ tirés au hasard`, (Z) => {
                const a = Z.u(-5, 5), b = a + Z.u(0.1, 5), x = partition(Z, a, b, Z.i(1, 10)), c = Z.u(-10, 10);
                let U = 0, Uc = 0;
                for (let k = 1; k < x.length; k++) { const M = Z.u(-10, 10); U += M * (x[k] - x[k - 1]); Uc += (M + c) * (x[k] - x[k - 1]); }
                return { U, c, a, b, _s: Uc };
              }, (c) => c._s, 200, 1e-9),
            ],
          },
          ecrit: R`Soit $\cP = \{ x_0, \ldots, x_n \}$ une partition. Sur $[x_{k-1}, x_k]$, $M_k + c$ est le plus petit majorant de $f + c$, et $m_k + c$ son plus grand minorant. En sommant, avec $\sum_k \Dx{k} = b - a$, on obtient $\SDi{f + c}{\cP} = \SDi{f}{\cP} + c \, (b - a)$ et $\SDs{f + c}{\cP} = \SDs{f}{\cP} + c \, (b - a)$.`,
          indice: R`$\sum_k (M_k + c) (x_k - x_{k-1}) = \sum_k M_k (x_k - x_{k-1}) + c \sum_k (x_k - x_{k-1})$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$L(f + c) = L(f) + c (b - a)$ et $U(f + c) = U(f) + c (b - a)$ (décaler un ensemble décale son supremum et son infimum) ; donc $U(f + c) - L(f + c) = U(f) - L(f)$, et l'une est nulle si et seulement si l'autre l'est.`, fb: R`Alors $\int_a^b (f + c) = L(f + c) = \int_a^b f + c (b - a)$.` },
            { v: 'non', t: R`Par linéarité, $\int_a^b (f + c) = \int_a^b f + \int_a^b c$.`, fb: R`La linéarité n'est démontrée qu'à la section 1.4, et elle suppose $f$ intégrable : elle ne donnerait qu'un sens.` },
          ],
          ecrit: R`Ajouter la constante $c (b - a)$ à tous les éléments d'un ensemble décale son supremum et son infimum de cette constante : $L(f + c) = L(f) + c \, (b - a)$ et $U(f + c) = U(f) + c \, (b - a)$. Par conséquent, $U(f + c) - L(f + c) = U(f) - L(f)$ : $f + c$ est intégrable si et seulement si $f$ l'est. Dans ce cas, $\int_a^b (f + c) = L(f + c) = L(f) + c \, (b - a) = \int_a^b f + c \, (b - a)$. $\square$`,
        },
      ],
    },

    {
      id: 'lemme-marques', section: '1.2', source: 'Notes', numero: 'Lemme 1.9', titre: R`Lemme sur le choix des marques (supplément)`,
      enonce: R`Soient $f$ bornée, $\cP = \{ x_0, \ldots, x_n \}$ une partition de $[a, b]$ et $\eps > 0$. Il existe des marques $t_k \in [x_{k-1}, x_k]$ telles que, si $\pP$ désigne $\cP$ munie de ces marques, $\SR{f}{\pP} > \SDs{f}{\cP} - \eps$ ; et des marques $s_k \in [x_{k-1}, x_k]$ telles que, si $\pP'$ désigne $\cP$ munie des marques $s_k$, $\SR{f}{\pP'} < \SDi{f}{\cP} + \eps$.`,
      cadre: {
        hyp: [R`$f$ est bornée sur $[a, b]$`, R`$\cP = \{ x_0, \ldots, x_n \}$ est une partition de $[a, b]$ et $\eps > 0$`],
        pieges: [
          { t: R`$f$ atteint son supremum sur chaque sous-intervalle`, fb: R`Rien ne le garantit (pas de continuité) : c'est pourquoi on perd un $\eps$.` },
          { t: R`$f$ est intégrable`, fb: R`Seule la bornitude est supposée.` },
        ],
        but: R`Des marques $t_k$ avec $\SR{f}{\pP} > \SDs{f}{\cP} - \eps$, et des marques $s_k$ avec $\SR{f}{\pP'} < \SDi{f}{\cP} + \eps$.`,
        autres: [
          { t: R`Des marques $t_k$ telles que $\SR{f}{\pP} = \SDs{f}{\cP}$.`, fb: R`Ce n'est possible que si $f$ atteint chaque $M_k$, ce qui n'est pas supposé.` },
          { t: R`$\SDi{f}{\cP} \leq \SR{f}{\pP} \leq \SDs{f}{\cP}$ pour toutes les marques.`, fb: R`C'est le Lemme 1.2 ; ici, on veut des marques qui approchent les sommes de Darboux.` },
        ],
      },
      etapes: [
        {
          q: R`On choisira $t_k$ tel que $f(t_k) > M_k - \eta$. Quel $\eta > 0$ choisir pour que $\SR{f}{\pP} > \SDs{f}{\cP} - \eps$ ? Tapez-le en fonction de <code>eps</code>, <code>a</code> et <code>b</code>.`,
          saisie: {
            invite: R`$\eta =$`, vars: { eps: ['eps', 'epsilon'], a: ['a'], b: ['b'] }, noms: { eps: R`\eps` },
            solution: 'eps/(b - a)', faux: ['eps', 'eps/n', 'eps (b - a)'],
            tests: [
              T.vrai(R`$\eta > 0$ et $\eta \, (b - a) \leq \eps$, pour tous $\eps > 0$ et $a < b$`, (Z) => {
                const a = Z.u(-10, 10);
                return { eps: Z.u(0.001, 5), a, b: a + Z.parmi([Z.u(0.01, 1), Z.u(1, 30)]) };
              }, (v, c) => (v > 0 && v * (c.b - c.a) <= c.eps * (1 + 1e-12)) || (v <= 0 ? R`votre nombre n'est pas $> 0$.` : R`la somme des pertes $\eta \, (x_k - x_{k-1})$ vaut $\eta \, (b - a)$, qui dépasse alors $\eps$.`), 300),
            ],
          },
          ecrit: (l) => (l === R`\frac{\eps}{b - a}` ? '' : R`Tout $\eta$ tel que $0 < \eta \leq \frac{\eps}{b - a}$ convient, par exemple $\eta := ` + l + R`$. `) +
            R`Posons $\eta := \eps / (b - a)$. Par définition de la borne supérieure $M_k$, il existe $t_k \in [x_{k-1}, x_k]$ tel que $f(t_k) > M_k - \eta$.`,
          indice: R`En sommant, la perte totale est $\sum_k \eta \, (x_k - x_{k-1}) = \eta \, (b - a)$.`,
        },
        {
          q: R`Que donne la somme de Riemann avec ces marques ?`,
          options: [
            { v: 'ok', t: R`$\SR{f}{\pP} > \sum_{k=1}^n (M_k - \eta) (x_k - x_{k-1}) = \SDs{f}{\cP} - \eta \, (b - a) = \SDs{f}{\cP} - \eps$ ; de même avec les $m_k$ pour les $s_k$.`, fb: R`C'est la démonstration des notes.` },
            { v: 'non', t: R`$\SR{f}{\pP} = \SDs{f}{\cP}$.`, fb: R`On a seulement $f(t_k) > M_k - \eta$ : on perd au plus $\eta$ par sous-intervalle.` },
          ],
          ecrit: R`Avec ces marques, $\SR{f}{\pP} > \sum_{k=1}^n (M_k - \eta) \Dx{k} = \SDs{f}{\cP} - \eta \, (b - a) = \SDs{f}{\cP} - \eps$. On procède de même avec les bornes inférieures $m_k$ pour obtenir les $s_k$. $\square$`,
        },
      ],
    },

    {
      id: 'theoreme-darboux', section: '1.2', source: 'Notes', numero: 'Théorème 1.10', titre: R`Théorème de Darboux (supplément)`,
      enonce: R`Soit $f : [a, b] \ra \bR$ bornée. Pour tout $\eps > 0$, il existe $\delta > 0$ tel que, pour toute partition $\cP$ de $[a, b]$ de pas $\pas{\cP} < \delta$, $\SDs{f}{\cP} < U(f) + \eps$ et $\SDi{f}{\cP} > L(f) - \eps$.`,
      cadre: {
        hyp: [R`$f : [a, b] \ra \bR$ est bornée`],
        pieges: [
          { t: R`$f$ est intégrable`, fb: R`Seule la bornitude est supposée.` },
          { t: R`$f$ est continue`, fb: R`Rien de tel n'est supposé.` },
        ],
        but: R`Pour tout $\eps > 0$, il existe $\delta > 0$ tel que toute partition $\cP$ de pas $< \delta$ vérifie $\SDs{f}{\cP} < U(f) + \eps$ et $\SDi{f}{\cP} > L(f) - \eps$.`,
        autres: [
          { t: R`Pour tout $\eps > 0$, il existe une partition $\cP$ telle que $\SDs{f}{\cP} < U(f) + \eps$.`, fb: R`C'est la définition de $U(f)$ ; le théorème affirme bien plus : <i>toute</i> partition de pas assez petit convient, sans raffiner.` },
          { t: R`$U(f) = L(f)$.`, fb: R`Ce n'est pas l'énoncé, et c'est faux en général (Dirichlet).` },
        ],
      },
      etapes: [
        {
          q: R`Soient $K > 0$ tel que $|f| \leq K$, et $\eps > 0$. Par quoi commencer ?`,
          options: [
            { v: 'ok', t: R`Par une partition $\cP_\eps = \{ y_0, \ldots, y_m \}$ telle que $\SDs{f}{\cP_\eps} < U(f) + \eps / 2$ (définition de $U(f)$ comme infimum).`, fb: R`Il restera à comparer une partition de petit pas à $\cP_\eps$.` },
            { v: 'non', t: R`Par une partition $\cP_\eps$ telle que $\SDs{f}{\cP_\eps} = U(f)$.`, fb: R`L'infimum n'est pas forcément atteint.` },
          ],
          ecrit: R`Soit $K > 0$ tel que $|f(x)| \leq K$ pour tout $x \in [a, b]$, et soit $\eps > 0$. Par définition de $U(f)$, il existe une partition $\cP_\eps = \{ y_0, y_1, \ldots, y_m \}$ telle que $\SDs{f}{\cP_\eps} < U(f) + \eps/2$.`,
        },
        {
          q: R`Pour $\cP$ de pas $< \delta$ et $\cQ := \cP \cup \cP_\eps$, on montrera que $\SDs{f}{\cP} - \SDs{f}{\cQ} \leq (m - 1) \cdot 2 K \delta$. Quel $\delta$ choisir pour que ce soit $< \eps / 2$ ? Tapez-le en fonction de <code>eps</code>, <code>m</code> et <code>K</code>.`,
          saisie: {
            invite: R`$\delta =$`, vars: { eps: ['eps', 'epsilon'], m: ['m'], K: ['K'] }, noms: { eps: R`\eps` },
            solution: 'eps/(4 m K)', faux: ['eps/(2 m K)', 'eps/(4 K)', 'eps/m'],
            tests: [
              T.vrai(R`$\delta > 0$ et $(m - 1) \cdot 2 K \delta < \frac{\eps}{2}$, pour tous $\eps > 0$, $K > 0$ et $m \geq 1$`, (Z) => ({ eps: Z.u(0.001, 5), m: Z.i(1, 60), K: Z.u(0.1, 50) }),
                (v, c) => (v > 0 && (c.m - 1) * 2 * c.K * v < c.eps / 2) || (v <= 0 ? R`votre nombre n'est pas $> 0$.` : R`l'écart $(m - 1) \cdot 2 K \delta$ n'est pas $< \frac{\eps}{2}$.`), 300),
            ],
          },
          ecrit: (l) => (l === R`\frac{\eps}{4 \, m \, K}` ? '' : R`Tout $\delta > 0$ tel que $(m - 1) \cdot 2 K \delta < \frac{\eps}{2}$ convient, par exemple $\delta := ` + l + R`$. `) +
            R`Posons $\delta := \eps / (4 m K)$. Soit $\cP = \{ x_0, \ldots, x_n \}$ une partition de pas $< \delta$ et $\cQ := \cP \cup \cP_\eps$. Comme $\cQ$ raffine $\cP_\eps$, on a $\SDs{f}{\cQ} \leq \SDs{f}{\cP_\eps} < U(f) + \eps/2$. Il reste à comparer $\SDs{f}{\cP}$ et $\SDs{f}{\cQ}$.`,
          indice: R`Avec $\delta = \frac{\eps}{4 m K}$ : $(m - 1) \cdot 2 K \delta < 2 m K \delta = \frac{\eps}{2}$.`,
        },
        {
          q: R`Un sous-intervalle $[x_{k-1}, x_k]$ de $\cP$ qui contient des points $y_j$ dans son intérieur est découpé, dans $\cQ$, en morceaux de longueurs $\ell_1, \ldots, \ell_r$, de supremums $M_i'$. Comment majorer la différence de contribution ?`,
          options: [
            { v: 'ok', t: R`$M_k (x_k - x_{k-1}) - \sum_i M_i' \ell_i = \sum_i (M_k - M_i') \ell_i \leq 2K (x_k - x_{k-1}) < 2K \delta$ ; il y a au plus $m - 1$ tels sous-intervalles, d'où $\SDs{f}{\cP} - \SDs{f}{\cQ} \leq (m - 1) \cdot 2K\delta < \frac{\eps}{2}$.`, fb: R`Les autres sous-intervalles contribuent de la même façon aux deux sommes.` },
            { v: 'non', t: R`Chaque sous-intervalle de $\cP$ contribue de la même façon aux deux sommes.`, fb: R`Seulement ceux qui ne contiennent aucun $y_j$ dans leur intérieur ; les autres sont découpés.` },
          ],
          ecrit: R`Un sous-intervalle $[x_{k-1}, x_k]$ de $\cP$ qui ne contient aucun point $y_j$ dans son intérieur contribue de la même façon aux deux sommes. Un sous-intervalle qui en contient est découpé, dans $\cQ$, en morceaux $J_1, \ldots, J_r$ de longueurs $\ell_1 + \cdots + \ell_r = \Dx{k}$ ; si $M_i' := \sup_{J_i} f$, alors $-K \leq M_i' \leq M_k \leq K$, donc $M_k \Dx{k} - \sum_{i=1}^r M_i' \ell_i = \sum_{i=1}^r (M_k - M_i') \ell_i \leq 2K \Dx{k} < 2K\delta$. Il y a au plus $m - 1$ tels sous-intervalles, d'où $\SDs{f}{\cP} - \SDs{f}{\cQ} \leq (m - 1) \cdot 2K\delta < 2 m K \delta = \frac{\eps}{2}$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$\SDs{f}{\cP} < \SDs{f}{\cQ} + \frac{\eps}{2} < U(f) + \eps$ ; l'inégalité pour $\SDi{f}{\cP}$ se démontre de même, avec les infimums.`, fb: R`Le même $\delta$ convient pour les deux inégalités.` },
            { v: 'non', t: R`$\SDs{f}{\cP} \leq \SDs{f}{\cQ}$, par le lemme sur les raffinements.`, fb: R`C'est l'inverse : $\cQ$ raffine $\cP$, donc $\SDs{f}{\cQ} \leq \SDs{f}{\cP}$. Il fallait contrôler l'écart, ce qu'on vient de faire.` },
          ],
          ecrit: R`Ainsi $\SDs{f}{\cP} < \SDs{f}{\cQ} + \eps/2 < U(f) + \eps$. L'inégalité pour $\SDi{f}{\cP}$ se démontre de la même façon, en remplaçant les supremums par des infimums. $\square$`,
        },
      ],
    },

    {
      id: 'equivalence-riemann-darboux', section: '1.2', source: 'Notes', numero: 'Théorème 1.7', titre: R`Équivalence des définitions de Riemann et de Darboux (supplément)`,
      enonce: R`Soit $f : [a, b] \ra \bR$. Alors $f$ est Riemann-intégrable (définition de la section 1.1) si et seulement si $f$ est bornée et intégrable au sens de Darboux. Dans ce cas, les deux intégrales sont égales.`,
      // Les notes démontrent ce théorème en supplément, le sens (⇐) d'abord.
      cadres: [
        {
          sens: '⇐', avant: 0,
          hyp: [R`$f : [a, b] \ra \bR$`, R`$f$ est bornée et intégrable au sens de Darboux : $L(f) = U(f) =: A$`],
          pieges: [
            { t: R`$f$ est Riemann-intégrable`, fb: R`Dans le sens ($\Leftarrow$), c'est ce qu'il faut démontrer.` },
            { t: R`$f$ est continue`, fb: R`Rien de tel n'est supposé.` },
          ],
          but: R`$f$ est Riemann-intégrable, d'intégrale $A$ : pour tout $\eps > 0$, il existe $\delta > 0$ tel que $\big| \SR{f}{\pP} - A \big| < \eps$ dès que $\pas{\pP} < \delta$.`,
          autres: [
            { t: R`$f$ est bornée.`, fb: R`Dans le sens ($\Leftarrow$), c'est une hypothèse.` },
            { t: R`Il existe une partition $\cP$ telle que $\SDs{f}{\cP} - \SDi{f}{\cP} < \eps$.`, fb: R`C'est le critère d'intégrabilité, déjà vrai sous l'hypothèse ; le but porte sur toutes les partitions marquées de petit pas.` },
          ],
        },
        {
          sens: '⇒', avant: 1,
          hyp: [R`$f : [a, b] \ra \bR$`, R`$f$ est Riemann-intégrable, d'intégrale $A$`],
          pieges: [
            { t: R`$f$ est bornée`, fb: R`C'est vrai, mais c'est le Théorème 1.1 qu'il faudra invoquer : ce n'est pas une hypothèse de ce sens.` },
            { t: R`$L(f) = U(f)$`, fb: R`Dans le sens ($\Ra$), c'est ce qu'il faut démontrer.` },
          ],
          but: R`$f$ est bornée et intégrable au sens de Darboux, avec $L(f) = U(f) = A$.`,
          autres: [
            { t: R`$f$ est bornée, sans plus.`, fb: R`C'est une partie du but (Théorème 1.1) ; il faut aussi $L(f) = U(f) = A$.` },
            { t: R`$f$ est Riemann-intégrable.`, fb: R`Dans le sens ($\Ra$), c'est l'hypothèse.` },
          ],
        },
      ],
      etapes: [
        {
          q: R`($\Leftarrow$) Soit $\eps > 0$ et $\delta$ donné par le théorème de Darboux (Théorème 1.10). Pour une partition marquée $\pP$ de pas $< \delta$, de points $\cP$, comment encadrer $\SR{f}{\pP}$ ?`,
          options: [
            { v: 'ok', t: R`$A - \eps = L(f) - \eps < \SDi{f}{\cP} \leq \SR{f}{\pP} \leq \SDs{f}{\cP} < U(f) + \eps = A + \eps$, par le Lemme 1.2 et le Théorème 1.10.`, fb: R`Donc $\big| \SR{f}{\pP} - A \big| < \eps$ dès que $\pas{\pP} < \delta$.` },
            { v: 'non', t: R`$\SDi{f}{\cP} \leq \SR{f}{\pP} \leq \SDs{f}{\cP}$, et le critère d'intégrabilité conclut.`, fb: R`Le critère ne parle que d'<i>une</i> partition bien choisie ; il faut que <i>toutes</i> les partitions de petit pas conviennent : c'est le théorème de Darboux qui le donne.` },
          ],
          ecrit: R`($\Leftarrow$) Soit $f$ bornée avec $L(f) = U(f) =: A$. Soit $\eps > 0$ et soit $\delta > 0$ donné par le théorème de Darboux. Soit $\pP$ une partition marquée de pas $< \delta$, de points $\cP$. Par le Lemme 1.2 et le théorème de Darboux, $A - \eps = L(f) - \eps < \SDi{f}{\cP} \leq \SR{f}{\pP} \leq \SDs{f}{\cP} < U(f) + \eps = A + \eps$. Donc $\big| \SR{f}{\pP} - A \big| < \eps$ dès que $\pas{\pP} < \delta$ : $f$ est Riemann-intégrable, d'intégrale $A$.`,
        },
        {
          q: R`($\Ra$) $f$ est bornée (Théorème 1.1). Soient $\eps > 0$, $\delta$ donné par la définition, et $\cP$ une partition de pas $< \delta$. Que donne le Lemme 1.9 ?`,
          options: [
            { v: 'ok', t: R`Des marques telles que $\SR{f}{\pP} > \SDs{f}{\cP} - \eps$, d'où $\SDs{f}{\cP} < \SR{f}{\pP} + \eps < A + 2\eps$ ; et d'autres marques qui donnent $\SDi{f}{\cP} > A - 2\eps$.`, fb: R`Les sommes de Darboux de $\cP$ sont donc proches de $A$.` },
            { v: 'non', t: R`Des marques telles que $\SR{f}{\pP} = \SDs{f}{\cP}$.`, fb: R`Le lemme ne donne l'égalité qu'à $\eps$ près : $f$ n'atteint pas forcément ses supremums.` },
          ],
          ecrit: R`($\Ra$) Soit $f$ Riemann-intégrable, d'intégrale $A$. Par le Théorème 1.1, $f$ est bornée, donc $L(f)$ et $U(f)$ existent. Soit $\eps > 0$ et soit $\delta > 0$ tel que $\big| \SR{f}{\pP} - A \big| < \eps$ pour toute partition marquée de pas $< \delta$. Fixons une partition $\cP$ de pas $< \delta$. Par le Lemme 1.9, on peut choisir des marques telles que $\SR{f}{\pP} > \SDs{f}{\cP} - \eps$, et alors $\SDs{f}{\cP} < \SR{f}{\pP} + \eps < A + 2 \eps$. De même, d'autres marques donnent $\SDi{f}{\cP} > \SR{f}{\pP'} - \eps > A - 2 \eps$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$A - 2\eps < \SDi{f}{\cP} \leq L(f) \leq U(f) \leq \SDs{f}{\cP} < A + 2\eps$ : $0 \leq U(f) - L(f) < 4\eps$ et $|L(f) - A| < 2\eps$ pour tout $\eps > 0$, donc $L(f) = U(f) = A$.`, fb: R`Les deux sens sont démontrés, et les intégrales coïncident.` },
            { v: 'non', t: R`$\SDs{f}{\cP} - \SDi{f}{\cP} < 4\eps$, donc $L(f) = A$.`, fb: R`Cela donne l'intégrabilité (critère), mais l'égalité avec $A$ demande l'encadrement de $L(f)$ par $A \pm 2\eps$.` },
          ],
          ecrit: R`Par conséquent, $A - 2 \eps < \SDi{f}{\cP} \leq L(f) \leq U(f) \leq \SDs{f}{\cP} < A + 2 \eps$. Ainsi $0 \leq U(f) - L(f) < 4 \eps$ et $|L(f) - A| < 2 \eps$ pour tout $\eps > 0$. Donc $L(f) = U(f) = A$ : $f$ est intégrable au sens de Darboux, d'intégrale $A$. $\square$`,
        },
      ],
    },
  ];

  (G.NIVEAUX = G.NIVEAUX || []).push(...NIVEAUX);
})(typeof window !== 'undefined' ? window : globalThis);
