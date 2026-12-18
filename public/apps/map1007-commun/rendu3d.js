/* =============================================================================
   Surfaces et traces — rendu 3D (WebGL 2, sans bibliothèque)
   UQTR, MAP1007, sections 3.1 à 3.3.

   Coordonnées : « monde » (les x, y, z de l'équation) et « affichage » (la
   boîte ramenée autour de l'origine, avec une échelle par axe) :
       affichage = (monde − centre) · échelle.
   La caméra tourne autour de l'origine de l'affichage (z vers le haut).

   - surface : ombrage à deux faces, dégradé d'or (bas) en vert (haut) comme
     dans les figures des notes, maillage tracé dans le nuanceur (traces
     x = cte, y = cte, z = cte, d'un pixel quelle que soit la vue), découpage
     exact par la boîte ;
   - lignes épaisses (traces, axes, courbes) : segments élargis à l'écran ; la
     partie cachée par la surface est redessinée en pointillé, comme dans les
     figures du manuel ;
   - plans translucides (x = a, y = b, z = c), flèches des axes, points ;
   - aplatissement d'une surface (style aplatir, de 0 à 1) sur le plan z = zPlan :
     le graphe vu de dessus devient une carte de couleurs.
   ============================================================================= */
'use strict';

(function (racine) {
  // ---------------------------------------------------------------------------
  //  Petites matrices 4 × 4 (colonnes d'abord, comme WebGL)
  // ---------------------------------------------------------------------------
  const M4 = {
    perspective(fovy, aspect, near, far) {
      const f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
      return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
    },
    regarder(oeil, cible, haut) {
      const z = norm(sous(oeil, cible)), x = norm(vect(haut, z)), y = vect(z, x);
      return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0,
        -scal(x, oeil), -scal(y, oeil), -scal(z, oeil), 1]);
    },
    mul(a, b) {
      const r = new Float32Array(16);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
        let s = 0;
        for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k];
        r[i * 4 + j] = s;
      }
      return r;
    },
  };
  function inverser(m) {
    const a = m, r = new Float32Array(16);
    const a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3], a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
    const a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11], a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
    const b00 = a00 * a11 - a01 * a10, b01 = a00 * a12 - a02 * a10, b02 = a00 * a13 - a03 * a10, b03 = a01 * a12 - a02 * a11;
    const b04 = a01 * a13 - a03 * a11, b05 = a02 * a13 - a03 * a12, b06 = a20 * a31 - a21 * a30, b07 = a20 * a32 - a22 * a30;
    const b08 = a20 * a33 - a23 * a30, b09 = a21 * a32 - a22 * a31, b10 = a21 * a33 - a23 * a31, b11 = a22 * a33 - a23 * a32;
    let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
    if (!det) return null;
    det = 1 / det;
    r[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det; r[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
    r[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det; r[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det;
    r[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det; r[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
    r[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det; r[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det;
    r[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det; r[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
    r[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det; r[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
    r[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det; r[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det;
    r[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det; r[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
    return r;
  }
  function sous(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function scal(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function vect(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  const hex = (h, a) => {
    const v = parseInt(h.replace('#', ''), 16);
    return [((v >> 16) & 255) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255, a === undefined ? 1 : a];
  };

  // ---------------------------------------------------------------------------
  //  Nuanceurs
  // ---------------------------------------------------------------------------
  const VS_SURFACE = `#version 300 es
in vec3 aPos; in vec3 aNor; in vec2 aUV;
uniform mat4 uVP; uniform vec3 uCentre, uEchelle;
uniform float uAplatir, uZPlan;  // 0 : la surface ; 1 : aplatie sur le plan z = uZPlan (couleurs inchangées)
out vec3 vMonde; out vec3 vNor; out vec3 vAff; out vec2 vUV; out vec3 vCoupe;
void main() {
  vMonde = aPos;
  vUV = aUV;
  vec3 p = aPos;
  p.z = mix(aPos.z, uZPlan, uAplatir);
  vCoupe = p;
  vec3 d = (p - uCentre) * uEchelle;
  vAff = d;
  vec3 nn = vec3(aNor.xy * (1.0 - uAplatir), aNor.z);
  if (dot(nn, nn) < 1e-12) nn = vec3(0.0, 0.0, 1.0);
  vNor = nn / uEchelle;
  gl_Position = uVP * vec4(d, 1.0);
}`;
  const FS_SURFACE = `#version 300 es
precision highp float;
in vec3 vMonde; in vec3 vNor; in vec3 vAff; in vec2 vUV; in vec3 vCoupe;
uniform vec3 uBMin, uBMax, uOeil, uL1, uL2;
uniform vec2 uPasUV;          // maillage selon les paramètres (u, v) d'une surface paramétrée
uniform int uCouper;          // 1 : découpe par la boîte
uniform vec3 uBas, uHaut;
uniform float uAlpha, uUni;
uniform int uAxeCouleur;
uniform vec3 uPas;            // maillage : pas en x, y, z (0 = aucun)
uniform vec4 uCouleurMaille;
uniform vec3 uBande;          // traces peintes sur la surface : valeurs x = a, y = b, z = c
uniform vec3 uBandeActive;    // 1 si la trace est affichée
uniform vec3 uCX, uCY, uCZ;   // couleurs des traces
uniform vec4 uVoile;          // coupe : la partie du côté de l'œil d'un plan vertical (x, y, 1)·uVoile.xyz = 0
                              // (coordonnées d'affichage) devient un voile d'opacité uVoile.w ; w < 0 : aucune coupe
uniform int uProfondeur;      // 1 : passe de profondeur (« prepasse ») ; le voile n'y écrit pas
out vec4 sortie;
float ligne(float c, float pas) {
  float f = c / pas;
  float d = abs(fract(f - 0.5) - 0.5) / max(fwidth(f), 1e-6);
  return 1.0 - smoothstep(0.35, 1.25, d);
}
float bande(float c, float v) {
  float d = abs(c - v) / max(fwidth(c), 1e-6);
  return 1.0 - smoothstep(1.1, 2.2, d);
}
void main() {
  vec3 e = (uBMax - uBMin) * 1e-4;
  if (uCouper == 1 && (any(lessThan(vCoupe, uBMin - e)) || any(greaterThan(vCoupe, uBMax + e)))) discard;
  bool voile = false;
  if (uVoile.w >= 0.0) {
    float cf = uVoile.x * vAff.x + uVoile.y * vAff.y + uVoile.z;
    float co = uVoile.x * uOeil.x + uVoile.y * uOeil.y + uVoile.z;
    if (cf * co > 0.0) { if (uProfondeur == 1 || uVoile.w < 0.002) discard; voile = true; }
  }
  vec3 n = normalize(vNor);
  vec3 v = normalize(uOeil - vAff);
  bool dos = dot(n, v) < 0.0;
  if (dos) n = -n;
  float c = uAxeCouleur == 0 ? vMonde.x : uAxeCouleur == 1 ? vMonde.y : vMonde.z;
  float cmin = uAxeCouleur == 0 ? uBMin.x : uAxeCouleur == 1 ? uBMin.y : uBMin.z;
  float cmax = uAxeCouleur == 0 ? uBMax.x : uAxeCouleur == 1 ? uBMax.y : uBMax.z;
  float t = clamp((c - cmin) / max(cmax - cmin, 1e-9), 0.0, 1.0);
  vec3 base = mix(uBas, uHaut, smoothstep(0.0, 1.0, t));
  if (dos) base = mix(base, vec3(0.95, 0.94, 0.88), 0.28);
  float d1 = max(dot(n, uL1), 0.0), d2 = max(dot(n, uL2), 0.0);
  vec3 h = normalize(uL1 + v);
  float sp = pow(max(dot(n, h), 0.0), 48.0) * 0.22;
  vec3 col = base * (0.42 + 0.50 * d1 + 0.22 * d2) + vec3(sp);
  col = mix(col, base, uUni);
  float m = 0.0;
  if (uPas.x > 0.0) m = max(m, ligne(vMonde.x, uPas.x));
  if (uPas.y > 0.0) m = max(m, ligne(vMonde.y, uPas.y));
  if (uPas.z > 0.0) m = max(m, ligne(vMonde.z, uPas.z));
  if (uPasUV.x > 0.0) m = max(m, ligne(vUV.x, uPasUV.x));
  if (uPasUV.y > 0.0) m = max(m, ligne(vUV.y, uPasUV.y));
  col = mix(col, uCouleurMaille.rgb, uCouleurMaille.a * m);
  float aSortie = uAlpha < 0.999 ? mix(uAlpha, max(uAlpha, 0.8), m * uCouleurMaille.a) : uAlpha;
  if (voile) aSortie = min(1.0, uVoile.w * (1.0 + 1.6 * m * uCouleurMaille.a));
  if (uBandeActive.x > 0.5) col = mix(col, uCX, bande(vMonde.x, uBande.x));
  if (uBandeActive.y > 0.5) col = mix(col, uCY, bande(vMonde.y, uBande.y));
  if (uBandeActive.z > 0.5) col = mix(col, uCZ, bande(vMonde.z, uBande.z));
  sortie = vec4(col, aSortie);
}`;
  // Lignes épaisses : un segment (A, B) par instance, un quadrilatère à l'écran
  const VS_LIGNE = `#version 300 es
in vec2 aCoin; in vec3 aA; in vec3 aB; in float aLA; in float aLB;
uniform mat4 uVP; uniform vec3 uCentre, uEchelle; uniform vec2 uEcran; uniform float uLargeur, uDecalage;
out float vL; out vec3 vMonde;
void main() {
  vec4 a = uVP * vec4((aA - uCentre) * uEchelle, 1.0);
  vec4 b = uVP * vec4((aB - uCentre) * uEchelle, 1.0);
  vec2 sa = a.xy / a.w * uEcran * 0.5, sb = b.xy / b.w * uEcran * 0.5;
  vec2 d = sb - sa;
  float l = length(d);
  d = l > 1e-6 ? d / l : vec2(1.0, 0.0);
  vec2 nr = vec2(-d.y, d.x);
  vec4 p = mix(a, b, aCoin.x);
  vec2 off = (nr * aCoin.y + d * (aCoin.x * 2.0 - 1.0)) * uLargeur * 0.5;
  p.xy += off / (uEcran * 0.5) * p.w;
  p.z -= uDecalage * p.w;
  gl_Position = p;
  vL = mix(aLA, aLB, aCoin.x);
  vMonde = mix(aA, aB, aCoin.x);
}`;
  const FS_LIGNE = `#version 300 es
precision highp float;
in float vL; in vec3 vMonde;
uniform vec4 uCouleur; uniform float uTirets; uniform int uCouper; uniform vec3 uBMin, uBMax;
out vec4 sortie;
void main() {
  if (uCouper == 1) {
    vec3 e = (uBMax - uBMin) * 1e-3;
    if (any(lessThan(vMonde, uBMin - e)) || any(greaterThan(vMonde, uBMax + e))) discard;
  }
  if (uTirets > 0.0 && fract(vL * uTirets) > 0.55) discard;
  sortie = uCouleur;
}`;
  // Couleur unie (plans translucides)
  const VS_UNI = `#version 300 es
in vec3 aPos;
uniform mat4 uVP; uniform vec3 uCentre, uEchelle;
void main() { gl_Position = uVP * vec4((aPos - uCentre) * uEchelle, 1.0); }`;
  const FS_UNI = `#version 300 es
precision highp float;
uniform vec4 uCouleur;
out vec4 sortie;
void main() { sortie = uCouleur; }`;
  // Flèches des axes : un triangle à l'écran, pointe sur aPointe, dirigé selon aDir
  const VS_FLECHE = `#version 300 es
in vec2 aCoin; in vec3 aPointe; in vec3 aDir;
uniform mat4 uVP; uniform vec3 uCentre, uEchelle; uniform vec2 uEcran; uniform float uTaille;
void main() {
  vec4 p = uVP * vec4((aPointe - uCentre) * uEchelle, 1.0);
  vec4 q = uVP * vec4((aPointe - aDir - uCentre) * uEchelle, 1.0);
  vec2 sp = p.xy / p.w * uEcran * 0.5, sq = q.xy / q.w * uEcran * 0.5;
  vec2 d = sp - sq;
  float l = length(d);
  d = l > 1e-6 ? d / l : vec2(1.0, 0.0);
  vec2 nr = vec2(-d.y, d.x);
  vec2 off = (-d * aCoin.x + nr * aCoin.y) * uTaille;
  gl_Position = vec4(p.xy + off / (uEcran * 0.5) * p.w, p.z, p.w);
}`;
  // Points : disques à bord blanc
  const VS_POINT = `#version 300 es
in vec3 aPos; in vec4 aCouleur; in float aTaille;
uniform mat4 uVP; uniform vec3 uCentre, uEchelle; uniform float uDpr;
out vec4 vCouleur;
void main() {
  gl_Position = uVP * vec4((aPos - uCentre) * uEchelle, 1.0);
  gl_Position.z -= 0.002 * gl_Position.w;
  gl_PointSize = aTaille * uDpr;
  vCouleur = aCouleur;
}`;
  const FS_POINT = `#version 300 es
precision highp float;
in vec4 vCouleur;
out vec4 sortie;
void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float r = length(c);
  if (r > 1.0) discard;
  float bord = smoothstep(0.62, 0.72, r);
  sortie = vec4(mix(vCouleur.rgb, vec3(1.0), bord), vCouleur.a);
}`;

  function compilerProgramme(gl, vs, fs) {
    const sh = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    };
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}, a = {};
    const nu = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < nu; i++) { const inf = gl.getActiveUniform(p, i); u[inf.name] = gl.getUniformLocation(p, inf.name); }
    const na = gl.getProgramParameter(p, gl.ACTIVE_ATTRIBUTES);
    for (let i = 0; i < na; i++) { const inf = gl.getActiveAttrib(p, i); a[inf.name] = gl.getAttribLocation(p, inf.name); }
    return { p, u, a };
  }

  // ===========================================================================
  //  Le rendu
  // ===========================================================================
  function Rendu3D(canvas) {
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: false, preserveDrawingBuffer: true });
    if (!gl) throw new Error('webgl2');
    this.gl = gl;
    this.canvas = canvas;
    this.prog = {
      surface: compilerProgramme(gl, VS_SURFACE, FS_SURFACE),
      ligne: compilerProgramme(gl, VS_LIGNE, FS_LIGNE),
      uni: compilerProgramme(gl, VS_UNI, FS_UNI),
      fleche: compilerProgramme(gl, VS_FLECHE, FS_UNI),
      point: compilerProgramme(gl, VS_POINT, FS_POINT),
    };
    // quadrilatère d'un segment, triangle d'une flèche
    this.bufCoin = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bufCoin);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, -1, 1, -1, 1, 1, 0, -1, 1, 1, 0, 1]), gl.STATIC_DRAW);
    this.bufFlecheCoin = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bufFlecheCoin);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 2.6, 1, 2.6, -1]), gl.STATIC_DRAW);

    this.surface = null;          // { vao, n, … }
    this.surfaces = new Map();    // surfaces nommées : nom → { vao, n, bufs, style, centre }
    this.lignes = new Map();      // nom → { vao, n, style }
    this.plans = [];              // { vao, couleur }
    this.points = null;
    this.groupesFleches = new Map();
    this.boite = { min: [-1, -1, -1], max: [1, 1, 1] };
    this.centre = [0, 0, 0];
    this.echelle = [1, 1, 1];
    this.vue = { theta: 0.55, phi: 0.38, dist: 4.6, cible: [0, 0, 0] };
    this.styleSurface = {
      bas: hex('#E9C87D'), haut: hex('#0E8954'), alpha: 1, axeCouleur: 2,
      pas: [0, 0, 0], maille: hex('#0B4F33', 0.32), uni: 0,
      bande: [0, 0, 0], bandeActive: [0, 0, 0], cx: hex('#C0392B'), cy: hex('#2B6CB0'), cz: hex('#9C7414'),
      aplatir: 0, zPlan: 0, prepasse: false, voile: null,
    };
    this.fond = hex('#FFFFFF');
    this.dpr = 1;
    this.apresDessin = null;
    this.prevu = false;
    this.anim = null;
    this.redimensionner();
  }

  Rendu3D.prototype.redimensionner = function () {
    const r = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(r.width * this.dpr)), h = Math.max(1, Math.round(r.height * this.dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) { this.canvas.width = w; this.canvas.height = h; }
    this.largeur = r.width; this.hauteur = r.height;
    this.demander();
  };

  // boîte du monde et échelles d'affichage : la plus grande demi-étendue affichée vaut 1
  Rendu3D.prototype.definirBoite = function (boite, echelles) {
    this.boite = { min: boite.min.slice(), max: boite.max.slice() };
    this.centre = [0, 1, 2].map((i) => (boite.min[i] + boite.max[i]) / 2);
    // echelles : facteurs relatifs (1 = même échelle que x)
    const et = [0, 1, 2].map((i) => (boite.max[i] - boite.min[i]) / 2 * (echelles ? echelles[i] : 1));
    const m = Math.max(...et);
    this.echelle = [0, 1, 2].map((i) => (echelles ? echelles[i] : 1) / m);
    this.demander();
  };
  Rendu3D.prototype.versAffichage = function (p) {
    return [0, 1, 2].map((i) => (p[i] - this.centre[i]) * this.echelle[i]);
  };

  Rendu3D.prototype.creerMaillage = function (M) {
    const gl = this.gl;
    const P = this.prog.surface;
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const bp = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bp);
    gl.bufferData(gl.ARRAY_BUFFER, M.positions, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(P.a.aPos);
    gl.vertexAttribPointer(P.a.aPos, 3, gl.FLOAT, false, 0, 0);
    const bn = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bn);
    gl.bufferData(gl.ARRAY_BUFFER, M.normales, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(P.a.aNor);
    gl.vertexAttribPointer(P.a.aNor, 3, gl.FLOAT, false, 0, 0);
    const bi = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bi);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, M.indices, gl.STATIC_DRAW);
    const bufs = [bp, bn, bi];
    if (M.uv) {
      const bu = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, bu);
      gl.bufferData(gl.ARRAY_BUFFER, M.uv, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(P.a.aUV);
      gl.vertexAttribPointer(P.a.aUV, 2, gl.FLOAT, false, 0, 0);
      bufs.push(bu);
    } else if (P.a.aUV !== undefined && P.a.aUV >= 0) {
      gl.disableVertexAttribArray(P.a.aUV);
    }
    gl.bindVertexArray(null);
    // centre (monde) : ordre de dessin des surfaces translucides
    const c = [0, 0, 0], np = M.positions.length / 3;
    const pas = Math.max(1, Math.floor(np / 400));
    let k = 0;
    for (let i = 0; i < np; i += pas) { c[0] += M.positions[3 * i]; c[1] += M.positions[3 * i + 1]; c[2] += M.positions[3 * i + 2]; k++; }
    return { vao, n: M.indices.length, bufs, centre: c.map((v) => v / Math.max(1, k)), uv: !!M.uv };
  };
  Rendu3D.prototype.detruireMaillage = function (S) {
    const gl = this.gl;
    gl.deleteVertexArray(S.vao);
    S.bufs.forEach((b) => gl.deleteBuffer(b));
  };
  Rendu3D.prototype.definirSurface = function (M) {
    if (this.surface) { this.detruireMaillage(this.surface); this.surface = null; }
    if (!M || !M.indices.length) { this.demander(); return; }
    this.surface = this.creerMaillage(M);
    this.demander();
  };
  // Surfaces nommées, chacune avec son style :
  //   { couleur ('#hex' : couleur unie) ou bas / haut (dégradé selon axeCouleur), alpha,
  //     pas [px, py, pz] (maillage x, y, z = cte), pasUV [pu, pv] (maillage u, v = cte),
  //     maille ('#hex'), alphaMaille, couper (découpe par la boîte), uni (sans ombrage), decalage }
  Rendu3D.prototype.definirSurfaceNommee = function (nom, M, style) {
    const ancien = this.surfaces.get(nom);
    if (ancien) { this.detruireMaillage(ancien); this.surfaces.delete(nom); }
    if (!M || !M.indices || !M.indices.length) { this.demander(); return; }
    const S = this.creerMaillage(M);
    S.style = this.normaliserStyle(style || {});
    this.surfaces.set(nom, S);
    this.demander();
  };
  // changer seulement le style (sans refaire le maillage)
  Rendu3D.prototype.styleSurfaceNommee = function (nom, style) {
    const S = this.surfaces.get(nom);
    if (S) { S.style = this.normaliserStyle(Object.assign({}, S.style.brut, style)); this.demander(); }
  };
  Rendu3D.prototype.normaliserStyle = function (st) {
    const c = (v, d) => (typeof v === 'string' ? hex(v) : v || d);
    const bas = c(st.couleur || st.bas, hex('#E9C87D')), haut = c(st.couleur || st.haut, hex('#0E8954'));
    const r = {
      bas, haut, alpha: st.alpha === undefined ? 1 : st.alpha, axeCouleur: st.axeCouleur === undefined ? 2 : st.axeCouleur,
      pas: st.pas || [0, 0, 0], pasUV: st.pasUV || [0, 0],
      maille: hex(st.maille || '#0B4F33', st.alphaMaille === undefined ? 0.32 : st.alphaMaille),
      uni: st.uni || 0, couper: st.couper === undefined ? true : !!st.couper, decalage: st.decalage === undefined ? 1 : st.decalage,
      aplatir: st.aplatir || 0, zPlan: st.zPlan || 0, prepasse: !!st.prepasse, voile: st.voile || null,
    };
    Object.defineProperty(r, 'brut', { value: st });
    return r;
  };
  Rendu3D.prototype.retirerSurfaces = function (prefixe) {
    for (const nom of [...this.surfaces.keys()]) if (nom === prefixe || nom.startsWith(prefixe + ':')) this.definirSurfaceNommee(nom, null);
  };

  // Lignes : polylignes de points [x, y, z] (monde).
  // style : { couleur, largeur, cachee: 'tirets' | 'pale' | 'aucune', tirets (longueur en monde),
  //           couper (découpe par la boîte), devant (toujours visible), alpha }
  Rendu3D.prototype.definirLignes = function (nom, polylignes, style) {
    const gl = this.gl;
    const ancien = this.lignes.get(nom);
    if (ancien) { gl.deleteVertexArray(ancien.vao); gl.deleteBuffer(ancien.buf); this.lignes.delete(nom); }
    if (!polylignes || !polylignes.length) { this.demander(); return; }
    let nb = 0;
    for (const l of polylignes) nb += Math.max(0, l.length - 1);
    if (!nb) { this.demander(); return; }
    const data = new Float32Array(nb * 8);
    let k = 0;
    for (const l of polylignes) {
      let L = 0;
      for (let i = 0; i + 1 < l.length; i++) {
        const a = l[i], b = l[i + 1];
        // longueur dans l'espace d'affichage (pointillés réguliers)
        const da = this.versAffichage(a), db = this.versAffichage(b);
        const d = Math.hypot(db[0] - da[0], db[1] - da[1], db[2] - da[2]);
        data.set([a[0], a[1], a[2], b[0], b[1], b[2], L, L + d], k);
        L += d;
        k += 8;
      }
    }
    const P = this.prog.ligne;
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bufCoin);
    gl.enableVertexAttribArray(P.a.aCoin);
    gl.vertexAttribPointer(P.a.aCoin, 2, gl.FLOAT, false, 0, 0);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const attr = (nomA, taille, decal) => {
      gl.enableVertexAttribArray(P.a[nomA]);
      gl.vertexAttribPointer(P.a[nomA], taille, gl.FLOAT, false, 32, decal * 4);
      gl.vertexAttribDivisor(P.a[nomA], 1);
    };
    attr('aA', 3, 0); attr('aB', 3, 3); attr('aLA', 1, 6); attr('aLB', 1, 7);
    gl.bindVertexArray(null);
    this.lignes.set(nom, { vao, buf, n: nb, style: Object.assign({ couleur: '#333333', largeur: 2, cachee: 'tirets', couper: true, alpha: 1 }, style) });
    this.demander();
  };
  Rendu3D.prototype.retirerLignes = function (prefixe) {
    for (const nom of [...this.lignes.keys()]) if (nom === prefixe || nom.startsWith(prefixe + ':')) this.definirLignes(nom, null);
  };
  // les groupes de flèches « prefixe » et « prefixe:… »
  Rendu3D.prototype.retirerFleches = function (prefixe) {
    for (const nom of [...this.groupesFleches.keys()]) if (nom === prefixe || nom.startsWith(prefixe + ':')) this.definirFleches(nom, null);
  };

  // Plans : [{ axe, valeur, couleur, alpha }] (rectangle de la boîte)
  Rendu3D.prototype.definirPlans = function (plans) {
    const gl = this.gl;
    this.plans.forEach((p) => { gl.deleteVertexArray(p.vao); gl.deleteBuffer(p.buf); });
    this.plans = [];
    for (const pl of plans || []) {
      const { min, max } = this.boite;
      const i = pl.axe, [a, b] = [[1, 2], [0, 2], [0, 1]][i];
      const coin = (sa, sb) => { const p = [0, 0, 0]; p[i] = pl.valeur; p[a] = sa ? max[a] : min[a]; p[b] = sb ? max[b] : min[b]; return p; };
      const pts = [coin(0, 0), coin(1, 0), coin(1, 1), coin(0, 0), coin(1, 1), coin(0, 1)].flat();
      const vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pts), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(this.prog.uni.a.aPos);
      gl.vertexAttribPointer(this.prog.uni.a.aPos, 3, gl.FLOAT, false, 0, 0);
      gl.bindVertexArray(null);
      this.plans.push({ vao, buf, couleur: hex(pl.couleur, pl.alpha === undefined ? 0.16 : pl.alpha), pl });
    }
    this.demander();
  };

  // Flèches : groupes nommés de [{ pointe: [x,y,z], dir: [dx,dy,dz] (monde) }], d'une couleur chacun
  // (opts.devant : toujours visibles, par-dessus les surfaces)
  Rendu3D.prototype.definirFleches = function (nom, fleches, couleur, taille, opts) {
    const gl = this.gl;
    const ancien = this.groupesFleches.get(nom);
    if (ancien) { gl.deleteVertexArray(ancien.vao); gl.deleteBuffer(ancien.buf); this.groupesFleches.delete(nom); }
    if (!fleches || !fleches.length) { this.demander(); return; }
    const P = this.prog.fleche;
    const data = new Float32Array(fleches.length * 6);
    fleches.forEach((f, k) => data.set([...f.pointe, ...f.dir], k * 6));
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bufFlecheCoin);
    gl.enableVertexAttribArray(P.a.aCoin);
    gl.vertexAttribPointer(P.a.aCoin, 2, gl.FLOAT, false, 0, 0);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(P.a.aPointe);
    gl.vertexAttribPointer(P.a.aPointe, 3, gl.FLOAT, false, 24, 0);
    gl.vertexAttribDivisor(P.a.aPointe, 1);
    gl.enableVertexAttribArray(P.a.aDir);
    gl.vertexAttribPointer(P.a.aDir, 3, gl.FLOAT, false, 24, 12);
    gl.vertexAttribDivisor(P.a.aDir, 1);
    gl.bindVertexArray(null);
    this.groupesFleches.set(nom, { vao, buf, n: fleches.length, couleur: hex(couleur || '#4D4D4D'), taille: taille || 4.2, devant: !!(opts && opts.devant) });
    this.demander();
  };

  // Points : [{ p, couleur, taille }]
  Rendu3D.prototype.definirPoints = function (points) {
    const gl = this.gl;
    if (this.points) { gl.deleteVertexArray(this.points.vao); gl.deleteBuffer(this.points.buf); this.points = null; }
    if (!points || !points.length) { this.demander(); return; }
    const P = this.prog.point;
    const data = new Float32Array(points.length * 8);
    points.forEach((q, k) => data.set([...q.p, ...hex(q.couleur || '#C0392B'), q.taille || 9], k * 8));
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(P.a.aPos);
    gl.vertexAttribPointer(P.a.aPos, 3, gl.FLOAT, false, 32, 0);
    gl.enableVertexAttribArray(P.a.aCouleur);
    gl.vertexAttribPointer(P.a.aCouleur, 4, gl.FLOAT, false, 32, 12);
    gl.enableVertexAttribArray(P.a.aTaille);
    gl.vertexAttribPointer(P.a.aTaille, 1, gl.FLOAT, false, 32, 28);
    gl.bindVertexArray(null);
    this.points = { vao, buf, n: points.length };
    this.demander();
  };

  // ---------------------------------------------------------------------------
  //  Caméra
  // ---------------------------------------------------------------------------
  Rendu3D.prototype.matrices = function () {
    const v = this.vue;
    const cp = Math.cos(v.phi), sp = Math.sin(v.phi);
    const dir = [cp * Math.cos(v.theta), cp * Math.sin(v.theta), sp];
    const oeil = [v.cible[0] + v.dist * dir[0], v.cible[1] + v.dist * dir[1], v.cible[2] + v.dist * dir[2]];
    const haut = Math.abs(sp) > 0.999 ? [-Math.cos(v.theta) * Math.sign(sp), -Math.sin(v.theta) * Math.sign(sp), 0] : [0, 0, 1];
    const V = M4.regarder(oeil, v.cible, haut);
    const P = M4.perspective(28 * Math.PI / 180, this.largeur / Math.max(1, this.hauteur), 0.05, 100);
    // lumières liées à la caméra : principale en haut à gauche, d'appoint à droite
    const avant = norm(sous(oeil, v.cible));
    const droite = norm(vect(haut, avant));
    const hautV = vect(avant, droite);
    const L1 = norm([0, 1, 2].map((i) => 0.75 * avant[i] + 0.55 * hautV[i] - 0.35 * droite[i]));
    const L2 = norm([0, 1, 2].map((i) => 0.6 * avant[i] - 0.2 * hautV[i] + 0.7 * droite[i]));
    return { VP: M4.mul(P, V), oeil, L1, L2 };
  };
  // monde → pixels CSS du canevas (null si derrière la caméra)
  Rendu3D.prototype.projeter = function (p, mat) {
    mat = mat || this.dernieresMatrices || this.matrices();
    const d = this.versAffichage(p);
    const m = mat.VP;
    const x = m[0] * d[0] + m[4] * d[1] + m[8] * d[2] + m[12];
    const y = m[1] * d[0] + m[5] * d[1] + m[9] * d[2] + m[13];
    const w = m[3] * d[0] + m[7] * d[1] + m[11] * d[2] + m[15];
    if (w <= 0) return null;
    return { x: (x / w * 0.5 + 0.5) * this.largeur, y: (0.5 - y / w * 0.5) * this.hauteur };
  };

  // rayon (dans l'espace d'affichage) sous le pixel (px, py) du canevas (pixels CSS)
  Rendu3D.prototype.rayon = function (px, py) {
    const mat = this.dernieresMatrices || this.matrices();
    const inv = inverser(mat.VP);
    if (!inv) return null;
    const nx = px / this.largeur * 2 - 1, ny = 1 - py / this.hauteur * 2;
    const point = (z) => {
      const x = inv[0] * nx + inv[4] * ny + inv[8] * z + inv[12];
      const y = inv[1] * nx + inv[5] * ny + inv[9] * z + inv[13];
      const zz = inv[2] * nx + inv[6] * ny + inv[10] * z + inv[14];
      const w = inv[3] * nx + inv[7] * ny + inv[11] * z + inv[15];
      return [x / w, y / w, zz / w];
    };
    const a = point(-1), b = point(1);
    return { origine: a, dir: norm(sous(b, a)) };
  };
  // affichage → monde
  Rendu3D.prototype.versMonde = function (d) {
    return [0, 1, 2].map((i) => d[i] / this.echelle[i] + this.centre[i]);
  };

  Rendu3D.prototype.demander = function () {
    if (this.prevu) return;
    this.prevu = true;
    requestAnimationFrame((t) => { this.prevu = false; this.dessiner(t); });
  };
  // transition animée de la vue
  Rendu3D.prototype.allerVers = function (cible, duree) {
    const depart = Object.assign({}, this.vue, { cible: this.vue.cible.slice() });
    // le plus court chemin en theta
    let dth = cible.theta - depart.theta;
    dth = ((dth + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    const fin = { theta: depart.theta + dth, phi: cible.phi, dist: cible.dist === undefined ? depart.dist : cible.dist, cible: cible.cible || [0, 0, 0] };
    if (!duree) { this.vue = fin; this.finAnim = null; this.demander(); return; }
    // la fin de l'animation reste accessible (la distance est ajustée si la vue change de forme en route)
    this.finAnim = fin;
    const t0 = performance.now();
    this.anim = (t) => {
      const u = Math.min(1, (t - t0) / duree), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      this.vue = {
        theta: depart.theta + (fin.theta - depart.theta) * e, phi: depart.phi + (fin.phi - depart.phi) * e,
        dist: depart.dist + (fin.dist - depart.dist) * e, cible: [0, 1, 2].map((i) => depart.cible[i] + (fin.cible[i] - depart.cible[i]) * e),
      };
      if (u >= 1) this.anim = null;
    };
    this.demander();
  };

  // ---------------------------------------------------------------------------
  //  Dessin
  // ---------------------------------------------------------------------------
  Rendu3D.prototype.dessiner = function (t) {
    const gl = this.gl;
    if (this.anim) this.anim(t || performance.now());
    if (this.surAnimation) this.surAnimation(t || performance.now());
    if (this.avantDessin) this.avantDessin(t || performance.now());
    const mat = this.matrices();
    this.dernieresMatrices = mat;
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clearColor(this.fond[0], this.fond[1], this.fond[2], 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    const communs = (P) => {
      gl.uniformMatrix4fv(P.u.uVP, false, mat.VP);
      gl.uniform3fv(P.u.uCentre, this.centre);
      gl.uniform3fv(P.u.uEchelle, this.echelle);
    };
    const S0 = this.styleSurface;
    // toutes les surfaces à dessiner : la principale (style commun) et les surfaces nommées
    const liste = [];
    if (this.surface) liste.push({ M: this.surface, st: Object.assign({ couper: true, pasUV: [0, 0], decalage: 1 }, S0) });
    for (const M of this.surfaces.values()) liste.push({ M, st: M.style });
    const opaques = liste.filter((e) => e.st.alpha >= 0.999);
    const translucides = liste.filter((e) => e.st.alpha < 0.999);
    const surfaceOpaque = opaques.length > 0;

    // 1. surfaces opaques (écrivent la profondeur), légèrement repoussées pour les traces posées dessus
    const dessinerSurface = (alpha, E, profondeur) => {
      const S = E.st;
      const P = this.prog.surface;
      gl.useProgram(P.p);
      communs(P);
      gl.uniform3fv(P.u.uBMin, this.boite.min);
      gl.uniform3fv(P.u.uBMax, this.boite.max);
      gl.uniform3fv(P.u.uOeil, mat.oeil);
      gl.uniform3fv(P.u.uL1, mat.L1);
      gl.uniform3fv(P.u.uL2, mat.L2);
      gl.uniform3fv(P.u.uBas, S.bas.slice(0, 3));
      gl.uniform3fv(P.u.uHaut, S.haut.slice(0, 3));
      gl.uniform1f(P.u.uAlpha, alpha);
      gl.uniform1f(P.u.uUni, S.uni);
      gl.uniform1i(P.u.uAxeCouleur, S.axeCouleur);
      gl.uniform3fv(P.u.uPas, S.pas);
      gl.uniform4fv(P.u.uCouleurMaille, S.maille);
      gl.uniform3fv(P.u.uBande, S.bande || [0, 0, 0]);
      gl.uniform3fv(P.u.uBandeActive, S.bandeActive || [0, 0, 0]);
      gl.uniform3fv(P.u.uCX, (S.cx || S0.cx).slice(0, 3));
      gl.uniform3fv(P.u.uCY, (S.cy || S0.cy).slice(0, 3));
      gl.uniform3fv(P.u.uCZ, (S.cz || S0.cz).slice(0, 3));
      gl.uniform2fv(P.u.uPasUV, S.pasUV || [0, 0]);
      gl.uniform1i(P.u.uCouper, S.couper ? 1 : 0);
      gl.uniform1f(P.u.uAplatir, S.aplatir || 0);
      gl.uniform1f(P.u.uZPlan, S.zPlan || 0);
      // la coupe par un plan vertical (surfaces translucides avec « prepasse » seulement)
      const vo = S.prepasse && S.voile;
      if (vo) {
        const [nx, ny] = vo.normale, ec = this.echelle, c = this.centre;
        gl.uniform4f(P.u.uVoile, nx / ec[0], ny / ec[1], nx * (c[0] - vo.point[0]) + ny * (c[1] - vo.point[1]), vo.alpha);
      } else gl.uniform4f(P.u.uVoile, 0, 0, 0, -1);
      gl.uniform1i(P.u.uProfondeur, profondeur ? 1 : 0);
      if (!E.M.uv && P.a.aUV >= 0) gl.vertexAttrib2f(P.a.aUV, 0, 0);
      gl.bindVertexArray(E.M.vao);
      gl.drawElements(gl.TRIANGLES, E.M.n, gl.UNSIGNED_INT, 0);
      gl.bindVertexArray(null);
    };
    if (surfaceOpaque) {
      gl.enable(gl.POLYGON_OFFSET_FILL);
      for (const E of opaques) {
        gl.polygonOffset(1.5 * E.st.decalage, 2 * E.st.decalage);
        dessinerSurface(1, E);
      }
      gl.disable(gl.POLYGON_OFFSET_FILL);
    }

    // 1 bis. plans translucides (du plus loin au plus proche)
    if (this.plans.length) {
      const P = this.prog.uni;
      gl.useProgram(P.p);
      communs(P);
      gl.depthMask(false);
      const dist = (pl) => {
        const c = this.versAffichage(pl.pl.axe === 0 ? [pl.pl.valeur, this.centre[1], this.centre[2]] : pl.pl.axe === 1 ? [this.centre[0], pl.pl.valeur, this.centre[2]] : [this.centre[0], this.centre[1], pl.pl.valeur]);
        return -Math.hypot(c[0] - mat.oeil[0], c[1] - mat.oeil[1], c[2] - mat.oeil[2]);
      };
      [...this.plans].sort((a, b) => dist(a) - dist(b)).forEach((pl) => {
        gl.uniform4fv(P.u.uCouleur, pl.couleur);
        gl.bindVertexArray(pl.vao);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      });
      gl.bindVertexArray(null);
      gl.depthMask(true);
    }

    // 2. lignes visibles, puis parties cachées (pointillé ou pâle)
    const dessinerLignes = (cachees) => {
      const P = this.prog.ligne;
      gl.useProgram(P.p);
      communs(P);
      gl.uniform2f(P.u.uEcran, this.canvas.width, this.canvas.height);
      gl.uniform3fv(P.u.uBMin, this.boite.min);
      gl.uniform3fv(P.u.uBMax, this.boite.max);
      for (const L of this.lignes.values()) {
        const st = L.style;
        if (cachees && (st.cachee === 'aucune' || st.devant)) continue;
        if (!cachees && st.devant) continue;
        const c = hex(st.couleur, st.alpha);
        if (cachees) {
          if (st.cachee === 'pale') c[3] *= 0.3;
          else c[3] *= 0.75;
        }
        gl.uniform4fv(P.u.uCouleur, c);
        gl.uniform1f(P.u.uLargeur, (cachees ? Math.max(1, st.largeur * 0.75) : st.largeur) * this.dpr);
        gl.uniform1f(P.u.uDecalage, st.decalage === undefined ? 0.0006 : st.decalage);
        gl.uniform1f(P.u.uTirets, cachees && st.cachee === 'tirets' ? 1 / (st.tirets || 0.045) : (st.pointille ? 1 / st.pointille : 0));
        gl.uniform1i(P.u.uCouper, st.couper ? 1 : 0);
        gl.bindVertexArray(L.vao);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, L.n);
      }
      gl.bindVertexArray(null);
    };
    gl.depthMask(true);
    dessinerLignes(false);
    if (surfaceOpaque) {
      gl.depthFunc(gl.GREATER);
      gl.depthMask(false);
      dessinerLignes(true);
      gl.depthFunc(gl.LEQUAL);
      gl.depthMask(true);
    }
    // flèches (axes, chemins) ; celles « devant » après les surfaces translucides
    const dessinerFleches = (devant) => {
      const P = this.prog.fleche;
      gl.useProgram(P.p);
      communs(P);
      gl.uniform2f(P.u.uEcran, this.canvas.width, this.canvas.height);
      for (const F of this.groupesFleches.values()) {
        if (!!F.devant !== devant) continue;
        gl.uniform1f(P.u.uTaille, F.taille * this.dpr);
        gl.uniform4fv(P.u.uCouleur, F.couleur);
        gl.bindVertexArray(F.vao);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, 3, F.n);
      }
      gl.bindVertexArray(null);
    };
    if (this.groupesFleches.size) dessinerFleches(false);

    // 3. surfaces translucides : de la plus loin à la plus proche, faces arrière puis avant,
    //    sans écrire la profondeur. Avec « prepasse », seule la couche la plus proche de la
    //    surface est dessinée (une passe de profondeur d'abord) : ce qui est derrière elle est
    //    voilé selon son opacité, ce qui est devant reste net, et ses propres replis ne se
    //    mélangent pas dans le désordre.
    if (translucides.length) {
      const dist = (E) => {
        const c = this.versAffichage(E.M.centre);
        return -Math.hypot(c[0] - mat.oeil[0], c[1] - mat.oeil[1], c[2] - mat.oeil[2]);
      };
      translucides.sort((a, b) => dist(a) - dist(b));
      gl.depthMask(false);
      gl.enable(gl.CULL_FACE);
      for (const E of translucides) {
        if (E.st.prepasse) {
          gl.disable(gl.CULL_FACE);
          gl.depthMask(true);
          gl.colorMask(false, false, false, false);
          dessinerSurface(E.st.alpha, E, true);
          gl.colorMask(true, true, true, true);
          gl.depthMask(false);
          dessinerSurface(E.st.alpha, E);
          gl.enable(gl.CULL_FACE);
          continue;
        }
        gl.cullFace(gl.FRONT); dessinerSurface(E.st.alpha, E);
        gl.cullFace(gl.BACK); dessinerSurface(E.st.alpha, E);
      }
      gl.disable(gl.CULL_FACE);
      gl.depthMask(true);
    }

    // 5. lignes toujours devant (étiquettes, repères)
    {
      const P = this.prog.ligne;
      gl.useProgram(P.p);
      communs(P);
      gl.uniform2f(P.u.uEcran, this.canvas.width, this.canvas.height);
      gl.uniform3fv(P.u.uBMin, this.boite.min);
      gl.uniform3fv(P.u.uBMax, this.boite.max);
      gl.disable(gl.DEPTH_TEST);
      for (const L of this.lignes.values()) {
        if (!L.style.devant) continue;
        gl.uniform4fv(P.u.uCouleur, hex(L.style.couleur, L.style.alpha));
        gl.uniform1f(P.u.uLargeur, L.style.largeur * this.dpr);
        gl.uniform1f(P.u.uDecalage, 0);
        gl.uniform1f(P.u.uTirets, L.style.pointille ? 1 / L.style.pointille : 0);
        gl.uniform1i(P.u.uCouper, L.style.couper ? 1 : 0);
        gl.bindVertexArray(L.vao);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, L.n);
      }
      gl.bindVertexArray(null);
      if (this.groupesFleches.size) dessinerFleches(true);
      gl.enable(gl.DEPTH_TEST);
    }

    // 6. points
    if (this.points) {
      const P = this.prog.point;
      gl.useProgram(P.p);
      communs(P);
      gl.uniform1f(P.u.uDpr, this.dpr);
      gl.disable(gl.DEPTH_TEST);
      gl.bindVertexArray(this.points.vao);
      gl.drawArrays(gl.POINTS, 0, this.points.n);
      gl.bindVertexArray(null);
      gl.enable(gl.DEPTH_TEST);
    }

    if (this.apresDessin) this.apresDessin(mat);
    if (this.anim || this.surAnimation) this.demander();
  };

  Rendu3D.hex = hex;
  racine.Rendu3D = Rendu3D;
})(typeof window !== 'undefined' ? window : globalThis);
