/* Atelier des preuves — les niveaux de la section 1.5 (théorèmes fondamentaux du calcul) : les
   démonstrations des notes (diapo1-5.tex) et les exercices théoriques T1 à T3 (exo-sols1-5.tex).
   Même format que niveaux.js. */
(function (G) {
  'use strict';
  const R = String.raw;
  const { T } = G.Atelier;

  const NIVEAUX = [
    {
      id: 'tfc1', section: '1.5', source: 'Notes', numero: 'Théorème 1.26', titre: R`Théorème fondamental du calcul, première forme`,
      enonce: R`Soient $f \in \Rab$ et $F : [a, b] \ra \bR$ continue. On suppose qu'il existe un ensemble fini $E \subseteq [a, b]$ tel que $F$ est dérivable en tout point $x \in [a, b] \setminus E$, avec $F'(x) = f(x)$. Alors $\int_a^b f = F(b) - F(a)$.`,
      cadre: {
        hyp: [R`$f \in \Rab$`, R`$F : [a, b] \ra \bR$ est continue`, R`$E \subseteq [a, b]$ est fini, et $F'(x) = f(x)$ pour tout $x \in [a, b] \setminus E$`],
        pieges: [
          { t: R`$F$ est dérivable sur $[a, b]$`, fb: R`Pas forcément aux points de $E$ : c'est tout l'intérêt de cette forme du théorème.` },
          { t: R`$f$ est continue sur $[a, b]$`, fb: R`Seule l'intégrabilité est supposée.` },
        ],
        but: R`$\int_a^b f = F(b) - F(a)$.`,
        autres: [
          { t: R`$F$ est une primitive de $f$ sur $[a, b]$.`, fb: R`Ce n'est pas supposé, ni démontré : $F$ peut ne pas être dérivable aux points de $E$.` },
          { t: R`$F(x) = \int_a^x f$ pour tout $x$.`, fb: R`À une constante près, c'est vrai, mais l'énoncé ne porte que sur $F(b) - F(a)$.` },
        ],
        noteBut: R`<i>But :</i> montrer que $L(f) \leq F(b) - F(a) \leq U(f)$.`,
      },
      etapes: [
        {
          q: R`Soit $\cP = \{ x_0, \ldots, x_n \}$ une partition contenant $E$. Que donne le théorème des accroissements finis sur $[x_{k-1}, x_k]$ ?`,
          options: [
            { v: 'ok', t: R`$F$ est continue sur $[x_{k-1}, x_k]$ et dérivable sur $(x_{k-1}, x_k)$, qui ne contient aucun point de $E$ : il existe $t_k \in (x_{k-1}, x_k)$ tel que $F(x_k) - F(x_{k-1}) = f(t_k) \, (x_k - x_{k-1})$.`, fb: R`C'est pourquoi la partition contient $E$.` },
            { v: 'non', t: R`$F(x_k) - F(x_{k-1}) = f(x_k) \, (x_k - x_{k-1})$.`, fb: R`Le point intermédiaire $t_k$ n'est pas forcément $x_k$.` },
            { v: 'non', t: R`$F(x_k) - F(x_{k-1}) = \int_{x_{k-1}}^{x_k} f$.`, fb: R`C'est ce qu'on veut démontrer, sur un sous-intervalle.` },
          ],
          ecrit: R`<i>But :</i> montrer que $L(f) \leq F(b) - F(a) \leq U(f)$. Soit $\cP = \{ x_0, \ldots, x_n \}$ une partition de $[a, b]$ contenant $E$. Sur chaque $[x_{k-1}, x_k]$, la fonction $F$ est continue et dérivable sur $(x_{k-1}, x_k)$, qui ne contient aucun point de $E$. Par le théorème des accroissements finis, il existe $t_k \in (x_{k-1}, x_k)$ tel que $F(x_k) - F(x_{k-1}) = F'(t_k) \Dx{k} = f(t_k) \Dx{k}$.`,
        },
        {
          q: R`Comment encadrer $F(b) - F(a)$ ?`,
          options: [
            { v: 'ok', t: R`Comme $m_k \leq f(t_k) \leq M_k$, en sommant, $\SDi{f}{\cP} \leq \sum_k \big( F(x_k) - F(x_{k-1}) \big) \leq \SDs{f}{\cP}$, et la somme télescopique vaut $F(b) - F(a)$.`, fb: R`Les accroissements finis transforment $F(b) - F(a)$ en une somme de Riemann.` },
            { v: 'non', t: R`$F(b) - F(a) = \SR{f}{\pP}$, donc $F(b) - F(a) = \int_a^b f$.`, fb: R`Une somme de Riemann n'est pas l'intégrale ; elle est seulement encadrée par les sommes de Darboux.` },
          ],
          ecrit: R`Comme $m_k \leq f(t_k) \leq M_k$, en sommant sur $k$, on obtient $\SDi{f}{\cP} \leq \sum_{k=1}^n \big( F(x_k) - F(x_{k-1}) \big) \leq \SDs{f}{\cP}$. La somme est télescopique : $\SDi{f}{\cP} \leq F(b) - F(a) \leq \SDs{f}{\cP}$.`,
        },
        {
          q: R`Et pour une partition quelconque $\cP'$ ?`,
          options: [
            { v: 'ok', t: R`On applique ce qui précède à $\cP := \cP' \cup E$ : par le Lemme 1.3, $\SDi{f}{\cP'} \leq \SDi{f}{\cP} \leq F(b) - F(a) \leq \SDs{f}{\cP} \leq \SDs{f}{\cP'}$. Donc $L(f) \leq F(b) - F(a) \leq U(f)$, et ces deux nombres valent $\int_a^b f$.`, fb: R`Le nombre $F(b) - F(a)$ est coincé entre toutes les sommes de Darboux.` },
            { v: 'non', t: R`Il suffit de l'avoir fait pour une partition.`, fb: R`Pour comparer à $L(f)$ et $U(f)$, il faut l'encadrement pour <i>toutes</i> les partitions.` },
          ],
          ecrit: R`Si $\cP'$ est une partition quelconque, on applique ce qui précède à $\cP := \cP' \cup E$. Par le lemme sur les raffinements, $\SDi{f}{\cP'} \leq \SDi{f}{\cP} \leq F(b) - F(a) \leq \SDs{f}{\cP} \leq \SDs{f}{\cP'}$. En prenant le supremum à gauche et l'infimum à droite, $L(f) \leq F(b) - F(a) \leq U(f)$. Comme $L(f) = U(f) = \int_a^b f$, on conclut que $\int_a^b f = F(b) - F(a)$. $\square$`,
        },
      ],
    },

    {
      id: 'formule-cegep', section: '1.5', source: 'Notes', numero: 'Corollaire 1.27', titre: R`La formule du cégep`,
      enonce: R`Si $F$ est une primitive sur $[a, b]$ d'une fonction $f \in \Rab$, alors $\int_a^b f = F(b) - F(a)$.`,
      cadre: {
        hyp: [R`$f \in \Rab$`, R`$F$ est une primitive de $f$ sur $[a, b]$`],
        pieges: [
          { t: R`$f$ est continue`, fb: R`Seule l'intégrabilité est supposée.` },
          { t: R`$F(x) = \int_a^x f$`, fb: R`$F$ est une primitive quelconque.` },
        ],
        but: R`$\int_a^b f = F(b) - F(a)$.`,
        autres: [
          { t: R`$F' = f$ sur $[a, b]$.`, fb: R`C'est la définition d'une primitive : l'hypothèse.` },
        ],
      },
      etapes: [
        {
          q: R`Comment le déduire du Théorème 1.26 ?`,
          options: [
            { v: 'ok', t: R`Avec $E = \emptyset$ : une primitive est dérivable sur $[a, b]$, donc continue, avec $F' = f$.`, fb: R`Toutes les hypothèses du Théorème 1.26 sont satisfaites.` },
            { v: 'non', t: R`Il faut d'abord montrer que $f$ est continue.`, fb: R`Le Théorème 1.26 ne demande que $f \in \Rab$.` },
          ],
          ecrit: R`C'est le Théorème 1.26 avec $E = \emptyset$ : une primitive est dérivable, donc continue. $\square$`,
        },
      ],
    },

    {
      id: 'integrale-indefinie-lipschitz', section: '1.5', source: 'Notes', numero: 'Théorème 1.28', titre: R`L'intégrale indéfinie est lipschitzienne`,
      enonce: R`Soient $f \in \Rab$ et $F(x) := \int_a^x f$. Si $|f(x)| \leq K$ pour tout $x \in [a, b]$, où $K > 0$, alors $|F(y) - F(x)| \leq K \, |y - x|$ pour tous $x, y \in [a, b]$. En particulier, $F$ est (uniformément) continue sur $[a, b]$.`,
      cadre: {
        hyp: [R`$f \in \Rab$ et $F(x) := \int_a^x f$`, R`$|f(x)| \leq K$ pour tout $x \in [a, b]$, où $K > 0$`],
        pieges: [
          { t: R`$f$ est continue`, fb: R`Seule l'intégrabilité est supposée ; $F$ sera continue quand même : l'intégration régularise.` },
          { t: R`$F$ est dérivable`, fb: R`Pas forcément ($f = \operatorname{sgn}$ donne $F(x) = |x| - 1$, non dérivable en $0$).` },
        ],
        but: R`$|F(y) - F(x)| \leq K \, |y - x|$ pour tous $x, y$ ; et $F$ est uniformément continue sur $[a, b]$.`,
        autres: [
          { t: R`$F$ est dérivable, avec $|F'| \leq K$.`, fb: R`$F$ n'est pas forcément dérivable.` },
          { t: R`$|F(x)| \leq K$ pour tout $x$.`, fb: R`Faux en général : $|F(x)| \leq K (x - a)$.` },
        ],
      },
      etapes: [
        {
          q: R`Pourquoi $|F(y) - F(x)| \leq K |y - x|$ ?`,
          options: [
            { v: 'ok', t: R`Par Chasles, $F(y) - F(x) = \int_x^y f$, et le Théorème 1.24 donne $\big| \int_x^y f \big| \leq K |y - x|$.`, fb: R`Les deux outils viennent de la section 1.4.` },
            { v: 'non', t: R`Par le théorème des accroissements finis appliqué à $F$.`, fb: R`$F$ n'est pas forcément dérivable.` },
          ],
          ecrit: R`Supposons que $|f(x)| \leq K$ pour tout $x \in [a, b]$. Par la relation de Chasles, $F(y) - F(x) = \int_x^y f$. Par le Théorème 1.24, $\big| \int_x^y f \big| \leq K \, |y - x|$.`,
        },
        {
          q: R`Pour la continuité uniforme, soit $\eps > 0$. Quel $\delta > 0$ choisir pour que $|x - y| < \delta$ entraîne $|F(x) - F(y)| < \eps$ ? Tapez-le en fonction de <code>eps</code> et <code>K</code>.`,
          saisie: {
            invite: R`$\delta =$`, vars: { eps: ['eps', 'epsilon'], K: ['K'] }, noms: { eps: R`\eps` },
            solution: 'eps/(K + 1)', faux: ['eps', 'K eps', 'eps/(K - 1)'],
            tests: [
              T.vrai(R`$\delta > 0$ et $K \delta \leq \eps$, pour tous $\eps > 0$ et $K > 0$`, (Z) => ({ eps: Z.u(0.001, 5), K: Z.parmi([Z.u(0.01, 1), Z.u(1, 50)]) }),
                (v, c) => (Number.isFinite(v) && v > 0 && c.K * v <= c.eps * (1 + 1e-12)) || (!(v > 0) ? R`votre nombre n'est pas $> 0$.` : R`on aurait seulement $|F(x) - F(y)| < K \delta$, qui peut dépasser $\eps$.`), 300),
            ],
          },
          ecrit: (l) => (l === R`\frac{\eps}{K + 1}` ? '' : R`Tout $\delta > 0$ tel que $K \delta \leq \eps$ convient, par exemple $\delta := ` + l + R`$ ; les notes prennent $\frac{\eps}{K + 1}$. `) +
            R`Pour la continuité uniforme, soit $\eps > 0$. Posons $\delta := \eps / (K + 1)$. Soient $x, y \in [a, b]$ tels que $|x - y| < \delta$. Alors $|F(x) - F(y)| \leq K |y - x| < K \delta < \eps$. Ainsi, $F$ est uniformément continue. $\square$`,
          indice: R`Il faut $K \delta \leq \eps$.`,
        },
      ],
    },

    {
      id: 'tfc2', section: '1.5', source: 'Notes', numero: 'Théorème 1.29', titre: R`Théorème fondamental du calcul, deuxième forme`,
      enonce: R`Soient $f \in \Rab$ et $F(x) := \int_a^x f$. Si $f$ est continue en un point $c \in [a, b]$, alors $F$ est dérivable en $c$ et $F'(c) = f(c)$ (dérivée à droite si $c = a$, à gauche si $c = b$).`,
      cadre: {
        hyp: [R`$f \in \Rab$ et $F(x) := \int_a^x f$`, R`$f$ est continue en $c \in [a, b]$`],
        pieges: [
          { t: R`$f$ est continue sur $[a, b]$`, fb: R`Seulement au point $c$.` },
          { t: R`$F$ est dérivable sur $[a, b]$`, fb: R`C'est faux en général, et seule la dérivabilité en $c$ est en jeu.` },
        ],
        but: R`$F$ est dérivable en $c$ et $F'(c) = f(c)$.`,
        autres: [
          { t: R`$F$ est continue en $c$.`, fb: R`C'est vrai (Théorème 1.28), mais bien plus faible.` },
          { t: R`$F'(x) = f(x)$ pour tout $x \in [a, b]$.`, fb: R`Seulement au point $c$, où $f$ est continue.` },
        ],
        noteBut: R`On démontre la limite à droite, pour $c \in [a, b)$ ; la limite à gauche se traite de même (exercice).`,
      },
      etapes: [
        {
          q: R`Soit $\eps > 0$. Par continuité de $f$ en $c$, on prend $\eta > 0$ tel que $|f(x) - f(c)| < \theta$ dès que $|x - c| < \eta$. On obtiendra $\big| \frac{F(x) - F(c)}{x - c} - f(c) \big| \leq \theta$. Quel $\theta$ choisir ? Tapez-le en fonction de <code>eps</code>.`,
          saisie: {
            invite: R`$\theta =$`, vars: { eps: ['eps', 'epsilon'] }, noms: { eps: R`\eps` },
            solution: 'eps/2', faux: ['eps', '2 eps', '0'],
            tests: [
              T.vrai(R`$0 < \theta < \eps$, pour tout $\eps > 0$`, (Z) => ({ eps: Z.parmi([Z.u(1e-4, 0.01), Z.u(0.01, 1), Z.u(1, 50)]) }),
                (v, c) => (v > 0 && v < c.eps * (1 - 1e-12)) || (v <= 0 ? R`votre nombre n'est pas $> 0$.` : R`on obtiendrait seulement un écart $\leq \theta$, et $\theta \geq \eps$ : il faut $\theta < \eps$.`), 300),
            ],
          },
          ecrit: (l) => R`<i>But :</i> pour tout $\eps > 0$, un $\delta > 0$ tel que $c < x < c + \delta$ entraîne $\big| \frac{F(x) - F(c)}{x - c} - f(c) \big| < \eps$. Soit $\eps > 0$. ` +
            (l === R`\frac{\eps}{2}` ? '' : R`Tout $\theta$ tel que $0 < \theta < \eps$ convient, par exemple $\theta := ` + l + R`$ ; les notes prennent $\eps / 2$. `) +
            R`Par continuité de $f$ en $c$, il existe $\eta > 0$ tel que $|f(x) - f(c)| < \eps / 2$ pour tout $x \in [a, b]$ avec $|x - c| < \eta$. Prenons $\delta > 0$ tel que $\delta < \eta$.`,
          indice: R`Le passage par l'intégrale donne une inégalité large : il faut $\theta < \eps$.`,
        },
        {
          q: R`Soit $x$ tel que $c < x < c + \delta$. Comment encadrer $F(x) - F(c)$ ?`,
          options: [
            { v: 'ok', t: R`$F(x) - F(c) = \int_c^x f$ (Chasles) ; comme $f(c) - \frac{\eps}{2} < f(t) < f(c) + \frac{\eps}{2}$ pour $c \leq t \leq x$, la monotonie donne $\big( f(c) - \frac{\eps}{2} \big)(x - c) \leq \int_c^x f \leq \big( f(c) + \frac{\eps}{2} \big)(x - c)$.`, fb: R`On intègre l'encadrement donné par la continuité.` },
            { v: 'non', t: R`$F(x) - F(c) = f(c)(x - c)$.`, fb: R`Ce n'est vrai que si $f$ est constante entre $c$ et $x$ ; on a seulement un encadrement.` },
          ],
          ecrit: R`Soit $x$ tel que $c < x < c + \delta$. Alors $F(x) - F(c) = \int_a^x f - \int_a^c f = \int_c^x f$. Par continuité, $f(c) - \eps/2 < f(t) < f(c) + \eps/2$ pour $c \leq t \leq x$. Par monotonie de l'intégrale, $\big( f(c) - \eps/2 \big) (x - c) \leq \int_c^x f \leq \big( f(c) + \eps/2 \big) (x - c)$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`En divisant par $x - c > 0$ : $\big| \frac{F(x) - F(c)}{x - c} - f(c) \big| \leq \frac{\eps}{2} < \eps$ ; donc $\lim_{x \ra c^+} \frac{F(x) - F(c)}{x - c} = f(c)$.`, fb: R`La limite à gauche se traite de la même façon.` },
            { v: 'non', t: R`En divisant par $x - c$, on obtient l'égalité $\frac{F(x) - F(c)}{x - c} = f(c)$.`, fb: R`On n'a qu'un encadrement, à $\frac{\eps}{2}$ près.` },
          ],
          ecrit: R`Ce qui fournit $- \eps/2 \leq \frac{F(x) - F(c)}{x - c} - f(c) \leq \eps/2$, d'où $\big| \frac{F(x) - F(c)}{x - c} - f(c) \big| \leq \eps/2 < \eps$. Ainsi, $\lim_{x \ra c^+} \frac{F(x) - F(c)}{x - c} = f(c)$. $\square$`,
        },
      ],
    },

    {
      id: 'primitive-continue', section: '1.5', source: 'Notes', numero: 'Corollaire 1.30', titre: R`Toute fonction continue possède une primitive`,
      enonce: R`Soit $f : [a, b] \ra \bR$ continue. (a) La fonction $F(x) := \int_a^x f$ est une primitive de $f$ sur $[a, b]$ ; en particulier, toute fonction continue sur $[a, b]$ possède une primitive. (b) Si $G$ est une primitive quelconque de $f$ sur $[a, b]$, alors $\int_a^b f = G(b) - G(a)$.`,
      cadre: {
        hyp: [R`$f : [a, b] \ra \bR$ est continue`, R`en (b) : $G$ est une primitive de $f$ sur $[a, b]$`],
        pieges: [
          { t: R`$F$ est une primitive de $f$`, fb: R`C'est la conclusion de (a).` },
          { t: R`$G = F$`, fb: R`$G$ est une primitive quelconque : elle diffère de $F$ d'une constante.` },
        ],
        but: R`(a) $F$ est une primitive de $f$ sur $[a, b]$ ; (b) $\int_a^b f = G(b) - G(a)$.`,
        autres: [
          { t: R`(a) $F$ est continue ; (b) $G$ est continue.`, fb: R`C'est bien plus faible : (a) affirme que $F' = f$.` },
        ],
      },
      etapes: [
        {
          q: R`(a) Pourquoi $F$ est-elle une primitive de $f$ ?`,
          options: [
            { v: 'ok', t: R`Le Théorème 1.29 s'applique en chaque point $c \in [a, b]$, puisque $f$ est continue partout : $F'(c) = f(c)$ (dérivées latérales aux extrémités).`, fb: R`C'est la deuxième forme, en tout point.` },
            { v: 'non', t: R`Par le Théorème 1.26.`, fb: R`La première forme calcule une intégrale à partir d'une primitive ; ici, on construit la primitive.` },
          ],
          ecrit: R`(a) Le Théorème 1.29 s'applique en chaque point $c \in [a, b]$, puisque $f$ est continue partout.`,
        },
        {
          q: R`(b) Pourquoi $\int_a^b f = G(b) - G(a)$ ?`,
          options: [
            { v: 'ok', t: R`Les primitives $F$ et $G$ diffèrent d'une constante, donc $G(b) - G(a) = F(b) - F(a) = \int_a^b f$.`, fb: R`C'est la démonstration des notes.` },
            { v: 'detour', t: R`Par le Corollaire 1.27 : $f$ est continue, donc intégrable, et $G$ en est une primitive.`, fb: R`C'est juste ; les notes passent par la constante qui sépare $F$ et $G$.` },
            { v: 'non', t: R`Parce que $G = F$.`, fb: R`$G$ diffère de $F$ d'une constante, qui disparaît dans la différence $G(b) - G(a)$.` },
          ],
          ecrit: R`(b) Les primitives $F$ et $G$ diffèrent d'une constante, donc $G(b) - G(a) = F(b) - F(a) = \int_a^b f$. $\square$`,
        },
      ],
    },

    {
      id: 'bornes-variables', section: '1.5', source: 'Notes', numero: 'Théorème 1.31', titre: R`Dérivée d'une intégrale à bornes variables`,
      enonce: R`Si $f$ est continue sur $[a, b]$ et $u, v : J \ra [a, b]$ sont dérivables sur un intervalle $J$, alors, pour $x \in J$, $\frac{d}{dx} \int_{u(x)}^{v(x)} f(t) \, dt = f \big( v(x) \big) v'(x) - f \big( u(x) \big) u'(x)$.`,
      cadre: {
        hyp: [R`$f$ est continue sur $[a, b]$`, R`$u, v : J \ra [a, b]$ sont dérivables sur l'intervalle $J$`],
        pieges: [
          { t: R`$u(x) \leq v(x)$ pour tout $x$`, fb: R`L'ordre des bornes est quelconque : la convention d'orientation s'en occupe.` },
          { t: R`$f$ est dérivable`, fb: R`Seule la continuité de $f$ est supposée.` },
        ],
        but: R`$\frac{d}{dx} \int_{u(x)}^{v(x)} f(t) \, dt = f \big( v(x) \big) v'(x) - f \big( u(x) \big) u'(x)$ pour $x \in J$.`,
        autres: [
          { t: R`$\frac{d}{dx} \int_{u(x)}^{v(x)} f(t) \, dt = f \big( v(x) \big) - f \big( u(x) \big)$.`, fb: R`Il manque les facteurs $v'(x)$ et $u'(x)$ de la dérivation en chaîne.` },
        ],
      },
      etapes: [
        {
          q: R`Comment récrire $\int_{u(x)}^{v(x)} f$ ?`,
          options: [
            { v: 'ok', t: R`Par Chasles, $\int_{u(x)}^{v(x)} f = \int_a^{v(x)} f - \int_a^{u(x)} f = F \big( v(x) \big) - F \big( u(x) \big)$, avec $F(y) := \int_a^y f$.`, fb: R`Le point de base $a$ est dans $[a, b]$.` },
            { v: 'non', t: R`$\int_{u(x)}^{v(x)} f = \int_0^{v(x)} f - \int_0^{u(x)} f$.`, fb: R`Le point $0$ n'est pas forcément dans $[a, b]$, où $f$ est définie : il faut un point de base de $[a, b]$, par exemple $a$.` },
          ],
          ecrit: R`Par la relation de Chasles, $\int_{u(x)}^{v(x)} f = \int_a^{v(x)} f - \int_a^{u(x)} f = F \big( v(x) \big) - F \big( u(x) \big)$, avec $F(y) := \int_a^y f$. Comme $f$ est continue sur $[a, b]$, on a $F' = f$ sur $[a, b]$ (Corollaire 1.30).`,
        },
        {
          q: R`Dérivez $F \big( v(x) \big) - F \big( u(x) \big)$. Tapez <code>fv</code> et <code>fu</code> pour $f \big( v(x) \big)$ et $f \big( u(x) \big)$, <code>vp</code> et <code>up</code> pour $v'(x)$ et $u'(x)$.`,
          saisie: {
            invite: R`$\frac{d}{dx} \Big( F \big( v(x) \big) - F \big( u(x) \big) \Big) =$`, vars: { fv: ['fv'], fu: ['fu'], vp: ['vp'], up: ['up'] }, noms: { fv: R`f \big( v(x) \big)`, fu: R`f \big( u(x) \big)`, vp: `v'(x)`, up: `u'(x)` },
            solution: 'fv vp - fu up', faux: ['fv - fu', 'fv up - fu vp', 'vp - up'],
            tests: [
              T.egal(R`Votre expression égale la dérivée, par la règle de dérivation en chaîne`, (Z) => ({ fv: Z.u(-5, 5), fu: Z.u(-5, 5), vp: Z.u(-5, 5), up: Z.u(-5, 5) }), (c) => c.fv * c.vp - c.fu * c.up, 200),
            ],
          },
          ecrit: R`Ainsi, par la règle de dérivation en chaîne, $\frac{d}{dx} \int_{u(x)}^{v(x)} f(t) \, dt = F' \big( v(x) \big) v'(x) - F' \big( u(x) \big) u'(x) = f \big( v(x) \big) v'(x) - f \big( u(x) \big) u'(x)$. $\square$`,
          indice: R`$\big( F \circ v \big)'(x) = F' \big( v(x) \big) \, v'(x)$.`,
        },
      ],
    },

    {
      id: 'theoreme-moyenne', section: '1.5', source: 'Notes', numero: 'Théorème 1.32', titre: R`Théorème de la moyenne`,
      enonce: R`Si $f : [a, b] \ra \bR$ est continue sur $[a, b]$, alors il existe $c \in (a, b)$ tel que $\int_a^b f = f(c) \, (b - a)$.`,
      cadre: {
        hyp: [R`$f : [a, b] \ra \bR$ est continue sur $[a, b]$`],
        pieges: [
          { t: R`$f \geq 0$`, fb: R`Le signe de $f$ est quelconque.` },
          { t: R`$f$ est dérivable`, fb: R`Seule la continuité est supposée.` },
        ],
        but: R`Il existe $c \in (a, b)$ tel que $\int_a^b f = f(c) \, (b - a)$.`,
        autres: [
          { t: R`Pour tout $c \in (a, b)$, $\int_a^b f = f(c) \, (b - a)$.`, fb: R`Ce serait dire que $f$ est constante ; l'énoncé affirme l'existence d'un point.` },
        ],
      },
      etapes: [
        {
          q: R`Quelle fonction introduire ?`,
          options: [
            { v: 'ok', t: R`$F(x) := \int_a^x f$, dérivable sur $[a, b]$ avec $F' = f$ (Corollaire 1.30).`, fb: R`L'intégrale devient un accroissement de $F$.` },
            { v: 'non', t: R`$G(x) := f(x) (b - a)$.`, fb: R`Cette fonction ne fait pas apparaître l'intégrale.` },
          ],
          ecrit: R`Supposons que $f$ est continue sur $[a, b]$. Par le Corollaire 1.30, $F(x) := \int_a^x f$ est dérivable sur $[a, b]$ avec $F' = f$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Par le théorème des accroissements finis, il existe $c \in (a, b)$ tel que $F(b) - F(a) = F'(c) (b - a)$, c'est-à-dire $\int_a^b f = f(c) (b - a)$.`, fb: R`Une fonction continue atteint sa valeur moyenne.` },
            { v: 'non', t: R`Par le théorème de Rolle appliqué à $F$.`, fb: R`Rolle demande $F(a) = F(b)$, ce qui n'est pas le cas en général ; ce sont les accroissements finis.` },
          ],
          ecrit: R`Par le théorème des accroissements finis, il existe $c \in (a, b)$ tel que $F(b) - F(a) = F'(c) (b - a)$, c'est-à-dire $\int_a^b f = f(c) (b - a)$. $\square$`,
        },
      ],
    },

    {
      id: 'integrales-egales-nulle', section: '1.5', source: 'Exercice T1', titre: R`Deux intégrales égales`,
      enonce: R`Soit $f : [0, 1] \ra \bR$ continue telle que $\int_0^x f = \int_x^1 f$ pour tout $x \in [0, 1]$. Montrer que $f \equiv 0$.`,
      cadre: {
        hyp: [R`$f : [0, 1] \ra \bR$ est continue`, R`$\int_0^x f = \int_x^1 f$ pour tout $x \in [0, 1]$`],
        pieges: [
          { t: R`$\int_0^1 f = 0$ seulement`, fb: R`L'hypothèse vaut pour tout $x$ ; c'est bien plus fort.` },
          { t: R`$f \geq 0$`, fb: R`Le signe de $f$ n'est pas supposé.` },
        ],
        but: R`$f(x) = 0$ pour tout $x \in [0, 1]$.`,
        autres: [
          { t: R`$\int_0^1 f = 0$.`, fb: R`C'est une conséquence (avec $x = 1$), pas le but.` },
        ],
      },
      etapes: [
        {
          q: R`Posons $F(x) := \int_0^x f$. Que devient l'hypothèse ?`,
          options: [
            { v: 'ok', t: R`Par Chasles, $\int_x^1 f = F(1) - F(x)$ : l'hypothèse s'écrit $F(x) = F(1) - F(x)$, donc $F(x) = \frac{F(1)}{2}$ pour tout $x$ : $F$ est constante.`, fb: R`C'est l'indication : une primitive de $f$ est constante.` },
            { v: 'non', t: R`$F(x) = F(1)$ pour tout $x$.`, fb: R`L'hypothèse donne $2 F(x) = F(1)$.` },
          ],
          ecrit: R`Posons $F(x) := \int_0^x f$ pour $x \in [0, 1]$. Par le Corollaire 1.30, $F$ est une primitive de $f$ sur $[0, 1]$. Par la relation de Chasles, $\int_x^1 f = F(1) - F(x)$ ; l'hypothèse s'écrit donc $F(x) = F(1) - F(x)$, c'est-à-dire $F(x) = \frac{F(1)}{2}$ pour tout $x \in [0, 1]$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$F$ est constante, donc $F' = 0$ ; comme $F' = f$, on a $f(x) = 0$ pour tout $x \in [0, 1]$.`, fb: R`Y compris aux extrémités, avec les dérivées latérales.` },
            { v: 'non', t: R`$F$ est constante, donc $f$ est constante.`, fb: R`$f = F'$ est la dérivée d'une constante : elle est nulle.` },
          ],
          ecrit: R`La fonction $F$ est constante sur $[0, 1]$, de sorte que $F'(x) = 0$ pour tout $x \in [0, 1]$ (dérivées latérales comprises). Ainsi $f(x) = F'(x) = 0$ pour tout $x \in [0, 1]$, c'est-à-dire $f \equiv 0$. $\square$`,
        },
      ],
    },

    {
      id: 'moyenne-locale', section: '1.5', source: 'Exercice T2', titre: R`Moyenne sur un petit intervalle`,
      enonce: R`Soit $f : [a, b] \ra \bR$ continue. Montrer que $\lim_{h \ra 0^+} \frac{1}{h} \int_x^{x + h} f = f(x)$ pour tout $x \in [a, b)$.`,
      cadre: {
        hyp: [R`$f : [a, b] \ra \bR$ est continue`],
        pieges: [
          { t: R`$f$ est dérivable`, fb: R`Seule la continuité est supposée.` },
          { t: R`$x = a$`, fb: R`Le point $x \in [a, b)$ est quelconque.` },
        ],
        but: R`$\lim_{h \ra 0^+} \frac{1}{h} \int_x^{x + h} f = f(x)$ pour tout $x \in [a, b)$.`,
        autres: [
          { t: R`$\frac{1}{h} \int_x^{x + h} f = f(x)$ pour tout $h > 0$.`, fb: R`Ce n'est vrai qu'à la limite.` },
        ],
      },
      etapes: [
        {
          q: R`Avec $F(y) := \int_a^y f$, que vaut $\frac{1}{h} \int_x^{x + h} f$ pour $0 < h \leq b - x$ ?`,
          options: [
            { v: 'ok', t: R`$\frac{F(x + h) - F(x)}{h}$, par Chasles : c'est un taux d'accroissement de $F$.`, fb: R`La limite cherchée est une dérivée à droite.` },
            { v: 'non', t: R`$F(x + h) - F(x)$.`, fb: R`Il reste le facteur $\frac{1}{h}$.` },
          ],
          ecrit: R`Posons $F(y) := \int_a^y f$ et fixons $x \in [a, b)$. Pour $0 < h \leq b - x$, la relation de Chasles donne $\int_x^{x + h} f = F(x + h) - F(x)$, d'où $\frac{1}{h} \int_x^{x + h} f = \frac{F(x + h) - F(x)}{h}$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Par le TFC (deuxième forme), $F$ est dérivable en $x$ et $F'(x) = f(x)$ (dérivée à droite si $x = a$) : le taux d'accroissement tend vers $f(x)$.`, fb: R`C'est la première solution du solutionnaire.` },
            { v: 'detour', t: R`Directement : $\big| \frac{1}{h} \int_x^{x + h} f - f(x) \big| = \big| \frac{1}{h} \int_x^{x + h} (f(t) - f(x)) \, dt \big| \leq \eps$ dès que $h < \delta$, par continuité en $x$ et le Théorème 1.24.`, fb: R`C'est juste : c'est la seconde solution, qui refait la preuve du TFC.` },
            { v: 'non', t: R`Par le théorème de la moyenne, $\frac{1}{h} \int_x^{x+h} f = f(x)$.`, fb: R`Le théorème de la moyenne donne $f(c_h)$ pour un $c_h$ entre $x$ et $x + h$, pas $f(x)$ (même si cela mène aussi au résultat par continuité).` },
          ],
          ecrit: R`Comme $f$ est continue en $x$, le théorème fondamental (deuxième forme) affirme que $F$ est dérivable en $x$ et que $F'(x) = f(x)$, la dérivée étant à droite lorsque $x = a$. Ainsi, $\lim_{h \ra 0^+} \frac{1}{h} \int_x^{x + h} f = \lim_{h \ra 0^+} \frac{F(x + h) - F(x)}{h} = F'(x) = f(x)$. $\square$`,
        },
      ],
    },

    {
      id: 'integrale-nulle-zero', section: '1.5', source: 'Exercice T3', titre: R`Intégrale nulle, fonction qui s'annule`,
      enonce: R`Soit $f : [a, b] \ra \bR$ continue telle que $\int_a^b f = 0$. Montrer qu'il existe $c \in (a, b)$ tel que $f(c) = 0$.`,
      cadre: {
        hyp: [R`$f : [a, b] \ra \bR$ est continue`, R`$\int_a^b f = 0$`],
        pieges: [
          { t: R`$f \geq 0$`, fb: R`Le signe de $f$ n'est pas supposé (sinon, $f$ serait nulle partout, Théorème 1.20).` },
          { t: R`$f(a) = 0$`, fb: R`Rien de tel.` },
        ],
        but: R`Il existe $c \in (a, b)$ tel que $f(c) = 0$.`,
        autres: [
          { t: R`$f(x) = 0$ pour tout $x$.`, fb: R`C'est faux en général ($x - \frac12$ sur $[0, 1]$).` },
        ],
      },
      etapes: [
        {
          q: R`Quel théorème appliquer ?`,
          options: [
            { v: 'ok', t: R`Le théorème de la moyenne : il existe $c \in (a, b)$ tel que $\int_a^b f = f(c) (b - a)$ ; comme $\int_a^b f = 0$ et $b - a > 0$, on a $f(c) = 0$.`, fb: R`C'est la première solution.` },
            { v: 'detour', t: R`Le théorème de Rolle, appliqué à $F(x) := \int_a^x f$ : $F(a) = 0 = F(b)$, d'où $c \in (a, b)$ avec $f(c) = F'(c) = 0$.`, fb: R`C'est juste : c'est la deuxième solution du solutionnaire.` },
            { v: 'non', t: R`Le Théorème 1.20 : $f$ est continue d'intégrale nulle, donc nulle.`, fb: R`Le Théorème 1.20 suppose $f \geq 0$, ce qui n'est pas le cas ici.` },
          ],
          ecrit: R`Comme $f$ est continue sur $[a, b]$, le théorème de la moyenne fournit $c \in (a, b)$ tel que $\int_a^b f = f(c) \, (b - a)$. Par hypothèse, le membre de gauche est nul. Comme $b - a > 0$, on obtient $f(c) = 0$. $\square$`,
        },
      ],
    },
  ];

  (G.NIVEAUX = G.NIVEAUX || []).push(...NIVEAUX);
})(typeof window !== 'undefined' ? window : globalThis);
