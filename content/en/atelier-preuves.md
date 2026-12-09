---
page_title: "Proof workshop — Pierre-Olivier Parisé"
nav: "teaching"
wide: true
---

<article>
<p class="retour-cours"><a href="mpu1054.html#Activities" title="MPU1054 - course page (applications and activities)">← Back to the MPU1054 activities</a></p>
<h1 id="AtelierPreuves">Proof workshop</h1>
<p class="subtitle">Prove the results of Chapters 1 to 4 and their theoretical exercises, step by step: the hypotheses, the goal, then every idea put to the test. The application is in French.</p>

<div class="app-barre">
<details class="app-aide">
<summary>How to use</summary>
<div class="app-aide-contenu">
<p>
	Each level follows a proof from my lecture notes for Chapters 1 (the Riemann integral), 2 (sequences of functions), 3 (series of real numbers) and 4 (series of functions, power series and Taylor series), or a theoretical exercise of these sections. It starts like a proof written out in full: you tick the hypotheses of the statement, among a few decoys, then choose what has to be proved; both are written at the top of the proof. For an “if and only if” statement proved one direction at a time, you do it again at the start of each direction, since the hypotheses change: you assume the left-hand side of the equivalence to prove (⇒), and the right-hand side to prove (⇐). Then come the steps of the proof: at each step, you put forward an idea, and an engine says yes or no, and explains why. The proof is written on the left, as in the notes, as you go. There are three kinds of steps:
</p>
<ul>
	<li>
		<strong>choose an idea</strong> among a few: each idea gets an explained verdict, often with a counterexample, and some ideas are correct without following the route of the notes;
	</li>
	<li>
		<strong>type an expression</strong>, for instance the number \( q \) in the proof of Abel’s lemma or a bound for the remainder \( R_n(x) \): the engine tests it on hundreds of random cases and shows the first case that fails, like the tests of a programming exercise;
	</li>
	<li>
		<strong>put a proof back in order</strong>: the engine checks that each line relies on what comes before and spots the decoy lines.
	</li>
</ul>
<p>
	A step solved at the first attempt earns 10 XP, and a proof completed without any mistake or hint earns three stars. After two mistakes, the solution of the step can be shown. A completed proof can be printed in two ways: “Imprimer la preuve” (print the proof) gives the whole page, and “Pour le cahier” (for the notebook) gives the proof alone, in a frame to cut out and paste into the space left for it in the lecture notes. The progress stays in the browser: nothing is sent anywhere. The <kbd>?</kbd> key shows the full help inside the application.
</p>
<p>
	The numerical tests confirm a claim on many cases; they do not prove anything. The justification lies in the ideas chosen and in the order of the lines.
</p>
<p>
	<strong>The 161 levels.</strong> Each one bears the number of the result in the lecture notes, so that it is easy to find, and each one has its own address, to project in class or to give to the students; the “Copier le lien” (copy the link) button of the application gives it as well.
