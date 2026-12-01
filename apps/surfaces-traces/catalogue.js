/* =============================================================================
   Surfaces et traces — catalogue (UQTR, MAP1007, sections 3.1 à 3.3)
   Les exemples des notes de cours (diapositives), les autres exemples du manuel
   (Stewart, adapt. Guérin, Calcul à plusieurs variables, 2e éd.) et les
   exercices du cahier faits en classe, avec la numérotation du manuel.
   Le panneau les présente par groupe (GROUPES : les sections 3.1, 3.2, 3.3 et
   le tableau 3.5), dans l'ordre de ce fichier.

   Champs : id, section, groupe (si ce n'est pas la section), source ('notes' |
   'manuel' | 'cahier' : l'infobulle du bouton), num (le numéro de l'exemple),
   src (l'équation telle qu'on la tape), onglet (traces, niveau ou limites), boite
   ({ min, max }), egale (même échelle sur les trois axes ; sinon la hauteur est
   ramenée à une boîte presque cubique), traces (valeurs a, b, c des plans
   x = a, y = b, z = c ; actifs ; c est aussi la valeur de départ de k),
   niveaux (les courbes de niveau des figures du manuel : les traces voisines
   z = c, et celles de l'onglet des courbes de niveau), limite (point (a, b), chemins, m,
   k), points (points marqués).
   ============================================================================= */
'use strict';

