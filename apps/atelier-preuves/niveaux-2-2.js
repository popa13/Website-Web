/* Atelier des preuves — les niveaux de la section 2.2 (interversion de la limite et de la
   continuité) : le théorème de continuité de la limite uniforme et son corollaire (diapo2-2.tex),
   et les exercices théoriques T1 à T3 (exo-sols2-2.tex ; T2 suit aussi la question 10 du
   minitest 7). Même format que niveaux.js. */
(function (G) {
  'use strict';
  const R = String.raw;
  const { T } = G.Atelier;

  const NIVEAUX = [
    {
      id: 'limite-unif-continue', section: '2.2', source: 'Notes', numero: 'Théorème 2.4', titre: R`Continuité de la limite uniforme`,
      enonce: R`Soient $A \subseteq \bR$, $(f_n)$ une suite de fonctions $f_n : A \ra \bR$ et $f : A \ra \bR$. Si $f_n \cvu f$ sur $A$ et que chaque $f_n$ est continue en un point $c \in A$, alors $f$ est continue en $c$. En particulier, si chaque $f_n$ est continue sur $A$, alors $f$ est continue sur $A$.`,
      cadre: {
        hyp: [R`$f_n \cvu f$ sur $A$`, R`chaque $f_n$ est continue en un point $c \in A$`],
        pieges: [
          { t: R`$f$ est continue en $c$`, fb: R`C'est la conclusion.` },
          { t: R`$f_n \ra f$ simplement sur $A$, sans plus`, fb: R`La convergence simple ne suffirait pas : les $x^n$ sont continues sur $[0, 1]$, et leur limite simple est discontinue en $1$. L'hypothèse est la convergence uniforme.` },
          { t: R`les $f_n$ sont uniformément continues sur $A$`, fb: R`Seule la continuité des $f_n$ au point $c$ est supposée.` },
        ],
        but: R`Pour tout $\eps > 0$, il existe $\delta > 0$ tel que $|f(x) - f(c)| < \eps$ pour tout $x \in A$ vérifiant $|x - c| < \delta$.`,
        autres: [
          { t: R`Pour tout $\eps > 0$, il existe $\delta > 0$ tel que $|f_n(x) - f_n(c)| < \eps$ dès que $x \in A$ et $|x - c| < \delta$.`, fb: R`C'est la continuité de $f_n$ en $c$ : une hypothèse. Le but porte sur la limite $f$.` },
          { t: R`La suite $(f_n(c))$ converge vers $f(c)$.`, fb: R`C'est une conséquence immédiate de la convergence uniforme, pas le but.` },
          { t: R`$f$ est uniformément continue sur $A$.`, fb: R`C'est bien plus fort, et faux en général : avec $f_n = f = \frac{1}{x}$ sur $(0, 1)$, chaque $f_n$ est continue et $f_n \cvu f$, mais $f$ n'est pas uniformément continue.` },
        ],
        noteBut: R`Idée (argument en $\eps / 3$) : $f(x) \approx f_N(x) \approx f_N(c) \approx f(c)$, chacune des trois approximations coûtant $\eps / 3$ ; la convergence uniforme sert deux fois, en $x$ et en $c$, avec le même $N$.`,
      },
      etapes: [
        {
          q: R`Soit $\eps > 0$. On fixe un indice $N$ tel que $|f_n(x) - f(x)| < \delta_1$ pour tout $n \geq N$ et tout $x \in A$, puis on utilise la continuité de $f_N$ en $c$ avec le même seuil $\delta_1$. La majoration de $|f(x) - f(c)|$ fera intervenir trois écarts, chacun $< \delta_1$. Quel $\delta_1 > 0$ choisir ? Tapez-le en fonction de <code>eps</code>.`,
          saisie: {
            invite: R`$\delta_1 =$`, vars: { eps: ['eps', 'epsilon'] }, noms: { eps: R`\eps` },
            solution: 'eps/3', faux: ['eps/2', 'eps', '3 eps', '0'],
            tests: [
              T.vrai(R`$\delta_1 > 0$ et $3 \, \delta_1 \leq \eps$, pour tout $\eps > 0$`, (Z) => ({ eps: Z.parmi([Z.u(1e-4, 0.01), Z.u(0.01, 1), Z.u(1, 50)]) }),
                (d, c) => (d > 0 && 3 * d <= c.eps * (1 + 1e-12)) || (d <= 0 ? R`votre nombre n'est pas $> 0$.` : R`les trois écarts peuvent valoir presque $\delta_1$ chacun : leur somme peut dépasser $\eps$.`), 300),
            ],
          },
          ecrit: (l) => R`<i>But :</i> pour $\eps > 0$ donné, trouver $\delta > 0$ tel que $|f(x) - f(c)| < \eps$ dès que $x \in A$ et $|x - c| < \delta$. Soit $\eps > 0$. ` +
            (l === R`\frac{\eps}{3}` ? '' : R`Tout $\delta_1$ tel que $0 < \delta_1 \leq \eps / 3$ convient, par exemple $\delta_1 := ` + l + R`$ ; les notes prennent $\eps / 3$. `) +
            R`Par la convergence uniforme (appliquée avec $\eps / 3$), il existe $N \in \bN$ tel que $|f_n(x) - f(x)| < \eps / 3$ pour tout $n \geq N$ et tout $x \in A$. Fixons cet indice $N$.`,
          indice: R`$|f(x) - f(c)| \leq |f(x) - f_N(x)| + |f_N(x) - f_N(c)| + |f_N(c) - f(c)|$.`,
        },
        {
          q: R`Que fournit la continuité de $f_N$ en $c$ ?`,
          options: [
            { v: 'ok', t: R`Un $\delta > 0$ tel que $|f_N(x) - f_N(c)| < \eps / 3$ pour tout $x \in A$ vérifiant $|x - c| < \delta$.`, fb: R`Ce $\delta$ est celui qu'on cherche.` },
            { v: 'non', t: R`Un $\delta > 0$ qui convient pour toutes les $f_n$ à la fois.`, fb: R`La continuité de chaque $f_n$ donne un $\delta$ qui dépend de $n$ ; on n'utilise qu'une seule fonction, $f_N$, d'où l'intérêt d'avoir fixé $N$.` },
            { v: 'non', t: R`$|f_N(x) - f_N(c)| < \eps / 3$ pour tout $x \in A$.`, fb: R`Seulement pour $x$ assez proche de $c$ : c'est ce que donne la continuité en $c$.` },
          ],
          ecrit: R`La fonction $f_N$ est continue en $c$ : il existe $\delta > 0$ tel que $|f_N(x) - f_N(c)| < \eps / 3$ pour tout $x \in A$ vérifiant $|x - c| < \delta$.`,
        },
        {
          q: R`Soit $x \in A$ tel que $|x - c| < \delta$. Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Par l'inégalité triangulaire, $|f(x) - f(c)| \leq |f(x) - f_N(x)| + |f_N(x) - f_N(c)| + |f_N(c) - f(c)| < \frac{\eps}{3} + \frac{\eps}{3} + \frac{\eps}{3} = \eps$.`, fb: R`La convergence uniforme sert deux fois, en $x$ et en $c$, avec le même $N$.` },
            { v: 'non', t: R`$|f(x) - f(c)| \leq |f(x) - f_N(x)| + |f_N(c) - f(c)| < \frac{2 \eps}{3}$.`, fb: R`On ne peut pas passer de $f_N(x)$ à $f_N(c)$ sans le dire : il manque l'écart $|f_N(x) - f_N(c)|$, contrôlé par la continuité de $f_N$.` },
            { v: 'non', t: R`$|f(x) - f(c)| = \lim_n |f_n(x) - f_n(c)| \leq \eps / 3$.`, fb: R`Il faudrait que $|f_n(x) - f_n(c)| < \eps / 3$ pour tous les $n$ avec le même $\delta$ : la continuité de chaque $f_n$ ne le donne pas.` },
          ],
          ecrit: R`Soit $x \in A$ tel que $|x - c| < \delta$. Par l'inégalité triangulaire, $|f(x) - f(c)| \leq |f(x) - f_N(x)| + |f_N(x) - f_N(c)| + |f_N(c) - f(c)| < \frac{\eps}{3} + \frac{\eps}{3} + \frac{\eps}{3} = \eps$. Ainsi, $f$ est continue en $c$.`,
        },
        {
          q: R`Et si chaque $f_n$ est continue sur $A$ ?`,
          options: [
            { v: 'ok', t: R`Ce qui précède vaut en tout point $c \in A$ : $f$ est continue sur $A$.`, fb: R`La continuité sur $A$, c'est la continuité en chaque point.` },
            { v: 'non', t: R`Il faut refaire la preuve avec un $\delta$ commun à tous les points $c$.`, fb: R`Pour la continuité, $\delta$ peut dépendre de $c$ ; un $\delta$ commun, ce serait la continuité uniforme (exercice T1).` },
          ],
          ecrit: R`Enfin, si chaque $f_n$ est continue sur $A$, ceci vaut en tout point $c \in A$ : $f$ est continue sur $A$. $\square$`,
        },
      ],
    },

    {
      id: 'non-unif-continuite', section: '2.2', source: 'Notes', numero: 'Corollaire 2.5', titre: R`Critère de non-convergence uniforme par la continuité`,
      enonce: R`Soient $f_n : A \ra \bR$ des fonctions continues sur $A$ convergeant simplement sur $A$ vers $f$. Si $f$ n'est pas continue sur $A$, alors la convergence n'est pas uniforme sur $A$.`,
      cadre: {
        hyp: [R`chaque $f_n : A \ra \bR$ est continue sur $A$`, R`$f_n \ra f$ simplement sur $A$`, R`$f$ n'est pas continue sur $A$`],
        pieges: [
          { t: R`$f_n \cvu f$ sur $A$`, fb: R`C'est ce qu'on va réfuter ; ce n'est pas une hypothèse de l'énoncé.` },
          { t: R`$f$ est continue sur $A$`, fb: R`C'est le contraire : $f$ n'est pas continue sur $A$.` },
        ],
        but: R`La convergence de $(f_n)$ vers $f$ n'est pas uniforme sur $A$.`,
        autres: [
          { t: R`La suite $(f_n)$ ne converge pas simplement sur $A$.`, fb: R`La convergence simple est une hypothèse ; c'est l'uniformité qui échoue.` },
          { t: R`Les $f_n$ ne sont pas continues sur $A$.`, fb: R`Elles le sont, par hypothèse.` },
        ],
      },
      etapes: [
        {
          q: R`Pour des $f_n$ continues sur $A$, le Théorème 2.4 dit : si $f_n \cvu f$ sur $A$, alors $f$ est continue sur $A$. Quelle en est la contraposée ?`,
          options: [
            { v: 'ok', t: R`Si $f$ n'est pas continue sur $A$, alors la convergence n'est pas uniforme sur $A$.`, fb: R`C'est exactement l'énoncé du corollaire.` },
            { v: 'non', t: R`Si $f$ n'est pas continue sur $A$, alors les $f_n$ ne sont pas continues sur $A$.`, fb: R`La continuité des $f_n$ reste une hypothèse fixe : on contrapose seulement « $f_n \cvu f \Ra f$ continue ».` },
            { v: 'non', t: R`Si $f$ est continue sur $A$, alors $f_n \cvu f$ sur $A$.`, fb: R`C'est la réciproque, et elle est fausse : $\frac{n x}{1 + n^2 x^2}$ converge simplement vers la fonction nulle, continue, sans converger uniformément sur $\bR$.` },
          ],
          ecrit: R`Pour des $f_n$ continues sur $A$, le Théorème 2.4 dit : si $f_n \cvu f$ sur $A$, alors $f$ est continue sur $A$. Par contraposée : si $f$ n'est pas continue sur $A$, alors on n'a pas $f_n \cvu f$ sur $A$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Ici, $f$ n'est pas continue sur $A$ : la convergence de $(f_n)$ vers sa limite simple $f$ n'est pas uniforme sur $A$.`, fb: R`Par exemple, $x^n$ sur $[0, 1]$ : les $f_n$ sont continues, la limite simple saute en $1$.` },
            { v: 'non', t: R`La suite $(f_n)$ ne converge vers aucune fonction.`, fb: R`Elle converge simplement vers $f$ ; seule l'uniformité échoue.` },
            { v: 'non', t: R`Il faut encore calculer $\normu{f_n - f}$.`, fb: R`Inutile : la contraposée du Théorème 2.4 suffit. Le calcul de la norme est une autre méthode (Théorème 2.2).` },
          ],
          ecrit: R`Ici, $f$ n'est pas continue sur $A$ : la convergence de $(f_n)$ vers $f$, qui est simple, n'est pas uniforme sur $A$. $\square$`,
        },
      ],
    },

    {
      id: 'unif-continue-limite', section: '2.2', source: 'Exercice T1', titre: R`Limite uniforme de fonctions uniformément continues`,
      enonce: R`Soient $f_n : A \ra \bR$ des fonctions uniformément continues sur $A$ telles que $f_n \cvu f$ sur $A$. Montrer que $f$ est uniformément continue sur $A$.`,
      cadre: {
        hyp: [R`chaque $f_n$ est uniformément continue sur $A$`, R`$f_n \cvu f$ sur $A$`],
        pieges: [
          { t: R`$f$ est uniformément continue sur $A$`, fb: R`C'est la conclusion.` },
          { t: R`$A$ est un intervalle fermé et borné`, fb: R`$A$ est quelconque ; sur un fermé borné, la continuité suffirait (théorème de Heine), mais ce n'est pas supposé.` },
          { t: R`$f_n \ra f$ simplement, sans plus`, fb: R`La convergence uniforme est supposée, et elle servira deux fois.` },
        ],
        but: R`Pour tout $\eps > 0$, il existe $\delta > 0$ tel que $|f(x) - f(y)| < \eps$ pour tous $x, y \in A$ vérifiant $|x - y| < \delta$.`,
        autres: [
          { t: R`Pour tout $y \in A$ et tout $\eps > 0$, il existe $\delta > 0$ tel que $|f(x) - f(y)| < \eps$ dès que $x \in A$ et $|x - y| < \delta$.`, fb: R`C'est la continuité : $\delta$ y dépend de $y$. L'uniforme continuité demande un $\delta$ commun à tous les points.` },
          { t: R`$f$ est continue sur $A$.`, fb: R`C'est vrai (Théorème 2.4), mais plus faible que le but.` },
        ],
      },
      etapes: [
        {
          q: R`Soit $\eps > 0$. Que fournissent la convergence uniforme et l'uniforme continuité de $f_N$ ?`,
          options: [
            { v: 'ok', t: R`Un $N$ tel que $|f_N(x) - f(x)| < \eps / 3$ pour tout $x \in A$, puis un $\delta > 0$ tel que $|f_N(x) - f_N(y)| < \eps / 3$ pour tous $x, y \in A$ avec $|x - y| < \delta$.`, fb: R`Le $\delta$ de l'uniforme continuité de $f_N$ ne dépend pas des points : c'est ce qui donnera un $\delta$ commun pour $f$.` },
            { v: 'non', t: R`Un $\delta > 0$ qui convient pour toutes les $f_n$ à la fois.`, fb: R`Chaque $f_n$ a son $\delta$ ; on fixe une seule fonction, $f_N$.` },
            { v: 'non', t: R`Un $N$ et un $\delta$ qui dépendent du point $x$.`, fb: R`Ni l'un ni l'autre ne dépend de $x$ : la convergence est uniforme, et $f_N$ est uniformément continue.` },
          ],
          ecrit: R`Soit $\eps > 0$. Par la convergence uniforme, il existe $N \in \bN$ tel que $|f_N(x) - f(x)| < \eps / 3$ pour tout $x \in A$. La fonction $f_N$ est uniformément continue sur $A$ : il existe $\delta > 0$ tel que $|f_N(x) - f_N(y)| < \eps / 3$ pour tous $x, y \in A$ vérifiant $|x - y| < \delta$.`,
        },
        {
          q: R`Soient $x, y \in A$ tels que $|x - y| < \delta$. Remettez la fin de la démonstration dans l'ordre ; certaines lignes sont des pièges.`,
          ordre: {
            lignes: [
              { id: 'tri', t: R`Par l'inégalité triangulaire, $|f(x) - f(y)| \leq |f(x) - f_N(x)| + |f_N(x) - f_N(y)| + |f_N(y) - f(y)|$.`, req: [] },
              { id: 'maj', t: R`Chacun des trois termes est $< \frac{\eps}{3}$ : $|f(x) - f(y)| < \frac{\eps}{3} + \frac{\eps}{3} + \frac{\eps}{3} = \eps$.`, req: ['tri'] },
              { id: 'fin', t: R`Le nombre $\delta$ ne dépend que de $\eps$ (et non de $x$ ni de $y$) : $f$ est uniformément continue sur $A$. $\square$`, req: ['maj'] },
            ],
            pieges: [
              { id: 'p1', t: R`Par la continuité de $f$, $|f(x) - f(y)| < \eps$.`, fb: R`La continuité de $f$ (Théorème 2.4) donne un $\delta$ qui dépend de $y$ : elle ne prouve pas l'uniforme continuité.` },
              { id: 'p2', t: R`Le nombre $\delta$ dépend de $x$ et de $y$, mais cela suffit.`, fb: R`Non : l'uniforme continuité exige un $\delta$ qui ne dépende que de $\eps$ ; c'est le cas ici.` },
            ],
          },
          ecrit: null,
          indice: R`D'abord l'inégalité triangulaire en trois termes, puis la majoration de chacun, puis la remarque sur $\delta$.`,
        },
      ],
    },

    {
      id: 'max-limite-unif', section: '2.2', source: 'Exercice T2', titre: R`Le maximum d'une limite uniforme`,
      enonce: R`Soient $f_n : [a, b] \ra \bR$ des fonctions continues telles que $f_n \cvu f$ sur $[a, b]$. Montrer que $f$ atteint un maximum sur $[a, b]$ et que $\max_{[a, b]} f_n \ra \max_{[a, b]} f$.`,
      cadre: {
        hyp: [R`chaque $f_n : [a, b] \ra \bR$ est continue`, R`$f_n \cvu f$ sur $[a, b]$`],
        pieges: [
          { t: R`$f$ est continue sur $[a, b]$`, fb: R`C'est vrai, mais c'est une conséquence (Théorème 2.4) qu'il faudra invoquer, pas une hypothèse.` },
          { t: R`$f$ atteint un maximum sur $[a, b]$`, fb: R`C'est une partie de la conclusion.` },
          { t: R`les $f_n$ sont croissantes`, fb: R`Rien de tel n'est supposé.` },
        ],
        but: R`$f$ atteint un maximum sur $[a, b]$, et $\max_{[a, b]} f_n \ra \max_{[a, b]} f$.`,
        autres: [
          { t: R`$\max_{[a, b]} f_n = \max_{[a, b]} f$ pour $n$ assez grand.`, fb: R`Les maximums se rapprochent, sans être égaux en général : pour $f_n = f + \frac{1}{n}$, ils diffèrent toujours de $\frac{1}{n}$.` },
          { t: R`Les points où $f_n$ atteint son maximum convergent vers un point où $f$ atteint le sien.`, fb: R`Ce n'est pas demandé, et c'est faux en général : ces points peuvent osciller (si $f$ atteint son maximum en deux points, par exemple).` },
        ],
        noteBut: R`Idée : encadrer $f_n$ entre $f - \lVert f_n - f \rVert_{[a, b]}$ et $f + \lVert f_n - f \rVert_{[a, b]}$, ce qui encadre le maximum de $f_n$ par celui de $f$.`,
      },
      etapes: [
        {
          q: R`Pourquoi les maximums existent-ils ?`,
          options: [
            { v: 'ok', t: R`Chaque $f_n$ est continue sur le fermé borné $[a, b]$, et $f$ aussi (Théorème 2.4) : par le théorème des bornes atteintes (MPU1045), elles atteignent un maximum.`, fb: R`Notons $M_n := \max_{[a, b]} f_n$ et $M := \max_{[a, b]} f$.` },
            { v: 'non', t: R`$f$ atteint un maximum parce que chaque $f_n$ atteint le sien.`, fb: R`Il faut d'abord la continuité de $f$ (Théorème 2.4), puis le théorème des bornes atteintes.` },
            { v: 'non', t: R`Parce que $[a, b]$ ne contient qu'un nombre fini de points.`, fb: R`L'intervalle $[a, b]$ contient une infinité de points ; c'est la continuité sur un fermé borné qui donne le maximum.` },
          ],
          ecrit: R`<i>Existence des maximums.</i> Chaque $f_n$ est continue sur $[a, b]$, et $f$ l'est aussi par le Théorème 2.4. Par le théorème des bornes atteintes (MPU1045), $f_n$ et $f$ atteignent un maximum sur $[a, b]$ ; notons-les $M_n := \max_{[a, b]} f_n$ et $M := \max_{[a, b]} f$.`,
        },
        {
          q: R`<i>Comparaison.</i> Remettez la comparaison des maximums dans l'ordre. Touchez les lignes pour les ajouter ; certaines sont des pièges.`,
          ordre: {
            lignes: [
              { id: 'eta', t: R`Posons $\eta_n := \lVert f_n - f \rVert_{[a, b]}$, fini ($f_n - f$ est continue sur $[a, b]$, donc bornée) et tendant vers $0$ (Théorème 2.2) ; par la propriété du supremum, $|f_n(x) - f(x)| \leq \eta_n$ pour tout $x \in [a, b]$.`, req: [] },
              { id: 'haut', t: R`Pour tout $x \in [a, b]$, $f_n(x) \leq f(x) + \eta_n \leq M + \eta_n$ : le nombre $M + \eta_n$ majore $f_n$, d'où $M_n \leq M + \eta_n$.`, req: ['eta'] },
              { id: 'bas', t: R`De même, $f(x) \leq f_n(x) + \eta_n \leq M_n + \eta_n$ pour tout $x \in [a, b]$, d'où $M \leq M_n + \eta_n$.`, req: ['eta'] },
              { id: 'abs', t: R`Par conséquent, $- \eta_n \leq M_n - M \leq \eta_n$, c'est-à-dire $|M_n - M| \leq \eta_n$.`, req: ['haut', 'bas'] },
              { id: 'fin', t: R`Comme $\eta_n \ra 0$, on obtient $M_n \ra M$, c'est-à-dire $\max_{[a, b]} f_n \ra \max_{[a, b]} f$. $\square$`, req: ['abs'] },
            ],
            pieges: [
              { id: 'p1', t: R`Pour tout $x$, $f_n(x) \leq M_n$ et $f(x) \leq M$, donc $|M_n - M| \leq |f_n(x) - f(x)| \leq \eta_n$.`, fb: R`On ne peut pas comparer les maximums en un même point $x$ : $f_n$ et $f$ n'atteignent pas forcément leur maximum au même endroit.` },
              { id: 'p2', t: R`Si $f_n$ atteint son maximum en $x_n$, alors $M_n - M = f_n(x_n) - f(x_n)$.`, fb: R`C'est faux en général : $f(x_n)$ n'est pas forcément le maximum $M$ de $f$ ; on a seulement $f(x_n) \leq M$.` },
            ],
          },
          ecrit: null,
          indice: R`D'abord $\eta_n$, puis les deux inégalités (dans n'importe quel ordre), puis $|M_n - M| \leq \eta_n$, puis la conclusion.`,
        },
      ],
    },

    {
      id: 'lipschitz-limite', section: '2.2', source: 'Exercice T3', titre: R`Limite de fonctions lipschitziennes`,
      enonce: R`Soient $K > 0$ et $f_n : A \ra \bR$ telles que $|f_n(x) - f_n(y)| \leq K \, |x - y|$ pour tous $x, y \in A$ et tout $n$. Montrer que si $f_n \cvu f$ sur $A$, alors $|f(x) - f(y)| \leq K \, |x - y|$ pour tous $x, y \in A$. La convergence simple suffit-elle ?`,
      cadre: {
        hyp: [R`$K > 0$, et $|f_n(x) - f_n(y)| \leq K \, |x - y|$ pour tous $x, y \in A$ et tout $n$`, R`$f_n \cvu f$ sur $A$`],
        pieges: [
          { t: R`les $f_n$ sont dérivables, avec $|f_n'| \leq K$`, fb: R`Rien ne suppose la dérivabilité ; la condition de Lipschitz suffit.` },
          { t: R`$|f(x) - f(y)| \leq K \, |x - y|$ pour tous $x, y \in A$`, fb: R`C'est la conclusion.` },
          { t: R`$A$ est un intervalle`, fb: R`$A$ est quelconque.` },
        ],
        but: R`$|f(x) - f(y)| \leq K \, |x - y|$ pour tous $x, y \in A$ ; et une réponse justifiée pour la convergence simple.`,
        autres: [
          { t: R`$|f(x) - f(y)| < K \, |x - y|$ pour tous $x \neq y$ dans $A$.`, fb: R`L'inégalité large est la bonne : le passage à la limite ne conserve pas les inégalités strictes, et l'égalité est possible ($f_n = f = K x$).` },
          { t: R`La suite $(f_n)$ converge uniformément vers $f$ sur $A$.`, fb: R`C'est l'hypothèse.` },
        ],
      },
      etapes: [
        {
          q: R`Soient $x, y \in A$ et $n \in \bN$. Majorez $|f(x) - f(y)|$ en passant par $f_n(x)$ et $f_n(y)$. Tapez <code>d</code> pour $\normu{f_n - f}$, <code>K</code> pour $K$ et <code>h</code> pour $|x - y|$.`,
          saisie: {
            invite: R`$|f(x) - f(y)| \leq$`, vars: { d: ['d'], K: ['K'], h: ['h'] }, noms: { d: R`\normu{f_n - f}`, h: R`|x - y|` },
            solution: '2d + K h', faux: ['d + K h', 'K h', '2 d', '2 d + 2 K h'],
            tests: [
              T.majore(R`$|f(x) - f(y)| \leq$ votre majorant, dans tous les cas permis`, (Z) => {
                const d = Z.u(0, 5), K = Z.u(0.1, 10), h = Z.u(0, 3);
                return { d, K, h, _g: Z.parmi([1, Z.r()]) * 2 * d + Z.parmi([1, Z.r()]) * K * h };
              }, (c) => c._g, 400),
              T.fn(R`Votre majorant vaut $K \, |x - y|$ lorsque $\normu{f_n - f} = 0$`, (Z) => ({ K: Z.u(0.1, 10), h: Z.u(0.1, 3) }),
                (f, c) => f({ d: 0, K: c.K, h: c.h }) <= c.K * c.h * (1 + 1e-9) || R`même avec $\normu{f_n - f} = 0$, votre majorant dépasse $K \, |x - y|$ : à la limite, on n'obtiendrait pas la constante $K$.`, 40),
            ],
          },
          ecrit: R`Soient $x, y \in A$. Pour tout $n \in \bN$, l'inégalité triangulaire et l'hypothèse donnent $|f(x) - f(y)| \leq |f(x) - f_n(x)| + |f_n(x) - f_n(y)| + |f_n(y) - f(y)| \leq 2 \, \normu{f_n - f} + K \, |x - y|$.`,
          indice: R`$|f(x) - f(y)| \leq |f(x) - f_n(x)| + |f_n(x) - f_n(y)| + |f_n(y) - f(y)|$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Comme $\normu{f_n - f} \ra 0$ (Théorème 2.2), le passage à la limite $n \ra \infty$ donne $|f(x) - f(y)| \leq K \, |x - y|$.`, fb: R`Le membre de gauche ne dépend pas de $n$.` },
            { v: 'non', t: R`On prend $n$ assez grand : $|f(x) - f(y)| \leq K \, |x - y|$.`, fb: R`Pour $n$ fixé, il reste le terme $2 \, \normu{f_n - f}$, en général non nul : il faut passer à la limite.` },
            { v: 'non', t: R`On obtient $|f(x) - f(y)| < K \, |x - y|$.`, fb: R`Le passage à la limite donne une inégalité large.` },
          ],
          ecrit: R`Comme $\normu{f_n - f} \ra 0$ (Théorème 2.2), le passage à la limite $n \ra \infty$ dans cette inégalité donne $|f(x) - f(y)| \leq K \, |x - y|$.`,
        },
        {
          q: R`La convergence simple suffit-elle ?`,
          options: [
            { v: 'ok', t: R`Oui : pour $x, y$ fixés, $f_n(x) \ra f(x)$ et $f_n(y) \ra f(y)$, et le passage à la limite dans $|f_n(x) - f_n(y)| \leq K \, |x - y|$ donne $|f(x) - f(y)| \leq K \, |x - y|$.`, fb: R`Chaque inégalité ne fait intervenir que deux points fixés : la convergence en ces deux points suffit.` },
            { v: 'non', t: R`Non : il faut la convergence uniforme, comme pour la continuité (exemple de $x^n$).`, fb: R`Pour $x^n$, la constante de Lipschitz n'est pas commune à toutes les $f_n$ ($|f_n'(1)| = n$). Ici, elle l'est, et deux points fixés suffisent.` },
          ],
          ecrit: R`<i>La convergence simple suffit.</i> Par hypothèse, $|f_n(x) - f_n(y)| \leq K \, |x - y|$ pour tous $x, y \in A$ et $n \in \bN$. Par la convergence simple, pour $x, y \in A$, $f_n(x) \ra f(x)$ et $f_n(y) \ra f(y)$ ; en passant à la limite, on obtient $|f(x) - f(y)| \leq K \, |x - y|$. $\square$`,
        },
      ],
    },
  ];

  (G.NIVEAUX = G.NIVEAUX || []).push(...NIVEAUX);
})(typeof window !== 'undefined' ? window : globalThis);
