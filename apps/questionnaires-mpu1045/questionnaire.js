/* =============================================================================
   Questionnaires MPU1045 (UQTR) — le moteur.
   Adresse : index.html?chapitre=N. Les questions sont décrites dans chapitre-N.js
   (format expliqué au début de chapitre-0.js) ; formules rendues par KaTeX.

   Une question à la fois. Huit sortes (objet SORTES) : association, table, trous,
   choix, venn, vf, ordre et preuve. Pour chaque sorte :
     depart(q)           la réponse vide ;
     corps(q, s)         le HTML de la question, selon l'état s = { rep, marques, ... } ;
     agir(q, s, cle, el) un clic sur un élément data-agir="cle" ;
     corriger(q, s)      { juste, marques: { cle: 'ok' | 'faux' | 'vide' }, messages: [...] } ;
     solution(q)         la bonne réponse.
   La sorte « preuve » se corrige étape par étape, sans bouton « Vérifier ».
   Les réponses restent dans le navigateur (localStorage) : rien n'est envoyé.
   ============================================================================= */
(function () {
  'use strict';

  const ESSAIS_AVANT_SOLUTION = 2;
  const $ = (sel, dans) => (dans || document).querySelector(sel);

  const chapitres = {};
  window.Questionnaires = { enregistrer(c) { chapitres[c.id] = c; } };

  /* ------------------------------------------------------------ textes et formules */
  const MACROS = {
    '\\bR': '\\mathbb{R}', '\\bN': '\\mathbb{N}', '\\bZ': '\\mathbb{Z}', '\\bQ': '\\mathbb{Q}',
    '\\cP': '\\mathcal{P}', '\\eps': '\\varepsilon',
  };
  const memo = new Map();

  function formule(tex, affichage) {
    const cle = (affichage ? 'D' : 'I') + tex;
    if (!memo.has(cle)) {
      memo.set(cle, katex.renderToString(tex, {
        displayMode: !!affichage, throwOnError: false, strict: 'ignore',
        macros: Object.assign({}, MACROS), output: 'htmlAndMathml',
      }));
    }
    return memo.get(cle);
  }

  // Typographie française hors des formules et des balises : apostrophes et espaces insécables.
  function typo(t) {
    return t.replace(/<[^>]*>|[^<]+/g, (m) => m[0] === '<' ? m
      : m.replace(/'/g, '’').replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'));
  }

  // Texte HTML contenant des formules $...$ (en ligne) ou $$...$$ (centrées).
  // Une formule courte et la ponctuation qui la suit restent sur la même ligne.
  function T(str) {
    const s = String(str == null ? '' : str);
    const re = /\$\$([\s\S]+?)\$\$|(\()?\$([^$]+?)\$([.,;)]+| [:;?!»])?/g;
    let sortie = '', dernier = 0, m;
    while ((m = re.exec(s))) {
      sortie += typo(s.slice(dernier, m.index));
      if (m[1] !== undefined) sortie += formule(m[1], true);
      else {
        const avant = m[2] || '', apres = m[4] ? typo(m[4]) : '';
        // seule une longue formule peut changer de ligne ; sa ponctuation entre alors dans la formule
        if (m[3].length > 40 && !avant && /^[.,;]?$/.test(apres)) sortie += formule(m[3] + apres, false);
        else sortie += '<span class="colle">' + avant + formule(m[3], false) + apres + '</span>';
      }
      dernier = re.lastIndex;
    }
    return sortie + typo(s.slice(dernier));
  }

  // Version parlée d'un texte, pour les lecteurs d'écran.
  const PAROLES = { neg: 'non', Rightarrow: 'implique', Leftrightarrow: 'si et seulement si', wedge: 'et', vee: 'ou', in: 'appartient à',
    subseteq: 'est inclus dans', varnothing: 'ensemble vide', cP: 'ensemble puissance de', cap: 'inter', cup: 'union' };
  const brut = (s) => String(s).replace(/<[^>]+>/g, '').replace(/\\([a-zA-Z]+)/g, (m, c) => ' ' + (PAROLES[c] || '') + ' ')
    .replace(/[$\\]/g, '').replace(/\s+/g, ' ').trim();
  const attr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const pluriel = (n, mot) => n + ' ' + mot + (n > 1 ? 's' : '');
  const lettre = (i) => String.fromCharCode(97 + i);

  // Mélange reproductible (le même ordre pour tout le monde et à chaque visite).
  function melange(n, graine) {
    let x = 2166136261;
    for (const c of String(graine)) x = Math.imul(x ^ c.charCodeAt(0), 16777619) >>> 0;
    const t = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
      const j = Math.floor(x / 4294967296 * (i + 1));
      [t[i], t[j]] = [t[j], t[i]];
    }
    return t;
  }

  /* ------------------------------------------------------------ état */
  let chapitre = null;
  let courante = 0;        // indice de la question affichée ; = nombre de questions : le bilan
  let etats = [];

  // s.fini : question réussie ou solution affichée ; s.vue : la solution a été affichée
  const neuf = (q) => ({ rep: SORTES[q.type].depart(q), marques: {}, messages: [], essais: 0, fini: false, vue: false });

  const cleStockage = () => 'questionnaires-mpu1045:' + chapitre.id;
  function sauver() {
    try { localStorage.setItem(cleStockage(), JSON.stringify({ v: 1, courante, etats })); } catch (e) { /* sans stockage */ }
  }
  function restaurer() {
    etats = chapitre.questions.map(neuf);
    try {
      const d = JSON.parse(localStorage.getItem(cleStockage()) || 'null');
      if (!d || d.v !== 1 || !Array.isArray(d.etats) || d.etats.length !== etats.length) return;
      etats = d.etats.map((e, i) => Object.assign(neuf(chapitre.questions[i]), e));
      courante = Math.min(Math.max(d.courante | 0, 0), etats.length);
    } catch (e) { etats = chapitre.questions.map(neuf); }
  }

  /* ------------------------------------------------------------ les sortes de questions */
  const marque = (s, cle) => s.marques[cle] ? ' ' + (s.marques[cle] === 'vide' ? 'manque' : s.marques[cle]) : '';   // classes ok, faux, manque
  const bloque = (s) => s.fini ? ' aria-disabled="true"' : '';

  const SORTES = {

    /* Associer des concepts à des énoncés numérotés */
    association: {
      nom: 'Association',
      depart: (q) => ({ num: q.concepts.map(() => 0), actif: 0 }),
      corps(q, s) {
        const usage = {};
        s.rep.num.forEach((n, i) => { if (n) (usage[n] = usage[n] || []).push(lettre(i)); });
        const enonces = q.enonces.map((e, i) => '<li><button type="button" class="enonce-num" data-agir="e' + (i + 1) + '"' + bloque(s) + '>'
          + '<span class="num">' + (i + 1) + '</span><span class="texte">' + T(e) + '</span>'
          + '<span class="usage">' + (usage[i + 1] || []).map((l) => '<i>(' + l + ')</i>').join('') + '</span></button></li>').join('');
        const concepts = q.concepts.map((c, i) => {
          const options = ['<option value="0">–</option>'].concat(q.enonces.map((_, j) =>
            '<option value="' + (j + 1) + '"' + (s.rep.num[i] === j + 1 ? ' selected' : '') + '>' + (j + 1) + '</option>')).join('');
          return '<li class="concept' + (!s.fini && s.rep.actif === i ? ' actif' : '') + marque(s, 'c' + i) + '" data-agir="c' + i + '">'
            + '<span class="lettre">(' + lettre(i) + ')</span><span class="texte">' + T(c.t) + '</span>'
            + '<select data-changer="c' + i + '" aria-label="Numéro pour (' + lettre(i) + ') ' + attr(brut(c.t)) + '"' + (s.fini ? ' disabled' : '') + '>' + options + '</select></li>';
        }).join('');
        return '<div class="deux-colonnes association"><div><h3>Énoncés</h3><ol class="enonces">' + enonces + '</ol></div>'
          + '<div><h3>Concepts</h3><ol class="concepts">' + concepts + '</ol>'
          + (s.fini ? '' : '<p class="aide">Touchez un concept, puis l’énoncé qui lui correspond, ou choisissez le numéro dans la case.</p>') + '</div></div>';
      },
      agir(q, s, cle) {
        const n = +cle.slice(1);
        if (cle[0] === 'c') { s.rep.actif = n; return; }
        const i = s.rep.actif;
        s.rep.num[i] = n;
        oublierMarque(s, 'c' + i);
        // on passe au prochain concept sans numéro
        const suite = s.rep.num.map((_, j) => (i + 1 + j) % s.rep.num.length).find((j) => !s.rep.num[j]);
        if (suite !== undefined) s.rep.actif = suite;
      },
      changer(q, s, cle, el) {
        const i = +cle.slice(1);
        s.rep.num[i] = +el.value;
        s.rep.actif = i;
        oublierMarque(s, cle);
      },
      corriger(q, s) {
        return bilanPar(q.concepts.map((c, i) => {
          const n = s.rep.num[i], cle = 'c' + i, nom = '(' + lettre(i) + ')';
          if (!n) return { cle, verdict: 'vide' };
          if (n === c.ok) return { cle, verdict: 'ok' };
          return { cle, verdict: 'faux', nom, texte: (c.fbPar && c.fbPar[n]) || c.fb };
        }));
      },
      solution: (q) => ({ num: q.concepts.map((c) => c.ok), actif: 0 }),
    },

    /* Table à compléter par V ou F */
    table: {
      nom: 'Table de vérité',
      depart: (q) => q.lignes.map((l) => l.map((v, c) => c < q.donnees ? v : '')),
      corps(q, s) {
        const tete = q.entete.map((h, c) => '<th scope="col"' + (c === q.donnees ? ' class="debut"' : '') + '>' + T(h) + '</th>').join('');
        const corps = s.rep.map((l, i) => '<tr>' + l.map((v, c) => c < q.donnees ? '<td class="donnee">' + v + '</td>'
          : '<td' + (c === q.donnees ? ' class="debut"' : '') + '><button type="button" class="case-vf' + (v ? '' : ' vide') + marque(s, i + '-' + c) + '" data-agir="' + i + '-' + c + '"' + bloque(s)
            + ' aria-label="Ligne ' + (i + 1) + ', colonne ' + attr(brut(q.entete[c])) + ' : ' + (v === 'V' ? 'vrai' : v === 'F' ? 'faux' : 'vide') + '">' + (v || '?') + '</button></td>').join('') + '</tr>').join('');
        return '<div class="table-cadre"><table class="table-verite"><thead><tr>' + tete + '</tr></thead><tbody>' + corps + '</tbody></table></div>'
          + (s.fini ? '' : '<p class="aide centre">Un premier toucher inscrit V, un deuxième inscrit F. Au clavier : <kbd>V</kbd> et <kbd>F</kbd>.</p>');
      },
      agir(q, s, cle) {
        const [i, c] = cle.split('-').map(Number);
        s.rep[i][c] = s.rep[i][c] === 'V' ? 'F' : 'V';
        oublierMarque(s, cle);
      },
      touche(q, s, cle, touche) {
        const [i, c] = cle.split('-').map(Number), t = touche.toUpperCase();
        if (t !== 'V' && t !== 'F') return false;
        s.rep[i][c] = t;
        oublierMarque(s, cle);
        return true;
      },
      corriger(q, s) {
        const r = [];
        q.lignes.forEach((l, i) => l.forEach((v, c) => {
          if (c < q.donnees) return;
          const cle = i + '-' + c, d = s.rep[i][c];
          r.push(!d ? { cle, verdict: 'vide' } : d === v ? { cle, verdict: 'ok' }
            : { cle, verdict: 'faux', nom: q.entete[c] + ', ligne ' + (i + 1), texte: q.fb(i, c) });
        }));
        return bilanPar(r);
      },
      solution: (q) => q.lignes.map((l) => l.slice()),
    },

    /* Texte à trous : les options du blanc actif sont à droite (dessous, sur un écran étroit) */
    trous: {
      nom: 'Texte à trous',
      blancs: (q) => q.texte.flat().filter((x) => typeof x === 'object'),
      depart: (q) => ({ choix: {}, actif: SORTES.trous.blancs(q)[0].b }),
      corps(q, s) {
        const blancs = this.blancs(q), dessous = q.dessous || colonneUnique.matches;
        let numero = 0;
        const actif = !s.fini && blancs.find((b) => b.b === s.rep.actif);
        const panneau = actif ? this.panneau(q, s, actif, blancs.indexOf(actif) + 1) : '';
        const texte = q.texte.map((p) => {
          let contientActif = false;
          const html = p.map((x) => {
            if (typeof x === 'string') return T(x);
            numero++;
            if (x === actif) contientActif = true;
            const c = s.rep.choix[x.b], m = q.menus[x.menu];
            return '<button type="button" class="blanc' + (c === undefined ? ' vide' : '') + (x === actif ? ' actif' : '') + marque(s, x.b) + '" data-agir="b:' + x.b + '"' + bloque(s) + '>'
              + '<span class="num">' + numero + '</span>' + (c === undefined ? '<span class="nom">' + T(m.nom) + '</span>' : T(m.options[c].t)) + '</button>';
          }).join('');
          return '<p>' + html + '</p>' + (dessous && contientActif ? panneau : '');
        }).join('');
        return '<div class="' + (s.fini || dessous ? '' : 'deux-colonnes ') + 'trous"><div class="redaction">' + texte + '</div>'
          + (s.fini || dessous ? '' : '<div>' + panneau + '</div>') + '</div>';
      },
      panneau(q, s, x, numero) {
        const m = q.menus[x.menu];
        return '<div class="options-blanc" role="group" aria-label="Options du blanc ' + numero + '"><h3>Blanc ' + numero + '</h3>'
          + m.options.map((o, i) => '<button type="button" class="option' + (s.rep.choix[x.b] === i ? ' choisie' : '') + '" data-agir="o:' + i + '" aria-pressed="' + (s.rep.choix[x.b] === i) + '"><span class="texte">' + T(o.t) + '</span></button>').join('') + '</div>';
      },
      agir(q, s, cle) {
        const [genre, v] = cle.split(':');
        if (genre === 'b') { s.rep.actif = v; return; }
        const ids = this.blancs(q).map((b) => b.b), i = ids.indexOf(s.rep.actif);
        s.rep.choix[s.rep.actif] = +v;
        oublierMarque(s, s.rep.actif);
        // on passe au prochain blanc vide ou refusé
        const suite = ids.map((_, j) => ids[(i + 1 + j) % ids.length]).find((b) => s.rep.choix[b] === undefined || s.marques[b] === 'faux');
        if (suite) { s.rep.actif = suite; return 'b:' + suite; }
      },
      corriger(q, s) {
        const r = bilanPar(this.blancs(q).map((x, i) => {
          const c = s.rep.choix[x.b], nom = 'Blanc ' + (i + 1);
          if (c === undefined) return { cle: x.b, verdict: 'vide' };
          if (c === x.ok) return { cle: x.b, verdict: 'ok' };
          const fb = q.menus[x.menu].options[c].fb;
          return { cle: x.b, verdict: 'faux', nom, texte: fb && typeof fb === 'object' ? fb[x.b] : fb };
        }));
        const premier = this.blancs(q).find((x) => r.marques[x.b] !== 'ok');
        if (premier) s.rep.actif = premier.b;
        return r;
      },
      solution(q) {
        const choix = {};
        this.blancs(q).forEach((x) => { choix[x.b] = x.ok; });
        return { choix, actif: null };
      },
    },

    /* Choix de réponse */
    choix: {
      nom: 'Choix de réponse',
      depart: () => ({ choix: null }),
      corps: (q, s) => '<div class="grille-options" role="radiogroup" aria-label="Réponses">' + q.options.map((o, i) =>
        '<button type="button" role="radio" aria-checked="' + (s.rep.choix === i) + '" class="option' + (s.rep.choix === i ? ' choisie' : '') + marque(s, 'o' + i) + '" data-agir="o' + i + '"' + bloque(s) + '>'
        + '<span class="puce">' + lettre(i) + '</span><span class="texte">' + T(o.t) + '</span></button>').join('') + '</div>',
      agir(q, s, cle) { s.rep.choix = +cle.slice(1); s.messages = []; },
      corriger(q, s) {
        const c = s.rep.choix;
        if (c === null) return { juste: false, vides: 1, marques: {}, messages: [] };
        const o = q.options[c], cle = 'o' + c;
        // une réponse refusée le reste d'un essai à l'autre
        const marques = Object.assign({}, s.marques, { [cle]: o.ok ? 'ok' : 'faux' });
        return { juste: !!o.ok, vides: 0, marques, messages: o.ok ? [] : [{ cle, verdict: 'faux', nom: 'Réponse ' + lettre(c), texte: o.fb }] };
      },
      solution: (q) => ({ choix: q.options.findIndex((o) => o.ok) }),
    },

    /* Diagrammes de Venn à colorier */
    venn: {
      nom: 'Diagramme de Venn',
      depart: (q) => q.diagrammes.map(() => []),
      corps(q, s) {
        return '<div class="diagrammes">' + q.diagrammes.map((d, i) => '<figure class="diagramme' + marque(s, 'd' + i) + '"><figcaption>' + T(d.formule) + '</figcaption>'
          + dessinVenn(d, i, s.rep[i], s) + '</figure>').join('') + '</div>';
      },
      agir(q, s, cle) {
        const [i, r] = cle.split(':');
        const liste = s.rep[i], j = liste.indexOf(r);
        if (j < 0) liste.push(r); else liste.splice(j, 1);
        oublierMarque(s, 'd' + i);
        delete s.marques[cle];
      },
      corriger(q, s) {
        const marques = {}, messages = [];
        let juste = true, vides = 0;
        q.diagrammes.forEach((d, i) => {
          const rep = s.rep[i], cle = 'd' + i;
          if (!rep.length) { juste = false; vides++; marques[cle] = 'vide'; return; }
          const trop = rep.filter((r) => !d.ok.includes(r)), manque = d.ok.filter((r) => !rep.includes(r));
          marques[cle] = trop.length || manque.length ? 'faux' : 'ok';
          if (marques[cle] === 'ok') return;
          juste = false;
          trop.forEach((r) => { marques[i + ':' + r] = 'faux'; });
          const textes = trop.map((r) => '<b>' + nomRegion(r, d.ensembles) + '</b> : ' + d.fb[r].charAt(0).toLowerCase() + d.fb[r].slice(1));
          if (manque.length) textes.push(manque.length > 1 ? 'Il manque encore ' + manque.length + ' régions.' : 'Il manque encore une région.');
          messages.push({ cle, verdict: 'faux', nom: d.formule, texte: textes.join('<br>') });
        });
        return { juste, vides, marques, messages };
      },
      solution: (q) => q.diagrammes.map((d) => d.ok.slice()),
    },

    /* Vrai ou faux */
    vf: {
      nom: 'Vrai ou faux',
      depart: (q) => q.items.map(() => null),
      corps: (q, s) => '<ol class="liste-vf">' + q.items.map((it, i) => '<li class="' + marque(s, 'i' + i).trim() + '"><span class="texte">' + T(it.t) + '</span>'
        + '<span class="deux-boutons" role="radiogroup" aria-label="' + attr(brut(it.t)) + '">' + [[1, 'Vrai'], [0, 'Faux']].map(([v, nom]) =>
          '<button type="button" role="radio" aria-checked="' + (s.rep[i] === !!v) + '" class="' + (s.rep[i] === !!v ? 'choisi' : '') + '" data-agir="i' + i + ':' + v + '"' + bloque(s) + '>' + nom + '</button>').join('') + '</span></li>').join('') + '</ol>',
      agir(q, s, cle) {
        const [i, v] = cle.slice(1).split(':');
        s.rep[+i] = v === '1';
        oublierMarque(s, 'i' + i);
      },
      corriger: (q, s) => bilanPar(q.items.map((it, i) => s.rep[i] === null ? { cle: 'i' + i, verdict: 'vide' }
        : s.rep[i] === it.ok ? { cle: 'i' + i, verdict: 'ok' } : { cle: 'i' + i, verdict: 'faux', nom: it.t, texte: it.fb })),
      solution: (q) => q.items.map((it) => it.ok),
    },

    /* Lignes à remettre en ordre, avec des intruses */
    ordre: {
      nom: 'Remise en ordre',
      depart: () => [],
      toutes: (q) => Object.assign({}, q.lignes, q.pieges),
      corps(q, s) {
        const lignes = this.toutes(q), reste = q.presente.filter((n) => !s.rep.includes(n));
        const place = s.rep.map((n, i) => '<li><button type="button" class="ligne placee' + marque(s, n) + '" data-agir="' + n + '"' + bloque(s) + (s.fini ? '' : ' title="Retirer cette ligne"') + '>'
          + '<span class="num">' + (i + 1) + '</span><span class="texte">' + T(lignes[n].t) + '</span></button></li>').join('');
        return '<div class="' + (s.fini ? '' : 'deux-colonnes ') + 'ordre">'
          + '<div><h3>Votre démonstration</h3>' + (place ? '<ol class="lignes">' + place + '</ol>' : '<p class="zone-vide">Touchez la première ligne de la démonstration.</p>')
          + (place && !s.fini ? '<p class="aide">Touchez une ligne placée pour la retirer.</p>' : '') + '</div>'
          + (s.fini ? '' : '<div><h3>Lignes proposées</h3><ul class="lignes">' + reste.map((n) => '<li><button type="button" class="ligne" data-agir="' + n + '"><span class="texte">' + T(lignes[n].t) + '</span></button></li>').join('') + '</ul></div>') + '</div>';
      },
      agir(q, s, cle) {
        const i = s.rep.indexOf(cle);
        if (i < 0) s.rep.push(cle); else s.rep.splice(i, 1);
        s.marques = {};
        s.messages = [];
      },
      corriger(q, s) {
        const meme = (o) => o.length === s.rep.length && o.every((n, i) => n === s.rep[i]);
        const marques = {}, messages = [], lignes = this.toutes(q);
        if (!s.rep.length) return { juste: false, vides: 1, marques, messages };
        const autre = (q.aussi || []).find((a) => meme(a.ordre));
        if (meme(q.ordre) || autre) {
          s.rep.forEach((n) => { marques[n] = 'ok'; });
          return { juste: true, vides: 0, marques, messages, remarque: autre && autre.fb };
        }
        const bonnes = s.rep.filter((n) => q.lignes[n]);
        s.rep.filter((n) => !q.lignes[n]).forEach((n) => {
          marques[n] = 'faux';
          messages.push({ cle: n, verdict: 'faux', nom: 'Ligne ' + (s.rep.indexOf(n) + 1) + ', intruse', texte: lignes[n].fb });
        });
        const ecart = bonnes.findIndex((n, i) => n !== q.ordre[i]);
        bonnes.slice(0, ecart < 0 ? bonnes.length : ecart).forEach((n) => { marques[n] = 'ok'; });
        if (ecart >= 0) {
          const n = bonnes[ecart];
          marques[n] = 'faux';
          messages.push({ cle: n, verdict: 'faux', nom: 'Ligne ' + (s.rep.indexOf(n) + 1) + ', mal placée', texte: lignes[n].fb });
        }
        const manque = q.ordre.length - bonnes.length;
        if (manque) messages.push({ cle: '', verdict: 'vide', nom: 'À compléter', texte: manque > 1 ? 'Il manque ' + manque + ' lignes.' : 'Il manque une ligne.' });
        return { juste: false, vides: 0, marques, messages };
      },
      solution: (q) => q.ordre.slice(),
    },

    /* Démonstration guidée : hypothèses, but, puis une étape à la fois */
    preuve: {
      nom: 'Preuve par étapes',
      guidee: true,
      // rep.pos : 0 hypothèses, 1 but, 2... étapes ; refus : options refusées de l'étape en cours
      depart: () => ({ pos: 0, coches: [], refus: [], erreurs: 0, retour: null }),
      etape(q, pos) {
        const c = q.cadre;
        if (pos === 0) return { titre: 'Les hypothèses', q: 'Quelles sont les hypothèses de l\'énoncé ? Cochez-les toutes.', cases: true,
          options: c.hyp.map((t) => ({ t, ok: true })).concat(c.pieges) };
        if (pos === 1) return { titre: 'Le but', q: 'Que faut-il démontrer ?', options: [{ t: c.but, ok: true }].concat(c.autres) };
        return Object.assign({ titre: 'Étape ' + (pos - 1) + ' sur ' + q.etapes.length }, q.etapes[pos - 2]);
      },
      // Hypothèses et but : mélangés ici ; étapes : dans l'ordre du fichier.
      rang(q, pos, e) { return pos < 2 ? melange(e.options.length, q.titre + pos) : e.options.map((_, i) => i); },
      corps(q, s) {
        const r = s.rep, total = q.etapes.length + 2, c = q.cadre;
        const bloc = (nom, classe, i, html) => '<div class="bloc ' + classe + (r.pos > i ? '' : r.pos === i ? ' ici' : ' attente') + '"><span class="etiquette">' + nom + '</span><div>'
          + (r.pos > i ? html : r.pos === i ? 'à identifier' : '…') + '</div></div>';
        const gauche = '<div class="cadre-preuve">'
          + bloc('Hypothèses', 'hyp', 0, '<ul>' + c.hyp.map((h) => '<li>' + T(h) + '</li>').join('') + '</ul>')
          + bloc('À démontrer', 'but', 1, T(c.but + '.')) + '</div>'
          + '<h3>Démonstration</h3><ol class="etapes">' + q.etapes.map((e, i) => r.pos > i + 2 ? '<li>' + T(e.ecrit) + '</li>'
            : '<li class="fantome' + (r.pos === i + 2 ? ' ici' : '') + '">Étape ' + (i + 1) + (r.pos === i + 2 ? ' : en cours' : '') + '</li>').join('') + '</ol>';
        if (r.pos >= total) return '<div class="preuve">' + gauche + '</div>';
        const e = this.etape(q, r.pos), rang = this.rang(q, r.pos, e);
        const options = rang.map((i, j) => {
          const o = e.options[i], refuse = r.refus.includes(i), coche = r.coches.includes(i);
          return '<button type="button" class="option' + (refuse ? ' faux' : '') + (coche ? ' choisie' : '') + '" data-agir="p' + i + '"'
            + (e.cases ? ' role="checkbox" aria-checked="' + coche + '"' : '') + (refuse ? ' aria-disabled="true"' : '') + '>'
            + '<span class="puce' + (e.cases ? ' carree' : '') + '">' + (coche ? '✓' : refuse ? '✗' : 'ABCDEF'[j]) + '</span><span class="texte">' + T(o.t)
            + (refuse ? '<span class="pourquoi">' + T(o.fb) + '</span>' : '') + '</span></button>';
        }).join('');
        const droite = '<div class="etape-en-cours"><h3>' + e.titre + '</h3><p class="demande">' + T(e.q) + '</p><div class="options">' + options + '</div>'
          + (r.retour ? '<p class="retour ' + r.retour.verdict + '">' + T(r.retour.texte) + '</p>' : '')
          + '<div class="outils">' + (e.cases ? '<button type="button" class="btn primaire" data-agir="valider">Valider</button>' : '')
          + (r.erreurs >= ESSAIS_AVANT_SOLUTION ? '<button type="button" class="btn" data-agir="montrer">Voir la réponse de l’étape</button>' : '') + '</div></div>';
        return '<div class="deux-colonnes preuve"><div>' + gauche + '</div><div>' + droite + '</div></div>';
      },
      agir(q, s, cle) {
        const r = s.rep, e = this.etape(q, r.pos);
        const erreur = (texte) => { r.erreurs++; s.essais++; r.retour = { verdict: 'faux', texte }; };
        const avancer = () => { r.pos++; r.coches = []; r.refus = []; r.erreurs = 0; r.retour = null; if (r.pos >= q.etapes.length + 2) terminer(s); };
        if (cle === 'montrer') { s.vue = true; avancer(); return 'p0'; }
        if (cle === 'valider') {
          const faux = r.coches.filter((i) => !e.options[i].ok), manque = e.options.filter((o, i) => o.ok && !r.coches.includes(i)).length;
          if (!r.coches.length) { r.retour = { verdict: 'vide', texte: 'Cochez au moins une hypothèse.' }; return; }
          if (!faux.length && !manque) { avancer(); return; }
          faux.forEach((i) => { r.refus.push(i); r.coches.splice(r.coches.indexOf(i), 1); });
          erreur((faux.length ? (faux.length > 1 ? 'Ces énoncés ne sont pas des hypothèses.' : 'Cet énoncé n\'est pas une hypothèse.') : '')
            + (manque ? (faux.length ? ' ' : '') + 'Il manque ' + (manque > 1 ? manque + ' hypothèses.' : 'une hypothèse.') : ''));
          return;
        }
        const i = +cle.slice(1);
        if (r.refus.includes(i)) return;
        if (e.cases) {
          const j = r.coches.indexOf(i);
          if (j < 0) r.coches.push(i); else r.coches.splice(j, 1);
          r.retour = null;
        } else if (e.options[i].ok) avancer();
        else { r.refus.push(i); erreur('Essayez une autre option.'); }
      },
      solution: (q) => ({ pos: q.etapes.length + 2, coches: [], refus: [], erreurs: 0, retour: null }),
    },
  };

  // Rassemble les verdicts d'une question faite de plusieurs réponses.
  function bilanPar(liste) {
    const marques = {};
    liste.forEach((x) => { marques[x.cle] = x.verdict; });
    const messages = [];
    // un même conseil n'est écrit qu'une fois, pour toutes les réponses qu'il concerne
    liste.filter((x) => x.verdict === 'faux').forEach((x) => {
      const pareil = messages.find((m) => m.texte === x.texte);
      if (pareil) { pareil.cles.push(x.cle); pareil.nom = regrouper(pareil.nom, x.nom); }
      else messages.push({ cle: x.cle, cles: [x.cle], verdict: 'faux', nom: x.nom, texte: x.texte });
    });
    return { juste: liste.every((x) => x.verdict === 'ok'), vides: liste.filter((x) => x.verdict === 'vide').length, marques, messages };
  }
  // « ¬Q, ligne 1 » et « ¬Q, ligne 3 » : « ¬Q, lignes 1 et 3 »
  function regrouper(a, b) {
    const m = a.match(/^(.*), lignes? (.*)$/), n = b.match(/, ligne (\d+)$/);
    return m && n ? m[1] + ', lignes ' + m[2].replace(' et ', ', ') + ' et ' + n[1] : a + ' et ' + b;
  }

  // Une réponse modifiée après « Vérifier » perd sa couleur et son message.
  function oublierMarque(s, cle) {
    delete s.marques[cle];
    s.messages = s.messages.filter((m) => !(m.cles || [m.cle]).includes(cle));
  }

  /* ------------------------------------------------------------ diagrammes de Venn */
  const CERCLES = {
    2: { h: 178, r: 56, A: [102, 89], B: [158, 89], noms: { A: [44, 40], B: [216, 40] } },
    3: { h: 226, r: 54, A: [101, 84], B: [159, 84], C: [130, 134], noms: { A: [42, 42], B: [218, 42], C: [190, 186] } },
  };
  const REGIONS = { 2: ['U', 'A', 'B', 'AB'], 3: ['U', 'A', 'B', 'C', 'AB', 'AC', 'BC', 'ABC'] };

  function nomRegion(r, n) {
    if (r === 'U') return 'Extérieur';
    const dans = r.split(''), hors = ['A', 'B', 'C'].slice(0, n).filter((x) => !dans.includes(x));
    return 'Région dans ' + enListe(dans, 'et') + (hors.length ? ', hors de ' + enListe(hors, 'et') : '');
  }
  const enListe = (t, mot) => t.length < 2 ? t.join('') : t.slice(0, -1).join(', ') + ' ' + mot + ' ' + t[t.length - 1];

  function dessinVenn(d, i, choisies, s) {
    const g = CERCLES[d.ensembles], noms = ['A', 'B', 'C'].slice(0, d.ensembles), id = 'v' + i;
    const cercle = (x, plus) => '<circle cx="' + g[x][0] + '" cy="' + g[x][1] + '" r="' + g.r + '"' + (plus || '') + '/>';
    const defs = noms.map((x) => '<clipPath id="' + id + 'dans' + x + '">' + cercle(x) + '</clipPath>'
      + '<mask id="' + id + 'hors' + x + '" maskUnits="userSpaceOnUse" x="0" y="0" width="260" height="' + g.h + '"><rect width="260" height="' + g.h + '" fill="#fff"/>' + cercle(x, ' fill="#000"') + '</mask>').join('');
    const regions = REGIONS[d.ensembles].map((r) => {
      let dessin = '<rect x="6" y="6" width="248" height="' + (g.h - 12) + '"/>';
      noms.forEach((x) => {
        dessin = '<g ' + (r !== 'U' && r.includes(x) ? 'clip-path="url(#' + id + 'dans' + x + ')"' : 'mask="url(#' + id + 'hors' + x + ')"') + '>' + dessin + '</g>';
      });
      const oui = choisies.includes(r);
      return '<g class="region' + (oui ? ' choisie' : '') + marque(s, i + ':' + r) + '" data-region="' + r + '" data-agir="' + i + ':' + r + '" role="checkbox" aria-checked="' + oui + '"' + bloque(s)
        + ' tabindex="' + (s.fini ? -1 : 0) + '" aria-label="' + nomRegion(r, d.ensembles) + '">' + dessin + '</g>';
    }).join('');
    return '<svg class="venn' + (s.fini ? ' fini' : '') + '" viewBox="0 0 260 ' + g.h + '" data-venn="' + i + '" data-ensembles="' + d.ensembles + '" role="group" aria-label="Diagramme de Venn">'
      + '<defs>' + defs + '</defs>' + regions
      + '<rect class="univers" x="6" y="6" width="248" height="' + (g.h - 12) + '"/>'
      + noms.map((x) => '<g class="cercle">' + cercle(x) + '</g><text x="' + g.noms[x][0] + '" y="' + g.noms[x][1] + '">' + x + '</text>').join('')
      + '<text x="19" y="24">U</text></svg>';
  }

  // La région sous le pointeur, calculée avec les cercles (un masque n'arrête pas les clics).
  function regionSous(svg, ev) {
    const m = svg.getScreenCTM();
    if (!m) return null;
    const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse()), g = CERCLES[svg.dataset.ensembles];
    if (p.x < 6 || p.x > 254 || p.y < 6 || p.y > g.h - 6) return null;
    return ['A', 'B', 'C'].filter((x) => g[x] && Math.hypot(p.x - g[x][0], p.y - g[x][1]) <= g.r).join('') || 'U';
  }

  /* ------------------------------------------------------------ affichage */
  const colonneUnique = window.matchMedia('(max-width: 760px)');

  function statut(i) {
    const s = etats[i];
    if (s.fini) return s.vue ? 'vue' : 'reussie';
    return s.essais || JSON.stringify(s.rep) !== JSON.stringify(SORTES[chapitre.questions[i].type].depart(chapitre.questions[i])) ? 'commencee' : 'afaire';
  }
  const NOMS_STATUT = { reussie: 'réussie', vue: 'avec la solution', commencee: 'commencée', afaire: 'à faire' };

  function afficherParcours() {
    const n = chapitre.questions.length;
    $('#parcours').innerHTML = '<ol>' + chapitre.questions.map((q, i) => '<li><button type="button" class="pastille ' + statut(i) + '" data-aller="' + i + '"' + (i === courante ? ' aria-current="step"' : '')
      + ' title="' + attr(brut(q.titre)) + '" aria-label="Question ' + (i + 1) + ', ' + NOMS_STATUT[statut(i)] + '">' + (i + 1) + '</button></li>').join('')
      + '</ol><button type="button" class="vers-bilan" data-aller="' + n + '"' + (courante === n ? ' aria-current="step"' : '') + '>Bilan</button>';
  }

  function afficher() {
    afficherParcours();
    const zone = $('#question');
    if (courante >= chapitre.questions.length) { zone.innerHTML = pageBilan(); return; }
    const q = chapitre.questions[courante], s = etats[courante], sorte = SORTES[q.type];
    const enonce = q.enonce ? '<div class="enonce">' + (q.enonce.titre ? '<b class="nom">' + T(q.enonce.titre) + '</b> ' : '') + T(q.enonce.texte || q.enonce)
      + (q.rappel ? '<p class="rappel">' + T(q.rappel) + '</p>' : '') + '</div>' : '';
    zone.innerHTML = '<header><p class="surtitre">Question ' + (courante + 1) + ' sur ' + chapitre.questions.length + ' · Section ' + q.section + '</p>'
      + '<h2 tabindex="-1">' + T(q.titre) + '</h2><p class="consigne">' + T(q.consigne) + '</p></header>'
      + enonce + '<div class="corps">' + sorte.corps(q, s) + '</div>' + retroaction(q, s) + barre(q, s, sorte);
  }

  function retroaction(q, s) {
    if (s.fini) {
      const guidee = SORTES[q.type].guidee;
      const titre = s.vue ? (guidee ? 'La démonstration est complète.' : 'Voici la solution.') : !s.essais || (s.essais === 1 && !guidee) ? 'Bravo, du premier coup !' : 'Bravo !';
      return '<div class="retro ' + (s.vue ? 'info' : 'succes') + '"><p><b>' + typo(titre) + '</b> ' + T(q.bilan) + '</p>' + (s.remarque ? '<p>' + T(s.remarque) + '</p>' : '') + '</div>';
    }
    if (!s.messages.length && !s.vides) return '';
    const n = s.messages.filter((m) => m.verdict === 'faux').length;
    return '<div class="retro ' + (n ? 'erreurs' : 'manque') + '">'
      + (s.vides ? '<p>' + (q.type === 'choix' ? 'Choisissez une réponse.' : q.type === 'ordre' ? 'Placez au moins une ligne.' : 'Les cases en jaune restent à compléter.') + '</p>' : '')
      + (s.messages.length ? '<ul>' + s.messages.map((m) => '<li class="' + m.verdict + '"><b>' + T(m.nom + (/\)$/.test(m.nom) ? '' : '.')) + '</b> ' + T(m.texte) + '</li>').join('') + '</ul>' : '') + '</div>';
  }

  function barre(q, s, sorte) {
    const derniere = courante === chapitre.questions.length - 1;
    const touche = statut(courante) !== 'afaire';
    return '<div class="barre">'
      + (sorte.guidee || s.fini ? '' : '<button type="button" class="btn primaire" data-faire="verifier">Vérifier</button>')
      + (!sorte.guidee && !s.fini && s.essais >= ESSAIS_AVANT_SOLUTION ? '<button type="button" class="btn" data-faire="solution">Voir la solution</button>' : '')
      + (touche ? '<button type="button" class="btn discret" data-faire="recommencer">Recommencer la question</button>' : '')
      + '<span class="navigation">'
      + (courante ? '<button type="button" class="btn" data-aller="' + (courante - 1) + '">← Précédente</button>' : '')
      + '<button type="button" class="btn' + (s.fini ? ' primaire' : '') + '" data-aller="' + (courante + 1) + '">' + (derniere ? 'Voir le bilan' : 'Suivante') + ' →</button></span></div>';
  }

  function pageBilan() {
    const n = chapitre.questions.length;
    const reussies = etats.filter((s) => s.fini && !s.vue).length, faites = etats.filter((s) => s.fini).length;
    const lignes = chapitre.questions.map((q, i) => {
      const s = etats[i], st = statut(i);
      const aRelire = st === 'vue' || (st === 'reussie' && s.essais > (SORTES[q.type].guidee ? 0 : 1)) || (st === 'commencee' && s.essais);
      const erreurs = SORTES[q.type].guidee ? s.essais : s.essais - 1;
      const resultat = st === 'vue' ? NOMS_STATUT.vue : st === 'reussie' ? (erreurs > 0 ? 'réussie, ' + (SORTES[q.type].guidee ? pluriel(erreurs, 'erreur') + ' en chemin' : s.essais + ' essais') : 'réussie du premier coup') : NOMS_STATUT[st];
      return '<li><button type="button" class="pastille ' + st + '" data-aller="' + i + '" aria-label="Aller à la question ' + (i + 1) + '">' + (i + 1) + '</button>'
        + '<div><b>' + T(q.titre) + '</b> <span class="resultat ' + st + '">' + resultat + '</span>'
        + (aRelire ? '<p>À relire, section ' + q.section + ' : ' + T(q.relire.charAt(0).toLowerCase() + q.relire.slice(1)) + '.</p>' : '') + '</div></li>';
    }).join('');
    const phrase = !faites ? 'Aucune question n\'est encore terminée.'
      : reussies === n ? 'Toutes les questions sont réussies. ' + (chapitre.fin || '')
      : pluriel(reussies, 'question') + ' réussie' + (reussies > 1 ? 's' : '') + ' sur ' + n + '.';
    const suite = etats.findIndex((s) => !s.fini);
    return '<header><h2 tabindex="-1">Bilan</h2><p class="consigne">' + typo(phrase) + '</p></header><ol class="bilan">' + lignes + '</ol>'
      + '<div class="barre">' + (suite >= 0 ? '<button type="button" class="btn primaire" data-aller="' + suite + '">' + (faites ? 'Continuer' : 'Commencer') + ' à la question ' + (suite + 1) + '</button>' : '')
      + (etats.some((_, i) => statut(i) !== 'afaire') ? '<button type="button" class="btn discret" data-faire="tout-recommencer">Recommencer le questionnaire</button>' : '') + '</div>';
  }

  /* ------------------------------------------------------------ actions */
  function terminer(s) {
    s.fini = true;
    s.marques = {};
    s.messages = [];
    s.vides = 0;
  }

  function annoncer(texte) { $('#annonce').textContent = ''; setTimeout(() => { $('#annonce').textContent = texte; }, 60); }

  function verifier() {
    const q = chapitre.questions[courante], s = etats[courante];
    const r = SORTES[q.type].corriger(q, s);
    const vide = r.vides && !r.messages.length && !Object.values(r.marques).includes('ok');
    if (!vide) s.essais++;               // « Vérifier » sans aucune réponse ne compte pas comme un essai
    s.marques = r.marques;
    s.messages = r.messages;
    s.vides = r.vides;
    s.remarque = r.remarque;
    if (r.juste) { s.fini = true; s.vides = 0; }
    maj();
    annoncer(r.juste ? 'Bonne réponse.' : r.messages.length ? pluriel(r.messages.length, 'remarque') + ' sous la question.' : 'Réponse à compléter.');
  }

  function maj(focus) {
    // on garde le focus (clavier) sur le même élément après le nouveau dessin
    const a = document.activeElement, d = a && a.dataset ? a.dataset : {};
    const cible = focus ? '[data-agir="' + focus + '"]' : d.agir ? '[data-agir="' + d.agir + '"]' : d.changer ? '[data-changer="' + d.changer + '"]' : d.faire ? '[data-faire="' + d.faire + '"]' : null;
    afficher();
    sauver();
    const el = cible && ($(cible, $('#question')) || $('#question h2'));
    if (el) el.focus({ preventScroll: true });
  }

  function aller(i) {
    courante = Math.min(Math.max(i, 0), chapitre.questions.length);
    afficher();
    sauver();
    const haut = $('#parcours').getBoundingClientRect().top;
    $('#question h2').focus({ preventScroll: true });
    // en page seule ou dans le site, on remonte si le début de la question est hors de l'écran
    if (haut < 0 || document.documentElement.classList.contains('integre')) $('#parcours').scrollIntoView({ block: 'nearest' });
  }

  function agir(cle, el) {
    const q = chapitre.questions[courante], s = etats[courante];
    if (s.fini) return;
    const focus = SORTES[q.type].agir(q, s, cle, el);
    s.vides = Object.values(s.marques).filter((v) => v === 'vide').length;
    maj(typeof focus === 'string' ? focus : undefined);
  }

  function brancher() {
    document.addEventListener('click', (ev) => {
      const el = ev.target.closest('[data-aller], [data-faire], [data-agir], svg.venn, select');
      if (!el || el.tagName === 'SELECT') return;
      const svg = ev.target.closest('svg.venn');
      if (svg) {
        const r = regionSous(svg, ev);
        if (r) agir(svg.dataset.venn + ':' + r);
        return;
      }
      if (el.dataset.aller !== undefined) { aller(+el.dataset.aller); return; }
      if (el.dataset.agir) { agir(el.dataset.agir, el); return; }
      const q = chapitre.questions[courante];
      if (el.dataset.faire === 'verifier') verifier();
      if (el.dataset.faire === 'solution') {
        const s = etats[courante];
        s.rep = SORTES[q.type].solution(q);
        s.vue = true;
        terminer(s);
        maj();
      }
      if (el.dataset.faire === 'recommencer') { etats[courante] = neuf(q); maj(); }
      if (el.dataset.faire === 'tout-recommencer' && confirm('Effacer toutes les réponses et recommencer le questionnaire ?')) {
        etats = chapitre.questions.map(neuf);
        aller(0);
      }
    });
    document.addEventListener('change', (ev) => {
      const cle = ev.target.dataset && ev.target.dataset.changer;
      if (!cle) return;
      const q = chapitre.questions[courante], s = etats[courante];
      SORTES[q.type].changer(q, s, cle, ev.target);
      maj();
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      const el = ev.target.closest && ev.target.closest('[data-agir]');
      if (!el || courante >= chapitre.questions.length) return;
      if ((ev.key === 'Enter' || ev.key === ' ') && el.classList.contains('region')) { ev.preventDefault(); agir(el.dataset.agir, el); return; }
      const q = chapitre.questions[courante], s = etats[courante], sorte = SORTES[q.type];
      if (sorte.touche && !s.fini && sorte.touche(q, s, el.dataset.agir, ev.key)) { ev.preventDefault(); maj(); }
    });
    // région du diagramme sous le pointeur
    document.addEventListener('pointermove', (ev) => {
      const svg = ev.target.closest && ev.target.closest('svg.venn:not(.fini)');
      document.querySelectorAll('.region.survol').forEach((g) => g.classList.remove('survol'));
      if (!svg || ev.pointerType === 'touch') return;
      const r = regionSous(svg, ev), g = r && svg.querySelector('[data-region="' + r + '"]');
      if (g) g.classList.add('survol');
    });
    const redessiner = () => { if (courante < chapitre.questions.length && chapitre.questions[courante].type === 'trous') afficher(); };
    if (colonneUnique.addEventListener) colonneUnique.addEventListener('change', redessiner);
  }

  /* ------------------------------------------------------------ démarrage */
  function demarrer() {
    const voulu = new URLSearchParams(location.search).get('chapitre') || '0';
    const id = /^[0-9]{1,2}$/.test(voulu) ? voulu : '0';
    const s = document.createElement('script');
    s.src = 'chapitre-' + id + '.js';
    s.onload = () => {
      chapitre = chapitres[id];
      document.title = 'Questionnaire du chapitre ' + id + ' — MPU1045';
      $('#titre').innerHTML = typo('Questionnaire – ' + chapitre.titre);
      restaurer();
      brancher();
      afficher();
    };
    s.onerror = () => { $('#question').innerHTML = '<p>Le questionnaire de ce chapitre n’est pas encore en ligne.</p>'; };
    document.head.appendChild(s);
  }

  window.Questionnaires.pourLesTests = { SORTES, chapitres, melange };
  demarrer();
})();
