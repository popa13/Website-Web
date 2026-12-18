---
page_title: "Plan tangent et gradient — Pierre-Olivier Parisé"
nav: "teaching"
wide: true
---

<article>
<p class="retour-cours"><a href="map1007.html#Applications" title="MAP1007 – page du cours (applications et activités)">← Retour à la page du cours MAP1007</a></p>
<h1 id="PlanTangent">Plan tangent et gradient</h1>
<p class="subtitle">Les dérivées partielles et le plan tangent construits pas à pas, les approximations de Taylor, la dérivée directionnelle et le gradient, le champ de gradients et les courbes de niveau (sections 4.1 à 4.5 et 9.1).</p>

<div class="app-barre">
<details class="app-aide">
<summary>Mode d’emploi</summary>
<div class="app-aide-contenu">
<p>
	L’application trace en 3D le graphe d’une fonction \( z = f(x, y) \). Elle compte quatre onglets ; dans les trois premiers, les boutons <strong>Étape</strong> (ou les flèches du clavier, ou une télécommande) construisent la figure pas à pas :
</p>
<ul>
	<li>
		<strong>Dérivées partielles</strong> : la construction de \( f_x(a, b) \) ou de \( f_y(a, b) \). Le point \( P(a, b, f(a, b)) \) ; on fixe \( y = b \) : le plan vertical \( y = b \) ; la trace \( C_1 \), graphe de la fonction d’une variable \( g(x) = f(x, b) \) (la partie du graphe devant le plan s’efface pour la montrer) ; un point \( Q(a + h, b, f(a + h, b)) \) et la sécante \( PQ \), de pente \( \Delta z / h \) ; puis \( Q \to P \) quand \( h \to 0 \) (les sécantes parcourues restent, pâles, et leurs pentes s’affichent dans le panneau) et enfin la tangente \( T_1 \), de pente \( f_x(a, b) = g'(a) \). Le panneau donne \( g(x) \), \( g'(x) \) et la règle : on dérive par rapport à \( x \) en considérant \( y \) comme une constante ;
	</li>
	<li>
		<strong>Plan tangent</strong> : la trace \( C_1 \) (dans le plan \( y = b \)) et sa tangente \( T_1 \), de pente \( f_x(a, b) \) ; la trace \( C_2 \) (dans le plan \( x = a \)) et sa tangente \( T_2 \), de pente \( f_y(a, b) \) ; puis le plan tangent, le plan qui contient \( T_1 \) et \( T_2 \) : ses vecteurs directeurs \( \langle 1, 0, f_x(a, b) \rangle \) et \( \langle 0, 1, f_y(a, b) \rangle \) donnent un vecteur normal et son équation. À la dernière étape, le <strong>zoom</strong> rapproche la fenêtre de \( P \) : le graphe se confond avec son plan tangent. La case <strong>Ordre 2</strong> ajoute l’approximation de Taylor d’ordre 2 ;
	</li>
	<li>
		<strong>Dérivée directionnelle</strong> : deux vues, au choix (boutons <strong>3D</strong> et <strong>2D (xy)</strong> en haut à droite de l’image, ou touche <kbd>V</kbd>). En 3D, la même construction pas à pas : le point \( P \), la direction \( \vec{u} = (\cos\theta, \sin\theta) \) (tracée dans le plan \( xy \), au niveau des axes, au point \( (a, b) \) sous \( P \) ; \( \nabla f \) s’y ajoute à la dernière étape), le plan vertical qui passe par \( P \) dans cette direction, la courbe \( C \) où il coupe le graphe, un point \( Q \) de \( C \) et la sécante \( PQ \), de pente \( \Delta z / h \), puis \( Q \to P \) quand \( h \to 0 \) (les sécantes parcourues restent, pâles, et leurs pentes s’affichent dans le panneau) et enfin la tangente, de pente \( D_{\vec{u}} f(a, b) \). La vue <strong>2D (xy)</strong> montre les courbes de niveau, \( \nabla f \), perpendiculaire à la courbe de niveau qui passe par \( (a, b) \), et \( \vec{u} \) (on glisse sa pointe pour choisir n’importe quelle direction) ; le panneau donne \( D_{\vec{u}} f = \nabla f \cdot \vec{u} = \|\nabla f\| \cos\alpha \) ;
	</li>
	<li>
		<strong>Champ de gradients</strong> : le graphe de \( f \) (son opacité se règle avec un curseur : ce qui est derrière lui est voilé, ce qui est devant reste net) au-dessus du plan \( xy \), où sont tracés les courbes de niveau \( f = c \) (écart \( \Delta c \) réglable) et les flèches du champ \( \nabla f(x, y) \) (leur nombre est réglable ; leur longueur est proportionnelle à \( \|\nabla f\| \) ou la même pour toutes). Les flèches sont perpendiculaires aux courbes de niveau et montrent où \( f \) augmente le plus vite. La case <strong>Particules</strong> lance des particules qui suivent le champ, comme l’écoulement des champs de vecteurs du chapitre 9 : elles traversent les courbes de niveau à angle droit et montent vers les grandes valeurs de \( f \). Quand on fait monter la caméra au-dessus du graphe, ou avec le bouton <strong>Vue de dessus</strong>, le graphe s’aplatit sur le plan et devient une carte de couleurs : la même image passe de la 3D à la 2D.
	</li>
</ul>
<p>
	Un clic sur la surface déplace le point \( (a, b) \), qu’on peut aussi régler avec les curseurs \( a \) et \( b \), glisser dans le plan \( xy \) (vue des courbes de niveau et quatrième onglet) ou taper dans le panneau.
</p>
<p>On fait tourner une vue 3D au doigt ou à la souris ; la molette la rapproche et un double-clic la recadre. Les exemples des diapositives et du manuel sont classés par section et s’ouvrent d’un clic ; on peut aussi taper ses propres expressions (<code>x^2</code>, <code>sqrt(x)</code>, <code>e^(x y)</code>, <code>sin(t)</code>, <code>pi</code>). Les touches <kbd>1</kbd> à <kbd>4</kbd> changent d’onglet et <kbd>Espace</kbd> lance l’animation.</p>
<p class="rd-credit">
	Application en HTML, CSS et JavaScript (rendu 3D en WebGL), créée avec l’aide de Claude (Anthropic). Les formules sont composées avec KaTeX.
</p>
</div>
</details>
<button type="button" class="app-plein-ecran" data-plein-ecran="app-plan-tangent" title="Afficher l’application en plein écran" hidden>⛶&nbsp;Plein écran</button>
</div>

<div class="app-cadre ecran" data-hauteur-etroit>
<iframe id="app-plan-tangent" src="../apps/plan-tangent/index.html?lang=fr&amp;embed=1" title="Plan tangent et gradient, application interactive" allow="clipboard-write; fullscreen" allowfullscreen></iframe>
</div>
</article>
