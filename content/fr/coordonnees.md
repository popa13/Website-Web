---
page_title: "Coordonnées et changements de variables — Pierre-Olivier Parisé"
nav: "teaching"
wide: true
---

<article>
<p class="retour-cours"><a href="map1007.html#Applications" title="MAP1007 – page du cours (applications et activités)">← Retour à la page du cours MAP1007</a></p>
<h1 id="Coordonnees">Coordonnées et changements de variables</h1>
<p class="subtitle">Les coordonnées cylindriques et sphériques, les surfaces de coordonnées, les régions et les intégrales triples, les transformations du plan et le jacobien (sections 6.4 et 7.2 à 7.5).</p>

<div class="app-barre">
<details class="app-aide">
<summary>Mode d’emploi</summary>
<div class="app-aide-contenu">
<p>
	L’application compte quatre onglets ; le sélecteur <strong>Cylindriques | Sphériques</strong> choisit le système de coordonnées des trois premiers :
</p>
<ul>
	<li>
		<strong>Le point</strong> : les coordonnées \( (r, \theta, z) \) ou \( (\rho, \theta, \phi) \) d’un point, avec leur construction en 3D, la vue de dessus (l’angle \( \theta \)) et le demi-plan vertical qui contient le point (la hauteur \( z \) ou l’angle \( \phi \)). Le calcul est rédigé comme dans les diapositives, en valeurs exactes : on peut taper <code>2sqrt(3)</code> ou <code>7pi/4</code>, ou glisser le point dans les vues 2D ;
	</li>
	<li>
		<strong>Surfaces de coordonnées</strong> : le cylindre \( r = a \), le demi-plan \( \theta = b \) et le plan \( z = c \), ou la sphère \( \rho = a \), le demi-plan \( \theta = b \) et le cône \( \phi = c \), avec leurs équations cartésiennes. Elles se coupent au point, et deux d’entre elles se coupent le long d’une courbe où une seule coordonnée varie ;
	</li>
	<li>
		<strong>Régions et intégrales</strong> : une région décrite par des bornes (qui peuvent dépendre des autres variables, comme \( 0 \le \rho \le \cos\phi \)), sa coupe par un demi-plan \( \theta = \theta_0 \) et l’intégrale triple avec le jacobien \( r \) ou \( \rho^2 \sin\phi \). Le curseur \( \tilde{E} \to E \) déforme la boîte de l’espace des coordonnées en la région, et le bouton ▶ de \( \theta_0 \) construit le solide par révolution ;
	</li>
	<li>
		<strong>Transformations du plan</strong> : une transformation \( x = x(u, v) \), \( y = y(u, v) \) (ou les coordonnées polaires), l’image de la région et de sa grille, le jacobien et l’intégrale double. La petite cellule verte, qu’on glisse dans le plan \( uv \), a une image d’aire voisine de \( |\mathcal{J}|\,\Delta u\,\Delta v \).
	</li>
</ul>
<p>
	Les volumes et les aires sont calculés numériquement et reconnus exactement quand ce sont des fractions, des multiples de \( \pi \) ou des racines.
</p>
<p>On fait tourner une vue 3D au doigt ou à la souris ; la molette la rapproche et un double-clic la recadre. Les exemples des diapositives et du manuel sont classés par section et s’ouvrent d’un clic ; on peut aussi taper ses propres expressions (<code>x^2</code>, <code>sqrt(x)</code>, <code>e^(x y)</code>, <code>sin(t)</code>, <code>pi</code>). Les touches <kbd>1</kbd> à <kbd>4</kbd> changent d’onglet et <kbd>Espace</kbd> lance l’animation.</p>
<p class="rd-credit">
	Application en HTML, CSS et JavaScript (rendu 3D en WebGL), créée avec l’aide de Claude (Anthropic). Les formules sont composées avec KaTeX.
</p>
</div>
</details>
<button type="button" class="app-plein-ecran" data-plein-ecran="app-coordonnees" title="Afficher l’application en plein écran" hidden>⛶&nbsp;Plein écran</button>
</div>

<div class="app-cadre ecran" data-hauteur-etroit>
<iframe id="app-coordonnees" src="../apps/coordonnees/index.html?lang=fr&amp;embed=1" title="Coordonnées et changements de variables, application interactive" allow="clipboard-write; fullscreen" allowfullscreen></iframe>
</div>
</article>
