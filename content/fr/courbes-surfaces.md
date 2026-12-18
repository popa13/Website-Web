---
page_title: "Courbes et surfaces paramétrées — Pierre-Olivier Parisé"
nav: "teaching"
wide: true
---

<article>
<p class="retour-cours"><a href="map1007.html#Applications" title="MAP1007 – page du cours (applications et activités)">← Retour à la page du cours MAP1007</a></p>
<h1 id="CourbesSurfaces">Courbes et surfaces paramétrées</h1>
<p class="subtitle">Les fonctions vectorielles : vecteurs tangent, normal et binormal, courbure et longueur d’arc ; les surfaces paramétrées, leurs courbes de grille, le plan tangent et l’aire (sections 8.2 à 8.4, 10.1 et 10.2).</p>

<div class="app-barre">
<details class="app-aide">
<summary>Mode d’emploi</summary>
<div class="app-aide-contenu">
<p>
	L’application compte deux onglets :
</p>
<ul>
	<li>
		<strong>Courbe paramétrée</strong> : le point \( \vec{r}(t_0) \) parcourt la courbe (bouton ▶) avec le trièdre de Frenet \( \vec{T} \), \( \vec{N} \), \( \vec{B} \) et le cercle osculateur de rayon \( 1/\kappa \). À droite, la courbure \( \kappa(t) \) et la vitesse scalaire \( \|\vec{r}\,'(t)\| \), dont l’aire est la longueur d’arc. La case <strong>Vitesse et accélération</strong> ajoute les vecteurs de la section 8.4 ;
	</li>
	<li>
		<strong>Surface paramétrée</strong> : la surface \( \vec{r}(u, v) \) avec ses courbes de grille \( u = \text{cte} \) (en rouge) et \( v = \text{cte} \) (en bleu), les vecteurs tangents \( \vec{r}_u \) et \( \vec{r}_v \), la normale \( \vec{r}_u \times \vec{r}_v \), le plan tangent et son équation, et l’aire \( \iint_D \|\vec{r}_u \times \vec{r}_v\|\,dA \). On glisse le point dans le domaine des paramètres, à droite.
	</li>
</ul>
<p>On fait tourner une vue 3D au doigt ou à la souris ; la molette la rapproche et un double-clic la recadre. Les exemples des diapositives et du manuel sont classés par section et s’ouvrent d’un clic ; on peut aussi taper ses propres expressions (<code>x^2</code>, <code>sqrt(x)</code>, <code>e^(x y)</code>, <code>sin(t)</code>, <code>pi</code>). Les touches <kbd>1</kbd> à <kbd>4</kbd> changent d’onglet et <kbd>Espace</kbd> lance l’animation.</p>
<p class="rd-credit">
	Application en HTML, CSS et JavaScript (rendu 3D en WebGL), créée avec l’aide de Claude (Anthropic). Les formules sont composées avec KaTeX.
</p>
</div>
</details>
<button type="button" class="app-plein-ecran" data-plein-ecran="app-courbes-surfaces" title="Afficher l’application en plein écran" hidden>⛶&nbsp;Plein écran</button>
</div>

<div class="app-cadre ecran" data-hauteur-etroit>
<iframe id="app-courbes-surfaces" src="../apps/courbes-surfaces/index.html?lang=fr&amp;embed=1" title="Courbes et surfaces paramétrées, application interactive" allow="clipboard-write; fullscreen" allowfullscreen></iframe>
</div>
</article>
