---
page_title: "Vector fields and Green’s theorem — Pierre-Olivier Parisé"
nav: "teaching"
wide: true
---

<article>
<p class="retour-cours"><a href="map1007.html#Applications" title="MAP1007 - course page (applications and activities)">← Back to the MAP1007 course page</a></p>
<h1 id="ChampsVectoriels">Vector fields and Green’s theorem</h1>
<p class="subtitle">Vector fields of the plane, line integrals (the work of a force), conservative fields and Green’s theorem (Sections 9.1 to 9.4).</p>

<div class="app-barre">
<details class="app-aide">
<summary>How to use it</summary>
<div class="app-aide-contenu">
<p>
	The application draws a vector field with arrows and a flow of particles. It has four tabs:
</p>
<ul>
	<li>
		<strong>The field</strong>: a probe gives \( \vec{F} \) at a point; the number of arrows and their length (proportional to \( \|\vec{F}\| \) or all equal, the colour giving the norm) can be set;
	</li>
	<li>
		<strong>The work</strong>: a particle travels along a curve, with the sign of \( \vec{F} \cdot \vec{T} \); the panel gives the integrand, the work and the accumulated work;
	</li>
	<li>
		<strong>Conservative?</strong>: two paths from \( A \) to \( B \), the curl and, when it exists, a potential;
	</li>
	<li>
		<strong>Green’s theorem</strong>: the circulation along a closed curve and the double integral of the curl over the region it encloses.
	</li>
</ul>
<p>Rotate a 3D view with a finger or the mouse; the wheel zooms and a double-click resets it. The examples of the slides and of the textbook are sorted by section and open with one click; you can also type your own expressions (<code>x^2</code>, <code>sqrt(x)</code>, <code>e^(x y)</code>, <code>sin(t)</code>, <code>pi</code>). The keys <kbd>1</kbd> to <kbd>4</kbd> change the tab and <kbd>Space</kbd> starts the animation.</p><p><em>The application is in French for now.</em></p>
<p class="rd-credit">
	Application in HTML, CSS and JavaScript (3D rendering in WebGL), created with the help of Claude (Anthropic). The formulas are typeset with KaTeX.
</p>
</div>
</details>
<button type="button" class="app-plein-ecran" data-plein-ecran="app-champs-vectoriels" title="Show the application full screen" hidden>⛶&nbsp;Full screen</button>
</div>

<div class="app-cadre ecran" data-hauteur-etroit>
<iframe id="app-champs-vectoriels" src="apps/champs-vectoriels/index.html?lang=fr&amp;embed=1" title="Vector fields and Green’s theorem, interactive application" allow="clipboard-write; fullscreen" allowfullscreen></iframe>
</div>
</article>
