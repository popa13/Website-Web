---
page_title: "Proof workshop — Pierre-Olivier Parisé"
nav: "teaching"
wide: true
---

<article>
<p class="retour-cours"><a href="mpu1054.html#Activities" title="MPU1054 - course page (applications and activities)">← Back to the MPU1054 activities</a></p>
<h1 id="AtelierPreuves">Proof workshop</h1>
<p class="subtitle">Prove the results of Chapters 3 and 4 and their theoretical exercises, step by step: the hypotheses, the goal, then every idea put to the test. The application is in French.</p>

<div class="app-barre">
<details class="app-aide">
<summary>How to use</summary>
<div class="app-aide-contenu">
<p>
	Each level follows a proof from my lecture notes for Chapters 3 (series of real numbers) and 4 (series of functions, power series and Taylor series), or a theoretical exercise of these sections. It starts like a proof written out in full: you tick the hypotheses of the statement, among a few decoys, then choose what has to be proved; both are written at the top of the proof. For an “if and only if” statement proved one direction at a time, you do it again at the start of each direction, since the hypotheses change: you assume the left-hand side of the equivalence to prove (⇒), and the right-hand side to prove (⇐). Then come the steps of the proof: at each step, you put forward an idea, and an engine says yes or no, and explains why. The proof is written on the left, as in the notes, as you go. There are three kinds of steps:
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
	A step solved at the first attempt earns 10 XP, and a proof completed without any mistake or hint earns three stars. After two mistakes, the solution of the step can be shown. A completed proof can be printed for the course notes. The progress stays in the browser: nothing is sent anywhere. The <kbd>?</kbd> key shows the full help inside the application.
</p>
<p>
	The numerical tests confirm a claim on many cases; they do not prove anything. The justification lies in the ideas chosen and in the order of the lines.
</p>
<p>
	<strong>The 57 levels.</strong> Each one bears the number of the result in the lecture notes, so that it is easy to find, and each one has its own address, to project in class or to give to the students; the “Copier le lien” (copy the link) button of the application gives it as well.
</p>
<ul>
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
