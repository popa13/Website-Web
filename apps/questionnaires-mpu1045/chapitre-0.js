/* =============================================================================
   Questionnaires MPU1045 — chapitre 0 : Préalables de logique et d'ensembles
   (notes de cours, 0-noteDeCours/chapitre0). Dix questions, chargées par
   questionnaire.js à l'adresse index.html?chapitre=0.

   POUR FAIRE LE QUESTIONNAIRE D'UN AUTRE CHAPITRE : copier ce fichier sous le nom
   chapitre-N.js, changer id et titre, puis les questions (index.html?chapitre=N).

   Les textes acceptent du HTML et des formules $...$ (KaTeX) ; macros : \bR, \bN,
   \bZ, \bQ, \cP. R`...` évite de doubler les barres obliques inverses.

   Champs communs à toutes les questions :
     type      : une des huit sortes ci-dessous
     titre     : titre de la question
     section   : section des notes
     relire    : ce qu'il faut relire en cas de difficulté (bilan)
     consigne  : ce qu'il faut faire
     enonce    : facultatif, l'énoncé encadré ({ titre, texte } ou texte)
     bilan     : explication affichée une fois la question réussie

   Sortes de questions :
     association : enonces [textes numérotés] ; concepts [{ t, ok: numéro, fb, fbPar: { numéro: texte } }]
     table       : entete [colonnes] ; donnees : nombre de colonnes déjà remplies ;
                   lignes [['V','F',...], ...] ; fb (ligne, colonne) => texte
     trous       : texte [paragraphes : [chaîne | { b: nom, menu, ok: numéro d'option }]] ;
                   menus { nom: { nom, options [{ t, fb }] } } ;
                   dessous: true pour placer les options sous le texte plutôt qu'à droite
     choix       : options [{ t, ok: true, fb }]
     venn        : diagrammes [{ formule, ensembles: 2 ou 3, ok: [régions], fb: { région: texte } }] ;
                   régions : 'A', 'B', 'AB', 'ABC'..., et 'U' pour l'extérieur
     vf          : items [{ t, ok: true ou false, fb }]
     ordre       : lignes { nom: { t, fb } } ; ordre [noms] ; pieges { nom: { t, fb } } ;
                   presente [noms] : l'ordre dans lequel les lignes sont proposées ;
                   aussi [{ ordre, fb }] : autres ordres acceptés
     preuve      : cadre { hyp, pieges, but, autres } ; etapes [{ q, options [{ t, ok, fb }], ecrit }]
   ============================================================================= */
