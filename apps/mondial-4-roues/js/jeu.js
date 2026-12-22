/* Mondial 4 Roues. Contient three.js (licence MIT, © three.js authors) et meshoptimizer (licence MIT, © Arseny Kapoulkine). */
(()=>{var pd=0,Ih=1,md=2;var Us=1,gd=2,Nr=3,qn=0,on=1,jt=2,ji=0,Dr=1,Fa=2,Lh=3,Nh=4,vc=5;var Ki=100,bd=101,xd=102,vd=103,_d=104,yd=200,_c=201,Md=202,Sd=203,Dh=204,Ua=205,wd=206,Td=207,Ed=208,Ad=209,Rd=210,Cd=211,Pd=212,Id=213,Ld=214,Ko=0,Jo=1,Yo=2,mr=3,$o=4,Zo=5,Qo=6,ec=7,Fh=0,Nd=1,Dd=2,Xn=0,Uh=1,Oh=2,Bh=3,kh=4,zh=5,Hh=6,Gh=7,vh="attached",Fd="detached",Vh=300,Ji=301,hs=302,Oa=303,Ba=304,In=1e3,Tn=1001,gr=1002,wt=1003,Fr=1004;var ka=1005;var st=1006,yc=1007;var cn=1008;var An=1009,Wh=1010,qh=1011,Ur=1012,Mc=1013,li=1014,Mn=1015,fn=1016,Sc=1017,wc=1018,Os=1020,Xh=35902,jh=35899,Kh=1021,Jh=1022,dn=1023,mi=1026,Mi=1027,Tc=1028,Ec=1029,us=1030,Ac=1031;var Rc=1033,za=33776,Ha=33777,Ga=33778,Va=33779,Cc=35840,Pc=35841,Ic=35842,Lc=35843,Nc=36196,Dc=37492,Fc=37496,Uc=37488,Oc=37489,Wa=37490,Bc=37491,kc=37808,zc=37809,Hc=37810,Gc=37811,Vc=37812,Wc=37813,qc=37814,Xc=37815,jc=37816,Kc=37817,Jc=37818,Yc=37819,$c=37820,Zc=37821,Qc=36492,el=36494,tl=36495,nl=36283,il=36284,qa=36285,sl=36286;var Es=2300,As=2301,Xo=2302,_h=2303,yh=2400,Mh=2401,Sh=2402,Ud=2500;var Yh=0,Xa=1,Or=2,Od=3200;var rl=0,Bd=1,Dn="",St="srgb",rn="srgb-linear",da="linear",dt="srgb";var jo=7680;var kd=519,zd=512,Hd=513,Gd=514,$h=515,Vd=516,Wd=517,Zh=518,Qh=519,eu=35044,Si=35048;var tu="300 es",Vn=2e3,br=2001;function mm(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var gm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gm.Float16Array=Float16Array);function bm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function xr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function qd(){let s=xr("canvas");return s.style.display="block",s}var Sf={},vr=null;function pa(...s){let e="THREE."+s.shift();vr?vr("log",e,...s):console.log(e,...s)}function Xd(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ie(...s){s=Xd(s);let e="THREE."+s.shift();if(vr)vr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Be(...s){s=Xd(s);let e="THREE."+s.shift();if(vr)vr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Wn(...s){let e=s.join(" ");e in Sf||(Sf[e]=!0,Ie(...s))}function jd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Kd={[Ko]:Ko,[Yo]:Qo,[$o]:$o,[mr]:Zo,[Jo]:Jo,[Qo]:Yo,[ec]:ec,[Zo]:mr},gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wf=1234567,ua=Math.PI/180,Rs=180/Math.PI;function wi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[s&255]+hn[s>>8&255]+hn[s>>16&255]+hn[s>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function Qe(s,e,t){return Math.max(e,Math.min(t,s))}function nu(s,e){return(s%e+e)%e}function xm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function vm(s,e,t){return s!==e?(t-s)/(e-s):0}function fa(s,e,t){return(1-t)*s+t*e}function _m(s,e,t,n){return fa(s,e,1-Math.exp(-t*n))}function ym(s,e=1){return e-Math.abs(nu(s,e*2)-e)}function Mm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Sm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function wm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Tm(s,e){return s+Math.random()*(e-s)}function Em(s){return s*(.5-Math.random())}function Am(s){s!==void 0&&(wf=s);let e=wf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rm(s){return s*ua}function Cm(s){return s*Rs}function Pm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Im(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function ja(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Lm(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*f,o*l);break;case"YZY":s.set(c*f,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*f,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*p,o*l);break;case"YXY":s.set(c*p,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*p,o*h,o*l);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function al(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function iu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=al(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function su(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=al(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var ol={DEG2RAD:ua,RAD2DEG:Rs,generateUUID:wi,clamp:Qe,euclideanModulo:nu,mapLinear:xm,inverseLerp:vm,lerp:fa,damp:_m,pingpong:ym,smoothstep:Mm,smootherstep:Sm,randInt:wm,randFloat:Tm,randFloatSpread:Em,seededRandom:Am,degToRad:Rm,radToDeg:Cm,isPowerOfTwo:Pm,ceilPowerOfTwo:Im,floorPowerOfTwo:ja,setQuaternionFromProperEuler:Lm,normalize:su,denormalize:iu},lu=class lu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lu.prototype.isVector2=!0;var Ne=lu,qt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||c!==f||l!==p||h!==g){let m=c*f+l*p+h*g+u*x;m<0&&(f=-f,p=-p,g=-g,x=-x,m=-m);let d=1-o;if(m<.9995){let v=Math.acos(m),y=Math.sin(v);d=Math.sin(d*v)/y,o=Math.sin(o*v)/y,c=c*d+f*o,l=l*d+p*o,h=h*d+g*o,u=u*d+x*o}else{c=c*d+f*o,l=l*d+p*o,h=h*d+g*o,u=u*d+x*o;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*p-l*f,e[t+1]=c*g+h*f+l*u-o*p,e[t+2]=l*g+h*p+o*f-c*u,e[t+3]=h*g-o*u-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),f=c(n/2),p=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hu=class hu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xl.copy(this).projectOnVector(e),this.sub(Xl)}reflect(e){return this.sub(Xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hu.prototype.isVector3=!0;var k=hu,Xl=new k,Tf=new qt,uu=class uu{constructor(e,t,n,i,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=i[0],m=i[3],d=i[6],v=i[1],y=i[4],_=i[7],S=i[2],w=i[5],b=i[8];return r[0]=a*x+o*v+c*S,r[3]=a*m+o*y+c*w,r[6]=a*d+o*_+c*b,r[1]=l*x+h*v+u*S,r[4]=l*m+h*y+u*w,r[7]=l*d+h*_+u*b,r[2]=f*x+p*v+g*S,r[5]=f*m+p*y+g*w,r[8]=f*d+p*_+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,p=l*r-a*c,g=t*u+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=f*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-o*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jl.makeScale(e,t)),this}rotate(e){return Wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jl.makeRotation(-e)),this}translate(e,t){return Wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};uu.prototype.isMatrix3=!0;var qe=uu,jl=new qe,Ef=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nm(){let s={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(i.r=pr(i.r),i.g=pr(i.g),i.b=pr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Dn?da:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[rn]:{primaries:e,whitePoint:n,transfer:da,toXYZ:Ef,fromXYZ:Af,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:St},outputColorSpaceConfig:{drawingBufferColorSpace:St}},[St]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Ef,fromXYZ:Af,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:St}}}),s}var Ze=Nm();function zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function pr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ys,tc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ys===void 0&&(Ys=xr("canvas")),Ys.width=e.width,Ys.height=e.height;let i=Ys.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zi(t[n]/255)*255):t[n]=zi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dm=0,_r=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Kl(i[a].image)):r.push(Kl(i[a]))}else r=Kl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Kl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?tc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var Fm=0,Jl=new k,Ut=class s extends gi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Tn,i=Tn,r=st,a=cn,o=dn,c=An,l=s.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=wi(),this.name="",this.source=new _r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case In:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case gr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case In:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case gr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=Vh;Ut.DEFAULT_ANISOTROPY=1;var fu=class fu{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Qe(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(p+1)/2,S=(d+1)/2,w=(h+f)/4,b=(u+x)/4,M=(g+m)/4;return y>_&&y>S?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=w/n,r=b/n):_>S?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=M/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=b/r,i=M/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fu.prototype.isVector4=!0;var tt=fu,nc=class extends gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:st,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Ut({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:st,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new _r(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends nc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cs=class extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=wt,this.minFilter=wt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ic=class extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=wt,this.minFilter=wt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var xc=class xc{constructor(e,t,n,i,r,a,o,c,l,h,u,f,p,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,f,p,g,x,m)}set(e,t,n,i,r,a,o,c,l,h,u,f,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/$s.setFromMatrixColumn(e,0).length(),r=1/$s.setFromMatrixColumn(e,1).length(),a=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,p=c*u,g=l*h,x=l*u;t[0]=f+x*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,p=c*u,g=l*h,x=l*u;t[0]=f-x*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,p=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=g*l-p,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,p=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*c,p=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Um,e,Om)}lookAt(e,t,n){let i=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),ts.crossVectors(n,Cn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),ts.crossVectors(n,Cn)),ts.normalize(),fo.crossVectors(Cn,ts),i[0]=ts.x,i[4]=fo.x,i[8]=Cn.x,i[1]=ts.y,i[5]=fo.y,i[9]=Cn.y,i[2]=ts.z,i[6]=fo.z,i[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],v=n[3],y=n[7],_=n[11],S=n[15],w=i[0],b=i[4],M=i[8],I=i[12],T=i[1],A=i[5],C=i[9],E=i[13],L=i[2],F=i[6],z=i[10],O=i[14],j=i[3],H=i[7],J=i[11],se=i[15];return r[0]=a*w+o*T+c*L+l*j,r[4]=a*b+o*A+c*F+l*H,r[8]=a*M+o*C+c*z+l*J,r[12]=a*I+o*E+c*O+l*se,r[1]=h*w+u*T+f*L+p*j,r[5]=h*b+u*A+f*F+p*H,r[9]=h*M+u*C+f*z+p*J,r[13]=h*I+u*E+f*O+p*se,r[2]=g*w+x*T+m*L+d*j,r[6]=g*b+x*A+m*F+d*H,r[10]=g*M+x*C+m*z+d*J,r[14]=g*I+x*E+m*O+d*se,r[3]=v*w+y*T+_*L+S*j,r[7]=v*b+y*A+_*F+S*H,r[11]=v*M+y*C+_*z+S*J,r[15]=v*I+y*E+_*O+S*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15],v=c*p-l*f,y=o*p-l*u,_=o*f-c*u,S=a*p-l*h,w=a*f-c*h,b=a*u-o*h;return t*(x*v-m*y+d*_)-n*(g*v-m*S+d*w)+i*(g*y-x*S+d*b)-r*(g*_-x*w+m*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+i*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],v=t*o-n*a,y=t*c-i*a,_=t*l-r*a,S=n*c-i*o,w=n*l-r*o,b=i*l-r*c,M=h*x-u*g,I=h*m-f*g,T=h*d-p*g,A=u*m-f*x,C=u*d-p*x,E=f*d-p*m,L=v*E-y*C+_*A+S*T-w*I+b*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/L;return e[0]=(o*E-c*C+l*A)*F,e[1]=(i*C-n*E-r*A)*F,e[2]=(x*b-m*w+d*S)*F,e[3]=(f*w-u*b-p*S)*F,e[4]=(c*T-a*E-l*I)*F,e[5]=(t*E-i*T+r*I)*F,e[6]=(m*_-g*b-d*y)*F,e[7]=(h*b-f*_+p*y)*F,e[8]=(a*C-o*T+l*M)*F,e[9]=(n*T-t*C-r*M)*F,e[10]=(g*w-x*_+d*v)*F,e[11]=(u*_-h*w-p*v)*F,e[12]=(o*I-a*A-c*M)*F,e[13]=(t*A-n*I+i*M)*F,e[14]=(x*y-g*S-m*v)*F,e[15]=(h*S-u*y+f*v)*F,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,p=r*h,g=r*u,x=a*h,m=a*u,d=o*u,v=c*l,y=c*h,_=c*u,S=n.x,w=n.y,b=n.z;return i[0]=(1-(x+d))*S,i[1]=(p+_)*S,i[2]=(g-y)*S,i[3]=0,i[4]=(p-_)*w,i[5]=(1-(f+d))*w,i[6]=(m+v)*w,i[7]=0,i[8]=(g+y)*b,i[9]=(m-v)*b,i[10]=(1-(f+x))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=$s.set(i[0],i[1],i[2]).length(),o=$s.set(i[4],i[5],i[6]).length(),c=$s.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ei.copy(this);let l=1/a,h=1/o,u=1/c;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,r,a,o=Vn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),p=(n+i)/(n-i),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===Vn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===br)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Vn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),p=-(n+i)/(n-i),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===Vn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===br)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};xc.prototype.isMatrix4=!0;var ke=xc,$s=new k,ei=new ke,Um=new k(0,0,0),Om=new k(1,1,1),ts=new k,fo=new k,Cn=new k,Rf=new ke,Cf=new qt,ri=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cf.setFromEuler(this),this.setFromQuaternion(Cf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var ma=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bm=0,Pf=new k,Zs=new qt,Ni=new ke,po=new k,Zr=new k,km=new k,zm=new qt,If=new k(1,0,0),Lf=new k(0,1,0),Nf=new k(0,0,1),Df={type:"added"},Hm={type:"removed"},Qs={type:"childadded",child:null},Yl={type:"childremoved",child:null},$l=!0,Zl=!0,Pt=class s extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new k,t=new ri,n=new qt,i=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ke},normalMatrix:{value:new qe}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=$l,this.matrixWorldAutoUpdate=Zl,this.matrixWorldNeedsUpdate=!1,this.layers=new ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(If,e)}rotateY(e){return this.rotateOnAxis(Lf,e)}rotateZ(e){return this.rotateOnAxis(Nf,e)}translateOnAxis(e,t){return Pf.copy(e).applyQuaternion(this.quaternion),this.position.add(Pf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(If,e)}translateY(e){return this.translateOnAxis(Lf,e)}translateZ(e){return this.translateOnAxis(Nf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?po.copy(e):po.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Zr,po,this.up):Ni.lookAt(po,Zr,this.up),this.quaternion.setFromRotationMatrix(Ni),i&&(Ni.extractRotation(i.matrixWorld),Zs.setFromRotationMatrix(Ni),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Df),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hm),Yl.child=e,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Df),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,e,km),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,zm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$l}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$l=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zl=e}};Pt.DEFAULT_UP=new k(0,1,0);var ft=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gm={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gm)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},ys={h:0,s:0,l:0};function Ql(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ze.workingColorSpace){if(e=nu(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ql(a,r,e+1/3),this.g=Ql(a,r,e),this.b=Ql(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,i),this}setStyle(e,t=St){function n(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){let n=Jd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return Ze.workingToColorSpace(un.copy(this),e),Math.round(Qe(un.r*255,0,255))*65536+Math.round(Qe(un.g*255,0,255))*256+Math.round(Qe(un.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(un.copy(this),t);let n=un.r,i=un.g,r=un.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=St){Ze.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,i=un.b;return e!==St?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(ys),ti.s===0&&(ti.h=ys.h),ys.s===0&&(ys.h=ti.h);let n=fa(ti.h,ys.h,t),i=fa(ti.s,ys.s,t),r=fa(ti.l,ys.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new ye;ye.NAMES=Jd;var ga=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ye(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ai=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ni=new k,Di=new k,eh=new k,Fi=new k,er=new k,tr=new k,Ff=new k,th=new k,nh=new k,ih=new k,sh=new tt,rh=new tt,ah=new tt,Mr=class s{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ni.subVectors(e,t),i.cross(ni);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ni.subVectors(i,t),Di.subVectors(n,t),eh.subVectors(e,t);let a=ni.dot(ni),o=ni.dot(Di),c=ni.dot(eh),l=Di.dot(Di),h=Di.dot(eh),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(a,Fi.y),c.addScaledVector(o,Fi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return sh.setScalar(0),rh.setScalar(0),ah.setScalar(0),sh.fromBufferAttribute(e,t),rh.fromBufferAttribute(e,n),ah.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(sh,r.x),a.addScaledVector(rh,r.y),a.addScaledVector(ah,r.z),a}static isFrontFacing(e,t,n,i){return ni.subVectors(n,t),Di.subVectors(e,t),ni.cross(Di).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ni.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;er.subVectors(i,n),tr.subVectors(r,n),th.subVectors(e,n);let c=er.dot(th),l=tr.dot(th);if(c<=0&&l<=0)return t.copy(n);nh.subVectors(e,i);let h=er.dot(nh),u=tr.dot(nh);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(er,a);ih.subVectors(e,r);let p=er.dot(ih),g=tr.dot(ih);if(g>=0&&p<=g)return t.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(tr,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Ff.subVectors(r,i),o=(u-h)/(u-h+(p-g)),t.copy(i).addScaledVector(Ff,o);let d=1/(m+x+f);return a=x*d,o=f*d,t.copy(n).addScaledVector(er,a).addScaledVector(tr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ln=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(e.matrixWorld),this.union(mo)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Qr),go.subVectors(this.max,Qr),nr.subVectors(e.a,Qr),ir.subVectors(e.b,Qr),sr.subVectors(e.c,Qr),!oh(Vm,nr,ir,sr,go)))return!1;ns.subVectors(ir,nr),is.subVectors(sr,ir),Ms.subVectors(nr,sr);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Ms.z,Ms.y,ns.z,0,-ns.x,is.z,0,-is.x,Ms.z,0,-Ms.x,-ns.y,ns.x,0,-is.y,is.x,0,-Ms.y,Ms.x,0];return oh(t,nr,ir,sr,go)?(bo.crossVectors(ns,is),t=[bo.x,bo.y,bo.z],oh(t,nr,ir,sr,go)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new k,new k,new k,new k,new k,new k,new k,new k],ii=new k,mo=new Ln,nr=new k,ir=new k,sr=new k,ns=new k,is=new k,Ms=new k,Qr=new k,go=new k,bo=new k,Ss=new k,Vm=[1,0,0,0,1,0,0,0,1];function oh(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ss.fromArray(s,r);let o=i.x*Math.abs(Ss.x)+i.y*Math.abs(Ss.y)+i.z*Math.abs(Ss.z),c=e.dot(Ss),l=t.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Gt=new k,xo=new Ne,Wm=0,it=class extends gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=eu,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=e!==void 0?al(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):iu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):su(e,this.array)}};var Sr=class extends it{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wr=class extends it{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var en=class extends it{constructor(e,t,n){super(new Float32Array(e),t,n)}},qm=new Ln,ea=new k,ch=new k,tn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ea,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(ch)),this.expandByPoint(ea.copy(e.center).sub(ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xm=0,Gn=new ke,lh=new Pt,rr=new k,Pn=new Ln,ta=new Ln,fi=new k,vo=new k,_o=new k,Dt=class s extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mm(e)?wr:Sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return lh.lookAt(e),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new en(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(vo.addVectors(this.boundingBox.min,Pn.min),_o.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(vo),this.boundingBox.expandByPoint(_o)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ta.setFromBufferAttribute(o),this.morphTargetsRelative?(vo.addVectors(Pn.min,ta.min),_o.addVectors(Pn.max,ta.max),Pn.expandByPoint(vo),Pn.expandByPoint(_o)):(Pn.expandByPoint(ta.min),Pn.expandByPoint(ta.max))}Pn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)fi.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(fi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)fi.fromBufferAttribute(o,l),c&&(rr.fromBufferAttribute(e,l),fi.add(rr)),i=Math.max(i,n.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new it(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new k,c[I]=new k;let h=new k,u=new k,f=new k,p=new Ne,g=new Ne,x=new Ne,m=new k,d=new k;function v(I,T,A){l[I]=l[T]=l[A]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,A),p.fromBufferAttribute(r,I),g.fromBufferAttribute(r,T),x.fromBufferAttribute(r,A),u.sub(h),f.sub(h),g.sub(p),x.sub(p);let C=1/(g.x*x.y-x.x*g.y);isFinite(C)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(C),d.copy(f).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(C),o[I].add(m),o[T].add(m),o[A].add(m),c[I].add(d),c[T].add(d),c[A].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,T=y.length;I<T;++I){let A=y[I],C=A.start,E=A.count;for(let L=C,F=Math.min(e.count,C+E);L<F;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let _=new k,S=new k,w=new k,b=new k;function M(I){w.fromBufferAttribute(i,I),b.copy(w);let T=o[I];_.copy(T),_.sub(w.multiplyScalar(w.dot(T))).normalize(),_.lengthSq()===0&&(Math.abs(b.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(b,_).normalize()),S.crossVectors(b,T);let C=S.dot(c[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,C)}for(let I=0,T=n.count;I<T;++I)l[I]&&M(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new k,r=new k,a=new k,o=new k,c=new k,l=new k,h=new k,u=new k;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fi.fromBufferAttribute(e,t),fi.normalize(),e.setXYZ(t,fi.x,fi.y,fi.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new it(f,h,u)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ps=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=eu,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Uf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Uf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Uf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=wi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var _n=new k,as=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?al(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new it(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):iu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):su(e,this.data.array)}},hh=new k,jm=new k,Km=new qe,si=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=hh.subVectors(n,t).cross(jm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(hh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Km.getNormalMatrix(e),i=this.coplanarPoint(hh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jm=0,yn=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=Dr,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=Ua,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jo,this.stencilZFail=jo,this.stencilZPass=jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Tr=class extends yn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ar,na=new k,or=new k,cr=new k,lr=new Ne,ia=new Ne,Yd=new ke,yo=new k,sa=new k,Mo=new k,Of=new Ne,uh=new Ne,Bf=new Ne,ba=class extends Pt{constructor(e=new Tr){if(super(),this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new Dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ps(t,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new as(n,3,0,!1)),ar.setAttribute("uv",new as(n,2,3,!1))}this.geometry=ar,this.material=e,this.center=new Ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Be('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),or.setFromMatrixScale(this.matrixWorld),Yd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),cr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&or.multiplyScalar(-cr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;So(yo.set(-.5,-.5,0),cr,a,or,i,r),So(sa.set(.5,-.5,0),cr,a,or,i,r),So(Mo.set(.5,.5,0),cr,a,or,i,r),Of.set(0,0),uh.set(1,0),Bf.set(1,1);let o=e.ray.intersectTriangle(yo,sa,Mo,!1,na);if(o===null&&(So(sa.set(-.5,.5,0),cr,a,or,i,r),uh.set(0,1),o=e.ray.intersectTriangle(yo,Mo,sa,!1,na),o===null))return;let c=e.ray.origin.distanceTo(na);c<e.near||c>e.far||t.push({distance:c,point:na.clone(),uv:Mr.getInterpolation(na,yo,sa,Mo,Of,uh,Bf,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function So(s,e,t,n,i,r){lr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(ia.x=r*lr.x-i*lr.y,ia.y=i*lr.x+r*lr.y):ia.copy(lr),s.copy(e),s.x+=ia.x,s.y+=ia.y,s.applyMatrix4(Yd)}var Oi=new k,fh=new k,wo=new k,To=new k,Is=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){fh.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),To.copy(this.origin).sub(fh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wo),o=To.dot(this.direction),c=-To.dot(wo),l=To.lengthSq(),h=Math.abs(1-a*a),u,f,p,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(fh).addScaledVector(wo,f),p}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),i=Oi.dot(Oi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,p=e.z-a.z,g=t.x-a.x,x=t.y-a.y,m=t.z-a.z,d=n.x-a.x,v=n.y-a.y,y=n.z-a.z,_=Math.abs(c),S=Math.abs(l),w=Math.abs(h),b,M,I,T,A,C,E,L,F,z,O,j;if(_>=S&&_>=w?(I=c,C=u,F=g,j=d,c>=0?(b=l,M=h,T=f,A=p,E=x,L=m,z=v,O=y):(b=h,M=l,T=p,A=f,E=m,L=x,z=y,O=v)):S>=w?(I=l,C=f,F=x,j=v,l>=0?(b=h,M=c,T=p,A=u,E=m,L=g,z=y,O=d):(b=c,M=h,T=u,A=p,E=g,L=m,z=d,O=y)):(I=h,C=p,F=m,j=y,h>=0?(b=c,M=l,T=u,A=f,E=g,L=x,z=d,O=v):(b=l,M=c,T=f,A=u,E=x,L=g,z=v,O=d)),I===0)return null;let H=b/I,J=M/I,se=1/I,ie=T-H*C,_e=A-J*C,K=E-H*F,ae=L-J*F,oe=z-H*j,Se=O-J*j,le=oe*ae-Se*K,Le=ie*Se-_e*oe,gt=K*_e-ae*ie;if(i){if(le<0||Le<0||gt<0)return null}else if((le<0||Le<0||gt<0)&&(le>0||Le>0||gt>0))return null;let De=le+Le+gt;if(De===0)return null;let ht=se*(le*C+Le*F+gt*j);return(De>0?ht<0:ht>0)?null:this.at(ht/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bi=class extends yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kf=new ke,ws=new Is,Eo=new tn,zf=new k,Ao=new k,Ro=new k,Co=new k,Hf=new k,Gf=new k,Vf=new k,Po=new Ne,Io=new Ne,Lo=new Ne,dh=new tt,No=new tt,Wf=new k,Do=new k,lt=class extends Pt{constructor(e=new Dt,t=new bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){No.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(dh.fromBufferAttribute(a[l],t),o?No.addScaledVector(dh,u):No.addScaledVector(dh.sub(n),u))}n.add(No)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(Eo.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Eo,zf)===null||ws.origin.distanceToSquared(zf)>(e.far-e.near)**2))&&(kf.copy(r).invert(),ws.copy(e.ray).applyMatrix4(kf),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,S=y;_<S;_+=3){let w=o.getX(_),b=o.getX(_+1),M=o.getX(_+2);i=Fo(this,d,e,n,l,h,u,w,b,M),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);i=Fo(this,a,e,n,l,h,u,v,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,S=y;_<S;_+=3){let w=_,b=_+1,M=_+2;i=Fo(this,d,e,n,l,h,u,w,b,M),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=m,y=m+1,_=m+2;i=Fo(this,a,e,n,l,h,u,v,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Ym(s,e,t,n,i,r,a,o){let c;if(e.side===on?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===qn,o),c===null)return null;Do.copy(o),Do.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Do);return l<t.near||l>t.far?null:{distance:l,point:Do.clone(),object:s}}function Fo(s,e,t,n,i,r,a,o,c,l){s.getVertexAttribute("position",o,Ao),s.getVertexAttribute("position",c,Ro),s.getVertexAttribute("position",l,Co);let h=Ym(s,e,t,n,Ao,Ro,Co,Wf);if(h){let u=new k;Mr.getBarycoord(Wf,Ao,Ro,Co,u),i&&(s.getVertexAttribute("uv",o,Po),s.getVertexAttribute("uv",c,Io),s.getVertexAttribute("uv",l,Lo),h.uv=new Ne().addScaledVector(Po,u.x).addScaledVector(Io,u.y).addScaledVector(Lo,u.z)),r&&(s.getVertexAttribute("uv1",o,Po),s.getVertexAttribute("uv1",c,Io),s.getVertexAttribute("uv1",l,Lo),h.uv1=new Ne().addScaledVector(Po,u.x).addScaledVector(Io,u.y).addScaledVector(Lo,u.z)),a&&(s.getVertexAttribute("normal",o,Hf),s.getVertexAttribute("normal",c,Gf),s.getVertexAttribute("normal",l,Vf),h.normal=new k().addScaledVector(Hf,u.x).addScaledVector(Gf,u.y).addScaledVector(Vf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new k,materialIndex:0};Mr.getNormal(Ao,Ro,Co,f.normal),h.face=f,h.barycoord=u}return h}var ra=new tt,qf=new tt,Xf=new tt,jf=new tt,aa=new tt,Uo=new k,ph=new tn,Kf=new ke,mh=new Is,xa=class extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vh,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Uo),this.boundingBox.expandByPoint(Uo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Uo),this.boundingSphere.expandByPoint(Uo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ph.copy(this.boundingSphere),ph.applyMatrix4(i),e.ray.intersectsSphere(ph)!==!1&&(Kf.copy(i).invert(),mh.copy(e.ray).applyMatrix4(Kf),!(this.boundingBox!==null&&mh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,mh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(aa.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,aa),n.x=aa.x,n.y=aa.y,n.z=aa.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;qf.fromBufferAttribute(i.attributes.skinIndex,e),Xf.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(ra.copy(t),t.set(0,0,0,0)):(ra.set(t.x,t.y,t.z,1),t.set(0,0,0)),ra.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Xf.getComponent(r);if(a!==0){let o=qf.getComponent(r);jf.copy(ra).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(jf,a)}}return t.isVector4&&(t.w=ra.w),t.applyMatrix4(this.bindMatrixInverse)}},Er=class extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Nn=class extends Ut{constructor(e=null,t=1,n=1,i,r,a,o,c,l=wt,h=wt,u,f){super(null,a,o,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jf=new ke,$m=new ke,va=class s{constructor(e=[],t=[]){this.uuid=wi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:$m;Jf.multiplyMatrices(o,t[r]),Jf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Nn(t,e,e,dn,Mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ie("Skeleton: No bone found with UUID:",r),a=new Er),this.bones.push(a),this.boneInverses.push(new ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},nn=class extends it{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hr=new ke,Yf=new ke,Oo=[],$f=new Ln,Zm=new ke,oa=new lt,ca=new tn,os=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Zm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),$f.copy(e.boundingBox).applyMatrix4(hr),this.boundingBox.union($f)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),ca.copy(e.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(n),e.ray.intersectsSphere(ca)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,hr),Yf.multiplyMatrices(n,hr),oa.matrixWorld=Yf,oa.raycast(e,Oo);for(let a=0,o=Oo.length;a<o;a++){let c=Oo[a];c.instanceId=r,c.object=this,t.push(c)}Oo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nn(new Float32Array(i*this.count),i,this.count,Tc,Mn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ts=new tn,Qm=new Ne(.5,.5),Bo=new k,xi=class{constructor(e=new si,t=new si,n=new si,i=new si,r=new si,a=new si){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],x=r[9],m=r[10],d=r[11],v=r[12],y=r[13],_=r[14],S=r[15];if(i[0].setComponents(l-a,p-h,d-g,S-v).normalize(),i[1].setComponents(l+a,p+h,d+g,S+v).normalize(),i[2].setComponents(l+o,p+u,d+x,S+y).normalize(),i[3].setComponents(l-o,p-u,d-x,S-y).normalize(),n)i[4].setComponents(c,f,m,_).normalize(),i[5].setComponents(l-c,p-f,d-m,S-_).normalize();else if(i[4].setComponents(l-c,p-f,d-m,S-_).normalize(),t===Vn)i[5].setComponents(l+c,p+f,d+m,S+_).normalize();else if(t===br)i[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);let t=Qm.distanceTo(e.center);return Ts.radius=.7071067811865476+t,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Bo.x=i.normal.x>0?e.max.x:e.min.x,Bo.y=i.normal.y>0?e.max.y:e.min.y,Bo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zf=new ke,sc=class s{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Zf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new xi),n[i].setFromProjectionMatrix(Zf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new xi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Ar=class extends yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rc=new k,ac=new k,Qf=new ke,la=new Is,ko=new tn,gh=new k,ed=new k,Ls=class extends Pt{constructor(e=new Dt,t=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)rc.fromBufferAttribute(t,i-1),ac.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=rc.distanceTo(ac);e.setAttribute("lineDistance",new en(n,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(i),ko.radius+=r,e.ray.intersectsSphere(ko)===!1)return;Qf.copy(i).invert(),la.copy(e.ray).applyMatrix4(Qf);let o=r/i.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=l){let d=h.getX(x),v=h.getX(x+1),y=zo(this,e,la,c,d,v,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),d=zo(this,e,la,c,x,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=l){let d=zo(this,e,la,c,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=zo(this,e,la,c,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zo(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(rc.fromBufferAttribute(o,i),ac.fromBufferAttribute(o,r),t.distanceSqToSegment(rc,ac,gh,ed)>n)return;gh.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(gh);if(!(l<e.near||l>e.far))return{distance:l,point:ed.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var td=new k,nd=new k,_a=class extends Ls{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)td.fromBufferAttribute(t,i),nd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+td.distanceTo(nd);e.setAttribute("lineDistance",new en(n,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ya=class extends Ls{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Rr=class extends yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},id=new ke,wh=new Is,Ho=new tn,Go=new k,Ma=class extends Pt{constructor(e=new Dt,t=new Rr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(i),Ho.radius+=r,e.ray.intersectsSphere(Ho)===!1)return;id.copy(i).invert(),wh.copy(e.ray).applyMatrix4(id);let o=r/i.getMaxScaleOnAxis(),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=f,x=p;g<x;g++){let m=l.getX(g);Go.fromBufferAttribute(u,m),sd(Go,m,c,i,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,x=p;g<x;g++)Go.fromBufferAttribute(u,g),sd(Go,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function sd(s,e,t,n,i,r,a){let o=wh.distanceSqToPoint(s);if(o<t){let c=new k;wh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Sa=class extends Ut{constructor(e=[],t=Ji,n,i,r,a,o,c,l,h){super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vi=class extends Ut{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends Ut{constructor(e,t,n=li,i,r,a,o=wt,c=wt,l,h=mi,u=1){if(h!==mi&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wa=class extends Hi{constructor(e,t=li,n=Ji,i,r,a=wt,o=wt,c,l=mi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ta=class extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cr=class s extends Dt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new en(l,3)),this.setAttribute("normal",new en(h,3)),this.setAttribute("uv",new en(u,2));function g(x,m,d,v,y,_,S,w,b,M,I){let T=_/b,A=S/M,C=_/2,E=S/2,L=w/2,F=b+1,z=M+1,O=0,j=0,H=new k;for(let J=0;J<z;J++){let se=J*A-E;for(let ie=0;ie<F;ie++){let _e=ie*T-C;H[x]=_e*v,H[m]=se*y,H[d]=L,l.push(H.x,H.y,H.z),H[x]=0,H[m]=0,H[d]=w>0?1:-1,h.push(H.x,H.y,H.z),u.push(ie/b),u.push(1-J/M),O+=1}}for(let J=0;J<M;J++)for(let se=0;se<b;se++){let ie=f+se+F*J,_e=f+se+F*(J+1),K=f+(se+1)+F*(J+1),ae=f+(se+1)+F*J;c.push(ie,_e,ae),c.push(_e,K,ae),j+=6}o.addGroup(p,j,I),p+=j,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var oi=class s extends Dt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,f=t/c,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let v=d*f-a;for(let y=0;y<l;y++){let _=y*u-r;g.push(_,-v,0),x.push(0,0,1),m.push(y/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<o;v++){let y=v+l*d,_=v+l*(d+1),S=v+1+l*(d+1),w=v+1+l*d;p.push(y,_,w),p.push(_,S,w)}this.setIndex(p),this.setAttribute("position",new en(g,3)),this.setAttribute("normal",new en(x,3)),this.setAttribute("uv",new en(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ea=class s extends Dt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new k,f=new k,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let v=[],y=d/n,_=a+y*o,S=e*Math.cos(_),w=Math.sqrt(e*e-S*S),b=0;d===0&&a===0?b=.5/t:d===n&&c===Math.PI&&(b=-.5/t);for(let M=0;M<=t;M++){let I=M/t,T=i+I*r;u.x=-w*Math.cos(T),u.y=S,u.z=w*Math.sin(T),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(I+b,1-y),v.push(l++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<t;v++){let y=h[d][v+1],_=h[d][v],S=h[d+1][v],w=h[d+1][v+1];(d!==0||a>0)&&p.push(y,_,w),(d!==n-1||c<Math.PI)&&p.push(_,S,w)}this.setIndex(p),this.setAttribute("position",new en(g,3)),this.setAttribute("normal",new en(x,3)),this.setAttribute("uv",new en(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Bs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(rd(i))i.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(rd(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function pn(s){let e={};for(let t=0;t<s.length;t++){let n=Bs(s[t]);for(let i in n)e[i]=n[i]}return e}function rd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function eg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ru(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var $d={clone:Bs,merge:pn},tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ot=class extends yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tg,this.fragmentShader=ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=eg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ye().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(i.value);break;case"v3":this.uniforms[n].value=new k().fromArray(i.value);break;case"v4":this.uniforms[n].value=new tt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oc=class extends Ot{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ft=class extends yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},an=class extends Ft{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var cc=class extends yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lc=class extends yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ha(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function ig(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ad(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function sg(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var _i=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hc=class extends _i{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yh,endingEnd:yh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mh:r=e,o=2*t-n;break;case Sh:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Mh:a=e,c=2*n-t;break;case Sh:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let S=0;S!==o;++S)r[S]=d*a[h+S]+v*a[l+S]+y*a[c+S]+_*a[u+S];return r}},uc=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},fc=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},dc=class extends _i{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(i-t),x=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*g;return r}let f=o*2,p=e-1;for(let g=0;g!==o;++g){let x=a[l+g],m=a[c+g],d=p*f+g*2,v=u[d],y=u[d+1],_=e*f+g*2,S=h[_],w=h[_+1],b=ag(n,t,v,S,i);r[g]=Zd(b,x,y,w,m)}return r}};function Zd(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function rg(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function ag(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Zd(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let c=rg(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var En=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rs(t,this.TimeBufferType),this.values=rs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rs(e.times,Array),values:rs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ha(e.settings)&&(n.settings={inTangents:rs(e.settings.inTangents,Array),outTangents:rs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Es:t=this.InterpolantFactoryMethodDiscrete;break;case As:t=this.InterpolantFactoryMethodLinear;break;case Xo:t=this.InterpolantFactoryMethodSmooth;break;case _h:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ie("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Es;case this.InterpolantFactoryMethodLinear:return As;case this.InterpolantFactoryMethodSmooth:return Xo;case this.InterpolantFactoryMethodBezier:return _h}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ha(this.settings)&&(od(this.settings.inTangents,e),od(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ha(this.settings)&&(cd(this.settings.inTangents,e),cd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Be("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Be("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&bm(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){Be("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Xo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ha(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function od(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function cd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=As;var Gi=class extends En{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Es;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends En{constructor(e,t,n,i){super(e,t,n,i)}};Aa.prototype.ValueTypeName="color";var Vi=class extends En{constructor(e,t,n,i){super(e,t,n,i)}};Vi.prototype.ValueTypeName="number";var pc=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)qt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Wi=class extends En{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}};Wi.prototype.ValueTypeName="quaternion";Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends En{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Es;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends En{constructor(e,t,n,i){super(e,t,n,i)}};cs.prototype.ValueTypeName="vector";var Ra=class{constructor(e="",t=-1,n=[],i=Ud){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=wi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(cg(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(En.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=ig(c);c=ad(c,1,h),l=ad(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Vi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function og(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vi;case"vector":case"vector2":case"vector3":case"vector4":return cs;case"color":return Aa;case"quaternion":return Wi;case"bool":case"boolean":return Gi;case"string":return qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function cg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=og(s.type);if(s.times===void 0){let n=[],i=[];sg(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),ha(s.settings)&&(t.settings={inTangents:rs(s.settings.inTangents,Float32Array),outTangents:rs(s.settings.outTangents,Float32Array)}),t}var pi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(ld(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!ld(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function ld(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var mc=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qd=new mc,yi=class{constructor(e){this.manager=e!==void 0?e:Qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bi={},Th=class extends Error{constructor(e,t){super(e),this.response=t}},Pr=class extends yi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=pi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Bi[e]!==void 0){Bi[e].push({onLoad:t,onProgress:n,onError:i});return}Bi[e]=[],Bi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Bi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0,x=0,m=new ReadableStream({start(d){v();function v(){u.read().then(({done:y,value:_})=>{if(y)d.close();else{x+=_.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let w=0,b=h.length;w<b;w++){let M=h[w];M.onProgress&&M.onProgress(S)}d.enqueue(_),v()}},y=>{d.error(y)})}}});return new Response(m)}else throw new Th(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{pi.add(`file:${e}`,l);let h=Bi[e];delete Bi[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=Bi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Bi[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ur=new WeakMap,gc=class extends yi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=pi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ur.get(a);u===void 0&&(u=[],ur.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=xr("img");function c(){h(),t&&t(this);let u=ur.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}ur.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),pi.remove(`image:${e}`);let f=ur.get(this)||[];for(let p=0;p<f.length;p++){let g=f[p];g.onError&&g.onError(u)}ur.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),pi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ca=class extends yi{constructor(e){super(e)}load(e,t,n,i){let r=new Ut,a=new gc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ns=class extends Pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Pa=class extends Ns{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bh=new ke,hd=new k,ud=new k,Ir=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xi,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hd.setFromMatrixPosition(e.matrixWorld),t.position.copy(hd),ud.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ud),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){bh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===br||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(bh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vo=new k,Wo=new qt,di=new k,Ia=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Vo,Wo,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Wo,di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Vo,Wo,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Wo,di.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ss=new k,fd=new Ne,dd=new Ne,Wt=class extends Ia{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,fd,dd),t.subVectors(dd,fd)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ua*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Eh=class extends Ir{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Rs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ds=class extends Ns{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Eh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ah=class extends Ir{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0}},La=class extends Ns{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ci=class extends Ia{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rh=class extends Ir{constructor(){super(new ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fs=class extends Ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new Rh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Xi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ls=class extends Dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var xh=new WeakMap,Na=class extends yi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=pi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{xh.has(a)===!0?(i&&i(xh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return pi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),xh.set(c,l),pi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});pi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fr=-90,dr=1,Lr=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Wt(fr,dr,e,t);i.layers=this.layers,this.add(i);let r=new Wt(fr,dr,e,t);r.layers=this.layers,this.add(r);let a=new Wt(fr,dr,e,t);a.layers=this.layers,this.add(a);let o=new Wt(fr,dr,e,t);o.layers=this.layers,this.add(o);let c=new Wt(fr,dr,e,t);c.layers=this.layers,this.add(c);let l=new Wt(fr,dr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},bc=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var au="\\[\\]\\.:\\/",lg=new RegExp("["+au+"]","g"),ou="[^"+au+"]",hg="[^"+au.replace("\\.","")+"]",ug=/((?:WC+[\/:])*)/.source.replace("WC",ou),fg=/(WCOD+)?/.source.replace("WCOD",hg),dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),pg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),mg=new RegExp("^"+ug+fg+dg+pg+"$"),gg=["material","materials","bones","map"],qo=["__proto__","constructor","prototype"],Ch=class{constructor(e,t,n){let i=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lg,"")}static parseTrackName(e){let t=mg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);gg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(qo.includes(n)||qo.includes(t.objectIndex)||qo.includes(i)||qo.includes(r)){Be("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Be("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Ch;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r_=new Float32Array(1);var du=class du{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};du.prototype.isMatrix2=!0;var Ph=du;var ki=bg();function bg(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function xg(s){Math.abs(s)>65504&&Ie("DataUtils.toHalfFloat(): Value out of range."),s=Qe(s,-65504,65504),ki.floatView[0]=s;let e=ki.uint32View[0],t=e>>23&511;return ki.baseTable[t]+((e&8388607)>>ki.shiftTable[t])}function vg(s){let e=s>>10;return ki.uint32View[0]=ki.mantissaTable[ki.offsetTable[e]+(s&1023)]+ki.exponentTable[e],ki.floatView[0]}var Da=class{static toHalfFloat(e){return xg(e)}static fromHalfFloat(e){return vg(e)}};function cu(s,e,t,n){let i=_g(n);switch(t){case Kh:return s*e;case Tc:return s*e/i.components*i.byteLength;case Ec:return s*e/i.components*i.byteLength;case us:return s*e*2/i.components*i.byteLength;case Ac:return s*e*2/i.components*i.byteLength;case Jh:return s*e*3/i.components*i.byteLength;case dn:return s*e*4/i.components*i.byteLength;case Rc:return s*e*4/i.components*i.byteLength;case za:case Ha:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ga:case Va:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pc:case Lc:return Math.max(s,16)*Math.max(e,8)/4;case Cc:case Ic:return Math.max(s,8)*Math.max(e,8)/2;case Nc:case Dc:case Uc:case Oc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Fc:case Wa:case Bc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case qc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case jc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case $c:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Qc:case el:case tl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case nl:case il:return Math.ceil(s/4)*Math.ceil(e/4)*8;case qa:case sl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _g(s){switch(s){case An:case Wh:return{byteLength:1,components:1};case Ur:case qh:case fn:return{byteLength:2,components:1};case Sc:case wc:return{byteLength:2,components:4};case li:case Mc:case Mn:return{byteLength:4,components:1};case Xh:case jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function yp(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Mg(s){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,f=h.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,h,u),c.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,h){let u=l.array,f=l.updateRanges;if(s.bindBuffer(h,c),f.length===0)s.bufferSubData(h,0,u);else{f.sort(i);let p=0;for(let g=1;g<f.length;g++){let x=f[p],m=f[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,f[p]=m)}f.length=p+1;for(let g=0,x=f.length;g<x;g++){let m=f[g];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(s.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ig=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ug=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Og=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Xg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,jg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,r0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,h0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,p0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,m0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,_0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,y0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,M0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,L0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,k0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,H0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,q0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,X0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ib=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,rb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ab=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ob=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,cb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,hb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ub=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,fb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,db=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,yb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ab=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Cb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Pb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ib=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Db=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Fb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ub=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ob=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Hb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Vb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,jb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,$b=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ex=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,tx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:Sg,alphahash_pars_fragment:wg,alphamap_fragment:Tg,alphamap_pars_fragment:Eg,alphatest_fragment:Ag,alphatest_pars_fragment:Rg,aomap_fragment:Cg,aomap_pars_fragment:Pg,batching_pars_vertex:Ig,batching_vertex:Lg,begin_vertex:Ng,beginnormal_vertex:Dg,bsdfs:Fg,iridescence_fragment:Ug,bumpmap_pars_fragment:Og,clipping_planes_fragment:Bg,clipping_planes_pars_fragment:kg,clipping_planes_pars_vertex:zg,clipping_planes_vertex:Hg,color_fragment:Gg,color_pars_fragment:Vg,color_pars_vertex:Wg,color_vertex:qg,common:Xg,defaultnormal_vertex:jg,displacementmap_pars_vertex:Kg,displacementmap_vertex:Jg,emissivemap_fragment:Yg,emissivemap_pars_fragment:$g,colorspace_fragment:Zg,colorspace_pars_fragment:Qg,envmap_fragment:e0,envmap_common_pars_fragment:t0,envmap_pars_fragment:n0,envmap_pars_vertex:i0,envmap_physical_pars_fragment:p0,envmap_vertex:s0,fog_vertex:r0,fog_pars_vertex:a0,fog_fragment:o0,fog_pars_fragment:c0,gradientmap_pars_fragment:l0,lightmap_pars_fragment:h0,lights_lambert_fragment:u0,lights_lambert_pars_fragment:f0,lights_pars_begin:d0,lights_toon_fragment:m0,lights_toon_pars_fragment:g0,lights_phong_fragment:b0,lights_phong_pars_fragment:x0,lights_physical_fragment:v0,lights_physical_pars_fragment:_0,lights_fragment_begin:y0,lights_fragment_maps:M0,lights_fragment_end:S0,lightprobes_pars_fragment:w0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:E0,logdepthbuf_pars_vertex:A0,logdepthbuf_vertex:R0,map_fragment:C0,map_pars_fragment:P0,map_particle_fragment:I0,map_particle_pars_fragment:L0,metalnessmap_fragment:N0,metalnessmap_pars_fragment:D0,morphinstance_vertex:F0,morphcolor_vertex:U0,morphnormal_vertex:O0,morphtarget_pars_vertex:B0,morphtarget_vertex:k0,normal_fragment_begin:z0,normal_fragment_maps:H0,normal_pars_fragment:G0,normal_pars_vertex:V0,normal_vertex:W0,normalmap_pars_fragment:q0,clearcoat_normal_fragment_begin:X0,clearcoat_normal_fragment_maps:j0,clearcoat_pars_fragment:K0,iridescence_pars_fragment:J0,opaque_fragment:Y0,packing:$0,premultiplied_alpha_fragment:Z0,project_vertex:Q0,dithering_fragment:eb,dithering_pars_fragment:tb,roughnessmap_fragment:nb,roughnessmap_pars_fragment:ib,shadowmap_pars_fragment:sb,shadowmap_pars_vertex:rb,shadowmap_vertex:ab,shadowmask_pars_fragment:ob,skinbase_vertex:cb,skinning_pars_vertex:lb,skinning_vertex:hb,skinnormal_vertex:ub,specularmap_fragment:fb,specularmap_pars_fragment:db,tonemapping_fragment:pb,tonemapping_pars_fragment:mb,transmission_fragment:gb,transmission_pars_fragment:bb,uv_pars_fragment:xb,uv_pars_vertex:vb,uv_vertex:_b,worldpos_vertex:yb,background_vert:Mb,background_frag:Sb,backgroundCube_vert:wb,backgroundCube_frag:Tb,cube_vert:Eb,cube_frag:Ab,depth_vert:Rb,depth_frag:Cb,distance_vert:Pb,distance_frag:Ib,equirect_vert:Lb,equirect_frag:Nb,linedashed_vert:Db,linedashed_frag:Fb,meshbasic_vert:Ub,meshbasic_frag:Ob,meshlambert_vert:Bb,meshlambert_frag:kb,meshmatcap_vert:zb,meshmatcap_frag:Hb,meshnormal_vert:Gb,meshnormal_frag:Vb,meshphong_vert:Wb,meshphong_frag:qb,meshphysical_vert:Xb,meshphysical_frag:jb,meshtoon_vert:Kb,meshtoon_frag:Jb,points_vert:Yb,points_frag:$b,shadow_vert:Zb,shadow_frag:Qb,sprite_vert:ex,sprite_frag:tx},Ya=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Sa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Cr(5,5,5),r=new Ot({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:ji});r.uniforms.tEquirect.value=t;let a=new lt(i,r),o=t.minFilter;return t.minFilter===cn&&(t.minFilter=st),new Lr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},hl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Lr(1,10,null),this._boxMesh=new lt(new Cr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ji||e.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=tp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ep(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ep(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ul(s,e,t){return new Ya(s,{minFilter:cn,generateMipmaps:e,type:fn,colorSpace:rn,depthBuffer:t})}function zr(s,e,t){return new Ot({name:s,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:on,blending:ji,depthTest:!1,depthWrite:!1})}function ep(s){return zr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function tp(s){return zr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var nx=256,np=256,ix=512,gu=class{constructor(e){this._cubeMapGenerator=new hl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(ja(6/r),16),nx),o=Math.min(2*a,np),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ul(a,!1,!1),n.texture.minFilter=st);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=sx());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Ji||e.mapping===hs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ja(i),np),ix);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ul(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function sx(){return zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var we={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Ei={basic:{uniforms:pn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:pn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:pn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:pn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:pn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:pn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:pn([we.points,we.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:pn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:pn([we.common,we.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:pn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:pn([we.sprite,we.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:pn([we.common,we.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:pn([we.lights,we.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Ei.physical={uniforms:pn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var cl={r:0,b:0,g:0},rx=new ke,Mp=new qe;Mp.set(-1,0,0,0,1,0,0,0,1);function ax(s,e,t,n,i,r){let a=new ye(0),o=i===!0?0:1,c,l,h=null,u=0,f=null,p=new WeakMap,g=null;function x(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let b=w.mapping;(b===Ji||b===hs||b===Oa||b===Ba)&&S.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(S):w=e.get(w)}return w}function m(S){let w=S.background,b=p.get(S);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},p.set(S,b));let M=S.backgroundBlurriness;if(b.texture!==w||b.version!==w.pmremVersion||b.blurriness!==M){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new gu(s)),b.renderTarget=g.fromTexture(w,M,b.renderTarget),b.texture!==w&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),w.addEventListener("dispose",b.onTextureDispose),b.texture=w),b.version=w.pmremVersion,b.blurriness=M}return b.renderTarget.texture}function d(S){let w=!1,b=x(S);b===null?y(a,o):b&&b.isColor&&(y(b,1),w=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(S,w){let b=x(w);b&&b.isCubeTexture?(l===void 0&&(l=new lt(new Cr(1,1,1),new Ot({name:"BackgroundCubeMaterial",uniforms:Bs(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,I,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rx.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Mp),l.material.toneMapped=Ze.getTransfer(b.colorSpace)!==dt,(h!==b||u!==b.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,f=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new lt(new oi(2,2),new Ot({name:"BackgroundMaterial",uniforms:Bs(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(b.colorSpace)!==dt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,f=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function y(S,w){S.getRGB(cl,ru(s)),t.buffers.color.setClear(cl.r,cl.g,cl.b,w,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),o=w,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,y(a,o)},render:d,addToRenderList:v,dispose:_}}function ox(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(A,C,E,L,F){let z=!1,O=u(A,L,E,C);r!==O&&(r=O,l(r.object)),z=p(A,L,E,F),z&&g(A,L,E,F),F!==null&&e.update(F,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,_(A,C,E,L),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return s.createVertexArray()}function l(A){return s.bindVertexArray(A)}function h(A){return s.deleteVertexArray(A)}function u(A,C,E,L){let F=L.wireframe===!0,z=n[C.id];z===void 0&&(z={},n[C.id]=z);let O=A.isInstancedMesh===!0?A.id:0,j=z[O];j===void 0&&(j={},z[O]=j);let H=j[E.id];H===void 0&&(H={},j[E.id]=H);let J=H[F];return J===void 0&&(J=f(c()),H[F]=J),J}function f(A){let C=[],E=[],L=[];for(let F=0;F<t;F++)C[F]=0,E[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:E,attributeDivisors:L,object:A,attributes:{},index:null}}function p(A,C,E,L){let F=r.attributes,z=C.attributes,O=0,j=E.getAttributes();for(let H in j)if(j[H].location>=0){let se=F[H],ie=z[H];if(ie===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(ie=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(ie=A.instanceColor)),se===void 0||se.attribute!==ie||ie&&se.data!==ie.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function g(A,C,E,L){let F={},z=C.attributes,O=0,j=E.getAttributes();for(let H in j)if(j[H].location>=0){let se=z[H];se===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(se=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(se=A.instanceColor));let ie={};ie.attribute=se,se&&se.data&&(ie.data=se.data),F[H]=ie,O++}r.attributes=F,r.attributesNum=O,r.index=L}function x(){let A=r.newAttributes;for(let C=0,E=A.length;C<E;C++)A[C]=0}function m(A){d(A,0)}function d(A,C){let E=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;E[A]=1,L[A]===0&&(s.enableVertexAttribArray(A),L[A]=1),F[A]!==C&&(s.vertexAttribDivisor(A,C),F[A]=C)}function v(){let A=r.newAttributes,C=r.enabledAttributes;for(let E=0,L=C.length;E<L;E++)C[E]!==A[E]&&(s.disableVertexAttribArray(E),C[E]=0)}function y(A,C,E,L,F,z,O){O===!0?s.vertexAttribIPointer(A,C,E,F,z):s.vertexAttribPointer(A,C,E,L,F,z)}function _(A,C,E,L){x();let F=L.attributes,z=E.getAttributes(),O=C.defaultAttributeValues;for(let j in z){let H=z[j];if(H.location>=0){let J=F[j];if(J===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(J=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(J=A.instanceColor)),J!==void 0){let se=J.normalized,ie=J.itemSize,_e=e.get(J);if(_e===void 0)continue;let K=_e.buffer,ae=_e.type,oe=_e.bytesPerElement,Se=ae===s.INT||ae===s.UNSIGNED_INT||J.gpuType===Mc;if(J.isInterleavedBufferAttribute){let le=J.data,Le=le.isInterleavedBuffer===!0?le.stride:le.itemSize,gt=J.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let De=0;De<H.locationSize;De++)d(H.location+De,le.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let De=0;De<H.locationSize;De++)m(H.location+De);s.bindBuffer(s.ARRAY_BUFFER,K);for(let De=0;De<H.locationSize;De++)y(H.location+De,ie/H.locationSize,ae,se,Le*oe,(gt+ie/H.locationSize*De)*oe,Se)}else{if(J.isInstancedBufferAttribute){for(let le=0;le<H.locationSize;le++)d(H.location+le,J.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let le=0;le<H.locationSize;le++)m(H.location+le);s.bindBuffer(s.ARRAY_BUFFER,K);for(let le=0;le<H.locationSize;le++)y(H.location+le,ie/H.locationSize,ae,se,ie*oe,ie/H.locationSize*le*oe,Se)}}else if(O!==void 0){let se=O[j];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(H.location,se);break;case 3:s.vertexAttrib3fv(H.location,se);break;case 4:s.vertexAttrib4fv(H.location,se);break;default:s.vertexAttrib1fv(H.location,se)}}}}v()}function S(){I();for(let A in n){let C=n[A];for(let E in C){let L=C[E];for(let F in L){let z=L[F];for(let O in z)h(z[O].object),delete z[O];delete L[F]}}delete n[A]}}function w(A){if(n[A.id]===void 0)return;let C=n[A.id];for(let E in C){let L=C[E];for(let F in L){let z=L[F];for(let O in z)h(z[O].object),delete z[O];delete L[F]}}delete n[A.id]}function b(A){for(let C in n){let E=n[C];for(let L in E){let F=E[L];if(F[A.id]===void 0)continue;let z=F[A.id];for(let O in z)h(z[O].object),delete z[O];delete F[A.id]}}}function M(A){for(let C in n){let E=n[C],L=A.isInstancedMesh===!0?A.id:0,F=E[L];if(F!==void 0){for(let z in F){let O=F[z];for(let j in O)h(O[j].object),delete O[j];delete F[z]}delete E[L],Object.keys(E).length===0&&delete n[C]}}}function I(){T(),a=!0,r!==i&&(r=i,l(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function cx(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let p=0;p<h;p++)f+=l[p];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function lx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(b){return!(b!==dn&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let M=b===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==An&&b!==Mn&&!M&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ie("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,maxSamples:S,samples:w}}function hx(s){let e=this,t=null,n=0,i=!1,r=!1,a=new si,o=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||i;return i=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,y=v*4,_=d.clippingState||null;c.value=_,_=h(g,f,y,p);for(let S=0;S!==y;++S)_[S]=t[S];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let d=p+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,_=p;y!==x;++y,_+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var ip=256,ux=3,fx=20,Sp=256,wp=16,dx=3,px=new k,mx=new ye,kr=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=px}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(mx));let m=new Lr(n,i,h);return m.position.copy(o),m.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=g,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ip,ja(e))}_fromTexture(e,t){e.mapping===Ji||e.mapping===hs?this._setSize(e.image.length===0?ip:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ul(e,!1,!1),n=Math.log2(e)-ux;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ul(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gx(),this._integrationMaterial=bx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/wp);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-dx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Sp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function gx(){return zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function bx(){return zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function xx(){return zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function vx(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Oa||p===Ba)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new Ya(g.height);return x.fromEquirectangularTexture(s,f),e.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,g=p===Oa||p===Ba,x=p===Ji||p===hs;if(g||x){let m=t.get(f),d=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return n===null&&(n=new kr(s)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return g&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new kr(s)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,p){return p===Oa?f.mapping=Ji:p===Ba&&(f.mapping=hs),f}function c(f){let p=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&p++;return p===g}function l(f){let p=f.target;p.removeEventListener("dispose",l);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function _x(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Wn("WebGLRenderer: "+n+" extension not supported."),i}}}function yx(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)e.update(x[m],s.ARRAY_BUFFER)}function u(g){let x=g.index,m=g.attributes.position,d=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,y=m.count>=65535?wr:Sr,_=new y(Math.ceil(v/3)*6,1),S=_.array;if(x!==null){let b=x.array;d=x.version;for(let M=0,I=0;M<v;M+=3){let T=b[M+0],A=b[M+1],C=b[M+2];S[I++]=T,S[I++]=A,S[I++]=A,S[I++]=C,S[I++]=C,S[I++]=T}}else{d=m.version;for(let b=0,M=0;b<v;b+=3){let I=b+0,T=b+1,A=b+2;S[M++]=I,S[M++]=T,S[M++]=T,S[M++]=A,S[M++]=A,S[M++]=I}}_.version=d;let w=r.get(g);w&&e.remove(w),r.set(g,_)}function f(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&u(g)}else u(g);return r.get(g)}function p(){for(let g in i){let x=i[g].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:p}}function Mx(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){s.drawElements(n,f,r,u*a),t.update(f,n,1)}function l(u,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,u*a,p),t.update(f,n,p))}function h(u,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let x=0;for(let m=0;m<p;m++)x+=f[m];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Sx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function wx(s,e,t){let n=new WeakMap,i=new tt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let I=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*S*4*u),b=new Cs(w,_,S,u);b.type=Mn,b.needsUpdate=!0;let M=y*4;for(let T=0;T<u;T++){let A=m[T],C=d[T],E=v[T],L=_*S*4*T;for(let F=0;F<A.count;F++){let z=F*M;p===!0&&(i.fromBufferAttribute(A,F),w[L+z+0]=i.x,w[L+z+1]=i.y,w[L+z+2]=i.z,w[L+z+3]=0),g===!0&&(i.fromBufferAttribute(C,F),w[L+z+4]=i.x,w[L+z+5]=i.y,w[L+z+6]=i.z,w[L+z+7]=0),x===!0&&(i.fromBufferAttribute(E,F),w[L+z+8]=i.x,w[L+z+9]=i.y,w[L+z+10]=i.z,w[L+z+11]=E.itemSize===4?i.w:1)}}f={count:u,texture:b,size:new Ne(_,S)},n.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Tx(s,e,t,n,i){let r=new WeakMap;function a(l){let h=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Ex={[Uh]:"LINEAR_TONE_MAPPING",[Oh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[kh]:"ACES_FILMIC_TONE_MAPPING",[Hh]:"AGX_TONE_MAPPING",[Gh]:"NEUTRAL_TONE_MAPPING",[zh]:"CUSTOM_TONE_MAPPING"};function Ax(s,e,t,n,i,r){let a=new Xt(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Dt;h.setAttribute("position",new en([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new en([0,2,0,0,2,0],2));let u=new oc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new lt(h,u),p=new ci(-1,1,1,-1,0,1),g=null,x=null,m=!1,d,v=null,y=[],_=!1,S=performance.now();this.setSize=function(w,b){a.setSize(w,b),o!==null&&o.setSize(w,b),c!==null&&c.setSize(w,b);for(let M=0;M<y.length;M++){let I=y[M];I.setSize&&I.setSize(w,b)}},this.setEffects=function(w){y=w,_=y.length>0&&y[0].isRenderPass===!0;let b=a.width,M=a.height;y.length>0&&o===null&&(o=new Xt(b,M,{type:fn,depthBuffer:!1,stencilBuffer:!1}),c=new Xt(b,M,{type:fn,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&y.some(T=>T.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new Hi(b,M),r===!0&&(l.format=Mi,l.type=Os)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let T=0;T<y.length;T++){let A=y[T];A.setSize&&A.setSize(b,M),I&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(w,b){if(m||w.toneMapping===Xn&&y.length===0)return!1;if(v=b,b!==null){let M=b.width,I=b.height;(a.width!==M||a.height!==I)&&this.setSize(M,I)}return _===!1&&w.setRenderTarget(a),d=w.toneMapping,w.toneMapping=Xn,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=d,m=!0;let b=performance.now(),M=(b-S)/1e3;S=b;let I=a,T=o;for(let A=0;A<y.length;A++){let C=y[A];C.enabled!==!1&&(C.render(w,T,I,M),C.needsSwap!==!1&&(I=T,T=T===o?c:o))}if(g!==w.outputColorSpace||x!==w.toneMapping){g=w.outputColorSpace,x=w.toneMapping,u.defines={},Ze.getTransfer(g)===dt&&(u.defines.SRGB_TRANSFER="");let A=Ex[x];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(v),w.render(f,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Tp=new Ut,Ep=new Hi(1,1),Ap=new wa(1),Rp=new Cs,Cp=new ic,Pp=new Sa,sp=[],rp=[],ap=new Float32Array(16),op=new Float32Array(9),cp=new Float32Array(4);function Hr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=sp[i];if(r===void 0&&(r=new Float32Array(i),sp[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Kt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Jt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function dl(s,e){let t=rp[e];t===void 0&&(t=new Int32Array(e),rp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Rx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Cx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2fv(this.addr,e),Jt(t,e)}}function Px(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;s.uniform3fv(this.addr,e),Jt(t,e)}}function Ix(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4fv(this.addr,e),Jt(t,e)}}function Lx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;cp.set(n),s.uniformMatrix2fv(this.addr,!1,cp),Jt(t,n)}}function Nx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;op.set(n),s.uniformMatrix3fv(this.addr,!1,op),Jt(t,n)}}function Dx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;ap.set(n),s.uniformMatrix4fv(this.addr,!1,ap),Jt(t,n)}}function Fx(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Ux(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2iv(this.addr,e),Jt(t,e)}}function Ox(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3iv(this.addr,e),Jt(t,e)}}function Bx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4iv(this.addr,e),Jt(t,e)}}function kx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function zx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2uiv(this.addr,e),Jt(t,e)}}function Hx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3uiv(this.addr,e),Jt(t,e)}}function Gx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4uiv(this.addr,e),Jt(t,e)}}function pl(s){return s.version===0&&(s.compareFunction=Qh,s.needsUpdate=!0),s}function Vx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=pl(Ep):r=Tp,t.setTexture2D(e||r,i)}function Wx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Cp,i)}function qx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=pl(Ap):r=Pp,t.setTextureCube(e||r,i)}function Xx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Rp,i)}function jx(s){switch(s){case 5126:return Rx;case 35664:return Cx;case 35665:return Px;case 35666:return Ix;case 35674:return Lx;case 35675:return Nx;case 35676:return Dx;case 5124:case 35670:return Fx;case 35667:case 35671:return Ux;case 35668:case 35672:return Ox;case 35669:case 35673:return Bx;case 5125:return kx;case 36294:return zx;case 36295:return Hx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return Xx}}function Kx(s,e){s.uniform1fv(this.addr,e)}function Jx(s,e){let t=Hr(e,this.size,2);s.uniform2fv(this.addr,t)}function Yx(s,e){let t=Hr(e,this.size,3);s.uniform3fv(this.addr,t)}function $x(s,e){let t=Hr(e,this.size,4);s.uniform4fv(this.addr,t)}function Zx(s,e){let t=Hr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Qx(s,e){let t=Hr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ev(s,e){let t=Hr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function tv(s,e){s.uniform1iv(this.addr,e)}function nv(s,e){s.uniform2iv(this.addr,e)}function iv(s,e){s.uniform3iv(this.addr,e)}function sv(s,e){s.uniform4iv(this.addr,e)}function rv(s,e){s.uniform1uiv(this.addr,e)}function av(s,e){s.uniform2uiv(this.addr,e)}function ov(s,e){s.uniform3uiv(this.addr,e)}function cv(s,e){s.uniform4uiv(this.addr,e)}function lv(s,e,t){let n=this.cache,i=e.length,r=dl(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=pl(Ep):a=Tp;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function hv(s,e,t){let n=this.cache,i=e.length,r=dl(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Cp,r[a])}function uv(s,e,t){let n=this.cache,i=e.length,r=dl(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=pl(Ap):a=Pp;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function fv(s,e,t){let n=this.cache,i=e.length,r=dl(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Rp,r[a])}function dv(s){switch(s){case 5126:return Kx;case 35664:return Jx;case 35665:return Yx;case 35666:return $x;case 35674:return Zx;case 35675:return Qx;case 35676:return ev;case 5124:case 35670:return tv;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return sv;case 5125:return rv;case 36294:return av;case 36295:return ov;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return fv}}var bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jx(t.type)}},xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dv(t.type)}},vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},pu=/(\w+)(\])?(\[|\.)?/g;function lp(s,e){s.seq.push(e),s.map[e.id]=e}function pv(s,e,t){let n=s.name,i=n.length;for(pu.lastIndex=0;;){let r=pu.exec(n),a=pu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){lp(t,l===void 0?new bu(o,s,e):new xu(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new vu(o),lp(t,u)),t=u}}}var Br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);pv(o,c,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function hp(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var mv=37297,gv=0;function bv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var up=new qe;function xv(s){Ze._getMatrix(up,Ze.workingColorSpace,s);let e=`mat3( ${up.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(s)){case da:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function fp(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+bv(s.getShaderSource(e),o)}else return r}function vv(s,e){let t=xv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _v={[Uh]:"Linear",[Oh]:"Reinhard",[Bh]:"Cineon",[kh]:"ACESFilmic",[Hh]:"AgX",[Gh]:"Neutral",[zh]:"Custom"};function yv(s,e){let t=_v[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ll=new k;function Mv(){Ze.getLuminanceCoefficients(ll);let s=ll.x.toFixed(4),e=ll.y.toFixed(4),t=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function wv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ja(s){return s!==""}function dp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(s){return s.replace(Ev,Av)}function Av(s,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _u(t)}var Rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mp(s){return s.replace(Rv,Cv)}function Cv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function gp(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Pv={[Us]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function Iv(s){return Pv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lv={[hs]:"ENVMAP_MODE_REFRACTION"};function Nv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Lv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dv={[Fh]:"ENVMAP_BLENDING_MULTIPLY",[Nd]:"ENVMAP_BLENDING_MIX",[Dd]:"ENVMAP_BLENDING_ADD"};function Fv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Dv[s.combine]||"ENVMAP_BLENDING_NONE"}function Uv(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Iv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Nv(t),u=Fv(t),f=Sv(t),p=wv(r),g=i.createProgram(),x,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ja).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ja).join(`
`),m.length>0&&(m+=`
`)):(x=[gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),m=[gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Xn?yv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,vv("linearToOutputTexel",t.outputColorSpace),Mv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ja).join(`
`)),a=_u(a),a=dp(a,t),a=pp(a,t),o=_u(o),o=dp(o,t),o=pp(o,t),a=mp(a),o=mp(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=d+x+a,y=d+m+o,_=hp(i,i.VERTEX_SHADER,v),S=hp(i,i.FRAGMENT_SHADER,y);i.attachShader(g,_),i.attachShader(g,S),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function w(T){if(s.debug.checkShaderErrors){let A=i.getProgramInfoLog(g)||"",C=i.getShaderInfoLog(_)||"",E=i.getShaderInfoLog(S)||"",L=A.trim(),F=C.trim(),z=E.trim(),O=!0,j=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,_,S);else{let H=fp(i,_,"vertex"),J=fp(i,S,"fragment");Be("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+H+`
`+J)}else L!==""?Ie("WebGLProgram: Program Info Log:",L):(F===""||z==="")&&(j=!1);j&&(T.diagnostics={runnable:O,programLog:L,vertexShader:{log:F,prefix:x},fragmentShader:{log:z,prefix:m}})}i.deleteShader(_),i.deleteShader(S),b=new Br(i,g),M=Tv(i,g)}let b;this.getUniforms=function(){return b===void 0&&w(this),b};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(g,mv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=S,this}var Ov=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mu(e),t.set(e,n)),n}},Mu=class{constructor(e){this.id=Ov++,this.code=e,this.usedTimes=0}};function Bv(s){return s===us||s===Wa||s===qa}function kv(s,e,t,n,i,r){let a=new ma,o=new yu,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,I,T,A,C){let E=T.fog,L=A.geometry,F=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?T.environment:null,z=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,O=e.get(b.envMap||F,z),j=f[b.type],H=n.precision;b.precision!==null&&(H=n.getMaxPrecision(b.precision),H!==b.precision&&Ie("WebGLProgram.getParameters:",b.precision,"not supported, using",H,"instead."));let J=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,se=J!==void 0?J.length:0,ie=0;L.morphAttributes.position!==void 0&&(ie=1),L.morphAttributes.normal!==void 0&&(ie=2),L.morphAttributes.color!==void 0&&(ie=3);let _e,K,ae,oe;if(j){let be=Ei[j];_e=be.vertexShader,K=be.fragmentShader}else{_e=b.vertexShader,K=b.fragmentShader;let be=o.getVertexShaderStage(b),Ve=o.getFragmentShaderStage(b);o.update(b,be,Ve),ae=be.id,oe=Ve.id}let Se=s.getRenderTarget(),le=s.state.buffers.depth.getReversed(),Le=A.isInstancedMesh===!0,gt=A.isBatchedMesh===!0,De=!!b.map,ht=!!b.matcap,yt=!!O,Ye=yt&&O.isPMREMTexture===!0,Bt=!!b.aoMap,Rt=!!b.lightMap,mn=!!b.bumpMap&&b.wireframe===!1,bt=!!b.normalMap,gn=!!b.displacementMap,Oe=!!b.emissiveMap,bn=!!b.metalnessMap,Lt=!!b.roughnessMap,kt=b.anisotropy>0,B=b.clearcoat>0,xn=b.diffuseRoughness>0,Tt=b.dispersion>0,pt=b.retroreflectivity>0,fe=b.iridescence>0,Ct=b.sheen>0,Fe=b.transmission>0,ze=kt&&!!b.anisotropyMap,D=B&&!!b.clearcoatMap,R=B&&!!b.clearcoatNormalMap,G=B&&!!b.clearcoatRoughnessMap,ne=xn&&!!b.diffuseRoughnessMap,Q=fe&&!!b.iridescenceMap,ue=fe&&!!b.iridescenceThicknessMap,ge=Ct&&!!b.sheenColorMap,$=Ct&&!!b.sheenRoughnessMap,Y=!!b.specularMap,de=!!b.specularColorMap,Z=!!b.specularIntensityMap,N=Fe&&!!b.transmissionMap,q=Fe&&!!b.thicknessMap,ee=!!b.gradientMap,re=!!b.alphaMap,he=b.alphaTest>0,pe=!!b.alphaHash,Pe=!!b.extensions,te=Xn;b.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(te=s.toneMapping);let He=Ye?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ee={shaderID:j,shaderType:b.type,shaderName:b.name,vertexShader:_e,fragmentShader:K,defines:b.defines,customVertexShaderID:ae,customFragmentShaderID:oe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:H,batching:gt,batchingColor:gt&&A._colorsTexture!==null,instancing:Le,instancingColor:Le&&A.instanceColor!==null,instancingMorph:Le&&A.morphTexture!==null,outputColorSpace:Se===null?s.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:De,matcap:ht,envMap:yt,envMapMode:yt&&O.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?He.length-1:null,envMapSize:Ye?He[0].width:null,aoMap:Bt,lightMap:Rt,bumpMap:mn,normalMap:bt,displacementMap:gn,emissiveMap:Oe,normalMapObjectSpace:bt&&b.normalMapType===Bd,normalMapTangentSpace:bt&&b.normalMapType===rl,packedNormalMap:bt&&b.normalMapType===rl&&Bv(b.normalMap.format),metalnessMap:bn,roughnessMap:Lt,anisotropy:kt,anisotropyMap:ze,clearcoat:B,clearcoatMap:D,clearcoatNormalMap:R,clearcoatRoughnessMap:G,diffuseRoughness:xn,diffuseRoughnessMap:ne,dispersion:Tt,retroreflection:pt,iridescence:fe,iridescenceMap:Q,iridescenceThicknessMap:ue,sheen:Ct,sheenColorMap:ge,sheenRoughnessMap:$,specularMap:Y,specularColorMap:de,specularIntensityMap:Z,transmission:Fe,transmissionMap:N,thicknessMap:q,gradientMap:ee,opaque:b.transparent===!1&&b.blending===Dr&&b.alphaToCoverage===!1,alphaMap:re,alphaTest:he,alphaHash:pe,combine:b.combine,mapUv:De&&p(b.map.channel),aoMapUv:Bt&&p(b.aoMap.channel),lightMapUv:Rt&&p(b.lightMap.channel),bumpMapUv:mn&&p(b.bumpMap.channel),normalMapUv:bt&&p(b.normalMap.channel),displacementMapUv:gn&&p(b.displacementMap.channel),emissiveMapUv:Oe&&p(b.emissiveMap.channel),metalnessMapUv:bn&&p(b.metalnessMap.channel),roughnessMapUv:Lt&&p(b.roughnessMap.channel),anisotropyMapUv:ze&&p(b.anisotropyMap.channel),clearcoatMapUv:D&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:R&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&p(b.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:$&&p(b.sheenRoughnessMap.channel),specularMapUv:Y&&p(b.specularMap.channel),specularColorMapUv:de&&p(b.specularColorMap.channel),specularIntensityMapUv:Z&&p(b.specularIntensityMap.channel),transmissionMapUv:N&&p(b.transmissionMap.channel),thicknessMapUv:q&&p(b.thicknessMap.channel),alphaMapUv:re&&p(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(bt||kt),vertexNormals:!!L.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(De||re),fog:!!E,useFog:b.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||L.attributes.normal===void 0&&bt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:ie,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:te,decodeVideoTexture:De&&b.map.isVideoTexture===!0&&Ze.getTransfer(b.map.colorSpace)===dt,decodeVideoTextureEmissive:Oe&&b.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(b.emissiveMap.colorSpace)===dt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===jt,flipSided:b.side===on,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pe&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&b.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function x(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(m(M,b),d(M,b)),M.push(b.customProgramCacheKey),M.join()}function m(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapPMREM),b.push(M.envMapMaxLod),b.push(M.envMapSize),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.diffuseRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.numSunLights),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numSunLightShadows),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbeGrids),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function d(b,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let M=f[b.type],I;if(M){let T=Ei[M];I=$d.clone(T.uniforms)}else I=b.uniforms;return I}function y(b,M){let I=h.get(M);return I!==void 0?++I.usedTimes:(I=new Uv(s,M,b,i),l.push(I),h.set(M,I)),I}function _(b){if(--b.usedTimes===0){let M=l.indexOf(b);l[M]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function S(b){o.remove(b)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:_,releaseShaderCache:S,programs:l,dispose:w}}function zv(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Hv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function bp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function xp(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,g,x,m,d){let v=s[e];return v===void 0?(v={id:f.id,object:f,geometry:p,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:d},s[e]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=g,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=d),e++,v}function c(f,p,g,x,m,d,v){v.reversedDepth===!0&&(m=-m);let y=o(f,p,g,x,m,d);g.transmission>0?n.push(y):g.transparent===!0?i.push(y):t.push(y)}function l(f,p,g,x,m,d){let v=o(f,p,g,x,m,d);g.transmission>0?n.unshift(v):g.transparent===!0?i.unshift(v):t.unshift(v)}function h(f,p){t.length>1&&t.sort(f||Hv),n.length>1&&n.sort(p||bp),i.length>1&&i.sort(p||bp)}function u(){for(let f=e,p=s.length;f<p;f++){let g=s[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:u,sort:h}}function Gv(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new xp,s.set(n,[a])):i>=r.length?(a=new xp,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Vv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new ye};break;case"SpotLight":t={position:new k,direction:new k,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new k,halfWidth:new k,halfHeight:new k};break}return s[e.id]=t,t}}}function Wv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var qv=0;function Xv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function jv(s){let e=new Vv,t=Wv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new k,r=new ke,a=new ke;function o(l){let h=0,u=0,f=0,p=0,g=0,x=0,m=0,d=0,v=0,y=0,_=0,S=0,w=0,b=0,M=0,I=0;l.sort(Xv);for(let A=0,C=l.length;A<C;A++){let E=l[A],L=E.color,F=E.intensity,z=E.distance,O=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===us?O=E.shadow.map.texture:O=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=L.r*F,u+=L.g*F,f+=L.b*F;else if(E.isSunLight){let j=e.get(E);if(j.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let H=E.shadow,J=t.get(E);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=O;let se=H.getViewportCount();for(let ie=0;ie<se;ie++)n.sunShadowMatrix[x+ie]=H.getMatrix(ie),n.sunShadowCascade[x+ie]=H._cascadeData[ie];x+=se,g++}n.sun[p]=j,p++}else if(E.isDirectionalLight){let j=e.get(E);if(j.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let H=E.shadow,J=t.get(E);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=E.shadow.matrix,S++}n.directional[m]=j,m++}else if(E.isSpotLight){let j=e.get(E);j.position.setFromMatrixPosition(E.matrixWorld),j.color.copy(L).multiplyScalar(F),j.distance=z,j.coneCos=Math.cos(E.angle),j.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),j.decay=E.decay,n.spot[v]=j;let H=E.shadow;if(E.map&&(n.spotLightMap[M]=E.map,M++,H.updateMatrices(E),E.castShadow&&I++),n.spotLightMatrix[v]=H.matrix,E.castShadow){let J=t.get(E);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=O,b++}v++}else if(E.isRectAreaLight){let j=e.get(E);j.color.copy(L).multiplyScalar(F),j.halfWidth.set(E.width*.5,0,0),j.halfHeight.set(0,E.height*.5,0),n.rectArea[y]=j,y++}else if(E.isPointLight){let j=e.get(E);if(j.color.copy(E.color).multiplyScalar(E.intensity),j.distance=E.distance,j.decay=E.decay,E.castShadow){let H=E.shadow,J=t.get(E);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,J.shadowCameraNear=H.camera.near,J.shadowCameraFar=H.camera.far,n.pointShadow[d]=J,n.pointShadowMap[d]=O,n.pointShadowMatrix[d]=E.shadow.matrix,w++}n.point[d]=j,d++}else if(E.isHemisphereLight){let j=e.get(E);j.skyColor.copy(E.color).multiplyScalar(F),j.groundColor.copy(E.groundColor).multiplyScalar(F),n.hemi[_]=j,_++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.sunLength!==p||T.directionalLength!==m||T.pointLength!==d||T.spotLength!==v||T.rectAreaLength!==y||T.hemiLength!==_||T.numSunShadows!==g||T.numDirectionalShadows!==S||T.numPointShadows!==w||T.numSpotShadows!==b||T.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=y,n.point.length=d,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,T.sunLength=p,T.directionalLength=m,T.pointLength=d,T.spotLength=v,T.rectAreaLength=y,T.hemiLength=_,T.numSunShadows=g,T.numDirectionalShadows=S,T.numPointShadows=w,T.numSpotShadows=b,T.numSpotMaps=M,n.version=qv++)}function c(l,h){let u=0,f=0,p=0,g=0,x=0,m=0,d=h.matrixWorldInverse;for(let v=0,y=l.length;v<y;v++){let _=l[v];if(_.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(d),u++}else if(_.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(d),f++}else if(_.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(d),g++}else if(_.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(d),a.identity(),r.copy(_.matrixWorld),r.premultiply(d),a.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(d),p++}else if(_.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(d),m++}}}return{setup:o,setupView:c,state:n}}function vp(s){let e=new jv(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Kv(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new vp(s),e.set(i,[o])):r>=a.length?(o=new vp(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,$v=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Zv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],_p=new ke,Ka=new k,mu=new k;function Qv(s,e,t){let n=new xi,i=new Ne,r=new Ne,a=new tt,o=new cc,c=new lc,l={},h=t.maxTextureSize,u={[qn]:on,[on]:qn,[jt]:jt},f=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:Jv,fragmentShader:Yv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Dt;g.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new lt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let d=this.type;this.render=function(w,b,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===gd&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us);let I=s.getRenderTarget(),T=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),C=s.state;C.setBlending(ji),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let E=d!==this.type;E&&b.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(F=>F.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,F=w.length;L<F;L++){let z=w[L],O=z.shadow;if(O===void 0){Ie("WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let j=O.getFrameExtents();i.multiply(j),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/j.x),i.x=r.x*j.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/j.y),i.y=r.y*j.y,O.mapSize.y=r.y));let H=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=H,O.map===null||E===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Nr){if(z.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Xt(i.x,i.y,{format:us,type:fn,minFilter:st,magFilter:st,generateMipmaps:!1}),O.map.texture.name=z.name+".shadowMap",O.map.depthTexture=new Hi(i.x,i.y,Mn),O.map.depthTexture.name=z.name+".shadowMapDepth",O.map.depthTexture.format=mi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=wt,O.map.depthTexture.magFilter=wt}else z.isPointLight?(O.map=new Ya(i.x),O.map.depthTexture=new wa(i.x,li)):(O.map=new Xt(i.x,i.y),O.map.depthTexture=new Hi(i.x,i.y,li)),O.map.depthTexture.name=z.name+".shadowMap",O.map.depthTexture.format=mi,this.type===Us?(O.map.depthTexture.compareFunction=H?Zh:$h,O.map.depthTexture.minFilter=st,O.map.depthTexture.magFilter=st):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=wt,O.map.depthTexture.magFilter=wt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let J=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();z.isPointLight!==!0&&O.updateMatrices(z,M);let se=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let ie=0;ie<J;ie++){let _e=O.getCamera(ie);if(z.isPointLight){let K=O.camera,ae=O.matrix,oe=z.distance||K.far;oe!==K.far&&(K.far=oe,K.updateProjectionMatrix()),Ka.setFromMatrixPosition(z.matrixWorld),K.position.copy(Ka),mu.copy(K.position),mu.add($v[ie]),K.up.copy(Zv[ie]),K.lookAt(mu),K.updateMatrixWorld(),ae.makeTranslation(-Ka.x,-Ka.y,-Ka.z),_p.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(_p,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,ie),s.clear();else{ie===0&&(s.setRenderTarget(O.map),s.clear());let K=O.getViewport(ie);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),C.viewport(a)}n=O.getFrustum(ie),_(b,M,_e,z,se,this.type)}O.isPointLightShadow!==!0&&this.type===Nr&&v(O,M),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(I,T,A)};function v(w,b){let M=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Xt(i.x,i.y,{format:us,type:fn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(b,null,M,f,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(b,null,M,p,x,null)}function y(w,b,M,I){let T=null,A=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)T=A;else if(T=M.isPointLight===!0?c:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let C=T.uuid,E=b.uuid,L=l[C];L===void 0&&(L={},l[C]=L);let F=L[E];F===void 0&&(F=T.clone(),L[E]=F,b.addEventListener("dispose",S)),T=F}if(T.visible=b.visible,T.wireframe=b.wireframe,I===Nr?T.side=b.shadowSide!==null?b.shadowSide:b.side:T.side=b.shadowSide!==null?b.shadowSide:u[b.side],T.alphaMap=b.alphaMap,T.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,T.map=b.map,T.clipShadows=b.clipShadows,T.clippingPlanes=b.clippingPlanes,T.clipIntersection=b.clipIntersection,T.displacementMap=b.displacementMap,T.displacementScale=b.displacementScale,T.displacementBias=b.displacementBias,T.wireframeLinewidth=b.wireframeLinewidth,T.linewidth=b.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let C=s.properties.get(T);C.light=M}return T}function _(w,b,M,I,T,A){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Nr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let L=e.update(w),F=w.material;if(Array.isArray(F)){let z=L.groups;for(let O=0,j=z.length;O<j;O++){let H=z[O],J=F[H.materialIndex];if(J&&J.visible){let se=y(w,J,I,A);w.onBeforeShadow(s,w,b,M,L,se,H),s.renderBufferDirect(M,null,L,se,w,H),w.onAfterShadow(s,w,b,M,L,se,H)}}}else if(F.visible){let z=y(w,F,I,A);w.onBeforeShadow(s,w,b,M,L,z,null),s.renderBufferDirect(M,null,L,z,w,null),w.onAfterShadow(s,w,b,M,L,z,null)}}let E=w.children;for(let L=0,F=E.length;L<F;L++)_(E[L],b,M,I,T,A)}function S(w){w.target.removeEventListener("dispose",S);for(let M in l){let I=l[M],T=w.target.uuid;T in I&&(I[T].dispose(),delete I[T])}}}function e1(s,e){function t(){let N=!1,q=new tt,ee=null,re=new tt(0,0,0,0);return{setMask:function(he){ee!==he&&!N&&(s.colorMask(he,he,he,he),ee=he)},setLocked:function(he){N=he},setClear:function(he,pe,Pe,te,He){He===!0&&(he*=te,pe*=te,Pe*=te),q.set(he,pe,Pe,te),re.equals(q)===!1&&(s.clearColor(he,pe,Pe,te),re.copy(q))},reset:function(){N=!1,ee=null,re.set(-1,0,0,0)}}}function n(){let N=!1,q=!1,ee=null,re=null,he=null;return{setReversed:function(pe){if(q!==pe){let Pe=e.get("EXT_clip_control");pe?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),q=pe;let te=he;he=null,this.setClear(te)}},getReversed:function(){return q},setTest:function(pe){pe?le(s.DEPTH_TEST):Le(s.DEPTH_TEST)},setMask:function(pe){ee!==pe&&!N&&(s.depthMask(pe),ee=pe)},setFunc:function(pe){if(q&&(pe=Kd[pe]),re!==pe){switch(pe){case Ko:s.depthFunc(s.NEVER);break;case Jo:s.depthFunc(s.ALWAYS);break;case Yo:s.depthFunc(s.LESS);break;case mr:s.depthFunc(s.LEQUAL);break;case $o:s.depthFunc(s.EQUAL);break;case Zo:s.depthFunc(s.GEQUAL);break;case Qo:s.depthFunc(s.GREATER);break;case ec:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}re=pe}},setLocked:function(pe){N=pe},setClear:function(pe){he!==pe&&(he=pe,q&&(pe=1-pe),s.clearDepth(pe))},reset:function(){N=!1,ee=null,re=null,he=null,q=!1}}}function i(){let N=!1,q=null,ee=null,re=null,he=null,pe=null,Pe=null,te=null,He=null;return{setTest:function(Ee){N||(Ee?le(s.STENCIL_TEST):Le(s.STENCIL_TEST))},setMask:function(Ee){q!==Ee&&!N&&(s.stencilMask(Ee),q=Ee)},setFunc:function(Ee,be,Ve){(ee!==Ee||re!==be||he!==Ve)&&(s.stencilFunc(Ee,be,Ve),ee=Ee,re=be,he=Ve)},setOp:function(Ee,be,Ve){(pe!==Ee||Pe!==be||te!==Ve)&&(s.stencilOp(Ee,be,Ve),pe=Ee,Pe=be,te=Ve)},setLocked:function(Ee){N=Ee},setClear:function(Ee){He!==Ee&&(s.clearStencil(Ee),He=Ee)},reset:function(){N=!1,q=null,ee=null,re=null,he=null,pe=null,Pe=null,te=null,He=null}}}let r=new t,a=new n,o=new i,c={},l=new WeakMap,h={},u={},f={},p=new WeakMap,g=[],x=null,m=!1,d=null,v=null,y=null,_=null,S=null,w=null,b=null,M=new ye(0,0,0),I=0,T=!1,A=null,C=null,E=null,L=null,F=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,j=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=j>=2);let J=null,se={},ie=s.getParameter(s.SCISSOR_BOX),_e=s.getParameter(s.VIEWPORT),K=new tt().fromArray(ie),ae=new tt().fromArray(_e);function oe(N,q,ee,re){let he=new Uint8Array(4),pe=s.createTexture();s.bindTexture(N,pe),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pe=0;Pe<ee;Pe++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(q,0,s.RGBA,1,1,re,0,s.RGBA,s.UNSIGNED_BYTE,he):s.texImage2D(q+Pe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,he);return pe}let Se={};Se[s.TEXTURE_2D]=oe(s.TEXTURE_2D,s.TEXTURE_2D,1),Se[s.TEXTURE_CUBE_MAP]=oe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[s.TEXTURE_2D_ARRAY]=oe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Se[s.TEXTURE_3D]=oe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(s.DEPTH_TEST),a.setFunc(mr),bt(!1),gn(Ih),le(s.CULL_FACE),Rt(ji);function le(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Le(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function gt(N,q){return N===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===q&&f[s.READ_FRAMEBUFFER]===q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,q),f[s.DRAW_FRAMEBUFFER]=q,f[s.READ_FRAMEBUFFER]=q,!0):f[N]===q?!1:(s.bindFramebuffer(N,q),f[N]=q,!0)}function De(N){return N===s.FRAMEBUFFER&&(N=s.DRAW_FRAMEBUFFER),f[N]||null}function ht(N,q){let ee=g,re=!1;if(N){ee=p.get(q),ee===void 0&&(ee=[],p.set(q,ee));let he=N.textures;if(ee.length!==he.length||ee[0]!==s.COLOR_ATTACHMENT0){for(let pe=0,Pe=he.length;pe<Pe;pe++)ee[pe]=s.COLOR_ATTACHMENT0+pe;ee.length=he.length,re=!0}}else ee[0]!==s.BACK&&(ee[0]=s.BACK,re=!0);re&&s.drawBuffers(ee)}function yt(N){return x!==N?(s.useProgram(N),x=N,!0):!1}let Ye={[Ki]:s.FUNC_ADD,[bd]:s.FUNC_SUBTRACT,[xd]:s.FUNC_REVERSE_SUBTRACT};Ye[vd]=s.MIN,Ye[_d]=s.MAX;let Bt={[yd]:s.ZERO,[_c]:s.ONE,[Md]:s.SRC_COLOR,[Dh]:s.SRC_ALPHA,[Rd]:s.SRC_ALPHA_SATURATE,[Ed]:s.DST_COLOR,[wd]:s.DST_ALPHA,[Sd]:s.ONE_MINUS_SRC_COLOR,[Ua]:s.ONE_MINUS_SRC_ALPHA,[Ad]:s.ONE_MINUS_DST_COLOR,[Td]:s.ONE_MINUS_DST_ALPHA,[Cd]:s.CONSTANT_COLOR,[Pd]:s.ONE_MINUS_CONSTANT_COLOR,[Id]:s.CONSTANT_ALPHA,[Ld]:s.ONE_MINUS_CONSTANT_ALPHA};function Rt(N,q,ee,re,he,pe,Pe,te,He,Ee){if(N===ji){m===!0&&(Le(s.BLEND),m=!1);return}if(m===!1&&(le(s.BLEND),m=!0),N!==vc){if(N!==d||Ee!==T){if((v!==Ki||S!==Ki)&&(s.blendEquation(s.FUNC_ADD),v=Ki,S=Ki),Ee)switch(N){case Dr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fa:s.blendFunc(s.ONE,s.ONE);break;case Lh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Nh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Be("WebGLState: Invalid blending: ",N);break}else switch(N){case Dr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Lh:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nh:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",N);break}y=null,_=null,w=null,b=null,M.set(0,0,0),I=0,d=N,T=Ee}return}he=he||q,pe=pe||ee,Pe=Pe||re,(q!==v||he!==S)&&(s.blendEquationSeparate(Ye[q],Ye[he]),v=q,S=he),(ee!==y||re!==_||pe!==w||Pe!==b)&&(s.blendFuncSeparate(Bt[ee],Bt[re],Bt[pe],Bt[Pe]),y=ee,_=re,w=pe,b=Pe),(te.equals(M)===!1||He!==I)&&(s.blendColor(te.r,te.g,te.b,He),M.copy(te),I=He),d=N,T=!1}function mn(N,q){N.side===jt?Le(s.CULL_FACE):le(s.CULL_FACE);let ee=N.side===on;q&&(ee=!ee),bt(ee),N.blending===Dr&&N.transparent===!1?Rt(ji):Rt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let re=N.stencilWrite;o.setTest(re),re&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),bn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):Le(s.SAMPLE_ALPHA_TO_COVERAGE)}function bt(N){A!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),A=N)}function gn(N){N!==pd?(le(s.CULL_FACE),N!==C&&(N===Ih?s.cullFace(s.BACK):N===md?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Le(s.CULL_FACE),C=N}function Oe(N){N!==E&&(O&&s.lineWidth(N),E=N)}function bn(N,q,ee){N?(le(s.POLYGON_OFFSET_FILL),(L!==q||F!==ee)&&(L=q,F=ee,a.getReversed()&&(q=-q,ee=-ee),s.polygonOffset(q,ee))):Le(s.POLYGON_OFFSET_FILL)}function Lt(N){N?le(s.SCISSOR_TEST):Le(s.SCISSOR_TEST)}function kt(N){N===void 0&&(N=s.TEXTURE0+z-1),J!==N&&(s.activeTexture(N),J=N)}function B(N,q,ee){ee===void 0&&(J===null?ee=s.TEXTURE0+z-1:ee=J);let re=se[ee];re===void 0&&(re={type:void 0,texture:void 0},se[ee]=re),(re.type!==N||re.texture!==q)&&(J!==ee&&(s.activeTexture(ee),J=ee),s.bindTexture(N,q||Se[N]),re.type=N,re.texture=q)}function xn(){let N=se[J];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Tt(){try{s.compressedTexImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function pt(){try{s.compressedTexImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function fe(){try{s.texSubImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function Ct(){try{s.texSubImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function Fe(){try{s.compressedTexSubImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function ze(){try{s.compressedTexSubImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function D(){try{s.texStorage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function R(){try{s.texStorage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function G(){try{s.texImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function ne(){try{s.texImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function Q(N){return u[N]!==void 0?u[N]:s.getParameter(N)}function ue(N,q){u[N]!==q&&(s.pixelStorei(N,q),u[N]=q)}function ge(N){K.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),K.copy(N))}function $(N){ae.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),ae.copy(N))}function Y(N,q){let ee=l.get(q);ee===void 0&&(ee=new WeakMap,l.set(q,ee));let re=ee.get(N);re===void 0&&(re=s.getUniformBlockIndex(q,N.name),s.uniformBlockBinding(q,re,re),ee.set(N,re))}function de(N,q,ee){let he=l.get(q).get(N);c[he]!==ee&&(s.bindBufferBase(s.UNIFORM_BUFFER,he,ee),c[he]=ee)}function Z(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,se={},f={},c={},p=new WeakMap,g=[],x=null,m=!1,d=null,v=null,y=null,_=null,S=null,w=null,b=null,M=new ye(0,0,0),I=0,T=!1,A=null,C=null,E=null,L=null,F=null,K.set(0,0,s.canvas.width,s.canvas.height),ae.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Le,bindFramebuffer:gt,getBoundFramebuffer:De,drawBuffers:ht,useProgram:yt,setBlending:Rt,setMaterial:mn,setFlipSided:bt,setCullFace:gn,setLineWidth:Oe,setPolygonOffset:bn,setScissorTest:Lt,activeTexture:kt,bindTexture:B,unbindTexture:xn,compressedTexImage2D:Tt,compressedTexImage3D:pt,texImage2D:G,texImage3D:ne,pixelStorei:ue,getParameter:Q,updateUBOMapping:Y,uniformBlockBinding:de,texStorage2D:D,texStorage3D:R,texSubImage2D:fe,texSubImage3D:Ct,compressedTexSubImage2D:Fe,compressedTexSubImage3D:ze,scissor:ge,viewport:$,reset:Z}}function t1(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,h=new WeakMap,u=new Set,f,p=new WeakMap,g=new Set,x=new FinalizationRegistry(D=>g.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(D,R){return m?new OffscreenCanvas(D,R):xr("canvas")}function v(D,R,G){let ne=1,Q=ze(D);if((Q.width>G||Q.height>G)&&(ne=G/Math.max(Q.width,Q.height)),ne<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ue=Math.floor(ne*Q.width),ge=Math.floor(ne*Q.height);f===void 0&&(f=d(ue,ge));let $=R?d(ue,ge):f;return $.width=ue,$.height=ge,$.getContext("2d").drawImage(D,0,0,ue,ge),Ie("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ue+"x"+ge+")."),$}else return"data"in D&&Ie("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),D;return D}function y(D){return D.type===Mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function _(D){s.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(D,R,G,ne,Q,ue=!1){if(D!==null){if(s[D]!==void 0)return s[D];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ge;ne&&(ge=e.get("EXT_texture_norm16"),ge||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=R;if(R===s.RED&&(G===s.FLOAT&&($=s.R32F),G===s.HALF_FLOAT&&($=s.R16F),G===s.UNSIGNED_BYTE&&($=s.R8),G===s.UNSIGNED_SHORT&&ge&&($=ge.R16_EXT),G===s.SHORT&&ge&&($=ge.R16_SNORM_EXT)),R===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.R8UI),G===s.UNSIGNED_SHORT&&($=s.R16UI),G===s.UNSIGNED_INT&&($=s.R32UI),G===s.BYTE&&($=s.R8I),G===s.SHORT&&($=s.R16I),G===s.INT&&($=s.R32I)),R===s.RG&&(G===s.FLOAT&&($=s.RG32F),G===s.HALF_FLOAT&&($=s.RG16F),G===s.UNSIGNED_BYTE&&($=s.RG8),G===s.UNSIGNED_SHORT&&ge&&($=ge.RG16_EXT),G===s.SHORT&&ge&&($=ge.RG16_SNORM_EXT)),R===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RG8UI),G===s.UNSIGNED_SHORT&&($=s.RG16UI),G===s.UNSIGNED_INT&&($=s.RG32UI),G===s.BYTE&&($=s.RG8I),G===s.SHORT&&($=s.RG16I),G===s.INT&&($=s.RG32I)),R===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGB8UI),G===s.UNSIGNED_SHORT&&($=s.RGB16UI),G===s.UNSIGNED_INT&&($=s.RGB32UI),G===s.BYTE&&($=s.RGB8I),G===s.SHORT&&($=s.RGB16I),G===s.INT&&($=s.RGB32I)),R===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGBA8UI),G===s.UNSIGNED_SHORT&&($=s.RGBA16UI),G===s.UNSIGNED_INT&&($=s.RGBA32UI),G===s.BYTE&&($=s.RGBA8I),G===s.SHORT&&($=s.RGBA16I),G===s.INT&&($=s.RGBA32I)),R===s.RGB&&(G===s.UNSIGNED_SHORT&&ge&&($=ge.RGB16_EXT),G===s.SHORT&&ge&&($=ge.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),R===s.RGBA){let Y=ue?da:Ze.getTransfer(Q);G===s.FLOAT&&($=s.RGBA32F),G===s.HALF_FLOAT&&($=s.RGBA16F),G===s.UNSIGNED_BYTE&&($=Y===dt?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&ge&&($=ge.RGBA16_EXT),G===s.SHORT&&ge&&($=ge.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function b(D,R){let G;return D?R===null||R===li||R===Os?G=s.DEPTH24_STENCIL8:R===Mn?G=s.DEPTH32F_STENCIL8:R===Ur&&(G=s.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===li||R===Os?G=s.DEPTH_COMPONENT24:R===Mn?G=s.DEPTH_COMPONENT32F:R===Ur&&(G=s.DEPTH_COMPONENT16),G}function M(D,R){return y(D)===!0||D.isFramebufferTexture&&D.minFilter!==wt&&D.minFilter!==st?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function I(D){let R=new WeakRef(D);n.get(D).__ref=R,g.add(R),x.register(D,R,R)}function T(D){let R=n.get(D).__ref;R!==void 0&&(g.delete(R),x.unregister(R))}function A(D){E(D.target)}function C(D){L(D.target)}function E(D){D.removeEventListener("dispose",A),T(D),z(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function L(D){D.removeEventListener("dispose",C),T(D),j(D)}function F(){for(let D of g){let R=D.deref();R!==void 0&&(R.isRenderTarget===!0?L(R):E(R))}g.clear(),u.clear()}function z(D){let R=n.get(D);if(R.__webglInit===void 0)return;let G=D.source,ne=p.get(G);if(ne){let Q=ne[R.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&O(D),Object.keys(ne).length===0&&p.delete(G)}n.remove(D)}function O(D){let R=n.get(D);s.deleteTexture(R.__webglTexture);let G=D.source,ne=p.get(G);delete ne[R.__cacheKey],a.memory.textures--}function j(D){let R=n.get(D);R.__depthDisposeCallback&&R.__depthDisposeCallback();let G=D.depthTexture;if(G&&G.renderTarget===D&&E(G),D.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(R.__webglFramebuffer[Q]))for(let ue=0;ue<R.__webglFramebuffer[Q].length;ue++)s.deleteFramebuffer(R.__webglFramebuffer[Q][ue]);else s.deleteFramebuffer(R.__webglFramebuffer[Q]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[Q])}else{if(Array.isArray(R.__webglFramebuffer))for(let Q=0;Q<R.__webglFramebuffer.length;Q++)s.deleteFramebuffer(R.__webglFramebuffer[Q]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Q=0;Q<R.__webglColorRenderbuffer.length;Q++)R.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[Q]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ne=D.textures;for(let Q=0,ue=ne.length;Q<ue;Q++){let ge=n.get(ne[Q]);ge.__webglTexture&&(s.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(ne[Q])}n.remove(D)}let H=0;function J(){H=0}function se(){return H}function ie(D){H=D}function _e(){let D=H;return D>=i.maxTextures&&Ie("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),H+=1,D}function K(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.mipmapsAutoUpdate),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function ae(D,R){let G=n.get(D);if(D.isVideoTexture&&Ct(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){let ne=D.image;if(ne===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(G,D,R);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+R)}function oe(D,R){let G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){Rt(G,D,R);return}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+R)}function Se(D,R){let G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){Rt(G,D,R);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+R)}function le(D,R){let G=n.get(D);if(D.version>0&&G.__version!==D.version){mn(G,D,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+R)}let Le={[In]:s.REPEAT,[Tn]:s.CLAMP_TO_EDGE,[gr]:s.MIRRORED_REPEAT},gt={[wt]:s.NEAREST,[Fr]:s.NEAREST_MIPMAP_NEAREST,[ka]:s.NEAREST_MIPMAP_LINEAR,[st]:s.LINEAR,[yc]:s.LINEAR_MIPMAP_NEAREST,[cn]:s.LINEAR_MIPMAP_LINEAR},De={[zd]:s.NEVER,[Qh]:s.ALWAYS,[Hd]:s.LESS,[$h]:s.LEQUAL,[Gd]:s.EQUAL,[Zh]:s.GEQUAL,[Vd]:s.GREATER,[Wd]:s.NOTEQUAL};function ht(D,R){let G=R.magFilter,ne=R.minFilter;if(R.type===Mn&&R.format!==mi&&R.format!==Mi&&e.has("OES_texture_float_linear")===!1&&((G!==wt||ne!==wt&&ne!==Fr)&&Wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=wt,ne=ne!==wt&&ne!==st&&R.mipmaps.length>0?Fr:wt),s.texParameteri(D,s.TEXTURE_WRAP_S,Le[R.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,Le[R.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,Le[R.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,gt[G]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,gt[ne]),R.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,De[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===wt||R.minFilter!==ka&&R.minFilter!==cn||R.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function yt(D,R){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",A),I(R));let ne=R.source,Q=p.get(ne);Q===void 0&&(Q={},p.set(ne,Q));let ue=K(R);if(ue!==D.__cacheKey){Q[ue]===void 0&&(Q[ue]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[ue].usedTimes++;let ge=Q[D.__cacheKey];ge!==void 0&&(Q[D.__cacheKey].usedTimes--,ge.usedTimes===0&&O(R)),D.__cacheKey=ue,D.__webglTexture=Q[ue].texture}return G}function Ye(D,R,G){return Math.floor(Math.floor(D/G)/R)}function Bt(D,R,G,ne){let ue=D.updateRanges;if(ue.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,G,ne,R.data);else{ue.sort((Z,N)=>Z.start-N.start);let ge=0;for(let Z=1;Z<ue.length;Z++){let N=ue[ge],q=ue[Z],ee=N.start+N.count,re=Ye(q.start,R.width,4),he=Ye(N.start,R.width,4);q.start<=ee+1&&re===he&&Ye(q.start+q.count-1,R.width,4)===re?N.count=Math.max(N.count,q.start+q.count-N.start):(++ge,ue[ge]=q)}ue.length=ge+1;let $=t.getParameter(s.UNPACK_ROW_LENGTH),Y=t.getParameter(s.UNPACK_SKIP_PIXELS),de=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let Z=0,N=ue.length;Z<N;Z++){let q=ue[Z],ee=Math.floor(q.start/4),re=Math.ceil(q.count/4),he=ee%R.width,pe=Math.floor(ee/R.width),Pe=re,te=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,he),t.pixelStorei(s.UNPACK_SKIP_ROWS,pe),t.texSubImage2D(s.TEXTURE_2D,0,he,pe,Pe,te,G,ne,R.data)}D.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,$),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(s.UNPACK_SKIP_ROWS,de)}}function Rt(D,R,G){let ne=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ne=s.TEXTURE_3D);let Q=yt(D,R),ue=R.source;t.bindTexture(ne,D.__webglTexture,s.TEXTURE0+G);let ge=n.get(ue);if(ue.version!==ge.__version||Q===!0){if(t.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let te=Ze.getPrimaries(Ze.workingColorSpace),He=R.colorSpace===Dn?null:Ze.getPrimaries(R.colorSpace),Ee=R.colorSpace===Dn||te===He?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment);let Y=v(R.image,!1,i.maxTextureSize);Y=Fe(R,Y);let de=r.convert(R.format,R.colorSpace),Z=r.convert(R.type),N=w(R.internalFormat,de,Z,R.normalized,R.colorSpace,R.isVideoTexture);ht(ne,R);let q,ee=R.mipmaps,re=R.isVideoTexture!==!0,he=ge.__version===void 0||Q===!0,pe=ue.dataReady,Pe=M(R,Y);if(R.isDepthTexture)N=b(R.format===Mi,R.type),he&&(re?t.texStorage2D(s.TEXTURE_2D,1,N,Y.width,Y.height):t.texImage2D(s.TEXTURE_2D,0,N,Y.width,Y.height,0,de,Z,null));else if(R.isDataTexture)if(ee.length>0){re&&he&&t.texStorage2D(s.TEXTURE_2D,Pe,N,ee[0].width,ee[0].height);for(let te=0,He=ee.length;te<He;te++)q=ee[te],re?pe&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,q.width,q.height,de,Z,q.data):t.texImage2D(s.TEXTURE_2D,te,N,q.width,q.height,0,de,Z,q.data);R.generateMipmaps=!1}else re?(he&&t.texStorage2D(s.TEXTURE_2D,Pe,N,Y.width,Y.height),pe&&Bt(R,Y,de,Z)):t.texImage2D(s.TEXTURE_2D,0,N,Y.width,Y.height,0,de,Z,Y.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){re&&he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,N,ee[0].width,ee[0].height,Y.depth);for(let te=0,He=ee.length;te<He;te++)if(q=ee[te],R.format!==dn)if(de!==null)if(re){if(pe)if(R.layerUpdates.size>0){let Ee=cu(q.width,q.height,R.format,R.type);for(let be of R.layerUpdates){let Ve=q.data.subarray(be*Ee/q.data.BYTES_PER_ELEMENT,(be+1)*Ee/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,be,q.width,q.height,1,de,Ve)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,q.width,q.height,Y.depth,de,q.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,te,N,q.width,q.height,Y.depth,0,q.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?pe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,q.width,q.height,Y.depth,de,Z,q.data):t.texImage3D(s.TEXTURE_2D_ARRAY,te,N,q.width,q.height,Y.depth,0,de,Z,q.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{re&&he&&t.texStorage2D(s.TEXTURE_2D,Pe,N,ee[0].width,ee[0].height);for(let te=0,He=ee.length;te<He;te++)q=ee[te],R.format!==dn?de!==null?re?pe&&t.compressedTexSubImage2D(s.TEXTURE_2D,te,0,0,q.width,q.height,de,q.data):t.compressedTexImage2D(s.TEXTURE_2D,te,N,q.width,q.height,0,q.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?pe&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,q.width,q.height,de,Z,q.data):t.texImage2D(s.TEXTURE_2D,te,N,q.width,q.height,0,de,Z,q.data)}else if(R.isDataArrayTexture)if(re){if(he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,N,Y.width,Y.height,Y.depth),pe)if(R.layerUpdates.size>0){let te=cu(Y.width,Y.height,R.format,R.type);for(let He of R.layerUpdates){let Ee=Y.data.subarray(He*te/Y.data.BYTES_PER_ELEMENT,(He+1)*te/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,He,Y.width,Y.height,1,de,Z,Ee)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,de,Z,Y.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,N,Y.width,Y.height,Y.depth,0,de,Z,Y.data);else if(R.isData3DTexture)re?(he&&t.texStorage3D(s.TEXTURE_3D,Pe,N,Y.width,Y.height,Y.depth),pe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,de,Z,Y.data)):t.texImage3D(s.TEXTURE_3D,0,N,Y.width,Y.height,Y.depth,0,de,Z,Y.data);else if(R.isFramebufferTexture){if(he)if(re)t.texStorage2D(s.TEXTURE_2D,Pe,N,Y.width,Y.height);else{let te=Y.width,He=Y.height;for(let Ee=0;Ee<Pe;Ee++)t.texImage2D(s.TEXTURE_2D,Ee,N,te,He,0,de,Z,null),te>>=1,He>>=1}}else if(R.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let te=s.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==te){te.appendChild(Y),u.add(R),te.onpaint=Ve=>{let at=Ve.changedElements;for(let zt of u)at.includes(zt.image)&&(zt.needsUpdate=!0)},te.requestPaint();return}let He;try{He=te.getElementImageDefaultSize(Y)}catch(Ve){if(Ve.name!=="InvalidStateError")throw Ve;te.requestPaint();return}let Ee=Math.ceil(He.width),be=Math.ceil(He.height);if(Ee===0||be===0)return;(he||D.__width!==Ee||D.__height!==be)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ee,be,0,s.RGBA,s.UNSIGNED_BYTE,null),D.__width=Ee,D.__height=be),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Y,{width:Ee,height:be}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ee.length>0){if(re&&he){let te=ze(ee[0]);t.texStorage2D(s.TEXTURE_2D,Pe,N,te.width,te.height)}for(let te=0,He=ee.length;te<He;te++)q=ee[te],re?pe&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,de,Z,q):t.texImage2D(s.TEXTURE_2D,te,N,de,Z,q);R.generateMipmaps=!1}else if(re){if(he){let te=ze(Y);t.texStorage2D(s.TEXTURE_2D,Pe,N,te.width,te.height)}pe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,de,Z,Y)}else t.texImage2D(s.TEXTURE_2D,0,N,de,Z,Y);y(R)&&R.mipmapsAutoUpdate===!0&&_(ne),ge.__version=ue.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function mn(D,R,G){if(R.image.length!==6)return;let ne=yt(D,R),Q=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+G);let ue=n.get(Q);if(Q.version!==ue.__version||ne===!0){t.activeTexture(s.TEXTURE0+G);let ge=Ze.getPrimaries(Ze.workingColorSpace),$=R.colorSpace===Dn?null:Ze.getPrimaries(R.colorSpace),Y=R.colorSpace===Dn||ge===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let de=R.isCompressedTexture||R.image[0].isCompressedTexture,Z=R.image[0]&&R.image[0].isDataTexture,N=[];for(let be=0;be<6;be++)!de&&!Z?N[be]=v(R.image[be],!0,i.maxCubemapSize):N[be]=Z?R.image[be].image:R.image[be],N[be]=Fe(R,N[be]);let q=N[0],ee=r.convert(R.format,R.colorSpace),re=r.convert(R.type),he=w(R.internalFormat,ee,re,R.normalized,R.colorSpace),pe=R.isVideoTexture!==!0,Pe=ue.__version===void 0||ne===!0,te=Q.dataReady,He=M(R,q);ht(s.TEXTURE_CUBE_MAP,R);let Ee;if(R.isDepthTexture){if(he=b(R.format===Mi,R.type),Pe)if(pe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,he,q.width,q.height);else for(let be=0;be<6;be++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,he,q.width,q.height,0,ee,re,null)}else if(de){pe&&Pe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,He,he,q.width,q.height);for(let be=0;be<6;be++){Ee=N[be].mipmaps;for(let Ve=0;Ve<Ee.length;Ve++){let at=Ee[Ve];R.format!==dn?ee!==null?pe?te&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ve,0,0,at.width,at.height,ee,at.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ve,he,at.width,at.height,0,at.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ve,0,0,at.width,at.height,ee,re,at.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ve,he,at.width,at.height,0,ee,re,at.data)}}}else{if(Ee=R.mipmaps,pe&&Pe){Ee.length>0&&He++;let be=ze(N[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,He,he,be.width,be.height)}for(let be=0;be<6;be++)if(Z){pe?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,N[be].width,N[be].height,ee,re,N[be].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,he,N[be].width,N[be].height,0,ee,re,N[be].data);for(let Ve=0;Ve<Ee.length;Ve++){let zt=Ee[Ve].image[be].image;pe?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ve+1,0,0,zt.width,zt.height,ee,re,zt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ve+1,he,zt.width,zt.height,0,ee,re,zt.data)}}else{pe?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ee,re,N[be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,he,ee,re,N[be]);for(let Ve=0;Ve<Ee.length;Ve++){let at=Ee[Ve];pe?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ve+1,0,0,ee,re,at.image[be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ve+1,he,ee,re,at.image[be])}}}y(R)&&R.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),ue.__version=Q.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function bt(D,R,G,ne,Q,ue){let ge=r.convert(G.format,G.colorSpace),$=r.convert(G.type),Y=w(G.internalFormat,ge,$,G.normalized,G.colorSpace),de=n.get(R),Z=n.get(G);if(Z.__renderTarget=R,!de.__hasExternalTextures){let N=Math.max(1,R.width>>ue),q=Math.max(1,R.height>>ue);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,ue,Y,N,q,R.depth,0,ge,$,null):t.texImage2D(Q,ue,Y,N,q,0,ge,$,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),fe(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,Q,Z.__webglTexture,0,pt(R)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,Q,Z.__webglTexture,ue),t.bindFramebuffer(s.FRAMEBUFFER,null)}function gn(D,R,G){if(s.bindRenderbuffer(s.RENDERBUFFER,D),R.depthBuffer){let ne=R.depthTexture,Q=ne&&ne.isDepthTexture?ne.type:null,ue=b(R.stencilBuffer,Q),ge=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;fe(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt(R),ue,R.width,R.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt(R),ue,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,ue,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,D)}else{let ne=R.textures;for(let Q=0;Q<ne.length;Q++){let ue=ne[Q],ge=r.convert(ue.format,ue.colorSpace),$=r.convert(ue.type),Y=w(ue.internalFormat,ge,$,ue.normalized,ue.colorSpace);fe(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt(R),Y,R.width,R.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt(R),Y,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Y,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Oe(D,R,G){let ne=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(R.depthTexture);Q.__renderTarget=R;let ue=ne?R.depthTexture.image[0]:R.depthTexture.image;(!Q.__webglTexture||ue.width!==R.width||ue.height!==R.height)&&(ue.width=R.width,ue.height=R.height,R.depthTexture.needsUpdate=!0),ne?le(R.depthTexture,0):ae(R.depthTexture,0);let ge=Q.__webglTexture,$=pt(R),Y=ne?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,de=R.depthTexture.format===Mi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(R.depthTexture.format===mi)fe(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,Y,ge,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,de,Y,ge,0);else if(R.depthTexture.format===Mi)fe(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,Y,ge,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,de,Y,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bn(D){let R=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let ne=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ne){let Q=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ne.removeEventListener("dispose",Q)};ne.addEventListener("dispose",Q),R.__depthDisposeCallback=Q}R.__boundDepthTexture=ne}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if(G)for(let ne=0;ne<6;ne++)Oe(R.__webglFramebuffer[ne],D,ne);else D.texture.mipmaps.length>0?Oe(R.__webglFramebuffer[0],D,0):Oe(R.__webglFramebuffer,D,0);else if(G){R.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[ne]),R.__webglDepthbuffer[ne]===void 0)R.__webglDepthbuffer[ne]=s.createRenderbuffer(),gn(R.__webglDepthbuffer[ne],D,!1);else{let Q=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=R.__webglDepthbuffer[ne];s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ue)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),gn(R.__webglDepthbuffer,D,!1);else{let Q=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ue)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Lt(D,R,G){let ne=n.get(D);R!==void 0&&bt(ne.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&bn(D)}function kt(D){let R=D.texture,G=n.get(D),ne=n.get(R);D.addEventListener("dispose",C),I(D);let Q=D.textures,ue=D.isWebGLCubeRenderTarget===!0,ge=Q.length>1;if(ge||(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=R.version,a.memory.textures++),ue){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(R.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let Y=0;Y<R.mipmaps.length;Y++)G.__webglFramebuffer[$][Y]=s.createFramebuffer()}else G.__webglFramebuffer[$]=s.createFramebuffer()}else{if(R.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<R.mipmaps.length;$++)G.__webglFramebuffer[$]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(ge)for(let $=0,Y=Q.length;$<Y;$++){let de=n.get(Q[$]);de.__webglTexture===void 0&&(de.__webglTexture=s.createTexture(),a.memory.textures++)}if(D.samples>0&&fe(D)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){let Y=Q[$];G.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[$]);let de=r.convert(Y.format,Y.colorSpace),Z=r.convert(Y.type),N=w(Y.internalFormat,de,Z,Y.normalized,Y.colorSpace,D.isXRRenderTarget===!0),q=pt(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,N,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,G.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),gn(G.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ue){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),ht(s.TEXTURE_CUBE_MAP,R);for(let $=0;$<6;$++)if(R.mipmaps.length>0)for(let Y=0;Y<R.mipmaps.length;Y++)bt(G.__webglFramebuffer[$][Y],D,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Y);else bt(G.__webglFramebuffer[$],D,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);y(R)?_(s.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let $=0,Y=Q.length;$<Y;$++){let de=Q[$],Z=n.get(de),N=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(N=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(N,Z.__webglTexture),ht(N,de),bt(G.__webglFramebuffer,D,de,s.COLOR_ATTACHMENT0+$,N,0),y(de)&&_(N)}t.unbindTexture()}else{let $=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&($=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture($,ne.__webglTexture),ht($,R),R.mipmaps.length>0)for(let Y=0;Y<R.mipmaps.length;Y++)bt(G.__webglFramebuffer[Y],D,R,s.COLOR_ATTACHMENT0,$,Y);else bt(G.__webglFramebuffer,D,R,s.COLOR_ATTACHMENT0,$,0);y(R)?_($):R.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&bn(D)}function B(D){let R=D.textures;for(let G=0,ne=R.length;G<ne;G++){let Q=R[G];if(y(Q)&&Q.mipmapsAutoUpdate===!0){let ue=S(D),ge=n.get(Q).__webglTexture;t.bindTexture(ue,ge),_(ue),t.unbindTexture()}}}let xn=[];function Tt(D){if(D.samples>0){if(fe(D)===!1){let R=D.textures,G=D.width,ne=D.height,Q=s.COLOR_BUFFER_BIT,ue=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=n.get(D),$=R.length>1;if($)for(let de=0;de<R.length;de++)t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let de=0;de<R.length;de++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ge.__webglColorRenderbuffer[de]);let Z=n.get(R[de]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Z,0)}s.blitFramebuffer(0,0,G,ne,0,0,G,ne,Q,s.NEAREST),c===!0&&(xn.length=0,xn.push(s.COLOR_ATTACHMENT0+de),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&xn.push(ue),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,xn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let de=0;de<R.length;de++){t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,ge.__webglColorRenderbuffer[de]);let Z=n.get(R[de]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,Z,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let R=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function pt(D){return Math.min(i.maxSamples,D.samples)}function fe(D){let R=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ct(D){let R=a.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function Fe(D,R){let G=D.colorSpace,ne=D.format,Q=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==rn&&G!==Dn&&(Ze.getTransfer(G)===dt?(ne!==dn||Q!==An)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",G)),R}function ze(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=_e,this.resetTextureUnits=J,this.getTextureUnits=se,this.setTextureUnits=ie,this.setTexture2D=ae,this.setTexture2DArray=oe,this.setTexture3D=Se,this.setTextureCube=le,this.rebindTextures=Lt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=bn,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=fe,this.dispose=F}function n1(s,e){function t(n,i=Dn){let r,a=Ze.getTransfer(i);if(n===An)return s.UNSIGNED_BYTE;if(n===Sc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===wc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Xh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===jh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wh)return s.BYTE;if(n===qh)return s.SHORT;if(n===Ur)return s.UNSIGNED_SHORT;if(n===Mc)return s.INT;if(n===li)return s.UNSIGNED_INT;if(n===Mn)return s.FLOAT;if(n===fn)return s.HALF_FLOAT;if(n===Kh)return s.ALPHA;if(n===Jh)return s.RGB;if(n===dn)return s.RGBA;if(n===mi)return s.DEPTH_COMPONENT;if(n===Mi)return s.DEPTH_STENCIL;if(n===Tc)return s.RED;if(n===Ec)return s.RED_INTEGER;if(n===us)return s.RG;if(n===Ac)return s.RG_INTEGER;if(n===Rc)return s.RGBA_INTEGER;if(n===za||n===Ha||n===Ga||n===Va)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Pc||n===Ic||n===Lc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nc||n===Dc||n===Fc||n===Uc||n===Oc||n===Wa||n===Bc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nc||n===Dc)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Uc)return r.COMPRESSED_R11_EAC;if(n===Oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wa)return r.COMPRESSED_RG11_EAC;if(n===Bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kc||n===zc||n===Hc||n===Gc||n===Vc||n===Wc||n===qc||n===Xc||n===jc||n===Kc||n===Jc||n===Yc||n===$c||n===Zc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$c)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qc||n===el||n===tl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qc)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nl||n===il||n===qa||n===sl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var i1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ot({vertexShader:i1,fragmentShader:s1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends gi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Su,d={},v=t.getContextAttributes(),y=null,_=null,S=[],w=[],b=new Ne,M=null,I=null,T=new Wt;T.viewport=new tt;let A=new Wt;A.viewport=new tt;let C=[T,A],E=new bc,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ae=S[K];return ae===void 0&&(ae=new yr,S[K]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(K){let ae=S[K];return ae===void 0&&(ae=new yr,S[K]=ae),ae.getGripSpace()},this.getHand=function(K){let ae=S[K];return ae===void 0&&(ae=new yr,S[K]=ae),ae.getHandSpace()};function z(K){let ae=w.indexOf(K.inputSource);if(ae===-1)return;let oe=S[ae];oe!==void 0&&(oe.update(K.inputSource,K.frame,l||a),oe.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",j);for(let K=0;K<S.length;K++){let ae=w[K];ae!==null&&(w[K]=null,S[K].disconnect(ae))}L=null,F=null,m.reset();for(let K in d)delete d[K];if(e.setRenderTarget(y),p=null,f=null,u=null,i=null,_=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(b.width,b.height,!1),I!==null){let K=I.camera;K.fov=I.fov,K.zoom=I.zoom,K.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",O),i.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,Se=null,le=null;v.depth&&(le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=v.stencil?Mi:mi,Se=v.stencil?Os:li);let Le={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Le),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Xt(f.textureWidth,f.textureHeight,{format:dn,type:An,depthTexture:new Hi(f.textureWidth,f.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let oe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,oe),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Xt(p.framebufferWidth,p.framebufferHeight,{format:dn,type:An,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),_e.setContext(i),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(K){for(let ae=0;ae<K.removed.length;ae++){let oe=K.removed[ae],Se=w.indexOf(oe);Se>=0&&(w[Se]=null,S[Se].disconnect(oe))}for(let ae=0;ae<K.added.length;ae++){let oe=K.added[ae],Se=w.indexOf(oe);if(Se===-1){for(let Le=0;Le<S.length;Le++)if(Le>=w.length){w.push(oe),Se=Le;break}else if(w[Le]===null){w[Le]=oe,Se=Le;break}if(Se===-1)break}let le=S[Se];le&&le.connect(oe)}}function H(K,ae){ae===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ae.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ae=K.near,oe=K.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(oe=m.depthFar)),E.near=A.near=T.near=ae,E.far=A.far=T.far=oe,(L!==E.near||F!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),L=E.near,F=E.far),E.layers.mask=K.layers.mask|6,T.layers.mask=E.layers.mask&-5,A.layers.mask=E.layers.mask&-3;let Se=K.parent,le=E.cameras;H(E,Se);for(let Le=0;Le<le.length;Le++)H(le[Le],Se);E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrixInverse.copy(T.projectionMatrixInverse),I===null&&K.isPerspectiveCamera&&(I={camera:K,fov:K.fov,zoom:K.zoom}),J(K,E,Se)};function J(K,ae,oe){oe===null?K.matrix.copy(ae.matrixWorld):(K.matrix.copy(oe.matrixWorld),K.matrix.invert(),K.matrix.multiply(ae.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Rs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(K){return d[K]};let se=null;function ie(K,ae){if(h=ae.getViewerPose(l||a),g=ae,h!==null){let oe=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Se=!1;oe.length!==E.cameras.length&&(E.cameras.length=0,Se=!0);for(let De=0;De<oe.length;De++){let ht=oe[De],yt=null;if(p!==null)yt=p.getViewport(ht);else{let Bt=u.getViewSubImage(f,ht);yt=Bt.viewport,De===0&&(e.setRenderTargetTextures(_,Bt.colorTexture,Bt.depthStencilTexture),e.setRenderTarget(_))}let Ye=C[De];Ye===void 0&&(Ye=new Wt,Ye.layers.enable(De),Ye.viewport=new tt,C[De]=Ye),Ye.matrix.fromArray(ht.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(ht.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(yt.x,yt.y,yt.width,yt.height),De===0&&(E.matrix.copy(Ye.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Se===!0&&E.cameras.push(Ye)}let le=i.enabledFeatures;if(le&&le.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let De=u.getDepthInformation(oe[0]);De&&De.isValid&&De.texture&&m.init(De,i.renderState)}if(le&&le.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let De=0;De<oe.length;De++){let ht=oe[De].camera;if(ht){let yt=d[ht];yt||(yt=new Ta,d[ht]=yt);let Ye=u.getCameraImage(ht);yt.sourceTexture=Ye}}}}for(let oe=0;oe<S.length;oe++){let Se=w[oe],le=S[oe];Se!==null&&le!==void 0&&le.update(Se,ae,l||a)}se&&se(K,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let _e=new yp;_e.setAnimationLoop(ie),this.setAnimationLoop=function(K){se=K},this.dispose=function(){}}},r1=new ke,Ip=new qe;Ip.set(-1,0,0,0,1,0,0,0,1);function a1(s,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,ru(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,v,y,_){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,v,y):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===on&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===on&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=e.get(d),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(r1.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ip),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,v,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===on&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function o1(s,e,t,n){let i={},r={};function a(v,y){let _=y.program;n.uniformBlockBinding(v,_,i[v.id])}function o(v,y){let _=i[v.id];_===void 0&&(g(v),_=c(v),i[v.id]=_,v.addEventListener("dispose",m));let S=y.program;n.updateUBOMapping(v,S);let w=e.render.frame;r[v.id]!==w&&(l(v),r[v.id]=w)}function c(v){let y=s.createBuffer(),_=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,_,S),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function l(v){let y=i[v.id],_=v.uniforms,S=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let w=0,b=_.length;w<b;w++){let M=_[w];if(Array.isArray(M))for(let I=0,T=M.length;I<T;I++)h(M[I],w,I,S);else h(M,w,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,y,_,S){if(f(v,y,_,S)===!0){let w=v.__offset,b=v.value;if(Array.isArray(b)){let M=0;for(let I=0;I<b.length;I++){let T=b[I],A=x(T,!0);u(T,v.__data,M),M+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,v.__data)}}function u(v,y,_){typeof v=="number"||typeof v=="boolean"?y[_]=v:v.isMatrix3?(y[_]=v.elements[0],y[_+1]=v.elements[1],y[_+2]=v.elements[2],y[_+3]=0,y[_+4]=v.elements[3],y[_+5]=v.elements[4],y[_+6]=v.elements[5],y[_+7]=0,y[_+8]=v.elements[6],y[_+9]=v.elements[7],y[_+10]=v.elements[8],y[_+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-_),_):v.toArray(y,_)}function f(v,y,_,S){let w=v.value,b=y+"_"+_;if(Array.isArray(w)){S[b]===void 0&&(S[b]=[]);let M=S[b],I=!1;for(let T=0;T<w.length;T++)p(w[T],M,T)===!0&&(I=!0);return I}return p(w,S,b)}function p(v,y,_){if(y[_]===void 0)return typeof v=="number"||typeof v=="boolean"?y[_]=v:ArrayBuffer.isView(v)?y[_]=v.slice():y[_]=v.clone(),!0;{let S=y[_];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return y[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function g(v){let y=v.uniforms,_=0,S=16;for(let b=0,M=y.length;b<M;b++){let I=Array.isArray(y[b])?y[b]:[y[b]];for(let T=0,A=I.length;T<A;T++){let C=I[T],E=Array.isArray(C.value)?C.value:[C.value],L=Array.isArray(y[b])||Array.isArray(C.value),F=_;for(let O=0,j=E.length;O<j;O++){let H=E[O],J=x(H,L),se=_%S,ie=se%J.boundary,_e=se+ie;_+=ie,_e!==0&&S-_e<J.storage&&(_+=S-_e),O===0&&(F=_),_+=J.storage}let z=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new z((_-F)/Float32Array.BYTES_PER_ELEMENT),C.__offset=F}}let w=_%S;return w>0&&(_+=S-w),v.__size=_,v.__cache={},this}function x(v,y){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let y=v.target;y.removeEventListener("dispose",m),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function d(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:d}}var c1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function l1(){return Ti===null&&(Ti=new Nn(c1,16,16,us,fn),Ti.name="DFG_LUT",Ti.minFilter=st,Ti.magFilter=st,Ti.wrapS=Tn,Ti.wrapT=Tn,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var fl=class{constructor(e={}){let{canvas:t=qd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=An}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=p,m=new Set([Rc,Ac,Ec]),d=new Set([An,li,Ur,Os,Sc,wc]),v=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,w=null,b=[],M=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,C=null,E=null,L=null,F=null;this._outputColorSpace=St;let z=0,O=0,j=null,H=-1,J=null,se=new tt,ie=new tt,_e=null,K=new ye(0),ae=0,oe=t.width,Se=t.height,le=1,Le=null,gt=null,De=new tt(0,0,oe,Se),ht=new tt(0,0,oe,Se),yt=!1,Ye=new xi,Bt=new sc,Rt=!1,mn=!1,bt=new ke,gn=new k,Oe=new tt,bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function kt(){return j===null?le:1}let B=n;function xn(P,U){return t.getContext(P,U)}let Tt,pt,fe,Ct,Fe,ze,D,R,G,ne,Q,ue,ge,$,Y,de,Z,N,q,ee,re,he,pe;try{let P={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",be,!1),B===null){let U="webgl2";if(B=xn(U,P),B===null)throw xn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(P){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Be("WebGLRenderer: "+P.message),P}function Pe(){Tt=new _x(B),Tt.init(),re=new n1(B,Tt),pt=new lx(B,Tt,e,re),fe=new e1(B,Tt),pt.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),E=B.createFramebuffer(),L=B.createFramebuffer(),F=B.createFramebuffer(),Ct=new Sx(B),Fe=new zv,ze=new t1(B,Tt,fe,Fe,pt,re,Ct),D=new vx(T),R=new Mg(B),he=new ox(B,R),G=new yx(B,R,Ct,he),ne=new Tx(B,G,R,he,Ct),N=new wx(B,pt,ze),Y=new hx(Fe),Q=new kv(T,D,Tt,pt,he,Y),ue=new a1(T,Fe),ge=new Gv,$=new Kv(Tt),Z=new ax(T,D,fe,ne,g,c),de=new Qv(T,ne,pt),pe=new o1(B,Ct,pt,fe),q=new cx(B,Tt,Ct),ee=new Mx(B,Tt,Ct),Ct.programs=Q.programs,T.capabilities=pt,T.extensions=Tt,T.properties=Fe,T.renderLists=ge,T.shadowMap=de,T.state=fe,T.info=Ct}x!==An&&(I=new Ax(x,t.width,t.height,o,i,r));let te=new wu(T,B);this.xr=te,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let P=Tt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Tt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(P){P===void 0||P===le||(le=P,this.setSize(oe,Se,!1))},this.getSize=function(P){return P.set(oe,Se)},this.setSize=function(P,U,X=!0){if(te.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=P,Se=U,t.width=Math.floor(P*le),t.height=Math.floor(U*le),X===!0&&(t.style.width=P+"px",t.style.height=U+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,P,U)},this.getDrawingBufferSize=function(P){return P.set(oe*le,Se*le).floor()},this.setDrawingBufferSize=function(P,U,X){oe=P,Se=U,le=X,t.width=Math.floor(P*X),t.height=Math.floor(U*X),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,P,U)},this.setEffects=function(P){if(x===An){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let U=0;U<P.length;U++)if(P[U].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(se)},this.getViewport=function(P){return P.copy(De)},this.setViewport=function(P,U,X,V){P.isVector4?De.set(P.x,P.y,P.z,P.w):De.set(P,U,X,V),fe.viewport(se.copy(De).multiplyScalar(kt()).round())},this.getScissor=function(P){return P.copy(ht)},this.setScissor=function(P,U,X,V){P.isVector4?ht.set(P.x,P.y,P.z,P.w):ht.set(P,U,X,V),fe.scissor(ie.copy(ht).multiplyScalar(kt()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(P){fe.setScissorTest(yt=P)},this.setOpaqueSort=function(P){Le=P},this.setTransparentSort=function(P){gt=P},this.getClearColor=function(P){return P.copy(Z.getClearColor())},this.setClearColor=function(){Z.setClearColor(...arguments)},this.getClearAlpha=function(){return Z.getClearAlpha()},this.setClearAlpha=function(){Z.setClearAlpha(...arguments)},this.clear=function(P=!0,U=!0,X=!0){let V=0;if(P){let W=!1;if(j!==null){let me=j.texture.format;W=m.has(me)}if(W){let me=j.texture.type,Ae=d.has(me),xe=Z.getClearColor(),Me=Z.getClearAlpha(),Ce=xe.r,Ue=xe.g,$e=xe.b;Ae?(v[0]=Ce,v[1]=Ue,v[2]=$e,v[3]=Me,B.clearBufferuiv(B.COLOR,0,v)):(y[0]=Ce,y[1]=Ue,y[2]=$e,y[3]=Me,B.clearBufferiv(B.COLOR,0,y))}else V|=B.COLOR_BUFFER_BIT}U&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),C=P},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",be,!1),I!==null&&I.dispose(),Z.dispose(),ge.dispose(),$.dispose(),ze.dispose(),Fe.dispose(),D.dispose(),ne.dispose(),G.dispose(),he.dispose(),pe.dispose(),Q.dispose(),te.dispose(),te.removeEventListener("sessionstart",wn),te.removeEventListener("sessionend",Bn),sn.stop()};function He(P){P.preventDefault(),pa("WebGLRenderer: Context Lost."),A=!0}function Ee(){pa("WebGLRenderer: Context Restored."),A=!1;let P=Ct.autoReset,U=de.enabled,X=de.autoUpdate,V=de.needsUpdate,W=de.type;Pe(),Ct.autoReset=P,de.enabled=U,de.autoUpdate=X,de.needsUpdate=V,de.type=W}function be(P){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ve(P){let U=P.target;U.removeEventListener("dispose",Ve),at(U)}function at(P){zt(P),Fe.remove(P)}function zt(P){let U=Fe.get(P).programs;U!==void 0&&(U.forEach(function(X){Q.releaseProgram(X)}),(P.isShaderMaterial||P.isNodeMaterial)&&Q.releaseShaderCache(P))}this.renderBufferDirect=function(P,U,X,V,W,me){U===null&&(U=bn);let Ae=W.isMesh&&W.matrixWorld.determinantAffine()<0,xe=ho(P,U,X,V,W);fe.setMaterial(V,Ae);let Me=X.index,Ce=1;if(V.wireframe===!0){if(Me=G.getWireframeAttribute(X),Me===void 0)return;Ce=2}let Ue=X.drawRange,$e=X.attributes.position,Re=Ue.start*Ce,je=(Ue.start+Ue.count)*Ce;me!==null&&(Re=Math.max(Re,me.start*Ce),je=Math.min(je,(me.start+me.count)*Ce)),Me!==null?(Re=Math.max(Re,0),je=Math.min(je,Me.count)):$e!=null&&(Re=Math.max(Re,0),je=Math.min(je,$e.count));let Mt=je-Re;if(Mt<0||Mt===1/0)return;he.setup(W,V,xe,X,Me);let ut,nt=q;if(Me!==null&&(ut=R.get(Me),nt=ee,nt.setIndex(ut)),W.isMesh)V.wireframe===!0?(fe.setLineWidth(V.wireframeLinewidth*kt()),nt.setMode(B.LINES)):nt.setMode(B.TRIANGLES);else if(W.isLine){let Nt=V.linewidth;Nt===void 0&&(Nt=1),fe.setLineWidth(Nt*kt()),W.isLineSegments?nt.setMode(B.LINES):W.isLineLoop?nt.setMode(B.LINE_LOOP):nt.setMode(B.LINE_STRIP)}else W.isPoints?nt.setMode(B.POINTS):W.isSprite&&nt.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))nt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Nt=W._multiDrawStarts,Te=W._multiDrawCounts,ln=W._multiDrawCount,ot=Me?R.get(Me).bytesPerElement:1,Hn=Fe.get(V).currentProgram.getUniforms();for(let Ht=0;Ht<ln;Ht++)Hn.setValue(B,"_gl_DrawID",Ht),nt.render(Nt[Ht]/ot,Te[Ht])}else if(W.isInstancedMesh)nt.renderInstances(Re,Mt,W.count);else if(X.isInstancedBufferGeometry){let Nt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Te=Math.min(X.instanceCount,Nt);nt.renderInstances(Re,Mt,Te)}else nt.render(Re,Mt)};function Xs(P,U,X,V){C!==null&&P.isNodeMaterial&&C.setObject(V,P),Rt===!0&&Y.setState(P,X,!1),P.transparent===!0&&P.side===jt&&P.forceSinglePass===!1?(P.side=on,P.needsUpdate=!0,vn(P,U,V),P.side=qn,P.needsUpdate=!0,vn(P,U,V),P.side=jt):vn(P,U,V)}this.compile=function(P,U,X=null){X===null&&(X=P),C!==null&&C.renderStart(P,U,X),w=$.get(X),w.init(U),M.push(w),X.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),P!==X&&P.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),C!==null&&C.updateLights(w.state.lightsArray),mn=this.localClippingEnabled,Rt=Y.init(this.clippingPlanes,mn),Rt===!0&&Y.setGlobalState(this.clippingPlanes,U),C!==null&&de.render(w.state.shadowsArray,X,U);let V=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let me=W.material;if(me)if(Array.isArray(me))for(let Ae=0;Ae<me.length;Ae++){let xe=me[Ae];Xs(xe,X,U,W),V.add(xe)}else Xs(me,X,U,W),V.add(me)}),w=M.pop(),C!==null&&C.renderEnd(),V},this.compileAsync=function(P,U,X=null){let V=this.compile(P,U,X);return new Promise(W=>{function me(){if(V.forEach(function(Ae){let Me=Fe.get(Ae).currentProgram;(Me===void 0||Me.isReady())&&V.delete(Ae)}),V.size===0){W(P);return}setTimeout(me,10)}Tt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Ii=null;function xs(P){Ii&&Ii(P)}function wn(){sn.stop()}function Bn(){sn.start()}let sn=new yp;sn.setAnimationLoop(xs),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(P){Ii=P,te.setAnimationLoop(P),P===null?sn.stop():sn.start()},te.addEventListener("sessionstart",wn),te.addEventListener("sessionend",Bn),this.render=function(P,U){if(U!==void 0&&U.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;C!==null&&C.renderStart(P,U);let X=te.enabled===!0&&te.isPresenting===!0,V=I!==null&&(j===null||X)&&I.begin(T,j);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(U),U=te.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,U,j),w=$.get(P,M.length),w.init(U),w.state.textureUnits=ze.getTextureUnits(),M.push(w),bt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Bt.setFromArrayCamera(U):Ye.setFromProjectionMatrix(bt,Vn,U.reversedDepth),mn=this.localClippingEnabled,Rt=Y.init(this.clippingPlanes,mn),S=ge.get(P,b.length),S.init(),b.push(S),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let Ae=T.xr.getDepthSensingMesh();Ae!==null&&Li(Ae,U,-1/0,T.sortObjects)}Li(P,U,0,T.sortObjects),S.finish(),C!==null&&C.updateLights(w.state.lightsArray),T.sortObjects===!0&&S.sort(Le,gt),Lt=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Lt&&Z.addToRenderList(S,P),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&Y.beginShadows();let W=w.state.shadowsArray;if(de.render(W,P,U),Rt===!0&&Y.endShadows(),(V&&I.hasRenderPass())===!1){let Ae=S.opaque,xe=S.transmissive;if(w.setupLights(),U.isArrayCamera){let Me=U.cameras;if(xe.length>0)for(let Ce=0,Ue=Me.length;Ce<Ue;Ce++){let $e=Me[Ce];Jr(Ae,xe,P,$e)}Lt&&Z.render(P);for(let Ce=0,Ue=Me.length;Ce<Ue;Ce++){let $e=Me[Ce];Kr(S,P,$e,$e.viewport)}}else xe.length>0&&Jr(Ae,xe,P,U),Lt&&Z.render(P),Kr(S,P,U)}j!==null&&O===0&&(ze.updateMultisampleRenderTarget(j),ze.updateRenderTargetMipmap(j)),V&&I.end(T),P.isScene===!0&&P.onAfterRender(T,P,U),he.resetDefaultState(),H=-1,J=null,M.pop(),M.length>0?(w=M[M.length-1],ze.setTextureUnits(w.state.textureUnits),Rt===!0&&Y.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,b.pop(),b.length>0?S=b[b.length-1]:S=null,C!==null&&C.renderEnd()};function Li(P,U,X,V){if(P.visible===!1)return;if(P.layers.test(U.layers)){if(P.isGroup)X=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(U);else if(P.isLight)w.pushLight(P),P.castShadow&&w.pushShadow(P);else if(P.isSprite){let Ae=U.isArrayCamera?Bt:Ye;if(!P.frustumCulled||P.intersectsFrustum(Ae)){V&&Oe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(bt);let xe=ne.update(P),Me=P.material;Me.visible&&S.push(P,xe,Me,X,Oe.z,null,U)}}else if(P.isMesh||P.isLine||P.isPoints){let Ae=U.isArrayCamera?Bt:Ye;if(!P.frustumCulled||P.intersectsFrustum(Ae)){let xe=ne.update(P),Me=P.material;if(V&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Oe.copy(P.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Oe.copy(xe.boundingSphere.center)),Oe.applyMatrix4(P.matrixWorld).applyMatrix4(bt)),Array.isArray(Me)){let Ce=xe.groups;for(let Ue=0,$e=Ce.length;Ue<$e;Ue++){let Re=Ce[Ue],je=Me[Re.materialIndex];je&&je.visible&&S.push(P,xe,je,X,Oe.z,Re,U)}}else Me.visible&&S.push(P,xe,Me,X,Oe.z,null,U)}}}let me=P.children;for(let Ae=0,xe=me.length;Ae<xe;Ae++)Li(me[Ae],U,X,V)}function Kr(P,U,X,V){let{opaque:W,transmissive:me,transparent:Ae}=P;w.setupLightsView(X),Rt===!0&&Y.setGlobalState(T.clippingPlanes,X),V&&fe.viewport(se.copy(V)),W.length>0&&vs(W,U,X),me.length>0&&vs(me,U,X),Ae.length>0&&vs(Ae,U,X),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Jr(P,U,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let Re=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new Xt(1,1,{generateMipmaps:!0,type:Re?fn:An,minFilter:cn,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let me=w.state.transmissionRenderTarget[V.id],Ae=V.viewport||se;me.setSize(Ae.z*T.transmissionResolutionScale,Ae.w*T.transmissionResolutionScale);let xe=T.getRenderTarget(),Me=T.getActiveCubeFace(),Ce=T.getActiveMipmapLevel();T.setRenderTarget(me),T.getClearColor(K),ae=T.getClearAlpha(),ae<1&&T.setClearColor(16777215,.5),T.clear(),Lt&&Z.render(X);let Ue=T.toneMapping;T.toneMapping=Xn;let $e=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),Rt===!0&&Y.setGlobalState(T.clippingPlanes,V),vs(P,X,V),ze.updateMultisampleRenderTarget(me),ze.updateRenderTargetMipmap(me),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let je=0,Mt=U.length;je<Mt;je++){let ut=U[je],{object:nt,geometry:Nt,material:Te,group:ln}=ut;if(Te.side===jt&&nt.layers.test(V.layers)){let ot=Te.side;Te.side=on,Te.needsUpdate=!0,kn(nt,X,V,Nt,Te,ln),Te.side=ot,Te.needsUpdate=!0,Re=!0}}Re===!0&&(ze.updateMultisampleRenderTarget(me),ze.updateRenderTargetMipmap(me))}T.setRenderTarget(xe,Me,Ce),T.setClearColor(K,ae),$e!==void 0&&(V.viewport=$e),T.toneMapping=Ue}function vs(P,U,X){let V=U.isScene===!0?U.overrideMaterial:null;for(let W=0,me=P.length;W<me;W++){let Ae=P[W],{object:xe,geometry:Me,group:Ce}=Ae,Ue=Ae.material;Ue.allowOverride===!0&&V!==null&&(Ue=V),xe.layers.test(X.layers)&&kn(xe,U,X,Me,Ue,Ce)}}function kn(P,U,X,V,W,me){C!==null&&W.isNodeMaterial&&C.setObject(P,W),P.onBeforeRender(T,U,X,V,W,me),P.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(T,U,X,V,P,me),W.transparent===!0&&W.side===jt&&W.forceSinglePass===!1?(W.side=on,W.needsUpdate=!0,T.renderBufferDirect(X,U,V,W,P,me),W.side=qn,W.needsUpdate=!0,T.renderBufferDirect(X,U,V,W,P,me),W.side=jt):T.renderBufferDirect(X,U,V,W,P,me),P.onAfterRender(T,U,X,V,W,me)}function zn(P){let U=0;for(let X of P)X.texture!==null&&U++;return U}function vn(P,U,X){U.isScene!==!0&&(U=bn);let V=Fe.get(P),W=w.state.lights,me=w.state.shadowsArray,Ae=W.state.version,xe=Q.getParameters(P,W.state,me,U,X,w.state.lightProbeGridArray),Me=Q.getProgramCacheKey(xe),Ce=V.programs;V.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Ue=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;V.envMap=D.get(P.envMap||V.environment,Ue),V.envMapRotation=V.environment!==null&&P.envMap===null?U.environmentRotation:P.envMapRotation,Ce===void 0&&(P.addEventListener("dispose",Ve),Ce=new Map,V.programs=Ce,V.programVariants=new Map);let $e=Ce.get(Me);if($e!==void 0){if(V.currentProgram===$e&&V.lightsStateVersion===Ae)return $r(P,xe),$e}else xe.uniforms=Q.getUniforms(P),C!==null&&P.isNodeMaterial&&C.build(P,X,xe),P.onBeforeCompile(xe,T),$e=Q.acquireProgram(xe,Me),Ce.set(Me,$e),V.uniforms=xe.uniforms;let Re=V.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Re.clippingPlanes=Y.uniform),$r(P,xe),V.needsLights=es(P),V.lightsStateVersion=Ae,V.needsLights&&(Re.ambientLightColor.value=W.state.ambient,Re.sunLights.value=W.state.sun,Re.sunLightShadows.value=W.state.sunShadow,Re.directionalLights.value=W.state.directional,Re.directionalLightShadows.value=W.state.directionalShadow,Re.spotLights.value=W.state.spot,Re.spotLightShadows.value=W.state.spotShadow,Re.rectAreaLights.value=W.state.rectArea,Re.ltc_1.value=W.state.rectAreaLTC1,Re.ltc_2.value=W.state.rectAreaLTC2,Re.pointLights.value=W.state.point,Re.pointLightShadows.value=W.state.pointShadow,Re.hemisphereLights.value=W.state.hemi,Re.sunShadowMatrix.value=W.state.sunShadowMatrix,Re.sunShadowCascade.value=W.state.sunShadowCascade,Re.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Re.spotLightMatrix.value=W.state.spotLightMatrix,Re.spotLightMap.value=W.state.spotLightMap,Re.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=zn(w.state.lightProbeGridArray),V.currentProgram=$e,V.uniformsList=null,$e}function Yr(P,U,X,V,W){let me=Fe.get(P),Ae=me.currentProgram.id+","+V+","+W,xe=me.programVariants.get(Ae);return xe===void 0?(xe=vn(P,U,X),me.programVariants.set(Ae,xe)):(me.currentProgram=xe,me.uniformsList=null,me.outputColorSpace=V,me.toneMapping=W),xe}function js(P){if(P.uniformsList===null){let U=P.currentProgram.getUniforms();P.uniformsList=Br.seqWithValue(U.seq,P.uniforms)}return P.uniformsList}function $r(P,U){let X=Fe.get(P);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function ho(P,U,X,V,W){U.isScene!==!0&&(U=bn),ze.resetTextureUnits();let me=U.fog,Ae=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,xe=j===null?T.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ze.workingColorSpace,Me=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ce=D.get(V.envMap||Ae,Me),Ue=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,$e=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Re=!!X.morphAttributes.position,je=!!X.morphAttributes.normal,Mt=!!X.morphAttributes.color,ut=Xn;V.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ut=T.toneMapping);let nt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Nt=nt!==void 0?nt.length:0,Te=Fe.get(V),ln=w.state.lights;if(Rt===!0&&(mn===!0||P!==J)){let Et=P===J&&V.id===H;Y.setState(V,P,Et)}let ot=!1,Hn=!1;V.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==ln.state.version||W.isBatchedMesh&&Te.batching===!1||!W.isBatchedMesh&&Te.batching===!0||W.isBatchedMesh&&Te.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Te.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Te.instancing===!1||!W.isInstancedMesh&&Te.instancing===!0||W.isSkinnedMesh&&Te.skinning===!1||!W.isSkinnedMesh&&Te.skinning===!0||W.isInstancedMesh&&Te.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Te.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Te.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Te.instancingMorph===!1&&W.morphTexture!==null||Te.envMap!==Ce||V.fog===!0&&Te.fog!==me||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==Y.numPlanes||Te.numIntersection!==Y.numIntersection)||Te.vertexAlphas!==Ue||Te.vertexTangents!==$e||Te.morphTargets!==Re||Te.morphNormals!==je||Te.morphColors!==Mt||Te.morphTargetsCount!==Nt||Te.numLightProbeGrids!==zn(w.state.lightProbeGridArray)?ot=!0:(Te.outputColorSpace!==xe||Te.toneMapping!==ut)&&(Hn=!0):(ot=!0,Te.__version=V.version);let Ht=Te.currentProgram;(ot===!0||Hn===!0)&&(Ht=Hn===!0?Yr(V,U,W,xe,ut):vn(V,U,W),C&&V.isNodeMaterial&&C.onUpdateProgram(V,Ht,Te));let Js=!1,Zn=!1,_s=!1,ct=Ht.getUniforms(),Qt=Te.uniforms;if(fe.useProgram(Ht.program)&&(Js=!0,Zn=!0,_s=!0),V.id!==H&&(H=V.id,Zn=!0),Js||J!==P){fe.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ct.setValue(B,"projectionMatrix",P.projectionMatrix),ct.setValue(B,"viewMatrix",P.matrixWorldInverse);let Vt=ct.map.cameraPosition;Vt!==void 0&&Vt.setValue(B,gn.setFromMatrixPosition(P.matrixWorld)),pt.logarithmicDepthBuffer&&ct.setValue(B,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ct.setValue(B,"isOrthographic",P.isOrthographicCamera===!0),J!==P&&(J=P,Zn=!0,_s=!0)}if(Te.needsLights&&(ln.state.sunShadowMap.length>0&&ct.setValue(B,"sunShadowMap",ln.state.sunShadowMap,ze),ln.state.directionalShadowMap.length>0&&ct.setValue(B,"directionalShadowMap",ln.state.directionalShadowMap,ze),ln.state.spotShadowMap.length>0&&ct.setValue(B,"spotShadowMap",ln.state.spotShadowMap,ze),ln.state.pointShadowMap.length>0&&ct.setValue(B,"pointShadowMap",ln.state.pointShadowMap,ze)),W.isSkinnedMesh){ct.setOptional(B,W,"bindMatrix"),ct.setOptional(B,W,"bindMatrixInverse");let Et=W.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),ct.setValue(B,"boneTexture",Et.boneTexture,ze))}W.isBatchedMesh&&(ct.setOptional(B,W,"batchingTexture"),ct.setValue(B,"batchingTexture",W._matricesTexture,ze),ct.setOptional(B,W,"batchingIdTexture"),ct.setValue(B,"batchingIdTexture",W._indirectTexture,ze),ct.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&ct.setValue(B,"batchingColorTexture",W._colorsTexture,ze));let Qn=X.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&N.update(W,X,Ht),(Zn||Te.receiveShadow!==W.receiveShadow)&&(Te.receiveShadow=W.receiveShadow,ct.setValue(B,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Qt.envMapIntensity.value=U.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=l1()),Zn){if(ct.setValue(B,"toneMappingExposure",T.toneMappingExposure),Te.needsLights&&uo(Qt,_s),me&&V.fog===!0&&ue.refreshFogUniforms(Qt,me),ue.refreshMaterialUniforms(Qt,V,le,Se,w.state.transmissionRenderTarget[P.id]),Te.needsLights&&Te.numLightProbeGrids>0){let Et=_,Vt=0;for(let ui of w.state.lightProbeGridArray)ui.texture!==null&&(Et.textures[Vt]=ui.texture,Et.min[Vt]=ui.boundingBox.min,Et.max[Vt]=ui.boundingBox.max,Et.resolution[Vt]=ui.resolution,Et.intensity[Vt]=ui.intensity,Vt++);for(let ui in Et)Et[ui].length=Vt;Qt.probesSH.value=Et.textures,Qt.probesMin.value=Et.min,Qt.probesMax.value=Et.max,Qt.probesResolution.value=Et.resolution,Qt.probesIntensity.value=Et.intensity}Br.upload(B,js(Te),Qt,ze)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Br.upload(B,js(Te),Qt,ze),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ct.setValue(B,"center",W.center),ct.setValue(B,"modelViewMatrix",W.modelViewMatrix),ct.setValue(B,"normalMatrix",W.normalMatrix),ct.setValue(B,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Et=V.uniformsGroups;for(let Vt=0,ui=Et.length;Vt<ui;Vt++){let Mf=Et[Vt];pe.update(Mf,Ht),pe.bind(Mf,Ht)}}return Ht}function uo(P,U){P.ambientLightColor.needsUpdate=U,P.sunLights.needsUpdate=U,P.sunLightShadows.needsUpdate=U,P.directionalLights.needsUpdate=U,P.directionalLightShadows.needsUpdate=U,P.pointLights.needsUpdate=U,P.pointLightShadows.needsUpdate=U,P.spotLights.needsUpdate=U,P.spotLightShadows.needsUpdate=U,P.rectAreaLights.needsUpdate=U,P.hemisphereLights.needsUpdate=U}function es(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(P,U,X){let V=Fe.get(P);V.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Fe.get(P.texture).__webglTexture=U,Fe.get(P.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,U){let X=Fe.get(P);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(P,U=0,X=0){j=P,z=U,O=X;let V=null,W=!1,me=!1;if(P){let xe=Fe.get(P);if(xe.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(B.FRAMEBUFFER,xe.__webglFramebuffer),se.copy(P.viewport),ie.copy(P.scissor),_e=P.scissorTest,fe.viewport(se),fe.scissor(ie),fe.setScissorTest(_e),H=-1;return}else if(xe.__webglFramebuffer===void 0)ze.setupRenderTarget(P);else if(xe.__hasExternalTextures)ze.rebindTextures(P,Fe.get(P.texture).__webglTexture,Fe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ue=P.depthTexture;if(xe.__boundDepthTexture!==Ue){if(Ue!==null&&Fe.has(Ue)&&(P.width!==Ue.image.width||P.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(P)}}let Me=P.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(me=!0);let Ce=Fe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ce[U])?V=Ce[U][X]:V=Ce[U],W=!0):P.samples>0&&ze.useMultisampledRTT(P)===!1?V=Fe.get(P).__webglMultisampledFramebuffer:Array.isArray(Ce)?V=Ce[X]:V=Ce,se.copy(P.viewport),ie.copy(P.scissor),_e=P.scissorTest}else se.copy(De).multiplyScalar(le).round(),ie.copy(ht).multiplyScalar(le).round(),_e=yt;if(X!==0&&(V=E),fe.bindFramebuffer(B.FRAMEBUFFER,V)&&fe.drawBuffers(P,V),fe.viewport(se),fe.scissor(ie),fe.setScissorTest(_e),W){let xe=Fe.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,X)}else if(me){let xe=U;for(let Me=0;Me<P.textures.length;Me++){let Ce=Fe.get(P.textures[Me]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Me,Ce.__webglTexture,X,xe)}}else if(P!==null&&X!==0){let xe=Fe.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xe.__webglTexture,X)}H=-1};function Ks(P){let U=Fe.get(P);return(U.__readFormat!==P.format||U.__readType!==P.type)&&(U.__readFormat=P.format,U.__readType=P.type,U.__formatReadable=pt.textureFormatReadable(P.format),U.__typeReadable=pt.textureTypeReadable(P.type)),U}this.readRenderTargetPixels=function(P,U,X,V,W,me,Ae,xe=0){if(!(P&&P.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Fe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ae!==void 0&&(Me=Me[Ae]),Array.isArray(Me)&&(Me=Me[0]),Me){let Ce=fe.getBoundFramebuffer(B.READ_FRAMEBUFFER);fe.bindFramebuffer(B.READ_FRAMEBUFFER,Me);try{let Ue=P.textures[xe],$e=Ue.format,Re=Ue.type;P.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+xe);let je=Ks(Ue);if(je.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=P.width-V&&X>=0&&X<=P.height-W&&B.readPixels(U,X,V,W,re.convert($e),re.convert(Re),me)}finally{fe.bindFramebuffer(B.READ_FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(P,U,X,V,W,me,Ae,xe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Fe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ae!==void 0&&(Me=Me[Ae]),Array.isArray(Me)&&(Me=Me[0]),Me)if(U>=0&&U<=P.width-V&&X>=0&&X<=P.height-W){let Ce=fe.getBoundFramebuffer(B.READ_FRAMEBUFFER);fe.bindFramebuffer(B.READ_FRAMEBUFFER,Me);let Ue=P.textures[xe],$e=Ue.format,Re=Ue.type;P.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+xe);let je=Ks(Ue);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Mt),B.bufferData(B.PIXEL_PACK_BUFFER,me.byteLength,B.STREAM_READ),B.readPixels(U,X,V,W,re.convert($e),re.convert(Re),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(B.READ_FRAMEBUFFER,Ce);let ut=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await jd(B,ut,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Mt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,me),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Mt),B.deleteSync(ut),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,U=null,X=0){let V=Math.pow(2,-X),W=Math.floor(P.image.width*V),me=Math.floor(P.image.height*V),Ae=U!==null?U.x:0,xe=U!==null?U.y:0;ze.setTexture2D(P,0),fe.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,X,0,0,Ae,xe,W,me),fe.unbindTexture()},this.copyTextureToTexture=function(P,U,X=null,V=null,W=0,me=0){let Ae,xe,Me,Ce,Ue,$e,Re,je,Mt,ut=P.isCompressedTexture?P.mipmaps[me]:P.image;if(X!==null)Ae=X.max.x-X.min.x,xe=X.max.y-X.min.y,Me=X.isBox3?X.max.z-X.min.z:1,Ce=X.min.x,Ue=X.min.y,$e=X.isBox3?X.min.z:0;else{let ct=Math.pow(2,-W);Ae=Math.floor(P.width*ct),xe=Math.floor(P.height*ct),P.isDataArrayTexture?Me=ut.depth:P.isData3DTexture?Me=Math.floor(ut.depth*ct):Me=1,Ce=0,Ue=0,$e=0}V!==null?(Re=V.x,je=V.y,Mt=V.z):(Re=0,je=0,Mt=0);let nt=re.convert(U.format),Nt=re.convert(U.type),Te;U.isData3DTexture?(ze.setTexture3D(U,0),Te=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ze.setTexture2DArray(U,0),Te=B.TEXTURE_2D_ARRAY):(ze.setTexture2D(U,0),Te=B.TEXTURE_2D),fe.activeTexture(B.TEXTURE0),fe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),fe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),fe.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let ln=fe.getParameter(B.UNPACK_ROW_LENGTH),ot=fe.getParameter(B.UNPACK_IMAGE_HEIGHT),Hn=fe.getParameter(B.UNPACK_SKIP_PIXELS),Ht=fe.getParameter(B.UNPACK_SKIP_ROWS),Js=fe.getParameter(B.UNPACK_SKIP_IMAGES);fe.pixelStorei(B.UNPACK_ROW_LENGTH,ut.width),fe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ut.height),fe.pixelStorei(B.UNPACK_SKIP_PIXELS,Ce),fe.pixelStorei(B.UNPACK_SKIP_ROWS,Ue),fe.pixelStorei(B.UNPACK_SKIP_IMAGES,$e);let Zn=P.isDataArrayTexture||P.isData3DTexture,_s=U.isDataArrayTexture||U.isData3DTexture;if(P.isDepthTexture){let ct=Fe.get(P),Qt=Fe.get(U),Qn=Fe.get(ct.__renderTarget),Et=Fe.get(Qt.__renderTarget);fe.bindFramebuffer(B.READ_FRAMEBUFFER,Qn.__webglFramebuffer),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Vt=0;Vt<Me;Vt++)Zn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fe.get(P).__webglTexture,W,$e+Vt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fe.get(U).__webglTexture,me,Mt+Vt)),B.blitFramebuffer(Ce,Ue,Ce+Ae,Ue+xe,Re,je,Re+Ae,je+xe,B.DEPTH_BUFFER_BIT,B.NEAREST);fe.bindFramebuffer(B.READ_FRAMEBUFFER,null),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||P.isRenderTargetTexture||Fe.has(P)){let ct=Fe.get(P),Qt=Fe.get(U);fe.bindFramebuffer(B.READ_FRAMEBUFFER,L),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,F);for(let Qn=0;Qn<Me;Qn++)Zn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ct.__webglTexture,W,$e+Qn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ct.__webglTexture,W),_s?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Qt.__webglTexture,me,Mt+Qn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Qt.__webglTexture,me),W!==0?B.blitFramebuffer(Ce,Ue,Ce+Ae,Ue+xe,Re,je,Re+Ae,je+xe,B.COLOR_BUFFER_BIT,B.NEAREST):_s?B.copyTexSubImage3D(Te,me,Re,je,Mt+Qn,Ce,Ue,Ae,xe):B.copyTexSubImage2D(Te,me,Re,je,Ce,Ue,Ae,xe);fe.bindFramebuffer(B.READ_FRAMEBUFFER,null),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else _s?P.isDataTexture||P.isData3DTexture?B.texSubImage3D(Te,me,Re,je,Mt,Ae,xe,Me,nt,Nt,ut.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Te,me,Re,je,Mt,ut.width,ut.height,Me,nt,ut.data):B.texSubImage3D(Te,me,Re,je,Mt,Ae,xe,Me,nt,Nt,ut):P.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,me,Re,je,Ae,xe,nt,Nt,ut.data):P.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,me,Re,je,ut.width,ut.height,nt,ut.data):B.texSubImage2D(B.TEXTURE_2D,me,Re,je,Ae,xe,nt,Nt,ut);fe.pixelStorei(B.UNPACK_ROW_LENGTH,ln),fe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ot),fe.pixelStorei(B.UNPACK_SKIP_PIXELS,Hn),fe.pixelStorei(B.UNPACK_SKIP_ROWS,Ht),fe.pixelStorei(B.UNPACK_SKIP_IMAGES,Js),me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Te),fe.unbindTexture()},this.initRenderTarget=function(P){Fe.get(P).__webglFramebuffer===void 0&&ze.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ze.setTextureCube(P,0):P.isData3DTexture?ze.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ze.setTexture2DArray(P,0):ze.setTexture2D(P,0),fe.unbindTexture()},this.resetState=function(){z=0,O=0,j=null,fe.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var jn={uTemps:{value:0},uSoleil:{value:new k(0,1,0)},uBrumeSol:{value:new ye(0,0,0)},uBrumeHaut:{value:1/60},uVent:{value:.5},uNeige:{value:0},uQ:{value:Array.from({length:8},()=>new k(0,-99,0))}},ml=Ke;ml.fog_pars_vertex=`#ifdef USE_FOG
 varying float vFogDepth; varying vec3 vFogDir;
#endif`;ml.fog_vertex=`#ifdef USE_FOG
 vFogDepth = length( mvPosition.xyz ); vFogDir = transpose( mat3( viewMatrix ) ) * mvPosition.xyz;
#endif`;ml.fog_pars_fragment=`#ifdef USE_FOG
 uniform vec3 fogColor; varying float vFogDepth; varying vec3 vFogDir; uniform float fogDensity; uniform vec3 uSoleil; uniform vec3 uBrumeSol; uniform float uBrumeHaut;
#endif`;ml.fog_fragment=`#ifdef USE_FOG
 vec3 fgv = vFogDir / max( length( vFogDir ), .001 ); float fh = max( .0, cameraPosition.y ) * uBrumeHaut; float fgy = vFogDir.y * uBrumeHaut;
 float fk = abs( fgy ) > .001 ? ( 1. - exp( - fgy ) ) / fgy : 1.; float fop = length( vFogDir ) * fogDensity * exp( - fh ) * clamp( fk, .0, 6. );
 float fogFactor = 1. - exp( - fop ); vec3 fcol = fogColor + uBrumeSol * pow( max( dot( fgv, uSoleil ), 0. ), 6. );
 gl_FragColor.rgb = mix( gl_FragColor.rgb, fcol, fogFactor );
#endif`;var h1=0;function Yt(s,e="",t){let n=e||"m"+h1++*0;return s.onBeforeCompile=(i,r)=>{Object.assign(i.uniforms,jn),t&&t(i,r)},s.customProgramCacheKey=()=>n,s}var Ge=(s,e,t)=>{if(!s.includes(e))throw new Error("Morceau de programme introuvable : "+e);return s.replace(e,t)};var u1=new Float64Array(1),cS=new Int32Array(u1.buffer);function Tu(s,e){if(e===Yh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Or||e===Xa){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Or)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function gl(s){let e=new Map,t=new Map,n=s.clone();return Lp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Lp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Lp(s.children[n],e.children[n],t)}var bl=class extends yi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Lu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new xl(t,et.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new xl(t,et.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Xu(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Xi.extractUrlBase(e);a=Xi.resolveURL(l,this.path)}else a=Xi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Pr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Op){try{a[et.KHR_BINARY_GLTF]=new ju(e)}catch(u){i&&i(u);return}r=JSON.parse(a[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ef(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:a[u]=new Pu;break;case et.KHR_DRACO_MESH_COMPRESSION:a[u]=new Ku(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:a[u]=new Ju;break;case et.KHR_MESH_QUANTIZATION:a[u]=new Yu;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function d1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function It(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Cu=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new ye(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],rn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Fs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new La(h),l.distance=u;break;case"spot":l=new Ds(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ai(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Pu=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return bi}extendParams(e,t,n){let i=[];e.color=new ye(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],rn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,St))}return Promise.all(i)}},Iu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Lu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return It(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ne(r,r)}return Promise.all(i)}},Nu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return It(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Du=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){return It(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Fu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return It(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Uu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){return It(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new ye(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],rn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,St)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Ou=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return It(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Bu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){return It(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ye().setRGB(r[0],r[1],r[2],rn),Promise.all(i)}},ku=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){return It(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},zu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){return It(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ye().setRGB(r[0],r[1],r[2],rn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,St)),Promise.all(i)}},Hu=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){return It(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Gu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return It(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Vu=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Wu=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},qu=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},xl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,f,i.mode,i.filter),p})})}else return null}},Xu=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Kn.TRIANGLES&&l.mode!==Kn.TRIANGLE_STRIP&&l.mode!==Kn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,p=[];for(let g of u){let x=new ke,m=new k,d=new qt,v=new k(1,1,1),y=new os(g.geometry,g.material,f);for(let S=0;S<f;S++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,S),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,S),c.SCALE&&v.fromBufferAttribute(c.SCALE,S),y.setMatrixAt(S,x.compose(m,d,v));let _=null;for(let S in c)if(S==="_COLOR_0"){let w=c[S];y.instanceColor=new nn(w.array,w.itemSize,w.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(_===null){let b=y.geometry;_=new Dt,_.name=b.name;for(let M in b.attributes)_.setAttribute(M,b.attributes[M]);for(let M in b.morphAttributes)_.morphAttributes[M]=b.morphAttributes[M];b.index!==null&&_.setIndex(b.index),_.morphTargetsRelative=b.morphTargetsRelative;for(let M of b.groups)_.addGroup(M.start,M.count,M.materialIndex);b.boundingBox!==null&&(_.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(_.boundingSphere=b.boundingSphere.clone()),_.drawRange.start=b.drawRange.start,_.drawRange.count=b.drawRange.count,_.userData=Object.assign({},b.userData),y.geometry=_}let w=c[S];_.setAttribute(S,new nn(w.array,w.itemSize,w.normalized))}Pt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),p.push(y)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Op="glTF",$a=12,Np={JSON:1313821514,BIN:5130562},ju=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,$a),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Op)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-$a,r=new DataView(e,$a),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Np.JSON){let l=new Uint8Array(e,$a+a,o);this.content=n.decode(l)}else if(c===Np.BIN){let l=$a+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ku=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Zu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Zu[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],p=Gr[f.componentType];l[u]=p.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(p){for(let g in p.attributes){let x=p.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(p)},o,l,rn,f)})})}},Ju=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Yu=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},vl=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,f=u*u,p=f*u,g=e*l,x=g-l,m=-2*p+3*f,d=p-f,v=1-m,y=d-f+u;for(let _=0;_!==o;_++){let S=a[x+_+o],w=a[x+_+c]*h,b=a[g+_+o],M=a[g+_]*h;r[_]=v*S+y*w+m*b+d*M}return r}},p1=new qt,$u=class extends vl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return p1.fromArray(r).normalize().toArray(r),r}},Kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Gr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Dp={9728:wt,9729:st,9984:Fr,9985:yc,9986:ka,9987:cn},Fp={33071:Tn,33648:gr,10497:In},Eu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},m1={CUBICSPLINE:void 0,LINEAR:As,STEP:Es},Au={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function g1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ft({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qn})),s.DefaultMaterial}function ks(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ai(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function b1(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function x1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function v1(s){let e,t=s.extensions&&s.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ru(t.attributes):e=s.indices+":"+Ru(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ru(s.targets[n]);return e}function Ru(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Qu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var y1=new ke,ef=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new d1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Ca(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Na(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Pr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ks(r,o,i),Ai(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Xi.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Eu[i.type],o=Gr[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new it(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Eu[i.type],l=Gr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(p&&p!==u){let d=Math.floor(f/p),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,y=t.cache.get(v);y||(x=new l(o,d*p,i.count*p/h),y=new Ps(x,p/h),t.cache.add(v,y)),m=new as(y,c,f%p/h,g)}else o===null?x=new l(i.count*c):x=new l(o,f,i.count*c),m=new it(x,c,g);if(i.sparse!==void 0){let d=Eu.SCALAR,v=Gr[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,S=new v(a[1],y,i.sparse.count*d),w=new l(a[2],_,i.sparse.count*c);o!==null&&(m=new it(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,M=S.length;b<M;b++){let I=S[b];if(m.setX(I,w[b*c]),c>=2&&m.setY(I,w[b*c+1]),c>=3&&m.setZ(I,w[b*c+2]),c>=4&&m.setW(I,w[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Dp[f.magFilter]||st,h.minFilter=Dp[f.minFilter]||cn,h.wrapS=Fp[f.wrapS]||In,h.wrapT=Fp[f.wrapT]||In,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==wt&&h.minFilter!==st,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(p,g){t.parse(f,p,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let p=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(p),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(f){return new Promise(function(p,g){let x=p;t.isImageBitmapLoader===!0&&(x=function(m){let d=new Ut(m);d.needsUpdate=!0,p(d)}),t.load(Xi.resolveURL(f,r.path),x,void 0,g)})})}let u=h.then(function(f){return l===!0&&o.revokeObjectURL(c),Ai(f,a),f.userData.mimeType=a.mimeType||_1(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Rr,yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ar,yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ft}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[et.KHR_MATERIALS_UNLIT]){let u=i[et.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new ye(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],rn),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,St)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=jt);let h=r.alphaMode||Au.OPAQUE;if(h===Au.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Au.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==bi&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ne(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==bi&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==bi){let u=r.emissiveFactor;o.emissive=new ye().setRGB(u[0],u[1],u[2],rn)}return r.emissiveTexture!==void 0&&a!==bi&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,St)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Ai(u,r),t.associations.set(u,{materials:e}),r.extensions&&ks(i,u,r),u})}createUniqueName(e){let t=_t.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Up(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=v1(l),u=i[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[et.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Up(new Dt,l,t),l.mode===Kn.TRIANGLE_STRIP?f=f.then(p=>Tu(p,Xa)):l.mode===Kn.TRIANGLE_FAN&&(f=f.then(p=>Tu(p,Or))),i[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?g1(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let x=h[p],m=a[p],d,v=l[p];if(m.mode===Kn.TRIANGLES||m.mode===Kn.TRIANGLE_STRIP||m.mode===Kn.TRIANGLE_FAN||m.mode===void 0){let y=r.isSkinnedMesh===!0,_=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");y&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),d=y&&_?new xa(x,v):new lt(x,v),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(m.mode===Kn.LINES)d=new _a(x,v);else if(m.mode===Kn.LINE_STRIP)d=new Ls(x,v);else if(m.mode===Kn.LINE_LOOP)d=new ya(x,v);else if(m.mode===Kn.POINTS)d=new Ma(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&x1(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),Ai(d,r),m.extensions&&ks(i,d,m),t.assignFinalMaterial(d),u.push(d)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&ks(i,u[0],r),u[0];let f=new ft;r.extensions&&ks(i,f,r),t.associations.set(f,{meshes:e});for(let p=0,g=u.length;p<g;p++)f.add(u[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Wt(ol.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ci(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new ke;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new va(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let p=i.channels[u],g=i.samplers[p.sampler],x=p.target,m=x.node,d=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],p=u[1],g=u[2],x=u[3],m=u[4],d=[];for(let y=0,_=f.length;y<_;y++){let S=f[y],w=p[y],b=g[y],M=x[y],I=m[y];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let T=n._createAnimationTracks(S,w,b,M,I);if(T)for(let A=0;A<T.length;A++)d.push(T[A])}let v=new Ra(r,void 0,d);return Ai(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,y1)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);if(h.userData.pivot!==void 0&&u.length>0){let p=h.userData.pivot,g=u[0];h.pivot=new k().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Er:l.length>1?h=new ft:l.length===1?h=l[0]:h=new Pt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ai(h,r),r.extensions&&ks(n,h,r),r.matrix!==void 0){let u=new ke;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new ft;n.name&&(r.name=i.createUniqueName(n.name)),Ai(r,n),n.extensions&&ks(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let f=c[h];f.parent!==null?r.add(gl(f)):r.add(f)}let l=h=>{let u=new Map;for(let[f,p]of i.associations)(f instanceof yn||f instanceof Ut)&&u.set(f,p);return h.traverse(f=>{let p=i.associations.get(f);p!=null&&u.set(f,p)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}fs[r.path]===fs.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(fs[r.path]){case fs.weights:h=Vi;break;case fs.rotation:h=Wi;break;case fs.translation:case fs.scale:h=cs;break;default:n.itemSize===1?h=Vi:h=cs;break}let u=i.interpolation!==void 0?m1[i.interpolation]:As,f=this._getArrayFromAccessor(n);for(let p=0,g=c.length;p<g;p++){let x=new h(c[p]+"."+fs[r.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Qu(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Wi?$u:vl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function M1(s,e,t){let n=e.attributes,i=new Ln;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new k(c[0],c[1],c[2]),new k(l[0],l[1],l[2])),o.normalized){let h=Qu(Gr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new k,c=new k;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let x=Qu(Gr[f.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new tn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Up(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=Zu[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Ze.workingColorSpace!==rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ze.workingColorSpace}" not supported.`),Ai(s,e),M1(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?b1(s,e.targets,t):s})}var Bp=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(d){r=d.instance,r.exports.__wasm_call_ctors()});function o(d){for(var v=new Uint8Array(d.length),y=0;y<d.length;++y){var _=d.charCodeAt(y);v[y]=_>96?_-97:_>64?_-39:_+4}for(var S=0,y=0;y<d.length;++y)v[S++]=v[y]<60?n[v[y]]:(v[y]-60)*64+v[++y];return v.buffer.slice(0,S)}function c(d,v,y,_,S,w,b){var M=d.exports.sbrk,I=_+3&-4,T=M(I*S),A=M(w.length),C=new Uint8Array(d.exports.memory.buffer);C.set(w,A);var E=v(T,_,S,A,w.length);if(E==0&&b&&b(T,I,S),y.set(C.subarray(T,T+_*S)),M(T-M(0)),E!=0)throw new Error("Malformed buffer data: "+E)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function p(d){var v={object:new Worker(d),pending:0,requests:{}};return v.object.onmessage=function(y){var _=y.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function g(d){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),y=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(y),S=u.length;S<d;++S)u[S]=p(_);for(var S=d;S<u.length;++S)u[S].object.postMessage({});u.length=d,URL.revokeObjectURL(_)}function x(d,v,y,_,S){for(var w=u[0],b=1;b<u.length;++b)u[b].pending<w.pending&&(w=u[b]);return new Promise(function(M,I){var T=new Uint8Array(y),A=++f;w.pending+=d,w.requests[A]={resolve:M,reject:I},w.object.postMessage({id:A,count:d,size:v,source:T,mode:_,filter:S},[T.buffer])})}function m(d){var v=d.data;self.ready.then(function(y){if(!v.id)return self.close();try{var _=new Uint8Array(v.count*v.size);c(y,y.exports[v.mode],_,v.count,v.size,v.source,y.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(S){self.postMessage({id:v.id,count:v.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(d){g(d)},decodeVertexBuffer:function(d,v,y,_,S){c(r,r.exports.meshopt_decodeVertexBuffer,d,v,y,_,r.exports[l[S]])},decodeIndexBuffer:function(d,v,y,_){c(r,r.exports.meshopt_decodeIndexBuffer,d,v,y,_)},decodeIndexSequence:function(d,v,y,_){c(r,r.exports.meshopt_decodeIndexSequence,d,v,y,_)},decodeGltfBuffer:function(d,v,y,_,S,w){c(r,r.exports[h[S]],d,v,y,_,r.exports[l[w]])},decodeGltfBufferAsync:function(d,v,y,_,S){return u.length>0?x(d,v,y,h[_],l[S]):a.then(function(){var w=new Uint8Array(d*v);return c(r,r.exports[h[_]],w,d,v,y,r.exports[l[S]]),w})}}})();var Za=window.DONNEES=window.DONNEES||{},_l={};window.QD=(s,e)=>{Za[s]=e};function kp(s){return Za[s]?Promise.resolve():_l[s]?_l[s]:_l[s]=new Promise((e,t)=>{let n=document.createElement("script");n.src=`js/donnees/${s}.js`,n.onload=()=>e(),n.onerror=()=>t(new Error("Fichier manquant : js/donnees/"+s+".js")),document.head.appendChild(n)})}function zp(s){let e=atob(Za[s]),t=e.length,n=new Uint8Array(t);for(let i=0;i<t;i++)n[i]=e.charCodeAt(i);return n}async function tf(s){await kp(s);let e=zp(s);delete Za[s],delete _l[s];let t=URL.createObjectURL(new Blob([e],{type:"image/webp"})),n=new Image;return await new Promise((i,r)=>{n.onload=i,n.onerror=()=>r(new Error("Image illisible : "+s)),n.src=t}),URL.revokeObjectURL(t),n}async function Qa(s){await kp(s);let e=zp(s);delete Za[s];let t=new bl;return t.setMeshoptDecoder(Bp),new Promise((n,i)=>t.parse(e.buffer,"",n,i))}function Hp(s,e={}){let t=new Ut(s);return t.colorSpace=e.lin?Dn:St,t.wrapS=t.wrapT=e.borne?Tn:In,t.anisotropy=e.aniso||4,t.flipY=e.flip??!0,t.generateMipmaps=!0,t.minFilter=cn,t.needsUpdate=!0,t}function nf(s,e){let t=s.length,n=new Uint8Array(e*e*4*t),i=document.createElement("canvas");i.width=i.height=e;let r=i.getContext("2d",{willReadFrequently:!0});s.forEach((o,c)=>{r.drawImage(o,0,0,e,e),n.set(r.getImageData(0,0,e,e).data,c*e*e*4)});let a=new Cs(n,e,e,t);return a.format=dn,a.wrapS=a.wrapT=In,a.minFilter=cn,a.magFilter=st,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}var ds=(s,e)=>[s*Math.PI/180,e*Math.PI/180],Gp={loretta:{sols:["herbe","tasse","sable","terre","roche"],teintes:[[.92,.98,.7],[1.12,.66,.44],[1.18,1.12,1.05],[1.05,.62,.42],[.9,.85,.8]],ech:[3.2,4.2,3.5,3.2,9],rug:[.95,.86,.95,.95,.9],soleil:ds(128,48),sol:[1,.93,.8],force:4.4,zenith:[.095,.235,.56],horizon:[.56,.7,.86],nuages:.46,nuit:0,brume:[.6,.71,.82],densite:.00125,env:1,expo:.98,herbe:["herbe1","herbe3","herbe1"],herbeN:1,herbeT:[.62,.74,.4],poussiere:[.5,.34,.22],feuilles:[[1,1,1],[.92,1.05,.8],[1.05,1,.75]],relief:[.1,.14,.045],sat:1.06,foret:1},glenhelen:{sols:["paille","terre","sable","cailloux","roche"],teintes:[[1.02,.92,.76],[1.55,1.22,.92],[1.05,.95,.8],[1.15,1,.82],[1.05,.9,.74]],ech:[3.6,3.6,3.5,3,12],rug:[.95,.93,.95,.92,.9],soleil:ds(222,40),sol:[1,.9,.74],force:4.9,zenith:[.085,.21,.5],horizon:[.66,.72,.78],nuages:.16,nuit:0,brume:[.72,.7,.66],densite:.0011,env:.95,expo:.92,herbe:["herbe2"],herbeN:.5,herbeT:[.86,.8,.64],poussiere:[.66,.53,.38],feuilles:[[1,1,.9],[1.1,1,.75]],relief:[.24,.19,.115],sat:1.02,foret:0},pontdevaux:{sols:["herbe","terre","sable","terre","roche"],teintes:[[.8,.88,.62],[1.3,1.06,.8],[1,.92,.8],[1.15,.95,.74],[.8,.8,.8]],ech:[3.2,3.6,3.5,3.2,9],rug:[.95,.92,.95,.95,.9],soleil:ds(262,6.5),sol:[1,.5,.22],force:2.7,zenith:[.03,.058,.165],horizon:[.8,.4,.22],nuages:.52,nuit:.72,brume:[.42,.27,.24],densite:.0017,env:1.15,expo:1.22,herbe:["herbe1","herbe3"],herbeN:.9,herbeT:[.6,.7,.42],poussiere:[.46,.34,.25],feuilles:[[.95,1,.85],[1.05,1,.75]],relief:[.075,.1,.04],sat:1.08,foret:.5},touquet:{sols:["sable","sable","sable","boue","sable"],teintes:[[1.02,1,.98],[.8,.77,.74],[.96,.92,.86],[1.5,1.45,1.36],[1,.98,.95]],ech:[4.2,3.6,3.8,3.4,5],rug:[.95,.8,.95,.8,.95],soleil:ds(28,27),sol:[1,.92,.8],force:3.7,zenith:[.15,.27,.47],horizon:[.7,.77,.83],nuages:.66,nuit:0,brume:[.7,.76,.81],densite:.0016,env:1.12,expo:1,herbe:["oyat"],herbeN:0,herbeT:[1,1,.9],poussiere:[.7,.62,.5],feuilles:[[.85,.92,.85]],relief:[.42,.37,.28],sat:.98,foret:0,mer:-1.25,mouille:1.15},latuque:{sols:["sousbois","terre","sable","terre","roche"],teintes:[[.66,.74,.56],[1.95,1.56,1.1],[1.08,.96,.78],[1.5,1.2,.88],[.75,.74,.74]],ech:[3.4,3.6,3.5,3.2,9],rug:[.95,.92,.95,.95,.9],soleil:ds(150,25),sol:[1,.84,.62],force:4.3,zenith:[.075,.185,.47],horizon:[.6,.69,.8],nuages:.38,nuit:0,brume:[.6,.63,.68],densite:.002,env:.95,expo:1.04,herbe:["herbe2","herbe1"],herbeN:.5,herbeT:[.75,.68,.42],poussiere:[.58,.46,.32],feuilles:[[2.1,.62,.28],[2.2,.95,.26],[2.2,1.38,.32],[1.7,.45,.26],[1,1.05,.6]],conif:[[.9,1,.95]],relief:[.17,.13,.055],sat:1.1,foret:1},merzouga:{sols:["sable","sable","sable","sable","sable"],teintes:[[1.42,.8,.42],[1.22,.7,.38],[1.3,.75,.4],[1.3,.74,.4],[1.42,.8,.42]],ech:[5.5,4,4,4,6],rug:[.95,.95,.95,.95,.95],soleil:ds(300,21),sol:[1,.8,.54],force:4.9,zenith:[.08,.185,.44],horizon:[.8,.69,.56],nuages:.1,nuit:0,brume:[.8,.63,.46],densite:.0015,env:.92,expo:.94,herbe:["herbe2"],herbeN:0,herbeT:[1,.95,.8],poussiere:[.82,.52,.29],feuilles:[[1.05,1,.8]],relief:[.62,.31,.12],sat:1.05,foret:0},swingarm:{sols:["tasse","terre","sable","cailloux","roche"],teintes:[[.92,1.26,1.66],[1.62,1.42,1.22],[.9,.92,.95],[1,1.16,1.36],[.92,1.02,1.16]],ech:[5.2,3.8,3.5,3,11],rug:[.95,.92,.95,.93,.92],soleil:ds(238,17),sol:[1,.74,.48],force:4.9,zenith:[.075,.16,.4],horizon:[.86,.66,.5],nuages:.34,nuit:0,brume:[.7,.6,.55],densite:.001,env:1,expo:1,herbe:["herbe2"],herbeN:0,herbeT:[.9,.85,.75],poussiere:[.62,.58,.54],feuilles:[[1,1,.85],[1.05,.95,.7]],relief:[.24,.245,.26],sat:1.05,foret:0},valcourt:{sols:["neige","glace","neige","neige","neige"],teintes:[[1,1,1],[.88,.96,1.02],[.9,.92,.95],[.97,.98,1],[1,1,1]],ech:[4.2,6.5,3.4,3.4,6],rug:[.82,.2,.74,.8,.85],soleil:ds(205,15),sol:[1,.86,.7],force:3.5,zenith:[.13,.25,.5],horizon:[.7,.77,.87],nuages:.56,nuit:.1,brume:[.74,.8,.88],densite:.0021,env:.95,expo:.86,herbe:["herbe2"],herbeN:0,herbeT:[1,1,1],poussiere:[.92,.95,1],feuilles:[[1,1,1]],conif:[[.62,.74,.7],[.55,.68,.66]],relief:[.78,.82,.88],sat:.98,foret:.8,neige:1,flocons:1}};function Vp(){let e=new Uint8Array(262144),t=12345,n=()=>(t=t*1103515245+12345&2147483647)/2147483647;for(let r=0;r<e.length;r++)e[r]=n()*255;let i=new Nn(e,256,256);return i.wrapS=i.wrapT=In,i.magFilter=i.minFilter=st,i.needsUpdate=!0,i}var S1=`precision highp float; varying vec3 vD; uniform vec3 uZen, uHor, uSol, uSolC, uSolB; uniform float uNua, uNuit, uTemps, uSolide; uniform sampler2D tB;
float b(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return texture2D(tB, (i + f + .5) / 256.).r; }
float fbm(vec2 p){ float a = .5, t = 0.; mat2 m = mat2(.8,.6,-.6,.8); for(int i=0;i<6;i++){ t += a*b(p); p = m*p*2.03 + 17.; a *= .5; } return t; }
void main(){ vec3 d = normalize(vD); float h = max(d.y, 0.), mu = dot(d, uSol);
 float g = pow(1. - exp(-h * 4.2), .85); vec3 c = mix(uHor, uZen, g);
 float bas = exp(-h * 9.); c += uSolC * (.10 * pow(max(mu,0.), 5.) + .30 * pow(max(mu,0.), 40.) + .9 * pow(max(mu,0.), 600.)) * (.5 + .5 * bas); c = mix(c, c * (vec3(1.) + uSolC * .25 * bas), max(mu,0.));
 if (d.y > .0 && uNua > .01) { vec2 p = d.xz / (d.y + .10) * 1.05; float t = uTemps * .004; float n = fbm(p * 1.3 + t), n2 = fbm(p * 1.3 + t + uSol.xz * .28); float s = 1. - uNua; float k = smoothstep(s * .72 + .10, s * .72 + .42, n); float lu = clamp(.55 + (n - n2) * 2.6, 0., 1.); vec3 om = mix(uZen, uHor, .62) * .82; vec3 lum = mix(uHor * 1.02, uSolC * .92 + uHor * .35, .62); vec3 cn = mix(om, lum, lu) ; cn += uSolC * .55 * pow(max(mu,0.), 10.) * (1. - k * .6); float fi = smoothstep(.02, .20, d.y); 
  float ci = smoothstep(.45, .85, fbm(p * vec2(.35, 1.6) + 40.)) * .30 * uNua; c = mix(c, lum * .95, ci * fi); c = mix(c, cn, k * fi * .94); }
 if (uNuit > .2) { vec2 q = d.xz / (d.y + .35) * 90.; vec2 i = floor(q); vec4 r = texture2D(tB, (i + .5) / 256.); float e = step(.986, r.r) * smoothstep(.45, .0, length(fract(q) - .5)) * smoothstep(.12, .5, d.y); c += vec3(.8,.9,1.) * e * r.g * 1.2 * uNuit; }
 float di = smoothstep(.99985, .99993, mu); c += uSolC * di * 22. * uSolide;
 if (d.y < 0.) c = mix(uHor, uSolB, smoothstep(0., -.14, d.y));
 gl_FragColor = vec4(c, 1.); }`,yl=class{constructor(e){this.mat=new Ot({uniforms:{uZen:{value:new k},uHor:{value:new k},uSol:{value:new k},uSolC:{value:new k},uSolB:{value:new k},uNua:{value:.4},uNuit:{value:0},uTemps:{value:0},uSolide:{value:1},tB:{value:e}},vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }",fragmentShader:S1,side:on,depthWrite:!1,fog:!1}),this.maille=new lt(new Ea(10,48,32),this.mat),this.maille.frustumCulled=!1,this.maille.renderOrder=-10}regler(e,t){let n=this.mat.uniforms,[i,r]=e.soleil,a=new k(Math.sin(i)*Math.cos(r),Math.sin(r),Math.cos(i)*Math.cos(r));n.uSol.value.copy(a),n.uZen.value.set(...e.zenith),n.uHor.value.set(...e.horizon),n.uSolC.value.set(...e.sol),n.uNua.value=e.nuages,n.uNuit.value=e.nuit;let o=.3*e.force*Math.max(.15,a.y);n.uSolB.value.set(...e.relief.map((f,p)=>f*(o*e.sol[p]+.55*e.zenith[p]+.35*e.horizon[p])));let c=new ai;n.uSolide.value=0;let l=new lt(this.maille.geometry,this.mat);l.frustumCulled=!1,c.add(l);let h=new kr(t),u=h.fromScene(c,0,.1,100);return h.dispose(),n.uSolide.value=1,this.env&&this.env.dispose(),this.env=u,{soleil:a,env:u.texture}}};var ce=(s,e,t)=>s<e?e:s>t?t:s,rt=(s,e,t)=>s+(e-s)*t,ve=(s,e,t)=>{let n=ce((t-s)/(e-s),0,1);return n*n*(3-2*n)};function Jn(s){let e=s*2654435761>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,e/4294967296)}function w1(s,e,t){let n=Math.imul(s,374761393)+Math.imul(e,668265263)+Math.imul(t,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function xt(s,e,t=0){let n=Math.floor(s),i=Math.floor(e),r=s-n,a=e-i,o=r*r*r*(r*(r*6-15)+10),c=a*a*a*(a*(a*6-15)+10),l=(h,u)=>{let f=w1(n+h,i+u,t)*6.283185307;return Math.cos(f)*(r-h)+Math.sin(f)*(a-u)};return 1.5*rt(rt(l(0,0),l(1,0),o),rt(l(0,1),l(1,1),o),c)}function vt(s,e,t,n=0,i=.5){let r=1,a=0,o=0;for(let c=0;c<t;c++)a+=r*xt(s,e,n+c*13),o+=r,r*=i,s*=2.03,e*=2.03;return a/o}function zs(s,e,t,n=0){let i=1,r=0,a=0,o=1;for(let c=0;c<t;c++){let l=1-Math.abs(xt(s,e,n+c*13))*1.6;l=Math.max(0,l),l*=l*o,o=Math.min(1,l*1.6),r+=i*l,a+=i,i*=.5,s*=2.07,e*=2.07}return r/a}function Sn(s,e,t,n,i){let[r,a,o,c]=s,l=2*(a*n-o*t),h=2*(o*e-r*n),u=2*(r*t-a*e);return i[0]=e+c*l+a*u-o*h,i[1]=t+c*h+o*l-r*u,i[2]=n+c*u+r*h-a*l,i}function Hs(s,e,t,n,i){return Sn([-s[0],-s[1],-s[2],s[3]],e,t,n,i)}function sf(s){let e=1/Math.hypot(s[0],s[1],s[2],s[3]);return s[0]*=e,s[1]*=e,s[2]*=e,s[3]*=e,s}function Wp(s,e,t,n,i,r){let a=i*t-r*e,o=r*s-n*t,c=n*e-i*s,l=1/(Math.hypot(a,o,c)||1);a*=l,o*=l,c*=l,n=e*c-t*o,i=t*a-s*c,r=s*o-e*a;let h=a+i+t,u;if(h>0){let f=Math.sqrt(h+1)*2;u=[(r-e)/f,(s-c)/f,(o-n)/f,.25*f]}else if(a>i&&a>t){let f=Math.sqrt(1+a-i-t)*2;u=[.25*f,(n+o)/f,(s+c)/f,(r-e)/f]}else if(i>t){let f=Math.sqrt(1+i-a-t)*2;u=[(n+o)/f,.25*f,(e+r)/f,(s-c)/f]}else{let f=Math.sqrt(1+t-a-i)*2;u=[(s+c)/f,(e+r)/f,.25*f,(o-n)/f]}return sf(u)}var Fn=64;function T1(){let s=Fn+1,e=[],t=n=>s*s+n;for(let n of[1,2,4,8]){let i=[];for(let r=0;r<Fn;r+=n)for(let a=0;a<Fn;a+=n){let o=r*s+a,c=o+n,l=o+n*s,h=l+n;(a+r)/n&1?i.push(o,l,c,c,l,h):i.push(o,l,h,o,h,c)}for(let r=0;r<Fn;r+=n){let a=r,o=r+n,c=t(r),l=t(r+n);i.push(a,o,c,o,l,c),a=Fn*s+r,o=a+n,c=t(s+r),l=t(s+r+n),i.push(a,c,o,o,c,l),a=r*s,o=(r+n)*s,c=t(2*s+r),l=t(2*s+r+n),i.push(a,c,o,o,c,l),a=r*s+Fn,o=(r+n)*s+Fn,c=t(3*s+r),l=t(3*s+r+n),i.push(a,o,c,o,l,c)}e.push(new it(new Uint16Array(i),1))}return e}function qp(s,e,t){let{G:n,H:i,maille:r}=s,a=n*n,o=new Uint16Array(a*4),c=Da.toHalfFloat,l=new Float32Array(a),h=M=>{let I=new Float32Array(a),T=2*M+1;for(let A=0;A<n;A++){let C=0,E=A*n;for(let L=-M;L<=M;L++)C+=i[E+ce(L,0,n-1)];for(let L=0;L<n;L++)l[E+L]=C/T,C+=i[E+Math.min(n-1,L+M+1)]-i[E+Math.max(0,L-M)]}for(let A=0;A<n;A++){let C=0;for(let E=-M;E<=M;E++)C+=l[ce(E,0,n-1)*n+A];for(let E=0;E<n;E++)I[E*n+A]=C/T,C+=l[Math.min(n-1,E+M+1)*n+A]-l[Math.max(0,E-M)*n+A]}return I},u=h(3),f=h(12),p=(n-1)/2+1,g=new Float32Array(p*p),x=Math.hypot(t.x,t.z)||1,m=t.x/x,d=t.z/x,v=t.y/x;for(let M=0;M<p;M++)for(let I=0;I<p;I++){let T=I*2,A=M*2,C=i[A*n+T]+.12,E=1;for(let L=1,F=.8;L<34;L++,F+=.7+F*.12){let z=T+m*F/r,O=A+d*F/r;if(z<0||O<0||z>=n-1||O>=n-1)break;let j=(C+F*v-i[(O|0)*n+(z|0)])/F;if(E=Math.min(E,.5+j*9),E<=0){E=0;break}}g[M*p+I]=Math.max(0,E)}let y=new Float32Array(p*p).fill(1),_={epinette1:[1.7,11],epinette2:[1.4,8],sapin3:[2,14],chene:[3.2,9.5],erable:[2.8,9],bouleau:[1.7,10.5],olivier:[1.9,4.6],nu:[1.2,8.5],peuplier:[1.2,17],pin:[2.3,13],palmier1:[2,7.5],palmier2:[1.8,5.5],buisson:[.8,.9],buisson2:[1,1.2],chaparral:[.7,.9],grange:[7,7],maison1:[5.5,5],maison2:[6,8],immeuble1:[12,18],immeuble2:[10,24],kasbah:[12,7],chalet:[4.5,4.5],camion:[3,3.6],caravane:[2.5,3],eglise:[7,12],phare_mer:[2.2,28],tribune:[5,4.5],khaima:[3.4,2],roche1:[.9,.7],roche2:[.9,1],roche3:[1.2,.6],botte:[.55,.45],botte_ronde:[.8,1.2],tente_r:[2.2,2.6],tente_b:[2.2,2.6],tente_bl:[2.2,2.6]};for(let M in _)for(let I of e.L[M]||[]){let T=_[M][0]*I.e,A=_[M][1]*I.e,C=Math.min(60,A*.62/Math.max(v,.12)),E=I.x-m*C*.5,L=I.z-d*C*.5,F=C*.5+T,z=T*1,O=Math.max(F,z),j=Math.max(0,Math.floor(E-O+s.demi)),H=Math.min(p-1,Math.ceil(E+O+s.demi)),J=Math.max(0,Math.floor(L-O+s.demi)),se=Math.min(p-1,Math.ceil(L+O+s.demi));for(let ie=J;ie<=se;ie++)for(let _e=j;_e<=H;_e++){let K=_e-s.demi-E,ae=ie-s.demi-L,oe=(K*m+ae*d)/F,Se=(-K*d+ae*m)/z,le=oe*oe+Se*Se;if(le<1){let Le=1-.62*(1-le)**.6;y[ie*p+_e]=Math.min(y[ie*p+_e],Le)}}}for(let M=0,I=0;M<n;M++)for(let T=0;T<n;T++,I++){let A=i[T?I-1:I],C=i[T<n-1?I+1:I],E=i[M?I-n:I],L=i[M<n-1?I+n:I],F=(A-C)/(2*r),z=(E-L)/(2*r),O=1/Math.hypot(F,z,1);F*=O,z*=O;let j=ce(1-Math.max(0,u[I]-i[I])*1.1-Math.max(0,f[I]-i[I])*.22,.35,1);o[4*I]=c(F),o[4*I+1]=c(z),o[4*I+2]=c(j),o[4*I+3]=0}let S=new Nn(o,n,n,dn,fn);S.magFilter=st,S.minFilter=st,S.needsUpdate=!0;let w=new Uint8Array(p*p*4);for(let M=0;M<p*p;M++)w[4*M]=g[M]*255,w[4*M+1]=y[M]*255,w[4*M+3]=255;let b=new Nn(w,p,p);return b.magFilter=b.minFilter=st,b.needsUpdate=!0,{nrm:S,omb:b}}var Ml=class{constructor(e,t,n,i,r,a){this.C=e,this.groupe=new ft;let{G:o,H:c,S:l}=e,h=new Nn(l,o,o);h.magFilter=st,h.minFilter=cn,h.generateMipmaps=!0,h.anisotropy=4,h.needsUpdate=!0,this.tex=[h,i.nrm,i.omb,n.C,n.N];let u=d=>new k(...d),f=this.u={tS:{value:h},tNrm:{value:i.nrm},tOmb:{value:i.omb},tC:{value:n.C},tN:{value:n.N},tB:{value:r},uTei:{value:t.teintes.map(u)},uEch:{value:t.ech},uRug:{value:t.rug},uDemi:{value:e.demi},uPas:{value:e.maille*o},uMer:{value:t.mer??-999},uMou:{value:t.mouille||1},uGl:{value:e.def.surface==="glace"?1:0},uPrOmbre:{value:60}},p=this.mat=Yt(new Ft({roughness:1,metalness:0}),"sol",d=>{Object.assign(d.uniforms,f),d.vertexShader=Ge(Ge(d.vertexShader,"#include <common>",`#include <common>
varying vec3 vPM;`),"#include <begin_vertex>",`#include <begin_vertex>
vPM = position;`);let v=d.fragmentShader;v=Ge(v,"#include <common>",`#include <common>
 varying vec3 vPM; uniform sampler2D tS, tNrm, tOmb, tB; uniform highp sampler2DArray tC, tN; uniform vec3 uTei[5]; uniform float uEch[5], uRug[5]; uniform float uDemi, uPas, uMer, uMou, uGl, uPrOmbre, uTemps; vec3 gN; float gAO, gOmb, gRug;
 void couche(int i, vec2 p, vec2 dx, vec2 dy, float mel_, out vec3 c, out vec2 n, out float h){ float e = 1. / uEch[i]; vec2 a = p * e, b = vec2(p.y, -p.x) * e * .73 + .37; vec2 ax = dx * e, ay = dy * e; vec3 c1 = textureGrad(tC, vec3(a, float(i)), ax, ay).rgb, c2 = textureGrad(tC, vec3(b, float(i)), vec2(ax.y, -ax.x) * .73, vec2(ay.y, -ay.x) * .73).rgb; vec3 n1 = textureGrad(tN, vec3(a, float(i)), ax, ay).rgb, n2 = textureGrad(tN, vec3(b, float(i)), vec2(ax.y, -ax.x) * .73, vec2(ay.y, -ay.x) * .73).rgb;
  float k = smoothstep(.35, .65, mel_ + (n2.b - n1.b) * .35); c = mix(c1, c2, k); c = c * c * (c * .305 + .69) * 1.0; c *= uTei[i]; vec2 m1 = n1.rg * 2. - 1., m2 = n2.rg * 2. - 1.; n = mix(m1, vec2(-m2.y, m2.x), k); h = mix(n1.b, n2.b, k); }`),v=Ge(v,"#include <map_fragment>",`
 vec2 uvS = (vPM.xz + uDemi + .25) / uPas; vec4 sp = texture2D(tS, uvS); vec4 nr = texture2D(tNrm, uvS); vec2 om = texture2D(tOmb, uvS).rg; vec3 bn = normalize(vec3(nr.x, sqrt(max(.01, 1. - nr.x*nr.x - nr.y*nr.y)), nr.y)); vec2 dx = dFdx(vPM.xz), dy = dFdy(vPM.xz); float dist = length(vPM - cameraPosition);
 float bruitB = texture2D(tB, vPM.xz * .0021).r * .6 + texture2D(tB, vPM.zx * .0067 + .3).g * .4; float ma = texture2D(tB, vPM.xz * .00063 + .7).b;
 float raide = smoothstep(.80, .62, bn.y + (bruitB - .5) * .10) * (1. - sp.r);
 float w[5]; w[1] = sp.r * (1. - sp.b); w[2] = sp.b; w[3] = sp.a * .85; w[4] = raide * 1.4; w[0] = clamp(1. - sp.r - sp.b, 0., 1.) * (1. - raide) ;
 vec3 cc[5]; vec2 nn[5]; float hh[5]; float mx = 0.; for (int i = 0; i < 5; i++) { cc[i] = vec3(0.); nn[i] = vec2(0.); hh[i] = 0.; if (w[i] > .012) { if (i == 4 && raide > .01) { vec2 q = abs(bn.x) > abs(bn.z) ? vPM.zy : vPM.xy; couche(4, q * .8, dFdx(q) * .8, dFdy(q) * .8, bruitB, cc[i], nn[i], hh[i]); } else couche(i, vPM.xz, dx, dy, bruitB, cc[i], nn[i], hh[i]); float z = w[i] * (.45 + hh[i]); w[i] = z; mx = max(mx, z); } else w[i] = 0.; }
 float tw = 0.; vec3 al = vec3(0.); vec2 dn = vec2(0.); gRug = 0.; for (int i = 0; i < 5; i++) { float z = max(0., w[i] - mx + .16); if (w[i] <= 0.) z = 0.; tw += z; al += cc[i] * z; dn += nn[i] * z; gRug += uRug[i] * z; } tw = max(tw, 1e-4); al /= tw; dn /= tw; gRug /= tw;
 float us = sp.g * sp.r; al *= mix(1., .78, us * (1. - uGl)); gRug = mix(gRug, gRug * .88, us); if (uGl > .5) { al = mix(al, al * 1.12 + .05, us * .6); gRug = mix(gRug, .42, us * sp.r * (1. - sp.b) * .7); }
 al *= .80 + .42 * bruitB; al *= .88 + .24 * ma;
 float mo = smoothstep(uMer + uMou + bruitB * .8, uMer + .15, vPM.y); al *= mix(1., .50, mo); gRug = mix(gRug, .16, mo * .85); dn *= 1. - mo * .75;
 float df = 1. / (1. + dist * .018); gN = normalize(vec3(bn.x + dn.x * df * 1.1, bn.y, bn.z + dn.y * df * 1.1));
 gAO = nr.z; float pres = smoothstep(uPrOmbre * .72, uPrOmbre, dist); gOmb = om.r * mix(1., om.g, pres); diffuseColor.rgb = al;`),v=Ge(v,"#include <roughnessmap_fragment>","float roughnessFactor = clamp(gRug + (1. - 1. / (1. + dist * .01)) * .12, .05, 1.);"),v=Ge(v,"#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(gN, 0.)).xyz);"),v=Ge(v,"#include <aomap_fragment>","reflectedLight.indirectDiffuse *= gAO; reflectedLight.indirectSpecular *= gAO * (1. - .5 * smoothstep(.3, .9, gRug)); reflectedLight.directDiffuse *= gOmb; reflectedLight.directSpecular *= gOmb;"),d.fragmentShader=v}),g=T1(),x=Fn+1;this.mor=[];let m=(o-1)/Fn;for(let d=0;d<m;d++)for(let v=0;v<m;v++){let y=new Float32Array((x*x+4*x)*3),_=0,S=1e9,w=-1e9,b=(E,L,F)=>{let z=v*Fn+E,O=d*Fn+L,j=c[O*o+z];y[_++]=z*e.maille-e.demi,y[_++]=j-F,y[_++]=O*e.maille-e.demi,F||(S=Math.min(S,j),w=Math.max(w,j))};for(let E=0;E<x;E++)for(let L=0;L<x;L++)b(L,E,0);for(let E=0;E<x;E++)b(E,0,1.6);for(let E=0;E<x;E++)b(E,Fn,1.6);for(let E=0;E<x;E++)b(0,E,1.6);for(let E=0;E<x;E++)b(Fn,E,1.6);let M=new it(y,3),I=new k((v+.5)*32-e.demi,(S+w)/2,(d+.5)*32-e.demi),T=new tn(I,Math.hypot(22.7,(w-S)/2+1.7)),A=g.map(E=>{let L=new Dt;return L.setAttribute("position",M),L.setIndex(E),L.boundingSphere=T,L}),C=new lt(A[2],p);C.receiveShadow=!0,C.matrixAutoUpdate=!1,this.groupe.add(C),this.mor.push({me:C,g:A,c:I})}this.lointain(e,t,r),this.q=a}vue(e){let t=e.position,n=this.q.sol;for(let i of this.mor){let r=Math.max(0,i.c.distanceTo(t)-20);i.me.geometry=i.g[r<26*n?0:r<70*n?1:r<150*n?2:3]}}lointain(e,t,n){let a=new Float32Array(29040),o=new Float32Array(9680*3),c=[],l=e.def.relief,h=t.relief,u=t.sols[4]==="roche"?[.3,.27,.24]:h;for(let x=0;x<44;x++)for(let m=0;m<220;m++){let d=m/220*2*Math.PI,v=Math.cos(d),y=Math.sin(d),_=(e.demi-1.5)/Math.max(Math.abs(v),Math.abs(y)),S=x/43,w=_*(1-S)**2+(_+1500*S*S)*(1-(1-S)**2),b=v*w,M=y*w,I=l(b,M);w>700&&(I*=1-.55*ve(700,1700,w)*(e.def.id==="touquet"?0:1)),e.def.id==="touquet"&&M<-150&&(I=-6),I-=x===0?.8:.15;let T=3*(x*220+m);a[T]=b,a[T+1]=I,a[T+2]=M;let A=Math.hypot(l(b+6,M)-l(b-6,M),l(b,M+6)-l(b,M-6))/12,C=ve(.45,.85,A+.2*xt(b*.02,M*.02,3)),E=.72+.5*(.5+.5*vt(b*.02,M*.02,3,5)),L=t.foret?.62:1;for(let F=0;F<3;F++)o[T+F]=rt(h[F]*E*rt(1,L,ve(20,90,w-_)),u[F]*E,C)}for(let x=0;x<43;x++)for(let m=0;m<220;m++){let d=x*220+m,v=x*220+(m+1)%220,y=d+220,_=v+220;c.push(d,v,y,v,_,y)}let f=new Dt;f.setAttribute("position",new it(a,3)),f.setAttribute("color",new it(o,3)),f.setIndex(c),f.computeVertexNormals();let p=Yt(new Ft({vertexColors:!0,roughness:.95}),"loin",x=>{x.uniforms.tB={value:n},x.vertexShader=Ge(Ge(x.vertexShader,"#include <common>",`#include <common>
varying vec3 vPM; varying vec3 vNM;`),"#include <begin_vertex>",`#include <begin_vertex>
vPM = position; vNM = normal;`),x.fragmentShader=Ge(Ge(Ge(x.fragmentShader,"#include <common>",`#include <common>
varying vec3 vPM; varying vec3 vNM; uniform sampler2D tB; float bb(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return texture2D(tB, (i + f + .5) / 256.).r; } float bf(vec2 p){ return bb(p) * .5 + bb(p * 2.1 + 9.) * .28 + bb(p * 4.3 + 3.) * .15 + bb(p * 9.1) * .07; }`),"#include <color_fragment>",`#include <color_fragment>
float pe = 1. - normalize(vNM).y; float bz = bf(vPM.xz * .045); float bs = bf(vec2((vPM.x + vPM.z) * .03, vPM.y * .11)); diffuseColor.rgb *= mix(.72 + .56 * bz, .62 + .76 * bs, smoothstep(.12, .4, pe));`),"#include <normal_fragment_maps>","{ float e = 2.2; vec2 q = vPM.xz * .055; float h0 = bf(q), hx = bf(q + vec2(e * .055, 0.)), hz = bf(q + vec2(0., e * .055)); vec3 nn = normalize(normalize(vNM) + vec3(h0 - hx, 0., h0 - hz) * (2.4 + 3. * smoothstep(.1,.4,1. - normalize(vNM).y))); normal = normalize((viewMatrix * vec4(nn, 0.)).xyz); }")}),g=new lt(f,p);g.frustumCulled=!1,g.matrixAutoUpdate=!1,this.groupe.add(g),this.loin=g,t.mer!==void 0&&this.mer(e,t)}mer(e,t){let n=new oi(4200,2e3,1,1);n.rotateX(-Math.PI/2),n.translate(0,0,-1060);let i={tN2:{value:this.u.tN.value},tHa:{value:null},uMerY:{value:t.mer},uDemi2:{value:e.demi}},r=e.G,a=(r-1)/4+1,o=new Uint8Array(a*a*4);for(let u=0;u<a;u++)for(let f=0;f<a;f++)o[4*(u*a+f)]=ce((t.mer-e.H[u*4*r+f*4])*100+60,0,255);let c=new Nn(o,a,a);c.magFilter=c.minFilter=st,c.needsUpdate=!0,i.tHa.value=c,this.tex.push(c);let l=Yt(new Ft({color:new ye(.03,.085,.1),roughness:.1,metalness:0,transparent:!0}),"mer",u=>{Object.assign(u.uniforms,i),u.vertexShader=Ge(Ge(u.vertexShader,"#include <common>",`#include <common>
varying vec3 vPM;`),"#include <begin_vertex>",`#include <begin_vertex>
vPM = position;`);let f=u.fragmentShader;f=Ge(f,"#include <common>",`#include <common>
varying vec3 vPM; uniform highp sampler2DArray tN2; uniform sampler2D tHa; uniform float uTemps, uDemi2; vec3 gN; float gE;`),f=Ge(f,"#include <map_fragment>",`vec2 p = vPM.xz; float t = uTemps; vec2 n1 = texture(tN2, vec3(p * .045 + vec2(t * .010, t * .022), 0.)).rg - .5, n2 = texture(tN2, vec3(p.yx * .11 + vec2(-t * .03, t * .018), 0.)).rg - .5, n3 = texture(tN2, vec3(p * .012 + vec2(t * .004, t * .006), 0.)).rg - .5; float di = length(vPM - cameraPosition); vec2 nn = (n1 * .8 + n2 * .7 + n3 * 1.1) * (1. / (1. + di * .004)) * .55; gN = normalize(vec3(nn.x, 1., nn.y));
 float pr = 3.; vec2 q = (p + uDemi2) / (2. * uDemi2); if (q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1.) pr = (texture2D(tHa, q).r * 255. - 60.) / 100.; float v = sin(pr * 7. - t * 1.1 + n1.x * 9.) * .5 + .5; gE = smoothstep(.62, .95, v) * smoothstep(1.5, .1, pr) * (.45 + n2.x * 2.2) + smoothstep(.12, .0, pr) * .75; gE = clamp(gE + smoothstep(.40, .52, n3.x + n1.y * .6) * .35, 0., 1.); diffuseColor.rgb = mix(mix(vec3(.13,.19,.18), diffuseColor.rgb, smoothstep(0., 1.6, pr)), vec3(.86,.9,.92), gE); diffuseColor.a = clamp(smoothstep(-.10, .5, pr) * .95 + gE, 0., 1.);`),f=Ge(f,"#include <roughnessmap_fragment>","float roughnessFactor = mix(roughness, .8, gE);"),f=Ge(f,"#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(gN, 0.)).xyz);"),u.fragmentShader=f}),h=new lt(n,l);h.position.y=t.mer,h.receiveShadow=!1,this.groupe.add(h),this.eau=h}liberer(){for(let e of this.mor)e.g.forEach(t=>t.dispose());this.mat.dispose(),this.loin.geometry.dispose(),this.loin.material.dispose(),this.eau&&(this.eau.geometry.dispose(),this.eau.material.dispose()),this.tex.forEach(e=>e.dispose())}};var Sl=new ke,wl=new qt,Xp=new k,rf=new k,jp=new k(0,1,0),Kp=["epinette1","epinette2","sapin3","chene","erable","bouleau","olivier","nu","peuplier","pin","palmier1","palmier2","buisson","buisson2","chaparral","oyat","herbe1","herbe2","herbe3"],E1=new Set(["epinette1","epinette2","sapin3","pin"]),A1=new Set(["nu","palmier1","palmier2","chaparral","oyat","herbe2"]),Jp={jalon:95,piquet:95,barriere:120,botte:130,pneus:110,spect1:150,spect2:150,spect3:150,spect4:150,spect5:170,drapeau:170,voile:190,pub:180,roche1:170,roche2:170,roche3:170,oyat:75,herbe2:60,chaparral:130,buisson:120,buisson2:120,cabine:260,bidon:200,dromadaire:220};function R1(s,e){return Yt(new Ft({map:s,alphaTest:.4,side:jt,vertexColors:!0,roughness:.85,metalness:0,alphaToCoverage:!0}),"feuille"+(e?"n":""),t=>{t.vertexShader=Ge(Ge(Ge(t.vertexShader,"#include <common>",`#include <common>
uniform float uTemps, uVent; varying vec3 vK, vTe; varying float vNy;`),"#include <color_vertex>",`vK = color.rgb; vTe = vec3(1.);
#ifdef USE_INSTANCING_COLOR
vTe = instanceColor.rgb;
#endif`),"#include <begin_vertex>","vec3 transformed = position; { float ph = instanceMatrix[3].x * .13 + instanceMatrix[3].z * .17; float w = color.b * uVent; float gl = sin(uTemps * 1.3 + ph) * .5 + sin(uTemps * 2.9 + ph * 2.3 + position.y * .6) * .28; transformed.x += w * gl * .30; transformed.z += w * (gl * .16 + sin(uTemps * 4.1 + position.x * 2. + ph) * .05); transformed.y += w * sin(uTemps * 5.3 + position.z * 3. + ph) * .03; } vNy = normalize(mat3(instanceMatrix) * normal).y;");let n=t.fragmentShader;n=Ge(n,"#include <common>",`#include <common>
varying vec3 vK, vTe; varying float vNy;`),n=Ge(n,"#include <color_fragment>",`diffuseColor.rgb *= mix(vec3(1.), vTe, vK.g) * (.30 + .70 * vK.r); ${e?"float ng = smoothstep(.55, 1.10, vNy * .85 + (diffuseColor.g - .06) * 2.4) * mix(.30, .80, vK.g); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .90, .96), ng);":""}`),n=Ge(n,"#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;"),n=Ge(n,"#include <lights_fragment_end>",`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
 { float tr = pow(max(0., dot(-normalize(vViewPosition), directionalLights[0].direction) * -1. * -1.), 3.); reflectedLight.directDiffuse += diffuseColor.rgb * directionalLights[0].color * vK.g * vK.r * (.10 + .22 * tr) * .32; }
#endif`),t.fragmentShader=n})}var Tl=class{constructor(e,t,n,i,r,a,o,c){this.C=t,this.q=o,this.groupe=new ft,this.fam=[],this.mats=[],this.r=e;let l=!!i.neige;this.feu=R1(a,l),this.mats.push(this.feu);let h=this.glb=r,u=Jn(5),f=Kp.filter(_=>n.L[_]);this.imposteurs(f,r,a,l);let p=(_,S)=>{let w=E1.has(_)?i.conif||i.feuilles:A1.has(_)?[[1,1,1]]:i.feuilles,b=S.n??u(),M=w[Math.floor(b*7919)%w.length],I=.82+.36*(b*131%1);return[M[0]*I,M[1]*I,M[2]*I]};for(let _ of f){let S=n.L[_],w=r.arbres[_],b=/oyat|herbe|chaparral|buisson/.test(_);this.fam.push(this.famille(_,S,[[w,this.feu]],{teinte:M=>p(_,M),pres:b?Jp[_]*o.herbe:46*o.arbres,loin:b&&_!=="chaparral"&&!/buisson/.test(_)?0:900,imp:f.indexOf(_),ombre:!/oyat|herbe/.test(_),vege:1}))}if(i.foret){let _=[],S=f.filter(b=>!/oyat|herbe|chaparral|buisson|olivier|palm|nu/.test(b)),w=Math.round(3e3*i.foret*o.foret);if(S.length)for(let b=0;b<w;b++){let M=u()*6.283,I=257/Math.max(Math.abs(Math.cos(M)),Math.abs(Math.sin(M))),T=I+420*u()**1.5,A=Math.cos(M)*T,C=Math.sin(M)*T;vt(A*.008,C*.008,2,7)<-.12||_.push({x:A,y:t.def.relief(A,C)-.5,z:C,ry:0,e:1+u()*.7,n:u(),T:S[Math.floor(u()*S.length)]})}this.foretL=_,this.fam.push({nom:"foret",L:_,seulImp:!0,teinte:_.map(b=>p(b.T,b)),ty:_.map(b=>f.indexOf(b.T)),loin:1200,pres:0,mailles:[]})}let g=_=>Yt(new Ft({vertexColors:!0,roughness:_.r??.84,metalness:_.m??0}),_.cle||"objet");this.mObjet=g({}),this.mVitre=g({r:.12,m:.2,cle:"vitre"}),this.mLampe=Yt(new Ft({color:2236962,emissive:new ye(1,.92,.74),emissiveIntensity:i.nuit>.3?9:.5,roughness:.4}),"lampe"),l&&Yt(this.mObjet,"objetn",_=>{_.vertexShader=Ge(Ge(_.vertexShader,"#include <common>",`#include <common>
varying float vNy;`),"#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
vNy = normalize(mat3(instanceMatrix) * normal).y;
#else
vNy = 0.;
#endif`),_.fragmentShader=Ge(Ge(_.fragmentShader,"#include <common>",`#include <common>
varying float vNy;`),"#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.88,.92,.97), smoothstep(.55, .85, vNy) * .92);`)}),this.mPub=Yt(new Ft({map:c,roughness:.6,vertexColors:!0}),"pub",_=>{_.vertexShader=Ge(Ge(_.vertexShader,"#include <common>",`#include <common>
attribute float aN;`),"#include <uv_vertex>",`#include <uv_vertex>
vMapUv = vec2(uv.x, (1. - uv.y + aN) / 8.);`)});let x="{ float ph = instanceMatrix[3].x * .3 + instanceMatrix[3].z * .21; float w = max(0., position.x) * smoothstep(.6, 1.1, position.y); transformed.z += sin(uTemps * 6.5 - position.x * 5.5 + ph) * .13 * w; transformed.y += sin(uTemps * 5. - position.x * 4. + ph) * .035 * w; }",m=`{ float ph = fract(instanceMatrix[3].x * 1.37 + instanceMatrix[3].z * 2.11) * 6.28; float ex = step(3.6, ph); transformed.y += max(0., sin(uTemps * (5. + ph * .3) + ph)) * .11 * ex; transformed.x += sin(uTemps * 1.7 + ph) * .018 * position.y; if (position.y > 1.45) transformed.x += sin(uTemps * 7. + ph) * .05 * ex;
      vec3 o = instanceMatrix[3].xyz; vec2 fu = vec2(0.); for (int i = 0; i < 8; i++) { vec2 e = o.xz - uQ[i].xz; float d = length(e); if (d < 4.2 && abs(o.y - uQ[i].y) < 3.) fu += e / max(d, .2) * (4.2 - d) * .95; } float lf = length(fu); if (lf > .01) { float iv = length(instanceMatrix[0].xyz); vec3 lo = transpose(mat3(instanceMatrix)) * vec3(fu.x, 0., fu.y) / (iv * iv); transformed += lo; transformed.y += abs(sin(uTemps * 14. + ph)) * .16 * min(1., lf); } }`,d=(_,S,w)=>Yt(w?new Ft({vertexColors:!0,roughness:.84,side:_==="drap"?jt:qn}):null,_,b=>{b.vertexShader=Ge(Ge(b.vertexShader,"#include <common>",`#include <common>
uniform float uTemps; uniform vec3 uQ[8];`),"#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
`+S+`
#endif`)});this.mDrap=d("drap",x,1),this.mFoule=d("foule",m,1),this.mats.push(this.mObjet,this.mVitre,this.mLampe,this.mPub,this.mDrap,this.mFoule);let v=[[.75,.1,.08],[.08,.22,.62],[.92,.9,.86],[.05,.05,.06],[.1,.42,.2],[.92,.62,.08],[.4,.42,.46],[.85,.35,.1],[.3,.12,.42],[.55,.75,.9]],y=[[.85,.08,.05],[.05,.25,.7],[.95,.65,.05],[.02,.02,.03],[.05,.5,.28],[.95,.95,.92]];for(let _ in n.L){if(Kp.includes(_))continue;let S=r.decor[_];if(!S){console.warn("objet sans mod\xE8le",_);continue}let w=S.map(([M,I])=>[M,I==="vitre"?this.mVitre:I==="lampe"?this.mLampe:I==="banniere"?this.mPub:/spect/.test(_)?this.mFoule:/drapeau|voile/.test(_)&&I==="haut"?this.mDrap:this.mObjet,I]),b=/drapeau|voile|cabine/.test(_)?y:v;this.fam.push(this.famille(_,n.L[_],w,{teinte:M=>b[Math.floor((M.t??.3)*9973)%b.length],seulHaut:!0,pres:Jp[_]||420,loin:0,ombre:!/jalon|barriere/.test(_)||o.ombre>1024,pub:/pub|arche|camion/.test(_)}))}o.herbe>0&&i.herbeN&&this.pelouse(t,i,r,o),this.fr=new xi}famille(e,t,n,i){let r=0;for(let[f]of n)f.computeBoundingSphere(),r=Math.max(r,f.boundingSphere.center.length()+f.boundingSphere.radius);let a=t.length,o=new Float32Array(a*16),c=new Float32Array(a),l=new Float32Array(a);t.forEach((f,p)=>{wl.setFromAxisAngle(jp,f.ry),rf.set(f.e*(f.ex||1),f.e,f.e),Sl.compose(Xp.set(f.x,f.y,f.z),wl,rf).toArray(o,p*16),c[p]=r*f.e*(f.ex||1)});let h=t.map(i.teinte),u=n.map(([f,p,g])=>{let x=new os(f,p,a);if(x.frustumCulled=!1,x.castShadow=i.ombre,x.receiveShadow=!0,x.count=0,x.instanceMatrix.setUsage(Si),(i.vege||g==="haut")&&(x.instanceColor=new nn(new Float32Array(a*3),3),x.instanceColor.setUsage(Si)),g==="banniere"){let d=f.clone();d.setAttribute("aN",new nn(new Float32Array(a),1).setUsage(Si)),x.geometry=d}return x.userData.haut=g==="haut"||i.vege,this.groupe.add(x),x});return{nom:e,L:t,mats:o,rad:c,tei:h,mailles:u,pres:i.pres,loin:i.loin,imp:i.imp,n:a}}imposteurs(e,t,n,i){let r=Math.max(1,e.length),a=256,o=a*r,c=this.r,l=new Xt(o,a*2,{generateMipmaps:!0,minFilter:cn,colorSpace:Dn}),h=new ai,u=new Ot({uniforms:{map:{value:n},uN:{value:i?1:0}},side:jt,vertexShader:"attribute vec3 color; varying vec2 vU; varying vec3 vK; varying vec3 vN; void main(){ vU = uv; vK = color; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"uniform sampler2D map; uniform float uN; varying vec2 vU; varying vec3 vK; varying vec3 vN; void main(){ vec4 c = texture2D(map, vU); if (c.a < .4) discard; c.rgb *= .34 + .66 * vK.r; float s = uN * smoothstep(.55, 1.10, normalize(vN).y * .85 + (c.g * c.g - .06) * 2.4) * mix(.30,.80,vK.g); c.rgb = mix(c.rgb, vec3(.86,.90,.96), s); gl_FragColor = vec4(sqrt(c.rgb), vK.g > .5 ? 1. : .8); }"}),f=new ci;this.dimI=[];let p=c.getRenderTarget(),g=new ye;c.getClearColor(g);let x=c.getClearAlpha();c.setRenderTarget(l),c.setClearColor(0,0),c.clear(),e.forEach((y,_)=>{let S=t.arbres[y];S.computeBoundingBox();let w=S.boundingBox,b=w.max.y,M=Math.max(-w.min.x,w.max.x,-w.min.z,w.max.z)*1.02;this.dimI.push([M*2,b]);let I=new lt(S,u);h.add(I),f.left=-M,f.right=M,f.top=b,f.bottom=0,f.near=.1,f.far=100,f.position.set(0,0,50),f.lookAt(0,0,0),f.updateProjectionMatrix(),l.viewport.set(_*a,0,a,a*2),l.scissor.set(_*a,0,a,a*2),l.scissorTest=!0,c.setRenderTarget(l),c.render(h,f),h.remove(I)}),l.scissorTest=!1,l.viewport.set(0,0,o,a*2),c.setRenderTarget(p),c.setClearColor(g,x),u.dispose(),this.rtI=l;let m=new ls;m.setAttribute("position",new it(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),m.setAttribute("uv",new it(new Float32Array([0,0,1,0,1,1,0,1]),2)),m.setAttribute("normal",new it(new Float32Array(12).fill(.577),3)),m.setIndex([0,1,2,0,2,3]);let d=6e3;this.iP=new nn(new Float32Array(d*4),4).setUsage(Si),this.iT=new nn(new Float32Array(d*4),4).setUsage(Si),m.setAttribute("aP",this.iP),m.setAttribute("aT",this.iT),m.instanceCount=0;let v=Yt(new Ft({map:l.texture,alphaTest:.38,roughness:.9,side:jt,alphaToCoverage:!0}),"imposteur",y=>{y.uniforms.uDim={value:Array.from({length:20},(_,S)=>new Ne(...this.dimI[S]||[1,1]))},y.vertexShader=Ge(Ge(Ge(Ge(y.vertexShader,"#include <common>",`#include <common>
attribute vec4 aP, aT; uniform vec2 uDim[20]; varying vec3 vTe; varying float vHa;`),"#include <uv_vertex>",`float mi_ = fract(aP.w * 7.) > .5 ? 1. : -1.; vMapUv = vec2((floor(aT.w + .01) + mix(.5, uv.x, mi_)) / ${r}., uv.y); vMapUv.x = (floor(aT.w + .01) + (mi_ > 0. ? uv.x : 1. - uv.x)) / ${r}.; vTe = aT.rgb; vHa = uv.y;`),"#include <beginnormal_vertex>","vec3 ve = cameraPosition - aP.xyz; ve.y = 0.; ve = normalize(ve); vec3 dr = vec3(ve.z, 0., -ve.x); vec3 objectNormal = normalize(ve * .55 + vec3(0., .62, 0.) + dr * position.x * 1.5);"),"#include <begin_vertex>","vec2 di = uDim[int(aT.w + .01)] * aP.w; vec3 transformed = aP.xyz + dr * position.x * di.x + vec3(0., position.y * di.y - .06, 0.);"),y.fragmentShader=Ge(Ge(Ge(y.fragmentShader,"#include <common>",`#include <common>
varying vec3 vTe; varying float vHa;`),"#include <map_fragment>","vec4 tx = texture2D(map, vMapUv); diffuseColor.a = tx.a; tx.rgb /= max(tx.a, .3); tx.rgb *= tx.rgb; diffuseColor.rgb = tx.rgb * mix(vTe, vec3(1.), smoothstep(.45, .2, tx.a) ) * (.62 + .38 * vHa) * 1.05;"),"#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")});this.mats.push(v),this.imp=new lt(m,v),this.imp.frustumCulled=!1,this.groupe.add(this.imp),this.max=d}pelouse(e,t,n,i){let a=Jn(99),o=t.herbe,c=190*t.herbeN*Math.min(1.5,i.herbe);this.carres=[];let l=e.demi;for(let h=-l+6;h<l;h+=12)for(let u=-l+6;u<l;u+=12){if(e.dPiste(h,u)>34)continue;let p=[];for(let x=0;x<c;x++){let m=h+(a()-.5)*12,d=u+(a()-.5)*12,v=e.dPiste(m,d),y=Math.round((m+l)/e.maille),_=Math.round((d+l)/e.maille),S=4*(_*e.G+y);y<1||_<1||y>=e.G-1||_>=e.G-1||e.S[S]>40||e.S[S+3]>150&&a()<.8||a()>.3+.85*ve(-.35,.3,xt(m*.09,d*.09,77))||p.push([m,e.hauteur(m,d),d,a()*6.28,.7+a()*.75,a()])}if(!p.length)continue;let g=new Map;for(let x of p){let m=o[Math.floor(x[5]*o.length)];g.has(m)||g.set(m,[]),g.get(m).push(x)}for(let[x,m]of g){let d=n.arbres[x],v=new os(d,this.feu,m.length);v.instanceColor=new nn(new Float32Array(m.length*3),3);let y=0;m.forEach((_,S)=>{wl.setFromAxisAngle(jp,_[3]),Sl.compose(Xp.set(_[0],_[1],_[2]),wl,rf.set(_[4],_[4]*(.62+_[5]*.5),_[4])),v.setMatrixAt(S,Sl);let w=.8+.4*(_[5]*53%1);v.instanceColor.setXYZ(S,t.herbeT[0]*w,t.herbeT[1]*w,t.herbeT[2]*w),y+=_[1]}),v.receiveShadow=!0,v.castShadow=!1,v.frustumCulled=!0,v.boundingSphere=new tn(new k(h,y/m.length+.3,u),10),v.visible=!1,this.groupe.add(v),this.carres.push({im:v,x:h,z:u})}}this.pHerbe=48*i.herbe}vue(e,t){let n=e.position,i=this.fr.setFromProjectionMatrix(Sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),r=i.planes,a=(h,u,f,p)=>{for(let g=0;g<5;g++){let x=r[g].normal;if(x.x*h+x.y*u+x.z*f+r[g].constant<-p)return!1}return!0},o=0,c=this.iP.array,l=this.iT.array;for(let h of this.fam){let u=h.L;if(h.seulImp){for(let d=0;d<u.length&&o<this.max;d++){let v=u[d];if(!a(v.x,v.y+5,v.z,12))continue;let y=o*4;c[y]=v.x,c[y+1]=v.y,c[y+2]=v.z,c[y+3]=v.e;let _=h.teinte[d];l[y]=_[0],l[y+1]=_[1],l[y+2]=_[2],l[y+3]=h.ty[d],o++}continue}let f=0,p=h.pres*h.pres,g=h.loin*h.loin,x=h.mailles,m=h.mats;for(let d=0;d<h.n;d++){let v=u[d],y=v.x-n.x,_=v.z-n.z,S=y*y+_*_;if(S>p&&!(S<g))continue;let w=h.rad[d],b=a(v.x,v.y,v.z,w);if(!(!b&&S>900)){if(S<=p){for(let M of x){let I=M.instanceMatrix.array,T=f*16,A=d*16;for(let E=0;E<16;E++)I[T+E]=m[A+E];if(M.instanceColor){let E=h.tei[d],L=M.instanceColor.array;L[f*3]=E[0],L[f*3+1]=E[1],L[f*3+2]=E[2]}let C=M.geometry.attributes.aN;C&&(C.array[f]=h.nom==="arche"?7:(v.n*(v.n<1?997:1)|0)%7)}f++}else if(b&&o<this.max){let M=o*4;c[M]=v.x,c[M+1]=v.y,c[M+2]=v.z,c[M+3]=v.e;let I=h.tei[d];l[M]=I[0],l[M+1]=I[1],l[M+2]=I[2],l[M+3]=h.imp,o++}}}for(let d of x)if(d.count=f,d.visible=f>0,f){d.instanceMatrix.clearUpdateRanges(),d.instanceMatrix.addUpdateRange(0,f*16),d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.clearUpdateRanges(),d.instanceColor.addUpdateRange(0,f*3),d.instanceColor.needsUpdate=!0);let v=d.geometry.attributes.aN;v&&(v.needsUpdate=!0)}}this.imp.geometry.instanceCount=o,this.imp.visible=o>0;for(let h of[this.iP,this.iT])h.clearUpdateRanges(),h.addUpdateRange(0,o*4),h.needsUpdate=!0;if(this.carres){let h=this.pHerbe**2;for(let u of this.carres)u.im.visible=(u.x-n.x)**2+(u.z-n.z)**2<h}}liberer(){for(let e of this.fam)for(let t of e.mailles)t.dispose();this.carres&&this.carres.forEach(e=>e.im.dispose()),this.mats.forEach(e=>e.dispose()),this.rtI.dispose(),this.imp.geometry.dispose()}};function Yp(s){let e=document.createElement("canvas");e.width=1024,e.height=1024;let t=e.getContext("2d"),n=[["mathopo.ca","#0d1b3e","#ffd23f","italic 900 "],["BOR\xC9AL MX","#0a5c36","#ffffff","900 "],["NITRO NORD","#101014","#ff4a1c","italic 900 "],["POUTINE EXPRESS","#c8102e","#ffffff","900 "],["GARAGE PIERROT","#f2b705","#141414","900 "],["CARIBOU PNEUS","#1b2a8a","#ffffff","italic 900 "],["\xC9RABLE RACING","#ffffff","#c8102e","900 "]],i=(o,c,l,h,u)=>{let f=(7-o)*128;t.save(),t.beginPath(),t.rect(0,f,1024,128),t.clip(),t.fillStyle=l,t.fillRect(0,f,1024,128),t.globalAlpha=.16,t.fillStyle=h;for(let g=-1;g<9;g++)t.beginPath(),t.moveTo(g*140,f+128),t.lineTo(g*140+60,f),t.lineTo(g*140+90,f),t.lineTo(g*140+30,f+128),t.fill();t.globalAlpha=1,t.fillStyle=h;let p=104;do t.font=u+p+"px Anton, 'Barlow Condensed', Impact, sans-serif",p-=4;while(t.measureText(c).width>940);t.textAlign="center",t.textBaseline="middle",t.fillText(c,512,f+68),t.restore()};n.forEach((o,c)=>i(c,...o)),i(7,s.toUpperCase(),"#111216","#ffffff","900 ");let r=0;t.fillStyle="#fff";for(let o=0;o<32;o++)for(let c=0;c<2;c++)o+c&1&&(t.fillRect(o*32,c*9,32,9),t.fillRect(o*32,110+c*9,32,9));let a=new vi(e);return a.colorSpace=St,a.anisotropy=8,a}var hi=9.81,qr=1/240,Wr=hi*1.34,eo=1.2,Gs=11.5,to=1.45,Un=[0,.5,-.02],Vs={m:262,Ix:54,Iy:62,Iz:30,roues:[{x:.545,z:.635,r:.267,T:.27,c0:.085},{x:-.545,z:.635,r:.267,T:.27,c0:.085},{x:.5,z:-.635,r:.254,T:.29,c0:.095},{x:-.5,z:-.635,r:.254,T:.29,c0:.095}],kAv:6400,kAr:6300,k3:26e4,dComp:640,dDet:1050,kBut:11e4,barreAv:3600,barreAr:900,Iroue:.32,Iar:1.25,cda:.8,rapports:[23.5,16.8,12.9,10.2,8.3],regMax:9900},C1=[[0,.36,1.03,0],[.5,.62,.86,0],[-.5,.62,.86,0],[.52,.72,-.88,0],[-.52,.72,-.88,0],[0,.66,-1.03,0],[0,.2,.4,0],[0,.2,-.15,0],[.5,.3,0,0],[-.5,.3,0,0],[.42,1.02,.08,1],[-.42,1.02,.08,1],[0,1.74,.1,1],[.3,1.35,-.15,1],[-.3,1.35,-.15,1]].map(s=>[s[0]-Un[0],s[1]-Un[1],s[2]-Un[2],s[3]]);function $p(s){let e=s/1e3;return e<1?20:e<3.2?rt(24,35,(e-1)/2.2):e<7?rt(35,45,(e-3.2)/3.8):e<9?rt(45,38,(e-7)/2):Math.max(0,rt(38,12,(e-9)/1.1))}var P1=s=>s[0].sol||s[1].sol||s[2].sol||s[3].sol,$t=[0,0,0],Vr=[0,0,0],Je=[0,1,0],$i={},El=class{constructor(e,t={}){this.C=e,this.p=[0,1,0],this.v=[0,0,0],this.w=[0,0,0],this.q=[0,0,0,1],this.roues=Vs.roues.map(n=>({...n,c:n.c0,cp:n.c0,om:0,ang:0,sol:!1,N:0,gl:0,sx:0,sy:0,px:0,py:0,pz:0,pous:"terre",mu:1,piste:1})),this.cmd={gaz:0,frein:0,dir:0,tang:0,drift:!1,nitro:!1,figX:0,figY:0,figAge:9},this.fig=null,this.figFaites=[],this.figJuge=null,this.driftSuspendu=!1,this.gVol=Wr,this.elanDonne=!1,this.dir=0,this.gazL=0,this.rapport=1,this.regime=1800,this.tPass=0,this.omAr=0,this.nitro=1,this.tNitro=0,this.tFleche=0,this.jauge=0,this.aide=t.aide??1,this.puissance=t.puissance??1,this.adh=t.adh??1,this.penche=0,this.recul=0,this.tAir=0,this.air=!1,this.dernierAir=0,this.derive=0,this.tDerive=0,this.enDerive=!1,this.tRenverse=0,this.chute=0,this.choc=0,this.evts=[],this.i=0,this.d=0,this.f=[0,0,1],this.u=[0,1,0],this.l=[1,0,0],this.vit=0,this.acc=[0,0,0],this.hautSol=0,this.invul=0}placer(e,t,n=0){let i=this.C,r=i.point(e,t),a=[0,1,0];i.normale(r.x,r.z,a,.8);let o=[r.tx,0,r.tz],c=o[0]*a[0]+o[2]*a[2];o=[o[0]-a[0]*c,-a[1]*c,o[2]-a[2]*c];let l=Math.hypot(...o);o=o.map(u=>u/l),this.q=Wp(o[0],o[1],o[2],a[0],a[1],a[2]);let h=-1e9;for(let u of this.roues)Sn(this.q,u.x,0,u.z,$t),h=Math.max(h,i.hauteur(r.x+$t[0],r.z+$t[2])-$t[1]);this.p=[r.x,h+Un[1]+.02,r.z],this.v=o.map(u=>u*n),this.w=[0,0,0],this.i=r.i,this.d=t;for(let u of this.roues)u.om=n/u.r,u.c=u.cp=u.c0;this.omAr=n/.254,this.fig=null,this.figFaites=[],this.figJuge=null,this.gVol=Wr,this.elanDonne=!1,this.dir=0,this.tRenverse=0,this.chute=0,this.air=!1,this.tAir=0,this.tNitro=0,this.tFleche=0,this.enDerive=!1,this.tDerive=0,this.rapport=1,this.axes()}axes(){Sn(this.q,0,0,1,this.f),Sn(this.q,0,1,0,this.u),Sn(this.q,1,0,0,this.l),this.vit=this.v[0]*this.f[0]+this.v[1]*this.f[1]+this.v[2]*this.f[2]}vitesse(){return Math.hypot(this.v[0],this.v[1],this.v[2])}pas(e=qr){let t=Vs,{p:n,v:i,w:r,q:a,C:o,roues:c}=this,l=this.cmd;l.drift?this.driftSuspendu&&(l=this.cmdS=Object.assign(this.cmdS||{},l),l.drift=!1):this.driftSuspendu=!1;let h=this.u,u=this.f,f=this.l,p=t.m,g=0,x=-p*hi,m=0,d=0,v=0,y=0,_=i[0],S=i[1],w=i[2],b=this.chute>0,M=b?0:l.frein,I=b?0:l.gaz*(P1(c)?1-ve(.04,.3,M):1),T=this.vit,A=i[0]*f[0]+i[1]*f[1]+i[2]*f[2],C=Math.hypot(T,A);this.gazL+=(I-this.gazL)*Math.min(1,e*14);let E=C>2.5&&T>0?Math.atan2(A,Math.max(T,1)):0,L=c[0].sol+c[1].sol+c[2].sol+c[3].sol,F=(c[0].mu||.9)*eo*to*this.adh,z=Math.min(.6,Math.atan(1.27*F*hi*(1.05-.1*this.aide)/Math.max(C*C,9))+.19);this.dmax=z;let O=(b?0:l.dir)*z;L>1&&(O+=ce(E*.8,-.55,.55)*this.aide*ve(3,7,C)),O=ce(O,-.66,.66);let j=6.5;this.dir+=ce(O-this.dir,-j*e,j*e);let H=t.rapports,J=H[this.rapport-1],se=Math.max(0,this.omAr),ie=se*J*9.5493,_e=Math.max(ie,1700+4300*this.gazL*(this.rapport===1?1:.55));this.tPass-=e;let K=Math.max(0,T)/.254*9.5493;this.tPass<=0&&(ie>9300&&this.rapport<5&&(K*J>7600||L===0)?L>0&&(this.rapport++,this.tPass=.16,this.evts.push(["rapport",1])):this.rapport>1&&K*H[this.rapport-2]<7300&&ie<6400&&(this.rapport--,this.tPass=.13,this.evts.push(["rapport",-1]))),this.regime+=(Math.min(_e,t.regMax+250)-this.regime)*Math.min(1,e*26);let ae=$p(_e)*this.gazL*this.puissance;this.tPass>.06&&(ae*=.15),ie>t.regMax&&(ae=0),M>.35&&(this.tNitro=Math.max(0,this.tNitro-e*4),this.tFleche=Math.max(0,this.tFleche-e*4));let oe=(this.tNitro>0||this.tFleche>0)&&M<.3;oe&&(ae=Math.max(ae,$p(_e)*.9)*1.12);let Se=ae*J*1.06,le=I<.05&&this.rapport>0?-Math.min(1,se/12)*9*J*.55*(1-this.gazL):0;Se+=le;let Le=!1;M>.3&&T<1.2&&l.gaz<.1&&(Le=!0,Se=-260*M*(T>-5?1:0));let gt=Z=>this.aide>0&&!l.drift?1-.9*ve(.1,.26,-Z):1,De=Le?0:M*250,ht=(Le?0:M*330*gt((c[2].sx+c[3].sx)/2))+(l.drift&&!b&&I<.2?380:0),yt=[0,0,0,0],Ye=0,Bt=0,Rt=0,mn=0;for(let Z=0;Z<4;Z++){let N=c[Z],q=N.r-Un[1]-N.c0,ee=N.x,re=N.z-Un[2];Sn(a,ee,q,re,$t);let he=n[0]+$t[0],pe=n[1]+$t[1],Pe=n[2]+$t[2],te=0,He=he+h[0]*N.c,Ee=Pe+h[2]*N.c;o.normale(He,Ee,Je,.22);let be=h[0]*Je[0]+h[1]*Je[1]+h[2]*Je[2];if(N.sol=!1,N.N=0,be>.25){let nt=u[0],Nt=u[2],Te=-1e9,ln=pe+h[1]*N.c;for(let Hn=-1;Hn<=1;Hn++){let Ht=Hn*.15,Js=Hn?.046:0,Zn=o.hauteur(He+nt*Ht,Ee+Nt*Ht)-u[1]*Ht*0-Js;Zn>Te&&(Te=Zn)}let ot=(pe-Te)*Je[1]-(He-he)*Je[0]-(Ee-Pe)*Je[2];te=(N.r-ot)/be}let Ve=N.cp;if(te<=0){N.c=Math.max(0,N.c-e*2.2),N.cp=N.c,N.gl=0,N.px=he+h[0]*N.c-h[0]*N.r,N.py=pe+h[1]*N.c-h[1]*N.r,N.pz=Pe+h[2]*N.c-h[2]*N.r;continue}let at=Math.min(te,N.T+.05),zt=(at-Ve)/e;zt=ce(zt,-7,11),N.c=N.cp=at,N.sol=!0,yt[Z]=at;let Ii=(Z<2?t.kAv:t.kAr)*at+t.k3*Math.max(0,at-.1)**3+(zt>0?t.dComp:t.dDet)*zt;te>N.T&&(Ii+=t.kBut*Math.min(.12,te-N.T)+1500*Math.max(0,zt));let xs=Z^1;Ii+=(Z<2?t.barreAv:t.barreAr)*(at-c[xs].c);let wn=Math.max(0,Math.min(Ii,9e3));N.N=wn;let Bn=he+h[0]*at-Je[0]*N.r-n[0],sn=pe+h[1]*at-Je[1]*N.r-n[1],Li=Pe+h[2]*at-Je[2]*N.r-n[2];N.px=n[0]+Bn,N.py=n[1]+sn,N.pz=n[2]+Li,N.nx=Je[0],N.ny=Je[1],N.nz=Je[2];let Kr=i[0]+r[1]*Li-r[2]*sn,Jr=i[1]+r[2]*Bn-r[0]*Li,vs=i[2]+r[0]*sn-r[1]*Bn,kn=u[0],zn=u[1],vn=u[2];if(Z<2){let nt=this.dir*(1+(this.dir*ee>0?.1:-.06)),Nt=Math.cos(nt),Te=Math.sin(nt);kn=u[0]*Nt+f[0]*Te,zn=u[1]*Nt+f[1]*Te,vn=u[2]*Nt+f[2]*Te}let Yr=kn*Je[0]+zn*Je[1]+vn*Je[2];kn-=Yr*Je[0],zn-=Yr*Je[1],vn-=Yr*Je[2];let js=1/Math.hypot(kn,zn,vn);kn*=js,zn*=js,vn*=js;let $r=Je[1]*vn-Je[2]*zn,ho=Je[2]*kn-Je[0]*vn,uo=Je[0]*zn-Je[1]*kn,es=Kr*kn+Jr*zn+vs*vn,Ks=Kr*$r+Jr*ho+vs*uo;o.surface(N.px,N.pz,$i),N.pous=$i.pous,N.piste=$i.p,N.mu=$i.mu;let P=Z<2?N.om:this.omAr,U=Math.max(Math.abs(es),Math.abs(P*N.r)*.6,2.2),X=(P*N.r-es)/U,V=-Ks/U,W=Math.hypot(X,V)+1e-6,me=$i.mu*this.adh*eo*(1.03-.05*wn/650);Z>1&&l.drift&&!b&&(me*=.66),(!(Z>1)||!l.drift)&&(me*=1+(Z>1?.17:.12)*this.aide),oe&&Z>1&&(me*=1.1);let Ae=wn*me,xe=$i.B*(Z>1?1.1:1),Me=Ae*Math.sin($i.C*Math.atan(xe*W)),Ce=Me*X/W,Ue=Me*V/W*to,$e=Ae*xe*$i.C/U*N.r;mn+=Ue;let Re=-$i.roul*wn*ce(es/1.5,-1,1);if(Z<2){let nt=De*gt(N.sx)*ce(N.om/2,-1,1);N.om+=e*(-nt-Ce*N.r)/(t.Iroue+e*N.r*$e),Math.abs(N.om)<.4&&De>40&&(N.om*=.6)}else Ye+=Ce*N.r,Bt+=$e*N.r,Rt++;N.sx=X,N.sy=V,N.gl=Math.min(1,Math.max(0,W-.1)*2.2)*ve(1.5,5,Math.hypot(es-0,Ks)+Math.abs(P*N.r-es)),N.vx=es,N.vy=Ks;let je=Je[0]*wn+kn*(Ce+Re)+$r*Ue,Mt=Je[1]*wn+zn*(Ce+Re)+ho*Ue,ut=Je[2]*wn+vn*(Ce+Re)+uo*Ue;g+=je,x+=Mt,m+=ut,d+=sn*ut-Li*Mt,v+=Li*je-Bn*ut,y+=Bn*Mt-sn*je}for(let Z=0;Z<2;Z++)c[Z].sol||(c[Z].om+=e*(-De*ce(c[Z].om/2,-1,1))/t.Iroue-c[Z].om*.05*e);{let Z=this.omAr,N=ht*ce(this.omAr/2,-1,1),q=t.Iar;this.omAr+=e*(Se-N-Ye)/(q+e*Bt);let ee=Math.min(this.omAr,t.regMax*1.03/9.5493/J+(oe?22:0));this.omAr>ee&&(this.omAr=rt(this.omAr,ee,.2)),Math.abs(this.omAr)<.5&&ht>60&&(this.omAr*=.6),c[2].om=c[3].om=this.omAr;let re=-ce((this.omAr-Z)/e,-900,900)*.36;d+=f[0]*re,v+=f[1]*re,y+=f[2]*re}for(let Z of c)Z.ang=(Z.ang+Z.om*e)%6283.18;if(this.tNitro=Math.max(0,this.tNitro-e),this.tFleche=Math.max(0,this.tFleche-e),oe&&L>0&&!b){let Z=(this.tNitro>0?1750:0)+(this.tFleche>0?2300:0),N=1-ve(28,35,T),q=L/4;g+=u[0]*Z*N*q,x+=u[1]*Z*N*q,m+=u[2]*Z*N*q}l.nitro&&!b&&this.nitro>0&&this.tNitro<=0&&(this.nitro--,this.tNitro=1.7,this.evts.push(["nitro"])),this.air&&(x-=p*(this.gVol-hi));let bt=this.vitesse(),gn=.5*1.2*t.cda*bt;g-=gn*i[0],x-=gn*i[1],m-=gn*i[2];let Oe=[0,0,0];Hs(a,r[0],r[1],r[2],Oe);let bn=b?0:ce(l.dir*ve(2,9,C)*.9+Oe[1]*C*.02,-1,1);this.penche+=(bn-this.penche)*Math.min(1,e*7),this.recul+=((b?0:this.fig?this.fig.axe==="x"?this.fig.sens:0:l.tang)-this.recul)*Math.min(1,e*9);let Lt=0,kt=0,B=0,xn=[0];if(L>0){B-=80*hi*.24*this.penche,Lt-=80*hi*.26*this.recul,o.normale(n[0]+i[0]*.05,n[2]+i[2]*.05,Je,1.3),Hs(a,Je[0],Je[1],Je[2],Oe.b=[0,0,0]);let Z=Oe.b[0];if(B-=Z*(this.aide*620+80)*(L<4?2.6:.5),b||(B-=(.35+.65*this.aide)*Un[1]*.66*ce(mn,-5600,5600)),L<4&&(B-=Oe[2]*70*this.aide),B-=Oe[2]*44,Lt-=Oe[0]*(30+60*this.aide),this.pilier(xn,Oe[0],C,L),Lt+=xn[0],kt-=Oe[1]*(18+10*this.aide),!b&&C>3){let N=Math.min(2.8,1.8*F*hi/Math.max(C,4)),q=ce(T*Math.tan((b?0:l.dir)*z)/1.27,-N,N)*(l.drift?1.55:1);kt+=(q-Oe[1])*(this.aide*190+(l.drift?40:0))*(L/4)*ve(3,8,C)}if(!b&&this.aide>0&&C>4&&T>0){let N=l.drift?.6:rt(.46,.24,this.aide),q=Math.abs(E)-N;q>0&&(kt+=(Math.sign(E)*q*1500-Oe[1]*90)*this.aide*(L/4))}}else if(!b&&this.figure(e,Oe)){let Z=this.cf;Lt+=Z[0],kt+=Z[1],B+=Z[2]}else{let Z=b?0:l.tang;if(Lt-=Z*175,kt+=(b?0:l.dir)*26,B-=(b?0:l.dir)*14,Lt-=Oe[0]*30,kt-=Oe[1]*34,B-=Oe[2]*26,this.aide>0&&!b&&this.nCible){let N=this.nCible;Hs(a,N[0],N[1],N[2],Vr);let q=this.aide*(1-.75*Math.abs(Z));Lt+=Vr[2]*540*q,B-=Vr[0]*420*q,Lt-=Oe[0]*170*q,B-=Oe[2]*110*q}}Sn(a,Lt,kt,B,$t),d+=$t[0],v+=$t[1],y+=$t[2];let pt=0,fe=0;if(this.p[1]-o.hauteur(n[0],n[2])<2.6)for(let Z of C1){if(b&&Z[3])continue;Sn(a,Z[0],Z[1],Z[2],$t);let N=n[0]+$t[0],q=n[2]+$t[2],ee=o.hauteur(N,q)-(n[1]+$t[1]);if(ee<=0)continue;let re=Math.min(ee,.35);o.normale(N,q,Je,.3);let he=$t[0],pe=$t[1],Pe=$t[2],te=i[0]+r[1]*Pe-r[2]*pe,He=i[1]+r[2]*he-r[0]*Pe,Ee=i[2]+r[0]*pe-r[1]*he,be=te*Je[0]+He*Je[1]+Ee*Je[2],Ve=Math.max(0,52e3*re-2600*be),at=te-be*Je[0],zt=He-be*Je[1],Xs=Ee-be*Je[2],Ii=Math.hypot(at,zt,Xs)+.4,xs=-.42*Ve/Ii,wn=Je[0]*Ve+at*xs,Bn=Je[1]*Ve+zt*xs,sn=Je[2]*Ve+Xs*xs;g+=wn,x+=Bn,m+=sn,d+=pe*sn-Pe*Bn,v+=Pe*wn-he*sn,y+=he*Bn-pe*wn,pt++,this.ct=[N,o.hauteur(N,q),q],Z[3]&&(fe=Math.max(fe,-be+re*6))}this.touche=pt;let Ct=e/p;i[0]+=g*Ct,i[1]+=x*Ct,i[2]+=m*Ct;let Fe=[0,0,0];Hs(a,d,v,y,Fe),Hs(a,r[0],r[1],r[2],Oe),Oe[0]+=e*(Fe[0]-(t.Iz-t.Iy)*Oe[1]*Oe[2])/t.Ix,Oe[1]+=e*(Fe[1]-(t.Ix-t.Iz)*Oe[2]*Oe[0])/t.Iy,Oe[2]+=e*(Fe[2]-(t.Iy-t.Ix)*Oe[0]*Oe[1])/t.Iz;let ze=this.fig?Gs+1.5:9;for(let Z=0;Z<3;Z++)Oe[Z]=ce(Oe[Z],-ze,ze);Sn(a,Oe[0],Oe[1],Oe[2],r),n[0]+=i[0]*e,n[1]+=i[1]*e,n[2]+=i[2]*e;let D=r[0]*e*.5,R=r[1]*e*.5,G=r[2]*e*.5,ne=a[0],Q=a[1],ue=a[2],ge=a[3];a[0]+=D*ge+R*ue-G*Q,a[1]+=R*ge+G*ne-D*ue,a[2]+=G*ge+D*Q-R*ne,a[3]+=-D*ne-R*Q-G*ue,sf(a);let $=1/e;for(let Z=0;Z<3;Z++)this.acc[Z]+=((Z?Z===1?i[1]-S:i[2]-w:i[0]-_)*$-this.acc[Z])*Math.min(1,e*18);this.axes(),this.hautSol=n[1]-o.hauteur(n[0],n[2])-Un[1],L===0&&!pt?(this.tAir+=e,!this.air&&this.tAir>.1&&(this.air=!0,this.hMax=0,this.v0air=bt,this.p0air=[n[0],n[2]],this.evts.push(["envol",bt])),this.air&&(this.hMax=Math.max(this.hMax,this.hautSol)),this.tpred=(this.tpred||0)-e,this.tpred<=0&&(this.tpred=.05,this.prevoir())):(this.air&&(this.evts.push(["reception",this.tAir,this.hMax,Math.hypot(n[0]-this.p0air[0],n[2]-this.p0air[1]),-this.vyAv]),this.dernierAir=this.tAir,(this.fig||this.figFaites.length)&&this.recevoir()),this.air=!1,this.tAir=0,this.nCible=null,this.gVol=Wr,this.elanDonne=!1,this.tropBas=!1),this.figJuge&&(this.figJuge.t-=e,this.chute?(this.evts.push(["figRatee"]),this.figJuge=null):this.figJuge.t<=0&&(this.evts.push(["figure",this.figJuge.liste]),this.figJuge=null)),this.vyAv=i[1];let Y=C>5.5&&L>=2&&T>0?Math.abs(E):0;this.derive=Y,Y>.2&&!b?(this.tDerive+=e,this.tDerive>.25&&(this.enDerive=!0)):Y<.11&&(this.enDerive&&this.evts.push(["derive",this.tDerive]),this.enDerive=!1,this.tDerive=0),this.invul-=e,b?this.chute+=e:fe>4.2&&this.invul<=0?this.tomber(fe):h[1]<.25&&(pt||L)&&this.invul<=0?(this.tRenverse+=e,this.tRenverse>.45&&this.tomber(3)):this.tRenverse=Math.max(0,this.tRenverse-e);let de=o.hauteur(n[0],n[2]);n[1]<de+.05&&(n[1]=de+.3,i[1]<0&&(i[1]=0)),Math.abs(n[0])<1e5||this.placer(this.i*o.pas,0,0)}pilier(e,t,n,i){let{p:r,f:a,C:o,q:c}=this,l=ce(n*.19,1.3,5.2),h=Math.hypot(a[0],a[2])||1,u=a[0]/h,f=a[2]/h,p=n*.05,g=0,x=0;for(let _=1;_<=3;_++){let S=l*_/3;x+=o.hauteur(r[0]+u*(p+S),r[2]+f*(p+S)),g+=o.hauteur(r[0]+u*(p-S),r[2]+f*(p-S))}let m=Math.atan((x-g)/(4*l)),d=Math.asin(ce(a[1],-1,1)),v=ve(6,15,n),y=1-.75*Math.abs(this.cmd.tang);e[0]=-this.aide*y*((m-d)*(420+1500*v)*(i<4?1:.35+.4*v)-0)-t*210*v*this.aide}figure(e,t){let{cmd:n,v:i,u:r,f:a,l:o}=this,c=this.cf||(this.cf=[0,0,0]);this.tSol=(this.tSol??0)-e;let l=this.tSol-.05,h=this.C.def.freestyle;if(!n.figX&&!n.figY&&(this.figPause=!1),!this.fig){let E=n.figX?"x":n.figY?"y":null;if(!E||h&&this.figPause||n.figAge>this.tAir+.4||this.tAir<.05||!this.nCible||this.hautSol<.35)return!1;let L=Math.hypot(i[0],i[2]);if(L<3)return!1;if(this.elanDonne){if(this.tropBas||this.tSol<(this.aide>.7?.7:.45))return!1}else{this.elanDonne=!0;let z=this.gVol,O=i[1];if((!h||this.tSol<1.35)&&(this.gVol=10.6,i[1]+=1.1),this.prevoir(),this.tSol<(this.aide>.7?.72:.5))return this.gVol=z,i[1]=O,this.prevoir(),this.tropBas=!0,this.evts.push(["figTropBas"]),!1}let F=[i[0]/L,i[2]/L];this.fig={axe:E,sens:Math.sign(E==="x"?n.figX:n.figY),h:F,n:1,a:0,brut:null,lache:!1},this.driftSuspendu=!0,this.evts.push(["figDebut",E,this.fig.sens])}let u=this.fig,f=u.h[0],p=u.h[1],g=this.nCible||[0,1,0],x=u.axe==="x"?Math.atan2(-(r[0]*f+r[2]*p),r[1]):Math.atan2(a[0]*p-a[2]*f,a[0]*f+a[2]*p);if(u.brut===null)u.a=x;else{let E=x-u.brut;E>Math.PI&&(E-=2*Math.PI),E<-Math.PI&&(E+=2*Math.PI),u.a+=E}u.brut=x;let m=u.axe==="x"?Math.atan2(-(g[0]*f+g[2]*p),g[1]):0,d=u.axe==="x"?n.figX*u.sens>0:n.figY*u.sens>0,v=2*Math.PI;d||(u.lache=!0),u.lache&&u.n>0&&(u.a-m)*u.sens<1.5&&!u.engage&&(u.n=0),(u.a-m)*u.sens>1.5&&(u.engage=!0);let y=(u.n*v*u.sens+m-u.a)*u.sens,_=0;if(h&&d&&!u.lache){let E=u.n*v-y,L=Math.max(.05,l-(this.aide>.7?.1:-.05));for(let F=5;F>u.n&&!_;F--){let z=(F*v-E)/L;z<Gs&&(_=z+.25)}_&&y<1.4&&(u.n++,y+=v)}let S=!h&&d&&!u.lache,w=S&&l>(v+Math.max(y,0))/Gs+(this.aide>.7?.07:-.12);w&&y<1.4&&(u.n++,y+=v);let b=_?Math.min(Gs,Math.max(_,5)):w?Gs:y>0?Math.min(Gs,Math.max(4.5,y/Math.max(l,.06)),y*10+.4):Math.max(-Gs,y*10);if(Math.abs(y)<.16&&Math.abs(t[u.axe==="x"?0:1])<3.2){let E=Math.round(u.n);return E>0&&this.figFaites.push([u.axe==="x"?u.sens>0?"back":"front":"spin",E]),this.fig=null,this.figPause=!0,c[0]=c[1]=c[2]=0,!1}let M=Vs,I=16,T,A,C;if(u.axe==="x"){let E=o[1],L=o[0]*f+o[2]*p;T=-u.sens*b,A=7*(E*a[1]+L*(a[0]*f+a[2]*p)),C=-7*(E*r[1]+L*(r[0]*f+r[2]*p))}else Hs(this.q,g[0],g[1],g[2],Vr),A=u.sens*b,T=7*Vr[2],C=-7*Vr[0];return c[0]=M.Ix*ce((T-t[0])*I,-80,80),c[1]=M.Iy*ce((A-t[1])*I,-80,80),c[2]=M.Iz*ce((C-t[2])*I,-80,80),!0}recevoir(){if(this.fig){let e=this.fig,t=Math.floor((e.a*e.sens+.95)/(2*Math.PI));t>0&&this.figFaites.push([e.axe==="x"?e.sens>0?"back":"front":"spin",t]),this.fig=null}this.figFaites.length&&(this.figJuge={t:.45,liste:this.figFaites}),this.figFaites=[],this.tropBas=!1}prevoir(){let{p:e,v:t,C:n}=this,i=e[0],r=e[1],a=e[2],o=t[1],c=.05,l=0,h=n.def.freestyle?100:60;for(;l<h&&(i+=t[0]*c,a+=t[2]*c,o-=this.gVol*c,r+=o*c,!(r-Un[1]<n.hauteur(i,a)));l++);this.tSol=l*c;let u=[0,1,0];n.normale(i,a,u,1.2);let f=ve(1.4,.25,this.tSol);this.nCible=[u[0]*rt(.55,1,f),1,u[2]*rt(.55,1,f)];let p=Math.hypot(...this.nCible);this.nCible=this.nCible.map(g=>g/p)}tomber(e){this.chute=1e-6,this.vChute=[...this.v],this.evts.push(["chute",e])}},af=[[0,.02,.58],[0,.02,0],[0,.02,-.58]],ps=.6;function Zp(s,e){let t=e.p[0]-s.p[0],n=e.p[1]-s.p[1],i=e.p[2]-s.p[2];if(t*t+n*n+i*i>6.5)return 0;let r=0,a=[0,0,0],o=[0,0,0];for(let c of af){Sn(s.q,c[0],c[1],c[2],a);for(let l of af){Sn(e.q,l[0],l[1],l[2],o);let h=e.p[0]+o[0]-s.p[0]-a[0],u=e.p[1]+o[1]-s.p[1]-a[1],f=e.p[2]+o[2]-s.p[2]-a[2],p=Math.hypot(h,u,f);if(p>2*ps||p<1e-4)continue;h/=p,u/=p,f/=p;let g=2*ps-p,x=[a[0]+h*ps,a[1]+u*ps,a[2]+f*ps],m=[o[0]-h*ps,o[1]-u*ps,o[2]-f*ps],d=of(s,x),v=of(e,m),y=(v[0]-d[0])*h+(v[1]-d[1])*u+(v[2]-d[2])*f,_=g*.25;if(s.p[0]-=h*_,s.p[1]-=u*_*.5,s.p[2]-=f*_,e.p[0]+=h*_,e.p[1]+=u*_*.5,e.p[2]+=f*_,y<0){let S=-1.08*y/(cf(s,x,h,u,f)+cf(e,m,h,u,f));lf(s,x,-h*S,-u*S*.6,-f*S),lf(e,m,h*S,u*S*.6,f*S),r=Math.max(r,-y)}}}return r}var of=(s,e)=>[s.v[0]+s.w[1]*e[2]-s.w[2]*e[1],s.v[1]+s.w[2]*e[0]-s.w[0]*e[2],s.v[2]+s.w[0]*e[1]-s.w[1]*e[0]];function cf(s,e,t,n,i){let r=e[1]*i-e[2]*n,a=e[2]*t-e[0]*i,o=e[0]*n-e[1]*t;return 1/Vs.m+(r*r+a*a+o*o)/90}function lf(s,e,t,n,i){let r=Vs.m;s.v[0]+=t/r,s.v[1]+=n/r,s.v[2]+=i/r;let a=90;s.w[0]+=(e[1]*i-e[2]*n)/a*.5,s.w[1]+=(e[2]*t-e[0]*i)/a,s.w[2]+=(e[0]*n-e[1]*t)/a*.5}function Qp(s,e,t,n,i,r=0){let a=e-s.p[0],o=t-s.p[2];if(a*a+o*o>(n+1.4)**2||s.p[1]-s.C.hauteur(e,t)-.4>i)return 0;let c=0,l=[0,0,0];for(let h of af){Sn(s.q,h[0],h[1],h[2],l);let u=e-s.p[0]-l[0],f=t-s.p[2]-l[2],p=Math.hypot(u,f),g=n+.54;if(p>g||p<1e-4)continue;u/=p,f/=p;let x=[l[0]+u*.5,l[1],l[2]+f*.5],m=of(s,x),d=m[0]*u+m[2]*f,v=g-p;if(s.p[0]-=u*v*(r?.25:.8),s.p[2]-=f*v*(r?.25:.8),d>0){let y=(r?.55:1.25)*d/cf(s,x,u,0,f);lf(s,x,-u*y,0,-f*y),c=Math.max(c,d)}}return c}var no={J:{bassin:[0,.985,-.235],ventre:[0,1.1,-.185],thorax:[0,1.26,-.095],cou:[0,1.445,.015],tete:[0,1.525,.055],sommet:[0,1.74,.1],epauleG:[.195,1.405,-.012],poignetG:[.352,1.052,.04],mainG:[.35,1.01,.125],coudeG:[.46685,1.28191,-.04277],hancheG:[.098,.935,-.205],chevilleG:[.325,.425,-.115],orteilG:[.34,.355,.075],genouG:[.29886,.76678,.16087],epauleD:[-.195,1.405,-.012],poignetD:[-.352,1.052,.04],mainD:[-.35,1.01,.125],coudeD:[-.46685,1.28191,-.04277],hancheD:[-.098,.935,-.205],chevilleD:[-.325,.425,-.115],orteilD:[-.34,.355,.075],genouD:[-.29886,.76678,.16087]},OS:{bassin:["bassin","ventre"],colonne:["ventre","thorax"],thorax:["thorax","cou"],tete:["tete","sommet"],brasG:["epauleG","coudeG"],avbrasG:["coudeG","poignetG"],mainG:["poignetG","mainG"],cuisseG:["hancheG","genouG"],jambeG:["genouG","chevilleG"],piedG:["chevilleG","orteilG"],brasD:["epauleD","coudeD"],avbrasD:["coudeD","poignetD"],mainD:["poignetD","mainD"],cuisseD:["hancheD","genouD"],jambeD:["genouD","chevilleD"],piedD:["chevilleD","orteilD"]}};var At=(s,e,t)=>new k(s,e,t),Ri={corps:[0,0,0],direction:[0,.925,.235],roue_av:[0,0,0],roue_ar:[0,0,0],bras_bas:[.118,.262,.65],bras_haut:[.115,.395,.62],fusee:[.44,.267,.635],bras_osc:[0,.33,-.165],essieu:[0,0,0],amort_bas:[0,0,0],amort_haut:[0,0,0],ressort:[0,0,0]},Zt=[{nom:"Rouge",a:"#d3140f",b:"#ffffff",c:"#141416"},{nom:"Bleu",a:"#0f3fd0",b:"#f5f7ff",c:"#0b1024"},{nom:"Vert",a:"#2fae1f",b:"#101410",c:"#f2f5ee"},{nom:"Jaune",a:"#f6c400",b:"#15151a",c:"#ffffff"},{nom:"Orange",a:"#f2620a",b:"#101014",c:"#ffffff"},{nom:"Blanc",a:"#f0f0ee",b:"#d01522",c:"#1a1a1e"},{nom:"Noir",a:"#17181c",b:"#e8322a",c:"#d8d8dc"},{nom:"Violet",a:"#6a1fc4",b:"#f0e14a",c:"#ffffff"},{nom:"Turquoise",a:"#06b1a6",b:"#ffffff",c:"#0c2226"},{nom:"Rose",a:"#f0318a",b:"#ffffff",c:"#1c1016"}];function L1(s,e){let i=document.createElement("canvas");i.width=512,i.height=1024;let r=i.getContext("2d"),a=d=>1024*(1-d);r.fillStyle=s.a,r.fillRect(0,0,512,1024);let o=512*.75,c=o/2,l=(d,v)=>{r.fillStyle=v;for(let y of[1,-1])r.beginPath(),d.forEach(([_,S],w)=>{let b=c+y*_*o/1.2,M=a((S+1.05)/2.15);w?r.lineTo(b,M):r.moveTo(b,M)}),r.closePath(),r.fill()};l([[.14,.3],[.3,.42],[.56,.3],[.56,.16],[.14,.14]],s.b),l([[.26,.52],[.58,.62],[.58,.52],[.3,.44]],s.b),l([[.24,.6],[.58,.72],[.58,.68],[.26,.57]],s.c),l([[.2,.96],[.46,1],[.56,.84],[.34,.82]],s.c),l([[.23,.97],[.4,1],[.5,.87],[.34,.85]],s.b),l([[.13,-.15],[.5,-.13],[.55,-.3],[.24,-.38]],s.b),l([[.17,-.44],[.58,-.36],[.58,-.44],[.2,-.5]],s.c),l([[.1,-.66],[.32,-.6],[.58,-.8],[.5,-.98],[.36,-.92],[.18,-.8]],s.b),l([[.22,-.7],[.34,-.66],[.52,-.82],[.44,-.92],[.32,-.84]],s.c),l([[0,.9],[.035,.82],[.12,.3],[.075,.3],[0,.66]],s.b),r.fillStyle=s.b;for(let d of[1,-1])r.save(),r.translate(c+d*.41*o/1.2,a((-.62+1.05)/2.15)),r.rotate(Math.PI),r.scale(-1,1),r.font="900 58px Anton, Impact, sans-serif",r.textAlign="center",r.textBaseline="middle",r.strokeStyle=s.c,r.lineWidth=9,r.strokeText(e,0,0),r.fillText(e,0,0),r.restore();let h=o;r.save(),r.beginPath(),r.rect(h,0,512-h,1024),r.clip(),r.fillStyle=s.a,r.fillRect(h,0,512-h,1024);let u=(d,v)=>{r.fillStyle=v,r.beginPath(),d.forEach(([y,_],S)=>{let w=h+(512-h)*(y-.45)/.7,b=a((_+1.05)/2.15);S?r.lineTo(w,b):r.moveTo(w,b)}),r.closePath(),r.fill()};u([[.6,.45],[.86,.3],[.8,.1],[.62,.22]],s.b),u([[.62,.24],[.8,.06],[.78,-.02],[.6,.14]],s.c),u([[.78,.02],[.86,0],[.84,-.16],[.76,-.1]],s.b),r.restore();let f=512*.765,p=512*.22,g=1024*.205;r.fillStyle="#fbfbf7",r.fillRect(f-6,1024-g-6,p+12,g+12),r.fillStyle=s.a,r.fillRect(f-6,1004,p+12,20),r.fillStyle="#111",r.font="900 96px Anton, Impact, sans-serif",r.textAlign="center",r.textBaseline="middle",r.save(),r.translate(f+p/2,1024-g/2-6),r.scale(-1,1);let x=r.measureText(e).width;x>p-8&&r.scale((p-8)/x,1),r.fillText(e,0,0),r.restore();let m=new vi(i);return m.colorSpace=St,m.flipY=!1,m.anisotropy=8,m}function N1(s,e,t){let r=document.createElement("canvas");r.width=1024,r.height=512;let a=r.getContext("2d");for(let c of[0,1]){let l=c*512;if(a.save(),a.beginPath(),a.rect(l,0,512,512),a.clip(),a.fillStyle=s.a,a.fillRect(l,0,512,512),a.fillStyle=s.b,a.beginPath(),a.moveTo(l+60,190),a.lineTo(l+256,90),a.lineTo(l+452,190),a.lineTo(l+452,245),a.lineTo(l+256,140),a.lineTo(l+60,245),a.fill(),a.fillStyle=s.c,a.beginPath(),a.moveTo(l+60,252),a.lineTo(l+256,150),a.lineTo(l+452,252),a.lineTo(l+452,270),a.lineTo(l+256,172),a.lineTo(l+60,270),a.fill(),a.fillStyle=s.c,a.fillRect(l,0,105,512),a.fillRect(l+407,0,105,512),a.fillStyle=s.b,a.fillRect(l+98,0,12,512),a.fillRect(l+402,0,12,512),c){a.fillStyle=s.b==="#ffffff"||s.b==="#f5f7ff"?s.b:"#fff",a.strokeStyle=s.c,a.lineWidth=8,a.font="900 92px Anton, Impact, sans-serif",a.textAlign="center",a.strokeText(e,l+256,268),a.fillText(e,l+256,268),a.font="900 34px Anton, Impact, sans-serif",a.lineWidth=5;let h=t.toUpperCase().slice(0,12);a.strokeText(h,l+256,130),a.fillText(h,l+256,130)}a.restore()}let o=new vi(r);return o.colorSpace=St,o.flipY=!1,o.anisotropy=4,o}function rm(s,e){let t={};s.scene.updateMatrixWorld(!0);for(let n in Ri)for(let i of["","_loin"]){let r=s.scene.getObjectByName(n+i);if(!r)continue;let a=new ft,o=r.clone(!0),c=r.matrixWorld.clone();c.elements[12]-=Ri[n][0],c.elements[13]-=Ri[n][1],c.elements[14]-=Ri[n][2],c.decompose(o.position,o.quaternion,o.scale),a.add(o),t[n+i]=a}return{P:t,pilote:e.scene}}var em=(()=>{let s=At(),e=At(),t=At();return(n,i,r,a)=>(e.subVectors(r,i).normalize(),s.crossVectors(e,a),s.lengthSq()<1e-6&&s.set(1,0,0),s.normalize(),t.crossVectors(s,e),n.makeBasis(s,e,t).setPosition(i))})(),ms={};for(let s in no.J)ms[s]=At(...no.J[s]);var tm=s=>/bras/.test(s)?At(s.endsWith("G")?1:-1,.3,-.5):/cuisse|jambe/.test(s)?At(s.endsWith("G")?.35:-.35,.2,1):/pied/.test(s)?At(0,1,0):/main/.test(s)?At(0,1,.4):At(0,0,1),D1=.3,F1=.27,U1=.45,O1=.44,Yn=At(),Rl=At(),Rn=At(),nm=At(),Al=new ke,B1=new ke,io=new qt,hf=new qt,im=new ri;function sm(s,e,t,n,i,r){Yn.subVectors(t,e);let a=Yn.length();Yn.divideScalar(a),a=Math.min(a,(n+i)*.998);let o=(n*n-i*i+a*a)/(2*a),c=Math.sqrt(Math.max(0,n*n-o*o));return Rl.copy(r).addScaledVector(Yn,-r.dot(Yn)).normalize(),s.copy(e).addScaledVector(Yn,o).addScaledVector(Rl,c)}var Cl=class{constructor(e,t,n,i,r){this.g=new ft,this.g.matrixAutoUpdate=!1,this.pil=null;let a=t,o=L1(a,n),c=N1(a,n,i);this.tex=[o,c];let l=this.M={},h=(S,w,b)=>l[S]=Yt(new Ft({vertexColors:!0,...w}),b||"mach"),u=(S,w)=>l[S]=Yt(new an({vertexColors:!0,...w}),"machP");this.boue={value:0},this.boueC={value:new ye(...r.poussiere).multiplyScalar(.55)};let f=S=>{S.uniforms.uBoue=this.boue,S.uniforms.uBoueC=this.boueC,S.vertexShader=Ge(Ge(S.vertexShader,"#include <common>",`#include <common>
varying vec3 vPo;`),"#include <begin_vertex>",`#include <begin_vertex>
vPo = position;`),S.fragmentShader=Ge(Ge(Ge(S.fragmentShader,"#include <common>",`#include <common>
varying vec3 vPo; uniform float uBoue; uniform vec3 uBoueC; float bh(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); } float bn3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f); return mix(mix(mix(bh(i),bh(i+vec3(1,0,0)),f.x),mix(bh(i+vec3(0,1,0)),bh(i+vec3(1,1,0)),f.x),f.y),mix(mix(bh(i+vec3(0,0,1)),bh(i+vec3(1,0,1)),f.x),mix(bh(i+vec3(0,1,1)),bh(i+vec3(1,1,1)),f.x),f.y),f.z); } float gSale;`),"#include <color_fragment>",`#include <color_fragment>
{ float n = bn3(vPo * 9.) * .6 + bn3(vPo * 31.) * .4; gSale = smoothstep(1.02 - uBoue * .95, 1.42 - uBoue * .75, n + (.45 - vPo.y) * .5 * uBoue); diffuseColor.rgb = mix(diffuseColor.rgb, uBoueC * (.8 + .4 * n), gSale * .85); }`),"#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, .95, gSale);`)};u("plastique",{map:o,roughness:.34,clearcoat:.55,clearcoatRoughness:.25}),Yt(l.plastique,"plast",f),h("noir",{color:1315862,roughness:.58},"sale"),h("cadre",{color:new ye(a.c==="#ffffff"?a.b:a.c).lerp(new ye(2105380),.35),roughness:.42,metalness:.4},"sale"),h("metal",{color:10790827,roughness:.42,metalness:.95},"sale"),h("alu",{color:13224909,roughness:.3,metalness:1},"sale"),h("echappement",{color:10985363,roughness:.28,metalness:1}),h("caoutchouc",{color:1776153,roughness:.92},"sale"),h("siege",{color:1513242,roughness:.78},"sale"),h("ressort",{color:new ye(a.b==="#ffffff"?"#ffc21a":a.b),roughness:.35,metalness:.2}),h("or",{color:13081148,roughness:.35,metalness:1}),h("phare",{color:16777215,emissive:16773848,emissiveIntensity:r.nuit>.3?7:1.6,roughness:.1}),h("feu",{color:5242880,emissive:16716808,emissiveIntensity:1.5,roughness:.3});for(let S of["noir","cadre","metal","alu","caoutchouc","siege"])Yt(l[S],"sale",f);h("maillot",{map:c,roughness:.82}),h("pantalon",{color:new ye(a.c==="#ffffff"?"#23242a":a.c).lerp(new ye("#2b2d34"),.4),roughness:.8}),h("gants",{color:1184276,roughness:.75}),h("bottes",{color:a.b==="#ffffff"||a.b==="#f5f7ff"?15132386:new ye(a.b).lerp(new ye("#ddd"),.25),roughness:.45}),h("semelle",{color:789516,roughness:.9}),u("casque",{color:a.a,roughness:.22,clearcoat:.9,clearcoatRoughness:.08}),h("lentille",{color:659488,roughness:.04,metalness:.75}),h("noir_p",{color:1315862,roughness:.7}),h("blanc_p",{color:a.b,roughness:.5});let p=this;this.cache=!1;let g=(S,w)=>S.traverse(b=>{b.isMesh&&(b.material=l[b.material.name]||l.noir,b.castShadow=!!w,b.receiveShadow=!0,b.frustumCulled=!1,w&&(b.onBeforeRender=(M,I,T,A)=>{p.cache&&(b.userData.n=A.drawRange.count,A.drawRange.count=0)},b.onAfterRender=(M,I,T,A)=>{b.userData.n!==void 0&&(A.drawRange.count=b.userData.n,b.userData.n=void 0)}))}),x=e.P,m=S=>{let w=x[S].clone(!0);return g(w,/_loin$/.test(S)),/essieu|bras_bas/.test(S)&&w.traverse(b=>{b.castShadow=b.isMesh}),w},d=this.N={};this.pres=new ft,this.loin=new ft,this.g.add(this.pres,this.loin);let v=(S,w,b)=>{let M=m(S);return b.add(M),M};this.pres.add(d.corps=m("corps")),this.loin.add(m("corps_loin")),d.dir=new ft,d.dir.position.set(...Ri.direction),this.g.add(d.dir),d.dirP=m("direction"),d.dirL=m("direction_loin"),d.dir.add(d.dirP,d.dirL),this.axeDir=At(0,.925-.36,.235-.5).normalize(),d.roues=Vs.roues.map((S,w)=>{let b=new ft,M=new ft,I=w<2?"roue_av":"roue_ar";b.add(M);let T=m(I),A=m(I+"_loin");return M.add(T,A),S.x<0&&(M.scale.x=-1),b.userData={s:M,a:T,b:A},this.g.add(b),b}),d.cote=[1,-1].map(S=>{let w=new ft;w.scale.x=S,this.pres.add(w);let b=m("bras_bas"),M=m("bras_haut"),I=m("fusee");return b.position.set(...Ri.bras_bas),M.position.set(...Ri.bras_haut),I.position.set(...Ri.fusee),w.add(b,M,I),{g:w,bb:b,bh:M,fu:I,am:this.amort(m,w)}}),d.osc=new ft,d.osc.position.set(...Ri.bras_osc),this.g.add(d.osc),d.oscP=m("bras_osc"),d.oscL=m("bras_osc_loin"),d.osc.add(d.oscP,d.oscL),d.ess=new ft,d.essR=m("essieu"),d.ess.add(d.essR),this.g.add(d.ess),d.amR=this.amort(m,this.pres);let y=this.pil=gl(e.pilote);this.pilR=new ft,this.pilR.matrixAutoUpdate=!1,this.pilR.add(y),this.pp=[],this.pl=[],y.traverse(S=>{if(S.isSkinnedMesh){let w=S,b=!1;for(;w;)/_loin/.test(w.name)&&(b=!0),w=w.parent;(b?this.pl:this.pp).push(S),g(S,b)}S.isBone&&(S.matrixAutoUpdate=!1)});{let S={};this.sq=[];for(let w of[...this.pp,...this.pl]){let b=w.skeleton.bones.map(M=>M.name).join();S[b]?w.bind(S[b],w.bindMatrix):(S[b]=w.skeleton,this.sq.push(w.skeleton))}}y.updateMatrixWorld(!0),this.os={};let _=new ke;for(let S in no.OS){let w=y.getObjectByName(S);if(!w)throw new Error("os manquant "+S);_.copy(w.parent.matrixWorld).invert();let[b,M]=no.OS[S],I=w.matrixWorld.clone(),T=em(new ke,ms[b],ms[M],tm(S));this.os[S]={b:w,h:b,t:M,off:T.clone().invert().multiply(I),po:tm(S),par:_.clone()}}this.J={};for(let S in ms)this.J[S]=ms[S].clone();this.debout=0,this.rebond=0,this.vRe=0,this.pen=0,this.rec=0,this.tete=0,this.lache=0}amort(e,t){let n=e("amort_bas"),i=e("amort_haut"),r=e("ressort");return t.add(n,i,r),{a:n,b:i,c:r}}placerAmort(e,t,n,i,r,a,o){Rn.set(r-t,a-n,o-i);let c=Rn.length();Rn.divideScalar(c),io.setFromUnitVectors(nm.set(0,1,0),Rn),e.a.position.set(t,n,i),e.b.position.set(r,a,o),e.c.position.set(t+Rn.x*.045,n+Rn.y*.045,i+Rn.z*.045),e.a.quaternion.copy(io),e.b.quaternion.copy(io),e.c.quaternion.copy(io),e.c.scale.set(1,Math.max(.12,c-.097),1)}maj(e,t,n){let i=this.N;hf.set(...e.q),Yn.set(-Un[0],-Un[1],-Un[2]).applyQuaternion(hf);let r=e.rp||e.p;Al.compose(Rl.set(r[0]+Yn.x,r[1]+Yn.y,r[2]+Yn.z),hf,Rn.set(1,1,1)),this.g.matrix.copy(Al),this.g.matrixWorldNeedsUpdate=!0,this.pos=[r[0],r[1],r[2]],i.dir.quaternion.setFromAxisAngle(this.axeDir,e.dir*.85),e.roues.forEach((f,p)=>{let g=i.roues[p],x=f.r-f.c0+f.c;g.position.set(f.x,x,f.z),g.rotation.set(0,p<2?e.dir*(1+(e.dir*f.x>0?.1:-.06)):0,0),g.userData.s.rotation.x=f.ang%6.28318});for(let f=0;f<2;f++){let p=i.cote[f],g=e.roues[f],x=g.c-g.c0,m=(w,b,M)=>{w.rotation.z=Math.atan2(b+x,M)-Math.atan2(b,M)};m(p.bb,.215-.262,.322),m(p.bh,.348-.395,.295),p.fu.position.y=Ri.fusee[1]+x,p.fu.rotation.y=e.dir*(f?-1:1);let d=p.bb.rotation.z,v=Math.cos(d),y=Math.sin(d),_=.335-.118,S=0;this.placerAmort(p.am,.118+_*v-S*y,.262+_*y+S*v,.652,.135,.655,.545)}let a=e.roues[2],o=e.roues[3],c=a.r-a.c0+a.c,l=o.r-o.c0+o.c,h=(c+l)/2,u=Math.asin(ce((h-.254)/.476,-.7,.7));i.osc.rotation.x=u,i.ess.position.set(0,h,-.635),i.ess.rotation.z=Math.atan2(c-l,1),i.essR.rotation.x=a.ang%6.28318;{let f=Math.cos(u),p=Math.sin(u),g=-.015,x=-.235;this.placerAmort(i.amR,0,.33+g*f-x*p,-.165+g*p+x*f,0,.62,-.21)}this.M.feu.emissiveIntensity=e.cmd.frein>.1?7:1.2,this.boue.value=Math.min(.62,this.boue.value+t*.0035*Math.min(1,e.vitesse()/10)),this.pilote(e,t,n)}pilote(e,t,n){let i=this.J,r=e.chute>0,a=ce((e.acc[1]||0)/60,-.6,1),o=e.fig?.05:e.air?.85:ce(Math.abs(e.roues[2].c-e.roues[2].c0)*3+Math.abs(e.roues[0].c-e.roues[0].c0)*2,0,.8);this.debout+=(o-this.debout)*Math.min(1,t*(o>this.debout?9:2.6));let c=-ce(e.acc[1],-25,40)*.0024;this.vRe+=(c*40-this.rebond*130-this.vRe*15)*t,this.rebond=ce(this.rebond+this.vRe*t,-.1,.07),this.pen+=(e.penche-this.pen)*Math.min(1,t*9);let l=e.vit>1?ce((e.acc[0]*e.f[0]+e.acc[2]*e.f[2])/12,-1,1):0,h=ce(e.recul*.9-l*.35+(e.tNitro>0||e.tFleche>0?-.45:0)+(e.air?-.12:0),-1,1);this.rec+=(h-this.rec)*Math.min(1,t*7);let u=this.debout,f=this.pen,p=this.rec,g=nm.set(f*.15,.985+u*.13+this.rebond*(.4+u),-.235-p*.15+u*.05),x=.5-p*.16+u*.2+.06,m=-f*.3,d=e.dir*.25,v=im.set(0,d,m,"YXZ"),y=(M,I,T)=>{let A=Math.cos(x)*M,C=Math.sin(x)*M;return At(I,A,C+T).applyEuler(v).add(g)};i.bassin.copy(g),i.ventre.copy(y(.125,0,0)),i.thorax.copy(y(.31,0,-.01)),i.cou.copy(y(.52,0,-.005));for(let[M,I]of[[1,"G"],[-1,"D"]])i["epaule"+I].copy(y(.472,.195*M,-.035)),Rn.set(.098*M,-.05,.03),i["hanche"+I].copy(g).add(Rn);this.tete+=(ce(e.dir*.9+(e.w[1]||0)*.12,-.6,.6)-this.tete)*Math.min(1,t*6);let _=im.set(.06+(e.air?.16:0),this.tete,-m*-.4,"YXZ");i.tete.copy(i.cou).add(At(0,.08,.04)),i.sommet.copy(i.tete).add(At(0,.215,.045).applyEuler(_));let S=At(0,0,1).applyEuler(_),w=this.N.dir.quaternion,b=this.N.dir.position;for(let M of"GD"){for(let I of["poignet","main"])i[I+M].copy(ms[I+M]).sub(b).applyQuaternion(w).add(b);i["cheville"+M].copy(ms["cheville"+M]),i["orteil"+M].copy(ms["orteil"+M])}if(r){let M=e.chute,I=Math.sin(M*9)*.3;for(let[T,A]of[[1,"G"],[-1,"D"]])i["poignet"+A].copy(i["epaule"+A]).add(At(.42*T,.15+I*T,.12)),i["main"+A].copy(i["poignet"+A]).add(At(.09*T,.02,.02)),i["cheville"+A].copy(i["hanche"+A]).add(At(.25*T,-.62,.25+I*T)),i["orteil"+A].copy(i["cheville"+A]).add(At(.03*T,-.07,.19))}for(let[M,I]of[[1,"G"],[-1,"D"]])sm(i["coude"+I],i["epaule"+I],i["poignet"+I],D1,F1,Rn.set(1*M,.15+u*.25,-.25)),sm(i["genou"+I],i["hanche"+I],i["cheville"+I],U1,O1,Rn.set(.32*M+f*.2,.25,1));for(let M in this.os){let I=this.os[M];em(Al,i[I.h],i[I.t],M==="tete"?S:I.po),I.b.matrix.multiplyMatrices(I.par,B1.multiplyMatrices(Al,I.off)),I.b.matrixWorldNeedsUpdate=!0}if(r&&e.vChute){let M=e.chute;this.vol||(this.vol={p:At(e.p[0],e.p[1],e.p[2]),v:At(e.vChute[0]*.85,Math.max(1.5,e.vChute[1]*.4+2.6),e.vChute[2]*.85),q:new qt(...e.q),w:At(4+Math.random()*3,Math.random()*4-2,Math.random()*6-3)});let I=this.vol;I.v.y-=9.81*t,I.p.addScaledVector(I.v,t);let T=e.C.hauteur(I.p.x,I.p.z)+.28;I.p.y<T&&(I.p.y=T,I.v.y<0&&(I.v.y*=-.22),I.v.x*=1-2.6*t,I.v.z*=1-2.6*t,I.w.multiplyScalar(1-1.8*t));let A=I.w.length();A>.01&&I.q.premultiply(io.setFromAxisAngle(Rn.copy(I.w).divideScalar(A),A*t)),Yn.set(0,-1,.1).applyQuaternion(I.q),this.pilR.matrix.compose(Rl.copy(I.p).add(Yn),I.q,Rn.set(1,1,1))}else this.vol=null,this.pilR.matrix.copy(this.g.matrix);this.pilR.matrixWorldNeedsUpdate=!0}niveau(e){let t=e<this.seuil;this.cache=t,this.pres.visible=t,this.N.dirP.visible=t,this.N.oscP.visible=t;for(let n of this.N.roues)n.userData.a.visible=t;for(let n of this.pp)n.visible=t}liberer(){this.tex.forEach(e=>e.dispose()),this.sq.forEach(e=>e.dispose());for(let e in this.M)this.M[e].dispose()}};var On=5200,We=Math.random,ff=class{constructor(e){this.n=0,this.p=new Float32Array(On*3),this.v=new Float32Array(On*3),this.d=new Float32Array(On*4),this.c=new Float32Array(On*3),this.a=new Float32Array(On*6),this.al=new Float32Array(On),this.h=new Float32Array(On),this.vr=new Float32Array(On),this.i=0;let t=this.g=new ls;t.setAttribute("position",new it(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]);let n=(i,r)=>new nn(i,r).setUsage(Si);t.setAttribute("aP",this.bP=n(new Float32Array(On*3),3)),t.setAttribute("aD",this.bD=n(new Float32Array(On*4),4)),t.setAttribute("aC",this.bC=n(new Float32Array(On*3),3)),t.instanceCount=0,this.m=new Ot({uniforms:{tB:{value:e},uLum:{value:new ye(1,1,1)},uBr:{value:new ye},uDe:{value:.001}},vertexShader:"attribute vec3 aP, aC; attribute vec4 aD; varying vec2 vU; varying vec4 vD; varying vec3 vC; varying float vZ; void main(){ vU = position.xy; vD = aD; vC = aC; float c = cos(aD.z), s = sin(aD.z); vec2 q = mat2(c, s, -s, c) * position.xy * aD.x; vec4 mv = viewMatrix * vec4(aP, 1.); mv.xy += q; vZ = -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform sampler2D tB; uniform vec3 uLum, uBr; uniform float uDe; varying vec2 vU; varying vec4 vD; varying vec3 vC; varying float vZ; float b(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return texture2D(tB, (i + f + .5) / 256.).r; } void main(){ float r = length(vU); if (r > 1.) discard; float a; vec3 c = vC; if (vD.w < .5) { vec2 q = vU * 2.2 + vD.z * 7.; float n = b(q) * .6 + b(q * 2.3) * .4; a = smoothstep(1., .15, r + (n - .5) * .75) * vD.y; a *= smoothstep(.9, 6.5, vZ); c *= uLum * (.82 + .36 * n + .16 * vU.y); } else if (vD.w < 1.5) { a = step(r + b(vU * 3. + vD.z * 9.) * .5, .95) * vD.y; c *= uLum * (.75 + .3 * vU.y); } else { float k = smoothstep(1., 0., r); a = 0.; c *= k * k * vD.y * 3.; } float f = 1. - exp(-vZ * uDe); if (vD.w < 1.5) c = mix(c, uBr, f); gl_FragColor = vec4(vD.w < 1.5 ? c * a : c, a); }",transparent:!0,depthWrite:!1,blending:vc,blendSrc:_c,blendDst:Ua,blendEquation:Ki}),this.o=new lt(t,this.m),this.o.frustumCulled=!1,this.o.renderOrder=20}jet(e,t,n,i,r,a,o,c,l,h,u,f=0,p=0,g=1.5,x=-1e9){let m=this.i;this.i=(m+1)%On,this.n<On&&this.n++;let d=m*3,v=m*4,y=m*6;this.p[d]=e,this.p[d+1]=t,this.p[d+2]=n,this.v[d]=i,this.v[d+1]=r,this.v[d+2]=a,this.c[d]=u[0],this.c[d+1]=u[1],this.c[d+2]=u[2],this.d[v+2]=We()*6.28,this.d[v+3]=f,this.a[y]=0,this.a[y+1]=l,this.a[y+2]=p,this.a[y+3]=g,this.a[y+4]=o,this.a[y+5]=c,this.al[m]=h,this.h[m]=x,this.vr[m]=(We()-.5)*(f===1?14:1.2)}maj(e){let t=0,{p:n,v:i,d:r,a,c:o}=this,c=this.bP.array,l=this.bD.array,h=this.bC.array;for(let u=0;u<this.n;u++){let f=u*6;if(a[f]>=a[f+1])continue;a[f]+=e;let p=a[f]/a[f+1];if(p>=1)continue;let g=u*3,x=Math.exp(-a[f+3]*e);i[g]*=x,i[g+2]*=x,i[g+1]=i[g+1]*x-a[f+2]*e,n[g]+=i[g]*e,n[g+1]+=i[g+1]*e,n[g+2]+=i[g+2]*e;let m=r[u*4+3];if(m===1&&n[g+1]<this.h[u]){a[f]=a[f+1];continue}r[u*4+2]+=this.vr[u]*e;let d=t*3,v=t*4;c[d]=n[g],c[d+1]=n[g+1],c[d+2]=n[g+2],h[d]=o[g],h[d+1]=o[g+1],h[d+2]=o[g+2],l[v]=a[f+4]+(a[f+5]-a[f+4])*(m===0?Math.sqrt(p):p),l[v+1]=this.al[u]*(m===1?1:(1-p)*Math.min(1,p*9+.15)),l[v+2]=r[u*4+2],l[v+3]=m,t++}this.g.instanceCount=t;for(let[u,f]of[[this.bP,3],[this.bD,4],[this.bC,3]])u.clearUpdateRanges(),u.addUpdateRange(0,t*f),u.needsUpdate=!0}},uf=130,df=class{constructor(e,t){let n=e*4*uf;this.nQ=e;let i=this.g=new Dt,r=o=>new it(new Float32Array(n*4*o),o).setUsage(Si);i.setAttribute("position",this.P=r(3)),i.setAttribute("aU",this.U=r(4));let a=new Uint32Array(n*6);for(let o=0;o<n;o++){let c=o*4;a.set([c,c+1,c+2,c+1,c+3,c+2],o*6)}i.setIndex(new it(a,1)),this.w=Array.from({length:e*4},()=>({i:0,ok:!1,x:0,y:0,z:0,l:0,ax:0,ay:0,az:0,bx:0,by:0,bz:0,v:0})),this.m=new Ot({uniforms:{uTemps:jn.uTemps,uC:{value:t?new ye(.9,.95,1):new ye(.05,.035,.025)},uF:{value:t?.3:.52}},vertexShader:"attribute vec4 aU; varying vec4 vU; varying float vZ; void main(){ vU = aU; vec4 mv = modelViewMatrix * vec4(position, 1.); vZ = -mv.z; mv.xyz *= .9985; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 uC; uniform float uTemps, uF; varying vec4 vU; varying float vZ; void main(){ float ag = uTemps - vU.z; float f = smoothstep(26., 8., ag) * vU.w * uF * smoothstep(85., 40., vZ); if (f < .005) discard; float b = abs(vU.x * 2. - 1.); float t = fract(vU.y * 9. + (vU.x > .5 ? .5 : 0.) + b * .25); float cr = smoothstep(.12, .24, t) * smoothstep(.82, .70, t); cr = mix(cr, .55, smoothstep(10., 26., vZ)); float a = f * smoothstep(1., .82, b) * (.35 + .75 * cr); gl_FragColor = vec4(uC, a); }",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),this.o=new lt(i,this.m),this.o.frustumCulled=!1,this.o.renderOrder=2}maj(e,t){let n=this.P.array,i=this.U.array;this.P.clearUpdateRanges(),this.U.clearUpdateRanges();let r=!1;e.forEach((a,o)=>a.roues.forEach((c,l)=>{let h=o*4+l,u=this.w[h];if(!c.sol){u.ok=!1;return}let f=c.px+c.nx*.015,p=c.py+.02,g=c.pz+c.nz*.015;if(!u.ok){u.ok=2,u.x=f,u.y=p,u.z=g;return}let x=f-u.x,m=g-u.z,d=Math.hypot(x,m);if(d<.3)return;if(d>3){u.ok=2,u.x=f,u.y=p,u.z=g;return}let v=(l<2?.075:.115)/d,y=a.C,_=f+m*v,S=g-x*v,w=f-m*v,b=g+x*v,M=y.hauteur(_,S)+.022,I=y.hauteur(w,b)+.022,T=ce(.32+c.gl*.9+(a.cmd.frein>.5?.2:0),0,1)*ce(c.N/500,.2,1);if(u.ok===!0){let A=(h*uf+u.i)*4;u.i=(u.i+1)%uf;let C=A*3,E=A*4;n[C]=u.ax,n[C+1]=u.ay,n[C+2]=u.az,n[C+3]=u.bx,n[C+4]=u.by,n[C+5]=u.bz,n[C+6]=_,n[C+7]=M,n[C+8]=S,n[C+9]=w,n[C+10]=I,n[C+11]=b;let L=u.v,F=u.v+d;i.set([0,L,t,u.f,1,L,t,u.f,0,F,t,T,1,F,t,T],E),u.v=F%1e3,this.P.addUpdateRange(C,12),this.U.addUpdateRange(E,16),r=!0}u.ok=!0,u.ax=_,u.ay=M,u.az=S,u.bx=w,u.by=I,u.bz=b,u.x=f,u.y=p,u.z=g,u.f=T})),r&&(this.P.needsUpdate=!0,this.U.needsUpdate=!0)}},Pl=class{constructor(e,t,n,i,r,a){this.C=t,this.amb=n,this.part=new ff(r),this.grp=new ft,e.add(this.grp),this.grp.add(this.part.o),this.tr=new df(8,t.def.surface==="glace"),this.grp.add(this.tr.o);let o=Math.max(.2,Math.sin(n.soleil[1])),c=n.sol.map((l,h)=>l*n.force*.23*o+(n.zenith[h]*.8+n.horizon[h]*.55));this.part.m.uniforms.uLum.value.setRGB(...c),this.part.m.uniforms.uBr.value.setRGB(...n.brume),this.part.m.uniforms.uDe.value=n.densite,this.den=a.part,this.coul={terre:n.poussiere,sable:n.poussiere,boue:n.poussiere.map(l=>l*.55),neige:[.92,.95,1]},this.mFl=new Ot({uniforms:{uTemps:jn.uTemps,uNuit:{value:n.nuit}},vertexShader:"varying vec2 vU; void main(){ vU = uv; vec4 mv = modelViewMatrix * vec4(position,1.); mv.xyz *= .998; gl_Position = projectionMatrix * mv; }",fragmentShader:"varying vec2 vU; uniform float uTemps, uNuit; void main(){ float x = abs(vU.x - .5) * 2.; float y = vU.y * 3. + x * .75 - uTemps * 1.9; float f = fract(y); float c = smoothstep(.0, .06, f) * smoothstep(.56, .50, f); float b = smoothstep(1., .94, x) * smoothstep(0., .03, vU.y) * smoothstep(1., .97, vU.y); float bo = 1. - smoothstep(.90, .93, x) * 0.; float cad = step(.93, x) + step(vU.y, .025) + step(.975, vU.y); vec3 k = mix(vec3(1., .32, .02), vec3(1., .78, .10), vU.y); vec3 col = k * (c * 2.6 + .10); col = mix(col, vec3(1., .55, .08) * 1.6, clamp(cad, 0., 1.)); gl_FragColor = vec4(col, b * (.30 + .65 * max(c, clamp(cad,0.,1.)))); }",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6});for(let l of t.fleches){let h=new oi(1,1,8,16),u=h.attributes.position;for(let p=0;p<u.count;p++){let g=u.getX(p)*3.3,x=u.getY(p)*5.4,m=l.x+l.tx*x-l.tz*g*1,d=l.z+l.tz*x+l.tx*g*1;u.setXYZ(p,m,t.hauteur(m,d)+.035,d)}this.mFl.side=jt;let f=new lt(h,this.mFl);f.renderOrder=3,h.computeBoundingSphere(),this.grp.add(f)}this.bid=t.bidons.map(l=>{let h=new ft;for(let[f,p]of i.decor[l.or?"bidon_or":"bidon"]){let g=new lt(f,this.mB||(this.mB=Yt(new Ft({vertexColors:!0,roughness:.28,metalness:.35,emissive:1581612,emissiveIntensity:1}),"bidon")));g.castShadow=!0,h.add(g)}let u=new ba(new Tr({map:this.halo(),color:l.or?16756768:2792959,blending:Fa,depthWrite:!1,transparent:!0,opacity:.75}));return u.scale.setScalar(l.or?2.6:2),h.add(u),h.scale.setScalar(1.75),h.position.set(l.x,l.y,l.z),h.userData={b:l,h:u,s:1},this.grp.add(h),h}),n.flocons?this.flocons(1600*a.part,[.95,.97,1],.045,1.5,1):t.def.id==="latuque"?this.flocons(130,[.75,.28,.08],.075,1.1,0):(t.def.id==="merzouga"||t.def.id==="glenhelen")&&this.flocons(220*a.part,n.poussiere,.022,.12,0)}halo(){if(this.tH)return this.tH;let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,32);return n.addColorStop(0,"rgba(255,255,255,.75)"),n.addColorStop(.35,"rgba(255,255,255,.22)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,64,64),this.tH=new vi(e)}flocons(e,t,n,i,r){e|=0;let a=new ls;a.setAttribute("position",new it(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),a.setIndex([0,1,2,0,2,3]);let o=new Float32Array(e*4);for(let u=0;u<e*4;u++)o[u]=We();a.setAttribute("aR",new nn(o,4)),a.instanceCount=e;let c=this.part.m.uniforms.uLum.value,l=new Ot({uniforms:{uTemps:jn.uTemps,uT:{value:n},uVy:{value:i},uC:{value:new ye(t[0]*c.r,t[1]*c.g,t[2]*c.b)},uR:{value:r}},vertexShader:"attribute vec4 aR; uniform float uTemps, uT, uVy; varying vec2 vU; varying float vA; void main(){ vU = position.xy; vec3 B = vec3(34., 16., 34.); vec3 p = aR.xyz * B + vec3(uTemps * 1.6 + sin(uTemps * .9 + aR.w * 30.) * .7, -uTemps * uVy * (.7 + .6 * aR.w), uTemps * .7 + cos(uTemps * .7 + aR.w * 20.) * .7); p = mod(p - cameraPosition + B * .5, B) - B * .5 + cameraPosition; vec4 mv = viewMatrix * vec4(p, 1.); float an = uTemps * (2. + aR.w * 3.) + aR.w * 9.; vec2 q = mat2(cos(an), sin(an), -sin(an), cos(an)) * position.xy; mv.xy += q * uT * (.6 + .9 * aR.w); vA = smoothstep(17., 9., length(mv.xyz)) * smoothstep(.4, 1.5, -mv.z); gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 uC; uniform float uR; varying vec2 vU; varying float vA; void main(){ float r = length(vU); float a = uR > .5 ? smoothstep(1., .2, r) : step(abs(vU.y) * 1.9 + vU.x * vU.x, 1.); if (a * vA < .02) discard; gl_FragColor = vec4(uC, a * vA * .9); }",transparent:!0,depthWrite:!1}),h=new lt(a,l);h.frustumCulled=!1,h.renderOrder=22,this.grp.add(h)}maj(e,t,n){let i=this.part,r=[0,0,0];for(let a of n){let o=a.quad,c=o.vitesse();if(e>0&&o.roues.forEach((h,u)=>{if(!h.sol)return;let f=h.gl,g=(u>1?1:.4)*(f*24+Math.max(0,c-4)*.85)*this.den*e*(h.pous==="neige"?1.4:1);g=Math.floor(g+We());let x=this.coul[h.pous]||this.coul.terre;for(let m=0;m<g;m++){let d=Math.max(0,h.om*h.r-h.vx)*.3,v=.8+We()*.5,y=.85+We()*.3;i.jet(h.px+(We()-.5)*.25,h.py+.08,h.pz+(We()-.5)*.25,o.v[0]*.28-o.f[0]*d+(We()-.5)*1.4,.5+We()*1.3+d*.28,o.v[2]*.28-o.f[2]*d+(We()-.5)*1.4,.16+We()*.12,(h.pous==="boue"?.8:1.7)*v*(.55+f*.8),1+We()*1.1,(.1+f*.22)*(h.pous==="boue"?.5:1),[x[0]*y,x[1]*y,x[2]*y],0,-.12,1.3)}if(u>1&&f>.12&&c>1.5){let m=Math.floor(f*60*this.den*e*(h.pous==="sable"||h.pous==="neige"?1.6:1)+We());for(let d=0;d<m;d++){let v=Math.max(1,h.om*h.r-h.vx)*(.25+We()*.4),y=.35+We()*.4;i.jet(h.px,h.py+.06,h.pz,o.v[0]*.5-o.f[0]*v+(We()-.5)*2,1.2+We()*3+v*.15,o.v[2]*.5-o.f[2]*v+(We()-.5)*2,.012+We()*.035,.012+We()*.03,1.4,1,[x[0]*y,x[1]*y,x[2]*y],1,9.8,.3,h.py-.1)}}}),(o.tNitro>0?1:o.tFleche>0?.7:0)&&e>0&&!o.chute){Sn(o.q,-.205,.27,-.98,r);let h=Math.floor(90*e*this.den+We());for(let u=0;u<h;u++){let f=We();i.jet(o.p[0]+r[0],o.p[1]+r[1],o.p[2]+r[2],o.v[0]-o.f[0]*(5+We()*5)+(We()-.5),o.v[1]-o.f[1]*5+(We()-.3)*1.2,o.v[2]-o.f[2]*(5+We()*5)+(We()-.5),.05+We()*.05,.2+We()*.16,.1+We()*.14,.8,o.tNitro>0?f<.55?[.25,.55,1.6]:[1.2,.8,1.4]:f<.5?[1.6,.55,.1]:[1.5,1,.25],2,0,.5)}}}i.maj(e),this.tr.maj(n.map(a=>a.quad),t);for(let a of this.bid){let o=a.userData,c=o.b.t>0?0:1;o.s+=(c-o.s)*Math.min(1,e*(c?5:16)),a.visible=o.s>.02,a.scale.setScalar(1.75*Math.max(.01,o.s)),a.rotation.y=t*1.9+o.b.s,a.position.y=o.b.y+Math.sin(t*2.4+o.b.s)*.09,o.h.material.opacity=.55+.2*Math.sin(t*5+o.b.s)}}gerbe(e,t,n,i,r,a){let o=this.coul[r]||this.coul.terre,c=Math.min(46,9+i*5)*this.den;for(let l=0;l<c;l++){let h=We()*6.28,u=(1.2+We()*2.2)*(.5+i*.11);k1(this.part,e,t,n,h,u,a,o,i)}}eclat(e,t,n,i,r=26){for(let a=0;a<r;a++){let o=We()*6.28,c=(We()-.2)*2.5,l=2+We()*4;this.part.jet(e,t,n,Math.cos(o)*l,c*2+1,Math.sin(o)*l,.1,.02,.35+We()*.4,1,i,2,3,2)}}confettis(e,t,n){let i=[[1,.1,.1],[.1,.4,1],[1,.85,.1],[.1,.8,.3],[1,.3,.8],[1,1,1]];for(let r=0;r<260;r++)this.part.jet(e+(We()-.5)*14,t+We()*3,n+(We()-.5)*14,(We()-.5)*5,1+We()*5,(We()-.5)*5,.06,.06,4+We()*2,1,i[r%6],1,1.8,1,t-20)}},k1=(s,e,t,n,i,r,a,o,c)=>s.jet(e,t+.1,n,Math.cos(i)*r+a[0]*.35,.5+We()*1.2,Math.sin(i)*r+a[2]*.35,.25,1.4+We()*1.4,.8+We()*.9,.3,o,0,-.1,2);var z1="varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0., 1.); }",Il=class{constructor(e){this.r=e,this.sc=new ai,this.cam=new ci(-1,1,1,-1,0,1),this.q=new lt(new oi(2,2),null),this.q.frustumCulled=!1,this.sc.add(this.q),this.w=this.h=0;let t=(n,i)=>new Ot({uniforms:i,vertexShader:z1,fragmentShader:n,depthTest:!1,depthWrite:!1,blending:ji});this.mD=t("uniform sampler2D t; uniform vec2 p; uniform float s; varying vec2 vU; vec3 g(vec2 o){ vec3 c = texture2D(t, vU + o * p).rgb; return min(c, vec3(40.)); } void main(){ vec3 a = g(vec2(-1,-1)) + g(vec2(1,-1)) + g(vec2(-1,1)) + g(vec2(1,1)); vec3 b = g(vec2(-2,0)) + g(vec2(2,0)) + g(vec2(0,-2)) + g(vec2(0,2)); vec3 c = a * .18 + b * .07; if (s > .5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(1.0, 2.4, l); } gl_FragColor = vec4(c, 1.); }",{t:{value:null},p:{value:new Ne},s:{value:0}}),this.mU=t("uniform sampler2D t, b; uniform vec2 p; uniform float k; varying vec2 vU; void main(){ vec3 c = vec3(0.); for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { float w = (i == 0 ? 2. : 1.) * (j == 0 ? 2. : 1.); c += texture2D(t, vU + vec2(i, j) * p).rgb * w; } gl_FragColor = vec4(c / 16. * k + texture2D(b, vU).rgb, 1.); }",{t:{value:null},b:{value:null},p:{value:new Ne},k:{value:.9}}),this.mF=t(`uniform sampler2D t, b; uniform vec4 uV; uniform vec2 uPx; uniform float uExpo, uSat, uFlou, uHalo, uVig, uGris, uFla; uniform vec3 uTe; varying vec2 vU;
 vec3 agx(vec3 v){ const mat3 A = mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104); v = A * max(v, vec3(1e-8)); v = clamp(log2(v), -12.47393, 4.026069); v = (v + 12.47393) / 16.5; vec3 x2 = v*v, x4 = x2*x2; v = 15.5*x4*x2 - 40.14*x4*v + 31.96*x4 - 6.868*x2*v + .4298*x2 + .1191*v - .00232; return v; }
 vec3 agxf(vec3 v){ const mat3 I = mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116); v = I * v; return clamp(v, 0., 1.); }
 void main(){ vec2 l = (vU - uV.xy) / uV.zw; vec2 ce = l - vec2(.5, .46); vec3 c = vec3(0.); float r2 = dot(ce, ce); if (uFlou > .01) { float w = 0.; float k = uFlou * smoothstep(.06, .42, r2) * .032; for (int i = 0; i < 7; i++) { vec2 q = clamp(l - ce * k * float(i), vec2(.002), vec2(.998)); c += texture2D(t, uV.xy + q * uV.zw).rgb; w += 1.; } c /= w; } else c = texture2D(t, vU).rgb;
  c += texture2D(b, vU).rgb * uHalo; c *= uExpo; c *= uTe; c = agx(c); float lu = dot(c, vec3(.2126, .7152, .0722)); c = pow(max(c, 0.), vec3(1.34)) * 1.10 ; lu = dot(c, vec3(.2126, .7152, .0722)); c = lu + uSat * (c - lu); c = agxf(c); c *= 1. - uVig * smoothstep(.18, .75, r2 * 1.35); c = mix(c, vec3(dot(c, vec3(.3,.59,.11))) * vec3(.92,.95,1.), uGris); c = mix(c, vec3(0.), uFla); float g = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453); c += (g - .5) / 200.; gl_FragColor = vec4(c, 1.); }`,{t:{value:null},b:{value:null},uV:{value:new tt(0,0,1,1)},uPx:{value:new Ne},uExpo:{value:1},uSat:{value:1.2},uFlou:{value:0},uHalo:{value:.5},uVig:{value:.24},uGris:{value:0},uFla:{value:0},uTe:{value:new k(1,1,1)}})}taille(e,t,n){if(e===this.w&&t===this.h&&n===this.ms)return;this.w=e,this.h=t,this.ms=n,this.rt&&this.rt.dispose(),(this.mips||[]).forEach(a=>a.dispose()),(this.ups||[]).forEach(a=>a.dispose()),this.rt=new Xt(e,t,{type:fn,samples:n,depthBuffer:!0,minFilter:st,magFilter:st}),this.mips=[],this.ups=[];let i=e,r=t;for(let a=0;a<6;a++){i=Math.max(2,i>>1),r=Math.max(2,r>>1);let o={type:fn,depthBuffer:!1,minFilter:st,magFilter:st};this.mips.push(new Xt(i,r,o)),a<5&&this.ups.push(new Xt(i,r,o))}}passe(e,t){this.q.material=e,this.r.setRenderTarget(t),this.r.render(this.sc,this.cam)}finir(e,t,n){let{mips:i,ups:r,mD:a,mU:o,mF:c,r:l}=this;if(l.setScissorTest(!1),n){let g=this.rt;i.forEach((m,d)=>{a.uniforms.t.value=g.texture,a.uniforms.p.value.set(1/g.width,1/g.height),a.uniforms.s.value=d===0?1:0,m.viewport.set(0,0,m.width,m.height),this.passe(a,m),g=m});let x=i[5];for(let m=4;m>=0;m--)o.uniforms.t.value=x.texture,o.uniforms.b.value=i[m].texture,o.uniforms.p.value.set(1/x.width,1/x.height),this.passe(o,r[m]),x=r[m];c.uniforms.b.value=x.texture}let h=c.uniforms;h.t.value=this.rt.texture,h.uHalo.value=n?.085:0,n||(h.b.value=this.rt.texture),h.uExpo.value=t.expo*1.42,h.uSat.value=1.26*t.sat,l.setRenderTarget(null);let u=l.domElement.width,f=l.domElement.height,p=l.getPixelRatio();l.setScissorTest(!0),l.autoClear=!1;for(let g of e){let x=Math.round(g.x*u),m=Math.round(g.y*f),d=Math.round((g.x+g.w)*u)-x,v=Math.round((g.y+g.h)*f)-m;l.setViewport(0,0,u/p,f/p),l.setScissor(x/p,m/p,d/p,v/p),h.uV.value.set(g.x,g.y,g.w,g.h),h.uFlou.value=g.flou||0,h.uFla.value=g.noir||0,h.uGris.value=g.gris||0,this.q.material=c,l.render(this.sc,this.cam)}l.setScissorTest(!1),l.autoClear=!0}};var so={argile:{mu:1.06,B:7,C:1.3,roul:.028,pous:"terre"},terre:{mu:1,B:6.2,C:1.26,roul:.036,pous:"terre"},sable:{mu:.87,B:4.6,C:1.16,roul:.062,pous:"sable"},plage:{mu:.93,B:5.2,C:1.2,roul:.046,pous:"sable"},dune:{mu:.8,B:4,C:1.12,roul:.08,pous:"sable"},herbe:{mu:.8,B:5.5,C:1.25,roul:.07,pous:"terre"},boue:{mu:.64,B:4.2,C:1.15,roul:.085,pous:"boue"},glace:{mu:.64,B:6.5,C:1.22,roul:.014,pous:"neige"},neige:{mu:.6,B:3.8,C:1.12,roul:.085,pous:"neige"},neige2:{mu:.74,B:5,C:1.18,roul:.04,pous:"neige"},caillou:{mu:.88,B:6,C:1.28,roul:.045,pous:"terre"}},Ll=(s,e,t,n,i)=>.5*(2*e+(-s+t)*i+(2*s-5*e+4*t-n)*i*i+(-s+3*e-3*t+n)*i*i*i);function gf(s){let e=s.points,t=e.length,n=[];for(let y=0;y<t;y++){let[_,S,w,b]=[e[(y-1+t)%t],e[y],e[(y+1)%t],e[(y+2)%t]],M=Math.hypot(w[0]-S[0],w[1]-S[1]),I=Math.max(4,Math.ceil(M/.5));for(let T=0;T<I;T++){let A=T/I;n.push([Ll(_[0],S[0],w[0],b[0],A),Ll(_[1],S[1],w[1],b[1],A),y+A])}}let i=[0],r=n.length;for(let y=1;y<=r;y++){let _=n[y-1],S=n[y%r];i.push(i[y-1]+Math.hypot(_[0]-S[0],_[1]-S[1]))}let a=i[r],o=Math.round(a),c=a/o,l=new Float64Array(o),h=new Float64Array(o),u=new Float64Array(o);for(let y=0,_=0;y<o;y++){let S=y*c;for(;i[_+1]<S;)_++;let w=(S-i[_])/(i[_+1]-i[_]||1),b=n[_],M=n[(_+1)%r];l[y]=rt(b[0],M[0],w),h[y]=rt(b[1],M[1],w);let I=M[2];I<b[2]&&(I+=t),u[y]=rt(b[2],I,w)}let f=(y,_,S=1)=>{let w=Math.ceil(_*3/S),b=[],M=0;for(let A=-w;A<=w;A++){let C=Math.exp(-.5*(A*S/_)**2);b.push(C),M+=C}let I=new Float64Array(y.length),T=y.length;for(let A=0;A<T;A++){let C=0;for(let E=-w;E<=w;E++)C+=y[((A+E)%T+T)%T]*b[E+w];I[A]=C/M}return I};l=f(l,s.douceur||3.5),h=f(h,s.douceur||3.5);let p=0,g=new Float64Array(o+1);for(let y=0;y<o;y++){let _=(y+1)%o;p+=Math.hypot(l[_]-l[y],h[_]-h[y]),g[y+1]=p}let x=p/o,m=new Float64Array(o),d=new Float64Array(o),v=new Float64Array(o);for(let y=0;y<o;y++){let _=(y-1+o)%o,S=(y+1)%o,w=l[S]-l[_],b=h[S]-h[_],M=Math.hypot(w,b)||1;m[y]=w/M,d[y]=b/M}for(let y=0;y<o;y++){let _=(y-1+o)%o,S=(y+1)%o,w=Math.hypot(l[S]-l[_],h[S]-h[_])||1;v[y]=(m[_]*-1*d[S]-d[_]*-1*m[S])/w}return{N:o,L:p,pas:x,x:l,z:h,tx:m,tz:d,k:f(v,3),u,flou:f}}var ro=6.6,ao=7,pf=(s,e=1.3)=>s<=0?0:s>=1?1:Math.pow(s,e);function mf(s){if(s<=0)return 1;if(s>=1)return 0;let e=.14,t=.76,n,i=1/(.5*e+(t-e)+.5*(1-t));if(s<e)n=.5*i*s*s/e;else if(s<t)n=.5*i*e+i*(s-e);else{let r=(1-s)/(1-t);n=1-.5*i*(1-t)*r*r}return 1-n}function H1(s,e){let t=s.h;switch(s.t){case"table":{let n=s.m??t*ro,i=s.p??10,r=s.r??t*ao;return e<0||e>n+i+r?0:e<n?t*pf(e/n,s.e):e<n+i?t:t*mf((e-n-i)/r)}case"double":{let n=s.m??t*ro,i=s.p??10,r=s.r??t*ao,a=s.fond??.45;if(e<0||e>n+i+r)return 0;if(e<n)return t*pf(e/n,s.e);if(e<n+i){let o=(e-n)/i;return t*rt(1,a,Math.sin(Math.PI*o)**.7)}return t*(s.h2??1)*mf((e-n-i)/r)}case"tremplin":{let n=Dl(s),{R:i,m:r,c:a,p:o,hr:c,r:l,bas:h}=n;return e<0||e>n.l?0:e<r?i-Math.sqrt(Math.max(0,i*i-e*e)):e<r+a?rt(t,h,ve(0,1,(e-r)/a)):e<r+o?rt(h,c,ve(0,1,(e-r-a)/(o-a))):c*mf((e-r-o)/l)}case"bosse":{let n=s.l??12;return e<0||e>n?0:t*.5*(1-Math.cos(2*Math.PI*e/n))}case"vagues":{let n=s.n,i=s.e;if(e<0||e>n*i)return 0;let r=Math.min(e,n*i-e)/i;return t*(.45+.55*ve(.6,2.6,r))*.5*(1-Math.cos(2*Math.PI*e/i))}case"marche":{let n=s.m??Math.abs(t)*3.6,i=s.p??30,r=s.r??30;return e<0||e>n+i+r?0:e<n?t*pf(e/n,s.e):e<n+i?t:t*(1-ve(0,1,(e-n-i)/r))}}return 0}function Dl(s){let e=(s.a??36)*Math.PI/180,t=(s.ar??25)*Math.PI/180,n=s.h/(1-Math.cos(e)),i=n*Math.sin(e),r=s.hr??s.h,a=1.235*r/Math.tan(t),o=s.p??24;return{a:e,R:n,m:i,c:2.4,p:o,hr:r,r:a,bas:s.h*(s.creux??.45),l:i+o+a}}function G1(s){let e=Math.abs(s.h);switch(s.t){case"tremplin":return Dl(s).l;case"table":case"double":return(s.m??e*ro)+(s.p??10)+(s.r??e*ao);case"bosse":return s.l??12;case"vagues":return s.n*s.e;case"marche":return(s.m??e*3.6)+(s.p??30)+(s.r??30)}return 0}var Nl=class{constructor(e,t){this.def=e;let n=this.A=gf(e),i=n.N;this.N=i,this.L=n.L,this.pas=n.pas;let r=this.taille=e.taille||640,a=this.maille=.5,o=this.G=Math.round(r/a)+1;this.demi=r/2;let c=4,l=Math.round(r/c)+4,h=new Float32Array(l*l);for(let A=0;A<l;A++)for(let C=0;C<l;C++)h[A*l+C]=e.relief((C-1)*c-r/2,(A-1)*c-r/2);this.naturel=(A,C)=>{let E=(A+r/2)/c+1,L=(C+r/2)/c+1,F=ce(Math.floor(E),1,l-3),z=ce(Math.floor(L),1,l-3),O=ce(E-F,0,1),j=ce(L-z,0,1),H=J=>{let se=(z+J)*l+F;return Ll(h[se-1],h[se],h[se+1],h[se+2],O)};return Ll(H(-1),H(0),H(1),H(2),j)};let u=e.points,f=u.length,p=new Float64Array(i),g=new Float64Array(i),x=new Float64Array(i),m=(A,C,E)=>{let L=u[(A%f+f)%f][2];return L&&L[C]!==void 0?L[C]:E};for(let A=0;A<i;A++){let C=Math.floor(n.u[A]),E=ve(0,1,n.u[A]-C);p[A]=rt(m(C,"l",e.largeur),m(C+1,"l",e.largeur),E),x[A]=rt(m(C,"y",0),m(C+1,"y",0),E),g[A]=this.naturel(n.x[A],n.z[A])+x[A]}this.w=n.flou(p,5);let d=n.flou(g,e.lissage||9),v=new Float64Array(i),y=n.flou(n.k,4),_=(A,C)=>{let E=0;for(let L=A-4;L<A+C+9;L+=2)E=Math.max(E,Math.abs(y[this.idx(L)]));return E};this.traits=[];let S=-1e9;for(let A of[...e.obstacles||[]].sort((C,E)=>C.u-E.u)){let C={...A};C.p&&C.t!=="tremplin"&&(C.p*=1.25);let E=null;for(let L=0;L<4;L++){let F=G1(C),z=this.sDeU(C.u),O=null;for(let j=-28;j<=28;j+=2){let H=z+j;if(H<S+9||H<24&&z<60&&H<z||H+F>this.L-34)continue;let J=_(H,F)+Math.abs(j)*6e-5;(!O||J<O.c)&&(O={c:J,s:H,l:F})}if(E=O&&{...O,o:{...C}},O&&O.c<(C.t==="vagues"?.032:.027))break;C.t==="vagues"?C.n=Math.max(3,C.n-1):(C.h*=.84,C.p&&(C.p*=.84),C.l&&(C.l*=.92))}E&&(this.traits.push({...E.o,s0:E.s,l:E.l,c:E.c}),S=E.s+E.l)}this.featA=A=>{let C=0;for(let E of this.traits){let L=A-E.s0;L<-this.L/2?L+=this.L:L>this.L/2&&(L-=this.L),L>-1&&L<E.l+1&&(C+=H1(E,L))}return C},this.yb=d,this.y=new Float64Array(i);for(let A=0;A<i;A++)this.y[A]=d[A]+this.featA(A*n.pas);let w=n.flou(n.k,6),b=new Float64Array(i),M=new Float64Array(i),I=e.devers??1,T=e.berme??1;for(let A=0;A<i;A++){let C=w[A];b[A]=I*ce(C*2.2,-.16,.16),M[A]=T*ce((Math.abs(C)-.012)*26,0,1.15)*Math.sign(C)}for(let A=0;A<i;A++){let C=1-.75*ce(Math.abs(this.y[A]-d[A])/.6,0,1);b[A]*=C,M[A]*=C}this.dev=n.flou(b,3),this.ber=n.flou(M,3),this.surfaceDe=e.surface,this.surfaceHors=e.hors,this.zones=(e.zones||[]).map(A=>({a:this.sDeU(A[0]),b:this.sDeU(A[1]),nom:A[2]})),this.remplir(t),this.ligne=null}sDeU(e){let t=this.def.points.length;e=(e%t+t)%t;let n=this.A.u,i=0,r=this.N-1;for(;i<r;){let a=i+r>>1;n[a]<e?i=a+1:r=a}return i*this.pas}idx(e){let t=Math.round(e/this.pas)%this.N;return t<0?t+this.N:t}enZone(e){for(let t of this.zones)if(t.a<=t.b?e>=t.a&&e<=t.b:e>=t.a||e<=t.b)return t;return null}interp(e,t){let n=t/this.pas,i=this.N;n=(n%i+i)%i;let r=Math.floor(n),a=n-r;return e[r]*(1-a)+e[(r+1)%i]*a}hPiste(e,t,n=!0){let i=this.N,r=e/this.pas;r=(r%i+i)%i;let a=Math.floor(r),o=r-a,c=(a+1)%i,l=m=>m[a]*(1-o)+m[c]*o,h=l(this.w)/2,u=l(this.yb)+this.featA(e<0?e+this.L:e>=this.L?e-this.L:e),f=l(this.dev),p=l(this.ber);u-=f*t;let g=p>0?-t:t,x=Math.abs(p);if(x>.01){let d=(g-(h-4.2))/4.2;d>0&&(u+=x*(d<1?d*d*(1.55-.55*d):Math.max(0,1-(d-1)*.9)))}if(n){let m=Math.abs(t),d=this.def.rugosite??1;u+=d*(.03*xt(e*.42,t*.55,5)+.018*xt(e*1.1,t*1.1,6))*(1-.6*ve(h-1,h+2,m)),u+=d*.016*Math.sin(t*2.4+1.3*xt(e*.05,3.3,8)*3)*(m<h?1:0),u+=d*.16*Math.exp(-(((m-h-.35)/.55)**2))*(.55+.45*xt(e*.25,t>0?1:9,12))}return u}remplir(e){let{G:t,maille:n,demi:i,N:r,A:a,pas:o}=this,c=this.H=new Float32Array(t*t),l=new Float32Array(t*t).fill(1e9),h=new Int16Array(t*t).fill(-1),u=new Float32Array(t*t).fill(1e9),f=new Int16Array(t*t).fill(-1),p=21,g=Math.ceil(p/n),x=45/o,m=_=>{for(let S=0;S<r;S++){let w=(a.x[S]+i)/n,b=(a.z[S]+i)/n,M=Math.max(0,Math.floor(w-g)),I=Math.min(t-1,Math.ceil(w+g)),T=Math.max(0,Math.floor(b-g)),A=Math.min(t-1,Math.ceil(b+g));for(let C=T;C<=A;C++)for(let E=M,L=C*t+M;E<=I;E++,L++){let F=((E-w)**2+(C-b)**2)*n*n;if(!_)F<l[L]&&(l[L]=F,h[L]=S);else if(F<u[L]){let z=Math.abs(S-h[L]);z>r/2&&(z=r-z),z>x&&(u[L]=F,f[L]=S)}}}};m(!1),m(!0);let d=this.S=new Uint8Array(t*t*4);this.dm=new Float32Array(t*t).fill(60),this.dist=new Float32Array(t*t);let v=this.def.fondu||9,y=this.def.bosses??1;for(let _=0,S=0;_<t;_++){let w=_*n-i;for(let b=0;b<t;b++,S++){let M=b*n-i,I=this.naturel(M,w)+y*(.1*xt(M*.16,w*.16,21)+.045*xt(M*.45,w*.45,22)),T=h[S];if(T<0){c[S]=I,this.dist[S]=9;continue}let A=oe=>{let Se=M-a.x[oe],le=w-a.z[oe],Le=Se*a.tx[oe]+le*a.tz[oe],gt=Se*a.tz[oe]-le*a.tx[oe];return[oe*o+Le,gt]},[C,E]=A(T),L=this.interp(this.w,C)/2,F=Math.abs(E),z=1-ve(L+.8,L+v,F),O,j=z;this.dm[S]=Math.sqrt(l[S]),O=this.hPiste(C,E)*z;let H=F/L;if(f[S]>=0){let[oe,Se]=A(f[S]),le=this.interp(this.w,oe)/2,Le=Math.abs(Se),gt=(1-ve(le+.8,le+v,Le))*ve(L-.2,L+3.2,F);O+=this.hPiste(oe,Se)*gt,j+=gt,H=Math.min(H,Le/le)}let J=(1-Math.min(1,z))**2+(j<.02?1:0)*.02;c[S]=(O+I*J)/(j+J),this.dist[S]=H;let se=.9*xt(C*.35,E>0?2:7,31)+.5*xt(M*.9,w*.9,32),ie=1-ve(L-.9+se*.9,L+.9+se*.9,F),_e=this.enZone((C%this.L+this.L)%this.L),K=Math.exp(-(((E-(this.lat?this.lat[T]:0))/(L*.55))**2))*(.6+.5*xt(C*.03,E*.6,33));K=K*.75+.25*(.5+.5*Math.sin(E*5+4*xt(C*.04,1,34)));let ae=0;if(_e){let oe=this.L,Se=((C-_e.a)%oe+oe)%oe,le=((_e.b-C)%oe+oe)%oe;ae=ve(0,7,Math.min(Se,le))}d[4*S]=ie*255,d[4*S+1]=ce(K,0,1)*255,d[4*S+2]=ae*(1-ve(L+1+se*2,L+4+se*2,F))*255,d[4*S+3]=ve(L-1.2,L+.4,F)*(1-ve(L+1.6,L+4.5+se*2,F))*255}}}dPiste(e,t){let n=this.G,i=Math.round((e+this.demi)/this.maille),r=Math.round((t+this.demi)/this.maille);return i<0||r<0||i>=n||r>=n?60:this.dm[r*n+i]}dBord(e,t){let n=this.G,i=Math.round((e+this.demi)/this.maille),r=Math.round((t+this.demi)/this.maille);if(i<0||r<0||i>=n||r>=n)return 55;let a=r*n+i,o=this.dm[a];return o>=59?55:o-o/Math.max(.05,this.dist[a])}hauteur(e,t){let n=this.G,i=(e+this.demi)/this.maille,r=(t+this.demi)/this.maille;i=ce(i,0,n-1.001),r=ce(r,0,n-1.001);let a=i|0,o=r|0,c=i-a,l=r-o,h=o*n+a,u=this.H,f=u[h]+(u[h+1]-u[h])*c,p=u[h+n]+(u[h+n+1]-u[h+n])*c;return f+(p-f)*l}normale(e,t,n,i=.3){let r=this.hauteur(e-i,t)-this.hauteur(e+i,t),a=this.hauteur(e,t-i)-this.hauteur(e,t+i),o=2*i,c=1/Math.hypot(r,a,o);return n[0]=r*c,n[1]=o*c,n[2]=a*c,n}surface(e,t,n){let i=this.G,r=ce(Math.round((e+this.demi)/this.maille),0,i-1),a=ce(Math.round((t+this.demi)/this.maille),0,i-1),o=4*(a*i+r),c=this.S[o]/255,l=this.S[o+2]/255,h=so[this.surfaceDe],u=so[this.surfaceHors],f=this.zones.length?so[this.zones[0].nom]:h,p=g=>{let x=h[g]+(f[g]-h[g])*l;return u[g]+(x-u[g])*c};return n.mu=p("mu"),n.B=p("B"),n.C=p("C"),n.roul=p("roul"),n.p=c,n.pous=c>.5?l>.5?f.pous:h.pous:u.pous,n}proche(e,t,n,i=14){let{N:r,A:a}=this,o=1e9,c=n;for(let l=-i;l<=i;l++){let h=((n+l)%r+r)%r,u=(a.x[h]-e)**2+(a.z[h]-t)**2;u<o&&(o=u,c=h)}return c}procheTout(e,t){let n=1e9,i=0;for(let r=0;r<this.N;r++){let a=(this.A.x[r]-e)**2+(this.A.z[r]-t)**2;a<n&&(n=a,i=r)}return i}point(e,t,n={}){let i=this.idx((e%this.L+this.L)%this.L),r=this.A,a=e-Math.round(e/this.pas)*this.pas;return n.x=r.x[i]+r.tx[i]*a+r.tz[i]*t,n.z=r.z[i]+r.tz[i]*a-r.tx[i]*t,n.tx=r.tx[i],n.tz=r.tz[i],n.i=i,n.y=this.hauteur(n.x,n.z),n}};var V1={epinette1:[.3,9],epinette2:[.26,7],sapin3:[.36,12],chene:[.36,7],erable:[.32,7],bouleau:[.2,8],olivier:[.28,3],nu:[.32,7],peuplier:[.34,14],pin:[.34,11],palmier1:[.26,6],palmier2:[.26,5],roche1:[.85,1.2],roche2:[.75,1.4],roche3:[1.05,.9],botte:[.5,.5,1],botte_ronde:[.7,1.25,1],pneus:[.38,.8,1],barriere:[.85,1,1],pub:[.9,.9,1],tour_lum:[.7,11],arche:[.6,7]},Fl=class{constructor(e){this.C=e,this.L={},this.r=Jn(e.def.id.length*97+e.def.id.charCodeAt(1)),this.sol=[],this.grille=new Map,this.occupe=[],this.foule=[],W1(this,e.def),this.indexer()}libre(e,t,n){for(let i of this.occupe)if((i[0]-e)**2+(i[1]-t)**2<(i[2]+n)**2)return!1;return!0}pose(e,t,n,i=0,r=1,a={}){let o=(a.y??this.C.hauteur(t,n))+(a.dy||0);(this.L[e]=this.L[e]||[]).push({x:t,y:o,z:n,ry:i,e:r,t:a.t,n:a.n}),a.place&&this.occupe.push([t,n,a.place]);let c=V1[e];return c&&!a.vide&&this.sol.push({x:t,z:n,r:c[0]*r,h:c[1]*r,mou:c[2]||0,t:e}),this}bord(e,t,n,i={}){let r=this.C.point(t,n);if(i.marge!==0&&this.C.dPiste(r.x,r.z)<this.C.w[r.i]/2+(i.marge??1.2))return this;let a=Math.atan2(r.tx,r.tz);return i.face&&(a+=n>0?-Math.PI/2:Math.PI/2),this.pose(e,r.x,r.z,a+(i.ry||0),i.e||1,i)}semis(e,t,n={}){let{C:i,r}=this,a=n.rayon||250,o=new Map,c=n.ecart||3,l=0,h=0;for(;h<t&&l<t*14;){l++;let u=(r()*2-1)*a,f=(r()*2-1)*a;if(n.dens&&r()>n.dens(u,f))continue;let p=i.dBord(u,f);if(p<(n.piste??11)-4.2||p>(n.max??999)||!this.libre(u,f,n.r||1.2))continue;let g=Math.floor(u/c),x=Math.floor(f/c),m=!0;for(let y=-1;y<=1&&m;y++)for(let _=-1;_<=1;_++){let S=o.get((g+y)*4096+x+_);if(S&&(S[0]-u)**2+(S[1]-f)**2<c*c){m=!1;break}}if(!m)continue;let d=i.hauteur(u,f);if(n.hMin!==void 0&&d<n.hMin||n.pente&&Math.abs(i.hauteur(u+1.5,f)-d)+Math.abs(i.hauteur(u,f+1.5)-d)>n.pente*3)continue;o.set(g*4096+x,[u,f]);let v=e[Math.floor(r()**(n.biais||1)*e.length)];this.pose(v,u,f,r()*6.283,rt(n.e0||.8,n.e1||1.25,r()),{dy:n.dy??-.06,n:r()}),h++}return this}indexer(){for(let e of this.sol){let t=Math.floor((e.x-e.r-1.5)/8),n=Math.floor((e.x+e.r+1.5)/8),i=Math.floor((e.z-e.r-1.5)/8),r=Math.floor((e.z+e.r+1.5)/8);for(let a=t;a<=n;a++)for(let o=i;o<=r;o++){let c=a*4096+o,l=this.grille.get(c);l||this.grille.set(c,l=[]),l.push(e)}}}autour(e,t){return this.grille.get(Math.floor(e/8)*4096+Math.floor(t/8))}};function W1(s,e){let{C:t,r:n}=s,i=t.L,r=t.A.flou(t.A.k,5),a=d=>t.w[t.idx(d)]/2,o=e.id,c=t.point(0,0);s.pose("arche",c.x,c.z,Math.atan2(c.tx,c.tz)+Math.PI,1,{vide:1,y:Math.min(t.hauteur(c.x+c.tz*10,c.z-c.tx*10),t.hauteur(c.x-c.tz*10,c.z+c.tx*10))});for(let d of[9.3,-9.3]){let v=t.point(0,d*(a(0)+2.7)/9.3);s.sol.push({x:v.x,z:v.z,r:.75,h:7,mou:1})}s.larche=(a(0)+2.7)/9.3,s.L.arche[0].ex=s.larche;let l=(()=>{let d=0;for(let v=0;v<t.N;v++)d+=t.A.k[v];return d>0?-1:1})();s.ext=l;let h=e.stands??1,u=l*h,f=(d,v,y,_,S,w={})=>{for(let b=0;b<S;b++){let M=rt(d,v,n()),I=rt(y,_,n()),T=t.point(M,I),A=T.i;if(t.dPiste(T.x,T.z)<t.w[A]/2+3.2||!s.libre(T.x,T.z,.3))continue;let C="spect"+(1+Math.floor(n()*4)),E=Math.atan2(t.A.x[A]-T.x,t.A.z[A]-T.z);s.pose(C,T.x,T.z,E+(n()-.5)*.8,.93+n()*.14,{n:n(),t:n()})}},p=(d,v,y,_="barriere",S=2.35)=>{for(let w=d;w<v;w+=S)s.bord(_,w,y,{ry:Math.PI/2,marge:1.6})};s.gens=f,s.clot=p;for(let[d,v]of[[22,0],[38,0]]){let y=u*(a(d)+10.5);s.bord("tribune",d,y,{face:1,place:8});let _=t.point(d,y),S=Math.atan2(_.tx,_.tz)+(y>0?-Math.PI/2:Math.PI/2),w=Math.cos(S),b=Math.sin(S),M=t.hauteur(_.x,_.z);for(let I=0;I<6;I++)for(let T=0;T<13;T++){if(n()<.22)continue;let A=-5.5+T*.92+(n()-.5)*.2,C=-I*.75-.02;s.pose("spect5",_.x+A*w+C*b,_.z-A*b+C*w,S+(n()-.5)*.3,.95+n()*.1,{y:M+.12+I*.42,n:n(),t:n()})}}s.bord("tour_chrono",4,-u*(a(0)+7),{face:1,place:3}),p(8,62,u*(a(20)+3.2)),p(-40+i,i-4,u*(a(i-10)+3.2)),f(9,60,u*(a(20)+4),u*(a(20)+6),46),f(i-42,i-4,u*(a(i-10)+4),u*(a(i-10)+8.5),52);for(let d=0;d<5;d++)s.bord("pub",12+d*9,-u*(a(20)+2.1),{ry:Math.PI/2*(u>0?-1:1)+Math.PI,n:d});for(let d=-3;d<9;d++)d!==0&&s.bord("drapeau",d*7+(d<0?i:0),-u*(a(0)+4.2),{n:n(),t:n()});let g=e.standsN??9;for(let d=0;d<g;d++){let v=i-24-d*11.5,y=u*(a(i-20)+16+5*n()),_=d%3===0?"camion":d%3===1?["tente_r","tente_b","tente_bl"][Math.floor(n()*3)]:n()<.5?"caravane":"tente_bl",S=t.point(v,y);if(!(t.dPiste(S.x,S.z)<t.w[S.i]/2+9||!s.libre(S.x,S.z,4.5))&&(s.bord(_,v,y,{face:1,ry:(n()-.5)*.2+0,place:5,n:n()}),n()<.7)){let w=t.point(v+5.5,y+u*9);t.dPiste(w.x,w.z)>t.w[w.i]/2+9&&s.libre(w.x,w.z,4)&&s.pose(["tente_r","tente_b","caravane"][Math.floor(n()*3)],w.x,w.z,Math.atan2(w.tx,w.tz)+Math.PI/2,1,{place:4.5,n:n()})}}for(let d=14;d<i-10;d+=9.5)for(let v of[1,-1]){let y=a(d)+1.9;Math.abs(d-0)<5||s.bord("jalon",d,v*y,{ry:n(),marge:1.3,e:.95})}let x=[];for(let d=0;d<t.N;d++){let v=Math.abs(r[d]);if(v>.034&&v>=Math.abs(r[(d+t.N-1)%t.N])&&v>Math.abs(r[(d+1)%t.N])){let y=d*t.pas;(!x.length||y-x[x.length-1].s>18)&&x.push({s:y,k:v,g:Math.sign(r[d])})}}s.virages=x;let m=e.mur||"botte";x.forEach((d,v)=>{let y=Math.min(24,.75/d.k);if(m==="botte")for(let _=d.s-y*.5;_<d.s+y;_+=1.12)d.k>.042&&s.bord("botte",_,-d.g*(a(d.s)+2.5),{ry:Math.PI/2+(n()-.5)*.12,marge:1.7});for(let _=-1;_<=1;_++)s.bord("pneus",d.s+_*1.6,d.g*(a(d.s)+1.35),{marge:.8,ry:n()*6});if(v%2===0)for(let _=0;_<3;_++)s.bord("pub",d.s-6+_*6.5,-d.g*(a(d.s)+4.4),{ry:Math.PI/2*(d.g>0?1:-1)+0,n:_+v,marge:3});else s.bord("voile",d.s,-d.g*(a(d.s)+4.6),{ry:n()*6,n:n(),t:n()});v%2&&f(d.s-10,d.s+12,-d.g*(a(d.s)+6),-d.g*(a(d.s)+10),16)}),[...t.sauts].sort((d,v)=>v.h-d.h).slice(0,e.freestyle?9:4).forEach((d,v)=>{let y=v%2?l:-l,_=d.f?e.fondu||9:0,S=a(d.slip)+_;p(d.slip-6+_,d.slip+20+_,y*(S+3.6)),f(d.slip-6+_,d.slip+20+_,y*(S+4.6),y*(S+9),e.freestyle?20:30),s.bord("voile",d.slip-2,-y*(a(d.slip)+2.8),{n:n(),t:n()}),s.bord("voile",d.slip-2,y*(a(d.slip)+2.8),{n:n(),t:n()})}),s[o]?s[o]():am[o]&&am[o](s,t)}var q1=(s,e,t,n=10)=>ve(e-n,e+n,s)*(1-ve(t-n,t+n,s)),mt=(s,e,t,n,i,r={})=>{s.C.dBord(t,n)<7+(r.place||3)*.35||!s.libre(t,n,(r.place||3)*.8)||s.pose(e,t,n,i,r.e||1,{place:6,...r})},am={loretta(s,e){let t=s.r;mt(s,"grange",-40,-20,.5,{place:13}),mt(s,"maison2",40,-30,-.5,{place:9}),mt(s,"grange",195,170,-2.2,{place:13}),mt(s,"maison1",-200,-150,.8,{place:9});for(let n=0;n<16;n++){let i=t()*6.28;mt(s,"botte_ronde",-15+Math.cos(i)*(18+40*t()),5+Math.sin(i)*(12+40*t()),t()*6,{place:1.5,dy:-.05})}s.semis(["chene","erable","chene","bouleau","pin"],620,{ecart:4.6,e0:.8,e1:1.45,piste:15,dens:(n,i)=>ve(-.05,.35,vt(n*.012,i*.012,3,7))*.5+ve(165,215,Math.hypot(n,i))}),s.semis(["buisson","buisson2"],330,{ecart:2.6,piste:9,dens:(n,i)=>.12+ve(0,.4,xt(n*.03,i*.03,8))}),s.semis(["roche1","roche2"],26,{e0:.5,e1:1.1,piste:10})},glenhelen(s,e){s.semis(["chaparral","chaparral","buisson2"],1500,{ecart:1.9,e0:.7,e1:1.6,piste:8.5,dens:(t,n)=>.25+ve(-.1,.4,xt(t*.02,n*.02,8))}),s.semis(["roche1","roche2","roche3"],260,{ecart:3,e0:.4,e1:1.9,piste:9.5,dens:(t,n)=>.2+ve(0,.4,xt(t*.03,n*.03,18))}),s.semis(["palmier1","palmier2"],34,{ecart:9,piste:13,dens:(t,n)=>ve(40,110,n)}),s.semis(["olivier","chene"],60,{ecart:7,e0:.8,e1:1.2,piste:14});for(let t=0;t<7;t++)mt(s,t%2?"caravane":"camion",-70+t*15,172+t%3*4,1.57+t%2*.2,{place:6})},pontdevaux(s,e){let t=s.r;mt(s,"eglise",60,222,3.4,{place:16}),mt(s,"eglise",-120,-215,.5,{place:16});for(let n=0;n<13;n++)mt(s,n%2?"maison1":"maison2",-150+n*21+t()*6,205+t()*26,3.14+(t()-.5)*.5,{place:8.5});for(let n=0;n<9;n++)mt(s,n%2?"maison2":"maison1",-185+n*13,-190-t()*30,(t()-.5)*.5,{place:8});for(let n of s.virages){let i=e.point(n.s-4,-n.g*(e.w[e.idx(n.s)]/2+8));e.dPiste(i.x,i.z)>11&&s.libre(i.x,i.z,1)&&s.pose("tour_lum",i.x,i.z,Math.atan2(e.A.x[i.i]-i.x,e.A.z[i.i]-i.z),1,{place:1.5})}for(let n=0;n<6;n++){let i=e.point(18+n*38,s.ext*-(e.w[e.idx(18+n*38)]/2+8));e.dPiste(i.x,i.z)>11&&s.libre(i.x,i.z,1)&&s.pose("tour_lum",i.x,i.z,Math.atan2(e.A.x[i.i]-i.x,e.A.z[i.i]-i.z),1,{place:1.5})}for(let n=0;n<90;n++){let i=n/90,r=-245+490*i;mt(s,"peuplier",r,-238+6*Math.sin(i*9),t()*6,{place:1.5,e:.85+t()*.35}),n%2&&mt(s,"peuplier",-246+5*Math.sin(i*7),-240+480*i,t()*6,{place:1.5,e:.85+t()*.35})}s.semis(["peuplier"],40,{ecart:6,piste:16,dens:(n,i)=>q1(n+i*.2,20,34,5)}),s.semis(["chene","erable","bouleau"],180,{ecart:5.5,e0:.75,e1:1.2,piste:16,dens:(n,i)=>ve(.05,.4,vt(n*.012,i*.012,3,17))*.5+ve(185,235,Math.hypot(n,i))}),s.semis(["buisson","buisson2"],220,{ecart:2.6,piste:9.5,dens:(n,i)=>.1+ve(0,.4,xt(n*.03,i*.03,8))})},touquet(s,e){let t=s.r;for(let n=0;n<11;n++)mt(s,n%3===1?"immeuble2":"immeuble1",-235+n*45+(t()-.5)*5,222+n%2*6,Math.PI,{place:12});for(let n=0;n<8;n++)mt(s,"maison2",-225+n*62,190+t()*6,Math.PI+(t()-.5)*.3,{place:8});for(let n=0;n<46;n++)mt(s,"cabine",-215+n*3.2,-6+16*Math.sin(n*.07)-34,Math.PI+(t()-.5)*.1,{place:1.2,t:t(),n:t()});mt(s,"phare_mer",205,165,0,{place:7}),s.semis(["oyat"],2300,{ecart:1.35,e0:.7,e1:1.5,piste:9,dens:(n,i)=>ve(-28,20,i)*(.35+ve(-.2,.3,xt(n*.05,i*.05,8)))}),s.semis(["olivier","buisson2","buisson"],170,{ecart:3.2,e0:.6,e1:1,piste:12,dens:(n,i)=>ve(35,90,i)*ve(-.1,.3,xt(n*.025,i*.025,9))}),s.semis(["pin"],90,{ecart:5,e0:.6,e1:.9,piste:14,dens:(n,i)=>ve(110,160,i)*.8});for(let n=0;n<14;n++){let i=12+n*14;s.bord("voile",i,-s.ext*-1*(e.w[e.idx(i)]/2+3),{n:t(),t:t()})}s.gens(60,190,(e.w[10]/2+5)*s.ext,(e.w[10]/2+13)*s.ext,110)},latuque(s,e){let t=s.r;mt(s,"chalet",150,118,-2.2,{place:8}),mt(s,"chalet",-40,30,.6,{place:8}),mt(s,"chalet",205,-110,-.9,{place:8}),s.semis(["erable","epinette1","bouleau","epinette2","sapin3","erable","pin"],1550,{ecart:3.5,e0:.75,e1:1.3,piste:11.5,dens:(n,i)=>.35+.75*ve(-.25,.25,vt(n*.014,i*.014,3,7))}),s.semis(["buisson","buisson2"],420,{ecart:2.2,piste:8.8,e0:.5,e1:1}),s.semis(["roche1","roche2","roche3"],130,{ecart:4,e0:.4,e1:1.6,piste:9.5})},merzouga(s,e){let t=s.r;mt(s,"kasbah",-94,-44,.25,{place:20});for(let n=0;n<8;n++){let i=n/8*6.28+.3;mt(s,"khaima",-94+Math.cos(i)*31,-44+Math.sin(i)*27,-i+1.57,{place:6})}for(let n=0;n<42;n++){let i=t()*6.28,r=22+t()*30;mt(s,t()<.6?"palmier1":"palmier2",-94+Math.cos(i)*r,-44+Math.sin(i)*r*.85,t()*6,{place:1.6,e:.8+t()*.5})}for(let n=0;n<9;n++)mt(s,"dromadaire",28+n*4.4,-48+3*Math.sin(n*.8),1.4+(t()-.5)*.3,{place:1.8,e:.95+t()*.12});for(let n=0;n<6;n++)mt(s,"dromadaire",-70+n*5,-12+t()*8,t()*6,{place:1.8});s.semis(["herbe2"],420,{ecart:2,e0:.6,e1:1.2,piste:8.5,dens:(n,i)=>ve(.05,.4,xt(n*.02,i*.02,8))}),s.semis(["roche3","roche1"],30,{e0:.3,e1:.9,piste:10}),s.semis(["chaparral"],90,{ecart:4,e0:.5,e1:1,piste:10,dens:(n,i)=>ve(.1,.4,xt(n*.02,i*.02,18))})},swingarm(s,e){let t=s.r;for(let n=0;n<26;n++){let i=t()*6.28,r=10+t()*34;mt(s,["caravane","camion","tente_r","tente_b","tente_bl","caravane"][n%6],95+Math.cos(i)*r*1.5,-118+Math.sin(i)*r,t()*6.28,{place:6})}for(let n=0;n<12;n++)mt(s,"voile",40+t()*120,-85-t()*60,t()*6,{place:1.5,n:t(),t:t()});s.semis(["roche1","roche2","roche3"],420,{ecart:2.6,e0:.4,e1:2,piste:13,dens:(n,i)=>.15+ve(0,.4,xt(n*.03,i*.03,18))}),s.semis(["chaparral"],260,{ecart:2.4,e0:.5,e1:1.1,piste:12,dens:(n,i)=>.1+ve(.05,.4,xt(n*.02,i*.02,8))}),e.sauts.forEach(n=>{for(let i of[1,-1])for(let r of[-9,-4.5,0])s.bord("drapeau",n.slip+r,i*(e.w[e.idx(n.slip)]/2+1.2),{n:t(),t:t(),marge:.6})})},valcourt(s,e){let t=s.r;mt(s,"chalet",-175,40,1.6,{place:8}),mt(s,"chalet",125,-20,-1.2,{place:8}),mt(s,"grange",-200,-140,.7,{place:13});for(let n of[[-120,110],[60,112],[150,60],[-10,-60]])e.dPiste(...n)>12&&s.pose("tour_lum",n[0],n[1],Math.atan2(-n[0],-n[1]),1,{place:1.5});s.semis(["epinette1","epinette2","sapin3","epinette1","nu"],900,{ecart:3.8,e0:.7,e1:1.3,piste:14,dens:(n,i)=>.9*ve(.02,.3,vt(n*.013,i*.013,3,7))+ve(195,228,Math.hypot(n,i))})}};var oo=class{constructor(e,t,n,i){this.q=e,this.C=t,this.r=Jn(i*7919+13),this.niveau=n,this.dec=(this.r()-.5)*1.6,this.decV=this.dec,this.t=0,this.tErr=2+this.r()*5,this.err=0,this.elan=1,this.bloque=0,this.dep=.02+this.r()*.22,this.tn=0,this.sens=1}agir(e,t){let{q:n,C:i}=this,r=i.ligne,a=i.N;this.t+=e;let o=Math.max(0,n.vit),c=n.i*i.pas;this.tErr-=e,this.tErr<0&&(this.tErr=3+this.r()*6,this.dec=(this.r()-.5)*(2.6-1.6*this.niveau),this.err=this.r()<.35*(1-this.niveau)+.04?-.1:(this.r()-.5)*.05);let l=this.dec,h=null;for(let ie of t.coureurs){let _e=ie.quad;if(_e===n||_e.horsJeu)continue;let K=(_e.i-n.i)*i.pas;if(K>i.L/2&&(K-=i.L),K<-i.L/2&&(K+=i.L),K>.6&&K<5+o*.55&&_e.vit<o+1.5){let ae=_e.d-n.d;Math.abs(ae)<1.9&&(!h||K<h.ds)&&(h={ds:K,dd:ae,b:_e})}else if(Math.abs(K)<2){let ae=_e.d-n.d;Math.abs(ae)<1.7&&(l-=Math.sign(ae||1)*.8)}}let u=i.w[n.i]/2-1.5,f=r.lat[n.i];if(h){if(this.tn<=0){let ie=h.b.d+2.2,_e=h.b.d-2.2;this.sens=ie>u?-1:_e<-u||Math.abs(ie-n.d)<Math.abs(_e-n.d)?1:-1,this.tn=1.2}l=h.b.d+this.sens*2.2-f}this.tn-=e,l=ce(l,-u-f,u-f),this.depart===void 0&&(this.depart=this.decV=n.d-f);let p=t.t<9?.9:3.2;this.decV+=ce(l-this.decV,-p*e,p*e);let g=4.2+o*.42,x=i.idx(c+g),m=ce(r.lat[x]+this.decV,-(i.w[x]/2-1.3),i.w[x]/2-1.3),d=i.A.x[x]+i.A.tz[x]*m-n.p[0],v=i.A.z[x]-i.A.tx[x]*m-n.p[2],y=n.f[0],_=n.f[2],S=Math.hypot(y,_)||1,w=-y/S,b=_/S,M=d*b+v*w,I=(d*y+v*_)/S,T=Math.atan2(M,I),A=Math.hypot(M,I),C=2*Math.sin(T)/ce(A,3,g*1.15),E=n.dmax||.5,L=n.cmd,F=C*1.12;if(o>5&&Math.abs(n.d)<i.w[n.i]/2+7&&Math.abs(T)<.8){let ie=n.i,_e=i.A,K=ce(r.lat[ie]+this.decV,-(i.w[ie]/2-1.2),i.w[ie]/2-1.2),ae=i.idx(c+5),oe=(r.lat[ae]-r.lat[ie])/5,Se=n.v[0]*_e.tz[ie]-n.v[2]*_e.tx[ie],le=n.v[0]*_e.tx[ie]+n.v[2]*_e.tz[ie];F=r.kap[i.idx(c+o*.2)]+ce(3.4*(K-n.d)+3.6*(oe*le-Se),-7,7)/(o*o)}let z=F*o*o/9.81;L.dir=ce((Math.atan(1.27*F)*1.06+z*.085)/E,-1,1);let O=i.idx(c+o*.22+1),j=(.805+.165*this.niveau+this.err-(t.t<13?.045:0))*this.elan,H=r.v[O]*j,J=null;for(let ie of i.sauts){let _e=ie.slip-c;_e<-i.L/2&&(_e+=i.L),_e>-1&&_e<(ie.f?66:26)&&(J=ie)}J&&(H=Math.max(Math.min(H*1.03,J.v*1.06),Math.min(r.v[O],J.v*(J.f?1:.93)))),Math.abs(T)>.5&&(H=Math.min(H,9)),h&&h.ds<3.2&&(H=Math.min(H,h.b.vit+.6));let se=H-o;if(L.gaz=n.air?.35:ce(.3+se*.55,0,1),L.frein=n.air?0:se<-1.2?ce((-se-1)*.28,0,1):0,L.frein&&(L.gaz=0),L.tang=0,L.drift=!1,n.air?(this.envieFig===null||this.envieFig===void 0)&&(this.envieFig=t.t>8&&!h&&this.r()<(i.def.freestyle?.55:.16)?[[1,0],[1,0],[-1,0],[0,1],[0,-1]][Math.floor(this.r()*5)]:[0,0]):(this.envieFig=null,L.figX=L.figY=0,L.figAge=9),n.air&&this.envieFig&&(L.figX=this.envieFig[0],L.figY=this.envieFig[1],L.figAge=0),L.nitro=!1,n.nitro>0&&n.tNitro<=0&&!h&&!n.air&&this.niveau>.1){let ie=!0;for(let _e=2;_e<58;_e+=6)if(r.v[i.idx(c+_e)]<o+4.5){ie=!1;break}ie&&this.r()<e*1.2&&(L.nitro=!0)}o<1.6&&t.etat==="course"&&!n.chute?this.bloque+=e:this.bloque=Math.max(0,this.bloque-e*2),this.bloque>2.2&&(this.bloque=0,t.replacer(n.coureur))}};function om(s){let{N:e,A:t,pas:n}=s,i=Math.max(1,Math.round(4/n)),r=Math.floor(e/i),a=[],o=[],c=[],l=[],h=[],u=new Float64Array(r);for(let T=0;T<r;T++){let A=T*i;a.push(t.x[A]),o.push(t.z[A]),c.push(t.tz[A]),l.push(-t.tx[A]),h.push(Math.max(.5,s.w[A]/2-1.9))}let f=T=>a[T]+c[T]*u[T],p=T=>o[T]+l[T]*u[T],g=T=>(T%r+r)%r;for(let T=0;T<500;T++)for(let A=0;A<r;A++){let C=g(A-2),E=g(A-1),L=g(A+1),F=g(A+2),z=(4*(f(E)+f(L))-f(C)-f(F))/6-a[A],O=(4*(p(E)+p(L))-p(C)-p(F))/6-o[A],j=z*c[A]+O*l[A];u[A]=ce(u[A]+1.4*(j-u[A]),-h[A],h[A])}let x=new Float64Array(e);for(let T=0;T<e;T++){let A=T/i,C=Math.floor(A)%r,E=A-Math.floor(A);x[T]=rt(u[C],u[(C+1)%r],E)}let m=t.flou(x,4),d=new Float64Array(e),v=new Float64Array(e);for(let T=0;T<e;T++)d[T]=t.x[T]+t.tz[T]*m[T],v[T]=t.z[T]-t.tx[T]*m[T];let y=new Float64Array(e),_=3;for(let T=0;T<e;T++){let A=(T-_+e)%e,C=(T+_)%e,E=d[T]-d[A],L=v[T]-v[A],F=d[C]-d[T],z=v[C]-v[T];y[T]=(L*F-E*z)/(Math.hypot(E,L)*Math.hypot(F,z)*.5*(Math.hypot(E,L)+Math.hypot(F,z))||1)}y=t.flou(y,3);let S=T=>{let A=s.enZone(T*n);return so[A?A.nom:s.surfaceDe]},w=t.flou(s.yb,4),b=new Float64Array(e);for(let T=0;T<e;T++)b[T]=(w[(T+4)%e]-2*w[T]+w[(T-4+e)%e])/(4*n)**2;let M=new Float64Array(e);for(let T=0;T<e;T++){let A=S(T),C=A.mu*eo*to*hi*.62*(1+1.1*Math.abs(s.dev[T])+.22*Math.min(1,Math.abs(s.ber[T]))),E=b[T];M[T]=Math.min(36,Math.sqrt(C/Math.max(Math.abs(y[T])-A.mu*.9*Math.min(0,E),1e-4)))}s.sauts=[];for(let T of s.traits)if(T.t==="tremplin"){let A=Dl(T),C=A.p+.3*A.r,E=A.hr*.8-T.h,L=Math.cos(A.a),F=2*L*L*(C*Math.tan(A.a)-E);T.v=ce(Math.sqrt(Wr*C*C/Math.max(.5,F)),12,27),T.slip=T.s0+A.m,T.f=A,s.sauts.push(T);for(let z=-A.m;z<3;z++){let O=s.idx(T.slip+z);M[O]=Math.min(M[O],T.v*1.05)}}else if(T.t==="table"||T.t==="double"){let A=T.m??T.h*ro,C=T.p??10,E=T.r??T.h*ao,L=s.idx(T.s0+A),F=(s.y[s.idx(T.s0+A-.6)]-s.y[s.idx(T.s0+A-1.8)])/1.2,z=Math.atan(F),O=C+E*.34,j=s.y[s.idx(T.s0+A+O)]-s.y[L],H=Math.cos(z),J=2*H*H*(O*Math.tan(z)-j),se=J>.5?Math.sqrt(Wr*O*O/J):30;T.v=ce(se,8,32),T.slip=T.s0+A,s.sauts.push(T);for(let ie=-4;ie<3;ie++){let _e=s.idx(T.slip+ie);M[_e]=Math.min(M[_e],T.v*1.05)}}else if(T.t==="vagues"){T.v=Math.sqrt(T.e)*4.6/Math.sqrt(Math.max(.5,T.h/.8));for(let A=-6;A<T.l;A++){let C=s.idx(T.s0+A);M[C]=Math.min(M[C],T.v)}}else if(T.t==="bosse"){T.v=17*Math.sqrt(T.l/12/Math.max(.5,T.h));for(let A=0;A<T.l;A++){let C=s.idx(T.s0+A);M[C]=Math.min(M[C],T.v)}}let I=Float64Array.from(M);for(let T=0;T<2;T++)for(let A=e-1;A>=0;A--){let C=S(A),E=(A+1)%e,L=C.mu*hi*.66*Math.sqrt(Math.max(.1,1-(I[E]**2*Math.abs(y[A])/(C.mu*eo*to*hi))**2));I[A]=Math.min(I[A],Math.sqrt(I[E]**2+2*L*n))}return s.ligne={lat:m,kap:y,v:I,vm:M,X:d,Z:v},s.lat=m,s.ligne}function bf(s){s.ligne||om(s);let e=s.def,t=(i,r,a)=>{let o=0;for(let c of s.traits){let l=i-c.s0;l>s.L/2&&(l-=s.L),l<-s.L/2&&(l+=s.L),l>-r&&l<c.l+a&&(o+=1+(l>-4&&l<c.l+1?6:0)+(l<0?(r+l)/r:0)*2)}return o},n=(i,r,a,o)=>{let c=s.sDeU(i),l=null;for(let h=-o;h<=o;h+=2){let u=(c+h+s.L)%s.L;if(u<22||u>s.L-16)continue;let f=0;for(let g=0;g<46;g+=5)f=Math.max(f,Math.abs(s.ligne.kap[s.idx(u+g)])*(1-g/90));let p=t(u,r,a)+Math.abs(h)*.012+f*16;(!l||p<l.c)&&(l={c:p,s:u})}return l?l.s:c};s.fleches=[];for(let[i,r]of e.fleches||[]){let a=n(i,34,7,34);if(s.fleches.some(h=>Math.abs(h.s-a)<40))continue;let o=s.w[s.idx(a)]/2-1.8,c=ce(r*.8+s.lat[s.idx(a)]*.35,-o,o),l=s.point(a,c);s.fleches.push({s:a,d:c,x:l.x,z:l.z,y:l.y,tx:l.tx,tz:l.tz})}s.bidons=[];for(let[i,r]of e.bidons||[]){let a=n(i,5,3,20),o=s.w[s.idx(a)]/2-1.2,c=ce(r,-o,o),l=s.point(a,c);s.bidons.push({s:a,d:c,x:l.x,z:l.z,y:l.y+.75,or:!1,t:0})}for(let[i,r,a]of e.bidonsOr||[]){let o=s.sDeU(i),c=null;for(let g of s.sauts){let x=Math.abs(g.slip-o);(!c||x<c.a)&&(c={a:x,o:g})}c&&c.a<90&&(o=c.o.slip+(c.o.p??10)*.55);let l=c&&c.o.f,h=1.5;if(l){let g=c.o.v*Math.sin(l.a),x=c.o.v*Math.cos(l.a);o=c.o.slip+x*g/11.5,h=null,c.y=s.y[s.idx(c.o.slip-.5)]+g*g/23+.6}let u=s.w[s.idx(o)]/2-1.4,f=ce(r,-u,u),p=s.point(o,f);s.bidons.push({s:o,d:f,x:p.x,z:p.z,y:h===null?c.y:p.y+h,or:!0,t:0,g:h===null?1:0})}return s}var X1={facile:{n:-.12,p:.91,el:1.35},normal:{n:.22,p:.97,el:1.25},difficile:{n:.95,p:1.045,el:.55}},Ul=class{constructor(e,t,n={}){this.C=bf(e),this.tours=n.tours||3,this.niveau=X1[n.niveau||"normal"],this.t=0,this.etat="grille",this.decompte=3.6,this.acc=0,this.evts=[],this.obst=n.obstacles||null;let i=this.r=Jn(n.graine||(Date.now()&65535)+1),r=t.length,a=Math.min(this.C.w[0]-2.6,(r-1)*1.95),o=n.grille||t.map((c,l)=>l);this.coureurs=t.map((c,l)=>{let h=new El(this.C,{aide:c.humain?c.aide??1:1,puissance:c.humain?1:this.niveau.p}),u=o[l];h.placer(this.C.L-5.5,-a/2+a*u/(r-1)),h.nitro=1;let f={...c,id:l,quad:h,prog:-5.5,tour:0,place:u+1,fini:0,temps:[],tTour:0,meilleur:0,tHors:0,tRep:0,mauvais:0,stats:{air:0,saut:0,derive:0,vmax:0,chutes:0,figures:0}};if(h.coureur=f,!c.humain){let p=ce(this.niveau.n+(i()-.5)*.3,-.3,1);f.pilote=new oo(h,this.C,p,l+1+(n.graine||0))}return f}),this.classement=[...this.coureurs].sort((c,l)=>c.place-l.place),this.finis=0}evt(...e){this.evts.push(e)}pas(e){this.acc+=Math.min(e,.1);let t=0;for(;this.acc>=qr&&t<30;)this.acc-=qr,t++,this.sous(qr,t);return t>=30&&(this.acc=0),this.regles(t*qr),t}sous(e,t){let n=this.coureurs,i=this.etat==="grille"||this.etat==="decompte";for(let r of n){let a=r.quad;if(r.pilote&&t%4===1&&r.pilote.agir(e*4,this),i){let o=a.cmd.gaz,c=a.cmd.frein,l=a.cmd.drift,h=a.cmd.nitro;a.cmd.gaz=0,a.cmd.frein=1,a.cmd.drift=!1,a.cmd.nitro=!1,a.vit=Math.max(a.vit,1.3),a.pas(e),a.regime+=(1800+7200*o-a.regime)*e*9,a.cmd.gaz=o,a.cmd.frein=c,a.cmd.drift=l,a.cmd.nitro=h}else a.pas(e)}if(t%2===0)for(let r=0;r<n.length;r++){let a=n[r].quad;if(!(a.invul>.5&&a.fant))for(let o=r+1;o<n.length;o++){let c=n[o].quad;if(c.invul>.5&&c.fant)continue;let l=Zp(a,c);l>1.5&&this.evt("choc",r,o,l)}}if(this.obst&&t%2===1)for(let r of n){let a=r.quad,o=this.obst.autour(a.p[0],a.p[2]);if(o)for(let c of o){let l=Qp(a,c.x,c.z,c.r,c.h,c.mou);l>1.2&&(this.evt("obstacle",r.id,c,l),l>9.5&&!c.mou&&a.invul<=0&&!a.chute&&a.tomber(l))}}}regles(e){if(e<=0)return;let{C:t}=this;if(this.etat==="grille"&&(this.etat="decompte"),this.etat==="decompte"){let i=Math.ceil(this.decompte);this.decompte-=e;let r=Math.ceil(this.decompte);if(r!==i&&r>=1&&r<=3&&this.evt("bip",r),this.decompte<=0){this.etat="course",this.evt("depart");for(let a of this.coureurs)a.pilote&&(a.quad.gazL=0)}}let n=this.etat==="course";n&&(this.t+=e);for(let i of this.coureurs){let r=i.quad,a=t.proche(r.p[0],r.p[2],r.i,12),o=a-r.i;o>t.N/2&&(o-=t.N),o<-t.N/2&&(o+=t.N);let c=t.A,l=r.p[0]-c.x[a],h=r.p[2]-c.z[a],u=l*c.tx[a]+h*c.tz[a];r.i=a,r.d=l*c.tz[a]-h*c.tx[a];let f=a*t.pas+ce(u,-1,1),p=f-(i.prog%t.L+t.L)%t.L;p>t.L/2&&(p-=t.L),p<-t.L/2&&(p+=t.L),i.prog+=p,i.s=f;for(let y of r.evts)y[0]==="figure"?this.figure(i,y[1]):this.evt(y[0],i.id,...y.slice(1)),y[0]==="reception"&&(i.stats.air+=y[1],y[3]>i.stats.saut&&(i.stats.saut=y[3]),y[1]>.55&&!r.chute&&this.recompense(i,Math.min(.5,.16*y[1]+.012*y[3]),"saut",y[3])),y[0]==="derive"&&(i.stats.derive+=y[1]),y[0]==="chute"&&i.stats.chutes++;if(r.evts.length=0,r.enDerive&&n&&Math.abs(r.d)<t.w[a]/2+1.5){let y=e*.24*ce(r.derive/.45,.5,1.4);this.recompense(i,y,"derive",r.tDerive)}if(i.stats.vmax=Math.max(i.stats.vmax,r.vit),!n)continue;i.fini||(i.tTour+=e);let g=Math.floor(i.prog/t.L);if(g>i.tour&&(i.tour=g,g>=1&&!i.fini&&(i.temps.push(i.tTour),(!i.meilleur||i.tTour<i.meilleur)&&(i.meilleur=i.tTour),this.evt("tour",i.id,g,i.tTour),i.tTour=0,g>=this.tours&&(i.fini=this.t,this.finis++,i.placeFin=this.finis,this.evt("arrivee",i.id,this.finis),i.humain&&(i.pilote=new oo(r,t,.35,77+i.id))))),!r.air&&r.tFleche<.55)for(let y of t.fleches){let _=r.p[0]-y.x,S=r.p[2]-y.z;Math.abs(_*y.tx+S*y.tz)<2.6&&Math.abs(_*y.tz-S*y.tx)<1.75&&(r.tFleche=.95,this.evt("fleche",i.id))}for(let y of t.bidons)if(y.t<=0){let _=r.p[0]-y.x,S=r.p[1]+.15-y.y,w=r.p[2]-y.z,b=y.g?2.6:1.5;if(_*_+w*w<b*b&&S>-1.9-1.6*(y.g||0)&&S<1.5+1.4*(y.g||0)){y.t=y.or?14:7;let M=r.nitro;r.nitro=Math.min(3,r.nitro+(y.or?3:1)),this.evt("bidon",i.id,y,r.nitro-M)}}let x=t.w[a]/2,m=Math.abs(r.d)>x+15||r.p[1]<t.y[a]-9,d=Math.abs(r.d)>x+5;i.tHors=m?i.tHors+e:d&&!r.air?i.tHors+e*.28:0,i.tFige=r.vitesse()<1.2&&!r.chute&&(r.cmd.gaz>.3||r.u[1]<.5)&&this.t>3?(i.tFige||0)+e:0,i.humain&&i.tFige>5&&!i.fini&&(i.tFige=0,this.replacer(i)),(r.chute>1.9||i.tHors>2.4)&&this.replacer(i);let v=r.v[0]*c.tx[a]+r.v[2]*c.tz[a];if(i.mauvais=v<-2.5&&r.vitesse()>3?i.mauvais+e:0,i.pilote&&!i.humain){let y=-1e9;for(let _ of this.coureurs)_.humain&&(y=Math.max(y,_.prog));if(y>-1e8){let _=i.prog-y,S=this.niveau.el,w=_>25?1-.085*S*ve(25,160,_):_<-20?1+.05*ve(20,140,-_)*(S>.8?1:1.2):1;i.pilote.elan+=(w-i.pilote.elan)*Math.min(1,e),r.puissance=this.niveau.p*(_<-30?1+.06*ve(30,150,-_):1)}}}for(let i of t.bidons)i.t>0&&(i.t-=e);if(this.classement.sort((i,r)=>i.fini&&r.fini?i.placeFin-r.placeFin:i.fini?-1:r.fini?1:r.prog-i.prog),this.classement.forEach((i,r)=>{i.place!==r+1&&(i.humain&&n&&!i.fini&&this.t>3&&this.evt("place",i.id,r+1,i.place),i.place=r+1)}),n){let i=this.coureurs.filter(r=>r.humain);(this.finis===this.coureurs.length||i.length&&i.every(r=>r.fini)||!i.length&&this.finis>=8)&&(this.tFin=(this.tFin||0)+e,this.tFin>4.2&&this.etat!=="fini"&&(this.etat="fini",this.terminer(),this.evt("fin")))}}figure(e,t){let n=["","","Double ","Triple ","Quadruple ","Quintuple "],r=t.map(([l,h])=>l==="spin"?360*h+"":(n[h]??h+" \xD7 ")+(l==="back"?"backflip":"frontflip")).join(" + ");r=r[0].toUpperCase()+r.slice(1);let a=0;for(let[l,h]of t)a+=(l==="spin"?.7:1)*h,e.stats.figures+=h;a=Math.min(3,a*(t.length>1?1.25:1));let o=e.quad,c=o.nitro;for(o.jauge+=a;o.jauge>=1&&o.nitro<3;)o.jauge-=1,o.nitro++;o.nitro>=3&&(o.jauge=Math.min(o.jauge,.999)),this.evt("figure",e.id,r+" !",o.nitro>c?"Nitro +"+(o.nitro-c):o.nitro>=3?"Nitro pleine":"")}recompense(e,t,n,i){let r=e.quad;r.nitro>=3&&r.jauge>=0&&(r.jauge=Math.min(r.jauge,.999),r.nitro>=3)||(r.jauge+=t,n==="saut"&&this.evt("beauSaut",e.id,i),r.jauge>=1&&(r.jauge-=1,r.nitro=Math.min(3,r.nitro+1),this.evt("jauge",e.id)))}replacer(e){let{C:t}=this,n=e.quad,i=n.i*t.pas,r=6;for(let o of t.traits){let c=i-o.s0;c>t.L/2&&(c-=t.L),c<-t.L/2&&(c+=t.L);let l=o.t==="tremplin";if(c>(l?-20:-6)&&c<o.l+1){i=o.s0-(l?24:15),r=l?12:6;break}}let a=ce(t.lat[t.idx(i)],-3,3);for(let o=0;o<4;o++){let c=t.point(i,a);if(!this.coureurs.some(l=>l!==e&&Math.hypot(l.quad.p[0]-c.x,l.quad.p[2]-c.z)<2.4))break;a+=a>0?-2.4:2.4}n.placer((i%t.L+t.L)%t.L,a,r),n.invul=2.2,n.fant=!0,e.tHors=0,e.mauvais=0,e.pilote&&(e.pilote.bloque=0),this.evt("replace",e.id)}terminer(){let e=this.C.L/Math.max(20,this.classement[0].meilleur||this.t);for(let t of this.classement)t.fini||(t.estime=this.t+(this.tours*this.C.L-t.prog)/e)}};var gs={basse:{nom:"Basse",px:.72,ms:0,ombre:1024,sol:.55,arbres:.55,herbe:0,foret:.35,part:.5,halo:!1,tex:512,pO:34,m:8},moyenne:{nom:"Moyenne",px:.9,ms:4,ombre:1536,sol:.85,arbres:.8,herbe:.6,foret:.7,part:.8,halo:!0,tex:1024,pO:46,m:12},haute:{nom:"Haute",px:1,ms:4,ombre:2048,sol:1.15,arbres:1.05,herbe:1,foret:1,part:1,halo:!0,tex:1024,pO:58,m:19},ultra:{nom:"Ultra",px:1,ms:4,ombre:4096,sol:1.7,arbres:1.6,herbe:1.5,foret:1.3,part:1.3,halo:!0,tex:1024,pO:78,m:40}},Xr=()=>new k,Ci=Xr(),Zi=Xr(),xf=Xr(),Ol=class{constructor(e){let t=this.r=new fl({canvas:e,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1});t.outputColorSpace=rn,t.toneMapping=Xn,t.shadowMap.enabled=!0,t.shadowMap.type=Us,t.shadowMap.autoUpdate=!1,t.info.autoReset=!1,this.canvas=e,this.tB=Vp(),this.img=new Il(t),this.ciel=new yl(this.tB),this.qual=gs.haute,this.circuit=null,this.ech=1,this.t=0}async charger(e){if(this.G)return;e&&e(.05,"Le garage");let[t,n]=await Promise.all([Qa("quad"),Qa("pilote")]);this.mod=rm(t,n),e&&e(.35,"Les d\xE9cors");let[i,r]=await Promise.all([Qa("decor"),Qa("arbres")]),a=h=>{let u={};h.scene.updateMatrixWorld(!0);for(let f of h.scene.children){let p=[];f.traverse(g=>{if(!g.isMesh)return;let x=g.geometry.clone();for(let m in x.attributes){let d=x.attributes[m];if(d.isInterleavedBufferAttribute||m==="position"||m==="normal"||m==="uv"){let v=new Float32Array(d.count*d.itemSize);for(let y=0;y<d.count;y++)for(let _=0;_<d.itemSize;_++)v[y*d.itemSize+_]=d.getComponent(y,_);x.setAttribute(m,new it(v,d.itemSize))}}if(x.applyMatrix4(g.matrixWorld),x.attributes.color&&x.attributes.color.itemSize===4){let m=x.attributes.color,d=new Float32Array(m.count*3);for(let v=0;v<m.count;v++)d[v*3]=m.getX(v),d[v*3+1]=m.getY(v),d[v*3+2]=m.getZ(v);x.setAttribute("color",new it(d,3))}p.push([x,g.material.name])}),u[f.name]=p}return u},o=a(i),c=a(r),l={};for(let h in c)l[h]=c[h][0][0];this.G={decor:o,arbres:l},e&&e(.7,"Le feuillage"),this.feu=Hp(await tf("feuillage"),{flip:!1,borne:!0,aniso:4}),e&&e(1,"Pr\xEAt")}vider(){this.sc&&(this.sol.liberer(),this.dec.liberer(),this.mach.forEach(e=>e.liberer()),this.eff.tH&&this.eff.tH.dispose(),this.sc.traverse(e=>{e.geometry&&e.geometry.dispose(),e.isSprite&&e.material.dispose()}),this.r.renderLists.dispose(),this.pubT.dispose(),this.lum&&this.lum.shadow.map&&this.lum.shadow.map.dispose(),this.sc=null,this.mach=[])}async monter(e,t,n){this.vider();let i=this.amb=Gp[e.id],r=this.qual,a=()=>new Promise(d=>setTimeout(d,0));n&&n(.05,"Terrassement"),await a(),(!this.C||this.C.def.id!==e.id)&&(this.C=bf(new Nl(e)),this.D=new Fl(this.C));let{C:o,D:c}=this;o.bidons.forEach(d=>d.t=0),n&&n(.35,"Terre, sable et cailloux"),await a();let l=[...new Set(i.sols)],h={};await Promise.all(l.flatMap(d=>[d+"_c",d+"_n"]).map(async d=>{h[d]=await(this.cacheT=this.cacheT||{},this.cacheT[d]||(this.cacheT[d]=tf(d)))}));let u={C:nf(i.sols.map(d=>h[d+"_c"]),r.tex),N:nf(i.sols.map(d=>h[d+"_n"]),r.tex)};n&&n(.55,"Soleil et ombres"),await a();let f=this.sc=new ai,p=this.ciel.regler(i,this.r);this.solDir=p.soleil,f.add(this.ciel.maille),f.environment=p.env,f.environmentIntensity=i.env*.8,f.fog=new ga(new ye().setRGB(...i.brume),i.densite),jn.uSoleil.value.copy(p.soleil),jn.uBrumeSol.value.setRGB(...i.sol.map(d=>d*.32*Math.min(1,i.force/4))),jn.uBrumeHaut.value=1/90,jn.uVent.value=e.id==="touquet"?1:.55;let g=this.lum=new Fs(new ye().setRGB(...i.sol),i.force);g.castShadow=!0,g.shadow.mapSize.set(r.ombre,r.ombre),g.shadow.bias=-6e-4,g.shadow.normalBias=.055;let x=r.pO;Object.assign(g.shadow.camera,{left:-x,right:x,top:x,bottom:-x,near:1,far:260}),g.shadow.radius=2,f.add(g,g.target),i.nuit>.4&&f.add(new Pa(9414872,5785656,.55));let m=qp(o,c,p.soleil);return this.sol=new Ml(o,i,u,m,this.tB,r),this.sol.u.uPrOmbre.value=r.pO*.95,f.add(this.sol.groupe),n&&n(.72,"Arbres et spectateurs"),await a(),this.pubT=Yp(e.nom),this.dec=new Tl(this.r,o,c,i,this.G,this.feu,r,this.pubT),f.add(this.dec.groupe),i.nuit>.4&&this.lampadaires(c,i),n&&n(.86,"Mise en grille"),await a(),this.mach=t.map(d=>{let v=new Cl(this.mod,Zt[d.couleur%Zt.length],String(d.num),d.nom,i);return v.seuil=r.m,f.add(v.g,v.pilR),v}),this.eff=new Pl(f,o,i,this.G,this.tB,r),this.cams=[],this.t=0,n&&n(.95,"Moteurs"),await a(),{C:o,D:c}}lampadaires(e,t){let n=e.L.tour_lum||[];this.lampes=n,this.pl=[];for(let i=0;i<4;i++){let r=new Ds(16769720,900,60,.8,.7,1.6);r.castShadow=!1,this.sc.add(r,r.target),this.pl.push(r)}}camera(e){return this.cams[e]||(this.cams[e]={c:new Wt(68,1,.12,2600),p:Xr(),vise:Xr(),dir:Xr(),ok:!1,mode:0,secousse:0,fov:68,rx:0,ry:0,noir:0})}suivre(e,t,n,i={}){let r=this.camera(e),a=this.C,o=this.mach[t.coureur.id],c=o.vol?xf.copy(o.vol.p):xf.set(...t.rp||t.p),l=t.vitesse();Ci.set(t.v[0],0,t.v[2]);let h=Zi.set(t.f[0],0,t.f[2]).normalize();if(l>3&&(t.fig||t.air&&r.enFig)?(r.enFig=!0,h.copy(Ci).normalize()):l>3&&Ci.dot(h)>0&&(r.enFig=!1,Ci.normalize(),h.lerp(Ci,.52).normalize()),!r.ok)r.dir.copy(h);else{let d=Math.min(1,n*(i.arriere!==r.arr?60:5.2));r.dir.lerp(h,d).normalize()}r.arr=i.arriere,r.rx+=((i.camX||0)-r.rx)*Math.min(1,n*8),r.ry+=((i.camY||0)-r.ry)*Math.min(1,n*8);let u=Ci.copy(r.dir);i.arriere&&u.negate(),r.fa=(r.fa||0)+((t.fig&&!i.arriere?.55*(r.cote=t.fig.axe==="y"?0:r.cote||1):0)-(r.fa||0))*Math.min(1,n*(t.fig?5:4)),Math.abs(r.fa)>.004&&u.applyAxisAngle(Zi.set(0,1,0),r.fa),Math.abs(r.rx)>.01&&u.applyAxisAngle(Zi.set(0,1,0),-r.rx*2.6);let f=r.mode;if(r.casque=f===2&&!t.chute,r.casque){let d=o.J.sommet;r.p.set(d.x,d.y-.1,d.z+.1).applyMatrix4(o.g.matrix),r.vise.set(t.f[0],t.f[1]-.08,t.f[2]),i.arriere&&r.vise.negate(),r.vise.applyAxisAngle(Zi.set(0,1,0),-r.rx*1.6+o.tete*.5),r.vise.multiplyScalar(10).add(r.p),r.c.up.set(t.u[0]*.7,t.u[1]*.7+.3,t.u[2]*.7).normalize()}else{let d=f?6.6:4.35,v=(f?2.55:1.78)+r.ry*1.6,y=t.fig?.5:t.tNitro>0||t.tFleche>0?.55:0;r.rec=rt(r.rec??0,y+l*.018,Math.min(1,n*3));let _=c.x-u.x*(d+r.rec),S=c.z-u.z*(d+r.rec),w=c.y+v-.15;r.yl=r.ok?rt(r.yl,w,Math.min(1,n*(t.air?5.5:9))):w,w=Math.max(r.yl,a.hauteur(_,S)+.75),r.p.set(_,w,S),Zi.set(c.x+u.x*3.4,c.y+.62+(t.air?-.25:0)+(f?.2:0),c.z+u.z*3.4),r.ok||r.vise.copy(Zi),r.vise.lerp(Zi,Math.min(1,n*14)),r.vise.y=rt(r.vise.y,Zi.y,.3),r.c.up.set(0,1,0)}r.secousse*=Math.exp(-n*7);let p=r.secousse+Math.max(0,l-20)*9e-4;r.ts=(r.ts||0)+n*38,r.c.position.copy(r.p),r.c.position.x+=Math.sin(r.ts*1.3)*p*.1,r.c.position.y+=Math.sin(r.ts*1.9+1)*p*.14,r.c.lookAt(r.vise),r.casque||r.c.rotateZ(-t.penche*.035*Math.min(1,l/12));let g=r.c.aspect||1.6,x=(r.casque?84:62)+Math.min(17,Math.max(0,l-8)*.62)+(t.tNitro>0||t.tFleche>0?9:0);r.fov+=(x-r.fov)*Math.min(1,n*4.5);let m=g>2.4?r.fov*.82:g<1.2?r.fov*1.12:r.fov;return Math.abs(r.c.fov-m)>.02&&(r.c.fov=m,r.c.updateProjectionMatrix()),r.ok=!0,r.flou=ce((l-21)/14,0,.75)+(t.tNitro>0||t.tFleche>0?.5:0),r.noir=Math.max(0,r.noir-n*2.8),t.chute>1.55&&(r.noir=Math.min(1,(t.chute-1.55)*4)),r}taille(e,t,n){let i=this.qual,r=i.px*this.ech*Math.min(n,1.5),a=e*t*r*r,o=52e5*(i===gs.ultra?1.6:1);a>o&&(r*=Math.sqrt(o/a));let c=Math.max(320,Math.round(e*r)),l=Math.max(200,Math.round(t*r));(c!==this.lw||l!==this.lh||this.msv!==i.ms)&&(this.lw=c,this.lh=l,this.msv=i.ms,this.r.setPixelRatio(1),this.r.setSize(c,l,!1),this.img.taille(c,l,i.ms))}dessiner(e,t){let{r:n,sc:i}=this;if(!i)return;this.t+=t,jn.uTemps.value=this.t,this.mach.forEach((c,l)=>jn.uQ.value[l].set(c.pos[0],c.pos[1],c.pos[2])),this.ciel.mat.uniforms.uTemps.value=this.t,n.info.reset();let r=this.img.rt;n.setRenderTarget(r),n.setScissorTest(!1),r.viewport.set(0,0,r.width,r.height),n.setClearColor(0,1),n.clear(!0,!0,!1),n.autoClear=!1;let a=this.lum,o=this.qual.pO;for(let c of e){let l=Math.round(c.x*r.width),h=Math.round(c.y*r.height),u=Math.max(1,Math.round((c.x+c.w)*r.width)-l),f=Math.max(1,Math.round((c.y+c.h)*r.height)-h),p=c.cam,g=u/f;Math.abs(p.aspect-g)>.001&&(p.aspect=g,p.updateProjectionMatrix()),p.updateMatrixWorld(),this.ciel.maille.position.copy(p.position),this.sol.vue(p),this.dec.vue(p),this.mach.forEach((w,b)=>{let M=Math.hypot(w.pos[0]-p.position.x,w.pos[1]-p.position.y,w.pos[2]-p.position.z);w.niveau(M*(p.fov/68));let I=c.casque&&c.q&&c.q.coureur.id===b,T=!I&&c.q&&c.q.coureur.id!==b&&M<2.9;w.pilR.visible=!I&&!T,w.g.visible=!T}),p.getWorldDirection(Ci),Ci.y=0,Ci.normalize();let x=Zi.copy(p.position).addScaledVector(Ci,o*.62);x.y=this.C.hauteur(x.x,x.z);let m=2*o/this.qual.ombre,d=xf.copy(this.solDir),v=new k(0,1,0).cross(d).normalize(),y=d.clone().cross(v),_=Math.round(x.dot(v)/m)*m-x.dot(v),S=Math.round(x.dot(y)/m)*m-x.dot(y);if(x.addScaledVector(v,_).addScaledVector(y,S),a.target.position.copy(x),a.position.copy(x).addScaledVector(this.solDir,130),a.target.updateMatrixWorld(),this.pl){let w=[...this.lampes].sort((b,M)=>(b.x-x.x)**2+(b.z-x.z)**2-((M.x-x.x)**2+(M.z-x.z)**2));this.pl.forEach((b,M)=>{let I=w[M];if(!I){b.visible=!1;return}b.position.set(I.x,I.y+10.8,I.z),b.target.position.set(I.x+Math.sin(I.ry)*11,I.y,I.z+Math.cos(I.ry)*11),b.target.updateMatrixWorld()})}n.shadowMap.needsUpdate=!0,r.viewport.set(l,h,u,f),r.scissor.set(l,h,u,f),r.scissorTest=!0,n.setRenderTarget(r),n.render(i,p)}r.scissorTest=!1,r.viewport.set(0,0,r.width,r.height),n.autoClear=!0,this.img.finir(e,this.amb,this.qual.halo)}};var Ws=(s,e,t,n,i,r,a=2)=>r*Math.exp(-Math.pow(((s-t)**2+(e-n)**2)/(i*i),a/2)),qs=.72,bs=(s,e)=>e.map(([t,n,i])=>[t*s*qs,n*s*qs,i]),Qi=[{id:"loretta",nom:"Loretta Lynn's Ranch",lieu:"Hurricane Mills, Tennessee",pays:"\xC9tats-Unis",drapeau:"us",tours:3,desc:"Le ranch o\xF9 se joue la finale du motocross am\xE9ricain. Terre rouge, herbe grasse, et les fameux \xAB Dix Commandements \xBB : dix bosses de suite.",largeur:10.5,surface:"argile",hors:"herbe",zoneNoms:"sable",difficulte:1,relief:(s,e)=>1.6*vt(s*.008,e*.008,3,3)+Ws(s,e,-60,-70,55,3.2)+Ws(s,e,130,10,60,2.4)+46*ve(255,520,Math.hypot(s*.9,e))*(.6+.5*vt(s*.006,e*.006,3,9)),points:bs(.8,[[-190,100,{l:16}],[-190,20,{l:16}],[-188,-70,{l:13}],[-170,-140],[-100,-178],[-15,-165],[35,-110],[15,-42],[-48,-8],[-92,40],[-62,96],[5,104],[75,100],[150,94],[212,62],[224,-5],[180,-58],[115,-70],[78,-116],[112,-172],[190,-190],[256,-146],[282,-45],[278,65],[240,152],[150,190],[35,194],[-90,198],[-165,185,{l:15}]]),obstacles:[{t:"table",u:4.12,h:1.7,p:9},{t:"bosse",u:5.95,h:.7,l:11},{t:"table",u:8.25,h:1.1,p:6},{t:"vagues",u:11,n:10,e:8.2,h:.45},{t:"table",u:19.35,h:1.5,p:8},{t:"table",u:22.15,h:2.5,p:13},{t:"table",u:25.12,h:1.8,p:8},{t:"table",u:26.05,h:2.2,p:11},{t:"bosse",u:27.05,h:.8,l:12}],zones:[[15.6,18.9,"sable"]],fleches:[[2.35,0],[7.4,-1.5],[13,2.2],[18.6,-2],[23.55,0],[27.55,2]],bidons:[[3.2,-3],[6.5,2],[10.6,0],[15.4,-2.5],[18.1,2.5],[21.2,0],[24.7,-2]],bidonsOr:[[22.33,2.8,3.4]]},{id:"glenhelen",nom:"Glen Helen",lieu:"San Bernardino, Californie",pays:"\xC9tats-Unis",drapeau:"us",tours:3,desc:"Le grand virage relev\xE9 \xAB Talladega \xBB, puis la mont\xE9e du mont Saint Helen. Soleil, poussi\xE8re et gros d\xE9nivel\xE9.",largeur:11.5,surface:"terre",hors:"caillou",difficulte:3,berme:1.25,devers:1.2,lissage:11,relief:(s,e)=>{let t=Ws(s,e,-92,-118,74,27,2.6)+Ws(s,e,205,-128,60,9.5)+Ws(s,e,20,5,46,5),n=Math.hypot(s,e-40);return t+2.2*vt(s*.01,e*.01,4,41)+105*ve(265,620,n)*ve(120,-60,e)*(.35+.9*zs(s*.0045,e*.0045,5,44))+26*ve(270,500,n)*(.4+.8*zs(s*.008,e*.008,4,45))},points:bs(.88,[[125,222,{l:17}],[45,224,{l:17}],[-60,222,{l:16}],[-155,208,{l:15}],[-222,165,{l:15}],[-240,98,{l:14}],[-200,48],[-135,45],[-98,5],[-100,-62],[-106,-128,{l:13}],[-74,-190,{l:14}],[2,-198,{l:14}],[48,-142],[60,-68],[104,-30],[166,-56],[196,-122],[240,-158],[278,-112],[276,-20],[252,62],[190,94],[112,74],[42,92],[28,142],[84,164],[168,156],[238,168],[232,212,{l:15}]]),obstacles:[{t:"bosse",u:2.2,h:.7,l:14},{t:"table",u:11.95,h:1.3,p:8},{t:"table",u:13.15,h:2.3,p:14},{t:"table",u:15.1,h:1.5,p:8},{t:"table",u:19.25,h:2.3,p:12},{t:"table",u:20.15,h:2.4,p:13},{t:"vagues",u:22.1,n:7,e:8.1,h:.49},{t:"table",u:26.02,h:1.7,p:8}],zones:[[21.8,24.6,"sable"]],fleches:[[2.8,3.5],[8.5,0],[12.85,2],[17.4,0],[21.1,-2],[27.6,0]],bidons:[[5.2,3],[7.6,-2.5],[10.6,0],[16.4,2.5],[18.5,-2],[24.6,1.5],[28.6,-2]],bidonsOr:[[13.42,-2.6,3.4]]},{id:"pontdevaux",nom:"12 Heures de Pont-de-Vaux",lieu:"Pont-de-Vaux, Ain",pays:"France",drapeau:"fr",tours:2,desc:"La grande endurance du quad, courue jusque dans la nuit. Une prairie plate, une longue ligne droite devant les stands, et \xE7a roule vite.",largeur:11.5,surface:"terre",hors:"herbe",difficulte:1,berme:.8,relief:(s,e)=>.7*vt(s*.01,e*.01,3,61)+16*ve(330,640,Math.hypot(s,e))*(.5+.7*vt(s*.005,e*.005,3,62)),points:bs(.82,[[-150,188,{l:17}],[-50,190,{l:17}],[60,190,{l:14}],[160,186],[238,172],[282,118],[258,52],[190,34],[140,80],[72,96],[28,50],[62,-6],[140,-26],[226,-34],[280,-88],[256,-166],[172,-194],[100,-154],[62,-98],[0,-84],[-38,-134],[-90,-184],[-180,-184],[-240,-132],[-228,-64],[-154,-36],[-84,-18],[-62,42],[-118,84],[-206,66],[-276,92],[-292,148],[-232,190,{l:14}]]),obstacles:[{t:"table",u:2.15,h:1.4,p:9},{t:"table",u:8.12,h:1.2,p:7},{t:"vagues",u:12.05,n:6,e:8.5,h:.51},{t:"table",u:15.15,h:1.7,p:9},{t:"table",u:18,h:1.1,p:6},{t:"table",u:21.1,h:2.1,p:12},{t:"bosse",u:24.15,h:.8,l:12},{t:"table",u:25.02,h:1.4,p:8},{t:"table",u:28.1,h:1.8,p:9},{t:"vagues",u:29.05,n:4,e:9,h:.54}],fleches:[[3.1,0],[7.4,2],[11.5,0],[17.5,-2],[22.3,0],[26.5,0],[30.6,2]],bidons:[[1.4,5],[5.6,-2.5],[9.6,2],[13.8,0],[19.6,2],[23.6,-2.5],[27.5,0]],bidonsOr:[[21.38,3,3.2]]},{id:"touquet",nom:"Le Touquet",lieu:"Pas-de-Calais, sur la Manche",pays:"France",drapeau:"fr",tours:2,desc:"La plus grande course de plage au monde. Une interminable ligne droite face \xE0 la mer, puis le retour par les dunes, dans le sable mou.",largeur:13,surface:"plage",hors:"dune",difficulte:2,berme:1.2,relief:(s,e)=>{let t=ve(-60,60,e+14*vt(s*.01,3,2,80));return-4.6*ve(-142,-222,e)+.25*vt(s*.02,e*.02,2,81)+t*(2.6+4.2*vt(s*.013,e*.013,4,82)+3.2*zs(s*.012,e*.012,3,83))*(1-.8*ve(205,260,e))+5*ve(215,260,e)},points:bs(.8,[[-205,-128,{l:20}],[-110,-132,{l:20}],[10,-134,{l:18}],[135,-130],[235,-118],[292,-70],[282,0],[220,32],[160,2],[98,-28],[42,8],[66,68],[136,96],[210,108],[250,160],[205,205],[120,188],[42,158],[-34,176],[-102,212],[-180,192],[-202,128],[-134,88],[-66,66],[-54,4],[-110,-30],[-184,4],[-250,50],[-308,10],[-312,-68],[-278,-118,{l:17}]]),obstacles:[{t:"bosse",u:2.05,h:1,l:16},{t:"table",u:3.05,h:1.9,p:10},{t:"table",u:6.95,h:1.3,p:7},{t:"vagues",u:8.1,n:5,e:9,h:.54},{t:"table",u:12,h:1.6,p:9},{t:"table",u:16.05,h:2,p:10},{t:"table",u:18.1,h:1.6,p:8},{t:"vagues",u:22.05,n:5,e:9.5,h:.57},{t:"table",u:25.1,h:1.5,p:8},{t:"bosse",u:26.1,h:.9,l:14}],zones:[[10.5,24,"sable"]],fleches:[[2.6,-4],[5.6,0],[9.6,2],[13.6,0],[17.4,0],[21.6,-2],[27.6,0]],bidons:[[1.7,5],[4.4,-3],[7.6,2.5],[11.5,0],[15.4,-2.5],[20.5,2.5],[24.5,0],[29.4,2]],bidonsOr:[[16.3,3,3.3]]},{id:"latuque",nom:"12 Heures de La Tuque",lieu:"Haute-Mauricie, Qu\xE9bec",pays:"Canada",drapeau:"qc",tours:2,desc:"La plus grosse course hors route au Canada, chez nous en Mauricie. Du sable, des \xAB moguls \xBB, et la for\xEAt en plein automne.",largeur:10,surface:"terre",hors:"herbe",difficulte:2,berme:1.2,relief:(s,e)=>4.2*vt(s*.009,e*.009,4,101)+Ws(s,e,-160,-120,62,8)+Ws(s,e,10,120,58,6.5)+95*ve(270,640,Math.hypot(s,e))*(.35+.75*zs(s*.004,e*.004,4,104)),points:bs(.82,[[256,108,{l:15}],[258,30,{l:15}],[250,-62],[208,-138],[130,-172],[52,-150],[8,-92],[-46,-70],[-94,-112],[-100,-184],[-166,-226],[-238,-188],[-250,-106],[-196,-50],[-134,-18],[-122,48],[-176,92],[-246,122],[-250,194],[-184,238],[-100,222],[-56,162],[-24,100],[38,66],[106,42],[146,86],[122,148],[68,186],[80,240],[148,262],[226,236],[254,178,{l:14}]]),obstacles:[{t:"bosse",u:1.4,h:.8,l:13},{t:"table",u:3.05,h:1.6,p:8},{t:"table",u:5.02,h:1.3,p:6},{t:"table",u:8.02,h:1.4,p:7},{t:"table",u:11.02,h:1.9,p:10},{t:"vagues",u:13.02,n:7,e:8.2,h:.49},{t:"table",u:16.05,h:1.4,p:7},{t:"table",u:19.1,h:2.1,p:11},{t:"table",u:21.05,h:1.4,p:7},{t:"vagues",u:22.85,n:5,e:8.4,h:.5},{t:"table",u:26.02,h:1.2,p:6},{t:"table",u:28.95,h:1.4,p:7}],zones:[[12.4,16.2,"sable"]],fleches:[[1.95,0],[4.6,2],[9.5,0],[12.5,-2],[17.4,0],[20.4,0],[24.6,-2],[30.4,0]],bidons:[[2.6,-2.5],[6.5,2],[10.5,-2],[14.6,2],[18.5,0],[23.9,2],[27.6,0],[30,-2.5]],bidonsOr:[[19.38,2.6,3.3]]},{id:"merzouga",nom:"Merzouga",lieu:"Dunes de l\u2019Erg Chebbi",pays:"Maroc",drapeau:"ma",tours:2,desc:"Les grandes dunes orange o\xF9 s\u2019entra\xEEnent les pilotes du Dakar. Des cr\xEAtes \xE0 franchir \xE0 l\u2019aveugle et du sable qui avale les roues.",largeur:13,surface:"sable",hors:"dune",difficulte:3,berme:.7,devers:.8,lissage:10,relief:(s,e)=>{let t=s*.86+e*.5,n=-s*.5+e*.86,i=l=>{let h=l-Math.floor(l);return h<.7?ve(0,1,h/.7):1-ve(0,1,(h-.7)/.3)},r=t*.0125+.75*vt(s*.006,e*.006,3,121),a=.35+.65*ve(-.35,.45,vt(s*.007+9,e*.007,2,122)),o=ve(60,130,Math.hypot(s+130,e+62)),c=Math.hypot(s,e);return(8.6*i(r)*a+2*i(n*.03+.6*vt(s*.011,e*.011,2,123))*a)*(.15+.85*o)+78*ve(270,700,c)*(.25+.75*i(t*.0042+.5*vt(s*.003,e*.003,3,124)))*(.5+.5*ve(-.4,.3,vt(s*.003,e*.003,2,126)))},points:bs(.86,[[-175,-178,{l:20}],[-90,-182,{l:20}],[10,-184,{l:15}],[108,-172],[176,-122],[186,-44],[234,14],[264,94],[216,160],[136,160],[88,100],[62,32],[0,8],[-50,56],[-34,124],[10,178],[-14,236],[-92,248],[-160,200],[-162,122],[-212,70],[-270,20],[-284,-66],[-262,-144,{l:16}]]),obstacles:[{t:"table",u:2,h:1.7,p:9},{t:"table",u:4.1,h:1.6,p:8},{t:"table",u:6.1,h:1.9,p:10},{t:"vagues",u:9.95,n:5,e:10,h:.6},{t:"table",u:13.05,h:1.4,p:8},{t:"table",u:18.02,h:2,p:10},{t:"vagues",u:20.1,n:4,e:11,h:.66},{t:"table",u:21.1,h:1.7,p:9}],fleches:[[2.75,0],[5.5,0],[8.5,0],[11.6,-2],[14.6,0],[17.5,2],[19.6,0],[22.6,0]],bidons:[[1.6,4],[3.6,-3],[7.5,2.5],[10.8,0],[12.5,2.5],[15.6,-2],[18.8,0],[23.4,-3]],bidonsOr:[[18.28,-3,3.4]]},{id:"valcourt",nom:"Grand Prix de Valcourt",lieu:"Cantons-de-l\u2019Est, Qu\xE9bec",pays:"Canada",drapeau:"qc",tours:3,desc:"L\u2019ovale de glace, en pneus \xE0 clous, avec un d\xE9tour par les bosses de neige du snocross. La glisse, la vraie.",largeur:13,surface:"glace",hors:"neige",difficulte:2,berme:.9,devers:1.1,relief:(s,e)=>1.6*vt(s*.008,e*.008,3,141)+60*ve(270,640,Math.hypot(s,e))*(.3+.75*vt(s*.004+3,e*.004,4,143)+.3),points:bs(.95,[[-70,158,{l:18}],[30,160,{l:18}],[125,154,{l:16}],[200,116,{l:16}],[230,36,{l:15}],[208,-50],[140,-100],[50,-112],[-28,-98],[-56,-48],[-16,-10],[52,-4],[98,34],[74,84],[8,90],[-50,62],[-104,14],[-130,-52],[-178,-94],[-238,-72],[-256,10,{l:15}],[-230,96,{l:16}],[-162,148,{l:17}]]),obstacles:[{t:"bosse",u:7.15,h:.7,l:14},{t:"table",u:10.2,h:1.5,p:8},{t:"table",u:13.05,h:1.7,p:9},{t:"vagues",u:15.05,n:5,e:9,h:.54},{t:"table",u:16.05,h:1.2,p:7}],zones:[[8.4,17.6,"neige2"]],fleches:[[1.7,0],[6.5,0],[9.6,0],[12.5,0],[14.7,2],[18.4,0],[21.5,0]],bidons:[[2.8,-3],[4.6,3],[7.8,0],[11.7,2.5],[15.7,0],[17.4,-2],[20.4,3]],bidonsOr:[[13.35,2.8,3.1]]},{id:"swingarm",nom:"Swingarm City",lieu:"Factory Butte, Utah",pays:"\xC9tats-Unis",drapeau:"us",tours:2,freestyle:1,desc:"Le d\xE9sert gris o\xF9 les pros viennent chercher les plus gros sauts. Six m\xE9ga tremplins courb\xE9s, jusqu'\xE0 dix m\xE8tres de haut : le temps d'un quadruple backflip, et m\xEAme d'un quintuple.",largeur:15,surface:"terre",hors:"caillou",difficulte:2,berme:1.4,devers:1.3,lissage:14,fondu:12,rugosite:.7,bosses:.8,relief:(s,e)=>{let t=s*qs,n=e*qs,i=ve(150,105,Math.abs(t+5))*ve(-12,30,n)*ve(150,105,n),r=ve(238,275,Math.max(Math.abs(t),Math.abs(n))),a=zs(t*.022,n*.022,4,161),o=(c,l,h,u)=>{let f=Math.hypot(t-c,n-l)+10*vt(t*.02,n*.02,3,162),p=f/h;return u*(.42*ve(1.9,.62,p)+.58*ve(.62,.5,p))};return(.5*vt(t*.02,n*.02,3,163)+i*(3+10*a)+r*(4+26*a)+40*ve(330,640,Math.hypot(t,n))*zs(t*.006,n*.006,4,164)+o(470,90,105,150)+o(-420,-330,80,78)+o(-350,420,90,62))/.86},points:bs(1/qs,[[-128,185,{l:18}],[-60,185,{l:18}],[20,185,{l:17}],[100,185,{l:16}],[160,184],[196,172],[207,138],[207,90],[207,40],[206,-2],[194,-36],[160,-48],[110,-49],[60,-49],[22,-52],[-2,-72],[-6,-112],[-14,-152],[-42,-174],[-90,-177],[-140,-177],[-182,-172],[-206,-150],[-211,-110],[-212,-60],[-212,-10],[-212,45],[-212,95],[-209,140],[-194,174],[-165,185,{l:17}]]),obstacles:[{t:"tremplin",u:2.45,h:10,a:47,p:40,hr:12.5,ar:20},{t:"tremplin",u:6.2,h:6.6,a:42,p:38,hr:10,ar:19},{t:"tremplin",u:11.3,h:6.6,a:42,p:38,hr:10,ar:19},{t:"tremplin",u:18.5,h:6.6,a:42,p:38,hr:10,ar:19},{t:"tremplin",u:21.8,h:6.6,a:42,p:38,hr:10,ar:19},{t:"tremplin",u:25.7,h:6.6,a:42,p:35,hr:10,ar:19}],fleches:[[9.4,0],[15.6,0],[28.6,0]],bidons:[[4.6,-3],[9,3],[10.7,-3],[14.6,3],[17.4,-3],[20.9,3],[28,-3]],bidonsOr:[[1.5,0,0],[12.2,0,0],[25.6,0,0]]}];for(let s of Qi){let e=s.relief;s.relief=(t,n)=>.86*e(t/qs,n/qs),s.taille=512}var jr=Qi.filter(s=>!s.freestyle);var vf={a:0,b:1,x:2,y:3,lb:4,rb:5,back:8,start:9,ls:10,rs:11,haut:12,bas:13,gauche:14,droite:15},j1={a:0,b:1,x:2,y:3,lb:4,rb:5,back:6,start:7,ls:9,rs:10},cm={},co=(s,e)=>s[e]?typeof s[e]=="object"?s[e].value:s[e]:0,K1=(s,e)=>s[e]?typeof s[e]=="object"?s[e].pressed||s[e].value>.5:s[e]>.5:!1;function J1(s){let e=s.index+"|"+s.id;return cm[e]||(cm[e]={vu:{},conv:{},z:{},d23:!1,v23:!1,v45:!1,hid:!1,hidb:!1,gB:!1,p6:!1,p7:!1,r6:0,r7:0,tMi:0,tNul:0,dP:null,dm:0,dM:0,sN:0,prec:null,tF:0,tS:0,sB:!1,t45:0,t67:0,s45:!1,p4:!1,p5:!1,c45:0})}function Y1(s,e){let t=s.axes.length;return!(s.mapping==="standard")&&t>=6?{nom:"brute",rx:3,ry:4,lt:{a:2},rt:{a:5},B:j1,croix:t>=8?[6,7]:null}:t>=8&&!e.d23?{nom:"Firefox Bluetooth",...e.hidb?{rxb:6,ryb:7}:{rx:4,ry:5},lt:{a:7},rt:{a:6},B:vf}:t>=6?{nom:"Firefox",rx:2,ry:3,lt:{a:4,b:6},rt:{a:5,b:7},B:vf}:{nom:"standard",rx:2,ry:3,lt:{b:6},rt:{b:7},B:vf}}function lm(s,e,t,n){let i=s.a;if(i!==void 0&&i<e.length){let r=e[i]||0;if(r!==0&&(n.vu[i]=!0),n.vu[i])return r<-.02?n.conv[i]="pm":r===0&&n.conv[i]!=="pm"?(n.z[i]=(n.z[i]||0)+1,n.z[i]>=3&&(n.conv[i]="zu")):n.z[i]=0,n.conv[i]==="zu"?Math.max(0,r):(r+1)/2}return s.b!==void 0?co(t,s.b):0}function $1(s,e,t,n){if(((s[2]||0)!==0||(s[3]||0)!==0)&&(t.v23=!0),s.length<8)return;let i=s[4]||0,r=s[5]||0,a=s[6]||0,o=s[7]||0,c=co(e,6)||0,l=co(e,7)||0;(i||r)&&(t.v45=!0),c&&!t.p6&&(t.p6=!0,t.r6=c),l&&!t.p7&&(t.p7=!0,t.r7=l),t.t45=i<=-.98&&r<=-.98?t.t45+n:0,t.t67=a<=-.98&&o<=-.98?t.t67+n:0,i&&(t.p4=!0),r&&(t.p5=!0),(Math.abs(i)>.5||Math.abs(r)>.5)&&(t.s45=!0),t.c45=t.s45&&t.p4&&t.p5&&Math.abs(i)<.25&&Math.abs(r)<.25?t.c45+n:0;let h=t.p6||t.p7,u=t.p6&&t.p7,f=!t.v23&&!t.v45,p=l-c,g=h&&Math.abs(o-p)<.06,x=(v,y)=>v>.5-y&&v<.5+y;t.tMi=f&&u&&x(c,.06)&&x(l,.06)?t.tMi+n:0,t.tNul=h&&c<.02&&l<.02?t.tNul+n:0,!g||t.dP===null||Math.abs(p-t.dP)>.34?(t.sN=0,t.dm=t.dM=p):(t.sN++,t.dm=Math.min(t.dm,p),t.dM=Math.max(t.dM,p)),t.dP=p,t.tS=f&&u&&x(c,.1)&&x(l,.1)&&a<=-.98&&o<=-.98?t.tS+n:0,t.tS>.1&&(t.sB=!0),(!t.hidb&&t.sN>=3&&t.dM-t.dm>.35||t.tNul>(t.hidb?1.2:u?.5:.3))&&(t.gB=!0),t.tF=t.prec&&c===t.prec[0]&&l===t.prec[1]&&f&&u&&x(c,.04)&&x(l,.04)?t.tF+n:0,t.prec=[c,l],(t.sB||t.tF>1)&&(t.gB=!1);let m=Math.abs(a)>.04&&Math.abs(a)<.96,d=Math.abs(o)>.04&&Math.abs(o)<.96&&!g;t.v23||t.gB?(t.d23=!0,t.hid=t.hidb=!1):(t.v45?t.hidb=!1:(t.sB||t.tF>1||t.tMi>.1||t.hid&&h||u&&t.r6>.3&&t.r6<.7&&t.r7>.3&&t.r7<.7)&&(t.hidb=!0),t.t67>.25||t.hidb?(t.hid=!0,t.d23=!1):!t.d23&&!t.hid&&(m||d||t.c45>.4?t.hid=!0:t.t45>1&&(t.d23=!0)))}function Z1(s,e){let t=s.axes,n=s.buttons,i=J1(s);$1(t,n,i,e||.016);let r=Y1(s,i),a=r.B,o={idx:s.index,nom:s.id,profil:r.nom,lx:t[0]||0,ly:t[1]||0,rx:0,ry:0};r.rxb!==void 0?(o.rx=i.p6?ce(2*co(n,6)-1,-1,1):0,o.ry=i.p7?ce(2*co(n,7)-1,-1,1):0):(o.rx=t[r.rx]||0,o.ry=t[r.ry]||0);let c=r.nom==="Firefox Bluetooth"&&!i.hidb&&!i.hid&&i.t45>0;c&&(o.rx=o.ry=0),i.rT=!c&&Math.abs(o.rx)<.3&&Math.abs(o.ry)<.3?(i.rT||0)+e:0,i.rT>.25&&(i.rOk=!0),i.rOk||(o.rx=o.ry=0),o.lt=ce((lm(r.lt,t,n,i)-.04)/.92,0,1),o.rt=ce((lm(r.rt,t,n,i)-.04)/.92,0,1);for(let l in a)o[l]=K1(n,a[l]);if(r.croix){let l=t[r.croix[0]]||0,h=t[r.croix[1]]||0;o.haut=h<-.5,o.bas=h>.5,o.gauche=l<-.5,o.droite=l>.5}return o.gp=s,o}var Q1=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Enter","Tab","ShiftLeft","ShiftRight","ControlRight","Backspace","Slash","Quote"]),Bl={fleches:{nom:"Clavier (fl\xE8ches)",gaz:["ArrowUp"],frein:["ArrowDown"],g:["ArrowLeft"],d:["ArrowRight"],drift:["ShiftRight","ControlRight"],nitro:["Enter","NumpadEnter"],remise:["Backspace"],arriere:["Slash","NumpadDecimal","End"],cam:["PageUp"]},lettres:{nom:"Clavier (W A S D)",gaz:["KeyW"],frein:["KeyS"],main:["Space"],g:["KeyA"],d:["KeyD"],drift:["ShiftLeft","KeyF"],nitro:["KeyE"],remise:["KeyR"],arriere:["KeyQ"],cam:["KeyC"]}},kl=(s,e)=>{let t=Math.abs(s);return t<e?0:Math.sign(s)*Math.min(1,(t-e)/(.97-e))},zl=class{constructor(){this.t={},this.pr={},this.fr={},this.pads=[],this.av={},this.refus=!1,this.dern="clavier",this.lis={},addEventListener("keydown",e=>{if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName)){(e.code==="Enter"||e.code==="Escape")&&e.target.blur();return}Q1.has(e.code)&&e.preventDefault(),e.repeat||(this.t[e.code]=!0,this.pr[e.code]=!0,this.fr[e.code]=this.t.ShiftLeft||this.t.KeyF||this.t.ShiftRight||this.t.ControlRight?1:0,this.dern="clavier")}),addEventListener("keyup",e=>{this.t[e.code]=!1}),addEventListener("blur",()=>{this.t={},this.perte&&this.perte()})}lire(e){let t=[];if(!this.refus)try{t=navigator.getGamepads?[...navigator.getGamepads()]:[]}catch{this.refus=!0}this.pads=[];for(let n of t){if(!n||!n.connected||n.buttons.length<6&&n.axes.length<2)continue;let i=Z1(n,e),r=this.av[n.index]||{};i.ap={};for(let a of["a","b","x","y","lb","rb","back","start","haut","bas","gauche","droite","rs","ls"])i.ap[a]=i[a]&&!r[a],i.ap[a]&&(this.dern="manette");this.av[n.index]=i,this.pads.push(i)}}finir(){for(let e in this.fr)this.t[e]||(this.fr[e]=0);this.pr={}}touche(e){return e.some(t=>this.t[t])}appui(e){return e.some(t=>this.pr[t])}joueur(e,t,n=0){let i={gaz:0,frein:0,dir:0,tang:0,drift:!1,nitro:!1,remise:!1,arriere:!1,cam:!1,camX:0,camY:0,pause:!1,manette:null,figX:0,figY:0,figAge:9},r=e==="solo"?this.pads:e.startsWith("pad")?this.pads.filter(x=>"pad"+x.idx===e):[],a=e==="solo"?["fleches","lettres"]:Bl[e]?[e]:[];for(let x of r){let m=kl(x.lx,.11),d=x.gauche?-1:x.droite?1:0,v=d||Math.sign(m)*Math.pow(Math.abs(m),1.15);Math.abs(v)>Math.abs(i.dir)&&(i.dir=-v===0?0:-v),i.gaz=Math.max(i.gaz,x.rt),i.frein=Math.max(i.frein,x.lt);let y=kl(x.ly,.22);if(Math.abs(y)>Math.abs(i.tang)&&(i.tang=y),i.drift||=x.rb||x.b,x.rb||x.b){let w=x.bas?1:x.haut?-1:Math.abs(x.ly)>.5?x.ly:0,b=d||(Math.abs(x.lx)>.5?x.lx:0);Math.abs(w)>=Math.abs(b)&&w?i.figX=Math.sign(w):b&&(i.figY=-Math.sign(b))}i.nitro||=x.ap.a||x.ap.x,i.remise||=x.ap.y,i.arriere||=x.lb,i.cam||=x.ap.back||x.ap.rs,i.pause||=x.ap.start;let _=kl(x.rx,.2),S=kl(x.ry,.25);Math.abs(_)>Math.abs(i.camX)&&(i.camX=_),Math.abs(S)>Math.abs(i.camY)&&(i.camY=-S),(x.rt>.05||x.lt>.05||Math.abs(m)>.1||x.a)&&(i.manette=x.gp)}let o=this.lis[e]||(this.lis[e]={d:0,g:0}),c=0,l=0,h=!1,u=!1;for(let x of a){let m=Bl[x];this.touche(m.g)&&(c+=1),this.touche(m.d)&&(c-=1),this.touche(m.gaz)&&(l=1),this.touche(m.frein)&&(i.frein=Math.max(i.frein,.9),h=!0),m.main&&this.touche(m.main)&&(i.frein=Math.max(i.frein,n>1.3?.9:.28)),this.touche(m.drift)&&(u=!0),i.drift||=this.touche(m.drift),i.nitro||=this.appui(m.nitro),i.remise||=this.appui(m.remise),i.arriere||=this.touche(m.arriere),i.cam||=this.appui(m.cam)}u&&(h?i.figX=1:a.some(x=>this.touche(Bl[x].gaz)&&this.fr[Bl[x].gaz[0]])?i.figX=-1:c&&(i.figY=c));let f=c&&Math.sign(c)===Math.sign(o.d||c)?4.6:10,p=1-.12*ce((n-7)/12,0,1);o.d+=ce(ce(c,-1,1)*p-o.d,-f*t,f*t),o.g+=ce(l-o.g,-9*t,6*t),Math.abs(o.d)>Math.abs(i.dir)&&(i.dir=o.d),o.g>i.gaz&&(i.gaz=o.g),a.length&&!r.some(x=>Math.abs(x.ly)>.3)&&(i.tangK=(o.g>.5?.35:0)-(h?.5:0)),a.length&&this.appui(["Escape","KeyP"])&&(i.pause=!0);let g=this.figT||(this.figT={});return g[e]=i.drift?(g[e]??-t)+t:void 0,i.figAge=i.drift?g[e]:9,i}menu(e){let t={dx:0,dy:0,ok:!1,ret:!1,x:!1,y:!1,start:!1,src:null},n=this.pr;(n.ArrowUp||n.KeyW)&&(t.dy=-1),(n.ArrowDown||n.KeyS)&&(t.dy=1),(n.ArrowLeft||n.KeyA)&&(t.dx=-1),(n.ArrowRight||n.KeyD)&&(t.dx=1),(n.Enter||n.NumpadEnter||n.Space)&&(t.ok=!0),(n.Escape||n.Backspace)&&(t.ret=!0),(t.dx||t.dy||t.ok)&&(t.src="clavier");for(let i of this.pads){let r=this.rep||(this.rep={}),a=r[i.idx]||(r[i.idx]={x:0,y:0,t:0}),o=i.gauche?-1:i.droite?1:Math.abs(i.lx)>.55&&Math.abs(i.lx)>Math.abs(i.ly)?Math.sign(i.lx):0,c=i.haut?-1:i.bas?1:Math.abs(i.ly)>.55&&Math.abs(i.ly)>Math.abs(i.lx)?Math.sign(i.ly):0;o!==a.x||c!==a.y?(a.x=o,a.y=c,a.t=.38,(o||c)&&(t.dx=o,t.dy=c,t.src="pad"+i.idx)):(o||c)&&(a.t-=e,a.t<0&&(a.t=.13,t.dx=o,t.dy=c,t.src="pad"+i.idx)),i.ap.a&&(t.ok=!0,t.src="pad"+i.idx),i.ap.b&&(t.ret=!0),i.ap.x&&(t.x=!0),i.ap.y&&(t.y=!0),i.ap.start&&(t.start=!0,t.src=t.src||"pad"+i.idx)}return t}vibrer(e,t,n,i){if(!(!e||this.sansVib))try{let r=e.vibrationActuator;r&&r.playEffect&&r.playEffect("dual-rumble",{duration:i,strongMagnitude:ce(t,0,1),weakMagnitude:ce(n,0,1)}).catch(()=>{})}catch{}}};var e_=[1900,3400,5400,7600,9900],Hl=class{constructor(){this.vol=.8,this.volMus=.5,this.actif=!0,this.musOn=!0,this.m=[],this.ctx=null}demarrer(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e,n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.18,n.connect(t.destination),this.sortie=t.createGain(),this.sortie.gain.value=this.actif?this.vol:0,this.sortie.connect(n),this.gMus=t.createGain(),this.gMus.gain.value=0,this.gMus.connect(this.sortie),this.gJeu=t.createGain(),this.gJeu.connect(this.sortie);let i=t.sampleRate*2,r=this.bruit=t.createBuffer(1,i,t.sampleRate),a=r.getChannelData(0);for(let o=0;o<i;o++)a[o]=Math.random()*2-1;this.boucles=e_.map(o=>this.moteur(o)),this.sFoule=this.foule()}regler(e,t){this[e]=t,this.ctx&&this.sortie.gain.setTargetAtTime(this.actif?this.vol:0,this.ctx.currentTime,.03),this.majMus()}moteur(e){let t=this.ctx,n=t.sampleRate,i=e/120,r=Math.max(16,Math.round(i*1.5)),a=Math.round(r*n/i),o=t.createBuffer(1,a,n),c=o.getChannelData(0),l=7,h=()=>(l=l*16807%2147483647)/2147483647,u=n/i;for(let g=0;g<r;g++){let x=Math.round(g*u+(h()-.5)*u*.01),m=1+(h()-.5)*.22,d=[95+h()*5,188+h()*8,395+h()*22,860+h()*50,1750+h()*120],v=[26,34,60,120,240],y=[1,.75,.42,.2,.11+e/9e4],_=Math.min(a,Math.round(n*.13));for(let w=0;w<_;w++){let b=w/n,M=0;for(let T=0;T<5;T++)M+=y[T]*Math.sin(6.2832*d[T]*b+T*.7)*Math.exp(-v[T]*b);let I=Math.min(1,w/(n*6e-4));M+=(h()-.5)*.9*Math.exp(-b*210)+(h()-.5)*.1*Math.exp(-b*30),c[(x+w+a)%a]+=M*I*m}let S=Math.round((g+.5)*u);for(let w=0;w<n*.02;w++)c[(S+w)%a]+=(h()-.5)*.13*Math.exp(-w/(n*.006))}for(let g=0;g<a;g++){let x=g/a;c[g]+=.045*Math.sin(6.2832*Math.round(r*11)*x)+.03*Math.sin(6.2832*Math.round(r*17)*x)*(e>5e3?1.4:.6)}let f=0;for(let g=0;g<a;g++)c[g]=Math.tanh(c[g]*1.15),f=Math.max(f,Math.abs(c[g]));let p=0;for(let g=0;g<a;g++)p+=c[g];p/=a;for(let g=0;g<a;g++)c[g]=(c[g]-p)/f*.9;return{b:o,rpm:e}}foule(){let e=this.ctx,t=e.sampleRate,n=t*4,i=e.createBuffer(1,n,t),r=i.getChannelData(0);for(let a=0;a<46;a++){let o=140+Math.random()*260,c=Math.random()*n|0,l=t*(.5+Math.random()*1.2)|0,h=[500+Math.random()*400,1100+Math.random()*600],u=0;for(let f=0;f<l;f++){let p=f/l;u+=o*(1+.06*Math.sin(f/t*30)+.25*Math.sin(p*3))/t;let g=u%1*2-1;r[(c+f)%n]+=g*Math.sin(Math.PI*p)*(.6*Math.sin(6.283*h[0]*f/t)+.4*Math.sin(6.283*h[1]*f/t))*.1}}for(let a=0;a<n;a++)r[a]+=(Math.random()-.5)*.05;return i}source(e,t,n){let i=this.ctx.createBufferSource();return i.buffer=e,i.loop=t,i.connect(n),i}course(e,t){if(this.arret(),!this.ctx)return;let n=this.ctx;this.hum=t;for(let r=0;r<e;r++){let a=n.createGain(),o=n.createBiquadFilter(),c=n.createStereoPanner?n.createStereoPanner():n.createGain();a.gain.value=0,o.type="lowpass",o.frequency.value=1500,o.Q.value=.4,o.connect(a),a.connect(c),c.connect(this.gJeu);let l=t.includes(r),h=(l?this.boucles:[this.boucles[1],this.boucles[3]]).map(f=>{let p=n.createGain();p.gain.value=0,p.connect(o);let g=this.source(f.b,!0,p);return g.start(0,Math.random()*.2),{s:g,g:p,rpm:f.rpm}}),u={g:a,f:o,p:c,L:h,h:l,desa:1+(r-3.5)*.012};l&&(u.pn=n.createGain(),u.pn.gain.value=0,u.pf=n.createBiquadFilter(),u.pf.type="bandpass",u.pf.frequency.value=700,u.pf.Q.value=.5,u.pf.connect(u.pn),u.pn.connect(this.gJeu),u.ps=this.source(this.bruit,!0,u.pf),u.ps.start(),u.vn=n.createGain(),u.vn.gain.value=0,u.vf=n.createBiquadFilter(),u.vf.type="lowpass",u.vf.frequency.value=500,u.vf.connect(u.vn),u.vn.connect(this.gJeu),u.vs=this.source(this.bruit,!0,u.vf),u.vs.start(0,1)),this.m.push(u)}let i=this.fg=n.createGain();i.gain.value=0,i.connect(this.gJeu),this.fs=this.source(this.sFoule,!0,i),this.fs.start(),this.fouleV=0}arret(){for(let e of this.m)try{e.L.forEach(t=>t.s.stop()),e.ps&&e.ps.stop(),e.vs&&e.vs.stop(),e.g.disconnect(),e.p.disconnect(),e.pn&&e.pn.disconnect(),e.vn&&e.vn.disconnect()}catch{}if(this.m=[],this.fs){try{this.fs.stop(),this.fg.disconnect()}catch{}this.fs=null}}maj(e,t,n,i){if(!this.ctx||!this.m.length)return;let r=this.ctx.currentTime,a=.035,o=t.length;e.forEach((c,l)=>{let h=this.m[l],u=0,f=0;if(h.h)u=.4/Math.sqrt(o);else{let m=1e9;for(let d of t){let v=c.p[0]-d.p.x,y=c.p[1]-d.p.y,_=c.p[2]-d.p.z,S=Math.hypot(v,y,_);if(S<m){m=S;let w=d.d;f=o>1?0:ce((v*-w.z+_*w.x)/Math.max(S,3),-1,1)*.75}}u=.34/(1+(m/8)**1.6)}let p=c.gazL;h.g.gain.setTargetAtTime(u*(.52+.48*p)*(c.chute?.4:1),r,a),h.f.frequency.setTargetAtTime((500+900*(c.regime/9e3))*(1+3.4*p),r,a),h.p.pan&&h.p.pan.setTargetAtTime(f,r,.05);let g=c.regime*h.desa,x=h.L;for(let m=0;m<x.length;m++){let d=x[m].rpm,v=m?x[m-1].rpm:0,y=m<x.length-1?x[m+1].rpm:1e9,_=0;g>=v&&g<=y&&(_=g<d?m?(g-v)/(d-v):1:y>1e8?1:(y-g)/(y-d)),x[m].g.gain.setTargetAtTime(Math.sqrt(Math.max(0,_)),r,.02),x[m].s.playbackRate.setTargetAtTime(ce(g/d,.3,2.2),r,.018)}if(h.h){let m=0,d=0;for(let y of c.roues)y.sol&&(m=Math.max(m,y.gl),d=1);let v=c.vitesse();h.pn.gain.setTargetAtTime(d*(m*.2+Math.min(.06,v*.0024))/Math.sqrt(o),r,.04),h.pf.frequency.setTargetAtTime(380+v*26+m*500,r,.05),h.vn.gain.setTargetAtTime(Math.min(.16,(v/38)**2*.2)*(d?1:1.5)/Math.sqrt(o),r,.08),h.vf.frequency.setTargetAtTime(280+v*30,r,.1)}}),this.fouleV=Math.max(0,this.fouleV-n*.25),this.fg.gain.setTargetAtTime(Math.min(.3,.015+.1*(i||0)+this.fouleV*.3),r,.2)}note(e,t,n,i="sine",r=0,a){if(!this.ctx)return;let o=this.ctx,c=o.currentTime+r,l=o.createOscillator(),h=o.createGain();l.type=i,l.frequency.setValueAtTime(e,c),a&&l.frequency.exponentialRampToValueAtTime(a,c+t),h.gain.setValueAtTime(0,c),h.gain.linearRampToValueAtTime(n,c+.006),h.gain.exponentialRampToValueAtTime(5e-4,c+t),l.connect(h),h.connect(this.sortie),l.start(c),l.stop(c+t+.02)}souffle(e,t,n,i,r=.7,a="bandpass",o=0){if(!this.ctx)return;let c=this.ctx,l=c.currentTime+o,h=c.createBufferSource(),u=c.createBiquadFilter(),f=c.createGain();h.buffer=this.bruit,h.loop=!0,u.type=a,u.Q.value=r,u.frequency.setValueAtTime(n,l),u.frequency.exponentialRampToValueAtTime(i,l+e),f.gain.setValueAtTime(0,l),f.gain.linearRampToValueAtTime(t,l+Math.min(.03,e*.2)),f.gain.exponentialRampToValueAtTime(6e-4,l+e),h.connect(u),u.connect(f),f.connect(this.sortie),h.start(l,Math.random()),h.stop(l+e+.02)}jouer(e,t=1){if(this.ctx)switch(e){case"bip":this.note(440,.22,.28,"square"),this.note(880,.2,.1,"sine");break;case"go":this.note(880,.7,.28,"square"),this.note(1320,.6,.12,"sine"),this.fouleV=1;break;case"bidon":this.note(660,.12,.2,"triangle"),this.note(990,.14,.2,"triangle",.07),this.note(1485,.25,.18,"triangle",.14);break;case"or":[660,880,1108,1320,1760].forEach((n,i)=>this.note(n,.22,.18,"triangle",i*.06));break;case"jauge":this.note(520,.1,.16,"triangle"),this.note(780,.22,.18,"triangle",.08);break;case"nitro":this.souffle(1.5,.55,300,3200,.6),this.note(70,.5,.5,"sawtooth",0,150);break;case"fleche":this.souffle(.7,.35,700,4200,1.2),this.note(220,.35,.22,"sawtooth",0,760);break;case"reception":this.note(92,.22,.55*t,"sine",0,42),this.souffle(.22,.35*t,420,120,.5,"lowpass");break;case"choc":this.note(130,.16,.45*t,"triangle",0,55),this.souffle(.18,.45*t,2400,500,.8);break;case"chute":this.note(110,.4,.6,"triangle",0,36),this.souffle(.6,.5,1600,200,.5),this.souffle(.3,.3,3e3,800,.8,"bandpass",.22);break;case"saut":this.fouleV=Math.max(this.fouleV,.6);break;case"tour":this.note(784,.16,.18,"triangle"),this.note(1175,.3,.18,"triangle",.12);break;case"dernier":[784,784,1175].forEach((n,i)=>this.note(n,.2,.2,"square",i*.14));break;case"arrivee":[523,659,784,1047].forEach((n,i)=>this.note(n,.5,.22,"triangle",i*.11)),this.fouleV=1.6;break;case"menu":this.note(700,.05,.1,"triangle");break;case"ok":this.note(520,.08,.16,"triangle"),this.note(1040,.12,.14,"triangle",.05);break;case"non":this.note(300,.12,.14,"triangle",0,200);break;case"place":this.note(880,.09,.12,"triangle"),this.note(1175,.12,.12,"triangle",.06);break;case"perdu":this.note(500,.12,.1,"triangle",0,380);break}}composer(){let n=.40540540540540543,i=Math.round(32e3*n*64),r=new Float32Array(i),a=new Float32Array(i),o=C=>440*2**((C-69)/12),c=9,l=()=>(c=c*16807%2147483647)/2147483647,h=(C,E,L)=>{C[(E%i+i)%i]+=L},u=[40,40,43,45,40,40,38,43,40,40,43,45,48,47,45,43],f=[1,0,1,1,0,1,0,1,1,0,1,1,0,1,1,0],p=[1,0,0,1,0,0,1,0,1,0,0,1,0,1,1,1],g=new Float32Array(i),x=new Float32Array(i),m=new Float32Array(i),d=new Float32Array(i);for(let C=0;C<16;C++)for(let E=0;E<16;E++){let L=C%4===3?p:f;if(!L[E])continue;let F=1;for(;E+F<16&&!L[E+F]&&F<3;)F++;let z=Math.round((C*4+E/4)*n*32e3),O=Math.round(F/4*n*32e3*.92),j=u[C]+(E===13&&C%4===1?3:0);for(let[se,ie]of[[0,1],[7,.8],[12,.7]])for(let[_e,K]of[[g,1.003],[x,.997]]){let ae=o(j+se)*K,oe=l();for(let Se=0;Se<O;Se++){oe+=ae/32e3;let le=2*(oe%1)-1,Le=Math.min(1,Se/60)*Math.min(1,(O-Se)/300)*(.55+.45*Math.exp(-Se/32e3*7));_e[(z+Se)%i]+=le*ie*Le*.34}}let H=0,J=o(j-12);for(let se=0;se<O;se++)H+=J/32e3,m[(z+se)%i]+=(Math.sin(6.2832*H)+.5*(2*(H%1)-1))*Math.min(1,se/80)*Math.min(1,(O-se)/300)*.5}let v=[[0,76,2],[2,79,1],[3,78,1],[4,76,3],[7,74,1],[8,71,4],[12,74,2],[14,76,2],[16,79,3],[19,81,1],[20,83,3],[23,81,1],[24,79,2],[26,78,2],[28,74,4]];for(let[C,E,L]of v){let F=Math.round((32+C)*n*32e3),z=Math.round(L*n*32e3*.95),O=o(E),j=0;for(let H=0;H<z;H++){let J=H/32e3;j+=O*(1+.006*Math.sin(J*34)*Math.min(1,J*3))/32e3,d[(F+H)%i]+=(2*(j%1)-1)*Math.min(1,H/200)*Math.min(1,(z-H)/900)*.3}}let y=(C,E)=>{let L=Math.exp(-6.2832*E/32e3);for(let F=0;F<2;F++){let z=0;for(let O=0;O<i;O++)z=z*L+C[O]*(1-L),C[O]=z}},_=(C,E)=>{for(let L=0;L<i;L++)C[L]=Math.tanh(C[L]*E)};for(let C of[g,x])_(C,5.5),y(C,3e3);y(m,900),_(m,1.6),_(d,3),y(d,3600);let S=(C,E)=>{for(let L=0;L<E.length;L++)h(r,C+L,E[L]),h(a,C+L,E[L])},w=Float32Array.from({length:32e3*.22|0},(C,E)=>{let L=E/32e3;return .95*Math.sin(6.2832*(48*L+7.2*(1-Math.exp(-L*34))))*Math.exp(-L*15)+(E<60?(l()-.5)*.4:0)}),b=Float32Array.from({length:32e3*.2|0},(C,E)=>{let L=E/32e3;return(l()-.5)*.95*Math.exp(-L*19)+.4*Math.sin(6.2832*190*L)*Math.exp(-L*32)}),M=Float32Array.from({length:32e3*.05|0},(C,E)=>(l()-.5)*.3*Math.exp(-E/32e3*90)),I=Float32Array.from({length:32e3*1.1|0},(C,E)=>(l()-.5)*.38*Math.exp(-E/32e3*3.6));for(let C of[M,I])for(let E=C.length-1;E>0;E--)C[E]-=C[E-1]*.85;for(let C=0;C<16;C++){for(let E=0;E<16;E++){let L=Math.round((C*4+E/4)*n*32e3);([0,6,8,10].includes(E)||C%4===3&&E===14)&&S(L,w),(E===4||E===12||C%8===7&&E>12)&&S(L,b),E%2===0&&S(L,M)}C%8===0&&S(Math.round(C*4*n*32e3),I)}let T=0;for(let C=0;C<i;C++)r[C]=r[C]*.62+g[C]*.3+x[C]*.13+m[C]*.36+d[C]*.17,a[C]=a[C]*.62+x[C]*.3+g[C]*.13+m[C]*.36+d[C]*.17,T=Math.max(T,Math.abs(r[C]),Math.abs(a[C]));let A=this.ctx.createBuffer(2,i,32e3);for(let C=0;C<i;C++)r[C]*=.85/T,a[C]*=.85/T;return A.copyToChannel(r,0),A.copyToChannel(a,1),A}musique(e){this.ouMus=e,this.ctx&&(e&&this.musOn&&!this.mus&&(this.mus=this.source(this.composer(),!0,this.gMus),this.mus.start()),this.majMus())}majMus(){this.ctx&&this.gMus&&this.gMus.gain.setTargetAtTime(this.musOn&&this.ouMus?this.volMus*(this.ouMus==="course"?.22:.5):0,this.ctx.currentTime,.3),this.ctx&&this.musOn&&this.ouMus&&!this.mus&&this.musique(this.ouMus)}pause(e){this.ctx&&this.gJeu&&this.gJeu.gain.setTargetAtTime(e?0:1,this.ctx.currentTime,.04)}};var $n=s=>{if(!s||s<=0)return"\u2013";let e=Math.floor(s/60),t=s-60*e;return e+":"+(t<10?"0":"")+t.toFixed(2).replace(".",",")},t_=s=>s===1?"er":"e",n_=s=>{let e=parseInt(s.slice(1),16);return(e>>16)*.3+(e>>8&255)*.59+(e&255)*.11>150},hm=(s,e)=>{let t=document.createElement("div");return t.className=s,e&&(t.innerHTML=e),t},Gl=class{constructor(e){this.r=e,this.v=[]}vider(){this.r.textContent="",this.v=[]}monter(e,t,n){this.vider(),this.C=t,this.carte=this.dessinCarte(t),e.forEach((i,r)=>{let a=hm("vue");a.style.cssText=`left:${i.x*100}%;top:${(1-i.y-i.h)*100}%;width:${i.w*100}%;height:${i.h*100}%`;let o=n.coureurs[i.id],c=Zt[o.couleur],l=e.length>1;a.innerHTML=`<div class="rang"><span></span><sup></sup><small>/${n.coureurs.length}</small></div><div class="tours"><b></b><span class="ch"></span><span class="me"></span></div><div class="comp"><svg viewBox="0 0 100 100"><path d="M20.3 79.7A42 42 0 1 1 79.7 79.7" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="9" stroke-linecap="round"/><path class="arc" d="M20.3 79.7A42 42 0 1 1 79.7 79.7" fill="none" stroke="#f6f1e7" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="0 200"/><path d="M85.6 63.5A42 42 0 0 1 79.7 79.7" fill="none" stroke="#ff4d17" stroke-width="7" stroke-linecap="round"/></svg><b></b><em>km/h</em><i></i></div><div class="nit"><u><i></i></u><u><i></i></u><u><i></i></u></div><canvas></canvas>${l?"":'<div class="liste"></div>'}<div class="msg"></div><div class="gros"></div><div class="fil"><span></span></div><div class="avert" hidden></div>${l?`<div class="nomj" style="--c:${c.a};--ct:${n_(c.a)?"#111":"#fff"}"></div>`:""}`;let h=p=>a.querySelector(p);l&&(h(".nomj").textContent=o.nom),this.r.appendChild(a);let u=h("canvas"),f={d:a,id:i.id,rang:h(".rang span"),sup:h(".rang sup"),tour:h(".tours b"),ch:h(".tours .ch"),me:h(".tours .me"),arc:h(".arc"),vit:h(".comp b"),rap:h(".comp i"),nit:[...a.querySelectorAll(".nit u")],cv:u,liste:h(".liste"),msg:h(".msg"),gros:h(".gros"),fil:h(".fil span"),av:h(".avert"),n:0,c:{}};this.v.push(f)}),this.tailles()}tailles(){for(let e of this.v){let t=Math.min(e.d.clientWidth,e.d.clientHeight)*.3*Math.min(devicePixelRatio||1,2);e.cv.width=e.cv.height=Math.max(60,Math.round(t))}}dessinCarte(e){let t=1e9,n=-1e9,i=1e9,r=-1e9;for(let p=0;p<e.N;p++)t=Math.min(t,e.A.x[p]),n=Math.max(n,e.A.x[p]),i=Math.min(i,e.A.z[p]),r=Math.max(r,e.A.z[p]);let a=256*.9/Math.max(n-t,r-i),o=128-a*(t+n)/2,c=128-a*(i+r)/2,l=document.createElement("canvas");l.width=l.height=256;let h=l.getContext("2d");h.lineJoin="round";let u=new Path2D;for(let p=0;p<=e.N;p+=3){let g=p%e.N;u[p?"lineTo":"moveTo"](o+a*e.A.x[g],c+a*e.A.z[g])}u.closePath(),h.strokeStyle="rgba(0,0,0,.55)",h.lineWidth=17,h.stroke(u),h.strokeStyle="#f6f1e7",h.lineWidth=9.5,h.stroke(u);let f=e.point(0,0);return h.save(),h.translate(o+a*f.x,c+a*f.z),h.rotate(Math.atan2(f.tz,f.tx)),h.fillStyle="#ff4d17",h.fillRect(-3,-9,6,18),h.restore(),{c:l,e:a,ox:o,oz:c}}relancer(e,t="on"){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}message(e,t,n="",i=1.6){let r=this.v.find(a=>a.id===e);if(r){if(r.msg.textContent=t,n){let a=document.createElement("small");a.textContent=n,r.msg.appendChild(a)}r.msg.style.setProperty("--d",i+"s"),this.relancer(r.msg)}}gros(e){for(let t of this.v)t.gros.textContent=e,this.relancer(t.gros)}fil(e,t){let n=this.v.find(i=>i.id===e);n&&(n.fil.textContent=t,this.relancer(n.fil))}maj(e){let t=(n,i,r,a)=>{n.c[i]!==a&&(n.c[i]=a,r.textContent=a)};for(let n of this.v){let i=e.coureurs[n.id],r=i.quad;n.n++,t(n,"r",n.rang,i.place),t(n,"s",n.sup,t_(i.place)),t(n,"t",n.tour,i.fini?"Arriv\xE9e":`Tour ${Math.min(e.tours,Math.max(1,i.tour+1))}/${e.tours}`),n.n%4===0&&(t(n,"c",n.ch,$n(i.fini||e.t)),t(n,"m",n.me,i.meilleur?"Meilleur "+$n(i.meilleur):"")),t(n,"v",n.vit,Math.round(Math.max(0,r.vitesse())*3.6)),t(n,"g",n.rap,r.vit<-.5&&!r.air?"R":r.vitesse()<.6?"N":r.rapport);let a=ce(r.regime/10400,0,1)*100;Math.abs((n.c.a||0)-a)>.7&&(n.c.a=a,n.arc.setAttribute("stroke-dasharray",a.toFixed(1)+" 200"));for(let c=0;c<3;c++){let l=r.nitro>c;n.c["n"+c]!==l&&(n.c["n"+c]=l,n.nit[c].classList.toggle("pl_",l));let h=!l&&r.nitro===c?Math.round(r.jauge*100):0;n.c["h"+c]!==h&&(n.c["h"+c]=h,n.nit[c].firstChild.style.height=h+"%")}let o="";if(!i.fini&&e.etat==="course"&&(i.mauvais>.9?o="Demi-tour !":i.tHors>.5?o="Hors piste":i.tFige>1.6&&(o="Coinc\xE9 ? Y ou R pour revenir")),n.c.av!==o&&(n.c.av=o,n.av.textContent=o,n.av.hidden=!o),n.n%3===0){let c=n.cv.getContext("2d"),l=n.cv.width,h=l/256,u=this.carte;c.clearRect(0,0,l,l),c.drawImage(u.c,0,0,l,l);let f=(p,g,x)=>{let m=(u.ox+u.e*p.quad.p[0])*h,d=(u.oz+u.e*p.quad.p[2])*h;c.beginPath(),c.arc(m,d,g*h,0,7),c.fillStyle=Zt[p.couleur].a,c.fill(),c.lineWidth=x*h,c.strokeStyle=x>3?"#fff":"#111",c.stroke()};for(let p of e.coureurs)p!==i&&f(p,7.5,2.5);f(i,10.5,4.5)}if(n.liste&&n.n%12===0){let c=e.classement.map(l=>l.id).join();c!==n.c.l&&(n.c.l=c,n.liste.textContent="",e.classement.forEach((l,h)=>{let u=hm(l===i?"moi":""),f=document.createElement("b");f.textContent=h+1;let p=document.createElement("s");p.style.background=Zt[l.couleur].a;let g=document.createElement("span");g.textContent=l.nom,u.append(f,p,g),n.liste.appendChild(u)}))}}}};var i_={us:'<svg viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v20H0z"/><path stroke="#c8202f" stroke-width="1.54" d="M0 .77h30M0 3.85h30M0 6.92h30M0 10h30M0 13.08h30M0 16.15h30M0 19.23h30"/><path fill="#23305f" d="M0 0h13v10.8H0z"/><g fill="#fff"><circle cx="2.2" cy="2" r=".7"/><circle cx="6.5" cy="2" r=".7"/><circle cx="10.8" cy="2" r=".7"/><circle cx="4.3" cy="4" r=".7"/><circle cx="8.7" cy="4" r=".7"/><circle cx="2.2" cy="6" r=".7"/><circle cx="6.5" cy="6" r=".7"/><circle cx="10.8" cy="6" r=".7"/><circle cx="4.3" cy="8.2" r=".7"/><circle cx="8.7" cy="8.2" r=".7"/></g></svg>',fr:'<svg viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v20H0z"/><path fill="#1b2f8a" d="M0 0h10v20H0z"/><path fill="#d8232f" d="M20 0h10v20H20z"/></svg>',ma:'<svg viewBox="0 0 30 20"><path fill="#b8202e" d="M0 0h30v20H0z"/><path fill="none" stroke="#0a5a35" stroke-width="1.1" d="M15 5l2.94 9.05-7.7-5.6h9.52l-7.7 5.6z"/></svg>',qc:'<svg viewBox="0 0 30 20"><path fill="#1a3f94" d="M0 0h30v20H0z"/><path fill="#fff" d="M12.6 0h4.8v20h-4.8zM0 7.6h30v4.8H0z"/><g fill="#fff"><path d="M6.3 1l1.2 2-.7 1.2 1.9-.3-.4 1.2-1.3.1.3 1H5.6l.3-1-1.3-.1-.4-1.2 1.9.3L5.1 3z"/><path d="M23.7 1l1.2 2-.7 1.2 1.9-.3-.4 1.2-1.3.1.3 1H23l.3-1-1.3-.1-.4-1.2 1.9.3-1-1.2z"/><path d="M6.3 13.8l1.2 2-.7 1.2 1.9-.3-.4 1.2-1.3.1.3 1H5.6l.3-1-1.3-.1-.4-1.2 1.9.3-1-1.2z"/><path d="M23.7 13.8l1.2 2-.7 1.2 1.9-.3-.4 1.2-1.3.1.3 1H23l.3-1-1.3-.1-.4-1.2 1.9.3-1-1.2z"/></g></svg>'},Pi=s=>String(s).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Xe=(s,e="")=>`<span class="t ${e}">${s}</span>`,Vl=Xe("A","r a"),Wl=Xe("B","r b"),_f={},um=s=>{if(_f[s.id])return _f[s.id];let e=gf(s),t=1e9,n=-1e9,i=1e9,r=-1e9,a="";for(let c=0;c<e.N;c+=4)t=Math.min(t,e.x[c]),n=Math.max(n,e.x[c]),i=Math.min(i,e.z[c]),r=Math.max(r,e.z[c]),a+=(c?"L":"M")+e.x[c].toFixed(1)+" "+e.z[c].toFixed(1);let o=14;return _f[s.id]={L:e.L,svg:`<svg viewBox="${t-o} ${i-o} ${n-t+2*o} ${r-i+2*o}" preserveAspectRatio="xMinYMid meet"><path d="${a}Z" fill="none" stroke="#f6f1e7" stroke-width="9" stroke-linejoin="round"/><circle cx="${e.x[0]}" cy="${e.z[0]}" r="8.5" fill="#ff4d17"/></svg>`}},ql=class{constructor(e){this.J=e,this.r=document.getElementById("ecran"),this.foc=null,this.nom="",this.r.addEventListener("pointermove",t=>{let n=t.target.closest("[data-n]");n&&n!==this.foc&&this.focus(n,!1)}),this.r.addEventListener("click",t=>{let n=t.target.closest("u"),i=t.target.closest("[data-n]");if(n&&i){this.changer(i,n.dataset.s==="-"?-1:1);return}i&&(this.focus(i,!1),this.valider(i))})}montrer(e,t,n){let i=n&&this.foc?this.foc.dataset.n:null;this.nom=e,this.r.innerHTML=t,this.r.hidden=!t;let r=[...this.r.querySelectorAll("[data-n]")];this.foc=null;let a=r.find(o=>o.dataset.n===i)||r.find(o=>o.hasAttribute("data-premier"))||r[0];a&&this.focus(a,!1)}cacher(){this.montrer("","")}focus(e,t=!0){this.foc&&this.foc.classList.remove("foc"),this.foc=e,e&&(e.classList.add("foc"),e.scrollIntoView({block:"nearest",inline:"nearest"}),t&&this.J.son.jouer("menu"),this.surFocus&&this.surFocus(e.dataset.n))}changer(e,t){let n=this.opts&&this.opts[e.dataset.n];n&&(n(t),this.J.son.jouer("menu"))}valider(e){let t=this.act&&this.act[e.dataset.n];t?(this.J.son.jouer("ok"),t()):this.changer(e,1)}naviguer(e){if(!this.nom||document.activeElement&&document.activeElement.tagName==="INPUT"||this.avant&&this.avant(e))return;if(e.ret&&this.retour){this.J.son.jouer("non"),this.retour();return}if(e.ok&&this.foc){this.valider(this.foc);return}if(!e.dx&&!e.dy||!this.foc)return;if(e.dx&&this.foc.classList.contains("opt")){this.changer(this.foc,e.dx);return}let t=this.foc.getBoundingClientRect(),n=t.left+t.width/2,i=t.top+t.height/2,r=null;for(let a of this.r.querySelectorAll("[data-n]")){if(a===this.foc)continue;let o=a.getBoundingClientRect();if(!o.width)continue;let c=e.dx?e.dx>0?o.left-t.right:t.left-o.right:Math.max(0,Math.max(o.left-t.right,t.left-o.right)),l=e.dy?e.dy>0?o.top-t.bottom:t.top-o.bottom:Math.max(0,Math.max(o.top-t.bottom,t.top-o.bottom)),h=e.dx?c:l,u=e.dx?l:c;if(h<-6)continue;let f=Math.max(0,h)+u*2.6+(e.dx?Math.abs(o.top+o.height/2-i):Math.abs(o.left+o.width/2-n))*.12;(!r||f<r.c)&&(r={c:f,n:a})}r&&this.focus(r.n)}opt(e,t,n,i=""){return`<div class="opt" data-n="${e}" ${i}><label>${t}</label><div><u data-s="-">\u2039</u><span>${n}</span><u data-s="+">\u203A</u></div></div>`}plaque(e,t,n,i="",r=""){return`<button class="pl ${r}" data-n="${e}" type="button"><i>${t}</i><span>${n}${i?`<em>${i}</em>`:""}</span></button>`}accueil(){let e=this.J;this.surFocus=this.avant=null,this.opts={},this.retour=null,this.act={solo:()=>{e.mode="solo",this.circuits()},multi:()=>{e.mode="multi",this.joueurs()},regl:()=>this.reglages(()=>this.accueil()),comm:()=>this.commandes(()=>this.accueil()),plein:()=>e.pleinEcran()},this.montrer("accueil",`<div class="fond"></div><div class="ec accueil" style="z-index:6"><div class="logo"><b>Mondial</b><b>4 roues</b><small>Huit circuits, huit pilotes au d\xE9part, de la boue plein les lunettes.</small></div><nav class="menu">${this.plaque("solo","1","Solo","Toi contre sept pilotes")}${this.plaque("multi","4","Multijoueur","De 2 \xE0 4 joueurs, m\xEAme \xE9cran")}${this.plaque("regl","\u2699","R\xE9glages","","petit")}${this.plaque("comm","?","Commandes","","petit")}</nav><div class="pied"><span>${Vl} ou ${Xe("Entr\xE9e")} choisir</span><span>${Xe("\u2191")}${Xe("\u2193")} se d\xE9placer</span><span id="etatM"></span></div></div>`),this.majManettes()}majManettes(){let e=this.J.ent.pads.length,t=document.getElementById("etatM"),n=this.J.ent.refus?"Manettes bloqu\xE9es par la page qui contient le jeu":e?e+(e>1?" manettes branch\xE9es":" manette branch\xE9e"):"Aucune manette : appuie sur un de ses boutons pour la r\xE9veiller";t&&t.textContent!==n&&(t.textContent=n)}joueurs(){let e=this.J,t=e.S;this.surFocus=null,this.opts={},e.places=e.places||[null,null,null,null];let n=r=>{let a=e.places.filter(Boolean).length;this.montrer("joueurs",`<div class="fond"></div><div class="ec" style="z-index:6"><h1>Qui joue ?</h1><p>Chacun appuie sur ${Vl} de sa manette, ou sur une touche de son clavier : ${Xe("Entr\xE9e")} pour les fl\xE8ches, ${Xe("Espace")} pour les lettres W A S D.</p><div class="places">${e.places.map((c,l)=>c?`<div class="place" style="--c:${Zt[c.couleur].a}"><button class="part" data-n="part${l}" type="button" aria-label="Retirer le joueur ${l+1}">Retirer</button><span class="no">${c.num}</span><input value="${Pi(c.nom)}" maxlength="12" data-nom="${l}" aria-label="Nom du joueur ${l+1}" spellcheck="false"><span class="src">${Pi(c.src.startsWith("pad")?"Manette "+(+c.src.slice(3)+1):c.src==="fleches"?"Clavier, fl\xE8ches":"Clavier, W A S D")}</span><div class="coul">${Zt.map((h,u)=>`<button type="button" data-c="${l}-${u}" class="${u===c.couleur?"ch":""}" style="background:${h.a}" aria-label="${h.nom}"></button>`).join("")}</div></div>`:`<div class="place vide"><span class="no">${l+1}</span><p>Place libre.<br>Sinon, un pilote de l\u2019ordinateur la prend.</p></div>`).join("")}</div><div class="barre"><div class="boutons">${this.plaque("suite","\u2192","Choisir le circuit",a<2?"Il faut au moins deux joueurs":"","petit")}${this.plaque("ret","\u2190","Retour","","petit")}</div><div class="pied"><span>${Xe("X","r x")} changer ta couleur</span><span>${Xe("Start")} continuer</span><span>${Wl} se retirer</span></div></div></div>`,r),this.r.querySelectorAll("[data-nom]").forEach(c=>c.addEventListener("input",()=>{let l=e.places[+c.dataset.nom];l.nom=c.value||"Joueur "+(+c.dataset.nom+1),t.noms[+c.dataset.nom]=l.nom,e.sauver()})),this.r.querySelectorAll("[data-c]").forEach(c=>c.addEventListener("click",l=>{l.stopPropagation();let[h,u]=c.dataset.c.split("-").map(Number);this.couleur(h,u),n(!0)})),this.act={suite:()=>{e.places.filter(Boolean).length>=2?this.circuits():e.son.jouer("non")},ret:()=>this.accueil()};for(let c=0;c<4;c++)this.act["part"+c]=()=>{e.places[c]=null,n()};let o=this.r.querySelector('[data-n="suite"]');o&&!r&&this.focus(o,!1)},i=r=>{if(e.places.some(c=>c&&c.src===r))return!1;let a=e.places.findIndex(c=>!c);if(a<0)return!1;let o=t.couleurs[a];for(;e.places.some(c=>c&&c.couleur===o);)o=(o+1)%Zt.length;return e.places[a]={src:r,nom:t.noms[a],couleur:o,num:t.nums[a]},e.son.jouer("bidon"),n(!0),!0};this.avant=r=>{let a=e.ent,o=!1;for(let c of a.pads){let l="pad"+c.idx;if((c.ap.a||c.ap.start)&&!a.pads.some(u=>u!==c&&u.idx<c.idx&&u.ap.a&&u.lx===c.lx&&u.rt===c.rt&&u.nom===c.nom&&Math.abs(u.lx)+u.rt>.02)&&i(l)&&(o=!0),c.ap.x){let h=e.places.findIndex(u=>u&&u.src===l);h>=0&&(this.couleur(h,(e.places[h].couleur+1)%Zt.length),n(!0),o=!0)}if(c.ap.b){let h=e.places.findIndex(u=>u&&u.src===l);h>=0&&(e.places[h]=null,e.son.jouer("non"),n(!0),o=!0)}}return a.pr.Enter&&i("fleches")&&(o=!0),a.pr.Space&&i("lettres")&&(o=!0),!o&&r.start&&e.places.filter(Boolean).length>=2&&(this.circuits(),o=!0),o},this.retour=()=>this.accueil(),n()}couleur(e,t){let n=this.J;for(let i=0;i<Zt.length&&n.places.some((r,a)=>r&&a!==e&&r.couleur===t);i++)t=(t+1)%Zt.length;n.places[e].couleur=t,n.S.couleurs[e]=t,n.sauver(),n.son.jouer("menu")}circuits(){let e=this.J,t=e.S,n=e.mode==="solo",i=Qi.length;this.avant=null;let r={facile:"Facile",normal:"Normal",difficile:"Difficile"},a=[...Qi.map((u,f)=>`<button class="carte" type="button" data-n="c${f}" ${t.circuit===f?"data-premier":""} style="background-image:url(img/${u.id}.jpg)"><div>${u.nom}<em>${u.lieu}</em></div></button>`),`<button class="carte champ" type="button" data-n="c${i}" ${t.circuit===i?"data-premier":""}><div>Championnat<em>Sept courses \xE0 la suite, un classement aux points</em></div></button>`].join(""),o=u=>{let f=document.getElementById("fiche");if(!f)return;if(u===i){f.innerHTML=`<h2>Championnat</h2><p style="margin-top:.6em">Les sept courses \xE0 la suite. Les points vont de 15 pour la victoire \xE0 1 pour la huiti\xE8me place, et le total d\xE9cide du champion.</p><div class="trace" style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px">${jr.map(m=>um(m).svg).join("")}</div>`;return}let p=Qi[u],g=um(p),x=t.records[p.id];f.innerHTML=`<h2>${p.nom}</h2><div class="lieu">${i_[p.drapeau]}${p.lieu}, ${p.pays}</div><p>${p.desc}</p><div class="trace">${g.svg}</div><div class="chiffres"><span><b>${(Math.round(g.L/10)*10).toLocaleString("fr-CA")} m</b>longueur</span><span><b>${["","Accessible","Technique","Exigeant"][p.difficulte]}</b>difficult\xE9</span><span><b>${x?$n(x.t):"\u2013"}</b>record du tour${x?", "+Pi(x.n):""}</span></div>`},c=()=>`${this.opt("tours","Tours",t.tours)}${this.opt("niveau","Pilotes CPU",r[t.niveau])}${n?this.opt("coul","Ton 4 roues",`<span class="pastille" style="background:${Zt[t.couleurs[0]].a}"></span>${Zt[t.couleurs[0]].nom}`):""}`,l=()=>{document.getElementById("opts").innerHTML=c();let u=this.r.querySelector(`[data-n="${this.cle}"]`);u&&this.focus(u,!1)};this.surFocus=u=>{this.cle=u,/^c\d/.test(u)&&(t.circuit=+u[1],o(t.circuit))};let h=["facile","normal","difficile"];this.opts={tours:u=>{t.tours=(t.tours-1+u+7)%7+1,e.sauver(),l()},niveau:u=>{t.niveau=h[(h.indexOf(t.niveau)+u+3)%3],e.sauver(),l()},coul:u=>{t.couleurs[0]=(t.couleurs[0]+u+Zt.length)%Zt.length,e.sauver(),l()}},this.act={};for(let u=0;u<=i;u++)this.act["c"+u]=()=>{t.circuit=u,e.sauver(),e.lancer(u)};this.retour=()=>n?this.accueil():this.joueurs(),this.act.ret=this.retour,this.montrer("circuits",`<div class="fond"></div><div class="ec" style="z-index:6"><div class="barre"><h1>Choisis ton circuit</h1><div class="opts" id="opts">${c()}</div></div><div class="cir"><div class="cartes">${a}</div><div class="fiche" id="fiche"></div></div><div class="pied"><span>${Vl} ou ${Xe("Entr\xE9e")} partir</span><span>${Wl} ou ${Xe("\xC9chap")} retour</span><span>Tours et niveau : monte dessus, puis ${Xe("\u2190")}${Xe("\u2192")}</span></div></div>`),o(t.circuit)}reglages(e){let t=this.J,n=t.S;this.avant=this.surFocus=null;let i=Object.keys(gs),r=f=>f?"Oui":"Non",a=f=>Math.round(f*100)+" %",o=()=>[this.opt("qual","Qualit\xE9 de l\u2019image",gs[n.qualite].nom),this.opt("aide","Aide au pilotage",n.aide?"Compl\xE8te":"R\xE9duite"),this.opt("cote","\xC9cran \xE0 deux",{auto:"Automatique",haut:"Haut et bas",cote:"C\xF4te \xE0 c\xF4te"}[n.partage]),this.opt("son","Son",n.son?a(n.son):"Coup\xE9"),this.opt("mus","Musique",n.mus?a(n.mus):"Coup\xE9e"),this.opt("vib","Vibrations",r(n.vib)),this.opt("ips","Images par seconde",r(n.ips))].join(""),c=()=>{document.getElementById("regl").innerHTML=o();let f=this.r.querySelector(`[data-n="${this.cle}"]`);f&&this.focus(f,!1)};this.surFocus=f=>{this.cle=f};let l=f=>p=>{f(p),t.appliquer(),t.sauver(),c()},h=(f,p)=>Math.round(Math.max(0,Math.min(1,f+p*.1))*10)/10;this.opts={qual:l(f=>{n.qualite=i[(i.indexOf(n.qualite)+f+4)%4]}),aide:l(()=>{n.aide=!n.aide}),cote:l(f=>{let p=["auto","haut","cote"];n.partage=p[(p.indexOf(n.partage)+f+3)%3]}),son:l(f=>{n.son=h(n.son,f)}),mus:l(f=>{n.mus=h(n.mus,f)}),vib:l(()=>{n.vib=!n.vib}),ips:l(()=>{n.ips=!n.ips})},this.act={ret:e,plein:()=>t.pleinEcran()},this.retour=e;let u=!!t.course;this.montrer("reglages",`${u?"":'<div class="fond"></div>'}<div class="ec" style="z-index:6"><h1>R\xE9glages</h1><div class="reg" id="regl">${o()}</div><p class="note">L\u2019aide au pilotage redresse la machine dans les airs, retient le t\xEAte-\xE0-queue et emp\xEAche les roues de bloquer. R\xE9duite, la machine glisse et cabre davantage : \xE0 toi de la tenir. La qualit\xE9 de l\u2019image s\u2019applique \xE0 la prochaine course.</p><div class="boutons" style="margin-top:20px">${this.plaque("ret","\u2190","Retour","","petit")}${document.fullscreenEnabled?this.plaque("plein","\u2922","Plein \xE9cran","","petit"):""}</div></div>`)}commandes(e){this.avant=this.surFocus=null,this.opts={},this.act={ret:e},this.retour=e;let t=(n,i)=>`<tr><td>${n}</td><td>${i}</td></tr>`;this.montrer("commandes",`${this.J.course?"":'<div class="fond"></div>'}<div class="ec" style="z-index:6"><h1>Commandes</h1><div class="deux"><div><h2>Manette Xbox</h2><table>${t("Gaz",Xe("RT"))}${t("Frein, marche arri\xE8re",Xe("LT"))}${t("Diriger","Stick gauche")}${t("D\xE9raper",Xe("RB")+" ou "+Wl)}${t("Figures, au d\xE9collage d\u2019un saut",Xe("RB")+" ou "+Wl+" + stick")}${t("Nitro",Vl+" ou "+Xe("X","r x"))}${t("Poids avant ou arri\xE8re, tangage en vol","Stick gauche \u2191 \u2193")}${t("Regarder autour","Stick droit")}${t("Regarder derri\xE8re",Xe("LB"))}${t("Revenir en piste",Xe("Y","r y"))}${t("Changer de vue",Xe("Back"))}${t("Pause",Xe("Start"))}</table><h2 style="margin-top:.8em">Les figures</h2><p class="note" style="font-size:inherit">Vers toi (\u2193) : backflip. Vers l\u2019avant (\u2191 ; au clavier, rel\xE2che la touche puis enfonce-la) : frontflip. Sur le c\xF4t\xE9 : 360. Garde le tout enfonc\xE9 sur un tr\xE8s grand saut pour un deuxi\xE8me tour. Une figure pos\xE9e recharge la nitro.</p></div><div><h2>Clavier</h2><table>${t("Gaz, frein, diriger",Xe("\u2191")+Xe("\u2193")+Xe("\u2190")+Xe("\u2192")+" ou "+Xe("W")+Xe("S")+Xe("A")+Xe("D"))}${t("Frein",Xe("Espace"))}${t("D\xE9raper",Xe("Maj")+" ou "+Xe("F"))}${t("Figures, au d\xE9collage d\u2019un saut",Xe("Maj")+" ou "+Xe("F")+" + direction")}${t("Nitro",Xe("Entr\xE9e")+" ou "+Xe("E"))}${t("Revenir en piste",Xe("Retour arri\xE8re")+" ou "+Xe("R"))}${t("Regarder derri\xE8re",Xe("Fin")+" ou "+Xe("Q"))}${t("Changer de vue",Xe("Page \u2191")+" ou "+Xe("C"))}${t("Pause",Xe("\xC9chap"))}</table><h2 style="margin-top:1em">Gagner du temps</h2><p class="note" style="font-size:inherit">Attrape les bidons bleus : une charge de nitro chacun. Le bidon dor\xE9, au-dessus d\u2019un saut, remplit les trois. Les beaux sauts et les longues d\xE9rives remplissent aussi la r\xE9serve. Les fl\xE8ches orange au sol te poussent d\u2019un coup. Sur un saut, dose les gaz : le but est de retomber sur la pente de r\xE9ception.</p></div></div><div class="boutons">${this.plaque("ret","\u2190","Retour","","petit")}</div></div>`)}pause(e,t){let n=this.J;this.avant=this.surFocus=null,this.opts={},this.retour=()=>n.reprendre(),this.act={rep:()=>n.reprendre(),rec:()=>n.recommencer(),regl:()=>this.reglages(()=>this.pause(e,t)),comm:()=>this.commandes(()=>this.pause(e,t)),quit:()=>n.quitter()},this.montrer("pause",`<div class="ec pause"><div><h1>Pause</h1>${t?`<p>${Pi(t)}</p>`:""}</div><nav class="menu">${this.plaque("rep","\u25B6","Reprendre")}${this.plaque("rec","\u21BB","Recommencer la course","","petit")}${this.plaque("comm","?","Commandes","","petit")}${this.plaque("regl","\u2699","R\xE9glages","","petit")}${this.plaque("quit","\u2190","Quitter la course","","petit")}</nav></div>`)}resultats(e,t){let n=this.J;this.avant=this.surFocus=null,this.opts={};let i=e.map((f,p)=>`<tr class="${f.humain?"hum":""}"><td class="p">${p+1}</td><td><span class="pastille" style="background:${Zt[f.couleur].a}"></span>${Pi(f.nom)}</td><td class="n">${f.fini?$n(f.fini):"\u2248 "+$n(f.estime)}</td><td class="n">${$n(f.meilleur)}</td>${t?`<td class="n pts">+${f.gain}</td>`:""}</tr>`).join(""),r=e.filter(f=>f.humain),a=r.map(f=>`<tr class="hum"><td>${Pi(f.nom)}</td><td class="n">${Math.round(f.stats.vmax*3.6)} km/h</td><td class="n">${Math.round(f.stats.saut)} m</td><td class="n">${f.stats.air.toFixed(1).replace(".",",")} s</td><td class="n">${f.stats.derive.toFixed(1).replace(".",",")} s</td><td class="n">${f.stats.figures}</td></tr>`).join(""),o=t&&t.i>=jr.length-1,c=t?[...t.points].sort((f,p)=>p.p-f.p):null;this.act={suite:()=>t?o?n.quitter():n.lancerManche(t.i+1):n.recommencer(),menu:()=>n.quitter()},this.retour=null;let l=r[0],h=e.indexOf(l)+1,u=o?`${Pi(c[0].nom)}, champion du monde`:r.length===1?h===1?"Victoire !":h<=3?"Podium !":`${h}e place`:`${Pi(e[0].nom)} gagne`;this.montrer("resultats",`<div class="ec" style="z-index:6;background:linear-gradient(180deg,rgba(23,17,12,.62),rgba(23,17,12,.90))"><h1>${u}</h1><p>${Pi(n.def.nom)}, ${n.course.tours} tour${n.course.tours>1?"s":""}${t?`. Course ${t.i+1} de ${jr.length}`:""}</p><div class="res"><div><table><thead><tr><th></th><th>Pilote</th><th class="n">Temps</th><th class="n">Meilleur tour</th>${t?'<th class="n">Points</th>':""}</tr></thead><tbody>${i}</tbody></table></div><div>${t?`<h2>Championnat</h2><table>${c.map((f,p)=>`<tr class="${f.humain?"hum":""}"><td class="p">${p+1}</td><td>${Pi(f.nom)}</td><td class="n">${f.p}</td></tr>`).join("")}</table>`:`<h2>${r.length>1?"Les joueurs":"Ta course"}</h2><table><thead><tr><th></th><th class="n">Pointe</th><th class="n">Plus long saut</th><th class="n">En vol</th><th class="n">En d\xE9rive</th><th class="n">Figures</th></tr></thead>${a}</table>`}</div></div><div class="boutons">${this.plaque("suite","\u25B6",t?o?"Terminer":"Course suivante":"Rejouer","","petit")}${o?"":this.plaque("menu","\u2190",t?"Quitter le championnat":"Changer de circuit","","petit")}</div></div>`)}};var fm="mondial4roues.v1",lo=s=>document.getElementById(s),dm=[15,12,10,8,6,4,2,1],s_=[["Tremblay",88],["Gagnon",13],["Kowalski",55],["Moreau",9],["El Amrani",31],["Hutchinson",64],["B\xE9langer",27],["Santos",72],["Dubois",46]],yf=class{constructor(){let e={};try{e=JSON.parse(localStorage.getItem(fm))||{}}catch{}this.S=Object.assign({noms:["Joueur 1","Joueur 2","Joueur 3","Joueur 4"],nums:[7,22,101,4],couleurs:[0,1,2,3],circuit:0,tours:3,niveau:"normal",aide:!0,qualite:"",son:.8,mus:.4,vib:!0,ips:!1,partage:"auto",records:{},vue:0},e),this.monde=new Ol(lo("gl")),gs[this.S.qualite]||(this.S.qualite=this.deviner()),this.ent=new zl,this.son=new Hl,this.ath=new Gl(lo("ath")),this.ec=new ql(this),this.course=null,this.enPause=!1,this.mode="solo",this.der=performance.now(),this.ms=16,this.appliquer();let t=()=>{this.son.demarrer(),this.ec.nom&&!this.course&&this.son.musique("menu")};addEventListener("pointerdown",t),addEventListener("keydown",t),this.reveil=t,addEventListener("resize",()=>{this.taille(),this.course&&this.ath.monter(this.vues,this.monde.C,this.course)}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.course&&!this.enPause&&this.course.etat!=="fini"&&this.pauser(null,"Le jeu s\u2019est arr\xEAt\xE9 pendant que tu regardais ailleurs.")}),addEventListener("gamepaddisconnected",n=>{this.course&&!this.enPause&&this.humains&&this.humains.some(i=>i.src==="pad"+n.gamepad.index)&&this.pauser(null,"Une manette s\u2019est d\xE9branch\xE9e.")}),requestAnimationFrame(n=>this.boucle(n))}deviner(){try{let e=this.monde.r.getContext(),t=e.getExtension("WEBGL_debug_renderer_info"),n=String(t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER));if(/swift|llvm|software|basic render/i.test(n))return"basse";if(/nvidia|geforce|rtx|gtx|radeon|amd|apple m/i.test(n))return"haute"}catch{}return"moyenne"}sauver(){try{localStorage.setItem(fm,JSON.stringify(this.S))}catch{}}appliquer(){let e=this.S;this.monde.qual=gs[e.qualite],this.son.regler("vol",e.son),this.son.volMus=e.mus,this.son.musOn=e.mus>0,this.son.majMus(),this.ent.sansVib=!e.vib,this.course&&this.course.coureurs.forEach(n=>{n.humain&&(n.quad.aide=e.aide?1:.4)});let t=lo("ips");e.ips&&!t?(t=document.createElement("div"),t.id="ips",document.body.appendChild(t)):!e.ips&&t&&t.remove()}pleinEcran(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})}equipe(){let e=this.S,t=this.mode==="solo"?[{src:"solo",nom:e.noms[0],couleur:e.couleurs[0],num:e.nums[0]}]:this.places.filter(Boolean);this.humains=t;let n=t.map(o=>({...o,humain:!0,aide:e.aide?1:.4})),i=Jn((Date.now()&65535)+7),r=[...s_].sort(()=>i()-.5),a=0;for(;n.length<8;){for(;n.some(l=>l.couleur===a);)a++;let[o,c]=r.pop();n.push({nom:o,num:c,couleur:a,humain:!1})}return n}lancer(e){return this.champ=null,e===Qi.length?(this.eq=this.equipe(),this.champ={i:0,points:this.eq.map(t=>({nom:t.nom,humain:t.humain,p:0}))},this.lancerManche(0)):(this.eq=this.equipe(),this.charger(Qi[e]))}lancerManche(e){return this.champ.i=e,this.charger(jr[e])}recommencer(){if(!(this.champ&&this.course.etat==="fini"))return this.charger(this.def)}async charger(e){if(this.charge)return;this.charge=!0,this.def=e,this.enPause=!1,this.course=null,this.son.arret(),this.ath.vider(),this.ec.cacher();let t=lo("attente");t.hidden=!1,t.style.backgroundImage=`url(img/${e.id}.jpg)`;let n=["Dans les airs, tire le stick vers toi pour lever le nez, pousse pour le baisser.","D\xE9rape avec RB ou B : l\u2019arri\xE8re part, contre-braque et remets les gaz.","Trop vite sur un saut, tu retombes \xE0 plat. Vise la pente de r\xE9ception.","La nitro sert le mieux en sortie de virage, pas dedans.","Au d\xE9collage d\u2019un gros saut : RB ou B, plus le stick vers toi, et c\u2019est le backflip.","Garde le bouton de figure enfonc\xE9 sur un tr\xE8s grand saut : le pilote encha\xEEne un deuxi\xE8me tour.","Une figure r\xE9ussie recharge la nitro.","Swingarm City : garde la direction tenue en l\u2019air pour encha\xEEner les tours, rel\xE2che-la pour arr\xEAter.","Swingarm City : un coup de nitro avant le tremplin, et un cinqui\xE8me tour devient possible.","Le bidon dor\xE9 remplit les trois charges de nitro, mais il faut sauter pour l\u2019avoir.","\xC0 l\u2019ext\xE9rieur d\u2019un virage relev\xE9, le talus te porte : garde les gaz."];t.innerHTML=`<h1>${e.nom}</h1><p>${e.desc}</p><div class="jauge"><i></i></div><small></small>`;let i=(r,a)=>{t.querySelector("i").style.width=Math.round(r*100)+"%",t.querySelector("small").textContent=a};try{await this.monde.charger((h,u)=>i(h*.35,u));let{C:r,D:a}=await this.monde.monter(e,this.eq,(h,u)=>i(.35+h*.6,u)),o=this.eq.length,c=Jn((Date.now()&65535)+3),l=[...Array(o).keys()].sort(()=>c()-.5);this.course=new Ul(r,this.eq,{tours:this.S.tours,niveau:this.S.niveau,obstacles:a,graine:1+(Date.now()&4095),grille:l}),this.disposer(),this.taille(),this.course.coureurs.forEach((h,u)=>{h.quad.rp=[...h.quad.p],this.monde.mach[u].maj(h.quad,.016,0)}),this.vues.forEach((h,u)=>{this.monde.camera(u).mode=this.S.vue}),this.suivre(.016),i(.98,"Dernier coup d\u2019\u0153il"),await new Promise(h=>setTimeout(h,30));try{await this.monde.r.compileAsync(this.monde.sc,this.vues[0].cam)}catch{}this.monde.dessiner(this.vues,0),this.ath.monter(this.vues,r,this.course),this.son.demarrer(),this.son.course(o,this.vues.map(h=>h.id)),this.son.musique("course"),this.anec=n[Math.floor(Math.random()*n.length)],t.hidden=!0,this.vues.length===1&&this.ath.fil(this.vues[0].id,this.anec),this.der=performance.now()}catch(r){console.error(r),t.innerHTML=`<h1>Impossible de charger le circuit</h1><p>${String(r.message||r)}</p><small>Recharge la page. Si \xE7a recommence, essaie la qualit\xE9 \xAB Basse \xBB dans les r\xE9glages.</small>`}this.charge=!1}disposer(){let e=this.humains.length,t=innerWidth,n=innerHeight,i=t/n,r=this.S.partage,a;e===1?a=[[0,0,1,1]]:e===2?a=r==="cote"||r==="auto"&&i>2.1?[[0,0,.5,1],[.5,0,.5,1]]:[[0,.5,1,.5],[0,0,1,.5]]:e===3&&i>2.6?a=[[0,0,1/3,1],[1/3,0,1/3,1],[2/3,0,1/3,1]]:e===3?a=[[0,.5,.5,.5],[.5,.5,.5,.5],[.25,0,.5,.5]]:a=[[0,.5,.5,.5],[.5,.5,.5,.5],[0,0,.5,.5],[.5,0,.5,.5]],this.vues=a.map(([c,l,h,u],f)=>({x:c,y:l,w:h,h:u,id:f,cam:this.monde.camera(f).c,q:this.course.coureurs[f].quad,src:this.humains[f].src}));let o=this.monde.qual;this.monde.mach.forEach(c=>{c.seuil=o.m*(e>2?.5:e>1?.7:1)})}taille(){if(this.monde.taille(innerWidth,innerHeight,devicePixelRatio||1),this.course){let e=this.vues.length;this.disposer()}}pauser(e,t){!this.course||this.enPause||this.charge||(this.enPause=!0,this.son.pause(!0),this.ec.pause(e,t))}reprendre(){this.enPause=!1,this.ec.cacher(),this.son.pause(!1),this.der=performance.now(),this.ent.t={}}quitter(){this.enPause=!1,this.course=null,this.son.pause(!1),this.son.arret(),this.ath.vider(),this.son.musique("menu"),this.ec.circuits()}boucle(e){requestAnimationFrame(i=>this.boucle(i));let t=(e-this.der)/1e3;if(this.der=e,!(t>0)||this.gel)return;let n=t;t=Math.min(t,.06),this.ent.lire(t);try{if(this.course&&!this.enPause)this.jouer(t,n);else{let i=this.ent.menu(t);this.ent.pads.some(r=>r.ap.a||r.ap.start)&&this.reveil(),this.ec.nom&&(this.ec.naviguer(i),this.ec.nom==="accueil"&&this.ec.majManettes()),this.course&&this.enPause&&this.ec.nom==="pause"&&this.ent.pads.some(r=>r.ap.start)&&this.reprendre(),this.course&&this.enPause&&this.redessin&&(this.redessin=!1)}}catch(i){this.err||(this.err=1,console.error(i))}this.ent.finir()}jouer(e,t){let n=this.course,i=this.monde;if(n.etat==="fini"){let u=this.ent.menu(e);if(this.ec.naviguer(u),!this.course||this.charge)return}if(this.vues.forEach((u,f)=>{let p=n.coureurs[u.id],g=p.quad,x=this.ent.joueur(u.src,e,g.vit);if(u.e=x,x.pause&&n.etat!=="fini"&&this.pauser(u.src),x.cam){let d=i.camera(f);d.mode=(d.mode+1)%3,d.ok=!1,this.S.vue=d.mode,this.sauver()}if(p.fini)return;let m=g.cmd;m.gaz=x.gaz,m.frein=x.frein,m.dir=x.dir,m.drift=x.drift,m.figX=x.figX,m.figY=x.figY,m.figAge=x.figAge,x.nitro&&(this.demN=u.dn=.25),m.nitro=!1,u.dn>0&&(u.dn-=e,m.nitro=!0,g.tNitro>0&&(u.dn=0)),m.tang=g.air?x.tang+(x.tangK||0):x.tang*.9,x.remise&&n.etat==="course"&&g.vitesse()<40&&(n.replacer(p),i.camera(f).ok=!1)}),this.enPause)return;n.pas(e);let r=n.acc;for(let u of n.coureurs){let f=u.quad;f.rp=f.rp||[0,0,0];for(let p=0;p<3;p++)f.rp[p]=f.p[p]+f.v[p]*r}this.evenements(),i.mach.forEach((u,f)=>u.maj(n.coureurs[f].quad,e,i.t)),i.eff.maj(e,i.t,n.coureurs),this.suivre(e),i.dessiner(this.vues,e),this.ath.maj(n);let a=this.vues.map((u,f)=>{let p=i.camera(f);return{p:p.p,d:p.dir}}),o=0,c=this.vues[0].q,l=i.C,h=n.coureurs[this.vues[0].id].s||0;o=Math.max(0,1-Math.min(Math.abs(h-30),l.L-Math.abs(h-30))/70);for(let u of l.sauts)u.h>1.6&&(o=Math.max(o,.7*(1-Math.abs(h-u.slip)/40)));if(this.son.maj(n.coureurs.map(u=>u.quad),a,e,o),this.ms+=(t*1e3-this.ms)*.04,this.tC=(this.tC||0)+e,this.tC>1.2){this.tC=0;let u=i.ech;this.ms>21.5&&u>.55?u=Math.max(.55,u*.9):this.ms<12.5&&u<1&&(u=Math.min(1,u*1.05)),u!==i.ech&&(i.ech=u,this.taille());let f=lo("ips");f&&(f.textContent=Math.round(1e3/this.ms)+" i/s, "+i.lw+"\xD7"+i.lh)}}suivre(e){let t=this.monde;this.vues.forEach((n,i)=>{let r=this.course.coureurs[n.id],a=n.e||{},o=a.camX||0;r.fini&&(n.or=(n.or||0)+e*.16,o=Math.min(.55,n.or)*(n.id%2?-1:1));let c=t.suivre(i,n.q,e,{arriere:a.arriere&&!r.fini,camX:o,camY:a.camY});n.cam=c.c,n.flou=c.flou,n.noir=c.noir,n.casque=c.casque})}evenements(){let e=this.course,t=this.monde,n=this.ath,i=this.son,r=a=>this.vues.findIndex(o=>o.id===a);for(let a of e.evts){let o=a[1],c=typeof o=="number"?r(o):-1,l=c>=0,h=l?this.vues[c]:null,u=typeof o=="number"&&e.coureurs[o]?e.coureurs[o].quad:null,f=(p,g,x)=>l&&h.e&&this.ent.vibrer(h.e.manette||h.src.startsWith("pad")&&(this.ent.pads.find(m=>"pad"+m.idx===h.src)||{}).gp,p,g,x);switch(a[0]){case"bip":n.gros(a[1]),i.jouer("bip");break;case"depart":n.gros("Go !"),i.jouer("go"),this.vues.forEach(p=>p.e&&this.ent.vibrer(p.e.manette,.4,.8,250));break;case"reception":{let p=ce(a[5]/9,0,1.2);u&&t.eff.gerbe(u.p[0],u.p[1]-.45,u.p[2],a[5],u.roues[2].pous,u.v),l&&(t.camera(c).secousse=Math.max(t.camera(c).secousse,p*1.1),a[5]>2.5&&i.jouer("reception",p),f(p,p*.6,90+160*p));break}case"beauSaut":l&&a[2]>12&&(n.fil(o,"Saut de "+Math.round(a[2])+" m"),i.jouer("saut"));break;case"derive":l&&a[2]>1&&n.fil(o,"D\xE9rive de "+a[2].toFixed(1).replace(".",",")+" s");break;case"figure":l&&(n.message(o,a[2],a[3],1.7),i.jouer("or"),f(.3,.8,260));break;case"figRatee":l&&n.fil(o,"Figure rat\xE9e");break;case"figTropBas":l&&n.fil(o,"Pas assez haut pour une figure");break;case"nitro":l&&(i.jouer("nitro"),f(.6,.9,500));break;case"fleche":l&&(i.jouer("fleche"),f(.4,.7,260));break;case"jauge":l&&(i.jouer("jauge"),n.fil(o,"Nitro recharg\xE9e"));break;case"bidon":t.eff.eclat(a[2].x,a[2].y,a[2].z,a[2].or?[1.6,1,.2]:[.3,.8,1.8]),l&&(i.jouer(a[2].or?"or":"bidon"),n.fil(o,a[3]?a[2].or?"Bidon dor\xE9 : nitro pleine":"Nitro +1":"R\xE9serve d\xE9j\xE0 pleine"),f(.1,.5,120));break;case"chute":u&&t.eff.gerbe(u.p[0],u.p[1]-.3,u.p[2],8,u.roues[2].pous,u.v),l&&(i.jouer("chute"),n.message(o,"A\xEFe !","",1.3),t.camera(c).secousse=1.6,f(1,1,420));break;case"replace":l&&(t.camera(c).ok=!1,t.camera(c).noir=1);break;case"choc":{let p=r(a[2]),g=ce(a[3]/8,.15,1);(l||p>=0)&&i.jouer("choc",g);for(let[x,m]of[[c,o],[p,a[2]]])if(x>=0){t.camera(x).secousse=Math.max(t.camera(x).secousse,g*.8);let d=this.vues[x];d.e&&this.ent.vibrer(d.e.manette,g*.8,g,130)}break}case"obstacle":if(l){let p=ce(a[3]/9,.15,1);i.jouer("choc",p),t.camera(c).secousse=p,f(p,p,180)}break;case"tour":if(l){let p=e.coureurs[o],g=this.S.records[this.def.id],x=!g||a[3]<g.t;if(x&&(this.S.records[this.def.id]={t:a[3],n:p.nom},this.sauver()),a[2]<e.tours){let m=a[2]===e.tours-1;n.message(o,m?"Dernier tour !":$n(a[3]),x?"Record du circuit : "+$n(a[3]):m?$n(a[3]):"",2),i.jouer(m?"dernier":"tour")}}break;case"arrivee":{let p=e.coureurs[o];if(l){n.message(o,a[2]===1?"Victoire !":a[2]+"e place",$n(p.fini),4),i.jouer("arrivee"),f(.7,.7,600);let g=t.C.point(4,0);t.eff.confettis(g.x,g.y+5,g.z)}break}case"place":l&&i.jouer(a[2]<a[3]?"place":"perdu");break;case"fin":this.fin();break}}e.evts.length=0}fin(){let e=this.course.classement;this.champ&&e.forEach((t,n)=>{t.gain=dm[n],this.champ.points[t.id].p+=dm[n]}),this.ath.vider(),this.ec.resultats(e,this.champ)}},pm=window.jeu=new yf;pm.ec.accueil();addEventListener("message",s=>{s.data&&s.data.type==="mathopo:son"&&pm.son.regler("actif",!!s.data.son)});})();
