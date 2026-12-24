/*
 * FoilShaders — les programmes de la carte graphique (GLSL). js/render.js les compile et leur donne leurs valeurs.
 * ------------------------------------------------------------------
 * Écrits en GLSL ES 1.00 ; en WebGL 2, js/render.js les traduit en 3.00 (in, out, texture). Tout l'éclairage se calcule en lumière
 * linéaire ; la conversion pour l'écran se fait à la fin (FS_FINAL), ou à la sortie de chaque programme quand le rendu est direct (DIRECT).
 *
 * Drapeaux : HQ rendu complet ; DIRECT pas d'image intermédiaire ; OMBRES ombres portées du rider ; CUBE8 ciel gardé sur 8 bits ;
 * INST géométrie répétée ; TEXV textures lisibles par les sommets ; LIEU une destination réelle (fond, rivage, abri).
 */
(function (root) {
  'use strict';
  var NONDE = 7;                      // 3 ondes de houle + 4 ondes de clapot (comme le moteur physique)

  var COMMUN = [
    '#define PI 3.14159265',
    'vec3 lin(vec3 c){ return c*(c*(c*0.305306011 + 0.682171111) + 0.012522878); }',
    'vec3 ecran(vec3 c){ c = max(c, 0.0); return max(1.055*pow(c, vec3(0.4166667)) - 0.055, 0.0); }',
    // courbe de film (approximation d\'ACES par K. Narkowicz) : les hautes lumières se tassent au lieu de saturer
    'vec3 film(vec3 x){ return clamp((x*(2.51*x + 0.03))/(x*(2.43*x + 0.59) + 0.14), 0.0, 1.0); }',
    'float carre(float x){ return x*x; }'
  ].join('\n');
  var SORTIE = [
    '#ifdef DIRECT',
    'uniform float uExpo;',
    'void sortie(vec3 c, float a){ gl_FragColor = vec4(ecran(film(c*uExpo)), a); }',
    '#else',
    'void sortie(vec3 c, float a){ gl_FragColor = vec4(min(max(vec3(0.0), c), vec3(48.0)), a); }',
    '#endif'
  ].join('\n');

  // ------------------------------------------------------------------
  // L'air. Diffusion simple de la lumière du soleil par l'air (Rayleigh) et la brume (Mie), avec une part de diffusions multiples ;
  // épaisseurs optiques verticales uTR et uTM (r, v, b). La même fonction est écrite dans js/render.js pour la lumière ambiante.
  // ------------------------------------------------------------------
  var CIEL = [
    'uniform vec3 uSol; uniform vec3 uTR; uniform vec3 uTM; uniform vec3 uTv; uniform float uEo;',
    'float masse(float s){ return 1.0/(s + 0.15*pow(max(93.885 - degrees(acos(clamp(s, 0.0, 1.0))), 0.5), -1.253)); }',
    'vec3 ciel(vec3 d){',
    '  float s = max(d.y, 0.0), mu = dot(d, uSol), g = 0.76;',
    '  vec3 t = uTR + uTM, ext = 1.0 - exp(-t*masse(s));',
    '  float pr = 0.0596831*(1.0 + mu*mu), pm = 0.1193662*(1.0 - g*g)/(2.0 + g*g)*(1.0 + mu*mu)/pow(1.0 + g*g - 2.0*g*mu, 1.5);',
    '  vec3 di = (uTR*pr + uTM*(mix(0.92, 0.55, smoothstep(0.0, 0.6, s))*min(pm, 1.6)))/t, ms = vec3(0.043, 0.053, 0.073)*mix(uTR/t, vec3(1.0), 0.45);',
    '  return uEo*mix(pow(uTv, vec3(0.70)), pow(uTv, vec3(0.45)), smoothstep(0.0, 0.5, s))*(di + ms)*ext;',
    '}'
  ].join('\n');
  // lecture du ciel cuit dans un cube (avec nuages), et perspective aérienne : au loin, les choses prennent la couleur de l'horizon
  var AIR = [
    CIEL,
    'uniform samplerCube uCiel; uniform vec3 uBr;',
    '#ifdef GL3',
    '#define cubeNiv(t, d, n) textureLod(t, d, n)',
    '#else',
    '#define cubeNiv(t, d, n) textureCube(t, d, n)',
    '#endif',
    '#ifdef CUBE8',
    'vec3 lireCube(vec4 c){ return c.rgb*c.rgb*4.0; }',
    '#else',
    'vec3 lireCube(vec4 c){ return c.rgb; }',
    '#endif',
    'vec3 brume(vec3 c, vec3 d, float dist, float y){',
    '  float h = max(y, 1.0)/1500.0, k = (1.0 - exp(-h))/h;',
    '  vec3 f = exp(-uBr*(dist*k));',
    '  return c*f + ciel(normalize(vec3(d.x, 0.015 + 0.5*max(d.y, 0.0), d.z)))*(1.0 - f);',
    '}'
  ].join('\n');

  // ombres portées par le rider, la wing et la planche (carte d'ombre) ; ailleurs, 1
  var OMBRE = [
    '#ifdef OMBRES',
    'uniform highp sampler2DShadow uOmb; uniform mat4 uOmbM; uniform float uOmbPx;',
    'float ombre(vec3 p, float biais){',
    '  vec3 q = (uOmbM*vec4(p, 1.0)).xyz*0.5 + 0.5;',
    '  vec2 b = abs(q.xy - 0.5); if (max(b.x, b.y) > 0.495) return 1.0;',
    '  q.z = min(q.z, 0.9995) - biais; float s = 0.0;',
    '  for (int i = 0; i < 4; i++) { float a = float(i)*1.5708 + 0.6; s += texture(uOmb, vec3(q.xy + vec2(cos(a), sin(a))*uOmbPx, q.z)); }',
    '  return (s + texture(uOmb, q))/5.0;',
    '}',
    '#else',
    'float ombre(vec3 p, float biais){ return 1.0; }',
    '#endif'
  ].join('\n');

  // ------------------------------------------------------------------
  // Le corps du rider : chaque sommet suit jusqu'à quatre os (aOs, aPds) ; uOs : trois lignes de matrice par os (js/corps.js)
  // ------------------------------------------------------------------
  var OS = [
    '#ifdef OS',
    'attribute vec4 aOs; attribute vec4 aPds; uniform vec4 uOs[78];',
    'void plier(inout vec3 p, inout vec3 n){',
    '  ivec4 b = ivec4(aOs*3.0 + 0.5); vec4 q = vec4(p, 1.0);',
    '  vec4 x = uOs[b.x]*aPds.x + uOs[b.y]*aPds.y + uOs[b.z]*aPds.z + uOs[b.w]*aPds.w;',
    '  vec4 y = uOs[b.x + 1]*aPds.x + uOs[b.y + 1]*aPds.y + uOs[b.z + 1]*aPds.z + uOs[b.w + 1]*aPds.w;',
    '  vec4 z = uOs[b.x + 2]*aPds.x + uOs[b.y + 2]*aPds.y + uOs[b.z + 2]*aPds.z + uOs[b.w + 2]*aPds.w;',
    '  p = vec3(dot(x, q), dot(y, q), dot(z, q)); n = vec3(dot(x.xyz, n), dot(y.xyz, n), dot(z.xyz, n));',
    '}',
    '#endif'
  ].join('\n');

  // ------------------------------------------------------------------
  // Objets : décors, rider, matériel. uMat = (reflet, rugosité, translucidité, grain)
  // ------------------------------------------------------------------
  var VS_OBJ = [
    'attribute vec3 aPos; attribute vec3 aNor; attribute vec4 aCol;',
    OS,
    '#ifdef OS',
    'uniform vec3 uPal[13]; uniform vec4 uMats[5]; varying vec4 vMat;',      // aCol : (matière, occlusion, groupe) ; une couleur par matière, un uMat par groupe
    '#endif',
    '#ifdef INST',
    'attribute vec4 aI0; attribute vec4 aI1;',                    // (x, y, z, taille), (cos, sin de la rotation, teinte, lumière du soleil)
    '#endif',
    'uniform mat4 uVP; uniform mat4 uModel; uniform vec4 uTint; uniform vec3 uVent;',
    'varying vec3 vNor; varying vec4 vCol; varying vec3 vW; varying vec3 vObj; varying float vVis;',
    COMMUN,
    'void main(){',
    '  vec3 p = aPos, n = aNor; vObj = aPos; vVis = 1.0;',
    '#ifdef OS',
    '  plier(p, n); vCol = vec4(lin(uPal[int(aCol.x + 0.5)])*(0.22 + 0.78*aCol.y/255.0), 1.0)*uTint; vMat = uMats[int(aCol.z + 0.5)];',
    '#ifdef SOI',                                                                              // la peau, de près : dans les creux, l\'ombre est chaude
    '  if (abs(aCol.z - 2.0) < 0.5) vCol.rgb = lin(uPal[int(aCol.x + 0.5)])*mix(vec3(0.50, 0.17, 0.12), vec3(1.0), pow(aCol.y/255.0, 1.4));',
    '#endif',
    '#else',
    '  vCol = vec4(lin(aCol.rgb), aCol.a)*uTint;',
    '#endif',
    '#ifdef INST',
    '  p.xz += uVent.xy*p.y*p.y*0.0035*sin(uVent.z*1.7 + aI0.x*0.13 + aI0.z*0.09);',      // les arbres bougent un peu dans le vent
    '  p = vec3(p.x*aI1.x - p.z*aI1.y, p.y, p.x*aI1.y + p.z*aI1.x)*aI0.w + aI0.xyz; n = vec3(n.x*aI1.x - n.z*aI1.y, n.y, n.x*aI1.y + n.z*aI1.x);',
    '  vCol.rgb *= mix(vec3(0.92, 1.02, 1.04), vec3(1.58, 1.44, 1.12), aI1.z); vVis = aI1.w;',
    '#endif',
    '  vec4 w = uModel*vec4(p, 1.0); vW = w.xyz; vNor = mat3(uModel[0].xyz, uModel[1].xyz, uModel[2].xyz)*n; gl_Position = uVP*w;',
    '}'
  ].join('\n');
  var FS_OBJ = [
    'varying vec3 vNor; varying vec4 vCol; varying vec3 vW; varying vec3 vObj; varying float vVis;',
    '#ifdef OS',
    'varying vec4 vMat;',
    '#define uMat vMat',
    '#else',
    'uniform vec4 uMat;',
    '#endif',
    'uniform vec3 uEsol; uniform vec3 uHaut; uniform vec3 uBas; uniform vec3 uCam; uniform vec3 uEauR;',
    'uniform float uWaterY; uniform float uUnlit; uniform sampler2D uTex;',
    '#ifdef HQ',
    'uniform samplerCube uEnv;',
    '#endif',
    '#ifdef SOI',
    'uniform vec4 uEauP;',                                                                      // la surface de l\'eau autour du joueur, comme un plan
    '#endif',
    COMMUN, SORTIE, AIR, OMBRE,
    'void main(){',
    '#ifdef SOI',
    '  if (vW.y < dot(uEauP.xyz, vec3(vW.x, vW.z, 1.0))) discard;',                             // vu par les yeux du rider : ce qui est sous l\'eau ne se dessine pas par-dessus elle
    '#endif',
    '  vec3 tc = uCam - vW; float dist = length(tc); vec3 V = tc/max(dist, 0.001);',
    '  vec3 n = normalize(vNor);',
    '#ifndef INST',
    '#ifdef GL3',                                                                            // la face vue : celle que montre la géométrie, dans quelque sens qu\'elle ait été décrite
    '  vec3 ng = cross(dFdx(vW), dFdy(vW)); if (dot(ng, V) < 0.0) ng = -ng; if (dot(n, ng) < 0.0) n = -n;',
    '#else',
    '  if (dot(n, V) < -0.05) n = -n;',
    '#endif',
    '  if (uMat.w > 0.0) { vec3 g = texture2D(uTex, vObj.xz*1.7 + vObj.y*0.9).rga - 0.5; n = normalize(n + uMat.w*g); }',      // le grain : néoprène, toile froissée
    '#ifdef SOI',                                                                              // ce que l\'on ne voit que de près
    '#ifdef OS',
    '  { vec3 g = texture2D(uTex, vObj.xy*9.0 + vObj.z*vec2(7.0, 5.0)).rga - 0.5; n = normalize(n + (uMat.w > 0.0 ? 0.20 : 0.09)*g); }',      // la maille du néoprène, le grain de la peau
    '#else',
    '  if (uMat.z > 0.5) { vec3 g = texture2D(uTex, vec2(vObj.x*0.31, vObj.z*1.7)).rga - 0.5; n = normalize(n + 0.13*g); }',                  // la toile, tendue, garde de longs plis
    '#endif',
    '#endif',
    '  vec3 vc = max(vCol.rgb, vec3(0.0)), teinte = vc;',
    '#ifdef SOI',
    '#ifdef OS',
    '  if (uMat.w <= 0.0 && uMat.z > 0.1) teinte *= mix(vec3(0.93, 0.80, 0.76), vec3(1.06, 1.05, 1.04), smoothstep(0.30, 0.66, texture2D(uTex, vObj.xy*2.3 + vObj.z*1.7).a));',      // la peau n\'est pas unie
    '#else',
    '#ifdef GL3',
    '  if (uMat.z > 0.5) { vec2 q = vObj.xz/0.0085, w = fwidth(q), g = abs(fract(q) - 0.5); float a = 1.0 - smoothstep(0.18, 0.75, max(w.x, w.y)); g = smoothstep(vec2(0.42) - w, vec2(0.46), g); teinte *= 1.0 - 0.16*a*max(g.x, g.y); }',      // les fils du ripstop
    '#endif',
    '#endif',
    '#endif',
    '  if (uMat.w < 0.0) { vec2 q = vObj.xz + vObj.y*vec2(0.71, 0.43); float pr = clamp(1.2 - dist/160.0, 0.0, 1.0); teinte *= 1.0 - uMat.w*(0.9*(texture2D(uTex, q*0.027).a - 0.5) + pr*(0.7*(texture2D(uTex, q*0.19).a - 0.5) + 0.7*(texture2D(uTex, q*1.31 + 0.37).a - 0.5))); }',      // matières brutes : herbe, bois, crépi
    '#else',
    '  if (dot(n, V) < -0.2) n = -n; vec3 vc = max(vCol.rgb, vec3(0.0)), teinte = vc;',
    '#endif',
    '  float nl = dot(n, uSol), om = ombre(vW + n*0.012 + uSol*(0.09*uMat.z), 0.0012)*vVis;',
    '  vec3 amb = mix(uBas, uHaut, 0.5 + 0.5*n.y);',
    '  vec3 lum = amb + uEsol*(max(nl, 0.0)*om);',
    '#ifdef OS',                                                                               // les personnages : une lumière d'appoint, comme un réflecteur à côté de l'appareil. À contre-jour, on voit encore le modelé
    '#ifdef SOI',
    '  lum += (uHaut*0.38 + uEsol*0.045)*(0.25 + 0.75*max(dot(n, V), 0.0));',                   // (ses propres bras n\'en ont presque pas besoin)
    '#else',
    '  lum += (uHaut*0.85 + uEsol*0.14)*(0.25 + 0.75*max(dot(n, V), 0.0));',
    '#endif',
    '#endif',
    '  vec3 c = teinte*lum;',
    '  c += vc*sqrt(vc)*uEsol*(uMat.z*max(-nl, 0.0)*om);',                        // lumière à travers la toile
    '  float sous = clamp((uWaterY - vW.y)*0.9, 0.0, 1.0), lui = 1.0 - 0.85*clamp(sous*12.0, 0.0, 1.0);',      // sous l\'eau, ni reflets ni éclats
    '  float nv = max(dot(n, V), 0.0), F = 0.04 + 0.96*pow(max(1.0 - nv, 0.0), 5.0);',
    '  vec3 H = normalize(uSol + V); float nh = max(dot(n, H), 0.0), a2 = carre(carre(uMat.y)), D = a2/(PI*carre(nh*nh*(a2 - 1.0) + 1.0));',
    '  c += uEsol*(min(D, 30.0)*0.25*PI*uMat.x*0.045*step(0.0, nl)*om/max(nv*0.6 + 0.4, 0.1))*(lui*smoothstep(0.0, 0.1, nl));',
    '#ifdef HQ',
    '  vec3 R = reflect(-V, n); c += lireCube(cubeNiv(uEnv, vec3(R.x, abs(R.y), R.z), 0.6 + 6.0*uMat.y))*(F*uMat.x*lui)*(0.35 + 0.65*step(0.0, R.y));',
    '#else',
    '  c += amb*(F*uMat.x*lui);',
    '#endif',
    '  c = mix(c, vc, uUnlit);',
    '  c = mix(c, c*vec3(0.25, 0.62, 0.68) + uEauR*(uEsol*0.7 + uHaut), sous*0.85*(1.0 - uUnlit));',                                 // et la couleur se perd
    '  c = brume(c, -V, dist, max(vW.y, uCam.y));',
    '  sortie(c, vCol.a);',
    '}'
  ].join('\n');
  // L'écran de la montre du rider (js/yeux.js) : il renvoie la lumière du jour, sous un verre
  var VS_MONTRE = 'attribute vec3 aPos; attribute vec2 aUv; uniform mat4 uVP; uniform mat4 uModel; varying vec2 vUv; varying vec3 vW; varying vec3 vNor; void main(){ vec4 w = uModel*vec4(aPos, 1.0); vW = w.xyz; vNor = uModel[2].xyz; vUv = aUv; gl_Position = uVP*w; }';
  var FS_MONTRE = [
    'varying vec2 vUv; varying vec3 vW; varying vec3 vNor; uniform sampler2D uMontre; uniform vec3 uCam; uniform vec3 uEsol; uniform vec3 uHaut; uniform vec3 uBas; uniform vec4 uEauP;',
    '#ifdef HQ',
    'uniform samplerCube uEnv;',
    '#endif',
    COMMUN, SORTIE, AIR, OMBRE,
    'void main(){',
    '  if (vW.y < dot(uEauP.xyz, vec3(vW.x, vW.z, 1.0))) discard;',
    '  vec3 n = normalize(vNor), V = normalize(uCam - vW); if (dot(n, V) < 0.0) discard;',
    '  vec3 lum = mix(uBas, uHaut, 0.5 + 0.5*n.y) + uEsol*(max(dot(n, uSol), 0.0)*ombre(vW + n*0.012, 0.0012)), c = lin(texture2D(uMontre, vUv).rgb)*(0.55*lum + 0.55*uHaut + 0.10*uEsol);',
    '  float F = 0.03 + 0.97*pow(1.0 - max(dot(n, V), 0.0), 5.0); vec3 R = reflect(-V, n);',
    '#ifdef HQ',
    '  c += lireCube(cubeNiv(uEnv, vec3(R.x, abs(R.y), R.z), 1.0))*(F*0.7);',
    '#else',
    '  c += uHaut*(F*0.7);',
    '#endif',
    '  sortie(c, 1.0);',
    '}'
  ].join('\n');
  // l'ombre portée : seule la profondeur compte
  var VS_OMB = ['attribute vec3 aPos; uniform mat4 uVP; uniform mat4 uModel;', OS, 'void main(){ vec3 p = aPos, n = vec3(0.0);', '#ifdef OS', '  plier(p, n);', '#endif', '  gl_Position = uVP*(uModel*vec4(p, 1.0)); }'].join('\n');
  var FS_OMB = 'void main(){ gl_FragColor = vec4(1.0); }';

  // ------------------------------------------------------------------
  // L'eau
  // ------------------------------------------------------------------
  // uWk[i] = (kx, kz, phase à l'origine de rendu, amplitude) ; i < 3 : houle, sinon clapot. uFond : profondeur, part de clapot, part de vent, soleil.
  // La houle est celle de la physique (js/physics.js, buildSea) : la première onde porte deux harmoniques liées, de forme vFo = (b·cos Φ, b·sin Φ).
  // Dans un lieu réel, uHou donne, tous les 24 m, ce que le fond lui fait (js/houle.js) : à gauche, le retard de phase psi (24 bits) et la hauteur A ;
  // à droite, la forme. On le lit par la même surface quadratique que la physique. uHo : rapport des pulsations des 2e et 3e ondes à la première, puis la forme au large.
  var HN = '256.0', ONDES = [
    'uniform vec4 uWk[' + NONDE + ']; uniform vec4 uFoR; uniform vec4 uHo;',                      // uFoR : coin (x, z) de la carte des fonds, 1/côté, en repère du rendu
    'vec4 hoP = vec4(0.0, 0.0, 0.0, 1.0); vec2 hoF = vec2(0.0);',                                    // au point lu : psi, sa pente, A ; forme
    '#if defined(LIEU) && defined(TEXV)',
    'uniform sampler2D uFond; uniform sampler2D uHou; uniform vec4 uHoR; uniform vec2 uHoP;',      // uHoR : premier nœud (x, z) en repère du rendu, 1/maille, 1 s'il y a de la houle ; uHoP : psi minimal, étendue
    'void lireHoule(vec2 s){',
    '  hoF = uHo.zw; if (uHoR.w < 0.5) return;',
    '  vec2 u = (s - uHoR.xy)*uHoR.z, c = clamp(u, vec2(1.5), vec2(' + HN + ' - 2.501)), d = vec2(u.x == c.x ? 1.0 : 0.0, u.y == c.y ? 1.0 : 0.0), j = floor(c + 0.5), t = c - j;',
    '  vec3 wx = vec3(0.5*(0.5 - t.x)*(0.5 - t.x), 0.75 - t.x*t.x, 0.5*(0.5 + t.x)*(0.5 + t.x)), wy = vec3(0.5*(0.5 - t.y)*(0.5 - t.y), 0.75 - t.y*t.y, 0.5*(0.5 + t.y)*(0.5 + t.y));',
    '  vec3 gx = vec3(t.x - 0.5, -2.0*t.x, t.x + 0.5), gy = vec3(t.y - 0.5, -2.0*t.y, t.y + 0.5); vec4 r = vec4(0.0); vec2 f = vec2(0.0);',
    '  for (int b = 0; b < 3; b++) for (int a = 0; a < 3; a++) {',
    '    vec2 q = (j + vec2(float(a) - 0.5, float(b) - 0.5))/' + HN + ';',
    '    vec4 m = texture2D(uHou, vec2(q.x*0.5, q.y)), n = texture2D(uHou, vec2(q.x*0.5 + 0.5, q.y));',
    '    float p = dot(floor(m.rgb*255.0 + 0.5), vec3(65536.0, 256.0, 1.0))/16777215.0, wa = a == 0 ? wx.x : (a == 1 ? wx.y : wx.z), wb = b == 0 ? wy.x : (b == 1 ? wy.y : wy.z);',
    '    r += vec4(p*wa*wb, p*(a == 0 ? gx.x : (a == 1 ? gx.y : gx.z))*wb, p*wa*(b == 0 ? gy.x : (b == 1 ? gy.y : gy.z)), m.a*wa*wb); f += (n.rg - 0.50196)*(wa*wb);',
    '  }',
    '  hoP = vec4(uHoP.x + r.x*uHoP.y, r.yz*(uHoP.y*uHoR.z)*d, r.w*2.0); hoF = f;',
    '}',
    'float partClapot(vec2 s){ return 0.45 + 0.55*min(texture2D(uFond, clamp((s - uFoR.xy)*uFoR.z, 0.001, 0.999)).g*1.275, 1.0); }',
    '#else',
    'void lireHoule(vec2 s){ hoF = uHo.zw; }',
    'float partClapot(vec2 s){ return 1.0; }',
    '#endif',
    'float eta(vec2 s){',
    '  float d = length(s), fs = clamp(1.0 - (d - 150.0)/260.0, 0.0, 1.0), fc = clamp(1.0 - d/170.0, 0.0, 1.0)*partClapot(s), y = 0.0; lireHoule(s); fs *= hoP.w;',
    '  for (int i = 0; i < ' + NONDE + '; i++) {',
    '    float a = uWk[i].x*s.x + uWk[i].y*s.y + uWk[i].z + (i == 0 ? hoP.x : (i == 1 ? uHo.x*hoP.x : (i == 2 ? uHo.y*hoP.x : 0.0))), c = cos(a);',
    '    if (i == 0) { float n = sin(a); vec2 w = vec2(hoF.x*c - hoF.y*n, hoF.x*n + hoF.y*c); c = c*(1.0 + w.x + w.x*w.x - w.y*w.y) - n*(w.y + 2.0*w.x*w.y); }',
    '    y += uWk[i].w*c*(i < 3 ? fs : fc);',
    '  }',
    '  return y;',
    '}'
  ].join('\n');
  var VS_EAU = [
    'attribute vec2 aGrid;',
    'uniform mat4 uVP; uniform vec2 uOrigin; uniform vec4 uGr;',
    'varying vec3 vRel; varying vec2 vAbs; varying vec4 vHo; varying vec2 vFo;',
    ONDES,
    'void main(){',
    // maille proportionnelle à la distance ; la grille est tournée dans le sens de la houle (uGr.zw) : ses crêtes suivent les lignes de la grille. De
    // biais sur des mailles étirées, elles se découpaient en dents de scie.
    '  vec2 a = abs(aGrid), s = sign(aGrid)*uGr.x*(exp(uGr.y*a) - 1.0); s = vec2(s.x*uGr.z - s.y*uGr.w, s.x*uGr.w + s.y*uGr.z);',
    '  vRel = vec3(s.x, eta(s), s.y); vAbs = s + uOrigin; vHo = hoP; vFo = hoF; gl_Position = uVP*vec4(vRel, 1.0);',
    '}'
  ].join('\n');
  var FS_EAU = [
    'varying vec3 vRel; varying vec2 vAbs; varying vec4 vHo; varying vec2 vFo;',
    'uniform sampler2D uTex; uniform sampler2D uVag; uniform sampler2D uFondF; uniform samplerCube uEnv;',
    'uniform vec3 uCam; uniform vec3 uEsol; uniform vec3 uHaut; uniform float uTime; uniform float uPix; uniform float uEnvT;',
    'uniform vec4 uWk[' + NONDE + ']; uniform vec4 uFoR; uniform vec4 uHo; uniform float uSwA; uniform float uFoam; uniform float uCaps;',
    'uniform vec2 uWind; uniform float uW0; uniform float uGust;',
    'uniform vec3 uEauR; uniform vec3 uEauK; uniform vec3 uEauF; uniform vec3 uEauS; uniform float uCorail;',
    'uniform vec4 uShA; uniform vec4 uShB; uniform vec4 uFoil;',                              // uFoil : du mât, là où il perce la surface, à l\'endroit où l\'on voit le foil au travers
    COMMUN, SORTIE, AIR, OMBRE,
    'void main(){',
    '  vec2 p = vAbs, r = vRel.xz; float t = uTime;',
    '  vec3 tc = uCam - vRel; float dist = length(tc); vec3 V = tc/dist; vec2 vh = V.xz/max(length(V.xz), 1e-4);',
    '#ifdef LIEU',
    '  vec4 fo = texture2D(uFondF, clamp((r - uFoR.xy)*uFoR.z, 0.001, 0.999));',
    '  float prof = fo.r*fo.r*33.0 - 1.0, kh = vHo.w, kc = 0.45 + 0.55*min(fo.g*1.275, 1.0), kv = fo.b, vis = fo.a;',
    '#else',
    '  float prof = 40.0, kh = 1.0, kc = 1.0, kv = 1.0, vis = 1.0;',
    '#endif',
    '  // un pixel couvre une ellipse sur l\'eau, étirée dans le sens du regard : les ondes plus petites qu\'elle deviennent de la rugosité',
    '  float px = dist*uPix, pl = px/max(V.y, 0.015);',
    '  vec2 g = vec2(0.0), cs = vec2(1.0, 0.0); float hs = 0.0, s2 = 0.0;',
    '  for (int i = 0; i < ' + NONDE + '; i++) {',
    '    vec2 k = uWk[i].xy; float ro = i == 0 ? 1.0 : (i == 1 ? uHo.x : (i == 2 ? uHo.y : 0.0)), ar = dot(k, r) + uWk[i].z + ro*vHo.x; k += ro*vHo.yz;',
    '    float a = uWk[i].w*(i < 3 ? kh : kc), e = carre(dot(k, vh)*pl) + carre((k.x*vh.y - k.y*vh.x)*px) + (i < 3 ? 0.0 : dot(k, k)*carre(0.45*pl)), f = exp(-0.22*e), si = sin(ar), co = cos(ar);',      // (le clapot n'a que quatre ondes : au loin, sans ce terme, on les verrait par la tranche, en rayons)
    '    if (i == 0) {',                                                                              // les deux harmoniques liées : la face avant plus raide, la crête plus pointue
    '      vec2 w = vec2(vFo.x*co - vFo.y*si, vFo.x*si + vFo.y*co), z2 = vec2(co*w.x - si*w.y, co*w.y + si*w.x), z3 = vec2(z2.x*w.x - z2.y*w.y, z2.x*w.y + z2.y*w.x); float f2 = f*f*f*f;',
    '      cs = vec2(co, si); g -= a*k*(si*f + 2.0*z2.y*f2 + 3.0*z3.y*f2*f2*f); hs += a*(co + z2.x + z3.x);',
    '    } else { g -= a*si*f*k; if (i < 3) hs += a*co; }',
    '    s2 += 0.5*a*a*dot(k, k)*(1.0 - f*f);',
    '  }',
    '  float swl = uSwA*kh, hn = uSwA > 0.01 ? hs/uSwA : 0.0;',
    '  // risées : plaques plus ridées, donc plus sombres, qui descendent le vent (les mêmes que dans la physique)',
    '  vec2 perp = vec2(uWind.y, -uWind.x), q = vec2(dot(p, uWind), dot(p, perp)); float uu = q.x - 0.6*uW0*t;',
    '  float gn = 0.55*sin(0.021*uu + 1.3)*cos(0.013*q.y + 0.7) + 0.30*sin(0.047*uu + 0.011*q.y + 2.1) + 0.15*sin(0.110*uu - 0.050*q.y + 4.0);',
    '  float gust = clamp(gn*uGust*6.0, -1.0, 1.0), f1 = 0.56*texture2D(uTex, vec2(0.966*q.x - 0.259*q.y, 0.259*q.x + 0.966*q.y)*vec2(0.0171, 0.0433) + vec2(0.21, 0.63)).a + 0.44*texture2D(uTex, vec2(0.921*q.x + 0.391*q.y, -0.391*q.x + 0.921*q.y)*vec2(0.0067, 0.0151) + vec2(0.71, 0.13)).a;',
    '  float U = uW0*kv*(1.0 + 0.22*gust), w = clamp(U/9.5, 0.10, 1.5)*(0.72 + 0.50*f1);',
    '  // vaguelettes : la même texture d\'ondes à trois ou quatre échelles, chacune à sa vitesse ; les pentes se somment. Une échelle plus fine que',
    '  // ce qu\'un pixel couvre s\'efface (k1 à k4) : ses pentes deviennent de la rugosité, sinon l\'eau grésillerait au loin.',
    '  vec2 q2 = vec2(0.94*q.x - 0.34*q.y, 0.34*q.x + 0.94*q.y), q3 = vec2(0.88*q.x + 0.47*q.y, -0.47*q.x + 0.88*q.y);',
    '  float k1 = 1.0/(1.0 + carre(pl*1.5)), k2 = 1.0/(1.0 + carre(pl*0.45)), k3 = 1.0/(1.0 + carre(pl*5.0)), k4 = 1.0/(1.0 + carre(pl*0.13));',
    '  // (chacune tournée d\'un angle différent : alignées, leurs motifs se répétaient ensemble, et les moutons faisaient des lignes de points)',
    '  vec4 br2 = texture2D(uTex, vec2(0.91*q.x + 0.42*q.y, -0.42*q.x + 0.91*q.y)*0.23 + vec2(0.5, 0.17)), br3 = texture2D(uTex, vec2(0.71*q.x - 0.71*q.y, 0.71*q.x + 0.71*q.y)*0.89);',
    '  vec2 a1 = texture2D(uVag, q/8.7 - vec2(t*0.172, 0.0), 0.6).rg - 0.5, a2 = texture2D(uVag, q3/29.0 - vec2(t*0.092, 0.0) + 0.37, 0.6).rg - 0.5;',
    '  vec2 sl = a1*(0.46*k1) + vec2(0.88*a2.x - 0.47*a2.y, 0.47*a2.x + 0.88*a2.y)*(0.40*k2);',
    '#ifdef HQ',
    '  vec2 a3 = texture2D(uVag, q2/2.6 - vec2(t*0.33, 0.0) + 0.11 + 0.20*br2.rg, 0.6).rg - 0.5, a4 = texture2D(uVag, q/97.0 - vec2(t*0.052, 0.0) + 0.71, 0.6).rg - 0.5;',
    '  sl += vec2(0.94*a3.x + 0.34*a3.y, -0.34*a3.x + 0.94*a3.y)*(0.50*k3) + a4*(0.20*k4);',
    '  float pres = clamp(1.3 - pl*13.0, 0.0, 1.0);',                                            // tout près, de fines rides
    '  if (pres > 0.0) { vec2 a5 = texture2D(uVag, q3/0.93 - vec2(t*0.55, 0.0) + 0.53 + 0.22*br3.rg + 0.25*br2.rg).rg - 0.5; sl += vec2(0.88*a5.x - 0.47*a5.y, 0.47*a5.x + 0.88*a5.y)*(0.46*pres); }',
    '#endif',
    '  g += (uWind*sl.x + perp*sl.y)*w;',
    '  s2 += 0.0010 + 0.00022*U + w*w*(0.0130*(1.0 - k3*k3) + 0.0112*(1.0 - k1*k1) + 0.0086*(1.0 - k2*k2) + 0.0020*(1.0 - k4*k4));',
    '  vec3 n = normalize(vec3(-g.x, 1.0, -g.y)); float nv = dot(n, V);',
    '  if (nv < 0.03) { n = normalize(n + V*(0.03 - nv)); nv = 0.03; }',
    '  // (une facette vue par la tranche est cachée par la vague d\'avant : l\'angle utile ne descend pas à zéro)',
    '  float sg = sqrt(s2), nve = 0.5*(nv + sqrt(nv*nv + 0.04 + 0.30*V.y*V.y)), F = 0.02 + 0.98*pow(max(1.0 - nve, 0.0), 5.0*exp(-2.2*sg))/(1.0 + 12.0*s2);',
    '  vec3 R = reflect(-V, n); R.y = abs(R.y); R = normalize(R + vec3(0.0, sg*1.15*(1.0 - V.y), 0.0));',
    '  vec3 ref = lireCube(cubeNiv(uEnv, R, clamp(log2(uEnvT*sg*0.62), 0.0, 5.5)));',
    '  // ombres : relief (cuite dans la carte), puis rider, wing et planche',
    '#ifdef OMBRES',
    '  float om = vis*ombre(vRel, 0.0006);',
    '#else',
    '  float om = vis*(1.0 - max(uShA.w*(1.0 - smoothstep(uShA.z*0.35, uShA.z, length(r - uShA.xy))), uShB.w*(1.0 - smoothstep(uShB.z*0.35, uShB.z, length(r - uShB.xy)))));',
    '#endif',
    '  vec3 E = uEsol*(max(uSol.y, 0.05)*0.97*mix(om, vis, 0.42)) + uHaut;',
    '  // le corps de l\'eau : ce que renvoient la mer profonde et, là où elle est mince, le fond',
    '  vec3 corps = uEauR*E;',
    '#ifndef LIEU',
    '  if (uCorail > 0.0) { float ta = 0.5*texture2D(uTex, p*0.0083 + 0.31).a + 0.3*texture2D(uTex, p*0.029).a + 0.2*texture2D(uTex, p*0.11 + 0.5).a; corps *= mix(vec3(1.0), mix(vec3(0.42, 0.62, 0.74), vec3(1.75, 1.28, 1.10), smoothstep(0.34, 0.66, ta)), uCorail*clamp(1.15 - dist/2600.0, 0.0, 1.0)); }',
    '#endif',
    '  float f3 = br3.a, f2 = br2.a;',
    '#ifdef LIEU',
    '  float hd = max(prof + hs, 0.0);',
    '  if (hd < 22.0) {',
    '    float b1 = texture2D(uTex, p*0.0091 + 0.31).a, b2 = texture2D(uTex, vec2(0.80*p.x - 0.60*p.y, 0.60*p.x + 0.80*p.y)*0.047).a, b3 = mix(0.5, texture2D(uTex, vec2(0.36*p.x + 0.93*p.y, -0.93*p.x + 0.36*p.y)*0.21 + 0.5).a, clamp(1.6 - dist/140.0, 0.0, 1.0)), bm = 0.45*b1 + 0.33*b2 + 0.22*b3;',
    '    vec3 fd = uEauF*(0.66 + 0.68*b2)*(0.86 + 0.28*b3); fd = mix(fd, uEauF*vec3(0.20, 0.28, 0.22), smoothstep(0.52, 0.62, bm)*uCorail*smoothstep(0.35, 1.0, hd));',
    '    float ca = 1.0 - abs(texture2D(uVag, p*0.19 + vec2(t*0.021, t*0.013)).b + texture2D(uVag, p.yx*0.23 - vec2(t*0.017, t*0.024)).b - 1.0)*3.4;',      // caustiques
    '    fd *= 1.0 + 0.62*om*exp(-0.35*hd)*smoothstep(0.05, 0.5, hd)*(max(ca, -0.2) - 0.25)*clamp(1.0 - dist/160.0, 0.0, 1.0);',
    '    vec3 T = exp(-uEauK*(2.35*hd)); corps = corps*(1.0 - T) + fd*E*T*0.80;',
    '  }',
    '#endif',
    '  // la lumière traverse les crêtes quand on regarde vers le soleil, et les faces tournées vers l\'œil s\'éclairent',
    '  float contre = pow(max(dot(-V, uSol), 0.0), 3.0), face = max(dot(n.xz, V.xz), 0.0);',
    '  corps += uEauS*uEsol*om*(contre*(0.10 + 0.55*smoothstep(-0.2, 1.0, hn)*min(1.0, swl*2.2) + 0.9*length(g)) + 0.34*face + 0.030*smoothstep(0.35, 0.8, f1));',
    '  corps *= 1.0 - 0.20*gust;',
    '  vec3 c = corps*(1.0 - F) + ref*vec3(0.80, 0.93, 1.0)*(F*mix(0.62, 1.0, vis));',
    '  // le soleil : éclats sur les facettes proches, traînée lisse au loin (densité des pentes de la mer, Cox et Munk)',
    '  vec3 H = normalize(uSol + V); float nh = max(dot(n, H), 0.05), nh2 = nh*nh, D = exp((nh2 - 1.0)/(nh2*s2))/(PI*s2*nh2*nh2);',
    '  float fs = 0.02 + 0.98*pow(clamp(1.0 - dot(V, H), 0.0, 1.0), 5.0);',
    '  c += uEsol*PI*min(D*fs*0.25/max(nv, 0.10), 16.0)*om;',
    '  // écume : moutons allongés dans le lit du vent, crêtes de la houle, brisants sur les hauts-fonds, frange du rivage',
    '  float f4 = texture2D(uTex, vec2(0.83*p.x - 0.56*p.y, 0.56*p.x + 0.83*p.y)*0.61 + 0.29).a, f5 = texture2D(uTex, vec2(0.42*p.x + 0.91*p.y, -0.91*p.x + 0.42*p.y)*1.37 + 0.77).a;',
    '  float pq = texture2D(uTex, q*vec2(0.043, 0.027) + 0.4).a;',                                   // l'écume des crêtes vient par plaques d'une dizaine de mètres
    '  float th = mix(0.785, 0.672, uCaps*clamp(kv*1.15 - 0.15, 0.0, 1.0)*(0.75 + 0.25*kc)), fm = 0.40*f1 + 0.25*f2 + 0.18*f4 + 0.25*f3 - 0.04 + 0.10*uFoam*kh*smoothstep(0.55, 1.0, hn)*smoothstep(0.42, 0.62, pq) + 0.03*gust;',
    '  float fil = 1.0 - smoothstep(0.02, 0.17, abs(f4 - f5)), dent = 0.34*f4 + 0.30*f5 + 0.36*fil;',
    '  float ec = smoothstep(th, th + 0.085, fm)*smoothstep(0.30, 0.62, dent)*clamp(1.0 - dist/1600.0, 0.0, 1.0);',
    '  float dn = mix(0.50 + 0.5*(f1 - 0.5), dent, clamp(1.5 - dist/28.0, 0.0, 1.0));',                // de loin, la dentelle, trop fine, se répéterait en points
    '  float cr = 0.9*smoothstep(0.72, 1.12, hn)*smoothstep(0.54, 0.70, 0.30*f2 + 0.70*pq)*uFoam*kh;',
    '  ec = max(ec, smoothstep(0.62 - 0.62*cr, 1.02 - 0.62*cr, mix(dn, dent, 0.5) + 0.10)*min(1.0, cr*1.6));',
    '#ifdef LIEU',
    // la vague casse quand sa hauteur approche celle de l'eau : un rouleau d'écume sur le haut de la face avant, et derrière la crête une dentelle
    // qui se défait. age : temps passé depuis la crête, en fraction de période (0 : elle passe ; 0,8 à 1 : la suivante arrive).
    '  float bris = smoothstep(0.46, 0.74, 2.0*swl/max(prof, 0.25))*step(0.12, swl);',
    '  if (bris > 0.0) {',
    '    float age = fract(atan(-cs.y, cs.x)/6.28318 + 1.0), n1 = texture2D(uTex, vec2(0.79*p.x - 0.61*p.y, 0.61*p.x + 0.79*p.y)*0.071 + 0.13).a, n2 = texture2D(uTex, vec2(0.28*p.x + 0.96*p.y, -0.96*p.x + 0.28*p.y)*0.027 + 0.57).a;',
    '    float roul = max(smoothstep(0.80, 0.94, age + 0.16*(n2 - 0.5)), 1.0 - smoothstep(0.02, 0.12, age));',
    '    float reste = (1.0 - age)*smoothstep(0.42, 0.64, 0.42*n1 + 0.58*n2 + 0.22*(dn - 0.5) - 0.14*age);',
    '    ec = max(ec, bris*clamp(roul*(0.50 + 0.9*dn) + reste*(0.30 + 0.9*dn), 0.0, 1.0));',
    '  }',
    '  float bord = clamp(1.0 - hd/0.55, 0.0, 1.0), va = 0.5 + 0.5*sin(t*0.75 - hd*5.0 + 6.28*texture2D(uTex, p*0.011).a);',
    '  ec = max(ec, smoothstep(0.30, 0.95, bord*(0.62 + 0.55*va) + 0.75*(dent - 0.45))*0.92*clamp(1.0 - dist/2600.0, 0.0, 1.0));',
    '#endif',
    '  float nl = max(dot(n, uSol), 0.0); vec3 mousse = vec3(0.70, 0.735, 0.75)*(uEsol*(0.25 + 0.75*nl)*om + uHaut)*(0.60 + 0.56*f5);',
    '  c = mix(c, mousse, clamp(ec, 0.0, 1.0)*0.94);',
    '  c = brume(c, -V, dist, uCam.y);',
    '  // transparente au-dessus du foil seulement ; dessous, un fond de la couleur de l\'eau (fondEau, dans render.js)',
    '  vec2 fa = uFoil.zw - uFoil.xy, fb = r - uFoil.xy; float df = length(fb - fa*clamp(dot(fb, fa)/max(dot(fa, fa), 1e-4), 0.0, 1.0));',
    '  float al = mix(mix(0.38, 1.0, smoothstep(0.35, 2.7, df)), 1.0, clamp(ec, 0.0, 1.0));',
    '#ifdef LIEU',
    '  al *= smoothstep(-0.02, 0.10, hd);',
    '#endif',
    '  sortie(c, al);',
    '}'
  ].join('\n');

  // ------------------------------------------------------------------
  // Décalques posés sur l'eau (sillage, ressac, hauts-fonds, marques) : aP = (x, z, bruit), aC = couleur
  // bruit = 0 : voile uni ; 1 : écume qui se déchire à mesure que l'alpha baisse ; 2 : écume qui respire (ressac)
  // ------------------------------------------------------------------
  var VS_DEC = [
    'attribute vec3 aP; attribute vec4 aC;',
    'uniform mat4 uVP; uniform vec2 uOff;',
    'varying vec4 vC; varying vec3 vRel; varying float vK;',
    COMMUN, ONDES,
    'void main(){ vec2 s = aP.xy + uOff; vRel = vec3(s.x, eta(s) + 0.012, s.y); vC = vec4(lin(aC.rgb), aC.a); vK = aP.z; gl_Position = uVP*vec4(vRel, 1.0); }'
  ].join('\n');
  var FS_DEC = [
    'varying vec4 vC; varying vec3 vRel; varying float vK;',
    'uniform sampler2D uTex; uniform vec3 uCam; uniform vec2 uOrigin; uniform float uTime; uniform vec3 uLum;',
    COMMUN, SORTIE, AIR,
    'void main(){',
    '  vec2 p = vRel.xz + uOrigin;',
    '  float n = 0.42*texture2D(uTex, p*0.29).a + 0.34*texture2D(uTex, p*1.9 + 0.37).a + 0.24*texture2D(uTex, p*6.3 + 0.71).a, a = vC.a;',
    '  a *= mix(1.0, 0.78 + 0.22*sin(uTime*0.9 + 6.283*texture2D(uTex, p*0.021).a), step(1.5, vK));',
    '  a = mix(a, smoothstep(0.96 - 0.92*a, 1.10 - 0.92*a, n + 0.06)*(0.50 + 0.50*a), min(vK, 1.0));',
    '  vec3 d = vRel - uCam; float dist = length(d); sortie(brume(vC.rgb*uLum, d/dist, dist, uCam.y), a);',
    '}'
  ].join('\n');

  // ------------------------------------------------------------------
  // Le ciel, cuit une fois par lieu dans les six faces d'un cube : air, cirrus et cumulus calculés par marche dans leur couche.
  // Le canal alpha garde ce que les nuages laissent passer (pour le disque du soleil).
  // ------------------------------------------------------------------
  var VS_PLEIN = 'attribute vec2 aGrid; varying vec2 vUv; void main(){ vUv = aGrid; gl_Position = vec4(aGrid, 0.9999, 1.0); }';
  var FS_CUIRE = [
    'varying vec2 vUv; uniform vec3 uFx; uniform vec3 uFy; uniform vec3 uFz; uniform sampler2D uTex;',
    'uniform vec4 uNu; uniform vec4 uNu2; uniform vec3 uEsol; uniform vec3 uHaut; uniform vec3 uBr;',      // uNu : couverture, base (m), épaisseur (m), taille ; uNu2 : décalage, cirrus
    COMMUN, CIEL,
    '#ifdef GL3',
    '#define net(t, p) textureLod(t, p, 0.0)',
    '#else',
    '#define net(t, p) texture2D(t, p, -9.0)',
    '#endif',
    'float b2(vec2 p){ return net(uTex, p).a; }',
    '// bruit à trois dimensions : tranches décalées de la même texture (64 cases de côté), raccordées en hauteur',
    'float b3(vec3 p){ float z = floor(p.y), f = p.y - z; f = f*f*(3.0 - 2.0*f); vec2 u = (p.xz + z*vec2(37.0, 17.0))/64.0; return mix(net(uTex, u).b, net(uTex, u + vec2(0.578125, 0.265625)).b, f); }',
    'float bosse(vec3 p){ return abs(2.0*b3(p) - 1.0); }',                                          // des bosses rondes séparées par des plis : le chou-fleur du cumulus
    'float couvre(vec2 x){ vec2 q = x/uNu.w + uNu2.xy; return (0.56*b2(q*0.047) + 0.30*b2(q*0.139 + 0.43) + 0.14*b2(q*0.41 + 0.11) - mix(0.72, 0.36, uNu.x))/0.21; }',
    'float dens(vec3 p, float h, float f, bool fin){',                                              // p en km, h : hauteur dans la couche (0 à 1), f : couverture au-dessus de ce point
    '  if (f <= 0.0) return 0.0;',
    '  float d = pow(min(f, 1.0), 0.62) - h; if (d < -0.30) return 0.0;',
    '  float n = 0.52*bosse(p*2.7) + 0.30*bosse(p*6.3 + 3.1); n += fin ? 0.18*bosse(p*15.0 + 1.7) + 0.10*bosse(p*36.0) : 0.10;',
    '  return clamp(d*2.7 + (n - 0.44)*1.55, 0.0, 1.0)*smoothstep(-0.01, 0.07, h + 0.05*(n - 0.4));',
    '}',
    'void main(){',
    '  vec3 d = normalize(uFz + vUv.x*uFx + vUv.y*uFy), c = ciel(d); float T = 1.0;',
    '  float y = max(d.y, 0.0), mu = dot(d, uSol);',
    '  if (d.y < 0.0) { sortieCube(ciel(vec3(d.x, 0.0, d.z)), 1.0); return; }',
    '  // cirrus : voiles étirés, très haut',
    '  vec2 qc = d.xz/(y + 0.10); float ci = smoothstep(0.46, 0.86, 0.6*b2(qc*vec2(0.045, 0.13) + uNu2.yx*0.37) + 0.4*b2(qc*vec2(0.16, 0.41) + uNu2.xy*0.61))*uNu2.z*smoothstep(0.02, 0.25, y);',
    '  c += (uEsol*(0.22 + 0.5*pow(max(mu, 0.0), 6.0)) + uHaut*0.5 - c*0.6)*ci;',
    '  // cumulus',
    '  if (uNu.x > 0.0 && d.y > 0.004) {',
    '    float Rt = 6371.0, a = Rt*y, h0 = uNu.y*0.001, h1 = h0 + uNu.z*0.001, t0 = -a + sqrt(a*a + 2.0*Rt*h0 + h0*h0), t1 = -a + sqrt(a*a + 2.0*Rt*h1 + h1*h1);',
    '    t1 = min(t1, t0 + 16.0);',
    '    if (t0 < 90.0) {',
    '      // des pas proportionnels à la distance, quatre fois plus courts dans un nuage qu\'entre deux',
    '      float r = 1.0 + PAS_F, r4 = r*r*r*r, tt = t0*(1.0 + PAS_F*fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)))*43758.5453)), vide = 9.0, sig = 24.0; vec3 L = vec3(0.0);',
    '      float ph = mix(0.0796*(1.0 - 0.36)/pow(1.36 - 1.2*mu, 1.5), 0.0796*(1.0 - 0.09)/pow(1.09 + 0.6*mu, 1.5), 0.45)*12.566;',
    '      for (int i = 0; i < PAS_N; i++) {',
    '        if (tt > t1 || T < 0.012) break;',
    '        vec3 p = d*tt; float h = clamp((p.y + (p.x*p.x + p.z*p.z)/(2.0*Rt) - h0)/(h1 - h0), 0.0, 1.0), de = dens(p, h, couvre(p.xz), true);',
    '        if (de > 0.002) {',
    '          if (vide > 5.0) { vide = 0.0; tt *= r/r4; continue; }',                                // on vient d\'entrer : retour en arrière, puis pas fins
    '          vide = 0.0; float o = 0.0, ls = 0.045, dt = tt*PAS_F; vec3 pl = p;',
    '          for (int j = 0; j < 5; j++) { pl += uSol*ls; o += dens(pl, h + (pl.y - p.y)/(h1 - h0), couvre(pl.xz), false)*ls; ls *= 1.75; }',
    '          float be = max(exp(-sig*o), 0.60*exp(-sig*0.20*o)), pou = 1.0 - 0.55*exp(-de*5.0);',
    '          vec3 S = uEsol*(be*pou*min(ph, 2.6)*1.10) + uHaut*(0.50 + 0.70*h) + vec3(0.03, 0.036, 0.045);',
    '          float a2 = 1.0 - exp(-de*sig*dt); L += S*(T*a2); T *= 1.0 - a2;',
    '        } else vide += 1.0;',
    '        tt *= vide > 5.0 ? r4 : r;',
    '      }',
    '      float v = exp(-t0*1000.0*0.55*uBr.g), bd = smoothstep(90.0, 50.0, t0); L = L*v + ciel(vec3(d.x, d.y*0.6, d.z))*(1.0 - T)*(1.0 - v);',
    '      c = mix(c, c*T + L, bd); T = mix(1.0, T, bd);',
    '    }',
    '  }',
    '  sortieCube(c, T*(1.0 - 0.75*ci));',
    '}'
  ].join('\n');
  var CUBE = ['#ifdef CUBE8', 'void sortieCube(vec3 c, float a){ gl_FragColor = vec4(sqrt(clamp(c*0.25, 0.0, 1.0)), a); }', '#else', 'void sortieCube(vec3 c, float a){ gl_FragColor = vec4(min(c, vec3(24.0)), a); }', '#endif'].join('\n');
  var FS_CIEL = [
    'varying vec2 vUv; uniform vec3 uFx; uniform vec3 uFy; uniform vec3 uFz; uniform vec3 uEsol;',
    COMMUN, SORTIE, AIR,
    'void main(){',
    '  vec3 d = normalize(uFz + vUv.x*uFx + vUv.y*uFy); vec4 t = textureCube(uCiel, vec3(d.x, max(d.y, 0.0), d.z)); vec3 c = lireCube(t);',
    '  float a = acos(clamp(dot(d, uSol), -1.0, 1.0));',                                           // le disque du soleil et sa couronne
    '  c += uEsol*t.a*(22.0*smoothstep(0.0105, 0.0070, a) + 0.75*exp(-a*30.0) + 0.16*exp(-a*7.0))*step(0.0, d.y + 0.01);',
    '  sortie(c, 1.0);',
    '}'
  ].join('\n');

  // ------------------------------------------------------------------
  // Le relief d'une destination, au plus près (grille de 12 m) puis au loin (couleurs et lumière déjà calculées, par sommet)
  // ------------------------------------------------------------------
  var VS_SOL = [
    'attribute vec3 aPos; uniform mat4 uVP; uniform vec2 uOrigin; varying vec3 vW; varying vec2 vAbs;',
    'void main(){ vAbs = aPos.xz; vW = vec3(aPos.x - uOrigin.x, aPos.y, aPos.z - uOrigin.y); gl_Position = uVP*vec4(vW, 1.0); }'
  ].join('\n');
  var FS_SOL = [
    'varying vec3 vW; varying vec2 vAbs;',
    'uniform sampler2D uTex; uniform sampler2D uRel; uniform sampler2D uSolC; uniform vec3 uRoc; uniform vec3 uCote;',      // uCote : coin et 1/côté de la carte ; uSolC : couleur du sol (racine carrée), et sa nature (0,5 : arbres ; 1 : sable)
    'uniform vec3 uEsol; uniform vec3 uHaut; uniform vec3 uBas; uniform vec3 uCam; uniform float uTime;',
    COMMUN, SORTIE, AIR,
    'float B(vec2 p){ return texture2D(uTex, p).a; }',
    'void main(){',
    '  vec3 tc = uCam - vW; float dist = length(tc); vec3 V = tc/dist; vec2 p = vAbs, pt = vec2(0.80*p.x - 0.60*p.y, 0.60*p.x + 0.80*p.y), uv = (p - uCote.xy)*uCote.z;',
    '  vec4 rl = texture2D(uRel, uv); vec3 n; n.xz = rl.rg*2.0 - 1.0; n.y = sqrt(max(1.0 - dot(n.xz, n.xz), 0.02));',
    '  float b1 = B(p*0.0043 + 0.13), b2 = B(p*0.031), b3 = 0.5*(B(p*0.137 + 0.5) + B(pt*0.093)), b4 = 0.5*(B(pt*0.83) + B(p*0.57 + 0.3)), pres = clamp(1.0 - dist/500.0, 0.0, 1.0); b3 = 0.5 + (b3 - 0.5)*clamp(1.2 - dist/1200.0, 0.22, 1.0);',
    '  vec2 j = (vec2(b2, B(pt*0.031 + 0.5)) - 0.5)*30.0 + (vec2(b3, B(p*0.17 + 0.2)) - 0.5)*22.0;',      // les limites de zones ne suivent pas la grille
    '  vec4 so = texture2D(uSolC, uv + j*uCote.z); vec3 al = so.rgb*so.rgb; float sable = smoothstep(0.70, 0.95, so.a), arbre = 1.0 - smoothstep(0.10, 0.45, abs(so.a - 0.5));',
    '  float ton = 0.40*b1 + 0.34*b2 + 0.26*b3; al *= mix(vec3(0.70, 0.74, 0.72), vec3(1.34, 1.27, 1.18), smoothstep(0.30, 0.70, ton));',
    '  al *= mix(0.80 + 0.40*b3, 0.45 + 1.05*b3, arbre)*(1.0 + 0.55*(b4 - 0.5)*pres);',
    '  float rc = smoothstep(0.20, 0.36, 1.0 - n.y + 0.20*(b2 - 0.5) + 0.10*(b3 - 0.5))*(1.0 - sable); al = mix(al, uRoc*(0.62 + 0.75*b3)*(0.78 + 0.44*B(vec2(p.x + p.y, vW.y*2.6)*0.021)), rc);',
    // la roche : ses bosses suivent aussi la hauteur, à deux échelles tournées l'une par rapport à l'autre (le motif, répété tous les 32 m, dessinait des écailles sur les falaises)
    '  vec2 q = p + vW.y*vec2(0.55, 0.37); vec2 bo = mix(vec2(b2, b3), vec2(B(q*0.0117 + 0.41), B(vec2(0.80*q.x - 0.60*q.y, 0.60*q.x + 0.80*q.y)*0.0271 + 0.2)), rc);',
    '  n = normalize(n + vec3(bo.x - 0.5, 0.0, bo.y - 0.5)*(0.25 + 0.55*rc + 0.35*arbre));',
    '  float mouille = (1.0 - smoothstep(0.02, 0.30, vW.y + 0.16*(b2 - 0.5)))*sable; al *= 1.0 - 0.40*mouille;',
    '  if (vW.y < 0.0) al = mix(al, al*vec3(0.45, 0.72, 0.70), clamp(-vW.y*0.8, 0.0, 1.0));',
    '  float nl = max(dot(n, uSol), 0.0);',
    '  vec3 c = al*(uEsol*nl*rl.b + mix(uBas*0.6 + al*uEsol*0.10, uHaut, 0.5 + 0.5*n.y)*rl.a);',
    '  c += uEsol*mouille*0.25*pow(max(dot(n, normalize(uSol + V)), 0.0), 40.0)*rl.b;',
    '  sortie(brume(c, -V, dist, max(vW.y, uCam.y)), 1.0);',
    '}'
  ].join('\n');
  var VS_LOIN = [
    'attribute vec3 aPos; attribute vec4 aCol; uniform mat4 uVP; uniform vec2 uOrigin; varying vec3 vW; varying vec3 vC; varying vec2 vAbs;',
    'void main(){ vAbs = aPos.xz; vW = vec3(aPos.x - uOrigin.x, aPos.y - 5.0*step(aPos.y, 0.0), aPos.z - uOrigin.y); vC = aCol.rgb*aCol.rgb*4.0; gl_Position = uVP*vec4(vW, 1.0); }'
  ].join('\n');
  var FS_LOIN = [
    'varying vec3 vW; varying vec3 vC; varying vec2 vAbs; uniform vec3 uCam; uniform sampler2D uTex;',
    COMMUN, SORTIE, AIR,
    'void main(){',
    '  vec3 d = vW - uCam; float dist = length(d); d /= dist;',
    '  // ce que la maille est trop lâche pour porter : taches de végétation et petits reliefs, éclairés comme une bosse par le soleil',
    '  vec2 s = normalize(uSol.xz + 1e-4), p = vAbs + vW.y*0.55; float pres = clamp(1.25 - dist/16000.0, 0.0, 1.0);',
    '  float h0 = texture2D(uTex, p*0.0021).a, b0 = h0 - texture2D(uTex, p*0.0021 + s*0.016).a, h1 = texture2D(uTex, p*0.0087 + 0.37).a, b1 = h1 - texture2D(uTex, p*0.0087 + 0.37 + s*0.016).a, h2 = texture2D(uTex, p*0.037 + 0.71).a;',
    '  float t = 0.44*h0 + 0.33*h1 + 0.23*h2, bosse = clamp(1.0 + (3.4*b0 + 2.6*b1)*(0.35 + 0.65*pres), 0.40, 1.65);',
    '  sortie(brume(vC*(0.52 + 0.96*t)*bosse, d, dist, vW.y), 1.0);',
    '}'
  ].join('\n');
  // bancs de nuage accrochés à un sommet (la nappe de la montagne de la Table) : carrés face à la caméra
  var VS_BANC = [
    'attribute vec2 aGrid; attribute vec4 aI0; attribute vec4 aI1; uniform mat4 uVP; uniform vec2 uOrigin; uniform vec3 uCd; uniform vec3 uCh; uniform vec3 uCam; uniform float uTime;',
    'varying vec2 vUv; varying vec4 vI; varying vec3 vW; varying float vA;',
    'void main(){ vUv = aGrid; vI = aI1; vA = aI0.w; vW = vec3(aI0.x - uOrigin.x, aI0.y, aI0.z - uOrigin.y) + uCd*aGrid.x*aI1.x + vec3(0.0, 1.0, 0.0)*aGrid.y*aI1.y; gl_Position = uVP*vec4(vW, 1.0); }'
  ].join('\n');
  var FS_BANC = [
    'varying vec2 vUv; varying vec4 vI; varying vec3 vW; varying float vA; uniform sampler2D uTex; uniform vec3 uCam; uniform vec3 uEsol; uniform vec3 uHaut; uniform float uTime;',
    COMMUN, SORTIE, AIR,
    'void main(){',
    '  float n = 0.6*texture2D(uTex, vUv*vec2(0.19, 0.13) + vI.zw + vec2(uTime*0.0011, uTime*0.0007)).a + 0.4*texture2D(uTex, vUv*vec2(0.55, 0.40) - vI.zw + vec2(-uTime*0.0016, uTime*0.0021)).a;',
    '  float a = smoothstep(1.0, 0.15, length(vUv))*1.35 + (n - 0.60)*1.8; a = smoothstep(0.10, 0.95, a)*smoothstep(1.0, 0.80, max(abs(vUv.x), abs(vUv.y)));',
    '  vec3 c = uEsol*(0.34 + 0.34*clamp(0.5 + 0.6*vUv.y + 0.9*(n - 0.5), 0.0, 1.0)) + uHaut*0.7, d = vW - uCam; float dist = length(d);',
    '  sortie(brume(c, d/dist, dist, vW.y), a*vA);',
    '}'
  ].join('\n');

  // ------------------------------------------------------------------
  // Embruns : points ; aA = (opacité, genre : 0 gouttes, 1 brume)
  // ------------------------------------------------------------------
  var VS_PT = [
    'attribute vec4 aP; attribute vec2 aA; uniform mat4 uVP; uniform vec3 uOeil; uniform float uScale; varying vec2 vA; varying vec3 vW;',
    'void main(){',
    '  vW = aP.xyz; gl_Position = uVP*vec4(aP.xyz, 1.0); gl_PointSize = clamp(aP.w*uScale/max(gl_Position.w, 0.1), 1.0, 160.0); vA = aA;',
    '  // une goutte est un disque tourné vers l\'œil : sa profondeur est prise un peu plus près, sinon l\'eau devant elle en couperait le bas',
    '  vec3 v = uOeil - aP.xyz; float d = length(v); vec4 q = uVP*vec4(aP.xyz + v/d*min(0.6 + 3.0*aP.w, 0.5*d), 1.0); gl_Position.z = q.z/q.w*gl_Position.w;',
    '}'
  ].join('\n');
  var FS_PT = [
    'varying vec2 vA; varying vec3 vW; uniform vec3 uCam; uniform vec3 uSol; uniform vec3 uEsol; uniform vec3 uHaut; uniform sampler2D uTex;',
    COMMUN, SORTIE,
    'void main(){',
    '  vec2 q = gl_PointCoord - 0.5; float d = length(q)*2.0, n = texture2D(uTex, gl_PointCoord*0.31 + vA.x*3.7 + vW.xz*0.13).a;',
    '  float a = mix(1.0 - smoothstep(0.35, 1.0, d), smoothstep(1.0, 0.0, d)*smoothstep(0.30, 0.75, n + 0.25*(1.0 - d)), vA.y);',
    '  float mu = max(dot(normalize(vW - uCam), uSol), 0.0);',                                    // à contre-jour, les gouttes s\'allument
    '  sortie(uEsol*(0.42 + 1.6*pow(mu, 7.0)) + uHaut*0.9, a*vA.x);',
    '}'
  ].join('\n');

  // ------------------------------------------------------------------
  // Après le rendu : halo des lumières fortes (réduit, puis réagrandi en l'adoucissant), exposition, courbe de film
  // ------------------------------------------------------------------
  var FS_REDUIT = [
    'varying vec2 vUv; uniform sampler2D uImg; uniform vec2 uPx; uniform float uSeuil;',
    'vec3 T(float x, float y){ return texture2D(uImg, vUv*0.5 + 0.5 + vec2(x, y)*uPx).rgb; }',
    'void main(){',
    '  vec3 c = 0.25*(T(-1.0, -1.0) + T(1.0, -1.0) + T(-1.0, 1.0) + T(1.0, 1.0));',
    '  if (uSeuil > 0.0) { c = min(c, vec3(20.0)); float l = max(c.r, max(c.g, c.b)); c *= smoothstep(uSeuil, uSeuil*2.4, l); }',
    '  gl_FragColor = vec4(c, 1.0);',
    '}'
  ].join('\n');
  var FS_GRANDIT = [
    'varying vec2 vUv; uniform sampler2D uImg; uniform vec2 uPx;',
    'vec3 T(float x, float y){ return texture2D(uImg, vUv*0.5 + 0.5 + vec2(x, y)*uPx).rgb; }',
    'void main(){ gl_FragColor = vec4((4.0*T(0.0, 0.0) + 2.0*(T(-1.0, 0.0) + T(1.0, 0.0) + T(0.0, -1.0) + T(0.0, 1.0)) + T(-1.0, -1.0) + T(1.0, -1.0) + T(-1.0, 1.0) + T(1.0, 1.0))/16.0, 1.0); }'
  ].join('\n');
  var FS_FINAL = [
    'varying vec2 vUv; uniform sampler2D uImg; uniform sampler2D uHalo; uniform float uExpo; uniform float uHaloK; uniform float uAsp;',
    '#ifdef VERRE',
    'uniform sampler2D uGout; uniform vec3 uClair;',                                             // ce que les gouttes dévient (voir FS_GOUTTE)
    '#endif',
    COMMUN,
    'void main(){',
    '  vec2 uv = vUv*0.5 + 0.5;',
    '#ifdef VERRE',
    '  vec4 g = texture2D(uGout, uv); uv = clamp(uv + g.xy, 0.0, 1.0); vec2 r = vec2(1.0, uAsp)*(0.0011 + 0.0016*g.a)*step(0.004, g.a);',
    '  vec3 c = 0.25*(texture2D(uImg, uv + vec2(r.x, 0.0)).rgb + texture2D(uImg, uv - vec2(r.x, 0.0)).rgb + texture2D(uImg, uv + vec2(0.0, r.y)).rgb + texture2D(uImg, uv - vec2(0.0, r.y)).rgb);',      // ce qui est contre l\'œil est flou
    '  c = min(c, vec3(24.0))*(1.0 - 0.75*max(-g.z, 0.0)) + uClair*max(g.z, 0.0) + texture2D(uHalo, uv).rgb*uHaloK;',
    '#else',
    '  vec3 c = texture2D(uImg, uv).rgb + texture2D(uHalo, uv).rgb*uHaloK;',
    '#endif',
    '  float v = dot(vUv*vec2(min(uAsp, 1.9)/1.9, 1.0), vUv*vec2(min(uAsp, 1.9)/1.9, 1.0)); c *= 1.0 - 0.16*smoothstep(0.55, 2.0, v);',
    '  c = film(c*uExpo); float g0 = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = max(mix(vec3(g0), c, 1.08), 0.0);',
    '  float d = fract(52.9829*fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));',        // un grain d'un demi-niveau évite les bandes dans le ciel
    '  gl_FragColor = vec4(ecran(c) + (d - 0.5)/255.0, 1.0);',
    '}'
  ].join('\n');

  // ------------------------------------------------------------------
  // La vue par les yeux du rider (js/yeux.js) : gouttes et nappe d'eau sur les lunettes, et le dessous de l'eau
  // ------------------------------------------------------------------
  // une goutte : une petite lentille, qui montre à l'envers ce qui est derrière elle ; sortie : (déviation x, y, éclat ou bord sombre, couverture)
  var VS_GOUTTE = 'attribute vec2 aP; attribute vec2 aQ; attribute vec3 aS; varying vec2 vQ; varying vec3 vS; void main(){ vQ = aQ; vS = aS; gl_Position = vec4(aP, 0.0, 1.0); }';
  var FS_GOUTTE = [
    'varying vec2 vQ; varying vec3 vS;',
    '#ifdef DIRECT',
    'uniform vec3 uHaut; uniform vec3 uEsol;', COMMUN, SORTIE,
    '#endif',
    'void main(){',
    '  float a = atan(vQ.y, vQ.x), R = 0.80 + 0.09*sin(2.0*a + vS.x) + 0.06*sin(3.0*a + vS.x*2.3) + 0.04*sin(5.0*a + vS.x*1.7), d = length(vQ)/R; if (d > 1.0) discard;',
    '  float bord = smoothstep(0.55, 1.0, d), plein = 1.0 - smoothstep(0.88, 1.0, d);',
    '  float ecl = smoothstep(0.30, 0.0, length(vQ - vec2(-0.26, 0.36)*R))*0.55 + 0.16*bord*max(0.0, dot(normalize(vQ + 1e-4), vec2(-0.45, 0.89))) - 0.42*bord*max(0.0, dot(normalize(vQ + 1e-4), vec2(0.35, -0.94)));',
    '#ifdef DIRECT',
    '  sortie((uHaut + 0.12*uEsol)*(0.9 + 1.6*max(ecl, 0.0)), vS.y*plein*(0.10 + 0.55*max(ecl, 0.0) + 0.16*bord));',
    '#else',
    '  gl_FragColor = vec4(-vQ*vS.z*(0.35 + 0.95*d*d), ecl, vS.y*plein);',
    '#endif',
    '}'
  ].join('\n');
  // la nappe : au sortir de l'eau, elle couvre tout, puis se déchire et descend
  var FS_NAPPE = [
    'varying vec2 vUv; uniform sampler2D uTex; uniform vec3 uEtat;',                               // (temps, force, rapport de l'image)
    'vec3 T(vec2 p){ return texture2D(uTex, p).rga - 0.5; }',
    'void main(){',
    '  vec2 p = vec2(vUv.x*uEtat.z, vUv.y); float f = uEtat.y;',
    '  vec3 a = T(vec2(p.x*0.17, p.y*0.060 + uEtat.x*0.115)), b = T(vec2(p.x*0.46 + 0.3, p.y*0.15 + uEtat.x*0.21) + a.xy*0.10);',
    '  float m = smoothstep(1.02 - f*1.15, 1.32 - f*1.15, 0.5 + 0.75*a.z + 0.35*b.z);',
    '  gl_FragColor = vec4((a.xy*vec2(0.15, 0.17) + b.xy*vec2(0.045, 0.085))*m*(0.35 + 0.65*f), (0.55*b.z + 0.25*a.z)*m, m);',
    '}'
  ].join('\n');
  // le dessous de l'eau, dans la direction d de chaque pixel : la surface claire au-dessus, les rais du soleil, les bulles qui montent, la mousse du plongeon
  var FS_PLONGE = [
    'varying vec2 vUv; uniform sampler2D uTex; uniform vec3 uFx; uniform vec3 uFy; uniform vec3 uFz; uniform vec4 uEtat; uniform vec3 uFondE; uniform float uAsp;',      // uEtat : (temps, opacité, bulles, mousse)
    'uniform vec3 uSol; uniform vec3 uEsol; uniform vec3 uHaut;',
    COMMUN, SORTIE,
    'float B(vec2 p, float n, float v, float s){',                                               // une couche de bulles : n par demi-hauteur, vitesse v
    '  p = p*n + vec2(0.35*sin(uEtat.x*1.7 + s + p.y*2.0), -uEtat.x*v*n); p.x += 0.37*floor(p.y); vec2 c = floor(p); vec4 h = fract(texture2D(uTex, (c*vec2(37.0, 59.0) + s*17.0 + 0.5)/256.0, -8.0)*vec4(23.7, 31.1, 17.3, 41.9)); vec2 q = fract(p) - 0.5 - (h.rg - 0.5)*0.62; float r = 0.035 + 0.15*h.b*h.b, d = length(q)/r;',
    '  return step(1.0 - uEtat.z*0.72, h.a)*(0.30*smoothstep(1.0, 0.8, d) + 1.0*smoothstep(0.55, 0.9, d)*smoothstep(1.05, 0.95, d) + 1.2*smoothstep(0.35, 0.0, length(q/r - vec2(-0.3, 0.4)))); }',
    'void main(){',
    '  vec3 d = normalize(uFz + vUv.x*uFx + vUv.y*uFy); float h = d.y, haut = smoothstep(-0.75, 0.95, h); vec3 E = uEsol*0.55 + uHaut;',
    '  vec3 c = uFondE*mix(0.16, 1.15, haut*haut) + uFondE*E*0.05;',
    '  vec2 s = d.xz - uSol.xz*(h/max(uSol.y, 0.2)); float l = length(s); vec2 e = s/max(l, 1e-3);',                                  // les rais partent du soleil : on lit le bruit sur un cercle
    '  float r = texture2D(uTex, e*0.11 + vec2(uEtat.x*0.013, 0.2)).a*texture2D(uTex, e*0.29 + vec2(0.6, uEtat.x*0.019)).a; c += E*(uFondE + 0.015)*1.7*smoothstep(0.16, 0.46, r)*smoothstep(0.02, 0.22, l)*exp(-1.15*l);',
    '  float v = max(h, 0.0); vec2 w = d.xz/max(h + 0.12, 0.10); float ri = texture2D(uTex, w*0.055 + uEtat.x*0.016).a + 0.5*texture2D(uTex, w*0.14 - uEtat.x*0.021).a;',
    '  c += (uHaut*0.75 + uFondE*3.0)*pow(v, 2.2)*smoothstep(0.55, 1.05, ri + 0.25*v) + (uEsol*0.16 + uHaut*0.5)*exp(-5.5*l)*(0.55 + 0.9*ri);',      // la surface, vue de dessous
    '  vec2 p = vec2(vUv.x*uAsp, vUv.y); c += (uHaut*0.55 + uFondE)*(B(p, 2.6, 0.55, 1.0) + 0.8*B(p, 5.0, 0.42, 2.0) + 0.5*B(p, 10.0, 0.30, 3.0));',
    '  float m = uEtat.w; if (m > 0.0) { float n = texture2D(uTex, p*0.10 + vec2(0.0, uEtat.x*0.31)).a*0.6 + texture2D(uTex, p*0.31 - vec2(0.02, uEtat.x*0.42)).a*0.4; c = mix(c, (uHaut*1.15 + uEsol*0.26)*(0.72 + 0.45*texture2D(uTex, p*0.62 + vec2(0.0, uEtat.x*0.5)).a) + uFondE*0.4, 0.97*smoothstep(0.88 - 0.76*m, 1.16 - 0.66*m, n)); }',
    '  sortie(c, uEtat.y);',
    '}'
  ].join('\n');
  // texture d'ondes, calculée par la carte graphique : pentes (r, v) et hauteur (b) d'une somme d'ondes répétable
  var FS_VAGUES = [
    'varying vec2 vUv; uniform vec4 uOn[48]; uniform float uKs; uniform float uKh;',
    'void main(){ vec2 u = (vUv*0.5 + 0.5)*6.2831853, s = vec2(0.0); float h = 0.0;',
    '  for (int i = 0; i < 48; i++) { float a = dot(uOn[i].xy, u) + uOn[i].z; h += uOn[i].w*cos(a); s -= uOn[i].w*sin(a)*uOn[i].xy; }',
    '  gl_FragColor = vec4(0.5 + s*uKs, 0.5 + h*uKh, 1.0); }'
  ].join('\n');

  root.FoilShaders = { NONDE: NONDE, VS_OBJ: VS_OBJ, FS_OBJ: FS_OBJ, VS_MONTRE: VS_MONTRE, FS_MONTRE: FS_MONTRE, VS_OMB: VS_OMB, FS_OMB: FS_OMB, VS_EAU: VS_EAU, FS_EAU: FS_EAU, VS_DEC: VS_DEC, FS_DEC: FS_DEC, VS_PLEIN: VS_PLEIN,
    FS_CUIRE: CUBE + '\n' + FS_CUIRE, FS_CIEL: FS_CIEL, VS_SOL: VS_SOL, FS_SOL: FS_SOL, VS_LOIN: VS_LOIN, FS_LOIN: FS_LOIN, VS_BANC: VS_BANC, FS_BANC: FS_BANC, VS_PT: VS_PT, FS_PT: FS_PT,
    FS_REDUIT: FS_REDUIT, FS_GRANDIT: FS_GRANDIT, FS_FINAL: FS_FINAL, FS_VAGUES: FS_VAGUES, VS_GOUTTE: VS_GOUTTE, FS_GOUTTE: FS_GOUTTE, FS_NAPPE: FS_NAPPE, FS_PLONGE: FS_PLONGE };
})(typeof self !== 'undefined' ? self : this);
