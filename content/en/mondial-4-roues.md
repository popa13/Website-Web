---
page_title: "Mondial 4 Roues — Pierre-Olivier Parisé"
nav: "miscellaneous"
wide: true
---

<style>
.mq-gal{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;margin:1.1rem 0 1.4rem}
.mq-gal figure{margin:0}
.mq-gal img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:10px;border:1px solid rgba(0,0,0,.12)}
.mq-gal figcaption{font-size:.92rem;color:var(--ink-2);margin-top:.35rem}
/* phones: the screenshots in a row that scrolls sideways, instead of one under the other */
@media (max-width:640px){.mq-gal{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;margin-right:calc(-1 * var(--gutter,1rem));padding:0 var(--gutter,1rem) 6px 0;scrollbar-width:thin}.mq-gal figure{flex:0 0 82%;scroll-snap-align:start}}
.mq-table{overflow-x:auto}
.mq-keys{border-collapse:collapse;width:100%;margin:.4rem 0 1rem;font-size:.95rem}
.mq-keys th,.mq-keys td{padding:.32rem .6rem;border-bottom:1px solid var(--rule);text-align:left;vertical-align:top}
.mq-keys th{background:#f5f7f6}
</style>

<article>
<p class="retour-cours"><a href="miscellaneous.html#Mondial4Roues" title="Back to the Miscellaneous page">← Back to the Miscellaneous page</a></p>
<h1 id="Mondial4Roues">Mondial 4 Roues</h1>
<p class="subtitle">A 3D quad bike race on eight tracks inspired by real places, from Loretta Lynn’s Ranch to Valcourt. Eight riders at every start, one to four players on the same screen, right in the browser, with a controller or a keyboard. The game is in French.</p>

<div class="app-barre">
<p class="app-astuce">Click inside the game to play with the keyboard, or press a button on the controller.</p>
<div class="app-boutons">
<button type="button" class="app-son" id="mq-son" aria-pressed="true" title="Mute the game"><svg class="son-on" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg><svg class="son-off" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="m17 9.5 5 5M22 9.5l-5 5"/></svg><span>Sound</span></button>
<button type="button" class="app-plein-ecran" data-plein-ecran="app-mondial-4-roues" title="Play in full screen" hidden>⛶&nbsp;Full screen</button>
</div>
</div>

<div class="app-cadre ecran">
<iframe id="app-mondial-4-roues" data-src="apps/mondial-4-roues/index.html" title="Mondial 4 Roues, the game (in French)" allow="fullscreen *; gamepad *; autoplay *" allowfullscreen></iframe>
<div class="vl-tactile" hidden>
<p>Mondial 4 Roues is played with a controller or a keyboard, on a computer.</p>
<button type="button" class="rd-bouton" id="mq-charger">Load the game anyway</button>
</div>
</div>

<details class="app-aide app-plus" id="Details">
<summary>More about the game</summary>
<div class="app-aide-contenu">
<p>
	Pick a track, or the championship, seven races in a row, and line up against seven opponents. Blue canisters give one charge of nitro; the golden one, hanging above a jump, fills all three. Good jumps and long drifts also fill the tank, and the arrows on the ground give the quad a push. With friends, the screen splits in two, three or four, and the computer takes the empty seats.
</p>
<p>
	Off a jump, you can throw a trick: a backflip, a front flip or a 360. On a very big jump, keep holding the controls and the rider goes for a second turn. Swingarm City is the track built for that: hit its mega ramps flat out and there is time for a quadruple backflip. A clean landing recharges the nitro. If the jump is too small, the rider does not try.
</p>
<p>
	Every trick you land scores points: 100 per backflip, 150 per front flip, 50 per flat half turn. The total shows during the race, then in the final standings next to your time.
</p>
<p>
	You can also kick an opponent: pull up alongside, kick, and off he goes. He is back on the track two seconds later, protected for a short while.
</p>
<p>
	The menus are in French: <em>Solo</em> and <em>Multijoueur</em> are the two modes, <em>Réglages</em> the settings, <em>Commandes</em> the controls, <em>Tours</em> the number of laps, <em>Niveau</em> the difficulty (<em>Facile</em>, <em>Normal</em>, <em>Difficile</em>) and <em>Championnat</em> the championship.
</p>

<div class="mq-gal">
	<figure><img src="apps/mondial-4-roues/captures/saut.jpg" alt="Seven quad bikes in the air above a huge curved dirt ramp, two of them in the middle of a flip, in a desert of grey hills" loading="lazy"><figcaption>A mega jump at Swingarm City.</figcaption></figure>
	<figure><img src="apps/mondial-4-roues/captures/quatre.jpg" alt="The screen split in four among the dunes: four players, each with a colour, a speedometer and a map" loading="lazy"><figcaption>Four players on the same screen, in Merzouga.</figcaption></figure>
	<figure><img src="apps/mondial-4-roues/captures/glace.jpg" alt="On the blue ice of a winter track, the red rider sticks out a leg and the blue rider flies off his machine" loading="lazy"><figcaption>A kick on the ice, at the Valcourt Grand Prix.</figcaption></figure>
	<figure><img src="apps/mondial-4-roues/captures/foret.jpg" alt="A quad bike jumping in the autumn forest, with orange maples and spruces along the track" loading="lazy"><figcaption>La Tuque, in the middle of autumn.</figcaption></figure>
</div>

<h3 id="Tracks">Eight tracks</h3>
<ul>
	<li><strong>Loretta Lynn’s Ranch</strong> (Tennessee): red dirt, and a row of ten bumps.</li>
	<li><strong>Glen Helen</strong> (California): one big banked turn and a lot of elevation.</li>
	<li><strong>12 Heures de Pont-de-Vaux</strong> (France): a fast meadow track, at dusk.</li>
	<li><strong>Le Touquet</strong> (France): a long straight on the beach, then the dunes.</li>
	<li><strong>12 Heures de La Tuque</strong> (Quebec): the forest in autumn.</li>
	<li><strong>Merzouga</strong> (Morocco): the big dunes.</li>
	<li><strong>Grand Prix de Valcourt</strong> (Quebec): ice, with studded tires.</li>
	<li><strong>Swingarm City</strong> (Utah): six mega ramps in the grey desert, for tricks. Not part of the championship.</li>
</ul>
<p>The places are real, but the layouts were made up for the game. The opponents and the sponsors are fictional.</p>

<h3 id="Physics">The physics</h3>
<p>
	240 times a second, the game computes the forces on the four suspensions and the four tires: grip changes with the ground, the one-piece rear axle makes the back step out, and the throttle or the brake lifts or drops the nose in the air. The opponents ride the same machine with the same controls. It is still a game, not a simulator: cornering grip and gravity in the air are stronger than in real life, the rider is stronger than a human when throwing tricks, and an adjustable riding aid prevents spins and levels the quad in the air.
</p>

<h3 id="Controls">Controls</h3>
<div class="mq-table">
<table class="mq-keys">
	<tr><th>Action</th><th>Xbox controller</th><th>Keyboard</th><th>Keyboard, second player</th></tr>
	<tr><td>Throttle</td><td>RT</td><td>↑</td><td>W</td></tr>
	<tr><td>Brake, reverse</td><td>LT</td><td>↓</td><td>S</td></tr>
	<tr><td>Brake only</td><td>—</td><td>Space (alone on the keyboard)</td><td>Space</td></tr>
	<tr><td>Steer</td><td>Left stick</td><td>← →</td><td>A / D</td></tr>
	<tr><td>Drift</td><td>RB or B</td><td>Right Shift</td><td>Left Shift or F</td></tr>
	<tr><td>Trick, as you take off from a jump</td><td>RB or B, plus the stick: ↓ backflip, ↑ front flip, ← → 360</td><td>Right Shift, plus ↓, ↑, ← or →</td><td>Left Shift or F, plus S, W, A or D</td></tr>
	<tr><td>Nitro</td><td>A</td><td>Enter</td><td>E</td></tr>
	<tr><td>Kick the opponent beside you</td><td>X</td><td>K</td><td>G</td></tr>
	<tr><td>Back on track</td><td>Y</td><td>Backspace</td><td>R</td></tr>
	<tr><td>Look behind</td><td>LB</td><td>End</td><td>Q</td></tr>
	<tr><td>Change view</td><td>View ⧉</td><td>Page Up</td><td>C</td></tr>
	<tr><td>Pause</td><td>Menu ≡</td><td>Esc</td><td>Esc</td></tr>
</table>
</div>
<p>To play with friends, plug in the controllers, then press A on each one on the “Qui joue ?” (Who is playing?) screen. Two people can also share the keyboard. Alone on the keyboard, both halves work together: you can steer with the arrows and brake with Space.</p>

<h3 id="Configuration">What you need</h3>
<p>
	A computer with a graphics card, a recent browser, and an Xbox-type controller or a keyboard. The first race downloads about 13 MB. If the picture stutters, lower <em>Qualité de l’image</em> (picture quality) in the game’s settings. Your settings and best laps are kept in your browser, on this computer.
</p>
<p class="rd-credit">
	JavaScript game made with the help of Claude (Anthropic); 3D models made in Blender. Libraries: three.js and meshoptimizer (MIT license). Fonts: Anton and Barlow Condensed (SIL Open Font License).
</p>
</div>
</details>
</article>

<script>
	// The game is played with a keyboard or a controller: on a touch screen alone, it is loaded only on request.
	// (allow="… *" on the frame: the controller and the full-screen button of the game also work when this
	// page is opened as a local file, where the browser treats the game as another origin.)
	(function () {
		var cadre = document.getElementById('app-mondial-4-roues');
		var avis = document.querySelector('.vl-tactile');
		var plein = document.querySelector('[data-plein-ecran="app-mondial-4-roues"]');
		var son = document.getElementById('mq-son');
		function charger() {
			if (!cadre.getAttribute('src')) cadre.setAttribute('src', cadre.getAttribute('data-src'));
			avis.hidden = true; cadre.hidden = false;
			if (plein) plein.style.display = '';
			son.style.display = '';
		}
		// Sound button: the game follows the button of the page, through the message 'mathopo:son'.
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
			document.getElementById('mq-charger').addEventListener('click', charger);
		} else {
			charger();
		}
	})();
</script>
