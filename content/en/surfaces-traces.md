---
page_title: "Surfaces and traces — Pierre-Olivier Parisé"
nav: "teaching"
wide: true
---

<article>
<p class="retour-cours"><a href="map1007.html#Applications" title="MAP1007 - course page (applications and activities)">← Back to the MAP1007 course page</a></p>
<h1 id="SurfacesTraces">Surfaces and traces</h1>
<p class="subtitle">Graphs, cylinders and quadric surfaces: the traces \( x = a \), \( y = b \) and \( z = c \), the level curves and the limits along paths (Sections 3.1 to 3.3).</p>

<div class="app-barre">
<details class="app-aide">
<summary>How to use</summary>
<div class="app-aide-contenu">
<p>
	To sketch a surface, we cut it with planes parallel to the coordinate planes: the curves obtained are its <strong>traces</strong> (or cross-sections). This application draws in 3D the surface of an equation in \( x \), \( y \) and \( z \). With it, you can:
</p>
<ul>
	<li>
		choose an <strong>example</strong> of the lecture notes, of the textbook or of the workbook, sorted by section (3.1, 3.2 and 3.3), or type your own <strong>equation</strong>: the graph of a function, for example <code>z = 4x^2 + y^2</code> or simply <code>xy/(x^2+y^2)</code>, or a surface such as <code>x^2 + y^2/9 + z^2/4 = 1</code> or <code>x^2 + y^2 = 1</code>;
	</li>
	<li>
		move the planes \( x = a \), \( y = b \) and \( z = c \) with the sliders, or sweep them through the surface with the ▶ button: each trace is also drawn in its own plane, in its own view, with its <strong>type</strong> (ellipse, hyperbola, parabola, pair of lines…), and the neighbouring traces in light grey, as in the figures of the textbook;
	</li>
	<li>
		tick <strong>Several curves</strong>, under a slider, to draw the traces \( x = k \) (or \( y = k \), or \( z = k \)) for several values of \( k \), on the surface and in its view: the − and + buttons change the number of curves, and you can also type your own values, separated by semicolons;
	</li>
	<li>
		draw the <strong>level curves</strong> \( f(x, y) = k \) of a function (“Level curves” tab): they are drawn only in the \( xy \)-plane, in their own view and, in 3D, in the plane \( z = 0 \), never on the surface. The slider sets \( k \) (the ▶ button makes it run through the values of \( f \)) and <strong>Several curves</strong> draws the contour map, for equally spaced or typed values of \( k \);
	</li>
	<li>
		study a <strong>limit</strong> at a point \( (a, b) \) (Section 3.2): the values of \( f \) along the axes, the lines \( y - b = m(x - a) \) and parabolas, as functions of the parameter \( t \) of the path, with the limit along each path (exact for a rational function). If two paths give different limits, the limit does not exist;
	</li>
	<li>
		build a <strong>cylinder</strong> (“Cylinders” tab, Section 3.3): if one of the variables is missing from the equation, like \( y \) in \( z = x^2 \), the base curve is drawn in its plane, then the slider (or the ▶ button) slides it along the axis of the missing variable, and it leaves the surface behind it. The ↺ button erases the surface to start over. With the <strong>Rulings</strong> box, the curve stays in its plane and the slider instead slides a line parallel to that axis along the curve, which in turn leaves the surface behind it (checking or unchecking the box starts the construction over);
	</li>
	<li>
		choose the <strong>large view</strong>: by default, the 3D surface fills the left and the three traces are in a column on the right. The ⤢ button of a view makes it large, <strong>Solo</strong> shows only that view (to project it in class) and <strong>All views</strong> brings the others back. The icons at the top right change the layout: column, strip, grid, side by side or a single view. Each tab keeps its own layout; the level curves tab opens on the map alone.
	</li>
</ul>

<p>
	Rotate the surface with a finger or the mouse; the mouse wheel zooms in and a double-click resets the view. A click on the surface moves the three planes (or the level curve) through that point. The <strong>xy</strong>, <strong>yz</strong> and <strong>xz</strong> buttons show it from above, from the front or from the side, and the hidden parts of the curves are dashed. The “Copy link” button gives an address that reopens the same surface with the same settings, handy for showing it in class. Press <kbd>?</kbd> in the application for the complete help.
</p>

<p class="rd-credit">
	HTML, CSS and JavaScript application (3D rendering with WebGL), created with the help of Claude (Anthropic). The formulas are typeset with KaTeX.
</p>
</div>
</details>
<button type="button" class="app-plein-ecran" data-plein-ecran="app-surfaces" title="Show the application in full screen" hidden>⛶&nbsp;Full screen</button>
</div>

<div class="app-cadre ecran" data-hauteur-etroit>
<iframe id="app-surfaces" src="apps/surfaces-traces/index.html?lang=en&amp;embed=1" title="Surfaces and traces, interactive application" allow="clipboard-write; fullscreen" allowfullscreen></iframe>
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
