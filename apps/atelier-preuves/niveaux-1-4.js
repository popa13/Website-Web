/* Atelier des preuves — les niveaux de la section 1.4 (propriétés de l'intégrale) : les
   démonstrations des notes (diapo1-4.tex) et les exercices théoriques T1 à T9 (exo-sols1-4.tex ;
   T1 démontre les Lemmes 1.15 et 1.16, dont les notes laissent la preuve en exercice). Même format
   que niveaux.js. */
(function (G) {
  'use strict';
  const R = String.raw;
  const { T } = G.Atelier;

  const NIVEAUX = [
    {
      id: 'linearite-integrale', section: '1.4', source: 'Notes', numero: 'Théorème 1.17', titre: R`Linéarité de l'intégrale`,
      enonce: R`Soient $f, g \in \Rab$ et $c \in \bR$. Alors $f + g \in \Rab$, $c f \in \Rab$, et $\int_a^b (f + g) = \int_a^b f + \int_a^b g$ et $\int_a^b c f = c \int_a^b f$.`,
      cadre: {
        hyp: [R`$f, g \in \Rab$`, R`$c \in \bR$`],
        pieges: [
          { t: R`$f$ et $g$ sont continues`, fb: R`Seule l'intégrabilité est supposée.` },
          { t: R`$c \geq 0$`, fb: R`Le nombre $c$ est quelconque.` },
        ],
        but: R`$f + g \in \Rab$, $c f \in \Rab$, $\int_a^b (f + g) = \int_a^b f + \int_a^b g$ et $\int_a^b c f = c \int_a^b f$.`,
        autres: [
          { t: R`$\SDi{f + g}{\cP} = \SDi{f}{\cP} + \SDi{g}{\cP}$ pour toute partition $\cP$.`, fb: R`C'est faux en général (Lemme 1.16 : seulement $\geq$), et ce n'est pas le but.` },
          { t: R`$f g \in \Rab$.`, fb: R`C'est le théorème du produit (section 1.6), pas la linéarité.` },
        ],
        noteBut: R`Les notes démontrent la partie sur $f + g$ ; celle sur $c f$ est l'exercice T2.`,
      },
      etapes: [
        {
          q: R`Soit $\eps > 0$. Comment obtenir une partition $\cP$ telle que $\SDs{f + g}{\cP} - \SDi{f + g}{\cP} < \eps$ ?`,
          options: [
            { v: 'ok', t: R`On prend $\cP_1$, $\cP_2$ avec des écarts $< \frac{\eps}{2}$ pour $f$ et pour $g$, puis $\cP := \cP_1 \cup \cP_2$ ; par le Lemme 1.16, $\SDs{f + g}{\cP} - \SDi{f + g}{\cP} \leq \SDs{f}{\cP} + \SDs{g}{\cP} - \SDi{f}{\cP} - \SDi{g}{\cP} < \eps$.`, fb: R`Les deux inégalités restent vraies pour le raffinement commun.` },
            { v: 'non', t: R`On utilise $\SDs{f + g}{\cP} = \SDs{f}{\cP} + \SDs{g}{\cP}$.`, fb: R`Ce n'est qu'une inégalité ($\leq$), mais elle suffit.` },
            { v: 'non', t: R`On prend $\cP := \cP_1$, la partition fournie pour $f$.`, fb: R`Elle ne contrôle pas $g$ : il faut le raffinement commun.` },
          ],
          ecrit: R`On démontre que $f + g \in \Rab$ ; la démonstration pour $cf$ est l'exercice T2. Soit $\eps > 0$. Comme $f, g \in \Rab$, il existe $\cP_1$ et $\cP_2$ telles que $\SDs{f}{\cP_1} - \SDi{f}{\cP_1} < \eps / 2$ et $\SDs{g}{\cP_2} - \SDi{g}{\cP_2} < \eps / 2$. Ces inégalités restent vraies pour le raffinement commun $\cP := \cP_1 \cup \cP_2$. Par le Lemme 1.16, $\SDs{f + g}{\cP} - \SDi{f + g}{\cP} \leq \SDs{f}{\cP} + \SDs{g}{\cP} - \SDi{f}{\cP} - \SDi{g}{\cP} < \eps$, donc $f + g \in \Rab$ par le critère d'intégrabilité.`,
        },
        {
          q: R`Pour l'égalité, avec la même partition $\cP$, comment encadrer $\int_a^b (f + g) - \int_a^b f - \int_a^b g$ ?`,
          options: [
            { v: 'ok', t: R`Par $\SDi{h}{\cP} \leq \int_a^b h \leq \SDs{h}{\cP}$ (pour $h = f + g$, $f$, $g$) et le Lemme 1.16 : la différence est comprise entre $- \big[ (U - L)(f) + (U - L)(g) \big]$ et $(U - L)(f) + (U - L)(g)$, donc entre $-\eps$ et $\eps$.`, fb: R`Comme $\eps$ est arbitraire, la différence est nulle.` },
            { v: 'non', t: R`Par la linéarité des sommes de Darboux.`, fb: R`Les sommes de Darboux ne sont pas linéaires ; seules les inégalités du Lemme 1.16 sont disponibles.` },
          ],
          ecrit: R`Pour l'égalité, considérons la même partition $\cP$. Comme $\SDi{h}{\cP} \leq \int_a^b h \leq \SDs{h}{\cP}$ pour tout $h \in \Rab$, on obtient, en l'appliquant à $f + g$, $f$ et $g$, puis par le Lemme 1.16, $\big( \SDi{f}{\cP} - \SDs{f}{\cP} \big) + \big( \SDi{g}{\cP} - \SDs{g}{\cP} \big) \leq \int_a^b (f + g) - \int_a^b f - \int_a^b g \leq \big( \SDs{f}{\cP} - \SDi{f}{\cP} \big) + \big( \SDs{g}{\cP} - \SDi{g}{\cP} \big)$. Ainsi, $-\eps < \int_a^b (f + g) - \int_a^b f - \int_a^b g < \eps$. Comme $\eps$ était arbitraire, on obtient l'égalité voulue. $\square$`,
        },
      ],
    },

    {
      id: 'modification-fini', section: '1.4', source: 'Notes', numero: 'Corollaire 1.18', titre: R`Modification en un nombre fini de points`,
      enonce: R`Soient $g \in \Rab$ et $f : [a, b] \ra \bR$ telle que $f(x) = g(x)$ sauf pour un nombre fini de points de $[a, b]$. Alors $f \in \Rab$ et $\int_a^b f = \int_a^b g$.`,
      cadre: {
        hyp: [R`$g \in \Rab$`, R`$f(x) = g(x)$ sauf pour un nombre fini de points de $[a, b]$`],
        pieges: [
          { t: R`$f \in \Rab$`, fb: R`C'est la conclusion.` },
          { t: R`$f$ est continue`, fb: R`Rien de tel n'est supposé.` },
        ],
        but: R`$f \in \Rab$ et $\int_a^b f = \int_a^b g$.`,
        autres: [
          { t: R`$f = g$ sur $[a, b]$.`, fb: R`Elles peuvent différer en un nombre fini de points ; ce sont leurs intégrales qui coïncident.` },
          { t: R`$\int_a^b (f - g) = 0$, sans plus.`, fb: R`C'est une étape ; il faut aussi l'intégrabilité de $f$ et la conclusion.` },
        ],
      },
      etapes: [
        {
          q: R`Que dire de la fonction $f - g$ ?`,
          options: [
            { v: 'ok', t: R`Elle est nulle sauf en un nombre fini de points $c_1 < \cdots < c_m$ : c'est une fonction en escalier, nulle sur les intervalles ouverts, donc $f - g \in \Rab$ et $\int_a^b (f - g) = 0$ (Théorème 1.11).`, fb: R`Les valeurs aux points de la partition ne comptent pas.` },
            { v: 'non', t: R`Elle est nulle, donc d'intégrale nulle.`, fb: R`Elle n'est pas nulle aux points $c_j$ ; c'est le Théorème 1.11 qui montre que son intégrale est nulle.` },
          ],
          ecrit: R`Supposons que $g \in \Rab$. La fonction $f - g$ est nulle sauf en un nombre fini de points $c_1 < \cdots < c_m$. C'est une fonction en escalier (relativement à la partition formée de $a$, $b$ et des $c_j$) dont les valeurs sur les intervalles ouverts sont toutes nulles. Par le Théorème 1.11, $f - g \in \Rab$ et $\int_a^b (f - g) = 0$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Par linéarité, $f = g + (f - g) \in \Rab$ et $\int_a^b f = \int_a^b g + 0$.`, fb: R`On écrit $f$ comme une somme de deux fonctions intégrables.` },
            { v: 'non', t: R`Par le critère d'intégrabilité appliqué à $f$.`, fb: R`C'est possible (exercice T2 de la section 1.3), mais bien plus long ; la linéarité conclut immédiatement.` },
          ],
          ecrit: R`Par linéarité, $f = g + (f - g) \in \Rab$ et $\int_a^b f = \int_a^b g + 0$. $\square$`,
        },
      ],
    },

    {
      id: 'positivite-monotonie', section: '1.4', source: 'Notes', numero: 'Théorème 1.19', titre: R`Positivité et monotonie de l'intégrale`,
      enonce: R`Soient $f, g \in \Rab$. (a) Si $f(x) \geq 0$ pour tout $x \in [a, b]$, alors $\int_a^b f \geq 0$. (b) Si $f(x) \leq g(x)$ pour tout $x \in [a, b]$, alors $\int_a^b f \leq \int_a^b g$.`,
      cadre: {
        hyp: [R`$f, g \in \Rab$`, R`en (a) : $f \geq 0$ sur $[a, b]$`, R`en (b) : $f \leq g$ sur $[a, b]$`],
        pieges: [
          { t: R`$f$ est continue`, fb: R`Seule l'intégrabilité est supposée.` },
          { t: R`en (a) : $f > 0$ sur $[a, b]$`, fb: R`L'hypothèse est $f \geq 0$, au sens large.` },
        ],
        but: R`(a) $\int_a^b f \geq 0$ ; (b) $\int_a^b f \leq \int_a^b g$.`,
        autres: [
          { t: R`(a) $\int_a^b f > 0$ ; (b) $\int_a^b f < \int_a^b g$.`, fb: R`Les inégalités strictes sont fausses en général (fonction de Thomae : positive, d'intégrale nulle).` },
          { t: R`(a) $f = 0$ ; (b) $f = g$.`, fb: R`Rien de tel.` },
        ],
      },
      etapes: [
        {
          q: R`(a) Si $f \geq 0$, pourquoi $\int_a^b f \geq 0$ ?`,
          options: [
            { v: 'ok', t: R`Pour toute partition, tous les $m_k$ sont $\geq 0$, donc $\SDi{f}{\cP} \geq 0$, et $\int_a^b f = L(f) = \sup_\cP \SDi{f}{\cP} \geq 0$.`, fb: R`Une seule somme inférieure positive suffit.` },
            { v: 'non', t: R`Par le théorème fondamental du calcul.`, fb: R`Il n'est démontré qu'à la section 1.5, et $f$ n'a pas forcément de primitive.` },
          ],
          ecrit: R`Soient $f, g \in \Rab$. (a) Pour toute partition $\cP$, tous les $m_k$ sont $\geq 0$. Ainsi $\SDi{f}{\cP} \geq 0$. En particulier, $\int_a^b f = L(f) = \sup_\cP \SDi{f}{\cP} \geq 0$.`,
        },
        {
          q: R`(b) Comment déduire (b) de (a) ?`,
          options: [
            { v: 'ok', t: R`Par linéarité, $g - f \in \Rab$ et $g - f \geq 0$ ; par (a), $\int_a^b g - \int_a^b f = \int_a^b (g - f) \geq 0$.`, fb: R`La linéarité ramène (b) à (a).` },
            { v: 'detour', t: R`$\SDi{f}{\cP} \leq \SDi{g}{\cP}$ pour toute partition, donc $\int_a^b f \leq \int_a^b g$.`, fb: R`C'est juste (et donne une autre preuve) ; les notes passent par (a) et la linéarité.` },
          ],
          ecrit: R`(b) Par linéarité, $g - f \in \Rab$, et $g - f \geq 0$. Par (a), $\int_a^b g - \int_a^b f = \int_a^b (g - f) \geq 0$. D'où $\int_a^b f \leq \int_a^b g$. $\square$`,
        },
      ],
    },

    {
      id: 'continue-positive-nulle', section: '1.4', source: 'Notes', numero: 'Théorème 1.20', titre: R`Fonction continue positive d'intégrale nulle`,
      enonce: R`Soit $f : [a, b] \ra \bR$ continue, avec $f(x) \geq 0$ pour tout $x \in [a, b]$. Si $\int_a^b f = 0$, alors $f(x) = 0$ pour tout $x \in [a, b]$.`,
      cadre: {
        hyp: [R`$f : [a, b] \ra \bR$ est continue`, R`$f(x) \geq 0$ pour tout $x \in [a, b]$`, R`$\int_a^b f = 0$`],
        pieges: [
          { t: R`$f(x) = 0$ pour tout $x$`, fb: R`C'est la conclusion.` },
          { t: R`$f$ est seulement intégrable`, fb: R`L'énoncé suppose $f$ continue ; sans continuité, il est faux (fonction de Thomae).` },
        ],
        but: R`$f(x) = 0$ pour tout $x \in [a, b]$.`,
        autres: [
          { t: R`$f(x) = 0$ sauf en un nombre fini de points.`, fb: R`La continuité donne bien plus : $f$ est nulle partout.` },
          { t: R`$\int_a^b |f| = 0$.`, fb: R`C'est immédiat ici ($|f| = f$), mais ce n'est pas le but.` },
        ],
      },
      etapes: [
        {
          q: R`Par contradiction, supposons $f(c) > 0$ pour un $c \in [a, b]$. Que donne la continuité en $c$ ?`,
          options: [
            { v: 'ok', t: R`Un $\delta > 0$ tel que $f(x) > \frac{f(c)}{2}$ sur $J := [c - \delta, c + \delta] \cap [a, b]$, un intervalle de longueur $\ell > 0$.`, fb: R`Quitte à diminuer $\delta$, on peut prendre l'intervalle fermé.` },
            { v: 'non', t: R`$f(x) > 0$ pour tout $x \in [a, b]$.`, fb: R`La continuité en $c$ ne parle que d'un voisinage de $c$.` },
          ],
          ecrit: R`Supposons que $f$ soit continue sur $[a, b]$ et que $f(x) \geq 0$ pour tout $x$. On procède par contradiction : supposons qu'il existe $c \in [a, b]$ tel que $f(c) > 0$. Par continuité de $f$ en $c$, il existe $\delta > 0$ tel que $f(x) > f(c)/2$ pour tout $x \in J := [c - \delta, c + \delta] \cap [a, b]$. Notons $\ell > 0$ la longueur de $J$.`,
        },
        {
          q: R`Comment minorer $\int_a^b f$ ?`,
          options: [
            { v: 'ok', t: R`Avec la fonction en escalier $\varphi$ valant $\frac{f(c)}{2}$ sur $J$ et $0$ ailleurs : $0 \leq \varphi \leq f$, donc $\int_a^b f \geq \int_a^b \varphi = \frac{f(c)}{2} \, \ell > 0$, ce qui contredit $\int_a^b f = 0$.`, fb: R`La monotonie de l'intégrale fait le travail.` },
            { v: 'non', t: R`$\int_a^b f \geq f(c) \, (b - a)$.`, fb: R`$f$ n'est pas minorée par $f(c)$ sur tout $[a, b]$ ; seulement par $\frac{f(c)}{2}$ près de $c$.` },
          ],
          ecrit: R`Soit $\varphi$ la fonction en escalier valant $f(c)/2$ sur $J$ et $0$ ailleurs. Alors $0 \leq \varphi \leq f$, donc, par monotonie, $\int_a^b f \geq \int_a^b \varphi = \frac{f(c)}{2} \, \ell > 0$. Ceci contredit l'hypothèse $\int_a^b f = 0$. $\square$`,
        },
      ],
    },

    {
      id: 'additivite', section: '1.4', source: 'Notes', numero: 'Théorème 1.21', titre: R`Additivité de l'intégrale`,
      enonce: R`Soient $f : [a, b] \ra \bR$ bornée et $c \in (a, b)$. Alors $f \in \Rab$ si et seulement si $f \in \mathcal{R}[a, c]$ et $f \in \mathcal{R}[c, b]$. Dans ce cas, $\int_a^b f = \int_a^c f + \int_c^b f$.`,
      cadres: [
        {
          avant: 0,
          hyp: [R`$f : [a, b] \ra \bR$ est bornée`, R`$c \in (a, b)$`],
          pieges: [
            { t: R`$f \in \Rab$`, fb: R`C'est l'un des côtés de l'équivalence : on ne le suppose pas au départ.` },
            { t: R`$f$ est continue en $c$`, fb: R`Rien de tel n'est supposé.` },
          ],
          but: R`$f \in \Rab$ si et seulement si $f \in \mathcal{R}[a, c]$ et $f \in \mathcal{R}[c, b]$ ; et alors $\int_a^b f = \int_a^c f + \int_c^b f$.`,
          autres: [
            { t: R`Seulement l'égalité $\int_a^b f = \int_a^c f + \int_c^b f$.`, fb: R`L'égalité n'a de sens qu'une fois les intégrales définies : il faut d'abord l'équivalence.` },
            { t: R`Si $f \in \Rab$, alors $f \in \mathcal{R}[a, c]$ et $f \in \mathcal{R}[c, b]$.`, fb: R`C'est un seul sens ; l'énoncé est une équivalence.` },
          ],
          noteBut: R`Un préliminaire sur les partitions qui contiennent $c$ sert aux deux sens ; viennent ensuite le sens ($\Ra$), le sens ($\Leftarrow$) et l'égalité.`,
        },
        {
          sens: '⇒', avant: 1,
          hyp: [R`$f : [a, b] \ra \bR$ est bornée et $c \in (a, b)$`, R`$f \in \Rab$`],
          pieges: [
            { t: R`$f \in \mathcal{R}[a, c]$ et $f \in \mathcal{R}[c, b]$`, fb: R`Dans le sens ($\Ra$), c'est ce qu'il faut démontrer.` },
            { t: R`$f$ est continue sur $[a, b]$`, fb: R`Rien de tel n'est supposé.` },
          ],
          but: R`$f \in \mathcal{R}[a, c]$ et $f \in \mathcal{R}[c, b]$.`,
          autres: [
            { t: R`$f \in \Rab$.`, fb: R`Dans le sens ($\Ra$), c'est l'hypothèse.` },
            { t: R`$f \in \mathcal{R}[a, c]$ seulement.`, fb: R`Il faut les deux restrictions.` },
          ],
        },
        {
          sens: '⇐', avant: 2,
          hyp: [R`$f : [a, b] \ra \bR$ est bornée et $c \in (a, b)$`, R`$f \in \mathcal{R}[a, c]$ et $f \in \mathcal{R}[c, b]$`],
          pieges: [
            { t: R`$f \in \Rab$`, fb: R`Dans le sens ($\Leftarrow$), c'est ce qu'il faut démontrer.` },
            { t: R`$\int_a^c f = \int_c^b f$`, fb: R`Rien de tel : les deux intégrales sont quelconques.` },
          ],
          but: R`$f \in \Rab$, et $\int_a^b f = \int_a^c f + \int_c^b f$.`,
          autres: [
            { t: R`$f \in \mathcal{R}[a, c]$ et $f \in \mathcal{R}[c, b]$.`, fb: R`Dans le sens ($\Leftarrow$), c'est l'hypothèse.` },
            { t: R`$\int_a^b f = \int_a^c f \cdot \int_c^b f$.`, fb: R`Les intégrales s'additionnent, elles ne se multiplient pas.` },
          ],
          noteBut: R`L'égalité, démontrée à la fin, vaut dès que les trois intégrales existent ; elle vaut donc aussi dans le sens ($\Ra$).`,
        },
      ],
      etapes: [
        {
          q: R`<i>Préliminaire.</i> Soient $\cP$ une partition de $[a, b]$ contenant $c$, et $\cP_1$, $\cP_2$ ses points dans $[a, c]$ et dans $[c, b]$. Que dire des sommes de Darboux ?`,
          options: [
            { v: 'ok', t: R`$\SDs{f}{\cP} = \SDs{f}{\cP_1} + \SDs{f}{\cP_2}$ et $\SDi{f}{\cP} = \SDi{f}{\cP_1} + \SDi{f}{\cP_2}$ ; et inversement, la réunion d'une partition de $[a, c]$ et d'une de $[c, b]$ est une partition de $[a, b]$ contenant $c$.`, fb: R`On sépare les sommes en deux.` },
            { v: 'non', t: R`Ces égalités valent pour toute partition $\cP$ de $[a, b]$.`, fb: R`Si $c$ n'est pas un point de $\cP$, le sous-intervalle qui contient $c$ n'est pas coupé en deux.` },
          ],
          ecrit: R`Soit $f : [a, b] \ra \bR$ bornée et $c \in (a, b)$. <i>Préliminaire.</i> Soit $\cP$ une partition de $[a, b]$ contenant $c$. Les points de $\cP$ situés dans $[a, c]$ forment une partition $\cP_1$ de $[a, c]$, et ceux situés dans $[c, b]$ une partition $\cP_2$ de $[c, b]$. En séparant les sommes en deux, $\SDs{f}{\cP} = \SDs{f}{\cP_1} + \SDs{f}{\cP_2}$ et $\SDi{f}{\cP} = \SDi{f}{\cP_1} + \SDi{f}{\cP_2}$. Inversement, si $\cP_1$ et $\cP_2$ sont des partitions de $[a, c]$ et de $[c, b]$, leur réunion est une partition de $[a, b]$ contenant $c$, et les mêmes relations valent.`,
        },
        {
          q: R`($\Ra$) Soit $\eps > 0$. Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Par le critère et le Lemme 1.3, il existe une partition $\cP$ contenant $c$ telle que $\SDs{f}{\cP} - \SDi{f}{\cP} < \eps$ ; chaque écart $\SDs{f}{\cP_i} - \SDi{f}{\cP_i} \geq 0$ est au plus celui de $\cP$, donc $< \eps$ : critère sur $[a, c]$ et sur $[c, b]$.`, fb: R`Quitte à ajouter $c$, la partition se coupe en deux.` },
            { v: 'non', t: R`On prend une partition $\cP$ quelconque, et on la coupe en $c$.`, fb: R`Si $c \notin \cP$, il faut d'abord l'ajouter (ce qui ne fait que diminuer l'écart, Lemme 1.3).` },
          ],
          ecrit: R`($\Ra$) Supposons que $f \in \Rab$. Soit $\eps > 0$. Par le critère d'intégrabilité et le lemme sur les raffinements, il existe une partition $\cP$ de $[a, b]$ contenant $c$ telle que $\SDs{f}{\cP} - \SDi{f}{\cP} < \eps$. Comme chacune des différences $\SDs{f}{\cP_i} - \SDi{f}{\cP_i}$ est $\geq 0$, le préliminaire donne $\SDs{f}{\cP_i} - \SDi{f}{\cP_i} \leq \SDs{f}{\cP} - \SDi{f}{\cP} < \eps$ pour $i = 1, 2$. Le critère d'intégrabilité donne $f \in \mathcal{R}[a, c]$ et $f \in \mathcal{R}[c, b]$.`,
        },
        {
          q: R`($\Leftarrow$) Soit $\eps > 0$, et $\cP_1$, $\cP_2$ des partitions de $[a, c]$ et de $[c, b]$ avec des écarts $< \frac{\eps}{2}$. Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Pour $\cP := \cP_1 \cup \cP_2$, le préliminaire donne $\SDs{f}{\cP} - \SDi{f}{\cP} = \big[ \SDs{f}{\cP_1} - \SDi{f}{\cP_1} \big] + \big[ \SDs{f}{\cP_2} - \SDi{f}{\cP_2} \big] < \eps$.`, fb: R`Le critère d'intégrabilité donne $f \in \Rab$.` },
            { v: 'non', t: R`$\SDs{f}{\cP} - \SDi{f}{\cP} \leq \max$ des deux écarts.`, fb: R`Les écarts s'additionnent : d'où le partage de $\eps$ en deux.` },
          ],
          ecrit: R`($\Leftarrow$) Supposons que $f \in \mathcal{R}[a, c]$ et $f \in \mathcal{R}[c, b]$. Soit $\eps > 0$ et soient $\cP_1$, $\cP_2$ des partitions de $[a, c]$ et de $[c, b]$ telles que $\SDs{f}{\cP_i} - \SDi{f}{\cP_i} < \eps / 2$ pour $i = 1, 2$. Pour $\cP := \cP_1 \cup \cP_2$, le préliminaire donne $\SDs{f}{\cP} - \SDi{f}{\cP} = \big[ \SDs{f}{\cP_1} - \SDi{f}{\cP_1} \big] + \big[ \SDs{f}{\cP_2} - \SDi{f}{\cP_2} \big] < \eps$, donc $f \in \Rab$ par le critère d'intégrabilité.`,
        },
        {
          q: R`Il reste l'égalité. Soit $\cP$ une partition de $[a, b]$ contenant $c$. Comment situer $A := \int_a^c f + \int_c^b f$ ?`,
          options: [
            { v: 'ok', t: R`$\SDi{f}{\cP} = \SDi{f}{\cP_1} + \SDi{f}{\cP_2} \leq A \leq \SDs{f}{\cP_1} + \SDs{f}{\cP_2} = \SDs{f}{\cP}$ ; si $c \notin \cP$, on l'ajoute (Lemme 1.3). Donc $L(f) \leq A \leq U(f)$, et $A = \int_a^b f$.`, fb: R`Le nombre $A$ est coincé entre toutes les sommes inférieures et supérieures.` },
            { v: 'non', t: R`Par linéarité de l'intégrale.`, fb: R`La linéarité porte sur des fonctions sur un même intervalle ; ici, ce sont des intervalles différents.` },
          ],
          ecrit: R`Il reste à montrer l'égalité. Soit $\cP$ une partition de $[a, b]$ contenant $c$, et $\cP_1$, $\cP_2$ comme dans le préliminaire. Comme $\SDi{f}{\cP_1} \leq \int_a^c f \leq \SDs{f}{\cP_1}$ et $\SDi{f}{\cP_2} \leq \int_c^b f \leq \SDs{f}{\cP_2}$, on a $\SDi{f}{\cP} \leq \int_a^c f + \int_c^b f \leq \SDs{f}{\cP}$. Si $\cP$ ne contient pas $c$, on applique ceci à $\cP \cup \{ c \}$ et le lemme sur les raffinements donne la même inégalité. En passant au supremum et à l'infimum, $A := \int_a^c f + \int_c^b f$ satisfait $L(f) \leq A \leq U(f)$. Comme $L(f) = U(f) = \int_a^b f$, on a $A = \int_a^b f$. $\square$`,
        },
      ],
    },

    {
      id: 'restriction', section: '1.4', source: 'Notes', numero: 'Corollaire 1.22', titre: R`Restriction à un sous-intervalle`,
      enonce: R`Si $f \in \Rab$ et $[\alpha, \beta] \subseteq [a, b]$ avec $\alpha < \beta$, alors $f \in \mathcal{R}[\alpha, \beta]$.`,
      cadre: {
        hyp: [R`$f \in \Rab$`, R`$[\alpha, \beta] \subseteq [a, b]$ avec $\alpha < \beta$`],
        pieges: [
          { t: R`$a < \alpha < \beta < b$`, fb: R`Ce n'est qu'un cas : $\alpha$ peut valoir $a$, et $\beta$ peut valoir $b$.` },
          { t: R`$f$ est continue sur $[\alpha, \beta]$`, fb: R`Rien de tel n'est supposé.` },
        ],
        but: R`$f \in \mathcal{R}[\alpha, \beta]$.`,
        autres: [
          { t: R`$\int_\alpha^\beta f \leq \int_a^b f$.`, fb: R`Ce n'est pas l'énoncé, et c'est faux si $f$ prend des valeurs négatives.` },
          { t: R`$f \in \mathcal{R}[a, \alpha]$.`, fb: R`C'est une étape possible, pas le but.` },
        ],
      },
      etapes: [
        {
          q: R`Dans le cas $a < \alpha < \beta < b$, comment appliquer deux fois le Théorème 1.21 ?`,
          options: [
            { v: 'ok', t: R`Au point $\alpha$ : $f \in \mathcal{R}[a, \alpha]$ et $f \in \mathcal{R}[\alpha, b]$ ; puis, sur $[\alpha, b]$, au point $\beta$ : $f \in \mathcal{R}[\alpha, \beta]$ et $f \in \mathcal{R}[\beta, b]$.`, fb: R`On coupe deux fois.` },
            { v: 'non', t: R`Au point $\alpha$, puis au point $\beta$ sur $[a, b]$.`, fb: R`Couper $[a, b]$ en $\beta$ donne $[a, \beta]$ et $[\beta, b]$, pas $[\alpha, \beta]$ ; il faut couper $[\alpha, b]$.` },
          ],
          ecrit: R`Supposons que $f \in \mathcal{R}[a, b]$ et $a < \alpha < \beta < b$. Par le Théorème 1.21, $f \in \mathcal{R}[a, \alpha]$ et $f \in \mathcal{R}[\alpha, b]$. Comme $f \in \mathcal{R}[\alpha, b]$, le Théorème 1.21 implique que $f \in \mathcal{R}[\alpha, \beta]$ et $f \in \mathcal{R}[\beta, b]$. Ainsi, $f \in \mathcal{R}[\alpha, \beta]$.`,
        },
        {
          q: R`Et les autres cas ?`,
          options: [
            { v: 'ok', t: R`$\alpha = a$ et $\beta = b$ : trivial ; $\alpha = a < \beta < b$ ou $a < \alpha < \beta = b$ : c'est directement le Théorème 1.21.`, fb: R`Une seule coupure suffit alors.` },
            { v: 'non', t: R`Ils sont impossibles, car $\alpha < \beta$.`, fb: R`L'inégalité $\alpha < \beta$ n'empêche pas $\alpha = a$ ou $\beta = b$.` },
          ],
          ecrit: R`Le cas $\alpha = a$ et $\beta = b$ est trivial. Les cas $\alpha = a$ et $\beta < b$, ainsi que $a < \alpha$ et $\beta = b$, correspondent à l'énoncé du Théorème 1.21. $\square$`,
        },
      ],
    },

    {
      id: 'chasles', section: '1.4', source: 'Notes', numero: 'Théorème 1.23', titre: R`Relation de Chasles`,
      enonce: R`Soit $f \in \Rab$. Pour tous $\alpha, \beta, \gamma \in [a, b]$, $\int_\alpha^\beta f = \int_\alpha^\gamma f + \int_\gamma^\beta f$ (avec la convention $\int_\alpha^\beta f := - \int_\beta^\alpha f$ si $\beta < \alpha$, et $\int_\alpha^\alpha f := 0$).`,
      cadre: {
        hyp: [R`$f \in \Rab$`, R`$\alpha, \beta, \gamma \in [a, b]$, dans un ordre quelconque`],
        pieges: [
          { t: R`$\alpha < \gamma < \beta$`, fb: R`Ce n'est qu'un cas ; les points sont dans un ordre quelconque.` },
          { t: R`$f$ est continue`, fb: R`Seule l'intégrabilité est supposée.` },
        ],
        but: R`$\int_\alpha^\beta f = \int_\alpha^\gamma f + \int_\gamma^\beta f$, quels que soient $\alpha$, $\beta$, $\gamma$.`,
        autres: [
          { t: R`$\int_\alpha^\beta f = \int_\alpha^\gamma f - \int_\gamma^\beta f$.`, fb: R`Le signe est $+$ : on va de $\alpha$ à $\gamma$, puis de $\gamma$ à $\beta$.` },
          { t: R`Seulement le cas $\alpha < \gamma < \beta$.`, fb: R`C'est l'additivité ; la relation de Chasles affirme l'égalité dans tous les ordres.` },
        ],
      },
      etapes: [
        {
          q: R`Dans le cas $\alpha < \gamma < \beta$, que faut-il invoquer ?`,
          options: [
            { v: 'ok', t: R`L'additivité (Théorème 1.21), appliquée à la restriction de $f$ à $[\alpha, \beta]$, intégrable par le Corollaire 1.22.`, fb: R`La restriction garantit que les intégrales existent.` },
            { v: 'non', t: R`La convention d'orientation des bornes.`, fb: R`Elle sert pour les autres ordres ; dans ce cas-ci, c'est l'additivité.` },
          ],
          ecrit: R`Si $\alpha < \gamma < \beta$, c'est le théorème d'additivité, appliqué à la restriction de $f$ à $[\alpha, \beta]$ (Corollaire 1.22).`,
        },
        {
          q: R`Dans le cas $\gamma < \alpha < \beta$, comment se ramener à l'additivité ?`,
          options: [
            { v: 'ok', t: R`L'additivité sur $[\gamma, \beta]$ donne $\int_\gamma^\beta f = \int_\gamma^\alpha f + \int_\alpha^\beta f$, d'où $\int_\alpha^\beta f = \int_\gamma^\beta f - \int_\gamma^\alpha f = \int_\gamma^\beta f + \int_\alpha^\gamma f$.`, fb: R`La convention d'orientation transforme $- \int_\gamma^\alpha f$ en $\int_\alpha^\gamma f$.` },
            { v: 'non', t: R`L'additivité sur $[\alpha, \beta]$ au point $\gamma$.`, fb: R`Le point $\gamma$ n'est pas dans $[\alpha, \beta]$ ; c'est $\alpha$ qui est entre $\gamma$ et $\beta$.` },
          ],
          ecrit: R`Les autres cas s'y ramènent grâce à la convention d'orientation. Par exemple, si $\gamma < \alpha < \beta$, l'additivité sur $[\gamma, \beta]$ donne $\int_\gamma^\beta f = \int_\gamma^\alpha f + \int_\alpha^\beta f$, d'où $\int_\alpha^\beta f = \int_\gamma^\beta f - \int_\gamma^\alpha f = \int_\gamma^\beta f + \int_\alpha^\gamma f$. Les autres ordres se traitent de même (exercice T6), et les cas où deux des trois points coïncident sont immédiats. $\square$`,
        },
      ],
    },

    {
      id: 'majoration-integrale', section: '1.4', source: 'Notes', numero: 'Théorème 1.24', titre: R`Majoration de l'intégrale`,
      enonce: R`Soit $f \in \Rab$ avec $|f| \leq K$. Pour $\alpha, \beta \in [a, b]$ quelconques, $\big| \int_\alpha^\beta f \big| \leq K \, |\beta - \alpha|$.`,
      cadre: {
        hyp: [R`$f \in \Rab$ et $|f(x)| \leq K$ pour tout $x \in [a, b]$`, R`$\alpha, \beta \in [a, b]$ quelconques`],
        pieges: [
          { t: R`$\alpha \leq \beta$`, fb: R`Les points sont quelconques ; le cas $\beta < \alpha$ se traite par la convention d'orientation.` },
          { t: R`$f \geq 0$`, fb: R`Seule la borne $|f| \leq K$ est supposée.` },
        ],
        but: R`$\big| \int_\alpha^\beta f \big| \leq K \, |\beta - \alpha|$.`,
        autres: [
          { t: R`$\big| \int_\alpha^\beta f \big| \leq K (\beta - \alpha)$.`, fb: R`Si $\beta < \alpha$, le membre de droite est négatif : il faut $|\beta - \alpha|$.` },
          { t: R`$\int_\alpha^\beta |f| \leq K$.`, fb: R`Il manque la longueur de l'intervalle.` },
        ],
      },
      etapes: [
        {
          q: R`Cas $\alpha \leq \beta$. Comment majorer $\big| \int_\alpha^\beta f \big|$ ?`,
          options: [
            { v: 'ok', t: R`$-K \leq f \leq K$ sur $[\alpha, \beta]$ : par monotonie, $-K (\beta - \alpha) \leq \int_\alpha^\beta f \leq K (\beta - \alpha)$.`, fb: R`D'où $\big| \int_\alpha^\beta f \big| \leq K (\beta - \alpha) = K |\beta - \alpha|$.` },
            { v: 'non', t: R`Par l'inégalité triangulaire $\big| \int f \big| \leq \int |f|$.`, fb: R`Elle n'est démontrée qu'à la section 1.6 (intégrabilité de $|f|$) ; la monotonie suffit ici.` },
          ],
          ecrit: R`Soient $\alpha, \beta \in [a, b]$. Supposons que $\alpha \leq \beta$. Nous avons $-K \leq f \leq K$ sur $[\alpha, \beta]$, d'où, par monotonie, $- K (\beta - \alpha) \leq \int_\alpha^\beta f \leq K (\beta - \alpha)$. Ainsi, $\big| \int_\alpha^\beta f \big| \leq K (\beta - \alpha) = K |\beta - \alpha|$.`,
        },
        {
          q: R`Cas $\beta < \alpha$ ?`,
          options: [
            { v: 'ok', t: R`$\int_\alpha^\beta f = - \int_\beta^\alpha f$, et le cas précédent donne $\big| \int_\beta^\alpha f \big| \leq K (\alpha - \beta) = K |\beta - \alpha|$.`, fb: R`La valeur absolue ne voit pas le signe.` },
            { v: 'non', t: R`Il est impossible.`, fb: R`Les points sont quelconques : $\beta$ peut être à gauche de $\alpha$.` },
          ],
          ecrit: R`Si $\beta < \alpha$, alors $\int_\alpha^\beta f = - \int_\beta^\alpha f$ et, par le cas précédent, $-K (\alpha - \beta) \leq \int_\beta^\alpha f \leq K (\alpha - \beta)$, d'où $-K (\alpha - \beta) \leq \int_\alpha^\beta f \leq K (\alpha - \beta)$. Ainsi, $\big| \int_\alpha^\beta f \big| \leq K (\alpha - \beta) = K |\beta - \alpha|$. $\square$`,
        },
      ],
    },

    {
      id: 'continue-par-morceaux', section: '1.4', source: 'Notes', numero: 'Corollaire 1.25', titre: R`Fonctions continues par morceaux`,
      enonce: R`Toute fonction $f$ continue par morceaux sur $[a, b]$, relativement à une partition $\{ c_0, \ldots, c_m \}$ (continue sur chaque $(c_{j-1}, c_j)$, avec des limites finies aux extrémités), est intégrable, et $\int_a^b f = \sum_{j=1}^m \int_{c_{j-1}}^{c_j} f$.`,
      cadre: {
        hyp: [R`$f$ est continue sur chaque $(c_{j-1}, c_j)$ et y admet des limites finies aux deux extrémités`],
        pieges: [
          { t: R`$f$ est continue sur $[a, b]$`, fb: R`Elle peut sauter aux points $c_j$.` },
          { t: R`$f(c_j)$ est la limite de $f$ à gauche de $c_j$`, fb: R`Les valeurs $f(c_j)$ sont quelconques.` },
        ],
        but: R`$f \in \Rab$ et $\int_a^b f = \sum_{j=1}^m \int_{c_{j-1}}^{c_j} f$.`,
        autres: [
          { t: R`$f$ est continue sauf en un nombre fini de points, sans plus.`, fb: R`C'est une reformulation partielle de l'hypothèse, pas le but.` },
          { t: R`$\int_a^b f = \sum_{j=1}^m f(c_j) \, (c_j - c_{j-1})$.`, fb: R`Ce serait le cas d'une fonction en escalier ; ici, $f$ varie sur chaque morceau.` },
        ],
      },
      etapes: [
        {
          q: R`Pourquoi $f \in \mathcal{R}[c_{j-1}, c_j]$ ?`,
          options: [
            { v: 'ok', t: R`Sur $[c_{j-1}, c_j]$, $f$ coïncide, sauf peut-être aux extrémités, avec une fonction continue (prolongement par les limites) : Théorème 1.12 et Corollaire 1.18.`, fb: R`Modifier deux valeurs ne change ni l'intégrabilité ni l'intégrale.` },
            { v: 'non', t: R`Parce que $f$ est continue sur $[c_{j-1}, c_j]$.`, fb: R`Elle peut ne pas l'être aux extrémités, où sa valeur est quelconque.` },
          ],
          ecrit: R`Sur $[c_{j-1}, c_j]$, la fonction $f$ coïncide, sauf peut-être aux extrémités, avec une fonction continue (prolongement par les limites), donc $f \in \mathcal{R}[c_{j-1}, c_j]$ par la section 1.3 (Théorème 1.12) et le Corollaire 1.18.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Par l'additivité (Théorème 1.21), appliquée $m - 1$ fois.`, fb: R`Elle donne l'intégrabilité sur $[a, b]$ et la somme des intégrales.` },
            { v: 'non', t: R`Par la linéarité.`, fb: R`La linéarité porte sur des sommes de fonctions ; ici, on recolle des intervalles.` },
          ],
          ecrit: R`On conclut par additivité ($m - 1$ fois). $\square$`,
        },
      ],
    },

    {
      id: 'lemmes-sup-inf', section: '1.4', source: 'Exercice T1', numero: 'Lemme 1.15', titre: R`Supremums, infimums et sommes de Darboux`,
      enonce: R`Soient $f, g : S \ra \bR$ bornées sur un ensemble non vide $S$, et $c \geq 0$. Démontrer que (a) $\sup_S (f + g) \leq \sup_S f + \sup_S g$ et $\inf_S (f + g) \geq \inf_S f + \inf_S g$ ; (b) $\sup_S (c f) = c \sup_S f$ et $\inf_S (c f) = c \inf_S f$ ; (c) $\sup_S (-f) = - \inf_S f$ et $\inf_S (-f) = - \sup_S f$. En déduire le Lemme 1.16 (sommes de Darboux de $f + g$, de $c f$ et de $-f$).`,
      cadre: {
        hyp: [R`$f, g : S \ra \bR$ sont bornées sur l'ensemble non vide $S$`, R`$c \geq 0$`],
        pieges: [
          { t: R`$\sup_S (f + g) = \sup_S f + \sup_S g$`, fb: R`L'égalité est fausse en général : avec $f$ valant $1$ sur $[0, \frac{1}{2}]$ et $0$ ailleurs, et $g := 1 - f$, on a $\sup f + \sup g = 2$ mais $f + g \equiv 1$.` },
          { t: R`$c > 0$`, fb: R`Le cas $c = 0$ est permis (et immédiat).` },
        ],
        but: R`Les énoncés (a), (b) et (c), puis le Lemme 1.16.`,
        autres: [
          { t: R`Les énoncés (a), (b) et (c) seulement.`, fb: R`Il faut aussi en déduire le Lemme 1.16, sur les sommes de Darboux.` },
          { t: R`(b) pour tout $c \in \bR$.`, fb: R`Pour $c < 0$, (b) est faux : multiplier par un négatif échange supremum et infimum (c'est (c)).` },
        ],
      },
      etapes: [
        {
          q: R`(a) Pourquoi $\sup_S (f + g) \leq \sup_S f + \sup_S g$ ?`,
          options: [
            { v: 'ok', t: R`Pour tout $x \in S$, $f(x) + g(x) \leq M_f + M_g$ : $M_f + M_g$ est un majorant de $f + g$, et le supremum est le plus petit des majorants.`, fb: R`De même, $m_f + m_g$ minore $f + g$, d'où l'autre inégalité.` },
            { v: 'non', t: R`Parce que $\sup_S (f + g)$ est atteint en un point $x_0$, où $f(x_0) \leq M_f$ et $g(x_0) \leq M_g$.`, fb: R`Le supremum n'est pas forcément atteint ; l'argument par les majorants évite cette question.` },
          ],
          ecrit: R`Posons $M_f := \sup_S f$, $m_f := \inf_S f$, $M_g := \sup_S g$ et $m_g := \inf_S g$. (a) Pour tout $x \in S$, $f(x) + g(x) \leq M_f + M_g$ : ce nombre est un majorant de $f + g$, et le supremum est le plus petit des majorants, d'où $\sup_S (f + g) \leq M_f + M_g$. De même, $m_f + m_g$ minore $f + g$, d'où $\inf_S (f + g) \geq m_f + m_g$.`,
        },
        {
          q: R`(b) Pour $c > 0$, on a $\sup_S (c f) \leq c M_f$ (car $c M_f$ majore $c f$). Pourquoi l'inégalité inverse ?`,
          options: [
            { v: 'ok', t: R`Si $\beta$ majore $c f$, alors $\frac{\beta}{c}$ majore $f$, donc $M_f \leq \frac{\beta}{c}$, c'est-à-dire $c M_f \leq \beta$ : $c M_f$ est le plus petit majorant.`, fb: R`Même raisonnement pour l'infimum, avec les minorants.` },
            { v: 'non', t: R`Parce que $\sup_S (c f) \leq c \sup_S f$.`, fb: R`C'est l'autre inégalité, déjà acquise.` },
          ],
          ecrit: R`(b) Si $c = 0$, les deux égalités se lisent $0 = 0$. Supposons $c > 0$. Pour tout $x \in S$, $c f(x) \leq c M_f$, donc $\sup_S (c f) \leq c M_f$. Inversement, si $\beta$ majore $c f$, alors $\beta / c$ majore $f$, d'où $M_f \leq \beta / c$, c'est-à-dire $c M_f \leq \beta$. Ainsi $\sup_S (c f) = c M_f$, et de même $\inf_S (c f) = c \, m_f$.`,
        },
        {
          q: R`(c) Pourquoi $\sup_S (-f) = - \inf_S f$ ?`,
          options: [
            { v: 'ok', t: R`$-m_f$ majore $-f$ ; et, pour $\eps > 0$, il existe $x \in S$ tel que $f(x) < m_f + \eps$, c'est-à-dire $-f(x) > -m_f - \eps$ : aucun nombre plus petit que $-m_f$ ne majore $-f$.`, fb: R`En appliquant ce résultat à $-f$, on obtient $\inf_S (-f) = - \sup_S f$.` },
            { v: 'non', t: R`Par (b) avec $c = -1$.`, fb: R`L'énoncé (b) suppose $c \geq 0$ ; c'est précisément pourquoi (c) est démontré à part.` },
          ],
          ecrit: R`(c) Pour tout $x \in S$, $-f(x) \leq -m_f$ : $-m_f$ majore $-f$. Soit $\eps > 0$ ; il existe $x \in S$ tel que $f(x) < m_f + \eps$, c'est-à-dire $-f(x) > -m_f - \eps$. Ainsi $\sup_S (-f) = -m_f$. En appliquant cette égalité à $-f$, on obtient $\inf_S (-f) = - \sup_S f$.`,
        },
        {
          q: R`Comment en déduire le Lemme 1.16 ?`,
          options: [
            { v: 'ok', t: R`On applique (a), (b), (c) sur chaque sous-intervalle $S_k = [x_{k-1}, x_k]$ (par exemple $m_k(f) + m_k(g) \leq m_k(f + g)$), on multiplie par $x_k - x_{k-1} > 0$ et on somme.`, fb: R`Les quatre énoncés du Lemme 1.16 en découlent.` },
            { v: 'non', t: R`On applique (a), (b), (c) avec $S = [a, b]$ tout entier.`, fb: R`Les sommes de Darboux font intervenir les bornes sur chaque sous-intervalle, pas sur $[a, b]$.` },
          ],
          ecrit: R`<i>Lemme 1.16.</i> Soit $\cP = \{ x_0, \ldots, x_n \}$ une partition et $S_k := [x_{k-1}, x_k]$. Par (a), $m_k(f) + m_k(g) \leq m_k(f + g)$ et $M_k(f + g) \leq M_k(f) + M_k(g)$ ; par (b), $m_k(cf) = c \, m_k(f)$ et $M_k(cf) = c \, M_k(f)$ ; par (c), $m_k(-f) = - M_k(f)$ et $M_k(-f) = - m_k(f)$. En multipliant par $\Dx{k} > 0$ et en sommant sur $k$, on obtient $\SDi{f}{\cP} + \SDi{g}{\cP} \leq \SDi{f + g}{\cP}$, $\SDs{f + g}{\cP} \leq \SDs{f}{\cP} + \SDs{g}{\cP}$, $\SDi{cf}{\cP} = c \, \SDi{f}{\cP}$, $\SDs{cf}{\cP} = c \, \SDs{f}{\cP}$, $\SDi{-f}{\cP} = - \SDs{f}{\cP}$ et $\SDs{-f}{\cP} = - \SDi{f}{\cP}$. $\square$`,
        },
      ],
    },

    {
      id: 'linearite-multiple', section: '1.4', source: 'Exercice T2', numero: 'Théorème 1.17', titre: R`Linéarité : le cas $c f$`,
      enonce: R`Soient $f \in \Rab$ et $c \in \bR$. Montrer que $c f \in \Rab$ et que $\int_a^b c f = c \int_a^b f$ (cas $c f$ du théorème de linéarité).`,
      cadre: {
        hyp: [R`$f \in \Rab$`, R`$c \in \bR$`],
        pieges: [
          { t: R`$c > 0$`, fb: R`Le nombre $c$ est quelconque : on traitera $c \geq 0$, puis $c < 0$.` },
          { t: R`$c f \in \Rab$`, fb: R`C'est la conclusion.` },
        ],
        but: R`$c f \in \Rab$ et $\int_a^b c f = c \int_a^b f$.`,
        autres: [
          { t: R`$\int_a^b c f = |c| \int_a^b f$.`, fb: R`Pour $c = -1$, on aurait $\int_a^b (-f) = \int_a^b f$ : faux. C'est $c$, pas $|c|$.` },
          { t: R`$c f \in \Rab$, sans plus.`, fb: R`Il faut aussi la valeur de l'intégrale.` },
        ],
      },
      etapes: [
        {
          q: R`Cas $c > 0$. Soit $\eps > 0$ ; on prend une partition $\cP$ telle que $\SDs{f}{\cP} - \SDi{f}{\cP} < s$. Quel seuil $s$ pour avoir $\SDs{cf}{\cP} - \SDi{cf}{\cP} < \eps$ ? Tapez-le en fonction de <code>eps</code> et <code>c</code>.`,
          saisie: {
            invite: R`$s =$`, vars: { eps: ['eps', 'epsilon'], c: ['c'] }, noms: { eps: R`\eps` },
            solution: 'eps/c', faux: ['eps', 'c eps', 'eps/(2c) + eps'],
            tests: [
              T.vrai(R`$s > 0$ et $c \, s \leq \eps$, pour tous $c > 0$ et $\eps > 0$`, (Z) => ({ eps: Z.u(0.001, 5), c: Z.parmi([Z.u(0.01, 1), Z.u(1, 50)]) }),
                (v, c) => (v > 0 && c.c * v <= c.eps * (1 + 1e-12)) || (v <= 0 ? R`votre seuil n'est pas $> 0$.` : R`l'écart pour $cf$ vaut $c$ fois celui de $f$, et peut alors dépasser $\eps$.`), 300),
            ],
          },
          ecrit: (l) => R`<i>Premier cas : $c \geq 0$.</i> Si $c = 0$, alors $cf$ est la fonction nulle, intégrable et d'intégrale $0 = c \int_a^b f$. Supposons $c > 0$ et soit $\eps > 0$. ` +
            (l === R`\frac{\eps}{c}` ? '' : R`Tout seuil $s$ tel que $0 < s \leq \frac{\eps}{c}$ convient, par exemple $s := ` + l + R`$. `) +
            R`Il existe une partition $\cP$ telle que $\SDs{f}{\cP} - \SDi{f}{\cP} < \eps / c$. Par le Lemme 1.16 (c), $\SDs{cf}{\cP} - \SDi{cf}{\cP} = c \big( \SDs{f}{\cP} - \SDi{f}{\cP} \big) < \eps$, donc $cf \in \Rab$.`,
          indice: R`Par le Lemme 1.16, l'écart des sommes de $cf$ est $c$ fois celui de $f$.`,
        },
        {
          q: R`Toujours pour $c > 0$, pourquoi $\int_a^b c f = c \int_a^b f$ ?`,
          options: [
            { v: 'ok', t: R`Pour toute partition, $\SDi{cf}{\cP} = c \, \SDi{f}{\cP} \leq c \int_a^b f \leq c \, \SDs{f}{\cP} = \SDs{cf}{\cP}$ ; donc $L(cf) \leq c \int_a^b f \leq U(cf)$, et ces deux nombres valent $\int_a^b c f$.`, fb: R`Le nombre $c \int_a^b f$ est coincé entre toutes les sommes de $cf$.` },
            { v: 'non', t: R`Par linéarité.`, fb: R`C'est justement ce qu'on démontre.` },
          ],
          ecrit: R`Ensuite, pour toute partition $\cP$, $\SDi{cf}{\cP} = c \, \SDi{f}{\cP} \leq c \int_a^b f \leq c \, \SDs{f}{\cP} = \SDs{cf}{\cP}$. En passant au supremum et à l'infimum, $L(cf) \leq c \int_a^b f \leq U(cf)$, d'où $\int_a^b cf = c \int_a^b f$.`,
        },
        {
          q: R`Cas $c < 0$ ?`,
          options: [
            { v: 'ok', t: R`Par le Lemme 1.16 (d), $-f \in \Rab$ et $\int_a^b (-f) = - \int_a^b f$ ; puis $cf = - \big( (-c) f \big)$ avec $-c > 0$, et le premier cas conclut.`, fb: R`On se ramène au cas positif.` },
            { v: 'non', t: R`Le même raisonnement, avec $\SDi{cf}{\cP} = c \, \SDi{f}{\cP}$.`, fb: R`Pour $c < 0$, multiplier échange les sommes inférieures et supérieures : $\SDi{cf}{\cP} = c \, \SDs{f}{\cP}$.` },
          ],
          ecrit: R`<i>Second cas : $c < 0$.</i> Par le Lemme 1.16 (d), $\SDs{-f}{\cP} - \SDi{-f}{\cP} = \SDs{f}{\cP} - \SDi{f}{\cP}$, donc $-f \in \Rab$, et l'encadrement $\SDi{-f}{\cP} = - \SDs{f}{\cP} \leq - \int_a^b f \leq - \SDi{f}{\cP} = \SDs{-f}{\cP}$ donne $\int_a^b (-f) = - \int_a^b f$. Enfin, $cf = - \big( (-c) f \big)$ avec $-c > 0$ : par le premier cas, $\int_a^b cf = - (-c) \int_a^b f = c \int_a^b f$. $\square$`,
        },
      ],
    },

    {
      id: 'ecart-integrales', section: '1.4', source: 'Exercice T3', titre: R`Écart entre deux intégrales`,
      enonce: R`Soient $f, g \in \Rab$ et $K := \sup \{ |f(x) - g(x)| : x \in [a, b] \}$. Montrer que $\big| \int_a^b f - \int_a^b g \big| \leq K (b - a)$.`,
      cadre: {
        hyp: [R`$f, g \in \Rab$`, R`$K := \sup \{ |f(x) - g(x)| : x \in [a, b] \}$`],
        pieges: [
          { t: R`$f \leq g$ sur $[a, b]$`, fb: R`Rien de tel n'est supposé.` },
          { t: R`$f$ et $g$ sont continues`, fb: R`Seule l'intégrabilité est supposée.` },
        ],
        but: R`$\big| \int_a^b f - \int_a^b g \big| \leq K (b - a)$.`,
        autres: [
          { t: R`$\int_a^b |f - g| \leq K$.`, fb: R`Il manque la longueur $b - a$.` },
          { t: R`$\big| \int_a^b f - \int_a^b g \big| \leq K$.`, fb: R`Il manque la longueur $b - a$.` },
        ],
      },
      etapes: [
        {
          q: R`Comment faire ?`,
          options: [
            { v: 'ok', t: R`Par linéarité, $f - g \in \Rab$ et $\int_a^b (f - g) = \int_a^b f - \int_a^b g$ ; comme $|f - g| \leq K$, le Théorème 1.24 donne $\big| \int_a^b (f - g) \big| \leq K (b - a)$.`, fb: R`Le nombre $K$ est fini : $f$ et $g$ sont bornées.` },
            { v: 'non', t: R`$\big| \int_a^b f - \int_a^b g \big| \leq \big| \int_a^b f \big| + \big| \int_a^b g \big|$.`, fb: R`C'est vrai, mais cette borne ne fait pas apparaître l'écart $K$ entre $f$ et $g$.` },
          ],
          ecrit: R`Les fonctions $f$ et $g$ sont bornées, donc $K$ est bien défini. Par linéarité, $f - g \in \Rab$ et $\int_a^b (f - g) = \int_a^b f - \int_a^b g$. Par définition de $K$, $|f(x) - g(x)| \leq K$ pour tout $x \in [a, b]$, et le Théorème 1.24 donne $\big| \int_a^b f - \int_a^b g \big| = \big| \int_a^b (f - g) \big| \leq K \, (b - a)$. $\square$`,
        },
      ],
    },

    {
      id: 'positive-continue-en-c', section: '1.4', source: 'Exercice T4', titre: R`Positive et continue en un point`,
      enonce: R`Soit $f \in \Rab$ avec $f \geq 0$. On suppose que $f$ est continue en un point $c \in [a, b]$ et que $f(c) > 0$. Montrer que $\int_a^b f > 0$.`,
      cadre: {
        hyp: [R`$f \in \Rab$ et $f \geq 0$`, R`$f$ est continue en $c \in [a, b]$, et $f(c) > 0$`],
        pieges: [
          { t: R`$f$ est continue sur $[a, b]$`, fb: R`Seulement au point $c$.` },
          { t: R`$f > 0$ sur $[a, b]$`, fb: R`Seulement $f \geq 0$, et $f(c) > 0$.` },
        ],
        but: R`$\int_a^b f > 0$.`,
        autres: [
          { t: R`$\int_a^b f \geq 0$.`, fb: R`C'est la positivité (Théorème 1.19) ; le but est l'inégalité stricte.` },
          { t: R`$\int_a^b f \geq f(c) \, (b - a)$.`, fb: R`$f$ n'est pas minorée par $f(c)$ sur tout $[a, b]$.` },
        ],
      },
      etapes: [
        {
          q: R`Que donne la continuité de $f$ en $c$ ?`,
          options: [
            { v: 'ok', t: R`Un $\eta > 0$ (que l'on peut prendre $< b - a$) tel que $f(x) > \frac{f(c)}{2}$ pour $|x - c| < \eta$ ; l'intervalle fermé $J := [c - \frac{\eta}{2}, c + \frac{\eta}{2}] \cap [a, b]$ est de longueur $\ell \geq \frac{\eta}{2} > 0$.`, fb: R`Le facteur $\frac{1}{2}$ garantit que $J$ est fermé et contenu dans la zone où $f > \frac{f(c)}{2}$.` },
            { v: 'non', t: R`$f(x) > \frac{f(c)}{2}$ pour tout $x \in [a, b]$.`, fb: R`Seulement près de $c$.` },
          ],
          ecrit: R`Comme $f$ est continue en $c$ et que $f(c) > 0$, il existe $\eta > 0$ tel que $f(x) > f(c)/2$ pour tout $x \in [a, b]$ vérifiant $|x - c| < \eta$ ; quitte à diminuer $\eta$, on peut supposer $\eta < b - a$. Posons $J := [c - \frac{\eta}{2}, c + \frac{\eta}{2}] \cap [a, b]$ : c'est un intervalle fermé contenant $c$, de longueur $\ell \geq \frac{\eta}{2} > 0$, sur lequel $f > \frac{f(c)}{2}$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Avec la fonction en escalier $\varphi$ valant $\frac{f(c)}{2}$ sur $J$ et $0$ ailleurs : $\varphi \leq f$, donc $\int_a^b f \geq \int_a^b \varphi = \frac{f(c)}{2} \, \ell > 0$.`, fb: R`Par la monotonie de l'intégrale (Théorème 1.19).` },
            { v: 'non', t: R`Par le Théorème 1.20.`, fb: R`Il suppose $f$ continue sur $[a, b]$, ce qui n'est pas le cas ici.` },
          ],
          ecrit: R`Soit $\varphi : [a, b] \ra \bR$ la fonction valant $\frac{f(c)}{2}$ sur $J$ et $0$ ailleurs. C'est une fonction en escalier, donc $\varphi \in \Rab$ et $\int_a^b \varphi = \frac{f(c)}{2} \cdot \ell$. De plus, $\varphi \leq f$ sur $[a, b]$. Par le Théorème 1.19 (b), $\int_a^b f \geq \int_a^b \varphi = \frac{f(c)}{2} \cdot \ell > 0$. $\square$`,
        },
      ],
    },

    {
      id: 'theoreme-encadrement', section: '1.4', source: 'Exercice T5', titre: R`Le théorème d'encadrement`,
      enonce: R`Soit $f : [a, b] \ra \bR$ bornée. On suppose que, pour tout $\eps > 0$, il existe $\alpha_\eps, \omega_\eps \in \Rab$ telles que $\alpha_\eps \leq f \leq \omega_\eps$ sur $[a, b]$ et $\int_a^b (\omega_\eps - \alpha_\eps) < \eps$. Montrer que $f \in \Rab$.`,
      cadre: {
        hyp: [R`$f : [a, b] \ra \bR$ est bornée`, R`pour tout $\eps > 0$, il existe $\alpha_\eps, \omega_\eps \in \Rab$ avec $\alpha_\eps \leq f \leq \omega_\eps$ et $\int_a^b (\omega_\eps - \alpha_\eps) < \eps$`],
        pieges: [
          { t: R`$\alpha_\eps$ et $\omega_\eps$ sont des fonctions en escalier`, fb: R`Elles sont seulement intégrables ; c'est ce qui rend l'énoncé utile.` },
          { t: R`$f \in \Rab$`, fb: R`C'est la conclusion.` },
        ],
        but: R`$f \in \Rab$.`,
        autres: [
          { t: R`$\int_a^b f = \lim \int_a^b \alpha_\eps$.`, fb: R`C'est vrai une fois l'intégrabilité établie, mais le but est l'intégrabilité.` },
          { t: R`$\alpha_\eps = f = \omega_\eps$ pour $\eps$ assez petit.`, fb: R`Rien de tel.` },
        ],
      },
      etapes: [
        {
          q: R`Soit $\eps > 0$, et $\alpha$, $\omega$ fournies avec $\int_a^b (\omega - \alpha) < \frac{\eps}{3}$. Quelle partition utiliser ?`,
          options: [
            { v: 'ok', t: R`$\cP := \cP_1 \cup \cP_2$, où $\SDs{\alpha}{\cP_1} - \SDi{\alpha}{\cP_1} < \frac{\eps}{3}$ et $\SDs{\omega}{\cP_2} - \SDi{\omega}{\cP_2} < \frac{\eps}{3}$ (critère pour $\alpha$ et $\omega$).`, fb: R`Les deux inégalités restent vraies pour le raffinement commun.` },
            { v: 'non', t: R`Une partition fournie par le critère pour $f$.`, fb: R`On ne sait pas encore que $f$ est intégrable : c'est ce qu'on démontre.` },
          ],
          ecrit: R`Soit $\eps > 0$. Par hypothèse (avec $\eps / 3$), il existe $\alpha, \omega \in \Rab$ telles que $\alpha \leq f \leq \omega$ et $\int_a^b (\omega - \alpha) < \eps / 3$. Le critère d'intégrabilité fournit $\cP_1$ et $\cP_2$ telles que $\SDs{\alpha}{\cP_1} - \SDi{\alpha}{\cP_1} < \eps / 3$ et $\SDs{\omega}{\cP_2} - \SDi{\omega}{\cP_2} < \eps / 3$ ; ces inégalités restent vraies pour $\cP := \cP_1 \cup \cP_2$.`,
        },
        {
          q: R`Comment comparer les sommes de Darboux de $f$ à celles de $\alpha$ et de $\omega$ ?`,
          options: [
            { v: 'ok', t: R`$m_k(\alpha) \leq m_k(f)$ et $M_k(f) \leq M_k(\omega)$, d'où $\SDi{\alpha}{\cP} \leq \SDi{f}{\cP}$ et $\SDs{f}{\cP} \leq \SDs{\omega}{\cP}$.`, fb: R`$m_k(\alpha)$ minore $f$ sur le sous-intervalle, et $M_k(\omega)$ la majore.` },
            { v: 'non', t: R`$\SDi{f}{\cP} = \SDi{\alpha}{\cP}$.`, fb: R`On n'a qu'une inégalité.` },
          ],
          ecrit: R`Pour $x \in [x_{k-1}, x_k]$, $m_k(\alpha) \leq \alpha(x) \leq f(x)$, donc $m_k(\alpha) \leq m_k(f)$ ; de même, $M_k(f) \leq M_k(\omega)$. En sommant, $\SDi{\alpha}{\cP} \leq \SDi{f}{\cP}$ et $\SDs{f}{\cP} \leq \SDs{\omega}{\cP}$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$\SDs{f}{\cP} - \SDi{f}{\cP} \leq \SDs{\omega}{\cP} - \SDi{\alpha}{\cP} < \big( \int_a^b \omega + \frac{\eps}{3} \big) - \big( \int_a^b \alpha - \frac{\eps}{3} \big) = \int_a^b (\omega - \alpha) + \frac{2\eps}{3} < \eps$.`, fb: R`Le critère d'intégrabilité donne $f \in \Rab$.` },
            { v: 'non', t: R`$\SDs{f}{\cP} - \SDi{f}{\cP} \leq \int_a^b (\omega - \alpha) < \eps$.`, fb: R`Il faut passer des sommes de $\omega$ et $\alpha$ à leurs intégrales, ce qui coûte deux fois $\frac{\eps}{3}$.` },
          ],
          ecrit: R`Comme $\SDi{\omega}{\cP} \leq \int_a^b \omega$ et $\SDs{\alpha}{\cP} \geq \int_a^b \alpha$, on a $\SDs{\omega}{\cP} < \int_a^b \omega + \frac{\eps}{3}$ et $\SDi{\alpha}{\cP} > \int_a^b \alpha - \frac{\eps}{3}$. Ainsi, $\SDs{f}{\cP} - \SDi{f}{\cP} \leq \SDs{\omega}{\cP} - \SDi{\alpha}{\cP} < \int_a^b (\omega - \alpha) + \frac{2\eps}{3} < \eps$. Le critère d'intégrabilité donne $f \in \Rab$. $\square$`,
        },
      ],
    },

    {
      id: 'chasles-cas', section: '1.4', source: 'Exercice T6', numero: 'Théorème 1.23', titre: R`Chasles dans deux autres ordres`,
      enonce: R`Soit $f \in \Rab$. Démontrer la relation de Chasles $\int_\alpha^\beta f = \int_\alpha^\gamma f + \int_\gamma^\beta f$ dans les cas $\alpha < \beta < \gamma$ et $\beta < \alpha < \gamma$.`,
      cadre: {
        hyp: [R`$f \in \Rab$`, R`$\alpha, \beta, \gamma \in [a, b]$, avec $\alpha < \beta < \gamma$ ou $\beta < \alpha < \gamma$`],
        pieges: [
          { t: R`$\alpha < \gamma < \beta$`, fb: R`C'est le cas de l'additivité, traité dans les notes ; l'exercice porte sur deux autres ordres.` },
          { t: R`$f$ est continue`, fb: R`Seule l'intégrabilité est supposée.` },
        ],
        but: R`$\int_\alpha^\beta f = \int_\alpha^\gamma f + \int_\gamma^\beta f$ dans les deux cas.`,
        autres: [
          { t: R`$\int_\alpha^\beta f = \int_\alpha^\gamma f - \int_\gamma^\beta f$.`, fb: R`Le signe est $+$ ; c'est la convention d'orientation qui produit les signes $-$ en cours de route.` },
        ],
      },
      etapes: [
        {
          q: R`Cas $\alpha < \beta < \gamma$ ?`,
          options: [
            { v: 'ok', t: R`L'additivité sur $[\alpha, \gamma]$, au point $\beta$, donne $\int_\alpha^\gamma f = \int_\alpha^\beta f + \int_\beta^\gamma f$ ; d'où $\int_\alpha^\beta f = \int_\alpha^\gamma f - \int_\beta^\gamma f = \int_\alpha^\gamma f + \int_\gamma^\beta f$.`, fb: R`La convention d'orientation transforme $- \int_\beta^\gamma f$ en $\int_\gamma^\beta f$.` },
            { v: 'non', t: R`L'additivité sur $[\alpha, \beta]$, au point $\gamma$.`, fb: R`Le point $\gamma$ n'est pas dans $[\alpha, \beta]$ : c'est $\beta$ qui est entre $\alpha$ et $\gamma$.` },
          ],
          ecrit: R`Par le Corollaire 1.22, $f$ est intégrable sur chaque sous-intervalle, et l'additivité s'y applique. <i>Cas $\alpha < \beta < \gamma$.</i> L'additivité sur $[\alpha, \gamma]$, au point $\beta$, donne $\int_\alpha^\gamma f = \int_\alpha^\beta f + \int_\beta^\gamma f$. Par la convention d'orientation, $\int_\alpha^\beta f = \int_\alpha^\gamma f - \int_\beta^\gamma f = \int_\alpha^\gamma f + \int_\gamma^\beta f$.`,
        },
        {
          q: R`Cas $\beta < \alpha < \gamma$ ?`,
          options: [
            { v: 'ok', t: R`L'additivité sur $[\beta, \gamma]$, au point $\alpha$, donne $\int_\beta^\gamma f = \int_\beta^\alpha f + \int_\alpha^\gamma f$ ; d'où $\int_\alpha^\beta f = - \int_\beta^\alpha f = \int_\alpha^\gamma f - \int_\beta^\gamma f = \int_\alpha^\gamma f + \int_\gamma^\beta f$.`, fb: R`Deux fois la convention d'orientation.` },
            { v: 'non', t: R`C'est le même cas que le précédent.`, fb: R`L'ordre des points est différent : il faut couper un autre intervalle.` },
          ],
          ecrit: R`<i>Cas $\beta < \alpha < \gamma$.</i> L'additivité sur $[\beta, \gamma]$, au point $\alpha$, donne $\int_\beta^\gamma f = \int_\beta^\alpha f + \int_\alpha^\gamma f$, c'est-à-dire $\int_\beta^\alpha f = \int_\beta^\gamma f - \int_\alpha^\gamma f$. Par la convention d'orientation, $\int_\alpha^\beta f = - \int_\beta^\alpha f = \int_\alpha^\gamma f - \int_\beta^\gamma f = \int_\alpha^\gamma f + \int_\gamma^\beta f$. $\square$`,
        },
      ],
    },

    {
      id: 'fg-nulle-f-nulle', section: '1.4', source: 'Exercice T7', titre: R`Orthogonale à toutes les fonctions continues`,
      enonce: R`Soit $f : [a, b] \ra \bR$ continue telle que $\int_a^b f g = 0$ pour toute fonction continue $g : [a, b] \ra \bR$. Montrer que $f \equiv 0$.`,
      cadre: {
        hyp: [R`$f : [a, b] \ra \bR$ est continue`, R`$\int_a^b f g = 0$ pour toute fonction continue $g$`],
        pieges: [
          { t: R`$\int_a^b f = 0$ seulement`, fb: R`L'hypothèse est bien plus forte : $\int_a^b f g = 0$ pour <i>toute</i> $g$ continue (dont $g = 1$).` },
          { t: R`$f \geq 0$`, fb: R`Le signe de $f$ n'est pas supposé.` },
        ],
        but: R`$f(x) = 0$ pour tout $x \in [a, b]$.`,
        autres: [
          { t: R`$\int_a^b f = 0$.`, fb: R`C'est le cas $g = 1$ de l'hypothèse, pas le but.` },
          { t: R`$f = 0$ sauf en un nombre fini de points.`, fb: R`La continuité donne bien plus : $f$ est nulle partout.` },
        ],
      },
      etapes: [
        {
          q: R`Quelle fonction $g$ choisir ?`,
          options: [
            { v: 'ok', t: R`$g := f$, qui est continue : l'hypothèse donne $\int_a^b f^2 = 0$.`, fb: R`Le produit $f^2$ est continu, donc intégrable.` },
            { v: 'non', t: R`$g := 1$ : on obtient $\int_a^b f = 0$.`, fb: R`Cela ne suffit pas : une fonction d'intégrale nulle n'est pas forcément nulle ($x - \frac{1}{2}$ sur $[0, 1]$).` },
          ],
          ecrit: R`La fonction $f$ étant continue, on peut choisir $g := f$. Le produit $f g = f^2$ est alors continu, donc intégrable (Théorème 1.12), et l'hypothèse donne $\int_a^b f^2 = 0$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$f^2$ est continue et $\geq 0$, d'intégrale nulle : par le Théorème 1.20, $f^2 = 0$ sur $[a, b]$, donc $f = 0$.`, fb: R`C'est là que la continuité sert.` },
            { v: 'non', t: R`$\int_a^b f^2 = 0$ entraîne $\int_a^b f = 0$, donc $f = 0$.`, fb: R`Une intégrale nulle n'entraîne pas une fonction nulle ; c'est la positivité de $f^2$, avec le Théorème 1.20, qui conclut.` },
          ],
          ecrit: R`Or $f^2$ est continue et $f^2 \geq 0$ sur $[a, b]$. Par le Théorème 1.20, $f^2(x) = 0$ pour tout $x \in [a, b]$, c'est-à-dire $f(x) = 0$ pour tout $x \in [a, b]$. $\square$`,
        },
      ],
    },

    {
      id: 'somme-sur-partition', section: '1.4', source: 'Exercice T8', titre: R`Intégrale et partition`,
      enonce: R`Soit $f \in \Rab$ et $\cP = \{ x_0, \ldots, x_n \}$ une partition de $[a, b]$. Montrer que $\int_a^b f = \sum_{k=1}^n \int_{x_{k-1}}^{x_k} f$.`,
      cadre: {
        hyp: [R`$f \in \Rab$`, R`$\cP = \{ x_0, \ldots, x_n \}$ est une partition de $[a, b]$`],
        pieges: [
          { t: R`$\cP$ est la partition uniforme`, fb: R`La partition est quelconque.` },
          { t: R`$f$ est continue`, fb: R`Seule l'intégrabilité est supposée.` },
        ],
        but: R`$\int_a^b f = \sum_{k=1}^n \int_{x_{k-1}}^{x_k} f$.`,
        autres: [
          { t: R`$\int_a^b f = \sum_{k=1}^n f(x_k) (x_k - x_{k-1})$.`, fb: R`C'est une somme de Riemann, qui n'est pas l'intégrale en général.` },
        ],
      },
      etapes: [
        {
          q: R`Quelle méthode ?`,
          options: [
            { v: 'ok', t: R`Une récurrence sur le nombre $n$ de sous-intervalles ; pour $n = 1$, l'égalité se lit $\int_a^b f = \int_a^b f$.`, fb: R`Les intégrales $\int_{x_{k-1}}^{x_k} f$ existent par le Corollaire 1.22.` },
            { v: 'non', t: R`Le théorème fondamental du calcul.`, fb: R`$f$ n'a pas forcément de primitive ; l'additivité suffit.` },
          ],
          ecrit: R`Par le Corollaire 1.22, $f$ est intégrable sur chaque $[x_{k-1}, x_k]$. Raisonnons par récurrence sur le nombre $n$ de sous-intervalles. Si $n = 1$, alors $\cP = \{ a, b \}$ et l'égalité se lit $\int_a^b f = \int_a^b f$.`,
        },
        {
          q: R`Hérédité : $n \geq 2$, l'énoncé étant vrai pour $n - 1$ sous-intervalles. Comment conclure ?`,
          options: [
            { v: 'ok', t: R`L'additivité au point $x_{n-1}$ donne $\int_a^b f = \int_a^{x_{n-1}} f + \int_{x_{n-1}}^{x_n} f$, et l'hypothèse de récurrence, appliquée à la partition $\{ x_0, \ldots, x_{n-1} \}$ de $[a, x_{n-1}]$, découpe le premier terme.`, fb: R`On retire un sous-intervalle à la fois.` },
            { v: 'non', t: R`L'additivité au point $x_1$, puis l'hypothèse de récurrence sur $[a, x_1]$.`, fb: R`L'hypothèse de récurrence doit s'appliquer à la partie qui compte $n - 1$ sous-intervalles, c'est-à-dire $[x_1, b]$ (ou $[a, x_{n-1}]$).` },
          ],
          ecrit: R`Soit $n \geq 2$, et supposons l'énoncé vrai pour toute partition à $n - 1$ sous-intervalles. Comme $x_{n-1} \in (a, b)$, l'additivité donne $\int_a^b f = \int_a^{x_{n-1}} f + \int_{x_{n-1}}^{x_n} f$. Or $\{ x_0, \ldots, x_{n-1} \}$ est une partition de $[a, x_{n-1}]$ à $n - 1$ sous-intervalles : par hypothèse de récurrence, $\int_a^{x_{n-1}} f = \sum_{k=1}^{n-1} \int_{x_{k-1}}^{x_k} f$. En reportant, $\int_a^b f = \sum_{k=1}^{n} \int_{x_{k-1}}^{x_k} f$. $\square$`,
        },
      ],
    },

    {
      id: 'strictement-positive', section: '1.4', source: 'Exercice T9', titre: R`Une fonction strictement positive a une intégrale strictement positive`,
      enonce: R`Soit $f \in \Rab$ telle que $f(x) > 0$ pour tout $x \in [a, b]$. Montrer que $\int_a^b f > 0$.`,
      cadre: {
        hyp: [R`$f \in \Rab$`, R`$f(x) > 0$ pour tout $x \in [a, b]$`],
        pieges: [
          { t: R`$f$ est continue en un point`, fb: R`Rien de tel n'est supposé (sinon, l'exercice T4 conclurait directement).` },
          { t: R`$f \geq \eta$ pour un certain $\eta > 0$`, fb: R`Ce n'est pas supposé : $f$ peut prendre des valeurs aussi petites qu'on veut.` },
        ],
        but: R`$\int_a^b f > 0$.`,
        autres: [
          { t: R`$\int_a^b f \geq 0$.`, fb: R`C'est la positivité ; le but est l'inégalité stricte.` },
          { t: R`$\inf_{[a, b]} f > 0$.`, fb: R`C'est faux en général, et ce n'est pas le but.` },
        ],
        noteBut: R`On a déjà $\int_a^b f \geq 0$ ; on raisonne par l'absurde en supposant $\int_a^b f = 0$.`,
      },
      etapes: [
        {
          q: R`Supposons $\int_a^b f = 0$. Que dire de $\int_c^d f$ pour $[c, d] \subseteq [a, b]$, $c < d$ ?`,
          options: [
            { v: 'ok', t: R`$0 = \int_a^c f + \int_c^d f + \int_d^b f$ (Chasles), trois termes $\geq 0$ : donc $\int_c^d f = 0$.`, fb: R`Une somme de nombres positifs n'est nulle que si chacun l'est.` },
            { v: 'non', t: R`$\int_c^d f \leq 0$.`, fb: R`C'est même $= 0$, par positivité des trois morceaux.` },
          ],
          ecrit: R`Par la positivité, $\int_a^b f \geq 0$ ; raisonnons par l'absurde et supposons $\int_a^b f = 0$. <i>Étape 1.</i> Pour $[c, d] \subseteq [a, b]$ avec $c < d$, la relation de Chasles donne $0 = \int_a^c f + \int_c^d f + \int_d^b f$, trois intégrales $\geq 0$ : donc $\int_c^d f = 0$.`,
        },
        {
          q: R`Soient $J = [c, d]$ et $\delta > 0$. Pourquoi existe-t-il $J' \subseteq J$, fermé et de longueur $> 0$, sur lequel $f < \delta$ ?`,
          options: [
            { v: 'ok', t: R`$0 = \int_c^d f = U(f)$ sur $J$ : il existe une partition $\cQ$ de $J$ avec $\SDs{f}{\cQ} < \delta (d - c)$. Si $M_k \geq \delta$ pour tout $k$, on aurait $\SDs{f}{\cQ} \geq \delta (d - c)$ : un sous-intervalle a donc $M_k < \delta$.`, fb: R`C'est la définition de $U(f)$ comme infimum.` },
            { v: 'non', t: R`Par continuité de $f$.`, fb: R`$f$ n'est pas supposée continue ; c'est la petite intégrale qui force $f$ à être petite quelque part.` },
          ],
          ecrit: R`<i>Étape 2.</i> Soient $J = [c, d]$ avec $c < d$ et $\delta > 0$. Par l'étape 1, $0 = \int_c^d f = U(f) = \inf_\cQ \SDs{f}{\cQ}$ sur $J$ : il existe une partition $\cQ = \{ y_0, \ldots, y_p \}$ de $J$ telle que $\SDs{f}{\cQ} < \delta (d - c)$. Si l'on avait $M_k \geq \delta$ pour tout $k$, alors $\SDs{f}{\cQ} \geq \delta (d - c)$ : c'est faux. Il existe donc $k$ tel que $M_k < \delta$, et $J' := [y_{k-1}, y_k]$ convient.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`On construit des intervalles fermés emboîtés $J_0 \supseteq J_1 \supseteq \cdots$ avec $f < \frac{1}{n}$ sur $J_n$ ; par le théorème des intervalles emboîtés, il existe $x^* \in \bigcap_n J_n$, et $f(x^*) < \frac{1}{n}$ pour tout $n$, donc $f(x^*) \leq 0$ : contradiction.`, fb: R`Aucune continuité n'a servi.` },
            { v: 'non', t: R`Comme $f < \delta$ sur un intervalle, $f$ s'annule quelque part.`, fb: R`Il faut faire tendre $\delta$ vers $0$ en emboîtant les intervalles, pour trouver un point où $f \leq 0$.` },
          ],
          ecrit: R`<i>Étape 3.</i> Posons $J_0 := [a, b]$ et, par l'étape 2 appliquée à $J_{n-1}$ avec $\delta = \frac{1}{n}$, construisons un intervalle fermé $J_n \subseteq J_{n-1}$, de longueur strictement positive, sur lequel $f < \frac{1}{n}$. <i>Étape 4.</i> Par le théorème des intervalles emboîtés, $\bigcap_n J_n$ contient un point $x^*$. Pour tout $n \geq 1$, $f(x^*) < \frac{1}{n}$ ; à la limite, $f(x^*) \leq 0$, ce qui contredit $f(x^*) > 0$. Par conséquent, $\int_a^b f > 0$. $\square$`,
        },
      ],
    },
  ];

  (G.NIVEAUX = G.NIVEAUX || []).push(...NIVEAUX);
})(typeof window !== 'undefined' ? window : globalThis);
