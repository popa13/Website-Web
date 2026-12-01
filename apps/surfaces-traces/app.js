/* =============================================================================
   Surfaces et traces — application interactive (UQTR, MAP1007, sections 3.1 à 3.3)
   Application autonome (HTML/CSS/JS) : il suffit d'ouvrir index.html.
   surfaces-core.js (analyse de l'équation, quadriques, coniques, limites),
   surfaces-maillage.js (maillages, traces), rendu3d.js (WebGL), catalogue.js
   (les exemples des notes, du manuel et du cahier). KaTeX écrit les formules.

   Deux onglets :
     traces  : les plans x = a, y = b, z = c, les traces dans la vue 3D et dans
               leur plan (une vue chacune), avec leur type ;
     niveau  : les courbes de niveau f(x, y) = k, tracées seulement dans le
               plan xy (la carte, et le plan z = 0 de la vue 3D) ;
     limites : les valeurs de f le long de chemins vers (a, b) (section 3.2).
   Les vues : une en grand, les autres en colonne à droite (par défaut), en
   bandeau, en grille, côte à côte ou seule (appliquerDisposition) ; chaque
   onglet garde sa disposition (les courbes de niveau : la carte seule).
   Le panneau : l'équation, sa formule, et les exemples par section.

   Paramètres d'adresse : ?lang=fr|en  ?t=traces|limites (t=niveau : les traces)
                          ?s=<exemple du catalogue>  ou  ?f=<équation>
                          ?a=…&b=…&c=… (plans) &p=xyz (plans affichés)
                          ?pa=…&pb=… (point) &ch=axeX,axeY,droite,… &m=… &q=… (chemins)
                          ?kx=…;…;… (plusieurs courbes, de même ky, kz)
                          ?t=niveau&k=… &kn=…;…;… (plusieurs courbes de niveau)
                          &kv=0 (la courbe f = k cachée)
                          ?maille=0 ?transl=1 ?vue=θ,φ
                          ?dispo=colonne|bandeau|grille|cote|seule
                          &grand=3d|x|y|z|niveaux|chemins &seconde=…
                          (la disposition de l'onglet ouvert)
                          ?embed=1 (dans une page de mathopo.ca)  ?test=1 (tests)
   ============================================================================= */
'use strict';

