---
page_title: "Atelier des preuves — Pierre-Olivier Parisé"
nav: "teaching"
wide: true
---

<article>
<p class="retour-cours"><a href="mpu1054.html#Activites" title="MPU1054 – page du cours (applications et activités)">← Retour aux activités du cours MPU1054</a></p>
<h1 id="AtelierPreuves">Atelier des preuves</h1>
<p class="subtitle">Démontrer pas à pas les résultats des chapitres 3 et 4 et leurs exercices théoriques : les hypothèses, le but, puis chaque idée mise à l’épreuve.</p>

<div class="app-barre">
<details class="app-aide">
<summary>Mode d’emploi</summary>
<div class="app-aide-contenu">
<p>
	Chaque niveau reprend une démonstration des notes de cours des chapitres 3 (séries numériques) et 4 (séries de fonctions, séries de puissances et séries de Taylor), ou un exercice théorique de ces sections. Il commence comme une démonstration au propre : on coche les hypothèses de l’énoncé, parmi quelques pièges, puis on choisit ce qu’il faut démontrer ; les deux s’inscrivent en tête de la démonstration. Pour un énoncé « si et seulement si » démontré un sens à la fois, on le refait au début de chaque sens, car les hypothèses changent : on suppose le côté gauche de l’équivalence pour démontrer le sens (⇒), le côté droit pour le sens (⇐). Viennent ensuite les étapes de la preuve : à chaque étape, on propose une idée, et un moteur répond oui ou non, en expliquant pourquoi. La démonstration s’écrit à gauche, comme dans les notes, à mesure qu’on avance. Il y a trois sortes d’étapes :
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
	Une étape réussie du premier coup rapporte 10 XP, et une preuve terminée sans erreur ni indice vaut trois étoiles. Après deux erreurs, la solution de l’étape peut être affichée. Une preuve terminée peut être imprimée pour le cahier de notes. La progression reste dans le navigateur : rien n’est envoyé ailleurs. La touche <kbd>?</kbd> affiche l’aide complète dans l’application.
</p>
<p>
	Les tests numériques confirment une affirmation sur de nombreux cas ; ils ne démontrent rien. La justification passe par les idées choisies et par l’ordre des lignes.
</p>
<p>
	<strong>Les 57 niveaux.</strong> Chacun porte le numéro du résultat dans les notes de cours, pour le retrouver facilement, et chacun a son adresse, à projeter en classe ou à donner aux étudiants ; le bouton « Copier le lien » de l’application la donne aussi.
</p>
<ul>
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
