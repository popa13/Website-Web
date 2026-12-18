---
page_title: "Tangent plane and gradient — Pierre-Olivier Parisé"
nav: "teaching"
wide: true
---

<article>
<p class="retour-cours"><a href="map1007.html#Applications" title="MAP1007 - course page (applications and activities)">← Back to the MAP1007 course page</a></p>
<h1 id="PlanTangent">Tangent plane and gradient</h1>
<p class="subtitle">The partial derivatives and the tangent plane built step by step, the Taylor approximations, the directional derivative and the gradient, the gradient field and the level curves (Sections 4.1 to 4.5 and 9.1).</p>

<div class="app-barre">
<details class="app-aide">
<summary>How to use it</summary>
<div class="app-aide-contenu">
<p>
	The application draws the graph of a function \( z = f(x, y) \) in 3D. It has four tabs; in the first three, the <strong>Step</strong> buttons, the arrow keys or a presentation remote build the figure step by step:
</p>
<ul>
	<li>
		<strong>Partial derivatives</strong>: the construction of \( f_x(a, b) \) or \( f_y(a, b) \): the point \( P \), the vertical plane \( y = b \), the trace \( C_1 \) (the graph of \( g(x) = f(x, b) \)), a point \( Q(a + h, b, f(a + h, b)) \) and the secant \( PQ \), then \( Q \to P \) as \( h \to 0 \) and the tangent line \( T_1 \) with slope \( f_x(a, b) = g'(a) \);
	</li>
	<li>
		<strong>Tangent plane</strong>: the traces \( C_1 \) and \( C_2 \) through \( P(a, b, f(a, b)) \) and their tangent lines \( T_1 \), \( T_2 \) with slopes \( f_x(a, b) \) and \( f_y(a, b) \), then the tangent plane that contains them (direction vectors \( \langle 1, 0, f_x \rangle \), \( \langle 0, 1, f_y \rangle \)); a zoom on \( P \) flattens the surface onto its tangent plane, and the second-order Taylor approximation can be added;
	</li>
	<li>
		<strong>Directional derivative</strong>: two views. In 3D, a step-by-step construction: the direction \( \vec{u} \) (drawn in the \( xy \)-plane at \( (a, b) \), at the level of the axes, with \( \nabla f \) at the last step), the vertical plane through \( P \) in that direction, the curve \( C \), a point \( Q \) and the secant \( PQ \), then \( Q \to P \) as \( h \to 0 \) and the tangent with slope \( D_{\vec{u}} f(a, b) \); in 2D (the \( xy \)-plane), the level curves, \( \nabla f \) and \( \vec{u} \), with \( D_{\vec{u}} f = \nabla f \cdot \vec{u} \) in the panel;
	</li>
	<li>
		<strong>Gradient field</strong>: the graph of \( f \) (with adjustable opacity) above the \( xy \)-plane, where the level curves and the arrows of \( \nabla f(x, y) \) are drawn (adjustable density); the <strong>Particles</strong> box adds particles that follow the field, like the flow of the vector fields of Chapter 9: they cross the level curves at right angles and climb toward the large values of \( f \); seen from above, the graph flattens into a colour map, so the same picture goes from 3D to 2D.
	</li>
</ul>
<p>
	A click on the surface moves the point \( (a, b) \).
</p>
<p>Rotate a 3D view with a finger or the mouse; the wheel zooms and a double-click resets it. The examples of the slides and of the textbook are sorted by section and open with one click; you can also type your own expressions (<code>x^2</code>, <code>sqrt(x)</code>, <code>e^(x y)</code>, <code>sin(t)</code>, <code>pi</code>). The keys <kbd>1</kbd> to <kbd>4</kbd> change the tab and <kbd>Space</kbd> starts the animation.</p>
<p class="rd-credit">
	Application in HTML, CSS and JavaScript (3D rendering in WebGL), created with the help of Claude (Anthropic). The formulas are typeset with KaTeX.
</p>
</div>
</details>
<button type="button" class="app-plein-ecran" data-plein-ecran="app-plan-tangent" title="Show the application full screen" hidden>⛶&nbsp;Full screen</button>
</div>

<div class="app-cadre ecran" data-hauteur-etroit>
<iframe id="app-plan-tangent" src="apps/plan-tangent/index.html?lang=en&amp;embed=1" title="Tangent plane and gradient, interactive application" allow="clipboard-write; fullscreen" allowfullscreen></iframe>
</div>
</article>
