/* Atelier des preuves — les niveaux de la section 1.3 (exemples de fonctions intégrables) :
   l'exemple de x², les démonstrations des notes (diapo1-3.tex) et les exercices théoriques T1 à
   T4 (exo-sols1-3.tex). Même format que niveaux.js. */
(function (G) {
  'use strict';
  const R = String.raw;
  const { T } = G.Atelier;

  const NIVEAUX = [
    {
      id: 'x-carre-integrable', section: '1.3', source: 'Exemple', apres: 'Corollaire 1.8', titre: R`$\int_0^1 x^2 \, dx = \frac{1}{3}$ par les sommes de Darboux`,
      enonce: R`Montrer que la fonction $f(x) := x^2$ est intégrable sur $[0, 1]$ et que $\int_0^1 x^2 \, dx = \frac{1}{3}$.`,
      cadre: {
        hyp: [R`$f(x) = x^2$ pour $x \in [0, 1]$`],
        pieges: [
          { t: R`la formule du cégep : $\int_0^1 x^2 \, dx = \big[ \frac{x^3}{3} \big]_0^1$`, fb: R`Le théorème fondamental n'est démontré qu'à la section 1.5 : ici, on revient aux sommes de Darboux.` },
          { t: R`$f$ est décroissante sur $[0, 1]$`, fb: R`Elle est croissante sur $[0, 1]$.` },
        ],
        but: R`$f \in \mathcal{R}[0, 1]$ et $\int_0^1 x^2 \, dx = \frac{1}{3}$.`,
        autres: [
          { t: R`$\int_0^1 x^2 \, dx = \frac{1}{3}$, sans justifier l'intégrabilité.`, fb: R`Le Corollaire 1.6 donne l'intégrabilité et la valeur d'un coup ; il faut les deux.` },
          { t: R`$\SDs{f}{\cP_n} = \frac{1}{3}$ pour tout $n$.`, fb: R`Seule la limite des sommes vaut $\frac{1}{3}$.` },
        ],
      },
      etapes: [
        {
          q: R`Avec la partition uniforme $\cP_n$ de $[0, 1]$, que valent $m_k$ et $M_k$ sur $[\frac{k-1}{n}, \frac{k}{n}]$ ?`,
          options: [
            { v: 'ok', t: R`$m_k = \big( \frac{k-1}{n} \big)^2$ et $M_k = \big( \frac{k}{n} \big)^2$, car $f$ est croissante sur $[0, 1]$.`, fb: R`Les bornes sont atteintes aux extrémités.` },
            { v: 'non', t: R`$m_k = \frac{k-1}{n}$ et $M_k = \frac{k}{n}$.`, fb: R`Ce sont les bornes de $x$ ; pour $x^2$, il faut les élever au carré.` },
          ],
          ecrit: R`Soit $\cP_n$ la partition uniforme de $[0, 1]$ en $n$ sous-intervalles $[\frac{k-1}{n}, \frac{k}{n}]$. Comme $f$ est croissante sur $[0, 1]$, on a $m_k = \big( \frac{k-1}{n} \big)^2$ et $M_k = \big( \frac{k}{n} \big)^2$.`,
        },
        {
          q: R`Calculez $\SDs{f}{\cP_n} - \SDi{f}{\cP_n} = \frac{1}{n} \sum_{k=1}^n \frac{k^2 - (k-1)^2}{n^2}$ (somme télescopique). Tapez <code>n</code>.`,
          saisie: {
            invite: R`$\SDs{f}{\cP_n} - \SDi{f}{\cP_n} =$`, vars: { n: ['n'] },
            solution: '1/n', faux: ['1/n^2', '1/n^3', '(2n-1)/n^3'],
            tests: [
              T.egal(R`Votre expression égale la somme, pour $n \in \bN$`, (Z) => ({ n: Z.i(1, 300) }), (c) => {
                let s = 0;
                for (let k = 1; k <= c.n; k++) s += (k * k - (k - 1) * (k - 1)) / (c.n * c.n * c.n);
                return s;
              }, 100, 1e-9),
            ],
          },
          ecrit: R`Ainsi $\SDs{f}{\cP_n} - \SDi{f}{\cP_n} = \frac{1}{n} \sum_{k=1}^n \frac{k^2 - (k-1)^2}{n^2} = \frac{1}{n^3} \big( n^2 - 0^2 \big) = \frac{1}{n} \ra 0$, la somme étant télescopique. Par le Corollaire 1.6, $f \in \mathcal{R}[0, 1]$.`,
          indice: R`$\sum_{k=1}^n \big( k^2 - (k-1)^2 \big) = n^2$.`,
        },
        {
          q: R`Avec $1^2 + 2^2 + \cdots + n^2 = \frac{n (n+1) (2n+1)}{6}$, calculez $\SDs{f}{\cP_n} = \frac{1}{n^3} \sum_{k=1}^n k^2$. Tapez <code>n</code>.`,
          saisie: {
            invite: R`$\SDs{f}{\cP_n} =$`, vars: { n: ['n'] },
            solution: '(n+1)(2n+1)/(6 n^2)', faux: ['1/3', '(n+1)(2n+1)/(6 n^3)', 'n(n+1)(2n+1)/6'],
            tests: [
              T.egal(R`Votre expression égale $\frac{1}{n^3} \sum_{k=1}^n k^2$`, (Z) => ({ n: Z.i(1, 300) }), (c) => {
                let s = 0;
                for (let k = 1; k <= c.n; k++) s += k * k;
                return s / (c.n * c.n * c.n);
              }, 100, 1e-9),
            ],
          },
          ecrit: R`De plus, la formule $1^2 + 2^2 + \cdots + n^2 = \frac{n (n+1) (2n+1)}{6}$ donne $\SDs{f}{\cP_n} = \frac{1}{n^3} \sum_{k=1}^n k^2 = \frac{(n+1)(2n+1)}{6 n^2}$, donc $\int_0^1 x^2 \, dx = \lim_{n \ra \infty} \SDs{f}{\cP_n} = \lim_{n \ra \infty} \frac{(n+1)(2n+1)}{6 n^2} = \frac{1}{3}$. $\square$`,
          indice: R`$\frac{1}{n^3} \cdot \frac{n (n+1)(2n+1)}{6}$.`,
        },
      ],
    },

    {
      id: 'escalier-integrable', section: '1.3', source: 'Notes', numero: 'Théorème 1.11', titre: R`Intégrale d'une fonction en escalier`,
      enonce: R`Toute fonction en escalier $\varphi$ est intégrable sur $[a, b]$ et $\int_a^b \varphi = \sum_{j=1}^m \varphi_j \, (c_j - c_{j-1})$, où $\{ c_0, c_1, \ldots, c_m \}$ est une partition de $[a, b]$ telle que $\varphi(x) = \varphi_j$ pour tout $x \in (c_{j-1}, c_j)$ (les valeurs $\varphi(c_j)$ sont quelconques).`,
      cadre: {
        hyp: [R`$\{ c_0, \ldots, c_m \}$ est une partition de $[a, b]$, et $\varphi(x) = \varphi_j$ pour tout $x \in (c_{j-1}, c_j)$, $j = 1, \ldots, m$`],
        pieges: [
          { t: R`$\varphi(c_j) = \varphi_j$ pour tout $j$`, fb: R`Les valeurs aux points $c_j$ sont quelconques ; elles ne jouent aucun rôle dans l'intégrale.` },
          { t: R`$\varphi$ est continue sur $[a, b]$`, fb: R`Une fonction en escalier saute en général aux points $c_j$.` },
        ],
        but: R`$\varphi \in \Rab$ et $\int_a^b \varphi = \sum_{j=1}^m \varphi_j \, (c_j - c_{j-1})$.`,
        autres: [
          { t: R`$\varphi \in \Rab$, sans calculer l'intégrale.`, fb: R`L'énoncé donne aussi la valeur de l'intégrale.` },
          { t: R`$\int_a^b \varphi = \sum_{j=0}^m \varphi(c_j) \, (c_j - c_{j-1})$.`, fb: R`Les valeurs aux points $c_j$ ne comptent pas : ce sont les $\varphi_j$, valeurs sur les intervalles ouverts.` },
        ],
        noteBut: R`Plan des notes : une borne $K$, le critère d'intégrabilité avec une partition $\cP_\eta$ bien choisie, puis le calcul de $L(\varphi)$.`,
      },
      etapes: [
        {
          q: R`Quelle borne $K$ prendre pour $|\varphi|$ ?`,
          options: [
            { v: 'ok', t: R`$K := \max \{ |\varphi_1|, \ldots, |\varphi_m|, |\varphi(c_0)|, \ldots, |\varphi(c_m)| \}$ : le maximum d'un nombre fini de valeurs.`, fb: R`La fonction ne prend que ces valeurs.` },
            { v: 'non', t: R`$K := \max \{ |\varphi_1|, \ldots, |\varphi_m| \}$.`, fb: R`Les valeurs $\varphi(c_j)$ peuvent être plus grandes : il faut les inclure.` },
          ],
          ecrit: R`Soit $\cP := \{ c_0, c_1, \ldots, c_m \}$ la partition associée à $\varphi$ et posons $K := \max \{ |\varphi_1|, \ldots, |\varphi_m|, |\varphi(c_0)|, \ldots, |\varphi(c_m)| \}$. Alors $|\varphi(x)| \leq K$ pour tout $x \in [a, b]$. <i>But :</i> pour tout $\eps > 0$, une partition $\cP_\eps$ telle que $\SDs{\varphi}{\cP_\eps} - \SDi{\varphi}{\cP_\eps} < \eps$.`,
        },
        {
          q: R`Soit $\eps > 0$. On choisit $\eta > 0$ avec $2\eta < \min_j (c_j - c_{j-1})$ et $\eta \leq s$, et la partition $\cP_\eta$ formée des $c_j$ et des points $c_{j-1} + \eta$, $c_j - \eta$ ; on obtiendra $\SDs{\varphi}{\cP_\eta} - \SDi{\varphi}{\cP_\eta} \leq 4 m K \eta$. Quel seuil $s > 0$ choisir, valable même si $K = 0$ ? Tapez-le en fonction de <code>eps</code>, <code>m</code> et <code>K</code>.`,
          saisie: {
            invite: R`$s =$`, vars: { eps: ['eps', 'epsilon'], m: ['m'], K: ['K'] }, noms: { eps: R`\eps` },
            solution: 'eps/(4 m (K + 1))', faux: ['eps/(4 m K)', 'eps/(2 m (K + 1))', 'eps/m'],
            tests: [
              T.vrai(R`$s > 0$ et $4 m K s < \eps$, pour tous $\eps > 0$, $m \geq 1$ et $K \geq 0$`, (Z) => ({ eps: Z.u(0.001, 5), m: Z.i(1, 40), K: Z.parmi([0, Z.u(0.01, 50), Z.u(0.01, 50)]) }),
                (v, c) => (Number.isFinite(v) && v > 0 && 4 * c.m * c.K * v < c.eps) || (!Number.isFinite(v) ? R`votre seuil n'est pas défini dans ce cas (pensez à $K = 0$, une fonction nulle).` : v <= 0 ? R`votre seuil n'est pas $> 0$.` : R`on aurait $4 m K \eta$ qui atteint ou dépasse $\eps$.`), 300),
            ],
          },
          ecrit: (l) => (l === R`\frac{\eps}{4 \, m \, \left(K + 1\right)}` ? '' : R`Tout seuil $s > 0$ tel que $4 m K s < \eps$ convient, par exemple $s := ` + l + R`$ ; les notes prennent $\frac{\eps}{4 m (K + 1)}$. `) +
            R`Soit $\eps > 0$. Choisissons $\eta > 0$ tel que $2 \eta < \min \{ c_j - c_{j-1} : j = 1, \ldots, m \}$ et $\eta \leq \frac{\eps}{4 m (K + 1)}$. Considérons la partition $\cP_\eta = \{ x_0, \ldots, x_n \}$ ($n = 3m$) formée des points $c_j$ ($j = 0, \ldots, m$) et $c_{j-1} + \eta$, $c_j - \eta$ ($j = 1, \ldots, m$).`,
          indice: R`Le facteur $K + 1$ évite de diviser par $0$, et $\frac{K}{K + 1} < 1$.`,
        },
        {
          q: R`Comment majorer $\SDs{\varphi}{\cP_\eta} - \SDi{\varphi}{\cP_\eta}$ ?`,
          options: [
            { v: 'ok', t: R`Sur les $m$ intervalles $[c_{j-1} + \eta, c_j - \eta]$, $\varphi = \varphi_j$ et $M_k - m_k = 0$ ; sur les $2m$ intervalles de longueur $\eta$ autour des $c_j$, $M_k - m_k \leq 2K$. D'où $\SDs{\varphi}{\cP_\eta} - \SDi{\varphi}{\cP_\eta} \leq 2m \cdot 2K \cdot \eta \leq \frac{K}{K+1} \, \eps < \eps$.`, fb: R`Le critère d'intégrabilité donne $\varphi \in \Rab$.` },
            { v: 'non', t: R`$M_k - m_k = 0$ sur tous les sous-intervalles.`, fb: R`Pas sur ceux qui contiennent un point $c_j$, où $\varphi$ peut sauter.` },
          ],
          ecrit: R`Ses sous-intervalles sont de deux types : $m$ intervalles $[c_{j-1} + \eta, c_j - \eta]$, sur lesquels $m_k = M_k = \varphi_j$, et $2m$ intervalles $[c_{j-1}, c_{j-1} + \eta]$ ou $[c_j - \eta, c_j]$, sur lesquels $M_k - m_k \leq 2K$. Ainsi, $\SDs{\varphi}{\cP_\eta} - \SDi{\varphi}{\cP_\eta} \leq 2m \cdot 2K \cdot \eta = 4mK\eta \leq \frac{K}{K + 1} \, \eps < \eps$, et le critère d'intégrabilité donne $\varphi \in \Rab$.`,
        },
        {
          q: R`Il reste à calculer $\int_a^b \varphi = L(\varphi)$. Posons $S := \sum_{j=1}^m \varphi_j \, (c_j - c_{j-1})$. Pourquoi $L(\varphi) \leq S$ ?`,
          options: [
            { v: 'ok', t: R`Pour un raffinement $\cQ$ de $\cP$, chaque sous-intervalle de $\cQ$ contenu dans $[c_{j-1}, c_j]$ contient des points de $(c_{j-1}, c_j)$, où $\varphi = \varphi_j$ : $m_k \leq \varphi_j$, d'où $\SDi{\varphi}{\cQ} \leq S$. Une partition quelconque se ramène à ce cas en lui ajoutant les $c_j$ (Lemme 1.3).`, fb: R`En passant au supremum, $L(\varphi) \leq S$.` },
            { v: 'non', t: R`Parce que $m_k = \varphi_j$ sur tout sous-intervalle de $[c_{j-1}, c_j]$.`, fb: R`Un sous-intervalle qui touche un $c_j$ peut avoir $m_k < \varphi_j$ (si $\varphi(c_j)$ est plus petit) ; on a seulement $m_k \leq \varphi_j$.` },
          ],
          ecrit: R`Il reste à calculer $\int_a^b \varphi = L(\varphi)$. Soit $\cQ$ un raffinement de $\cP$. Chacun de ses sous-intervalles contenus dans $[c_{j-1}, c_j]$ contient des points de $(c_{j-1}, c_j)$, où $\varphi = \varphi_j$ ; ainsi $m_k \leq \varphi_j$ et $\SDi{\varphi}{\cQ} \leq \sum_{j=1}^m \varphi_j \, (c_j - c_{j-1}) = S$. Si $\cQ$ ne raffine pas $\cP$, on lui ajoute les points de $\cP$, ce qui ne diminue pas $\SDi{\varphi}{\cQ}$ (lemme sur les raffinements). En passant au supremum, $L(\varphi) \leq S$.`,
        },
        {
          q: R`Pourquoi $L(\varphi) \geq S$ ?`,
          options: [
            { v: 'ok', t: R`Avec $\cP_\eta$ : $\SDi{\varphi}{\cP_\eta} \geq \sum_j \varphi_j (c_j - c_{j-1}) - \sum_j \varphi_j \, 2\eta - 2m K \eta \geq S - 4mK\eta$. Donc $L(\varphi) \geq S - 4mK\eta$ pour tout $\eta > 0$ assez petit, et $L(\varphi) \geq S$ en faisant $\eta \ra 0$.`, fb: R`Ainsi $\int_a^b \varphi = L(\varphi) = S$.` },
            { v: 'non', t: R`Parce que $L(\varphi) = U(\varphi)$ et $U(\varphi) \geq S$.`, fb: R`Il faudrait encore montrer $U(\varphi) \geq S$ ; c'est le même travail, avec les supremums.` },
          ],
          ecrit: R`Revenons à la partition $\cP_\eta$ (avec $\eta > 0$ assez petit) : $\SDi{\varphi}{\cP_\eta} \geq \sum_{j=1}^m \varphi_j \, (c_j - c_{j-1}) - \sum_{j=1}^m \varphi_j \, 2\eta - \sum_{k \notin \mathcal{I}_1} K \eta \geq S - 4mK\eta$. Donc $L(\varphi) \geq \SDi{\varphi}{\cP_\eta} \geq S - 4mK\eta$ pour tout $\eta > 0$ assez petit. En faisant $\eta \ra 0$, $L(\varphi) \geq S$. Ainsi, $L(\varphi) = S$. $\square$`,
        },
      ],
    },

    {
      id: 'continue-integrable', section: '1.3', source: 'Notes', numero: 'Théorème 1.12', titre: R`Une fonction continue est intégrable`,
      enonce: R`Si $f : [a, b] \ra \bR$ est continue, alors $f \in \Rab$.`,
      cadre: {
        hyp: [R`$f : [a, b] \ra \bR$ est continue`],
        pieges: [
          { t: R`$f$ est monotone`, fb: R`Rien de tel n'est supposé (c'est l'objet du Théorème 1.13).` },
          { t: R`$f \in \Rab$`, fb: R`C'est la conclusion.` },
        ],
        but: R`$f \in \Rab$ : pour tout $\eps > 0$, il existe une partition $\cP$ telle que $\SDs{f}{\cP} - \SDi{f}{\cP} < \eps$.`,
        autres: [
          { t: R`$f$ est bornée sur $[a, b]$.`, fb: R`C'est vrai (bornes atteintes) et nécessaire pour parler de sommes de Darboux, mais ce n'est pas le but.` },
          { t: R`$f$ est uniformément continue sur $[a, b]$.`, fb: R`C'est le théorème de Heine, qui servira ; ce n'est pas le but.` },
        ],
      },
      etapes: [
        {
          q: R`Soit $\eps > 0$. Par le théorème de Heine, on prend $\delta$ tel que $|f(x) - f(y)| < \eta$ dès que $|x - y| < \delta$. Quel $\eta > 0$ choisir pour obtenir $\SDs{f}{\cP} - \SDi{f}{\cP} < \eps$ lorsque $\pas{\cP} < \delta$ ? Tapez-le en fonction de <code>eps</code>, <code>a</code> et <code>b</code>.`,
          saisie: {
            invite: R`$\eta =$`, vars: { eps: ['eps', 'epsilon'], a: ['a'], b: ['b'] }, noms: { eps: R`\eps` },
            solution: 'eps/(b - a)', faux: ['eps', 'eps/2', 'eps (b - a)'],
            tests: [
              T.vrai(R`$\eta > 0$ et $\eta \, (b - a) \leq \eps$, pour tous $\eps > 0$ et $a < b$`, (Z) => {
                const a = Z.u(-10, 10);
                return { eps: Z.u(0.001, 5), a, b: a + Z.parmi([Z.u(0.01, 1), Z.u(1, 30)]) };
              }, (v, c) => (v > 0 && v * (c.b - c.a) <= c.eps * (1 + 1e-12)) || (v <= 0 ? R`votre nombre n'est pas $> 0$.` : R`la somme $\sum (M_k - m_k)(x_k - x_{k-1})$ pourrait atteindre $\eta \, (b - a) > \eps$.`), 300),
            ],
          },
          ecrit: (l) => R`Soit $f$ continue sur $[a, b]$. Par le théorème des bornes atteintes, $f$ est bornée et ses sommes de Darboux sont définies. Soit $\eps > 0$. ` +
            (l === R`\frac{\eps}{b - a}` ? '' : R`Tout $\eta$ tel que $0 < \eta \leq \frac{\eps}{b - a}$ convient, par exemple $\eta := ` + l + R`$ ; les notes prennent $\frac{\eps}{b - a}$. `) +
            R`Par le théorème de Heine, il existe $\delta > 0$ tel que $|f(x) - f(y)| < \eps / (b - a)$ dès que $|x - y| < \delta$.`,
          indice: R`En sommant, $\sum (M_k - m_k)(x_k - x_{k-1}) < \eta \sum (x_k - x_{k-1}) = \eta \, (b - a)$.`,
        },
        {
          q: R`Soit $\cP$ une partition de pas $< \delta$. Pourquoi $M_k - m_k < \frac{\eps}{b - a}$ sur chaque sous-intervalle ?`,
          options: [
            { v: 'ok', t: R`$f$ atteint son supremum et son infimum sur $[x_{k-1}, x_k]$, en $u_k$ et $v_k$ ; comme $|u_k - v_k| \leq x_k - x_{k-1} < \delta$, on a $M_k - m_k = f(u_k) - f(v_k) < \frac{\eps}{b - a}$.`, fb: R`La continuité uniforme fournit le même $\delta$ sur tous les sous-intervalles.` },
            { v: 'non', t: R`Par la continuité de $f$ en $x_k$.`, fb: R`La continuité en un point donne un $\delta$ qui dépend du point ; il faut le même partout : c'est la continuité uniforme (Heine).` },
            { v: 'non', t: R`Parce que $M_k - m_k = |f(x_k) - f(x_{k-1})|$.`, fb: R`C'est faux si $f$ n'est pas monotone sur le sous-intervalle.` },
          ],
          ecrit: R`Soit $\cP = \{ x_0, \ldots, x_n \}$ une partition telle que $\pas{\cP} < \delta$. Sur chaque $[x_{k-1}, x_k]$, la fonction continue $f$ atteint son supremum et son infimum : il existe $u_k, v_k \in [x_{k-1}, x_k]$ tels que $M_k = f(u_k)$ et $m_k = f(v_k)$. Comme $|u_k - v_k| \leq x_k - x_{k-1} < \delta$, on a $M_k - m_k = f(u_k) - f(v_k) < \eps / (b - a)$ pour $k = 1, \ldots, n$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`$\SDs{f}{\cP} - \SDi{f}{\cP} = \sum_k (M_k - m_k) (x_k - x_{k-1}) < \frac{\eps}{b - a} \, (b - a) = \eps$ : par le critère d'intégrabilité, $f \in \Rab$.`, fb: R`C'est la démonstration des notes.` },
            { v: 'non', t: R`Les sommes de Darboux convergent vers l'intégrale.`, fb: R`On ne sait pas encore que l'intégrale existe : c'est ce que donne le critère.` },
          ],
          ecrit: R`Par conséquent, $\SDs{f}{\cP} - \SDi{f}{\cP} = \sum_{k=1}^n (M_k - m_k) \Dx{k} < \frac{\eps}{b - a} \, (b - a) = \eps$, et le critère d'intégrabilité donne $f \in \Rab$. $\square$`,
        },
      ],
    },

    {
      id: 'monotone-integrable', section: '1.3', source: 'Notes', numero: 'Théorème 1.13', titre: R`Une fonction monotone est intégrable`,
      enonce: R`Si $f : [a, b] \ra \bR$ est monotone, alors $f \in \Rab$.`,
      cadre: {
        hyp: [R`$f : [a, b] \ra \bR$ est monotone`],
        pieges: [
          { t: R`$f$ est continue`, fb: R`Une fonction monotone peut avoir une infinité de sauts.` },
          { t: R`$f$ est strictement croissante`, fb: R`L'énoncé dit seulement « monotone » : croissante ou décroissante, au sens large.` },
        ],
        but: R`$f \in \Rab$.`,
        autres: [
          { t: R`$f$ est continue sauf en un nombre fini de points.`, fb: R`Ce n'est pas le but (et c'est faux en général : une fonction croissante peut avoir une infinité de sauts).` },
          { t: R`$\int_a^b f = \frac{f(a) + f(b)}{2} \, (b - a)$.`, fb: R`Ce n'est vrai que pour les fonctions affines ; le théorème affirme seulement l'intégrabilité.` },
        ],
      },
      etapes: [
        {
          q: R`Supposons $f$ croissante (le cas décroissant est semblable). Pourquoi $f$ est-elle bornée ?`,
          options: [
            { v: 'ok', t: R`Parce que $f(a) \leq f(x) \leq f(b)$ pour tout $x \in [a, b]$.`, fb: R`Les sommes de Darboux sont donc définies.` },
            { v: 'non', t: R`Par le théorème des bornes atteintes.`, fb: R`Ce théorème demande la continuité, qui n'est pas supposée ; la monotonie suffit.` },
          ],
          ecrit: R`Supposons que $f$ soit croissante (le cas décroissant est laissé en exercice). Comme $f(a) \leq f(x) \leq f(b)$ pour tout $x \in [a, b]$, la fonction $f$ est bornée. <i>But :</i> une suite de partitions $(\cP_n)$ telle que $\SDs{f}{\cP_n} - \SDi{f}{\cP_n} \ra 0$.`,
        },
        {
          q: R`Avec la partition uniforme $\cP_n$ ($x_k = a + \frac{k (b - a)}{n}$), on a $m_k = f(x_{k-1})$ et $M_k = f(x_k)$. Calculez $\SDs{f}{\cP_n} - \SDi{f}{\cP_n}$. Tapez <code>fa</code> et <code>fb</code> pour $f(a)$ et $f(b)$, <code>a</code>, <code>b</code> et <code>n</code>.`,
          saisie: {
            invite: R`$\SDs{f}{\cP_n} - \SDi{f}{\cP_n} =$`, vars: { fa: ['fa'], fb: ['fb'], a: ['a'], b: ['b'], n: ['n'] }, noms: { fa: 'f(a)', fb: 'f(b)' },
            solution: '(b - a)(fb - fa)/n', faux: ['(fb - fa)/n', '(b - a)(fb - fa)', '(b - a)/n'],
            tests: [
              T.egal(R`Votre expression égale la somme, pour des fonctions croissantes tirées au hasard`, (Z) => {
                const a = Z.u(-5, 5), b = a + Z.u(0.1, 5), n = Z.i(1, 30);
                const v = Array.from({ length: n + 1 }, () => Z.u(-10, 10)).sort((u, w) => u - w);
                let s = 0;
                for (let k = 1; k <= n; k++) s += (v[k] - v[k - 1]) * (b - a) / n;
                return { a, b, n, fa: v[0], fb: v[n], _s: s };
              }, (c) => c._s, 200, 1e-9),
            ],
          },
          ecrit: R`Considérons la partition uniforme $\cP_n = \{ x_0, \ldots, x_n \}$, $x_k = a + \frac{k (b - a)}{n}$. Par croissance de $f$, $m_k = f(x_{k-1})$ et $M_k = f(x_k)$, et la somme est télescopique : $\SDs{f}{\cP_n} - \SDi{f}{\cP_n} = \sum_{k=1}^n \big( f(x_k) - f(x_{k-1}) \big) \frac{b - a}{n} = \frac{(b - a) \big( f(b) - f(a) \big)}{n}$.`,
          indice: R`$\sum_{k=1}^n \big( f(x_k) - f(x_{k-1}) \big) = f(b) - f(a)$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`La différence tend vers $0$ lorsque $n \ra \infty$ : le Corollaire 1.6 donne $f \in \Rab$.`, fb: R`Les rectangles se translatent en une colonne de largeur $\frac{b - a}{n}$ et de hauteur $f(b) - f(a)$.` },
            { v: 'non', t: R`Il faut encore montrer que $f$ n'a qu'un nombre fini de discontinuités.`, fb: R`Inutile : la différence des sommes tend vers $0$, et c'est tout ce que demande le critère.` },
          ],
          ecrit: R`Ainsi, $\SDs{f}{\cP_n} - \SDi{f}{\cP_n} \ra 0$ lorsque $n \ra \infty$, et le corollaire du critère d'intégrabilité donne $f \in \Rab$. $\square$`,
        },
      ],
    },

    {
      id: 'thomae-integrable', section: '1.3', source: 'Notes', numero: 'Théorème 1.14', titre: R`La fonction de Thomae est intégrable`,
      enonce: R`La fonction de Thomae $h : [0, 1] \ra \bR$, définie par $h(x) := 0$ si $x$ est irrationnel et $h(x) := \frac{1}{n}$ si $x = \frac{m}{n}$ est une fraction irréductible ($m \in \bZ$, $n \in \bN$), avec $h(0) = h(1) = 1$, est intégrable sur $[0, 1]$ et $\int_0^1 h = 0$.`,
      cadre: {
        hyp: [R`$h(x) = 0$ si $x$ est irrationnel, et $h(x) = \frac{1}{n}$ si $x = \frac{m}{n}$ est une fraction irréductible`],
        pieges: [
          { t: R`$h$ est continue sur $[0, 1]$`, fb: R`Elle est discontinue en tout rationnel (Analyse I).` },
          { t: R`$h$ ne prend qu'un nombre fini de valeurs non nulles`, fb: R`Elle prend une infinité de valeurs ($\frac{1}{n}$ pour tout $n$) ; seules celles au-dessus d'un seuil sont en nombre fini.` },
        ],
        but: R`$h \in \mathcal{R}[0, 1]$ et $\int_0^1 h = 0$.`,
        autres: [
          { t: R`$h(x) = 0$ pour tout $x \in [0, 1]$.`, fb: R`Faux : $h(\frac{1}{2}) = \frac{1}{2}$. C'est l'intégrale qui est nulle.` },
          { t: R`$h \in \mathcal{R}[0, 1]$, sans calculer l'intégrale.`, fb: R`L'énoncé donne aussi la valeur de l'intégrale.` },
        ],
        noteBut: R`Idée : $h$ ne dépasse un seuil $\frac{\eps}{2}$ qu'en un nombre fini de points, que l'on enferme dans des sous-intervalles de longueur totale petite.`,
      },
      etapes: [
        {
          q: R`Soit $0 < \eps \leq 2$ et $E := \{ x \in [0, 1] : h(x) \geq \frac{\eps}{2} \}$. Pourquoi $E$ est-il fini ?`,
          options: [
            { v: 'ok', t: R`Si $h(x) \geq \frac{\eps}{2}$, alors $x = \frac{m}{n}$ avec $n \leq \frac{2}{\eps}$ et $0 \leq m \leq n$ : il n'y a qu'un nombre fini de possibilités.`, fb: R`Le dénominateur est borné, donc le numérateur aussi.` },
            { v: 'non', t: R`Parce que les rationnels de $[0, 1]$ sont dénombrables.`, fb: R`Dénombrable n'est pas fini ; c'est la borne sur le dénominateur qui limite les possibilités.` },
          ],
          ecrit: R`Soit $0 < \eps \leq 2$ et soit $E$ l'ensemble des $x \in [0, 1]$ tels que $h(x) \geq \eps/2$. Si $h(x) \geq \eps/2$, alors $x = m/n$ avec $n \leq 2/\eps$ et $0 \leq m \leq n$ : l'ensemble $E$ est fini. Soit $N \geq 1$ son nombre d'éléments ($0 \in E$), et soit $\cP = \{ x_0, \ldots, x_n \}$ une partition de $[0, 1]$ telle que $\pas{\cP} < \eps / (4N)$.`,
        },
        {
          q: R`Que vaut $\SDi{h}{\cP}$ ?`,
          options: [
            { v: 'ok', t: R`$0$ : $h \geq 0$ et chaque sous-intervalle contient des irrationnels, donc $m_k = 0$.`, fb: R`Ce sera aussi la valeur de l'intégrale.` },
            { v: 'non', t: R`$\frac{\eps}{2}$.`, fb: R`L'infimum de $h$ sur un intervalle est atteint en ses points irrationnels, où $h$ est nulle.` },
          ],
          ecrit: R`Comme $h \geq 0$ et que tout sous-intervalle contient des irrationnels, $m_k = 0$ pour tout $k$ : $\SDi{h}{\cP} = 0$.`,
        },
        {
          q: R`Comment majorer $\SDs{h}{\cP}$ ?`,
          options: [
            { v: 'ok', t: R`Les sous-intervalles qui contiennent un point de $E$ sont au plus $2N$, de longueur totale $< 2N \cdot \frac{\eps}{4N} = \frac{\eps}{2}$, avec $M_k \leq 1$ ; sur les autres, $h < \frac{\eps}{2}$, donc $M_k \leq \frac{\eps}{2}$. D'où $\SDs{h}{\cP} < \frac{\eps}{2} + \frac{\eps}{2} = \eps$.`, fb: R`Chaque point de $E$ appartient à au plus deux sous-intervalles.` },
            { v: 'non', t: R`$M_k \leq \frac{\eps}{2}$ sur tous les sous-intervalles.`, fb: R`Pas sur ceux qui contiennent un point de $E$, où $h$ peut valoir jusqu'à $1$.` },
          ],
          ecrit: R`Séparons les sous-intervalles en deux groupes. Ceux qui contiennent un point de $E$ : chaque point de $E$ appartient à au plus deux sous-intervalles, donc ils sont au plus $2N$, leur longueur totale est $< 2N \cdot \frac{\eps}{4N} = \frac{\eps}{2}$ et, sur chacun d'eux, $M_k \leq 1$. Les autres : $h < \eps/2$ en tout point, donc $M_k \leq \eps/2$. Par conséquent, $\SDs{h}{\cP} - \SDi{h}{\cP} = \SDs{h}{\cP} < \frac{\eps}{2} + \frac{\eps}{2} = \eps$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Par le critère d'intégrabilité, $h \in \mathcal{R}[0, 1]$, et $\int_0^1 h = L(h) = 0$, toutes les sommes inférieures étant nulles.`, fb: R`Une fonction discontinue sur un ensemble dense peut être intégrable.` },
            { v: 'non', t: R`$\int_0^1 h = \SDs{h}{\cP} < \eps$, donc l'intégrale est petite, mais pas forcément nulle.`, fb: R`L'intégrale est encadrée par $0 = \SDi{h}{\cP}$ et $\SDs{h}{\cP} < \eps$ pour tout $\eps > 0$ : elle est nulle.` },
          ],
          ecrit: R`Le critère d'intégrabilité donne $h \in \mathcal{R}[0, 1]$, et $\int_0^1 h = L(h) = 0$. $\square$`,
        },
      ],
    },

    {
      id: 'continue-sauf-fini', section: '1.3', source: 'Exercice T1', titre: R`Continue sauf en un nombre fini de points`,
      enonce: R`Soit $f : [a, b] \ra \bR$ bornée et continue sauf en un nombre fini de points appartenant à $(a, b)$. Montrer que $f \in \Rab$.`,
      cadre: {
        hyp: [R`$f : [a, b] \ra \bR$ est bornée`, R`$f$ est continue sauf en un nombre fini de points $c_1 < \cdots < c_m$ de $(a, b)$`],
        pieges: [
          { t: R`$f$ est continue sur $[a, b]$`, fb: R`Elle peut être discontinue aux points $c_j$.` },
          { t: R`$f$ est monotone sur $[a, b]$`, fb: R`Rien de tel n'est supposé.` },
        ],
        but: R`$f \in \Rab$.`,
        autres: [
          { t: R`$f$ est continue par morceaux.`, fb: R`Ce n'est pas la question, et ce n'est pas supposé : les limites aux $c_j$ n'existent pas forcément.` },
          { t: R`$\int_a^b f = 0$.`, fb: R`Rien de tel.` },
        ],
        noteBut: R`Remarque : l'hypothèse « bornée » ne peut pas être omise ($\frac{1}{x}$ sur $(0, 1]$, avec $f(0) := 0$, n'est pas intégrable).`,
      },
      etapes: [
        {
          q: R`Soient $K$ une borne de $|f|$ et $\eps > 0$. Comment enfermer les discontinuités ?`,
          options: [
            { v: 'ok', t: R`On choisit $\eta > 0$ avec $2\eta < \min \{ c_1 - a, c_2 - c_1, \ldots, b - c_m \}$ et $4mK\eta < \frac{\eps}{2}$, et la partition $\cQ := \{ a, c_1 - \eta, c_1 + \eta, \ldots, c_m - \eta, c_m + \eta, b \}$ : les intervalles $I_j := [c_j - \eta, c_j + \eta]$, et entre eux des intervalles $J_r$ sans discontinuité.`, fb: R`Les $I_j$ sont courts, et $f$ est continue sur les $J_r$.` },
            { v: 'non', t: R`On prend une partition de pas très petit, sans se soucier des $c_j$.`, fb: R`Sans continuité uniforme sur $[a, b]$, un pas petit ne contrôle pas les oscillations près des $c_j$.` },
          ],
          ecrit: R`Soit $K > 0$ tel que $|f(x)| \leq K$ pour tout $x \in [a, b]$, et soient $c_1 < c_2 < \cdots < c_m$ les points où $f$ n'est pas continue. Soit $\eps > 0$. Choisissons $\eta > 0$ tel que $2 \eta < \min \{ c_1 - a, c_2 - c_1, \ldots, c_m - c_{m-1}, b - c_m \}$ et $4mK\eta < \frac{\eps}{2}$, et posons $\cQ := \{ a, c_1 - \eta, c_1 + \eta, \ldots, c_m - \eta, c_m + \eta, b \}$. Elle forme les intervalles $I_j := [c_j - \eta, c_j + \eta]$, sur lesquels $M_{I_j} - m_{I_j} \leq 2K$, et les intervalles $J_0 := [a, c_1 - \eta]$, $J_r := [c_r + \eta, c_{r+1} - \eta]$ ($r = 1, \ldots, m - 1$) et $J_m := [c_m + \eta, b]$.`,
        },
        {
          q: R`Sur chaque $J_r$, la fonction $f$ est continue. Que fournit le critère d'intégrabilité ?`,
          options: [
            { v: 'ok', t: R`$f$ est intégrable sur $J_r$ (Théorème 1.12) : une partition $\cQ_r$ de $J_r$ telle que $\SDs{f}{\cQ_r} - \SDi{f}{\cQ_r} < \frac{\eps}{2 (m + 1)}$.`, fb: R`Il y a $m + 1$ intervalles $J_r$ : la somme des écarts sera $< \frac{\eps}{2}$.` },
            { v: 'non', t: R`Une partition $\cQ_r$ telle que $\SDs{f}{\cQ_r} - \SDi{f}{\cQ_r} < \frac{\eps}{2}$.`, fb: R`Il y a $m + 1$ intervalles $J_r$ : les écarts s'additionnent, il faut les partager.` },
          ],
          ecrit: R`Sur chaque $J_r$ ($r = 0, \ldots, m$), la fonction $f$ est continue, donc intégrable (Théorème 1.12) ; par le critère d'intégrabilité, il existe une partition $\cQ_r$ de $J_r$ telle que $\SDs{f}{\cQ_r} - \SDi{f}{\cQ_r} < \frac{\eps}{2 (m + 1)}$.`,
        },
        {
          q: R`Pour $\cP := \cQ \cup \cQ_0 \cup \cdots \cup \cQ_m$, comment conclure ?`,
          options: [
            { v: 'ok', t: R`$\SDs{f}{\cP} - \SDi{f}{\cP} = \sum_{j=1}^m (M_{I_j} - m_{I_j}) \, 2\eta + \sum_{r=0}^m \big( \SDs{f}{\cQ_r} - \SDi{f}{\cQ_r} \big) \leq 4mK\eta + \frac{\eps}{2} < \eps$ : critère d'intégrabilité.`, fb: R`Les sous-intervalles de $\cP$ sont les $I_j$ et ceux des $\cQ_r$.` },
            { v: 'non', t: R`$\SDs{f}{\cP} - \SDi{f}{\cP} = \big( \SDs{f}{\cQ} - \SDi{f}{\cQ} \big) + \sum_r \big( \SDs{f}{\cQ_r} - \SDi{f}{\cQ_r} \big)$.`, fb: R`Les termes de $\cQ$ sur les $J_r$ seraient comptés deux fois : seuls les intervalles $I_j$ de $\cQ$ restent des sous-intervalles de $\cP$.` },
          ],
          ecrit: R`Posons $\cP := \cQ \cup \cQ_0 \cup \cdots \cup \cQ_m$ : ses sous-intervalles sont les $I_j$ et ceux des $\cQ_r$. Ainsi, $\SDs{f}{\cP} - \SDi{f}{\cP} = \sum_{j=1}^m (M_{I_j} - m_{I_j}) (2\eta) + \sum_{r=0}^m \big( \SDs{f}{\cQ_r} - \SDi{f}{\cQ_r} \big) < 4mK\eta + \frac{\eps}{2} < \eps$. Comme $\eps$ était arbitraire, le critère d'intégrabilité donne $f \in \Rab$. $\square$`,
        },
      ],
    },

    {
      id: 'modification-fini-direct', section: '1.3', source: 'Exercice T2', titre: R`Modifier un nombre fini de valeurs`,
      enonce: R`Soient $f \in \Rab$ et $g : [a, b] \ra \bR$ telle que $g(x) = f(x)$ sauf en un nombre fini de points. Montrer directement, à l'aide du critère d'intégrabilité, que $g \in \Rab$ et que $\int_a^b g = \int_a^b f$.`,
      cadre: {
        hyp: [R`$f \in \Rab$`, R`$g(x) = f(x)$ sauf en un nombre fini de points $c_1, \ldots, c_m$`],
        pieges: [
          { t: R`$g$ est continue`, fb: R`Rien de tel n'est supposé.` },
          { t: R`$g \in \Rab$`, fb: R`C'est la conclusion.` },
        ],
        but: R`$g \in \Rab$ et $\int_a^b g = \int_a^b f$.`,
        autres: [
          { t: R`$g = f$ sur $[a, b]$.`, fb: R`Elles diffèrent en $m$ points ; c'est leur intégrale qui est la même.` },
          { t: R`$g \in \Rab$, par le Corollaire 1.18.`, fb: R`L'exercice demande une démonstration directe, par le critère (le corollaire vient plus tard, à la section 1.4).` },
        ],
      },
      etapes: [
        {
          q: R`Soient $K$ une borne de $|f|$ et de $|g|$, $\eps > 0$, et $\cP_0$ une partition telle que $\SDs{f}{\cP_0} - \SDi{f}{\cP_0} < \frac{\eps}{2}$. Quelle partition $\cP$ utiliser ?`,
          options: [
            { v: 'ok', t: R`$\cP_0$ à laquelle on ajoute les points $c_j \pm \eta$ de $[a, b]$, avec $\eta := \frac{\eps}{16 m K}$ : elle raffine $\cP_0$, donc $\SDs{f}{\cP} - \SDi{f}{\cP} < \frac{\eps}{2}$.`, fb: R`Les sous-intervalles qui contiennent un $c_j$ sont alors courts.` },
            { v: 'non', t: R`$\cP_0$ elle-même.`, fb: R`Un sous-intervalle de $\cP_0$ contenant un $c_j$ peut être long : l'écart entre les sommes de $f$ et de $g$ ne serait pas contrôlé.` },
          ],
          ecrit: R`Soient $c_1, \ldots, c_m$ les points où $g$ diffère de $f$, et $K > 0$ tel que $|f| \leq K$ et $|g| \leq K$. Soit $\eps > 0$, et soit $\cP_0$ une partition telle que $\SDs{f}{\cP_0} - \SDi{f}{\cP_0} < \eps / 2$. Posons $\eta := \eps / (16 m K)$ et soit $\cP$ la partition obtenue en ajoutant à $\cP_0$ ceux des points $c_j - \eta$, $c_j + \eta$ qui appartiennent à $[a, b]$. Comme $\cP$ raffine $\cP_0$, $\SDs{f}{\cP} - \SDi{f}{\cP} < \eps / 2$.`,
        },
        {
          q: R`Les sous-intervalles de $\cP$ qui contiennent un $c_j$ ont une longueur totale au plus $2m\eta$. Comment comparer les sommes de $g$ et de $f$ ?`,
          options: [
            { v: 'ok', t: R`Sur les autres, $f = g$ ; sur ceux-là, $|M_k(g) - M_k(f)| \leq 2K$. Donc $\big| \SDs{g}{\cP} - \SDs{f}{\cP} \big| \leq 2K \cdot 2m\eta = \frac{\eps}{4}$, et de même pour les sommes inférieures.`, fb: R`D'où $\SDs{g}{\cP} - \SDi{g}{\cP} < \frac{\eps}{2} + \frac{\eps}{4} + \frac{\eps}{4} = \eps$.` },
            { v: 'non', t: R`$\SDs{g}{\cP} = \SDs{f}{\cP}$, car $g = f$ presque partout.`, fb: R`Sur un sous-intervalle contenant un $c_j$, les supremums peuvent différer ; on contrôle seulement l'écart.` },
          ],
          ecrit: R`Si un sous-intervalle de $\cP$ ne contient aucun $c_j$, les bornes de $f$ et de $g$ y coïncident ; sinon, elles diffèrent d'au plus $2K$, et ces sous-intervalles ont une longueur totale au plus $2m\eta$. Par conséquent, $\big| \SDs{g}{\cP} - \SDs{f}{\cP} \big| \leq 2K \cdot 2m\eta = \frac{\eps}{4}$ et, de même, $\big| \SDi{g}{\cP} - \SDi{f}{\cP} \big| \leq \frac{\eps}{4}$. Il en résulte que $\SDs{g}{\cP} - \SDi{g}{\cP} < \frac{\eps}{2} + \frac{\eps}{4} + \frac{\eps}{4} = \eps$, et le critère d'intégrabilité donne $g \in \Rab$.`,
        },
        {
          q: R`Pourquoi $\int_a^b g = \int_a^b f$ ?`,
          options: [
            { v: 'ok', t: R`$\int_a^b g - \int_a^b f \leq \SDs{g}{\cP} - \SDi{f}{\cP} < \eps$, et de même en échangeant $f$ et $g$ : $\big| \int_a^b g - \int_a^b f \big| < \eps$ pour tout $\eps > 0$.`, fb: R`Chaque intégrale est encadrée par ses sommes de Darboux.` },
            { v: 'non', t: R`Parce que $g = f$ sauf en un nombre fini de points.`, fb: R`C'est ce qu'il faut démontrer : encore faut-il le justifier par les sommes.` },
          ],
          ecrit: R`Enfin, $\SDi{f}{\cP} \leq \int_a^b f \leq \SDs{f}{\cP}$, et de même pour $g$. Avec les estimations précédentes, $\int_a^b g - \int_a^b f \leq \SDs{g}{\cP} - \SDi{f}{\cP} \leq \big( \SDs{f}{\cP} - \SDi{f}{\cP} \big) + \frac{\eps}{4} < \eps$ et, en échangeant les rôles de $f$ et de $g$, $\int_a^b f - \int_a^b g < \eps$. Ainsi $\big| \int_a^b g - \int_a^b f \big| < \eps$ pour tout $\eps > 0$, d'où $\int_a^b g = \int_a^b f$. $\square$`,
        },
      ],
    },

    {
      id: 'max-min-integrables', section: '1.3', source: 'Exercice T3', titre: R`Maximum et minimum de deux fonctions intégrables`,
      enonce: R`Soient $f, g \in \Rab$. Montrer que les fonctions $\max (f, g)$ et $\min (f, g)$ sont intégrables.`,
      cadre: {
        hyp: [R`$f, g \in \Rab$`],
        pieges: [
          { t: R`$f$ et $g$ sont continues`, fb: R`Seule l'intégrabilité est supposée.` },
          { t: R`$f \leq g$ sur $[a, b]$`, fb: R`Les deux fonctions peuvent se croiser ; sinon, $\max (f, g)$ serait simplement $g$.` },
        ],
        but: R`$\max (f, g) \in \Rab$ et $\min (f, g) \in \Rab$.`,
        autres: [
          { t: R`$\int_a^b \max (f, g) = \max \big( \int_a^b f, \int_a^b g \big)$.`, fb: R`Faux en général ($f = x - \frac12$ et $g = -f$ sur $[0, 1]$ : à gauche $\frac14$, à droite $0$), et ce n'est pas demandé.` },
          { t: R`$f + g \in \Rab$.`, fb: R`C'est la linéarité (section 1.4), pas l'exercice.` },
        ],
      },
      etapes: [
        {
          q: R`(Indication) Soit $J$ un intervalle et $\varphi := \max (f, g)$. Pourquoi $\sup_J \varphi - \inf_J \varphi \leq (\sup_J f - \inf_J f) + (\sup_J g - \inf_J g) =: \omega_J$ ?`,
          options: [
            { v: 'ok', t: R`Pour $x, y \in J$ : si $\varphi(x) = f(x)$, alors $\varphi(x) - \varphi(y) \leq f(x) - f(y) \leq \omega_J$ (car $\varphi(y) \geq f(y)$), et de même avec $g$. Puis on passe au supremum en $x$ et à l'infimum en $y$.`, fb: R`Le même raisonnement vaut pour $\min (f, g)$.` },
            { v: 'detour', t: R`Parce que $\max (f, g) = \frac{1}{2} \big( f + g + |f - g| \big)$, et que $|f - g|$ est intégrable.`, fb: R`C'est juste, mais l'intégrabilité de $|f - g|$ demande le théorème de composition (section 1.6) ; l'exercice passe par l'inégalité de l'indication.` },
            { v: 'non', t: R`Parce que $\sup_J \max (f, g) = \sup_J f + \sup_J g$.`, fb: R`C'est faux : $\sup_J \max (f, g) = \max (\sup_J f, \sup_J g)$.` },
          ],
          ecrit: R`Notons $\varphi := \max (f, g)$ et $\psi := \min (f, g)$, bornées comme $f$ et $g$. Soit $J$ un intervalle fermé contenu dans $[a, b]$ et $\omega_J := (\sup_J f - \inf_J f) + (\sup_J g - \inf_J g)$. Pour $x, y \in J$, on a $\varphi(x) - \varphi(y) \leq \max \big( f(x) - f(y), g(x) - g(y) \big) \leq \omega_J$ : si $\varphi(x) = f(x)$, alors $\varphi(x) - \varphi(y) \leq f(x) - f(y)$ puisque $\varphi(y) \geq f(y)$, et de même avec $g$. En passant au supremum en $x$ puis à l'infimum en $y$, $\sup_J \varphi - \inf_J \varphi \leq \omega_J$. Le même raisonnement vaut pour $\psi$.`,
        },
        {
          q: R`Soit $\eps > 0$ et $\cP := \cP_1 \cup \cP_2$, où $\SDs{f}{\cP_1} - \SDi{f}{\cP_1} < \frac{\eps}{2}$ et $\SDs{g}{\cP_2} - \SDi{g}{\cP_2} < \frac{\eps}{2}$. Comment conclure ?`,
          options: [
            { v: 'ok', t: R`En appliquant l'indication à chaque sous-intervalle de $\cP$ : $\SDs{\varphi}{\cP} - \SDi{\varphi}{\cP} \leq \big( \SDs{f}{\cP} - \SDi{f}{\cP} \big) + \big( \SDs{g}{\cP} - \SDi{g}{\cP} \big) < \eps$.`, fb: R`Les deux inégalités restent vraies pour le raffinement commun $\cP$.` },
            { v: 'non', t: R`Avec $\cP := \cP_1$ seulement.`, fb: R`Il faut contrôler les oscillations de $f$ et de $g$ sur la même partition : d'où le raffinement commun.` },
          ],
          ecrit: R`Soit $\eps > 0$. Par le critère d'intégrabilité, il existe des partitions $\cP_1$ et $\cP_2$ telles que $\SDs{f}{\cP_1} - \SDi{f}{\cP_1} < \eps / 2$ et $\SDs{g}{\cP_2} - \SDi{g}{\cP_2} < \eps / 2$ ; ces inégalités restent vraies pour $\cP := \cP_1 \cup \cP_2$. En appliquant l'inégalité de l'indication à chaque sous-intervalle de $\cP$, $\SDs{\varphi}{\cP} - \SDi{\varphi}{\cP} \leq \big( \SDs{f}{\cP} - \SDi{f}{\cP} \big) + \big( \SDs{g}{\cP} - \SDi{g}{\cP} \big) < \eps$. Par le critère d'intégrabilité, $\max (f, g) \in \Rab$ ; le même calcul, avec $\psi$, donne $\min (f, g) \in \Rab$. $\square$`,
        },
      ],
    },

    {
      id: 'restrictions-c-b', section: '1.3', source: 'Exercice T4', titre: R`Intégrable sur chaque $[c, b]$`,
      enonce: R`Soit $f : [a, b] \ra \bR$ bornée telle que, pour tout $c \in (a, b)$, la restriction de $f$ à $[c, b]$ est intégrable. Montrer que $f \in \Rab$.`,
      cadre: {
        hyp: [R`$f : [a, b] \ra \bR$ est bornée`, R`pour tout $c \in (a, b)$, $f$ est intégrable sur $[c, b]$`],
        pieges: [
          { t: R`$f$ est intégrable sur $[a, c]$ pour tout $c$`, fb: R`L'hypothèse porte sur les intervalles $[c, b]$, pas sur $[a, c]$.` },
          { t: R`$f$ est continue en $a$`, fb: R`Rien de tel n'est supposé.` },
        ],
        but: R`$f \in \Rab$.`,
        autres: [
          { t: R`$\int_a^b f = \lim_{c \ra a^+} \int_c^b f$.`, fb: R`C'est vrai une fois l'intégrabilité établie, mais l'exercice demande l'intégrabilité.` },
          { t: R`$f$ est intégrable sur $[c, b]$.`, fb: R`C'est l'hypothèse.` },
        ],
      },
      etapes: [
        {
          q: R`Soient $K$ une borne de $|f|$ et $\eps > 0$. On choisit $c \in (a, b)$ avec $c - a < s$, puis une partition $\cQ$ de $[c, b]$ telle que $\SDs{f}{\cQ} - \SDi{f}{\cQ} < \frac{\eps}{2}$. Quel seuil $s$ pour que le sous-intervalle $[a, c]$ contribue au plus $\frac{\eps}{2}$ ? Tapez-le en fonction de <code>eps</code> et <code>K</code>.`,
          saisie: {
            invite: R`$s =$`, vars: { eps: ['eps', 'epsilon'], K: ['K'] }, noms: { eps: R`\eps` },
            solution: 'eps/(4K)', faux: ['eps/(2K)', 'eps/2', 'eps'],
            tests: [
              T.vrai(R`$s > 0$ et $2K s \leq \frac{\eps}{2}$, pour tous $\eps > 0$ et $K > 0$`, (Z) => ({ eps: Z.u(0.001, 5), K: Z.u(0.01, 50) }),
                (v, c) => (v > 0 && 2 * c.K * v <= c.eps / 2 * (1 + 1e-12)) || (v <= 0 ? R`votre seuil n'est pas $> 0$.` : R`sur $[a, c]$, $M_0 - m_0$ peut valoir $2K$, et la contribution $(M_0 - m_0)(c - a)$ peut dépasser $\frac{\eps}{2}$.`), 300),
            ],
          },
          ecrit: (l) => R`Soit $K > 0$ tel que $|f| \leq K$ sur $[a, b]$, et soit $\eps > 0$. ` + (l === R`\frac{\eps}{4 \, K}` ? '' : R`Tout seuil $s$ tel que $0 < s \leq \frac{\eps}{4K}$ convient, par exemple $s := ` + l + R`$. `) +
            R`Choisissons $c \in (a, b)$ tel que $c - a < \eps / (4K)$. Par hypothèse et par le critère d'intégrabilité sur $[c, b]$, il existe une partition $\cQ = \{ y_0, \ldots, y_p \}$ de $[c, b]$, avec $y_0 = c$, telle que $\SDs{f}{\cQ} - \SDi{f}{\cQ} < \frac{\eps}{2}$.`,
          indice: R`Sur $[a, c]$, $M_0 - m_0 \leq 2K$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Avec $\cP := \{ a \} \cup \cQ$ : $\SDs{f}{\cP} - \SDi{f}{\cP} = (M_0 - m_0)(c - a) + \big( \SDs{f}{\cQ} - \SDi{f}{\cQ} \big) < 2K \cdot \frac{\eps}{4K} + \frac{\eps}{2} = \eps$.`, fb: R`Le critère d'intégrabilité donne $f \in \Rab$.` },
            { v: 'non', t: R`On fait tendre $c$ vers $a$ dans $\int_c^b f$.`, fb: R`On ne sait pas encore que $\int_a^b f$ existe ; le critère évite tout passage à la limite.` },
          ],
          ecrit: R`Posons $\cP := \{ a \} \cup \cQ$ : c'est une partition de $[a, b]$ dont les sous-intervalles sont $[a, c]$ et ceux de $\cQ$. Avec $m_0 := \inf_{[a, c]} f$ et $M_0 := \sup_{[a, c]} f$, on a $M_0 - m_0 \leq 2K$, donc $\SDs{f}{\cP} - \SDi{f}{\cP} = (M_0 - m_0)(c - a) + \big( \SDs{f}{\cQ} - \SDi{f}{\cQ} \big) < 2K \cdot \frac{\eps}{4K} + \frac{\eps}{2} = \eps$. Par le critère d'intégrabilité, $f \in \Rab$. $\square$`,
        },
      ],
    },
  ];

  (G.NIVEAUX = G.NIVEAUX || []).push(...NIVEAUX);
})(typeof window !== 'undefined' ? window : globalThis);