(function (racine) {
  const R = String.raw;
  const B = (x0, x1, y0, y1, z0, z1) => ({ min: [x0, y0, z0], max: [x1, y1, z1] });

  const GROUPES = [
    { id: '3.1', titre: { fr: 'Section 3.1 · Graphes et courbes de niveau', en: 'Section 3.1 · Graphs and level curves' } },
    { id: '3.2', titre: { fr: 'Section 3.2 · Limites et continuité', en: 'Section 3.2 · Limits and continuity' } },
    { id: '3.3', titre: { fr: 'Section 3.3 · Cylindres et surfaces quadriques', en: 'Section 3.3 · Cylinders and quadric surfaces' } },
    { id: 'tab35', titre: { fr: 'Surfaces quadriques (tableau 3.5)', en: 'Quadric surfaces (Table 3.5)' } },
  ];

  const CATALOGUE = [
    // ------------------------------------------------------------------ section 3.1
    {
      id: 'plan', section: '3.1', source: 'notes', num: { fr: 'Ex. 6 et 12', en: 'Ex. 6 and 12' },
      src: 'z = 6 - 3x - 2y', onglet: 'traces',
      boite: B(-1, 3, -1, 4, -1, 7), egale: true,
      traces: { val: [0, 0, 0], actifs: [1, 1, 1] },
      points: [{ p: [2, 0, 0], t: '(2, 0, 0)' }, { p: [0, 3, 0], t: '(0, 3, 0)' }, { p: [0, 0, 6], t: '(0, 0, 6)' }],
    },
    {
      id: 'hemisphere', section: '3.1', source: 'manuel', num: { fr: 'Ex. 7 et 13', en: 'Ex. 7 and 13' },
      src: 'z = sqrt(9 - x^2 - y^2)', onglet: 'traces',
      boite: B(-3.5, 3.5, -3.5, 3.5, -0.5, 3.5), egale: true,
      traces: { val: [1, 1, 2], actifs: [1, 1, 1] },
      niveaux: [0, 1, 2, 3],
    },
    {
      id: 'cobb', section: '3.1', source: 'manuel', num: { fr: 'Ex. 8 et 15', en: 'Ex. 8 and 15' },
      src: 'z = 1.01 x^0.75 y^0.25', onglet: 'niveau',
      boite: B(0, 300, 0, 300, 0, 300), egale: true,
      traces: { val: [150, 150, 140], actifs: [1, 1, 1] },
      niveaux: [100, 120, 140, 160, 180, 200, 220],
    },
    {
      id: 'paraboloide', section: '3.1', source: 'notes', num: { fr: 'Ex. 9', en: 'Ex. 9' },
      src: 'z = 4x^2 + y^2', onglet: 'traces',
      boite: B(-2, 2, -2, 2, 0, 8), egale: false,
      traces: { val: [0.5, 1, 4], actifs: [1, 1, 1] },
    },
    {
      id: 'niveauParaboloide', section: '3.1', source: 'manuel', num: { fr: 'Ex. 14', en: 'Ex. 14' },
      src: 'z = 4x^2 + y^2 + 1', onglet: 'niveau',
      boite: B(-2, 2, -3, 3, 0, 10), egale: false,
      traces: { val: [0, 0, 4], actifs: [1, 1, 1] },
      niveaux: [2, 3, 4, 5, 6, 7, 8, 9],
    },
    {
      id: 'sphere', section: '3.1', source: 'manuel', num: { fr: 'Ex. 17', en: 'Ex. 17' },
      src: 'x^2 + y^2 + z^2 = 4', onglet: 'traces',
      boite: B(-3, 3, -3, 3, -3, 3), egale: true,
      traces: { val: [1, 0.5, 1], actifs: [1, 1, 1] },
    },
    {
      id: 'cahier25', section: '3.1', source: 'cahier', num: { fr: 'n° 25', en: 'No. 25' },
      src: 'z = 10 - 4x - 5y', onglet: 'niveau',
      boite: B(-2, 4, -2, 4, -20, 30), egale: false,
      traces: { val: [0, 0, 0], actifs: [1, 1, 1] },
      niveaux: [-15, -10, -5, 0, 5, 10, 15, 20, 25],
    },
    {
      id: 'cahier32a', section: '3.1', source: 'cahier', num: { fr: 'n° 32 a)', en: 'No. 32 a)' },
      src: 'z = 1/(1 + x^2 + y^2)', onglet: 'traces',
      boite: B(-3, 3, -3, 3, 0, 1.2), egale: false,
      traces: { val: [0, 0, 0.5], actifs: [1, 1, 1] },
    },
    {
      id: 'cahier32b', section: '3.1', source: 'cahier', num: { fr: 'n° 32 b)', en: 'No. 32 b)' },
      src: 'z = 1/(1 + x^2 y^2)', onglet: 'traces',
      boite: B(-3, 3, -3, 3, 0, 1.2), egale: false,
      traces: { val: [1, 0, 0.5], actifs: [1, 1, 1] },
    },

    // ------------------------------------------------------------------ section 3.2
    {
      id: 'tab33', section: '3.2', source: 'notes', num: { fr: 'Tab. 3.3', en: 'Table 3.3' },
      src: 'z = sin(x^2 + y^2)/(x^2 + y^2)', onglet: 'limites',
      boite: B(-2.5, 2.5, -2.5, 2.5, -0.3, 1.2), egale: false,
      limite: { a: 0, b: 0, chemins: ['axeX', 'axeY', 'droite'], m: 1, k: 1 },
    },
    {
      id: 'tab34', section: '3.2', source: 'notes', num: { fr: 'Tab. 3.4', en: 'Table 3.4' },
      src: 'z = (x^2 - y^2)/(x^2 + y^2)', onglet: 'limites',
      boite: B(-1.2, 1.2, -1.2, 1.2, -1.3, 1.3), egale: true,
      limite: { a: 0, b: 0, chemins: ['axeX', 'axeY'], m: 1, k: 1 },
    },
    {
      id: 'ex32_2', section: '3.2', source: 'notes', num: { fr: 'Ex. 2', en: 'Ex. 2' },
      src: 'z = xy/(x^2 + y^2)', onglet: 'limites',
      boite: B(-2, 2, -2, 2, -0.7, 0.7), egale: false,
      limite: { a: 0, b: 0, chemins: ['axeX', 'axeY', 'droite'], m: 1, k: 1 },
    },
    {
      id: 'ex32_3', section: '3.2', source: 'manuel', num: { fr: 'Ex. 3', en: 'Ex. 3' },
      src: 'z = xy^2/(x^2 + y^4)', onglet: 'limites',
      boite: B(-2, 2, -2, 2, -0.6, 0.6), egale: false,
      limite: { a: 0, b: 0, chemins: ['droite', 'paraboleX'], m: 1, k: 1 },
    },
    {
      id: 'ex32_4', section: '3.2', source: 'manuel', num: { fr: 'Ex. 4 et 8', en: 'Ex. 4 and 8' },
      src: 'z = 3x^2 y/(x^2 + y^2)', onglet: 'limites',
      boite: B(-2, 2, -2, 2, -3, 3), egale: false,
      limite: { a: 0, b: 0, chemins: ['axeX', 'droite', 'parabole'], m: 1, k: 1 },
    },
    {
      id: 'ex32_9', section: '3.2', source: 'manuel', num: { fr: 'Ex. 9', en: 'Ex. 9' },
      src: 'z = arctan(y/x)', onglet: 'limites',
      boite: B(-2, 2, -2, 2, -2, 2), egale: true,
      limite: { a: 0, b: 1, chemins: ['axeX'], m: 1, k: 1 },
    },
    {
      id: 'cahier6', section: '3.2', source: 'cahier', num: { fr: 'n° 6', en: 'No. 6' },
      src: 'z = (x^2 y + x y^2)/(x^2 - y^2)', onglet: 'limites',
      boite: B(1, 3, -2, 0, -3, 1.5), egale: false,
      limite: { a: 2, b: -1, chemins: ['axeX', 'axeY', 'droite'], m: 1, k: 1 },
    },
    {
      id: 'cahier8_32', section: '3.2', source: 'cahier', num: { fr: 'n° 8', en: 'No. 8' },
      src: 'z = e^sqrt(2x - y)', onglet: 'limites',
      boite: B(2, 4, 1, 3, 0, 20), egale: false,
      limite: { a: 3, b: 2, chemins: ['axeX', 'axeY'], m: 1, k: 1 },
    },
    {
      id: 'cahier9', section: '3.2', source: 'cahier', num: { fr: 'n° 9', en: 'No. 9' },
      src: 'z = (x^4 - 4y^2)/(x^2 + 2y^2)', onglet: 'limites',
      boite: B(-1.5, 1.5, -1.5, 1.5, -2.5, 1.5), egale: false,
      limite: { a: 0, b: 0, chemins: ['axeX', 'axeY'], m: 1, k: 1 },
    },
    {
      id: 'cahier31', section: '3.2', source: 'cahier', num: { fr: 'n° 31', en: 'No. 31' },
      src: 'z = xy/(1 + e^(x - y))', onglet: 'traces',
      boite: B(-3, 3, -3, 3, -6, 6), egale: false,
      traces: { val: [1, -1, 1], actifs: [1, 1, 1] },
    },

    // ------------------------------------------------------------------ section 3.3
    {
      id: 'cylParabolique', section: '3.3', source: 'notes', num: { fr: 'Ex. 1', en: 'Ex. 1' },
      src: 'z = x^2', onglet: 'traces',
      boite: B(-2, 2, -2, 2.5, -0.5, 4), egale: true,
      traces: { val: [1, 0, 2], actifs: [1, 1, 1] },
    },
    {
      id: 'cylAxeZ', section: '3.3', source: 'notes', num: { fr: 'Ex. 2 a)', en: 'Ex. 2 a)' },
      src: 'x^2 + y^2 = 1', onglet: 'traces',
      boite: B(-2, 2, -2, 2, -1, 2.5), egale: true,
      traces: { val: [0.5, 0, 1], actifs: [1, 0, 1] },
    },
    {
      id: 'cylAxeX', section: '3.3', source: 'notes', num: { fr: 'Ex. 2 b)', en: 'Ex. 2 b)' },
      src: 'y^2 + z^2 = 1', onglet: 'traces',
      boite: B(-1, 3, -1.8, 1.8, -1.8, 1.8), egale: true,
      traces: { val: [1, 0.5, 0], actifs: [1, 1, 0] },
    },
    {
      id: 'ellipsoideEx3', section: '3.3', source: 'manuel', num: { fr: 'Ex. 3', en: 'Ex. 3' },
      src: 'x^2 + y^2/9 + z^2/4 = 1', onglet: 'traces',
      boite: B(-3.5, 3.5, -3.5, 3.5, -3, 3), egale: true,
      traces: { val: [0.5, 1, 1], actifs: [1, 1, 1] },
    },
    {
      id: 'paraboloideEx4', section: '3.3', source: 'manuel', num: { fr: 'Ex. 4', en: 'Ex. 4' },
      src: 'z = 4x^2 + y^2', onglet: 'traces',
      boite: B(-2, 2, -2, 2, 0, 8), egale: false,
      traces: { val: [0.5, 1, 4], actifs: [1, 1, 1] },
    },
    {
      id: 'selle', section: '3.3', source: 'manuel', num: { fr: 'Ex. 5', en: 'Ex. 5' },
      src: 'z = y^2 - x^2', onglet: 'traces',
      boite: B(-2, 2, -2, 2, -4, 4), egale: false,
      traces: { val: [1, 1, 1], actifs: [1, 1, 1] },
    },
    {
      id: 'hyperboloide1Ex6', section: '3.3', source: 'manuel', num: { fr: 'Ex. 6', en: 'Ex. 6' },
      src: 'x^2/4 + y^2 - z^2/4 = 1', onglet: 'traces',
      boite: B(-4, 4, -3, 3, -3, 3), egale: true,
      traces: { val: [1, 0, 1], actifs: [1, 1, 1] },
    },
    {
      id: 'hyperboloide2Ex7', section: '3.3', source: 'manuel', num: { fr: 'Ex. 7', en: 'Ex. 7' },
      src: '4x^2 - y^2 + 2z^2 + 4 = 0', onglet: 'traces',
      boite: B(-2.5, 2.5, -4.5, 4.5, -2.5, 2.5), egale: true,
      traces: { val: [0, 3, 0], actifs: [1, 1, 1] },
    },
    {
      id: 'paraboloideEx8', section: '3.3', source: 'manuel', num: { fr: 'Ex. 8', en: 'Ex. 8' },
      src: 'x^2 + 2z^2 - 6x - y + 10 = 0', onglet: 'traces',
      boite: B(0, 6, -1, 9, -2.5, 2.5), egale: true,
      traces: { val: [3, 4, 0], actifs: [1, 1, 1] },
      points: [{ p: [3, 1, 0], t: '(3, 1, 0)' }],
    },
    // tableau 3.5 : a, b, c concrets
    {
      id: 'tabEllipsoide', section: '3.3', groupe: 'tab35', source: 'notes', num: { fr: 'Tab. 3.5', en: 'Table 3.5' },
      src: 'x^2/4 + y^2/9 + z^2 = 1', onglet: 'traces',
      boite: B(-3.5, 3.5, -3.5, 3.5, -2, 2), egale: true,
      traces: { val: [1, 1.5, 0.5], actifs: [1, 1, 1] },
    },
    {
      id: 'tabCone', section: '3.3', groupe: 'tab35', source: 'notes', num: { fr: 'Tab. 3.5', en: 'Table 3.5' },
      src: 'z^2 = x^2/4 + y^2', onglet: 'traces',
      boite: B(-3, 3, -2, 2, -1.5, 1.5), egale: true,
      traces: { val: [0.5, 0, 1], actifs: [1, 1, 1] },
    },
    {
      id: 'tabParaboloideE', section: '3.3', groupe: 'tab35', source: 'notes', num: { fr: 'Tab. 3.5', en: 'Table 3.5' },
      src: 'z = x^2/4 + y^2', onglet: 'traces',
      boite: B(-3, 3, -2, 2, 0, 3), egale: true,
      traces: { val: [1, 0.5, 1.5], actifs: [1, 1, 1] },
    },
    {
      id: 'tabHyperboloide1', section: '3.3', groupe: 'tab35', source: 'notes', num: { fr: 'Tab. 3.5', en: 'Table 3.5' },
      src: 'x^2/4 + y^2/4 - z^2 = 1', onglet: 'traces',
      boite: B(-4, 4, -4, 4, -2, 2), egale: true,
      traces: { val: [1, 0, 1], actifs: [1, 1, 1] },
    },
    {
      id: 'tabParaboloideH', section: '3.3', groupe: 'tab35', source: 'notes', num: { fr: 'Tab. 3.5', en: 'Table 3.5' },
      src: 'z = y^2/4 - x^2', onglet: 'traces',
      boite: B(-1.6, 1.6, -3, 3, -2.5, 2.5), egale: true,
      traces: { val: [1, 1, 0.5], actifs: [1, 1, 1] },
    },
    {
      id: 'tabHyperboloide2', section: '3.3', groupe: 'tab35', source: 'notes', num: { fr: 'Tab. 3.5', en: 'Table 3.5' },
      src: '-x^2/4 - y^2 + z^2 = 1', onglet: 'traces',
      boite: B(-4, 4, -3, 3, -3, 3), egale: true,
      traces: { val: [1, 0.5, 2], actifs: [1, 1, 1] },
    },
    {
      id: 'cahier8', section: '3.3', source: 'cahier', num: { fr: 'n° 8', en: 'No. 8' },
      src: 'z = sin y', onglet: 'traces',
      boite: B(-3, 3, -6.5, 6.5, -2, 2), egale: true,
      traces: { val: [1, 1.5, 0.5], actifs: [1, 1, 1] },
    },
    {
      id: 'cahier22', section: '3.3', source: 'cahier', num: { fr: 'n° 22', en: 'No. 22' },
      src: '9x^2 + 4y^2 + z^2 = 1', onglet: 'traces',
      boite: B(-1.2, 1.2, -1.2, 1.2, -1.2, 1.2), egale: true,
      traces: { val: [0.1, 0.2, 0.5], actifs: [1, 1, 1] },
    },
    {
      id: 'cahier24', section: '3.3', source: 'cahier', num: { fr: 'n° 24', en: 'No. 24' },
      src: '-x^2 + y^2 - z^2 = 1', onglet: 'traces',
      boite: B(-3, 3, -3.5, 3.5, -3, 3), egale: true,
      traces: { val: [0.5, 2, 0.5], actifs: [1, 1, 1] },
    },
  ];

  const API = {
    GROUPES, CATALOGUE,
    parId: (id) => CATALOGUE.find((c) => c.id === id) || null,
  };
  racine.SurfacesCatalogue = API;
  if (typeof module === 'object' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
