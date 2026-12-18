---
page_title: "Surfaces et traces — Pierre-Olivier Parisé"
nav: "teaching"
wide: true
---

<article>
<p class="retour-cours"><a href="map1007.html#Applications" title="MAP1007 – page du cours (applications et activités)">← Retour à la page du cours MAP1007</a></p>
<h1 id="SurfacesTraces">Surfaces et traces</h1>
<p class="subtitle">Graphes, cylindres et surfaces quadriques : les traces \( x = a \), \( y = b \) et \( z = c \), les courbes de niveau et les limites le long de chemins (sections 3.1 à 3.3).</p>

<div class="app-barre">
<details class="app-aide">
<summary>Mode d’emploi</summary>
<div class="app-aide-contenu">
<p>
	Pour esquisser une surface, on la coupe par des plans parallèles aux plans de coordonnées : les courbes obtenues sont ses <strong>traces</strong> (ou sections). Cette application trace en 3D la surface d’une équation en \( x \), \( y \) et \( z \) et permet de :
</p>
<ul>
	<li>
		choisir un <strong>exemple</strong> des notes de cours, du manuel ou du cahier d’exercices, classés par section (3.1, 3.2 et 3.3), ou entrer sa propre <strong>équation</strong> : le graphe d’une fonction, par exemple <code>z = 4x^2 + y^2</code> ou simplement <code>xy/(x^2+y^2)</code>, ou une surface comme <code>x^2 + y^2/9 + z^2/4 = 1</code> ou <code>x^2 + y^2 = 1</code> ;
	</li>
	<li>
		déplacer les plans \( x = a \), \( y = b \) et \( z = c \) avec les curseurs, ou les faire traverser la surface avec le bouton ▶ : chaque trace est aussi dessinée dans son plan, dans sa propre vue, avec son <strong>type</strong> (ellipse, hyperbole, parabole, paire de droites…), et les traces voisines en gris pâle, comme dans les figures du manuel ;
	</li>
	<li>
		cocher <strong>Plusieurs courbes</strong>, sous un curseur, pour tracer les traces \( x = k \) (ou \( y = k \), ou \( z = k \)) pour plusieurs valeurs de \( k \), sur la surface et dans sa vue : les boutons − et + changent le nombre de courbes, et on peut aussi taper ses propres valeurs, séparées par des points-virgules ;
	</li>
	<li>
		tracer les <strong>courbes de niveau</strong> \( f(x, y) = k \) d’une fonction (onglet « Courbes de niveau ») : elles sont tracées seulement dans le plan \( xy \), dans leur propre vue et, en 3D, dans le plan \( z = 0 \), jamais sur la surface. Le curseur règle \( k \) (le bouton ▶ lui fait parcourir les valeurs de \( f \)) et <strong>Plusieurs courbes</strong> trace le diagramme de courbes de niveau, pour des valeurs de \( k \) régulières ou tapées ;
	</li>
	<li>
		étudier une <strong>limite</strong> en un point \( (a, b) \) (section 3.2) : les valeurs de \( f \) le long des axes, des droites \( y - b = m(x - a) \) et de paraboles, en fonction du paramètre \( t \) du chemin, avec la limite le long de chaque chemin (exacte pour une fonction rationnelle). Si deux chemins donnent des limites différentes, la limite n’existe pas ;
	</li>
	<li>
		construire un <strong>cylindre</strong> (onglet « Cylindres », section 3.3) : si une des variables est absente de l’équation, comme \( y \) dans \( z = x^2 \), la courbe de base est tracée dans son plan, puis le curseur (ou le bouton ▶) la fait glisser le long de l’axe de la variable absente, et elle laisse la surface derrière elle. Le bouton ↺ efface la surface pour recommencer. Avec la case <strong>Génératrices</strong>, la courbe reste dans son plan et le curseur fait plutôt glisser le long de la courbe une droite parallèle à cet axe, qui laisse à son tour la surface derrière elle (cocher ou décocher la case recommence la construction) ;
	</li>
	<li>
		choisir la <strong>vue en grand</strong> : par défaut, la surface en 3D occupe la gauche et les trois traces sont en colonne à droite. Le bouton ⤢ d’une vue la met en grand, <strong>Seule</strong> n’affiche qu’elle (pour la projeter en classe) et <strong>Toutes les vues</strong> ramène les autres. Les icônes en haut à droite changent la disposition : colonne, bandeau, grille, côte à côte ou une seule vue. Chaque onglet garde sa propre disposition ; celui des courbes de niveau s’ouvre sur la carte seule.
	</li>
</ul>

<p>
	On fait tourner la surface au doigt ou à la souris ; la molette la rapproche et un double-clic la recadre. Un clic sur la surface y fait passer les trois plans (ou la courbe de niveau). Les boutons <strong>xy</strong>, <strong>yz</strong> et <strong>xz</strong> la montrent de dessus, de face ou de côté, et les parties cachées des courbes sont en pointillé. Le bouton « Copier le lien » donne une adresse qui rouvre la même surface avec les mêmes réglages, pratique pour la projeter en classe. La touche <kbd>?</kbd> affiche l’aide complète dans l’application.
