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
<p class="retour-cours"><a href="miscellaneous.html#WingFoil" title="Retour à la page Divers">← Retour à la page Divers</a></p>
<h1 id="WingFoil">Wing Foil Simulation</h1>
<p class="subtitle">Un simulateur de wing foil à la physique réaliste, dans des lieux réels : navigation libre, tour du monde contre des rivaux, et courses à plusieurs sur le même écran — directement dans le navigateur, au clavier ou à la manette.</p>

<div class="app-barre">
<p class="app-astuce">Cliquez dans le jeu pour jouer au clavier, ou appuyez sur un bouton de la manette.</p>
<div class="app-boutons">
<button type="button" class="app-son" id="wf-son" aria-pressed="true" title="Couper le son du jeu"><svg class="son-on" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg><svg class="son-off" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="m17 9.5 5 5M22 9.5l-5 5"/></svg><span>Son</span></button>
<button type="button" class="app-plein-ecran" data-plein-ecran="app-wing-foil" title="Jouer en plein écran" hidden>⛶&nbsp;Plein écran</button>
</div>
</div>

<div class="app-cadre ecran">
<iframe id="app-wing-foil" data-src="../apps/wing-foil/index.html" title="Wing Foil Simulation, le jeu" allow="fullscreen *; gamepad *; autoplay *" allowfullscreen></iframe>
<div class="vl-tactile" hidden>
<p>Wing Foil Simulation se joue au clavier ou à la manette, sur un ordinateur.</p>
<button type="button" class="rd-bouton" id="wf-charger">Charger le jeu quand même</button>
</div>
</div>

<details class="app-aide app-plus" id="Details">
<summary>Plus de détails sur le jeu</summary>
<div class="app-aide-contenu">
<p>
	Partez à genoux, la wing au-dessus de la tête. Fermez-la pour avancer, levez-vous, laissez la planche accélérer à plat : c’est la vitesse qui la fait décoller. En vol, la hauteur se tient au pied avant et au pied arrière, la puissance avec les mains, et le cap à la carre : il faut se pencher du côté du vent, sinon la wing vous emmène sous le vent. On peut pomper la wing et la planche pour décoller dans le vent léger, virer de bord en changeant de mains puis de pieds, et surfer les vagues la wing dans une main.
</p>

<h3 id="Modes">Trois modes</h3>
<ul>
	<li><strong>Libre.</strong> Choisissez un lieu et naviguez comme vous voulez, pour apprendre les commandes et sentir le foil. Six lieux réels, avec leur relief, leur vent et leur mer (Maui, le lac de Garde, Hood River, Tarifa, Le Cap et les Îles-de-la-Madeleine), et trois plans d’eau d’entraînement.</li>
	<li><strong>Tour du monde.</strong> Sept étapes de défis contre la montre, de vitesse et de précision, des courses contre cinq rivaux et un Grand Prix par étape. Les médailles débloquent des wings, des foils et des planches ; un podium au Grand Prix ouvre l’étape suivante.</li>
	<li><strong>Versus.</strong> De deux à quatre joueurs sur le même écran, en course, en Grand Prix ou en défi, avec une manette chacun ; l’un des joueurs peut prendre le clavier. Le jeu en ligne est annoncé dans le menu, mais il ne fonctionne pas encore.</li>
</ul>
<p>
	Il y a trois niveaux de pilotage : en assisté, le rider tient la hauteur et le cap tout seul ; en réaliste, c’est à vous de les tenir ; en expert, il vous aide encore moins. En mode libre, le vent se règle de 8 à 30 nœuds, et le matériel pièce par pièce : planche, foil, mât, stabilisateur, wing et poids du rider. Des conseils s’affichent pendant la navigation, une carte montre le trajet, la direction où l’on regarde et les montagnes autour, et la rose des vents indique le terrain gagné au vent, ou perdu, depuis le départ.
</p>

<div class="wf-gal">
	<figure><img src="../apps/wing-foil/img/maui.jpg" alt="Le rider en vol sur son foil à Maui, au-dessus d’une eau turquoise, face aux montagnes de l’ouest de l’île" loading="lazy"><figcaption>Libre : en vol à Maui.</figcaption></figure>
	<figure><img src="../apps/wing-foil/img/tour.jpg" alt="La carte de Maui vue du ciel, avec ses épreuves : défis contre la montre, portes, course et Grand Prix, et la fiche du triangle de Kanahā" loading="lazy"><figcaption>Tour du monde : l’étape de Maui, ses défis, sa course et son Grand Prix.</figcaption></figure>
	<figure><img src="../apps/wing-foil/img/course.jpg" alt="Une course au lac de Garde : en tête à la deuxième bouée, quatre rivaux aux wings de couleur tout près, les montagnes au fond" loading="lazy"><figcaption>Une course contre les cinq rivaux, au lac de Garde.</figcaption></figure>
	<figure><img src="../apps/wing-foil/img/versus.jpg" alt="L’écran partagé en quatre : quatre joueurs filent côte à côte à Hood River, chacun avec sa wing de couleur" loading="lazy"><figcaption>Versus : quatre joueurs sur le même écran, à Hood River.</figcaption></figure>
</div>

