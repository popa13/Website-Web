/* Atelier des preuves — les niveaux de la section 1.6 (composition, changement de variables et
   intégration par parties) : les démonstrations des notes (diapo1-6.tex) et les exercices
   théoriques T1 à T6 (exo-sols1-6.tex). Même format que niveaux.js. */
(function (G) {
  'use strict';
  const R = String.raw;
  const { T } = G.Atelier;

  const NIVEAUX = [
    {
      id: 'composition', section: '1.6', source: 'Notes', numero: 'Théorème 1.33', titre: R`Théorème de composition`,
      enonce: R`Soient $f \in \Rab$ et $\varphi : [c, d] \ra \bR$ continue, avec $f(x) \in [c, d]$ pour tout $x \in [a, b]$. Alors $\varphi \circ f \in \Rab$.`,
      cadre: {
        hyp: [R`$f \in \Rab$`, R`$\varphi : [c, d] \ra \bR$ est continue`, R`$f(x) \in [c, d]$ pour tout $x \in [a, b]$`],
        pieges: [
          { t: R`$f$ est continue`, fb: R`Seule l'intégrabilité de $f$ est supposée ; c'est $\varphi$ qui est continue.` },
          { t: R`$\varphi$ est seulement intégrable`, fb: R`L'énoncé suppose $\varphi$ continue, et c'est essentiel : $\operatorname{sgn} \circ h$ ($h$ de Thomae) n'est pas intégrable.` },
        ],
        but: R`$\varphi \circ f \in \Rab$.`,
        autres: [
          { t: R`$f \circ \varphi \in \Rab$.`, fb: R`L'ordre compte : c'est $\varphi$ qui est appliquée après $f$.` },
          { t: R`$\int_a^b \varphi \circ f = \varphi \big( \int_a^b f \big)$.`, fb: R`C'est faux en général ($\varphi(t) = t^2$), et ce n'est pas l'énoncé.` },
        ],
        noteBut: R`<i>But :</i> pour tout $\eps > 0$, une partition $\cP$ telle que $\SDs{\varphi \circ f}{\cP} - \SDi{\varphi \circ f}{\cP} \leq \eps \, (b - a + 2K)$, où $K$ ne dépend pas de $\eps$.`,
      },
      etapes: [
        {
          q: R`<i>Apéro.</i> Quelle constante $K$ prendre ?`,
          options: [
            { v: 'ok', t: R`Par le théorème des bornes atteintes, $\varphi$ est bornée sur $[c, d]$ : $|\varphi(s)| \leq K$, donc $|\varphi \circ f| \leq K$.`, fb: R`Les sommes de Darboux de $\varphi \circ f$ sont donc définies.` },
            { v: 'non', t: R`Une borne de $|f|$.`, fb: R`C'est $\varphi \circ f$ qu'il faut borner, donc $\varphi$ sur $[c, d]$.` },
          ],
          ecrit: R`On utilise le critère d'intégrabilité. <i>Apéro.</i> Comme $\varphi$ est continue sur $[c, d]$, le théorème des bornes atteintes implique qu'il existe $K > 0$ tel que $|\varphi(s)| \leq K$ pour tout $s \in [c, d]$.`,
        },
        {
          q: R`<i>Menu principal.</i> Soit $\eps > 0$. Que fournissent le théorème de Heine et le critère d'intégrabilité ?`,
          options: [
            { v: 'ok', t: R`Un $\delta > 0$, que l'on prend $< \eps$, tel que $|\varphi(s) - \varphi(t)| < \eps$ dès que $|s - t| < \delta$ ; puis une partition $\cP$ telle que $\SDs{f}{\cP} - \SDi{f}{\cP} < \delta^2$.`, fb: R`Le carré $\delta^2$ servira à contrôler la longueur des « mauvais » sous-intervalles.` },
            { v: 'non', t: R`Une partition $\cP$ telle que $\SDs{f}{\cP} - \SDi{f}{\cP} < \eps$.`, fb: R`Il faut un seuil lié à $\delta$ : le critère est appliqué avec $\delta^2$.` },
          ],
          ecrit: R`<i>Menu principal.</i> Soit $\eps > 0$. Par le théorème de Heine, $\varphi$ est uniformément continue sur $[c, d]$ : il existe $\delta > 0$ tel que $|\varphi(s) - \varphi(t)| < \eps$ dès que $s, t \in [c, d]$ et $|s - t| < \delta$ ; quitte à diminuer $\delta$, $\delta < \eps$. Comme $f \in \Rab$, le critère d'intégrabilité (appliqué avec $\delta^2 > 0$) fournit une partition $\cP = \{ x_0, \ldots, x_n \}$ telle que $\SDs{f}{\cP} - \SDi{f}{\cP} < \delta^2$. Notons $\ell_k := x_k - x_{k-1}$, $m_k$, $M_k$ les bornes de $f$ et $m_k'$, $M_k'$ celles de $\varphi \circ f$ sur $[x_{k-1}, x_k]$.`,
        },
        {
          q: R`Indices de $A := \{ k : M_k - m_k < \delta \}$ : que dire de $M_k' - m_k'$ ?`,
          options: [
            { v: 'ok', t: R`Pour $x, y \in [x_{k-1}, x_k]$, $|f(x) - f(y)| \leq M_k - m_k < \delta$, donc $\varphi(f(x)) - \varphi(f(y)) < \eps$ ; en passant au supremum en $x$ et à l'infimum en $y$, $M_k' - m_k' \leq \eps$.`, fb: R`Là où $f$ varie peu, $\varphi \circ f$ varie peu.` },
            { v: 'non', t: R`$M_k' - m_k' = \varphi(M_k) - \varphi(m_k)$.`, fb: R`Ce n'est pas vrai si $\varphi$ n'est pas monotone ; seul l'argument par la continuité uniforme marche.` },
          ],
          ecrit: R`<i>Indices de $A := \{ k : M_k - m_k < \delta \}$.</i> Soient $k \in A$ et $x, y \in [x_{k-1}, x_k]$. Comme $m_k \leq f(x), f(y) \leq M_k$, on a $|f(x) - f(y)| \leq M_k - m_k < \delta$, donc $\varphi(f(x)) - \varphi(f(y)) < \eps$. En prenant le supremum sur $x$, puis l'infimum sur $y$, on obtient $M_k' - m_k' \leq \eps$.`,
        },
        {
          q: R`Indices de $B := \{ k : M_k - m_k \geq \delta \}$ : on a $\delta \sum_{k \in B} \ell_k \leq \sum_k (M_k - m_k) \ell_k < \delta^2$. Majorez la longueur totale $\sum_{k \in B} \ell_k$. Tapez <code>d</code> pour $\delta$.`,
          saisie: {
            invite: R`$\sum_{k \in B} \ell_k <$`, vars: { d: ['d', 'delta'] }, noms: { d: R`\delta` },
            solution: 'd', faux: ['d^2', '1', 'd/2'],
            tests: [
              T.majore(R`$\sum_{k \in B} \ell_k \leq$ votre majorant, dans les cas permis par $\delta \sum_B \ell_k < \delta^2$`, (Z) => {
                const d = Z.u(1e-4, 1);
                return { d, _g: d * Z.parmi([0.9999, Z.r()]) };
              }, (c) => c._g, 300),
              T.fn(R`Votre majorant tend vers $0$ avec $\delta$`, () => ({}), (f) => {
                const v = f({ d: 1e-8 });
                return (Number.isFinite(v) && Math.abs(v) < 1e-4) || R`votre majorant ne devient pas petit avec $\delta$.`;
              }, 1),
            ],
          },
          ecrit: (l) => (l === R`\delta` ? '' : R`Votre majorant $` + l + R`$ est juste aussi ; les notes obtiennent la borne $\delta$. `) +
            R`<i>Indices de $B := \{ k : M_k - m_k \geq \delta \}$.</i> Pour $k \in B$, $M_k' - m_k' \leq 2K$, car $|\varphi \circ f| \leq K$. De plus, $\delta \sum_{k \in B} \ell_k \leq \sum_{k \in B} (M_k - m_k) \, \ell_k \leq \SDs{f}{\cP} - \SDi{f}{\cP} < \delta^2$. En divisant par $\delta > 0$, $\sum_{k \in B} \ell_k < \delta < \eps$ : la longueur totale des sous-intervalles de $B$ est inférieure à $\eps$.`,
          indice: R`Divisez l'inégalité par $\delta > 0$.`,
        },
        {
          q: R`<i>Dessert.</i> Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$\SDs{\varphi \circ f}{\cP} - \SDi{\varphi \circ f}{\cP} \leq \eps \sum_{k \in A} \ell_k + 2K \sum_{k \in B} \ell_k \leq \eps (b - a) + 2K\eps$ ; en remplaçant $\eps$ par $\frac{\eps}{2 (b - a + 2K)}$, l'écart devient $< \eps$.`, fb: R`Le critère d'intégrabilité donne $\varphi \circ f \in \Rab$.` },
            { v: 'non', t: R`Les sous-intervalles de $B$ ne comptent pas, car $\varphi \circ f$ y est bornée.`, fb: R`Ils comptent, mais leur longueur totale est petite : leur contribution est au plus $2K \eps$.` },
          ],
          ecrit: R`<i>Dessert.</i> En regroupant les indices, $\SDs{\varphi \circ f}{\cP} - \SDi{\varphi \circ f}{\cP} = \sum_{k \in A} (M_k' - m_k') \, \ell_k + \sum_{k \in B} (M_k' - m_k') \, \ell_k \leq \eps \sum_{k \in A} \ell_k + 2K \sum_{k \in B} \ell_k \leq \eps \, (b - a) + 2K\eps$. En remplaçant $\eps$ par $\eps / (2 (b - a + 2K))$, on obtient $\SDs{\varphi \circ f}{\cP} - \SDi{\varphi \circ f}{\cP} \leq \eps / 2 < \eps$. Comme $\eps > 0$ était arbitraire, $\varphi \circ f \in \Rab$. $\square$`,
        },
      ],
    },

    {
      id: 'corollaire-composition', section: '1.6', source: 'Notes', numero: 'Corollaire 1.34', titre: R`Valeur absolue, carré, produit`,
      enonce: R`Soient $f, g \in \Rab$. (a) $|f| \in \Rab$ et $\big| \int_a^b f \big| \leq \int_a^b |f|$ (inégalité triangulaire). (b) $f^2 \in \Rab$ et $f g \in \Rab$ (théorème du produit). (c) Si $f \geq \eta > 0$, alors $1/f \in \Rab$ ; si $f \geq 0$, alors $\sqrt{f} \in \Rab$.`,
      cadre: {
        hyp: [R`$f, g \in \Rab$`, R`en (c) : $f \geq \eta > 0$, ou $f \geq 0$`],
        pieges: [
          { t: R`$f$ et $g$ sont continues`, fb: R`Seule l'intégrabilité est supposée.` },
          { t: R`$\int_a^b f g = \int_a^b f \cdot \int_a^b g$`, fb: R`C'est faux en général, et ce n'est pas une hypothèse.` },
        ],
        but: R`(a) $|f| \in \Rab$ et $\big| \int_a^b f \big| \leq \int_a^b |f|$ ; (b) $f^2, fg \in \Rab$ ; (c) $1/f \in \Rab$ et $\sqrt{f} \in \Rab$ sous les hypothèses indiquées.`,
        autres: [
          { t: R`(b) $\int_a^b f g = \int_a^b f \cdot \int_a^b g$.`, fb: R`L'intégrale d'un produit n'est pas le produit des intégrales ($f = g = x$ sur $[0, 1]$ : $\frac{1}{3} \neq \frac{1}{4}$).` },
        ],
        noteBut: R`Les notes démontrent (a) et (b) ; (c) est laissé en exercice et suit la même méthode.`,
      },
      etapes: [
        {
          q: R`(a) Soit $K$ tel que $|f| \leq K$. Comment obtenir $|f| \in \Rab$ et l'inégalité triangulaire ?`,
          options: [
            { v: 'ok', t: R`$\varphi(t) := |t|$ est continue sur $[-K, K]$ : $|f| = \varphi \circ f \in \Rab$. Puis $-|f| \leq f \leq |f|$ donne $- \int_a^b |f| \leq \int_a^b f \leq \int_a^b |f|$.`, fb: R`Par monotonie et linéarité.` },
            { v: 'non', t: R`$|f| \in \Rab$ car $|f| \leq K$.`, fb: R`Une fonction bornée n'est pas forcément intégrable (Dirichlet).` },
          ],
          ecrit: R`Comme $f, g \in \Rab$, il existe $K$ tel que $|f| \leq K$ et $|g| \leq K$. (a) Posons $\varphi(t) := |t|$, continue sur $[-K, K]$ : par le théorème de composition, $|f| = \varphi \circ f \in \Rab$. De plus, $-|f| \leq f \leq |f|$ donne, par monotonie et linéarité, $- \int_a^b |f| \leq \int_a^b f \leq \int_a^b |f|$, c'est-à-dire $\big| \int_a^b f \big| \leq \int_a^b |f|$.`,
        },
        {
          q: R`(b) On obtient $f^2 \in \Rab$ avec $\varphi(t) := t^2$. Comment en déduire $f g \in \Rab$ ?`,
          options: [
            { v: 'ok', t: R`Par linéarité, $f \pm g \in \Rab$, donc $(f \pm g)^2 \in \Rab$, et $f g = \frac{1}{4} \big[ (f + g)^2 - (f - g)^2 \big] \in \Rab$.`, fb: R`Une identité algébrique ramène le produit à des carrés.` },
            { v: 'non', t: R`Avec $\varphi(t) := t \, g(t)$, continue.`, fb: R`La composition s'applique à une fonction $\varphi$ d'une variable réelle, appliquée aux valeurs de $f$ ; $t \, g(t)$ ne convient pas.` },
          ],
          ecrit: R`(b) Avec $\varphi(t) := t^2$, continue sur $[-K, K]$, on obtient $f^2 = \varphi \circ f \in \Rab$. Par linéarité, $f \pm g \in \Rab$, donc $(f \pm g)^2 \in \Rab$ par ce qui précède, et $f g = \frac{1}{4} \big[ (f + g)^2 - (f - g)^2 \big] \in \Rab$ par linéarité.`,
        },
        {
          q: R`(c) Quelles fonctions $\varphi$ utiliser ?`,
          options: [
            { v: 'ok', t: R`$\varphi(t) := \frac{1}{t}$, continue sur $[\eta, K]$, et $\varphi(t) := \sqrt{t}$, continue sur $[0, K]$.`, fb: R`L'hypothèse $f \geq \eta > 0$ garantit que $\frac{1}{t}$ est continue là où $f$ prend ses valeurs.` },
            { v: 'non', t: R`$\varphi(t) := \frac{1}{t}$, continue sur $[0, K]$.`, fb: R`$\frac{1}{t}$ n'est pas définie en $0$ : d'où l'hypothèse $f \geq \eta > 0$.` },
          ],
          ecrit: R`(c) De même, avec $\varphi(t) := 1/t$, continue sur $[\eta, K]$, et $\varphi(t) := \sqrt{t}$, continue sur $[0, K]$. $\square$`,
        },
      ],
    },

    {
      id: 'changement-variables', section: '1.6', source: 'Notes', numero: 'Théorème 1.35', titre: R`Changement de variables`,
      enonce: R`Soient $\varphi : [\alpha, \beta] \ra \bR$ dérivable, de dérivée $\varphi'$ continue sur $[\alpha, \beta]$, $J$ un intervalle contenant $\varphi([\alpha, \beta])$ et $f : J \ra \bR$ continue. Alors $\int_\alpha^\beta f \big( \varphi(t) \big) \, \varphi'(t) \, dt = \int_{\varphi(\alpha)}^{\varphi(\beta)} f(x) \, dx$.`,
      cadre: {
        hyp: [R`$\varphi : [\alpha, \beta] \ra \bR$ est dérivable, et $\varphi'$ est continue sur $[\alpha, \beta]$`, R`$J$ est un intervalle contenant $\varphi([\alpha, \beta])$, et $f : J \ra \bR$ est continue`],
        pieges: [
          { t: R`$\varphi$ est injective`, fb: R`Aucune injectivité n'est requise.` },
          { t: R`$\varphi(\alpha) < \varphi(\beta)$`, fb: R`L'ordre des bornes est quelconque : le théorème fondamental gère l'orientation.` },
        ],
        but: R`$\int_\alpha^\beta f \big( \varphi(t) \big) \, \varphi'(t) \, dt = \int_{\varphi(\alpha)}^{\varphi(\beta)} f(x) \, dx$.`,
        autres: [
          { t: R`$\int_\alpha^\beta f \big( \varphi(t) \big) \, dt = \int_{\varphi(\alpha)}^{\varphi(\beta)} f(x) \, dx$.`, fb: R`Il manque le facteur $\varphi'(t)$ (« $dx = \varphi'(t) \, dt$ »).` },
        ],
        noteBut: R`<i>Tactique :</i> montrer que $F \circ \varphi$, où $F$ est une primitive de $f$, est une primitive de $t \mapsto f(\varphi(t)) \, \varphi'(t)$, puis utiliser le TFC, première forme.`,
      },
      etapes: [
        {
          q: R`Sur quel intervalle construire une primitive de $f$ ?`,
          options: [
            { v: 'ok', t: R`$\varphi$ est continue : par les bornes atteintes et le TVI, $\varphi([\alpha, \beta]) = [c, d] \subseteq J$. Si $c < d$, $F(x) := \int_c^x f$ est une primitive de $f$ sur $[c, d]$ (Corollaire 1.30) ; si $c = d$, $\varphi$ est constante et les deux intégrales sont nulles.`, fb: R`C'est l'image de $\varphi$ qui compte.` },
            { v: 'non', t: R`Sur $[\alpha, \beta]$.`, fb: R`$f$ est évaluée en $\varphi(t)$ : il faut une primitive sur l'image de $\varphi$, contenue dans $J$.` },
          ],
          ecrit: R`<i>Une primitive de $f$.</i> La fonction $\varphi$ est continue sur $[\alpha, \beta]$. Par le théorème des bornes atteintes, elle y atteint un minimum $c$ et un maximum $d$ et, par le théorème des valeurs intermédiaires, $\varphi([\alpha, \beta]) = [c, d] \subseteq J$. Si $c = d$, alors $\varphi$ est constante, $\varphi' \equiv 0$ et les deux intégrales sont nulles. Supposons donc $c < d$. Comme $f$ est continue sur $[c, d]$, $F(x) := \int_c^x f$ est une primitive de $f$ sur $[c, d]$ (Corollaire 1.30).`,
        },
        {
          q: R`Que vaut la dérivée de $F \circ \varphi$ ?`,
          options: [
            { v: 'ok', t: R`Par la dérivation en chaîne, $(F \circ \varphi)'(t) = F'(\varphi(t)) \, \varphi'(t) = f(\varphi(t)) \, \varphi'(t)$, fonction continue (donc intégrable) : $F \circ \varphi$ en est une primitive.`, fb: R`Aux points où $\varphi(t) = c$ ou $d$, la dérivée de $F$ est latérale, et la règle reste valable.` },
            { v: 'non', t: R`$(F \circ \varphi)'(t) = f(\varphi(t))$.`, fb: R`Il manque le facteur $\varphi'(t)$ de la dérivation en chaîne.` },
          ],
          ecrit: R`<i>Dérivée de $F \circ \varphi$.</i> Par la règle de dérivation en chaîne, $F \circ \varphi$ est dérivable sur $[\alpha, \beta]$ et $(F \circ \varphi)'(t) = F'(\varphi(t)) \, \varphi'(t) = f(\varphi(t)) \, \varphi'(t)$. Cette fonction est continue sur $[\alpha, \beta]$, donc intégrable : $F \circ \varphi$ en est une primitive.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Par le TFC (première forme), $\int_\alpha^\beta f(\varphi(t)) \, \varphi'(t) \, dt = F(\varphi(\beta)) - F(\varphi(\alpha)) = \int_c^{\varphi(\beta)} f - \int_c^{\varphi(\alpha)} f = \int_{\varphi(\alpha)}^{\varphi(\beta)} f$.`, fb: R`La relation de Chasles et la convention d'orientation font le reste.` },
            { v: 'non', t: R`$F(\varphi(\beta)) - F(\varphi(\alpha)) = F(\beta) - F(\alpha)$.`, fb: R`$F$ est évaluée aux points $\varphi(\beta)$ et $\varphi(\alpha)$, pas en $\beta$ et $\alpha$.` },
          ],
          ecrit: R`<i>Conclusion.</i> Par le TFC première forme, puis par la définition de $F$ et la relation de Chasles, $\int_\alpha^\beta f(\varphi(t)) \, \varphi'(t) \, dt = F(\varphi(\beta)) - F(\varphi(\alpha)) = \int_c^{\varphi(\beta)} f - \int_c^{\varphi(\alpha)} f = \int_{\varphi(\alpha)}^{\varphi(\beta)} f(x) \, dx$. $\square$`,
        },
      ],
    },

    {
      id: 'integration-parties', section: '1.6', source: 'Notes', numero: 'Théorème 1.36', titre: R`Intégration par parties`,
      enonce: R`Soient $u, v : [a, b] \ra \bR$ dérivables telles que $u', v' \in \Rab$. Alors $u v'$ et $u' v$ sont intégrables et $\int_a^b u v' = u v \big|_a^b - \int_a^b u' v$.`,
      cadre: {
        hyp: [R`$u, v : [a, b] \ra \bR$ sont dérivables`, R`$u', v' \in \Rab$`],
        pieges: [
          { t: R`$u'$ et $v'$ sont continues`, fb: R`Seule leur intégrabilité est supposée.` },
          { t: R`$u v' \in \Rab$`, fb: R`C'est une partie de la conclusion.` },
        ],
        but: R`$u v', u' v \in \Rab$ et $\int_a^b u v' = u v \big|_a^b - \int_a^b u' v$.`,
        autres: [
          { t: R`$\int_a^b u v' = u v \big|_a^b + \int_a^b u' v$.`, fb: R`Le signe est $-$.` },
        ],
      },
      etapes: [
        {
          q: R`Pourquoi $u v'$ et $u' v$ sont-elles intégrables ?`,
          options: [
            { v: 'ok', t: R`$u$ et $v$ sont dérivables, donc continues, donc intégrables ; par le théorème du produit (Corollaire 1.34), $u v'$ et $u' v$ le sont, et $u' v + u v'$ aussi.`, fb: R`Le produit de deux fonctions intégrables est intégrable.` },
            { v: 'non', t: R`Parce que $u$ et $v$ sont dérivables.`, fb: R`Il faut aussi l'intégrabilité de $u'$ et $v'$, et le théorème du produit.` },
          ],
          ecrit: R`<i>Intégrabilité.</i> Comme $u$ et $v$ sont dérivables, elles sont continues et donc intégrables sur $[a, b]$. Par le théorème du produit, $u v'$ et $u' v$ sont intégrables et, par linéarité, $u' v + u v'$ aussi.`,
        },
        {
          q: R`Que vaut la dérivée de $H := u v$ ? Tapez <code>up</code> et <code>vp</code> pour $u'$ et $v'$, <code>u</code> et <code>v</code>.`,
          saisie: {
            invite: R`$H' =$`, vars: { up: ['up'], vp: ['vp'], u: ['u'], v: ['v'] }, noms: { up: `u'`, vp: `v'` },
            solution: 'up v + u vp', faux: ['up vp', 'up v - u vp', 'u vp'],
            tests: [
              T.egal(R`Votre expression égale $(u v)'$, par la règle du produit`, (Z) => ({ u: Z.u(-5, 5), v: Z.u(-5, 5), up: Z.u(-5, 5), vp: Z.u(-5, 5) }), (c) => c.up * c.v + c.u * c.vp, 200),
            ],
          },
          ecrit: R`<i>Formule.</i> La fonction $H := u v$ est dérivable sur $[a, b]$, avec $H' = u' v + u v'$.`,
          indice: R`La règle du produit.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$H$ est une primitive de $u' v + u v' \in \Rab$ : par le TFC (première forme), $\int_a^b (u' v + u v') = u(b) v(b) - u(a) v(a)$, d'où la formule par linéarité.`, fb: R`L'intégration par parties est la règle du produit, intégrée.` },
            { v: 'non', t: R`Par le changement de variables.`, fb: R`Le changement de variables correspond à la dérivation en chaîne ; ici, c'est la règle du produit.` },
          ],
          ecrit: R`Ainsi, $H$ est une primitive de $u' v + u v'$, et le TFC, première forme, donne $\int_a^b (u' v + u v') = u(b) v(b) - u(a) v(a) = u v \big|_a^b$, d'où, par linéarité, la formule d'intégration par parties. $\square$`,
        },
      ],
    },

    {
      id: 'parties-positive-negative', section: '1.6', source: 'Exercice T1', titre: R`Parties positive et négative`,
      enonce: R`Soit $f \in \Rab$. Montrer que les fonctions $f^+ := \max (f, 0)$ et $f^- := \max (-f, 0)$ sont intégrables et que $\int_a^b |f| = \int_a^b f^+ + \int_a^b f^-$.`,
      cadre: {
        hyp: [R`$f \in \Rab$`],
        pieges: [
          { t: R`$f \geq 0$`, fb: R`Le signe de $f$ est quelconque (sinon $f^- = 0$).` },
          { t: R`$f$ est continue`, fb: R`Seule l'intégrabilité est supposée.` },
        ],
        but: R`$f^+, f^- \in \Rab$ et $\int_a^b |f| = \int_a^b f^+ + \int_a^b f^-$.`,
        autres: [
          { t: R`$\int_a^b f = \int_a^b f^+ + \int_a^b f^-$.`, fb: R`C'est $f = f^+ - f^-$ ; la somme $f^+ + f^-$ donne $|f|$.` },
        ],
      },
      etapes: [
        {
          q: R`Exprimez $f^+(x) = \max (f(x), 0)$ à l'aide de $f(x)$ et de $|f(x)|$. Tapez <code>f</code> (et <code>|f|</code> pour la valeur absolue).`,
          saisie: {
            invite: R`$f^+ =$`, vars: { f: ['f'] },
            solution: '(f + |f|)/2', faux: ['(f - |f|)/2', '|f|', 'f'],
            tests: [
              T.egal(R`Votre expression égale $\max (f(x), 0)$`, (Z) => ({ f: Z.u(-10, 10) }), (c) => Math.max(c.f, 0), 200),
            ],
          },
          ecrit: R`Pour $u, v \in \bR$, $\max (u, v) = \frac{(u + v) + |u - v|}{2}$ et $\min (u, v) = \frac{(u + v) - |u - v|}{2}$. Ainsi, $f^+ = \frac{f + |f|}{2}$ et $f^- = \max (-f, 0) = - \min (f, 0) = \frac{|f| - f}{2}$.`,
          indice: R`$\max (u, v) = \frac{u + v + |u - v|}{2}$, avec $u = f(x)$ et $v = 0$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$|f| \in \Rab$ (Corollaire 1.34) ; par linéarité, $f^+ = \frac{1}{2} |f| + \frac{1}{2} f$ et $f^- = \frac{1}{2} |f| - \frac{1}{2} f$ sont intégrables, et $f^+ + f^- = |f|$ donne l'égalité.`, fb: R`Tout repose sur l'intégrabilité de $|f|$.` },
            { v: 'non', t: R`$f^+$ et $f^-$ sont continues, donc intégrables.`, fb: R`$f$ n'est pas supposée continue ; c'est le Corollaire 1.34 qui donne $|f| \in \Rab$.` },
          ],
          ecrit: R`Par le Corollaire 1.34 (a), $|f| \in \Rab$. Par linéarité, $f^+ = \frac{1}{2} |f| + \frac{1}{2} f$ et $f^- = \frac{1}{2} |f| - \frac{1}{2} f$ sont intégrables. Enfin, $f^+ + f^- = |f|$, donc, par linéarité, $\int_a^b |f| = \int_a^b f^+ + \int_a^b f^-$. $\square$`,
        },
      ],
    },

    {
      id: 'integrale-paire-impaire', section: '1.6', source: 'Exercice T2', titre: R`Fonctions paires et impaires`,
      enonce: R`Soit $f : [-a, a] \ra \bR$ continue. Montrer, par un changement de variables, que $\int_{-a}^a f = 0$ si $f$ est impaire et que $\int_{-a}^a f = 2 \int_0^a f$ si $f$ est paire.`,
      cadre: {
        hyp: [R`$f : [-a, a] \ra \bR$ est continue`, R`$f$ est impaire, ou paire, selon le cas`],
        pieges: [
          { t: R`$f \geq 0$`, fb: R`Le signe de $f$ est quelconque.` },
          { t: R`$f$ est dérivable`, fb: R`Seule la continuité est supposée.` },
        ],
        but: R`$\int_{-a}^a f = 0$ si $f$ est impaire, et $\int_{-a}^a f = 2 \int_0^a f$ si $f$ est paire.`,
        autres: [
          { t: R`$\int_{-a}^a f = 2 \int_0^a f$ pour toute $f$ continue.`, fb: R`Faux pour $f(x) = x$ : l'intégrale vaut $0$.` },
        ],
      },
      etapes: [
        {
          q: R`Quel changement de variables utiliser ?`,
          options: [
            { v: 'ok', t: R`$\varphi(t) := -t$ sur $[0, a]$ : $\int_0^a f(-t) \, (-1) \, dt = \int_0^{-a} f = - \int_{-a}^0 f$, d'où $\int_{-a}^0 f = \int_0^a f(-t) \, dt$.`, fb: R`La convention d'orientation intervient dans la dernière égalité.` },
            { v: 'non', t: R`$\varphi(t) := t + a$.`, fb: R`Une translation ne fait pas apparaître $f(-t)$ ; c'est la symétrie $t \mapsto -t$ qu'il faut.` },
          ],
          ecrit: R`Comme $f$ est continue sur $[-a, a]$, $\int_{-a}^a f = \int_{-a}^0 f + \int_0^a f$. Posons $\varphi(t) := -t$ pour $t \in [0, a]$ : $\varphi$ est dérivable, de dérivée $-1$ continue, et $\varphi([0, a]) = [-a, 0]$. Par le changement de variables, $\int_0^a f(\varphi(t)) \, \varphi'(t) \, dt = \int_0^{-a} f(x) \, dx = - \int_{-a}^0 f$, et le membre de gauche vaut $- \int_0^a f(-t) \, dt$. Ainsi, $\int_{-a}^0 f = \int_0^a f(-t) \, dt$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$\int_{-a}^a f = \int_0^a f(-t) \, dt + \int_0^a f$ : si $f$ est impaire, $f(-t) = -f(t)$ et l'intégrale est nulle ; si $f$ est paire, elle vaut $2 \int_0^a f$.`, fb: R`Les deux cas d'un coup.` },
            { v: 'non', t: R`Si $f$ est impaire, $f = 0$, donc l'intégrale est nulle.`, fb: R`Une fonction impaire n'est pas nulle ($f(x) = x$) ; ce sont les deux moitiés de l'intégrale qui se compensent.` },
          ],
          ecrit: R`Si $f$ est impaire, $\int_0^a f(-t) \, dt = - \int_0^a f$, d'où $\int_{-a}^a f = - \int_0^a f + \int_0^a f = 0$. Si $f$ est paire, $\int_0^a f(-t) \, dt = \int_0^a f$, d'où $\int_{-a}^a f = 2 \int_0^a f$. $\square$`,
        },
      ],
    },

    {
      id: 'dilatation', section: '1.6', source: 'Exercice T3', titre: R`Changement d'échelle`,
      enonce: R`Soient $f \in \Rab$ et $\lambda > 0$. Montrer que la fonction $h(x) := f(\lambda x)$ est intégrable sur $[a / \lambda, b / \lambda]$ et que $\int_{a/\lambda}^{b/\lambda} h = \frac{1}{\lambda} \int_a^b f$.`,
      cadre: {
        hyp: [R`$f \in \Rab$`, R`$\lambda > 0$`],
        pieges: [
          { t: R`$f$ est continue`, fb: R`Seule l'intégrabilité est supposée : le changement de variables (Théorème 1.35) ne s'applique pas directement.` },
          { t: R`$\lambda > 1$`, fb: R`Seulement $\lambda > 0$.` },
        ],
        but: R`$h \in \mathcal{R}[a / \lambda, b / \lambda]$ et $\int_{a/\lambda}^{b/\lambda} h = \frac{1}{\lambda} \int_a^b f$.`,
        autres: [
          { t: R`$\int_{a/\lambda}^{b/\lambda} h = \lambda \int_a^b f$.`, fb: R`Les longueurs sont divisées par $\lambda$ : le facteur est $\frac{1}{\lambda}$.` },
        ],
      },
      etapes: [
        {
          q: R`Soit $\cP = \{ x_0, \ldots, x_n \}$ une partition de $[a, b]$ et $\cP' := \{ x_k / \lambda \}$. Comment comparer les sommes de Darboux de $h$ (sur $\cP'$) et de $f$ (sur $\cP$) ?`,
          options: [
            { v: 'ok', t: R`$x \mapsto \lambda x$ envoie $[x_{k-1}/\lambda, x_k/\lambda]$ sur $[x_{k-1}, x_k]$ : $h$ et $f$ y ont les mêmes bornes, et les longueurs sont divisées par $\lambda$. Donc $\SDs{h}{\cP'} = \frac{1}{\lambda} \SDs{f}{\cP}$ et $\SDi{h}{\cP'} = \frac{1}{\lambda} \SDi{f}{\cP}$.`, fb: R`Les valeurs prises sont les mêmes, seules les longueurs changent.` },
            { v: 'non', t: R`Par le changement de variables $\varphi(t) = \lambda t$.`, fb: R`Le Théorème 1.35 demande $f$ continue ; ici, $f$ est seulement intégrable (il conclut lorsque $f$ est continue).` },
          ],
          ecrit: R`Posons $\tau(x) := \lambda x$, de sorte que $h = f \circ \tau$ ; comme $|f| \leq K$, on a $|h| \leq K$. Soit $\cP = \{ x_0, \ldots, x_n \}$ une partition de $[a, b]$ et $\cP' := \{ x / \lambda : x \in \cP \}$, partition de $[a / \lambda, b / \lambda]$ dont les sous-intervalles sont de longueur $\Dx{k} / \lambda$. La fonction $\tau$ envoie $[x_{k-1} / \lambda, x_k / \lambda]$ sur $[x_{k-1}, x_k]$ : $M_k(h) = M_k(f)$ et $m_k(h) = m_k(f)$. Par conséquent, $\SDs{h}{\cP'} = \frac{1}{\lambda} \SDs{f}{\cP}$ et $\SDi{h}{\cP'} = \frac{1}{\lambda} \SDi{f}{\cP}$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$\cP \mapsto \cP'$ est une bijection entre les partitions des deux intervalles : $U(h) = \frac{1}{\lambda} U(f)$ et $L(h) = \frac{1}{\lambda} L(f)$. Comme $L(f) = U(f)$, $h$ est intégrable et $\int h = \frac{1}{\lambda} \int_a^b f$.`, fb: R`Multiplier un ensemble par $\frac{1}{\lambda} > 0$ multiplie son infimum et son supremum.` },
            { v: 'non', t: R`Il suffit de l'avoir pour une partition.`, fb: R`Pour comparer $L(h)$ et $U(h)$, il faut toutes les partitions : d'où la bijection $\cP \mapsto \cP'$.` },
          ],
          ecrit: R`L'application $\cP \mapsto \cP'$ est une bijection de l'ensemble des partitions de $[a, b]$ sur celui des partitions de $[a / \lambda, b / \lambda]$. Multiplier tous les éléments d'un ensemble par $\frac{1}{\lambda} > 0$ multiplie son infimum et son supremum par $\frac{1}{\lambda}$ : $U(h) = \frac{1}{\lambda} U(f)$ et $L(h) = \frac{1}{\lambda} L(f)$. Comme $L(f) = U(f)$, on a $L(h) = U(h)$ : $h$ est intégrable et $\int_{a / \lambda}^{b / \lambda} h = \frac{1}{\lambda} \int_a^b f$. $\square$`,
        },
      ],
    },

    {
      id: 'symetrie-a-plus-b', section: '1.6', source: 'Exercice T4', titre: R`La symétrie $x \mapsto a + b - x$`,
      enonce: R`Soient $f \in \Rab$ et $g(x) := f(a + b - x)$ pour $x \in [a, b]$. Montrer que $g \in \Rab$ et que $\int_a^b g = \int_a^b f$.`,
      cadre: {
        hyp: [R`$f \in \Rab$`, R`$g(x) = f(a + b - x)$ pour $x \in [a, b]$`],
        pieges: [
          { t: R`$f$ est continue`, fb: R`Seule l'intégrabilité est supposée : le changement de variables ne s'applique pas directement.` },
          { t: R`$f$ est symétrique : $f(a + b - x) = f(x)$`, fb: R`Rien de tel : alors $g = f$ et il n'y aurait rien à montrer.` },
        ],
        but: R`$g \in \Rab$ et $\int_a^b g = \int_a^b f$.`,
        autres: [
          { t: R`$\int_a^b g = - \int_a^b f$.`, fb: R`La symétrie renverse l'intervalle sans changer les longueurs : le signe ne change pas.` },
        ],
      },
      etapes: [
        {
          q: R`Soit $\cP = \{ x_0 < \cdots < x_n \}$ et $\cP' := \{ a + b - x : x \in \cP \}$, de points $y_k := a + b - x_{n-k}$. Comment comparer les sommes de Darboux ?`,
          options: [
            { v: 'ok', t: R`$\sigma(x) := a + b - x$ envoie $[y_{k-1}, y_k]$ sur $[x_{n-k}, x_{n-k+1}]$, de même longueur : $M_k(g) = M_{n-k+1}(f)$ et, en réindexant ($j := n - k + 1$), $\SDs{g}{\cP'} = \SDs{f}{\cP}$ et $\SDi{g}{\cP'} = \SDi{f}{\cP}$.`, fb: R`La symétrie renverse l'ordre des sous-intervalles.` },
            { v: 'non', t: R`$M_k(g) = M_k(f)$ pour tout $k$.`, fb: R`L'ordre des sous-intervalles est renversé : le $k$-ième de $\cP'$ correspond au $(n - k + 1)$-ième de $\cP$.` },
          ],
          ecrit: R`Posons $\sigma(x) := a + b - x$, de sorte que $g = f \circ \sigma$ ; $\sigma$ est une bijection décroissante de $[a, b]$ sur lui-même. Soit $\cP = \{ x_0, \ldots, x_n \}$ et $\cP' := \sigma(\cP)$, de points $y_k := a + b - x_{n-k}$, avec $y_k - y_{k-1} = x_{n-k+1} - x_{n-k}$. La fonction $\sigma$ envoie $[y_{k-1}, y_k]$ sur $[x_{n-k}, x_{n-k+1}]$ : $M_k(g) = M_{n-k+1}(f)$ et $m_k(g) = m_{n-k+1}(f)$. En posant $j := n - k + 1$, $\SDs{g}{\cP'} = \sum_{j=1}^n M_j(f) \Dx{j} = \SDs{f}{\cP}$ et, de même, $\SDi{g}{\cP'} = \SDi{f}{\cP}$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$\cP \mapsto \cP'$ est une bijection (elle est sa propre réciproque) : les ensembles de sommes de $g$ et de $f$ coïncident, donc $U(g) = U(f)$ et $L(g) = L(f)$ ; ainsi $g \in \Rab$ et $\int_a^b g = \int_a^b f$.`, fb: R`La symétrie permute les partitions.` },
            { v: 'non', t: R`Par le changement de variables $\varphi(t) = a + b - t$.`, fb: R`Il demande $f$ continue ; ici, $f$ est seulement intégrable.` },
          ],
          ecrit: R`L'application $\cP \mapsto \cP'$ est une bijection de l'ensemble des partitions de $[a, b]$ sur lui-même (elle est sa propre réciproque). L'ensemble des sommes supérieures de $g$ coïncide donc avec celui de $f$ : $U(g) = U(f)$ ; de même, $L(g) = L(f)$. Comme $L(f) = U(f)$, $g$ est intégrable et $\int_a^b g = L(g) = L(f) = \int_a^b f$. $\square$`,
        },
      ],
    },

    {
      id: 'integrale-f-primitive', section: '1.6', source: 'Exercice T5', titre: R`$\int_a^b f F = \frac{1}{2} \big( F(b)^2 - F(a)^2 \big)$`,
      enonce: R`Soient $f : [a, b] \ra \bR$ continue et $F$ une primitive de $f$. Montrer que $\int_a^b f(x) F(x) \, dx = \frac{1}{2} \big( F(b)^2 - F(a)^2 \big)$.`,
      cadre: {
        hyp: [R`$f : [a, b] \ra \bR$ est continue`, R`$F$ est une primitive de $f$ sur $[a, b]$`],
        pieges: [
          { t: R`$F(x) = \int_a^x f$`, fb: R`$F$ est une primitive quelconque.` },
          { t: R`$F(a) = 0$`, fb: R`Rien de tel.` },
        ],
        but: R`$\int_a^b f F = \frac{1}{2} \big( F(b)^2 - F(a)^2 \big)$.`,
        autres: [
          { t: R`$\int_a^b f F = F(b)^2 - F(a)^2$.`, fb: R`Il manque le facteur $\frac{1}{2}$.` },
        ],
      },
      etapes: [
        {
          q: R`Quelle méthode ?`,
          options: [
            { v: 'ok', t: R`L'intégration par parties avec $u := F$ et $v := F$ ($u' = v' = f \in \Rab$) : $\int_a^b F f = F(b)^2 - F(a)^2 - \int_a^b f F$, d'où $2 \int_a^b f F = F(b)^2 - F(a)^2$.`, fb: R`L'intégrale cherchée apparaît des deux côtés.` },
            { v: 'detour', t: R`$G := \frac{1}{2} F^2$ est une primitive de $f F$ (règle du produit), et la formule du cégep conclut.`, fb: R`C'est juste : c'est la remarque du solutionnaire.` },
            { v: 'non', t: R`Le changement de variables $x = F(t)$.`, fb: R`$F$ n'est pas supposée injective, et ce n'est pas nécessaire : l'intégration par parties suffit.` },
          ],
          ecrit: R`Par définition, $F$ est dérivable sur $[a, b]$ et $F' = f$ ; comme $f$ est continue, $f \in \Rab$. Par intégration par parties avec $u := F$ et $v := F$, $\int_a^b F f = F(b)^2 - F(a)^2 - \int_a^b f F$. Il vient $2 \int_a^b f F = F(b)^2 - F(a)^2$, c'est-à-dire $\int_a^b f(x) F(x) \, dx = \frac{F(b)^2 - F(a)^2}{2}$. $\square$`,
        },
      ],
    },

    {
      id: 'aire-partagee', section: '1.6', source: 'Exercice T6', titre: R`Partager l'aire en deux`,
      enonce: R`Soit $f$ une fonction continue sur $[a, b]$ telle que $f \geq 0$ sur $[a, b]$. Montrer qu'il existe $c \in [a, b]$ tel que $\int_a^c f = \int_c^b f$.`,
      cadre: {
        hyp: [R`$f$ est continue sur $[a, b]$`, R`$f \geq 0$ sur $[a, b]$`],
        pieges: [
          { t: R`$f > 0$`, fb: R`Seulement $f \geq 0$.` },
          { t: R`$c = \frac{a + b}{2}$`, fb: R`Le milieu ne convient pas en général : c'est l'aire, pas l'intervalle, qu'on partage.` },
        ],
        but: R`Il existe $c \in [a, b]$ tel que $\int_a^c f = \int_c^b f$.`,
        autres: [
          { t: R`$\int_a^{(a+b)/2} f = \int_{(a+b)/2}^b f$.`, fb: R`Faux en général ($f(x) = x$ sur $[0, 1]$).` },
        ],
      },
      etapes: [
        {
          q: R`Posons $G(x) := \int_a^x f - \int_x^b f$. Exprimez $G(x)$ à l'aide de $F(x) := \int_a^x f$ et de $I := \int_a^b f$. Tapez <code>F</code> et <code>I</code>.`,
          saisie: {
            invite: R`$G(x) =$`, vars: { F: ['F'], I: ['I'] }, noms: { F: 'F(x)' },
            solution: '2F - I', faux: ['F - I', '2F + I', 'F'],
            tests: [
              T.egal(R`Votre expression égale $F(x) - \big( I - F(x) \big)$ (relation de Chasles)`, (Z) => ({ F: Z.u(-5, 5), I: Z.u(-5, 5) }), (c) => c.F - (c.I - c.F), 200),
            ],
          },
          ecrit: R`Posons $F(x) := \int_a^x f$ et $G(x) := \int_a^x f - \int_x^b f$. Par la relation de Chasles, $\int_x^b f = I - F(x)$, où $I := \int_a^b f$, de sorte que $G(x) = 2 F(x) - I$.`,
          indice: R`$\int_x^b f = \int_a^b f - \int_a^x f$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$G$ est continue (car $F$ l'est, Théorème 1.28), $G(a) = -I \leq 0$ et $G(b) = I \geq 0$ (positivité) : par le théorème des valeurs intermédiaires, $G(c) = 0$ pour un $c \in [a, b]$.`, fb: R`Remarque : $G(a) = -I$ et $G(b) = I$ sont toujours de signes opposés, si bien que l'hypothèse $f \geq 0$ n'est pas indispensable.` },
            { v: 'non', t: R`Par le théorème de Rolle appliqué à $G$.`, fb: R`Rien ne dit que $G(a) = G(b)$ ; c'est le théorème des valeurs intermédiaires qu'il faut.` },
          ],
          ecrit: R`La fonction $F$ est continue sur $[a, b]$ (Théorème 1.28), donc $G$ aussi. De plus, $G(a) = -I$ et $G(b) = I$, avec $I \geq 0$ par positivité : $G(a) \leq 0 \leq G(b)$. Par le théorème des valeurs intermédiaires, il existe $c \in [a, b]$ tel que $G(c) = 0$, c'est-à-dire $\int_a^c f = \int_c^b f$. $\square$`,
        },
      ],
    },
  ];

  (G.NIVEAUX = G.NIVEAUX || []).push(...NIVEAUX);
})(typeof window !== 'undefined' ? window : globalThis);
