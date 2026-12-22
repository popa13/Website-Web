/*
 * FoilPilote — le pilote automatique : il mène un rider d'une marque à l'autre, avec les commandes d'un joueur au niveau Assisté.
 * ------------------------------------------------------------------
 * Il navigue pour de vrai : la même simulation, le même vent, les mêmes chutes que le joueur. Il ne connaît que son cap, son allure et le
 * prochain passage de son épreuve (js/defis.js). C'est lui qui mène les rivaux du Tour du monde et du mode Versus, et qui, sous Node, fait
 * boucler toutes les épreuves pour régler leurs médailles (tests/defis.js). Aucune dépendance.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.FoilPilote = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var PI = Math.PI, DEG = PI / 180;
  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function wrap(a) { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; }
  function signe(x) { return x < 0 ? -1 : 1; }

  // o.niveau : de 0 (prudent : la wing peu bordée, des virages larges) à 1 (tout est serré) ; o.couloir : écart de route, en mètres, pour que
  // les riders ne se suivent pas à la file ; o.retard : temps de réaction au départ (s) ; o.graine : ce qui le distingue des autres.
  function Pilote(epreuve, o) {
    o = o || {}; this.ep = epreuve; this.niveau = o.niveau === undefined ? 0.6 : o.niveau; this.couloir = o.couloir || 0; this.retard = o.retard || 0; this.graine = o.graine || 0;
    this.elan = 0;                                         // −1 à 1 : lève le pied, ou force l'allure (voir js/course.js, qui resserre un peu le peloton)
    this.t = 0; this.bord = 0; this.bordPres = 0; this.tVire = -99; this.mode = ''; this.i = -1; this.etape = 0; this.wp = [[0, 0], [0, 0]]; this.voisins = null;
    this.u = { lean: 0, roll: 0, sheet: 0, crouch: 0, wingFA: 0, wingUp: 0, flip: false, feet: false, action: false, flag: false, grip: null };
  }
  // les deux points par où passer le prochain passage : juste avant, juste après
  Pilote.prototype.viser = function (p) {
    var n = p.n, dx, dz, l, k, c;
    if (p.genre === 'virage') {
      // on contourne la bouée par l'extérieur du virage, plus ou moins large
      dx = p.b[0] - p.a[0]; dz = p.b[1] - p.a[1]; l = Math.sqrt(dx * dx + dz * dz) || 1; k = clamp(17 - 6 * this.niveau + 0.35 * this.couloir, 6, 22);
      c = [p.a[0] + dx / l * k, p.a[1] + dz / l * k]; this.wp = [[c[0] - n[0] * 12, c[1] - n[1] * 12], [c[0] + n[0] * 12, c[1] + n[1] * 12]];
    } else {
      dx = p.b[0] - p.a[0]; dz = p.b[1] - p.a[1]; l = Math.sqrt(dx * dx + dz * dz) || 1; k = clamp(this.couloir, -(l / 2 - 6), l / 2 - 6); if (l < 14) k = 0;
      c = [(p.a[0] + p.b[0]) / 2 + dx / l * k, (p.a[1] + p.b[1]) / 2 + dz / l * k]; this.wp = [[c[0] - n[0] * 3, c[1] - n[1] * 3], [c[0] + n[0] * 14, c[1] + n[1] * 14]];
    }
    this.etape = 0;
  };
  // Les commandes à cet instant. dt : temps écoulé depuis l'appel précédent.
  Pilote.prototype.commande = function (sim, dt) {
    var t = sim.tel, O = t.O, u = this.u, ep = this.ep, d = ep.def, wd = sim.env.windDir, N = this.niveau, p = ep.suivant(), w, dx, dz, brg, twaT, a, cote, hy, cap, PRES = 56 - 3 * N, LARGUE = 137 + 4 * N, err, i, q, r;
    this.t += dt; u.action = false; u.flag = false; u.crouch = 0; u.lean = 0; u.wingFA = 0; u.wingUp = 0; u.flip = u.feet = false;
    if (d.type === 'dix' || !p) {                          // rien à viser : un grand bord à l'allure la plus rapide
      if (!this.bord) this.bord = wrap(t.heading - wd) >= 0 ? 1 : -1;
      cap = wd + this.bord * 112 * DEG;
    } else {
      if (this.i !== ep.i) { this.i = ep.i; this.viser(p); }
      w = this.wp[this.etape]; dx = w[0] - O[0]; dz = w[1] - O[2];
      if (this.etape === 0 && dx * dx + dz * dz < 81) { this.etape = 1; w = this.wp[1]; dx = w[0] - O[0]; dz = w[1] - O[2]; }
      brg = Math.atan2(dx, -dz); twaT = wrap(brg - wd); a = Math.abs(twaT) / DEG; cote = wrap(t.heading - wd) >= 0 ? 1 : -1; hy = this.mode === 'direct' ? 4 : -4;
      if (a >= PRES - hy && a <= LARGUE + hy) { cap = brg; this.bord = 0; this.mode = 'direct'; }      // la marque se vise directement
      else if (a < 90) {                                   // au vent : on louvoie au près
        if (this.mode !== 'pres' || !this.bord) {
          if (!this.bordPres || this.t - this.tVire > 12) this.bordPres = Math.abs(twaT) > 4 * DEG ? signe(twaT) : cote;
          this.bord = this.bordPres; this.mode = 'pres'; this.tVire = this.t;
        } else if (this.bord * twaT < -(PRES + 2) * DEG && this.t - this.tVire > 6 && t.flying) { this.bord = -this.bord; this.tVire = this.t; }
        this.bordPres = this.bord; cap = wd + this.bord * PRES * DEG;
      } else {                                             // sous le vent : on tire des bords de largue
        if (this.mode !== 'largue' || !this.bord) { this.bord = signe(twaT) || cote; this.mode = 'largue'; this.tVire = this.t; }
        else if (this.bord * twaT < 0 && Math.abs(twaT) < (LARGUE - 2) * DEG && this.t - this.tVire > 6) { this.bord = -this.bord; this.tVire = this.t; }
        cap = wd + this.bord * LARGUE * DEG;
      }
    }
    // un cap jamais tout à fait droit, et l'on s'écarte de celui que l'on rattrape
    cap += (1 - N) * 2.5 * DEG * Math.sin(0.31 * this.t + this.graine);
    if (this.voisins) for (i = 0; i < this.voisins.length; i++) {
      q = this.voisins[i]; dx = q[0] - O[0]; dz = q[1] - O[2]; r = Math.sqrt(dx * dx + dz * dz); if (r > 13 || r < 0.1) continue;
      err = wrap(Math.atan2(dx, -dz) - t.heading); if (Math.abs(err) < 1.9) cap -= (err === 0 ? 1 : signe(err)) * 14 * DEG * (1 - r / 13);
    }
    // sur l'eau : on repart au travers, là où l'on décolle le mieux
    if (!t.flying && !sim.crashed) { a = Math.abs(wrap(cap - wd)); cote = wrap(t.heading - wd) >= 0 ? 1 : -1; if (a < 70 * DEG || a > 125 * DEG) cap = cote * 98 * DEG + wd; }
    err = wrap(cap - t.heading);
    // (avec un matériel vif, un virage trop appuyé finit dans l'eau : les plus rapides tournent plus rond)
    r = 0.78 - 0.18 * clamp((N - 0.45) / 0.3, 0, 1); u.roll = clamp(2.2 * err, -r, r);
    u.sheet = clamp(0.50 + 0.24 * N + 0.07 * this.elan, 0.40, 0.85);
    if (this.t < this.retard) u.sheet = 0.25;
    if (t.flying) {
      if ((t.rideFrac || 0) > 0.7) { u.lean = clamp(4 * (t.rideFrac - 0.7), 0, 1); u.roll *= 0.5; }
      // trop lent en vol : on borde, le temps de retrouver de la vitesse
      if (t.speed < 1.25 * sim.geo.vStall) u.sheet = Math.max(u.sheet, 0.78);
    } else {
      u.sheet = 0.8; u.lean = t.speed > 0.93 * sim.geo.vStall ? -1 : 0; u.wingFA = clamp(0.08 * (98 - Math.abs(t.twa || 0) / DEG), -1, 1);
      if (t.posture === 'swim') u.action = Math.floor(this.t * 3) % 2 === 0;
    }
    return u;
  };

  // Un rider tombé repart en vol, au même endroit, quelques secondes plus tard : vers la prochaine marque si le vent le permet, sinon au
  // travers du côté où elle se trouve. Rend le cap (radians).
  function capDeRelance(sim, ep) {
    var O = sim.tel.O, wd = sim.env.windDir, p = ep && ep.suivant && ep.suivant(), c, tw;
    if (!p) return wd + (sim.currentSide() > 0 ? 1 : -1) * 90 * DEG;
    c = p.bouee || [(p.a[0] + p.b[0]) / 2, (p.a[1] + p.b[1]) / 2]; tw = wrap(Math.atan2(c[0] - O[0], -(c[1] - O[2])) - wd);
    return wd + signe(tw) * clamp(Math.abs(tw), 62 * DEG, 128 * DEG);
  }
  function relancer(sim, ep, vitesse) {
    var O = sim.tel.O, cap = capDeRelance(sim, ep), cote = wrap(sim.env.windDir - cap) < 0 ? 1 : -1;
    sim.reset({ x: O[0], z: O[2], heading: cap, side: cote, mode: 'flying', speed: vitesse || 6.2 });
  }
  return { Pilote: Pilote, relancer: relancer, capDeRelance: capDeRelance };
});
