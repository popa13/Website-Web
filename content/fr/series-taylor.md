---
page_title: "Séries de Taylor — Pierre-Olivier Parisé"
nav: "teaching"
wide: true
---

<article>
<p class="retour-cours"><a href="mpu1054.html#Applications" title="MPU1054 – page du cours (applications et activités)">← Retour à la page du cours MPU1054</a></p>
<h1 id="SeriesTaylor">Séries de Taylor</h1>
<p class="subtitle">Polynômes de Taylor, reste et intervalle de convergence : les développements usuels de la section 4.3, ou une fonction au choix.</p>

<div class="app-barre">
<details class="app-aide">
<summary>Mode d’emploi</summary>
<div class="app-aide-contenu">
<p>
	La <strong>série de Taylor</strong> d’une fonction \( f \) en un point \( c \) est la série de puissances \( \sum_{n \geq 0} a_n (x - c)^n \), où \( a_n = \frac{f^{(n)}(c)}{n!} \). Ses sommes partielles sont les <strong>polynômes de Taylor</strong> \( P_n \), et toute la section 4.3 tourne autour d’une question : le <strong>reste</strong> \( R_n = f - P_n \) tend-il vers \( 0 \) ? Cette application permet de :
</p>
<ul>
	<li>
		choisir une <strong>fonction</strong> parmi les développements usuels du tableau de la section 4.3 (\( e^x \), \( \sin x \), \( \cos x \), \( \frac{1}{1 - x} \), \( \log (1 + x) \) et \( (1 + x)^m \)), les autres exemples de la section (\( e^{-x^2} \), \( \frac{1}{1 + x^2} \) et la fonction \( e^{-1/x^2} \) de la mise en garde) et ses applications (une intégrale sans primitive usuelle, des calculs de limites), ou entrer sa propre <strong>formule</strong>, par exemple <code>sin(x)/x</code> ou <code>tan(x)</code> ;
	</li>
	<li>
		tracer les <strong>polynômes de Taylor</strong> \( P_n \), en or, et la fonction \( f \), en vert ; changer le degré \( n \), ou « additionner les termes » un à un à partir de \( P_0 \) ; afficher aussi les polynômes de degré plus petit, comme dans les figures des notes ;
	</li>
	<li>
		déplacer le <strong>centre</strong> \( c \) en le glissant le long de l’axe : les coefficients, le polynôme et l’intervalle de convergence suivent ;
	</li>
	<li>
		suivre, dans chaque onglet, un résultat de la section : les <strong>polynômes de Taylor</strong>, avec le reste \( R_n(x_0) \) en un point \( x_0 \) ; le <strong>reste</strong> \( R_n \), avec sa majoration de Lagrange (théorème de Taylor), les droites \( \pm \varepsilon \) et l’ensemble où \( |R_n(x)| &lt; \varepsilon \) (ce qui dépasse est en rouge) ; l’<strong>intervalle de convergence</strong> \( |x - c| &lt; R \), avec la suite \( |a_n|^{1/n} \) de la formule de la racine (section 4.2) ;
	</li>
	<li>
		lire le <strong>raisonnement</strong> des notes de cours pour la fonction choisie, étape par étape, jusqu’à sa conclusion.
	</li>
</ul>

<p>
	Sous les courbes, un second graphe montre la suite de nombres qui décide : \( P_n(x_0) \), \( |R_n(x_0)| \) et sa majoration, ou \( |a_n|^{1/n} \). La molette agrandit les graphes et un double-clic les recadre. Les coefficients de Taylor sont calculés à partir de la formule, sans dériver, et ils sont exacts lorsque c’est possible. Pour une fonction au choix, le rayon de convergence est estimé à partir des coefficients : l’application ne donne alors que des valeurs numériques, et il faut un raisonnement pour conclure. Le bouton « Copier le lien » donne une adresse qui rouvre la même fonction avec les mêmes réglages, pratique pour la projeter en classe. La touche <kbd>?</kbd> affiche l’aide complète dans l’application.
</p>

<p class="rd-credit">
	Application en HTML, CSS et JavaScript, créée avec l’aide de Claude Code (Anthropic). Les formules sont composées avec KaTeX.
</p>
</div>
</details>
<button type="button" class="app-plein-ecran" data-plein-ecran="app-taylor" title="Afficher l’application en plein écran" hidden>⛶&nbsp;Plein écran</button>
</div>

<div class="app-cadre ecran" data-hauteur-etroit>
<iframe id="app-taylor" src="../apps/series-taylor/index.html?lang=fr&amp;embed=1" title="Séries de Taylor, application interactive" allow="clipboard-write" allowfullscreen></iframe>
</div>

<script>
	// Une adresse comme series-taylor.html?s=log&t=convergence&n=8 ouvre l’application avec cette fonction,
	// cet onglet et ces réglages (s : une fonction des notes, ou f : une formule ; c : le centre ; m : le paramètre ;
	// t : polynomes, reste ou convergence ; n : le degré ; x0 : le point x₀ ; eps : ε ; log et prec : les cases de la barre d’outils).
	// C’est aussi l’adresse que donne « Copier le lien ».
	(function () {
		var depart = new URLSearchParams(location.search), suite = '';
		var formule = function (v) { return v.length <= 200 && !/[<>"'`]/.test(v); };
		var nombre = function (v) { return /^-?(\d{1,7}(\.\d{1,12})?|\.\d{1,12})(e[+-]?\d{1,3})?$/i.test(v); };
		var valide = {
			t: function (v) { return /^(polynomes|reste|convergence)$/.test(v); },
			s: function (v) { return /^[A-Za-z0-9]{1,24}$/.test(v); },
			f: formule,
			c: function (v) { return v.length <= 60 && formule(v); },
			m: nombre,
			n: function (v) { return /^\d{1,3}$/.test(v); },
			x0: nombre,
			eps: nombre,
			log: function (v) { return v === '1'; },
			prec: function (v) { return v === '0'; }
		};
		['t', 's', 'f', 'c', 'm', 'n', 'x0', 'eps', 'log', 'prec'].forEach(function (cle) {
			var v = depart.get(cle);
			if (v && valide[cle](v)) suite += '&' + cle + '=' + encodeURIComponent(v);
		});
		if (!suite) return;
		var cadre = document.getElementById('app-taylor');
		cadre.setAttribute('src', cadre.getAttribute('src') + suite);
	})();
</script>
</article>