</p>
<ul>
	<li>
		Section 1.1: <a href="atelier-preuves.html?niveau=riemann-bornee">a Riemann-integrable function is bounded (Theorem 1.1)</a>, <a href="atelier-preuves.html?niveau=riemann-constante">constant functions are Riemann-integrable (Exercise T1)</a> and <a href="atelier-preuves.html?niveau=riemann-linearite">linearity of the Riemann integral (Exercise T2)</a>;
	</li>
	<li>
		Section 1.2: <a href="atelier-preuves.html?niveau=darboux-encadrement">bounds by Darboux sums (Lemma 1.2)</a>, <a href="atelier-preuves.html?niveau=raffinement">lemma on refinements (Lemma 1.3)</a>, <a href="atelier-preuves.html?niveau=deux-partitions">Darboux sums of two arbitrary partitions (Lemma 1.4)</a>, <a href="atelier-preuves.html?niveau=dirichlet-non-integrable">the Dirichlet function is not integrable (example)</a>, <a href="atelier-preuves.html?niveau=critere-integrabilite">Riemann’s integrability criterion (Theorem 1.5)</a>, <a href="atelier-preuves.html?niveau=critere-suites">the criterion with a sequence of partitions (Corollary 1.6)</a>, <a href="atelier-preuves.html?niveau=integrale-de-x">\( \int_0^1 x \, dx = \frac{1}{2} \) by Darboux sums (example)</a>, <a href="atelier-preuves.html?niveau=riemann-somme-limite">the integral as a limit of Riemann sums (Corollary 1.8)</a>, <a href="atelier-preuves.html?niveau=darboux-moins-f">the Darboux sums of \( -f \) (Exercise T1)</a>, <a href="atelier-preuves.html?niveau=nombre-unique">the integral, the only number between the Darboux sums (Exercise T2)</a>, <a href="atelier-preuves.html?niveau=darboux-egales-constante">equal Darboux sums (Exercise T3)</a>, <a href="atelier-preuves.html?niveau=plus-constante">adding a constant (Exercise T4)</a>, <a href="atelier-preuves.html?niveau=lemme-marques">lemma on the choice of tags (Lemma 1.9, supplement)</a>, <a href="atelier-preuves.html?niveau=theoreme-darboux">Darboux’s theorem (Theorem 1.10, supplement)</a> and <a href="atelier-preuves.html?niveau=equivalence-riemann-darboux">equivalence of the Riemann and Darboux definitions (Theorem 1.7, supplement)</a>;
	</li>
	<li>
		Section 1.3: <a href="atelier-preuves.html?niveau=x-carre-integrable">\( \int_0^1 x^2 \, dx = \frac{1}{3} \) by Darboux sums (example)</a>, <a href="atelier-preuves.html?niveau=escalier-integrable">integral of a step function (Theorem 1.11)</a>, <a href="atelier-preuves.html?niveau=continue-integrable">a continuous function is integrable (Theorem 1.12)</a>, <a href="atelier-preuves.html?niveau=monotone-integrable">a monotone function is integrable (Theorem 1.13)</a>, <a href="atelier-preuves.html?niveau=thomae-integrable">Thomae’s function is integrable (Theorem 1.14)</a>, <a href="atelier-preuves.html?niveau=continue-sauf-fini">continuous except at finitely many points (Exercise T1)</a>, <a href="atelier-preuves.html?niveau=modification-fini-direct">changing finitely many values (Exercise T2)</a>, <a href="atelier-preuves.html?niveau=max-min-integrables">maximum and minimum of two integrable functions (Exercise T3)</a> and <a href="atelier-preuves.html?niveau=restrictions-c-b">integrable on every \( [c, b] \) (Exercise T4)</a>;
	</li>
	<li>
		Section 1.4: <a href="atelier-preuves.html?niveau=linearite-integrale">linearity of the integral (Theorem 1.17)</a>, <a href="atelier-preuves.html?niveau=modification-fini">changing finitely many points (Corollary 1.18)</a>, <a href="atelier-preuves.html?niveau=positivite-monotonie">positivity and monotonicity of the integral (Theorem 1.19)</a>, <a href="atelier-preuves.html?niveau=continue-positive-nulle">a continuous nonnegative function with zero integral (Theorem 1.20)</a>, <a href="atelier-preuves.html?niveau=additivite">additivity of the integral (Theorem 1.21)</a>, <a href="atelier-preuves.html?niveau=restriction">restriction to a subinterval (Corollary 1.22)</a>, <a href="atelier-preuves.html?niveau=chasles">Chasles’ relation (Theorem 1.23)</a>, <a href="atelier-preuves.html?niveau=majoration-integrale">bounding the integral (Theorem 1.24)</a>, <a href="atelier-preuves.html?niveau=continue-par-morceaux">piecewise continuous functions (Corollary 1.25)</a>, <a href="atelier-preuves.html?niveau=lemmes-sup-inf">suprema, infima and Darboux sums (Exercise T1, Lemma 1.15)</a>, <a href="atelier-preuves.html?niveau=linearite-multiple">linearity: the case \( c f \) (Exercise T2, Theorem 1.17)</a>, <a href="atelier-preuves.html?niveau=ecart-integrales">the distance between two integrals (Exercise T3)</a>, <a href="atelier-preuves.html?niveau=positive-continue-en-c">nonnegative and continuous at one point (Exercise T4)</a>, <a href="atelier-preuves.html?niveau=theoreme-encadrement">the squeeze theorem (Exercise T5)</a>, <a href="atelier-preuves.html?niveau=chasles-cas">Chasles’ relation in two other orders (Exercise T6, Theorem 1.23)</a>, <a href="atelier-preuves.html?niveau=fg-nulle-f-nulle">orthogonal to every continuous function (Exercise T7)</a>, <a href="atelier-preuves.html?niveau=somme-sur-partition">integral and partition (Exercise T8)</a> and <a href="atelier-preuves.html?niveau=strictement-positive">a positive function has a positive integral (Exercise T9)</a>;
	</li>
	<li>
		Section 1.5: <a href="atelier-preuves.html?niveau=tfc1">fundamental theorem of calculus, first form (Theorem 1.26)</a>, <a href="atelier-preuves.html?niveau=formule-cegep">the CEGEP formula (Corollary 1.27)</a>, <a href="atelier-preuves.html?niveau=integrale-indefinie-lipschitz">the indefinite integral is Lipschitz (Theorem 1.28)</a>, <a href="atelier-preuves.html?niveau=tfc2">fundamental theorem of calculus, second form (Theorem 1.29)</a>, <a href="atelier-preuves.html?niveau=primitive-continue">every continuous function has an antiderivative (Corollary 1.30)</a>, <a href="atelier-preuves.html?niveau=bornes-variables">derivative of an integral with variable bounds (Theorem 1.31)</a>, <a href="atelier-preuves.html?niveau=theoreme-moyenne">the mean value theorem for integrals (Theorem 1.32)</a>, <a href="atelier-preuves.html?niveau=integrales-egales-nulle">two equal integrals (Exercise T1)</a>, <a href="atelier-preuves.html?niveau=moyenne-locale">average over a small interval (Exercise T2)</a> and <a href="atelier-preuves.html?niveau=integrale-nulle-zero">zero integral, a function that vanishes (Exercise T3)</a>;
	</li>
	<li>
		Section 1.6: <a href="atelier-preuves.html?niveau=composition">the composition theorem (Theorem 1.33)</a>, <a href="atelier-preuves.html?niveau=corollaire-composition">absolute value, square, product (Corollary 1.34)</a>, <a href="atelier-preuves.html?niveau=changement-variables">change of variables (Theorem 1.35)</a>, <a href="atelier-preuves.html?niveau=integration-parties">integration by parts (Theorem 1.36)</a>, <a href="atelier-preuves.html?niveau=parties-positive-negative">positive and negative parts (Exercise T1)</a>, <a href="atelier-preuves.html?niveau=integrale-paire-impaire">even and odd functions (Exercise T2)</a>, <a href="atelier-preuves.html?niveau=dilatation">change of scale (Exercise T3)</a>, <a href="atelier-preuves.html?niveau=symetrie-a-plus-b">the symmetry \( x \mapsto a + b - x \) (Exercise T4)</a>, <a href="atelier-preuves.html?niveau=integrale-f-primitive">\( \int_a^b f F = \frac{1}{2} \big( F(b)^2 - F(a)^2 \big) \) (Exercise T5)</a> and <a href="atelier-preuves.html?niveau=aire-partagee">splitting the area in two (Exercise T6)</a>;
	</li>
	<li>
		Section 1.7: <a href="atelier-preuves.html?niveau=log-derivee">derivative of the logarithm (Theorem 1.37)</a>, <a href="atelier-preuves.html?niveau=log-equation">functional equation of the logarithm (Theorem 1.38)</a>, <a href="atelier-preuves.html?niveau=log-bijection">the logarithm is a bijection (Theorem 1.39)</a>, <a href="atelier-preuves.html?niveau=exp-proprietes">properties of the exponential (Theorem 1.40)</a>, <a href="atelier-preuves.html?niveau=notation-ex">the notation \( e^x \) (Theorem 1.41)</a>, <a href="atelier-preuves.html?niveau=puissances-reelles">real powers (Theorem 1.42)</a>, <a href="atelier-preuves.html?niveau=log-puissance-n">logarithm of a power and of a root (Exercise T1, Theorem 1.38)</a>, <a href="atelier-preuves.html?niveau=caracterisation-exp">characterization of the exponential (Exercise T2)</a>, <a href="atelier-preuves.html?niveau=log-base-a">logarithm in base \( a \) (Exercise T3)</a>, <a href="atelier-preuves.html?niveau=limite-un-plus-un-sur-n">the limit of \( \big( 1 + \frac{1}{n} \big)^n \) (Exercise T4)</a>, <a href="atelier-preuves.html?niveau=equation-fonctionnelle-log">the solutions of \( L(xy) = L(x) + L(y) \) (Exercise T5)</a>, <a href="atelier-preuves.html?niveau=arcsin-proprietes">properties of the arcsine (Theorem 1.43, proof from the appendix)</a>, <a href="atelier-preuves.html?niveau=arccos-identite">\( \arccos x = \arcsin \sqrt{1 - x^2} \) (Theorem 1.45, proof from the appendix)</a> and <a href="atelier-preuves.html?niveau=sinus-proprietes">properties of the sine (Theorem 1.46, proof from the appendix)</a>;
	</li>
	<li>
		Section 2.1: <a href="atelier-preuves.html?niveau=x-sur-n-uniforme">\( \frac{x}{n} \) converges uniformly on \( [0, 1] \) (example)</a>, <a href="atelier-preuves.html?niveau=xn-non-uniforme">\( x^n \) does not converge uniformly on \( [0, 1] \) (example)</a>, <a href="atelier-preuves.html?niveau=unif-entraine-simple">uniform convergence implies pointwise convergence (Theorem 2.1)</a>, <a href="atelier-preuves.html?niveau=unif-norme">uniform convergence and the uniform norm (Theorem 2.2)</a>, <a href="atelier-preuves.html?niveau=xn-fois-1-moins-x">\( x^n (1 - x) \) converges uniformly on \( [0, 1] \) (example)</a>, <a href="atelier-preuves.html?niveau=cauchy-unif-suites">the uniform Cauchy criterion (Theorem 2.3)</a>, <a href="atelier-preuves.html?niveau=somme-xk-sur-k2">\( \sum_{k=1}^n \frac{x^k}{k^2} \) converges uniformly on \( [-1, 1] \) (example)</a>, <a href="atelier-preuves.html?niveau=somme-multiple-unif">sum and multiple of uniform limits (Exercise T1)</a> and <a href="atelier-preuves.html?niveau=bornee-unif">uniform limit of bounded functions (Exercise T2)</a>;
	</li>
	<li>
		Section 2.2: <a href="atelier-preuves.html?niveau=limite-unif-continue">continuity of the uniform limit (Theorem 2.4)</a>, <a href="atelier-preuves.html?niveau=non-unif-continuite">a criterion for non-uniform convergence via continuity (Corollary 2.5)</a>, <a href="atelier-preuves.html?niveau=unif-continue-limite">uniform limit of uniformly continuous functions (Exercise T1)</a>, <a href="atelier-preuves.html?niveau=max-limite-unif">the maximum of a uniform limit (Exercise T2)</a> and <a href="atelier-preuves.html?niveau=lipschitz-limite">limit of Lipschitz functions (Exercise T3)</a>;
	</li>
	<li>
		Section 2.3: <a href="atelier-preuves.html?niveau=interversion-derivee">interchanging limit and derivative (Theorem 2.6)</a>, <a href="atelier-preuves.html?niveau=log-par-derivees">the logarithm series (example)</a>, <a href="atelier-preuves.html?niveau=hypotheses-interversion">the hypotheses of the theorem (Exercise T1)</a>, <a href="atelier-preuves.html?niveau=derivees-secondes">second derivatives (Exercise T2)</a> and <a href="atelier-preuves.html?niveau=derivees-bornees-limite">bounded derivatives (Exercise T3)</a>;
	</li>
	<li>
		Section 2.4: <a href="atelier-preuves.html?niveau=interversion-integrale">interchanging limit and integral (Theorem 2.7)</a>, <a href="atelier-preuves.html?niveau=limite-integrale-n-x2">\( \lim_n \int_0^1 \frac{n}{n + x^2} \, dx \) (example)</a>, <a href="atelier-preuves.html?niveau=integrales-indefinies-unif">limit of integrals and of indefinite integrals (Corollary 2.8)</a>, <a href="atelier-preuves.html?niveau=fonction-e">a function equal to its derivative (Theorem 2.10)</a>, <a href="atelier-preuves.html?niveau=suite-croissante-integrales">an increasing sequence of integrable functions (Exercise T1)</a> and <a href="atelier-preuves.html?niveau=en-polynome">the functions \( E_n \) are polynomials (Exercise T2)</a>;
	</li>
	<li>
		Section 3.1: <a href="atelier-preuves.html?niveau=terme-general">the term test (Theorem 3.1)</a>, <a href="atelier-preuves.html?niveau=sommes-bornees">positive terms and bounded partial sums (Theorem 3.2)</a>, <a href="atelier-preuves.html?niveau=comparaison">the comparison test (Theorem 3.3)</a>, <a href="atelier-preuves.html?niveau=comparaison-limite">the limit comparison test (Theorem 3.4)</a>, <a href="atelier-preuves.html?niveau=queue">the first terms do not matter (Exercise T1)</a>, <a href="atelier-preuves.html?niveau=linearite">linearity (Exercise T2)</a>, <a href="atelier-preuves.html?niveau=carres">the series of squares (Exercise T3)</a>, <a href="atelier-preuves.html?niveau=racines">the series of square roots (Exercise T4)</a> and <a href="atelier-preuves.html?niveau=moyennes-geometriques">geometric means (Exercise T5)</a>;
	</li>
	<li>
		Section 3.2: <a href="atelier-preuves.html?niveau=cauchy-series">the Cauchy criterion for series (Theorem 3.5)</a>, <a href="atelier-preuves.html?niveau=absolue-converge">absolute convergence implies convergence (Theorem 3.6)</a>, <a href="atelier-preuves.html?niveau=groupement">grouping of terms (Theorem 3.7)</a>, <a href="atelier-preuves.html?niveau=rearrangement">rearrangements of an absolutely convergent series (Theorem 3.9)</a>, <a href="atelier-preuves.html?niveau=produit-borne">product with a bounded sequence (Exercise T1)</a>, <a href="atelier-preuves.html?niveau=carres-divergent">a convergent series whose squares diverge (Exercise T2)</a>, <a href="atelier-preuves.html?niveau=n-an">terms negligible compared with \( \frac1n \) (Exercise T3)</a> and <a href="atelier-preuves.html?niveau=n2-an">when \( n^2 a_n \) converges (Exercise T4)</a>;
	</li>
	<li>
		Section 3.3: <a href="atelier-preuves.html?niveau=comparaison-limite-absolue">limit comparison, absolute version (Theorem 3.10)</a>, <a href="atelier-preuves.html?niveau=test-racine">the root test (Theorem 3.11)</a>, <a href="atelier-preuves.html?niveau=racine-limite">the root test, limit version (Corollary 3.12)</a>, <a href="atelier-preuves.html?niveau=test-quotient">the ratio test (Theorem 3.13)</a>, <a href="atelier-preuves.html?niveau=quotient-limite">the ratio test, limit version (Corollary 3.14)</a>, <a href="atelier-preuves.html?niveau=lemme-integrale">improper integrals of positive functions (Lemma 3.15)</a>, <a href="atelier-preuves.html?niveau=test-integrale">the integral test (Theorem 3.16)</a>, <a href="atelier-preuves.html?niveau=reste-racine">bounding the remainder with the root test (Exercise T1)</a> and <a href="atelier-preuves.html?niveau=reste-quotient">bounding the remainder with the ratio test (Exercise T2)</a>;
	</li>
	<li>
		Section 3.4: <a href="atelier-preuves.html?niveau=series-alternees">the alternating series test (Theorem 3.17)</a>, <a href="atelier-preuves.html?niveau=sommation-parties">Abel’s lemma: summation by parts (Lemma 3.18)</a>, <a href="atelier-preuves.html?niveau=dirichlet">Dirichlet’s test (Theorem 3.19)</a>, <a href="atelier-preuves.html?niveau=puissances-p-q">dividing by a larger power of \( n \) (Exercise T1)</a> and <a href="atelier-preuves.html?niveau=amortissement">a damping factor \( e^{-nt} \) (Exercise T2)</a>;
	</li>
	<li>
		Section 4.1: <a href="atelier-preuves.html?niveau=continuite-somme">continuity of the sum (Theorem 4.1)</a>, <a href="atelier-preuves.html?niveau=integration-terme">term-by-term integration (Theorem 4.2)</a>, <a href="atelier-preuves.html?niveau=derivation-terme">term-by-term differentiation (Theorem 4.3)</a>, <a href="atelier-preuves.html?niveau=cauchy-uniforme">the Cauchy criterion for series of functions (Theorem 4.4)</a>, <a href="atelier-preuves.html?niveau=terme-general-uniforme">the term test, uniform version (Corollary 4.5)</a>, <a href="atelier-preuves.html?niveau=test-m">the Weierstrass M-test (Theorem 4.6)</a>, <a href="atelier-preuves.html?niveau=serie-logarithme">the logarithm series (example)</a> and <a href="atelier-preuves.html?niveau=derivee-sinus-n3">differentiating \( \sum \frac{\sin (nx)}{n^3} \) (example)</a>;
	</li>
	<li>
		Section 4.2: <a href="atelier-preuves.html?niveau=abel">Abel’s lemma (Lemma 4.7)</a>, <a href="atelier-preuves.html?niveau=rayon">existence and uniqueness of the radius of convergence (Theorem 4.8)</a>, <a href="atelier-preuves.html?niveau=racine">root formula (Proposition 4.9)</a>, <a href="atelier-preuves.html?niveau=quotient">ratio formula (Exercise T1, Proposition 4.10)</a>, <a href="atelier-preuves.html?niveau=uniforme">uniform convergence (Theorem 4.11)</a>, <a href="atelier-preuves.html?niveau=continuite">continuity and term-by-term integration (Theorem 4.12)</a>, <a href="atelier-preuves.html?niveau=serie-derivee">lemma on the derived series, case \( R &gt; R' \) (Lemma 4.13)</a>, <a href="atelier-preuves.html?niveau=serie-derivee-t2">case \( R &lt; R' \) (Exercise T2, Lemma 4.13)</a>, <a href="atelier-preuves.html?niveau=derivation">term-by-term differentiation (Theorem 4.14)</a>, <a href="atelier-preuves.html?niveau=ordres-superieurs">higher-order derivatives (Corollary 4.15)</a> and <a href="atelier-preuves.html?niveau=unicite">uniqueness (Theorem 4.16)</a>;
	</li>
	<li>
		Section 4.3: <a href="atelier-preuves.html?niveau=convergence-taylor">convergence of the Taylor series (Theorem 4.18)</a>, <a href="atelier-preuves.html?niveau=sinus">the sine (example)</a>, <a href="atelier-preuves.html?niveau=exponentielle">the exponential (example)</a>, <a href="atelier-preuves.html?niveau=binome">the generalized binomial series (example)</a>, <a href="atelier-preuves.html?niveau=taylor">Taylor’s theorem (Theorem 4.17, proof from the appendix)</a>, <a href="atelier-preuves.html?niveau=paire">even function (Exercise T1)</a> and <a href="atelier-preuves.html?niveau=derivees-bornees">bounded derivatives (Exercise T2)</a>.
	</li>
</ul>

<p class="rd-credit">
	Application in HTML, CSS and JavaScript, created with the help of Claude (Anthropic) from the course notes. The formulas are typeset with KaTeX.
</p>
</div>
</details>
<button type="button" class="app-plein-ecran" data-plein-ecran="app-atelier" title="Show the activity in full screen" hidden>⛶&nbsp;Full screen</button>
</div>

<div class="app-cadre ecran" data-hauteur-etroit>
<iframe id="app-atelier" src="apps/atelier-preuves/index.html?embed=1" title="Proof workshop, activity of the MPU1054 course (in French)" allow="clipboard-write" allowfullscreen></iframe>
</div>

<script>
	// An address such as atelier-preuves.html?niveau=abel opens that level directly.
	// It is also the address given by "Copier le lien" in the application.
	(function () {
		var niveau = new URLSearchParams(location.search).get('niveau');
		if (!niveau || !/^[a-z0-9-]{1,40}$/.test(niveau)) return;
		var cadre = document.getElementById('app-atelier');
		cadre.setAttribute('src', cadre.getAttribute('src') + '#' + niveau);
	})();
</script>
</article>