(function () {
  'use strict';
  const R = String.raw;

  Questionnaires.enregistrer({
    id: '0',
    titre: 'Chapitre 0 – Préalables de logique et d\'ensembles',
    fin: 'Vous êtes prêts pour le chapitre 1 !',      // affiché au bilan quand tout est réussi

    questions: [

      /* ------------------------------------------------------------ 1 */
      {
        type: 'association',
        titre: 'Le vocabulaire de la logique',
        section: '0.1',
        relire: R`Définitions 0.3 à 0.6 et lois de De Morgan`,
        consigne: R`Soient $P$ et $Q$ des énoncés. Associez chaque concept, de (a) à (g), au numéro de l'énoncé qui le décrit le mieux. Certains numéros ne servent pas.`,
        enonces: [
          R`$(\neg Q) \Rightarrow (\neg P)$`,
          R`Un énoncé que l'on a prouvé être vrai.`,
          R`$Q \Rightarrow P$`,
          R`Vrai si au moins l'un des énoncés $P$ et $Q$ est vrai.`,
          R`$P \wedge (\neg Q)$`,
          R`$(\neg P) \Rightarrow (\neg Q)$`,
          R`Vrai seulement si $P$ et $Q$ sont tous deux vrais.`,
          R`Un énoncé supposé sans preuve.`,
          R`$(P \Rightarrow Q) \wedge (Q \Rightarrow P)$`,
          R`$(\neg P) \wedge (\neg Q)$`,
          R`Un accord sur le sens d'un mot ou d'une expression.`,
        ],
        concepts: [
          { t: R`La réciproque de $P \Rightarrow Q$`, ok: 3,
            fb: R`La réciproque échange $P$ et $Q$, sans les nier.`,
            fbPar: { 6: R`Cet énoncé a la même valeur de vérité que la réciproque (c'est sa contraposée), mais la réciproque elle-même échange $P$ et $Q$, sans les nier.` } },
          { t: R`La contraposée de $P \Rightarrow Q$`, ok: 1,
            fb: R`La contraposée échange $P$ et $Q$, et elle les nie tous les deux.` },
          { t: R`La négation de $P \Rightarrow Q$`, ok: 5,
            fb: R`$P \Rightarrow Q$ est faux dans un seul cas. Lequel ?` },
          { t: R`La négation de $P \vee Q$`, ok: 10,
            fb: R`Par les lois de De Morgan, la négation change « ou » en « et ».` },
          { t: R`La disjonction $P \vee Q$`, ok: 4,
            fb: R`La disjonction se lit « $P$ ou $Q$ », et ce « ou » n'est pas exclusif.` },
          { t: R`L'énoncé $P \Leftrightarrow Q$`, ok: 9,
            fb: R`« Si et seulement si » réunit deux implications.`,
            fbPar: { 7: R`$P \Leftrightarrow Q$ est aussi vrai lorsque $P$ et $Q$ sont tous deux faux.` } },
          { t: R`Un axiome`, ok: 8,
            fb: R`On ne démontre pas un axiome.` },
        ],
        bilan: R`À retenir : $P \Rightarrow Q$ et sa contraposée ont toujours la même valeur de vérité ; la réciproque peut en avoir une autre.`,
      },

      /* ------------------------------------------------------------ 2 */
      {
        type: 'table',
        titre: 'Une table de vérité',
        section: '0.1',
        relire: R`Définitions 0.2 à 0.4 et négation d'un énoncé conditionnel`,
        consigne: R`Complétez la table : touchez une case pour y inscrire V (vrai) ou F (faux).`,
        entete: [R`$P$`, R`$Q$`, R`$\neg Q$`, R`$P \Rightarrow Q$`, R`$P \wedge (\neg Q)$`],
        donnees: 2,
        lignes: [
          ['V', 'V', 'F', 'V', 'F'],
          ['V', 'F', 'V', 'F', 'V'],
          ['F', 'V', 'F', 'V', 'F'],
          ['F', 'F', 'V', 'V', 'F'],
        ],
        fb: (l, c) => c === 2 ? R`$\neg Q$ est vrai exactement lorsque $Q$ est faux.`
          : c === 3 ? (l >= 2 ? R`Lorsque $P$ est faux, $P \Rightarrow Q$ est vrai, peu importe $Q$.`
            : R`Lorsque $P$ est vrai, $P \Rightarrow Q$ a la même valeur que $Q$.`)
          : R`Une conjonction est vraie seulement si ses deux parties, ici $P$ et $\neg Q$, sont vraies.`,
        bilan: R`Les deux dernières colonnes sont opposées à chaque ligne. C'est la règle $\neg(P \Rightarrow Q) \equiv P \wedge (\neg Q)$.`,
      },

      /* ------------------------------------------------------------ 3 */
      {
        type: 'trous',
        titre: 'Construire une négation',
        section: '0.1',
        relire: R`Négation des quantificateurs et négation d'un énoncé conditionnel`,
        consigne: R`Construisez la négation de l'énoncé, morceau par morceau, avec les règles de la section 0.1.`,
        enonce: { titre: 'Énoncé à nier', texte: R`Soit $E \subseteq \bR$. $$\exists M \in \bR \text{ t.q. } \forall x \in \bR, \; ( x \in E \Rightarrow x \leq M ).$$` },
        dessous: true,
        texte: [
          ['<b>Négation.</b> ', { b: 'q1', menu: 'qM', ok: 1 }, ' ', { b: 'q2', menu: 'qx', ok: 0 }, ' ( ',
            { b: 'app', menu: 'app', ok: 0 }, ' ', { b: 'lien', menu: 'lien', ok: 2 }, ' ', { b: 'ineg', menu: 'ineg', ok: 3 }, ' ).'],
        ],
        menus: {
          qM: { nom: 'quantificateur', options: [
            { t: R`$\exists M \in \bR$ t.q.`, fb: R`La négation change le quantificateur : $\neg \big( \exists M \text{ t.q. } \ldots \big)$ devient $\forall M, \, \neg \big( \ldots \big)$.` },
            { t: R`$\forall M \in \bR$,` },
          ] },
          qx: { nom: 'quantificateur', options: [
            { t: R`$\exists x \in \bR$ t.q.` },
            { t: R`$\forall x \in \bR$,`, fb: R`Pour nier « tous les $x$ satisfont… », un seul $x$ qui échoue suffit.` },
          ] },
          app: { nom: 'début', options: [
            { t: R`$x \in E$` },
            { t: R`$x \notin E$`, fb: R`La négation de $P \Rightarrow Q$ est $P \wedge (\neg Q)$ : l'hypothèse $P$ ne change pas.` },
          ] },
          lien: { nom: 'lien', options: [
            { t: R`$\Rightarrow$`, fb: R`La négation d'une implication n'est pas une implication : c'est $P \wedge (\neg Q)$.` },
            { t: R`ou`, fb: R`La négation de $P \Rightarrow Q$ est $P \wedge (\neg Q)$, et $\wedge$ ne se lit pas « ou ».` },
            { t: R`et` },
          ] },
          ineg: { nom: 'inégalité', options: [
            { t: R`$x \leq M$`, fb: R`Dans $P \wedge (\neg Q)$, il faut nier $Q$.` },
            { t: R`$x < M$`, fb: R`Si $x < M$, alors $x \leq M$ est vrai : ce n'est pas sa négation.` },
            { t: R`$x \geq M$`, fb: R`Presque ! Si $x = M$, l'inégalité $x \leq M$ est encore vraie. Sa négation est donc stricte.` },
            { t: R`$x > M$` },
          ] },
        },
        bilan: R`La négation est $\forall M \in \bR$, $\exists x \in \bR$ t.q. ($x \in E$ et $x > M$). En mots : aucun nombre $M$ n'est plus grand ou égal à tous les éléments de $E$. À la section 1.2, on dira que $E$ n'est pas majoré.`,
      },

      /* ------------------------------------------------------------ 4 */
      {
        type: 'trous',
        titre: 'Une preuve directe à trous',
        section: '0.1',
        relire: R`Preuve directe et théorème 0.1`,
        consigne: R`Complétez la démonstration : touchez un blanc, puis choisissez l'option qui convient.`,
        enonce: R`Soit $n$ un entier. Si $n$ est impair, alors $n^2$ est impair.`,
        texte: [
          ['<b>Démonstration.</b> Supposons que ', { b: 'hyp', menu: 'hyp', ok: 2 }, '. Par définition, ', { b: 'def', menu: 'def', ok: 1 }, '.'],
          [R`On calcule $n^2 = (2k + 1)^2 = {}$`, { b: 'carre', menu: 'carre', ok: 2 }, R` $= 2 \ell + 1$, où $\ell := {}$`, { b: 'ell', menu: 'ell', ok: 0 }, '.'],
          [R`Le nombre $\ell$ `, { b: 'entier', menu: 'entier', ok: 1 }, '. Donc ', { b: 'fin', menu: 'hyp', ok: 1 }, R`. $\square$`],
        ],
        menus: {
          hyp: { nom: 'énoncé', options: [
            { t: R`$n$ est pair`, fb: { hyp: R`L'énoncé suppose le contraire.`, fin: R`On a supposé que $n$ est impair ; un entier ne peut pas être à la fois pair et impair (théorème 0.2).` } },
            { t: R`$n^2$ est impair`, fb: { hyp: R`C'est la conclusion : on ne peut pas la supposer.` } },
            { t: R`$n$ est impair`, fb: { fin: R`C'est l'hypothèse. La conclusion porte sur $n^2$.` } },
            { t: R`$n^2$ est pair`, fb: { hyp: R`On commencerait ainsi une preuve par contraposée. Ici, la preuve est directe.`, fin: R`On a écrit $n^2 = 2 \ell + 1$ : ce n'est pas la forme d'un nombre pair.` } },
          ] },
          def: { nom: 'définition', options: [
            { t: R`$n = 2k + 1$ pour tout $k \in \bZ$`, fb: R`Le nombre $n$ est fixé : il ne peut pas être égal à $2k + 1$ pour tous les $k$. Il existe un tel $k$.` },
            { t: R`il existe $k \in \bZ$ tel que $n = 2k + 1$` },
            { t: R`il existe $k \in \bZ$ tel que $n = 2k$`, fb: R`C'est la définition d'un nombre pair.` },
            { t: R`il existe $k \in \bR$ tel que $n = 2k + 1$`, fb: R`Tout nombre s'écrit ainsi avec $k$ réel. La définition demande que $k$ soit un entier.` },
          ] },
          carre: { nom: 'calcul', options: [
            { t: R`$4k^2 + 1$`, fb: R`Il manque le double produit : $(a + b)^2 = a^2 + 2ab + b^2$.` },
            { t: R`$2k^2 + 4k + 1$`, fb: R`$(2k)^2 = 4k^2$.` },
            { t: R`$4k^2 + 4k + 1$` },
            { t: R`$4k^2 + 2k + 1$`, fb: R`Le double produit est $2 \cdot 2k \cdot 1 = 4k$.` },
          ] },
          ell: { nom: R`valeur de $\ell$`, options: [
            { t: R`$2k^2 + 2k$` },
            { t: R`$4k^2 + 4k$`, fb: R`Il faut $n^2 = 2 \ell + 1$ : mettez $2$ en évidence.` },
            { t: R`$k^2 + k$`, fb: R`Avec cette valeur, $2 \ell + 1 = 2k^2 + 2k + 1$, ce qui n'est pas $n^2$ en général.` },
          ] },
          entier: { nom: 'justification', options: [
            { t: R`est pair, car c'est un multiple de $2$`, fb: R`C'est vrai, mais ce n'est pas ce que demande la définition d'un nombre impair : il suffit que $\ell$ soit un entier.` },
            { t: R`est un entier, car $k$ est un entier` },
            { t: R`est impair, car $n$ est impair`, fb: R`C'est faux : $\ell = 2(k^2 + k)$ est toujours pair. De toute façon, la définition demande seulement que $\ell$ soit un entier.` },
          ] },
        },
        bilan: R`La contraposée est donc vraie elle aussi : si $n^2$ est pair, alors $n$ est pair. Elle servira à la section 1.2, pour montrer que $x^2 = 2$ n'a pas de solution rationnelle.`,
      },

      /* ------------------------------------------------------------ 5 */
      {
        type: 'preuve',
        titre: 'Une preuve par contradiction, étape par étape',
        section: '0.1',
        relire: R`Preuve par contradiction et théorème 0.2`,
        consigne: R`Identifiez les hypothèses et le but, puis choisissez chaque étape de la démonstration.`,
        enonce: R`Si $r$ est un nombre rationnel et si $x$ est un nombre réel qui n'est pas rationnel, alors $r + x$ n'est pas rationnel.`,
        rappel: R`Un nombre est rationnel s'il s'écrit $\frac{m}{n}$, où $m$ et $n$ sont des entiers et $n \neq 0$.`,
        cadre: {
          hyp: [R`$r$ est un nombre rationnel`, R`$x$ est un nombre réel qui n'est pas rationnel`],
          pieges: [
            { t: R`$r + x$ n'est pas rationnel`, fb: R`C'est la conclusion, pas une hypothèse.` },
            { t: R`$r \neq 0$`, fb: R`L'énoncé ne dit rien de tel : $r$ peut être nul.` },
          ],
          but: R`$r + x$ n'est pas rationnel`,
          autres: [
            { t: R`$r + x$ est rationnel`, fb: R`C'est la négation de la conclusion. Elle servira, mais comme supposition.` },
            { t: R`$x$ n'est pas rationnel`, fb: R`C'est une hypothèse.` },
          ],
        },
        etapes: [
          {
            q: R`On procède par contradiction. Que suppose-t-on ?`,
            options: [
              { ok: true, t: R`$r + x$ est rationnel.` },
              { t: R`$x$ est rationnel.`, fb: R`C'est la négation d'une hypothèse. Par contradiction, on nie la conclusion et on garde les hypothèses.` },
              { t: R`$r + x$ n'est pas rationnel.`, fb: R`C'est ce qu'on veut démontrer. Par contradiction, on suppose le contraire.` },
            ],
            ecrit: R`Par contradiction, supposons que $r + x$ est rationnel.`,
          },
          {
            q: R`Les nombres $r$ et $r + x$ sont rationnels. Comment l'écrire avec la définition ?`,
            options: [
              { t: R`$r = m$ et $r + x = p$, où $m, p \in \bZ$.`, fb: R`Ce serait dire que ces nombres sont entiers. Un nombre rationnel est un quotient de deux entiers.` },
              { t: R`$r = \frac{m}{n}$ et $r + x = \frac{m}{n}$, où $m, n \in \bZ$ et $n \neq 0$.`, fb: R`Avec les mêmes lettres, on aurait $r = r + x$, donc $x = 0$. Il faut des lettres différentes.` },
              { ok: true, t: R`$r = \frac{m}{n}$ et $r + x = \frac{p}{q}$, où $m, n, p, q \in \bZ$, $n \neq 0$ et $q \neq 0$.` },
            ],
            ecrit: R`Il existe donc $m, n, p, q \in \bZ$, avec $n \neq 0$ et $q \neq 0$, tels que $r = \frac{m}{n}$ et $r + x = \frac{p}{q}$.`,
          },
          {
            q: R`La seule information sur $x$ est qu'il n'est pas rationnel. Quel calcul peut mener à une contradiction ?`,
            options: [
              { t: R`$r + (r + x) = \frac{m}{n} + \frac{p}{q}$`, fb: R`On obtient $2r + x$, ce qui ne dit rien sur $x$ seul.` },
              { ok: true, t: R`$x = (r + x) - r = \frac{p}{q} - \frac{m}{n} = \frac{pn - mq}{qn}$` },
              { t: R`$x = (r + x) - r = \frac{p}{q} - \frac{m}{n} = \frac{p - m}{q - n}$`, fb: R`On isole bien $x$, mais une différence de fractions demande un dénominateur commun.` },
            ],
            ecrit: R`Alors $x = (r + x) - r = \frac{p}{q} - \frac{m}{n} = \frac{pn - mq}{qn}$.`,
          },
          {
            q: R`Comment conclure ?`,
            options: [
              { ok: true, t: R`$pn - mq$ et $qn$ sont des entiers et $qn \neq 0$ : $x$ est donc rationnel, ce qui contredit l'hypothèse.` },
              { t: R`$x$ s'écrit comme une fraction, donc $r + x$ est rationnel.`, fb: R`On l'avait déjà supposé. La contradiction porte sur $x$.` },
              { t: R`$qn \neq 0$, donc $x \neq 0$ : contradiction.`, fb: R`Le dénominateur non nul n'empêche pas $x$ d'être nul, et $x \neq 0$ ne contredirait rien.` },
            ],
            ecrit: R`Comme $pn - mq \in \bZ$, $qn \in \bZ$ et $qn \neq 0$, le nombre $x$ est rationnel, ce qui contredit l'hypothèse. Donc $r + x$ n'est pas rationnel. $\square$`,
          },
        ],
        bilan: R`Vous retrouverez ce résultat à la section 1.4, dans la preuve de la densité des nombres irrationnels.`,
      },

      /* ------------------------------------------------------------ 6 */
      {
        type: 'ordre',
        titre: 'Une preuve par induction à remettre en ordre',
        section: '0.1',
        relire: R`Principe d'induction mathématique et exemple sur $1 + 2 + \cdots + n$`,
        consigne: R`Touchez les lignes dans l'ordre pour écrire la démonstration. Deux lignes sont des intruses : laissez-les de côté.`,
        enonce: R`Pour tout entier $n \geq 1$, on a $1 + 3 + 5 + \cdots + (2n - 1) = n^2$. On note $P(n)$ cette égalité.`,
        ordre: ['base', 'hyp', 'ajout', 'carre', 'pim'],
        presente: ['carre', 'tous', 'base', 'suivant', 'pim', 'hyp', 'ajout'],
        lignes: {
          base: { t: R`Si $n = 1$, le membre de gauche vaut $1$ et le membre de droite vaut $1^2 = 1$. Donc $P(1)$ est vrai.`,
            fb: R`La base se vérifie en premier.` },
          hyp: { t: R`Supposons que $P(k)$ est vrai pour un certain entier $k \geq 1$ : $1 + 3 + \cdots + (2k - 1) = k^2$.`,
            fb: R`Dans les notes, l'hypothèse d'induction vient juste après la base.` },
          ajout: { t: R`En ajoutant $2k + 1$ des deux côtés, on obtient $1 + 3 + \cdots + {(2k - 1)} + {(2k + 1)} = k^2 + 2k + 1$.`,
            fb: R`Cette ligne part de l'égalité $P(k)$ : il faut d'abord la supposer.` },
          carre: { t: R`Or $k^2 + 2k + 1 = (k + 1)^2$. Donc $P(k + 1)$ est vrai.`,
            fb: R`Cette ligne termine un calcul qui doit apparaître avant elle.` },
          pim: { t: R`Par le principe d'induction mathématique, $P(n)$ est vrai pour tout entier $n \geq 1$.`,
            fb: R`C'est la conclusion : elle demande la base et l'hérédité.` },
        },
        pieges: {
          tous: { t: R`Supposons que $P(k)$ est vrai pour tout entier $k \geq 1$.`,
            fb: R`On supposerait exactement ce qu'il faut démontrer. L'hypothèse d'induction porte sur un certain entier $k$, fixé mais arbitraire.` },
          suivant: { t: R`Supposons que $P(k + 1)$ est vrai.`,
            fb: R`$P(k + 1)$ est le but de l'étape d'induction : on le démontre, on ne le suppose pas.` },
        },
        aussi: [
          { ordre: ['hyp', 'ajout', 'carre', 'base', 'pim'], fb: R`La logique est correcte : on peut démontrer l'hérédité avant la base. L'usage, dans les notes, est de commencer par la base.` },
        ],
        bilan: R`Le premier domino tombe (la base), et chaque domino qui tombe entraîne le suivant (l'hérédité).`,
      },

      /* ------------------------------------------------------------ 7 */
      {
        type: 'choix',
        titre: 'Un calcul d\'ensembles',
        section: '0.2',
        relire: R`Définition 0.11 : union, intersection, complément et différence`,
        consigne: R`Faites le calcul, puis choisissez la bonne réponse.`,
        enonce: R`Dans l'ensemble universel $U = \{1, 2, 3, 4, 5, 6, 7, 8\}$, soient $A = \{1, 2, 3, 5, 8\}$ et $B = \{2, 3, 5, 7\}$. Que vaut $A^c \cup (A \cap B)$ ?`,
        options: [
          { t: R`$\{2, 3, 5\}$`, fb: R`C'est $A \cap B$. Il reste à faire l'union avec $A^c$.` },
          { t: R`$\varnothing$`, fb: R`C'est l'intersection de $A^c$ et de $A \cap B$. On demande leur union.` },
          { t: R`$\{1, 4, 6, 7, 8\}$`, fb: R`C'est $(A \cap B)^c$. Ici, le complément porte seulement sur $A$.` },
          { ok: true, t: R`$\{2, 3, 4, 5, 6, 7\}$` },
          { t: R`$\{4, 6, 7\}$`, fb: R`C'est $A^c$. Il reste à faire l'union avec $A \cap B$.` },
          { t: R`$\{1, 8\}$`, fb: R`C'est $A \setminus B$, c'est-à-dire les éléments de $A$ qui ne sont pas dans $B$.` },
        ],
        bilan: R`On a $A^c = \{4, 6, 7\}$ et $A \cap B = \{2, 3, 5\}$, donc $A^c \cup (A \cap B) = \{2, 3, 4, 5, 6, 7\}$.`,
      },

      /* ------------------------------------------------------------ 8 */
      {
        type: 'venn',
        titre: 'Des diagrammes de Venn à colorier',
        section: '0.2',
        relire: R`Définition 0.11, théorème 0.4 (distributivité) et théorème 0.5 (lois de De Morgan)`,
        consigne: R`Dans chaque diagramme, touchez toutes les régions qui forment l'ensemble demandé. L'extérieur des cercles est aussi une région.`,
        diagrammes: [
          { formule: R`$A^c \cap B^c$`, ensembles: 2, ok: ['U'],
            fb: {
              A: R`Un élément de cette région est dans $A$, donc il n'est pas dans $A^c$.`,
              B: R`Un élément de cette région est dans $B$, donc il n'est pas dans $B^c$.`,
              AB: R`Un élément de cette région est dans $A$, donc il n'est pas dans $A^c$.`,
            } },
          { formule: R`$A \cap (B \cup C)$`, ensembles: 3, ok: ['AB', 'AC', 'ABC'],
            fb: {
              U: R`Un élément de l'extérieur n'est dans aucun des trois ensembles.`,
              A: R`Un élément de cette région n'est ni dans $B$ ni dans $C$, donc il n'est pas dans $B \cup C$.`,
              B: R`Un élément de cette région n'est pas dans $A$.`,
              C: R`Un élément de cette région n'est pas dans $A$.`,
              BC: R`Un élément de cette région n'est pas dans $A$.`,
            } },
        ],
        bilan: R`Le premier diagramme illustre une loi de De Morgan : $A^c \cap B^c = (A \cup B)^c$. Le second illustre la distributivité : $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$.`,
      },

      /* ------------------------------------------------------------ 9 */
      {
        type: 'vf',
        titre: R`Appartenir ou être inclus ?`,
        section: '0.2',
        relire: R`Définitions 0.7 à 0.9 et ensemble puissance`,
        consigne: R`Soit $A = \{1, 2, 3\}$. Chaque énoncé est-il vrai ou faux ?`,
        items: [
          { t: R`$\{2\} \in A$`, ok: false, fb: R`Les éléments de $A$ sont $1$, $2$ et $3$. L'ensemble $\{2\}$ n'est pas l'un d'eux.` },
          { t: R`$\{2\} \subseteq A$`, ok: true, fb: R`Le seul élément de $\{2\}$ est $2$, et $2 \in A$.` },
          { t: R`$\varnothing \subseteq A$`, ok: true, fb: R`L'ensemble vide est un sous-ensemble de tout ensemble : il n'a aucun élément qui pourrait ne pas être dans $A$.` },
          { t: R`$\varnothing \in A$`, ok: false, fb: R`$\varnothing$ est un sous-ensemble de $A$, mais il ne figure pas parmi ses éléments $1$, $2$ et $3$.` },
          { t: R`$\{1, 3\} \in \cP(A)$`, ok: true, fb: R`Les éléments de $\cP(A)$ sont les sous-ensembles de $A$, et $\{1, 3\} \subseteq A$.` },
          { t: R`$\cP(A)$ possède $6$ éléments.`, ok: false, fb: R`Si $\# A = n$, alors $\# \cP(A) = 2^n$. Ici, $n = 3$.` },
        ],
        bilan: R`Le symbole $\in$ relie un élément à un ensemble ; le symbole $\subseteq$ relie deux ensembles. En particulier, $B \subseteq A$ équivaut à $B \in \cP(A)$.`,
      },

      /* ------------------------------------------------------------ 10 */
      {
        type: 'preuve',
        titre: 'Une preuve complète : montrer une inclusion',
        section: '0.2',
        relire: R`Définitions 0.9 et 0.11, preuve du théorème 0.3`,
        consigne: R`Identifiez les hypothèses et le but, puis choisissez chaque étape de la démonstration.`,
        enonce: R`Soient $A$ et $B$ des sous-ensembles d'un ensemble universel $U$. Si $A \cup B = B$, alors $A \subseteq B$.`,
        cadre: {
          hyp: [R`$A$ et $B$ sont des sous-ensembles de $U$`, R`$A \cup B = B$`],
          pieges: [
            { t: R`$A \subseteq B$`, fb: R`C'est la conclusion.` },
            { t: R`$x \in A$`, fb: R`L'énoncé ne parle d'aucun $x$. C'est la démonstration qui l'introduira.` },
          ],
          but: R`$A \subseteq B$, c'est-à-dire : $\forall x \in U$, $x \in A \Rightarrow x \in B$`,
          autres: [
            { t: R`$B \subseteq A$, c'est-à-dire : $\forall x \in U$, $x \in B \Rightarrow x \in A$`, fb: R`C'est l'autre inclusion. Relisez la conclusion de l'énoncé.` },
            { t: R`$A = B$`, fb: R`L'énoncé n'affirme pas l'égalité : avec $A = \{1\}$ et $B = \{1, 2\}$, on a bien $A \cup B = B$.` },
          ],
        },
        etapes: [
          {
            q: R`Comment commence une preuve d'inclusion ?`,
            options: [
              { t: R`Prenons, par exemple, $A = \{1\}$ et $B = \{1, 2\}$.`, fb: R`Un exemple ne démontre pas un énoncé qui porte sur tous les ensembles $A$ et $B$.` },
              { ok: true, t: R`Soit $x \in A$ arbitraire. Montrons que $x \in B$.` },
              { t: R`Soit $x \in B$ arbitraire. Montrons que $x \in A$.`, fb: R`On démontrerait $B \subseteq A$. On part d'un élément du premier ensemble, ici $A$.` },
            ],
            ecrit: R`Soit $x \in A$ arbitraire. Montrons que $x \in B$.`,
          },
          {
            q: R`On sait que $x \in A$. Que peut-on en déduire ?`,
            options: [
              { t: R`$x \in A \cap B$, par définition de l'intersection.`, fb: R`Il faudrait déjà savoir que $x \in B$, et c'est ce qu'on veut montrer.` },
              { t: R`$x \in B$, car $A \subseteq B$.`, fb: R`On utiliserait la conclusion pour la démontrer.` },
              { ok: true, t: R`$x \in A \cup B$, par définition de l'union.` },
            ],
            ecrit: R`Comme $x \in A$, on a $x \in A \cup B$ par définition de l'union.`,
          },
          {
            q: R`On sait maintenant que $x \in A \cup B$. Et ensuite ?`,
            options: [
              { ok: true, t: R`$x \in B$, car $A \cup B = B$ par hypothèse.` },
              { t: R`$x \in B$, car tout élément de $A \cup B$ est dans $B$, peu importe $A$ et $B$.`, fb: R`C'est faux en général : $x \in A \cup B$ signifie $x \in A$ ou $x \in B$. Il faut utiliser l'hypothèse $A \cup B = B$.` },
              { t: R`$x \in A$ et $x \in B$, par définition de l'union.`, fb: R`L'union correspond à « ou ». C'est l'intersection qui correspond à « et ».` },
            ],
            ecrit: R`Or $A \cup B = B$ par hypothèse, donc $x \in B$.`,
          },
          {
            q: R`Comment conclure ?`,
            options: [
              { t: R`Donc $A = B$.`, fb: R`On a montré une seule inclusion. L'égalité demanderait aussi $B \subseteq A$.` },
              { t: R`Il reste à montrer que $B \subseteq A$.`, fb: R`Ce n'est pas demandé, et c'est faux en général.` },
              { ok: true, t: R`Comme $x \in A$ était arbitraire, $A \subseteq B$.` },
            ],
            ecrit: R`Comme $x \in A$ était arbitraire, on conclut que $A \subseteq B$. $\square$`,
          },
        ],
        bilan: R`La réciproque, « si $A \subseteq B$, alors $A \cup B = B$ », est un exercice de la section 0.2 : à vous de la rédiger ! Les deux énoncés réunis donnent $A \subseteq B \Leftrightarrow A \cup B = B$.`,
      },
    ],
  });
})();
