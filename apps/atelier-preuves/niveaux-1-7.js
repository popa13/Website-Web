/* Atelier des preuves — les niveaux de la section 1.7 (logarithme, exponentielle et puissances
   réelles) : les démonstrations des notes (diapo1-7.tex), les exercices théoriques T1 à T5
   (exo-sols1-7.tex) et trois démonstrations de l'annexe sur les fonctions trigonométriques
   (Théorèmes 1.43, 1.45 et 1.46). Même format que niveaux.js. */
(function (G) {
  'use strict';
  const R = String.raw;
  const { T } = G.Atelier;

  const NIVEAUX = [
    {
      id: 'log-derivee', section: '1.7', source: 'Notes', numero: 'Théorème 1.37', titre: R`Dérivée du logarithme`,
      enonce: R`La fonction $\log x := \int_1^x \frac{dt}{t}$ est dérivable sur $(0, \infty)$ et $(\log)'(x) = \frac{1}{x}$ pour tout $x > 0$. En particulier, $\log$ est continue et strictement croissante sur $(0, \infty)$.`,
      cadre: {
        hyp: [], aucune: R`Aucune : l'énoncé porte sur la fonction $\log$, définie par une intégrale.`,
        pieges: [
          { t: R`$\log$ est dérivable`, fb: R`C'est la conclusion.` },
          { t: R`$\log$ est la réciproque de $\exp$`, fb: R`Dans ce cours, $\exp$ est définie après, comme réciproque du logarithme : on ne peut pas l'utiliser ici.` },
        ],
        but: R`Pour tout $x_0 > 0$, $\log$ est dérivable en $x_0$ et $(\log)'(x_0) = \frac{1}{x_0}$ ; puis $\log$ est continue et strictement croissante.`,
        autres: [
          { t: R`$\log$ est continue sur $(0, \infty)$, sans plus.`, fb: R`C'est une conséquence ; le but principal est la dérivabilité, avec la valeur de la dérivée.` },
          { t: R`$\log (xy) = \log x + \log y$.`, fb: R`C'est le théorème suivant (équation fonctionnelle).` },
        ],
      },
      etapes: [
        {
          q: R`Soit $x_0 > 0$. Sur quel intervalle travailler ?`,
          options: [
            { v: 'ok', t: R`Sur $[a, b]$, avec $0 < a < \min \{ 1, x_0 \}$ et $b > \max \{ 1, x_0 \}$ : $f(t) := \frac{1}{t}$ y est continue, et $1$ et $x_0$ sont dans $(a, b)$.`, fb: R`Le point $x_0$ doit être intérieur, pour obtenir une vraie dérivée.` },
            { v: 'non', t: R`Sur $[1, x_0]$.`, fb: R`Si $x_0 < 1$, cet intervalle n'a pas de sens ; et $x_0$ en serait une extrémité, où l'on n'obtiendrait qu'une dérivée latérale.` },
            { v: 'non', t: R`Sur $[0, x_0 + 1]$.`, fb: R`$\frac{1}{t}$ n'est ni définie en $0$, ni bornée près de $0$.` },
          ],
          ecrit: R`Soit $x_0 > 0$. Choisissons $0 < a < \min \{ 1, x_0 \}$ et $b > \max \{ 1, x_0 \}$, et posons $f(t) := 1/t$. La fonction $f$ est continue sur $[a, b]$ et donc $f \in \Rab$.`,
        },
        {
          q: R`Comment relier $\log$ à une primitive de $f$ ?`,
          options: [
            { v: 'ok', t: R`$F(x) := \int_a^x f$ est une primitive de $f$ sur $[a, b]$ (Corollaire 1.30) et, par Chasles, $\log x = \int_1^x f = F(x) - F(1)$ ; donc $(\log)'(x_0) = F'(x_0) = \frac{1}{x_0}$.`, fb: R`Le logarithme diffère d'une primitive par une constante.` },
            { v: 'non', t: R`$\log x = F(x)$.`, fb: R`$F$ part de $a$, pas de $1$ : il faut soustraire $F(1)$.` },
          ],
          ecrit: R`Par le corollaire du théorème fondamental (deuxième forme), $F(x) := \int_a^x f$ est une primitive de $f$ sur $[a, b]$. Par la relation de Chasles, pour tout $x \in [a, b]$, $\log x = \int_1^x f = \int_a^x f - \int_a^1 f = F(x) - F(1)$. Ainsi, $\log$ est dérivable en $x_0 \in (a, b)$ et $(\log)'(x_0) = F'(x_0) = f(x_0) = 1/x_0$.`,
        },
        {
          q: R`Pourquoi $\log$ est-elle continue et strictement croissante ?`,
          options: [
            { v: 'ok', t: R`Dérivable entraîne continue ; et $(\log)'(x) = \frac{1}{x} > 0$ sur l'intervalle $(0, \infty)$ (corollaire du théorème des accroissements finis).`, fb: R`C'est le signe de la dérivée qui compte.` },
            { v: 'non', t: R`Parce que $\log x > 0$ pour tout $x > 0$.`, fb: R`C'est faux pour $0 < x < 1$ ; c'est le signe de la dérivée qui compte.` },
          ],
          ecrit: R`Une fonction dérivable est continue et $(\log)' > 0$ entraîne que $\log$ est strictement croissante. $\square$`,
        },
      ],
    },

    {
      id: 'log-equation', section: '1.7', source: 'Notes', numero: 'Théorème 1.38', titre: R`Équation fonctionnelle du logarithme`,
      enonce: R`Pour tous $x, y > 0$ et tout $n \in \bZ$ : (a) $\log (xy) = \log x + \log y$ ; (b) $\log (1/x) = - \log x$ et $\log (x/y) = \log x - \log y$ ; (c) $\log (x^n) = n \log x$.`,
      cadre: {
        hyp: [R`$x, y > 0$`, R`$n \in \bZ$`],
        pieges: [
          { t: R`$x, y > 1$`, fb: R`Seulement $x, y > 0$.` },
          { t: R`$n \in \bN$`, fb: R`L'entier $n$ peut être négatif.` },
        ],
        but: R`Les égalités (a), (b) et (c).`,
        autres: [
          { t: R`$\log (x + y) = \log x + \log y$.`, fb: R`Le logarithme transforme les produits en sommes, pas les sommes.` },
          { t: R`$\log (x^n) = (\log x)^n$.`, fb: R`L'exposant sort en facteur.` },
        ],
        noteBut: R`Les notes démontrent (a), puis en déduisent (b) ; l'énoncé (c) est l'exercice T1.`,
      },
      etapes: [
        {
          q: R`(a) Fixons $y > 0$. Quelle fonction de $x$ étudier ?`,
          options: [
            { v: 'ok', t: R`$g(x) := \log (xy) - \log x$ : par la dérivation en chaîne, $g'(x) = y \cdot \frac{1}{xy} - \frac{1}{x} = 0$, donc $g$ est constante sur l'intervalle $(0, \infty)$.`, fb: R`Une dérivée nulle sur un intervalle donne une fonction constante.` },
            { v: 'non', t: R`$g(x) := \log (xy)$.`, fb: R`Sa dérivée $\frac{1}{x}$ n'est pas nulle ; il faut lui retrancher $\log x$.` },
          ],
          ecrit: R`(a) Soit $y > 0$ et posons $g(x) := \log (xy) - \log x$ pour $x > 0$. Par la règle de dérivation en chaîne, $g'(x) = y \cdot \frac{1}{xy} - \frac{1}{x} = 0$ pour tout $x > 0$. Ainsi, $g$ est constante sur $(0, \infty)$.`,
        },
        {
          q: R`Que vaut la constante $g(1)$ ? Tapez-la en fonction de <code>y</code>.`,
          saisie: {
            invite: R`$g(1) =$`, vars: { y: ['y'] },
            solution: 'log(y)', faux: ['0', 'y', 'log(y) + 1'],
            tests: [
              T.egal(R`Votre expression égale $\log (1 \cdot y) - \log 1$`, (Z) => ({ y: Z.parmi([Z.u(0.02, 1), Z.u(1, 50)]) }), (c) => Math.log(c.y), 200),
            ],
          },
          ecrit: R`Pour tout $x > 0$, $g(x) = g(1) = \log y - \log 1 = \log y$, c'est-à-dire $\log (xy) = \log x + \log y$.`,
          indice: R`$\log 1 = 0$.`,
        },
        {
          q: R`(b) Comment en déduire $\log (1/x) = - \log x$ ?`,
          options: [
            { v: 'ok', t: R`Par (a) avec $y = \frac{1}{x}$ : $\log x + \log \frac{1}{x} = \log 1 = 0$ ; puis $\log \frac{x}{y} = \log \big( x \cdot \frac{1}{y} \big) = \log x - \log y$.`, fb: R`Tout découle de (a).` },
            { v: 'non', t: R`$\log \frac{1}{x} = \frac{1}{\log x}$.`, fb: R`Le logarithme d'un inverse est l'opposé du logarithme, pas son inverse.` },
          ],
          ecrit: R`(b) Par (a) avec $y = 1/x$, nous avons $\log x + \log (1/x) = \log \big( x \cdot \frac{1}{x} \big) = \log 1 = 0$, donc $\log (1/x) = - \log x$. Ensuite, par (a) et ce qui précède, $\log (x/y) = \log \big( x \cdot \frac{1}{y} \big) = \log x + \log (1/y) = \log x - \log y$. L'énoncé (c) est l'exercice T1. $\square$`,
        },
      ],
    },

    {
      id: 'log-bijection', section: '1.7', source: 'Notes', numero: 'Théorème 1.39', titre: R`Bijectivité du logarithme`,
      enonce: R`La fonction $\log$ est une bijection strictement croissante de $(0, \infty)$ sur $\bR$. De plus, $\lim_{x \ra + \infty} \log x = + \infty$ et $\lim_{x \ra 0^+} \log x = - \infty$.`,
      cadre: {
        hyp: [], aucune: R`Aucune : l'énoncé porte sur la fonction $\log$.`,
        pieges: [
          { t: R`$\log$ est surjective`, fb: R`C'est une partie de la conclusion.` },
          { t: R`$\log$ est la réciproque de $\exp$`, fb: R`L'exponentielle se définit grâce à ce théorème : on ne peut pas l'utiliser.` },
        ],
        but: R`$\log : (0, \infty) \ra \bR$ est bijective, $\lim_{x \ra + \infty} \log x = + \infty$ et $\lim_{x \ra 0^+} \log x = - \infty$.`,
        autres: [
          { t: R`$\log$ est strictement croissante.`, fb: R`C'est déjà acquis (Théorème 1.37) ; il reste la surjectivité et les limites.` },
          { t: R`$\log$ est bornée.`, fb: R`C'est le contraire : ses limites sont infinies.` },
        ],
      },
      etapes: [
        {
          q: R`<i>Préliminaire.</i> Pourquoi $\log 2 \geq \frac{1}{2}$ ?`,
          options: [
            { v: 'ok', t: R`$\frac{1}{t} \geq \frac{1}{2}$ sur $[1, 2]$ : par monotonie, $\log 2 = \int_1^2 \frac{dt}{t} \geq \frac{1}{2}$. Puis $\log (2^n) = n \log 2 \geq \frac{n}{2}$ et $\log (2^{-n}) \leq - \frac{n}{2}$.`, fb: R`L'équation fonctionnelle multiplie l'inégalité.` },
            { v: 'non', t: R`Parce que $2 \geq e^{1/2}$.`, fb: R`Ni $e$ ni l'exponentielle ne sont encore définis.` },
          ],
          ecrit: R`<i>Préliminaire.</i> Comme $1/t \geq 1/2$ sur $[1, 2]$, la monotonie de l'intégrale donne $\log 2 \geq \frac{1}{2}$. Par l'équation fonctionnelle, $\log (2^n) = n \log 2 \geq n/2$ et $\log (2^{-n}) = - n \log 2 \leq - n/2$ pour $n \in \bN$.`,
        },
        {
          q: R`<i>Surjectivité.</i> Soit $y \in \bR$. Comment trouver $x > 0$ tel que $\log x = y$ ?`,
          options: [
            { v: 'ok', t: R`On prend $n \in \bN$ avec $- \frac{n}{2} \leq y \leq \frac{n}{2}$ (propriété archimédienne) : $\log (2^{-n}) \leq y \leq \log (2^n)$, et le théorème des valeurs intermédiaires sur $[2^{-n}, 2^n]$ fournit $x$.`, fb: R`Le préliminaire encadre $y$ par deux valeurs de $\log$.` },
            { v: 'non', t: R`On pose $x := \exp y$.`, fb: R`L'exponentielle n'existe pas encore : elle sera définie grâce à cette surjectivité.` },
            { v: 'non', t: R`Par le théorème des valeurs intermédiaires sur $(0, \infty)$.`, fb: R`Il faut un intervalle fermé borné où $\log$ prend des valeurs de part et d'autre de $y$ : d'où le préliminaire.` },
          ],
          ecrit: R`<i>Bijection.</i> Soit $y \in \bR$. Par la propriété archimédienne, il existe $n \in \bN$ tel que $- n/2 \leq y \leq n/2$, donc $\log (2^{-n}) \leq y \leq \log (2^n)$. Comme $\log$ est continue sur $[2^{-n}, 2^n]$, le théorème des valeurs intermédiaires fournit un $x > 0$ tel que $\log x = y$. Donc, la fonction $\log$ est surjective. Elle est injective, étant strictement croissante.`,
        },
        {
          q: R`<i>Limites.</i> Pourquoi $\lim_{x \ra + \infty} \log x = + \infty$ ?`,
          options: [
            { v: 'ok', t: R`Par croissance, $\log x \geq \frac{n}{2}$ dès que $x \geq 2^n$ ; de même, $\log x \leq - \frac{n}{2}$ dès que $0 < x \leq 2^{-n}$.`, fb: R`Le préliminaire donne des valeurs aussi grandes (ou aussi petites) qu'on veut.` },
            { v: 'non', t: R`Parce que $\log$ est strictement croissante.`, fb: R`Une fonction strictement croissante peut être bornée ; il faut le préliminaire.` },
          ],
          ecrit: R`<i>Valeur des limites.</i> Comme $\log$ est croissante, $\log x \geq n/2$ dès que $x \geq 2^n$, et $\log x \leq - n/2$ dès que $0 < x \leq 2^{-n}$. On obtient alors les deux limites. $\square$`,
        },
      ],
    },

    {
      id: 'exp-proprietes', section: '1.7', source: 'Notes', numero: 'Théorème 1.40', titre: R`Propriétés de l'exponentielle`,
      enonce: R`L'exponentielle, $\exp : \bR \ra (0, \infty)$, est la réciproque du logarithme. (a) $\exp$ est une bijection continue et strictement croissante de $\bR$ vers $(0, \infty)$ ; (b) $\exp (x + y) = \exp x \cdot \exp y$, $\exp (-x) = 1 / \exp x$ et $\exp (nx) = (\exp x)^n$ pour $x, y \in \bR$ et $n \in \bZ$ ; (c) $\exp$ est dérivable sur $\bR$ et $\exp' = \exp$ ; (d) $\lim_{x \ra + \infty} \exp x = + \infty$ et $\lim_{x \ra -\infty} \exp x = 0$ ; (e) $\exp x \geq 1 + x$ pour tout $x \in \bR$, avec égalité seulement pour $x = 0$.`,
      cadre: {
        hyp: [], aucune: R`Aucune : l'énoncé porte sur la réciproque $\exp$ du logarithme.`,
        pieges: [
          { t: R`$\exp' = \exp$`, fb: R`C'est l'énoncé (c), à démontrer.` },
          { t: R`$\exp x = \sum_{n \geq 0} \frac{x^n}{n!}$`, fb: R`Les séries entières viennent au chapitre 4 ; ici, $\exp$ est la réciproque du logarithme.` },
        ],
        but: R`Les énoncés (a) à (e).`,
        autres: [
          { t: R`$\exp (x + y) = \exp x + \exp y$.`, fb: R`L'exponentielle transforme les sommes en produits.` },
          { t: R`Seulement (c) : $\exp' = \exp$.`, fb: R`Il faut les cinq énoncés.` },
        ],
        noteBut: R`On déduit les cinq énoncés des propriétés du logarithme et des théorèmes sur la fonction réciproque (MPU1045), dans l'ordre.`,
      },
      etapes: [
        {
          q: R`(a) La bijectivité et la stricte croissance de $\exp$ viennent de celles de $\log$. Comment obtenir la continuité en $x_0 \in \bR$ ?`,
          options: [
            { v: 'ok', t: R`Avec $a := \exp (x_0 - 1)$ et $b := \exp (x_0 + 1)$ : $\log$ est continue et strictement croissante sur $[a, b]$, donc sa réciproque est continue sur $[\log a, \log b] = [x_0 - 1, x_0 + 1]$ (théorème sur la continuité de la fonction réciproque).`, fb: R`Le point $x_0$ est à l'intérieur de cet intervalle.` },
            { v: 'non', t: R`Par le théorème fondamental du calcul.`, fb: R`$\exp$ n'est pas définie par une intégrale : c'est la réciproque d'une fonction continue strictement croissante.` },
          ],
          ecrit: R`(a) <i>Bijection.</i> Par le théorème sur la bijectivité du logarithme, $\log$ est une bijection de $(0, \infty)$ sur $\bR$ ; sa réciproque $\exp$ est donc une bijection de $\bR$ sur $(0, \infty)$. <i>Stricte croissance.</i> Soient $x < y$ dans $\bR$, $u := \exp x$ et $v := \exp y$. Si nous avions $u \geq v$, alors, $\log$ étant croissante, $x = \log u \geq \log v = y$, ce qui contredit $x < y$. Donc, $\exp x < \exp y$. <i>Continuité.</i> Soit $x_0 \in \bR$. Posons $a := \exp (x_0 - 1)$ et $b := \exp (x_0 + 1)$, de sorte que $0 < a < b$ et $\log a = x_0 - 1 < x_0 < x_0 + 1 = \log b$. Le logarithme est continu et strictement croissant sur $[a, b]$. Par le théorème sur la continuité de la fonction réciproque (MPU1045), $\exp$ est continue sur $[\log a, \log b]$, donc en $x_0$.`,
        },
        {
          q: R`(b) Soient $x, y \in \bR$. Comment montrer que $\exp (x + y) = \exp x \cdot \exp y$ ?`,
          options: [
            { v: 'ok', t: R`$\log (\exp x \cdot \exp y) = \log (\exp x) + \log (\exp y) = x + y = \log \big( \exp (x + y) \big)$, et $\log$ est injective.`, fb: R`Tout repose sur l'équation fonctionnelle du logarithme.` },
            { v: 'non', t: R`$\exp (x + y) = \exp x + \exp y$, par linéarité.`, fb: R`L'exponentielle n'est pas linéaire : elle transforme les sommes en produits.` },
          ],
          ecrit: R`(b) Soient $x, y \in \bR$. Par l'équation fonctionnelle, $\log (\exp x \cdot \exp y) = \log (\exp x) + \log (\exp y) = x + y = \log \big( \exp (x + y) \big)$. Comme $\log$ est injective, $\exp x \cdot \exp y = \exp (x + y)$. Ensuite, $\exp x \cdot \exp (-x) = \exp (x - x) = \exp 0 = 1$, d'où $\exp (-x) = 1 / \exp x$. Enfin, pour $n \in \bZ$, l'énoncé (c) de l'équation fonctionnelle donne $\log \big( (\exp x)^n \big) = n \log (\exp x) = nx = \log \big( \exp (nx) \big)$, donc $(\exp x)^n = \exp (nx)$ par injectivité de $\log$.`,
        },
        {
          q: R`(c) Par le théorème sur la dérivabilité de la fonction réciproque, $\exp' (x_0) = \frac{1}{(\log)' (\exp x_0)}$. Simplifiez : tapez <code>E</code> pour $\exp x_0$.`,
          saisie: {
            invite: R`$\exp' (x_0) =$`, vars: { E: ['E'] }, noms: { E: R`\exp x_0` },
            solution: 'E', faux: ['1/E', '1', 'log(E)'],
            tests: [
              T.egal(R`Votre expression égale $\frac{1}{1 / \exp x_0}$`, (Z) => ({ E: Z.parmi([Z.u(0.01, 1), Z.u(1, 50)]) }), (c) => c.E, 200),
            ],
          },
          ecrit: R`(c) Soit $x_0 \in \bR$ et soient $a, b$ comme en (a). Le logarithme est continu et strictement croissant sur $[a, b]$ et dérivable sur $(a, b)$, avec $(\log)'(t) = 1/t \neq 0$. Par le théorème sur la dérivabilité de la fonction réciproque (MPU1045), $\exp$ est dérivable sur $(\log a, \log b) \ni x_0$ et $\exp' (x_0) = \frac{1}{(\log)' (\exp x_0)} = \frac{1}{1 / \exp x_0} = \exp x_0$.`,
          indice: R`$(\log)'(t) = \frac{1}{t}$, évalué en $t = \exp x_0$.`,
        },
        {
          q: R`(d) Soit $M > 0$. Pour quels $x$ a-t-on $\exp x > M$ ?`,
          options: [
            { v: 'ok', t: R`Pour $x > \log M$, par stricte croissance : $\exp x > \exp (\log M) = M$. De même, $0 < \exp x < \eps$ pour $x < \log \eps$.`, fb: R`La réciproque fournit directement le seuil.` },
            { v: 'non', t: R`Pour $x < \log M$.`, fb: R`C'est l'inverse : $\exp$ est croissante.` },
          ],
          ecrit: R`(d) Soit $M > 0$. Pour $x > \log M$, la stricte croissance donne $\exp x > \exp (\log M) = M$. Ainsi, $\lim_{x \ra + \infty} \exp x = + \infty$. Soit $\eps > 0$. Pour $x < \log \eps$, nous avons $0 < \exp x < \exp (\log \eps) = \eps$. Ainsi, $\lim_{x \ra -\infty} \exp x = 0$.`,
        },
        {
          q: R`(e) Avec $g(x) := \exp x - 1 - x$, comment montrer que $g(x) > 0$ pour $x \neq 0$ ?`,
          options: [
            { v: 'ok', t: R`$g'(x) = \exp x - 1$ est $< 0$ pour $x < 0$ et $> 0$ pour $x > 0$ : $g$ est strictement décroissante sur $[x, 0]$ (si $x < 0$) et strictement croissante sur $[0, x]$ (si $x > 0$) ; dans les deux cas, $g(x) > g(0) = 0$.`, fb: R`Le minimum de $g$ est atteint en $0$.` },
            { v: 'non', t: R`$g'(x) = \exp x - 1 > 0$ pour tout $x$, donc $g$ est croissante.`, fb: R`$\exp x - 1 < 0$ pour $x < 0$ : il faut séparer les deux cas.` },
          ],
          ecrit: R`(e) Posons $g(x) := \exp x - 1 - x$ pour $x \in \bR$. Par (c), $g$ est dérivable sur $\bR$ et $g'(x) = \exp x - 1$. Comme $\exp$ est strictement croissante et $\exp 0 = 1$, nous avons $g'(x) < 0$ pour $x < 0$ et $g'(x) > 0$ pour $x > 0$. Soit $x > 0$ : par le corollaire du théorème des accroissements finis (MPU1045), $g$ est strictement croissante sur $[0, x]$, donc $g(x) > g(0) = 0$. De même, pour $x < 0$, $g$ est strictement décroissante sur $[x, 0]$ et $g(x) > g(0) = 0$. Ainsi, $\exp x > 1 + x$ pour $x \neq 0$, et $\exp 0 = 1 + 0$. $\square$`,
        },
      ],
    },

    {
      id: 'notation-ex', section: '1.7', source: 'Notes', numero: 'Théorème 1.41', titre: R`La notation $e^x$`,
      enonce: R`Pour tout nombre rationnel $r = p/q$ ($p \in \bZ$, $q \in \bN$), $\exp (r) = e^r$, où $e := \exp 1$ et où $e^{p/q} := \sqrt[q]{e^p}$ est la puissance rationnelle de MPU1045.`,
      cadre: {
        hyp: [R`$r = p/q$, avec $p \in \bZ$ et $q \in \bN$`],
        pieges: [
          { t: R`$r \in \bR$`, fb: R`L'énoncé ne porte que sur les rationnels ; pour $x$ irrationnel, $e^x$ est <i>défini</i> par $\exp x$.` },
          { t: R`$p > 0$`, fb: R`L'entier $p$ peut être négatif ou nul.` },
        ],
        but: R`$\exp (r) = \sqrt[q]{e^p}$.`,
        autres: [
          { t: R`$\exp (r) = e \cdot r$.`, fb: R`Il s'agit d'une puissance, pas d'un produit.` },
          { t: R`$\exp (x) = e^x$ pour tout $x \in \bR$.`, fb: R`Pour $x$ irrationnel, $e^x$ n'a pas encore de sens : ce théorème justifie justement la notation $e^x := \exp x$.` },
        ],
      },
      etapes: [
        {
          q: R`Que vaut $(\exp r)^q$ ?`,
          options: [
            { v: 'ok', t: R`$(\exp r)^q = \exp (qr) = \exp (p) = (\exp 1)^p = e^p$, par l'énoncé (b) des propriétés de l'exponentielle (deux fois).`, fb: R`Les puissances entières multiplient l'argument.` },
            { v: 'non', t: R`$(\exp r)^q = \exp (r^q)$.`, fb: R`C'est $\exp (qr)$ : la puissance entière multiplie l'argument.` },
          ],
          ecrit: R`Par l'énoncé (b) des propriétés de l'exponentielle, nous avons $(\exp r)^q = \exp (q r) = \exp (p) = (\exp 1)^p = e^p$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$\exp r > 0$ est une racine $q$-ième positive de $e^p$ ; cette racine est unique, donc $\exp r = \sqrt[q]{e^p} = e^r$.`, fb: R`C'est l'unicité de la racine $q$-ième positive (MPU1045).` },
            { v: 'detour', t: R`En prenant le logarithme : $\log \sqrt[q]{e^p} = \frac{p}{q} = \log (\exp r)$, puis par injectivité de $\log$.`, fb: R`C'est juste, avec l'exercice T1 ($\log \sqrt[q]{x} = \frac{1}{q} \log x$) ; les notes concluent par l'unicité de la racine.` },
            { v: 'non', t: R`$(\exp r)^q = e^p$ entraîne $\exp r = e^p$.`, fb: R`On a la puissance $q$-ième de $\exp r$ : il faut en prendre la racine $q$-ième.` },
          ],
          ecrit: R`Ainsi, le nombre $\exp r > 0$ est la racine $q$-ième positive de $e^p$. Cette racine est unique, donc $e^r = \exp (r)$. $\square$`,
        },
      ],
    },

    {
      id: 'puissances-reelles', section: '1.7', source: 'Notes', numero: 'Théorème 1.42', titre: R`Puissances réelles`,
      enonce: R`Pour $a > 0$ et $x \in \bR$, on pose $a^x := \exp (x \log a)$. Soient $a, b > 0$ et $x, y \in \bR$. (a) $a^{x + y} = a^x a^y$, $(a^x)^y = a^{xy}$, $(ab)^x = a^x b^x$ et $\log (a^x) = x \log a$ ; (b) $a^{p/q} = \sqrt[q]{a^p}$ pour $p \in \bZ$ et $q \in \bN$ ; (c) $x \mapsto a^x$ est dérivable sur $\bR$, de dérivée $(\log a) \, a^x$ ; (d) pour tout $\alpha \in \bR$, $x \mapsto x^\alpha$ est dérivable sur $(0, \infty)$, de dérivée $\alpha x^{\alpha - 1}$.`,
      cadre: {
        hyp: [R`$a, b > 0$ et $x, y \in \bR$`, R`en (b) : $p \in \bZ$ et $q \in \bN$ ; en (d) : $\alpha \in \bR$`],
        pieges: [
          { t: R`$a > 1$`, fb: R`Seulement $a > 0$.` },
          { t: R`$x, y \in \bQ$`, fb: R`Les exposants sont réels : c'est tout l'intérêt de la définition $a^x := \exp (x \log a)$.` },
        ],
        but: R`Les énoncés (a) à (d).`,
        autres: [
          { t: R`(c) $(a^x)' = x \, a^{x - 1}$.`, fb: R`Ce serait la dérivée par rapport à $a$ (énoncé (d)) ; par rapport à l'exposant $x$, c'est $(\log a) \, a^x$.` },
          { t: R`Seulement (a).`, fb: R`Il faut les quatre énoncés.` },
        ],
        noteBut: R`On déduit les quatre énoncés de la définition, de l'équation fonctionnelle et des propriétés de l'exponentielle.`,
      },
      etapes: [
        {
          q: R`(a) Comment obtenir $a^{x + y} = a^x a^y$ et $\log (a^x) = x \log a$ ?`,
          options: [
            { v: 'ok', t: R`Par définition : $a^{x + y} = \exp \big( (x + y) \log a \big) = \exp (x \log a) \exp (y \log a)$ (énoncé (b) des propriétés de l'exponentielle), et $\log (a^x) = \log \big( \exp (x \log a) \big) = x \log a$.`, fb: R`Le reste de (a) en découle.` },
            { v: 'non', t: R`Par récurrence sur $x$.`, fb: R`L'exposant $x$ est réel : une récurrence ne couvre que les entiers.` },
          ],
          ecrit: R`(a) Par définition et par l'énoncé (b) des propriétés de l'exponentielle, $a^{x + y} = \exp \big( (x + y) \log a \big) = \exp (x \log a) \exp (y \log a) = a^x a^y$. Ensuite, $\log (a^x) = \log \big( \exp (x \log a) \big) = x \log a$, donc $(a^x)^y = \exp \big( y \log (a^x) \big) = \exp (xy \log a) = a^{xy}$. Enfin, par l'équation fonctionnelle, $(ab)^x = \exp \big( x (\log a + \log b) \big) = \exp (x \log a) \exp (x \log b) = a^x b^x$.`,
        },
        {
          q: R`(b) Pourquoi $a^{p/q} = \sqrt[q]{a^p}$ ?`,
          options: [
            { v: 'ok', t: R`Par (a), $\big( a^{p/q} \big)^q = a^p$ (la définition est compatible avec les puissances entières) : $a^{p/q} > 0$ est la racine $q$-ième positive de $a^p$, qui est unique.`, fb: R`Même argument que pour la notation $e^x$.` },
            { v: 'non', t: R`Par définition de $a^{p/q}$.`, fb: R`La définition est $a^{p/q} := \exp \big( \frac{p}{q} \log a \big)$ : l'égalité avec $\sqrt[q]{a^p}$ est à démontrer.` },
          ],
          ecrit: R`(b) Pour $n \in \bZ$, l'énoncé (b) des propriétés de l'exponentielle donne $\exp (n \log a) = \big( \exp (\log a) \big)^n = a^n$ : la définition est compatible avec les puissances entières. Soient $p \in \bZ$ et $q \in \bN$. Par (a), $\big( a^{p/q} \big)^q = a^{(p/q) q} = a^p$. Ainsi, $a^{p/q} > 0$ est la racine $q$-ième positive de $a^p$, qui est unique : $a^{p/q} = \sqrt[q]{a^p}$.`,
        },
        {
          q: R`(c) Dérivez $x \mapsto a^x = \exp (x \log a)$. Tapez votre réponse en fonction de <code>a</code> et <code>x</code>.`,
          saisie: {
            invite: R`$\frac{d}{dx} \, a^x =$`, vars: { a: ['a'], x: ['x'] },
            solution: 'log(a) a^x', faux: ['x a^(x - 1)', 'a^x', 'log(a)'],
            tests: [
              T.egal(R`Votre expression égale $\frac{d}{dx} \exp (x \log a)$`, (Z) => ({ a: Z.parmi([Z.u(0.05, 0.95), Z.u(1.05, 8)]), x: Z.u(-3, 3) }), (c) => Math.log(c.a) * Math.pow(c.a, c.x), 200),
            ],
          },
          ecrit: R`(c) La fonction $x \mapsto a^x = \exp (x \log a)$ est la composée de $x \mapsto x \log a$, dérivable sur $\bR$ de dérivée $\log a$, et de $\exp$, dérivable avec $\exp' = \exp$. Par la règle de dérivation en chaîne, elle est dérivable sur $\bR$ et $(a^x)' = \exp (x \log a) \cdot \log a = (\log a) \, a^x$.`,
          indice: R`Règle de dérivation en chaîne, avec $\exp' = \exp$.`,
        },
        {
          q: R`(d) Comment dériver $x \mapsto x^\alpha$ sur $(0, \infty)$ ?`,
          options: [
            { v: 'ok', t: R`$x^\alpha = \exp (\alpha \log x)$ : par la dérivation en chaîne, $(x^\alpha)' = \exp (\alpha \log x) \cdot \frac{\alpha}{x} = \alpha \, x^\alpha x^{-1} = \alpha x^{\alpha - 1}$, par (a).`, fb: R`On se ramène encore à l'exponentielle.` },
            { v: 'non', t: R`Par la formule $(x^n)' = n x^{n - 1}$, vraie pour tout exposant.`, fb: R`Elle n'est connue que pour les exposants rationnels ; pour $\alpha$ réel, il faut passer par $\exp (\alpha \log x)$.` },
          ],
          ecrit: R`(d) Pour $x > 0$, $x^\alpha = \exp (\alpha \log x)$ est la composée de $\log$, dérivable sur $(0, \infty)$ de dérivée $1/x$, de $t \mapsto \alpha t$ et de $\exp$. Par la règle de dérivation en chaîne, $x \mapsto x^\alpha$ est dérivable sur $(0, \infty)$ et, comme $x^{-1} = \exp (- \log x) = 1/x$ et $x^\alpha x^{-1} = x^{\alpha - 1}$ par (a), $(x^\alpha)' = \exp (\alpha \log x) \cdot \frac{\alpha}{x} = \alpha \, x^\alpha x^{-1} = \alpha x^{\alpha - 1}$. $\square$`,
        },
      ],
    },

    {
      id: 'log-puissance-n', section: '1.7', source: 'Exercice T1', numero: 'Théorème 1.38', titre: R`Logarithme d'une puissance et d'une racine`,
      enonce: R`Démontrer l'énoncé (c) de l'équation fonctionnelle, $\log (x^n) = n \log x$ pour $x > 0$ et $n \in \bZ$ (récurrence pour $n \geq 0$, puis (b) pour $n < 0$), puis montrer que $\log \sqrt[n]{x} = \frac{1}{n} \log x$ pour $x > 0$ et $n \in \bN$.`,
      cadre: {
        hyp: [R`$x > 0$`, R`$n \in \bZ$ ; pour les racines, $n \in \bN$`],
        pieges: [
          { t: R`$n \geq 0$`, fb: R`L'entier $n$ peut être négatif : c'est le second cas.` },
          { t: R`$x > 1$`, fb: R`Seulement $x > 0$.` },
        ],
        but: R`$\log (x^n) = n \log x$ pour tout $n \in \bZ$, et $\log \sqrt[n]{x} = \frac{1}{n} \log x$ pour tout $n \in \bN$.`,
        autres: [
          { t: R`$\log (x^n) = (\log x)^n$.`, fb: R`L'exposant sort en facteur ; il ne s'applique pas au logarithme.` },
        ],
      },
      etapes: [
        {
          q: R`Cas $n \geq 0$, par récurrence. Comment passer du rang $n$ au rang $n + 1$ ?`,
          options: [
            { v: 'ok', t: R`Par (a) : $\log (x^{n+1}) = \log (x^n \cdot x) = \log (x^n) + \log x = n \log x + \log x$ ; au rang $0$, $\log 1 = 0$.`, fb: R`L'énoncé (a) fait avancer la récurrence.` },
            { v: 'non', t: R`$\log (x^{n+1}) = (n + 1) \log x$, par définition du logarithme.`, fb: R`C'est ce qu'on démontre ; c'est l'énoncé (a) qui permet de passer d'un rang au suivant.` },
          ],
          ecrit: R`<i>L'énoncé (c).</i> Soit $x > 0$. Montrons d'abord par récurrence sur $n \geq 0$ que $\log (x^n) = n \log x$. Pour $n = 0$, nous avons $\log (x^0) = \log 1 = 0 = 0 \cdot \log x$. Supposons l'égalité vraie pour un entier $n \geq 0$. Par l'énoncé (a) de l'équation fonctionnelle et l'hypothèse de récurrence, $\log (x^{n+1}) = \log (x^n \cdot x) = \log (x^n) + \log x = n \log x + \log x = (n + 1) \log x$.`,
        },
        {
          q: R`Cas $n < 0$ ?`,
          options: [
            { v: 'ok', t: R`$x^n = \frac{1}{x^{-n}}$ avec $-n > 0$ : par (b) et le premier cas, $\log (x^n) = - \log (x^{-n}) = - (-n) \log x = n \log x$.`, fb: R`C'est l'indication.` },
            { v: 'detour', t: R`Une récurrence descendante : $\log (x^{n-1}) = \log (x^n) + \log \frac{1}{x} = (n - 1) \log x$.`, fb: R`C'est juste (avec (a) et (b)) ; l'indication passe directement par (b) et le cas $-n > 0$.` },
            { v: 'non', t: R`$\log (x^n) = \frac{1}{\log (x^{-n})}$.`, fb: R`Par (b), le logarithme d'un inverse est l'opposé, pas l'inverse.` },
          ],
          ecrit: R`Soit maintenant $n < 0$ un entier. Alors $-n > 0$ et $x^n = 1 / x^{-n}$. Par l'énoncé (b) de l'équation fonctionnelle et le cas déjà traité, $\log (x^n) = \log \big( \frac{1}{x^{-n}} \big) = - \log (x^{-n}) = - (-n) \log x = n \log x$.`,
        },
        {
          q: R`<i>Racines.</i> Soit $y := \sqrt[n]{x}$, de sorte que $y^n = x$ ; par (c), $\log x = n \log y$. Que vaut $\log y$ ? Tapez-le en fonction de <code>n</code> et de <code>L</code> $= \log x$.`,
          saisie: {
            invite: R`$\log \sqrt[n]{x} =$`, vars: { n: ['n'], L: ['L'] }, noms: { L: R`\log x` },
            solution: 'L/n', faux: ['n L', 'L - n', 'L'],
            tests: [
              T.egal(R`Votre expression égale $\frac{\log x}{n}$`, (Z) => ({ n: Z.i(1, 40), L: Z.u(-10, 10) }), (c) => c.L / c.n, 200),
            ],
          },
          ecrit: R`<i>Racines $n$-ièmes.</i> Soient $x > 0$ et $n \in \bN$. Posons $y := \sqrt[n]{x} > 0$, l'unique nombre strictement positif tel que $y^n = x$. Par l'énoncé (c), $\log x = \log (y^n) = n \log y$, d'où $\log \sqrt[n]{x} = \log y = \frac{1}{n} \log x$. $\square$`,
          indice: R`Divisez $\log x = n \log y$ par $n$.`,
        },
      ],
    },

    {
      id: 'caracterisation-exp', section: '1.7', source: 'Exercice T2', titre: R`Caractérisation de l'exponentielle`,
      enonce: R`Montrer que l'exponentielle est l'unique fonction dérivable $f : \bR \ra \bR$ telle que $f' = f$ et $f(0) = 1$.`,
      cadre: {
        hyp: [R`pour l'unicité : $f : \bR \ra \bR$ est dérivable, avec $f' = f$ et $f(0) = 1$`],
        pieges: [
          { t: R`$f = \exp$`, fb: R`C'est la conclusion (l'unicité).` },
          { t: R`$f(x) > 0$ pour tout $x$`, fb: R`Ce n'est pas supposé ; on le saura une fois $f = \exp$ démontré.` },
        ],
        but: R`$\exp' = \exp$ et $\exp 0 = 1$ ; et toute fonction $f$ comme dans l'énoncé est égale à $\exp$.`,
        autres: [
          { t: R`$f(x) = C \exp x$ pour une constante $C$.`, fb: R`C'est une étape ; la condition $f(0) = 1$ force $C = 1$.` },
          { t: R`$\exp$ est dérivable.`, fb: R`C'est acquis (Théorème 1.40) ; le cœur de l'exercice est l'unicité.` },
        ],
      },
      etapes: [
        {
          q: R`<i>Existence.</i> Pourquoi l'exponentielle convient-elle ?`,
          options: [
            { v: 'ok', t: R`Par l'énoncé (c) des propriétés de l'exponentielle, $\exp' = \exp$ ; et $\exp 0 = 1$, car $\log 1 = 0$.`, fb: R`C'est la partie facile.` },
            { v: 'non', t: R`Par définition, $\exp$ est la fonction telle que $\exp' = \exp$.`, fb: R`Dans ce cours, $\exp$ est la réciproque du logarithme ; $\exp' = \exp$ est un théorème.` },
          ],
          ecrit: R`<i>L'exponentielle convient.</i> Par l'énoncé (c) du théorème sur les propriétés de l'exponentielle, $\exp$ est dérivable sur $\bR$ et $\exp' = \exp$ ; de plus, $\exp 0 = 1$, puisque $\log 1 = 0$.`,
        },
        {
          q: R`<i>Unicité.</i> Soit $f$ comme dans l'énoncé, et $g(x) := f(x) \exp (-x)$. Calculez $g'(x)$ : tapez <code>fp</code>, <code>f</code> et <code>E</code> pour $f'(x)$, $f(x)$ et $\exp (-x)$.`,
          saisie: {
            invite: R`$g'(x) =$`, vars: { fp: ['fp'], f: ['f'], E: ['E'] }, noms: { fp: `f'(x)`, f: 'f(x)', E: R`\exp (-x)` },
            solution: 'fp E - f E', faux: ['fp E + f E', 'fp E', 'fp - f'],
            tests: [
              T.egal(R`Votre expression égale la dérivée de $f(x) \exp (-x)$ (règle du produit et dérivation en chaîne)`, (Z) => ({ fp: Z.u(-5, 5), f: Z.u(-5, 5), E: Z.u(0.01, 10) }), (c) => (c.fp - c.f) * c.E, 200),
            ],
          },
          ecrit: R`<i>Unicité.</i> Soit $f : \bR \ra \bR$ une fonction dérivable telle que $f' = f$ et $f(0) = 1$. Posons $g(x) := f(x) \exp (-x)$ pour $x \in \bR$. La fonction $x \mapsto \exp (-x)$ est dérivable sur $\bR$, de dérivée $- \exp (-x)$ (règle de dérivation en chaîne). Par la règle du produit, $g'(x) = f'(x) \exp (-x) - f(x) \exp (-x) = \big( f'(x) - f(x) \big) \exp (-x) = 0$ pour tout $x \in \bR$, car $f' = f$.`,
          indice: R`$\big( \exp (-x) \big)' = - \exp (-x)$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$g' = 0$ sur $\bR$ : $g$ est constante, $g(x) = g(0) = f(0) \exp 0 = 1$ ; donc $f(x) = \frac{1}{\exp (-x)} = \exp x$.`, fb: R`La condition $f(0) = 1$ fixe la constante.` },
            { v: 'non', t: R`$g' = 0$, donc $g = 0$ et $f = 0$.`, fb: R`Une dérivée nulle donne une fonction constante, pas nulle : $g(0) = 1$.` },
          ],
          ecrit: R`Par le corollaire du théorème des accroissements finis (MPU1045), $g$ est constante sur $\bR$ : pour tout $x \in \bR$, $g(x) = g(0) = f(0) \exp 0 = 1 \cdot 1 = 1$. Ainsi, $f(x) \exp (-x) = 1$ et, comme $\exp (-x) = 1 / \exp x$, nous obtenons $f(x) = \exp x$ pour tout $x \in \bR$. $\square$`,
        },
      ],
    },

    {
      id: 'log-base-a', section: '1.7', source: 'Exercice T3', titre: R`Logarithme en base $a$`,
      enonce: R`Soit $a > 0$ avec $a \neq 1$. Montrer que $x \mapsto a^x$ est une bijection de $\bR$ sur $(0, \infty)$, strictement croissante si $a > 1$ et strictement décroissante si $0 < a < 1$, puis que sa réciproque est $\log_a x := \frac{\log x}{\log a}$ et que $(\log_a)'(x) = \frac{1}{x \log a}$ pour $x > 0$.`,
      cadre: {
        hyp: [R`$a > 0$ et $a \neq 1$`],
        pieges: [
          { t: R`$a > 1$`, fb: R`Le cas $0 < a < 1$ est permis ; la fonction est alors décroissante.` },
          { t: R`$a = e$`, fb: R`La base $a$ est quelconque.` },
        ],
        but: R`La bijectivité et la monotonie de $x \mapsto a^x$, la formule de sa réciproque et la dérivée de $\log_a$.`,
        autres: [
          { t: R`$\log_a x = \log x - \log a$.`, fb: R`On divise par $\log a$, on ne le soustrait pas.` },
        ],
      },
      etapes: [
        {
          q: R`Posons $c := \log a$ et $\varphi (x) := a^x = \exp (c x)$. Que dire de $c$ et de $\varphi$ ?`,
          options: [
            { v: 'ok', t: R`$c \neq 0$, car $a \neq 1$ et $\log$ est injective ; $\varphi = \exp \circ \, \ell$ avec $\ell (x) := c x$, bijection de $\bR$ sur $\bR$ : $\varphi$ est une bijection de $\bR$ sur $(0, \infty)$, croissante si $c > 0$ ($a > 1$), décroissante si $c < 0$ ($0 < a < 1$).`, fb: R`Tout dépend du signe de $\log a$.` },
            { v: 'non', t: R`$\varphi$ est toujours strictement croissante, comme $\exp$.`, fb: R`Si $0 < a < 1$, alors $\log a < 0$ et $x \mapsto cx$ est décroissante.` },
          ],
          ecrit: R`Posons $\varphi (x) := a^x = \exp (x \log a)$ pour $x \in \bR$ et $c := \log a$. Comme $a \neq 1$ et que $\log$ est injective avec $\log 1 = 0$, nous avons $c \neq 0$. <i>Bijectivité et monotonie.</i> La fonction $\ell (x) := c x$ est une bijection de $\bR$ sur $\bR$ ; elle est strictement croissante si $c > 0$ et strictement décroissante si $c < 0$. Comme $\exp$ est une bijection strictement croissante de $\bR$ sur $(0, \infty)$, la composée $\varphi = \exp \circ \, \ell$ est une bijection de $\bR$ sur $(0, \infty)$. Si $a > 1$, alors $c = \log a > \log 1 = 0$ et $\varphi$ est strictement croissante ; si $0 < a < 1$, alors $c < 0$ et $\varphi$, composée d'une fonction strictement décroissante et d'une fonction strictement croissante, est strictement décroissante.`,
        },
        {
          q: R`<i>Réciproque.</i> Soient $x \in \bR$ et $y > 0$. Comment résoudre $a^x = y$ ?`,
          options: [
            { v: 'ok', t: R`$\exp (c x) = y \iff c x = \log y \iff x = \frac{\log y}{\log a}$, car $\log$ est la réciproque de $\exp$.`, fb: R`D'où la formule de $\log_a$.` },
            { v: 'non', t: R`$x = \frac{y}{a}$.`, fb: R`C'est la solution de $ax = y$ ; ici, l'inconnue est un exposant.` },
          ],
          ecrit: R`<i>Réciproque.</i> Soient $x \in \bR$ et $y > 0$. Comme $\log$ est la réciproque de $\exp$, $\varphi (x) = y \iff \exp (c x) = y \iff c x = \log y \iff x = \frac{\log y}{\log a}$. La réciproque de $\varphi$ est donc la fonction $\log_a y = \frac{\log y}{\log a}$, définie pour $y > 0$.`,
        },
        {
          q: R`<i>Dérivée.</i> Dérivez $\log_a = \frac{1}{\log a} \log$ en $x > 0$. Tapez votre réponse en fonction de <code>x</code> et <code>a</code>.`,
          saisie: {
            invite: R`$(\log_a)'(x) =$`, vars: { x: ['x'], a: ['a'] },
            solution: '1/(x log(a))', faux: ['1/x', 'log(a)/x', 'x log(a)'],
            tests: [
              T.egal(R`Votre expression égale $\frac{1}{\log a} \cdot \frac{1}{x}$`, (Z) => ({ x: Z.u(0.05, 20), a: Z.parmi([Z.u(0.05, 0.95), Z.u(1.05, 10)]) }), (c) => 1 / (c.x * Math.log(c.a)), 200),
            ],
          },
          ecrit: R`<i>Dérivée.</i> La fonction $\log_a = \frac{1}{\log a} \log$ est dérivable sur $(0, \infty)$ (multiple d'une fonction dérivable) et, par le théorème sur la dérivée du logarithme, $(\log_a)'(x) = \frac{1}{\log a} \cdot (\log)'(x) = \frac{1}{x \log a}$ pour $x > 0$. $\square$`,
          indice: R`$(\log)'(x) = \frac{1}{x}$ ; le facteur $\frac{1}{\log a}$ est une constante.`,
        },
      ],
    },

    {
      id: 'limite-un-plus-un-sur-n', section: '1.7', source: 'Exercice T4', titre: R`La limite de $\big( 1 + \frac{1}{n} \big)^n$`,
      enonce: R`Montrer que $\lim_{n \ra \infty} \big( 1 + \frac{1}{n} \big)^n = e$.`,
      cadre: {
        hyp: [], aucune: R`Aucune : on demande de calculer une limite.`,
        pieges: [
          { t: R`$e := \lim_{n \ra \infty} \big( 1 + \frac{1}{n} \big)^n$`, fb: R`Dans ce cours, $e$ est défini par $\log e = 1$ : la limite est à démontrer.` },
          { t: R`$\big( 1 + \frac{1}{n} \big)^n \ra 1$, car $1 + \frac{1}{n} \ra 1$`, fb: R`C'est un piège classique : l'exposant tend aussi vers l'infini.` },
        ],
        but: R`$\lim_{n \ra \infty} \big( 1 + \frac{1}{n} \big)^n = e$.`,
        autres: [
          { t: R`$\big( 1 + \frac{1}{n} \big)^n \leq e$ pour tout $n$.`, fb: R`C'est vrai, mais ce n'est pas l'énoncé.` },
        ],
      },
      etapes: [
        {
          q: R`Comment récrire $\big( 1 + \frac{1}{n} \big)^n$ ?`,
          options: [
            { v: 'ok', t: R`$\big( 1 + \frac{1}{n} \big)^n = \exp \big( n \log \big( 1 + \frac{1}{n} \big) \big)$, par la définition des puissances réelles (compatible avec les puissances entières).`, fb: R`Le logarithme fait descendre l'exposant.` },
            { v: 'non', t: R`Par le binôme de Newton.`, fb: R`Le binôme donne une somme difficile à comparer à $e$, défini ici par $\log e = 1$ ; le logarithme ramène tout à une dérivée.` },
          ],
          ecrit: R`Soit $n \in \bN$. Par définition des puissances réelles (compatible avec les puissances entières), $\big( 1 + \frac{1}{n} \big)^n = \exp \big( n \log \big( 1 + \frac{1}{n} \big) \big)$.`,
        },
        {
          q: R`Pourquoi $n \log \big( 1 + \frac{1}{n} \big) \ra 1$ ?`,
          options: [
            { v: 'ok', t: R`Avec $h_n := \frac{1}{n} \ra 0$, c'est le taux d'accroissement $\frac{\log (1 + h_n) - \log 1}{h_n}$, qui tend vers $(\log)'(1) = 1$ (caractérisation séquentielle de la limite).`, fb: R`La forme indéterminée est une dérivée déguisée.` },
            { v: 'non', t: R`$\log \big( 1 + \frac{1}{n} \big) \ra 0$, donc le produit tend vers $0$.`, fb: R`Le facteur $n$ tend vers l'infini : c'est une forme indéterminée, que la dérivée lève.` },
          ],
          ecrit: R`Posons $h_n := \frac{1}{n}$, de sorte que $h_n \neq 0$ et $h_n \ra 0$. Comme $\log 1 = 0$, nous avons $n \log \big( 1 + \frac{1}{n} \big) = \frac{\log (1 + h_n) - \log 1}{h_n}$, le taux d'accroissement de $\log$ entre $1$ et $1 + h_n$. Par le théorème sur la dérivée du logarithme, $(\log)'(1) = 1$ ; par la caractérisation séquentielle de la limite, $n \log \big( 1 + \frac{1}{n} \big) \ra 1$ lorsque $n \ra \infty$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$\exp$ est continue en $1$ : $\exp \big( n \log \big( 1 + \frac{1}{n} \big) \big) \ra \exp 1 = e$.`, fb: R`La continuité fait passer la limite à travers $\exp$.` },
            { v: 'non', t: R`Comme l'exposant tend vers $1$, la suite tend vers $1$.`, fb: R`C'est l'argument de l'exponentielle qui tend vers $1$ ; la suite tend vers $\exp 1 = e$.` },
          ],
          ecrit: R`Enfin, $\exp$ est continue en $1$ (énoncé (a) des propriétés de l'exponentielle), donc $\lim_{n \ra \infty} \big( 1 + \frac{1}{n} \big)^n = \lim_{n \ra \infty} \exp \big( n \log \big( 1 + \frac{1}{n} \big) \big) = \exp 1 = e$. $\square$`,
        },
      ],
    },

    {
      id: 'equation-fonctionnelle-log', section: '1.7', source: 'Exercice T5', titre: R`Les solutions de $L(xy) = L(x) + L(y)$`,
      enonce: R`Soit $L : (0, \infty) \ra \bR$ dérivable telle que $L(xy) = L(x) + L(y)$ pour tous $x, y > 0$. Montrer que $L(x) = c \log x$ pour tout $x > 0$, où $c := L'(1)$.`,
      cadre: {
        hyp: [R`$L : (0, \infty) \ra \bR$ est dérivable`, R`$L(xy) = L(x) + L(y)$ pour tous $x, y > 0$`],
        pieges: [
          { t: R`$L'(1) = 1$`, fb: R`Le nombre $c := L'(1)$ est quelconque.` },
          { t: R`$L = \log$`, fb: R`C'est, à la constante $c$ près, la conclusion.` },
        ],
        but: R`$L(x) = c \log x$ pour tout $x > 0$, où $c := L'(1)$.`,
        autres: [
          { t: R`$L(x) = \log x$ pour tout $x > 0$.`, fb: R`Seulement à la constante $c = L'(1)$ près : $L = 2 \log$ vérifie aussi l'équation.` },
        ],
      },
      etapes: [
        {
          q: R`Fixons $y > 0$. Que donne la dérivation de $L(xy) = L(x) + L(y)$ par rapport à $x$ ?`,
          options: [
            { v: 'ok', t: R`$y \, L'(xy) = L'(x)$ pour tout $x > 0$ (dérivation en chaîne à gauche ; $L(y)$ est constant).`, fb: R`Le facteur $y$ vient de la dérivée de $x \mapsto xy$.` },
            { v: 'non', t: R`$L'(xy) = L'(x) + L'(y)$.`, fb: R`On dérive par rapport à $x$ seulement : $L(y)$ est une constante, et la dérivation en chaîne fait apparaître le facteur $y$.` },
          ],
          ecrit: R`Fixons $y > 0$. Les deux membres de l'identité $L(xy) = L(x) + L(y)$ sont des fonctions dérivables de $x \in (0, \infty)$ : le membre de gauche est la composée de $L$ et de $x \mapsto xy$. En dérivant par rapport à $x$ (règle de dérivation en chaîne pour le membre de gauche, $y$ étant constant), nous obtenons $y \, L'(xy) = L'(x)$ pour tout $x > 0$.`,
        },
        {
          q: R`En posant $x = 1$, que vaut $L'(y)$ ? Tapez-le en fonction de <code>c</code> $= L'(1)$ et de <code>y</code>.`,
          saisie: {
            invite: R`$L'(y) =$`, vars: { c: ['c'], y: ['y'] },
            solution: 'c/y', faux: ['c y', 'c', '1/y'],
            tests: [
              T.egal(R`Votre expression égale $\frac{L'(1)}{y}$`, (Z) => ({ c: Z.u(-5, 5), y: Z.parmi([Z.u(0.05, 1), Z.u(1, 20)]) }), (c) => c.c / c.y, 200),
            ],
          },
          ecrit: R`En posant $x = 1$, il vient $y \, L'(y) = L'(1) = c$ ; comme $y > 0$ était arbitraire, nous obtenons $L'(y) = \frac{c}{y}$ pour tout $y > 0$.`,
          indice: R`Avec $x = 1$ : $y \, L'(y) = L'(1)$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$h(x) := L(x) - c \log x$ a une dérivée nulle : $h$ est constante, $h(x) = h(1) = L(1)$ ; et $L(1) = L(1) + L(1)$ donne $L(1) = 0$.`, fb: R`La constante est nulle, grâce à l'équation en $x = y = 1$.` },
            { v: 'non', t: R`$L' = (c \log)'$, donc $L = c \log$.`, fb: R`Deux fonctions de même dérivée diffèrent d'une constante : il faut encore montrer que cette constante, $L(1)$, est nulle.` },
          ],
          ecrit: R`Considérons alors la fonction $h(x) := L(x) - c \log x$ pour $x > 0$. Elle est dérivable sur $(0, \infty)$ et, par le théorème sur la dérivée du logarithme, $h'(x) = \frac{c}{x} - \frac{c}{x} = 0$ pour tout $x > 0$. Par le corollaire du théorème des accroissements finis, $h$ est constante sur $(0, \infty)$ : $h(x) = h(1) = L(1) - c \log 1 = L(1)$ pour tout $x > 0$. Or, en prenant $x = y = 1$ dans l'identité, $L(1) = L(1) + L(1)$, d'où $L(1) = 0$. Ainsi, $h \equiv 0$, c'est-à-dire $L(x) = c \log x$ pour tout $x > 0$. $\square$`,
        },
      ],
    },

    {
      id: 'arcsin-proprietes', section: '1.7', source: 'Annexe', numero: 'Théorème 1.43', titre: R`Propriétés de l'arc sinus`,
      enonce: R`Sur $(-1, 1)$, la fonction $\arcsin x := \int_0^x \frac{dt}{\sqrt{1 - t^2}}$ a les propriétés suivantes : (a) elle est dérivable, avec $\arcsin' (x) = 1/\sqrt{1 - x^2}$, donc continue et strictement croissante ; (b) elle est impaire ; (c) elle est bornée : $|x| \leq |\arcsin x| \leq 2 - 2 \sqrt{1 - |x|} < 2$ ; (d) elle admet en $1^-$ une limite finie, égale à $S := \sup \{ \arcsin x : 0 \leq x < 1 \}$, avec $S \leq 2$, et en $-1^+$ la limite $-S$.`,
      cadre: {
        hyp: [], aucune: R`Aucune : l'énoncé porte sur la fonction $\arcsin$, définie par une intégrale.`,
        pieges: [
          { t: R`$\arcsin$ est la réciproque de $\sin$`, fb: R`Dans l'annexe, c'est l'inverse : $\sin$ sera défini comme la réciproque de $\arcsin$.` },
          { t: R`$\arcsin 1 = \frac{\pi}{2}$`, fb: R`Le nombre $\pi$ n'est pas encore défini : il le sera grâce à l'énoncé (d).` },
        ],
        but: R`Les énoncés (a), (b), (c), puis (d).`,
        autres: [
          { t: R`$|\arcsin x| \leq \frac{\pi}{2}$.`, fb: R`Le nombre $\pi$ n'existe pas encore ; la borne est $2$.` },
          { t: R`Seulement (a) : $\arcsin' (x) = \frac{1}{\sqrt{1 - x^2}}$.`, fb: R`Il faut les quatre énoncés.` },
        ],
      },
      etapes: [
        {
          q: R`(a) Soient $x_0 \in (-1, 1)$ et $r$ tel que $|x_0| < r < 1$. Comment dériver $\arcsin$ en $x_0$ ?`,
          options: [
            { v: 'ok', t: R`$f(t) := \frac{1}{\sqrt{1 - t^2}}$ est continue sur $[-r, r]$ ; $F(x) := \int_{-r}^x f$ en est une primitive, et $\arcsin x = F(x) - F(0)$ (Chasles), donc $\arcsin' (x_0) = f(x_0)$.`, fb: R`Même méthode que pour le logarithme.` },
            { v: 'non', t: R`Par le théorème fondamental sur $[-1, 1]$.`, fb: R`$f$ n'est pas bornée près de $\pm 1$, donc pas intégrable sur $[-1, 1]$ : on travaille sur $[-r, r]$.` },
          ],
          ecrit: R`Posons $f(t) := 1/\sqrt{1 - t^2}$ pour $-1 < t < 1$. (a) Soient $x_0 \in (-1, 1)$ et $r$ tel que $|x_0| < r < 1$. La fonction $f$ est continue sur $[-r, r]$, donc $f \in \mathcal{R}[-r, r]$ et, par le corollaire du théorème fondamental (deuxième forme), $F(x) := \int_{-r}^x f$ est une primitive de $f$ sur $[-r, r]$. Par la relation de Chasles, pour tout $x \in [-r, r]$, $\arcsin x = \int_0^x f = \int_{-r}^x f - \int_{-r}^0 f = F(x) - F(0)$. Ainsi, $\arcsin$ est dérivable en $x_0$ et $\arcsin' (x_0) = F'(x_0) = f(x_0) = 1/\sqrt{1 - x_0^2}$. Comme $x_0$ était arbitraire, $\arcsin$ est dérivable sur $(-1, 1)$, donc continue, et $\arcsin' > 0$ entraîne que $\arcsin$ est strictement croissante.`,
        },
        {
          q: R`(b) Pourquoi $\arcsin$ est-elle impaire ?`,
          options: [
            { v: 'ok', t: R`$g(x) := \arcsin (-x) + \arcsin x$ a pour dérivée $- f(-x) + f(x) = 0$, car $f$ est paire : $g$ est constante, égale à $g(0) = 0$.`, fb: R`Encore une dérivée nulle.` },
            { v: 'detour', t: R`Par le changement de variables $t = -s$ dans $\int_0^{-x} f$.`, fb: R`C'est juste ; les notes passent par une dérivée nulle.` },
            { v: 'non', t: R`Parce que $t \mapsto \frac{1}{\sqrt{1 - t^2}}$ est impaire.`, fb: R`Elle est paire ; c'est pourquoi son intégrale à partir de $0$ est impaire.` },
          ],
          ecrit: R`(b) Posons $g(x) := \arcsin (-x) + \arcsin x$ pour $x \in (-1, 1)$. Par (a) et la règle de dérivation en chaîne, $g'(x) = - f(-x) + f(x) = - f(x) + f(x) = 0$, car $f$ est paire. Donc, $g$ est constante sur $(-1, 1)$ et $g(x) = g(0) = 0$, c'est-à-dire $\arcsin (-x) = - \arcsin x$.`,
        },
        {
          q: R`(c) Pour $0 \leq t \leq x < 1$, on a $1 \leq f(t) \leq \frac{1}{\sqrt{1 - t}}$. Que vaut $\int_0^x \frac{dt}{\sqrt{1 - t}}$ ? Tapez-le en fonction de <code>x</code>.`,
          saisie: {
            invite: R`$\int_0^x \frac{dt}{\sqrt{1 - t}} =$`, vars: { x: ['x'] },
            solution: '2 - 2 sqrt(1 - x)', faux: ['2 sqrt(1 - x)', '-2 sqrt(1 - x)', '1 - sqrt(1 - x)'],
            tests: [
              T.egal(R`Votre expression égale $\int_0^x \frac{dt}{\sqrt{1 - t}}$`, (Z) => ({ x: Z.u(0, 0.999) }), (c) => 2 - 2 * Math.sqrt(1 - c.x), 200),
            ],
          },
          ecrit: R`(c) Par (b), il suffit de traiter $0 \leq x < 1$. Pour $t \in [0, x]$, nous avons $\sqrt{1 - t^2} = \sqrt{1 - t} \, \sqrt{1 + t} \geq \sqrt{1 - t}$ et $\sqrt{1 - t^2} \leq 1$, donc $1 \leq f(t) \leq 1/\sqrt{1 - t}$. Par monotonie de l'intégrale et comme $t \mapsto - 2 \sqrt{1 - t}$ est une primitive de $1/\sqrt{1 - t}$ sur $[0, x]$ (TFC, première forme), $x \leq \arcsin x \leq \int_0^x \frac{dt}{\sqrt{1 - t}} = 2 - 2 \sqrt{1 - x} < 2$.`,
          indice: R`Une primitive de $\frac{1}{\sqrt{1 - t}}$ est $- 2 \sqrt{1 - t}$.`,
        },
        {
          q: R`(d) Avec $S := \sup \{ \arcsin x : 0 \leq x < 1 \} \leq 2$ et $\eps > 0$, comment montrer que $\lim_{x \ra 1^-} \arcsin x = S$ ?`,
          options: [
            { v: 'ok', t: R`Il existe $x_0 \in [0, 1)$ avec $\arcsin x_0 > S - \eps$ ; pour $x_0 < x < 1$, la croissance donne $S - \eps < \arcsin x \leq S$. En $-1^+$, l'imparité donne la limite $-S$.`, fb: R`Une fonction croissante et majorée a une limite : son supremum.` },
            { v: 'non', t: R`$\arcsin$ est continue en $1$.`, fb: R`$\arcsin$ n'est pas encore définie en $1$ : c'est cette limite qui permettra de poser $\arcsin 1 := \frac{\pi}{2}$.` },
          ],
          ecrit: R`(d) L'ensemble $A := \{ \arcsin x : 0 \leq x < 1 \}$ est non vide et majoré par $2$ (énoncé (c)), donc $S := \sup A$ existe et $S \leq 2$. Soit $\eps > 0$. Par définition du supremum, il existe $x_0 \in [0, 1)$ tel que $\arcsin x_0 > S - \eps$. Pour $x_0 < x < 1$, la croissance de $\arcsin$ donne $S - \eps < \arcsin x_0 \leq \arcsin x \leq S$. Ainsi, $\lim_{x \ra 1^-} \arcsin x = S$. Enfin, lorsque $x \ra -1^+$, posons $y := -x$, de sorte que $y \ra 1^-$ ; par (b), $\arcsin x = - \arcsin y \ra -S$. $\square$`,
        },
      ],
    },

    {
      id: 'arccos-identite', section: '1.7', source: 'Annexe', numero: 'Théorème 1.45', titre: R`$\arccos x = \arcsin \sqrt{1 - x^2}$`,
      enonce: R`Avec $\arccos x := \frac{\pi}{2} - \arcsin x$, on a $\arccos x = \arcsin \sqrt{1 - x^2}$ pour $0 \leq x \leq 1$ ; en particulier, $\arcsin (1/\sqrt{2}) = \arccos (1/\sqrt{2}) = \pi/4$ (énoncé (c) des propriétés de l'arc cosinus).`,
      cadre: {
        hyp: [R`$0 \leq x \leq 1$`],
        pieges: [
          { t: R`$-1 \leq x \leq 1$`, fb: R`L'identité est énoncée pour $0 \leq x \leq 1$ ; elle est fausse pour $x < 0$ (le membre de droite est alors $< \frac{\pi}{2}$, celui de gauche $> \frac{\pi}{2}$).` },
          { t: R`$\cos (\arcsin x) = \sqrt{1 - x^2}$`, fb: R`Le cosinus n'est pas encore défini : il le sera à partir du sinus.` },
        ],
        but: R`$\arccos x = \arcsin \sqrt{1 - x^2}$ pour $0 \leq x \leq 1$, et $\arcsin (1/\sqrt{2}) = \arccos (1/\sqrt{2}) = \pi/4$.`,
        autres: [
          { t: R`$\arccos x = \arcsin x$.`, fb: R`Faux en général : ils ne sont égaux qu'en $x = \frac{1}{\sqrt{2}}$.` },
        ],
      },
      etapes: [
        {
          q: R`Quelle fonction étudier ?`,
          options: [
            { v: 'ok', t: R`$g(x) := \arcsin x + \arcsin \sqrt{1 - x^2}$, continue sur $[0, 1]$ : l'identité revient à $g(x) = \frac{\pi}{2}$.`, fb: R`On montrera que $g$ est constante.` },
            { v: 'non', t: R`$g(x) := \arcsin x - \arcsin \sqrt{1 - x^2}$.`, fb: R`On veut $\arcsin \sqrt{1 - x^2} = \frac{\pi}{2} - \arcsin x$ : c'est la <i>somme</i> qui doit être constante.` },
          ],
          ecrit: R`Posons $g(x) := \arcsin x + \arcsin \sqrt{1 - x^2}$ pour $x \in [0, 1]$. Comme $\sqrt{1 - x^2} \in [0, 1]$, la fonction $g$ est bien définie ; elle est continue sur $[0, 1]$, car $\arcsin$ est continue sur $[-1, 1]$ (bijectivité de l'arc sinus) et $x \mapsto \sqrt{1 - x^2}$ est continue sur $[0, 1]$.`,
        },
        {
          q: R`Pour $x \in (0, 1)$, dérivez $x \mapsto \sqrt{1 - x^2}$. Tapez votre réponse en fonction de <code>x</code>.`,
          saisie: {
            invite: R`$\frac{d}{dx} \sqrt{1 - x^2} =$`, vars: { x: ['x'] },
            solution: '-x/sqrt(1 - x^2)', faux: ['x/sqrt(1 - x^2)', '1/(2 sqrt(1 - x^2))', '-2x'],
            tests: [
              T.egal(R`Votre expression égale la dérivée de $\sqrt{1 - x^2}$`, (Z) => ({ x: Z.u(0.001, 0.999) }), (c) => -c.x / Math.sqrt(1 - c.x * c.x), 200),
            ],
          },
          ecrit: R`Pour $x \in (0, 1)$, nous avons $\sqrt{1 - x^2} \in (0, 1)$ et $x \mapsto \sqrt{1 - x^2}$ est dérivable en $x$ (car $1 - x^2 > 0$), de dérivée $- x / \sqrt{1 - x^2}$.`,
          indice: R`$\big( \sqrt{u} \big)' = \frac{u'}{2 \sqrt{u}}$, avec $u = 1 - x^2$.`,
        },
        {
          q: R`Que vaut $g'(x)$ pour $x \in (0, 1)$ ?`,
          options: [
            { v: 'ok', t: R`$g'(x) = \frac{1}{\sqrt{1 - x^2}} + \frac{1}{\sqrt{1 - (1 - x^2)}} \cdot \big( - \frac{x}{\sqrt{1 - x^2}} \big) = \frac{1}{\sqrt{1 - x^2}} - \frac{1}{x} \cdot \frac{x}{\sqrt{1 - x^2}} = 0$, car $\sqrt{x^2} = x$ pour $x > 0$.`, fb: R`Les deux termes se compensent.` },
            { v: 'non', t: R`$g'(x) = \frac{2}{\sqrt{1 - x^2}}$.`, fb: R`La dérivation en chaîne donne un facteur négatif, $- \frac{x}{\sqrt{1 - x^2}}$, qui compense le premier terme.` },
          ],
          ecrit: R`Par l'énoncé (a) des propriétés de l'arc sinus et la règle de dérivation en chaîne, $g$ est dérivable sur $(0, 1)$ et $g'(x) = \frac{1}{\sqrt{1 - x^2}} + \frac{1}{\sqrt{1 - (1 - x^2)}} \cdot \big( - \frac{x}{\sqrt{1 - x^2}} \big) = \frac{1}{\sqrt{1 - x^2}} - \frac{1}{x} \cdot \frac{x}{\sqrt{1 - x^2}} = 0$, car $\sqrt{x^2} = x$ pour $x > 0$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$g$ est constante sur $(0, 1)$, donc sur $[0, 1]$ par continuité : $g(x) = g(0) = \arcsin 0 + \arcsin 1 = \frac{\pi}{2}$. Avec $x = \frac{1}{\sqrt{2}}$, on obtient $2 \arcsin \frac{1}{\sqrt{2}} = \frac{\pi}{2}$.`, fb: R`La continuité aux extrémités permet d'évaluer en $0$.` },
            { v: 'non', t: R`$g$ est constante sur $(0, 1)$, mais on ne peut rien dire en $0$ et en $1$.`, fb: R`La continuité de $g$ sur $[0, 1]$ prolonge l'égalité aux extrémités.` },
          ],
          ecrit: R`Par le corollaire du théorème des accroissements finis, $g$ est constante sur $(0, 1)$, donc sur $[0, 1]$ par continuité en $0$ et en $1$ : pour tout $x \in [0, 1]$, $g(x) = g(0) = \arcsin 0 + \arcsin 1 = \frac{\pi}{2}$, c'est-à-dire $\arcsin \sqrt{1 - x^2} = \pi/2 - \arcsin x = \arccos x$. Pour $x = 1/\sqrt{2}$, nous avons $\sqrt{1 - x^2} = 1/\sqrt{2}$ et l'identité donne $\arcsin (1/\sqrt{2}) = \pi/2 - \arcsin (1/\sqrt{2})$, d'où $\arcsin (1/\sqrt{2}) = \pi/4 = \arccos (1/\sqrt{2})$. $\square$`,
        },
      ],
    },

    {
      id: 'sinus-proprietes', section: '1.7', source: 'Annexe', numero: 'Théorème 1.46', titre: R`Propriétés du sinus`,
      enonce: R`Le sinus, $\sin : [-\pi/2, \pi/2] \ra [-1, 1]$, est la réciproque de $\arcsin$. (a) $\sin$ est une bijection continue, impaire et strictement croissante de $[-\pi/2, \pi/2]$ sur $[-1, 1]$, avec $\sin 0 = 0$ et $\sin (\pm \pi/2) = \pm 1$ ; (b) $\sin$ est dérivable sur $(-\pi/2, \pi/2)$ et $\sin' \theta = \sqrt{1 - \sin^2 \theta}$ pour tout $\theta \in (-\pi/2, \pi/2)$.`,
      cadre: {
        hyp: [], aucune: R`Aucune : l'énoncé porte sur la réciproque $\sin$ de l'arc sinus.`,
        pieges: [
          { t: R`$\sin' = \cos$`, fb: R`Le cosinus n'est pas encore défini ; il le sera par $\cos := \sqrt{1 - \sin^2}$, précisément à cause de (b).` },
          { t: R`$\sin \theta$ est l'ordonnée du point du cercle unité d'angle $\theta$`, fb: R`C'est la définition du cégep, qui demande la longueur d'arc ; ici, $\sin$ est la réciproque de $\arcsin$.` },
        ],
        but: R`Les énoncés (a) et (b).`,
        autres: [
          { t: R`$\sin' \theta = \frac{1}{\sqrt{1 - \theta^2}}$.`, fb: R`C'est la dérivée de $\arcsin$, en $\theta$ ; celle du sinus s'obtient par le théorème sur la réciproque.` },
        ],
        noteBut: R`<i>Tactique :</i> appliquer à $\arcsin$ les deux théorèmes sur la fonction réciproque de MPU1045, dont on vérifie les hypothèses.`,
      },
      etapes: [
        {
          q: R`(a) Comment obtenir que $\sin$ est continue et strictement croissante ?`,
          options: [
            { v: 'ok', t: R`$\arcsin$ est continue et strictement croissante sur $[-1, 1]$ (Théorème 1.44) : par le théorème sur la continuité de la fonction réciproque, $\sin$ l'est aussi sur $[-\pi/2, \pi/2]$, et elle est bijective comme réciproque d'une bijection.`, fb: R`Les propriétés passent à la réciproque.` },
            { v: 'non', t: R`Par le théorème fondamental du calcul.`, fb: R`$\sin$ n'est pas définie par une intégrale : c'est la réciproque de $\arcsin$.` },
          ],
          ecrit: R`(a) Par le théorème sur la bijectivité de l'arc sinus, $\arcsin$ est continue et strictement croissante sur $[-1, 1]$, avec $\arcsin (-1) = - \pi/2$ et $\arcsin 1 = \pi/2$. Par le théorème sur la continuité de la fonction réciproque (MPU1045), sa réciproque $\sin$ existe sur $[-\pi/2, \pi/2]$ et y est strictement croissante et continue. Elle est bijective, comme réciproque d'une bijection. De plus, $\sin 0 = 0$ et $\sin (\pm \pi/2) = \pm 1$, car $\arcsin 0 = 0$ et $\arcsin (\pm 1) = \pm \pi/2$.`,
        },
        {
          q: R`<i>Imparité.</i> Soit $\theta \in [-\pi/2, \pi/2]$ et $x := \sin \theta$. Pourquoi $\sin (-\theta) = - \sin \theta$ ?`,
          options: [
            { v: 'ok', t: R`$\arcsin x = \theta$ et $\arcsin$ est impaire : $\arcsin (-x) = - \theta$, c'est-à-dire $\sin (-\theta) = -x$.`, fb: R`L'imparité passe à la réciproque.` },
            { v: 'non', t: R`Parce que $\sin$ est la réciproque d'une fonction croissante.`, fb: R`La croissance ne dit rien de la symétrie : c'est l'imparité de $\arcsin$ qui passe à la réciproque.` },
          ],
          ecrit: R`<i>Imparité.</i> Soit $\theta \in [-\pi/2, \pi/2]$ et posons $x := \sin \theta$, de sorte que $\arcsin x = \theta$. Comme $\arcsin$ est impaire, $\arcsin (-x) = - \arcsin x = - \theta$, c'est-à-dire $\sin (-\theta) = -x = - \sin \theta$.`,
        },
        {
          q: R`(b) Par le théorème sur la dérivabilité de la fonction réciproque, $\sin' \theta = \frac{1}{\arcsin' (\sin \theta)}$ pour $\theta \in (-\pi/2, \pi/2)$. Simplifiez : tapez <code>s</code> pour $\sin \theta$.`,
          saisie: {
            invite: R`$\sin' \theta =$`, vars: { s: ['s'] },
            solution: 'sqrt(1 - s^2)', faux: ['1/sqrt(1 - s^2)', 's', '1 - s^2'],
            tests: [
              T.egal(R`Votre expression égale $\frac{1}{1 / \sqrt{1 - s^2}}$, où $s = \sin \theta$`, (Z) => ({ s: Z.u(-0.999, 0.999) }), (c) => Math.sqrt(1 - c.s * c.s), 200),
            ],
          },
          ecrit: R`(b) La fonction $\arcsin$ est continue et strictement croissante sur $[-1, 1]$ et dérivable sur $(-1, 1)$, avec $\arcsin' (x) = 1/\sqrt{1 - x^2} \neq 0$ pour tout $x \in (-1, 1)$. Par le théorème sur la dérivabilité de la fonction réciproque (MPU1045), $\sin$ est dérivable sur $(\arcsin (-1), \arcsin 1) = (-\pi/2, \pi/2)$ et, pour $\theta \in (-\pi/2, \pi/2)$ (où $\sin \theta \in (-1, 1)$, de sorte que $1 - \sin^2 \theta > 0$), $\sin' \theta = \frac{1}{\arcsin' (\sin \theta)} = \frac{1}{1 / \sqrt{1 - \sin^2 \theta}} = \sqrt{1 - \sin^2 \theta}$. $\square$`,
          indice: R`$\arcsin' (x) = \frac{1}{\sqrt{1 - x^2}}$, évalué en $x = \sin \theta$.`,
        },
      ],
    },
  ];

  (G.NIVEAUX = G.NIVEAUX || []).push(...NIVEAUX);
})(typeof window !== 'undefined' ? window : globalThis);