(function () {
  const S = window.SurfacesNoyau;
  const G = window.SurfacesMaillage;
  const C = window.SurfacesCatalogue;
  const MODE_TEST = /[?&]test=1\b/.test(location.search);
  const INTEGRE = document.documentElement.classList.contains('integre');
  if (MODE_TEST) {
    window.addEventListener('error', (e) => {
      const pre = document.getElementById('tests') || document.body.appendChild(Object.assign(document.createElement('pre'), { id: 'tests' }));
      pre.textContent += '\nERREUR : ' + e.message + ' (ligne ' + e.lineno + ')';
    });
  }

  // ===========================================================================
  //  Constantes
  // ===========================================================================
  const MODES = ['traces', 'niveau', 'limites'];
  const VARS = ['x', 'y', 'z'];
  const AUTRES = [[1, 2], [0, 2], [0, 1]];
  const COUL_PLAN = ['#C0392B', '#2563A8', '#C48F16', '#7B4BAE'];   // x = a, y = b, z = c ; f(x, y) = k
  // plusieurs courbes : 0, 1, 2 : les traces x = k, y = k, z = k ; 3 : les courbes de niveau f(x, y) = k
  const AXE_FAMILLE = [0, 1, 2, 2];
  const NOM_FAMILLE = ['kx', 'ky', 'kz', 'kn'];
  const COUL_CHEMIN = { axeX: '#0E8954', axeY: '#B03AA0', droite: '#E38B1F', parabole: '#2563A8', paraboleX: '#C0392B' };
  const CHEMINS = ['axeX', 'axeY', 'droite', 'parabole', 'paraboleX'];
  const EXEMPLE_DEFAUT = 'paraboloide';
  const VUE_DEFAUT = { theta: 0.62, phi: 0.42 };
  const REDUIT = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const $ = (id) => document.getElementById(id);
  const R = String.raw;
  const finie = Number.isFinite;

  // ===========================================================================
  //  Langue (fr par défaut ; ?lang=en ou bouton EN/FR)
  //  Le français est le texte du HTML (capturé au démarrage) ; l'anglais est
  //  donné ici avec les mêmes clés. MSG : les chaînes produites par le code.
  // ===========================================================================
  const TRAD = {
    fr: {},
    en: {
      titre: 'Surfaces and traces',
      sousTitre: 'Graphs, cylinders and quadric surfaces: the traces x = a, y = b and z = c, the level curves f(x, y) = k and the limits along paths (Sections 3.1 to 3.3).',
      btnAide: '?&nbsp;Help', 'title:btnAide': 'Help (key ?)',
      btnPanneau: 'Panel', 'title:btnPanneau': 'Show or hide the panel (key P)',
      btnPleinEcran: '⛶<span class="libelle">&nbsp;Full screen</span>', 'title:btnPleinEcran': 'Full screen',
      'aria:zoneGraphe': 'The surface in 3D and its traces', 'aria:onglets': 'What is studied',
      nomTraces: '<span class="long">The traces</span><span class="court">Traces</span>',
      nomNiveau: '<span class="long">Level curves</span><span class="court">Levels</span>',
      nomLimites: '<span class="long">Limits and paths</span><span class="court">Limits</span>',
      'title:ongletTraces': 'The traces in the planes x = a, y = b and z = c (key 1)',
      'title:ongletNiveau': 'The level curves f(x, y) = k, in the xy-plane (key 2)',
      'title:ongletLimites': 'The limits along paths to a point (a, b) (key 3)',
      'aria:vue3d': 'The surface in three dimensions', 'aria:vuesRapides': 'Viewpoints',
      'title:vue3dTitre': 'Perspective view (key V)', 'title:vueXYTitre': 'Top view: the xy-plane',
      'title:vueYZTitre': 'Front view: the yz-plane', 'title:vueXZTitre': 'Side view: the xz-plane',
      'aria:svgX': 'The trace in the plane x = a', 'aria:svgY': 'The trace in the plane y = b', 'aria:svgZ': 'The trace in the plane z = c',
      'aria:svgNiveaux': 'The level curves, in the xy-plane',
      'aria:svgCarte': 'The values of f along the paths', 'aria:choixChemins': 'The paths',
      'title:pointLimite': 'The point (a, b) (you can also click on the surface)',
      'title:basculeX': 'Show the plane x = a (key X)', 'title:basculeY': 'Show the plane y = b (key Y)', 'title:basculeZ': 'Show the plane z = c (key Z)',
      'title:balayer': 'Sweep: the plane moves through the surface (Space)',
      'title:basculeK': 'Show the level curve f(x, y) = k (key K)',
      'title:balayerNiveau': 'Sweep: k runs through the values of f (Space)',
      'aria:dispositions': 'Layout of the views',
      'title:dispoColonne': 'One view large, the others in a column on the right', 'aria:dispoColonne': 'One view large, the others in a column on the right',
      'title:dispoBandeau': 'One view large, the others in a strip below', 'aria:dispoBandeau': 'One view large, the others in a strip below',
      'title:dispoGrille': 'The views in a grid', 'aria:dispoGrille': 'The views in a grid',
      'title:dispoCote': 'Two views side by side', 'aria:dispoCote': 'Two views side by side',
      'title:dispoSeule': 'Only one view (key S)', 'aria:dispoSeule': 'Only one view (key S)',
      'aria:boutonsVue': 'This view',
      'title:btnGrand': 'Make this view large (key G)', 'aria:btnGrand': 'Make this view large (key G)',
      'title:btnSeule': 'Show only this view (key S)', seule: 'Solo',
      'title:btnRetour': 'Back to all the views (key S or Esc)', toutesVues: 'All views',
      plusieurs: 'Several curves',
      'title:familleX': 'Show the traces x = k for several values of k (Shift + X)',
      'title:familleY': 'Show the traces y = k for several values of k (Shift + Y)',
      'title:familleZ': 'Show the traces z = k for several values of k (Shift + Z)',
      'title:familleK': 'Show the level curves f(x, y) = k for several values of k (Shift + K)',
      'title:moinsCourbes': 'One curve fewer', 'title:plusCourbes': 'One curve more',
      'title:valeursFamille': 'The values, separated by semicolons or commas (Enter to apply)',
      'aria:valeursA': 'The values of a', 'aria:valeursB': 'The values of b', 'aria:valeursC': 'The values of c', 'aria:valeursK': 'The values of k',
      penteDroite: 'slope of the line', coefParaboles: 'coefficient of the parabolas',
      'title:btnZoomMoins': 'Enlarge the window (−)', 'title:btnZoomPlus': 'Shrink the window (+)',
      btnRecadrer: 'Reset', 'title:btnRecadrer': 'Back to the initial window and view (double-click, key F)',
      maillage: 'Mesh', 'title:btnMaillage': 'The mesh: traces x = const, y = const and z = const at regular intervals (key M)',
      translucide: 'Translucent', 'title:btnTranslucide': 'Translucent surface (key T)',
      memeEchelle: 'Same scale', 'title:btnEchelle': 'Same scale on the three axes (key E)',
      rotation: 'Rotate', 'title:btnRotation': 'Automatic rotation (key R)',
      btnLien: '🔗&nbsp;Copy link', 'title:btnLien': 'Copy the address of this configuration',
      carteSurface: 'The surface',
      'title:champEquation': 'An equation in x, y and z, for example z = x^2 - y^2 or x^2 + y^2/4 + z^2 = 1',
      pied: 'Surfaces and traces · UQTR · P.-O. Parisé · 2026',
      btnFermer: 'Close',
      aide: `
    <h2>Surfaces and traces</h2>
    <p>The <b>graph</b> of a function of two variables is a surface in space. To sketch it, we cut the surface with planes parallel to the coordinate planes: the curves obtained are its <b>traces</b> (or cross-sections). The application draws the surface of an equation in <span class="m">\\(x\\)</span>, <span class="m">\\(y\\)</span> and <span class="m">\\(z\\)</span>, its traces and, for a function <span class="m">\\(f(x, y)\\)</span>, its level curves and its values along paths to a point.</p>
    <ul>
      <li><b>The traces:</b> the planes <span class="m">\\(x = a\\)</span> (parallel to the <span class="m">\\(yz\\)</span>-plane), <span class="m">\\(y = b\\)</span> (parallel to the <span class="m">\\(xz\\)</span>-plane) and <span class="m">\\(z = c\\)</span> (parallel to the <span class="m">\\(xy\\)</span>-plane) cut the surface; each trace is also drawn in its own plane, in its own view (on the right, by default), with its type (ellipse, hyperbola, parabola…). In light grey: the traces for other values, as in the figures of the textbook. For the graph of a function <span class="m">\\(f\\)</span>, the trace <span class="m">\\(z = c\\)</span> is the level curve <span class="m">\\(f(x, y) = c\\)</span>, and the grey traces form the contour map. The ▶ button moves the plane through the surface.</li>
      <li><b>Several curves:</b> under each slider, this box draws the traces <span class="m">\\(x = k\\)</span> (or <span class="m">\\(y = k\\)</span>, or <span class="m">\\(z = k\\)</span>) for several values of <span class="m">\\(k\\)</span>, on the surface and in its view. The − and + buttons change the number of curves (equally spaced values); you can also type your own values, separated by semicolons, then Enter.</li>
      <li><b>Level curves:</b> for a function <span class="m">\\(z = f(x, y)\\)</span>, the level curve <span class="m">\\(f(x, y) = k\\)</span> is the set of points of the plane where <span class="m">\\(f\\)</span> takes the value <span class="m">\\(k\\)</span>. It is drawn only in the <span class="m">\\(xy\\)</span>-plane: in its own view and, in 3D, in the plane <span class="m">\\(z = 0\\)</span> (never on the surface). The slider sets <span class="m">\\(k\\)</span> (the ▶ button makes it run through the values of <span class="m">\\(f\\)</span>); <b>Several curves</b> draws the level curves for several values of <span class="m">\\(k\\)</span>: the contour map.</li>
      <li><b>Limits and paths:</b> the values of <span class="m">\\(f\\)</span> along paths to <span class="m">\\((a, b)\\)</span> (the axes, lines, parabolas), as functions of the parameter <span class="m">\\(t\\)</span> of the path, with the limit along each path. If two paths give different limits, the limit does not exist. For a rational function, the limit along each path is computed exactly.</li>
    </ul>
    <h3>The views</h3>
    <ul>
      <li>The <b>⤢</b> button of a view makes it large; <b>Solo</b> shows only that view, and <b>All views</b> brings the others back.</li>
      <li>The icons at the top right choose the layout: one view large and the others in a column on the right (default), one view large and the others in a strip below, the views in a grid, two views side by side (the selector at the top of the right-hand view chooses the second view), or only one view. Each tab keeps its own layout; the level curves tab opens on the map alone. On a phone, the views are stacked.</li>
      <li><kbd>G</kbd>: the next view becomes large · <kbd>S</kbd>: only one view, or all of them · <kbd>Esc</kbd>: all the views.</li>
    </ul>
    <h3>The 3D view</h3>
    <ul>
      <li>Drag = rotate, mouse wheel or pinch = zoom, double-click or <kbd>F</kbd> = reset. The <b>xy</b>, <b>yz</b> and <b>xz</b> buttons look at the surface from above, from the front or from the side.</li>
      <li>A click on the surface moves the three planes through that point (traces tab), makes the level curve go through it (level curves tab), or moves the point <span class="m">\\((a, b)\\)</span> there (limits tab).</li>
      <li>The hidden parts of the curves are dashed. The mesh shows traces at regular intervals.</li>
      <li><b>Keyboard:</b> <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd>: the tab · <kbd>←</kbd> <kbd>→</kbd>: move the chosen plane (or <span class="m">\\(k\\)</span>, or <span class="m">\\(m\\)</span>) · <kbd>↑</kbd> <kbd>↓</kbd>: choose the plane · <kbd>Space</kbd>: sweep · <kbd>X</kbd> <kbd>Y</kbd> <kbd>Z</kbd>: show a plane · <kbd>Shift</kbd> + <kbd>X</kbd> <kbd>Y</kbd> <kbd>Z</kbd> (or <kbd>K</kbd>): several curves · <kbd>K</kbd>: the level curve · <kbd>M</kbd>: mesh · <kbd>T</kbd>: translucent · <kbd>E</kbd>: same scale · <kbd>R</kbd>: rotate · <kbd>V</kbd>: 3D view · <kbd>P</kbd>: panel.</li>
    </ul>
    <h3>Writing the equation</h3>
    <p>An equation in <span class="m">\\(x\\)</span>, <span class="m">\\(y\\)</span>, <span class="m">\\(z\\)</span>: <code>z = 4x^2 + y^2</code>, <code>x^2 + y^2/9 + z^2/4 = 1</code>, <code>x^2 + y^2 = 1</code>, <code>4x^2 - y^2 + 2z^2 + 4 = 0</code>. An expression alone in <span class="m">\\(x\\)</span> and <span class="m">\\(y\\)</span> is read as <span class="m">\\(z = f(x, y)\\)</span>, and <code>f(x, y) = …</code> is accepted too. Operations: <code>+ - * / ^</code>, parentheses, <code>sqrt</code>, <code>ln</code> (also <code>log</code>), <code>exp</code> or <code>e^</code>, <code>sin</code>, <code>cos</code>, <code>tan</code>, <code>arctan</code>, <code>arcsin</code>, <code>|x|</code>, <code>pi</code>. The product may be implicit: <code>2xy</code>, <code>x e^y</code>, <code>3x^2 y</code>.</p>
    <p class="indice">The application recognizes an isolated variable (<span class="m">\\(z = f(x, y)\\)</span>, or a variable that appears only to the first degree, like <span class="m">\\(y\\)</span> in <span class="m">\\(x^2 + 2z^2 - 6x - y + 10 = 0\\)</span>) and then draws the graph of a function; otherwise, it draws the surface <span class="m">\\(F(x, y, z) = 0\\)</span>. The type of each trace (ellipse, hyperbola, parabola…) is computed from its equation.</p>
    `,
    },
  };

  const MSG = {
    fr: {
      titrePage: 'Surfaces et traces — UQTR',
      btnLangue: 'EN', btnLangueTitre: 'English version',
      lienCopie: '✓&nbsp;Lien copié', lienEchec: 'Copie impossible : copiez l’adresse de la page.',
      sansWebGL: 'Votre navigateur n’affiche pas la 3D (WebGL 2) : les traces restent visibles dans leurs vues.',
      erreurs: {
        vide: 'Entrez une équation, par exemple z = x^2 + y^2.',
        lettre: 'La lettre « {lettre} » n’est pas permise : utilisez x, y et z.',
        caractere: 'Le caractère « {car} » n’est pas permis.',
        nombre: 'Nombre mal écrit.',
        parenthese: 'Il manque une parenthèse fermante.',
        parentheseEnTrop: 'Il y a une parenthèse fermante en trop.',
        barre: 'Il manque une barre de valeur absolue.',
        incomplet: 'L’expression est incomplète.',
        membreVide: 'Il manque un membre de part et d’autre du signe =.',
        deuxEgal: 'Une seule égalité, s’il vous plaît.',
        syntaxe: 'Expression mal formée.',
        argument: 'Il manque l’argument d’une fonction : écrivez sin(x), sqrt(1 - x^2)…',
        exposant: 'Il manque un exposant après ^.',
        sansVariable: 'L’équation ne contient ni x, ni y, ni z.',
      },
      // types de courbes (l'en-tête des vignettes)
      conique1: {
        ellipse: 'ellipse', cercle: 'cercle', hyperbole: 'hyperbole', parabole: 'parabole', droitesSecantes: 'paire de droites',
        droitesParalleles: 'deux droites parallèles', droite: 'droite', point: 'un point', vide: 'aucun point', plan: 'tout le plan', courbe: '',
      },
      conique: { ellipse: 'ellipse', cercle: 'cercle', hyperbole: 'hyperbole', parabole: 'parabole' },
      demi: { cercle: 'demi-cercle', ellipse: 'demi-ellipse', autre: 'partie d’une ' },
      // la provenance d'un exemple (infobulle du bouton)
      source: { notes: 'Notes de cours', manuel: 'Manuel', cahier: 'Cahier d’exercices' },
      section: 'section',
      traceVide: 'aucun point dans ce plan',
      traceHorsFenetre: 'aucun point dans la fenêtre',
      // limites
      limitesGraphe: R`Entrez une fonction $z = f(x, y)$ (ou choisissez un exemple de la section 3.2).`,
      chemins: {
        axeX: { nom: 'Parallèle à l’axe des x', nom0: 'L’axe des x' },
        axeY: { nom: 'Parallèle à l’axe des y', nom0: 'L’axe des y' },
        droite: { nom: 'Les droites de pente m', nom0: 'Les droites de pente m' },
        parabole: { nom: 'Les paraboles', nom0: 'Les paraboles' },
        paraboleX: { nom: 'Les paraboles couchées', nom0: 'Les paraboles couchées' },
      },
      limDiv: R`la limite n'existe pas`,
      limConv: R`$f$ est continue en $({a}, {b})$ : la limite vaut $ {v}$`,
      limAccord: R`même limite $ {L}$ le long de ces chemins`,
      aucunChemin: 'Cochez au moins un chemin.',
      // bulles
      bulleClic: 'clic : les plans passent par ce point',
      bulleClicLimite: 'clic : le point (a, b) vient ici',
      bulleClicNiveau: 'clic : la courbe de niveau passe par ce point',
      // courbes de niveau
      niveauxGraphe: R`Les courbes de niveau sont celles d’une fonction $z = f(x, y)$ : entrez une fonction (ou choisissez un exemple de la section 3.1).`,
      niveauVide: 'aucun point : f ne prend pas cette valeur',
      // la disposition des vues
      autreVue: 'À droite : {v}',
      nomsVues: { v3d: 'la surface (3D)', vx: 'la trace x = a', vy: 'la trace y = b', vz: 'la trace z = c', vn: 'les courbes de niveau' },
      vueDroite: 'La vue de droite',
    },
    en: {
      titrePage: 'Surfaces and traces — UQTR',
      btnLangue: 'FR', btnLangueTitre: 'Version française',
      lienCopie: '✓&nbsp;Link copied', lienEchec: 'Copy failed: copy the address of the page.',
      sansWebGL: 'Your browser does not display 3D (WebGL 2): the traces remain visible in their views.',
      erreurs: {
        vide: 'Type an equation, for example z = x^2 + y^2.',
        lettre: 'The letter “{lettre}” is not allowed: use x, y and z.',
        caractere: 'The character “{car}” is not allowed.',
        nombre: 'Badly written number.',
        parenthese: 'A closing parenthesis is missing.',
        parentheseEnTrop: 'There is one closing parenthesis too many.',
        barre: 'An absolute value bar is missing.',
        incomplet: 'The expression is incomplete.',
        membreVide: 'One side of the = sign is missing.',
        deuxEgal: 'Only one equality, please.',
        syntaxe: 'Badly formed expression.',
        argument: 'The argument of a function is missing: write sin(x), sqrt(1 - x^2)…',
        exposant: 'An exponent is missing after ^.',
        sansVariable: 'The equation contains neither x, nor y, nor z.',
      },
      conique1: {
        ellipse: 'ellipse', cercle: 'circle', hyperbole: 'hyperbola', parabole: 'parabola', droitesSecantes: 'pair of lines',
        droitesParalleles: 'two parallel lines', droite: 'line', point: 'a point', vide: 'no point', plan: 'whole plane', courbe: '',
      },
      conique: { ellipse: 'ellipse', cercle: 'circle', hyperbole: 'hyperbola', parabole: 'parabola' },
      demi: { cercle: 'semicircle', ellipse: 'half-ellipse', autre: 'part of a ' },
      source: { notes: 'Lecture notes', manuel: 'Textbook', cahier: 'Workbook' },
      section: 'Section',
      traceVide: 'no point in this plane',
      traceHorsFenetre: 'no point in the window',
      limitesGraphe: R`Type a function $z = f(x, y)$ (or pick an example of Section 3.2).`,
      chemins: {
        axeX: { nom: 'Parallel to the x-axis', nom0: 'The x-axis' },
        axeY: { nom: 'Parallel to the y-axis', nom0: 'The y-axis' },
        droite: { nom: 'The lines of slope m', nom0: 'The lines of slope m' },
        parabole: { nom: 'The parabolas', nom0: 'The parabolas' },
        paraboleX: { nom: 'The sideways parabolas', nom0: 'The sideways parabolas' },
      },
      limDiv: 'the limit does not exist',
      limConv: R`$f$ is continuous at $({a}, {b})$: the limit is $ {v}$`,
      limAccord: R`same limit $ {L}$ along these paths`,
      aucunChemin: 'Tick at least one path.',
      bulleClic: 'click: the planes go through this point',
      bulleClicLimite: 'click: the point (a, b) moves here',
      bulleClicNiveau: 'click: the level curve goes through this point',
      niveauxGraphe: R`Level curves are those of a function $z = f(x, y)$: type a function (or pick an example of Section 3.1).`,
      niveauVide: 'no point: f never takes this value',
      autreVue: 'On the right: {v}',
      nomsVues: { v3d: 'the surface (3D)', vx: 'the trace x = a', vy: 'the trace y = b', vz: 'the trace z = c', vn: 'the level curves' },
      vueDroite: 'The right-hand view',
    },
  };

  // ===========================================================================
  //  Éléments et état
  // ===========================================================================
  const el = {
    canvas: $('vue3d'), etiq3d: $('etiq-3d'), titre3d: $('titre-3d'), message3d: $('message-3d'), cons3d: $('conteneur-3d'),
    zone: document.querySelector('.zone-graphe'), commande: $('commande'), outils3d: document.querySelector('.outils-3d'),
    btnsDispo: [...document.querySelectorAll('.btn-dispo')],
    groupesVue: Object.fromEntries([...document.querySelectorAll('.boutons-vue')].map((g) => [g.dataset.cadre, g])),
    onglets: [...document.querySelectorAll('.onglet')],
    vignettes: [0, 1, 2].map((i) => $('vignette-' + i)), svgs: [0, 1, 2].map((i) => $('svg-' + i)),
    tetes: [0, 1, 2].map((i) => $('tete-' + i)), etiq2d: [0, 1, 2].map((i) => $('etiq2d-' + i)),
    vignetteCarte: $('vignette-carte'), svgCarte: $('svg-carte'), teteCarte: $('tete-carte'), etiqCarte: $('etiq2d-carte'),
    vignetteNiveaux: $('vignette-niveaux'), svgNiveaux: $('svg-niveaux'), teteNiveaux: $('tete-niveaux'), etiqNiveaux: $('etiq2d-niveaux'),
    colonneNiveau: document.querySelector('.colonne-plan[data-plan="3"]'),
    choixChemins: $('choix-chemins'), champPa: $('champ-pa'), champPb: $('champ-pb'), verdictCourt: $('verdict-court'),
    actifs: [0, 1, 2, 3].map((i) => $('actif-' + i)), curseurs: [0, 1, 2, 3].map((i) => $('curseur-' + i)),
    vals: [0, 1, 2, 3].map((i) => $('val-' + i)), balayer: [0, 1, 2, 3].map((i) => $('balayer-' + i)),
    rangeesPlan: [...document.querySelectorAll('.rangee-plan[data-plan]')],
    familles: [0, 1, 2, 3].map((i) => $('famille-' + i)), reglages: [0, 1, 2, 3].map((i) => $('reglages-' + i)),
    nbFamille: [0, 1, 2, 3].map((i) => $('nb-' + i)), valeursFamille: [0, 1, 2, 3].map((i) => $('valeurs-' + i)),
    curseurM: $('curseur-m'), valM: $('val-m'), curseurP: $('curseur-p'), valP: $('val-p'),
    rangeesPour: [...document.querySelectorAll('#commande [data-pour]')],
    btnZoomMoins: $('btn-zoom-moins'), btnZoomPlus: $('btn-zoom-plus'), btnRecadrer: $('btn-recadrer'),
    caseMaillage: $('case-maillage'), caseTranslucide: $('case-translucide'), caseEchelle: $('case-echelle'), caseRotation: $('case-rotation'),
    btnLien: $('btn-lien'), bulle: $('bulle'),
    champ: $('champ-equation'), apercu: $('apercu-equation'), erreur: $('erreur-equation'), exemples: $('exemples'),
    btnAide: $('btn-aide'), aide: $('aide'), btnFermerAide: $('btn-fermer-aide'), btnPanneau: $('btn-panneau'),
    btnPleinEcran: $('btn-plein-ecran'), btnLangue: $('btn-langue'), annonce: $('annonce'),
    vuesRapides: [...document.querySelectorAll('.vues-rapides [data-vue]')],
  };

  const etat = {
    langue: 'fr', mode: 'traces',
    src: '', S: null, cat: null,
    boite: null, boiteDepart: null, egale: true,
    maillage: true, translucide: false, rotation: false,
    plans: [{ v: 0, actif: true }, { v: 0, actif: true }, { v: 0, actif: true }], actif: 2,
    niveaux: null,                   // niveaux des figures du manuel (traces voisines z = c, courbes de niveau)
    // les courbes de niveau f(x, y) = k : la valeur de k, la courbe affichée ou non
    niveau: { k: 0, actif: true },
    // plusieurs courbes : les traces x = k (y = k, z = k) et les courbes de niveau f(x, y) = k (indice 3)
    // pour plusieurs valeurs de k (valeurs : calculées au besoin ; n : le nombre choisi avec − et + ;
    // perso : valeurs tapées)
    familles: [0, 1, 2, 3].map(() => ({ actif: false, valeurs: [], n: 5, perso: false, invalide: false })),
    // la disposition des vues, propre à chaque onglet (DISPOSITIONS_DEFAUT) : colonne (la vue en grand
    // à gauche, les autres en colonne à droite), bandeau, grille, cote (deux vues côte à côte) ou
    // seule ; dispoAvant : celle d'avant « seule » ; dispoGrand : la dernière avec une vue en grand
    // (colonne ou bandeau) ; la vue en grand et, côte à côte, la seconde
    dispo: null, dispoAvant: null, dispoGrand: null, grand: null, seconde: null,
    limite: { a: 0, b: 0, chemins: { axeX: true, axeY: true, droite: true, parabole: false, paraboleX: false }, m: 1, p: 1 },
    points: [],
    balayage: null,
    tailles: {},
    survol: null,
    M: null,
  };
  // par défaut : les traces et les limites en colonne, la 3D en grand ; les courbes de niveau : la carte seule
  const DISPOSITIONS_DEFAUT = {
    dispo: { traces: 'colonne', niveau: 'seule', limites: 'colonne' },
    dispoAvant: { traces: 'colonne', niveau: 'colonne', limites: 'colonne' },
    dispoGrand: { traces: 'colonne', niveau: 'colonne', limites: 'colonne' },
    grand: { traces: 'v3d', niveau: 'vn', limites: 'v3d' },
    seconde: { traces: 'vz', niveau: 'v3d', limites: 'chemins' },
  };
  function dispositionsParDefaut() {
    for (const cle in DISPOSITIONS_DEFAUT) etat[cle] = Object.assign({}, DISPOSITIONS_DEFAUT[cle]);
  }
  dispositionsParDefaut();
  let rendu = null;                  // Rendu3D (null si WebGL 2 manque)
  let cacheFantomes = new Map();     // traces fantômes des vignettes (par plan)
  let cacheSym = new Map();

  // ===========================================================================
  //  Textes, nombres, KaTeX
  // ===========================================================================
  function remplir(s, params) { return s.replace(/\{(\w+)\}/g, (m, k) => (params && params[k] !== undefined ? params[k] : m)); }
  function t(cle, params) {
    const v = MSG[etat.langue][cle] !== undefined ? MSG[etat.langue][cle] : MSG.fr[cle];
    return typeof v === 'string' ? remplir(v, params) : v;
  }
  function echapper(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  const L = (o) => (o ? (o[etat.langue] !== undefined ? o[etat.langue] : o.fr) : '');
  const fr = () => etat.langue === 'fr';

  // nombre pour un curseur ou une bulle (texte) ; pour TeX : nb()
  function fmt(v, sig) { return S.ecrireNombre(v, etat.langue, { sig: sig || 4 }); }
  function nb(v, sig) { return S.ecrireNombre(v, etat.langue, { tex: true, sig: sig || 4 }); }
  // (2, 0, 0) comme dans les notes ; (0{,}5\,;\,1) en français quand une coordonnée est décimale
  function texPoint(p) {
    const entiers = p.every((v) => Number.isInteger(+(+v).toFixed(9)));
    const sep = entiers || !fr() ? ', ' : '\\,;\\, ';
    return '(' + p.map((v) => nb(v)).join(sep) + ')';
  }
  function nbJoli(v) {
    const s = S.texNombreJoli(Math.abs(v), etat.langue);
    return (v < 0 ? '-' : '') + s;
  }

  const memoTex = new Map();
  function katexHTML(tex, affichage) {
    const cle = (affichage ? 'D' : 'T') + tex;
    if (memoTex.has(cle)) return memoTex.get(cle);
    let h;
    try { h = window.katex.renderToString(tex, { displayMode: !!affichage, throwOnError: false, output: 'html' }); }
    catch (_) { h = echapper(tex); }
    if (memoTex.size > 3000) memoTex.clear();
    memoTex.set(cle, h);
    return h;
  }
  const K_ = (tex) => katexHTML(tex, false);
  // texte avec des formules entre $ … $
  function rendreTexte(str) {
    return String(str).split(/(\$[^$]+\$)/).map((p) => (p.startsWith('$') && p.endsWith('$') && p.length > 1 ? K_(p.slice(1, -1)) : p)).join('');
  }
  function rendreMaths(racine) {
    racine.querySelectorAll('.m').forEach((e) => {
      if (!e.dataset.tex) e.dataset.tex = e.textContent.replace(/^\\\(|\\\)$/g, '');
      e.innerHTML = K_(e.dataset.tex);
    });
  }

  // ===========================================================================
  //  La surface : analyse, fenêtre, maillage
  // ===========================================================================
  function chargerSurface(src, opts) {
    opts = opts || {};
    let Sn;
    try { Sn = S.analyserEquation(src); }
    catch (e) {
      montrerErreur(e);
      return false;
    }
    cacherErreur();
    etat.src = src;
    etat.S = Sn;
    etat.cat = opts.cat || null;
    cacheFantomes = new Map();
    cacheSym = new Map();
    // fenêtre
    if (opts.boite) etat.boite = copieBoite(opts.boite);
    else if (!opts.garderBoite || !etat.boite) etat.boite = boiteAuto(Sn);
    etat.boiteDepart = copieBoite(etat.boite);
    if (opts.egale !== undefined) etat.egale = opts.egale;
    else if (!opts.garderBoite) etat.egale = egaleAuto(Sn, etat.boite);
    el.caseEchelle.checked = etat.egale;
    // plans, niveaux, limites
    const val = opts.traces ? opts.traces.val : null;
    for (let i = 0; i < 3; i++) {
      if (val) etat.plans[i].v = val[i];
      else if (!opts.garderPlans) etat.plans[i].v = valeurDepartPlan(i);
      if (opts.traces && opts.traces.actifs) etat.plans[i].actif = !!opts.traces.actifs[i];
      etat.plans[i].v = clamp(etat.plans[i].v, etat.boite.min[i], etat.boite.max[i]);
    }
    etat.niveaux = opts.niveaux ? opts.niveaux.slice() : null;
    // la courbe de niveau : à la hauteur de la trace z = c de l'exemple
    if (val) etat.niveau.k = val[2];
    else if (!opts.garderPlans) etat.niveau.k = etat.plans[2].v;
    cacheEtendueK = null;
    etat.niveau.k = clampK(etat.niveau.k);
    if (opts.limite) {
      etat.limite.a = opts.limite.a; etat.limite.b = opts.limite.b;
      etat.limite.m = opts.limite.m === undefined ? 1 : opts.limite.m;
      etat.limite.p = opts.limite.k === undefined ? 1 : opts.limite.k;
      CHEMINS.forEach((c) => { etat.limite.chemins[c] = opts.limite.chemins.includes(c); });
    } else if (!opts.garderLimite) {
      etat.limite.a = 0; etat.limite.b = 0;
      if (Sn.forme === 'graphe' && Sn.axe === 2) {
        etat.limite.a = clamp(0, etat.boite.min[0], etat.boite.max[0]);
        etat.limite.b = clamp(0, etat.boite.min[1], etat.boite.max[1]);
      }
    }
    etat.points = opts.points || [];
    // plusieurs courbes : la case reste cochée, les valeurs sont recalculées pour la nouvelle surface
    etat.familles.forEach((F) => { F.valeurs = []; F.perso = false; F.invalide = false; });
    remailler();
    majPanneauSurface();
    return true;
  }
  const copieBoite = (b) => ({ min: b.min.slice(), max: b.max.slice() });

  // valeur de départ d'un plan : un peu à côté du centre (une trace « générique »)
  function valeurDepartPlan(i) {
    const a = etat.boite.min[i], b = etat.boite.max[i];
    const c = (a + b) / 2, pas = G.pasJoli(b - a, 8);
    return Math.round((c + pas) / pas) * pas;
  }

  // Fenêtre automatique : [−3, 3] pour les variables indépendantes ; hauteur selon les
  // valeurs de f (quantiles) ; surface implicite bornée : ajustée à la surface.
  function boiteAuto(Sn) {
    const b = { min: [-3, -3, -3], max: [3, 3, 3] };
    if (Sn.forme === 'graphe') {
      const e = G.etendueGraphe(Sn, b, 60);
      const w = Sn.axe;
      if (e) {
        let lo = e.q02, hi = e.q98;
        if (e.max - e.min < 1e-9) { lo = e.min - 1; hi = e.max + 1; }
        // une étendue un peu plus large que les quantiles, et qui contient 0 si c'est proche
        const marge = 0.08 * (hi - lo || 1);
        lo -= marge; hi += marge;
        if (lo > 0 && lo < 0.35 * (hi - lo)) lo = 0;
        if (hi < 0 && -hi < 0.35 * (hi - lo)) hi = 0;
        b.min[w] = arrondiJoli(lo, hi - lo, -1); b.max[w] = arrondiJoli(hi, hi - lo, 1);
      }
      return b;
    }
    // implicite : bornée dans [−6, 6]³ ? alors fenêtre ajustée
    const grande = { min: [-6, -6, -6], max: [6, 6, 6] };
    try {
      const M = G.maillerImplicite(Sn, grande, 40);
      const E = G.englobante(M);
      if (E) {
        const borne = [0, 1, 2].every((i) => E.min[i] > grande.min[i] + 0.4 && E.max[i] < grande.max[i] - 0.4);
        if (borne) {
          const r = Math.max(...[0, 1, 2].map((i) => Math.max(Math.abs(E.min[i]), Math.abs(E.max[i])))) * 1.18;
          const centre = [0, 1, 2].map((i) => {
            const c = (E.min[i] + E.max[i]) / 2;
            return Math.abs(c) < 0.25 * r ? 0 : c;
          });
          for (let i = 0; i < 3; i++) {
            const demi = Math.max((E.max[i] - E.min[i]) / 2 * 1.25, Math.abs(centre[i]) ? 0 : r * 0.5);
            const h = arrondiJoli(Math.max(demi, r * 0.55), r, 1);
            b.min[i] = centre[i] - h; b.max[i] = centre[i] + h;
          }
        }
      }
    } catch (_) { /* fenêtre par défaut */ }
    return b;
  }
  function arrondiJoli(v, etendue, sens) {
    const pas = G.pasJoli(Math.abs(etendue) || 1, 10);
    return (sens < 0 ? Math.floor(v / pas) : Math.ceil(v / pas)) * pas;
  }
  // même échelle quand les étendues sont comparables
  function egaleAuto(Sn, b) {
    const r = [0, 1, 2].map((i) => b.max[i] - b.min[i]);
    return Math.max(...r) / Math.min(...r) <= 2.6;
  }
  function echellesAffichage() {
    if (etat.egale) return [1, 1, 1];
    const b = etat.boite, r = [0, 1, 2].map((i) => b.max[i] - b.min[i]);
    const S0 = etat.S;
    if (S0 && S0.forme === 'graphe') {
      // la variable dépendante est ramenée à 1,1 fois la plus grande étendue horizontale
      const w = S0.axe, [u, v] = AUTRES[w];
      const e = [1, 1, 1];
      const ruv = Math.max(r[u], r[v]);
      e[u] = 1; e[v] = 1;
      e[w] = 1.05 * ruv / r[w];
      return e;
    }
    const m = Math.max(...r);
    return r.map((x) => m / x);
  }

  function remailler() {
    const Sn = etat.S;
    if (!Sn) return;
    const b = etat.boite;
    let M;
    const t0 = performance.now();
    try {
      if (Sn.forme === 'graphe') M = G.maillerGraphe(Sn, b, 160);
      else {
        // un peu plus grand que la fenêtre : le bord est coupé net par le nuanceur, sans dents de scie
        const n = resolutionImplicite();
        const g = { min: [], max: [] };
        for (let i = 0; i < 3; i++) { const h = (b.max[i] - b.min[i]) * 0.04; g.min[i] = b.min[i] - h; g.max[i] = b.max[i] + h; }
        M = G.maillerImplicite(Sn, g, n);
      }
    } catch (e) { M = null; }
    etat.tempsMaillage = performance.now() - t0;
    etat.M = M;
    if (rendu) {
      rendu.definirBoite(b, echellesAffichage());
      rendu.definirSurface(M);
    }
    const vide = !M || !M.indices.length;
    el.message3d.hidden = !vide;
    if (vide) el.message3d.textContent = t('surfaceVide');
    cacheFantomes = new Map();
    majTout();
  }
  function resolutionImplicite() {
    // plus fin sur un grand écran ; le maillage reste sous ~150 ms
    const w = el.cons3d.clientWidth || 600;
    return w > 900 ? 80 : w > 500 ? 70 : 60;
  }

  // ===========================================================================
  //  La scène 3D : axes, plans, traces, chemins, points, étiquettes
  // ===========================================================================
  let etiquettes3D = [];     // { p: [x,y,z], html, classe }
  function majScene() {
    if (!rendu || !etat.S) return;
    const b = etat.boite;
    const st = rendu.styleSurface;
    // surface : maillage, translucidité, couleur
    const pas = [0, 1, 2].map((i) => (etat.maillage ? G.pasJoli(b.max[i] - b.min[i], 9) : 0));
    st.pas = pas;
    st.alpha = etat.translucide ? 0.55 : 1;
    st.axeCouleur = etat.S.forme === 'graphe' ? etat.S.axe : 2;
    if (etat.mode === 'limites') { st.bas = Rendu3D.hex('#E3EEE7'); st.haut = Rendu3D.hex('#BFDCCB'); }
    else { st.bas = Rendu3D.hex('#E9D9A6'); st.haut = Rendu3D.hex('#3E9E72'); }
    st.uni = 0;
    rendu.retirerLignes('trace');
    rendu.retirerLignes('chemin');
    rendu.retirerLignes('releve');
    rendu.retirerLignes('cadre');
    rendu.retirerLignes('verticale');
    rendu.retirerLignes('niveau');
    rendu.retirerFleches('chemins');      // les flèches des chemins (onglet des limites seulement)
    majFamilles3D();
    etiquettes3D = [];
    majAxes();
    const points = etat.points.map((q) => ({ p: q.p, couleur: '#1C1C1A', taille: 8 }));
    etat.points.forEach((q) => etiquettes3D.push({ p: q.p, html: K_(q.t), classe: 'point' }));
    if (etat.mode === 'traces') sceneTraces();
    else if (etat.mode === 'niveau') sceneNiveaux();
    else sceneLimites(points);
    if (etat.survol && etat.survol.p) points.push({ p: etat.survol.p, couleur: '#1C1C1A', taille: 9 });
    rendu.definirPoints(points);
    rendu.demander();
  }

  function majAxes() {
    const b = etat.boite;
    // les axes dépassent la boîte d'environ 8 % de la taille affichée
    const ext = [0, 1, 2].map((i) => 0.17 / rendu.echelle[i]);
    const lignes = [], fleches = [];
    const o = [0, 1, 2].map((i) => clamp(0, b.min[i], b.max[i]));
    for (let i = 0; i < 3; i++) {
      const p = o.slice(), q = o.slice();
      p[i] = b.min[i]; q[i] = b.max[i] + ext[i];
      lignes.push([p, q]);
      const d = [0, 0, 0]; d[i] = ext[i] * 0.4;
      fleches.push({ pointe: q, dir: d });
      const lab = o.slice(); lab[i] = b.max[i] + ext[i] * 1.55;
      etiquettes3D.push({ p: lab, html: K_(VARS[i]), classe: 'axe' });
    }
    rendu.definirLignes('axes', lignes, { couleur: '#4D4D4D', largeur: 1.35, cachee: 'tirets', tirets: 0.035, couper: false });
    rendu.definirFleches('axes', fleches, '#4D4D4D', 4.6);
  }

  // ---------------------------------------------------------------- traces
  function sceneTraces() {
    const b = etat.boite, Sn = etat.S;
    const plans = [];
    for (let i = 0; i < 3; i++) {
      const P = etat.plans[i];
      if (!P.actif) continue;
      plans.push({ axe: i, valeur: P.v, couleur: COUL_PLAN[i], alpha: 0.075 });
      const T = traceCourante(i);
      rendu.definirLignes('trace:' + i, T.lignes3D, { couleur: COUL_PLAN[i], largeur: 3.4, cachee: 'tirets', tirets: 0.04, couper: true });
      // cadre du plan
      const [s, u] = AUTRES[i];
      const coin = (cs, cu) => { const p = [0, 0, 0]; p[i] = P.v; p[s] = cs ? b.max[s] : b.min[s]; p[u] = cu ? b.max[u] : b.min[u]; return p; };
      rendu.definirLignes('cadre:' + i, [[coin(0, 0), coin(1, 0), coin(1, 1), coin(0, 1), coin(0, 0)]], { couleur: COUL_PLAN[i], largeur: 1.1, alpha: 0.4, cachee: 'aucune', couper: false });
      const lab = [0, 0, 0]; lab[i] = P.v; lab[s] = b.max[s]; lab[u] = b.max[u];
      etiquettes3D.push({ p: lab, html: K_(VARS[i] + ' = ' + nb(P.v)), classe: 'plan p' + i });
    }
    rendu.definirPlans(plans);
    void Sn;
  }
  // trace (avec un petit cache : la même valeur n'est pas recalculée)
  const cacheTrace = [null, null, null];
  function traceCourante(i, res) {
    const v = etat.plans[i].v;
    const c = cacheTrace[i];
    if (c && c.S === etat.S && c.v === v && c.boite === etat.boite && (!res || c.res >= res)) return c.T;
    const T = G.tracePlan(etat.S, i, v, etat.boite, { res: res || 220, n: 900 });
    cacheTrace[i] = { S: etat.S, v, boite: etat.boite, res: res || 220, T };
    return T;
  }

  // ---------------------------------------------------------------- plusieurs courbes (familles de traces)
  // l'étendue de la surface dans la fenêtre, le long de l'axe i (d'après le maillage)
  function etendueAxe(i) {
    const b = etat.boite, M = etat.M;
    let lo = Infinity, hi = -Infinity;
    if (M && M.positions.length) {
      const P = M.positions, tol = [0, 1, 2].map((j) => 1e-6 * (b.max[j] - b.min[j]));
      for (let k = 0; k < P.length; k += 3) {
        if (P[k] < b.min[0] - tol[0] || P[k] > b.max[0] + tol[0] || P[k + 1] < b.min[1] - tol[1] || P[k + 1] > b.max[1] + tol[1] ||
          P[k + 2] < b.min[2] - tol[2] || P[k + 2] > b.max[2] + tol[2]) continue;
        const v = P[k + i];
        if (v < lo) lo = v;
        if (v > hi) hi = v;
      }
    }
    if (!(hi > lo)) { lo = b.min[i]; hi = b.max[i]; }
    return [Math.max(lo, b.min[i]), Math.min(hi, b.max[i])];
  }
  // n valeurs « rondes », également espacées, à l'intérieur de l'étendue de la surface (des valeurs
  // de f pour les courbes de niveau) : pas de 1, 1,5, 2, 2,5, 3, 4, 5, 6 ou 8 (× 10^k), centrées au
  // milieu de l'étendue
  function valeursAuto(i, n) {
    const [lo, hi] = i === 3 ? etendueK() : etendueAxe(i);
    const L = hi - lo;
    const milieu = (lo + hi) / 2;
    if (n <= 1 || !(L > 0)) return [+milieu.toPrecision(3)];
    const cible = 0.9 * L / (n - 1);
    const p = Math.pow(10, Math.floor(Math.log10(cible)));
    let h = p;
    for (const m of [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8]) if (m * p <= cible * (1 + 1e-9)) h = m * p;
    // n impair : le centre est un multiple de h ; n pair : à mi-chemin (les valeurs sont alors des multiples de h)
    const base = n % 2 ? Math.round(milieu / h) * h : (Math.round(milieu / h - 0.5) + 0.5) * h;
    const marge = 0.02 * L, demi = (n - 1) / 2 * h;
    let c = milieu;
    for (const d of [0, -0.5, 0.5, -1, 1, -1.5, 1.5]) {
      const e = base + d * h;
      if (e - demi >= lo + marge && e + demi <= hi - marge) { c = e; break; }
    }
    return Array.from({ length: n }, (_, j) => +(c + (j - (n - 1) / 2) * h).toPrecision(10));
  }
  // les valeurs par défaut : les niveaux de l'exemple (traces z = c, courbes de niveau), sinon n valeurs régulières
  function valeursDefaut(i) {
    const b = etat.boite;
    if (i >= 2 && etat.niveaux) {
      const [lo, hi] = i === 3 ? etendueK() : [b.min[2], b.max[2]];
      const v = etat.niveaux.filter((w) => (i === 3 ? w >= lo && w <= hi : w > lo && w < hi));
      if (v.length >= 2) return v;
    }
    return valeursAuto(i, etat.familles[i].n);
  }
  function valeursFamille(i) {
    const F = etat.familles[i];
    if (!F.valeurs.length) F.valeurs = valeursDefaut(i);
    return F.valeurs;
  }
  // les traces de la famille (en cache : elles ne dépendent pas des curseurs) ; famille 3 : les
  // courbes de niveau f(x, y) = k (la trace z = k, sans la fenêtre en z : seulement dans le plan xy)
  const cacheFamille = [null, null, null, null];
  function tracesFamille(i) {
    const vals = valeursFamille(i), b = etat.boite, ax = AXE_FAMILLE[i];
    const cle = vals.join(';');
    const c = cacheFamille[i];
    if (c && c.S === etat.S && c.boite === b && c.cle === cle) return c;
    const [lo, hi] = i === 3 ? etendueK() : [b.min[ax], b.max[ax]];
    const liste = vals.filter((v) => v >= lo && v <= hi).map((v) => ({ v, T: G.tracePlan(etat.S, ax, v, b, { res: 160, n: 600 }) }));
    cacheFamille[i] = { S: etat.S, boite: b, cle, liste };
    return cacheFamille[i];
  }
  // dans la vue 3D : les courbes de chaque famille sur la surface, ou dans le plan xy pour les
  // courbes de niveau (envoyées au rendu seulement si elles changent)
  const familles3D = [null, null, null, null];
  function majFamilles3D() {
    for (let i = 0; i < 4; i++) {
      const montrer = !!etat.S && etat.familles[i].actif && (i < 3 ? etat.mode === 'traces' : etat.mode === 'niveau' && estFonctionXY());
      const c = montrer ? tracesFamille(i) : null;
      if (c === familles3D[i]) continue;
      familles3D[i] = c;
      let lignes = null;
      if (c && i < 3) lignes = c.liste.flatMap((f) => f.T.lignes3D);
      else if (c) { const z0 = planXY(); lignes = c.liste.flatMap((f) => f.T.lignes2D.map((l) => l.map(([x, y]) => [x, y, z0]))); }
      rendu.definirLignes('famille:' + i, lignes, { couleur: COUL_PLAN[i], largeur: i < 3 ? 2.2 : 2.4, cachee: i < 3 ? 'pale' : 'tirets', tirets: 0.035, couper: true });
    }
  }
  // dans la vignette : les courbes de la famille, dans la couleur du plan, avec leur valeur
  function dessinerFamille2D(i, G2, g, couche) {
    const liste = tracesFamille(i).liste;
    const sym = i < 3 && symetriquePlan(i);      // les courbes de niveau f = k et f = −k ne se confondent pas
    const prises = [];
    for (const f of liste) {
      // surface symétrique par rapport au plan x_i = 0 : les traces en k et −k se superposent (± k)
      const jumelle = sym && Math.abs(f.v) > 1e-12 && liste.some((w) => Math.abs(w.v + f.v) < 1e-9 * (1 + Math.abs(f.v)));
      if (jumelle && f.v < 0) continue;
      if (!f.T.lignes2D.length) continue;
      svgEl('path', { d: chemin2D(f.T.lignes2D, G2), class: 'g-famille p' + i }, g);
      if (G2.W <= 120) continue;
      // l'étiquette : le premier point libre, le long des plus longues lignes de la courbe
      const lignes = f.T.lignes2D.slice().sort((a, c) => c.length - a.length).slice(0, 3);
      let place = null;
      for (const l of lignes) {
        for (const q of [0.82, 0.62, 0.42, 0.22, 0.93, 0.08]) {
          const pt = l[Math.floor((l.length - 1) * q)];
          if (!pt) continue;
          const X = G2.X(pt[0]), Y = G2.Y(pt[1]);
          if (X < G2.x0 + 10 || X > G2.x1 - 10 || Y < G2.y0 + 7 || Y > G2.y1 - 7) continue;
          if (prises.some(([a, c]) => Math.abs(a - X) < 24 && Math.abs(c - Y) < 12)) continue;
          place = [X, Y];
          break;
        }
        if (place) break;
      }
      if (!place) continue;
      prises.push(place);
      etiquette2D(couche, place[0], place[1], K_((jumelle ? '\\pm ' : '') + nb(f.v)), 'famille p' + i);
    }
  }
  // les valeurs, pour le champ : « −2 ; −1 ; 0 » (fr), « −2, −1, 0 » (en)
  function texteValeurs(vals) { return vals.map((v) => fmt(v, 6)).join(fr() ? ' ; ' : ', '); }

  // ---------------------------------------------------------------- courbes de niveau f(x, y) = k
  // pour une fonction z = f(x, y) seulement ; les courbes sont tracées dans le plan xy (z = 0 dans la
  // vue 3D, ou le plancher de la fenêtre si 0 n'y est pas), jamais sur la surface
  function estFonctionXY() {
    const Sn = etat.S;
    return !!Sn && Sn.forme === 'graphe' && Sn.axe === 2;
  }
  function planXY() { return clamp(0, etat.boite.min[2], etat.boite.max[2]); }
  // les valeurs de k : les valeurs de f sur le rectangle de la fenêtre (étendue robuste : quantiles,
  // ou le minimum et le maximum s'ils en sont proches), réunies avec la fenêtre en z
  let cacheEtendueK = null;
  function etendueK() {
    const b = etat.boite;
    if (cacheEtendueK && cacheEtendueK.S === etat.S && cacheEtendueK.boite === b) return cacheEtendueK.v;
    let lo = b.min[2], hi = b.max[2];
    if (estFonctionXY()) {
      const e = G.etendueGraphe(etat.S, b, 80);
      if (e && e.max > e.min) {
        const L = Math.max(e.q98 - e.q02, 1e-9 * (Math.abs(e.max) + Math.abs(e.min)));
        const rLo = e.q02 - e.min <= 0.25 * L ? e.min : e.q02;
        const rHi = e.max - e.q98 <= 0.25 * L ? e.max : e.q98;
        lo = Math.min(lo, arrondiJoli(rLo, rHi - rLo, -1));
        hi = Math.max(hi, arrondiJoli(rHi, rHi - rLo, 1));
      }
    }
    cacheEtendueK = { S: etat.S, boite: b, v: [+lo.toPrecision(12), +hi.toPrecision(12)] };
    return cacheEtendueK.v;
  }
  function clampK(v) { const [lo, hi] = etendueK(); return +clamp(v, lo, hi).toPrecision(12); }
  // le curseur de k : valeur ↔ position (0 … 1000)
  function posCurseurK(v) { const [lo, hi] = etendueK(); return Math.round(1000 * (v - lo) / (hi - lo)); }
  function valCurseurK(u) {
    const [lo, hi] = etendueK();
    const pas = G.pasJoli(hi - lo, 200);
    const v = Math.round((lo + (u / 1000) * (hi - lo)) / pas) * pas;
    return clampK(Math.abs(v) < pas * 1e-6 ? 0 : v);
  }
  // la courbe f(x, y) = k (avec un petit cache)
  let cacheNiveau = null;
  function traceNiveau(res) {
    const k = etat.niveau.k, c = cacheNiveau;
    if (c && c.S === etat.S && c.k === k && c.boite === etat.boite && (!res || c.res >= res)) return c.T;
    const T = G.tracePlan(etat.S, 2, k, etat.boite, { res: res || 220, n: 900 });
    cacheNiveau = { S: etat.S, k, boite: etat.boite, res: res || 220, T };
    return T;
  }
  // un point de la courbe pour son étiquette : le long de sa plus longue ligne
  function pointEtiquette(lignes, q) {
    if (!lignes.length) return null;
    const l = lignes.reduce((a, c) => (c.length > a.length ? c : a), lignes[0]);
    return l[Math.floor((l.length - 1) * (q === undefined ? 0.82 : q))] || l[0];
  }
  function sceneNiveaux() {
    if (!estFonctionXY()) { rendu.definirPlans([]); return; }
    const b = etat.boite, z0 = planXY();
    // le plan xy : un voile léger et son cadre
    rendu.definirPlans([{ axe: 2, valeur: z0, couleur: COUL_PLAN[3], alpha: 0.06 }]);
    const coin = (cx, cy) => [cx ? b.max[0] : b.min[0], cy ? b.max[1] : b.min[1], z0];
    rendu.definirLignes('cadre:niveau', [[coin(0, 0), coin(1, 0), coin(1, 1), coin(0, 1), coin(0, 0)]],
      { couleur: COUL_PLAN[3], largeur: 1.1, alpha: 0.4, cachee: 'aucune', couper: false });
    if (!etat.niveau.actif) return;
    const T = traceNiveau();
    rendu.definirLignes('niveau', T.lignes2D.map((l) => l.map(([x, y]) => [x, y, z0])),
      { couleur: COUL_PLAN[3], largeur: 3.4, cachee: 'tirets', tirets: 0.04, couper: true });
    const pt = pointEtiquette(T.lignes2D);
    if (pt) etiquettes3D.push({ p: [pt[0], pt[1], z0], html: K_('k = ' + nb(etat.niveau.k)), classe: 'plan p3' });
  }

  // ---------------------------------------------------------------- limites
  function rayonChemins() {
    const b = etat.boite;
    return 0.5 * Math.min(b.max[0] - b.min[0], b.max[1] - b.min[1]);
  }
  function cheminParam(nom) {
    const c = { type: nom, m: etat.limite.m, k: etat.limite.p };
    return c;
  }
  function sceneLimites(points) {
    rendu.definirPlans([]);
    const Sn = etat.S;
    if (!(Sn.forme === 'graphe' && Sn.axe === 2)) return;
    const b = etat.boite, { a, b: bb } = etat.limite;
    const sol = b.min[2];
    const r = rayonChemins();
    const fl = [];
    for (const nom of CHEMINS) {
      if (!etat.limite.chemins[nom]) continue;
      const ch = cheminParam(nom);
      const coul = COUL_CHEMIN[nom];
      const n = 260;
      const auSol = [], releve = [[], []];
      for (let s = 0; s < 2; s++) {
        const sg = s ? -1 : 1;
        const ligneSol = [];
        for (let j = n; j >= 1; j--) {
          const tt = sg * r * Math.pow(j / n, 1.4);
          const [x, y] = S.cheminPoint(ch, a, bb, tt);
          ligneSol.push([x, y, sol]);
          const z = Sn.f(x, y);
          if (finie(z) && z >= b.min[2] && z <= b.max[2]) releve[s].push([x, y, z]);
          else if (releve[s].length) { releve.push(releve[s]); releve[s] = []; }
        }
        auSol.push(ligneSol);
        // flèche vers le point (sur le sol), aux deux tiers du chemin
        const t1 = sg * r * 0.42, t2 = sg * r * 0.36;
        const p1 = S.cheminPoint(ch, a, bb, t1), p2 = S.cheminPoint(ch, a, bb, t2);
        fl.push({ pointe: [p2[0], p2[1], sol], dir: [p2[0] - p1[0], p2[1] - p1[1], 0] });
      }
      rendu.definirLignes('chemin:' + nom, auSol, { couleur: coul, largeur: 2.6, cachee: 'pale', couper: true, decalage: 0.001 });
      rendu.definirLignes('releve:' + nom, releve.filter((l) => l.length > 1), { couleur: coul, largeur: 3.4, cachee: 'tirets', couper: true });
      rendu.definirFleches('chemins:' + nom, fl.splice(0), coul, 5.5);
      // la limite le long du chemin : un point sur la verticale
      const res = etat.resultatsLimites && etat.resultatsLimites[nom];
      if (res && res.valeurs) {
        for (const v of res.valeurs) if (finie(v) && v >= b.min[2] && v <= b.max[2]) points.push({ p: [a, bb, v], couleur: coul, taille: 10 });
      }
    }
    // la verticale au-dessus de (a, b) et le point (a, b) au sol
    rendu.definirLignes('verticale', [[[a, bb, sol], [a, bb, b.max[2]]]], { couleur: '#4D4D4D', largeur: 1.3, pointille: 0.03, cachee: 'aucune', couper: false, devant: true });
    points.push({ p: [a, bb, sol], couleur: '#1C1C1A', taille: 9 });
    etiquettes3D.push({ p: [a, bb, sol], html: K_(texPoint([a, bb])), classe: 'point' });
  }

  // ---------------------------------------------------------------- étiquettes (après chaque image)
  const poolEtiq = [];
  function placerEtiquettes() {
    if (!rendu) return;
    const W = rendu.largeur, H = rendu.hauteur;
    const mat = rendu.dernieresMatrices;
    let k = 0;
    for (const e of etiquettes3D) {
      const q = rendu.projeter(e.p, mat);
      let d = poolEtiq[k];
      if (!d) { d = document.createElement('div'); el.etiq3d.appendChild(d); poolEtiq[k] = d; }
      k++;
      if (!q || q.x < -40 || q.y < -20 || q.x > W + 40 || q.y > H + 20) { d.hidden = true; continue; }
      d.hidden = false;
      const cls = 'etiq ' + e.classe;
      if (d.className !== cls) d.className = cls;
      if (d._html !== e.html) { d.innerHTML = e.html; d._html = e.html; }
      let x = q.x, y = q.y;
      if (e.classe === 'grad') { y += 9; }
      d.style.transform = '';
      d.style.left = x + 'px';
      d.style.top = y + 'px';
    }
    for (; k < poolEtiq.length; k++) poolEtiq[k].hidden = true;
  }

  // ===========================================================================
  //  Les vignettes 2D (SVG) : une trace dans son plan, avec ses voisines
  // ===========================================================================
  const NS = 'http://www.w3.org/2000/svg';
  function svgEl(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function etiquette2D(couche, x, y, html, classe) {
    const d = document.createElement('div');
    d.className = 'etiq2d ' + (classe || '');
    d.innerHTML = html;
    d.style.left = x + 'px';
    d.style.top = y + 'px';
    couche.appendChild(d);
    return d;
  }
  // repère d'une vignette : échelle commune (proportions de la vue 3D)
  function repere2D(svg, is, it, marges) {
    const r = svg.getBoundingClientRect();
    const W = Math.max(60, r.width), H = Math.max(60, r.height);
    const b = etat.boite, e = echellesAffichage();
    const m = marges || { g: 30, d: 16, h: 12, b: 22 };
    const s0 = b.min[is], s1 = b.max[is], t0 = b.min[it], t1 = b.max[it];
    const kx = (W - m.g - m.d) / ((s1 - s0) * e[is]), ky = (H - m.h - m.b) / ((t1 - t0) * e[it]);
    const k = Math.min(kx, ky);
    const px = k * e[is], py = k * e[it];
    const ox = m.g + (W - m.g - m.d - (s1 - s0) * px) / 2, oy = m.h + (H - m.h - m.b - (t1 - t0) * py) / 2;
    return {
      W, H, s0, s1, t0, t1,
      X: (s) => ox + (s - s0) * px, Y: (tt) => oy + (t1 - tt) * py,
      S_: (X) => s0 + (X - ox) / px, T_: (Y) => t1 - (Y - oy) / py,
      x0: ox, x1: ox + (s1 - s0) * px, y0: oy, y1: oy + (t1 - t0) * py,
    };
  }
  function dessinerAxes2D(svg, couche, G2, ns, nt) {
    const gr = svgEl('g', {}, svg);
    const gs = G.graduations(G2.s0, G2.s1, Math.max(3, Math.round((G2.x1 - G2.x0) / 70)));
    const gt = G.graduations(G2.t0, G2.t1, Math.max(3, Math.round((G2.y1 - G2.y0) / 45)));
    for (const s of gs) svgEl('line', { x1: G2.X(s), x2: G2.X(s), y1: G2.y0, y2: G2.y1, class: 'g-grille' }, gr);
    for (const v of gt) svgEl('line', { x1: G2.x0, x2: G2.x1, y1: G2.Y(v), y2: G2.Y(v), class: 'g-grille' }, gr);
    svgEl('rect', { x: G2.x0, y: G2.y0, width: G2.x1 - G2.x0, height: G2.y1 - G2.y0, fill: 'none', stroke: '#E3E1D8' }, gr);
    // axes (dans la fenêtre)
    const sx = clamp(0, G2.s0, G2.s1), ty = clamp(0, G2.t0, G2.t1);
    svgEl('line', { x1: G2.x0, x2: G2.x1 + 6, y1: G2.Y(ty), y2: G2.Y(ty), class: 'g-axe' }, gr);
    svgEl('line', { x1: G2.X(sx), x2: G2.X(sx), y1: G2.y1, y2: G2.y0 - 6, class: 'g-axe' }, gr);
    svgEl('path', { d: `M${G2.x1 + 10},${G2.Y(ty)} l-7,-3.5 v7 z`, class: 'g-fleche' }, gr);
    svgEl('path', { d: `M${G2.X(sx)},${G2.y0 - 10} l-3.5,7 h7 z`, class: 'g-fleche' }, gr);
    etiquette2D(couche, G2.x1 + 10, G2.Y(ty) + 11, K_(ns), 'axe');
    etiquette2D(couche, G2.X(sx) - 11, G2.y0 - 6, K_(nt), 'axe');
    // quelques graduations
    const pasS = gs.length > 1 ? gs[1] - gs[0] : 1;
    for (const s of gs) if (Math.abs(s - sx) > pasS * 0.01 && G2.X(s) < G2.x1 - 10) etiquette2D(couche, G2.X(s), Math.min(G2.Y(ty) + 9, G2.y1 + 9), echapper(fmt(s, 3)), 'grad2d');
    const pasT = gt.length > 1 ? gt[1] - gt[0] : 1;
    for (const v of gt) if (Math.abs(v - ty) > pasT * 0.01 && G2.Y(v) > G2.y0 + 8) etiquette2D(couche, Math.max(G2.X(sx) - 4, G2.x0 - 4), G2.Y(v), echapper(fmt(v, 3)), 'grad2d gauche');
    return gr;
  }
  function chemin2D(lignes, G2) {
    let d = '';
    for (const l of lignes) {
      l.forEach((p, k) => { d += (k ? 'L' : 'M') + G2.X(p[0]).toFixed(1) + ',' + G2.Y(p[1]).toFixed(1); });
    }
    return d;
  }
  // les traces voisines (fantômes) pour d'autres valeurs du plan
  function fantomes(i) {
    const cle = i;
    const c = cacheFantomes.get(cle);
    if (c && c.S === etat.S && c.boite === etat.boite) return c.liste;
    const b = etat.boite;
    // les niveaux de l'exemple (courbes de niveau des figures du manuel), sinon des valeurs régulières
    const choisis = i === 2 && etat.niveaux ? etat.niveaux.filter((v) => v > b.min[2] && v < b.max[2]) : null;
    const vals = choisis && choisis.length > 1 ? choisis : G.graduations(b.min[i], b.max[i], 6).filter((v) => v > b.min[i] && v < b.max[i]);
    const sym = symetriquePlan(i);
    const liste = [];
    for (const v of vals) {
      if (sym && v < 0 && vals.some((w) => Math.abs(w + v) < 1e-9)) continue;
      const T = G.tracePlan(etat.S, i, v, b, { res: 110, n: 400 });
      liste.push({ v, lignes: T.lignes2D, pm: sym && v > 0 && vals.some((w) => Math.abs(w + v) < 1e-9) });
    }
    cacheFantomes.set(cle, { S: etat.S, boite: etat.boite, liste });
    return liste;
  }
  // les fantômes en gris, sauf celui de la valeur courante v, avec leur valeur au bout de leur plus longue ligne
  function dessinerFantomes(fs, v, G2, g, couche) {
    const pasV = fs.length > 1 ? Math.abs(fs[1].v - fs[0].v) : 1;
    for (const f of fs) {
      if (Math.abs(f.v - v) < 1e-9 * pasV) continue;
      if (!f.lignes.length) continue;
      svgEl('path', { d: chemin2D(f.lignes, G2), class: 'g-fantome' }, g);
    }
    if (G2.W <= 160 || !fs.length) return;
    const prises = [];
    for (const f of fs) {
      if (!f.lignes.length || Math.abs(f.v - v) < 1e-9 * pasV) continue;
      const l = f.lignes.reduce((a, c) => (c.length > a.length ? c : a), f.lignes[0]);
      const pt = l[Math.floor(l.length * 0.82)] || l[0];
      const X = G2.X(pt[0]), Y = G2.Y(pt[1]);
      if (X < G2.x0 + 8 || X > G2.x1 - 8 || Y < G2.y0 + 6 || Y > G2.y1 - 6) continue;
      if (prises.some(([a, c]) => Math.abs(a - X) < 26 && Math.abs(c - Y) < 12)) continue;
      prises.push([X, Y]);
      etiquette2D(couche, X, Y, K_((f.pm ? '\\pm ' : '') + nb(f.v)), 'fantome');
    }
  }
  // les courbes de niveau voisines (grises) : les niveaux de l'exemple, sinon des valeurs régulières de f
  let cacheFantomesK = null;
  function fantomesNiveaux() {
    const b = etat.boite, c = cacheFantomesK;
    if (c && c.S === etat.S && c.boite === b) return c.liste;
    const [lo, hi] = etendueK();
    const choisis = etat.niveaux ? etat.niveaux.filter((v) => v >= lo && v <= hi) : null;
    const vals = choisis && choisis.length > 1 ? choisis : G.graduations(lo, hi, 6).filter((v) => v > lo && v < hi);
    const liste = vals.map((v) => ({ v, lignes: G.tracePlan(etat.S, 2, v, b, { res: 110, n: 400 }).lignes2D, pm: false }));
    cacheFantomesK = { S: etat.S, boite: b, liste };
    return liste;
  }
  // la carte des courbes de niveau : le plan xy, la courbe f(x, y) = k, ses voisines ou la famille
  function dessinerCarteNiveaux() {
    const svg = el.svgNiveaux, couche = el.etiqNiveaux;
    svg.innerHTML = ''; couche.innerHTML = '';
    if (!etat.S) return;
    const N = etat.niveau, F = etat.familles[3];
    if (!estFonctionXY()) {
      el.teteNiveaux.innerHTML = '';
      el.vignetteNiveaux.classList.remove('inactive');
      const r = svg.getBoundingClientRect();
      etiquette2D(couche, Math.max(80, r.width) / 2, Math.max(60, r.height) / 2, rendreTexte(t('niveauxGraphe')), 'vide');
      return;
    }
    el.vignetteNiveaux.classList.toggle('inactive', !N.actif && !F.actif);
    const G2 = repere2D(svg, 0, 1);
    dessinerAxes2D(svg, couche, G2, 'x', 'y');
    const defs = svgEl('defs', {}, svg);
    const cp = svgEl('clipPath', { id: 'clip-niveaux' }, defs);
    svgEl('rect', { x: G2.x0, y: G2.y0, width: G2.x1 - G2.x0, height: G2.y1 - G2.y0 }, cp);
    const g = svgEl('g', { 'clip-path': 'url(#clip-niveaux)' }, svg);
    // plusieurs courbes : la famille remplace les courbes voisines (grises)
    if (F.actif) dessinerFamille2D(3, G2, g, couche);
    else dessinerFantomes(fantomesNiveaux(), N.k, G2, g, couche);
    // la courbe f(x, y) = k
    const T = traceNiveau();
    if (T.lignes2D.length && N.actif) svgEl('path', { d: chemin2D(T.lignes2D, G2), class: 'g-courbe p3' }, g);
    // en-tête : la valeur de k (sa pastille) et le type de la courbe
    const eqT = equationTraceMemo(2, N.k);
    let html = '<span class="pastille-plan">' + K_('k = ' + nb(N.k)) + '</span>';
    const type = typeCourbe(eqT);
    if (type) html += '<span class="type">' + echapper(type) + '</span>';
    el.teteNiveaux.innerHTML = html;
    if (!T.lignes2D.length && N.actif) {
      const vide = eqT.conique && eqT.conique.type === 'vide';
      etiquette2D(couche, (G2.x0 + G2.x1) / 2, (G2.y0 + G2.y1) / 2, echapper(vide ? t('niveauVide') : t('traceHorsFenetre')), 'vide');
    }
  }
  // la surface est-elle symétrique par rapport au plan x_i = 0 ? (traces en ±k identiques)
  function symetriquePlan(i) {
    if (cacheSym.has(i) && cacheSym.get(i).S === etat.S) return cacheSym.get(i).v;
    const F = etat.S.Ffn;
    let ok = true;
    for (let k = 0; k < 40 && ok; k++) {
      const p = [Math.sin(k * 12.9898) * 2.3, Math.cos(k * 78.233) * 2.1, Math.sin(k * 3.71 + 1) * 1.9];
      const q = p.slice(); q[i] = -q[i];
      const a = F(p[0], p[1], p[2]), c = F(q[0], q[1], q[2]);
      if (finie(a) !== finie(c) || (finie(a) && Math.abs(a - c) > 1e-9 * (1 + Math.abs(a)))) ok = false;
    }
    cacheSym.set(i, { S: etat.S, v: ok });
    return ok;
  }

  function dessinerVignette(i) {
    const svg = el.svgs[i], couche = el.etiq2d[i];
    svg.innerHTML = ''; couche.innerHTML = '';
    const P = etat.plans[i], F = etat.familles[i];
    el.vignettes[i].classList.toggle('inactive', !P.actif && !F.actif);
    if (!etat.S) return;
    const [is, it] = AUTRES[i];
    const G2 = repere2D(svg, is, it);
    dessinerAxes2D(svg, couche, G2, VARS[is], VARS[it]);
    const clip = 'clip-' + i;
    const defs = svgEl('defs', {}, svg);
    const cp = svgEl('clipPath', { id: clip }, defs);
    svgEl('rect', { x: G2.x0, y: G2.y0, width: G2.x1 - G2.x0, height: G2.y1 - G2.y0 }, cp);
    const g = svgEl('g', { 'clip-path': `url(#${clip})` }, svg);
    // plusieurs courbes : la famille remplace les traces voisines (fantômes)
    if (F.actif) dessinerFamille2D(i, G2, g, couche);
    else dessinerFantomes(fantomes(i), P.v, G2, g, couche);
    // la trace courante
    const T = traceCourante(i);
    if (T.lignes2D.length && (P.actif || !F.actif)) svgEl('path', { d: chemin2D(T.lignes2D, G2), class: 'g-courbe p' + i }, g);
    // en-tête : le plan (sa pastille) et le type de la trace, sans son équation
    const eqT = equationTraceMemo(i, P.v);
    let html = '<span class="pastille-plan">' + K_(VARS[i] + ' = ' + nb(P.v)) + '</span>';
    const type = typeCourbe(eqT, T);
    if (type) html += '<span class="type">' + echapper(type) + '</span>';
    el.tetes[i].innerHTML = html;
    if (!T.lignes2D.length) {
      const vide = eqT.conique && eqT.conique.type === 'vide';
      etiquette2D(couche, (G2.x0 + G2.x1) / 2, (G2.y0 + G2.y1) / 2, echapper(vide ? t('traceVide') : t('traceHorsFenetre')), 'vide');
    }
  }
  const memoEq = new Map();
  function equationTraceMemo(i, v) {
    const cle = etat.langue + '|' + etat.src + '|' + i + '|' + v;
    if (memoEq.has(cle)) return memoEq.get(cle);
    let r;
    try { r = S.equationTrace(etat.S, i, v, etat.langue); } catch (_) { r = { tex: null, conique: null }; }
    if (memoEq.size > 600) memoEq.clear();
    memoEq.set(cle, r);
    return r;
  }
  function typeCourbe(eqT) {
    if (!eqT || !eqT.conique) return '';
    const c = eqT.conique;
    if (c.demi) {
      const D = t('demi');
      if (D[c.type]) return D[c.type];
      return D.autre + (t('conique')[c.type] || '');
    }
    return t('conique1')[c.type] || '';
  }

  // ---------------------------------------------------------------- graphe des chemins (limites)
  // l'équation d'un chemin vers (a, b) : y = 0, y = mx, y + 1 = m(x - 2), x - 2 = p(y + 1)^2…
  function texCheminEq(nom, a, b) {
    const decale = (v, w) => (Math.abs(w) < 1e-12 ? v : v + (w < 0 ? ' + ' + nb(-w) : ' - ' + nb(w)));
    const X = decale('x', a), Y = decale('y', b);
    const pX = Math.abs(a) < 1e-12 ? 'x' : '(' + X + ')', pY = Math.abs(b) < 1e-12 ? 'y' : '(' + Y + ')';
    switch (nom) {
      case 'axeX': return 'y = ' + nb(b);
      case 'axeY': return 'x = ' + nb(a);
      case 'droite': return Y + ' = m' + pX;
      case 'parabole': return Y + ' = p' + pX + '^2';
      case 'paraboleX': return X + ' = p' + pY + '^2';
      default: return '';
    }
  }
  // l'en-tête : les chemins (cases à cocher, qui servent de légende), le point (a, b)
  let cleChemins = null;
  function majChoixChemins() {
    const { a, b } = etat.limite;
    const cle = etat.langue + '|' + a + '|' + b;
    if (cle !== cleChemins) {
      cleChemins = cle;
      const origine = Math.abs(a) < 1e-12 && Math.abs(b) < 1e-12;
      let html = '';
      for (const nom of CHEMINS) {
        const D = t('chemins')[nom];
        html += `<label class="choix-chemin" title="${echapper(origine ? D.nom0 : D.nom)}" style="--c:${COUL_CHEMIN[nom]}">` +
          `<input type="checkbox" data-chemin="${nom}"><span class="trait" aria-hidden="true"></span>${K_(texCheminEq(nom, a, b))}</label>`;
      }
      el.choixChemins.innerHTML = html;
    }
    el.choixChemins.querySelectorAll('input[data-chemin]').forEach((c) => {
      c.checked = !!etat.limite.chemins[c.dataset.chemin];
      c.parentElement.classList.toggle('eteint', !c.checked);
    });
    if (document.activeElement !== el.champPa) el.champPa.value = fmt(a, 6);
    if (document.activeElement !== el.champPb) el.champPb.value = fmt(b, 6);
  }
  // les valeurs de f le long des chemins, en fonction du paramètre t (t → 0)
  function dessinerGrapheChemins() {
    const svg = el.svgCarte, couche = el.etiqCarte;
    svg.innerHTML = ''; couche.innerHTML = '';
    const Sn = etat.S;
    const graphe = !!Sn && Sn.forme === 'graphe' && Sn.axe === 2;
    el.teteCarte.classList.toggle('sans-fonction', !graphe);
    let res = {};
    if (graphe) {
      majChoixChemins();
      res = etat.resultatsLimites || calculerLimites() || {};
      // le verdict, en quelques mots
      const V = verdictLimites(res);
      el.verdictCourt.className = 'type verdict-court ' + V.classe;
      el.verdictCourt.innerHTML = V.html;
    } else el.verdictCourt.innerHTML = '';
    // l'en-tête peut tenir sur deux lignes : le graphe commence sous lui
    el.vignetteCarte.style.setProperty('--h-tete', Math.max(30, el.teteCarte.offsetHeight) + 'px');
    const r = svg.getBoundingClientRect();
    const W = Math.max(80, r.width), H = Math.max(60, r.height);
    if (!graphe) {
      if (Sn) etiquette2D(couche, W / 2, H / 2, rendreTexte(t('limitesGraphe')), 'vide');
      return;
    }
    // la limite le long des droites, quand elle dépend de m : m/(1 + m²) = 1/2
    const dr = res.droite;
    const symb = dr && dr.symbolique && dr.symbolique.type === 'depend' && dr.symbolique.texLimite ? dr.symbolique.texLimite : null;
    const m = { g: 42, d: symb ? 124 : 70, h: 16, b: 24 };
    const rr = rayonChemins();
    const { a, b: bb } = etat.limite;
    const series = [];
    let lo = Infinity, hi = -Infinity;
    const zb = etat.boite;
    for (const nom of CHEMINS) {
      if (!etat.limite.chemins[nom]) continue;
      const ch = cheminParam(nom);
      const pts = [];
      const n = 300;
      for (let j = -n; j <= n; j++) {
        if (j === 0) { pts.push(null); continue; }
        const tt = rr * Math.sign(j) * Math.pow(Math.abs(j) / n, 1.3);
        const [x, y] = S.cheminPoint(ch, a, bb, tt);
        const z = Sn.f(x, y);
        pts.push(finie(z) ? [tt, z] : null);
        if (finie(z) && z >= zb.min[2] - (zb.max[2] - zb.min[2]) && z <= zb.max[2] + (zb.max[2] - zb.min[2])) { lo = Math.min(lo, z); hi = Math.max(hi, z); }
      }
      series.push({ nom, pts });
    }
    if (!series.length) { etiquette2D(couche, W / 2, H / 2, echapper(t('aucunChemin')), 'vide'); return; }
    if (!finie(lo)) { lo = zb.min[2]; hi = zb.max[2]; }
    lo = Math.max(lo, zb.min[2]); hi = Math.min(hi, zb.max[2]);
    for (const s of series) for (const v of (res[s.nom] && res[s.nom].valeurs) || []) if (finie(v)) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
    if (hi - lo < 1e-9) { lo -= 1; hi += 1; }
    const pad = 0.08 * (hi - lo); lo -= pad; hi += pad;
    const X = (tt) => m.g + (tt + rr) / (2 * rr) * (W - m.g - m.d), Y = (z) => m.h + (hi - z) / (hi - lo) * (H - m.h - m.b);
    // grille et axes
    const gr = svgEl('g', {}, svg);
    for (const v of G.graduations(lo, hi, 5)) {
      svgEl('line', { x1: m.g, x2: W - m.d, y1: Y(v), y2: Y(v), class: 'g-grille' }, gr);
      etiquette2D(couche, m.g - 6, Y(v), echapper(fmt(v, 3)), 'grad2d gauche');
    }
    for (const v of G.graduations(-rr, rr, 6)) {
      svgEl('line', { x1: X(v), x2: X(v), y1: m.h, y2: H - m.b, class: 'g-grille' }, gr);
      if (Math.abs(v) > 1e-12) etiquette2D(couche, X(v), H - m.b + 10, echapper(fmt(v, 3)), 'grad2d');
    }
    svgEl('line', { x1: X(0), x2: X(0), y1: m.h, y2: H - m.b, class: 'g-ligne-t0' }, gr);
    if (lo < 0 && hi > 0) svgEl('line', { x1: m.g, x2: W - m.d, y1: Y(0), y2: Y(0), class: 'g-axe' }, gr);
    etiquette2D(couche, W - m.d + 10, H - m.b + 10, K_('t'), 'axe');
    etiquette2D(couche, m.g - 6, 7, K_('f'), 'axe gauche');
    etiquette2D(couche, X(0), H - m.b + 10, '0', 'grad2d');
    const defs = svgEl('defs', {}, svg);
    const cp = svgEl('clipPath', { id: 'clip-chemins' }, defs);
    svgEl('rect', { x: m.g, y: m.h, width: W - m.g - m.d, height: H - m.h - m.b }, cp);
    const g = svgEl('g', { 'clip-path': 'url(#clip-chemins)' }, svg);
    const marques = [];   // les limites écrites à droite : { v, tex, coul } (coul null : plusieurs chemins)
    for (const s of series) {
      const coul = COUL_CHEMIN[s.nom];
      let d = '', lev = true;
      for (const p of s.pts) {
        if (!p || p[1] < lo - (hi - lo) || p[1] > hi + (hi - lo)) { lev = true; continue; }
        d += (lev ? 'M' : 'L') + X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1);
        lev = false;
      }
      svgEl('path', { d, class: 'g-chemin', stroke: coul }, g);
      const R0 = res[s.nom];
      if (R0 && R0.valeurs) {
        R0.valeurs.forEach((v, k) => {
          if (!finie(v)) return;
          svgEl('line', { x1: m.g, x2: W - m.d, y1: Y(v), y2: Y(v), class: 'g-limite', stroke: coul }, g);
          svgEl('circle', { cx: X(0), cy: Y(v), r: 4.2, class: 'g-trou', stroke: coul }, svg);
          if (k !== 0 && Math.abs(v - R0.valeurs[0]) <= 1e-9) return;
          const tex = s.nom === 'droite' && symb ? symb + ' = ' + nbJoli(v) : nbJoli(v);
          const meme = marques.find((q) => q.tex === tex && Math.abs(q.v - v) <= 1e-9 * (1 + Math.abs(v)));
          if (meme) meme.coul = null;
          else marques.push({ v, tex, coul });
        });
      }
    }
    // une étiquette par valeur (en noir si plusieurs chemins donnent la même limite), de haut en bas
    const prisesY = [];
    for (const q of marques.sort((p, r2) => r2.v - p.v)) {
      let yy = Y(q.v);
      while (prisesY.some((p) => Math.abs(p - yy) < 16)) yy += 16;
      prisesY.push(yy);
      const e = etiquette2D(couche, W - m.d + 4, yy, K_(q.tex), 'limite');
      if (q.coul) e.style.color = q.coul;
    }
  }

  // ===========================================================================
  //  Le panneau : l'équation et les exemples
  // ===========================================================================
  function majPanneauSurface() {
    const Sn = etat.S;
    if (!Sn) return;
    el.apercu.innerHTML = katexHTML(S.texSurface(Sn, etat.langue), true);
    el.apercu.classList.remove('perime');
    majBoutonsExemples();
  }

  // ---------------------------------------------------------------- limites
  function calculerLimites() {
    const Sn = etat.S;
    etat.resultatsLimites = null;
    if (!Sn || !(Sn.forme === 'graphe' && Sn.axe === 2)) return null;
    const { a, b } = etat.limite;
    let rat = null;
    try { rat = S.ratDe(Sn.expr); } catch (_) { rat = null; }
    const res = {};
    for (const nom of CHEMINS) {
      if (!etat.limite.chemins[nom]) continue;
      const ch = cheminParam(nom);
      const r = { nom };
      if (rat) {
        try { r.exact = S.limiteRationnelle(rat, a, b, ch, etat.langue); } catch (_) { r.exact = null; }
        if (nom === 'droite') { try { r.symbolique = S.limiteRationnelle(rat, a, b, { type: 'droite', symbolique: true }, etat.langue); } catch (_) { r.symbolique = null; } }
      }
      r.num = S.limiteNumerique(Sn.f, a, b, ch);
      // valeurs limites retenues (une par côté si elles diffèrent)
      const vals = [];
      if (r.exact && r.exact.type === 'valeur') vals.push(r.exact.valeur);
      else if (r.num.droite.type === 'valeur') {
        vals.push(r.num.droite.valeur);
        if (r.num.gauche.type === 'valeur' && Math.abs(r.num.gauche.valeur - r.num.droite.valeur) > 1e-6 * (1 + Math.abs(r.num.droite.valeur))) vals.push(r.num.gauche.valeur);
      } else if (r.num.gauche.type === 'valeur') vals.push(r.num.gauche.valeur);
      r.valeurs = vals;
      r.infini = (r.exact && r.exact.type === 'infini') || r.num.droite.type === 'infini' || r.num.gauche.type === 'infini';
      r.cotesDifferent = !r.exact && r.num.droite.type === 'valeur' && r.num.gauche.type === 'valeur' &&
        Math.abs(r.num.gauche.valeur - r.num.droite.valeur) > 1e-6 * (1 + Math.abs(r.num.droite.valeur));
      res[nom] = r;
    }
    etat.resultatsLimites = res;
    etat.ratLimite = rat;
    return res;
  }

  // le verdict, en quelques mots, au-dessus du graphe des chemins
  function verdictLimites(res) {
    const noms = CHEMINS.filter((c) => etat.limite.chemins[c] && res[c]);
    if (!noms.length) return { classe: 'aucune', html: echapper(t('aucunChemin')) };
    const div = { classe: 'div', html: rendreTexte(t('limDiv')) };
    const { a, b } = etat.limite;
    // le long des droites, la limite dépend de la pente m
    const dr = res.droite;
    if (dr && dr.symbolique && dr.symbolique.type === 'depend') return div;
    // deux côtés d'un même chemin, deux chemins, deux limites
    if (noms.some((n) => res[n].cotesDifferent || res[n].valeurs.length === 2)) return div;
    const vals = noms.filter((n) => res[n].valeurs.length).map((n) => res[n].valeurs[0]);
    for (let i = 0; i < vals.length; i++) for (let j = i + 1; j < vals.length; j++) {
      if (Math.abs(vals[i] - vals[j]) > 1e-6 * (1 + Math.abs(vals[i]))) return div;
    }
    if (noms.some((n) => res[n].infini)) return div;
    if (vals.length !== noms.length || !vals.length) return { classe: 'aucune', html: '' };
    // une fonction rationnelle dont le dénominateur ne s'annule pas en (a, b) est continue en (a, b)
    const rat = etat.ratLimite, fab = etat.S.f(a, b);
    let denOk = false;
    if (rat) { const d = S.polyEvaluer(rat.D, [a, b]); denOk = finie(d) && Math.abs(d) > 1e-12; }
    if (rat && denOk && finie(fab)) return { classe: 'conv', html: rendreTexte(remplir(t('limConv'), { a: nb(a), b: nb(b), v: valeurTex(fab) })) };
    return { classe: 'aucune', html: rendreTexte(remplir(t('limAccord'), { L: valeurTex(vals[0]) })) };
  }
  function valeurTex(v) {
    const f = S.fractionSimple(v, 100);
    if (f) return nbJoli(v);
    // e², √2… : une valeur décimale suffit
    return '\\approx ' + nb(v, 5);
  }

  // ===========================================================================
  //  La disposition des vues
  //  La zone graphique est une grille (style.css) ; ces fonctions en écrivent les gabarits.
  //  Les vues : la 3D, les trois traces (onglet des traces) ou le graphe des chemins (limites).
  // ===========================================================================
  const DISPOS = ['colonne', 'bandeau', 'grille', 'cote', 'seule'];
  const TELEPHONE = window.matchMedia('(max-width: 560px)');
  const CADRES = { traces: ['v3d', 'vx', 'vy', 'vz'], niveau: ['v3d', 'vn'], limites: ['v3d', 'chemins'] };
  const CODE_CADRE = { v3d: '3d', vx: 'x', vy: 'y', vz: 'z', vn: 'niveaux', chemins: 'chemins' };
  const CADRE_CODE = { '3d': 'v3d', x: 'vx', y: 'vy', z: 'vz', niveaux: 'vn', chemins: 'chemins' };
  const LETTRE_CADRE = { vx: 'x', vy: 'y', vz: 'z' };
  const ICONE_3D = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 13.6 5v6L8 14.2 2.4 11V5z M2.4 5 8 8.2 13.6 5 M8 8.2v6" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';
  function elCadre(v) {
    return v === 'v3d' ? el.cons3d : v === 'chemins' ? el.vignetteCarte : v === 'vn' ? el.vignetteNiveaux : el.vignettes[{ vx: 0, vy: 1, vz: 2 }[v]];
  }
  // la vue en grand et la seconde (côte à côte), valides pour l'onglet courant
  function cadresCourants() {
    const vues = CADRES[etat.mode];
    const p = vues.includes(etat.grand[etat.mode]) ? etat.grand[etat.mode] : vues[0];
    let s = etat.seconde[etat.mode];
    if (!vues.includes(s) || s === p) s = vues.find((v) => v !== p);
    return { vues, p, s };
  }
  let cleDisposition = '';
  function appliquerDisposition() {
    const { vues, p, s } = cadresCourants();
    const d = etat.dispo[etat.mode];
    const autres = vues.filter((v) => v !== p);
    // un téléphone (la zone y est haute, style.css) : les vues s'empilent, la vue en grand d'abord ;
    // une seule vue : la zone n'est pas plus haute que cette vue (presque carrée)
    const pile = TELEPHONE.matches && d !== 'seule';
    const seuleTelephone = TELEPHONE.matches && d === 'seule';
    let cols, lignes, hauteurs, visibles;
    if (pile) {
      visibles = [p].concat(autres);
      cols = ['minmax(0, 1fr)'];
      lignes = visibles.map((v) => [v]);
      hauteurs = visibles.map((v, k) => (k === 0 ? 'minmax(220px, 1.5fr)' : 'minmax(140px, 1fr)'));
    } else if (d === 'seule') {
      visibles = [p]; cols = ['minmax(0, 1fr)']; lignes = [[p]];
      hauteurs = [seuleTelephone ? 'min(calc(100vw + 30px), 640px)' : 'minmax(0, 1fr)'];
    } else if (d === 'cote' || (d === 'grille' && vues.length === 2)) {
      visibles = [p, s]; cols = ['minmax(0, 1fr)', 'minmax(0, 1fr)']; lignes = [[p, s]]; hauteurs = ['minmax(0, 1fr)'];
    } else if (d === 'bandeau') {
      visibles = [p].concat(autres);
      cols = autres.map(() => 'minmax(0, 1fr)');
      lignes = [autres.map(() => p), autres];
      hauteurs = ['minmax(0, 1.7fr)', 'minmax(0, 1fr)'];
    } else if (d === 'grille') {
      visibles = [p].concat(autres);
      cols = ['minmax(0, 1fr)', 'minmax(0, 1fr)'];
      lignes = [[visibles[0], visibles[1]], [visibles[2], visibles[3]]];
      hauteurs = ['minmax(0, 1fr)', 'minmax(0, 1fr)'];
    } else {
      // colonne : la vue en grand à gauche, sur toute la hauteur
      visibles = [p].concat(autres);
      cols = [autres.length > 1 ? 'minmax(0, 2.25fr)' : 'minmax(0, 1.45fr)', 'minmax(0, 1fr)'];
      lignes = autres.map((v) => [p, v]);
      hauteurs = autres.map(() => 'minmax(0, 1fr)');
    }
    const cle = [etat.mode, d, p, s, TELEPHONE.matches, etat.langue].join('|');
    if (cle !== cleDisposition) {
      cleDisposition = cle;
      el.zone.classList.toggle('seule-telephone', seuleTelephone);
      const nc = cols.length;
      const rangee = (noms) => '"' + noms.join(' ') + '"';
      const pleine = (nom) => rangee(Array(nc).fill(nom));
      el.zone.style.gridTemplateColumns = cols.join(' ');
      el.zone.style.gridTemplateRows = ['auto'].concat(hauteurs, ['auto', 'auto']).join(' ');
      el.zone.style.gridTemplateAreas = [pleine('entete')].concat(lignes.map(rangee), [pleine('cmd'), pleine('outils')]).join(' ');
      // la vue en grand : texte et traits plus gros (projection)
      const grandes = pile ? [] : d === 'seule' ? [p] : d === 'cote' ? [p, s] : d === 'grille' ? [] : [p];
      for (const v of Object.keys(CODE_CADRE)) {
        const e = elCadre(v), montre = visibles.includes(v);
        e.classList.toggle('vue-cachee', !montre);
        e.classList.toggle('grande', montre && grandes.includes(v));
        const g = el.groupesVue[v];
        if (!g) continue;
        const enGrand = (d === 'colonne' || d === 'bandeau' || pile) && v === p;
        g.querySelector('[data-action="grand"]').hidden = d === 'seule' || enGrand;
        g.querySelector('[data-action="seule"]').hidden = d === 'seule';
        g.querySelector('[data-action="retour"]').hidden = d !== 'seule';
        // côte à côte : un sélecteur, dans la vue de droite, pour choisir cette vue parmi les autres
        const choix = d === 'cote' && !pile && v === s ? vues.filter((w) => w !== p) : [];
        const sel = g.querySelector('.autres-vues');
        sel.innerHTML = choix.length < 2 ? '' : choix.map((w) =>
          `<button type="button" data-autre="${w}" aria-pressed="${w === s}" title="${echapper(remplir(t('autreVue'), { v: t('nomsVues')[w] }))}" aria-label="${echapper(t('nomsVues')[w])}">${w === 'v3d' ? ICONE_3D : K_(LETTRE_CADRE[w])}</button>`).join('');
        if (choix.length < 2) { sel.removeAttribute('role'); sel.removeAttribute('aria-label'); }
        else { sel.setAttribute('role', 'group'); sel.setAttribute('aria-label', t('vueDroite')); }
      }
      // une seule vue (une trace) : son curseur seulement
      const seuleTrace = d === 'seule' && etat.mode === 'traces' && p !== 'v3d';
      el.commande.classList.toggle('commande-seule', seuleTrace);
      document.querySelectorAll('.colonne-plan').forEach((c) => c.classList.toggle('vue-cachee', seuleTrace && +c.dataset.plan !== { vx: 0, vy: 1, vz: 2 }[p]));
      el.btnsDispo.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.dispo === d)));
    }
    // la place des boutons, dans l'en-tête des vignettes et à côté du titre de la 3D
    for (const v of visibles) {
      const g = el.groupesVue[v];
      if (!g) continue;
      if (v === 'v3d') { el.cons3d.style.setProperty('--place-outils', (el.outils3d.offsetWidth + 34) + 'px'); ajusterTitre3D(); }
      else elCadre(v).style.setProperty('--place-boutons', (g.offsetWidth + 12) + 'px');
    }
  }
  // un changement de disposition : la 3D et les vignettes changent de taille
  function majDisposition() {
    appliquerDisposition();
    tailleAvant = '';
    redimensionner();
    majURLDiffere();
  }
  function changerDisposition(d) {
    if (!DISPOS.includes(d)) return;
    const m = etat.mode;
    if (d === 'seule' && etat.dispo[m] !== 'seule') etat.dispoAvant[m] = etat.dispo[m];
    if (d === 'colonne' || d === 'bandeau') etat.dispoGrand[m] = d;
    etat.dispo[m] = d;
    majDisposition();
  }
  // ⤢ : la vue en grand (depuis la grille ou côte à côte : la dernière disposition avec une vue en grand)
  function mettreEnGrand(v) {
    const m = etat.mode;
    if (!CADRES[m].includes(v)) return;
    const { p, s } = cadresCourants();
    if (etat.dispo[m] === 'grille' || etat.dispo[m] === 'cote' || etat.dispo[m] === 'seule') etat.dispo[m] = etat.dispoGrand[m];
    if (v === s) etat.seconde[m] = p;
    etat.grand[m] = v;
    majDisposition();
  }
  function afficherSeule(v) {
    const m = etat.mode;
    if (!CADRES[m].includes(v)) return;
    if (etat.dispo[m] !== 'seule') etat.dispoAvant[m] = etat.dispo[m];
    etat.grand[m] = v;
    etat.dispo[m] = 'seule';
    majDisposition();
  }
  function quitterSeule() {
    const m = etat.mode;
    if (etat.dispo[m] !== 'seule') return;
    const avant = etat.dispoAvant[m];
    etat.dispo[m] = DISPOS.includes(avant) && avant !== 'seule' ? avant : 'colonne';
    majDisposition();
  }
  function changerSeconde(v) {
    if (!CADRES[etat.mode].includes(v)) return;
    etat.seconde[etat.mode] = v;
    majDisposition();
  }
  // G : la vue suivante en grand (la disposition reste la même)
  function vueSuivante() {
    const { vues, p, s } = cadresCourants();
    const v = vues[(vues.indexOf(p) + 1) % vues.length];
    if (v === s) etat.seconde[etat.mode] = p;
    etat.grand[etat.mode] = v;
    majDisposition();
  }

  // ===========================================================================
  //  Mises à jour
  // ===========================================================================
  function majTout() {
    if (!etat.S) return;
    if (etat.mode === 'limites') calculerLimites();
    majCommande();
    majOnglets();
    majTitre3D();
    majScene();
    majVues2D();
    majURLDiffere();
  }
  function majVues2D() {
    appliquerDisposition();
    // une vue cachée n'est pas dessinée : elle le sera quand elle reprendra de la place
    if (etat.mode === 'traces') { for (let i = 0; i < 3; i++) if (!el.vignettes[i].classList.contains('vue-cachee')) dessinerVignette(i); }
    else if (etat.mode === 'niveau') { if (!el.vignetteNiveaux.classList.contains('vue-cachee')) dessinerCarteNiveaux(); }
    else if (!el.vignetteCarte.classList.contains('vue-cachee')) dessinerGrapheChemins();
  }
  function majTitre3D() {
    el.titre3d.innerHTML = K_(S.texSurface(etat.S, etat.langue));
    ajusterTitre3D();
  }
  // le titre de la 3D (l'équation) s'efface s'il ne tient pas entier à côté des boutons
  function ajusterTitre3D() {
    if (el.cons3d.classList.contains('vue-cachee')) return;
    el.cons3d.classList.remove('sans-titre');
    const place = el.cons3d.clientWidth - el.outils3d.offsetWidth - 34 - 14;
    el.cons3d.classList.toggle('sans-titre', el.titre3d.scrollWidth > place);
  }
  function majOnglets() {
    el.onglets.forEach((b) => b.setAttribute('aria-selected', b.dataset.mode === etat.mode ? 'true' : 'false'));
  }
  // curseurs : valeur ↔ position (0 … 1000)
  function posCurseur(i, v) { const b = etat.boite; return Math.round(1000 * (v - b.min[i]) / (b.max[i] - b.min[i])); }
  function valCurseur(i, u) {
    const b = etat.boite;
    const brut = b.min[i] + (u / 1000) * (b.max[i] - b.min[i]);
    const pas = G.pasJoli(b.max[i] - b.min[i], 200);
    const v = Math.round(brut / pas) * pas;
    return +clamp(Math.abs(v) < pas * 1e-6 ? 0 : v, b.min[i], b.max[i]).toPrecision(10);
  }
  function majCommande() {
    el.rangeesPour.forEach((r) => {
      const pour = r.dataset.pour;
      let visible = pour === etat.mode;
      if (visible && pour === 'limites') visible = etat.limite.chemins[r.dataset.chemin === 'droite' ? 'droite' : 'parabole'] || (r.dataset.chemin === 'parabole' && etat.limite.chemins.paraboleX);
      r.hidden = !visible;
    });
    for (let i = 0; i < 3; i++) {
      el.actifs[i].checked = etat.plans[i].actif;
      el.curseurs[i].value = posCurseur(i, etat.plans[i].v);
      el.vals[i].textContent = fmt(etat.plans[i].v, 3);
      el.rangeesPlan[i].classList.toggle('actif-clavier', etat.actif === i);
      el.curseurs[i].setAttribute('aria-valuetext', VARS[i] + ' = ' + fmt(etat.plans[i].v, 3));
    }
    // courbes de niveau : le curseur de k (inutilisable si la surface n'est pas le graphe de f(x, y))
    const N = etat.niveau, fonction = estFonctionXY();
    el.actifs[3].checked = N.actif;
    if (etat.S) {
      el.curseurs[3].value = posCurseurK(N.k);
      el.vals[3].textContent = fmt(N.k, 3);
      el.curseurs[3].setAttribute('aria-valuetext', 'k = ' + fmt(N.k, 3));
    }
    el.colonneNiveau.classList.toggle('sans-fonction', !fonction);
    el.colonneNiveau.querySelectorAll('input, button').forEach((c) => { c.disabled = !fonction; });
    el.curseurM.value = etat.limite.m;
    el.valM.textContent = fmt(etat.limite.m, 3);
    el.curseurP.value = etat.limite.p;
    el.valP.textContent = fmt(etat.limite.p, 3);
    const enCours = etat.balayage;
    el.balayer.forEach((bt, i) => { const on = enCours && enCours.i === i; bt.classList.toggle('en-cours', !!on); bt.textContent = on ? '❚❚' : '▶'; });
    // plusieurs courbes
    for (let i = 0; i < 4; i++) {
      const F = etat.familles[i];
      el.familles[i].checked = F.actif;
      el.reglages[i].hidden = !F.actif;
      if (!F.actif || !etat.S) continue;
      const vals = valeursFamille(i);
      el.nbFamille[i].textContent = String(vals.length);
      if (document.activeElement !== el.valeursFamille[i]) {
        el.valeursFamille[i].value = texteValeurs(vals);
        el.valeursFamille[i].classList.toggle('invalide', F.invalide);
      }
    }
  }
  // plusieurs courbes : cocher, − et +, valeurs tapées
  function majFamille(i) {
    majScene();
    if (i < 3 && etat.mode === 'traces') dessinerVignette(i);
    if (i === 3 && etat.mode === 'niveau') dessinerCarteNiveaux();
    majCommande();
    majURLDiffere();
  }
  function basculerFamille(i, actif) {
    const F = etat.familles[i];
    F.actif = actif === undefined ? !F.actif : !!actif;
    F.invalide = false;
    majFamille(i);
  }
  function changerNombreFamille(i, pas) {
    const F = etat.familles[i];
    F.n = clamp(valeursFamille(i).length + pas, 2, 15);
    F.valeurs = valeursAuto(i, F.n);
    F.perso = false; F.invalide = false;
    majFamille(i);
  }
  function lireValeursFamille(i) {
    const F = etat.familles[i], champ = el.valeursFamille[i];
    const txt = champ.value.trim();
    // « 1 ; 2 ; 0,5 », « 1 2 3 », « -2, -1, 0 » ; en anglais, la virgule sépare aussi les valeurs
    const morceaux = (txt.includes(';') ? txt.split(';') : txt.split(fr() ? /,\s+|\s+/ : /[,\s]+/)).map((m) => m.trim()).filter(Boolean);
    const vals = [];
    let ok = morceaux.length > 0 && morceaux.length <= 30;
    for (const m of morceaux) {
      if (!ok) break;
      let v = NaN;
      try { const A = S.analyserSaisie(m); if (!A.droite) v = S.evaluer(A.gauche); } catch (_) { v = NaN; }
      if (finie(v)) vals.push(+v.toPrecision(12)); else ok = false;
    }
    if (!ok) { F.invalide = true; champ.classList.add('invalide'); return; }
    F.valeurs = [...new Set(vals)].sort((a, b) => a - b);
    F.perso = true; F.invalide = false;
    champ.classList.remove('invalide');
    majFamille(i);
  }

  // déplacement d'un plan (léger pendant un balayage)
  function changerPlan(i, v, opts) {
    opts = opts || {};
    const b = etat.boite;
    etat.plans[i].v = +clamp(v, b.min[i], b.max[i]).toPrecision(12);
    etat.actif = i;
    if (!etat.plans[i].actif && !opts.garderEtat) etat.plans[i].actif = true;
    if (etat.mode !== 'traces') return;
    if (rendu) {
      const T = traceCourante(i, opts.leger ? 140 : 220);
      rendu.definirLignes('trace:' + i, T.lignes3D, { couleur: COUL_PLAN[i], largeur: 3.4, cachee: 'tirets', tirets: 0.04, couper: true });
    }
    majScene();
    dessinerVignette(i);
    majCommande();
    if (!opts.leger) majURLDiffere();
    annoncer(VARS[i] + ' = ' + fmt(etat.plans[i].v, 3));
  }
  // la valeur de k (léger pendant un balayage)
  function changerNiveau(v, opts) {
    opts = opts || {};
    etat.niveau.k = clampK(v);
    if (!etat.niveau.actif && !opts.garderEtat) etat.niveau.actif = true;
    if (etat.mode !== 'niveau') return;
    traceNiveau(opts.leger ? 140 : 220);
    majScene();
    if (!el.vignetteNiveaux.classList.contains('vue-cachee')) dessinerCarteNiveaux();
    majCommande();
    if (!opts.leger) majURLDiffere();
    annoncer('k = ' + fmt(etat.niveau.k, 3));
  }
  function changerMode(mode) {
    if (!MODES.includes(mode) || mode === etat.mode) return;
    arreterBalayage();
    etat.mode = mode;
    majTout();
  }
  function changerLimite(champs) {
    Object.assign(etat.limite, champs);
    calculerLimites();
    majScene();
    if (etat.mode === 'limites') { dessinerGrapheChemins(); majCommande(); }
    majURLDiffere();
  }

  // ===========================================================================
  //  Balayage (un plan traverse la fenêtre) et rotation
  // ===========================================================================
  function lancerBalayage(i) {
    if (etat.balayage && etat.balayage.i === i) { arreterBalayage(); return; }
    arreterBalayage();
    // départ de la phase qui correspond à la position actuelle (i = 3 : la valeur k des courbes de niveau)
    const [lo, hi] = etendueBalayage(i);
    const u0 = ((i === 3 ? etat.niveau.k : etat.plans[i].v) - lo) / (hi - lo);
    const phase = Math.acos(clamp(1 - 2 * u0, -1, 1));
    etat.balayage = { i, t0: performance.now(), phase, duree: REDUIT ? 16000 : 9000, dernier: 0 };
    if (i === 3) etat.niveau.actif = true; else etat.plans[i].actif = true;
    animer();
    majCommande();
  }
  function etendueBalayage(i) { return i === 3 ? etendueK() : [etat.boite.min[i], etat.boite.max[i]]; }
  function arreterBalayage() {
    if (!etat.balayage) return;
    etat.balayage = null;
    animer();
    majCommande();
    majURLDiffere();
  }
  function animer() {
    if (!rendu) return;
    rendu.surAnimation = (etat.balayage || etat.rotation) ? pasAnimation : null;
    rendu.demander();
  }
  let tPrec = 0;
  function pasAnimation(tps) {
    const dt = tPrec ? Math.min(0.05, (tps - tPrec) / 1000) : 0;
    tPrec = tps;
    if (etat.rotation && !glisse) rendu.vue.theta += dt * 0.35;
    const B = etat.balayage;
    if (B && tps - B.dernier > 45) {
      B.dernier = tps;
      const i = B.i, [lo, hi] = etendueBalayage(i);
      const u = 0.5 - 0.5 * Math.cos(B.phase + 2 * Math.PI * (tps - B.t0) / B.duree);
      const pas = G.pasJoli(hi - lo, 400);
      const v = Math.round((lo + u * (hi - lo)) / pas) * pas;
      if (i === 3) changerNiveau(v, { leger: true }); else changerPlan(i, v, { leger: true });
    }
    if (!etat.balayage && !etat.rotation) { rendu.surAnimation = null; tPrec = 0; }
  }

  // ===========================================================================
  //  La vue : préréglages, zoom de la fenêtre, recadrage
  // ===========================================================================
  // la distance de la caméra qui cadre la fenêtre, pour le rapport largeur/hauteur de la vue 3D
  // (sans argument : le rapport actuel, retenu dans aspectCadre pour suivre les changements de taille)
  let aspectCadre = null;
  function distanceVue(aspectDonne) {
    const e = echellesAffichage(), b = etat.boite;
    const d = [0, 1, 2].map((i) => (b.max[i] - b.min[i]) / 2 * e[i]);
    const m = Math.max(...d);
    const r = Math.hypot(...d.map((x) => x / m));
    let aspect = aspectDonne;
    if (!aspect) {
      // (vue 3D cachée : un rapport de 1,5, corrigé quand elle reprend de la place)
      aspect = rendu && rendu.largeur > 1 && rendu.hauteur > 1 ? rendu.largeur / rendu.hauteur : 1.5;
      aspectCadre = aspect;
    }
    const demi = 14 * Math.PI / 180;
    const fovMin = aspect < 1 ? Math.atan(Math.tan(demi) * aspect) : demi;
    return clamp(0.84 * r / Math.sin(fovMin), 2.5, 30);
  }
  function vueDepart(immediat) {
    if (!rendu) return;
    const v = etat.vueParam || VUE_DEFAUT;
    rendu.allerVers({ theta: v.theta, phi: v.phi, dist: distanceVue() }, immediat ? 0 : 600);
  }
  function vuePlan(nom) {
    if (!rendu) return;
    const d = distanceVue();
    const V = { '3d': VUE_DEFAUT, xy: { theta: -Math.PI / 2, phi: Math.PI / 2 - 1e-4 }, yz: { theta: 0, phi: 0 }, xz: { theta: -Math.PI / 2, phi: 0 } }[nom];
    if (V) rendu.allerVers({ theta: V.theta, phi: V.phi, dist: d * (nom === '3d' ? 1 : 0.92) }, REDUIT ? 0 : 650);
  }
  function zoomerFenetre(facteur) {
    const b = etat.boite;
    const n = { min: [], max: [] };
    for (let i = 0; i < 3; i++) {
      const c = (b.min[i] + b.max[i]) / 2, h = (b.max[i] - b.min[i]) / 2 * facteur;
      const pas = G.pasJoli(2 * h, 20);
      n.min[i] = +(Math.round((c - h) / pas) * pas).toPrecision(10);
      n.max[i] = +(Math.round((c + h) / pas) * pas).toPrecision(10);
    }
    appliquerBoite(n);
  }
  function appliquerBoite(n) {
    etat.boite = n;
    for (let i = 0; i < 3; i++) etat.plans[i].v = clamp(etat.plans[i].v, n.min[i], n.max[i]);
    etat.niveau.k = clampK(etat.niveau.k);
    etat.familles.forEach((F) => { if (!F.perso) F.valeurs = []; });
    remailler();
  }
  function recadrer() {
    if (etat.boiteDepart) {
      const b = etat.boiteDepart;
      const change = [0, 1, 2].some((i) => b.min[i] !== etat.boite.min[i] || b.max[i] !== etat.boite.max[i]);
      if (change) appliquerBoite(copieBoite(b));
    }
    vueDepart(false);
  }

  // ===========================================================================
  //  Erreurs de saisie
  // ===========================================================================
  function montrerErreur(e) {
    const ER = t('erreurs');
    let msg = ER[e.code] || ER.syntaxe;
    msg = remplir(msg, e.details || {});
    el.erreur.hidden = false;
    el.erreur.textContent = msg;
    el.champ.classList.add('invalide');
    el.apercu.classList.add('perime');
  }
  function cacherErreur() {
    el.erreur.hidden = true;
    el.champ.classList.remove('invalide');
  }

  // ===========================================================================
  //  Exemples
  // ===========================================================================
  // un titre par groupe (les sections 3.1, 3.2 et 3.3, et le tableau 3.5), puis les équations ;
  // la provenance (notes de cours, manuel, cahier) est dans l'infobulle
  function construireExemples() {
    let html = '';
    for (const Gp of C.GROUPES) {
      html += '<div class="exemples-tete">' + echapper(L(Gp.titre)) + '</div><div class="exemples" role="group" aria-label="' + echapper(L(Gp.titre)) + '">';
      for (const c of C.CATALOGUE) {
        if ((c.groupe || c.section) !== Gp.id) continue;
        let tex;
        try { tex = S.texSurface(S.analyserEquation(c.src), etat.langue); } catch (_) { tex = c.src; }
        const titre = t('source')[c.source] + ', ' + t('section') + ' ' + c.section + ', ' + L(c.num);
        html += `<button type="button" class="exemple" data-id="${c.id}" aria-pressed="false" title="${echapper(titre)}">${K_(tex)}</button>`;
      }
      html += '</div>';
    }
    el.exemples.innerHTML = html;
    majBoutonsExemples();
  }
  function majBoutonsExemples() {
    const id = etat.cat ? etat.cat.id : null;
    el.exemples.querySelectorAll('.exemple').forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === id ? 'true' : 'false'));
  }
  function choisirExemple(id, opts) {
    const c = C.parId(id);
    if (!c) return false;
    arreterBalayage();
    el.champ.value = c.src;
    etat.vueParam = null;
    const ok = chargerSurface(c.src, {
      cat: c, boite: c.boite, egale: c.egale, traces: c.traces, niveaux: c.niveaux, limite: c.limite, points: c.points,
    });
    if (!ok) return false;
    if (c.onglet && !(opts && opts.garderOnglet)) {
      // dans l'onglet des courbes de niveau, une fonction z = f(x, y) (un exemple des traces) y reste
      if (!(etat.mode === 'niveau' && c.onglet === 'traces' && estFonctionXY())) etat.mode = c.onglet;
      majTout();
    }
    vueDepart(!!(opts && opts.immediat));
    return true;
  }

  // ===========================================================================
  //  Le pointeur sur la vue 3D : tourner, rapprocher, survoler, cliquer
  // ===========================================================================
  let glisse = false;
  function pointSousPointeur(px, py) {
    if (!rendu || !etat.S) return null;
    const ray = rendu.rayon(px, py);
    if (!ray) return null;
    const b = etat.boite, e = rendu.echelle, c = rendu.centre;
    // intersection du rayon avec la boîte (affichage)
    const mn = [0, 1, 2].map((i) => (b.min[i] - c[i]) * e[i]), mx = [0, 1, 2].map((i) => (b.max[i] - c[i]) * e[i]);
    let t0 = -Infinity, t1 = Infinity;
    for (let i = 0; i < 3; i++) {
      const o = ray.origine[i], d = ray.dir[i];
      if (Math.abs(d) < 1e-12) { if (o < mn[i] || o > mx[i]) return null; continue; }
      let ta = (mn[i] - o) / d, tb = (mx[i] - o) / d;
      if (ta > tb) [ta, tb] = [tb, ta];
      t0 = Math.max(t0, ta); t1 = Math.min(t1, tb);
    }
    if (!(t1 > t0)) return null;
    const Sn = etat.S;
    const Gf = (p) => {
      if (Sn.forme === 'graphe') {
        const [u, v] = AUTRES[Sn.axe];
        return p[Sn.axe] - Sn.f(p[u], p[v]);
      }
      return Sn.Ffn(p[0], p[1], p[2]);
    };
    const monde = (tt) => rendu.versMonde([0, 1, 2].map((i) => ray.origine[i] + tt * ray.dir[i]));
    const n = 260;
    let tp = t0, gp = Gf(monde(t0));
    for (let k = 1; k <= n; k++) {
      const tt = t0 + (t1 - t0) * k / n, g = Gf(monde(tt));
      if (finie(g) && finie(gp) && (g < 0) !== (gp < 0) && Math.abs(g - gp) < 0.5 * (b.max[2] - b.min[2]) + Math.abs(gp) + Math.abs(g)) {
        let a = tp, z = tt, ga = gp;
        for (let it = 0; it < 40; it++) {
          const m = (a + z) / 2, gm = Gf(monde(m));
          if (!finie(gm)) break;
          if ((gm < 0) === (ga < 0)) { a = m; ga = gm; } else z = m;
        }
        const p = monde((a + z) / 2);
        // une vraie racine (pas un saut)
        if (Math.abs(Gf(p)) < 1e-3 * (1 + Math.abs(gp) + Math.abs(g))) return p;
      }
      tp = tt; gp = g;
    }
    return null;
  }
  function brancherVue3D() {
    const cv = el.canvas;
    const pointeurs = new Map();
    let depart = null, distDepart = 0, deplace = false;
    cv.addEventListener('pointerdown', (e) => {
      cv.setPointerCapture(e.pointerId);
      pointeurs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointeurs.size === 1) { depart = { x: e.clientX, y: e.clientY, theta: rendu.vue.theta, phi: rendu.vue.phi }; deplace = false; }
      if (pointeurs.size === 2) {
        const [p, q] = [...pointeurs.values()];
        distDepart = Math.hypot(p.x - q.x, p.y - q.y);
        depart.dist = rendu.vue.dist;
      }
    });
    cv.addEventListener('pointermove', (e) => {
      if (!pointeurs.has(e.pointerId)) { survoler(e); return; }
      pointeurs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointeurs.size === 1 && depart) {
        const dx = e.clientX - depart.x, dy = e.clientY - depart.y;
        if (!deplace && Math.hypot(dx, dy) < 4) return;
        deplace = true; glisse = true;
        cv.classList.add('tourne');
        cacherBulle();
        rendu.vue.theta = depart.theta - dx * 0.0085;
        rendu.vue.phi = clamp(depart.phi + dy * 0.0085, -Math.PI / 2 + 0.01, Math.PI / 2 - 0.01);
        rendu.demander();
      } else if (pointeurs.size === 2 && distDepart > 0) {
        const [p, q] = [...pointeurs.values()];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        rendu.vue.dist = clamp(depart.dist * distDepart / Math.max(1, d), 1.5, 40);
        deplace = true;
        rendu.demander();
      }
    });
    const fin = (e) => {
      if (!pointeurs.has(e.pointerId)) return;
      pointeurs.delete(e.pointerId);
      if (pointeurs.size === 0) {
        cv.classList.remove('tourne');
        glisse = false;
        if (!deplace && e.type === 'pointerup') cliquer(e);
        depart = null;
      }
    };
    cv.addEventListener('pointerup', fin);
    cv.addEventListener('pointercancel', fin);
    cv.addEventListener('pointerleave', () => { if (!pointeurs.size) { cacherBulle(); if (etat.survol) { etat.survol = null; majScene(); } } });
    cv.addEventListener('wheel', (e) => {
      e.preventDefault();
      rendu.vue.dist = clamp(rendu.vue.dist * Math.exp(e.deltaY * 0.0012), 1.5, 40);
      rendu.demander();
    }, { passive: false });
    cv.addEventListener('dblclick', (e) => { e.preventDefault(); recadrer(); });
  }
  let survolPrevu = false;
  function survoler(e) {
    if (survolPrevu) return;
    survolPrevu = true;
    requestAnimationFrame(() => {
      survolPrevu = false;
      const r = el.canvas.getBoundingClientRect();
      const p = pointSousPointeur(e.clientX - r.left, e.clientY - r.top);
      if (!p) {
        el.canvas.classList.remove('sur-surface');
        cacherBulle();
        if (etat.survol) { etat.survol = null; majScene(); }
        return;
      }
      el.canvas.classList.add('sur-surface');
      etat.survol = { p };
      majScene();
      const sep = fr() ? ' ; ' : ', ';
      const coords = '(' + p.map((v) => fmt(v, 3)).join(sep) + ')';
      const aide = etat.mode === 'traces' ? t('bulleClic') : etat.mode === 'niveau' ? t('bulleClicNiveau') : t('bulleClicLimite');
      montrerBulle(echapper(coords) + '<br><span class="petit">' + echapper(aide) + '</span>', e.clientX - r.left, e.clientY - r.top);
    });
  }
  function cliquer(e) {
    const r = el.canvas.getBoundingClientRect();
    const p = pointSousPointeur(e.clientX - r.left, e.clientY - r.top);
    if (!p) return;
    arreterBalayage();
    const arr = (i, v) => valCurseur(i, posCurseur(i, v));
    if (etat.mode === 'traces') {
      for (let i = 0; i < 3; i++) { etat.plans[i].v = arr(i, p[i]); etat.plans[i].actif = true; }
      majTout();
    } else if (etat.mode === 'niveau') {
      // la courbe de niveau qui passe par ce point : k = f(x, y)
      if (estFonctionXY()) changerNiveau(+p[2].toPrecision(4));
    } else if (etat.S.forme === 'graphe' && etat.S.axe === 2) {
      changerLimite({ a: +p[0].toPrecision(3), b: +p[1].toPrecision(3) });
    }
  }
  function montrerBulle(html, x, y) {
    const b = el.bulle;
    b.innerHTML = html;
    b.hidden = false;
    const zone = el.cons3d.getBoundingClientRect(), parent = b.offsetParent ? b.offsetParent.getBoundingClientRect() : zone;
    const bx = zone.left - parent.left + x + 14, by = zone.top - parent.top + y + 14;
    const w = b.offsetWidth;
    b.style.left = (bx + w > parent.width - 8 ? bx - w - 28 : bx) + 'px';
    b.style.top = by + 'px';
  }
  function cacherBulle() { el.bulle.hidden = true; }

  // ===========================================================================
  //  Adresse (partage), annonces
  // ===========================================================================
  function adresse() {
    const q = new URLSearchParams();
    q.set('lang', etat.langue);
    const cat = etat.cat;
    if (etat.mode !== 'traces') q.set('t', etat.mode);
    if (cat && cat.src === etat.src) { if (cat.id !== EXEMPLE_DEFAUT) q.set('s', cat.id); }
    else q.set('f', etat.src);
    const val = cat && cat.traces ? cat.traces.val : null;
    ['a', 'b', 'c'].forEach((n, i) => {
      if (!val || Math.abs(val[i] - etat.plans[i].v) > 1e-12) q.set(n, String(+etat.plans[i].v.toPrecision(6)));
    });
    const p = VARS.filter((_, i) => etat.plans[i].actif).join('');
    if (p !== 'xyz') q.set('p', p || '0');
    // la disposition des vues de l'onglet, si ce n'est pas celle par défaut : dispo=bandeau, grand=z,
    // seconde=x (côte à côte)
    const dOnglet = etat.dispo[etat.mode], cc = cadresCourants();
    if (dOnglet !== DISPOSITIONS_DEFAUT.dispo[etat.mode]) q.set('dispo', dOnglet);
    if (cc.p !== DISPOSITIONS_DEFAUT.grand[etat.mode]) q.set('grand', CODE_CADRE[cc.p]);
    if (dOnglet === 'cote') q.set('seconde', CODE_CADRE[cc.s]);
    // courbes de niveau : k=0.5 ; kv=0 (la courbe f = k cachée)
    if (etat.mode === 'niveau') {
      q.set('k', String(+etat.niveau.k.toPrecision(6)));
      if (!etat.niveau.actif) q.set('kv', '0');
    }
    // plusieurs courbes : kx=-1;0;1 (les valeurs de la famille ; kn : les courbes de niveau)
    etat.familles.forEach((F, i) => { if (F.actif && etat.S) q.set(NOM_FAMILLE[i], valeursFamille(i).map((v) => String(+v.toPrecision(6))).join(';')); });
    if (etat.mode === 'limites') {
      q.set('pa', String(etat.limite.a)); q.set('pb', String(etat.limite.b));
      q.set('ch', CHEMINS.filter((c) => etat.limite.chemins[c]).join(',') || '0');
      q.set('m', String(etat.limite.m)); q.set('q', String(etat.limite.p));
    }
    if (!etat.maillage) q.set('maille', '0');
    if (etat.translucide) q.set('transl', '1');
    if (rendu) q.set('vue', [rendu.vue.theta, rendu.vue.phi].map((v) => (+v.toFixed(3))).join(','));
    if (INTEGRE) q.set('embed', '1');
    if (MODE_TEST) q.set('test', '1');
    return location.pathname + '?' + q.toString() + location.hash;
  }
  function majURL() { try { history.replaceState(null, '', adresse()); } catch (_) { /* file:// */ } }
  function majURLDiffere() { clearTimeout(majURLDiffere.m); majURLDiffere.m = setTimeout(majURL, 400); }
  function lienAPartager() {
    if (INTEGRE && window.parent !== window) {
      try {
        const q = new URL(adresse(), location.href).searchParams;
        q.delete('lang'); q.delete('test'); q.delete('embed');
        const s = q.toString();
        return parent.location.origin + parent.location.pathname + (s ? '?' + s : '');
      } catch (_) { /* page d'une autre origine */ }
    }
    return location.href;
  }
  async function copierLien() {
    majURL();
    const url = lienAPartager();
    try {
      await navigator.clipboard.writeText(url);
      el.btnLien.innerHTML = t('lienCopie');
      el.btnLien.classList.add('confirme');
      setTimeout(() => { el.btnLien.innerHTML = (TRAD[etat.langue].btnLien || TRAD.fr.btnLien); el.btnLien.classList.remove('confirme'); }, 1800);
    } catch (_) {
      el.btnLien.title = t('lienEchec');
    }
  }
  function annoncer(texte) {
    clearTimeout(annoncer.m);
    annoncer.m = setTimeout(() => { el.annonce.textContent = texte; }, 250);
  }

  // ===========================================================================
  //  Langue
  // ===========================================================================
  function capturerFrancais() {
    document.querySelectorAll('[data-i18n]').forEach((e) => { TRAD.fr[e.dataset.i18n] = e.innerHTML; });
    document.querySelectorAll('[data-i18n-title]').forEach((e) => { TRAD.fr['title:' + e.dataset.i18nTitle] = e.title; });
    document.querySelectorAll('[data-i18n-aria]').forEach((e) => { TRAD.fr['aria:' + e.dataset.i18nAria] = e.getAttribute('aria-label'); });
  }
  function appliquerLangue(lang) {
    etat.langue = TRAD[lang] ? lang : 'fr';
    document.documentElement.lang = etat.langue;
    const d = Object.assign({}, TRAD.fr, TRAD[etat.langue]);
    document.querySelectorAll('[data-i18n]').forEach((e) => { const v = d[e.dataset.i18n]; if (v !== undefined) e.innerHTML = v; });
    document.querySelectorAll('[data-i18n-title]').forEach((e) => { const v = d['title:' + e.dataset.i18nTitle]; if (v !== undefined) e.title = v; });
    document.querySelectorAll('[data-i18n-aria]').forEach((e) => { const v = d['aria:' + e.dataset.i18nAria]; if (v !== undefined) e.setAttribute('aria-label', v); });
    document.title = t('titrePage');
    el.btnLangue.textContent = t('btnLangue');
    el.btnLangue.title = t('btnLangueTitre');
    rendreMaths(el.aide);
    rendreMaths(document.querySelector('.onglets'));
    memoEq.clear();
    construireExemples();
    if (etat.S) { majPanneauSurface(); majTout(); }
  }
  function changerLangue(lang) { appliquerLangue(lang); majURLDiffere(); }

  // ===========================================================================
  //  Événements
  // ===========================================================================
  function brancher() {
    el.onglets.forEach((b) => b.addEventListener('click', () => changerMode(b.dataset.mode)));
    el.onglets.forEach((b, i) => b.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault(); e.stopPropagation();
        const j = (i + (e.key === 'ArrowRight' ? 1 : MODES.length - 1)) % MODES.length;
        el.onglets[j].focus();
        changerMode(el.onglets[j].dataset.mode);
      }
    }));
    el.exemples.addEventListener('click', (e) => { const b = e.target.closest('.exemple'); if (b) choisirExemple(b.dataset.id); });

    // l'équation : analysée pendant la frappe, chargée après une courte pause ou sur Entrée
    let minut = null;
    const appliquer = () => {
      const src = el.champ.value.trim();
      if (src === etat.src) { cacherErreur(); el.apercu.classList.remove('perime'); return; }
      etat.vueParam = null;
      if (chargerSurface(src, { garderPlans: false })) { majTout(); }
    };
    el.champ.addEventListener('input', () => {
      clearTimeout(minut);
      minut = setTimeout(() => {
        try { S.analyserEquation(el.champ.value); } catch (e) { montrerErreur(e); return; }
        appliquer();
      }, 600);
    });
    el.champ.addEventListener('keydown', (e) => { if (e.key === 'Enter') { clearTimeout(minut); appliquer(); el.champ.blur(); } });

    // les plans
    for (let i = 0; i < 3; i++) {
      el.curseurs[i].addEventListener('input', () => { arreterBalayage(); changerPlan(i, valCurseur(i, +el.curseurs[i].value), { leger: true }); });
      el.curseurs[i].addEventListener('change', () => { changerPlan(i, valCurseur(i, +el.curseurs[i].value)); });
      el.actifs[i].addEventListener('change', () => { etat.plans[i].actif = el.actifs[i].checked; if (etat.plans[i].actif) etat.actif = i; majTout(); });
      el.balayer[i].addEventListener('click', () => lancerBalayage(i));
    }
    // la valeur k des courbes de niveau
    el.curseurs[3].addEventListener('input', () => { arreterBalayage(); changerNiveau(valCurseurK(+el.curseurs[3].value), { leger: true }); });
    el.curseurs[3].addEventListener('change', () => { changerNiveau(valCurseurK(+el.curseurs[3].value)); });
    el.actifs[3].addEventListener('change', () => { etat.niveau.actif = el.actifs[3].checked; majTout(); });
    el.balayer[3].addEventListener('click', () => lancerBalayage(3));
    // la disposition des vues
    el.btnsDispo.forEach((b) => b.addEventListener('click', () => changerDisposition(b.dataset.dispo)));
    el.zone.addEventListener('click', (e) => {
      const b = e.target.closest('.boutons-vue button');
      if (!b) return;
      const v = b.closest('.boutons-vue').dataset.cadre;
      if (b.dataset.autre) changerSeconde(b.dataset.autre);
      else if (b.dataset.action === 'grand') mettreEnGrand(v);
      else if (b.dataset.action === 'seule') afficherSeule(v);
      else if (b.dataset.action === 'retour') quitterSeule();
    });
    // plusieurs courbes
    for (let i = 0; i < 4; i++) {
      el.familles[i].addEventListener('change', () => basculerFamille(i, el.familles[i].checked));
      el.valeursFamille[i].addEventListener('change', () => lireValeursFamille(i));
      el.valeursFamille[i].addEventListener('keydown', (e) => { if (e.key === 'Enter') el.valeursFamille[i].blur(); });
    }
    document.querySelectorAll('button[data-famille]').forEach((bt) => bt.addEventListener('click', () => changerNombreFamille(+bt.dataset.famille, +bt.dataset.pas)));
    el.curseurM.addEventListener('input', () => changerLimite({ m: +el.curseurM.value }));
    el.curseurP.addEventListener('input', () => changerLimite({ p: +el.curseurP.value }));

    // les chemins (au-dessus du graphe des chemins) et le point (a, b)
    el.choixChemins.addEventListener('change', (e) => {
      const c = e.target.closest('input[data-chemin]');
      if (c) { etat.limite.chemins[c.dataset.chemin] = c.checked; changerLimite({}); }
    });
    const lirePoint = () => {
      const lire = (txt) => { try { const A = S.analyserSaisie(txt); return A.droite ? NaN : S.evaluer(A.gauche); } catch (_) { return NaN; } };
      const a = lire(el.champPa.value), b = lire(el.champPb.value);
      if (finie(a) && finie(b)) changerLimite({ a: +a.toPrecision(10), b: +b.toPrecision(10) });
      else majChoixChemins();
    };
    [el.champPa, el.champPb].forEach((c) => {
      c.addEventListener('change', lirePoint);
      c.addEventListener('keydown', (e) => { if (e.key === 'Enter') c.blur(); });
    });

    // vues et outils
    el.vuesRapides.forEach((b) => b.addEventListener('click', () => vuePlan(b.dataset.vue)));
    el.btnZoomMoins.addEventListener('click', () => zoomerFenetre(1.5));
    el.btnZoomPlus.addEventListener('click', () => zoomerFenetre(1 / 1.5));
    el.btnRecadrer.addEventListener('click', recadrer);
    el.caseMaillage.addEventListener('change', () => { etat.maillage = el.caseMaillage.checked; majScene(); majURLDiffere(); });
    el.caseTranslucide.addEventListener('change', () => { etat.translucide = el.caseTranslucide.checked; majScene(); majURLDiffere(); });
    el.caseEchelle.addEventListener('change', () => { etat.egale = el.caseEchelle.checked; if (rendu) rendu.definirBoite(etat.boite, echellesAffichage()); majScene(); majVues2D(); vueDepart(false); });
    el.caseRotation.addEventListener('change', () => { etat.rotation = el.caseRotation.checked; animer(); });
    el.btnLien.addEventListener('click', copierLien);

    if (rendu) brancherVue3D();

    el.btnAide.addEventListener('click', ouvrirAide);
    el.btnFermerAide.addEventListener('click', () => el.aide.close());
    el.aide.addEventListener('click', (e) => { if (e.target === el.aide) el.aide.close(); });
    el.btnPanneau.addEventListener('click', basculerPanneau);
    el.btnPleinEcran.addEventListener('click', () => {
      try {
        if (document.fullscreenElement) document.exitFullscreen();
        else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
      } catch (_) { /* plein écran refusé */ }
    });
    el.btnLangue.addEventListener('click', () => changerLangue(etat.langue === 'fr' ? 'en' : 'fr'));

    document.addEventListener('keydown', (e) => {
      if (el.aide.open) return;
      const cible = e.target;
      if (cible && (cible.tagName === 'INPUT' && cible.type !== 'range' && cible.type !== 'checkbox' || cible.tagName === 'TEXTAREA' || cible.isContentEditable)) return;
      if (cible && cible.type === 'range') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const deplacer = (s) => {
        if (etat.mode === 'traces') {
          const i = etat.actif, b = etat.boite;
          changerPlan(i, etat.plans[i].v + s * G.pasJoli(b.max[i] - b.min[i], 40));
        } else if (etat.mode === 'niveau') {
          if (!estFonctionXY()) return;
          const [lo, hi] = etendueK();
          changerNiveau(etat.niveau.k + s * G.pasJoli(hi - lo, 40));
        } else changerLimite({ m: +clamp(etat.limite.m + s * 0.1, -3, 3).toFixed(2) });
      };
      switch (e.key) {
        case '1': case '2': case '3': changerMode(MODES[+e.key - 1]); break;
        case 'ArrowLeft': e.preventDefault(); arreterBalayage(); deplacer(-1); break;
        case 'ArrowRight': e.preventDefault(); arreterBalayage(); deplacer(1); break;
        case 'ArrowUp': case 'ArrowDown':
          if (etat.mode === 'traces') { e.preventDefault(); etat.actif = (etat.actif + (e.key === 'ArrowUp' ? 2 : 1)) % 3; majCommande(); }
          break;
        case 'x': case 'X': case 'y': case 'Y': case 'z': case 'Z': {
          const i = VARS.indexOf(e.key.toLowerCase());
          if (e.shiftKey) { if (etat.mode === 'traces') basculerFamille(i); break; }   // Maj + X : plusieurs courbes
          etat.plans[i].actif = !etat.plans[i].actif; etat.actif = i; majTout(); break;
        }
        case 'k': case 'K':   // la courbe de niveau ; Maj + K : plusieurs courbes de niveau
          if (etat.mode !== 'niveau' || !estFonctionXY()) break;
          if (e.shiftKey) basculerFamille(3);
          else { etat.niveau.actif = !etat.niveau.actif; majTout(); }
          break;
        case 'm': case 'M': el.caseMaillage.checked = !el.caseMaillage.checked; etat.maillage = el.caseMaillage.checked; majScene(); break;
        case 't': case 'T': el.caseTranslucide.checked = !el.caseTranslucide.checked; etat.translucide = el.caseTranslucide.checked; majScene(); break;
        case 'e': case 'E': el.caseEchelle.checked = !el.caseEchelle.checked; el.caseEchelle.dispatchEvent(new Event('change')); break;
        case 'r': case 'R': el.caseRotation.checked = !el.caseRotation.checked; etat.rotation = el.caseRotation.checked; animer(); break;
        case 'v': case 'V': vuePlan('3d'); break;
        case 'f': case 'F': recadrer(); break;
        case '+': case '=': zoomerFenetre(1 / 1.5); break;
        case '-': zoomerFenetre(1.5); break;
        case ' ':
          if (cible && cible.tagName === 'BUTTON') return;
          e.preventDefault();
          if (etat.mode === 'traces') lancerBalayage(etat.actif);
          else if (etat.mode === 'niveau' && estFonctionXY()) lancerBalayage(3);
          break;
        case 'Escape': if (etat.balayage) arreterBalayage(); else quitterSeule(); break;
        case 'g': case 'G': vueSuivante(); break;
        case 's': case 'S': if (etat.dispo[etat.mode] === 'seule') quitterSeule(); else afficherSeule(cadresCourants().p); break;
        case '?': ouvrirAide(); break;
        case 'p': case 'P': basculerPanneau(); break;
        default: break;
      }
    });

    const ro = window.ResizeObserver ? new ResizeObserver(redimensionner) : null;
    if (ro) [el.zone, el.cons3d, el.vignetteCarte, el.vignetteNiveaux].concat(el.vignettes).forEach((e) => ro.observe(e));
    else window.addEventListener('resize', redimensionner);
  }
  function ouvrirAide() {
    el.aide.showModal();
    el.aide.scrollTop = 0;
    el.btnFermerAide.focus({ preventScroll: true });
  }
  function basculerPanneau() {
    document.body.classList.toggle('sans-panneau');
    el.btnPanneau.setAttribute('aria-pressed', document.body.classList.contains('sans-panneau') ? 'false' : 'true');
  }
  let tailleAvant = '';
  function redimensionner() {
    appliquerDisposition();   // l'écran étroit (les vues s'empilent) dépend de la largeur
    const cle = [el.zone, el.cons3d, el.vignetteCarte, el.vignetteNiveaux].concat(el.vignettes)
      .map((e) => { const r = e.getBoundingClientRect(); return Math.round(r.width) + 'x' + Math.round(r.height); }).join('|');
    if (cle === tailleAvant) return;
    tailleAvant = cle;
    if (rendu) {
      // la vue 3D change de forme (disposition, écran) : la caméra garde le même cadrage (et le zoom choisi)
      const d0 = rendu.vue.dist;
      rendu.redimensionner();
      if (etat.S && rendu.largeur > 1 && rendu.hauteur > 1) {
        const a = rendu.largeur / rendu.hauteur;
        if (aspectCadre && Math.abs(a - aspectCadre) > 1e-3) {
          rendu.vue.dist = clamp(d0 * distanceVue(a) / distanceVue(aspectCadre), 1.5, 40);
          if (rendu.anim && rendu.finAnim) rendu.finAnim.dist = clamp(rendu.finAnim.dist * distanceVue(a) / distanceVue(aspectCadre), 1.5, 40);
        }
        aspectCadre = a;
      }
    }
    if (etat.S) majVues2D();
  }

  // ===========================================================================
  //  Démarrage
  // ===========================================================================
  const params = new URLSearchParams(location.search);
  capturerFrancais();
  etat.langue = params.get('lang') === 'en' ? 'en' : 'fr';
  try {
    rendu = new window.Rendu3D(el.canvas);
    rendu.apresDessin = placerEtiquettes;
  } catch (e) {
    rendu = null;
    el.message3d.hidden = false;
    el.message3d.textContent = MSG[etat.langue].sansWebGL;
  }
  rendreMaths(document.querySelector('.onglets'));
  brancher();
  appliquerLangue(etat.langue);
  {
    const s0 = params.get('s'), f0 = params.get('f');
    const t0 = params.get('t');
    const vue = (params.get('vue') || '').split(',').map(Number);
    if (vue.length === 2 && vue.every(finie)) etat.vueParam = { theta: vue[0], phi: clamp(vue[1], -1.56, 1.56) };
    let ok = false;
    if (s0 && C.parId(s0)) ok = choisirExemple(s0, { immediat: true });
    else if (f0) {
      el.champ.value = f0;
      ok = chargerSurface(f0, {});
      if (ok) vueDepart(true);
    }
    if (!ok) { choisirExemple(EXEMPLE_DEFAUT, { immediat: true }); }
    if (MODES.includes(t0)) etat.mode = t0;
    // les autres paramètres de l'adresse
    const num = (n) => { const v = parseFloat(params.get(n)); return finie(v) ? v : null; };
    ['a', 'b', 'c'].forEach((n, i) => { const v = num(n); if (v !== null) etat.plans[i].v = clamp(v, etat.boite.min[i], etat.boite.max[i]); });
    const k = num('k');
    if (k !== null) etat.niveau.k = clampK(k);
    if (params.get('kv') === '0') etat.niveau.actif = false;
    const p = params.get('p');
    if (p) for (let i = 0; i < 3; i++) etat.plans[i].actif = p.includes(VARS[i]);
    const dp = params.get('dispo');
    if (DISPOS.includes(dp)) { etat.dispo[etat.mode] = dp; if (dp === 'colonne' || dp === 'bandeau') etat.dispoGrand[etat.mode] = dp; }
    const gr = CADRE_CODE[params.get('grand')];
    if (gr && CADRES[etat.mode].includes(gr)) etat.grand[etat.mode] = gr;
    const sc = CADRE_CODE[params.get('seconde')];
    if (sc && CADRES[etat.mode].includes(sc)) etat.seconde[etat.mode] = sc;
    for (let i = 0; i < 4; i++) {
      const kv = params.get(NOM_FAMILLE[i]);
      const vals = kv ? kv.split(';').map(Number).filter(finie) : [];
      if (vals.length) Object.assign(etat.familles[i], { actif: true, valeurs: [...new Set(vals)].sort((u, v) => u - v).slice(0, 30), perso: true });
    }
    const pa = num('pa'), pb = num('pb'); if (pa !== null && pb !== null) { etat.limite.a = pa; etat.limite.b = pb; }
    const ch = params.get('ch');
    if (ch) CHEMINS.forEach((c) => { etat.limite.chemins[c] = ch.split(',').includes(c); });
    const m = num('m'); if (m !== null) etat.limite.m = clamp(m, -3, 3);
    const q = num('q'); if (q !== null) etat.limite.p = clamp(q, -3, 3);
    if (params.get('maille') === '0') { etat.maillage = false; el.caseMaillage.checked = false; }
    if (params.get('transl') === '1') { etat.translucide = true; el.caseTranslucide.checked = true; }
    majTout();
    if (etat.vueParam && rendu) vueDepart(true);
  }

  // Accès pour les tests automatisés (Playwright) et la console
  window.__st = {
    etat, S, G, C, rendu: () => rendu, choisirExemple, chargerSurface, changerMode, changerPlan, changerLimite,
    lancerBalayage, arreterBalayage, vuePlan, zoomerFenetre, recadrer, changerLangue, adresse, lienAPartager, pointSousPointeur,
    calculerLimites, verdictLimites, majTout, basculerFamille, changerNombreFamille, valeursAuto,
    changerDisposition, mettreEnGrand, afficherSeule, quitterSeule, changerSeconde, vueSuivante,
    changerNiveau, etendueK, planXY,
  };

  // ===========================================================================
  //  Tests automatiques (index.html?test=1)
  // ===========================================================================
  if (MODE_TEST) setTimeout(lancerTests, 80);
  function lancerTests() {
    const sortie = [];
    let ok = 0, ko = 0;
    const verifier = (nom, cond, detail) => { if (cond) ok++; else { ko++; sortie.push('✗ ' + nom + (detail !== undefined ? ' — ' + detail : '')); } };
    const propre = (e) => !/NaN|undefined|\[object|Infinity/.test(e.textContent) && !e.querySelector('.katex-error');
    try {
      const langueDepart = etat.langue;
      if (etat.langue !== 'fr') changerLangue('fr');
      // 1. tous les exemples se chargent, sans texte cassé
      for (const c of C.CATALOGUE) {
        changerMode('traces');
        const r = choisirExemple(c.id, { immediat: true });
        verifier('exemple ' + c.id + ' chargé', r && etat.S && etat.mode === c.onglet && MODES.includes(c.onglet));
        verifier('exemple ' + c.id + ' : maillage', etat.M && etat.M.indices.length > 0, etat.M && etat.M.indices.length);
        verifier('exemple ' + c.id + ' : formule', propre(el.apercu) && el.apercu.querySelector('.katex'), el.apercu.textContent);
        if (etat.mode === 'traces') verifier('exemple ' + c.id + ' : vignettes propres', [0, 1, 2].every((i) => propre(el.tetes[i])));
        else if (etat.mode === 'niveau') verifier('exemple ' + c.id + ' : carte des niveaux propre', propre(el.teteNiveaux) && propre(el.etiqNiveaux) && el.svgNiveaux.querySelector('path.g-courbe.p3'), el.teteNiveaux.textContent);
        else verifier('exemple ' + c.id + ' : graphe des chemins propre', propre(el.teteCarte) && propre(el.etiqCarte) && el.svgCarte.querySelector('path.g-chemin'), el.teteCarte.textContent);
        verifier('exemple ' + c.id + ' : bouton choisi', el.exemples.querySelector('.exemple[aria-pressed="true"]').dataset.id === c.id);
      }
      // 2. le panneau : l'équation et les exemples, rien d'autre
      verifier('panneau : une seule carte', document.querySelectorAll('.panneau .carte').length === 1);
      verifier('panneau : un bouton par exemple', el.exemples.querySelectorAll('.exemple').length === C.CATALOGUE.length);
      verifier('panneau : quatre groupes', el.exemples.querySelectorAll('.exemples-tete').length === 4 && /3\.1/.test(el.exemples.querySelector('.exemples-tete').textContent));
      verifier('onglets : traces, courbes de niveau et limites', el.onglets.length === 3 && el.onglets.map((b) => b.dataset.mode).join(' ') === MODES.join(' '));
      // 3. traces : types
      choisirExemple('ellipsoideEx3', { immediat: true });
      changerPlan(2, 1);
      verifier('ellipsoïde z = 1 : ellipse', /ellipse/.test(el.tetes[2].textContent), el.tetes[2].textContent);
      verifier('en-têtes des traces : sans équation', [0, 1, 2].every((i) => !el.tetes[i].querySelector('.eq') && el.tetes[i].querySelectorAll('.katex').length === 1 &&
        el.tetes[i].querySelector('.pastille-plan .katex')), el.tetes[0].innerHTML.slice(0, 120));
      changerPlan(2, 2);
      verifier('ellipsoïde z = 2 : un point', /point/.test(el.tetes[2].textContent), el.tetes[2].textContent);
      choisirExemple('tabCone', { immediat: true });
      changerPlan(2, 0);
      verifier('cône z = 0 : un point', /point/.test(el.tetes[2].textContent), el.tetes[2].textContent);
      changerPlan(0, 0);
      verifier('cône x = 0 : paire de droites', /droites/.test(el.tetes[0].textContent), el.tetes[0].textContent);
      choisirExemple('hyperboloide2Ex7', { immediat: true });
      changerPlan(1, 0);
      verifier('ex. 7 (3.3), y = 0 : aucun point', /aucun point/.test(el.tetes[1].textContent), el.tetes[1].textContent);
      // les courbes de niveau de l'exemple 14 : la courbe k = 4 et ses voisines aux niveaux du manuel
      choisirExemple('niveauParaboloide', { immediat: true });
      verifier('ex. 14 : l’onglet des courbes de niveau', etat.mode === 'niveau');
      verifier('ex. 14 : k = 4, une ellipse', etat.niveau.k === 4 && /ellipse/.test(el.teteNiveaux.textContent), el.teteNiveaux.textContent);
      verifier('ex. 14 : niveaux voisins', el.svgNiveaux.querySelectorAll('path.g-fantome').length >= 4, el.svgNiveaux.querySelectorAll('path.g-fantome').length);
      changerMode('traces');
      verifier('ex. 14, traces : trace z = 4, une ellipse', /ellipse/.test(el.tetes[2].textContent) && el.svgs[2].querySelectorAll('path.g-fantome').length >= 4, el.tetes[2].textContent);
      // 4. limites : le verdict au-dessus du graphe des chemins
      choisirExemple('ex32_2', { immediat: true });
      verifier('ex. 2 : n’existe pas', el.verdictCourt.classList.contains('div'), el.verdictCourt.textContent);
      verifier('ex. 2 : m/(1 + m²) le long des droites', /m/.test(el.etiqCarte.textContent), el.etiqCarte.textContent);
      verifier('ex. 2 : trois chemins cochés', el.choixChemins.querySelectorAll('input:checked').length === 3);
      choisirExemple('ex32_4', { immediat: true });
      verifier('ex. 4 : chemins d’accord (0)', el.verdictCourt.classList.contains('aucune') && /0/.test(el.verdictCourt.textContent), el.verdictCourt.textContent);
      choisirExemple('cahier6', { immediat: true });
      verifier('n° 6 : rationnelle continue', el.verdictCourt.classList.contains('conv') && /continue/.test(el.verdictCourt.textContent), el.verdictCourt.textContent);
      verifier('n° 6 : chemins vers (2, −1)', /y\+1=m\(x−2\)/.test(el.choixChemins.textContent.replace(/\s+/g, '')) && /y=−1/.test(el.choixChemins.textContent.replace(/\s+/g, '')), el.choixChemins.textContent);
      choisirExemple('tab34', { immediat: true });
      verifier('tab. 3.4 : 1 et −1', el.verdictCourt.classList.contains('div'), el.verdictCourt.textContent);
      // un chemin décoché : ses flèches disparaissent ; les flèches des chemins restent dans l'onglet des limites
      choisirExemple('ex32_2', { immediat: true });
      const fleches = () => [...rendu.groupesFleches.keys()].filter((n) => n.startsWith('chemins'));
      if (rendu) {
        verifier('limites : flèches des chemins', fleches().length === 3, fleches().join(','));
        changerLimite({ chemins: Object.assign({}, etat.limite.chemins, { axeY: false }) });
        verifier('chemin décoché : ses flèches partent', fleches().length === 2, fleches().join(','));
        changerMode('traces');
        verifier('onglet des traces : aucune flèche de chemin', fleches().length === 0, fleches().join(','));
      }
      // le point (a, b) tapé
      choisirExemple('ex32_2', { immediat: true });
      el.champPa.value = '1'; el.champPb.value = '1/2';
      el.champPa.dispatchEvent(new Event('change'));
      verifier('point (1, 1/2)', etat.limite.a === 1 && etat.limite.b === 0.5, etat.limite.a + ', ' + etat.limite.b);
      verifier('point (1, 1/2) : rationnelle continue', el.verdictCourt.classList.contains('conv'), el.verdictCourt.textContent);
      // une surface qui n'est pas un graphe : pas de chemins
      choisirExemple('sphere', { immediat: true });
      changerMode('limites');
      verifier('limites d’une sphère : message', el.teteCarte.classList.contains('sans-fonction') && /f\(x, y\)|f\(x,y\)|z=f/.test(el.etiqCarte.textContent.replace(/\s+/g, '')), el.etiqCarte.textContent);
      // 5. plusieurs courbes (traces x = k, y = k, z = k pour plusieurs valeurs de k)
      choisirExemple('paraboloide', { immediat: true });
      el.familles[2].checked = true; el.familles[2].dispatchEvent(new Event('change'));
      const F2 = etat.familles[2];
      verifier('plusieurs courbes z : cinq valeurs', F2.actif && F2.valeurs.length === 5, F2.valeurs.join(' '));
      verifier('plusieurs courbes z : réglages visibles', !el.reglages[2].hidden && el.nbFamille[2].textContent === '5', el.nbFamille[2].textContent);
      verifier('plusieurs courbes z : courbes dans la vignette', el.svgs[2].querySelectorAll('path.g-famille').length === 5, el.svgs[2].querySelectorAll('path.g-famille').length);
      verifier('plusieurs courbes z : pas de fantômes', el.svgs[2].querySelectorAll('path.g-fantome').length === 0);
      if (rendu) verifier('plusieurs courbes z : courbes sur la surface', rendu.lignes.has('famille:2'));
      document.querySelector('button[data-famille="2"][data-pas="1"]').click();
      verifier('plusieurs courbes : une de plus', F2.valeurs.length === 6 && el.nbFamille[2].textContent === '6', F2.valeurs.join(' '));
      document.querySelector('button[data-famille="2"][data-pas="-1"]').click();
      document.querySelector('button[data-famille="2"][data-pas="-1"]').click();
      verifier('plusieurs courbes : deux de moins', F2.valeurs.length === 4, F2.valeurs.join(' '));
      verifier('plusieurs courbes : valeurs dans la fenêtre', F2.valeurs.every((v) => v > etat.boite.min[2] && v < etat.boite.max[2]), F2.valeurs.join(' '));
      el.valeursFamille[2].value = '1 ; 2 ; 3,5';
      el.valeursFamille[2].dispatchEvent(new Event('change'));
      verifier('plusieurs courbes : valeurs tapées', F2.valeurs.join(' ') === '1 2 3.5', F2.valeurs.join(' '));
      el.valeursFamille[2].value = '1 ; deux';
      el.valeursFamille[2].dispatchEvent(new Event('change'));
      verifier('plusieurs courbes : valeur invalide', el.valeursFamille[2].classList.contains('invalide') && F2.valeurs.length === 3);
      verifier('adresse : plusieurs courbes', /kz=1%3B2%3B3\.5/.test(adresse()), adresse());
      changerPlan(2, 5, { leger: true });
      verifier('le curseur z reste libre', etat.plans[2].v === 5 && F2.valeurs.length === 3);
      changerMode('limites');
      if (rendu) verifier('limites : pas de famille de traces', !rendu.lignes.has('famille:2'));
      changerMode('traces');
      if (rendu) verifier('traces : la famille revient', rendu.lignes.has('famille:2'));
      // nouvelle surface : la case reste cochée, les valeurs sont recalculées
      choisirExemple('ellipsoideEx3', { immediat: true });
      verifier('nouvelle surface : la case reste cochée', etat.familles[2].actif && etat.familles[2].valeurs.length >= 2 && !etat.familles[2].perso, etat.familles[2].valeurs.join(' '));
      basculerFamille(0, true);
      const V0 = etat.familles[0].valeurs;
      verifier('ellipsoïde, x = k : valeurs symétriques', V0.length === 5 && Math.abs(V0[0] + V0[4]) < 1e-9 && V0[4] < 1, V0.join(' '));
      verifier('ellipsoïde, x = k : ± dans la vignette', /±/.test(el.etiq2d[0].textContent) && el.svgs[0].querySelectorAll('path.g-famille').length === 3, el.etiq2d[0].textContent);
      verifier('ellipsoïde : vignettes propres', [0, 1, 2].every((i) => propre(el.tetes[i]) && propre(el.etiq2d[i])));
      // les niveaux des figures du manuel : Cobb-Douglas
      choisirExemple('cobb', { immediat: true });
      verifier('Cobb-Douglas : les niveaux du manuel', etat.familles[2].valeurs.join(' ') === '100 120 140 160 180 200 220', etat.familles[2].valeurs.join(' '));
      [0, 1, 2].forEach((i) => basculerFamille(i, false));
      verifier('plusieurs courbes décochées', rendu ? ![0, 1, 2].some((i) => rendu.lignes.has('famille:' + i)) : true);
      // 6. saisie, erreurs, anglais
      el.champ.value = 'z = a x';
      try { S.analyserEquation('z = a x'); } catch (e) { montrerErreur(e); }
      verifier('erreur lettre', !el.erreur.hidden && /a/.test(el.erreur.textContent));
      cacherErreur();
      changerLangue('en');
      changerMode('traces');
      choisirExemple('selle', { immediat: true });
      changerPlan(2, 1);
      verifier('anglais : hyperbola', /hyperbola/.test(el.tetes[2].textContent), el.tetes[2].textContent);
      verifier('anglais : groupes', /Section 3\.1/.test(el.exemples.textContent) && /Table 3\.5/.test(el.exemples.textContent), el.exemples.querySelector('.exemples-tete').textContent);
      choisirExemple('ex32_2', { immediat: true });
      verifier('anglais : verdict', /does not exist/.test(el.verdictCourt.textContent), el.verdictCourt.textContent);
      changerLangue('fr');
      // 7. adresse
      choisirExemple('selle', { immediat: true });
      const u = adresse();
      verifier('adresse : exemple', /s=selle/.test(u) && !/[?&]t=/.test(u), u);
      choisirExemple('ex32_3', { immediat: true });
      verifier('adresse : limites', /t=limites/.test(adresse()), adresse());
      // 8. la disposition des vues
      choisirExemple('selle', { immediat: true });
      const aires = () => el.zone.style.gridTemplateAreas.replace(/\s+/g, ' ');
      const visible = (e) => !e.classList.contains('vue-cachee') && e.getBoundingClientRect().width > 0;
      const quatre = [el.cons3d].concat(el.vignettes);
      if (TELEPHONE.matches) {
        // un téléphone : les vues s'empilent, la vue en grand d'abord
        verifier('téléphone : les quatre vues empilées', /"v3d" "vx" "vy" "vz"/.test(aires()) && quatre.every(visible), aires());
        mettreEnGrand('vz');
        verifier('téléphone, ⤢ : z = c en premier', /"vz" "v3d" "vx" "vy"/.test(aires()) && el.svgs[2].querySelector('path.g-courbe'), aires());
        afficherSeule('vx');
        verifier('téléphone, seule : x = a seule', visible(el.vignettes[0]) && ![el.cons3d, el.vignettes[1], el.vignettes[2]].some(visible));
        quitterSeule();
        verifier('téléphone : toutes les vues', quatre.every(visible));
      } else {
      verifier('par défaut : la 3D en grand, les traces en colonne', etat.dispo.traces === 'colonne' && /"v3d vx" "v3d vy" "v3d vz"/.test(aires()), aires());
      verifier('colonne : quatre vues visibles', quatre.every(visible));
      verifier('colonne : la 3D plus large que les traces', el.cons3d.getBoundingClientRect().width > 1.8 * el.vignettes[0].getBoundingClientRect().width);
      mettreEnGrand('vz');
      verifier('⤢ : z = c en grand', /"vz v3d" "vz vx" "vz vy"/.test(aires()) && el.vignettes[2].classList.contains('grande'), aires());
      verifier('z = c en grand : dessinée, plus large que la 3D', el.svgs[2].querySelector('path.g-courbe') && propre(el.tetes[2]) &&
        el.vignettes[2].getBoundingClientRect().width > el.cons3d.getBoundingClientRect().width);
      afficherSeule('vx');
      verifier('seule : x = a seule', visible(el.vignettes[0]) && ![el.cons3d, el.vignettes[1], el.vignettes[2]].some(visible));
      verifier('seule : son curseur seulement', !document.querySelector('.colonne-plan[data-plan="0"]').classList.contains('vue-cachee') &&
        document.querySelector('.colonne-plan[data-plan="1"]').classList.contains('vue-cachee'));
      verifier('seule : le bouton « Toutes les vues »', !el.groupesVue.vx.querySelector('[data-action="retour"]').hidden && el.groupesVue.vx.querySelector('[data-action="seule"]').hidden);
      verifier('adresse : une seule vue', /dispo=seule/.test(adresse()) && /grand=x/.test(adresse()), adresse());
      quitterSeule();
      verifier('toutes les vues : retour à la colonne', etat.dispo.traces === 'colonne' && quatre.every(visible) && !document.querySelector('.colonne-plan[data-plan="1"]').classList.contains('vue-cachee'));
      changerDisposition('bandeau');
      verifier('bandeau : x = a en grand, les autres dessous', /"vx vx vx" "v3d vy vz"/.test(aires()), aires());
      changerDisposition('grille');
      verifier('grille : 2 × 2', /"vx v3d" "vy vz"/.test(aires()) && quatre.every(visible), aires());
      mettreEnGrand('vy');
      verifier('grille, ⤢ : y = b en grand (colonne ou bandeau)', etat.dispo.traces === 'bandeau' && etat.grand.traces === 'vy', etat.dispo.traces);
      changerDisposition('cote');
      const boutonsDroite = () => [...el.zone.querySelectorAll('.autres-vues button')];
      verifier('côte à côte : deux vues, un sélecteur de trois vues à droite', quatre.filter(visible).length === 2 && boutonsDroite().length === 3 &&
        boutonsDroite().filter((b) => b.getAttribute('aria-pressed') === 'true').length === 1);
      const avantDroite = cadresCourants().s;
      boutonsDroite().find((b) => b.getAttribute('aria-pressed') === 'false').click();
      verifier('côte à côte : une autre vue à droite', quatre.filter(visible).length === 2 && cadresCourants().s !== avantDroite &&
        boutonsDroite().find((b) => b.dataset.autre === cadresCourants().s).getAttribute('aria-pressed') === 'true', etat.seconde.traces);
      vueSuivante();
      verifier('G : la vue suivante en grand', etat.grand.traces === 'vz', etat.grand.traces);
      }
      // l'onglet des limites : la 3D et le graphe des chemins
      choisirExemple('ex32_2', { immediat: true });
      changerDisposition('colonne');
      etat.grand.limites = 'v3d'; majDisposition();
      verifier('limites : la 3D et le graphe des chemins', (TELEPHONE.matches ? /"v3d" "chemins"/ : /"v3d chemins"/).test(aires()) && visible(el.vignetteCarte) && !el.vignettes.some(visible), aires());
      mettreEnGrand('chemins');
      verifier('limites : le graphe des chemins en grand', (TELEPHONE.matches ? /"chemins" "v3d"/ : /"chemins v3d"/).test(aires()) &&
        (TELEPHONE.matches || el.vignetteCarte.classList.contains('grande')) && el.svgCarte.querySelector('path.g-chemin'), aires());
      // les réglages par défaut
      dispositionsParDefaut();
      majDisposition();
      // chaque onglet garde sa disposition : « seule » dans les traces ne change pas les courbes de niveau
      choisirExemple('selle', { immediat: true });
      afficherSeule('vx');
      changerMode('niveau');
      verifier('onglets indépendants : les niveaux gardent leur disposition (la carte seule)', etat.dispo.niveau === 'seule' && cadresCourants().p === 'vn' &&
        visible(el.vignetteNiveaux) && !visible(el.cons3d) && el.btnsDispo.find((b) => b.dataset.dispo === 'seule').getAttribute('aria-pressed') === 'true', aires());
      quitterSeule();
      verifier('niveaux, toutes les vues : la 3D et la carte', etat.dispo.niveau === 'colonne' && visible(el.cons3d) && visible(el.vignetteNiveaux), aires());
      changerMode('traces');
      verifier('onglets indépendants : les traces restent en x = a seule', etat.dispo.traces === 'seule' && visible(el.vignettes[0]) && !visible(el.cons3d) &&
        el.btnsDispo.find((b) => b.dataset.dispo === 'seule').getAttribute('aria-pressed') === 'true', aires());
      quitterSeule();
      changerMode('limites');
      verifier('onglets indépendants : les limites en colonne', etat.dispo.limites === 'colonne' && visible(el.cons3d) && visible(el.vignetteCarte), aires());
      changerMode('traces');
      dispositionsParDefaut();
      majDisposition();
      // 9. les courbes de niveau f(x, y) = k : seulement dans le plan xy
      choisirExemple('paraboloide', { immediat: true });
      changerMode('niveau');
      verifier('niveaux : l’onglet', etat.mode === 'niveau' && el.onglets[1].getAttribute('aria-selected') === 'true');
      verifier('niveaux : par défaut, la carte seule', etat.dispo.niveau === 'seule' && visible(el.vignetteNiveaux) && !visible(el.cons3d) &&
        !el.vignettes.some(visible) && !visible(el.vignetteCarte) && !el.groupesVue.vn.querySelector('[data-action="retour"]').hidden, aires());
      verifier('adresse : la disposition par défaut des niveaux n’y est pas', !/[?&](dispo|grand)=/.test(adresse()), adresse());
      verifier('niveaux : seulement le curseur de k', !el.colonneNiveau.hidden && document.querySelectorAll('#commande [data-pour="traces"]:not([hidden])').length === 0);
      verifier('niveaux : k parcourt les valeurs de f (0 à 20)', etendueK()[0] <= 0 && etendueK()[1] >= 20, etendueK().join(' … '));
      // la courbe, dans le plan z = 0 de la vue 3D (jamais sur la surface)
      const lignes3D = {};
      const definirLignes = rendu ? rendu.definirLignes : null;
      if (rendu) rendu.definirLignes = function (nom, lignes) { lignes3D[nom] = lignes; return definirLignes.apply(this, arguments); };
      changerNiveau(4);
      const dansXY = (L) => !!L && L.length > 0 && L.every((l) => l.every((p) => p[2] === planXY()));
      verifier('niveaux : k = 4, une ellipse', etat.niveau.k === 4 && /ellipse/.test(el.teteNiveaux.textContent) && el.svgNiveaux.querySelector('path.g-courbe.p3'), el.teteNiveaux.textContent);
      verifier('niveaux : la pastille k = 4, sans équation', el.teteNiveaux.querySelectorAll('.katex').length === 1 && /k=4/.test(el.teteNiveaux.querySelector('.pastille-plan').textContent.replace(/\s+/g, '')));
      if (rendu) {
        verifier('niveaux : dans le plan xy de la 3D', planXY() === 0 && dansXY(lignes3D.niveau), lignes3D.niveau && JSON.stringify(lignes3D.niveau[0][0]));
        verifier('niveaux : ni plans ni traces', ![0, 1, 2].some((i) => rendu.lignes.has('trace:' + i)));
      }
      // plusieurs courbes de niveau
      el.familles[3].checked = true; el.familles[3].dispatchEvent(new Event('change'));
      const F3 = etat.familles[3];
      verifier('niveaux, plusieurs courbes : cinq valeurs', F3.actif && F3.valeurs.length === 5 && !el.reglages[3].hidden, F3.valeurs.join(' '));
      verifier('niveaux, plusieurs courbes : dans la carte', el.svgNiveaux.querySelectorAll('path.g-famille.p3').length === 5 && el.svgNiveaux.querySelectorAll('path.g-fantome').length === 0,
        el.svgNiveaux.querySelectorAll('path.g-famille').length);
      if (rendu) verifier('niveaux, plusieurs courbes : dans le plan xy de la 3D', dansXY(lignes3D['famille:3']));
      el.valeursFamille[3].value = '1 ; 4 ; 9';
      el.valeursFamille[3].dispatchEvent(new Event('change'));
      verifier('niveaux, plusieurs courbes : valeurs tapées', F3.valeurs.join(' ') === '1 4 9' && el.svgNiveaux.querySelectorAll('path.g-famille.p3').length === 3, F3.valeurs.join(' '));
      verifier('niveaux : étiquettes des valeurs', /9/.test(el.etiqNiveaux.textContent) && propre(el.etiqNiveaux), el.etiqNiveaux.textContent);
      const uN = adresse();
      verifier('adresse : courbes de niveau', /[?&]t=niveau/.test(uN) && /[?&]k=4\b/.test(uN) && /kn=1%3B4%3B9/.test(uN), uN);
      if (rendu) rendu.definirLignes = definirLignes;
      lancerBalayage(3);
      verifier('niveaux : balayage de k', etat.balayage && etat.balayage.i === 3 && el.balayer[3].classList.contains('en-cours'));
      arreterBalayage();
      // un exemple des traces reste dans cet onglet ; un exemple des limites l'ouvre
      choisirExemple('selle', { immediat: true });
      verifier('niveaux : un exemple des traces y reste', etat.mode === 'niveau' && el.svgNiveaux.querySelector('path.g-courbe.p3'));
      verifier('niveaux : la famille suit la surface', F3.actif && el.svgNiveaux.querySelectorAll('path.g-famille.p3').length >= 3, F3.valeurs.join(' '));
      quitterSeule();
      verifier('niveaux, toutes les vues : la carte en grand', (TELEPHONE.matches ? /"vn" "v3d"/ : /"vn v3d"/).test(aires()) && visible(el.cons3d) &&
        (TELEPHONE.matches || el.vignetteNiveaux.classList.contains('grande')), aires());
      verifier('adresse : niveaux en colonne', /dispo=colonne/.test(adresse()) && !/grand=/.test(adresse()), adresse());
      mettreEnGrand('v3d');
      verifier('niveaux : la 3D en grand', (TELEPHONE.matches ? /"v3d" "vn"/ : /"v3d vn"/).test(aires()), aires());
      afficherSeule('vn');
      verifier('niveaux : la carte seule', visible(el.vignetteNiveaux) && !visible(el.cons3d) && !el.colonneNiveau.classList.contains('vue-cachee'));
      dispositionsParDefaut(); majDisposition();
      // une surface qui n'est pas un graphe : un message, le curseur inutilisable
      choisirExemple('sphere', { immediat: true });
      verifier('niveaux : la sphère ouvre les traces', etat.mode === 'traces');
      changerMode('niveau');
      verifier('niveaux d’une sphère : message', /f\(x,y\)/.test(el.etiqNiveaux.textContent.replace(/\s+/g, '')) && el.curseurs[3].disabled && !el.svgNiveaux.querySelector('path.g-courbe'),
        el.etiqNiveaux.textContent);
      if (rendu) verifier('niveaux d’une sphère : rien dans la 3D', !rendu.lignes.has('niveau') && !rendu.lignes.has('famille:3'));
      choisirExemple('ex32_2', { immediat: true });
      verifier('niveaux : un exemple des limites ouvre son onglet', etat.mode === 'limites');
      // anglais
      changerLangue('en');
      choisirExemple('niveauParaboloide', { immediat: true });
      verifier('anglais : level curves', etat.mode === 'niveau' && /Level curves/.test(el.onglets[1].textContent) && propre(el.teteNiveaux), el.onglets[1].textContent);
      changerLangue('fr');
      basculerFamille(3, false);
      changerMode('traces');
      if (langueDepart !== 'fr') changerLangue(langueDepart);
      choisirExemple(EXEMPLE_DEFAUT, { immediat: true });
    } catch (e) {
      ko++; sortie.push('✗ exception : ' + e.message + '\n' + e.stack);
    }
    const pre = document.getElementById('tests') || document.body.appendChild(Object.assign(document.createElement('pre'), { id: 'tests' }));
    pre.textContent = `Tests : ${ok} réussis, ${ko} échoués\n` + sortie.join('\n');
    window.__resultatsTests = { ok, ko, sortie };
  }
})();
