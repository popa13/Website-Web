---
page_title: "Champs vectoriels et théorème de Green — Pierre-Olivier Parisé"
nav: "teaching"
wide: true
---

<article>
<p class="retour-cours"><a href="map1007.html#Applications" title="MAP1007 – page du cours (applications et activités)">← Retour à la page du cours MAP1007</a></p>
<h1 id="ChampsVectoriels">Champs vectoriels et théorème de Green</h1>
<p class="subtitle">Les champs de vecteurs du plan, les intégrales curvilignes (le travail d’une force), les champs conservatifs et le théorème de Green (sections 9.1 à 9.4).</p>

<div class="app-barre">
<details class="app-aide">
<summary>Mode d’emploi</summary>
<div class="app-aide-contenu">
<p>
	L’application dessine un champ \( \vec{F} = P\,\vec{\imath} + Q\,\vec{\jmath} \) par des flèches (point initial en \( (x, y) \), du vert pâle au vert foncé selon la norme) et par un écoulement de particules. Elle compte quatre onglets, chacun avec une seule image :
</p>
<ul>
	<li>
		<strong>Le champ</strong> : un clic place une sonde, qui donne \( \vec{F} \) en ce point. Le curseur <strong>flèches</strong> règle leur nombre, et leur longueur est proportionnelle à \( \|\vec{F}\| \) ou la même pour toutes (la couleur donne alors la norme, selon la légende) ;
	</li>
	<li>
		<strong>Le travail</strong> : une particule parcourt la courbe \( C : \vec{r}(t) \). La courbe est verte où \( \vec{F} \cdot \vec{T} > 0 \) et rouge où \( \vec{F} \cdot \vec{T} < 0 \) ; le panneau donne l’intégrande \( \vec{F}(\vec{r}(t)) \cdot \vec{r}\,'(t) \), le travail \( W \) et le travail accumulé \( W(t) \) au point où est la particule ;
	</li>
	<li>
		<strong>Conservatif ?</strong> : le travail \( W_1 \) et \( W_2 \) sur deux chemins de \( A \) à \( B \) (points à glisser), le test \( \partial P / \partial y = \partial Q / \partial x \), le rotationnel en couleur de fond et, si \( \vec{F} = \nabla f \), le potentiel \( f \) et ses courbes de niveau ;
	</li>
	<li>
		<strong>Théorème de Green</strong> : une courbe fermée \( C \) (paramétrée ou polygone) et la région \( D \) qu’elle délimite, colorée selon le rotationnel. Les petites cellules tournent dans le sens antihoraire quand le rotationnel est positif ; le panneau compare la circulation le long de \( C \) et \( \iint_D (Q_x - P_y)\,dA \). Le bouton « Inverser le sens » montre le rôle de l’orientation.
	</li>
</ul>
<p>On fait tourner une vue 3D au doigt ou à la souris ; la molette la rapproche et un double-clic la recadre. Les exemples des diapositives et du manuel sont classés par section et s’ouvrent d’un clic ; on peut aussi taper ses propres expressions (<code>x^2</code>, <code>sqrt(x)</code>, <code>e^(x y)</code>, <code>sin(t)</code>, <code>pi</code>). Les touches <kbd>1</kbd> à <kbd>4</kbd> changent d’onglet et <kbd>Espace</kbd> lance l’animation.</p>
<p class="rd-credit">
	Application en HTML, CSS et JavaScript (rendu 3D en WebGL), créée avec l’aide de Claude (Anthropic). Les formules sont composées avec KaTeX.
</p>
</div>
</details>
<button type="button" class="app-plein-ecran" data-plein-ecran="app-champs-vectoriels" title="Afficher l’application en plein écran" hidden>⛶&nbsp;Plein écran</button>
</div>

<div class="app-cadre ecran" data-hauteur-etroit>
<iframe id="app-champs-vectoriels" src="../apps/champs-vectoriels/index.html?lang=fr&amp;embed=1" title="Champs vectoriels et théorème de Green, application interactive" allow="clipboard-write; fullscreen" allowfullscreen></iframe>
</div>
</article>
