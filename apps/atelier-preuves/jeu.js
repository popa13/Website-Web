/* Atelier des preuves — l'interface, dans la charte des applications du cours MPU1054.
   Parcours : un onglet par chapitre (1 à 4) et, dans chacun, les niveaux groupés par section.
   Niveau : la démonstration à gauche (énoncé avec le numéro du résultat dans les notes, hypothèses
   et but, lignes déjà établies), l'étape en cours et la progression dans le panneau de droite.
   Chaque niveau commence par deux étapes : cocher les hypothèses de l'énoncé, puis choisir ce
   qu'il faut démontrer ; les deux s'inscrivent en tête de la démonstration. Un énoncé « si et
   seulement si » démontré un sens à la fois refait ces deux étapes au début de chaque sens, avec
   les hypothèses de ce sens. Progression gardée dans le navigateur si possible ; adresse
   #<niveau> ; avec ?embed=1, l'application est intégrée dans une page de mathopo.ca. */
(function () {
  'use strict';
  const A = window.Atelier;
  const ORDRE = ['3.1', '3.2', '3.3', '3.4', '4.1', '4.2', '4.3'];
  // Les fichiers de niveaux (un par section, niveaux.js pour 4.2 et 4.3) se suivent dans index.html ;
  // on les range quand même dans l'ordre des sections (tri stable).
  const NIVEAUX = (window.NIVEAUX || []).slice().sort((a, b) => ORDRE.indexOf(a.section) - ORDRE.indexOf(b.section));
  const INTEGRE = document.documentElement.classList.contains('integre');
  const $ = (id) => document.getElementById(id);
  const zone = $('zone'), panneau = $('panneau'), aide = $('aide');
  const rendre = A.rendre, esc = A.echapper;
  const PIED = '<p class="pied">Atelier des preuves · UQTR · P.-O. Parisé · 2026</p>';
  // L'impression et le lien à copier n'ont de sens que sur mathopo.ca ou dans un onglet à part,
  // pas dans le cadre d'un autre site (où l'adresse de l'application n'est pas celle de la page).
  const PEUT_IMPRIMER = INTEGRE || window.self === window.top;
  const PEUT_PARTAGER = PEUT_IMPRIMER;

  // ------------------------------------------------------------------ progression
  const CLE = 'atelier-preuves-mpu1054';
  // Une étape vaut au plus 10 XP et une preuve terminée 20 XP, plus 10 XP sans faute : les rangs
  // sont placés à des fractions du total possible, qui suit le nombre de niveaux.
  const XP_MAX = NIVEAUX.reduce((s, n) => s + 10 * (n.etapes.length + 2 * phasesDe(n).length) + 30, 0);
  const seuil = (f) => Math.max(50, Math.round((f * XP_MAX) / 50) * 50);
  const RANGS = [[0, 'Novice'], [seuil(0.05), 'Apprenti·e'], [seuil(0.18), 'Analyste'], [seuil(0.4), 'Démonstrateur·rice'], [seuil(0.68), 'Virtuose des ε']];
  const texteRangs = () => RANGS.map(([s, nom], i) => (i ? nom + ' (' + s + ' XP)' : nom)).join(', ').replace(/, ([^,]+)$/, ' et $1');
  const prog = { niveaux: {}, serie: { jour: '', n: 0 } };
  try {
    const t = JSON.parse(localStorage.getItem(CLE) || 'null');
    if (t && typeof t === 'object') { if (t.niveaux) prog.niveaux = t.niveaux; if (t.serie) prog.serie = t.serie; }
  } catch (e) { /* stockage indisponible : la progression vit le temps de la visite */ }
  function sauver() { try { localStorage.setItem(CLE, JSON.stringify(prog)); } catch (e) { /* idem */ } }
  const res = (id) => prog.niveaux[id] || {};
  const xpTotal = () => NIVEAUX.reduce((s, n) => s + (res(n.id).xp || 0), 0);
  const etoilesTotal = () => NIVEAUX.reduce((s, n) => s + (res(n.id).etoiles || 0), 0);
  const nbFaits = () => NIVEAUX.filter((n) => res(n.id).fait).length;
  const jour = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  function hier() { const d = new Date(); d.setDate(d.getDate() - 1); return jour(d); }
  const serieCourante = () => (prog.serie.jour === jour(new Date()) || prog.serie.jour === hier() ? prog.serie.n : 0);
  function noterJour() {
    const auj = jour(new Date());
    if (prog.serie.jour === auj) return;
    prog.serie.n = prog.serie.jour === hier() ? prog.serie.n + 1 : 1;
    prog.serie.jour = auj;
  }
  function rang(xp) {
    let i = 0;
    while (i + 1 < RANGS.length && xp >= RANGS[i + 1][0]) i++;
    return { nom: RANGS[i][1], bas: RANGS[i][0], haut: i + 1 < RANGS.length ? RANGS[i + 1][0] : null };
  }

  // ------------------------------------------------------------------ petits outils
  const CHAPITRES = [
    { id: '1', nom: 'L’intégrale de Riemann', formule: '\\int_a^b f', sections: [
      { id: '1.1', nom: 'Rappel : sommes de Riemann',
        intro: 'Une fonction Riemann-intégrable est bornée, et les exercices théoriques T1 et T2.' },
      { id: '1.2', nom: 'Sommes de Darboux et intégrabilité',
        intro: 'Les lemmes sur les sommes de Darboux et les raffinements, la fonction de Dirichlet, le critère d’intégrabilité et ses corollaires, l’intégrale de $x$, les exercices théoriques T1 à T4, puis le supplément (lemme des marques, théorème de Darboux, équivalence avec Riemann).' },
      { id: '1.3', nom: 'Exemples de fonctions intégrables',
        intro: 'L’intégrale de $x^2$, les fonctions en escalier, continues et monotones, la fonction de Thomae, et les exercices théoriques T1 à T4.' },
      { id: '1.4', nom: 'Propriétés de l’intégrale',
        intro: 'La linéarité, la modification en un nombre fini de points, la positivité et la monotonie, les fonctions continues positives d’intégrale nulle, l’additivité, la relation de Chasles, la majoration de l’intégrale, les fonctions continues par morceaux, et les exercices théoriques T1 à T9.' },
      { id: '1.5', nom: 'Théorèmes fondamentaux du calcul',
        intro: 'Les deux formes du théorème fondamental, l’intégrale indéfinie, les bornes variables, le théorème de la moyenne, et les exercices théoriques T1 à T3.' },
      { id: '1.6', nom: 'Changement de variables et intégration par parties',
        intro: 'Le théorème de composition et son corollaire, le changement de variables, l’intégration par parties, et les exercices théoriques T1 à T6.' },
      { id: '1.7', nom: 'Logarithme, exponentielle et arc sinus',
        intro: 'Le logarithme, l’exponentielle, la notation $e^x$ et les puissances réelles, les exercices théoriques T1 à T5, puis trois démonstrations de l’annexe (arc sinus, arc cosinus et sinus).' },
    ] },
    { id: '2', nom: 'Suites de fonctions', formule: 'f_n \\cvu f', sections: [
      { id: '2.1', nom: 'Convergence simple et convergence uniforme',
        intro: 'La convergence uniforme et la convergence simple, la norme uniforme, le critère de Cauchy uniforme, des exemples des notes, et les exercices théoriques T1 et T2.' },
      { id: '2.2', nom: 'Interversion de la limite et de la continuité',
        intro: 'La continuité de la limite uniforme et le critère de non-convergence uniforme, et les exercices théoriques T1 à T3.' },
      { id: '2.3', nom: 'Interversion de la limite et de la dérivée',
        intro: 'Le théorème d’interversion de la limite et de la dérivée, la série du logarithme, et les exercices théoriques T1 à T3.' },
      { id: '2.4', nom: 'Interversion de la limite et de l’intégrale',
        intro: 'Le théorème d’interversion de la limite et de l’intégrale, un exemple, l’existence d’une fonction égale à sa dérivée, et les exercices théoriques T1 et T2.' },
    ] },
    { id: '3', nom: 'Séries numériques', formule: '\\sum x_n', sections: [
      { id: '3.1', nom: 'Introduction aux séries numériques',
        intro: 'Le test du terme général, les séries à termes positifs, les tests de comparaison, et les exercices théoriques T1 à T5.' },
      { id: '3.2', nom: 'Convergence absolue',
        intro: 'Le critère de Cauchy pour les séries, la convergence absolue, le groupement et le réarrangement des termes, et les exercices théoriques T1 à T4.' },
      { id: '3.3', nom: 'Tests de convergence absolue',
        intro: 'La comparaison par limite (version absolue), les tests de la racine et du quotient et leurs versions limites, le test de l’intégrale et son lemme, et les exercices théoriques T1 et T2.' },
      { id: '3.4', nom: 'Tests de convergence non absolue',
        intro: 'Le test des séries alternées, la sommation par parties, le test de Dirichlet, et les exercices théoriques T1 et T2.' },
    ] },
    { id: '4', nom: 'Séries de fonctions', formule: '\\sum f_n(x)', sections: [
      { id: '4.1', nom: 'Séries de fonctions',
        intro: 'La continuité de la somme, l’intégration et la dérivation terme à terme, le critère de Cauchy, le test du terme général et le test $M$ de Weierstrass, puis deux exemples des notes.' },
      { id: '4.2', nom: 'Séries de puissances',
        intro: 'Le lemme d’Abel, le rayon de convergence et ses deux formules, la convergence uniforme, la continuité, l’intégration et la dérivation terme à terme, l’unicité, et les exercices théoriques T1 et T2.' },
      { id: '4.3', nom: 'Séries de Taylor',
        intro: 'La convergence de la série de Taylor, les développements du sinus, de l’exponentielle et du binôme, le théorème de Taylor, et les exercices théoriques T1 et T2.' },
    ] },
  ];
  const chapitreDe = (sec) => CHAPITRES.find((c) => c.sections.some((s) => s.id === sec)) || CHAPITRES[0];
  const estExercice = (n) => /^Exercice/.test(n.source);
  const pluriel = (k, mot) => k + ' ' + mot + (k > 1 ? 's' : '');
  const majuscule = (s) => String(s).charAt(0).toUpperCase() + String(s).slice(1);
  const sansTex = (s) => String(s).replace(/\$/g, '').replace(/\\[a-zA-Z]+/g, '').replace(/[{}]/g, '');
  // Où trouver le résultat dans les notes : son numéro (« Théorème 3.2 », champ numero), l'exercice
  // (avec le résultat qu'il démontre, s'il est numéroté), ou, pour un exemple, le résultat qui le
  // précède (champ apres).
  const leLa = (num) => (/^(Proposition|Définition)/.test(num) ? 'la ' : 'le ') + num;
  function reference(n) {
    if (estExercice(n)) return n.source;
    if (n.source === 'Exemple') return 'Exemple des notes';
    return n.numero + (n.source === 'Annexe' ? ' (annexe)' : '');
  }
  function referenceLongue(n) {
    if (estExercice(n)) return n.source + ' de la section ' + n.section + (n.numero ? ' (' + n.numero + ')' : '');
    if (n.source === 'Exemple') return 'Exemple des notes, après ' + leLa(n.apres);
    return n.numero + (n.source === 'Annexe' ? ', démontré en annexe des notes' : ' des notes de cours');
  }
  const titreEnonce = (n) => (estExercice(n) ? n.source + ' (section ' + n.section + ') — ' + n.titre + (n.numero ? ' (' + n.numero + ')' : '')
    : n.source === 'Exemple' ? 'Exemple (après ' + leLa(n.apres) + ') — ' + n.titre
    : n.numero + ' — ' + n.titre);
  function etoiles(k) {
    return '<span class="etoiles" role="img" aria-label="' + pluriel(k, 'étoile') + ' sur 3"><span class="on">' + '★'.repeat(k) + '</span>' + '★'.repeat(3 - k) + '</span>';
  }
  function melanger(liste, graine) {
    const R = A.aleatoire(A.hacher(graine)), l = liste.slice();
    for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(R.r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; }
    return l;
  }
  const verdict = (type, titre, texte) => '<div class="verdict ' + type + '" role="status"><b>' + titre + '</b>' + rendre(texte || '') + '</div>';
  const prochain = () => NIVEAUX.find((n) => !res(n.id).fait) || null;
  const trouver = (id) => NIVEAUX.find((n) => n.id === id) || null;

  // ------------------------------------------------------------------ hypothèses et but
  // Chaque phase de la démonstration commence par deux étapes, tirées de son cadre : cocher les
  // hypothèses (vraies) parmi des pièges, puis choisir le but parmi d'autres conclusions. Un niveau
  // a un seul cadre (champ « cadre »), ou plusieurs (champ « cadres ») quand un énoncé « si et
  // seulement si » se démontre un sens à la fois : chaque sens (champ sens, '⇒' ou '⇐') a ses
  // hypothèses (celles de l'énoncé et le côté supposé) et son but (l'autre côté), et ses deux étapes
  // s'insèrent juste avant les siennes (champ avant : l'indice de sa première étape). Un premier
  // cadre sans sens, s'il y en a un, porte sur l'énoncé entier et précède les étapes communes.
  const SENS = { '⇒': '($\\Ra$)', '⇐': '($\\Leftarrow$)' };
  function phasesDe(niv) {
    return niv.cadres || (niv.cadre ? [Object.assign({ avant: 0 }, niv.cadre)] : []);
  }
  const Q_HYP = 'Qu’avez-vous comme hypothèses&nbsp;? Cochez <b>toutes</b> les hypothèses de l’énoncé, puis validez.';
  const Q_BUT = 'Que faut-il démontrer&nbsp;?';
  const Q_HYP_SENS = (s) => 'Pour démontrer le sens ' + s + ', qu’avez-vous comme hypothèses&nbsp;? Cochez <b>toutes</b> les hypothèses de ce sens, puis validez.';
  const Q_BUT_SENS = (s) => 'Que faut-il démontrer dans le sens ' + s + '&nbsp;?';
  const FB_HYP = 'Ce sont exactement les hypothèses de l’énoncé. On les écrit en tête de la démonstration&nbsp;: tout ce qui suit doit s’appuyer sur elles.';
  const FB_AUCUNE = 'Exactement&nbsp;: l’énoncé ne suppose rien. Ce dont la preuve se servira (propriétés connues, théorèmes du cours) n’est pas une hypothèse de l’énoncé.';
  const FB_BUT = 'C’est la conclusion de l’énoncé. On l’écrit sous les hypothèses, et on la garde en vue jusqu’à la fin.';
  const FB_HYP_SENS = 'Ce sont exactement les hypothèses de ce sens&nbsp;: celles de l’énoncé, et le côté de l’équivalence que l’on suppose. On les écrit en tête de ce sens de la démonstration.';
  const FB_BUT_SENS = 'C’est le but de ce sens&nbsp;: l’autre côté de l’équivalence. On le garde en vue jusqu’à la fin de ce sens.';
  const IND_HYP = 'Une hypothèse est une condition que l’énoncé impose («&nbsp;si…&nbsp;», «&nbsp;soit… tel que…&nbsp;»). Ce qu’il faut établir n’en est pas une, pas plus qu’un résultat du cours.';
  const IND_BUT = 'C’est la conclusion de l’énoncé, ce qui suit le «&nbsp;alors&nbsp;». Une hypothèse, elle, est déjà acquise.';
  const IND_HYP_SENS = {
    '⇒': 'Pour démontrer le sens ($\\Ra$), on suppose le côté gauche de l’équivalence, en plus des hypothèses de l’énoncé. Le côté droit, lui, est à démontrer.',
    '⇐': 'Pour démontrer le sens ($\\Leftarrow$), on suppose le côté droit de l’équivalence, en plus des hypothèses de l’énoncé. Le côté gauche, lui, est à démontrer.',
  };
  const IND_BUT_SENS = {
    '⇒': 'Dans le sens ($\\Ra$), on démontre le côté droit de l’équivalence.',
    '⇐': 'Dans le sens ($\\Leftarrow$), on démontre le côté gauche de l’équivalence.',
  };
  // Un énoncé sans hypothèse (« pour tout x ∈ ℝ, … ») : la bonne case est « Aucune ».
  const hypotheses = (c) => (c.hyp.length ? c.hyp : [c.aucune || 'Aucune&nbsp;: l’énoncé ne suppose rien.']);
  function ouverture(c, p) {
    const s = c.sens ? SENS[c.sens] : '';
    return [
      { role: 'hyp', phase: p, q: s ? Q_HYP_SENS(s) : Q_HYP,
        fbOk: (s ? FB_HYP_SENS : c.hyp.length ? FB_HYP : FB_AUCUNE) + (c.noteHyp ? ' ' + c.noteHyp : ''),
        cases: hypotheses(c).map((t) => ({ v: 'ok', t })).concat(c.pieges.map((x) => ({ v: 'non', t: x.t, fb: x.fb }))),
        indice: c.indiceHyp || (s ? IND_HYP_SENS[c.sens] : IND_HYP) },
      { role: 'but', phase: p, q: s ? Q_BUT_SENS(s) : Q_BUT,
        options: [{ v: 'ok', t: c.but, fb: (s ? FB_BUT_SENS : FB_BUT) + (c.noteBut ? ' ' + c.noteBut : '') }].concat(c.autres.map((o) => ({ v: 'non', t: o.t, fb: o.fb }))),
        indice: c.indiceBut || (s ? IND_BUT_SENS[c.sens] : IND_BUT) },
    ];
  }
  // Les étapes d'une partie, dans l'ordre : les deux étapes de chaque cadre, juste avant les étapes
  // de la démonstration qui en relèvent. Chaque étape sait de quelle phase elle relève (phase) et,
  // pour une étape de la démonstration, son numéro (num).
  const etapesCache = new Map();
  function etapesDe(niv) {
    if (etapesCache.has(niv)) return etapesCache.get(niv);
    const phases = phasesDe(niv), l = [];
    let p = -1;
    niv.etapes.forEach((e, j) => {
      while (p + 1 < phases.length && phases[p + 1].avant <= j) { p++; l.push(...ouverture(phases[p], p)); }
      l.push(Object.assign({}, e, { phase: Math.max(p, 0), num: j + 1 }));
    });
    etapesCache.set(niv, l);
    return l;
  }

  // ------------------------------------------------------------------ cartes du panneau
  function carteMode() {
    return '<section class="carte"><h2>Comment ça marche</h2><ol class="etapes">' +
      '<li><b>D’abord les hypothèses et le but.</b> Cochez les hypothèses de l’énoncé, puis choisissez ce qu’il faut démontrer&nbsp;: les deux s’inscrivent en tête de la démonstration. Pour un «&nbsp;si et seulement si&nbsp;» démontré un sens à la fois, on le refait au début de chaque sens.</li>' +
      '<li><b>Choisir une idée.</b> Chaque idée reçoit un verdict expliqué, souvent avec un contre-exemple. Certaines sont justes, mais ne suivent pas le chemin des notes.</li>' +
      '<li><b>Écrire une expression.</b> Le moteur la teste sur des centaines de cas tirés au hasard et montre le premier cas qui échoue.</li>' +
      '<li><b>Remettre une démonstration en ordre.</b> Chaque ligne doit s’appuyer sur ce qui précède, et des lignes pièges se sont glissées parmi les autres.</li>' +
      '</ol><p class="indice">La démonstration s’écrit à gauche, comme dans les notes, à mesure que vous avancez. Après deux erreurs, la solution de l’étape peut être affichée. Touche <kbd>?</kbd>&nbsp;: l’aide complète.</p></section>';
  }
  function carteProgression(P) {
    const xp = xpTotal(), R = rang(xp), s = serieCourante();
    const pct = R.haut ? Math.round((100 * (xp - R.bas)) / (R.haut - R.bas)) : 100;
    let h = '<section class="carte" id="carte-progression"><h2>Progression</h2>';
    if (P) {
      const r = res(P.niv.id), x = P.fini ? P.resultat.xp : P.etats.reduce((t, e) => t + e.xp, 0);
      h += '<p class="ce-niveau">Ce niveau&nbsp;: <b>' + x + ' XP</b>' + (r.fait ? ' · meilleur score ' + r.xp + ' XP ' + etoiles(r.etoiles || 1) : '') + '</p>';
    }
    h += '<div class="rang"><b>' + R.nom + '</b><span>' + (R.haut ? xp + ' / ' + R.haut + ' XP' : xp + ' XP') + '</span></div>' +
      '<div class="barre-xp" aria-hidden="true"><i style="width:' + pct + '%"></i></div>' +
      '<div class="chiffres">' +
        '<div><b>' + nbFaits() + '/' + NIVEAUX.length + '</b><span>preuves terminées</span></div>' +
        '<div><b>' + etoilesTotal() + '/' + 3 * NIVEAUX.length + '</b><span>étoiles</span></div>' +
        '<div><b>' + s + '</b><span>' + (s > 1 ? 'jours de suite' : 'jour de suite') + '</span></div>' +
      '</div>';
    if (!P) h += '<p class="indice">Rangs&nbsp;: ' + texteRangs() + '. La progression reste dans ce navigateur.</p>';
    return h + '</section>';
  }

  // ------------------------------------------------------------------ parcours
  let chapitre = null;
  function ligneNiveau(n, i, p) {
    const r = res(n.id), cls = r.fait ? ' fait' : n === p ? ' courant' : '';
    return '<li><a class="niveau' + cls + '" href="#' + n.id + '">' +
      '<span class="num" aria-hidden="true">' + (r.fait ? '✓' : i + 1) + '</span>' +
      '<span><span class="nom">' + rendre(n.titre) + '</span><span class="meta">' +
        (estExercice(n) ? '<span class="exo">' + esc(n.source) + '</span>' + (n.numero ? ' · ' + esc(n.numero) : '') : esc(reference(n))) + ' · ' + pluriel(n.etapes.length, 'étape') +
        (r.fait ? ' · meilleur score ' + r.xp + ' XP' : '') + '</span></span>' +
      (r.fait ? etoiles(r.etoiles || 1) : '<span class="etoiles" aria-hidden="true">★★★</span>') + '</a></li>';
  }
  function afficherParcours() {
    document.title = 'Atelier des preuves — UQTR';
    const p = prochain(), faits = nbFaits();
    if (!chapitre) chapitre = (p ? chapitreDe(p.section) : CHAPITRES[0]).id;
    const C = CHAPITRES.find((c) => c.id === chapitre) || CHAPITRES[0];
    const groupes = C.sections.map((S) => {
      const liste = NIVEAUX.filter((n) => n.section === S.id);
      if (!liste.length) return '';
      const f = liste.filter((n) => res(n.id).fait).length, id = 'g-' + S.id.replace('.', '-');
      return '<section class="groupe" aria-labelledby="' + id + '"><h3 class="titre-groupe" id="' + id + '">' +
        '<span>Section ' + S.id + ' · ' + esc(S.nom) + '</span><span class="compte' + (f === liste.length ? ' complet' : '') + '">' + f + '/' + liste.length + '</span></h3>' +
        '<p class="intro-section">' + rendre(S.intro) + '</p><ol class="niveaux">' + liste.map((n, i) => ligneNiveau(n, i, p)).join('') + '</ol></section>';
    }).join('');
    zone.setAttribute('aria-label', 'Le parcours');
    zone.innerHTML =
      '<div class="onglets" role="tablist" aria-label="Chapitres du parcours">' + CHAPITRES.map((c, i) =>
        '<button class="onglet" role="tab" type="button" data-chapitre="' + c.id + '" aria-selected="' + (c.id === C.id) + '" title="Chapitre ' + c.id + ' : ' + esc(c.nom) + ' (touche ' + (i + 1) + ')">' +
        '<span class="onglet-nom"><span class="long">Chapitre ' + c.id + ' · ' + esc(c.nom) + '</span><span class="court">Chapitre ' + c.id + '</span></span>' +
        '<span class="onglet-formule">' + A.math(c.formule, false) + '</span></button>').join('') + '</div>' +
      '<div class="corps" id="liste">' + groupes + '</div>' +
      '<div class="appel">' + (p
        ? '<span>À suivre&nbsp;: <b>' + rendre(p.titre) + '</b> (section ' + p.section + ', ' + esc(reference(p)) + ')</span><a class="btn primaire" href="#' + p.id + '">' + (faits ? 'Continuer' : 'Commencer') + '</a>'
        : '<span><b>Bravo&nbsp;:</b> toutes les preuves sont terminées. Rejouez-les pour les trois étoiles.</span>') + '</div>';
    panneau.innerHTML = carteMode() + carteProgression(null) + PIED;
  }
  // Grand écran : la liste défile dans sa zone ; on y fait voir le prochain niveau.
  function montrerCourant() {
    const l = $('liste'), cur = l && l.querySelector('.niveau.courant');
    if (!cur || getComputedStyle(l).overflowY !== 'auto') return;
    const haut = cur.getBoundingClientRect().top - l.getBoundingClientRect().top + l.scrollTop;
    if (haut + cur.offsetHeight > l.clientHeight - 8) l.scrollTop = Math.max(0, haut - l.clientHeight / 3);
  }

  // ------------------------------------------------------------------ niveau
  const parties = {};
  function nouvellePartie(niv) {
    const etapes = etapesDe(niv);
    return {
      niv, etapes, phases: phasesDe(niv), k: 0, lignes: [], nouvelle: -1, nouveauCadre: -1, fini: false, resultat: null,
      etats: etapes.map(() => ({ erreurs: 0, indice: false, solution: false, valide: false, xp: 0, refusees: [], detours: [], cochees: [], saisie: '', tests: '', choisies: [], fautive: null, verdict: '' })),
    };
  }
  function partieCourante() {
    const niv = trouver(location.hash.slice(1));
    return niv ? parties[niv.id] : null;
  }

  function afficherNiveau(niv) {
    const P = parties[niv.id] || (parties[niv.id] = nouvellePartie(niv));
    chapitre = chapitreDe(niv.section).id;
    document.title = sansTex(niv.titre) + ' — Atelier des preuves';
    zone.setAttribute('aria-label', 'La démonstration');
    zone.innerHTML =
      '<div class="fil">' +
        '<button type="button" class="btn petit" id="b-parcours" title="Retour au parcours (touche P)">←&nbsp;Parcours</button>' +
        '<h2>' + rendre(niv.titre) + '</h2>' +
        '<span class="badge">Section ' + niv.section + '</span>' +
        '<span class="badge' + (estExercice(niv) ? ' ex' : '') + '" title="' + esc(referenceLongue(niv)) + '">' + esc(reference(niv)) + '</span>' +
        '<div class="droite"><div class="points" id="points" aria-hidden="true"></div>' +
        (PEUT_PARTAGER ? '<button type="button" class="btn petit" id="b-lien" title="Copier l’adresse de ce niveau">🔗<span class="libelle">&nbsp;Copier le lien</span></button>' : '') + '</div>' +
      '</div>' +
      '<div class="corps" id="corps"></div>';
    panneau.innerHTML = '<section class="carte" id="carte-etape" tabindex="-1"></section><div id="progression"></div>' + PIED;
    majTableau(P);
    majEtape(P, false);
  }

  // Les points du fil : vert pour une étape réussie, or pour l'étape en cours ; un petit espace
  // sépare les étapes d'ouverture (hypothèses, but) des étapes de la démonstration qui les suivent,
  // et chaque sens d'une équivalence du précédent.
  function majPoints(P) {
    const el = $('points'), E = P.etapes;
    if (!el) return;
    const sep = (i) => i + 1 < E.length && (E[i].role === 'but' || E[i + 1].role === 'hyp');
    el.innerHTML = E.map((e, i) => '<i class="' + [P.etats[i].valide ? 'fait' : i === P.k && !P.fini ? 'ici' : '', sep(i) ? 'sep' : ''].join(' ').trim() + '"></i>').join('');
  }

  const texteFantome = (P, i) => 'Étape ' + P.etapes[i].num + (i === P.k ? ' : en cours' : '');
  const texteAttente = (P, i) => 'à identifier' + (i === P.k ? ' : en cours' : '');
  // Le cadre d'une phase : ses hypothèses, puis son but, une fois identifiés ; pour un sens d'une
  // équivalence, un bandeau « Sens (⇒) » le précède.
  function htmlCadre(P, p) {
    const c = P.phases[p], iH = P.etapes.findIndex((e) => e.role === 'hyp' && e.phase === p);
    const bloc = (cls, titre, i, contenu) => {
      const ok = P.etats[i].valide;
      return '<div class="bloc ' + cls + (ok ? (P.nouveauCadre === i ? ' ajout' : '') : ' fantome' + (i === P.k && !P.fini ? ' ici' : '')) + '" data-cadre="' + i + '">' +
        '<b class="etiquette">' + titre + '</b><div class="contenu">' + (ok ? contenu : texteAttente(P, i)) + '</div></div>';
    };
    return '<div class="cadre-preuve' + (c.sens ? ' sens' : '') + '">' +
      (c.sens ? '<div class="tete-sens">Sens ' + rendre(SENS[c.sens]) + '</div>' : '') +
      bloc('hyp', 'Hypothèses', iH, c.hyp.length > 1 ? '<ul>' + c.hyp.map((t) => '<li>' + rendre(t) + '</li>').join('') + '</ul>' : rendre(hypotheses(c)[0])) +
      bloc('but', 'À démontrer', iH + 1, rendre(c.but)) + '</div>';
  }
  function majTableau(P) {
    const niv = P.niv, c = $('corps');
    if (!c) return;
    // Pour chaque phase : les lignes établies, puis une place en pointillé pour chacune de ses étapes
    // qui restent. Le cadre de l'énoncé entier précède le titre « Démonstration » ; celui d'un sens
    // s'inscrit dans la démonstration, juste avant ce sens. Les lignes sont numérotées de suite.
    const lignes = (p) => {
      let h = '';
      P.lignes.forEach((l, j) => {
        if (P.etapes[l.k].phase === p) h += '<li' + (P.nouvelle >= 0 && j >= P.nouvelle ? ' class="ajout"' : '') + '>' + rendre(l.t) + '</li>';
      });
      if (!P.fini) P.etapes.forEach((e, i) => {
        if (!e.role && e.phase === p && !P.etats[i].valide) h += '<li class="fantome' + (i === P.k ? ' ici' : '') + '" data-i="' + i + '" aria-hidden="true">' + texteFantome(P, i) + '</li>';
      });
      return '<ol class="etapes preuve">' + h + '</ol>';
    };
    let tete = '', demo = P.phases.length ? '' : lignes(0);
    P.phases.forEach((ph, p) => {
      if (p === 0 && !ph.sens) tete = htmlCadre(P, 0); else demo += htmlCadre(P, p);
      demo += lignes(p);
    });
    c.innerHTML =
      '<p class="imprime"><b>' + rendre(niv.titre) + '</b>MPU1054 · section ' + niv.section + ' · ' + esc(referenceLongue(niv)) + ' · Atelier des preuves</p>' +
      '<div class="enonce"><b>' + rendre(titreEnonce(niv)) + '.</b> ' + rendre(niv.enonce) + '</div>' +
      tete + '<h3 class="titre-section">Démonstration</h3><div class="demonstration">' + demo + '</div>' +
      (P.fini ? '<div class="demontre"><b>Démontré.</b> Toutes les étapes ont été validées&nbsp;: la démonstration est complète.<span class="cqfd" aria-hidden="true">CQFD</span></div>' : '');
    P.nouvelle = -1;
    P.nouveauCadre = -1;
  }
  function majFantomes(P) {
    document.querySelectorAll('#corps .preuve li.fantome').forEach((li) => {
      const i = Number(li.dataset.i);
      li.classList.toggle('ici', i === P.k);
      li.textContent = texteFantome(P, i);
    });
    document.querySelectorAll('#corps .bloc.fantome').forEach((b) => {
      const i = Number(b.dataset.cadre);
      b.classList.toggle('ici', i === P.k);
      b.querySelector('.contenu').textContent = texteAttente(P, i);
    });
  }
  // Grand écran : la démonstration défile dans sa zone ; on y fait voir la ligne ajoutée,
  // l'étape en cours ou la conclusion.
  function montrerFin() {
    const c = $('corps');
    if (!c || getComputedStyle(c).overflowY !== 'auto') return;
    const ajouts = c.querySelectorAll('.preuve li.ajout');
    const b = c.querySelector('.demontre') || c.querySelector('.preuve li.fantome.ici, .demonstration .bloc.fantome.ici') || ajouts[ajouts.length - 1];
    if (!b) return;
    const r = b.getBoundingClientRect(), rc = c.getBoundingClientRect();
    if (r.bottom > rc.bottom - 8) c.scrollTop += r.bottom - rc.bottom + 16;
  }

  function titreEtape(P) {
    const e = P.etapes[P.k], ph = P.phases[e.phase], s = ph && ph.sens ? ' du sens ' + rendre(SENS[ph.sens]) : '';
    if (e.role === 'hyp') return 'Les hypothèses' + s;
    if (e.role === 'but') return 'Le but' + s;
    return 'Étape ' + e.num + ' sur ' + P.niv.etapes.length;
  }
  function majEtape(P, focus) {
    majPoints(P);
    const el = $('carte-etape');
    if (!el) return;
    if (P.fini) {
      el.innerHTML = '<h2>Preuve terminée</h2>' + htmlFin(P);
    } else {
      const e = P.etapes[P.k], st = P.etats[P.k];
      let h = '<h2><span>' + titreEtape(P) + '</span></h2><p class="question">' + rendre(e.q) + '</p>';
      if (e.cases) h += htmlCases(P, e, st);
      else if (e.options) h += htmlChoix(P, e, st);
      else if (e.saisie) h += htmlSaisie(e, st);
      else if (e.ordre) h += htmlOrdre(P, e, st);
      h += '<div id="indice">' + (st.indice && e.indice ? verdict('aucune', 'Indice.', e.indice) : '') + '</div>';
      h += '<div id="verdict">' + st.verdict + '</div><div class="outils" id="outils"></div>';
      el.innerHTML = h;
      if (e.saisie) majApercu(P);
      majOutils(P);
    }
    const pr = $('progression');
    if (pr) pr.innerHTML = carteProgression(P);
    if (focus) {
      const c = $('continuer');
      if (c) c.focus(); else el.focus();
    }
  }

  function majOutils(P) {
    const o = $('outils');
    if (!o) return;
    const e = P.etapes[P.k], st = P.etats[P.k];
    let h = '';
    if (st.valide) h = '<button type="button" class="btn primaire" id="continuer" title="Touche Entrée">' + (P.k + 1 < P.etapes.length ? 'Continuer' : 'Terminer la preuve') + '</button>';
    else {
      if (e.indice && !st.indice) h += '<button type="button" class="btn petit" id="b-indice" title="Touche I">Indice</button>';
      if (st.erreurs >= 2) h += '<button type="button" class="btn petit" id="b-solution">Voir la solution</button>';
    }
    o.innerHTML = h;
  }

  function montrerVerdict(P, html) {
    P.etats[P.k].verdict = html;
    const v = $('verdict');
    if (v) v.innerHTML = html;
  }

  // Une étape est réussie : on écrit au tableau, on note l'XP et on propose de continuer.
  function valider(P, info) {
    const e = P.etapes[P.k], st = P.etats[P.k];
    st.valide = true;
    st.xp = st.solution ? 0 : st.erreurs ? 5 : 10;
    const debut = P.lignes.length;
    // Chaque ligne écrite garde l'étape qui l'a produite (k), donc sa phase.
    if (e.role) P.nouveauCadre = P.k;
    else if (e.ordre) st.choisies.forEach((id) => P.lignes.push({ t: e.ordre.lignes.find((l) => l.id === id).t, k: P.k }));
    else if (e.ecrit) P.lignes.push({ t: typeof e.ecrit === 'function' ? e.ecrit(info.latex || '') : e.ecrit, k: P.k });
    if (P.k === P.etapes.length - 1 && P.niv.fin && P.lignes.length) P.lignes[P.lignes.length - 1].t += ' ' + P.niv.fin;
    P.nouvelle = e.role ? -1 : debut;
    st.verdict = '<div class="verdict conv" role="status"><b>' + (st.solution ? 'Solution.' : 'Oui.') + (st.xp ? '<span class="gain">+' + st.xp + ' XP</span>' : '') + '</b>' + rendre(info.fb || '') + '</div>';
    majTableau(P);
    majEtape(P, true);
    montrerFin();
  }

  // --- cocher les hypothèses
  function htmlCases(P, e, st) {
    const ordre = melanger(e.cases.map((o, i) => i), P.niv.id + ':hypotheses' + (e.phase ? ':' + e.phase : ''));
    return '<div class="idees cases" role="group" aria-label="Hypothèses possibles">' + ordre.map((i, j) => {
      const o = e.cases[i], refusee = st.refusees.includes(i);
      const cochee = st.valide ? o.v === 'ok' : st.cochees.includes(i);
      const cls = st.valide ? (o.v === 'ok' ? ' validee' : '') : refusee ? ' refusee' : cochee ? ' cochee' : '';
      const off = st.valide || refusee;
      return '<button type="button" class="idee case' + cls + '" data-c="' + i + '" aria-pressed="' + cochee + '"' + (off ? ' aria-disabled="true"' : '') + ' title="Touche ' + (j + 1) + '">' +
        '<span class="l" aria-hidden="true">' + (cochee ? '✓' : refusee ? '✗' : 'ABCDEF'[j]) + '</span><span>' + rendre(o.t) + '</span></button>';
    }).join('') + '</div>' +
      (st.valide ? '' : '<div class="outils"><span class="compte-cases">' + pluriel(st.cochees.length, 'case') + ' cochée' + (st.cochees.length > 1 ? 's' : '') + '</span><button type="button" class="btn primaire" id="valider-cases" title="Touche Entrée">Valider</button></div>');
  }
  function cocher(P, i) {
    const st = P.etats[P.k];
    if (st.valide || st.refusees.includes(i)) return;
    st.cochees = st.cochees.includes(i) ? st.cochees.filter((x) => x !== i) : st.cochees.concat(i);
    majEtape(P, false);
    const b = document.querySelector('#carte-etape .case[data-c="' + i + '"]');
    if (b) b.focus({ preventScroll: true });
  }
  function validerCases(P) {
    const e = P.etapes[P.k], st = P.etats[P.k];
    if (st.valide || !e.cases) return;
    if (!st.cochees.length) return montrerVerdict(P, verdict('info', 'Rien n’est coché.', 'Cochez d’abord les hypothèses de l’énoncé.'));
    const pieges = st.cochees.filter((i) => e.cases[i].v !== 'ok');
    if (pieges.length) {
      st.erreurs++;
      pieges.forEach((i) => st.refusees.push(i));
      st.cochees = st.cochees.filter((i) => e.cases[i].v === 'ok');
      st.verdict = verdict('div', 'Non.', pieges.map((i) => e.cases[i].fb).join('<br>'));
    } else {
      const manque = e.cases.filter((o, i) => o.v === 'ok' && !st.cochees.includes(i)).length;
      if (!manque) return valider(P, { fb: e.fbOk });
      st.erreurs++;
      st.verdict = verdict('aucune', 'Pas encore.', 'Tout ce qui est coché est bien une hypothèse, mais il en manque ' + (manque > 1 ? manque : 'une') + '. Relisez l’énoncé&nbsp;: chaque condition qu’il impose est une hypothèse.');
    }
    majEtape(P, false);
    const v = $('valider-cases');
    if (v) v.focus({ preventScroll: true });
  }

  // --- choisir une idée
  function htmlChoix(P, e, st) {
    const ordre = melanger(e.options.map((o, i) => i), P.niv.id + ':' + (e.role ? e.role + (e.phase ? ':' + e.phase : '') : e.num - 1));
    return '<div class="idees" role="group" aria-label="Idées possibles">' + ordre.map((i, j) => {
      const o = e.options[i];
      const cls = st.valide && o.v === 'ok' ? ' validee' : st.refusees.includes(i) ? ' refusee' : st.detours.includes(i) ? ' detour' : '';
      const off = st.valide || st.refusees.includes(i);
      return '<button type="button" class="idee' + cls + '" data-i="' + i + '"' + (off ? ' aria-disabled="true"' : '') + ' title="Touche ' + (j + 1) + '"><span class="l">' + 'ABCDEF'[j] + '</span><span>' + rendre(o.t) + '</span></button>';
    }).join('') + '</div>';
  }
  function choisir(P, i, btn) {
    const e = P.etapes[P.k], st = P.etats[P.k], o = e.options[i];
    if (st.valide || st.refusees.includes(i)) return;
    if (o.v === 'ok') return valider(P, { fb: o.fb });
    if (o.v === 'detour') {
      if (!st.detours.includes(i)) st.detours.push(i);
      btn.classList.add('detour');
      return montrerVerdict(P, verdict('aucune', 'Valable, mais ce n’est pas le chemin des notes.', o.fb));
    }
    st.refusees.push(i);
    st.erreurs++;
    btn.classList.add('refusee');
    btn.setAttribute('aria-disabled', 'true');
    montrerVerdict(P, verdict('div', 'Non.', o.fb));
    majOutils(P);
  }

  // --- expression testée par le moteur
  function htmlSaisie(e, st) {
    const s = e.saisie;
    const vars = Object.entries(s.vars).map(([canon, alias]) => {
      const tape = alias[0], aff = A.texNom(canon, s.noms);
      return tape === aff ? '<code>' + esc(tape) + '</code>' : '<code>' + esc(tape) + '</code> pour $' + aff + '$';
    }).join(', ');
    return '<div class="saisie"><label class="invite" for="champ">' + rendre(s.invite) + '</label>' +
      '<div class="champ-terme"><input id="champ" type="text" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" aria-describedby="apercu aide-saisie" value="' + esc(st.saisie) + '"' + (st.valide ? ' readonly' : '') + '>' +
      '<button type="button" class="btn primaire" id="tester" title="Touche Entrée"' + (st.valide ? ' aria-disabled="true"' : '') + '>Tester</button></div>' +
      '<div class="apercu-terme" id="apercu" aria-live="polite"></div>' +
      '<p class="aide-saisie" id="aide-saisie">' + (vars ? 'Variables&nbsp;: ' + rendre(vars) + '.' : 'Un nombre, sans variable.') + ' Syntaxe&nbsp;: <code>|x|</code>, <code>x^2</code>, <code>2n</code>, <code>(n+1)!</code>, <code>sqrt(x)</code>, <code>exp(x)</code>, <code>max(a, b)</code>.</p>' +
      '<ul class="tests" id="tests" aria-label="Tests">' + st.tests + '</ul></div>';
  }
  function majApercu(P) {
    const e = P.etapes[P.k], st = P.etats[P.k], el = $('apercu');
    if (!el || !e.saisie) return;
    const r = A.apercu(e.saisie, st.saisie);
    el.classList.toggle('err', !!r.erreur);
    el.innerHTML = r.vide ? '<span class="vide">L’aperçu de votre expression s’affiche ici.</span>' : r.erreur ? esc(r.erreur) : A.math(r.latex, false);
  }
  function ligneTest(s, t, test) {
    if (t.ok) return '<li class="ok"><span class="ic" aria-label="Réussi">✓</span><span>' + rendre(t.nom) + ' <span class="nb">' + test.n + '&nbsp;cas</span></span></li>';
    const cas = t.cas ? Object.entries(t.cas).filter(([k]) => k[0] !== '_' && k !== 'gauche').map(([k, v]) => '$' + A.texNom(k, s.noms) + ' = ' + A.texNombre(v) + '$') : [];
    return '<li class="non"><span class="ic" aria-label="Échoué">✗</span><span>' + rendre(t.nom) +
      '<span class="cas">' + (cas.length ? 'Contre-exemple&nbsp;: ' + rendre(cas.join(', ')) + '. ' : '') + rendre(majuscule(t.msg)) + '</span></span></li>';
  }
  function tester(P) {
    const e = P.etapes[P.k], st = P.etats[P.k];
    if (st.valide || !e.saisie) return;
    const r = A.executer(e.saisie, st.saisie);
    const zoneTests = $('tests');
    if (r.erreur) {
      st.tests = '';
      if (zoneTests) zoneTests.innerHTML = '';
      return montrerVerdict(P, verdict('info', 'Expression refusée.', esc(r.erreur)));
    }
    st.tests = r.resultats.map((t, k) => ligneTest(e.saisie, t, e.saisie.tests[k])).join('');
    if (zoneTests) zoneTests.innerHTML = st.tests;
    if (r.ok) {
      const nbCas = e.saisie.tests.reduce((s, t) => s + t.n, 0);
      return valider(P, { fb: 'Tous les tests passent (' + nbCas + ' cas).', latex: r.latex });
    }
    st.erreurs++;
    const nb = r.resultats.filter((t) => !t.ok).length;
    montrerVerdict(P, verdict('div', 'Non.', nb + (nb > 1 ? ' tests échouent' : ' test échoue') + ' sur ' + r.resultats.length + ' : voyez le contre-exemple ci-dessus.'));
    majOutils(P);
  }

  // --- démonstration à remettre en ordre
  function htmlOrdre(P, e, st) {
    const toutes = melanger(e.ordre.lignes.concat(e.ordre.pieges || []), P.niv.id + ':ordre:' + (e.num - 1));
    const parId = Object.fromEntries(toutes.map((l) => [l.id, l]));
    const dispo = toutes.filter((l) => !st.choisies.includes(l.id));
    const piece = (l, ou) => '<li><button type="button" class="piece' + (st.fautive === l.id ? ' fautive' : '') + '" data-id="' + l.id + '" data-ou="' + ou + '"' + (st.valide ? ' aria-disabled="true"' : '') + '>' + rendre(l.t) + '</button></li>';
    let h = '<div class="ordre"><p class="ordre-tete">Votre démonstration</p><ol class="pieces choisies">' +
      (st.choisies.length ? st.choisies.map((id) => piece(parId[id], 'preuve')).join('') : '<li class="zone-vide">Cliquez ou touchez une ligne ci-dessous pour l’ajouter&nbsp;; de nouveau pour la retirer.</li>') + '</ol>';
    if (!st.valide) {
      h += '<p class="ordre-tete">Lignes disponibles</p><ul class="pieces dispo">' + (dispo.length ? dispo.map((l) => piece(l, 'dispo')).join('') : '<li class="zone-vide">Toutes les lignes sont placées.</li>') + '</ul>' +
        '<div class="outils"><button type="button" class="btn primaire" id="verifier">Vérifier</button>' + (st.choisies.length ? '<button type="button" class="btn petit" id="vider">Tout retirer</button>' : '') + '</div>';
    }
    return h + '</div>';
  }
  function deplacer(P, id, ou) {
    const st = P.etats[P.k];
    if (st.valide) return;
    const pos = [...document.querySelectorAll('#carte-etape .piece[data-ou="' + ou + '"]')].findIndex((b) => b.dataset.id === id);
    if (ou === 'dispo') st.choisies.push(id); else st.choisies = st.choisies.filter((x) => x !== id);
    st.fautive = null;
    majEtape(P, false);
    const reste = document.querySelectorAll('#carte-etape .piece[data-ou="' + ou + '"]');
    const cible = reste[Math.min(pos, reste.length - 1)] || $('verifier');
    if (cible) cible.focus({ preventScroll: true });
  }
  function verifierOrdre(P) {
    const e = P.etapes[P.k], st = P.etats[P.k];
    if (!st.choisies.length) return montrerVerdict(P, verdict('info', 'Rien à vérifier.', 'Ajoutez d’abord des lignes à votre démonstration.'));
    const r = A.verifierOrdre(e.ordre.lignes, e.ordre.pieges, st.choisies);
    if (r.ok) { st.fautive = null; return valider(P, { fb: 'Chaque ligne s’appuie sur ce qui la précède, et rien ne manque.' }); }
    if (r.partiel) st.verdict = verdict('info', 'Presque.', r.msg);
    else { st.erreurs++; st.fautive = r.id; st.verdict = verdict('div', 'Non.', r.msg); }
    majEtape(P, false);
    const v = $('verifier');
    if (v) v.focus({ preventScroll: true });
  }

  // --- aides
  function montrerIndice(P) {
    const e = P.etapes[P.k], st = P.etats[P.k];
    if (!e.indice || st.indice || st.valide) return;
    st.indice = true;
    const z = $('indice');
    if (z) z.innerHTML = verdict('aucune', 'Indice.', e.indice);
    majOutils(P);
  }
  function montrerSolution(P) {
    const e = P.etapes[P.k], st = P.etats[P.k];
    st.solution = true;
    if (e.cases) { st.cochees = e.cases.map((o, i) => (o.v === 'ok' ? i : -1)).filter((i) => i >= 0); return valider(P, { fb: e.fbOk }); }
    if (e.options) return valider(P, { fb: e.options.find((o) => o.v === 'ok').fb });
    if (e.saisie) { st.saisie = e.saisie.solution; const c = $('champ'); if (c) c.value = st.saisie; majApercu(P); return tester(P); }
    if (e.ordre) { st.choisies = e.ordre.lignes.map((l) => l.id); return verifierOrdre(P); }
  }
  function continuer(P) {
    if (P.k + 1 < P.etapes.length) { P.k++; majFantomes(P); majEtape(P, true); montrerFin(); return; }
    terminer(P);
  }

  // --- fin du niveau
  function terminer(P) {
    const niv = P.niv, E = P.etats;
    const erreurs = E.some((s) => s.erreurs > 0), indices = E.some((s) => s.indice), solutions = E.some((s) => s.solution);
    const parfait = !erreurs && !indices && !solutions;
    const xp = E.reduce((s, x) => s + x.xp, 0) + 20 + (parfait ? 10 : 0);
    const et = parfait ? 3 : !solutions ? 2 : 1;
    const avant = res(niv.id);
    prog.niveaux[niv.id] = { fait: true, xp: Math.max(avant.xp || 0, xp), etoiles: Math.max(avant.etoiles || 0, et) };
    noterJour();
    sauver();
    P.fini = true;
    P.resultat = { xp, et, parfait, avant: avant.xp || 0 };
    majTableau(P);
    majEtape(P, true);
    montrerFin();
  }
  function htmlFin(P) {
    const r = P.resultat, suivant = NIVEAUX[NIVEAUX.indexOf(P.niv) + 1];
    const gain = !r.avant ? r.xp + ' XP gagnés.' : r.xp > r.avant ? 'Nouveau record : ' + r.xp + ' XP (avant : ' + r.avant + ' XP).' : r.xp + ' XP cette fois ; votre meilleur score (' + r.avant + ' XP) est conservé.';
    return '<div class="fin"><p class="grand">CQFD</p>' + etoiles(r.et) + '<p>' + gain + '</p>' +
      '<p class="indice">' + (r.parfait ? 'Sans erreur ni indice : le bonus de 10 XP est compris.' : 'Rejouez sans erreur ni indice pour obtenir les trois étoiles et le bonus de 10 XP.') + '</p>' +
      '<div class="outils">' + (suivant ? '<a class="btn primaire" id="continuer" href="#' + suivant.id + '">Niveau suivant</a>' : '<a class="btn primaire" id="continuer" href="#">Parcours</a>') +
      '<button type="button" class="btn" id="rejouer">Rejouer</button>' +
      (PEUT_IMPRIMER ? '<button type="button" class="btn" id="imprimer" title="L’énoncé, les hypothèses, le but et la démonstration, sur une page">Imprimer la preuve</button>' +
        '<button type="button" class="btn" id="cahier" title="La démonstration seule, dans un cadre à découper, à coller dans l’espace prévu des notes de cours">Pour le cahier</button>' : '') +
      (suivant ? '<a class="btn" href="#">Parcours</a>' : '') + '</div></div>';
  }

  // ------------------------------------------------------------------ impression pour le cahier
  // La démonstration seule, comme dans les notes : « Démonstration. », les hypothèses et le but
  // (ceux de chaque sens pour une équivalence), puis les lignes en paragraphes, dans un cadre en
  // pointillé à découper et à coller dans l'espace réservé du cahier (comme les preuves à trous).
  // Sous le cadre : le résultat, la date et le bilan de la partie.
  // Des ciseaux dessinés (le caractère ✂ manque dans bien des polices d'impression).
  const CISEAUX = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round">' +
    '<circle cx="5" cy="6.5" r="3"/><circle cx="5" cy="17.5" r="3"/><path d="M7.6 8.1 21 18.5M7.6 15.9 21 5.5"/></svg>';
  const minusculeInitiale = (t) => String(t).replace(/^([A-ZÀ-Ý])(?=[a-zà-ÿ ])/, (c) => c.toLowerCase());
  function htmlCahier(P) {
    const niv = P.niv, E = P.etats;
    const tete = (c) => {
      const h = c.hyp.length ? c.hyp.map(rendre).join('&nbsp;; ') + '.' : 'aucune.';
      return (c.sens ? '<b>' + rendre(SENS[c.sens]) + '</b> ' : '') + '<u>Hypothèses&nbsp;:</u> ' + h + ' <u>But&nbsp;:</u> ' + rendre(minusculeInitiale(c.but));
    };
    let html = '', premier = true;
    const ouvrir = (contenu) => { html += '<p>' + (premier ? '<b>Démonstration.</b> ' : '') + contenu + '</p>'; premier = false; };
    // La première ligne d'un sens commence souvent par « (⇒) » : la tête du sens le dit déjà.
    const SANS_SENS = /^\(\$\\(?:Ra|Rightarrow|Leftarrow)\$\)\s*/;
    P.phases.forEach((c, p) => {
      ouvrir(tete(c));
      let premiere = !!c.sens;
      P.lignes.forEach((l) => {
        if (P.etapes[l.k].phase !== p) return;
        ouvrir(rendre(premiere ? l.t.replace(SANS_SENS, '').replace(/^./, (x) => x.toUpperCase()) : l.t));
        premiere = false;
      });
    });
    if (!P.phases.length) P.lignes.forEach((l) => ouvrir(rendre(l.t)));
    const erreurs = E.reduce((s, x) => s + x.erreurs, 0), solution = E.some((x) => x.solution), indices = E.some((x) => x.indice);
    const bilan = solution ? 'solution consultée à au moins une étape' : erreurs ? pluriel(erreurs, 'erreur') + (indices ? ', avec indice' : '') : indices ? 'sans erreur, avec indice' : 'sans erreur ni indice';
    const date = new Date().toLocaleDateString('fr-CA', { day: 'numeric', month: 'long', year: 'numeric' });
    return '<div class="decoupe"><span class="ciseaux" aria-hidden="true">' + CISEAUX + '</span>' + html + '</div>' +
      '<p class="legende">' + rendre(titreEnonce(niv)) + ' · Atelier des preuves, MPU1054 · ' + esc(date) + ' · ' + esc(bilan) + '</p>';
  }
  // Le mode d'impression est choisi par le bouton (« page » ou « cahier ») et vaut jusqu'à la fin de
  // l'impression ; une impression lancée autrement (Ctrl+P) imprime la page. L'impression peut être
  // bloquante (la boîte d'impression arrête le script) ou non : la classe reste jusqu'à afterprint.
  let modeImpression = null;
  const racine = document.documentElement;
  window.addEventListener('beforeprint', () => racine.classList.toggle('mode-cahier', modeImpression === 'cahier'));
  window.addEventListener('afterprint', () => { modeImpression = null; racine.classList.remove('mode-cahier'); });
  function imprimer(mode) {
    modeImpression = mode;
    racine.classList.toggle('mode-cahier', mode === 'cahier');
    try { window.print(); } catch (_) { /* impression refusée */ }
  }
  function imprimerCahier(P) {
    let c = $('cahier-impression');
    if (!c) { c = document.createElement('div'); c.id = 'cahier-impression'; c.className = 'cahier'; document.body.appendChild(c); }
    c.innerHTML = htmlCahier(P);
    imprimer('cahier');
  }

  // ------------------------------------------------------------------ lien, plein écran, aide
  // Dans une page de mathopo.ca, le lien est celui de la page (atelier-preuves.html?niveau=…),
  // qui passe le niveau à l'application ; sinon, celui de l'application.
  function lienAPartager() {
    const id = location.hash.slice(1);
    if (INTEGRE && window.parent !== window) {
      try { const p = parent.location; return p.origin + p.pathname + (trouver(id) ? '?niveau=' + id : ''); } catch (_) { /* autre origine */ }
    }
    return location.href;
  }
  async function copierLien(btn) {
    const url = lienAPartager(), avant = btn.innerHTML;
    try {
      await navigator.clipboard.writeText(url);
      btn.innerHTML = 'Lien copié';
      btn.classList.add('confirme');
      setTimeout(() => { btn.innerHTML = avant; btn.classList.remove('confirme'); }, 1800);
    } catch (_) {
      btn.title = 'Copie impossible ; l’adresse est ' + url;
    }
  }
  function ouvrirAide() {
    if (aide.open) return;
    try { aide.showModal(); } catch (_) { aide.setAttribute('open', ''); }
    aide.scrollTop = 0;
    $('btn-fermer-aide').focus({ preventScroll: true });
  }
  function allerAuParcours() {
    if (location.hash.length > 1) location.hash = '';
    else { afficherParcours(); window.scrollTo(0, 0); montrerCourant(); }
  }

  // ------------------------------------------------------------------ événements
  document.addEventListener('click', (ev) => {
    const b = ev.target.closest('button');
    if (!b || b.getAttribute('aria-disabled') === 'true') return;
    if (b.dataset.chapitre) { chapitre = b.dataset.chapitre; afficherParcours(); montrerCourant(); return; }
    switch (b.id) {
      case 'btn-aide': return ouvrirAide();
      case 'btn-fermer-aide': return aide.close();
      case 'btn-parcours': case 'b-parcours': return allerAuParcours();
      case 'btn-plein-ecran':
        try {
          if (document.fullscreenElement) document.exitFullscreen();
          else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
        } catch (_) { /* plein écran refusé */ }
        return;
      case 'b-lien': return copierLien(b);
    }
    const P = partieCourante();
    if (!P) return;
    if (b.classList.contains('case')) return cocher(P, Number(b.dataset.c));
    if (b.classList.contains('idee')) return choisir(P, Number(b.dataset.i), b);
    if (b.classList.contains('piece')) return deplacer(P, b.dataset.id, b.dataset.ou);
    switch (b.id) {
      case 'valider-cases': return validerCases(P);
      case 'tester': return tester(P);
      case 'verifier': return verifierOrdre(P);
      case 'vider': P.etats[P.k].choisies = []; P.etats[P.k].fautive = null; P.etats[P.k].verdict = ''; return majEtape(P, false);
      case 'b-indice': return montrerIndice(P);
      case 'b-solution': return montrerSolution(P);
      case 'continuer': return continuer(P);
      case 'rejouer':
        parties[P.niv.id] = nouvellePartie(P.niv);
        afficherNiveau(P.niv);
        return $('carte-etape').focus();
      case 'imprimer': return imprimer('page');
      case 'cahier': return imprimerCahier(P);
    }
  });
  aide.addEventListener('click', (e) => { if (e.target === aide) aide.close(); });
  document.addEventListener('input', (ev) => {
    if (ev.target.id !== 'champ') return;
    const P = partieCourante();
    if (!P) return;
    P.etats[P.k].saisie = ev.target.value;
    majApercu(P);
  });
  document.addEventListener('keydown', (e) => {
    if (aide.open) return;
    const t = e.target;
    if (t && t.id === 'champ') {
      if (e.key === 'Enter') { e.preventDefault(); const P = partieCourante(); if (P) tester(P); }
      return;
    }
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key, P = partieCourante();
    if (k === '?') { e.preventDefault(); return ouvrirAide(); }
    if (!P) {
      const j = '1234'.indexOf(k);
      if (k.length === 1 && j >= 0 && CHAPITRES[j]) { chapitre = CHAPITRES[j].id; afficherParcours(); montrerCourant(); }
      return;
    }
    if (k === 'p' || k === 'P') return allerAuParcours();
    if (P.fini) return;
    const st = P.etats[P.k], et = P.etapes[P.k];
    if (k === 'Enter') {
      if (t && (t.tagName === 'BUTTON' || t.tagName === 'A')) return;
      if (st.valide) { e.preventDefault(); continuer(P); } else if (et.cases) { e.preventDefault(); validerCases(P); }
      return;
    }
    if (k === 'i' || k === 'I') return montrerIndice(P);
    if ((et.options || et.cases) && !st.valide && k.length === 1) {
      let j = '123456'.indexOf(k);
      if (j < 0) j = 'abcdef'.indexOf(k.toLowerCase());
      const b = j >= 0 ? document.querySelectorAll(et.cases ? '#carte-etape .case' : '#carte-etape .idee')[j] : null;
      if (b && b.getAttribute('aria-disabled') !== 'true') { e.preventDefault(); b.click(); }
    }
  });

  function router() {
    const niv = trouver(location.hash.slice(1));
    if (niv) afficherNiveau(niv); else afficherParcours();
    window.scrollTo(0, 0);
    const c = $('corps');
    if (c) c.scrollTop = 0;
    if (!niv) montrerCourant();
  }
  const r = $('texte-rangs');
  if (r) r.textContent = texteRangs();
  const nb = $('nombre-niveaux');
  if (nb) nb.textContent = String(NIVEAUX.length);
  window.addEventListener('hashchange', router);
  router();
})();