</p>

<p class="rd-credit">
	Application en HTML, CSS et JavaScript (rendu 3D en WebGL), créée avec l’aide de Claude (Anthropic). Les formules sont composées avec KaTeX.
</p>
</div>
</details>
<button type="button" class="app-plein-ecran" data-plein-ecran="app-surfaces" title="Afficher l’application en plein écran" hidden>⛶&nbsp;Plein écran</button>
</div>

<div class="app-cadre ecran" data-hauteur-etroit>
<iframe id="app-surfaces" src="../apps/surfaces-traces/index.html?lang=fr&amp;embed=1" title="Surfaces et traces, application interactive" allow="clipboard-write; fullscreen" allowfullscreen></iframe>
</div>

<script>
	// Une adresse comme surfaces-traces.html?s=selle&a=1 ouvre l’application avec cet exemple et ces
	// réglages (s : un exemple du catalogue, ou f : une équation ; t : traces, niveau, limites ou
	// cylindre ;
	// a, b, c : les plans ; p : les plans affichés ; kx, ky, kz : plusieurs courbes, par exemple
	// kz=1;2;3 ; k : la courbe de niveau f(x, y) = k ; kn : plusieurs courbes de niveau ; kv=0 :
	// la courbe f = k cachée ; pa, pb : le point ; ch, m, q : les chemins ; cp : la position de la
	// courbe d’un cylindre ; cb : la partie construite, par exemple cb=-2;1.5 ; gen=1 : une
	// génératrice glisse le long de la courbe (cp et cb sont alors des fractions de la longueur de
	// la courbe, de 0 à 1) ; maille, transl : les
	// cases de la barre d’outils ; vue : l’angle de vue ; dispo : la disposition des vues, colonne,
	// bandeau, grille, cote ou seule ; grand : la vue en grand, 3d, x, y, z, niveaux, chemins ou
	// courbe ;
	// seconde : la vue de droite, côte à côte).
	// C’est aussi l’adresse que donne « Copier le lien ».
	(function () {
		var depart = new URLSearchParams(location.search), suite = '';
		var nombre = function (v) { return /^-?(\d{1,7}(\.\d{1,12})?|\.\d{1,12})(e[+-]?\d{1,3})?$/i.test(v); };
		var valeurs = function (v) { var l = v.split(';'); return l.length <= 30 && l.every(nombre); };
		var valide = {
			t: function (v) { return /^(traces|niveau|limites|cylindre)$/.test(v); },
			s: function (v) { return /^[A-Za-z0-9_]{1,30}$/.test(v); },
			f: function (v) { return v.length <= 200 && !/[<>"'`]/.test(v); },
			a: nombre, b: nombre, c: nombre, k: nombre, pa: nombre, pb: nombre, m: nombre, q: nombre,
			p: function (v) { return /^(x?y?z?|0)$/.test(v); },
			kx: valeurs, ky: valeurs, kz: valeurs, kn: valeurs,
			kv: function (v) { return v === '0'; },
			cp: nombre,
			cb: function (v) { var l = v.split(';'); return l.length === 2 && l.every(nombre); },
			gen: function (v) { return v === '1'; },
			ch: function (v) { return /^((axeX|axeY|droite|parabole|paraboleX)(,(axeX|axeY|droite|parabole|paraboleX)){0,4}|0)$/.test(v); },
			maille: function (v) { return v === '0'; },
			transl: function (v) { return v === '1'; },
			vue: function (v) { return /^-?\d{1,3}(\.\d{1,4})?,-?\d{1,3}(\.\d{1,4})?$/.test(v); },
			dispo: function (v) { return /^(colonne|bandeau|grille|cote|seule)$/.test(v); },
			grand: function (v) { return /^(3d|x|y|z|niveaux|chemins|courbe)$/.test(v); },
			seconde: function (v) { return /^(3d|x|y|z|niveaux|chemins|courbe)$/.test(v); }
		};
		['t', 's', 'f', 'a', 'b', 'c', 'p', 'kx', 'ky', 'kz', 'k', 'kn', 'kv', 'pa', 'pb', 'ch', 'm', 'q', 'cp', 'cb', 'gen', 'maille', 'transl', 'vue', 'dispo', 'grand', 'seconde'].forEach(function (cle) {
			var v = depart.get(cle);
			if (v && valide[cle](v)) suite += '&' + cle + '=' + encodeURIComponent(v);
		});
		if (!suite) return;
		var cadre = document.getElementById('app-surfaces');
		cadre.setAttribute('src', cadre.getAttribute('src') + suite);
	})();
</script>
</article>
