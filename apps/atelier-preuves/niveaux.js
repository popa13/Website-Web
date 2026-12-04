/* Atelier des preuves — les niveaux des sections 4.2 et 4.3 de MPU1054 (notes de cours et exercices théoriques).
   Les autres sections sont dans niveaux-3-1.js, …, niveaux-4-1.js.
   Chaque niveau suit la démonstration des notes. Chaque étape est un choix d'idée (v : 'ok', 'non' ou
   'detour'), une saisie testée par le moteur, ou une preuve à remettre en ordre. Le champ « ecrit » est
   la phrase qui s'inscrit au tableau quand l'étape est validée. Le champ « cadre » donne les deux étapes du
   début : les hypothèses de l'énoncé (hyp ; aucune s'il n'y en a pas), mêlées à des pièges, puis le but,
   mêlé à d'autres conclusions possibles. */
(function (G) {
  'use strict';
  const R = String.raw;
  const { T, serieConverge, fact } = G.Atelier;

  const binom = (m, n) => { let p = 1; for (let k = 0; k < n; k++) p *= (m - k) / (k + 1); return p; };
  const taylorSin = (x, n) => { let s = 0; for (let k = 0; k <= n; k++) if (k % 2 === 1) s += (((k - 1) / 2) % 2 === 0 ? 1 : -1) * Math.pow(x, k) / fact(k); return s; };
  const taylorExp = (x, n) => { let s = 0; for (let k = 0; k <= n; k++) s += Math.pow(x, k) / fact(k); return s; };
  const ROLLE = R`théorème de Rolle`;

  const NIVEAUX = [
    // =================================================================== 4.2
    {
      id: 'abel', section: '4.2', source: 'Notes', numero: 'Lemme 4.7', titre: R`Lemme d'Abel`,
      enonce: R`Soient $\sum a_n x^n$ une série de puissances et $x_0 \neq 0$. Si la série $\sum a_n x_0^n$ converge, alors la série $\sum a_n x^n$ converge absolument pour tout $x$ tel que $|x| < |x_0|$.`,
      cadre: {
        hyp: [R`$x_0 \neq 0$`, R`la série $\sum a_n x_0^n$ converge`],
        pieges: [
          { t: R`la série $\sum |a_n x_0^n|$ converge`, fb: R`L'énoncé suppose que $\sum a_n x_0^n$ converge, pas qu'elle converge absolument.` },
          { t: R`la série $\sum |a_n x^n|$ converge pour $|x| < |x_0|$`, fb: R`La convergence de $\sum |a_n x^n|$ est ce qu'il faut démontrer : on ne peut pas la supposer.` },
          { t: R`$a_n \geq 0$ pour tout $n$`, fb: R`L'énoncé ne suppose rien sur le signe des coefficients $a_n$.` },
        ],
        but: R`Pour tout $x$ tel que $|x| < |x_0|$, la série $\sum |a_n x^n|$ converge.`,
        autres: [
          { t: R`La série $\sum a_n x_0^n$ converge.`, fb: R`C'est une hypothèse : elle est donnée, il n'y a rien à démontrer.` },
          { t: R`Pour tout $x$ tel que $|x| < |x_0|$, la série $\sum a_n x^n$ converge.`, fb: R`C'est plus faible que l'énoncé, qui affirme la convergence <i>absolue</i>, celle de $\sum |a_n x^n|$.` },
          { t: R`La série $\sum a_n x^n$ converge uniformément sur $(-|x_0|, |x_0|)$.`, fb: R`L'énoncé ne parle pas de convergence uniforme, et elle peut échouer : $\sum \frac{x^n}{n}$ converge en $x_0 = -1$, mais pas uniformément sur $(-1, 1)$.` },
        ],
      },
      etapes: [
        {
          q: R`Que peut-on tirer, en premier, de la convergence de $\sum a_n x_0^n$ ?`,
          options: [
            { v: 'ok', t: R`$a_n x_0^n \ra 0$ (test du terme général).`, fb: R`C'est le seul renseignement sûr : les termes d'une série convergente tendent vers $0$.` },
            { v: 'non', t: R`La série $\sum |a_n x_0^n|$ converge.`, fb: R`La convergence n'entraîne pas la convergence absolue. Contre-exemple : $a_n = \frac{(-1)^n}{n}$ ($n \geq 1$) et $x_0 = 1$ ; la série $\sum \frac{(-1)^n}{n}$ converge, mais $\sum \frac{1}{n}$ diverge.` },
            { v: 'non', t: R`$|a_n x_0^n| \leq 1$ pour tout $n \geq 0$.`, fb: R`Rien ne l'impose : avec $a_n = \frac{5}{2^n}$ et $x_0 = 1$, le premier terme vaut $5$. On sait seulement que les termes tendent vers $0$.` },
            { v: 'non', t: R`La limite $\lim |a_n|^{1/n}$ existe.`, fb: R`Le lemme ne suppose rien sur les coefficients, et cette limite n'existe pas toujours : avec $a_n = 1$ pour $n$ pair et $a_n = 0$ pour $n$ impair, $|a_n|^{1/n}$ vaut tantôt $1$, tantôt $0$.` },
          ],
          ecrit: R`Comme $\sum a_n x_0^n$ converge, on a $a_n x_0^n \ra 0$ (test du terme général).`,
          indice: R`Quel test relie la convergence d'une série au comportement de ses termes ?`,
        },
        {
          q: R`Comment exploiter $a_n x_0^n \ra 0$ ?`,
          options: [
            { v: 'ok', t: R`Une suite convergente est bornée : il existe $M > 0$ tel que $|a_n x_0^n| \leq M$ pour tout $n \geq 0$.`, fb: R`Une borne valable pour tous les $n$ : c'est exactement ce qu'il faut pour comparer ensuite à une série géométrique.` },
            { v: 'detour', t: R`Il existe $N$ tel que $|a_n x_0^n| \leq 1$ pour tout $n \geq N$.`, fb: R`Juste, et l'on pourrait continuer ainsi en oubliant les premiers termes (ils ne changent pas la nature de la série). Les notes prennent une borne valable pour tous les $n$, ce qui évite de traiter les premiers termes à part.` },
            { v: 'non', t: R`Il existe $M > 0$ tel que $|a_n| \leq M$ pour tout $n$.`, fb: R`C'est $|a_n x_0^n|$ qui est borné, pas $|a_n|$. Contre-exemple : $a_n = 2^n$ et $x_0 = \frac14$ ; alors $a_n x_0^n = 2^{-n} \ra 0$, mais $(a_n)$ n'est pas bornée.` },
          ],
          ecrit: R`Une suite convergente est bornée : il existe $M > 0$ tel que $|a_n x_0^n| \leq M$ pour tout $n \geq 0$.`,
          indice: R`Toute suite convergente possède une propriété simple, valable pour tous ses termes.`,
        },
        {
          q: R`Soit $x$ tel que $|x| < |x_0|$. Posez un nombre $q$, à l'aide de $x$ et de $x_0$, pour comparer $|a_n x^n|$ à $|a_n x_0^n|$. Il faudra $0 \leq q < 1$.`,
          saisie: {
            invite: R`$q =$`, vars: { x: ['x'], x0: ['x0', 'x_0'] }, noms: { x0: 'x_0' },
            solution: '|x|/|x0|', faux: ['x/x0', '|x0|/|x|', '|x|'],
            tests: [
              T.vrai(R`$0 \leq q < 1$ dès que $|x| < |x_0|$`, (A) => { const x0 = A.nz(0.2, 5); return { x0, x: A.u(-0.999, 0.999) * Math.abs(x0) }; },
                (q) => (q >= 0 && q < 1) || (q < 0 ? R`votre $q$ est négatif.` : R`votre $q$ n'est pas $< 1$.`), 300),
              T.vrai(R`$|a_n x^n| = |a_n x_0^n| \, q^n$ pour tout $n$`, (A) => { const x0 = A.nz(0.3, 3); return { x0, x: A.u(-0.99, 0.99) * Math.abs(x0), n: A.i(1, 12) }; },
                (q, c) => { const g = Math.pow(Math.abs(c.x), c.n), d = Math.pow(Math.abs(c.x0), c.n) * Math.pow(q, c.n); return Math.abs(g - d) <= 1e-9 * (1 + g) || R`l'égalité n'a pas lieu.`; }, 200),
            ],
          },
          ecrit: R`Soit $x$ tel que $|x| < |x_0|$ et posons $q := |x| / |x_0|$, de sorte que $0 \leq q < 1$.`,
          indice: R`Divisez $|x|$ par $|x_0|$ : on écrit alors $x^n = x_0^n \, (x / x_0)^n$.`,
        },
        {
          q: R`Majorez $|a_n x^n|$ par une expression qui ne dépend que de $M$, de $q$ et de $n$.`,
          saisie: {
            invite: R`$|a_n x^n| \leq$`, vars: { M: ['M'], q: ['q'], n: ['n'] },
            interdites: { x: R`Le majorant ne doit dépendre que de M, q et n : c'est lui qui servira de série de comparaison.`, x0: R`Le majorant ne doit dépendre que de M, q et n.`, x_0: R`Le majorant ne doit dépendre que de M, q et n.` },
            solution: 'M q^n', faux: ['M', 'q^n', 'M q'],
            tests: [
              T.vrai(R`$|a_n x^n| \leq$ votre majorant, quand $|a_n x_0^n| \leq M$`, (A) => {
                const x0 = A.nz(0.3, 3), M = A.u(0.5, 4), n = A.i(0, 25), x = A.u(-0.99, 0.99) * Math.abs(x0);
                const a = (M * A.u(-1, 1)) / Math.pow(Math.abs(x0), n);
                return { M, q: Math.abs(x) / Math.abs(x0), n, gauche: Math.abs(a * Math.pow(x, n)) };
              }, (v, c) => (Number.isFinite(v) && v >= c.gauche * (1 - 1e-9) - 1e-12) || R`votre majorant est plus petit que $|a_n x^n|$.`, 400),
              T.fn(R`La série $\sum_n$ (votre majorant) converge`, (A) => ({ M: A.u(0.5, 4), q: A.u(0.3, 0.95) }),
                (f, c) => serieConverge((n) => f({ M: c.M, q: c.q, n })) || R`les sommes partielles ne se stabilisent pas : la série de comparaison diverge.`, 6),
            ],
          },
          ecrit: R`Alors $|a_n x^n| = |a_n x_0^n (x / x_0)^n| = |a_n x_0^n| \, q^n \leq M q^n$ pour tout $n \geq 0$.`,
          indice: R`Écrivez $|a_n x^n| = |a_n x_0^n| \, q^n$, puis utilisez la borne $M$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`La série géométrique $\sum M q^n$ converge, car $0 \leq q < 1$. Par le test de comparaison, $\sum |a_n x^n|$ converge.`, fb: R`Exactement la conclusion des notes.` },
            { v: 'non', t: R`Comme $M q^n \ra 0$, la série $\sum M q^n$ converge, et l'on conclut par comparaison.`, fb: R`La conclusion est juste, mais pas la justification : des termes qui tendent vers $0$ ne suffisent pas (série harmonique). Ici, c'est une série géométrique de raison $0 \leq q < 1$.` },
            { v: 'non', t: R`Comme $|a_n x^n| \ra 0$, la série $\sum |a_n x^n|$ converge.`, fb: R`Des termes qui tendent vers $0$ ne suffisent pas : $\sum \frac1n$ diverge.` },
            { v: 'non', t: R`Par le test de la racine appliqué à $\sum |a_n x^n|$.`, fb: R`On ne connaît pas $\lim |a_n x^n|^{1/n}$ : elle peut ne pas exister. On n'a qu'une majoration par $M q^n$.` },
          ],
          ecrit: R`La série géométrique $\sum M q^n$ converge. Par le test de comparaison, la série $\sum |a_n x^n|$ converge. $\square$`,
          indice: R`Quelle série connue reconnaissez-vous dans votre majorant ?`,
        },
      ],
    },

    {
      id: 'rayon', section: '4.2', source: 'Notes', numero: 'Théorème 4.8', titre: R`Existence et unicité du rayon`,
      enonce: R`Toute série de puissances $\sum a_n x^n$ possède un et un seul rayon de convergence : un nombre $R \geq 0$, ou $R = +\infty$, tel que (i) la série converge absolument pour $|x| < R$, et (ii) elle diverge pour $|x| > R$.`,
      cadre: {
        hyp: [R`$\sum a_n x^n$ est une série de puissances, à coefficients $a_n$ réels quelconques`],
        pieges: [
          { t: R`la limite $\lim |a_n|^{1/n}$ existe`, fb: R`Rien n'assure que $\lim |a_n|^{1/n}$ existe, et l'énoncé vaut pour toute série de puissances.` },
          { t: R`la série converge en un point $x_0 \neq 0$`, fb: R`Ce n'est pas supposé, et c'est parfois faux : $\sum n! \, x^n$ ne converge qu'en $x = 0$ (son rayon est $0$).` },
          { t: R`il existe un nombre $R$ qui vérifie (i) et (ii)`, fb: R`L'existence d'un tel $R$ fait partie de ce qu'il faut démontrer.` },
        ],
        but: R`Il existe un nombre $R \geq 0$, ou $R = +\infty$, qui vérifie (i) et (ii), et il n'y en a qu'un.`,
        autres: [
          { t: R`Il existe un nombre $R$ qui vérifie (i) et (ii).`, fb: R`C'est seulement l'existence. L'énoncé dit « un et un seul » : il faut aussi l'unicité.` },
          { t: R`La série converge absolument pour tout $x \in \bR$.`, fb: R`C'est faux en général : $\sum x^n$ diverge pour $|x| \geq 1$.` },
          { t: R`Le rayon de convergence est $R = \frac{1}{\lim |a_n|^{1/n}}$.`, fb: R`C'est la formule de la racine, un autre théorème, qui suppose que la limite existe.` },
        ],
      },
      etapes: [
        {
          q: R`<b>Unicité.</b> Que suppose-t-on ?`,
          options: [
            { v: 'ok', t: R`Que deux nombres $R < R'$ vérifient tous deux (i) et (ii).`, fb: R`On compare deux candidats et l'on cherche une contradiction.` },
            { v: 'non', t: R`Que $R = R'$.`, fb: R`C'est ce qu'il faut démontrer : on ne peut pas le supposer.` },
            { v: 'non', t: R`Que $R := \lim |a_n|^{1/n}$, puis on montre que ce nombre est unique.`, fb: R`Cette limite peut ne pas exister ; le théorème vaut pour toute série. Pour l'unicité, on compare deux candidats.` },
          ],
          ecrit: R`<i>Unicité.</i> Supposons que $R < R'$ vérifient (i) et (ii).`,
          indice: R`Pour montrer qu'un objet est unique, on en prend souvent deux.`,
        },
        {
          q: R`Choisissez un nombre $x$, en fonction de $R$ et de $R'$, qui mène à une contradiction.`,
          saisie: {
            invite: R`$x =$`, vars: { R: ['R'], Rp: ['Rp', "R'", 'R2'] }, noms: { Rp: "R'" },
            solution: "(R+R')/2", faux: ['R', "R'", "sqrt(R R')"],
            tests: [
              T.vrai(R`$R < |x| < R'$ pour tous $0 \leq R < R'$`, (A, i) => { const R0 = i % 4 === 0 ? 0 : A.u(0, 6); return { R: R0, Rp: R0 + A.u(0.01, 6) }; },
                (x, c) => (Math.abs(x) > c.R && Math.abs(x) < c.Rp) || (Math.abs(x) <= c.R ? R`on n'a pas $|x| > R$.` : R`on n'a pas $|x| < R'$.`), 300),
            ],
          },
          ecrit: R`Soit $x$ tel que $R < |x| < R'$.`,
          indice: R`Un nombre strictement entre $R$ et $R'$ : pensez au milieu.`,
        },
        {
          q: R`Que disent (i) et (ii) en ce point $x$ ?`,
          options: [
            { v: 'ok', t: R`La série diverge en $x$ par (ii) pour $R$, et elle y converge par (i) pour $R'$ : contradiction.`, fb: R`Le cas $R > R'$ se fait de la même façon.` },
            { v: 'non', t: R`La série converge en $x$ par (i) pour $R$.`, fb: R`(i) pour $R$ ne concerne que les $x$ tels que $|x| < R$ ; ici $|x| > R$.` },
            { v: 'non', t: R`On ne peut rien dire en $x$.`, fb: R`$x$ est strictement entre les deux candidats : (ii) pour $R$ et (i) pour $R'$ s'appliquent tous les deux.` },
          ],
          ecrit: R`La série diverge en $x$ par (ii) pour $R$ et y converge par (i) pour $R'$ : contradiction. Le cas $R > R'$ se fait de façon semblable.`,
        },
        {
          q: R`<b>Existence.</b> Quel candidat proposer pour $R$ ?`,
          options: [
            { v: 'ok', t: R`$R := \sup E$, où $E := \{ |x_0| : \sum a_n x_0^n \text{ converge} \}$, et $R := +\infty$ si $E$ n'est pas majoré.`, fb: R`On a $0 \in E$ : l'ensemble n'est pas vide, sa borne supérieure a un sens.` },
            { v: 'non', t: R`$R := \max E$, où $E := \{ |x_0| : \sum a_n x_0^n \text{ converge} \}$.`, fb: R`$E$ n'a pas toujours de plus grand élément : pour $\sum x^n$, $E = [0, 1)$.` },
            { v: 'non', t: R`$R := \frac{1}{L}$, où $L := \lim |a_n|^{1/n}$.`, fb: R`C'est la formule de la racine, qui suppose que la limite existe. Le théorème vaut pour toute série.` },
          ],
          ecrit: R`<i>Existence.</i> Soit $E := \{ |x_0| : x_0 \in \bR \text{ et } \sum a_n x_0^n \text{ converge} \}$. On a $0 \in E$. Posons $R := \sup E$ si $E$ est majoré, et $R := +\infty$ sinon.`,
          indice: R`Rassemblez les points où la série converge.`,
        },
        {
          q: R`(i) Supposons $R < +\infty$ et soit $|x| < R$. Pourquoi la série converge-t-elle absolument en $x$ ?`,
          options: [
            { v: 'ok', t: R`$|x|$ n'est pas un majorant de $E$ : il existe $|x_0| \in E$ tel que $|x| < |x_0|$. Par le lemme d'Abel, la série converge absolument en $x$.`, fb: R`Le lemme d'Abel propage la convergence de $x_0$ vers l'intérieur.` },
            { v: 'non', t: R`Comme $|x| < \sup E$, on a $|x| \in E$ : la série converge en $x$, donc absolument.`, fb: R`Deux problèmes : $|x| \in E$ veut seulement dire que la série converge en $x$ ou en $-x$ ; et la convergence n'entraîne pas la convergence absolue. Il faut un point $x_0$ avec $|x| < |x_0|$ et $|x_0| \in E$, puis le lemme d'Abel.` },
            { v: 'non', t: R`Par le test de la racine.`, fb: R`Aucune limite n'est connue ici ; seule la définition de $E$ est disponible.` },
          ],
          ecrit: R`(i) Soit $|x| < R$. Alors $|x|$ n'est pas un majorant de $E$ : il existe $|x_0| \in E$ tel que $|x| < |x_0|$ et $\sum a_n x_0^n$ converge. Par le lemme d'Abel, la série converge absolument en $x$.`,
          indice: R`Utilisez la définition de la borne supérieure, puis le lemme d'Abel.`,
        },
        {
          q: R`(ii) Soit $|x| > R$. Pourquoi la série diverge-t-elle en $x$ ?`,
          options: [
            { v: 'ok', t: R`$R$ est un majorant de $E$ et $|x| > R$, donc $|x| \notin E$ : la série diverge en $x$.`, fb: R`C'est la définition de $E$ qui conclut.` },
            { v: 'non', t: R`Par le lemme d'Abel.`, fb: R`Le lemme d'Abel propage la convergence vers l'intérieur ; il ne donne jamais de divergence directement.` },
            { v: 'non', t: R`Parce que $|a_n x^n| \ra +\infty$.`, fb: R`Rien ne le garantit. On sait seulement que $|x| \notin E$, c'est-à-dire que la série ne converge pas en $x$.` },
          ],
          ecrit: R`(ii) Soit $|x| > R$. Comme $R$ est un majorant de $E$, on a $|x| \notin E$ : la série diverge en $x$. Le cas $R = +\infty$ est laissé au minitest. $\square$`,
        },
      ],
    },

    {
      id: 'racine', section: '4.2', source: 'Notes', numero: 'Proposition 4.9', titre: R`Formule de la racine`,
      enonce: R`Soit $\sum a_n x^n$ une série de puissances. Si la limite $L := \lim |a_n|^{1/n}$ existe dans $\bR$ ou vaut $+\infty$, alors le rayon de convergence est $R = \frac{1}{L}$ (avec $R = +\infty$ si $L = 0$ et $R = 0$ si $L = +\infty$).`,
      cadre: {
        hyp: [R`la limite $L := \lim |a_n|^{1/n}$ existe dans $\bR$ ou vaut $+\infty$`],
        pieges: [
          { t: R`$L < 1$`, fb: R`L'énoncé ne suppose rien sur la valeur de $L$ : n'importe quel nombre $\geq 0$, ou $+\infty$.` },
          { t: R`la limite $\lim \big| \frac{a_{n+1}}{a_n} \big|$ existe`, fb: R`Une limite de quotients est le genre d'hypothèse de la formule du quotient (exercice T1), pas de celle-ci.` },
          { t: R`le rayon de convergence est $\frac{1}{L}$`, fb: R`Que le rayon soit $\frac{1}{L}$, c'est ce qu'il faut démontrer.` },
        ],
        but: R`Le rayon de convergence est $R = \frac{1}{L}$ ($R = +\infty$ si $L = 0$, $R = 0$ si $L = +\infty$) : ce nombre vérifie (i) et (ii).`,
        autres: [
          { t: R`La série converge absolument pour $|x| < \frac{1}{L}$.`, fb: R`C'est seulement la condition (i) ; il faut aussi la divergence pour $|x| > \frac{1}{L}$, la condition (ii).` },
          { t: R`Le rayon de convergence est $R = L$.`, fb: R`C'est l'inverse : pour $\sum 2^n x^n$, on a $L = 2$, et la série converge seulement pour $|x| < \frac12$.` },
          { t: R`La limite $\lim |a_n|^{1/n}$ existe.`, fb: R`C'est l'hypothèse.` },
        ],
      },
      etapes: [
        {
          q: R`Soit $x \neq 0$. Exprimez $|a_n x^n|^{1/n}$ à l'aide de $b := |a_n|^{1/n}$ (tapez <code>b</code>) et de $x$.`,
          saisie: {
            invite: R`$|a_n x^n|^{1/n} =$`, vars: { b: ['b'], x: ['x'] }, noms: { b: '|a_n|^{1/n}' },
            interdites: { n: R`Le résultat s'écrit sans n, à l'aide de b et de x seulement.` },
            solution: 'b |x|', faux: ['b x', 'b', 'b^n |x|'],
            tests: [
              T.egal(R`$|a_n x^n|^{1/n} =$ votre expression`, (A) => { const n = A.i(1, 20), a = A.nz(0.05, 9), x = A.nz(0.1, 4); return { n, x, b: Math.pow(Math.abs(a), 1 / n), _v: Math.pow(Math.abs(a) * Math.pow(Math.abs(x), n), 1 / n) }; }, (c) => c._v, 200, 1e-9),
            ],
          },
          ecrit: R`Soit $x \neq 0$. Pour tout $n \in \bN$, on a $|a_n x^n|^{1/n} = |a_n|^{1/n} \, |x|$.`,
          indice: R`$|a_n x^n|^{1/n} = |a_n|^{1/n} \, (|x|^n)^{1/n}$.`,
        },
        {
          q: R`Cas $0 < L < +\infty$. Que donne le test de la racine, version limite (section 3.3) ?`,
          options: [
            { v: 'ok', t: R`$|a_n x^n|^{1/n} \ra L |x|$ : convergence absolue si $|x| < \frac{1}{L}$, divergence si $|x| > \frac{1}{L}$. Donc $\frac{1}{L}$ vérifie (i) et (ii).`, fb: R`Par l'unicité, c'est le rayon de convergence.` },
            { v: 'non', t: R`$|a_n x^n|^{1/n} \ra L|x|$ : convergence absolue si $|x| \leq \frac{1}{L}$.`, fb: R`En $|x| = \frac{1}{L}$, la limite vaut $1$ et le test de la racine ne conclut pas. Aux extrémités, tout peut arriver.` },
            { v: 'non', t: R`$|a_n x^n|^{1/n} \ra L|x|$ : convergence absolue si $|x| < L$.`, fb: R`$L|x| < 1$ équivaut à $|x| < \frac{1}{L}$. Attention : $R$ est l'inverse de $L$.` },
            { v: 'non', t: R`$|a_n x^n|^{1/n} \ra L$ : convergence absolue si $L < 1$.`, fb: R`La limite dépend de $x$ : c'est $L |x|$.` },
          ],
          ecrit: R`Cas $0 < L < +\infty$. Alors $|a_n x^n|^{1/n} \ra L|x|$. Par le test de la racine, version limite (section 3.3), la série converge absolument si $|x| < \frac{1}{L}$ et diverge si $|x| > \frac{1}{L}$ : le nombre $\frac{1}{L}$ vérifie (i) et (ii).`,
          indice: R`Le test de la racine compare la limite de $|a_n x^n|^{1/n}$ à $1$.`,
        },
        {
          q: R`Cas $L = 0$. Que se passe-t-il ?`,
          options: [
            { v: 'ok', t: R`$|a_n x^n|^{1/n} \ra 0 < 1$ pour tout $x \neq 0$ : la série converge absolument partout, et (i) est vérifiée avec $R = +\infty$.`, fb: R`La condition (ii) est alors vide.` },
            { v: 'non', t: R`$|a_n x^n|^{1/n} \ra 0$ : la série diverge.`, fb: R`Une limite strictement inférieure à $1$ donne la convergence absolue.` },
            { v: 'non', t: R`$R = L = 0$.`, fb: R`$R$ est l'inverse de $L$ : avec la convention, $L = 0$ donne $R = +\infty$.` },
          ],
          ecrit: R`Cas $L = 0$. Alors $|a_n x^n|^{1/n} \ra 0 < 1$ : la série converge absolument pour tout $x \neq 0$, et la condition (i) est vérifiée avec $R = +\infty$.`,
        },
        {
          q: R`Cas $L = +\infty$. Que se passe-t-il ?`,
          options: [
            { v: 'ok', t: R`$|a_n x^n|^{1/n} \ra +\infty$, donc $|a_n x^n| \geq 1$ pour $n$ assez grand : $a_n x^n \nra 0$ et la série diverge (test du terme général). Ainsi (ii) est vérifiée avec $R = 0$.`, fb: R`Ceci vaut pour tout $x \neq 0$.` },
            { v: 'non', t: R`Le test de la racine ne conclut pas lorsque la limite est infinie.`, fb: R`Une limite infinie est en particulier plus grande que $1$ : les termes ne tendent pas vers $0$ et la série diverge.` },
            { v: 'non', t: R`La série converge absolument, car $|a_n x^n|^{1/n} \ra +\infty$.`, fb: R`C'est l'inverse : une limite plus grande que $1$ donne la divergence.` },
          ],
          ecrit: R`Cas $L = +\infty$. Alors $|a_n x^n|^{1/n} \ra +\infty$ : on a $|a_n x^n| \geq 1$ pour tout $n$ assez grand. Ainsi $a_n x^n \nra 0$ et la série diverge (test du terme général), pour tout $x \neq 0$ : la condition (ii) est vérifiée avec $R = 0$. $\square$`,
        },
      ],
    },

    {
      id: 'quotient', section: '4.2', source: 'Exercice T1', numero: 'Proposition 4.10', titre: R`Formule du quotient`,
      enonce: R`Soit $\sum a_n x^n$ une série de puissances telle que $a_n \neq 0$ pour tout $n$ assez grand. (a) Si la limite $L := \lim \big| \frac{a_n}{a_{n+1}} \big|$ existe dans $\bR$ ou vaut $+\infty$, alors elle est égale au rayon de convergence $R$. (b) Donner un exemple où cette limite n'existe pas.`,
      cadre: {
        hyp: [R`$a_n \neq 0$ pour tout $n$ assez grand`, R`en (a) : la limite $L := \lim \big| \frac{a_n}{a_{n+1}} \big|$ existe dans $\bR$ ou vaut $+\infty$`],
        pieges: [
          { t: R`la limite $\lim |a_n|^{1/n}$ existe`, fb: R`L'existence de $\lim |a_n|^{1/n}$ est l'hypothèse de la formule de la racine, pas de cet exercice.` },
          { t: R`$a_n > 0$ pour tout $n$`, fb: R`L'énoncé suppose seulement $a_n \neq 0$ pour $n$ assez grand, pas $a_n > 0$.` },
          { t: R`$L = R$`, fb: R`L'égalité $L = R$ est ce qu'il faut démontrer en (a).` },
        ],
        but: R`(a) Le rayon de convergence est $R = L$. (b) Il existe une série pour laquelle $\big| \frac{a_n}{a_{n+1}} \big|$ n'a pas de limite.`,
        autres: [
          { t: R`(a) Le rayon de convergence est $R = \frac{1}{L}$. (b) Un exemple.`, fb: R`Attention au sens de la fraction : ici, $L$ est la limite de $\big| \frac{a_n}{a_{n+1}} \big|$. Avec $a_n = 2^n$, on a $L = \frac12$, et le rayon vaut bien $\frac12$.` },
          { t: R`(a) La série converge pour tout $x \in \bR$. (b) Un exemple.`, fb: R`Non : la série converge pour $|x| < L$ et diverge pour $|x| > L$.` },
          { t: R`(a) $a_n \neq 0$ pour $n$ assez grand. (b) Un exemple.`, fb: R`La partie (a) proposée est une hypothèse, pas une conclusion.` },
        ],
      },
      etapes: [
        {
          q: R`Par quoi commencer ?`,
          options: [
            { v: 'ok', t: R`Fixer $x \neq 0$, poser $u_n := a_n x^n$ et appliquer le test du quotient à la série $\sum_{n \geq N_0} u_n$.`, fb: R`C'est l'indication de l'énoncé. Les premiers termes ne changent pas la nature de la série.` },
            { v: 'non', t: R`Appliquer le test du quotient à la série $\sum a_n$.`, fb: R`La convergence dépend de $x$ : il faut étudier $\sum a_n x^n$ pour chaque $x$.` },
            { v: 'non', t: R`Utiliser la formule de la racine.`, fb: R`On ne sait pas si $\lim |a_n|^{1/n}$ existe. Cela se démontre (c'est vrai), mais c'est un détour bien plus long que le test du quotient.` },
          ],
          ecrit: R`Pour $n \geq N_0$, on a $a_n \neq 0$. Soit $x \neq 0$ et posons $u_n := a_n x^n$ : on applique le test du quotient à $\sum_{n \geq N_0} u_n$, de même nature que $\sum a_n x^n$.`,
          indice: R`Relisez l'indication de l'exercice T1.`,
        },
        {
          q: R`Exprimez $\big| \frac{u_{n+1}}{u_n} \big|$ à l'aide de $x$ et de $c := \big| \frac{a_n}{a_{n+1}} \big|$ (tapez <code>c</code>).`,
          saisie: {
            invite: R`$\Big| \dfrac{u_{n+1}}{u_n} \Big| =$`, vars: { x: ['x'], c: ['c', 'c_n'] }, noms: { c: '\\left|\\frac{a_n}{a_{n+1}}\\right|' },
            interdites: { n: R`Le résultat s'écrit sans n, à l'aide de x et de c.` },
            solution: '|x|/c', faux: ['x/c', 'c |x|', '1/c'],
            tests: [
              T.egal(R`$\big| \frac{a_{n+1} x^{n+1}}{a_n x^n} \big| =$ votre expression`, (A) => { const a0 = A.nz(0.1, 5), a1 = A.nz(0.1, 5), x = A.nz(0.1, 4), n = A.i(0, 15); return { x, c: Math.abs(a0 / a1), _v: Math.abs(a1 * Math.pow(x, n + 1)) / Math.abs(a0 * Math.pow(x, n)) }; }, (c) => c._v, 200, 1e-9),
            ],
          },
          ecrit: R`Pour $n \geq N_0$, on a $u_n \neq 0$ et $\Big| \frac{u_{n+1}}{u_n} \Big| = \frac{|x|}{\big| a_n / a_{n+1} \big|}$. $(\ast)$`,
          indice: R`$\frac{u_{n+1}}{u_n} = \frac{a_{n+1}}{a_n} \, x$ : renversez la fraction des coefficients.`,
        },
        {
          q: R`Cas $0 < L < +\infty$. Que donne le test du quotient, version limite ?`,
          options: [
            { v: 'ok', t: R`Par $(\ast)$, $\big| \frac{u_{n+1}}{u_n} \big| \ra \frac{|x|}{L}$ : convergence absolue si $|x| < L$, divergence si $|x| > L$. Donc $R = L$, par l'unicité du rayon.`, fb: R`La série converge aussi en $x = 0$ : (i) et (ii) sont vérifiées avec $L$.` },
            { v: 'non', t: R`$\big| \frac{u_{n+1}}{u_n} \big| \ra \frac{|x|}{L}$ : convergence absolue si $|x| < \frac{1}{L}$.`, fb: R`$\frac{|x|}{L} < 1$ équivaut à $|x| < L$. Ici on a $|a_n / a_{n+1}|$ (et non $|a_{n+1}/a_n|$) : la limite elle-même est le rayon.` },
            { v: 'non', t: R`$\big| \frac{u_{n+1}}{u_n} \big| \ra L|x|$.`, fb: R`Relisez $(\ast)$ : $|x|$ est divisé par $|a_n / a_{n+1}|$.` },
          ],
          ecrit: R`<i>Cas $0 < L < +\infty$.</i> Par $(\ast)$, $\big| \frac{u_{n+1}}{u_n} \big| \ra \frac{|x|}{L}$. Par le test du quotient, version limite, la série converge absolument si $|x| < L$ et diverge si $|x| > L$. Par l'unicité du rayon de convergence, $R = L$.`,
        },
        {
          q: R`Cas $L = +\infty$.`,
          options: [
            { v: 'ok', t: R`Par $(\ast)$, $\big| \frac{u_{n+1}}{u_n} \big| \ra 0 < 1$ pour tout $x \neq 0$ : convergence absolue partout, donc $R = +\infty = L$.`, fb: R`La condition (ii) est alors vide.` },
            { v: 'non', t: R`Par $(\ast)$, $\big| \frac{u_{n+1}}{u_n} \big| \ra +\infty$ : la série diverge.`, fb: R`$|x|$ est divisé par une quantité qui tend vers $+\infty$ : le quotient tend vers $0$.` },
          ],
          ecrit: R`<i>Cas $L = +\infty$.</i> Par $(\ast)$, $\big| \frac{u_{n+1}}{u_n} \big| \ra 0 < 1$ : la série converge absolument pour tout $x \in \bR$, et $R = +\infty = L$.`,
        },
        {
          q: R`Cas $L = 0$.`,
          options: [
            { v: 'ok', t: R`Avec $\eps := |x| > 0$ : $\big| \frac{a_n}{a_{n+1}} \big| \leq |x|$ pour tout $n \geq K$, donc $\big| \frac{u_{n+1}}{u_n} \big| \geq 1$ : la série diverge (énoncé (b) du test du quotient), et $R = 0 = L$.`, fb: R`Ceci vaut pour tout $x \neq 0$.` },
            { v: 'detour', t: R`Par $(\ast)$, $\big| \frac{u_{n+1}}{u_n} \big| \ra +\infty$, donc la série diverge (version limite).`, fb: R`C'est juste : une limite infinie donne $\big| \frac{u_{n+1}}{u_n} \big| \geq 1$ pour $n$ assez grand. Le solutionnaire l'écrit avec $\eps := |x|$ pour s'appuyer sur l'énoncé (b) du test du quotient.` },
            { v: 'non', t: R`Par $(\ast)$, $\big| \frac{u_{n+1}}{u_n} \big| \ra 0$ : la série converge.`, fb: R`Ici $|x|$ est divisé par une quantité qui tend vers $0$ : le quotient devient grand, pas petit.` },
          ],
          ecrit: R`<i>Cas $L = 0$.</i> Avec $\eps := |x|$, il existe $K$ tel que $\big| \frac{a_n}{a_{n+1}} \big| \leq |x|$ pour tout $n \geq K$. Par $(\ast)$, $\big| \frac{u_{n+1}}{u_n} \big| \geq 1$ : la série diverge, et $R = 0 = L$.`,
        },
        {
          q: R`(b) Proposez des coefficients $a_n$, non nuls pour $n$ assez grand, pour lesquels $\big| \frac{a_n}{a_{n+1}} \big|$ n'a pas de limite (ni finie, ni $+\infty$).`,
          saisie: {
            invite: R`$a_n =$`, vars: { n: ['n'] },
            solution: '2+(-1)^n', faux: ['(-1)^n', '2^n', 'n!', '1'],
            tests: [
              T.fn(R`$a_n \neq 0$ pour tout $n$ assez grand`, () => ({}), (f) => {
                for (let n = 10; n <= 150; n++) { const v = f({ n }); if (v === 0) return R`$a_{` + n + R`} = 0$.`; if (Number.isNaN(v)) return R`$a_{` + n + R`}$ n'est pas défini.`; }
                return true;
              }, 1),
              T.fn(R`$\big| \frac{a_n}{a_{n+1}} \big|$ n'a pas de limite`, () => ({}), (f) => {
                // Écart relatif maximal entre deux quotients consécutifs, pour n de N à N + 20 ;
                // une suite qui a une limite (finie ou +∞) a des écarts qui s'amenuisent quand N grandit.
                const ecart = (N) => {
                  let e = 0;
                  for (let n = N; n < N + 22; n++) if (f({ n }) === 0) return -1;
                  for (let n = N; n < N + 20; n++) {
                    const c0 = Math.abs(f({ n }) / f({ n: n + 1 })), c1 = Math.abs(f({ n: n + 1 }) / f({ n: n + 2 }));
                    if (!Number.isFinite(c0) || !Number.isFinite(c1) || c0 + c1 === 0) return NaN;
                    e = Math.max(e, Math.abs(c1 - c0) / (c0 + c1));
                  }
                  return e;
                };
                const ecarts = [];
                for (const N of [40, 200, 1000, 5000]) {
                  const e = ecart(N);
                  if (e === -1 && N === 40) return R`certains $a_n$ sont nuls pour de grands $n$ : le quotient n'est pas défini.`;
                  if (e === -1 || Number.isNaN(e)) break; // plus loin, un zéro ou un infini vient de la précision des calculs
                  ecarts.push(e);
                }
                if (ecarts.length === 0) return R`le calcul déborde dès $n = 40$ (nombres trop grands ou trop petits) : essayez un exemple plus simple.`;
                const e2 = ecarts[ecarts.length - 1], e1 = ecarts.length > 1 ? ecarts[ecarts.length - 2] : e2;
                if (e2 > 0.05 && e2 >= 0.5 * e1) return true;
                return R`le quotient semble avoir une limite (finie ou infinie) : pour de grands $n$, il ne varie presque plus.`;
              }, 1),
            ],
          },
          ecrit: (tx) => R`(b) Par exemple $a_n = ` + tx + R`$ : $\big| \frac{a_n}{a_{n+1}} \big|$ n'a pas de limite. La série a pourtant un rayon de convergence, comme toute série de puissances. $\square$`,
          indice: R`Faites alterner deux valeurs non nulles selon la parité de $n$, par exemple à l'aide de $(-1)^n$.`,
        },
      ],
    },

    {
      id: 'uniforme', section: '4.2', source: 'Notes', numero: 'Théorème 4.11', titre: R`Convergence uniforme`,
      enonce: R`Soient $R$ le rayon de convergence de la série de puissances $\sum a_n x^n$ et $K$ un intervalle fermé et borné contenu dans $(-R, R)$. Alors la série converge uniformément sur $K$.`,
      cadre: {
        hyp: [R`$R$ est le rayon de convergence de $\sum a_n x^n$`, R`$K$ est un intervalle fermé et borné contenu dans $(-R, R)$`],
        pieges: [
          { t: R`$K = (-R, R)$`, fb: R`$K$ est fermé et borné, contenu dans $(-R, R)$. Sur $(-R, R)$ tout entier, la convergence n'est pas toujours uniforme ($\sum x^n$ sur $(-1, 1)$).` },
          { t: R`$R = +\infty$`, fb: R`Le rayon $R$ est quelconque : rien n'impose $R = +\infty$.` },
          { t: R`la série converge uniformément sur $K$`, fb: R`La convergence uniforme sur $K$ est la conclusion.` },
        ],
        but: R`La série $\sum a_n x^n$ converge uniformément sur $K$.`,
        autres: [
          { t: R`La série $\sum a_n x^n$ converge uniformément sur $(-R, R)$.`, fb: R`C'est plus fort, et souvent faux : $\sum x^n$ ne converge pas uniformément sur $(-1, 1)$.` },
          { t: R`La série $\sum a_n x^n$ converge absolument en chaque point de $K$.`, fb: R`C'est vrai (définition du rayon), mais plus faible : l'énoncé affirme la convergence uniforme sur $K$.` },
          { t: R`$K$ est contenu dans $(-R, R)$.`, fb: R`C'est une hypothèse.` },
        ],
      },
      etapes: [
        {
          q: R`Posez un nombre $r$, en fonction de $\alpha$ et de $\beta$, tel que $|x| \leq r$ pour tout $x \in K$ et $r < R$.`,
          saisie: {
            invite: R`$r =$`, vars: { alpha: ['alpha', 'a'], beta: ['beta', 'b'] }, noms: { alpha: '\\alpha', beta: '\\beta' },
            solution: 'max(|alpha|, |beta|)', faux: ['beta', '|beta|', 'beta-alpha'],
            tests: [
              T.vrai(R`$|x| \leq r$ pour tout $x \in [\alpha, \beta]$, et $r < R$`, (A) => { const R0 = A.u(0.5, 5); const p = A.u(-0.98, 0.98) * R0, q = A.u(-0.98, 0.98) * R0; return { R: R0, alpha: Math.min(p, q), beta: Math.max(p, q) }; },
                (r, c) => { if (!(r < c.R)) return R`$r$ n'est pas $< R$.`; for (let k = 0; k <= 20; k++) { const x = c.alpha + (c.beta - c.alpha) * k / 20; if (Math.abs(x) > r + 1e-12) return R`un point $x$ de $K$ vérifie $|x| > r$.`; } return true; }, 400),
            ],
          },
          ecrit: R`Écrivons $K = [\alpha, \beta]$ et posons $r := \max \{ |\alpha|, |\beta| \}$. Alors $r < R$ et $|x| \leq r$ pour tout $x \in K$.`,
          indice: R`Le point de $K$ le plus loin de $0$ est l'une des deux extrémités.`,
        },
        {
          q: R`Pourquoi la série numérique $\sum |a_n| \, r^n$ converge-t-elle ?`,
          options: [
            { v: 'ok', t: R`Par la définition du rayon de convergence, condition (i) : $r < R$, donc la série converge absolument en $x = r$.`, fb: R`C'est la seule information sur la série, et elle suffit.` },
            { v: 'non', t: R`Par le lemme d'Abel avec $x_0 = R$.`, fb: R`On ne sait pas si la série converge en $R$ : aux extrémités, tout peut arriver.` },
            { v: 'non', t: R`Parce que $|a_n| \, r^n \ra 0$.`, fb: R`Des termes qui tendent vers $0$ ne suffisent pas. Et d'ailleurs, d'où viendrait cette limite ?` },
          ],
          ecrit: R`Par définition du rayon de convergence, la série converge absolument en $x = r$ : la série numérique $\sum |a_n| \, r^n$ converge.`,
        },
        {
          q: R`Proposez $M_n$, indépendant de $x$, tel que $|a_n x^n| \leq M_n$ pour tout $x \in K$ et tel que $\sum M_n$ converge. Tapez <code>a_n</code> pour le coefficient.`,
          saisie: {
            invite: R`$M_n =$`, vars: { a: ['a_n', 'a'], r: ['r'], n: ['n'] }, noms: { a: 'a_n' },
            interdites: { x: R`M_n ne doit pas dépendre de x : c'est ce qui rendra la convergence uniforme.`, R: R`Avec R à la place de r, la série des majorants peut diverger (essayez a_n = 1 et R = 1). Utilisez r.` },
            solution: '|a_n| r^n', faux: ['|a_n|', 'a_n r^n'],
            tests: [
              T.vrai(R`$|a_n x^n| \leq M_n$ pour tout $x \in K$`, (A) => { const r = A.u(0.2, 4), n = A.i(0, 20), x = A.u(-1, 1) * r; return { r, n, a: A.nz(0.1, 3), x, _g: 0 }; },
                (v, c) => { const g = Math.abs(c.a * Math.pow(c.x, c.n)); return (Number.isFinite(v) && v >= g * (1 - 1e-9) - 1e-12) || R`$|a_n x^n|$ vaut $` + G.Atelier.texNombre(g) + R`$ et dépasse votre $M_n$.`; }, 400),
              T.fn(R`La série $\sum M_n$ converge (exemple : $R = 1$, $a_n = \pm 1$, $r < 1$)`, (A) => ({ r: A.u(0.3, 0.95), s: A.i(1, 1e6) }),
                (f, c) => serieConverge((n) => f({ a: ((n * 7919 + c.s) % 3 === 0 ? -1 : 1), r: c.r, n })) || R`les sommes partielles ne se stabilisent pas.`, 6),
            ],
          },
          ecrit: R`Posons $M_n := |a_n| \, r^n$. Pour tout $x \in K$, on a $|a_n x^n| = |a_n| \, |x|^n \leq M_n$.`,
          indice: R`Remplacez $|x|$ par sa plus grande valeur possible sur $K$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Par le test $M$ de Weierstrass, la série $\sum a_n x^n$ converge uniformément sur $K$.`, fb: R`Majoration indépendante de $x$ et série des majorants convergente : c'est le test $M$.` },
            { v: 'non', t: R`Par le test de comparaison, la série converge uniformément sur $K$.`, fb: R`Le test de comparaison donne la convergence (absolue) en chaque point de $K$, pas la convergence uniforme.` },
            { v: 'non', t: R`Par le théorème de continuité de la somme (section 4.1).`, fb: R`Ce théorème suppose déjà la convergence uniforme : il viendra plus tard.` },
          ],
          ecrit: R`Par le test $M$ de Weierstrass, la série $\sum a_n x^n$ converge uniformément sur $K$. $\square$`,
        },
      ],
    },

    {
      id: 'continuite', section: '4.2', source: 'Notes', numero: 'Théorème 4.12', titre: R`Continuité et intégration`,
      enonce: R`Soient $\sum a_n x^n$ une série de puissances de rayon de convergence $R > 0$ et $f(x) := \sum a_n x^n$ pour $|x| < R$. (a) $f$ est continue sur $(-R, R)$. (b) Pour tout $[\alpha, \beta] \subseteq (-R, R)$, $\int_\alpha^\beta f(x) \, dx = \sum \frac{a_n}{n+1} (\beta^{n+1} - \alpha^{n+1})$.`,
      cadre: {
        hyp: [R`le rayon de convergence $R$ de $\sum a_n x^n$ est $> 0$`, R`$f(x) := \sum a_n x^n$ pour $|x| < R$`],
        pieges: [
          { t: R`la série converge uniformément sur $(-R, R)$`, fb: R`La convergence uniforme sur $(-R, R)$ n'est pas supposée, et elle est souvent fausse ($\sum x^n$ sur $(-1, 1)$). Le cours la donne sur les intervalles fermés et bornés contenus dans $(-R, R)$ : c'est un théorème, pas une hypothèse.` },
          { t: R`$f$ est continue sur $(-R, R)$`, fb: R`La continuité de $f$ est la partie (a) de la conclusion.` },
          { t: R`$R = +\infty$`, fb: R`On suppose seulement $R > 0$.` },
        ],
        but: R`(a) $f$ est continue sur $(-R, R)$. (b) Pour tout $[\alpha, \beta] \subseteq (-R, R)$, $\int_\alpha^\beta f(x) \, dx = \sum \frac{a_n}{n+1} (\beta^{n+1} - \alpha^{n+1})$.`,
        autres: [
          { t: R`(a) $f$ est dérivable sur $(-R, R)$. (b) La formule d'intégration.`, fb: R`La dérivabilité est l'objet d'un autre théorème (dérivation terme à terme). Ici : la continuité, puis l'intégration.` },
          { t: R`(a) $f$ est continue sur $[-R, R]$. (b) La formule pour $[\alpha, \beta] = [-R, R]$.`, fb: R`La série peut diverger en $\pm R$ : l'énoncé ne parle que de $(-R, R)$ et des intervalles $[\alpha, \beta]$ qu'il contient.` },
          { t: R`$R > 0$.`, fb: R`C'est une hypothèse.` },
        ],
      },
      etapes: [
        {
          q: R`(a) Soit $x_0 \in (-R, R)$, avec $R$ fini. Choisissez $r$, en fonction de $x_0$ et de $R$, tel que $|x_0| < r < R$.`,
          saisie: {
            invite: R`$r =$`, vars: { x0: ['x0', 'x_0'], R: ['R'] }, noms: { x0: 'x_0' },
            solution: '(|x0|+R)/2', faux: ['R', '|x0|', '(x0+R)/2'],
            tests: [
              T.vrai(R`$|x_0| < r < R$`, (A) => { const R0 = A.u(0.3, 8); return { R: R0, x0: A.u(-0.999, 0.999) * R0 }; },
                (r, c) => (Math.abs(c.x0) < r && r < c.R) || (r >= c.R ? R`on n'a pas $r < R$.` : R`on n'a pas $|x_0| < r$.`), 400),
            ],
          },
          ecrit: R`(a) Soient $x_0 \in (-R, R)$ et $r$ tel que $|x_0| < r < R$.`,
          indice: R`Le milieu de $|x_0|$ et de $R$ convient. (Si $R = +\infty$, prenez $r := |x_0| + 1$.)`,
        },
        {
          q: R`Pourquoi travailler sur $[-r, r]$ plutôt que sur $(-R, R)$ ?`,
          options: [
            { v: 'ok', t: R`Par le théorème précédent, la série converge uniformément sur $[-r, r]$ ; sur $(-R, R)$, ce n'est pas garanti.`, fb: R`La convergence uniforme est la clé du théorème de continuité de la somme.` },
            { v: 'non', t: R`Pour éviter le cas $x_0 = R$.`, fb: R`Comme $x_0 \in (-R, R)$, on a déjà $x_0 \neq \pm R$. La vraie raison est la convergence uniforme.` },
            { v: 'non', t: R`Aucune raison : on peut travailler directement sur $(-R, R)$.`, fb: R`La série géométrique $\sum x^n$ ne converge pas uniformément sur $(-1, 1)$, alors que le théorème de continuité de la somme demande la convergence uniforme.` },
          ],
          ecrit: R`Par le théorème précédent, la série converge uniformément sur $[-r, r]$.`,
        },
        {
          q: R`Conclure pour (a).`,
          options: [
            { v: 'ok', t: R`Ses termes sont continus : par le théorème de continuité de la somme (section 4.1), $f$ est continue sur $[-r, r]$, donc en $x_0$.`, fb: R`$x_0$ est intérieur à $[-r, r]$ : la continuité sur l'intervalle donne la continuité en $x_0$.` },
            { v: 'non', t: R`Chaque somme partielle est continue, donc leur limite $f$ est continue.`, fb: R`Une limite simple de fonctions continues n'est pas toujours continue (pensez à $x^n$ sur $[0, 1]$) : il faut la convergence uniforme.` },
          ],
          ecrit: R`Ses termes sont continus : par le théorème de continuité de la somme (section 4.1), $f$ est continue sur $[-r, r]$, donc en $x_0$.`,
        },
        {
          q: R`(b) Calculez $\int_\alpha^\beta x^n \, dx$ en fonction de $\alpha$, $\beta$ et $n$.`,
          saisie: {
            invite: R`$\displaystyle\int_\alpha^\beta x^n \, dx =$`, vars: { alpha: ['alpha', 'a'], beta: ['beta', 'b'], n: ['n'] }, noms: { alpha: '\\alpha', beta: '\\beta' },
            solution: '(beta^(n+1)-alpha^(n+1))/(n+1)', faux: ['beta^(n+1)/(n+1)', '(beta^n-alpha^n)/n', 'n beta^(n-1)-n alpha^(n-1)'],
            tests: [
              T.egal(R`Comparaison avec l'intégrale calculée numériquement`, (A) => {
                const p = A.u(-2, 2), q = A.u(-2, 2), n = A.i(0, 8), al = Math.min(p, q), be = Math.max(p, q) + 0.01;
                let s = 0; const N = 400, h = (be - al) / N; for (let k = 0; k <= N; k++) s += (k === 0 || k === N ? 1 : k % 2 ? 4 : 2) * Math.pow(al + k * h, n);
                return { alpha: al, beta: be, n, _I: s * h / 3 };
              }, (c) => c._I, 120, 1e-6),
            ],
          },
          ecrit: R`(b) On a $\int_\alpha^\beta x^n \, dx = \frac{\beta^{n+1} - \alpha^{n+1}}{n+1}$.`,
          indice: R`Une primitive de $x^n$ est $\frac{x^{n+1}}{n+1}$ (TFC).`,
        },
        {
          q: R`Conclure pour (b).`,
          options: [
            { v: 'ok', t: R`La série converge uniformément sur $[\alpha, \beta]$ et ses termes sont intégrables : on intègre terme à terme (section 4.1).`, fb: R`D'où la formule. En particulier, $\int_0^x f(t) \, dt = \sum \frac{a_n}{n+1} x^{n+1}$.` },
            { v: 'non', t: R`On peut toujours échanger une somme infinie et une intégrale.`, fb: R`Pas sans hypothèse : sans convergence uniforme, l'échange peut échouer. Ici, c'est la convergence uniforme sur $[\alpha, \beta]$ qui le permet.` },
          ],
          ecrit: R`La série converge uniformément sur $[\alpha, \beta]$ et ses termes sont intégrables : on intègre terme à terme (section 4.1). $\square$`,
        },
      ],
    },

    {
      id: 'serie-derivee', section: '4.2', source: 'Notes', numero: 'Lemme 4.13', titre: R`Série dérivée, cas $R > R'$`,
      enonce: R`Les séries de puissances $\sum_{n \geq 0} a_n x^n$ et $\sum_{n \geq 1} n a_n x^{n-1}$ ont le même rayon de convergence. (Notons-les $R$ et $R'$ ; on traite ici le cas $R > R'$.)`,
      cadre: {
        hyp: [R`$R$ est le rayon de convergence de $\sum_{n \geq 0} a_n x^n$`, R`$R'$ est le rayon de convergence de $\sum_{n \geq 1} n a_n x^{n-1}$`],
        pieges: [
          { t: R`$R > R'$`, fb: R`$R > R'$ n'est pas une hypothèse de l'énoncé : c'est le cas que la preuve supposera pour arriver à une contradiction.` },
          { t: R`$R = R'$`, fb: R`L'égalité $R = R'$ est ce qu'il faut démontrer.` },
          { t: R`la limite $\lim |a_n|^{1/n}$ existe`, fb: R`Le lemme vaut pour toute série : rien n'est supposé sur les coefficients.` },
        ],
        but: R`Les deux séries ont le même rayon de convergence : $R = R'$.`,
        autres: [
          { t: R`Les deux séries ont la même somme sur $(-R, R)$.`, fb: R`Non : pour $\sum x^n$, la série dérivée $\sum n x^{n-1}$ a pour somme $\frac{1}{(1-x)^2}$, et non $\frac{1}{1-x}$. L'énoncé compare les rayons.` },
          { t: R`$R > R'$.`, fb: R`C'est le cas qu'on va réfuter, en raisonnant par l'absurde.` },
          { t: R`La série dérivée converge uniformément sur $(-R, R)$.`, fb: R`L'énoncé compare deux rayons ; il ne parle pas de convergence uniforme.` },
        ],
      },
      etapes: [
        {
          q: R`Quelle stratégie ?`,
          options: [
            { v: 'ok', t: R`Par contradiction : supposons $R \neq R'$ et traitons le cas $R > R'$.`, fb: R`Le cas $R < R'$ est l'exercice T2.` },
            { v: 'non', t: R`Calculer $R$ et $R'$ par la formule de la racine.`, fb: R`Ces limites peuvent ne pas exister. (L'exercice D3 donne une autre preuve, avec la limite supérieure.)` },
            { v: 'non', t: R`Montrer que $|n a_n x^{n-1}| \leq |a_n x^n|$ pour tout $n$.`, fb: R`C'est faux en général : avec $a_n = 1$, $x = \frac12$ et $n = 3$, on a $\frac34 > \frac18$. Le facteur $n$ est gênant.` },
          ],
          ecrit: R`Notons $R$ et $R'$ les rayons de convergence. Procédons par contradiction : supposons $R \neq R'$, et traitons le cas $R > R'$.`,
        },
        {
          q: R`Quels nombres choisir ?`,
          options: [
            { v: 'ok', t: R`$x$ et $r$ tels que $R' < |x| < r < R$, puis $t := |x|/r$, de sorte que $0 < t < 1$.`, fb: R`Le nombre $r$ donne une marge géométrique qui va compenser le facteur $n$.` },
            { v: 'non', t: R`Seulement $x$ tel que $R' < |x| < R$.`, fb: R`En $x$, la série $\sum |a_n| |x|^n$ converge, mais sans marge : rien ne compense le facteur $n$ des termes de la série dérivée. Il faut un nombre $r$ entre $|x|$ et $R$.` },
            { v: 'non', t: R`$x$ et $r$ tels que $|x| < R' < r < R$.`, fb: R`Avec $|x| < R'$, la série dérivée converge en $x$ : aucune contradiction possible.` },
          ],
          ecrit: R`Choisissons $x$ et $r$ tels que $R' < |x| < r < R$, et posons $t := |x|/r$, de sorte que $0 < t < 1$.`,
          indice: R`Il faut un point où la série dérivée diverge, et une marge en dessous de $R$.`,
        },
        {
          q: R`Pourquoi la suite $(n t^n)$ est-elle bornée ?`,
          options: [
            { v: 'ok', t: R`La série $\sum n t^n$ converge (test du quotient : $\frac{(n+1) t^{n+1}}{n t^n} \ra t < 1$), donc $n t^n \ra 0$ : il existe $C > 0$ tel que $n t^n \leq C$ pour tout $n \geq 1$.`, fb: R`La décroissance géométrique de $t^n$ l'emporte sur la croissance de $n$.` },
            { v: 'non', t: R`Parce que $t^n \ra 0$.`, fb: R`$t^n \ra 0$ seul ne suffit pas : il faut contrôler le produit $n \, t^n$. (Il tend bien vers $0$, mais c'est ce qu'il faut justifier.)` },
            { v: 'non', t: R`Parce que $n t^n \leq t^n$ pour tout $n$.`, fb: R`C'est faux dès que $n \geq 2$.` },
          ],
          ecrit: R`La série $\sum n t^n$ converge (test du quotient), donc $n t^n \ra 0$ : il existe $C > 0$ tel que $n t^n \leq C$ pour tout $n \geq 1$.`,
        },
        {
          q: R`Écrivez $|n a_n x^{n-1}|$ à l'aide de $|x|$, de $T := n t^n$ et de $A := |a_n| \, r^n$ (tapez <code>T</code> et <code>A</code>).`,
          saisie: {
            invite: R`$|n a_n x^{n-1}| =$`, vars: { x: ['x'], T: ['T'], A: ['A'] }, noms: { T: 'n t^n', A: '|a_n| \\, r^n' },
            interdites: { n: R`Écrivez le résultat à l'aide de x, T et A seulement (T contient déjà n).`, t: R`Utilisez T pour n t^n.`, r: R`Utilisez A pour |a_n| r^n.` },
            solution: 'T A/|x|', faux: ['T A', 'T A/x', 'T A |x|'],
            tests: [
              T.egal(R`$|n a_n x^{n-1}| =$ votre expression`, (Al) => { const r = Al.u(0.5, 3), x = Al.nz(0.05, 0.99) * r, n = Al.i(1, 30), a = Al.nz(0.1, 3); const t = Math.abs(x) / r; return { x, T: n * Math.pow(t, n), A: Math.abs(a) * Math.pow(r, n), _v: Math.abs(n * a * Math.pow(x, n - 1)) }; }, (c) => c._v, 200, 1e-8),
            ],
          },
          ecrit: R`Alors, pour tout $n \geq 1$, $|n a_n x^{n-1}| = \frac{1}{|x|} \cdot n t^n \cdot |a_n| \, r^n \leq \frac{C}{|x|} \, |a_n| \, r^n$.`,
          indice: R`$x^{n-1} = \frac{x^n}{x}$ et $|x|^n = t^n r^n$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Comme $r < R$, $\sum |a_n| r^n$ converge (condition (i)). Par comparaison, $\sum n a_n x^{n-1}$ converge absolument en $x$. Mais $|x| > R'$ : par (ii), elle diverge en $x$. Contradiction.`, fb: R`Le cas $R > R'$ est impossible.` },
            { v: 'non', t: R`Par comparaison, $\sum a_n x^n$ converge en $x$ : contradiction.`, fb: R`Ce n'est pas une contradiction : $|x| < R$, donc la série de départ converge bien en $x$. C'est la série dérivée qui ne doit pas converger.` },
            { v: 'non', t: R`Comme $n t^n \leq C$, la série dérivée converge en $x$ par le test de la racine.`, fb: R`Le test de la racine demande une limite qu'on ne connaît pas ; c'est la comparaison avec $\sum |a_n| r^n$ qui conclut.` },
          ],
          ecrit: R`Comme $r < R$, la série $\sum |a_n| \, r^n$ converge, par la condition (i). Par le test de comparaison, la série $\sum n a_n x^{n-1}$ converge absolument en $x$. Mais $|x| > R'$ : par la condition (ii), elle diverge en $x$. C'est une contradiction. $\square$`,
        },
      ],
    },

    {
      id: 'serie-derivee-t2', section: '4.2', source: 'Exercice T2', numero: 'Lemme 4.13', titre: R`Série dérivée, cas $R < R'$`,
      enonce: R`Soient $R$ et $R'$ les rayons de convergence de $\sum_{n \geq 0} a_n x^n$ et de $\sum_{n \geq 1} n a_n x^{n-1}$. Compléter la démonstration du lemme sur la série dérivée : montrer que le cas $R < R'$ mène à une contradiction.`,
      cadre: {
        hyp: [R`$R$ et $R'$ sont les rayons de convergence de $\sum_{n \geq 0} a_n x^n$ et de $\sum_{n \geq 1} n a_n x^{n-1}$`, R`on est dans le cas $R < R'$`],
        pieges: [
          { t: R`$R > R'$`, fb: R`Le cas $R > R'$ est traité dans les notes ; l'exercice porte sur le cas $R < R'$.` },
          { t: R`$R = R'$`, fb: R`$R = R'$ est la conclusion du lemme, que l'exercice sert à compléter : on ne peut pas la supposer.` },
          { t: R`$R' = +\infty$`, fb: R`Rien ne dit que $R' = +\infty$ : on sait seulement que $R'$ est plus grand que $R$.` },
        ],
        but: R`Une contradiction : le cas $R < R'$ est impossible.`,
        autres: [
          { t: R`$R < R'$.`, fb: R`C'est l'hypothèse du cas à traiter.` },
          { t: R`Le cas $R > R'$ est impossible.`, fb: R`C'est le cas traité dans les notes ; l'exercice porte sur l'autre.` },
          { t: R`La série $\sum a_n x^n$ converge pour tout $x \in \bR$.`, fb: R`Rien ne l'indique. On cherche une contradiction à partir de $R < R'$.` },
        ],
      },
      etapes: [
        {
          q: R`Où chercher la contradiction ?`,
          options: [
            { v: 'ok', t: R`En un nombre $x$ tel que $R < |x| < R'$.`, fb: R`En $x$, la série dérivée converge, mais la série de départ diverge.` },
            { v: 'non', t: R`En un nombre $x$ tel que $|x| < R < R'$.`, fb: R`En un tel $x$, les deux séries convergent : pas de contradiction.` },
            { v: 'detour', t: R`Intercaler un nombre $r$ comme dans le cas $R > R'$.`, fb: R`Possible, mais pas nécessaire : ici, les termes de la série dérivée dominent déjà ceux de la série de départ.` },
          ],
          ecrit: R`Supposons que $R < R'$ et choisissons $x$ tel que $R < |x| < R'$.`,
          indice: R`Il faut un point où les deux séries se comportent différemment.`,
        },
        {
          q: R`Que sait-on en $x$ ?`,
          options: [
            { v: 'ok', t: R`Comme $|x| < R'$, la série dérivée converge absolument en $x$ (condition (i) pour $R'$) : $\sum |n a_n x^{n-1}|$ converge.`, fb: R`C'est la série qu'on va utiliser comme série de comparaison.` },
            { v: 'non', t: R`Comme $|x| < R'$, la série $\sum a_n x^n$ converge en $x$.`, fb: R`$R'$ est le rayon de la série dérivée, pas celui de la série de départ.` },
          ],
          ecrit: R`Comme $|x| < R'$, la série dérivée converge absolument en $x$, par la condition (i) : la série $\sum |n a_n x^{n-1}|$ converge.`,
        },
        {
          q: R`Majorez $|a_n x^n|$ à l'aide de $D := |n a_n x^{n-1}|$ (tapez <code>D</code>). Le majorant doit valoir pour tout $n \geq 1$, avec un facteur qui ne grandit pas avec $n$.`,
          saisie: {
            invite: R`$|a_n x^n| \leq$`, vars: { x: ['x'], D: ['D'], n: ['n'] }, noms: { D: '|n a_n x^{n-1}|' },
            solution: '|x| D', faux: ['D', '|x| n D', '|x|^n D'],
            tests: [
              T.vrai(R`$|a_n x^n| \leq$ votre majorant, pour tout $n \geq 1$`, (A) => { const x = A.nz(0.2, 5), n = A.i(1, 40), a = A.nz(0.1, 3); return { x, n, D: Math.abs(n * a * Math.pow(x, n - 1)), gauche: Math.abs(a * Math.pow(x, n)) }; },
                (v, c) => (Number.isFinite(v) && v >= c.gauche * (1 - 1e-9) - 1e-12) || R`votre majorant est plus petit que $|a_n x^n|$.`, 400),
              T.fn(R`Le facteur devant $D$ ne grandit pas avec $n$`, (A) => ({ x: A.nz(0.3, 4) }),
                (f, c) => { const k1 = f({ x: c.x, D: 1, n: 1 }); let mx = 0; for (let n = 1; n <= 3000; n += 7) mx = Math.max(mx, f({ x: c.x, D: 1, n })); return mx <= 10 * Math.abs(k1) + 10 * Math.abs(c.x) + 1e-9 || R`votre facteur grandit avec $n$ : la série des majorants pourrait diverger.`; }, 8),
            ],
          },
          ecrit: R`Or, pour tout $n \geq 1$, $|a_n x^n| = \frac{|x|}{n} \, |n a_n x^{n-1}| \leq |x| \, |n a_n x^{n-1}|$.`,
          indice: R`$a_n x^n = \frac{x}{n} \cdot n a_n x^{n-1}$, et $\frac1n \leq 1$.`,
        },
        {
          q: R`Comment conclure ?`,
          options: [
            { v: 'ok', t: R`Par comparaison, $\sum a_n x^n$ converge (absolument) en $x$. Or $|x| > R$ : par (ii) pour $R$, elle diverge en $x$. Contradiction, donc $R = R'$.`, fb: R`Avec le cas $R > R'$ traité dans les notes, le lemme est démontré.` },
            { v: 'non', t: R`Par comparaison, la série dérivée converge en $x$.`, fb: R`On le savait déjà. C'est la convergence de la série de départ qui donne la contradiction.` },
          ],
          ecrit: R`Par le test de comparaison, la série $\sum a_n x^n$ converge (absolument) en $x$. Or $|x| > R$ : par la condition (ii), elle diverge en $x$. C'est une contradiction : $R = R'$. $\square$`,
        },
      ],
    },

    {
      id: 'derivation', section: '4.2', source: 'Notes', numero: 'Théorème 4.14', titre: R`Dérivation terme à terme`,
      enonce: R`Soient $\sum a_n x^n$ une série de puissances de rayon de convergence $R > 0$ et $f(x) := \sum a_n x^n$ pour $|x| < R$. Alors $f$ est dérivable sur $(-R, R)$ et $f'(x) = \sum_{n \geq 1} n a_n x^{n-1}$ pour $|x| < R$.`,
      cadre: {
        hyp: [R`le rayon de convergence $R$ de $\sum a_n x^n$ est $> 0$`, R`$f(x) := \sum a_n x^n$ pour $|x| < R$`],
        pieges: [
          { t: R`la série $\sum n a_n x^{n-1}$ converge uniformément sur $(-R, R)$`, fb: R`Cette convergence uniforme n'est pas supposée, et elle est souvent fausse sur $(-R, R)$ tout entier. On l'obtiendra sur des intervalles fermés et bornés, grâce à des résultats du cours.` },
          { t: R`$f$ est dérivable sur $(-R, R)$`, fb: R`La dérivabilité de $f$ est la conclusion.` },
          { t: R`la série converge en $x = R$`, fb: R`Rien n'est supposé aux extrémités de l'intervalle.` },
        ],
        but: R`$f$ est dérivable sur $(-R, R)$ et $f'(x) = \sum_{n \geq 1} n a_n x^{n-1}$ pour $|x| < R$.`,
        autres: [
          { t: R`$f$ est continue sur $(-R, R)$.`, fb: R`C'est vrai (théorème précédent), mais plus faible : l'énoncé affirme la dérivabilité, avec la formule de $f'$.` },
          { t: R`$f'(x) = \sum_{n \geq 0} a_n x^{n+1}$ pour $|x| < R$.`, fb: R`Ce n'est pas la dérivée terme à terme : la dérivée de $a_n x^n$ est $n a_n x^{n-1}$.` },
          { t: R`La série $\sum n a_n x^{n-1}$ a pour rayon de convergence $R$.`, fb: R`C'est le lemme sur la série dérivée, un outil de la preuve, pas la conclusion.` },
        ],
      },
      etapes: [
        {
          q: R`Quel théorème de la section 4.1 va-t-on appliquer, et que demande-t-il ?`,
          options: [
            { v: 'ok', t: R`Le théorème de dérivation terme à terme : sur un intervalle borné $J$, la convergence de $\sum f_n$ en un point de $J$, et la convergence uniforme de $\sum f_n'$ sur $J$.`, fb: R`Il reste à vérifier ces deux hypothèses sur un intervalle bien choisi.` },
            { v: 'non', t: R`Il suffit que $\sum f_n$ converge uniformément.`, fb: R`Pas pour dériver : la série $\sum \frac{\sin (nx)}{n^2}$ converge uniformément sur $\bR$ (test $M$), mais sa série dérivée $\sum \frac{\cos (nx)}{n}$ diverge en $x = 0$.` },
          ],
          ecrit: R`Posons $f_n(x) := a_n x^n$. On applique le théorème de dérivation terme à terme de la section 4.1.`,
        },
        {
          q: R`Remettez la démonstration dans l'ordre. Touchez les lignes pour les ajouter ; certaines sont des pièges.`,
          ordre: {
            lignes: [
              { id: 'J', t: R`Soit $J := [-r, r]$, où $0 < r < R$.`, req: [] },
              { id: 'pt', t: R`La série $\sum f_n(0)$ converge.`, req: [] },
              { id: 'lem', t: R`Par le lemme, $\sum f_n' = \sum n a_n x^{n-1}$ a pour rayon de convergence $R$.`, req: [] },
              { id: 'unif', t: R`Par le théorème de convergence uniforme, $\sum f_n'$ converge uniformément sur $J$.`, req: ['J', 'lem'] },
              { id: 'der', t: R`Par le théorème de la section 4.1, $f$ est dérivable sur $J$ et $f' = \sum f_n'$ sur $J$.`, req: ['pt', 'unif'] },
              { id: 'fin', t: R`Comme $r < R$ est arbitraire, la formule vaut sur $(-R, R)$.`, req: ['der'] },
            ],
            pieges: [
              { id: 'p1', t: R`Soit $J := (-R, R)$.`, fb: R`La convergence uniforme n'est garantie que sur les intervalles fermés bornés contenus dans $(-R, R)$ (la série géométrique ne converge pas uniformément sur $(-1, 1)$).` },
              { id: 'p2', t: R`Par le test $M$ avec $M_n := |n a_n| R^{n-1}$, $\sum f_n'$ converge uniformément sur $(-R, R)$.`, fb: R`La série $\sum |n a_n| R^{n-1}$ peut diverger : avec $a_n = 1$ et $R = 1$, c'est $\sum n$.` },
              { id: 'p3', t: R`On suppose, en hypothèse, que $\sum f_n'$ converge uniformément sur $(-R, R)$.`, fb: R`Aucune hypothèse sur la série dérivée n'est permise : le théorème n'en a pas. C'est le lemme qui fournit son rayon de convergence.` },
            ],
          },
          ecrit: null,
          indice: R`Il faut d'abord l'intervalle et le rayon de la série dérivée, puis la convergence uniforme, puis le théorème de la section 4.1.`,
        },
      ],
      fin: R`$\square$`,
    },

    {
      id: 'ordres-superieurs', section: '4.2', source: 'Notes', numero: 'Corollaire 4.15', titre: R`Dérivées d'ordre supérieur`,
      enonce: R`Soit $f(x) := \sum a_n x^n$ pour $|x| < R$, où $R > 0$ est le rayon de convergence. Alors $f$ possède des dérivées de tous les ordres sur $(-R, R)$, $f^{(k)}(x) = \sum_{n \geq k} \frac{n!}{(n-k)!} a_n x^{n-k}$, et en particulier $f^{(k)}(0) = k! \, a_k$.`,
      cadre: {
        hyp: [R`le rayon de convergence $R$ de $\sum a_n x^n$ est $> 0$`, R`$f(x) := \sum a_n x^n$ pour $|x| < R$`],
        pieges: [
          { t: R`$f$ possède des dérivées de tous les ordres`, fb: R`L'existence des dérivées de tous les ordres fait partie de la conclusion.` },
          { t: R`$a_n = \frac{f^{(n)}(0)}{n!}$ pour tout $n$`, fb: R`La formule $a_n = \frac{f^{(n)}(0)}{n!}$ est la dernière partie de la conclusion.` },
          { t: R`$f$ est une fonction paire`, fb: R`Rien n'est supposé sur la parité de $f$.` },
        ],
        but: R`$f$ possède des dérivées de tous les ordres sur $(-R, R)$, $f^{(k)}(x) = \sum_{n \geq k} \frac{n!}{(n-k)!} a_n x^{n-k}$, et $f^{(k)}(0) = k! \, a_k$.`,
        autres: [
          { t: R`$f$ est dérivable sur $(-R, R)$ et $f'(x) = \sum n a_n x^{n-1}$.`, fb: R`C'est le cas $k = 1$, déjà démontré (dérivation terme à terme). L'énoncé porte sur toutes les dérivées.` },
          { t: R`$f^{(k)}(0) = a_k$ pour tout $k$.`, fb: R`Il manque le facteur $k!$ : pour $f(x) = x^2$, on a $a_2 = 1$, mais $f''(0) = 2$.` },
          { t: R`$f$ est continue sur $(-R, R)$.`, fb: R`C'est plus faible : l'énoncé porte sur les dérivées de tous les ordres.` },
        ],
      },
      etapes: [
        {
          q: R`Quelle méthode ?`,
          options: [
            { v: 'ok', t: R`Par récurrence sur $k$.`, fb: R`La formule est vraie pour $k = 0$ ; on la suppose vraie pour $k$.` },
            { v: 'detour', t: R`Dériver $k$ fois chaque terme et conclure directement.`, fb: R`C'est l'idée, mais chaque dérivation terme à terme doit être justifiée : la récurrence le fait proprement, une dérivée à la fois.` },
          ],
          ecrit: R`Par récurrence sur $k$. La formule est vraie pour $k = 0$.`,
        },
        {
          q: R`Hérédité : pourquoi peut-on dériver terme à terme la série de $f^{(k)}$ ?`,
          options: [
            { v: 'ok', t: R`Elle a aussi pour rayon de convergence $R$ (lemme sur la série dérivée) : le théorème de dérivation terme à terme s'applique.`, fb: R`Chaque dérivation conserve le rayon $R$.` },
            { v: 'non', t: R`Parce qu'elle converge uniformément sur $(-R, R)$.`, fb: R`Ce n'est pas garanti sur $(-R, R)$ tout entier, et le théorème n'en a pas besoin.` },
          ],
          ecrit: R`Si la formule est vraie pour $k$, la série de $f^{(k)}$ a aussi pour rayon de convergence $R$ (lemme sur la série dérivée) : par le théorème, on la dérive terme à terme.`,
        },
        {
          q: R`Pour $n > k$, dérivez le terme $\frac{n!}{(n-k)!} \, a_n x^{n-k}$. Tapez <code>a</code> pour $a_n$.`,
          saisie: {
            invite: R`$\Big( \dfrac{n!}{(n-k)!} \, a_n x^{n-k} \Big)' =$`, vars: { n: ['n'], k: ['k'], a: ['a', 'a_n'], x: ['x'] }, noms: { a: 'a_n' },
            solution: 'n!/(n-k-1)! a x^(n-k-1)', faux: ['n!/(n-k)! a x^(n-k-1)', 'n!/(n-k-1)! a x^(n-k)'],
            tests: [
              T.egal(R`Comparaison avec la dérivée exacte`, (A) => { const k = A.i(0, 5), n = k + A.i(1, 8), a = A.nz(0.5, 3), x = A.nz(0.3, 1.5); return { n, k, a, x, _d: fact(n) / fact(n - k) * (n - k) * a * Math.pow(x, n - k - 1) }; }, (c) => c._d, 200, 1e-9),
            ],
          },
          ecrit: R`Pour $n > k$, $\big( \frac{n!}{(n-k)!} \, a_n x^{n-k} \big)' = \frac{n!}{(n-k)!} \, (n-k) \, a_n x^{n-k-1} = \frac{n!}{(n-k-1)!} \, a_n x^{n-k-1}$.`,
          indice: R`La dérivée de $x^{n-k}$ est $(n-k) \, x^{n-k-1}$, et $\frac{n-k}{(n-k)!} = \frac{1}{(n-k-1)!}$.`,
        },
        {
          q: R`En $x = 0$, que reste-t-il de $f^{(k)}(0) = \sum_{n \geq k} \frac{n!}{(n-k)!} a_n \, 0^{n-k}$ ?`,
          options: [
            { v: 'ok', t: R`Seul le terme $n = k$, qui vaut $\frac{k!}{0!} \, a_k = k! \, a_k$.`, fb: R`Pour $n > k$, le facteur $0^{n-k}$ est nul.` },
            { v: 'non', t: R`Tous les termes sont nuls : $f^{(k)}(0) = 0$.`, fb: R`Le terme $n = k$ contient $x^0 = 1$ : il ne s'annule pas.` },
            { v: 'non', t: R`$f^{(k)}(0) = a_k$.`, fb: R`Il reste le facteur $\frac{k!}{0!} = k!$.` },
          ],
          ecrit: R`En $x = 0$, seul le terme d'indice $n = k$ est non nul : il vaut $\frac{k!}{0!} \, a_k = k! \, a_k$. $\square$`,
        },
      ],
    },

    {
      id: 'unicite', section: '4.2', source: 'Notes', numero: 'Théorème 4.16', titre: R`Unicité`,
      enonce: R`Si deux séries de puissances $\sum a_n x^n$ et $\sum b_n x^n$ convergent sur un même intervalle $(-r, r)$, $r > 0$, vers la même fonction $f$, alors $a_n = b_n$ pour tout $n \geq 0$.`,
      cadre: {
        hyp: [R`$r > 0$, et $\sum a_n x^n$ et $\sum b_n x^n$ convergent vers $f(x)$ pour tout $x \in (-r, r)$`],
        pieges: [
          { t: R`$a_n = b_n$ pour tout $n$`, fb: R`L'égalité des coefficients est la conclusion.` },
          { t: R`les deux séries ont pour rayon de convergence $r$`, fb: R`On sait seulement que les deux séries convergent sur $(-r, r)$ : leurs rayons valent au moins $r$, peut-être plus.` },
          { t: R`$f$ est un polynôme`, fb: R`Rien n'est supposé sur $f$, sinon qu'elle est la somme des deux séries.` },
        ],
        but: R`$a_n = b_n$ pour tout $n \geq 0$.`,
        autres: [
          { t: R`$a_0 = b_0$.`, fb: R`C'est seulement le premier coefficient (on l'obtient en $x = 0$). L'énoncé affirme l'égalité de tous les coefficients.` },
          { t: R`Les deux séries ont la même somme sur $(-r, r)$.`, fb: R`C'est l'hypothèse.` },
          { t: R`Les deux séries ont le même rayon de convergence.`, fb: R`C'est une conséquence de la conclusion, mais plus faible : l'énoncé affirme que les coefficients sont égaux.` },
        ],
      },
      etapes: [
        {
          q: R`Que sait-on des rayons de convergence des deux séries ?`,
          options: [
            { v: 'ok', t: R`Elles convergent pour tout $|x| < r$ : par (ii), leurs rayons sont au moins égaux à $r$.`, fb: R`Si un rayon était plus petit que $r$, la série divergerait en des points de $(-r, r)$.` },
            { v: 'non', t: R`Leurs rayons sont égaux à $r$.`, fb: R`Ils sont au moins égaux à $r$, et peuvent être plus grands : $\sum \frac{x^n}{n!}$ converge sur $(-1, 1)$ et son rayon est $+\infty$.` },
          ],
          ecrit: R`Les deux séries convergent pour tout $|x| < r$ : par (ii), leurs rayons de convergence sont au moins égaux à $r$.`,
        },
        {
          q: R`Comment identifier les coefficients ?`,
          options: [
            { v: 'ok', t: R`Par le corollaire sur les dérivées d'ordre supérieur, appliqué aux deux séries : $n! \, a_n = f^{(n)}(0) = n! \, b_n$.`, fb: R`Les deux séries ont la même somme $f$, donc les mêmes dérivées en $0$.` },
            { v: 'detour', t: R`Poser $x = 0$.`, fb: R`Juste, mais cela ne donne que $a_0 = b_0$. Pour les autres coefficients, il faut les dérivées de $f$ en $0$.` },
            { v: 'non', t: R`$\sum (a_n - b_n) x^n = 0$, donc chaque terme $(a_n - b_n) x^n$ est nul.`, fb: R`Une somme nulle n'a pas forcément des termes nuls ($1 - 1 = 0$). Il faut un argument : les dérivées en $0$.` },
          ],
          ecrit: R`Par le corollaire sur les dérivées d'ordre supérieur, appliqué aux deux séries, $n! \, a_n = f^{(n)}(0) = n! \, b_n$ pour tout $n \geq 0$. $\square$`,
        },
      ],
    },

    // =================================================================== 4.3
    {
      id: 'convergence-taylor', section: '4.3', source: 'Notes', numero: 'Théorème 4.18', titre: R`Convergence de la série de Taylor`,
      enonce: R`Soient $0 < R \leq +\infty$, $I := (c - R, c + R)$ et $f : I \ra \bR$ possédant des dérivées de tous les ordres. Alors $f(x) = \sum \frac{f^{(n)}(c)}{n!} (x - c)^n$ pour tout $x \in I$ si et seulement si $R_n(x) \ra 0$ pour tout $x \in I$.`,
      cadre: {
        hyp: [R`$0 < R \leq +\infty$ et $I := (c - R, c + R)$`, R`$f : I \ra \bR$ possède des dérivées de tous les ordres`],
        noteHyp: R`On ne sépare pas ici les sens ($\Ra$) et ($\Leftarrow$) : pour chaque $x \in I$, on a $f(x) - P_n(x) = R_n(x)$, de sorte que $P_n(x) \ra f(x)$ si et seulement si $R_n(x) \ra 0$. Les deux sens viennent d'un coup, et aucun des deux côtés n'est supposé.`,
        pieges: [
          { t: R`$R_n(x) \ra 0$ pour tout $x \in I$`, fb: R`C'est l'un des deux côtés de l'équivalence. Ici, la démonstration procède par équivalences et établit les deux sens d'un coup : on ne suppose ni l'un ni l'autre côté.` },
          { t: R`$f$ est la somme d'une série de puissances sur $I$`, fb: R`C'est justement ce que le théorème caractérise : ce n'est pas supposé.` },
          { t: R`il existe $B$ tel que $|f^{(n)}(x)| \leq B$ pour tous $n$ et $x$`, fb: R`Des dérivées bornées par une même constante, c'est l'hypothèse de l'exercice T2, pas de ce théorème.` },
        ],
        but: R`$f(x) = \sum \frac{f^{(n)}(c)}{n!} (x - c)^n$ pour tout $x \in I$ si et seulement si $R_n(x) \ra 0$ pour tout $x \in I$.`,
        autres: [
          { t: R`$R_n(x) \ra 0$ pour tout $x \in I$.`, fb: R`C'est un seul côté : l'énoncé est une équivalence.` },
          { t: R`La série de Taylor de $f$ converge en tout point de $I$.`, fb: R`Ce n'est pas l'énoncé, et la série de Taylor peut converger vers autre chose que $f(x)$ : pour $f(x) = e^{-1/x^2}$ et $f(0) = 0$, en $c = 0$, elle est nulle.` },
          { t: R`$f$ possède des dérivées de tous les ordres sur $I$.`, fb: R`C'est une hypothèse.` },
        ],
      },
      etapes: [
        {
          q: R`Remettez la démonstration dans l'ordre. Certaines lignes sont des pièges.`,
          ordre: {
            lignes: [
              { id: 'x', t: R`Soit $x \in I$.`, req: [] },
              { id: 'sp', t: R`Le nombre $P_n(x)$ est la $n$-ième somme partielle de la série de Taylor en $x$.`, req: ['x'] },
              { id: 'reste', t: R`On a $f(x) - P_n(x) = R_n(x)$.`, req: ['x'] },
              { id: 'eq', t: R`Ainsi, $P_n(x) \ra f(x)$ si et seulement si $R_n(x) \ra 0$.`, req: ['sp', 'reste'] },
            ],
            pieges: [
              { id: 'p1', t: R`La série de Taylor converge toujours vers $f(x)$.`, fb: R`Faux : voir la mise en garde $e^{-1/x^2}$ (exercice D1), dont la série de Taylor en $0$ est nulle.` },
              { id: 'p2', t: R`On a $R_n(x) = \frac{f^{(n+1)}(c)}{(n+1)!} (x - c)^{n+1}$.`, fb: R`C'est le terme suivant de la série, pas le reste : la forme de Lagrange fait intervenir un $\xi$ inconnu, pas $c$.` },
            ],
          },
          ecrit: null,
          indice: R`Une série converge vers $S$ quand ses sommes partielles tendent vers $S$.`,
        },
      ],
      fin: R`$\square$`,
    },

    {
      id: 'sinus', section: '4.3', source: 'Exemple', apres: 'Théorème 4.18', titre: R`Le sinus`,
      enonce: R`Pour tout $x \in \bR$, $\sin x = \sum_{n \geq 0} \frac{(-1)^n}{(2n+1)!} \, x^{2n+1}$.`,
      cadre: {
        hyp: [], aucune: R`Aucune : l'énoncé vaut pour tout $x \in \bR$.`,
        pieges: [
          { t: R`$|x| < 1$`, fb: R`L'énoncé vaut pour tout $x \in \bR$, sans restriction.` },
          { t: R`$\sin' = \cos$ et $\cos' = -\sin$`, fb: R`Les dérivées du sinus et du cosinus sont des propriétés connues (section 1.7), dont on se servira dans la preuve ; ce ne sont pas des hypothèses de l'énoncé.` },
          { t: R`la série $\sum \frac{(-1)^n}{(2n+1)!} \, x^{2n+1}$ converge vers $\sin x$`, fb: R`Que la série converge vers $\sin x$, c'est ce qu'il faut démontrer.` },
        ],
        but: R`Pour tout $x \in \bR$, $\sin x = \sum_{n \geq 0} \frac{(-1)^n}{(2n+1)!} \, x^{2n+1}$.`,
        autres: [
          { t: R`Pour tout $x \in \bR$, la série $\sum \frac{(-1)^n}{(2n+1)!} \, x^{2n+1}$ converge.`, fb: R`C'est plus faible : il faut aussi que sa somme soit $\sin x$.` },
          { t: R`Pour tout $x \in \bR$, $\sin x = \sum_{n \geq 0} \frac{(-1)^n}{(2n)!} \, x^{2n}$.`, fb: R`C'est la série du cosinus, pas celle du sinus.` },
          { t: R`Pour $|x| < 1$, $\sin x = \sum_{n \geq 0} \frac{(-1)^n}{(2n+1)!} \, x^{2n+1}$.`, fb: R`C'est plus faible : l'énoncé vaut pour tout $x \in \bR$.` },
        ],
      },
      etapes: [
        {
          q: R`Que valent les dérivées de $f := \sin$ ?`,
          options: [
            { v: 'ok', t: R`$f^{(2n)} = (-1)^n \sin$ et $f^{(2n+1)} = (-1)^n \cos$.`, fb: R`Elles reviennent tous les quatre ordres.` },
            { v: 'non', t: R`$f^{(2n)} = \sin$ et $f^{(2n+1)} = \cos$.`, fb: R`Il manque les signes : $f'' = -\sin$.` },
            { v: 'non', t: R`$f^{(n)} = (-1)^n \sin$.`, fb: R`Les dérivées impaires sont des cosinus : $f' = \cos$.` },
          ],
          ecrit: R`Comme $\sin' = \cos$ et $\cos' = -\sin$, on a $f^{(2n)}(x) = (-1)^n \sin x$ et $f^{(2n+1)}(x) = (-1)^n \cos x$.`,
        },
        {
          q: R`Calculez le coefficient $a_{2n+1} = \frac{f^{(2n+1)}(0)}{(2n+1)!}$ en fonction de $n$.`,
          saisie: {
            invite: R`$a_{2n+1} =$`, vars: { n: ['n'] },
            solution: '(-1)^n/(2n+1)!', faux: ['1/(2n+1)!', '(-1)^n/(2n)!'],
            tests: [T.egal(R`Comparaison pour $n = 0, 1, \ldots, 10$`, (A, i) => ({ n: i % 11, _v: (i % 11 % 2 ? -1 : 1) / fact(2 * (i % 11) + 1) }), (c) => c._v, 11, 1e-12)],
          },
          ecrit: R`En $0$ : $f^{(2n)}(0) = 0$ et $f^{(2n+1)}(0) = (-1)^n$, d'où $a_{2n} = 0$ et $a_{2n+1} = \frac{(-1)^n}{(2n+1)!}$.`,
          indice: R`$\cos 0 = 1$ et $\sin 0 = 0$.`,
        },
        {
          q: R`Soit $x \neq 0$. Majorez $|R_n(x)| = \frac{|f^{(n+1)}(\xi)|}{(n+1)!} \, |x|^{n+1}$ par une expression en $x$ et $n$ seulement (le nombre $\xi$ est inconnu).`,
          saisie: {
            invite: R`$|R_n(x)| \leq$`, vars: { x: ['x'], n: ['n'] },
            interdites: { xi: R`Le nombre ξ est inconnu : majorez |f^(n+1)(ξ)| par une constante.` },
            solution: '|x|^(n+1)/(n+1)!', faux: ['|x|^(n+1)', '|x|^n/n!', '1'],
            tests: [
              T.vrai(R`Valable quel que soit $\xi$ (pire cas : $|f^{(n+1)}(\xi)| = 1$)`, (A) => { const x = A.nz(0.1, 10), n = A.i(0, 30); return { x, n, gauche: Math.pow(Math.abs(x), n + 1) / fact(n + 1) }; },
                (v, c) => (Number.isFinite(v) && v >= c.gauche * (1 - 1e-9)) || R`votre majorant est plus petit que $\frac{|x|^{n+1}}{(n+1)!}$, qui peut être atteint.`, 400),
              T.vrai(R`Le vrai reste $|\sin x - P_n(x)|$ est sous votre majorant`, (A) => { const x = A.nz(0.1, 8), n = A.i(0, 25); return { x, n, gauche: Math.abs(Math.sin(x) - taylorSin(x, n)) }; },
                (v, c) => (Number.isFinite(v) && v >= c.gauche * (1 - 1e-9) - 1e-12) || R`le reste réel dépasse votre majorant.`, 300),
              T.fn(R`Votre majorant tend vers $0$ quand $n \ra \infty$`, (A) => ({ x: A.nz(0.5, 10) }),
                (f, c) => Math.abs(f({ x: c.x, n: 150 })) < 1e-9 || R`pour $n = 150$, votre majorant vaut encore $` + G.Atelier.texNombre(f({ x: c.x, n: 150 })) + '$.', 10),
            ],
          },
          ecrit: R`<i>Reste.</i> Comme $|\sin| \leq 1$ et $|\cos| \leq 1$, la forme de Lagrange donne $|R_n(x)| = \frac{|f^{(n+1)}(\xi)|}{(n+1)!} \, |x|^{n+1} \leq \frac{|x|^{n+1}}{(n+1)!}$.`,
          indice: R`Toutes les dérivées du sinus sont des $\pm \sin$ ou des $\pm \cos$.`,
        },
        {
          q: R`Pourquoi $\frac{|x|^{n+1}}{(n+1)!} \ra 0$ ?`,
          options: [
            { v: 'ok', t: R`Car $\frac{A^n}{n!} \ra 0$ pour tout $A \geq 0$ (exercice P4 de la section 2.4).`, fb: R`La factorielle l'emporte sur toute puissance.` },
            { v: 'non', t: R`Car $|x|^{n+1} \ra 0$.`, fb: R`C'est faux si $|x| \geq 1$ ; c'est la factorielle qui l'emporte.` },
            { v: 'non', t: R`Car le numérateur et le dénominateur tendent vers l'infini.`, fb: R`Une forme $\frac{\infty}{\infty}$ ne permet aucune conclusion.` },
          ],
          ecrit: R`Ce majorant tend vers $0$, car $\frac{A^n}{n!} \ra 0$ pour tout $A \geq 0$.`,
        },
        {
          q: R`Conclure.`,
          options: [
            { v: 'ok', t: R`Par le théorème sur la convergence de la série de Taylor, $\sin x = \sum \frac{(-1)^n}{(2n+1)!} x^{2n+1}$ pour tout $x \in \bR$.`, fb: R`Et le cosinus s'obtient en dérivant terme à terme (section 4.2).` },
            { v: 'non', t: R`La série converge (formule du quotient), donc sa somme est $\sin x$.`, fb: R`Une série de Taylor peut converger vers autre chose que $f$ (mise en garde $e^{-1/x^2}$) : c'est le reste qui décide.` },
          ],
          ecrit: R`<i>Conclusion.</i> Par le théorème, $\sin x = \sum_{n \geq 0} \frac{(-1)^n}{(2n+1)!} \, x^{2n+1}$ pour tout $x \in \bR$. $\square$`,
        },
      ],
    },

    {
      id: 'exponentielle', section: '4.3', source: 'Exemple', apres: 'Théorème 4.18', titre: R`L'exponentielle`,
      enonce: R`Pour tout $x \in \bR$, $e^x = \sum_{n \geq 0} \frac{x^n}{n!}$.`,
      cadre: {
        hyp: [], aucune: R`Aucune : l'énoncé vaut pour tout $x \in \bR$.`,
        pieges: [
          { t: R`$x > 0$`, fb: R`L'énoncé vaut pour tout $x \in \bR$, les négatifs compris.` },
          { t: R`$\exp' = \exp$ et $\exp(0) = 1$`, fb: R`Ce sont des propriétés connues de l'exponentielle (section 1.7), dont on se servira dans la preuve ; ce ne sont pas des hypothèses de l'énoncé.` },
          { t: R`$e^x = \sum \frac{x^n}{n!}$ pour tout $x \in \bR$`, fb: R`L'égalité $e^x = \sum \frac{x^n}{n!}$ est ce qu'il faut démontrer.` },
        ],
        but: R`Pour tout $x \in \bR$, $e^x = \sum_{n \geq 0} \frac{x^n}{n!}$.`,
        autres: [
          { t: R`Pour tout $x \in \bR$, la série $\sum \frac{x^n}{n!}$ converge.`, fb: R`C'est plus faible : il faut aussi que sa somme soit $e^x$.` },
          { t: R`Pour $|x| < 1$, $e^x = \sum_{n \geq 0} x^n$.`, fb: R`Non : $\sum x^n$ est la série géométrique, dont la somme est $\frac{1}{1-x}$.` },
          { t: R`Pour tout $x \in \bR$, $e^x > 0$.`, fb: R`C'est vrai, mais ce n'est pas l'énoncé, qui donne le développement de l'exponentielle en série.` },
        ],
      },
      etapes: [
        {
          q: R`Calculez le coefficient de Taylor $a_n = \frac{g^{(n)}(0)}{n!}$.`,
          saisie: {
            invite: R`$a_n =$`, vars: { n: ['n'] },
            solution: '1/n!', faux: ['1', '1/n', 'n!'],
            tests: [T.egal(R`Comparaison pour $n = 0, 1, \ldots, 12$`, (A, i) => ({ n: i % 13, _v: 1 / fact(i % 13) }), (c) => c._v, 13, 1e-12)],
          },
          ecrit: R`On a $g^{(n)}(x) = e^x$ pour tout $n$, donc $a_n = \frac{g^{(n)}(0)}{n!} = \frac{1}{n!}$.`,
        },
        {
          q: R`Soit $x \neq 0$ et soit $\xi$ entre $0$ et $x$. Comment majorer $e^\xi$ ?`,
          options: [
            { v: 'ok', t: R`$e^\xi \leq e^{|x|}$, car $\exp$ est croissante et $\xi \leq |x|$.`, fb: R`Une seule borne, valable quel que soit le signe de $x$.` },
            { v: 'non', t: R`$e^\xi \leq e^x$.`, fb: R`Faux si $x < 0$ : alors $x < \xi \leq 0$ et $e^\xi > e^x$.` },
            { v: 'non', t: R`$e^\xi \leq 1$.`, fb: R`Vrai seulement si $\xi \leq 0$, c'est-à-dire si $x < 0$.` },
          ],
          ecrit: R`<i>Reste.</i> Soit $x \neq 0$ et soit $\xi$ entre $0$ et $x$. Comme $\exp$ est croissante et $\xi \leq |x|$, on a $e^\xi \leq e^{|x|}$.`,
        },
        {
          q: R`Majorez $|R_n(x)| = \frac{e^{\xi}}{(n+1)!} \, |x|^{n+1}$ par une expression en $x$ et $n$ seulement.`,
          saisie: {
            invite: R`$|R_n(x)| \leq$`, vars: { x: ['x'], n: ['n'] },
            interdites: { xi: R`Le nombre ξ est inconnu : utilisez la majoration de e^ξ de l'étape précédente.` },
            solution: 'exp(|x|) |x|^(n+1)/(n+1)!', faux: ['|x|^(n+1)/(n+1)!', 'exp(x) |x|^(n+1)/(n+1)!', 'exp(|x|)'],
            tests: [
              T.vrai(R`Valable quel que soit $\xi$ entre $0$ et $x$`, (A) => { const x = A.nz(0.1, 8), n = A.i(0, 30); return { x, n, gauche: Math.exp(Math.max(0, x)) * Math.pow(Math.abs(x), n + 1) / fact(n + 1) }; },
                (v, c) => (Number.isFinite(v) && v >= c.gauche * (1 - 1e-9)) || R`pour $\xi$ proche de ` + (c.x > 0 ? 'x' : '0') + R`, le reste peut dépasser votre majorant.`, 400),
              T.vrai(R`Le vrai reste $|e^x - P_n(x)|$ est sous votre majorant`, (A) => { const x = A.nz(0.1, 6), n = A.i(0, 25); return { x, n, gauche: Math.abs(Math.exp(x) - taylorExp(x, n)) }; },
                (v, c) => (Number.isFinite(v) && v >= c.gauche * (1 - 1e-9) - 1e-12) || R`le reste réel dépasse votre majorant.`, 300),
              T.fn(R`Votre majorant tend vers $0$ quand $n \ra \infty$`, (A) => ({ x: A.nz(0.5, 8) }),
                (f, c) => Math.abs(f({ x: c.x, n: 150 })) < 1e-9 || R`pour $n = 150$, votre majorant vaut encore $` + G.Atelier.texNombre(f({ x: c.x, n: 150 })) + '$.', 10),
            ],
          },
          ecrit: R`Ainsi $|R_n(x)| = \frac{e^{\xi}}{(n+1)!} \, |x|^{n+1} \leq e^{|x|} \, \frac{|x|^{n+1}}{(n+1)!} \ra 0$.`,
          indice: R`Remplacez $e^\xi$ par $e^{|x|}$.`,
        },
        {
          q: R`Conclure.`,
          options: [
            { v: 'ok', t: R`Comme $\frac{A^n}{n!} \ra 0$, le reste tend vers $0$ : par le théorème, $e^x = \sum \frac{x^n}{n!}$ pour tout $x \in \bR$.`, fb: R`Comme $e^x = e^c \, e^{x - c}$, on obtient aussi le développement en tout point $c$.` },
            { v: 'non', t: R`Le reste tend vers $0$ car $e^{|x|}$ est borné.`, fb: R`$e^{|x|}$ est une constante (pour $x$ fixé) ; c'est le facteur $\frac{|x|^{n+1}}{(n+1)!}$ qui tend vers $0$.` },
          ],
          ecrit: R`<i>Conclusion.</i> Pour tout $x \in \bR$, $e^x = \sum_{n \geq 0} \frac{x^n}{n!}$. $\square$`,
        },
      ],
    },

    {
      id: 'binome', section: '4.3', source: 'Exemple', apres: 'Théorème 4.18', titre: R`Le binôme généralisé`,
      enonce: R`Soient $m \in \bR$ et $f(x) := (1 + x)^m$. Pour $|x| < 1$, $(1 + x)^m = \sum_{n \geq 0} \binom{m}{n} x^n$, où $\binom{m}{n} := \frac{m(m-1)\cdots(m-n+1)}{n!}$.`,
      cadre: {
        hyp: [R`$m$ est un nombre réel quelconque`],
        pieges: [
          { t: R`$m \in \bN$`, fb: R`$m$ est un réel quelconque. (Si $m \in \bN$, la série s'arrête : c'est la formule du binôme de Newton.)` },
          { t: R`$(1 + x) \, g'(x) = m \, g(x)$, où $g(x) := \sum \binom{m}{n} x^n$`, fb: R`L'équation $(1 + x) \, g' = m \, g$ est vraie (exercice P2), mais c'est un résultat dont on se servira dans la preuve, pas une hypothèse de l'énoncé.` },
          { t: R`$(1 + x)^m = \sum \binom{m}{n} x^n$ pour $|x| < 1$`, fb: R`Ce développement est ce qu'il faut démontrer.` },
        ],
        but: R`Pour tout $x \in (-1, 1)$, $(1 + x)^m = \sum_{n \geq 0} \binom{m}{n} x^n$.`,
        autres: [
          { t: R`La série $\sum \binom{m}{n} x^n$ converge pour $|x| < 1$.`, fb: R`C'est plus faible : il faut aussi identifier sa somme, $(1 + x)^m$.` },
          { t: R`Pour tout $x \in \bR$, $(1 + x)^m = \sum_{n \geq 0} \binom{m}{n} x^n$.`, fb: R`En général, la série diverge pour $|x| > 1$ : pour $m = -1$, c'est la série géométrique $\sum (-x)^n$.` },
          { t: R`Pour $|x| < 1$, $(1 + x)^m = 1 + m x$.`, fb: R`Ce ne sont que les deux premiers termes de la série.` },
        ],
      },
      etapes: [
        {
          q: R`Pour $m \notin \{0, 1, 2, \ldots\}$, calculez $\Big| \binom{m}{n+1} \Big/ \binom{m}{n} \Big|$ en fonction de $m$ et de $n$.`,
          saisie: {
            invite: R`$\Big| \dbinom{m}{n+1} \Big/ \dbinom{m}{n} \Big| =$`, vars: { m: ['m'], n: ['n'] },
            solution: '|m-n|/(n+1)', faux: ['(m-n)/(n+1)', '|m-n|', '|m-n|/n'],
            tests: [
              T.egal(R`Comparaison avec la définition des coefficients`, (A) => { let m; do { m = A.u(-3, 4.5); } while (Math.abs(m - Math.round(m)) < 0.05); const n = A.i(0, 25); return { m, n, _v: Math.abs(binom(m, n + 1) / binom(m, n)) }; }, (c) => c._v, 200, 1e-9),
            ],
          },
          ecrit: R`Si $m \notin \{0, 1, 2, \ldots\}$, les coefficients sont non nuls et $\Big| \binom{m}{n+1} \Big/ \binom{m}{n} \Big| = \frac{|m - n|}{n + 1} \ra 1$ : par le test du quotient, la série converge absolument sur $(-1, 1)$.`,
          indice: R`$\binom{m}{n+1} = \binom{m}{n} \cdot \frac{m - n}{n + 1}$.`,
        },
        {
          q: R`Pour montrer que $g = f$ sur $(-1, 1)$, quelle fonction étudier ?`,
          options: [
            { v: 'ok', t: R`$h(x) := g(x) \, (1 + x)^{-m}$.`, fb: R`L'équation $(1 + x) g' = m g$ va annuler sa dérivée.` },
            { v: 'non', t: R`Comparer les coefficients de Taylor de $g$ et de $f$.`, fb: R`Ils sont égaux par construction, mais cela ne prouve pas que la série converge vers $f$ (mise en garde $e^{-1/x^2}$).` },
            { v: 'detour', t: R`$g - f$, en montrant que sa dérivée est nulle.`, fb: R`Sa dérivée n'est pas nulle : $(g - f)' = \frac{m}{1+x} (g - f)$. On pourrait s'en sortir, mais le quotient $h$ évite ce détour.` },
          ],
          ecrit: R`Posons $h(x) := g(x) \, (1 + x)^{-m}$ pour $x \in (-1, 1)$.`,
        },
        {
          q: R`Écrivez $h'(x)$ par la règle du produit, à l'aide de <code>g</code>, de <code>gp</code> (pour $g'(x)$), de $x$ et de $m$.`,
          saisie: {
            invite: R`$h'(x) =$`, vars: { g: ['g'], gp: ['gp', "g'"], x: ['x'], m: ['m'] }, noms: { g: 'g(x)', gp: "g'(x)" },
            solution: 'gp (1+x)^(-m) - m g (1+x)^(-m-1)', faux: ['gp (1+x)^(-m)', 'gp (1+x)^(-m) + m g (1+x)^(-m-1)'],
            tests: [
              T.egal(R`Règle du produit`, (A) => { const g = A.nz(0.2, 3), gp = A.nz(0.2, 3), x = A.u(-0.9, 0.9), m = A.u(-3, 3); return { g, gp, x, m, _v: gp * Math.pow(1 + x, -m) - m * g * Math.pow(1 + x, -m - 1) }; }, (c) => c._v, 200, 1e-8),
              T.vrai(R`Avec $(1 + x) \, g' = m \, g$, votre $h'(x)$ s'annule`, (A) => { const g = A.nz(0.2, 3), x = A.u(-0.9, 0.9), m = A.u(-3, 3); return { g, x, m, gp: m * g / (1 + x) }; },
                (v) => Math.abs(v) <= 1e-9 || R`votre $h'(x)$ ne s'annule pas.`, 100),
            ],
          },
          ecrit: R`On calcule $h'(x) = g'(x) (1 + x)^{-m} - m \, g(x) (1 + x)^{-m-1} = 0$, à l'aide de $(1 + x) \, g'(x) = m \, g(x)$.`,
          indice: R`$\big( (1 + x)^{-m} \big)' = -m (1 + x)^{-m-1}$.`,
        },
        {
          q: R`Conclure.`,
          options: [
            { v: 'ok', t: R`$h' = 0$ sur l'intervalle $(-1, 1)$, donc $h$ est constante, égale à $h(0) = g(0) = 1$ : ainsi $g(x) = (1 + x)^m$.`, fb: R`D'où $(1 + x)^m = \sum \binom{m}{n} x^n$ pour $|x| < 1$.` },
            { v: 'non', t: R`$h' = 0$, donc $h = 0$.`, fb: R`Une dérivée nulle donne une fonction constante, pas forcément nulle ; ici $h(0) = 1$.` },
          ],
          ecrit: R`Comme $h' = 0$ et $h(0) = 1$, on a $g(x) (1 + x)^{-m} = 1$, donc $(1 + x)^m = \sum_{n \geq 0} \binom{m}{n} x^n$ pour tout $x \in (-1, 1)$. $\square$`,
        },
      ],
    },

    {
      id: 'taylor', section: '4.3', source: 'Annexe', numero: 'Théorème 4.17', titre: R`Théorème de Taylor`,
      enonce: R`Soient $I$ un intervalle ouvert, $c \in I$, $n \geq 0$ et $f$ possédant des dérivées jusqu'à l'ordre $n + 1$ sur $I$. Pour tout $x \in I$, $x \neq c$, il existe $\xi$ strictement entre $c$ et $x$ tel que $f(x) = P_n(x) + \frac{f^{(n+1)}(\xi)}{(n+1)!} (x - c)^{n+1}$.`,
      cadre: {
        hyp: [R`$I$ est un intervalle ouvert, $c \in I$ et $n \geq 0$`, R`$f$ possède des dérivées jusqu'à l'ordre $n + 1$ sur $I$`],
        pieges: [
          { t: R`$f$ possède des dérivées de tous les ordres sur $I$`, fb: R`C'est plus fort que l'énoncé, qui demande des dérivées jusqu'à l'ordre $n + 1$ seulement.` },
          { t: R`$f^{(n+1)}$ est bornée sur $I$`, fb: R`Rien n'est supposé sur la taille de $f^{(n+1)}$.` },
          { t: R`il existe $\xi$ entre $c$ et $x$ tel que $f(x) = P_n(x) + \frac{f^{(n+1)}(\xi)}{(n+1)!} (x - c)^{n+1}$`, fb: R`L'existence de $\xi$ est la conclusion.` },
        ],
        but: R`Pour tout $x \in I$, $x \neq c$, il existe $\xi$ strictement entre $c$ et $x$ tel que $f(x) = P_n(x) + \frac{f^{(n+1)}(\xi)}{(n+1)!} (x - c)^{n+1}$.`,
        autres: [
          { t: R`Pour tout $x \in I$, $f(x) = P_n(x)$.`, fb: R`C'est faux en général : le théorème donne la forme exacte de l'écart $f(x) - P_n(x)$, le reste.` },
          { t: R`Pour tout $x \in I$, $R_n(x) \ra 0$ quand $n \ra \infty$.`, fb: R`Le théorème porte sur un $n$ fixé ; il ne dit rien de la limite du reste.` },
          { t: R`Il existe $\xi$ strictement entre $c$ et $x$ tel que $f'(\xi) = \frac{f(x) - f(c)}{x - c}$.`, fb: R`C'est le théorème des accroissements finis, le cas $n = 0$. L'énoncé vaut pour tout $n \geq 0$.` },
        ],
      },
      etapes: [
        {
          q: R`On pose $M$ tel que $f(x) = P_n(x) + M (x - c)^{n+1}$. Pourquoi un tel nombre $M$ existe-t-il ?`,
          options: [
            { v: 'ok', t: R`Comme $x \neq c$, on a $(x - c)^{n+1} \neq 0$ : l'équation a une seule solution, $M = \frac{f(x) - P_n(x)}{(x - c)^{n+1}}$.`, fb: R`Une simple division. Il restera à montrer que $M = \frac{f^{(n+1)}(\xi)}{(n+1)!}$.` },
            { v: 'non', t: R`Par le théorème des valeurs intermédiaires.`, fb: R`Aucune continuité n'est en jeu : c'est une équation du premier degré en $M$.` },
            { v: 'non', t: R`Par le ` + ROLLE + '.', fb: R`Rolle viendra ensuite. $M$ est défini par une simple division.` },
          ],
          ecrit: R`Fixons $x \in I$, $x \neq c$. Soit $M := \frac{f(x) - P_n(x)}{(x - c)^{n+1}}$, c'est-à-dire $f(x) = P_n(x) + M \, (x - c)^{n+1}$.`,
        },
        {
          q: R`Quelle fonction auxiliaire ?`,
          options: [
            { v: 'ok', t: R`$g(t) := f(t) - P_n(t) - M (t - c)^{n+1}$.`, fb: R`Elle s'annule en $x$ (choix de $M$) et en $c$ avec ses dérivées.` },
            { v: 'non', t: R`$g(t) := f(t) - P_n(t)$.`, fb: R`Alors $g(x) = R_n(x)$, qui n'est pas nul en général : le théorème de Rolle ne s'applique pas entre $c$ et $x$.` },
            { v: 'non', t: R`$g(t) := f(t) - M (t - c)^{n+1}$.`, fb: R`Sans $P_n$, les dérivées de $g$ en $c$ ne s'annulent pas.` },
          ],
          ecrit: R`Posons $g(t) := f(t) - P_n(t) - M \, (t - c)^{n+1}$ pour $t \in I$.`,
        },
        {
          q: R`Quels zéros connaît-on pour $g$ ?`,
          options: [
            { v: 'ok', t: R`$g(x) = 0$ (choix de $M$) et $g(c) = g'(c) = \cdots = g^{(n)}(c) = 0$.`, fb: R`Car $P_n^{(k)}(c) = f^{(k)}(c)$ pour $k \leq n$, et les dérivées d'ordre $k \leq n$ de $(t - c)^{n+1}$ s'annulent en $c$.` },
            { v: 'non', t: R`Aussi $g^{(n+1)}(c) = 0$.`, fb: R`$g^{(n+1)}(c) = f^{(n+1)}(c) - (n+1)! \, M$ n'est pas nul en général.` },
            { v: 'non', t: R`Seulement $g(c) = g(x) = 0$.`, fb: R`Il y en a d'autres : toutes les dérivées jusqu'à l'ordre $n$ s'annulent en $c$, et il en faudra $n + 1$ applications de Rolle.` },
          ],
          ecrit: R`On a $g(x) = 0$, par le choix de $M$, et $g(c) = g'(c) = \cdots = g^{(n)}(c) = 0$.`,
        },
        {
          q: R`Comment appliquer le ` + ROLLE + ' ?',
          options: [
            { v: 'ok', t: R`Entre $c$ et $x$ pour $g$, ce qui donne $\xi_1$ avec $g'(\xi_1) = 0$ ; puis entre $c$ et $\xi_1$ pour $g'$, et ainsi de suite. Après $n + 1$ étapes, $g^{(n+1)}(\xi) = 0$ pour un $\xi$ strictement entre $c$ et $x$.`, fb: R`Chaque étape réduit l'intervalle.` },
            { v: 'non', t: R`$n + 1$ fois entre $c$ et $x$, pour $g, g', \ldots, g^{(n)}$.`, fb: R`$g^{(k)}(x)$ n'est pas nul en général pour $k \geq 1$ : à chaque étape, il faut travailler entre $c$ et le dernier $\xi_k$ obtenu.` },
          ],
          ecrit: R`Comme $g(c) = g(x) = 0$, il existe $\xi_1$ strictement entre $c$ et $x$ tel que $g'(\xi_1) = 0$. Comme $g'(c) = g'(\xi_1) = 0$, il existe $\xi_2$ entre $c$ et $\xi_1$ tel que $g''(\xi_2) = 0$. Après $n + 1$ étapes : $g^{(n+1)}(\xi) = 0$.`,
        },
        {
          q: R`Que vaut $g^{(n+1)}(t)$ ? Tapez <code>F</code> pour $f^{(n+1)}(t)$.`,
          saisie: {
            invite: R`$g^{(n+1)}(t) =$`, vars: { F: ['F'], M: ['M'], n: ['n'] }, noms: { F: 'f^{(n+1)}(t)' },
            solution: 'F - (n+1)! M', faux: ['F - M', 'F - (n+1) M', 'F'],
            tests: [T.egal(R`Comparaison`, (A) => { const F = A.nz(0.1, 5), M = A.nz(0.1, 5), n = A.i(0, 8); return { F, M, n, _v: F - fact(n + 1) * M }; }, (c) => c._v, 150, 1e-9)],
          },
          ecrit: R`Comme $P_n^{(n+1)} = 0$ et que la dérivée d'ordre $n + 1$ de $(t - c)^{n+1}$ vaut $(n+1)!$, on obtient $0 = g^{(n+1)}(\xi) = f^{(n+1)}(\xi) - (n+1)! \, M$, d'où $M = \frac{f^{(n+1)}(\xi)}{(n+1)!}$. $\square$`,
          indice: R`$P_n$ est de degré au plus $n$, et $\big( (t - c)^{n+1} \big)^{(n+1)} = (n+1)!$.`,
        },
      ],
    },

    {
      id: 'paire', section: '4.3', source: 'Exercice T1', titre: R`Fonction paire`,
      enonce: R`Soit $f(x) = \sum a_n x^n$ pour $|x| < R$, où $R > 0$. Si $f(x) = f(-x)$ pour tout $|x| < R$, alors $a_n = 0$ pour tout $n$ impair.`,
      cadre: {
        hyp: [R`$R > 0$ et $f(x) = \sum a_n x^n$ pour $|x| < R$`, R`$f(-x) = f(x)$ pour tout $|x| < R$`],
        pieges: [
          { t: R`$a_n = 0$ pour tout $n$ impair`, fb: R`L'annulation des coefficients impairs est la conclusion.` },
          { t: R`$f(-x) = -f(x)$ pour tout $|x| < R$`, fb: R`$f(-x) = -f(x)$ dit que $f$ est impaire ; ici, $f$ est paire.` },
          { t: R`$a_n \geq 0$ pour tout $n$`, fb: R`Rien n'est supposé sur le signe des coefficients.` },
        ],
        but: R`$a_n = 0$ pour tout $n$ impair.`,
        autres: [
          { t: R`$a_n = 0$ pour tout $n$ pair.`, fb: R`C'est l'inverse : ce sont les coefficients impairs qui s'annulent (pensez à $\cos x = 1 - \frac{x^2}{2} + \cdots$).` },
          { t: R`$f(-x) = f(x)$ pour tout $|x| < R$.`, fb: R`C'est une hypothèse.` },
          { t: R`$f$ est continue sur $(-R, R)$.`, fb: R`C'est vrai (théorème sur les séries de puissances), mais ce n'est pas l'énoncé.` },
        ],
      },
      etapes: [
        {
          q: R`Soit $|x| < R$. Dans $f(-x) = \sum a_n (-x)^n$, quel est le coefficient de $x^n$ ? Tapez <code>a</code> pour $a_n$.`,
          saisie: {
            invite: R`coefficient de $x^n$ :`, vars: { a: ['a', 'a_n'], n: ['n'] }, noms: { a: 'a_n' },
            solution: '(-1)^n a', faux: ['-a', 'a'],
            tests: [T.egal(R`Comparaison pour $n = 0, \ldots, 9$`, (A, i) => { const a = A.nz(0.5, 3); return { a, n: i % 10, _v: (i % 10 % 2 ? -1 : 1) * a }; }, (c) => c._v, 30, 1e-12)],
          },
          ecrit: R`Soit $|x| < R$. Alors $f(-x) = \sum a_n (-x)^n = \sum (-1)^n a_n x^n$.`,
        },
        {
          q: R`Quel théorème permet d'identifier les coefficients ?`,
          options: [
            { v: 'ok', t: R`Le théorème d'unicité : $\sum a_n x^n$ et $\sum (-1)^n a_n x^n$ convergent sur $(-R, R)$ vers la même fonction $f$.`, fb: R`(Si $R = +\infty$, on prend l'intervalle $(-1, 1)$.)` },
            { v: 'non', t: R`Poser $x = 0$.`, fb: R`Cela ne donne que $a_0 = a_0$ : aucune information.` },
            { v: 'non', t: R`Le théorème de Taylor.`, fb: R`Le reste n'intervient pas ici : on compare deux séries qui ont la même somme.` },
          ],
          ecrit: R`Par hypothèse, $f(-x) = f(x)$ : les séries $\sum a_n x^n$ et $\sum (-1)^n a_n x^n$ convergent sur $(-R, R)$ vers la même fonction. Par le théorème d'unicité, $a_n = (-1)^n a_n$ pour tout $n \geq 0$.`,
        },
        {
          q: R`Conclure.`,
          options: [
            { v: 'ok', t: R`Si $n$ est impair, $a_n = -a_n$, donc $a_n = 0$.`, fb: R`De même, une fonction impaire n'a que des puissances impaires.` },
            { v: 'non', t: R`$a_n = (-1)^n a_n$ donne $a_n = 0$ pour tout $n$.`, fb: R`Pour $n$ pair, l'égalité s'écrit $a_n = a_n$ : aucune information.` },
          ],
          ecrit: R`Si $n$ est impair, cette égalité s'écrit $a_n = -a_n$, d'où $a_n = 0$. $\square$`,
        },
      ],
    },

    {
      id: 'derivees-bornees', section: '4.3', source: 'Exercice T2', titre: R`Dérivées bornées`,
      enonce: R`Soient $r > 0$ et $f : (-r, r) \ra \bR$ possédant des dérivées de tous les ordres, avec $|f^{(n)}(x)| \leq B$ pour tout $|x| < r$ et tout $n$. Alors $\sum \frac{f^{(n)}(0)}{n!} x^n$ converge vers $f(x)$ pour tout $|x| < r$.`,
      cadre: {
        hyp: [R`$r > 0$ et $f : (-r, r) \ra \bR$ possède des dérivées de tous les ordres`, R`$|f^{(n)}(x)| \leq B$ pour tout $|x| < r$ et tout $n$`],
        pieges: [
          { t: R`$f$ est la somme de sa série de Taylor sur $(-r, r)$`, fb: R`Que $f$ soit la somme de sa série de Taylor, c'est la conclusion.` },
          { t: R`$|f^{(n)}(x)| \leq B^n$ pour tout $n$`, fb: R`La borne $B$ est la même pour toutes les dérivées : elle ne dépend pas de $n$.` },
          { t: R`$f$ est une fonction paire`, fb: R`Rien n'est supposé sur la parité de $f$.` },
        ],
        but: R`Pour tout $x \in (-r, r)$, la série $\sum \frac{f^{(n)}(0)}{n!} x^n$ converge vers $f(x)$.`,
        autres: [
          { t: R`Pour tout $x \in (-r, r)$, la série $\sum \frac{f^{(n)}(0)}{n!} x^n$ converge.`, fb: R`C'est plus faible : il faut aussi que sa somme soit $f(x)$.` },
          { t: R`$|f^{(n)}(x)| \leq B$ pour tout $|x| < r$ et tout $n$.`, fb: R`C'est une hypothèse.` },
          { t: R`Pour tout $x \in \bR$, la série $\sum \frac{f^{(n)}(0)}{n!} x^n$ converge vers $f(x)$.`, fb: R`$f$ n'est définie que sur $(-r, r)$ : l'énoncé ne parle que de cet intervalle.` },
        ],
      },
      etapes: [
        {
          q: R`Quel est le plan ?`,
          options: [
            { v: 'ok', t: R`Par le théorème sur la convergence de la série de Taylor, il suffit de montrer que $R_n(x) \ra 0$ pour tout $|x| < r$.`, fb: R`Pour $x = 0$, $R_n(0) = 0$. Soit donc $0 < |x| < r$.` },
            { v: 'non', t: R`Montrer que la série de Taylor converge, par exemple par la formule du quotient.`, fb: R`Une série de Taylor peut converger vers autre chose que $f$ (mise en garde $e^{-1/x^2}$) : c'est le reste qu'il faut contrôler.` },
          ],
          ecrit: R`Par le théorème sur la convergence de la série de Taylor, il suffit de montrer que $R_n(x) \ra 0$. Si $x = 0$, $R_n(0) = 0$. Soit $0 < |x| < r$.`,
        },
        {
          q: R`Quelle forme donner au reste ?`,
          options: [
            { v: 'ok', t: R`Par le théorème de Taylor ($c := 0$) : $R_n(x) = \frac{f^{(n+1)}(\xi_n)}{(n+1)!} \, x^{n+1}$ pour un $\xi_n$ strictement entre $0$ et $x$.`, fb: R`Comme $|\xi_n| < |x| < r$, l'hypothèse s'applique en $\xi_n$.` },
            { v: 'non', t: R`$R_n(x) = \frac{f^{(n+1)}(0)}{(n+1)!} \, x^{n+1}$.`, fb: R`C'est le terme suivant de la série, pas le reste.` },
          ],
          ecrit: R`Par le théorème de Taylor, il existe $\xi_n$ strictement entre $0$ et $x$ tel que $R_n(x) = \frac{f^{(n+1)}(\xi_n)}{(n+1)!} \, x^{n+1}$.`,
        },
        {
          q: R`Majorez $|R_n(x)|$ en fonction de $B$, de $x$ et de $n$.`,
          saisie: {
            invite: R`$|R_n(x)| \leq$`, vars: { B: ['B'], x: ['x'], n: ['n'], r: ['r'] },
            interdites: { xi: R`Le nombre ξ_n est inconnu : utilisez l'hypothèse |f^(n+1)| ≤ B.` },
            solution: 'B |x|^(n+1)/(n+1)!', faux: ['B', 'B |x|^(n+1)', '|x|^(n+1)/(n+1)!'],
            tests: [
              T.vrai(R`Valable quel que soit $\xi_n$ (pire cas : $|f^{(n+1)}(\xi_n)| = B$)`, (A) => { const r = A.u(0.5, 6), B = A.u(0.1, 5), x = A.nz(0.05, 0.999) * r, n = A.i(0, 30); return { B, x, n, r, gauche: B * Math.pow(Math.abs(x), n + 1) / fact(n + 1) }; },
                (v, c) => (Number.isFinite(v) && v >= c.gauche * (1 - 1e-9)) || R`votre majorant est plus petit que $\frac{B \, |x|^{n+1}}{(n+1)!}$, qui peut être atteint.`, 400),
              T.fn(R`Votre majorant tend vers $0$ quand $n \ra \infty$`, (A) => { const r = A.u(0.5, 6); return { B: A.u(0.1, 5), r, x: A.nz(0.3, 0.999) * r }; },
                (f, c) => Math.abs(f({ B: c.B, x: c.x, r: c.r, n: 150 })) < 1e-9 || R`pour $n = 150$, votre majorant vaut encore $` + G.Atelier.texNombre(f({ B: c.B, x: c.x, r: c.r, n: 150 })) + '$.', 10),
            ],
          },
          ecrit: R`Comme $|\xi_n| < r$, l'hypothèse donne $|f^{(n+1)}(\xi_n)| \leq B$, d'où $|R_n(x)| \leq B \, \frac{|x|^{n+1}}{(n+1)!}$.`,
        },
        {
          q: R`Conclure.`,
          options: [
            { v: 'ok', t: R`Comme $\frac{A^n}{n!} \ra 0$ (avec $A = |x|$), le majorant tend vers $0$ ; par le théorème des gendarmes, $R_n(x) \ra 0$.`, fb: R`Pour $\sin$ et $\cos$, $B = 1$ convient sur tout $\bR$ : on retrouve leurs développements.` },
            { v: 'non', t: R`Comme $|x| < r$, on a $|x|^{n+1} \ra 0$, donc $R_n(x) \ra 0$.`, fb: R`C'est faux si $r > 1$ et $|x| \geq 1$. C'est la factorielle qui fait tendre le majorant vers $0$.` },
          ],
          ecrit: R`Comme $\frac{A^n}{n!} \ra 0$ pour tout $A \geq 0$, le majorant tend vers $0$. Par le théorème des gendarmes, $R_n(x) \ra 0$, et $f(x) = \sum \frac{f^{(n)}(0)}{n!} x^n$ pour tout $|x| < r$. $\square$`,
        },
      ],
    },
  ];

  (G.NIVEAUX = G.NIVEAUX || []).push(...NIVEAUX);
})(typeof window !== 'undefined' ? window : globalThis);
