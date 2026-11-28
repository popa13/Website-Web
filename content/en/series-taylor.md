---
page_title: "Taylor series — Pierre-Olivier Parisé"
nav: "teaching"
wide: true
---

<article>
<p class="retour-cours"><a href="mpu1054.html#Applications" title="MPU1054 - course page (applications and activities)">← Back to the MPU1054 course page</a></p>
<h1 id="SeriesTaylor">Taylor series</h1>
<p class="subtitle">Taylor polynomials, remainder and interval of convergence: the standard expansions of Section 4.3, or a function of your own.</p>

<div class="app-barre">
<details class="app-aide">
<summary>How to use</summary>
<div class="app-aide-contenu">
<p>
	The <strong>Taylor series</strong> of a function \( f \) at a point \( c \) is the power series \( \sum_{n \geq 0} a_n (x - c)^n \), where \( a_n = \frac{f^{(n)}(c)}{n!} \). Its partial sums are the <strong>Taylor polynomials</strong> \( P_n \), and the whole of Section 4.3 revolves around one question: does the <strong>remainder</strong> \( R_n = f - P_n \) tend to \( 0 \)? With this application, you can:
</p>
<ul>
	<li>
		choose a <strong>function</strong> among the standard expansions of the table of Section 4.3 (\( e^x \), \( \sin x \), \( \cos x \), \( \frac{1}{1 - x} \), \( \log (1 + x) \) and \( (1 + x)^m \)), the other examples of the section (\( e^{-x^2} \), \( \frac{1}{1 + x^2} \) and the function \( e^{-1/x^2} \) of the warning) and its applications (an integral with no elementary antiderivative, computing limits), or enter your own <strong>formula</strong>, for example <code>sin(x)/x</code> or <code>tan(x)</code>;
	</li>
	<li>
		draw the <strong>Taylor polynomials</strong> \( P_n \), in gold, and the function \( f \), in green; change the degree \( n \), or “add up the terms” one by one starting from \( P_0 \); also show the polynomials of smaller degree, as in the figures of the notes;
	</li>
	<li>
		move the <strong>centre</strong> \( c \) by dragging it along the axis: the coefficients, the polynomial and the interval of convergence follow;
	</li>
	<li>
		follow, in each tab, a result of the section: the <strong>Taylor polynomials</strong>, with the remainder \( R_n(x_0) \) at a point \( x_0 \); the <strong>remainder</strong> \( R_n \), with its Lagrange bound (Taylor’s theorem), the lines \( \pm \varepsilon \) and the set where \( |R_n(x)| &lt; \varepsilon \) (what goes beyond is red); the <strong>interval of convergence</strong> \( |x - c| &lt; R \), with the sequence \( |a_n|^{1/n} \) of the root formula (Section 4.2);
	</li>
	<li>
		read the <strong>reasoning</strong> of the lecture notes for the chosen function, step by step, up to its conclusion.
	</li>
</ul>

<p>
	Below the curves, a second graph shows the sequence of numbers that decides: \( P_n(x_0) \), \( |R_n(x_0)| \) and its bound, or \( |a_n|^{1/n} \). The mouse wheel zooms in on the graphs and a double-click resets the view. The Taylor coefficients are computed from the formula, without differentiating, and they are exact whenever possible. For a function of your own, the radius of convergence is estimated from the coefficients: the application then only gives numerical values, and an argument is needed to conclude. The “Copy link” button gives an address that reopens the same function with the same settings, handy for showing it in class. Press <kbd>?</kbd> in the application for the complete help.
</p>

<p class="rd-credit">
	HTML, CSS and JavaScript application, created with the help of Claude Code (Anthropic). The formulas are typeset with KaTeX.
</p>
</div>
</details>
<button type="button" class="app-plein-ecran" data-plein-ecran="app-taylor" title="Show the application in full screen" hidden>⛶&nbsp;Full screen</button>
</div>

<div class="app-cadre ecran" data-hauteur-etroit>
<iframe id="app-taylor" src="apps/series-taylor/index.html?lang=en&amp;embed=1" title="Taylor series, interactive application" allow="clipboard-write" allowfullscreen></iframe>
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
