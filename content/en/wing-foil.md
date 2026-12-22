---
page_title: "Wing Foil Simulation — Pierre-Olivier Parisé"
nav: "miscellaneous"
wide: true
---

<style>
.wf-gal{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;margin:1.1rem 0 1.4rem}
.wf-gal figure{margin:0}
.wf-gal img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:10px;border:1px solid rgba(0,0,0,.12)}
.wf-gal figcaption{font-size:.92rem;color:var(--ink-2);margin-top:.35rem}
/* phones: the screenshots in a row that scrolls sideways, instead of one under the other */
@media (max-width:640px){.wf-gal{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;margin-right:calc(-1 * var(--gutter,1rem));padding:0 var(--gutter,1rem) 6px 0;scrollbar-width:thin}.wf-gal figure{flex:0 0 82%;scroll-snap-align:start}}
.wf-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:18px}
.wf-keys{border-collapse:collapse;width:100%;margin:.4rem 0 1rem;font-size:.95rem}
.wf-keys th,.wf-keys td{padding:.32rem .6rem;border-bottom:1px solid var(--rule);text-align:left;vertical-align:top}
.wf-keys th{background:#f5f7f6}
</style>

<article>
<p class="retour-cours"><a href="miscellaneous.html#WingFoil" title="Back to the Miscellaneous page">← Back to the Miscellaneous page</a></p>
<h1 id="WingFoil">Wing Foil Simulation</h1>
<p class="subtitle">A wing foil simulator with realistic physics, set in real places: free sailing, a world tour against rivals, and split-screen races with friends — right in the browser, with a keyboard or a controller. The game is in French.</p>

<div class="app-barre">
<p class="app-astuce">Click inside the game to play with the keyboard, or press a button on the controller.</p>
<div class="app-boutons">
<button type="button" class="app-son" id="wf-son" aria-pressed="true" title="Mute the game"><svg class="son-on" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg><svg class="son-off" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="m17 9.5 5 5M22 9.5l-5 5"/></svg><span>Sound</span></button>
<button type="button" class="app-plein-ecran" data-plein-ecran="app-wing-foil" title="Play in full screen" hidden>⛶&nbsp;Full screen</button>
</div>
</div>

<div class="app-cadre ecran">
<iframe id="app-wing-foil" data-src="apps/wing-foil/index.html" title="Wing Foil Simulation, the game (in French)" allow="fullscreen *; gamepad *; autoplay *" allowfullscreen></iframe>
<div class="vl-tactile" hidden>
<p>Wing Foil Simulation is played with a keyboard or a controller, on a computer.</p>
<button type="button" class="rd-bouton" id="wf-charger">Load the game anyway</button>
</div>
</div>

<details class="app-aide app-plus" id="Details">
<summary>More about the game</summary>
<div class="app-aide-contenu">
<p>
	Start on your knees, with the wing above your head. Sheet in to get moving, stand up, let the board speed up flat on the water: speed is what makes it take off. In flight, you hold the height with front-foot and back-foot pressure, the power with your hands, and the course with the edge of the board: you have to lean to the windward side, otherwise the wing takes you downwind. You can pump the wing and the board to take off in light wind, tack by switching hands and then feet, and surf the waves with the wing in one hand.
</p>

<h3 id="Modes">Three modes</h3>
<ul>
	<li><strong>Libre</strong> (free sailing). Pick a place and sail as you like, to learn the controls and get the feel of the foil. Six real places, with their terrain, their wind and their sea (Maui, Lake Garda, Hood River, Tarifa, Cape Town and the Magdalen Islands), and three practice spots.</li>
	<li><strong>Tour du monde</strong> (world tour). Seven stages of time trials, speed runs and precision challenges, races against five rivals and one Grand Prix per stage. Medals unlock wings, foils and boards; a Grand Prix podium opens the next stage.</li>
	<li><strong>Versus.</strong> Two to four players on the same screen, in a race, a Grand Prix or a challenge, with one controller each; one of the players can use the keyboard. Online play is listed in the menu, but it does not work yet.</li>
</ul>
<p>
	There are three assistance levels: in assisted, the rider holds the height and the course alone; in realistic, both are up to you; in expert, the rider helps even less. In free sailing, the wind can be set from 8 to 30 knots, and the gear piece by piece: board, foil, mast, stabilizer, wing and rider weight. Tips appear while you sail, a map shows your track, where you are looking and the mountains around, and the wind rose shows the ground gained upwind, or lost, since the start.
</p>
<p>
	The menu and the tips are in French: <em>Libre</em>, <em>Tour du monde</em> and <em>Versus</em> are the three modes, <em>Réglages</em> the settings, <em>C’est parti</em> starts an event, <em>Matériel</em> is the gear, <em>Pilotage</em> the assistance level (<em>Assisté</em>, <em>Réaliste</em>, <em>Expert</em>), <em>Physique</em> the physics model (<em>Standard</em>, <em>Avancée</em>), <em>Vent</em> the wind, <em>Rafales</em> the gusts, <em>Mer</em> the sea state, <em>Départ</em> the way a session starts and <em>Graphismes</em> the level of graphics (<em>Auto</em>, <em>Détaillés</em>, <em>Légers</em>).
</p>

<div class="wf-gal">
	<figure><img src="apps/wing-foil/img/maui.jpg" alt="The rider flying on the foil in Maui, over turquoise water, facing the mountains in the west of the island" loading="lazy"><figcaption>Libre: flying in Maui.</figcaption></figure>
	<figure><img src="apps/wing-foil/img/tour.jpg" alt="The map of Maui seen from the sky, with its events: time trials, gates, race and Grand Prix, and the sheet of the Kanahā triangle" loading="lazy"><figcaption>Tour du monde: the Maui stage, with its challenges, its race and its Grand Prix.</figcaption></figure>
	<figure><img src="apps/wing-foil/img/course.jpg" alt="A race on Lake Garda: in the lead at the second buoy, with four rivals and their coloured wings close by, and the mountains behind" loading="lazy"><figcaption>A race against the five rivals, on Lake Garda.</figcaption></figure>
	<figure><img src="apps/wing-foil/img/versus.jpg" alt="The screen split in four: four players sail side by side in Hood River, each with a wing of a different colour" loading="lazy"><figcaption>Versus: four players on the same screen, in Hood River.</figcaption></figure>
</div>

<h3 id="Physics">The physics</h3>
<p>
	The board does not follow a pre-programmed path: 480 times a second, the game computes the forces on the foil, the board and the wing. The foil is cut into strips that lift, stall and suck in air near the surface. The board floats, planes and drags on the water. The wing pulls according to the apparent wind, how much it is sheeted in and where it is held. The swell moves the water under the foil, which is what lets you ride it. The rider keeps balance with limited reflexes: when they are no longer enough, you fall. Take-off, pumping and touchdowns come out of the same equations.
</p>
<p>
	The menu also offers an “advanced” physics, where the foil is computed with a model drawn from the scientific literature: the effect of the surface depends on depth and speed, the lift responds with a slight delay, and the water carried along by the foil enters the computation. Pumping the board pays off less there, and flying too high makes the foil ventilate all at once.
</p>

<h3 id="Controls">Controls</h3>
<div class="wf-cols">
<div>
<table class="wf-keys">
	<tr><th>On the board</th><th>Controller</th><th>Keyboard</th></tr>
	<tr><td>Climb back on, stand up, kneel again</td><td>A</td><td>Enter</td></tr>
	<tr><td>Weight on the front / back foot</td><td>Left stick ↑&nbsp;/&nbsp;↓</td><td>W / S</td></tr>
	<tr><td>Edge to the left / to the right</td><td>Left stick ←&nbsp;/&nbsp;→</td><td>A / D</td></tr>
	<tr><td>Recentre the trim and the edge</td><td>—</td><td>Z</td></tr>
	<tr><td>Bend the legs, then push (pump the board)</td><td>LB or RB</td><td>Shift</td></tr>
	<tr><td>Switch feet</td><td>Y</td><td>G</td></tr>
	<tr><td>Start again on the board</td><td>B</td><td>R</td></tr>
</table>
</div>
<div>
<table class="wf-keys">
	<tr><th>The wing</th><th>Controller</th><th>Keyboard</th></tr>
	<tr><td>Sheet in / sheet out</td><td>LT and RT, one hand per trigger: the back hand sheets in, the front hand opens the wing</td><td>E / Q</td></tr>
	<tr><td>Pump the wing</td><td>The back hand, in short pulls</td><td>Space</td></tr>
	<tr><td>Wing towards the nose / the tail</td><td>The rider takes care of it</td><td>↑&nbsp;/&nbsp;↓</td></tr>
	<tr><td>Wing lower / higher</td><td>It follows the hands</td><td>←&nbsp;/&nbsp;→</td></tr>
	<tr><td>Wing in one hand, to surf</td><td>Click the left stick</td><td>U</td></tr>
	<tr><td>Switch hands</td><td>X</td><td>F</td></tr>
	<tr><td>Let go</td><td>Release LT and RT</td><td>X</td></tr>
</table>
</div>
<div>
<table class="wf-keys">
	<tr><th>The game</th><th>Controller</th><th>Keyboard</th></tr>
	<tr><td>Pause and settings</td><td>Menu ≡</td><td>P or Esc</td></tr>
	<tr><td>Turn the camera</td><td>Right stick; let go, and it swings back behind the rider</td><td>—</td></tr>
	<tr><td>Change the view</td><td>D-pad →</td><td>C</td></tr>
	<tr><td>The map: whole spot, close up, hidden</td><td>View ⧉</td><td>T</td></tr>
	<tr><td>Show or hide the help</td><td>D-pad ←</td><td>H</td></tr>
	<tr><td>Wind: one knot more / less (free sailing)</td><td>D-pad ↑&nbsp;/&nbsp;↓</td><td>V (one knot more)</td></tr>
	<tr><td>Mute or unmute</td><td>—</td><td>M</td></tr>
</table>
</div>
</div>
<p>In realistic and expert, the edge sets your angle to the wind. With a controller, you hold the stick to windward. With the keyboard, in flight, the edge stays where you put it.</p>
<p>To play with friends, plug in the controllers, then press A on each of them in the Versus lobby: a browser only shows a controller to the game after a first press.</p>
<p>The menu of the game lists these controls, and the moves for the start, the take-off and the tack.</p>

<h3 id="Requirements">What you need</h3>
<p>
	A recent browser on a computer with 3D graphics (WebGL), and a keyboard or an Xbox-style controller. If the image stutters, the game lightens its rendering by itself; the <em>Graphismes</em> setting of the menu also lets you choose. Your settings and your world tour are kept in your browser, on this computer.
</p>
<p class="rd-credit">
	A game in HTML, CSS and JavaScript, with no external library, made with the help of Claude (Anthropic). Coastlines of the real places: GSHHG (P. Wessel and W. H. F. Smith, LGPL licence). World map: Natural Earth.
</p>
</div>
</details>
</article>

<script>
	// The game is played with a keyboard or a controller: on a touch screen alone, it is loaded only on request.
	// (allow="… *" on the frame: the controller and the full-screen button of the game also work when this
	// page is opened as a local file, where the browser treats the game as another origin.)
	(function () {
		var cadre = document.getElementById('app-wing-foil');
		var avis = document.querySelector('.vl-tactile');
		var plein = document.querySelector('[data-plein-ecran="app-wing-foil"]');
		var son = document.getElementById('wf-son');
		function charger() {
			if (!cadre.getAttribute('src')) cadre.setAttribute('src', cadre.getAttribute('data-src'));
			avis.hidden = true; cadre.hidden = false;
			if (plein) plein.style.display = '';
			son.style.display = '';
		}
		// Sound button: the game keeps the sound setting (its menu, the M key). It tells the page when the
		// setting changes, and it follows the button of the page; both use the message 'mathopo:son'.
		var actif = true;
		function majSon() {
			son.setAttribute('aria-pressed', actif ? 'true' : 'false');
			son.classList.toggle('coupe', !actif);
			son.querySelector('span').textContent = actif ? 'Sound' : 'Muted';
			son.title = actif ? 'Mute the game' : 'Turn the game sound back on';
		}
		majSon();
		window.addEventListener('message', function (e) {
			var d = e.data;
			if (e.source !== cadre.contentWindow || !d || d.type !== 'mathopo:son') return;
			actif = !!d.son;
			majSon();
		});
		// A click on the button takes the keyboard away from the game: it is given back if the game had it.
		var retour = false;
		son.addEventListener('pointerdown', function () { retour = document.activeElement === cadre; });
		son.addEventListener('click', function () {
			actif = !actif;
			majSon();
			if (cadre.contentWindow) {
				cadre.contentWindow.postMessage({ type: 'mathopo:son', son: actif }, '*');
				if (retour) cadre.contentWindow.focus();
			}
			retour = false;
		});
		if (window.matchMedia && !window.matchMedia('(any-pointer: fine)').matches) {
			avis.hidden = false; cadre.hidden = true;
			if (plein) plein.style.display = 'none';
			son.style.display = 'none';
			document.getElementById('wf-charger').addEventListener('click', charger);
		} else {
			charger();
		}
	})();
</script>
