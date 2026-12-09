---
page_title: "Atelier des preuves — Pierre-Olivier Parisé"
nav: "teaching"
wide: true
---

<article>
<p class="retour-cours"><a href="mpu1054.html#Activites" title="MPU1054 – page du cours (applications et activités)">← Retour aux activités du cours MPU1054</a></p>
<h1 id="AtelierPreuves">Atelier des preuves</h1>
<p class="subtitle">Démontrer pas à pas les résultats des chapitres 1 à 4 et leurs exercices théoriques : les hypothèses, le but, puis chaque idée mise à l’épreuve.</p>

<div class="app-barre">
<details class="app-aide">
<summary>Mode d’emploi</summary>
<div class="app-aide-contenu">
<p>
	Chaque niveau reprend une démonstration des notes de cours des chapitres 1 (intégrale de Riemann), 2 (suites de fonctions), 3 (séries numériques) et 4 (séries de fonctions, séries de puissances et séries de Taylor), ou un exercice théorique de ces sections. Il commence comme une démonstration au propre : on coche les hypothèses de l’énoncé, parmi quelques pièges, puis on choisit ce qu’il faut démontrer ; les deux s’inscrivent en tête de la démonstration. Pour un énoncé « si et seulement si » démontré un sens à la fois, on le refait au début de chaque sens, car les hypothèses changent : on suppose le côté gauche de l’équivalence pour démontrer le sens (⇒), le côté droit pour le sens (⇐). Viennent ensuite les étapes de la preuve : à chaque étape, on propose une idée, et un moteur répond oui ou non, en expliquant pourquoi. La démonstration s’écrit à gauche, comme dans les notes, à mesure qu’on avance. Il y a trois sortes d’étapes :
</p>
<ul>
	<li>
		<strong>choisir une idée</strong> parmi quelques-unes : chaque idée reçoit un verdict expliqué, souvent avec un contre-exemple, et certaines idées sont justes sans suivre le chemin des notes ;
	</li>
	<li>
		<strong>écrire une expression</strong>, par exemple le nombre \( q \) de la démonstration du lemme d’Abel ou une majoration du reste \( R_n(x) \) : le moteur la teste sur des centaines de cas tirés au hasard et montre le premier cas qui échoue, comme les tests d’un exercice de programmation ;
	</li>
	<li>
		<strong>remettre une démonstration en ordre</strong> : le moteur vérifie que chaque ligne s’appuie sur ce qui précède et repère les lignes pièges.
	</li>
</ul>
<p>
	Une étape réussie du premier coup rapporte 10 XP, et une preuve terminée sans erreur ni indice vaut trois étoiles. Après deux erreurs, la solution de l’étape peut être affichée. Une preuve terminée s’imprime de deux façons : « Imprimer la preuve » donne la page complète, et « Pour le cahier » donne la démonstration seule, dans un cadre à découper et à coller dans l’espace prévu des notes de cours. La progression reste dans le navigateur : rien n’est envoyé ailleurs. La touche <kbd>?</kbd> affiche l’aide complète dans l’application.
</p>
<p>
	Les tests numériques confirment une affirmation sur de nombreux cas ; ils ne démontrent rien. La justification passe par les idées choisies et par l’ordre des lignes.
</p>
<p>
	<strong>Les 161 niveaux.</strong> Chacun porte le numéro du résultat dans les notes de cours, pour le retrouver facilement, et chacun a son adresse, à projeter en classe ou à donner aux étudiants ; le bouton « Copier le lien » de l’application la donne aussi.
