/* Atelier des preuves — les niveaux de la section 2.4 (interversion de la limite et de
   l'intégrale) : le théorème d'interversion, un exemple, le Corollaire 2.8 (question 9 du
   minitest 7, où sa démonstration avait été reportée) et l'existence d'une fonction égale à sa
   dérivée (diapo2-4.tex), et les exercices théoriques T1 et T2 (exo-sols2-4.tex). Le théorème de
   convergence bornée (Théorème 2.9) est admis dans les notes. Même format que niveaux.js. */
(function (G) {
  'use strict';
  const R = String.raw;
  const { T, fact } = G.Atelier;

  const NIVEAUX = [
    {
      id: 'interversion-integrale', section: '2.4', source: 'Notes', numero: 'Théorème 2.7', titre: R`Interversion de la limite et de l'intégrale`,
      enonce: R`Soient $(f_n)$ une suite de fonctions intégrables sur $[a, b]$ et $f : [a, b] \ra \bR$. Si $f_n \cvu f$ sur $[a, b]$, alors $f \in \Rab$ et $\int_a^b f = \lim_{n \ra \infty} \int_a^b f_n$. Plus précisément, $\Big| \int_a^b f_n - \int_a^b f \Big| \leq (b - a) \, \lVert f_n - f \rVert_{[a, b]}$ pour tout $n$.`,
      cadre: {
        hyp: [R`chaque $f_n$ est intégrable sur $[a, b]$`, R`$f_n \cvu f$ sur $[a, b]$`],
        pieges: [
          { t: R`$f \in \Rab$`, fb: R`L'intégrabilité de $f$ fait partie de la conclusion : c'est même le cœur de la démonstration.` },
          { t: R`les $f_n$ sont continues sur $[a, b]$`, fb: R`Seule l'intégrabilité des $f_n$ est supposée.` },
          { t: R`$f_n \ra f$ simplement, sans plus`, fb: R`La convergence simple ne suffirait pas : la bosse glissante $\varphi_n$ tend vers $0$ en chaque point, alors que $\int_0^1 \varphi_n = \frac{1}{2}$.` },
        ],
        but: R`$f \in \Rab$, $\int_a^b f = \lim_{n \ra \infty} \int_a^b f_n$, et $\Big| \int_a^b f_n - \int_a^b f \Big| \leq (b - a) \, \lVert f_n - f \rVert_{[a, b]}$ pour tout $n$.`,
        autres: [
          { t: R`$\int_a^b f = \lim_{n \ra \infty} \int_a^b f_n$, sans rien dire de l'intégrabilité de $f$.`, fb: R`L'intégrale de $f$ n'a de sens que si $f$ est intégrable : cela fait partie de la conclusion.` },
          { t: R`$\int_a^b f_n \ra \int_a^b f$ dès que $f_n \ra f$ simplement.`, fb: R`C'est faux (bosse glissante), et ce n'est pas l'énoncé.` },
        ],
        noteBut: R`Plan des notes : (1) $f$ est bornée ; (2) $f$ satisfait le critère d'intégrabilité ; (3) majoration de $\big| \int_a^b f_n - \int_a^b f \big|$.`,
      },
      etapes: [
        {
          q: R`(1) Par la convergence uniforme (avec $\eps = 1$), il existe $N$ tel que $|f_n(x) - f(x)| < 1$ pour tout $n \geq N$ et tout $x \in [a, b]$. Pourquoi $f$ est-elle bornée ?`,
          options: [
            { v: 'ok', t: R`La fonction $f_N$ est intégrable, donc bornée : $|f_N| \leq K$ ; d'où $|f(x)| \leq |f_N(x)| + 1 \leq K + 1$ pour tout $x \in [a, b]$.`, fb: R`Une fonction intégrable est bornée (Théorème 1.1).` },
            { v: 'non', t: R`Parce qu'une limite de fonctions bornées est toujours bornée.`, fb: R`C'est faux pour la convergence simple ($\min \{ 1/x, n \}$ sur $(0, 1]$) ; c'est la convergence uniforme qui sert.` },
            { v: 'non', t: R`Parce que $f$ est continue, comme limite uniforme.`, fb: R`Les $f_n$ ne sont pas supposées continues.` },
          ],
          ecrit: R`(1) <i>$f$ est bornée.</i> Par la convergence uniforme (avec $\eps = 1$), il existe $N$ tel que $|f_n(x) - f(x)| < 1$ pour tout $n \geq N$ et tout $x \in [a, b]$. La fonction $f_N$ est intégrable, donc bornée : $|f_N| \leq K$. Ainsi, $|f(x)| \leq |f_N(x)| + 1 \leq K + 1$ pour tout $x \in [a, b]$.`,
        },
        {
          q: R`(2) Soit $\eps > 0$. On choisit $n$ tel que $\eta := \lVert f_n - f \rVert_{[a, b]} < s$, puis une partition $\cP$ telle que $\SDs{f_n}{\cP} - \SDi{f_n}{\cP} < \frac{\eps}{2}$ ; on montrera que $\SDs{f}{\cP} - \SDi{f}{\cP} \leq \SDs{f_n}{\cP} - \SDi{f_n}{\cP} + 2 \eta \, (b - a)$. Quel seuil $s > 0$ choisir ? Tapez-le en fonction de <code>eps</code>, <code>a</code> et <code>b</code>.`,
          saisie: {
            invite: R`$s =$`, vars: { eps: ['eps', 'epsilon'], a: ['a'], b: ['b'] }, noms: { eps: R`\eps` },
            solution: 'eps/(4(b - a))', faux: ['eps/(2(b - a))', 'eps/4', 'eps/(b - a)', 'eps'],
            tests: [
              T.vrai(R`$s > 0$ et $\frac{\eps}{2} + 2 s \, (b - a) \leq \eps$, pour tous $\eps > 0$ et $a < b$`, (Z) => {
                const a = Z.u(-10, 10);
                return { eps: Z.u(0.001, 5), a, b: a + Z.parmi([Z.u(0.01, 1), Z.u(1, 20)]) };
              }, (v, c) => (v > 0 && c.eps / 2 + 2 * v * (c.b - c.a) <= c.eps * (1 + 1e-12)) || (v <= 0 ? R`votre seuil n'est pas $> 0$.` : R`avec ce seuil, $\frac{\eps}{2} + 2 \eta \, (b - a)$ peut dépasser $\eps$.`), 300),
            ],
          },
          ecrit: (l) => R`(2) <i>Intégrabilité.</i> Soit $\eps > 0$. ` + (l === R`\frac{\eps}{4 \, \left(b - a\right)}` ? ''
            : R`Tout seuil $s$ tel que $0 < s \leq \frac{\eps}{4 (b - a)}$ convient, par exemple $s := ` + l + R`$ ; les notes prennent $\frac{\eps}{4 (b - a)}$. `) +
            R`Par la caractérisation de la convergence uniforme par la norme uniforme (Théorème 2.2), il existe $n \in \bN$ tel que $\eta := \lVert f_n - f \rVert_{[a, b]} < \frac{\eps}{4 (b - a)}$. Comme $f_n \in \Rab$, le critère d'intégrabilité fournit une partition $\cP = \{ x_0, \ldots, x_p \}$ de $[a, b]$ telle que $\SDs{f_n}{\cP} - \SDi{f_n}{\cP} < \eps / 2$. Notons $m_k(f)$ et $M_k(f)$ l'infimum et le supremum de $f$ sur $[x_{k-1}, x_k]$, et de même pour $f_n$.`,
          indice: R`Il faut $2 s \, (b - a) \leq \frac{\eps}{2}$.`,
        },
        {
          q: R`Comment comparer $M_k(f) - m_k(f)$ et $M_k(f_n) - m_k(f_n)$ ?`,
          options: [
            { v: 'ok', t: R`Pour $x \in [x_{k-1}, x_k]$, $f_n(x) - \eta \leq f(x) \leq f_n(x) + \eta$, d'où $m_k(f) \geq m_k(f_n) - \eta$ et $M_k(f) \leq M_k(f_n) + \eta$ : $M_k(f) - m_k(f) \leq M_k(f_n) - m_k(f_n) + 2 \eta$.`, fb: R`On passe à l'infimum dans une inégalité, au supremum dans l'autre.` },
            { v: 'non', t: R`$M_k(f) - m_k(f) \leq \eta$.`, fb: R`Les oscillations de $f_n$ ne sont pas nulles : celle de $f$ est proche de celle de $f_n$, pas de $0$.` },
            { v: 'non', t: R`$M_k(f) = M_k(f_n) + \eta$ et $m_k(f) = m_k(f_n) - \eta$.`, fb: R`On n'a que des inégalités.` },
          ],
          ecrit: R`Pour $x \in [x_{k-1}, x_k]$, on a $f(x) \geq f_n(x) - \eta \geq m_k(f_n) - \eta$ et $f(x) \leq f_n(x) + \eta \leq M_k(f_n) + \eta$. En prenant l'infimum et le supremum, $m_k(f) \geq m_k(f_n) - \eta$ et $M_k(f) \leq M_k(f_n) + \eta$. Ainsi, $M_k(f) - m_k(f) \leq M_k(f_n) - m_k(f_n) + 2 \eta$.`,
        },
        {
          q: R`En multipliant par $(x_k - x_{k-1})$ et en sommant sur $k$, que conclure ?`,
          options: [
            { v: 'ok', t: R`$\SDs{f}{\cP} - \SDi{f}{\cP} \leq \SDs{f_n}{\cP} - \SDi{f_n}{\cP} + 2 \eta \, (b - a) < \frac{\eps}{2} + \frac{\eps}{2} = \eps$ : par le critère d'intégrabilité, $f \in \Rab$.`, fb: R`Comme $\eps > 0$ était arbitraire, le critère s'applique.` },
            { v: 'non', t: R`On obtient directement $\int_a^b f = \int_a^b f_n$.`, fb: R`On ne compare ici que des sommes de Darboux de $f$ entre elles ; et les intégrales de $f$ et de $f_n$ diffèrent en général.` },
            { v: 'non', t: R`Cela ne vaut que pour une partition, donc on ne peut rien conclure.`, fb: R`Le critère d'intégrabilité demande exactement cela : pour chaque $\eps > 0$, une partition.` },
          ],
          ecrit: R`En multipliant par $\Dx{k}$ puis en sommant sur $k$, $\SDs{f}{\cP} - \SDi{f}{\cP} \leq \SDs{f_n}{\cP} - \SDi{f_n}{\cP} + 2 \eta \, (b - a) < \frac{\eps}{2} + \frac{\eps}{2} = \eps$. Comme $\eps > 0$ était arbitraire, le critère d'intégrabilité donne $f \in \Rab$.`,
        },
        {
          q: R`(3) Comment majorer $\big| \int_a^b f_n - \int_a^b f \big|$ ?`,
          options: [
            { v: 'ok', t: R`Par linéarité, $f_n - f \in \Rab$ et $|f_n - f| \leq \lVert f_n - f \rVert_{[a, b]}$ ; le théorème de majoration de la section 1.4 donne $\big| \int_a^b (f_n - f) \big| \leq (b - a) \, \lVert f_n - f \rVert_{[a, b]} \ra 0$.`, fb: R`Le membre de droite tend vers $0$ (Théorème 2.2).` },
            { v: 'non', t: R`$\big| \int_a^b f_n - \int_a^b f \big| \leq \int_a^b |f_n| + \int_a^b |f|$.`, fb: R`C'est vrai, mais cette borne ne tend pas vers $0$.` },
            { v: 'non', t: R`Par le théorème fondamental du calcul.`, fb: R`Les $f_n$ ne sont pas supposées continues ; et c'est la majoration de l'intégrale qui sert ici.` },
          ],
          ecrit: R`(3) <i>Majoration.</i> Par linéarité, $f_n - f \in \Rab$, et $|f_n - f| \leq \lVert f_n - f \rVert_{[a, b]}$ sur $[a, b]$. Par le théorème de majoration de la section 1.4, $\Big| \int_a^b f_n - \int_a^b f \Big| = \Big| \int_a^b (f_n - f) \Big| \leq (b - a) \, \lVert f_n - f \rVert_{[a, b]}$. Le membre de droite tend vers $0$, d'où $\int_a^b f_n \ra \int_a^b f$. $\square$`,
        },
      ],
    },

    {
      id: 'limite-integrale-n-x2', section: '2.4', source: 'Exemple', apres: 'Théorème 2.7', titre: R`$\lim_n \int_0^1 \frac{n}{n + x^2} \, dx$`,
      enonce: R`Calculer $\lim_{n \ra \infty} \int_0^1 \frac{n}{n + x^2} \, dx$.`,
      cadre: {
        hyp: [], aucune: R`Aucune : on demande de calculer une limite.`,
        pieges: [
          { t: R`$\frac{n}{n + x^2} \cvu 1$ sur $[0, 1]$`, fb: R`C'est une étape à démontrer, pas une donnée.` },
          { t: R`on peut intervertir la limite et l'intégrale`, fb: R`Il faut le justifier : c'est tout l'objet de l'exemple.` },
        ],
        but: R`La valeur de $\lim_{n \ra \infty} \int_0^1 \frac{n}{n + x^2} \, dx$, en justifiant l'interversion de la limite et de l'intégrale.`,
        autres: [
          { t: R`Une valeur, obtenue en remplaçant $\frac{n}{n + x^2}$ par sa limite, sans justification.`, fb: R`L'interversion doit être justifiée : la bosse glissante montre qu'elle peut échouer.` },
          { t: R`Une primitive de $\frac{n}{n + x^2}$.`, fb: R`C'est une autre méthode ; l'exemple illustre le Théorème 2.7, qui évite le calcul de primitives.` },
        ],
      },
      etapes: [
        {
          q: R`Posons $f_n(x) := \frac{n}{n + x^2}$. Quelle est sa limite simple sur $[0, 1]$ ?`,
          options: [
            { v: 'ok', t: R`$f_n(x) = \frac{1}{1 + x^2 / n} \ra 1$ pour tout $x \in [0, 1]$.`, fb: R`On divise le numérateur et le dénominateur par $n$.` },
            { v: 'non', t: R`$f_n(x) \ra 0$.`, fb: R`Le numérateur $n$ croît aussi vite que le dénominateur $n + x^2$.` },
            { v: 'non', t: R`$f_n(x) \ra \frac{1}{1 + x^2}$.`, fb: R`C'est $f_1$ ; lorsque $n \ra \infty$, le terme $\frac{x^2}{n}$ tend vers $0$.` },
          ],
          ecrit: R`Posons $f_n(x) := \frac{n}{n + x^2}$. Pour $x \in [0, 1]$, $\lim_{n \ra \infty} f_n(x) = \lim_{n \ra \infty} \frac{1}{1 + x^2 / n} = 1$.`,
        },
        {
          q: R`Majorez $|f_n(x) - 1| = \frac{x^2 / n}{1 + x^2 / n}$, pour $x \in [0, 1]$, par une quantité qui ne dépend pas de $x$ et qui tend vers $0$. Tapez <code>n</code> pour $n$.`,
          saisie: {
            invite: R`$|f_n(x) - 1| \leq$`, vars: { n: ['n'] },
            interdites: { x: 'Le majorant ne doit pas dépendre de x.' },
            solution: '1/n', faux: ['1/(n+2)', '1/n^2', '1'],
            tests: [
              T.majore(R`$|f_n(x) - 1| \leq$ votre majorant, pour $x \in [0, 1]$`, (Z) => ({ n: Z.i(1, 5000), _x: Z.parmi([1, Z.r()]) }), (c) => (c._x * c._x / c.n) / (1 + c._x * c._x / c.n), 300),
              T.fn(R`Votre majorant tend vers $0$ lorsque $n \ra \infty$`, () => ({}), (f) => {
                const v = f({ n: 1e8 });
                return (Number.isFinite(v) && Math.abs(v) < 1e-3) || R`votre majorant ne tend pas vers $0$.`;
              }, 1),
            ],
          },
          ecrit: R`En fait, $\sup_{0 \leq x \leq 1} |f_n(x) - 1| = \sup_{0 \leq x \leq 1} \frac{x^2 / n}{1 + x^2 / n} \leq \sup_{0 \leq x \leq 1} \frac{x^2}{n} \leq \frac{1}{n}$. Donc $\lVert f_n - 1 \rVert_{[0, 1]} \leq \frac{1}{n} \ra 0$ et $f_n \cvu 1$ sur $[0, 1]$.`,
          indice: R`Le dénominateur $1 + x^2 / n$ est $\geq 1$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Les $f_n$ sont continues, donc intégrables, et $f_n \cvu 1$ : par le Théorème 2.7, $\int_0^1 f_n \ra \int_0^1 1 \, dx = 1$.`, fb: R`L'interversion est justifiée par la convergence uniforme.` },
            { v: 'non', t: R`$\int_0^1 f_n \ra 1$, car $f_n \ra 1$ simplement.`, fb: R`La convergence simple ne justifie pas l'interversion (bosse glissante) ; ici, c'est la convergence uniforme qui la justifie.` },
            { v: 'non', t: R`La limite vaut $\int_0^1 \frac{dx}{1 + x^2} = \frac{\pi}{4}$.`, fb: R`C'est l'intégrale de $f_1$ ; la limite des $f_n$ est la constante $1$.` },
          ],
          ecrit: R`Les $f_n$ sont continues, donc intégrables, et le Théorème 2.7 donne $\lim_{n \ra \infty} \int_0^1 \frac{dx}{1 + x^2 / n} = \int_0^1 1 \, dx = 1$. $\square$`,
        },
      ],
    },

    {
      id: 'integrales-indefinies-unif', section: '2.4', source: 'Notes', numero: 'Corollaire 2.8', titre: R`Limite des intégrales et des intégrales indéfinies`,
      enonce: R`Soient $f_n \in \Rab$ telles que $f_n \cvu f$ sur $[a, b]$. (a) Si chaque $f_n$ est continue sur $[a, b]$, alors $f$ est continue sur $[a, b]$ et $\int_a^b f_n \ra \int_a^b f$. (b) Posons $F_n(x) := \int_a^x f_n$ et $F(x) := \int_a^x f$ pour $x \in [a, b]$. Alors $F_n \cvu F$ sur $[a, b]$, avec $\lVert F_n - F \rVert_{[a, b]} \leq (b - a) \, \lVert f_n - f \rVert_{[a, b]}$.`,
      // La démonstration, laissée pour un minitest dans les notes, est celle de la question 9 du minitest 7.
      cadre: {
        hyp: [R`$f_n \in \Rab$ pour tout $n$`, R`$f_n \cvu f$ sur $[a, b]$`, R`en (a) : chaque $f_n$ est continue sur $[a, b]$`],
        pieges: [
          { t: R`$f \in \Rab$`, fb: R`C'est vrai, mais c'est une conséquence du Théorème 2.7 qu'il faudra invoquer, pas une hypothèse.` },
          { t: R`en (b) : chaque $f_n$ est continue sur $[a, b]$`, fb: R`La continuité n'est supposée qu'en (a).` },
          { t: R`$F_n \cvu F$ sur $[a, b]$`, fb: R`C'est la conclusion de (b).` },
        ],
        but: R`(a) $f$ est continue sur $[a, b]$ et $\int_a^b f_n \ra \int_a^b f$ ; (b) $F_n \cvu F$ sur $[a, b]$, avec $\lVert F_n - F \rVert_{[a, b]} \leq (b - a) \, \lVert f_n - f \rVert_{[a, b]}$.`,
        autres: [
          { t: R`(a) $f$ est continue et $\int_a^b f_n \ra \int_a^b f$ ; (b) $F_n \ra F$ simplement sur $[a, b]$.`, fb: R`En (b), la convergence est uniforme, avec un contrôle de la norme.` },
          { t: R`(a) $f$ est dérivable ; (b) $F_n' \cvu F'$ sur $[a, b]$.`, fb: R`Il n'est pas question de dérivées : (b) porte sur les intégrales indéfinies elles-mêmes.` },
        ],
        noteBut: R`On démontre (a), puis (b) ; l'outil principal est le Théorème 2.7, dont les hypothèses ($f_n \in \Rab$ et $f_n \cvu f$) sont exactement celles de l'énoncé.`,
      },
      etapes: [
        {
          q: R`(a) Supposons chaque $f_n$ continue sur $[a, b]$. D'où viennent la continuité de $f$ et la convergence des intégrales ?`,
          options: [
            { v: 'ok', t: R`Du Théorème 2.4 (continuité de la limite uniforme) pour la continuité de $f$, et du Théorème 2.7 (interversion) pour les intégrales.`, fb: R`Deux théorèmes, deux conclusions.` },
            { v: 'non', t: R`Du Théorème 2.7 seul.`, fb: R`Le Théorème 2.7 ne dit rien de la continuité de $f$.` },
            { v: 'non', t: R`Du théorème de convergence bornée.`, fb: R`Il demanderait de savoir d'avance que $f \in \Rab$ ; ici, la convergence uniforme permet le Théorème 2.7.` },
          ],
          ecrit: R`<i>Partie (a).</i> Supposons chaque $f_n$ continue sur $[a, b]$. Par le Théorème 2.4, $f$ est continue sur $[a, b]$ ; et, par le Théorème 2.7, $\int_a^b f_n \ra \int_a^b f$. La partie (a) est établie.`,
        },
        {
          q: R`(b) Remettez la démonstration de la partie (b) dans l'ordre. Touchez les lignes pour les ajouter ; certaines sont des pièges.`,
          ordre: {
            lignes: [
              { id: 'def', t: R`<i>Partie (b).</i> Par le Théorème 2.7, $f \in \Rab$ ; par le corollaire de restriction (section 1.4), $f_n$ et $f$ sont intégrables sur $[a, x]$ pour tout $x \in (a, b]$ (et $\int_a^a := 0$), de sorte que $F_n$ et $F$ sont bien définies sur $[a, b]$.`, req: [] },
              { id: 'lin', t: R`Soit $x \in [a, b]$. Par linéarité de l'intégrale, $F_n(x) - F(x) = \int_a^x f_n - \int_a^x f = \int_a^x (f_n - f)$.`, req: ['def'] },
              { id: 'maj', t: R`Posons $\eta_n := \lVert f_n - f \rVert_{[a, b]}$, qui est fini ($f_n - f$ est intégrable, donc bornée). Comme $|f_n(t) - f(t)| \leq \eta_n$ pour tout $t \in [a, x]$, le théorème de majoration de la section 1.4 donne $|F_n(x) - F(x)| \leq (x - a) \, \eta_n \leq (b - a) \, \eta_n$.`, req: ['lin'] },
              { id: 'sup', t: R`Le point $x$ étant arbitraire et le majorant $(b - a) \, \eta_n$ ne dépendant pas de $x$, la propriété du supremum donne $\lVert F_n - F \rVert_{[a, b]} \leq (b - a) \, \lVert f_n - f \rVert_{[a, b]}$.`, req: ['maj'] },
              { id: 'fin', t: R`Comme $f_n \cvu f$, on a $\eta_n \ra 0$ (Théorème 2.2), donc $\lVert F_n - F \rVert_{[a, b]} \ra 0$ par le théorème des gendarmes, et $F_n \cvu F$ sur $[a, b]$ (Théorème 2.2). $\square$`, req: ['sup'] },
            ],
            pieges: [
              { id: 'p1', t: R`Soit $x \in [a, b]$. Par le théorème fondamental du calcul, $F_n'(x) - F'(x) = f_n(x) - f(x)$.`, fb: R`Les $f_n$ ne sont pas supposées continues en (b), et les dérivées ne servent pas : on majore directement l'intégrale de $f_n - f$.` },
              { id: 'p2', t: R`Le majorant dépend de $x$ : on ne peut conclure qu'à la convergence simple.`, fb: R`Le majorant $(b - a) \, \eta_n$ ne dépend pas de $x$ : c'est ce qui donne la convergence uniforme.` },
            ],
          },
          ecrit: null,
          indice: R`D'abord le sens de $F_n$ et $F$, puis la linéarité, la majoration en un point, le passage au supremum, et enfin la conclusion.`,
        },
      ],
    },

    {
      id: 'fonction-e', section: '2.4', source: 'Notes', numero: 'Théorème 2.10', titre: R`Une fonction égale à sa dérivée`,
      enonce: R`Il existe une fonction $E : \bR \ra \bR$ qui satisfait (a) $E'(x) = E(x)$ pour tout $x \in \bR$ et (b) $E(0) = 1$.`,
      cadre: {
        hyp: [], aucune: R`Aucune : l'énoncé affirme une existence, sans rien supposer.`,
        pieges: [
          { t: R`la fonction exponentielle existe et vérifie $\exp' = \exp$`, fb: R`C'est un résultat de la section 1.7, mais l'énoncé ne suppose rien : ici, on construit $E$ comme limite d'une suite de fonctions.` },
          { t: R`$E_n \cvu E$ sur $\bR$`, fb: R`Ce n'est pas une hypothèse ; la preuve établira la convergence uniforme sur chaque intervalle $[-A, A]$.` },
        ],
        but: R`Il existe une fonction $E : \bR \ra \bR$, dérivable, telle que $E' = E$ sur $\bR$ et $E(0) = 1$.`,
        autres: [
          { t: R`La fonction $E$ telle que $E' = E$ et $E(0) = 1$ est unique.`, fb: R`L'unicité est l'exercice T2 de la section 1.7 ; ici, on démontre l'existence.` },
          { t: R`La suite $\big( 1 + x + \cdots + \frac{x^n}{n!} \big)$ converge pour tout $x \in \bR$.`, fb: R`C'est une étape de la démonstration, pas le but.` },
        ],
      },
      etapes: [
        {
          q: R`On définit $E_1(x) := 1 + x$ et $E_{n+1}(x) := 1 + \int_0^x E_n(t) \, dt$. Pourquoi les $E_n$ sont-elles bien définies, avec $E_{n+1}' = E_n$ ?`,
          options: [
            { v: 'ok', t: R`Par récurrence : si $E_n$ est continue, elle est intégrable sur chaque intervalle fermé et borné, et le TFC (deuxième forme) montre que $E_{n+1}$ est dérivable, donc continue, avec $E_{n+1}' = E_n$.`, fb: R`C'est l'argument des notes.` },
            { v: 'detour', t: R`Parce que chaque $E_n$ est un polynôme (exercice T2).`, fb: R`C'est juste, mais l'exercice T2 suppose déjà les $E_n$ définies ; les notes passent par la continuité et le TFC.` },
            { v: 'non', t: R`Par le Théorème 2.7.`, fb: R`Il s'agit ici de chaque $E_n$, pas d'une limite.` },
          ],
          ecrit: R`Définissons la suite de fonctions $(E_n)$ par $E_1(x) := 1 + x$ et $E_{n+1}(x) := 1 + \int_0^x E_n(t) \, dt$ ($x \in \bR$, $n \in \bN$). La fonction $E_1$ est continue ; si $E_n$ est continue, elle est intégrable sur chaque intervalle fermé et borné et, par le TFC (deuxième forme), $E_{n+1}$ est dérivable, donc continue, avec $E_{n+1}' = E_n$. De plus, $E_n(x) = 1 + x + \frac{x^2}{2} + \cdots + \frac{x^n}{n!}$ pour tout $x \in \bR$ (exercice T2).`,
        },
        {
          q: R`Soient $A > 0$ et $|x| \leq A$. Pour $m > n > 2A$, majorez $|E_n(x) - E_m(x)| = \big| \frac{x^{n+1}}{(n+1)!} + \cdots + \frac{x^m}{m!} \big|$ par une quantité qui ne dépend ni de $x$ ni de $m$. Tapez <code>A</code> et <code>n</code>.`,
          saisie: {
            invite: R`$|E_n(x) - E_m(x)| \leq$`, vars: { A: ['A'], n: ['n'] },
            interdites: { x: 'Le majorant ne doit pas dépendre de x.', m: 'Le majorant ne doit pas dépendre de m.' },
            solution: '2 A^(n+1)/(n+1)!', faux: ['A^(n+1)/(n+1)!', '2 A^(n+1)', '2/(n+1)!'],
            tests: [
              T.majore(R`$|E_m(x) - E_n(x)| \leq$ votre majorant, pour $|x| \leq A$ et $m > n > 2A$`, (Z) => {
                const a = Z.u(0.1, 6), n = Math.floor(2 * a) + 1 + Z.i(0, 15), m = n + Z.i(1, 40), x = Z.parmi([a, -a, Z.u(-a, a)]);
                let s = 0;
                for (let k = n + 1; k <= m; k++) s += Math.pow(x, k) / fact(k);
                return { A: a, n, _g: Math.abs(s) };
              }, (c) => c._g, 300),
              T.fn(R`Votre majorant tend vers $0$ lorsque $n \ra \infty$`, (Z) => ({ A: Z.u(0.5, 5) }), (f, c) => {
                const v = f({ A: c.A, n: 150 });
                return (Number.isFinite(v) && Math.abs(v) < 1e-6) || R`votre majorant ne tend pas vers $0$ : la suite ne serait pas de Cauchy.`;
              }, 20),
            ],
          },
          ecrit: R`Considérons $A > 0$ et $|x| \leq A$. Si $m > n > 2A$, alors $|E_n(x) - E_m(x)| \leq \frac{|x|^{n+1}}{(n+1)!} \Big( 1 + \frac{|x|}{n+2} + \cdots + \frac{|x|^{m-n-1}}{m (m-1) \cdots (n+2)} \Big) \leq \frac{A^{n+1}}{(n+1)!} \Big( 1 + \frac{1}{2} + \cdots + \big( \frac{1}{2} \big)^{m-n-1} \Big) \leq \frac{2 A^{n+1}}{(n+1)!}$.`,
          indice: R`Mettez $\frac{|x|^{n+1}}{(n+1)!}$ en facteur : pour $n > 2A$, chaque quotient $\frac{|x|}{n + j}$ est $< \frac{1}{2}$, d'où une somme géométrique.`,
        },
        {
          q: R`Que conclure, sachant que $\frac{A^{n+1}}{(n+1)!} \ra 0$ ?`,
          options: [
            { v: 'ok', t: R`Pour chaque $x$, la suite $(E_n(x))$ est de Cauchy : on pose $E(x) := \lim E_n(x)$. En faisant $m \ra \infty$, $|E_n(x) - E(x)| \leq \frac{2 A^{n+1}}{(n+1)!}$ pour $n > 2A$ et $|x| \leq A$ : $E_n \cvu E$ sur $[-A, A]$, et $E(0) = \lim E_n(0) = 1$.`, fb: R`La borne ne dépend pas de $x \in [-A, A]$.` },
            { v: 'non', t: R`$E_n \cvu E$ sur $\bR$ tout entier.`, fb: R`La borne dépend de $A$ : la convergence est uniforme sur chaque $[-A, A]$, pas sur $\bR$ (chaque $E_n$ est un polynôme, et l'écart $|E_n(x) - E(x)|$ n'est pas borné sur $\bR$).` },
            { v: 'non', t: R`On ne connaît pas la limite, donc on ne peut rien conclure.`, fb: R`Le critère de Cauchy donne la convergence sans connaître la limite.` },
          ],
          ecrit: R`Comme $\frac{A^{n+1}}{(n+1)!} \ra 0$ lorsque $n \ra \infty$, la suite $(E_n(x))$ est de Cauchy ; on définit ainsi $E : \bR \ra \bR$ par $E(x) := \lim_{n \ra \infty} E_n(x)$. En laissant $m \ra \infty$ dans l'inégalité, $|E_n(x) - E(x)| \leq \frac{2 A^{n+1}}{(n+1)!}$ pour $n > 2A$ et $-A \leq x \leq A$ : $E_n \cvu E$ sur $[-A, A]$. En particulier, $1 = E_n(0) \ra E(0)$, donc $E(0) = 1$.`,
        },
        {
          q: R`Comment obtenir $E' = E$ ?`,
          options: [
            { v: 'ok', t: R`Sur $J = [-A, A]$ : $(E_{n+1}(0))$ converge et $E_{n+1}' = E_n \cvu E$ ; par le Théorème 2.6, $E$ est dérivable sur $[-A, A]$, avec $E' = \lim E_{n+1}' = E$. Comme $A$ est arbitraire, $E' = E$ sur $\bR$.`, fb: R`C'est l'interversion de la limite et de la dérivée (section 2.3).` },
            { v: 'detour', t: R`En passant à la limite dans $E_{n+1}(x) = 1 + \int_0^x E_n$ (Théorème 2.7) : $E(x) = 1 + \int_0^x E$, puis le TFC, $E$ étant continue (Théorème 2.4).`, fb: R`C'est juste, et dans l'esprit de la section 2.4 ; les notes passent par le Théorème 2.6.` },
            { v: 'non', t: R`En dérivant terme à terme la somme $1 + x + \frac{x^2}{2} + \cdots$.`, fb: R`C'est exactement ce que le Théorème 2.6 justifie : il faut en vérifier les hypothèses.` },
          ],
          ecrit: R`Comme $E_{n+1}' = E_n$ pour tout $n$ et $E_n \cvu E$ sur $[-A, A]$, la suite des dérivées $(E_{n+1}')$ converge uniformément sur $[-A, A]$, et $(E_{n+1}(0))$ converge. Par le Théorème 2.6 (section 2.3), $E$ est dérivable sur $[-A, A]$, avec $E' = \lim_{n \ra \infty} E_{n+1}' = \lim_{n \ra \infty} E_n = E$. Comme $A$ était arbitraire, $E'(x) = E(x)$ pour tout $x \in \bR$. $\square$`,
        },
      ],
    },

    {
      id: 'suite-croissante-integrales', section: '2.4', source: 'Exercice T1', titre: R`Suite croissante de fonctions intégrables`,
      enonce: R`Soient $f_n \in \Rab$ telles que $f_n \leq f_{n+1}$ sur $[a, b]$ pour tout $n$, convergeant simplement vers une fonction $f \in \Rab$. (a) Montrer que $\big( \int_a^b f_n \big)$ est croissante et majorée par $\int_a^b f$, donc convergente. (b) Montrer que $\lim_n \int_a^b f_n = \int_a^b f$.`,
      cadre: {
        hyp: [R`$f_n \in \Rab$ et $f_n \leq f_{n+1}$ sur $[a, b]$ pour tout $n$`, R`$f_n \ra f$ simplement sur $[a, b]$`, R`$f \in \Rab$`],
        pieges: [
          { t: R`$f_n \cvu f$ sur $[a, b]$`, fb: R`Seule la convergence simple est supposée ; c'est pourquoi on utilisera le théorème de convergence bornée plutôt que le Théorème 2.7.` },
          { t: R`les $f_n$ sont continues`, fb: R`Rien de tel n'est supposé.` },
          { t: R`$\lim_n \int_a^b f_n = \int_a^b f$`, fb: R`C'est la conclusion de (b).` },
        ],
        but: R`(a) La suite $\big( \int_a^b f_n \big)$ est croissante et majorée par $\int_a^b f$, donc convergente ; (b) $\lim_n \int_a^b f_n = \int_a^b f$.`,
        autres: [
          { t: R`(a) La suite $\big( \int_a^b f_n \big)$ est croissante et majorée ; (b) $f_n \cvu f$ sur $[a, b]$.`, fb: R`La convergence uniforme n'est ni demandée ni vraie en général : $f_n(x) = - x^n$ croît vers une fonction intégrable sur $[0, 1]$, sans convergence uniforme.` },
          { t: R`(a) La suite $(f_n)$ est majorée par $f$ ; (b) $\lim_n \int_a^b f_n = \int_a^b f$.`, fb: R`En (a), c'est une étape ; le but porte sur la suite des intégrales.` },
        ],
      },
      etapes: [
        {
          q: R`(a) Pourquoi la suite $\big( \int_a^b f_n \big)$ est-elle croissante et majorée par $\int_a^b f$ ?`,
          options: [
            { v: 'ok', t: R`Pour chaque $x$, la suite $(f_n(x))$ est croissante et converge vers $f(x)$, donc $f_n(x) \leq f_{n+1}(x) \leq f(x)$ ; par la monotonie de l'intégrale, $\int_a^b f_n \leq \int_a^b f_{n+1} \leq \int_a^b f$.`, fb: R`Une suite croissante est majorée par sa limite ; la monotonie de l'intégrale fait le reste.` },
            { v: 'non', t: R`Parce que $f_n \cvu f$.`, fb: R`La convergence n'est que simple ; et la croissance des intégrales vient de la monotonie de l'intégrale.` },
            { v: 'non', t: R`Parce que les $f_n$ sont positives.`, fb: R`Le signe des $f_n$ n'est pas supposé ; c'est la croissance de la suite qui sert.` },
          ],
          ecrit: R`(a) La suite $(f_n(x))_{n \geq 1}$ est croissante et converge vers $f(x)$. Ainsi, quel que soit $x \in [a, b]$, $f_n(x) \leq f_{n+1}(x) \leq f(x)$. D'après la monotonie de l'intégrale, $\int_a^b f_n \leq \int_a^b f_{n+1} \leq \int_a^b f$. La suite de nombres réels $\big( \int_a^b f_n \big)$ est donc croissante et majorée : elle est convergente.`,
        },
        {
          q: R`(b) Quelle borne commune obtient-on pour les $|f_n|$, et quel théorème appliquer ?`,
          options: [
            { v: 'ok', t: R`Avec $|f| \leq K$ et $|f_1| \leq K_1$ (fonctions intégrables, donc bornées), $f_1 \leq f_n \leq f$ donne $-K_1 \leq f_n \leq K$, donc $|f_n| \leq B := \max \{ K_1, K \}$ : le théorème de convergence bornée (Théorème 2.9) donne $\int_a^b f_n \ra \int_a^b f$.`, fb: R`L'indication $f_1 \leq f_n \leq f$ fournit la borne commune.` },
            { v: 'non', t: R`Le Théorème 2.7, avec la borne $B := \sup_n \lVert f_n \rVert_{[a, b]}$.`, fb: R`Le Théorème 2.7 demande la convergence uniforme, qui n'est pas supposée.` },
            { v: 'non', t: R`Le théorème de convergence bornée, sans borne particulière.`, fb: R`Il exige une borne $B$ commune à toutes les $f_n$ ; c'est l'indication $f_1 \leq f_n \leq f$ qui la fournit.` },
          ],
          ecrit: R`(b) Comme $f, f_1 \in \Rab$, les fonctions $f$ et $f_1$ sont bornées : il existe $K > 0$ et $K_1 > 0$ tels que $|f(x)| \leq K$ et $|f_1(x)| \leq K_1$ pour tout $x \in [a, b]$. Par la croissance des $f_n(x)$, pour $a \leq x \leq b$, $f_1(x) \leq f_n(x) \leq f(x)$, donc $-K_1 \leq f_n(x) \leq K$. Ainsi, $|f_n| \leq B := \max \{ K_1, K \}$ sur $[a, b]$, et le théorème de convergence bornée s'applique : $\lim_{n \ra \infty} \int_a^b f_n = \int_a^b f$. $\square$`,
        },
      ],
    },

    {
      id: 'en-polynome', section: '2.4', source: 'Exercice T2', titre: R`Les fonctions $E_n$ sont des polynômes`,
      enonce: R`On pose $E_1(x) := 1 + x$ et $E_{n+1}(x) := 1 + \int_0^x E_n(t) \, dt$ (démonstration du Théorème 2.10). Pour chaque $x \in \bR$, montrer que $E_n(x) = 1 + x + \cdots + \frac{x^n}{n!}$ pour tout $n \in \bN$.`,
      cadre: {
        hyp: [R`$E_1(x) = 1 + x$ et $E_{n+1}(x) = 1 + \int_0^x E_n(t) \, dt$ pour tous $x \in \bR$ et $n \in \bN$`],
        pieges: [
          { t: R`$E_n(x) = 1 + x + \cdots + \frac{x^n}{n!}$ pour tout $n$`, fb: R`C'est ce qu'il faut démontrer ; pour un $k$ fixé, ce sera l'hypothèse de récurrence.` },
          { t: R`$E' = E$ sur $\bR$`, fb: R`C'est le Théorème 2.10, qui utilise cet exercice : on ne peut pas s'en servir ici.` },
        ],
        but: R`Pour tout $n \in \bN$ et tout $x \in \bR$, $E_n(x) = 1 + x + \frac{x^2}{2} + \cdots + \frac{x^n}{n!}$.`,
        autres: [
          { t: R`$E_n \cvu E$ sur $\bR$.`, fb: R`Ce n'est pas la question (et c'est faux sur $\bR$ entier).` },
          { t: R`Il existe $n \in \bN$ tel que $E_n(x) = 1 + x + \cdots + \frac{x^n}{n!}$.`, fb: R`Il faut l'égalité pour tout $n$ : d'où une récurrence.` },
        ],
      },
      etapes: [
        {
          q: R`Quelle méthode, et quel cas de base ?`,
          options: [
            { v: 'ok', t: R`Une récurrence sur $n$ ; cas de base : $E_1(x) = 1 + x$, c'est bien $1 + \frac{x^1}{1!}$.`, fb: R`Le cas de base est vérifié par construction.` },
            { v: 'non', t: R`Une récurrence sur $n$, avec le cas de base $n = 0$.`, fb: R`La suite commence à $E_1$ : le cas de base est $n = 1$.` },
            { v: 'non', t: R`Dériver $E_n$ et utiliser $E' = E$.`, fb: R`L'égalité $E' = E$ est le Théorème 2.10, qui s'appuie sur cet exercice.` },
          ],
          ecrit: R`Procédons par récurrence sur $n$. Par construction, $E_1(x) = 1 + x$ : le cas de base est vérifié.`,
        },
        {
          q: R`Supposons que $E_k(t) = 1 + t + \cdots + \frac{t^k}{k!}$ pour tout $t$. Pour calculer $E_{k+1}(x) = 1 + \int_0^x E_k(t) \, dt$, que vaut $\int_0^x \frac{t^k}{k!} \, dt$, le terme de plus haut degré ? Tapez <code>x</code> et <code>k</code>.`,
          saisie: {
            invite: R`$\int_0^x \frac{t^k}{k!} \, dt =$`, vars: { x: ['x'], k: ['k'] },
            solution: 'x^(k+1)/(k+1)!', faux: ['x^(k+1)/k!', 'x^k/k!', 'x^(k+1)/(k+1)'],
            tests: [
              T.egal(R`Votre expression égale $\int_0^x \frac{t^k}{k!} \, dt$`, (Z) => ({ x: Z.u(-3, 3), k: Z.i(0, 15) }), (c) => Math.pow(c.x, c.k + 1) / fact(c.k + 1), 200, 1e-9),
            ],
          },
          ecrit: R`Supposons que $E_k(x) = 1 + x + \frac{x^2}{2} + \cdots + \frac{x^k}{k!}$ pour tout $x \in \bR$. Alors, pour $x \in \bR$, $E_{k+1}(x) = 1 + \int_0^x E_k(t) \, dt = 1 + \int_0^x \big( 1 + t + \cdots + \frac{t^k}{k!} \big) \, dt = 1 + x + \frac{x^2}{2} + \cdots + \frac{x^{k+1}}{(k+1) \, k!}$, et $(k + 1) \, k! = (k + 1)!$.`,
          indice: R`Une primitive de $t^k$ est $\frac{t^{k+1}}{k+1}$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Le cas $k + 1$ est vérifié : par récurrence, l'égalité vaut pour tout $n \in \bN$.`, fb: R`Cas de base et hérédité suffisent.` },
            { v: 'non', t: R`Il faut encore vérifier le cas $n = 2$ à la main.`, fb: R`Inutile : le cas de base et l'hérédité couvrent tous les $n$.` },
          ],
          ecrit: R`Le cas $E_{k+1}(x)$ est aussi vérifié. Par récurrence, le résultat suit : $E_n(x) = 1 + x + \cdots + \frac{x^n}{n!}$ pour tout $n \in \bN$ et tout $x \in \bR$. $\square$`,
        },
      ],
    },
  ];

  (G.NIVEAUX = G.NIVEAUX || []).push(...NIVEAUX);
})(typeof window !== 'undefined' ? window : globalThis);
