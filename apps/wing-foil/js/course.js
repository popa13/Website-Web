/*
 * FoilCourse — une épreuve en cours : les riders (joueurs et rivaux), le départ lancé, les passages, les chutes, le classement, et ce qui
 * s'affiche par-dessus l'eau (le bandeau, le repère de la prochaine marque, les noms, le compte à rebours).
 * ------------------------------------------------------------------
 * Les règles sont dans js/defis.js, la navigation des rivaux dans js/pilote.js. Le départ est lancé : pendant trois secondes, le pilote mène
 * tout le monde de front jusqu'à la ligne ; au top, chacun prend ses commandes. Une chute (hors des épreuves de précision et de vitesse) coûte
 * deux secondes : on repart en vol, au même endroit.
 */
(function (root) {
  'use strict';
  var D = root.FoilDefis, P = root.FoilPhysics, Pi = root.FoilPilote, F = root.FoilFormes, DEG = Math.PI / 180, KN = 0.514444, PAS = 1 / 480;
  var LANCEE = 3.4, RELANCE = 2.0, SORTIE = 3.0;           // durées, en secondes : départ lancé, retour en vol après une chute, dernières images après l'arrivée
  var OR = ['rgba(255,255,255,0.25)', '#cf8b52', '#cfd9e0', '#f6c945'], TITRE = '"Anton", Impact, "Arial Narrow", sans-serif';
  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function wrap(a) { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; }
  function fr(x, d) { return x.toFixed(d === undefined ? 1 : d).replace('.', ','); }
  function ordinal(n) { return n === 1 ? '1er' : n + 'e'; }

  // Un rider du plan de course : { nom, id, livree (rang dans F.LIVREES), humain, kit (fiche de matériel), niveau, pilotage, physique, input, dispo,
  // sim, fig, externe }. externe : sa simulation avance ailleurs (le joueur seul, dans js/game.js) ; sim et fig : à fournir ou à créer.
  // o : { def, riders, rendu, modele (la simulation dont on copie l'air et l'eau), son (function), rangs : le classement compte }
  function Course(o) {
    var self = this, def = this.def = o.def, R = this.R = o.rendu, L = 0, prec = [def.depart.x, def.depart.z];
    this.son = o.son || function () { /* muet */ }; this.rangs = !!o.rangs; this.t = -LANCEE; this.compte = 4; this.phase = 'lancee'; this.arrives = 0; this.tFin = 0; this.tClasse = 0;
    this.cumul = [0]; def.passages.forEach(function (p) { var c = D.centre(p); L += D.dist(prec, c); prec = c; self.cumul.push(L); }); this.total = L;
    this.riders = o.riders.map(function (q, k) {
      var r = { nom: q.nom, id: q.id, livree: q.livree || 0, css: F.LIVREES[q.livree || 0].css, humain: !!q.humain, externe: !!q.externe, input: q.input || null, dispo: q.dispo, pilotage: q.pilotage || 'assiste',
                sim: q.sim || new P.FoilSim({ assist: 'assiste', gear: q.kit, model: q.physique || 'standard', seed: 101 + 37 * k }), fig: q.fig || figure(R, q.livree || 0),
                ctl: { lean: 0, roll: 0, sheet: 0, crouch: 0, wingFA: 0, wingUp: 0, flip: false, feet: false, action: false, flag: false }, uL: { lean: 0, roll: 0, sheet: 0.6, crouch: 0, wingFA: 0, wingUp: 0 },
                ep: new D.Epreuve(def), rang: k + 1, fini: false, rate: false, temps: null, valeur: null, chutes: 0, pose: false, net: true, msg: null, avance: 0, metres: 0, niveau: q.niveau || 0, trajet: null };
      if (q.sim && q.kit) r.sim.setGear(q.kit);
      r.pilote = new Pi.Pilote(r.ep, { niveau: r.niveau, couloir: ((k % 5) - 2) * 3.2, graine: 1.7 * k, retard: r.humain ? 0 : 0.25 + 0.5 * (1 - r.niveau) * ((k * 0.37) % 1) });
      if (o.modele && r.sim !== o.modele) { for (var e in o.modele.env) r.sim.env[e] = o.modele.env[e]; r.sim.lieu = o.modele.lieu; r.sim.obstacles = o.modele.obstacles; r.sim.t = o.modele.t; }
      r.fig.wake = []; return r;
    });
    this.placer(); R.setMarks(def.marques, def.dir * DEG);
  }
  // Les figures dessinées, une par livrée, gardées d'une course à l'autre
  var FIG = [];
  function figure(R, n) { if (FIG.R !== R) { FIG = []; FIG.R = R; } return FIG[n] || (FIG[n] = R.figure(F.LIVREES[n])); }

  Course.prototype.placer = function () {
    var d = this.def.depart, g = D.grille(this.def, this.riders.length), v = D.vec(d.cap), cap = d.cap * DEG, cote = wrap(this.def.dir * DEG - cap) < 0 ? 1 : -1;
    this.cap = cap;
    this.riders.forEach(function (r, k) {
      r.sim.setAssist('assiste'); r.sim.fullStart = false;
      r.sim.reset({ x: g[k].x - v[0] * d.v * LANCEE, z: g[k].z - v[1] * d.v * LANCEE, heading: cap, side: cote, mode: 'flying', speed: d.v }); r.sim.drainEvents(); r.net = true; r.fig.wake = [];
      if (r.input) { r.input.resetStates(); r.input.kb.sheetBase = 0.6; }
    });
  };
  Course.prototype.fermer = function () { this.R.setMarks([]); };
  // le départ lancé : tout droit, à la vitesse prévue
  function tenir(r, cap, v) {
    var t = r.sim.tel, u = r.uL, f = t.rideFrac || 0; u.roll = clamp(2.2 * wrap(cap - t.heading), -0.6, 0.6); u.sheet = clamp(0.6 + 0.25 * (v - t.speed), 0.25, 0.85); u.lean = f > 0.7 ? clamp(4 * (f - 0.7), 0, 1) : 0; return u;
  }
  // Ce que la simulation de r reçoit à cette image : le pilote pendant le départ lancé et après l'arrivée, sinon les gestes du joueur (ctl).
  Course.prototype.commandes = function (r, ctl, dt) {
    if (this.t < 0) return tenir(r, this.cap, this.def.depart.v);
    if (!r.humain || r.fini) return r.pilote.commande(r.sim, dt);
    if (this.t < 0.7) { var k = this.t / 0.7; ctl.sheet = Math.max(ctl.sheet, r.uL.sheet * (1 - k)); if (ctl.grip !== null && ctl.grip !== undefined) ctl.grip = Math.max(ctl.grip, 1 - k); }      // on lui passe la wing en douceur
    return ctl;
  };
  Course.prototype.dire = function (r, texte, genre, duree) { if (r.humain) r.msg = { texte: texte, genre: genre || 'info', t: 0, duree: duree || 1.8 }; };
  // un événement de la simulation de r (js/physics.js)
  Course.prototype.evenement = function (r, e) { if (e.type === 'touchdown') r.pose = true; else if (e.type === 'crash') { r.chutes++; if (r.humain && !r.externe) this.son('chute'); } };

  // Après chaque image : fait avancer les riders dont la simulation n'avance pas ailleurs, juge chacun, relance ceux qui sont tombés, classe.
  Course.prototype.apres = function (dt) {
    var self = this, n = Math.max(1, Math.ceil(dt / PAS - 1e-6)), h = dt / n, avant = this.t, c, tous = true, mieux = -1e9;
    this.t += dt; c = Math.ceil(-this.t);
    if (c < this.compte && c >= 0 && c < 4) { this.compte = c; this.son(c > 0 ? 'bip' : 'top'); }
    var top = avant < 0 && this.t >= 0;
    if (top) this.phase = 'course';
    this.riders.forEach(function (r) {
      if (!r.externe) {
        var u, k, ev;
        if (!r.humain) r.pilote.voisins = self.riders.filter(function (q) { return q !== r && q.sim.tel.O; }).map(function (q) { return [q.sim.tel.O[0], q.sim.tel.O[2]]; });
        u = self.commandes(r, r.ctl, dt); for (k = 0; k < n; k++) r.sim.step(h, u);
        ev = r.sim.drainEvents(); for (k = 0; k < ev.length; k++) self.evenement(r, ev[k]);
      }
      if (top) { if (self.def.top) r.ep.top(); r.sim.setAssist(r.humain ? r.pilotage : 'assiste'); }
      self.suivre(r, dt);
      if (r.humain && !r.fini) tous = false;
      if (r.humain) mieux = Math.max(mieux, r.metres);
    });
    this.ecarter(dt);
    // le peloton reste groupé : un rival loin devant le meilleur joueur lève un peu le pied, un rival loin derrière force l'allure
    this.riders.forEach(function (r) { if (r.humain) return; var e = clamp((mieux - r.metres) / 110, -1, 1); r.pilote.elan = e; r.pilote.niveau = clamp(r.niveau + 0.16 * e, -0.4, 1); });
    this.classer();
    if (tous && this.phase === 'course') { this.phase = 'arrivee'; this.tFin = 0; }
    if (this.phase === 'arrivee') { this.tFin += dt; if (this.tFin > SORTIE) this.phase = 'finie'; }
  };
  // Deux riders ne se traversent pas : à moins de deux mètres, chacun est poussé un peu de côté.
  Course.prototype.ecarter = function (dt) {
    var L = this.riders, i, j, a, b, dx, dz, d, k, m = Math.min(1, 7 * dt);
    for (i = 0; i < L.length; i++) for (j = i + 1; j < L.length; j++) {
      a = L[i].sim; b = L[j].sim; if (a.crashed || b.crashed) continue; dx = b.p[0] - a.p[0]; dz = b.p[2] - a.p[2]; d = Math.sqrt(dx * dx + dz * dz); if (d > 2.0 || d < 1e-3) continue;
      k = (2.0 - d) / d * 0.5 * m; a.p[0] -= dx * k; a.p[2] -= dz * k; b.p[0] += dx * k; b.p[2] += dz * k;
    }
  };
  Course.prototype.suivre = function (r, dt) {
    var t = r.sim.tel, O = t.O, ev, i, e, ep = r.ep, d = this.def, nb = d.passages.length;
    if (r.msg) { r.msg.t += dt; if (r.msg.t > r.msg.duree) r.msg = null; }
    if (r.sim.crashed && r.sim.crashT > RELANCE && !(d.chuteFin && !r.fini)) {
      Pi.relancer(r.sim, ep, 6.4); r.sim.drainEvents(); r.net = true;
      if (r.input) { r.input.resetStates(); r.input.kb.sheetBase = 0.6; }
    }
    if (this.t < 0 || r.fini) return;
    ev = ep.pas({ x: O[0], z: O[2], v: t.speed || 0, vol: !!t.flying, chute: !!r.sim.crashed, posture: t.posture, pose: r.pose }, dt); r.pose = false;
    r.avance = ep.avance(O[0], O[2]); i = Math.min(ep.i, nb); r.metres = this.cumul[i] + (i < nb ? (this.cumul[i + 1] - this.cumul[i]) * (r.avance - i) : 0);
    for (i = 0; i < ev.length; i++) {
      e = ev[i];
      if (e.type === 'fini' || e.type === 'rate') { this.arriver(r, e.type === 'fini'); continue; }
      if (!r.humain) continue;
      if (e.type === 'passage') { if (ep.i < nb) { this.son('passage'); if (d.mesure !== 'fautes' || e.manque) this.dire(r, e.nom + (e.manque ? ' manquée' : ''), e.manque ? 'mal' : 'bien', 1.2); } }
      else if (e.type === 'faute') { this.son('faute'); this.dire(r, e.genre === 'touches' ? 'Bouée touchée : une faute' : (e.genre === 'poses' ? 'Planche posée : une faute' : 'Porte manquée : une faute'), 'mal', 1.8); }
      else if (e.type === 'loin') this.dire(r, e.nom + ' passée à ' + e.d + ' m : il faut entrer dans son cercle', 'mal', 3);
      else if (e.type === 'acote') this.dire(r, (e.nom === 'Arrivée' ? 'Ligne d’arrivée passée à côté : coupe-la entre les deux bouées' : e.nom + ' passée à côté : repasse entre les deux bouées'), 'mal', 3);
      else if (e.type === 'envers') this.dire(r, e.nom + ' prise à l’envers', 'mal', 2.2);
    }
  };
  Course.prototype.arriver = function (r, ok) {
    r.fini = true; r.rate = !ok; r.valeur = r.ep.valeur; r.temps = ok ? r.ep.chrono : null; r.raison = r.ep.raison; r.sim.setAssist('assiste'); if (r.input) r.input.flag = false;
    if (ok) this.arrives++; if (r.humain) this.son(ok ? 'arrivee' : 'faute');
  };
  // du premier au dernier : ceux qui ont fini, par temps ; puis les autres, par chemin parcouru ; puis ceux qui ont abandonné ou tout raté
  Course.prototype.classer = function () {
    var chrono = this.def.mesure === 'temps' || this.def.mesure === 'rang', d = this.def;
    this.ordre = this.riders.slice().sort(function (a, b) {
      if (a.rate !== b.rate) return a.rate ? 1 : -1;
      if (!chrono) { if (a.valeur !== null && b.valeur !== null) return d.sens === 'min' ? a.valeur - b.valeur : b.valeur - a.valeur; if ((a.valeur === null) !== (b.valeur === null)) return a.valeur === null ? 1 : -1; return b.metres - a.metres; }
      if (a.fini !== b.fini) return a.fini ? -1 : 1;
      return a.fini ? a.temps - b.temps : b.metres - a.metres;
    });
    this.ordre.forEach(function (r, i) { r.rang = i + 1; });
  };
  Course.prototype.abandonner = function (r) { if (!r.fini) { r.ep.fin(false, null, 'abandon'); this.arriver(r, false); this.classer(); } };
  // Le tableau d'arrivée. Un rival encore en route reçoit le temps qu'il lui faudrait à son allure.
  Course.prototype.tableau = function () {
    var self = this, d = this.def, chrono = d.mesure === 'temps' || d.mesure === 'rang';
    this.classer();
    return this.ordre.map(function (r) {
      var v = r.valeur, est = false;
      if (chrono && !r.fini && !r.rate) { v = Math.max(self.t, 1) * self.total / Math.max(40, r.metres); est = true; }
      else if (!chrono && !r.fini) { v = d.mesure === 'vitesse' ? (r.ep.meilleur || r.ep.moy || null) : (d.mesure === 'fautes' ? r.ep.fautes : null); est = true; }
      return { rang: r.rang, nom: r.nom, id: r.id, livree: r.livree, css: r.css, humain: r.humain, valeur: v, estime: est, rate: r.rate, raison: r.raison, texte: r.rate ? (D.RAISONS[r.raison] || 'Abandon').replace(/\.$/, '') : (chrono ? D.temps(v) : D.ecrire(d, v)) };
    });
  };

  // ------------------------------------------------------------------
  // L'affichage. Tout se dessine sur le canevas des instruments (hud), dans le rectangle V = { x, y, w, h } en pixels ; hud.s : l'échelle.
  // ------------------------------------------------------------------
  function police(hud, taille, col, al) { var g = hud.g; g.font = '400 ' + Math.round(taille * hud.s) + 'px ' + TITRE; g.textAlign = al || 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = col; }
  function ombre(g, t, x, y, s) { g.save(); g.lineJoin = 'round'; g.lineWidth = 5 * s; g.strokeStyle = 'rgba(3,30,48,0.78)'; g.strokeText(t, x, y); g.restore(); g.fillText(t, x, y); }
  function medaille(hud, x, y, r, m) { var g = hud.g; g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = OR[m]; g.fill(); g.lineWidth = Math.max(1, r * 0.16); g.strokeStyle = 'rgba(0,0,0,0.35)'; g.stroke(); g.beginPath(); g.arc(x, y, r * 0.62, 0, 7); g.strokeStyle = 'rgba(255,255,255,0.45)'; g.stroke(); }
  var NOMMED = ['', 'bronze', 'argent', 'or'];
  // les trois cases du bandeau : [gros, petit, couleur], et la ligne du dessous
  Course.prototype.cases = function (r) {
    var d = this.def, ep = r.ep, t = Math.max(0, ep.chrono || 0), p = ep.suivant(), nb = d.passages.length, sim = r.sim, O = sim.tel.O, G, C, R = ['', ''], bas = '', m, i, dist, c, tw, tour = ep.tour();
    function seuil(v) { for (i = 0; i < 3; i++) if (d.sens === 'min' ? v < d.seuils[i] : v >= d.seuils[i]) return 3 - i; return 0; }
    if (d.mesure === 'temps' || d.mesure === 'rang') {
      C = [D.temps(t).replace(/,\d$/, ''), ',' + String(Math.floor(t * 10) % 10)];
      if (this.rangs) G = [ordinal(r.rang), 'sur ' + this.riders.length]; else { m = seuil(t); G = m ? [D.ecrireSeuil(d, 3 - m), 'pour ' + (m === 3 ? 'l’or' : (m === 2 ? 'l’argent' : 'le bronze')), OR[m]] : ['—', 'plus de médaille']; }
      R = tour ? [tour + '/' + d.nTours, 'tour'] : [Math.min(ep.i + 1, nb) + '/' + nb, nb > 1 ? 'marque' : 'arrivée'];
    } else if (d.mesure === 'vitesse' && d.type === 'dix') {
      C = [fr(ep.meilleur || 0), ' nd']; G = [fr(ep.moy || 0), '10 s en cours']; R = [D.temps(Math.max(0, d.duree - t)).replace(/,\d$/, ''), 'restant']; bas = 'Ta meilleure moyenne sur dix secondes';
    } else if (d.mesure === 'vitesse') { C = [fr(ep.etat === 'course' ? ep.moy || 0 : sim.tel.speedKn || 0), ' nd']; m = 3; G = [D.ecrireSeuil(d, 0), 'pour l’or', OR[3]]; R = [ep.i + '/2', 'porte']; bas = ep.etat === 'course' ? 'Moyenne depuis l’entrée' : 'Prends ton élan'; }
    else if (d.mesure === 'fautes') { C = [String(ep.fautes), ep.fautes > 1 ? ' fautes' : ' faute']; m = seuil(ep.fautes); G = m ? [D.ecrireSeuil(d, 3 - m), 'pour ' + NOMMED[m], OR[m]] : ['—', 'plus de médaille']; for (i = 0; i < 3; i++) if (ep.fautes <= d.seuils[i]) { G = [String(d.seuils[i]), 'pour ' + (i === 0 ? 'l’or' : (i === 1 ? 'l’argent' : 'le bronze')), OR[3 - i]]; break; } R = [Math.min(ep.i + 1, nb) + '/' + nb, 'porte']; }
    else if (d.type === 'alignement') { C = [fr(ep.ecartMax), ' m']; G = [ep.etat === 'course' ? fr(Math.abs(ep.ecart)) + ' m' : '—', ep.ecart > 0.4 ? 'à droite' : (ep.ecart < -0.4 ? 'à gauche' : 'sur la ligne')]; R = [D.ecrireSeuil(d, 0) + ' m', 'pour l’or', OR[3]]; bas = 'Ton plus grand écart à la ligne'; }
    else { C = [ep.dCible === null ? '—' : fr(ep.dCible, 0), ' m']; G = [D.ecrireSeuil(d, 0) + ' m', 'pour l’or', OR[3]]; R = [D.ecrireSeuil(d, 2) + ' m', 'le bronze', OR[1]]; bas = 'Distance au centre de la cible'; }
    if (p && O && !r.fini) {
      c = D.centre(p); dist = Math.sqrt((c[0] - O[0]) * (c[0] - O[0]) + (c[1] - O[2]) * (c[1] - O[2])); tw = Math.abs(wrap(Math.atan2(c[0] - O[0], -(c[1] - O[2])) - sim.env.windDir)) / DEG;
      if (!bas && d.mesure !== 'fautes') bas = p.nom + ' à ' + Math.round(dist) + ' m · ' + (dist < 30 ? 'droit devant' : (tw < 48 ? 'au vent : louvoie' : (tw < 72 ? 'au près' : (tw < 108 ? 'au travers' : (tw < 146 ? 'au largue' : 'sous le vent : tire des bords')))));
    }
    if (this.t < 0) bas = d.mesure === 'rang' || this.rangs ? 'Prêt ?' : 'Prends les commandes au top';
    return { G: G, C: C, R: R, bas: bas };
  };
  // le bandeau, en haut au milieu. Rend sa hauteur, en pixels.
  Course.prototype.bandeau = function (hud, r, V, petit) {
    var g = hud.g, s = hud.s, q = this.cases(r), w = (petit ? 292 : 372) * s, h = (petit ? 62 : 74) * s, x = V.x + V.w / 2 - w / 2, y = V.y + (petit ? 8 : 14) * s, k = petit ? 0.82 : 1, yb = y + 34 * k * s;
    hud.panel(x, y, w, h);
    if (q.G) { police(hud, 25 * k, q.G[2] || '#fff'); g.fillText(q.G[0], x + 16 * s, yb); hud.text(q.G[1], x + 16 * s, yb + 14 * k * s, 11 * k, 'rgba(230,242,249,0.86)', 'left', '600'); }
    police(hud, 33 * k, '#fff', 'left'); var a = g.measureText(q.C[0]).width; g.font = '400 ' + Math.round(18 * k * s) + 'px ' + TITRE; var b = g.measureText(q.C[1]).width;
    police(hud, 33 * k, '#fff', 'left'); g.fillText(q.C[0], x + w / 2 - (a + b) / 2, yb + 2 * s); police(hud, 18 * k, '#ffd98a'); g.fillText(q.C[1], x + w / 2 - (a + b) / 2 + a, yb + 2 * s);
    if (q.R[0]) { police(hud, 25 * k, q.R[2] || '#fff', 'right'); g.fillText(q.R[0], x + w - 16 * s, yb); hud.text(q.R[1], x + w - 16 * s, yb + 14 * k * s, 11 * k, 'rgba(230,242,249,0.86)', 'right', '600'); }
    if (q.bas) hud.text(q.bas, x + w / 2, y + h - 8 * s, 12.5 * k, '#ffe7b0', 'center', '600');
    r.cadre = [x, y, x + w, y + h]; return y + h - V.y;
  };
  // la prochaine marque : une étiquette au-dessus d'elle, ou au bord de l'image quand elle n'y est pas
  // (V.mg, V.md : les marges occupées à gauche et à droite par les instruments du joueur seul)
  Course.prototype.repere = function (hud, r, V, cam) {
    var mg = V.mg || 0, md = V.md || 0, ep = r.ep, p = ep.suivant(), c = p ? D.centre(p) : (this.def.cible || null), g = hud.g, s = hud.s, O = r.sim.tel.O; r.boite = null; if (!c || r.fini || !O) return;
    var k = hud.w / (hud.c.clientWidth || hud.w), d = Math.sqrt((c[0] - O[0]) * (c[0] - O[0]) + (c[1] - O[2]) * (c[1] - O[2])), q = this.R.project([c[0], r.sim.eta(c[0], c[1]) + (p && p.genre === 'virage' ? 6.2 : 4.4), c[1]], cam), m = 30 * s;
    var nom = (p ? (p.genre === 'virage' ? p.nom : p.nom) : 'La cible') + '  ' + Math.round(d) + ' m', x = q.x * k, y = q.y * k, dedans = q.w > 0 && x > V.x + mg + m && x < V.x + V.w - md - m && y > V.y + 90 * s && y < V.y + V.h - 40 * s;
    g.font = '800 ' + Math.round(13.5 * s) + 'px system-ui, sans-serif'; var w = g.measureText(nom).width + 20 * s, h = 24 * s;
    if (dedans) {
      x = clamp(x, V.x + mg + w / 2 + 6 * s, V.x + V.w - md - w / 2 - 6 * s); y -= 6 * s; r.boite = [x - w / 2, y - h, x + w / 2, y + 8 * s];
      hud.rr(x - w / 2, y - h, w, h, 7 * s); g.fillStyle = 'rgba(255,193,61,0.95)'; g.fill(); g.beginPath(); g.moveTo(x - 6 * s, y - 0.5 * s); g.lineTo(x + 6 * s, y - 0.5 * s); g.lineTo(x, y + 8 * s); g.closePath(); g.fill();
      hud.text(nom, x, y - 7.5 * s, 13.5, '#2b1a00', 'center', '800');
    } else {
      // Elle n'est pas dans l'image : une pastille sombre au bord, et une flèche vue d'en haut (vers le haut : devant ; vers le bas : derrière).
      // (Jusqu'à la 7.0, la même étiquette orange avec un petit triangle : quand on vire une bouée, elle tombait sur celle-ci et semblait la nommer,
      // alors que la suivante était derrière, comme le montrait la carte.)
      var a = wrap(Math.atan2(c[0] - O[0], -(c[1] - O[2])) - this.R.regard(cam).cap), sg = a < 0 ? -1 : 1; if (q.w > 0 && Math.abs(a) < 0.5) sg = x < V.x + V.w / 2 ? -1 : 1;
      var H = 30 * s, L = w + 24 * s; x = sg < 0 ? V.x + mg + 12 * s : V.x + V.w - md - 12 * s - L; y = V.y + V.h * (V.mg ? 0.295 : 0.40); r.boite = [x, y, x + L, y + H];      // seul à l'écran : au-dessus de l'horizon, pour ne rien cacher sur l'eau
      hud.rr(x, y, L, H, H / 2); g.fillStyle = 'rgba(4,24,40,0.88)'; g.fill(); g.lineWidth = 1.5 * s; g.strokeStyle = 'rgba(255,193,61,0.9)'; g.stroke();
      g.save(); g.translate(sg < 0 ? x + H / 2 : x + L - H / 2, y + H / 2); g.beginPath(); g.arc(0, 0, H / 2 - 3.5 * s, 0, 7); g.fillStyle = 'rgb(255,193,61)'; g.fill();
      g.rotate(a); g.beginPath(); g.moveTo(0, -8.8 * s); g.lineTo(6.4 * s, -1.4 * s); g.lineTo(1.7 * s, -1.4 * s); g.lineTo(1.7 * s, 8 * s); g.lineTo(-1.7 * s, 8 * s); g.lineTo(-1.7 * s, -1.4 * s); g.lineTo(-6.4 * s, -1.4 * s); g.closePath(); g.fillStyle = '#2b1a00'; g.fill(); g.restore();
      hud.text(nom, x + L / 2 + (sg < 0 ? 10 : -10) * s, y + 19.8 * s, 13.5, '#ffd98a', 'center', '800');
    }
  };
  // les noms des autres riders, au-dessus de leur wing ; entiers dans la vue, et sous le bandeau ou l'étiquette de la marque plutôt que derrière
  Course.prototype.noms = function (hud, r, V, cam) {
    var self = this, k = hud.w / (hud.c.clientWidth || hud.w), g = hud.g, s = hud.s, O = r.sim.tel.O;
    this.riders.forEach(function (q) {
      var P0 = q.sim.tel.O, d, e, a; if (q === r || !P0) return; d = Math.sqrt((P0[0] - O[0]) * (P0[0] - O[0]) + (P0[2] - O[2]) * (P0[2] - O[2])); if (d > 220) return;
      e = self.R.project([P0[0], P0[1] + 3.5, P0[2]], cam); if (!(e.w > 0)) return; var x = e.x * k, y = e.y * k, w; if (x < V.x + (V.mg || 0) + 8 * s || x > V.x + V.w - (V.md || 0) - 8 * s || y < V.y + 8 * s || y > V.y + V.h) return;
      a = clamp((220 - d) / 80, 0, 1); g.globalAlpha = 0.35 + 0.65 * a; g.font = '800 ' + Math.round(12.5 * s) + 'px system-ui, sans-serif'; g.textAlign = 'center';
      w = g.measureText(q.nom).width / 2 + 5 * s; x = clamp(x, V.x + (V.mg || 0) + w, V.x + V.w - (V.md || 0) - w); [r.cadre, r.boite].forEach(function (b) { if (b && x + w > b[0] && x - w < b[2] && y > b[1] - 3 * s && y - 11 * s < b[3]) y = b[3] + 13 * s; }); g.lineWidth = 3.4 * s; g.lineJoin = 'round'; g.strokeStyle = 'rgba(3,30,48,0.85)'; g.strokeText(q.nom, x, y); g.fillStyle = q.css; g.fillText(q.nom, x, y); g.globalAlpha = 1;
    });
  };
  // compte à rebours, messages, arrivée, au milieu de l'image
  Course.prototype.annonces = function (hud, r, V, haut) {
    var g = hud.g, s = hud.s, x = V.x + V.w / 2, y = V.y + V.h * 0.42, a, c, m = r.msg;
    if (this.t < 0.9 && this.t > -3) {
      c = Math.ceil(-this.t); a = this.t < 0 ? this.t - Math.floor(this.t) : this.t / 0.9;
      g.globalAlpha = clamp(this.t < 0 ? 1.25 - a : 1 - a, 0, 1); police(hud, this.t < 0 ? 130 * (1.18 - 0.22 * a) : 74, this.t < 0 ? '#fff6dc' : '#ffb640', 'center'); ombre(g, this.t < 0 ? String(c) : 'C’est parti !', x, y + 30 * s, s); g.globalAlpha = 1;
    }
    if (r.fini && this.phase !== 'finie') {
      police(hud, 66, r.rate ? '#ffb9a8' : '#ffb640', 'center'); ombre(g, r.rate ? 'Terminé' : (this.rangs ? (r.rang === 1 ? 'Victoire !' : ordinal(r.rang) + ' à l’arrivée') : 'Arrivée !'), x, y, s);
      hud.text(r.rate ? (D.RAISONS[r.raison] || '') : (this.def.mesure === 'rang' ? D.temps(r.temps) : D.ecrire(this.def, r.valeur)), x, y + 34 * s, 21, '#fff', 'center', '800');
    } else if (r.sim.crashed && !this.def.chuteFin && !r.externe) {      // (le joueur seul : js/hud.js le dit déjà)
      police(hud, 48, '#fff', 'center'); ombre(g, 'À l’eau !', x, y, s); hud.text('Tu repars en vol dans un instant', x, y + 28 * s, 16, '#ffd9d9', 'center', '700'); }
    if (m && !r.fini) {
      a = Math.min(1, m.t * 7) * Math.min(1, (m.duree - m.t) * 3); g.globalAlpha = a; g.font = '800 ' + Math.round(19 * s) + 'px system-ui, sans-serif'; var w = Math.min(V.w - 20 * s, g.measureText(m.texte).width + 34 * s), yy = V.y + haut + 12 * s;
      hud.rr(x - w / 2, yy, w, 34 * s, 12 * s); g.fillStyle = 'rgba(4,24,40,0.82)'; g.fill(); hud.text(m.texte, x, yy + 23.5 * s, 19, m.genre === 'mal' ? '#ff9d86' : (m.genre === 'bien' ? '#7fe6a4' : '#fff'), 'center', '800'); g.globalAlpha = 1;
    }
  };
  // le classement en direct
  Course.prototype.classement = function (hud, x, y, w) {
    var g = hud.g, s = hud.s, L = this.ordre || this.riders, h = 23 * s; if (!this.rangs) return; hud.panel(x, y, w, (L.length * 23 + 12) * s);
    L.forEach(function (r, i) {
      var yy = y + 6 * s + i * h; if (r.humain) { hud.rr(x + 4 * s, yy + 1 * s, w - 8 * s, h - 2 * s, 6 * s); g.fillStyle = 'rgba(255,182,64,0.20)'; g.fill(); }
      hud.text(String(i + 1), x + 13 * s, yy + 16 * s, 12.5, '#ffd98a', 'center', '800'); g.beginPath(); g.arc(x + 29 * s, yy + 11.5 * s, 4.6 * s, 0, 7); g.fillStyle = r.css; g.fill(); hud.text(r.nom, x + 40 * s, yy + 16 * s, 12.5, '#f4f8fb', 'left', r.humain ? '800' : '600');
    });
  };

  root.FoilCourse = { Course: Course, LANCEE: LANCEE, medaille: medaille, OR: OR, ordinal: ordinal, police: police, ombre: ombre, clamp: clamp, KN: KN };
})(typeof self !== 'undefined' ? self : this);