<h3 id="Physique">La physique</h3>
<p>
	La planche ne suit pas une trajectoire préprogrammée : le jeu calcule 480 fois par seconde les forces sur le foil, la planche et la wing. Le foil est découpé en tranches qui portent, décrochent et aspirent de l’air près de la surface. La planche flotte, plane et frotte sur l’eau. La wing tire selon le vent apparent, son bordé et sa position. La houle déplace l’eau sous le foil, ce qui permet de la surfer. Le rider tient son équilibre avec des réflexes limités : quand ils ne suffisent plus, c’est la chute. Le décollage, le pumping et les touchdowns sortent de ces mêmes équations.
</p>
<p>
	Le menu propose aussi une physique « avancée », où le foil est calculé par un modèle tiré de la littérature scientifique : l’effet de la surface dépend de la profondeur et de la vitesse, la portance répond avec un léger retard, et l’eau entraînée par le foil entre dans le calcul. Pomper la planche y rapporte moins, et voler trop haut y fait ventiler le foil d’un coup.
</p>

<h3 id="Commandes">Commandes</h3>
<div class="wf-cols">
<div>
<table class="wf-keys">
	<tr><th>Sur la planche</th><th>Manette</th><th>Clavier</th></tr>
	<tr><td>Remonter, se lever, se remettre à genoux</td><td>A</td><td>Entrée</td></tr>
	<tr><td>Poids sur le pied avant / arrière</td><td>Stick gauche ↑&nbsp;/&nbsp;↓</td><td>W / S</td></tr>
	<tr><td>Carre à gauche / à droite</td><td>Stick gauche ←&nbsp;/&nbsp;→</td><td>A / D</td></tr>
	<tr><td>Recentrer l’assiette et la carre</td><td>—</td><td>Z</td></tr>
	<tr><td>Fléchir les jambes, puis pousser (pomper la planche)</td><td>LB ou RB</td><td>Maj</td></tr>
	<tr><td>Changer de pieds</td><td>Y</td><td>G</td></tr>
	<tr><td>Repartir sur la planche</td><td>B</td><td>R</td></tr>
</table>
</div>
<div>
<table class="wf-keys">
	<tr><th>La wing</th><th>Manette</th><th>Clavier</th></tr>
	<tr><td>Fermer la wing / l’ouvrir</td><td>LT et RT, une main par gâchette : la main arrière ferme, la main avant ouvre</td><td>E / Q</td></tr>
	<tr><td>Pomper la wing</td><td>La main arrière, par à-coups</td><td>Espace</td></tr>
	<tr><td>Wing vers le nez / vers la queue</td><td>Le rider s’en charge</td><td>↑&nbsp;/&nbsp;↓</td></tr>
	<tr><td>Wing plus basse / plus haute</td><td>Elle suit les mains</td><td>←&nbsp;/&nbsp;→</td></tr>
	<tr><td>Wing dans une main, pour surfer</td><td>Clic du stick gauche</td><td>U</td></tr>
	<tr><td>Changer de mains</td><td>X</td><td>F</td></tr>
	<tr><td>Tout lâcher</td><td>Relâcher LT et RT</td><td>X</td></tr>
</table>
</div>
<div>
<table class="wf-keys">
	<tr><th>Le jeu</th><th>Manette</th><th>Clavier</th></tr>
	<tr><td>Pause et réglages</td><td>Menu ≡</td><td>P ou Échap</td></tr>
	<tr><td>Tourner la caméra</td><td>Stick droit ; lâché, elle revient derrière le rider</td><td>—</td></tr>
	<tr><td>Changer de vue</td><td>Croix →</td><td>C</td></tr>
	<tr><td>La carte : tout, de près, masquée</td><td>Affichage ⧉</td><td>T</td></tr>
	<tr><td>Afficher ou cacher l’aide</td><td>Croix ←</td><td>H</td></tr>
	<tr><td>Vent : un nœud de plus / de moins (mode libre)</td><td>Croix ↑&nbsp;/&nbsp;↓</td><td>V (un nœud de plus)</td></tr>
	<tr><td>Couper ou remettre le son</td><td>—</td><td>M</td></tr>
</table>
</div>
</div>
<p>En réaliste et en expert, la carre règle l’angle au vent. À la manette, on tient le stick du côté du vent. Au clavier, en vol, la carre reste où on l’a mise.</p>
<p>Pour jouer à plusieurs, branchez les manettes, puis appuyez sur A de chacune dans le salon du mode Versus : le navigateur ne montre une manette au jeu qu’après un premier appui.</p>
<p>Le menu du jeu rappelle ces commandes et les gestes du départ, du décollage et du virement de bord.</p>

<h3 id="Configuration">Ce qu’il faut</h3>
<p>
	Un navigateur récent sur un ordinateur capable d’afficher de la 3D (WebGL), et un clavier ou une manette de type Xbox. Si l’image saccade, le jeu allège de lui-même son rendu ; le réglage « Graphismes » du menu permet aussi de choisir. Vos réglages et votre Tour du monde sont gardés dans votre navigateur, sur cet ordinateur. Le jeu est en français.
</p>
<p class="rd-credit">
	Jeu en HTML, CSS et JavaScript, sans bibliothèque externe, créé avec l’aide de Claude (Anthropic). Trait de côte des lieux réels : GSHHG (P. Wessel et W. H. F. Smith, licence LGPL). Carte du monde : Natural Earth.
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
			son.querySelector('span').textContent = actif ? 'Son' : 'Son coupé';
			son.title = actif ? 'Couper le son du jeu' : 'Remettre le son du jeu';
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