</p>
<ul>
	<li>
		Section 1.1 : <a href="atelier-preuves.html?niveau=riemann-bornee">une fonction Riemann-intégrable est bornée (théorème 1.1)</a>, <a href="atelier-preuves.html?niveau=riemann-constante">les fonctions constantes sont Riemann-intégrables (exercice T1)</a> et <a href="atelier-preuves.html?niveau=riemann-linearite">linéarité de l’intégrale de Riemann (exercice T2)</a> ;
	</li>
	<li>
		Section 1.2 : <a href="atelier-preuves.html?niveau=darboux-encadrement">encadrement par les sommes de Darboux (lemme 1.2)</a>, <a href="atelier-preuves.html?niveau=raffinement">lemme sur les raffinements (lemme 1.3)</a>, <a href="atelier-preuves.html?niveau=deux-partitions">sommes de Darboux de deux partitions quelconques (lemme 1.4)</a>, <a href="atelier-preuves.html?niveau=dirichlet-non-integrable">la fonction de Dirichlet n’est pas intégrable (exemple)</a>, <a href="atelier-preuves.html?niveau=critere-integrabilite">critère d’intégrabilité de Riemann (théorème 1.5)</a>, <a href="atelier-preuves.html?niveau=critere-suites">le critère avec une suite de partitions (corollaire 1.6)</a>, <a href="atelier-preuves.html?niveau=integrale-de-x">\( \int_0^1 x \, dx = \frac{1}{2} \) par les sommes de Darboux (exemple)</a>, <a href="atelier-preuves.html?niveau=riemann-somme-limite">l’intégrale comme limite de sommes de Riemann (corollaire 1.8)</a>, <a href="atelier-preuves.html?niveau=darboux-moins-f">les sommes de Darboux de \( -f \) (exercice T1)</a>, <a href="atelier-preuves.html?niveau=nombre-unique">l’intégrale, seul nombre entre les sommes de Darboux (exercice T2)</a>, <a href="atelier-preuves.html?niveau=darboux-egales-constante">sommes de Darboux égales (exercice T3)</a>, <a href="atelier-preuves.html?niveau=plus-constante">ajouter une constante (exercice T4)</a>, <a href="atelier-preuves.html?niveau=lemme-marques">lemme sur le choix des marques (lemme 1.9, supplément)</a>, <a href="atelier-preuves.html?niveau=theoreme-darboux">théorème de Darboux (théorème 1.10, supplément)</a> et <a href="atelier-preuves.html?niveau=equivalence-riemann-darboux">équivalence des définitions de Riemann et de Darboux (théorème 1.7, supplément)</a> ;
	</li>
	<li>
		Section 1.3 : <a href="atelier-preuves.html?niveau=x-carre-integrable">\( \int_0^1 x^2 \, dx = \frac{1}{3} \) par les sommes de Darboux (exemple)</a>, <a href="atelier-preuves.html?niveau=escalier-integrable">intégrale d’une fonction en escalier (théorème 1.11)</a>, <a href="atelier-preuves.html?niveau=continue-integrable">une fonction continue est intégrable (théorème 1.12)</a>, <a href="atelier-preuves.html?niveau=monotone-integrable">une fonction monotone est intégrable (théorème 1.13)</a>, <a href="atelier-preuves.html?niveau=thomae-integrable">la fonction de Thomae est intégrable (théorème 1.14)</a>, <a href="atelier-preuves.html?niveau=continue-sauf-fini">continue sauf en un nombre fini de points (exercice T1)</a>, <a href="atelier-preuves.html?niveau=modification-fini-direct">modifier un nombre fini de valeurs (exercice T2)</a>, <a href="atelier-preuves.html?niveau=max-min-integrables">maximum et minimum de deux fonctions intégrables (exercice T3)</a> et <a href="atelier-preuves.html?niveau=restrictions-c-b">intégrable sur chaque \( [c, b] \) (exercice T4)</a> ;
	</li>
	<li>
		Section 1.4 : <a href="atelier-preuves.html?niveau=linearite-integrale">linéarité de l’intégrale (théorème 1.17)</a>, <a href="atelier-preuves.html?niveau=modification-fini">modification en un nombre fini de points (corollaire 1.18)</a>, <a href="atelier-preuves.html?niveau=positivite-monotonie">positivité et monotonie de l’intégrale (théorème 1.19)</a>, <a href="atelier-preuves.html?niveau=continue-positive-nulle">fonction continue positive d’intégrale nulle (théorème 1.20)</a>, <a href="atelier-preuves.html?niveau=additivite">additivité de l’intégrale (théorème 1.21)</a>, <a href="atelier-preuves.html?niveau=restriction">restriction à un sous-intervalle (corollaire 1.22)</a>, <a href="atelier-preuves.html?niveau=chasles">relation de Chasles (théorème 1.23)</a>, <a href="atelier-preuves.html?niveau=majoration-integrale">majoration de l’intégrale (théorème 1.24)</a>, <a href="atelier-preuves.html?niveau=continue-par-morceaux">fonctions continues par morceaux (corollaire 1.25)</a>, <a href="atelier-preuves.html?niveau=lemmes-sup-inf">supremums, infimums et sommes de Darboux (exercice T1, lemme 1.15)</a>, <a href="atelier-preuves.html?niveau=linearite-multiple">linéarité : le cas \( c f \) (exercice T2, théorème 1.17)</a>, <a href="atelier-preuves.html?niveau=ecart-integrales">écart entre deux intégrales (exercice T3)</a>, <a href="atelier-preuves.html?niveau=positive-continue-en-c">positive et continue en un point (exercice T4)</a>, <a href="atelier-preuves.html?niveau=theoreme-encadrement">le théorème d’encadrement (exercice T5)</a>, <a href="atelier-preuves.html?niveau=chasles-cas">Chasles dans deux autres ordres (exercice T6, théorème 1.23)</a>, <a href="atelier-preuves.html?niveau=fg-nulle-f-nulle">orthogonale à toutes les fonctions continues (exercice T7)</a>, <a href="atelier-preuves.html?niveau=somme-sur-partition">intégrale et partition (exercice T8)</a> et <a href="atelier-preuves.html?niveau=strictement-positive">une fonction strictement positive a une intégrale strictement positive (exercice T9)</a> ;
	</li>
	<li>
		Section 1.5 : <a href="atelier-preuves.html?niveau=tfc1">théorème fondamental du calcul, première forme (théorème 1.26)</a>, <a href="atelier-preuves.html?niveau=formule-cegep">la formule du cégep (corollaire 1.27)</a>, <a href="atelier-preuves.html?niveau=integrale-indefinie-lipschitz">l’intégrale indéfinie est lipschitzienne (théorème 1.28)</a>, <a href="atelier-preuves.html?niveau=tfc2">théorème fondamental du calcul, deuxième forme (théorème 1.29)</a>, <a href="atelier-preuves.html?niveau=primitive-continue">toute fonction continue possède une primitive (corollaire 1.30)</a>, <a href="atelier-preuves.html?niveau=bornes-variables">dérivée d’une intégrale à bornes variables (théorème 1.31)</a>, <a href="atelier-preuves.html?niveau=theoreme-moyenne">théorème de la moyenne (théorème 1.32)</a>, <a href="atelier-preuves.html?niveau=integrales-egales-nulle">deux intégrales égales (exercice T1)</a>, <a href="atelier-preuves.html?niveau=moyenne-locale">moyenne sur un petit intervalle (exercice T2)</a> et <a href="atelier-preuves.html?niveau=integrale-nulle-zero">intégrale nulle, fonction qui s’annule (exercice T3)</a> ;
	</li>
	<li>
		Section 1.6 : <a href="atelier-preuves.html?niveau=composition">théorème de composition (théorème 1.33)</a>, <a href="atelier-preuves.html?niveau=corollaire-composition">valeur absolue, carré, produit (corollaire 1.34)</a>, <a href="atelier-preuves.html?niveau=changement-variables">changement de variables (théorème 1.35)</a>, <a href="atelier-preuves.html?niveau=integration-parties">intégration par parties (théorème 1.36)</a>, <a href="atelier-preuves.html?niveau=parties-positive-negative">parties positive et négative (exercice T1)</a>, <a href="atelier-preuves.html?niveau=integrale-paire-impaire">fonctions paires et impaires (exercice T2)</a>, <a href="atelier-preuves.html?niveau=dilatation">changement d’échelle (exercice T3)</a>, <a href="atelier-preuves.html?niveau=symetrie-a-plus-b">la symétrie \( x \mapsto a + b - x \) (exercice T4)</a>, <a href="atelier-preuves.html?niveau=integrale-f-primitive">\( \int_a^b f F = \frac{1}{2} \big( F(b)^2 - F(a)^2 \big) \) (exercice T5)</a> et <a href="atelier-preuves.html?niveau=aire-partagee">partager l’aire en deux (exercice T6)</a> ;
	</li>
	<li>
		Section 1.7 : <a href="atelier-preuves.html?niveau=log-derivee">dérivée du logarithme (théorème 1.37)</a>, <a href="atelier-preuves.html?niveau=log-equation">équation fonctionnelle du logarithme (théorème 1.38)</a>, <a href="atelier-preuves.html?niveau=log-bijection">bijectivité du logarithme (théorème 1.39)</a>, <a href="atelier-preuves.html?niveau=exp-proprietes">propriétés de l’exponentielle (théorème 1.40)</a>, <a href="atelier-preuves.html?niveau=notation-ex">la notation \( e^x \) (théorème 1.41)</a>, <a href="atelier-preuves.html?niveau=puissances-reelles">puissances réelles (théorème 1.42)</a>, <a href="atelier-preuves.html?niveau=log-puissance-n">logarithme d’une puissance et d’une racine (exercice T1, théorème 1.38)</a>, <a href="atelier-preuves.html?niveau=caracterisation-exp">caractérisation de l’exponentielle (exercice T2)</a>, <a href="atelier-preuves.html?niveau=log-base-a">logarithme en base \( a \) (exercice T3)</a>, <a href="atelier-preuves.html?niveau=limite-un-plus-un-sur-n">la limite de \( \big( 1 + \frac{1}{n} \big)^n \) (exercice T4)</a>, <a href="atelier-preuves.html?niveau=equation-fonctionnelle-log">les solutions de \( L(xy) = L(x) + L(y) \) (exercice T5)</a>, <a href="atelier-preuves.html?niveau=arcsin-proprietes">propriétés de l’arc sinus (théorème 1.43, démonstration de l’annexe)</a>, <a href="atelier-preuves.html?niveau=arccos-identite">\( \arccos x = \arcsin \sqrt{1 - x^2} \) (théorème 1.45, démonstration de l’annexe)</a> et <a href="atelier-preuves.html?niveau=sinus-proprietes">propriétés du sinus (théorème 1.46, démonstration de l’annexe)</a> ;
	</li>
	<li>
		Section 2.1 : <a href="atelier-preuves.html?niveau=x-sur-n-uniforme">\( \frac{x}{n} \) converge uniformément sur \( [0, 1] \) (exemple)</a>, <a href="atelier-preuves.html?niveau=xn-non-uniforme">\( x^n \) ne converge pas uniformément sur \( [0, 1] \) (exemple)</a>, <a href="atelier-preuves.html?niveau=unif-entraine-simple">la convergence uniforme entraîne la convergence simple (théorème 2.1)</a>, <a href="atelier-preuves.html?niveau=unif-norme">convergence uniforme et norme uniforme (théorème 2.2)</a>, <a href="atelier-preuves.html?niveau=xn-fois-1-moins-x">\( x^n (1 - x) \) converge uniformément sur \( [0, 1] \) (exemple)</a>, <a href="atelier-preuves.html?niveau=cauchy-unif-suites">critère de Cauchy uniforme (théorème 2.3)</a>, <a href="atelier-preuves.html?niveau=somme-xk-sur-k2">\( \sum_{k=1}^n \frac{x^k}{k^2} \) converge uniformément sur \( [-1, 1] \) (exemple)</a>, <a href="atelier-preuves.html?niveau=somme-multiple-unif">somme et multiple de limites uniformes (exercice T1)</a> et <a href="atelier-preuves.html?niveau=bornee-unif">limite uniforme de fonctions bornées (exercice T2)</a> ;
	</li>
	<li>
		Section 2.2 : <a href="atelier-preuves.html?niveau=limite-unif-continue">continuité de la limite uniforme (théorème 2.4)</a>, <a href="atelier-preuves.html?niveau=non-unif-continuite">critère de non-convergence uniforme par la continuité (corollaire 2.5)</a>, <a href="atelier-preuves.html?niveau=unif-continue-limite">limite uniforme de fonctions uniformément continues (exercice T1)</a>, <a href="atelier-preuves.html?niveau=max-limite-unif">le maximum d’une limite uniforme (exercice T2)</a> et <a href="atelier-preuves.html?niveau=lipschitz-limite">limite de fonctions lipschitziennes (exercice T3)</a> ;
	</li>
	<li>
		Section 2.3 : <a href="atelier-preuves.html?niveau=interversion-derivee">interversion de la limite et de la dérivée (théorème 2.6)</a>, <a href="atelier-preuves.html?niveau=log-par-derivees">la série du logarithme (exemple)</a>, <a href="atelier-preuves.html?niveau=hypotheses-interversion">les hypothèses du théorème (exercice T1)</a>, <a href="atelier-preuves.html?niveau=derivees-secondes">dérivées secondes (exercice T2)</a> et <a href="atelier-preuves.html?niveau=derivees-bornees-limite">dérivées bornées (exercice T3)</a> ;
	</li>
	<li>
		Section 2.4 : <a href="atelier-preuves.html?niveau=interversion-integrale">interversion de la limite et de l’intégrale (théorème 2.7)</a>, <a href="atelier-preuves.html?niveau=limite-integrale-n-x2">\( \lim_n \int_0^1 \frac{n}{n + x^2} \, dx \) (exemple)</a>, <a href="atelier-preuves.html?niveau=integrales-indefinies-unif">limite des intégrales et des intégrales indéfinies (corollaire 2.8)</a>, <a href="atelier-preuves.html?niveau=fonction-e">une fonction égale à sa dérivée (théorème 2.10)</a>, <a href="atelier-preuves.html?niveau=suite-croissante-integrales">suite croissante de fonctions intégrables (exercice T1)</a> et <a href="atelier-preuves.html?niveau=en-polynome">les fonctions \( E_n \) sont des polynômes (exercice T2)</a> ;
	</li>
	<li>
		Section 3.1 : <a href="atelier-preuves.html?niveau=terme-general">test du terme général (théorème 3.1)</a>, <a href="atelier-preuves.html?niveau=sommes-bornees">termes positifs et sommes partielles bornées (théorème 3.2)</a>, <a href="atelier-preuves.html?niveau=comparaison">test de comparaison (théorème 3.3)</a>, <a href="atelier-preuves.html?niveau=comparaison-limite">test de comparaison par limite (théorème 3.4)</a>, <a href="atelier-preuves.html?niveau=queue">les premiers termes ne comptent pas (exercice T1)</a>, <a href="atelier-preuves.html?niveau=linearite">linéarité (exercice T2)</a>, <a href="atelier-preuves.html?niveau=carres">la série des carrés (exercice T3)</a>, <a href="atelier-preuves.html?niveau=racines">la série des racines carrées (exercice T4)</a> et <a href="atelier-preuves.html?niveau=moyennes-geometriques">moyennes géométriques (exercice T5)</a> ;
	</li>
	<li>
		Section 3.2 : <a href="atelier-preuves.html?niveau=cauchy-series">critère de Cauchy pour les séries (théorème 3.5)</a>, <a href="atelier-preuves.html?niveau=absolue-converge">la convergence absolue entraîne la convergence (théorème 3.6)</a>, <a href="atelier-preuves.html?niveau=groupement">groupement des termes (théorème 3.7)</a>, <a href="atelier-preuves.html?niveau=rearrangement">réarrangement d’une série absolument convergente (théorème 3.9)</a>, <a href="atelier-preuves.html?niveau=produit-borne">produit par une suite bornée (exercice T1)</a>, <a href="atelier-preuves.html?niveau=carres-divergent">une série convergente dont les carrés divergent (exercice T2)</a>, <a href="atelier-preuves.html?niveau=n-an">des termes négligeables devant \( \frac1n \) (exercice T3)</a> et <a href="atelier-preuves.html?niveau=n2-an">si \( n^2 a_n \) converge (exercice T4)</a> ;
	</li>
	<li>
		Section 3.3 : <a href="atelier-preuves.html?niveau=comparaison-limite-absolue">comparaison par limite, version absolue (théorème 3.10)</a>, <a href="atelier-preuves.html?niveau=test-racine">test de la racine (théorème 3.11)</a>, <a href="atelier-preuves.html?niveau=racine-limite">test de la racine, version limite (corollaire 3.12)</a>, <a href="atelier-preuves.html?niveau=test-quotient">test du quotient (théorème 3.13)</a>, <a href="atelier-preuves.html?niveau=quotient-limite">test du quotient, version limite (corollaire 3.14)</a>, <a href="atelier-preuves.html?niveau=lemme-integrale">intégrales impropres de fonctions positives (lemme 3.15)</a>, <a href="atelier-preuves.html?niveau=test-integrale">test de l’intégrale (théorème 3.16)</a>, <a href="atelier-preuves.html?niveau=reste-racine">majorer le reste : test de la racine (exercice T1)</a> et <a href="atelier-preuves.html?niveau=reste-quotient">majorer le reste : test du quotient (exercice T2)</a> ;
	</li>
	<li>
		Section 3.4 : <a href="atelier-preuves.html?niveau=series-alternees">test des séries alternées (théorème 3.17)</a>, <a href="atelier-preuves.html?niveau=sommation-parties">lemme d’Abel : la sommation par parties (lemme 3.18)</a>, <a href="atelier-preuves.html?niveau=dirichlet">test de Dirichlet (théorème 3.19)</a>, <a href="atelier-preuves.html?niveau=puissances-p-q">diviser par une plus grande puissance de \( n \) (exercice T1)</a> et <a href="atelier-preuves.html?niveau=amortissement">un facteur d’amortissement \( e^{-nt} \) (exercice T2)</a> ;
	</li>
	<li>
		Section 4.1 : <a href="atelier-preuves.html?niveau=continuite-somme">continuité de la somme (théorème 4.1)</a>, <a href="atelier-preuves.html?niveau=integration-terme">intégration terme à terme (théorème 4.2)</a>, <a href="atelier-preuves.html?niveau=derivation-terme">dérivation terme à terme (théorème 4.3)</a>, <a href="atelier-preuves.html?niveau=cauchy-uniforme">critère de Cauchy pour les séries de fonctions (théorème 4.4)</a>, <a href="atelier-preuves.html?niveau=terme-general-uniforme">test du terme général, version uniforme (corollaire 4.5)</a>, <a href="atelier-preuves.html?niveau=test-m">test \( M \) de Weierstrass (théorème 4.6)</a>, <a href="atelier-preuves.html?niveau=serie-logarithme">la série du logarithme (exemple)</a> et <a href="atelier-preuves.html?niveau=derivee-sinus-n3">dériver \( \sum \frac{\sin (nx)}{n^3} \) (exemple)</a> ;
	</li>
	<li>
		Section 4.2 : <a href="atelier-preuves.html?niveau=abel">lemme d’Abel (lemme 4.7)</a>, <a href="atelier-preuves.html?niveau=rayon">existence et unicité du rayon de convergence (théorème 4.8)</a>, <a href="atelier-preuves.html?niveau=racine">formule de la racine (proposition 4.9)</a>, <a href="atelier-preuves.html?niveau=quotient">formule du quotient (exercice T1, proposition 4.10)</a>, <a href="atelier-preuves.html?niveau=uniforme">convergence uniforme (théorème 4.11)</a>, <a href="atelier-preuves.html?niveau=continuite">continuité et intégration terme à terme (théorème 4.12)</a>, <a href="atelier-preuves.html?niveau=serie-derivee">lemme de la série dérivée, cas \( R &gt; R' \) (lemme 4.13)</a>, <a href="atelier-preuves.html?niveau=serie-derivee-t2">cas \( R &lt; R' \) (exercice T2, lemme 4.13)</a>, <a href="atelier-preuves.html?niveau=derivation">dérivation terme à terme (théorème 4.14)</a>, <a href="atelier-preuves.html?niveau=ordres-superieurs">dérivées d’ordre supérieur (corollaire 4.15)</a> et <a href="atelier-preuves.html?niveau=unicite">unicité (théorème 4.16)</a> ;
	</li>
	<li>
		Section 4.3 : <a href="atelier-preuves.html?niveau=convergence-taylor">convergence de la série de Taylor (théorème 4.18)</a>, <a href="atelier-preuves.html?niveau=sinus">le sinus (exemple)</a>, <a href="atelier-preuves.html?niveau=exponentielle">l’exponentielle (exemple)</a>, <a href="atelier-preuves.html?niveau=binome">le binôme généralisé (exemple)</a>, <a href="atelier-preuves.html?niveau=taylor">théorème de Taylor (théorème 4.17, démonstration de l’annexe)</a>, <a href="atelier-preuves.html?niveau=paire">fonction paire (exercice T1)</a> et <a href="atelier-preuves.html?niveau=derivees-bornees">dérivées bornées (exercice T2)</a>.
	</li>
</ul>

<p class="rd-credit">
	Application en HTML, CSS et JavaScript, créée avec l’aide de Claude (Anthropic) à partir des notes du cours. Les formules sont composées avec KaTeX.
</p>
</div>
</details>
<button type="button" class="app-plein-ecran" data-plein-ecran="app-atelier" title="Afficher l’activité en plein écran" hidden>⛶&nbsp;Plein écran</button>
</div>

<div class="app-cadre ecran" data-hauteur-etroit>
<iframe id="app-atelier" src="../apps/atelier-preuves/index.html?embed=1" title="Atelier des preuves, activité du cours MPU1054" allow="clipboard-write" allowfullscreen></iframe>
</div>

<script>
	// Une adresse comme atelier-preuves.html?niveau=abel ouvre directement ce niveau.
	// C'est aussi l'adresse que donne « Copier le lien » dans l'application.
	(function () {
		var niveau = new URLSearchParams(location.search).get('niveau');
		if (!niveau || !/^[a-z0-9-]{1,40}$/.test(niveau)) return;
		var cadre = document.getElementById('app-atelier');
		cadre.setAttribute('src', cadre.getAttribute('src') + '#' + niveau);
	})();
</script>
</article>
