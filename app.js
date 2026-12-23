"use strict";(()=>{var rh=0,pl=1,ah=2;var Si=1,oh=2,ds=3,ni=0,ke=1,je=2,Ei=0,fs=1,ml=2,gl=3,_l=4,lh=5;var bi=100,ch=101,hh=102,uh=103,dh=104,fh=200,ph=201,mh=202,gh=203,xl=204,vl=205,_h=206,xh=207,vh=208,yh=209,Mh=210,Sh=211,Eh=212,bh=213,wh=214,jr=0,ta=1,ea=2,qi=3,na=4,ia=5,sa=6,ra=7,yl=0,Th=1,Ah=2,An=0,Ml=1,Sl=2,El=3,bl=4,wl=5,Tl=6,rr=7;var Al=300,zn=301,ii=302,ar=303,or=304,Yi=1e3,Mn=1001,aa=1002,ve=1003,Na=1004;var Rl=1005;var ze=1006,Rh=1007;var wi=1008;var He=1009,Pl=1010,Cl=1011,ps=1012,Fa=1013,pn=1014,Ge=1015,mn=1016,Ua=1017,Oa=1018,Ti=1020,Il=35902,Ll=35899,Nl=1021,Fl=1022,gn=1023,Sn=1026,Rn=1027,Da=1028,Ba=1029,si=1030,za=1031;var ka=1033,lr=33776,cr=33777,hr=33778,ur=33779,Ga=35840,Va=35841,Ha=35842,Wa=35843,Qa=36196,Xa=37492,qa=37496,Ya=37488,Za=37489,dr=37490,$a=37491,Ja=37808,Ka=37809,ja=37810,to=37811,eo=37812,no=37813,io=37814,so=37815,ro=37816,ao=37817,oo=37818,lo=37819,co=37820,ho=37821,uo=36492,fo=36494,po=36495,mo=36283,go=36284,fr=36285,_o=36286;var Is=2300,oa=2301,$r=2302,il=2303,sl=2400,rl=2401,al=2402;var Ph=3200;var xo=0,Ch=1,kn="",Fe="srgb",Ls="srgb-linear",Ns="linear",ce="srgb";var Jr=7680;var Ih=519,Lh=512,Nh=513,Fh=514,Ul=515,Uh=516,Oh=517,Ol=518,Dl=519,Dh=35044;var Bl="300 es",en=2e3,Zi=2001;function Vu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Hu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hu.Float16Array=Float16Array);function Wu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $i(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bh(){let i=$i("canvas");return i.style.display="block",i}var Ec={},Ji=null;function zl(...i){let t="THREE."+i.shift();Ji?Ji("log",t,...i):console.log(t,...i)}function zh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ht(...i){i=zh(i);let t="THREE."+i.shift();if(Ji)Ji("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Vt(...i){i=zh(i);let t="THREE."+i.shift();if(Ji)Ji("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function nn(...i){let t=i.join(" ");t in Ec||(Ec[t]=!0,Ht(...i))}function kh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Gh={[jr]:jr,[ea]:sa,[na]:na,[qi]:ia,[ta]:ta,[sa]:ea,[ra]:ra,[ia]:qi},En=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bc=1234567,As=Math.PI/180,Ki=180/Math.PI;function Ai(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function kl(i,t){return(i%t+t)%t}function Qu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Xu(i,t,e){return i!==t?(e-i)/(t-i):0}function Rs(i,t,e){return(1-e)*i+e*t}function qu(i,t,e,n){return Rs(i,t,1-Math.exp(-e*n))}function Yu(i,t=1){return t-Math.abs(kl(i,t*2)-t)}function Zu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $u(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ju(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ku(i,t){return i+Math.random()*(t-i)}function ju(i){return i*(.5-Math.random())}function td(i){i!==void 0&&(bc=i);let t=bc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ed(i){return i*As}function nd(i){return i*Ki}function id(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function sd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function pr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function rd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:Ht("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Hh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var vo={DEG2RAD:As,RAD2DEG:Ki,generateUUID:Ai,clamp:jt,euclideanModulo:kl,mapLinear:Qu,inverseLerp:Xu,lerp:Rs,damp:qu,pingpong:Yu,smoothstep:Zu,smootherstep:$u,randInt:Ju,randFloat:Ku,randFloatSpread:ju,seededRandom:td,degToRad:ed,radToDeg:nd,isPowerOfTwo:id,ceilPowerOfTwo:sd,floorPowerOfTwo:pr,setQuaternionFromProperEuler:rd,normalize:Hh,denormalize:Vh},ql=class ql{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ql.prototype.isVector2=!0;var _t=ql,qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*y;g<0&&(u=-u,f=-f,p=-p,y=-y,g=-g);let _=1-o;if(g<.9995){let w=Math.acos(g),T=Math.sin(w);_=Math.sin(_*w)/T,o=Math.sin(o*w)/T,l=l*_+u*o,c=c*_+f*o,h=h*_+p*o,d=d*_+y*o}else{l=l*_+u*o,c=c*_+f*o,h=h*_+p*o,d=d*_+y*o;let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Yl=class Yl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lo.copy(this).projectOnVector(t),this.sub(Lo)}reflect(t){return this.sub(Lo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yl.prototype.isVector3=!0;var F=Yl,Lo=new F,wc=new qe,Zl=class Zl{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],y=s[0],g=s[3],_=s[6],w=s[1],T=s[4],S=s[7],A=s[2],E=s[5],m=s[8];return r[0]=a*y+o*w+l*A,r[3]=a*g+o*T+l*E,r[6]=a*_+o*S+l*m,r[1]=c*y+h*w+d*A,r[4]=c*g+h*T+d*E,r[7]=c*_+h*S+d*m,r[2]=u*y+f*w+p*A,r[5]=u*g+f*T+p*E,r[8]=u*_+f*S+p*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(No.makeScale(t,e)),this}rotate(t){return nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(No.makeRotation(-t)),this}translate(t,e){return nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(No.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Zl.prototype.isMatrix3=!0;var Zt=Zl,No=new Zt,Tc=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ac=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ad(){let i={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(s.r=Dn(s.r),s.g=Dn(s.g),s.b=Dn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?Ns:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ls]:{primaries:t,whitePoint:n,transfer:Ns,toXYZ:Tc,fromXYZ:Ac,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:Tc,fromXYZ:Ac,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),i}var se=ad();function Dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ii,la=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ii===void 0&&(Ii=$i("canvas")),Ii.width=t.width,Ii.height=t.height;let s=Ii.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ii}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$i("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Dn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Dn(e[n]/255)*255):e[n]=Dn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},od=0,ji=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Ai(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fo(s[a].image)):r.push(Fo(s[a]))}else r=Fo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?la.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var ld=0,Uo=new F,Oe=class i extends En{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mn,s=Mn,r=ze,a=wi,o=gn,l=He,c=i.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Ai(),this.name="",this.source=new ji(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uo).x}get height(){return this.source.getSize(Uo).y}get depth(){return this.source.getSize(Uo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Al)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yi:t.x=t.x-Math.floor(t.x);break;case Mn:t.x=t.x<0?0:1;break;case aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yi:t.y=t.y-Math.floor(t.y);break;case Mn:t.y=t.y<0?0:1;break;case aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=Al;Oe.DEFAULT_ANISOTROPY=1;var $l=class $l{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],y=l[2],g=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,S=(f+1)/2,A=(_+1)/2,E=(h+u)/4,m=(d+y)/4,M=(p+g)/4;return T>S&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=E/n,r=m/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=m/r,s=M/r),this.set(n,s,r,e),this}let w=Math.sqrt((g-p)*(g-p)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(g-p)/w,this.y=(d-y)/w,this.z=(u-h)/w,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$l.prototype.isVector4=!0;var de=$l,ca=class extends En{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Oe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ji(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ye=class extends ca{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fs=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ha=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var La=class La{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,y,g)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,y,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=u,_[3]=f,_[7]=p,_[11]=y,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new La().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Li.setFromMatrixColumn(t,0).length(),r=1/Li.setFromMatrixColumn(t,1).length(),a=1/Li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,y=c*d;e[0]=u+y*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,y=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cd,t,hd)}lookAt(t,e,n){let s=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),Hn.crossVectors(n,We),Hn.lengthSq()===0&&(Math.abs(n.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),Hn.crossVectors(n,We)),Hn.normalize(),Sr.crossVectors(We,Hn),s[0]=Hn.x,s[4]=Sr.x,s[8]=We.x,s[1]=Hn.y,s[5]=Sr.y,s[9]=We.y,s[2]=Hn.z,s[6]=Sr.z,s[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],y=n[6],g=n[10],_=n[14],w=n[3],T=n[7],S=n[11],A=n[15],E=s[0],m=s[4],M=s[8],U=s[12],R=s[1],L=s[5],k=s[9],N=s[13],B=s[2],H=s[6],$=s[10],z=s[14],nt=s[3],X=s[7],tt=s[11],pt=s[15];return r[0]=a*E+o*R+l*B+c*nt,r[4]=a*m+o*L+l*H+c*X,r[8]=a*M+o*k+l*$+c*tt,r[12]=a*U+o*N+l*z+c*pt,r[1]=h*E+d*R+u*B+f*nt,r[5]=h*m+d*L+u*H+f*X,r[9]=h*M+d*k+u*$+f*tt,r[13]=h*U+d*N+u*z+f*pt,r[2]=p*E+y*R+g*B+_*nt,r[6]=p*m+y*L+g*H+_*X,r[10]=p*M+y*k+g*$+_*tt,r[14]=p*U+y*N+g*z+_*pt,r[3]=w*E+T*R+S*B+A*nt,r[7]=w*m+T*L+S*H+A*X,r[11]=w*M+T*k+S*$+A*tt,r[15]=w*U+T*N+S*z+A*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],y=t[7],g=t[11],_=t[15],w=l*f-c*u,T=o*f-c*d,S=o*u-l*d,A=a*f-c*h,E=a*u-l*h,m=a*d-o*h;return e*(y*w-g*T+_*S)-n*(p*w-g*A+_*E)+s*(p*T-y*A+_*m)-r*(p*S-y*E+g*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],y=t[13],g=t[14],_=t[15],w=e*o-n*a,T=e*l-s*a,S=e*c-r*a,A=n*l-s*o,E=n*c-r*o,m=s*c-r*l,M=h*y-d*p,U=h*g-u*p,R=h*_-f*p,L=d*g-u*y,k=d*_-f*y,N=u*_-f*g,B=w*N-T*k+S*L+A*R-E*U+m*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return t[0]=(o*N-l*k+c*L)*H,t[1]=(s*k-n*N-r*L)*H,t[2]=(y*m-g*E+_*A)*H,t[3]=(u*E-d*m-f*A)*H,t[4]=(l*R-a*N-c*U)*H,t[5]=(e*N-s*R+r*U)*H,t[6]=(g*S-p*m-_*T)*H,t[7]=(h*m-u*S+f*T)*H,t[8]=(a*k-o*R+c*M)*H,t[9]=(n*R-e*k-r*M)*H,t[10]=(p*E-y*S+_*w)*H,t[11]=(d*S-h*E-f*w)*H,t[12]=(o*U-a*L-l*M)*H,t[13]=(e*L-n*U+s*M)*H,t[14]=(y*T-p*A-g*w)*H,t[15]=(h*A-d*T+u*w)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,y=a*h,g=a*d,_=o*d,w=l*c,T=l*h,S=l*d,A=n.x,E=n.y,m=n.z;return s[0]=(1-(y+_))*A,s[1]=(f+S)*A,s[2]=(p-T)*A,s[3]=0,s[4]=(f-S)*E,s[5]=(1-(u+_))*E,s[6]=(g+w)*E,s[7]=0,s[8]=(p+T)*m,s[9]=(g-w)*m,s[10]=(1-(u+y))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Li.set(s[0],s[1],s[2]).length(),o=Li.set(s[4],s[5],s[6]).length(),l=Li.set(s[8],s[9],s[10]).length();r<0&&(a=-a),on.copy(this);let c=1/a,h=1/o,d=1/l;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=d,on.elements[9]*=d,on.elements[10]*=d,e.setFromRotationMatrix(on),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=en,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===en)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Zi)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=en,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===en)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Zi)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};La.prototype.isMatrix4=!0;var he=La,Li=new F,on=new he,cd=new F(0,0,0),hd=new F(1,1,1),Hn=new F,Sr=new F,We=new F,Rc=new he,Pc=new qe,dn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var Us=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ud=0,Cc=new F,Ni=new qe,Ln=new he,Er=new F,ys=new F,dd=new F,fd=new qe,Ic=new F(1,0,0),Lc=new F(0,1,0),Nc=new F(0,0,1),Fc={type:"added"},pd={type:"removed"},Fi={type:"childadded",child:null},Oo={type:"childremoved",child:null},Do=!0,Bo=!0,Ze=class i extends En{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new dn,n=new qe,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Zt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Do,this.matrixWorldAutoUpdate=Bo,this.matrixWorldNeedsUpdate=!1,this.layers=new Us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.premultiply(Ni),this}rotateX(t){return this.rotateOnAxis(Ic,t)}rotateY(t){return this.rotateOnAxis(Lc,t)}rotateZ(t){return this.rotateOnAxis(Nc,t)}translateOnAxis(t,e){return Cc.copy(t).applyQuaternion(this.quaternion),this.position.add(Cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ic,t)}translateY(t){return this.translateOnAxis(Lc,t)}translateZ(t){return this.translateOnAxis(Nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Er.copy(t):Er.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(ys,Er,this.up):Ln.lookAt(Er,ys,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Ni.setFromRotationMatrix(Ln),this.quaternion.premultiply(Ni.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fc),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pd),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fc),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Do}static set DEFAULT_MATRIX_AUTO_UPDATE(t){nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Do=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bo=t}};Ze.DEFAULT_UP=new F(0,1,0);var Ve=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},md={type:"move"},ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),_=this._getHandJoint(c,y);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(md)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ln={h:0,s:0,l:0},ui={h:0,s:0,l:0};function zo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=kl(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=zo(a,r,t+1/3),this.g=zo(a,r,t),this.b=zo(a,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=Wh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Dn(t.r),this.g=Dn(t.g),this.b=Dn(t.b),this}copyLinearToSRGB(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return se.workingToColorSpace(Ne.copy(this),t),Math.round(jt(Ne.r*255,0,255))*65536+Math.round(jt(Ne.g*255,0,255))*256+Math.round(jt(Ne.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Ne.copy(this),e);let n=Ne.r,s=Ne.g,r=Ne.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Fe){se.workingToColorSpace(Ne.copy(this),t);let e=Ne.r,n=Ne.g,s=Ne.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ln),this.setHSL(ln.h+t,ln.s+e,ln.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ln),t.getHSL(ui),ln.s===0&&(ln.h=ui.h),ui.s===0&&(ui.h=ln.h);let n=Rs(ln.h,ui.h,e),s=Rs(ln.s,ui.s,e),r=Rs(ln.l,ui.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ne=new Wt;Wt.NAMES=Wh;var Os=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},es=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},cn=new F,Nn=new F,ko=new F,Fn=new F,Ui=new F,Oi=new F,Uc=new F,Go=new F,Vo=new F,Ho=new F,Wo=new de,Qo=new de,Xo=new de,Ds=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),cn.subVectors(t,e),s.cross(cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){cn.subVectors(s,e),Nn.subVectors(n,e),ko.subVectors(t,e);let a=cn.dot(cn),o=cn.dot(Nn),l=cn.dot(ko),c=Nn.dot(Nn),h=Nn.dot(ko),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Wo.setScalar(0),Qo.setScalar(0),Xo.setScalar(0),Wo.fromBufferAttribute(t,e),Qo.fromBufferAttribute(t,n),Xo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Wo,r.x),a.addScaledVector(Qo,r.y),a.addScaledVector(Xo,r.z),a}static isFrontFacing(t,e,n,s){return cn.subVectors(n,e),Nn.subVectors(t,e),cn.cross(Nn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),cn.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ui.subVectors(s,n),Oi.subVectors(r,n),Go.subVectors(t,n);let l=Ui.dot(Go),c=Oi.dot(Go);if(l<=0&&c<=0)return e.copy(n);Vo.subVectors(t,s);let h=Ui.dot(Vo),d=Oi.dot(Vo);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ui,a);Ho.subVectors(t,r);let f=Ui.dot(Ho),p=Oi.dot(Ho);if(p>=0&&f<=p)return e.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Oi,o);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Uc.subVectors(r,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Uc,o);let _=1/(g+y+u);return a=y*_,o=u*_,e.copy(n).addScaledVector(Ui,a).addScaledVector(Oi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hn):hn.fromBufferAttribute(r,a),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(t.matrixWorld),this.union(br)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ms),wr.subVectors(this.max,Ms),Di.subVectors(t.a,Ms),Bi.subVectors(t.b,Ms),zi.subVectors(t.c,Ms),!qo(gd,Di,Bi,zi,wr)))return!1;Wn.subVectors(Bi,Di),Qn.subVectors(zi,Bi),di.subVectors(Di,zi);let e=[0,-Wn.z,Wn.y,0,-Qn.z,Qn.y,0,-di.z,di.y,Wn.z,0,-Wn.x,Qn.z,0,-Qn.x,di.z,0,-di.x,-Wn.y,Wn.x,0,-Qn.y,Qn.x,0,-di.y,di.x,0];return qo(e,Di,Bi,zi,wr)?(Tr.crossVectors(Wn,Qn),e=[Tr.x,Tr.y,Tr.z],qo(e,Di,Bi,zi,wr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Un=[new F,new F,new F,new F,new F,new F,new F,new F],hn=new F,br=new bn,Di=new F,Bi=new F,zi=new F,Wn=new F,Qn=new F,di=new F,Ms=new F,wr=new F,Tr=new F,fi=new F,gd=[1,0,0,0,1,0,0,0,1];function qo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fi.fromArray(i,r);let o=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),l=t.dot(fi),c=e.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var be=new F,Ar=new _t,_d=0,Xe=class extends En{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_d++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dh,this.updateRanges=[],this.gpuType=Ge,this.version=0,this._normalizationScale=t!==void 0?Gl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ar.fromBufferAttribute(this,e),Ar.applyMatrix3(t),this.setXY(e,Ar.x,Ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hh(t,this.array)}};var ns=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var is=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Se=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},xd=new bn,Ss=new F,Yo=new F,qn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ss.subVectors(t,this.center);let e=Ss.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ss,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ss.copy(t.center).add(Yo)),this.expandByPoint(Ss.copy(t.center).sub(Yo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vd=0,tn=new he,Zo=new Ze,ki=new F,Qe=new bn,Es=new bn,vn=new F,Rr=new F,Pr=new F,$e=class i extends En{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vu(t)?is:ns)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return Zo.lookAt(t),Zo.updateMatrix(),this.applyMatrix4(Zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Rr.addVectors(this.boundingBox.min,Qe.min),Pr.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Rr),this.boundingBox.expandByPoint(Pr)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(Rr.addVectors(Qe.min,Es.min),Pr.addVectors(Qe.max,Es.max),Qe.expandByPoint(Rr),Qe.expandByPoint(Pr)):(Qe.expandByPoint(Es.min),Qe.expandByPoint(Es.max))}Qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vn.fromBufferAttribute(o,c),l&&(ki.fromBufferAttribute(t,c),vn.add(ki)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new F,l[U]=new F;let h=new F,d=new F,u=new F,f=new _t,p=new _t,y=new _t,g=new F,_=new F;function w(U,R,L){c[U]=c[R]=c[L]=1,h.fromBufferAttribute(n,U),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,U),p.fromBufferAttribute(r,R),y.fromBufferAttribute(r,L),d.sub(h),u.sub(h),p.sub(f),y.sub(f);let k=1/(p.x*y.y-y.x*p.y);isFinite(k)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(u,-p.y).multiplyScalar(k),_.copy(u).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(k),o[U].add(g),o[R].add(g),o[L].add(g),l[U].add(_),l[R].add(_),l[L].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let U=0,R=T.length;U<R;++U){let L=T[U],k=L.start,N=L.count;for(let B=k,H=Math.min(t.count,k+N);B<H;B+=3)w(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let S=new F,A=new F,E=new F,m=new F;function M(U){E.fromBufferAttribute(s,U),m.copy(E);let R=o[U];S.copy(R),S.sub(E.multiplyScalar(E.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),A.crossVectors(m,R);let k=A.dot(l[U])<0?-1:1;a.setXYZW(U,S.x,S.y,S.z,k)}for(let U=0,R=n.count;U<R;++U)c[U]&&M(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let _=0;_<h;_++)u[p++]=c[f++]}return new Xe(u,h,d)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $o=new F,yd=new F,Md=new Zt,un=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$o.subVectors(n,e).cross(yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta($o),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Md.getNormalMatrix(t),s=this.coplanarPoint($o).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sd=0,Yn=class extends En{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=fs,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xl,this.blendDst=vl,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var On=new F,Jo=new F,Cr=new F,Ir=new F,ua=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jo.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),Ir.copy(this.origin).sub(Jo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Cr),o=Ir.dot(this.direction),l=-Ir.dot(Cr),c=Ir.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Jo).addScaledVector(Cr,u),f}intersectSphere(t,e){if(t.radius<0)return null;On.subVectors(t.center,this.origin);let n=On.dot(this.direction),s=On.dot(On)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,y=e.y-a.y,g=e.z-a.z,_=n.x-a.x,w=n.y-a.y,T=n.z-a.z,S=Math.abs(l),A=Math.abs(c),E=Math.abs(h),m,M,U,R,L,k,N,B,H,$,z,nt;if(S>=A&&S>=E?(U=l,k=d,H=p,nt=_,l>=0?(m=c,M=h,R=u,L=f,N=y,B=g,$=w,z=T):(m=h,M=c,R=f,L=u,N=g,B=y,$=T,z=w)):A>=E?(U=c,k=u,H=y,nt=w,c>=0?(m=h,M=l,R=f,L=d,N=g,B=p,$=T,z=_):(m=l,M=h,R=d,L=f,N=p,B=g,$=_,z=T)):(U=h,k=f,H=g,nt=T,h>=0?(m=l,M=c,R=d,L=u,N=p,B=y,$=_,z=w):(m=c,M=l,R=u,L=d,N=y,B=p,$=w,z=_)),U===0)return null;let X=m/U,tt=M/U,pt=1/U,St=R-X*k,Qt=L-tt*k,Y=N-X*H,mt=B-tt*H,At=$-X*nt,It=z-tt*nt,ut=At*mt-It*Y,Pt=St*It-Qt*At,oe=Y*Qt-mt*St;if(s){if(ut<0||Pt<0||oe<0)return null}else if((ut<0||Pt<0||oe<0)&&(ut>0||Pt>0||oe>0))return null;let Bt=ut+Pt+oe;if(Bt===0)return null;let Xt=pt*(ut*k+Pt*H+oe*nt);return(Bt>0?Xt<0:Xt>0)?null:this.at(Xt/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fn=class extends Yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Oc=new he,pi=new ua,Lr=new qn,Dc=new F,Nr=new F,Fr=new F,Ur=new F,Bc=new F,zc=new F,kc=new F,Or=new _t,Dr=new _t,Br=new _t,Ko=new de,zr=new de,Gc=new F,kr=new F,ge=class extends Ze{constructor(t=new $e,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){zr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Ko.fromBufferAttribute(a[c],e),o?zr.addScaledVector(Ko,d):zr.addScaledVector(Ko.sub(n),d))}n.add(zr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(r),pi.copy(t.ray).recast(t.near),!(Lr.containsPoint(pi.origin)===!1&&(pi.intersectSphere(Lr,Dc)===null||pi.origin.distanceToSquared(Dc)>(t.far-t.near)**2))&&(Oc.copy(r).invert(),pi.copy(t.ray).applyMatrix4(Oc),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=u.length;p<y;p++){let g=u[p],_=a[g.materialIndex],w=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=w,A=T;S<A;S+=3){let E=o.getX(S),m=o.getX(S+1),M=o.getX(S+2);s=Gr(this,_,t,n,c,h,d,E,m,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=p,_=y;g<_;g+=3){let w=o.getX(g),T=o.getX(g+1),S=o.getX(g+2);s=Gr(this,a,t,n,c,h,d,w,T,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=u.length;p<y;p++){let g=u[p],_=a[g.materialIndex],w=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=w,A=T;S<A;S+=3){let E=S,m=S+1,M=S+2;s=Gr(this,_,t,n,c,h,d,E,m,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,_=y;g<_;g+=3){let w=g,T=g+1,S=g+2;s=Gr(this,a,t,n,c,h,d,w,T,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Ed(i,t,e,n,s,r,a,o){let l;if(t.side===ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ni,o),l===null)return null;kr.copy(o),kr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(kr);return c<e.near||c>e.far?null:{distance:c,point:kr.clone(),object:i}}function Gr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Nr),i.getVertexAttribute("position",l,Fr),i.getVertexAttribute("position",c,Ur);let h=Ed(i,t,e,n,Nr,Fr,Ur,Gc);if(h){let d=new F;Ds.getBarycoord(Gc,Nr,Fr,Ur,d),s&&(i.getVertexAttribute("uv",o,Or),i.getVertexAttribute("uv",l,Dr),i.getVertexAttribute("uv",c,Br),h.uv=new _t().addScaledVector(Or,d.x).addScaledVector(Dr,d.y).addScaledVector(Br,d.z)),r&&(i.getVertexAttribute("uv1",o,Or),i.getVertexAttribute("uv1",l,Dr),i.getVertexAttribute("uv1",c,Br),h.uv1=new _t().addScaledVector(Or,d.x).addScaledVector(Dr,d.y).addScaledVector(Br,d.z)),a&&(i.getVertexAttribute("normal",o,Bc),i.getVertexAttribute("normal",l,zc),i.getVertexAttribute("normal",c,kc),h.normal=new F().addScaledVector(Bc,d.x).addScaledVector(zc,d.y).addScaledVector(kc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};Ds.getNormal(Nr,Fr,Ur,u.normal),h.face=u,h.barycoord=d}return h}var Bs=class extends Oe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ve,h=ve,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ss=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gi=new he,Vc=new he,Vr=[],Hc=new bn,bd=new he,bs=new ge,ws=new qn,Zn=class extends ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gi),Hc.copy(t.boundingBox).applyMatrix4(Gi),this.boundingBox.union(Hc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gi),ws.copy(t.boundingSphere).applyMatrix4(Gi),this.boundingSphere.union(ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),t.ray.intersectsSphere(ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gi),Vc.multiplyMatrices(n,Gi),bs.matrixWorld=Vc,bs.raycast(t,Vr);for(let a=0,o=Vr.length;a<o;a++){let l=Vr[a];l.instanceId=r,l.object=this,e.push(l)}Vr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bs(new Float32Array(s*this.count),s,this.count,Da,Ge));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},mi=new qn,wd=new _t(.5,.5),Hr=new F,$n=class{constructor(t=new un,e=new un,n=new un,s=new un,r=new un,a=new un){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=en,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],y=r[9],g=r[10],_=r[11],w=r[12],T=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,_-p,A-w).normalize(),s[1].setComponents(c+a,f+h,_+p,A+w).normalize(),s[2].setComponents(c+o,f+d,_+y,A+T).normalize(),s[3].setComponents(c-o,f-d,_-y,A-T).normalize(),n)s[4].setComponents(l,u,g,S).normalize(),s[5].setComponents(c-l,f-u,_-g,A-S).normalize();else if(s[4].setComponents(c-l,f-u,_-g,A-S).normalize(),e===en)s[5].setComponents(c+l,f+u,_+g,A+S).normalize();else if(e===Zi)s[5].setComponents(l,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(t){mi.center.set(0,0,0);let e=wd.distanceTo(t.center);return mi.radius=.7071067811865476+e,mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Hr.x=s.normal.x>0?t.max.x:t.min.x,Hr.y=s.normal.y>0?t.max.y:t.min.y,Hr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wc=new he,da=class i{constructor(){this.coordinateSystem=en,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $n),n[s].setFromProjectionMatrix(Wc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $n),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var zs=class extends Oe{constructor(t=[],e=zn,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ks=class extends Oe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bn=class extends Oe{constructor(t,e,n=pn,s,r,a,o=ve,l=ve,c,h=Sn,d=1){if(h!==Sn&&h!==Rn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ji(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Gs=class extends Bn{constructor(t,e=pn,n=zn,s,r,a=ve,o=ve,l,c=Sn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vs=class extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},wn=class i extends $e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(d,2));function p(y,g,_,w,T,S,A,E,m,M,U){let R=S/m,L=A/M,k=S/2,N=A/2,B=E/2,H=m+1,$=M+1,z=0,nt=0,X=new F;for(let tt=0;tt<$;tt++){let pt=tt*L-N;for(let St=0;St<H;St++){let Qt=St*R-k;X[y]=Qt*w,X[g]=pt*T,X[_]=B,c.push(X.x,X.y,X.z),X[y]=0,X[g]=0,X[_]=E>0?1:-1,h.push(X.x,X.y,X.z),d.push(St/m),d.push(1-tt/M),z+=1}}for(let tt=0;tt<M;tt++)for(let pt=0;pt<m;pt++){let St=u+pt+H*tt,Qt=u+pt+H*(tt+1),Y=u+(pt+1)+H*(tt+1),mt=u+(pt+1)+H*tt;l.push(St,Qt,mt),l.push(Qt,Y,mt),nt+=6}o.addGroup(f,nt,U),f+=nt,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var _i=class i extends $e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,y=[],g=n/2,_=0;w(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Se(d,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(f,2));function w(){let S=new F,A=new F,E=0,m=(e-t)/n;for(let M=0;M<=r;M++){let U=[],R=M/r,L=R*(e-t)+t;for(let k=0;k<=s;k++){let N=k/s,B=N*l+o,H=Math.sin(B),$=Math.cos(B);A.x=L*H,A.y=-R*n+g,A.z=L*$,d.push(A.x,A.y,A.z),S.set(H,m,$).normalize(),u.push(S.x,S.y,S.z),f.push(N,1-R),U.push(p++)}y.push(U)}for(let M=0;M<s;M++)for(let U=0;U<r;U++){let R=y[U][M],L=y[U+1][M],k=y[U+1][M+1],N=y[U][M+1];(t>0||U!==0)&&(h.push(R,L,N),E+=3),(e>0||U!==r-1)&&(h.push(L,k,N),E+=3)}c.addGroup(_,E,0),_+=E}function T(S){let A=p,E=new _t,m=new F,M=0,U=S===!0?t:e,R=S===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,g*R,0),u.push(0,R,0),f.push(.5,.5),p++;let L=p;for(let k=0;k<=s;k++){let B=k/s*l+o,H=Math.cos(B),$=Math.sin(B);m.x=U*$,m.y=g*R,m.z=U*H,d.push(m.x,m.y,m.z),u.push(0,R,0),E.x=H*.5+.5,E.y=$*.5*R+.5,f.push(E.x,E.y),p++}for(let k=0;k<s;k++){let N=A+k,B=L+k;S===!0?h.push(B,B+1,N):h.push(B+1,B,N),M+=3}c.addGroup(_,M,S===!0?1:2),_+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Je=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new _t:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new he;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(jt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},rs=class extends Je{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new _t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fa=class extends rs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Qc=new F,Xc=new F,jo=new Vl,tl=new Vl,el=new Vl,as=class extends Je{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Xc.subVectors(s[0],s[1]).add(s[0]),c=Xc);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Qc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),jo.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,y,g),tl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,y,g),el.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(jo.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),tl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),el.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(jo.calc(l),tl.calc(l),el.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Td(i,t){let e=1-i;return e*e*t}function Ad(i,t){return 2*(1-i)*i*t}function Rd(i,t){return i*i*t}function Ps(i,t,e,n){return Td(i,t)+Ad(i,e)+Rd(i,n)}function Pd(i,t){let e=1-i;return e*e*e*t}function Cd(i,t){let e=1-i;return 3*e*e*i*t}function Id(i,t){return 3*(1-i)*i*i*t}function Ld(i,t){return i*i*i*t}function Cs(i,t,e,n,s){return Pd(i,t)+Cd(i,e)+Id(i,n)+Ld(i,s)}var Hs=class extends Je{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cs(t,s.x,r.x,a.x,o.x),Cs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pa=class extends Je{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cs(t,s.x,r.x,a.x,o.x),Cs(t,s.y,r.y,a.y,o.y),Cs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ws=class extends Je{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends Je{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qs=class extends Je{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ps(t,s.x,r.x,a.x),Ps(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xs=class extends Je{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ps(t,s.x,r.x,a.x),Ps(t,s.y,r.y,a.y),Ps(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qs=class extends Je{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(qc(o,l.x,c.x,h.x,d.x),qc(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},ga=Object.freeze({__proto__:null,ArcCurve:fa,CatmullRomCurve3:as,CubicBezierCurve:Hs,CubicBezierCurve3:pa,EllipseCurve:rs,LineCurve:Ws,LineCurve3:ma,QuadraticBezierCurve:Qs,QuadraticBezierCurve3:Xs,SplineCurve:qs}),_a=class extends Je{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ga[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ga[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},xi=class extends _a{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ws(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Qs(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Hs(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new rs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Jn=class extends xi{constructor(t){super(t),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new xi().fromJSON(s))}return this}};function Nd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Qh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Bd(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Ys(r,a,e,o,l,c,0),a}function Qh(i,t,e,n,s){let r;if(s===Zd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Yc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Yc(a/n|0,i[a],i[a+1],r);return r&&os(r,r.next)&&($s(r),r=r.next),r}function vi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(os(e,e.next)||xe(e.prev,e,e.next)===0)){if($s(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ys(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Hd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ud(i,n,s,r):Fd(i)){t.push(l.i,i.i,c.i),$s(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Od(vi(i),t),Ys(i,t,e,n,s,r,2)):a===2&&Dd(i,t,e,n,s,r):Ys(vi(i),t,e,n,s,r,1);break}}}function Fd(i){let t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Ts(s,o,r,l,a,c,p.x,p.y)&&xe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ud(i,t,e,n){let s=i.prev,r=i,a=i.next;if(xe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),y=Math.max(o,l,c),g=Math.max(h,d,u),_=ol(f,p,t,e,n),w=ol(y,g,t,e,n),T=i.prevZ,S=i.nextZ;for(;T&&T.z>=_&&S&&S.z<=w;){if(T.x>=f&&T.x<=y&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&Ts(o,h,l,d,c,u,T.x,T.y)&&xe(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=f&&S.x<=y&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Ts(o,h,l,d,c,u,S.x,S.y)&&xe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=_;){if(T.x>=f&&T.x<=y&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&Ts(o,h,l,d,c,u,T.x,T.y)&&xe(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=w;){if(S.x>=f&&S.x<=y&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Ts(o,h,l,d,c,u,S.x,S.y)&&xe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Od(i,t){let e=i;do{let n=e.prev,s=e.next.next;!os(n,s)&&qh(n,e,e.next,s)&&Zs(n,s)&&Zs(s,n)&&(t.push(n.i,e.i,s.i),$s(e),$s(e.next),e=i=s),e=e.next}while(e!==i);return vi(e)}function Dd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Xd(a,o)){let l=Yh(a,o);a=vi(a,a.next),l=vi(l,l.next),Ys(a,t,e,n,s,r,0),Ys(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Bd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Qh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Qd(c))}s.sort(zd);for(let r=0;r<s.length;r++)e=kd(s[r],e);return e}function zd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function kd(i,t){let e=Gd(i,t);if(!e)return t;let n=Yh(e,i);return vi(n,n.next),vi(e,e.next)}function Gd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(os(i,e))return e;do{if(os(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Xh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Zs(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Vd(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Vd(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function Hd(i,t,e,n){let s=i;do s.z===0&&(s.z=ol(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wd(s)}function Wd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function ol(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Qd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xh(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ts(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Xh(i,t,e,n,s,r,a,o)}function Xd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!qd(i,t)&&(Zs(i,t)&&Zs(t,i)&&Yd(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||os(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function os(i,t){return i.x===t.x&&i.y===t.y}function qh(i,t,e,n){let s=Qr(xe(i,t,e)),r=Qr(xe(i,t,n)),a=Qr(xe(e,n,i)),o=Qr(xe(e,n,t));return!!(s!==r&&a!==o||s===0&&Wr(i,e,t)||r===0&&Wr(i,n,t)||a===0&&Wr(e,i,n)||o===0&&Wr(e,t,n))}function Wr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qr(i){return i>0?1:i<0?-1:0}function qd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&qh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Zs(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function Yd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Yh(i,t){let e=ll(i.i,i.x,i.y),n=ll(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Yc(i,t,e,n){let s=ll(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $s(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ll(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var cl=class{static triangulate(t,e,n=2){return Nd(t,e,n)}},gi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Zc(t),$c(n,t);let a=t.length;e.forEach(Zc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,$c(n,e[l]);let o=cl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Zc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $c(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var yi=class i extends $e{constructor(t=new Jn([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Se(s,3)),this.setAttribute("uv",new Se(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:$d,T,S=!1,A,E,m,M;if(_){T=_.getSpacedPoints(h),S=!0,u=!1;let j=_.isCatmullRomCurve3?_.closed:!1;A=_.computeFrenetFrames(h,j),E=new F,m=new F,M=new F}u||(g=0,f=0,p=0,y=0);let U=o.extractPoints(c),R=U.shape,L=U.holes;!gi.isClockWise(R)&&(R=R.reverse());for(let j=0,gt=L.length;j<gt;j++){let dt=L[j];gi.isClockWise(dt)&&(L[j]=dt.reverse())}function N(j){let dt=10000000000000001e-36,Rt=j[0];for(let xt=1;xt<=j.length;xt++){let Gt=xt%j.length,Ut=j[Gt],Jt=Ut.x-Rt.x,ee=Ut.y-Rt.y,re=Jt*Jt+ee*ee,C=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(Rt.x),Math.abs(Rt.y)),_e=dt*C*C;if(re<=_e){j.splice(Gt,1),xt--;continue}Rt=Ut}}N(R),L.forEach(N);let B=L.length,H=R;for(let j=0;j<B;j++){let gt=L[j];R=R.concat(gt)}function $(j,gt,dt){return gt||Vt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(gt,dt)}let z=R.length;function nt(j,gt,dt){let Rt,xt,Gt,Ut=j.x-gt.x,Jt=j.y-gt.y,ee=dt.x-j.x,re=dt.y-j.y,C=Ut*Ut+Jt*Jt,_e=Ut*re-Jt*ee;if(Math.abs(_e)>Number.EPSILON){let W=Math.sqrt(C),ot=Math.sqrt(ee*ee+re*re),q=gt.x-Jt/W,kt=gt.y+Ut/W,bt=dt.x-re/ot,Et=dt.y+ee/ot,b=((bt-q)*re-(Et-kt)*ee)/(Ut*re-Jt*ee);Rt=q+Ut*b-j.x,xt=kt+Jt*b-j.y;let x=Rt*Rt+xt*xt;if(x<=2)return new _t(Rt,xt);Gt=Math.sqrt(x/2)}else{let W=!1;Ut>Number.EPSILON?ee>Number.EPSILON&&(W=!0):Ut<-Number.EPSILON?ee<-Number.EPSILON&&(W=!0):Math.sign(Jt)===Math.sign(re)&&(W=!0),W?(Rt=-Jt,xt=Ut,Gt=Math.sqrt(C)):(Rt=Ut,xt=Jt,Gt=Math.sqrt(C/2))}return new _t(Rt/Gt,xt/Gt)}let X=[];for(let j=0,gt=H.length,dt=gt-1,Rt=j+1;j<gt;j++,dt++,Rt++)dt===gt&&(dt=0),Rt===gt&&(Rt=0),X[j]=nt(H[j],H[dt],H[Rt]);let tt=[],pt,St=X.concat();for(let j=0,gt=B;j<gt;j++){let dt=L[j];pt=[];for(let Rt=0,xt=dt.length,Gt=xt-1,Ut=Rt+1;Rt<xt;Rt++,Gt++,Ut++)Gt===xt&&(Gt=0),Ut===xt&&(Ut=0),pt[Rt]=nt(dt[Rt],dt[Gt],dt[Ut]);tt.push(pt),St=St.concat(pt)}let Qt;if(g===0)Qt=gi.triangulateShape(H,L);else{let j=[],gt=[];for(let dt=0;dt<g;dt++){let Rt=dt/g,xt=f*Math.cos(Rt*Math.PI/2),Gt=p*Math.sin(Rt*Math.PI/2)+y;for(let Ut=0,Jt=H.length;Ut<Jt;Ut++){let ee=$(H[Ut],X[Ut],Gt);Pt(ee.x,ee.y,-xt),Rt===0&&j.push(ee)}for(let Ut=0,Jt=B;Ut<Jt;Ut++){let ee=L[Ut];pt=tt[Ut];let re=[];for(let C=0,_e=ee.length;C<_e;C++){let W=$(ee[C],pt[C],Gt);Pt(W.x,W.y,-xt),Rt===0&&re.push(W)}Rt===0&&gt.push(re)}}Qt=gi.triangulateShape(j,gt)}let Y=Qt.length,mt=p+y;for(let j=0;j<z;j++){let gt=u?$(R[j],St[j],mt):R[j];S?(m.copy(A.normals[0]).multiplyScalar(gt.x),E.copy(A.binormals[0]).multiplyScalar(gt.y),M.copy(T[0]).add(m).add(E),Pt(M.x,M.y,M.z)):Pt(gt.x,gt.y,0)}for(let j=1;j<=h;j++)for(let gt=0;gt<z;gt++){let dt=u?$(R[gt],St[gt],mt):R[gt];S?(m.copy(A.normals[j]).multiplyScalar(dt.x),E.copy(A.binormals[j]).multiplyScalar(dt.y),M.copy(T[j]).add(m).add(E),Pt(M.x,M.y,M.z)):Pt(dt.x,dt.y,d/h*j)}for(let j=g-1;j>=0;j--){let gt=j/g,dt=f*Math.cos(gt*Math.PI/2),Rt=p*Math.sin(gt*Math.PI/2)+y;for(let xt=0,Gt=H.length;xt<Gt;xt++){let Ut=$(H[xt],X[xt],Rt);Pt(Ut.x,Ut.y,d+dt)}for(let xt=0,Gt=L.length;xt<Gt;xt++){let Ut=L[xt];pt=tt[xt];for(let Jt=0,ee=Ut.length;Jt<ee;Jt++){let re=$(Ut[Jt],pt[Jt],Rt);S?Pt(re.x,re.y+T[h-1].y,T[h-1].x+dt):Pt(re.x,re.y,d+dt)}}}At(),It();function At(){let j=s.length/3;if(u){let gt=0,dt=z*gt;for(let Rt=0;Rt<Y;Rt++){let xt=Qt[Rt];oe(xt[2]+dt,xt[1]+dt,xt[0]+dt)}gt=h+g*2,dt=z*gt;for(let Rt=0;Rt<Y;Rt++){let xt=Qt[Rt];oe(xt[0]+dt,xt[1]+dt,xt[2]+dt)}}else{for(let gt=0;gt<Y;gt++){let dt=Qt[gt];oe(dt[2],dt[1],dt[0])}for(let gt=0;gt<Y;gt++){let dt=Qt[gt];oe(dt[0]+z*h,dt[1]+z*h,dt[2]+z*h)}}n.addGroup(j,s.length/3-j,0)}function It(){let j=s.length/3,gt=0;ut(H,gt),gt+=H.length;for(let dt=0,Rt=L.length;dt<Rt;dt++){let xt=L[dt];ut(xt,gt),gt+=xt.length}n.addGroup(j,s.length/3-j,1)}function ut(j,gt){let dt=j.length;for(;--dt>=0;){let Rt=dt,xt=dt-1;xt<0&&(xt=j.length-1);for(let Gt=0,Ut=h+g*2;Gt<Ut;Gt++){let Jt=z*Gt,ee=z*(Gt+1),re=gt+Rt+Jt,C=gt+xt+Jt,_e=gt+xt+ee,W=gt+Rt+ee;Bt(re,C,_e,W)}}}function Pt(j,gt,dt){l.push(j),l.push(gt),l.push(dt)}function oe(j,gt,dt){Xt(j),Xt(gt),Xt(dt);let Rt=s.length/3,xt=w.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);$t(xt[0]),$t(xt[1]),$t(xt[2])}function Bt(j,gt,dt,Rt){Xt(j),Xt(gt),Xt(Rt),Xt(gt),Xt(dt),Xt(Rt);let xt=s.length/3,Gt=w.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);$t(Gt[0]),$t(Gt[1]),$t(Gt[3]),$t(Gt[1]),$t(Gt[2]),$t(Gt[3])}function Xt(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function $t(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Jd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ga[s.type]().fromJSON(s)),new i(n,t.options)}},$d={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new _t(r,a),new _t(o,l),new _t(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],y=t[r*3],g=t[r*3+1],_=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new _t(a,1-l),new _t(c,1-d),new _t(u,1-p),new _t(y,1-_)]:[new _t(o,1-l),new _t(h,1-d),new _t(f,1-p),new _t(g,1-_)]}};function Jd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Kn=class i extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],y=[],g=[];for(let _=0;_<h;_++){let w=_*u-a;for(let T=0;T<c;T++){let S=T*d-r;p.push(S,-w,0),y.push(0,0,1),g.push(T/o),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let w=0;w<o;w++){let T=w+c*_,S=w+c*(_+1),A=w+1+c*(_+1),E=w+1+c*_;f.push(T,S,E),f.push(S,A,E)}this.setIndex(f),this.setAttribute("position",new Se(p,3)),this.setAttribute("normal",new Se(y,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Js=class i extends $e{constructor(t=new Xs(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new _t,h=new F,d=[],u=[],f=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new Se(d,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(f,2));function y(){for(let T=0;T<e;T++)g(T);g(r===!1?e:0),w(),_()}function g(T){h=t.getPointAt(T/e,h);let S=a.normals[T],A=a.binormals[T];for(let E=0;E<=s;E++){let m=E/s*Math.PI*2,M=Math.sin(m),U=-Math.cos(m);l.x=U*S.x+M*A.x,l.y=U*S.y+M*A.y,l.z=U*S.z+M*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function _(){for(let T=1;T<=e;T++)for(let S=1;S<=s;S++){let A=(s+1)*(T-1)+(S-1),E=(s+1)*T+(S-1),m=(s+1)*T+S,M=(s+1)*(T-1)+S;p.push(A,E,M),p.push(E,m,M)}}function w(){for(let T=0;T<=e;T++)for(let S=0;S<=s;S++)c.x=T/e,c.y=S/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ga[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ri(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Jc(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Jc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function De(i){let t={};for(let e=0;e<i.length;e++){let n=Ri(i[e]);for(let s in n)t[s]=n[s]}return t}function Jc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var Zh={clone:Ri,merge:De},jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends Yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jd,this.fragmentShader=tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ri(t.uniforms),this.uniformsGroups=Kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new _t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new de().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xa=class extends Tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ls=class extends Yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Mi=class extends ls{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _t(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var va=class extends Yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ya=class extends Yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var jn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ma=class extends jn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sl,endingEnd:sl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case rl:r=t,o=2*e-n;break;case al:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rl:a=t,l=2*n-e;break;case al:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),y=p*p,g=y*p,_=-u*g+2*u*y-u*p,w=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*p+1,T=(-1-f)*g+(1.5+f)*y+.5*p,S=f*g-f*y;for(let A=0;A!==o;++A)r[A]=_*a[h+A]+w*a[c+A]+T*a[l+A]+S*a[d+A];return r}},Sa=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Ea=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ba=class extends jn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),y=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],_=f*u+p*2,w=d[_],T=d[_+1],S=t*u+p*2,A=h[S],E=h[S+1],m=nf(n,e,w,A,s);r[p]=$h(m,y,T,E,g)}return r}};function $h(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ef(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function nf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=$h(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ef(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ke=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vi(e,this.TimeBufferType),this.values=Vi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vi(t.times,Array),values:Vi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Xr(t.settings)&&(n.settings={inTangents:Vi(t.settings.inTangents,Array),outTangents:Vi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ba(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Is:e=this.InterpolantFactoryMethodDiscrete;break;case oa:e=this.InterpolantFactoryMethodLinear;break;case $r:e=this.InterpolantFactoryMethodSmooth;break;case il:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ht("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return oa;case this.InterpolantFactoryMethodSmooth:return $r;case this.InterpolantFactoryMethodBezier:return il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Xr(this.settings)&&(Kc(this.settings.inTangents,t),Kc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Xr(this.settings)&&(jc(this.settings.inTangents,t),jc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Vt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Wu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Vt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$r,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let y=e[d+p];if(y!==e[u+p]||y!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Xr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function jc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ke.prototype.ValueTypeName="";Ke.prototype.TimeBufferType=Float32Array;Ke.prototype.ValueBufferType=Float32Array;Ke.prototype.DefaultInterpolation=oa;var ti=class extends Ke{constructor(t,e,n){super(t,e,n)}};ti.prototype.ValueTypeName="bool";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=Is;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};wa.prototype.ValueTypeName="color";var Ta=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};Ta.prototype.ValueTypeName="number";var Aa=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)qe.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ks=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Aa(this.times,this.values,this.getValueSize(),t)}};Ks.prototype.ValueTypeName="quaternion";Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends Ke{constructor(t,e,n){super(t,e,n)}};ei.prototype.ValueTypeName="string";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=Is;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};Ra.prototype.ValueTypeName="vector";var Kr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(th(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!th(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function th(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Pa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jh=new Pa,cs=class{constructor(t){this.manager=t!==void 0?t:Jh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};cs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hi=new WeakMap,Ca=class extends cs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Kr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Hi.get(a);d===void 0&&(d=[],Hi.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=$i("img");function l(){h(),e&&e(this);let d=Hi.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Hi.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),Kr.remove(`image:${t}`);let u=Hi.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}Hi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Kr.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var js=class extends cs{constructor(t){super(t)}load(t,e,n,s){let r=new Oe,a=new Ca(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},tr=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var nl=new he,eh=new F,nh=new F,er=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=He,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $n,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;eh.setFromMatrixPosition(t.matrixWorld),e.position.copy(eh),nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(nl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Zi||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(nl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},qr=new F,Yr=new qe,yn=new F,nr=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qr,Yr,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qr,Yr,yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(qr,Yr,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qr,Yr,yn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Xn=new F,ih=new _t,sh=new _t,Ue=class extends nr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ki*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(As*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ki*2*Math.atan(Math.tan(As*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,ih,sh),e.subVectors(sh,ih)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(As*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var hl=class extends er{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0}},ir=class extends tr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},sr=class extends nr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ul=class extends er{constructor(){super(new sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hs=class extends tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new ul}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Wi=-90,Qi=1,us=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ue(Wi,Qi,t,e);s.layers=this.layers,this.add(s);let r=new Ue(Wi,Qi,t,e);r.layers=this.layers,this.add(r);let a=new Ue(Wi,Qi,t,e);a.layers=this.layers,this.add(a);let o=new Ue(Wi,Qi,t,e);o.layers=this.layers,this.add(o);let l=new Ue(Wi,Qi,t,e);l.layers=this.layers,this.add(l);let c=new Ue(Wi,Qi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===en)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ia=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Wl="\\[\\]\\.:\\/",sf=new RegExp("["+Wl+"]","g"),Ql="[^"+Wl+"]",rf="[^"+Wl.replace("\\.","")+"]",af=/((?:WC+[\/:])*)/.source.replace("WC",Ql),of=/(WCOD+)?/.source.replace("WCOD",rf),lf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql),cf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql),hf=new RegExp("^"+af+of+lf+cf+"$"),uf=["material","materials","bones","map"],Zr=["__proto__","constructor","prototype"],dl=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sf,"")}static parseTrackName(t){let e=hf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);uf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zr.includes(n)||Zr.includes(e.objectIndex)||Zr.includes(s)||Zr.includes(r)){Vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=dl;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g_=new Float32Array(1);var Jl=class Jl{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Jl.prototype.isMatrix2=!0;var fl=Jl;function Xl(i,t,e,n){let s=df(n);switch(e){case Nl:return i*t;case Da:return i*t/s.components*s.byteLength;case Ba:return i*t/s.components*s.byteLength;case si:return i*t*2/s.components*s.byteLength;case za:return i*t*2/s.components*s.byteLength;case Fl:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case ka:return i*t*4/s.components*s.byteLength;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Va:case Wa:return Math.max(i,16)*Math.max(t,8)/4;case Ga:case Ha:return Math.max(i,8)*Math.max(t,8)/2;case Qa:case Xa:case Ya:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qa:case dr:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case to:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case eo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case no:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case io:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case so:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ro:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ao:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case oo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case lo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case co:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ho:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case uo:case fo:case po:return Math.ceil(i/4)*Math.ceil(t/4)*16;case mo:case go:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fr:case _o:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function df(i){switch(i){case He:case Pl:return{byteLength:1,components:1};case ps:case Cl:case mn:return{byteLength:2,components:1};case Ua:case Oa:return{byteLength:2,components:4};case pn:case Fa:case Ge:return{byteLength:4,components:1};case Il:case Ll:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vf(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let y=u[f],g=u[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,y=u.length;p<y;p++){let g=u[p];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mf=`#ifdef USE_ALPHAHASH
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
#endif`,Sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ef=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tf=`#ifdef USE_AOMAP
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
#endif`,Af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rf=`#ifdef USE_BATCHING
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
#endif`,Pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,If=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ff=`#ifdef USE_BUMPMAP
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hf=`#define PI 3.141592653589793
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
} // validated`,Wf=`vec3 transformedNormal = objectNormal;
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
#endif`,Qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",$f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ap=`#ifdef USE_GRADIENTMAP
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
}`,op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,up=`#ifdef USE_ANISOTROPY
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
#endif`,dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gp=`PhysicalMaterial material;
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
#endif`,_p=`uniform sampler2D dfgLUT;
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
}`,xp=`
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ap=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pp=`#if defined( USE_POINTS_UV )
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
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Np=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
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
#endif`,Op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vp=`#ifdef USE_NORMALMAP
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
#endif`,Hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sm=`float getShadowMask() {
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
}`,rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ym=`uniform sampler2D t2D;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform float backgroundBlurriness;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Tm=`#if DEPTH_PACKING == 3200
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
}`,Am=`#define DISTANCE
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
}`,Rm=`#define DISTANCE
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`uniform float scale;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Um=`#define LAMBERT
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
}`,Om=`#define LAMBERT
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
}`,Dm=`#define MATCAP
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
}`,Bm=`#define MATCAP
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
}`,zm=`#define NORMAL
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
}`,km=`#define NORMAL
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
}`,Gm=`#define PHONG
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
}`,Vm=`#define PHONG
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
}`,Hm=`#define STANDARD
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
}`,Wm=`#define STANDARD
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
}`,Qm=`#define TOON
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
}`,Xm=`#define TOON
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
}`,qm=`uniform float size;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,$m=`uniform vec3 color;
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
}`,Jm=`uniform float rotation;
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
}`,Km=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:yf,alphahash_pars_fragment:Mf,alphamap_fragment:Sf,alphamap_pars_fragment:Ef,alphatest_fragment:bf,alphatest_pars_fragment:wf,aomap_fragment:Tf,aomap_pars_fragment:Af,batching_pars_vertex:Rf,batching_vertex:Pf,begin_vertex:Cf,beginnormal_vertex:If,bsdfs:Lf,iridescence_fragment:Nf,bumpmap_pars_fragment:Ff,clipping_planes_fragment:Uf,clipping_planes_pars_fragment:Of,clipping_planes_pars_vertex:Df,clipping_planes_vertex:Bf,color_fragment:zf,color_pars_fragment:kf,color_pars_vertex:Gf,color_vertex:Vf,common:Hf,defaultnormal_vertex:Wf,displacementmap_pars_vertex:Qf,displacementmap_vertex:Xf,emissivemap_fragment:qf,emissivemap_pars_fragment:Yf,colorspace_fragment:Zf,colorspace_pars_fragment:$f,envmap_fragment:Jf,envmap_common_pars_fragment:Kf,envmap_pars_fragment:jf,envmap_pars_vertex:tp,envmap_physical_pars_fragment:up,envmap_vertex:ep,fog_vertex:np,fog_pars_vertex:ip,fog_fragment:sp,fog_pars_fragment:rp,gradientmap_pars_fragment:ap,lightmap_pars_fragment:op,lights_lambert_fragment:lp,lights_lambert_pars_fragment:cp,lights_pars_begin:hp,lights_toon_fragment:dp,lights_toon_pars_fragment:fp,lights_phong_fragment:pp,lights_phong_pars_fragment:mp,lights_physical_fragment:gp,lights_physical_pars_fragment:_p,lights_fragment_begin:xp,lights_fragment_maps:vp,lights_fragment_end:yp,lightprobes_pars_fragment:Mp,logdepthbuf_fragment:Sp,logdepthbuf_pars_fragment:Ep,logdepthbuf_pars_vertex:bp,logdepthbuf_vertex:wp,map_fragment:Tp,map_pars_fragment:Ap,map_particle_fragment:Rp,map_particle_pars_fragment:Pp,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Ip,morphinstance_vertex:Lp,morphcolor_vertex:Np,morphnormal_vertex:Fp,morphtarget_pars_vertex:Up,morphtarget_vertex:Op,normal_fragment_begin:Dp,normal_fragment_maps:Bp,normal_pars_fragment:zp,normal_pars_vertex:kp,normal_vertex:Gp,normalmap_pars_fragment:Vp,clearcoat_normal_fragment_begin:Hp,clearcoat_normal_fragment_maps:Wp,clearcoat_pars_fragment:Qp,iridescence_pars_fragment:Xp,opaque_fragment:qp,packing:Yp,premultiplied_alpha_fragment:Zp,project_vertex:$p,dithering_fragment:Jp,dithering_pars_fragment:Kp,roughnessmap_fragment:jp,roughnessmap_pars_fragment:tm,shadowmap_pars_fragment:em,shadowmap_pars_vertex:nm,shadowmap_vertex:im,shadowmask_pars_fragment:sm,skinbase_vertex:rm,skinning_pars_vertex:am,skinning_vertex:om,skinnormal_vertex:lm,specularmap_fragment:cm,specularmap_pars_fragment:hm,tonemapping_fragment:um,tonemapping_pars_fragment:dm,transmission_fragment:fm,transmission_pars_fragment:pm,uv_pars_fragment:mm,uv_pars_vertex:gm,uv_vertex:_m,worldpos_vertex:xm,background_vert:vm,background_frag:ym,backgroundCube_vert:Mm,backgroundCube_frag:Sm,cube_vert:Em,cube_frag:bm,depth_vert:wm,depth_frag:Tm,distance_vert:Am,distance_frag:Rm,equirect_vert:Pm,equirect_frag:Cm,linedashed_vert:Im,linedashed_frag:Lm,meshbasic_vert:Nm,meshbasic_frag:Fm,meshlambert_vert:Um,meshlambert_frag:Om,meshmatcap_vert:Dm,meshmatcap_frag:Bm,meshnormal_vert:zm,meshnormal_frag:km,meshphong_vert:Gm,meshphong_frag:Vm,meshphysical_vert:Hm,meshphysical_frag:Wm,meshtoon_vert:Qm,meshtoon_frag:Xm,points_vert:qm,points_frag:Ym,shadow_vert:Zm,shadow_frag:$m,sprite_vert:Jm,sprite_frag:Km},_r=class extends Ye{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:Ri(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:Ei});r.uniforms.tEquirect.value=e;let a=new ge(s,r),o=e.minFilter;return e.minFilter===wi&&(e.minFilter=ze),new us(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},So=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new us(1,10,null),this._boxMesh=new ge(new wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===zn||t.mapping===ii?(this._cubemapMaterial===null&&(this._cubemapMaterial=jh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Eo(i,t,e){return new _r(i,{minFilter:wi,generateMipmaps:t,type:mn,colorSpace:Ls,depthBuffer:e})}function _s(i,t,e){return new Tn({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:ke,blending:Ei,depthTest:!1,depthWrite:!1})}function Kh(i){return _s(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jh(i){return _s(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var jm=256,tu=256,tg=512,tc=class{constructor(t){this._cubeMapGenerator=new So(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(pr(6/r),16),jm),o=Math.min(2*a,tu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Eo(a,!1,!1),n.texture.minFilter=ze);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=eg());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===zn||t.mapping===ii?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(pr(s),tu),tg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Eo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function eg(){return _s("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Cn={basic:{uniforms:De([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:De([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:De([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:De([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:De([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:De([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:De([wt.points,wt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:De([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:De([wt.common,wt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:De([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:De([wt.sprite,wt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:De([wt.common,wt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:De([wt.lights,wt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Cn.physical={uniforms:De([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var yo={r:0,b:0,g:0},ng=new he,yu=new Zt;yu.set(-1,0,0,0,1,0,0,0,1);function ig(i,t,e,n,s,r){let a=new Wt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function y(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let m=E.mapping;(m===zn||m===ii||m===ar||m===or)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(A):E=t.get(E)}return E}function g(A){let E=A.background,m=f.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(A,m));let M=A.backgroundBlurriness;if(m.texture!==E||m.version!==E.pmremVersion||m.blurriness!==M){let U=E.image;if(!(U&&(E.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;p===null&&(p=new tc(i)),m.renderTarget=p.fromTexture(E,M,m.renderTarget),m.texture!==E&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),E.addEventListener("dispose",m.onTextureDispose),m.texture=E),m.version=E.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function _(A){let E=!1,m=y(A);m===null?T(a,o):m&&m.isColor&&(T(m,1),E=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(A,E){let m=y(E);m&&m.isCubeTexture?(c===void 0&&(c=new ge(new wn(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Ri(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,U,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(E.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yu),c.material.toneMapped=se.getTransfer(m.colorSpace)!==ce,(h!==m||d!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ge(new Kn(2,2),new Tn({name:"BackgroundMaterial",uniforms:Ri(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=se.getTransfer(m.colorSpace)!==ce,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,E){A.getRGB(yo,Hl(i)),e.buffers.color.setClear(yo.r,yo.g,yo.b,E,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,E=1){a.set(A),o=E,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:_,addToRenderList:w,dispose:S}}function sg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,k,N,B,H){let $=!1,z=d(L,B,N,k);r!==z&&(r=z,c(r.object)),$=f(L,B,N,H),$&&p(L,B,N,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,S(L,k,N,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,k,N,B){let H=B.wireframe===!0,$=n[k.id];$===void 0&&($={},n[k.id]=$);let z=L.isInstancedMesh===!0?L.id:0,nt=$[z];nt===void 0&&(nt={},$[z]=nt);let X=nt[N.id];X===void 0&&(X={},nt[N.id]=X);let tt=X[H];return tt===void 0&&(tt=u(l()),X[H]=tt),tt}function u(L){let k=[],N=[],B=[];for(let H=0;H<e;H++)k[H]=0,N[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:N,attributeDivisors:B,object:L,attributes:{},index:null}}function f(L,k,N,B){let H=r.attributes,$=k.attributes,z=0,nt=N.getAttributes();for(let X in nt)if(nt[X].location>=0){let pt=H[X],St=$[X];if(St===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(St=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(St=L.instanceColor)),pt===void 0||pt.attribute!==St||St&&pt.data!==St.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function p(L,k,N,B){let H={},$=k.attributes,z=0,nt=N.getAttributes();for(let X in nt)if(nt[X].location>=0){let pt=$[X];pt===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(pt=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(pt=L.instanceColor));let St={};St.attribute=pt,pt&&pt.data&&(St.data=pt.data),H[X]=St,z++}r.attributes=H,r.attributesNum=z,r.index=B}function y(){let L=r.newAttributes;for(let k=0,N=L.length;k<N;k++)L[k]=0}function g(L){_(L,0)}function _(L,k){let N=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;N[L]=1,B[L]===0&&(i.enableVertexAttribArray(L),B[L]=1),H[L]!==k&&(i.vertexAttribDivisor(L,k),H[L]=k)}function w(){let L=r.newAttributes,k=r.enabledAttributes;for(let N=0,B=k.length;N<B;N++)k[N]!==L[N]&&(i.disableVertexAttribArray(N),k[N]=0)}function T(L,k,N,B,H,$,z){z===!0?i.vertexAttribIPointer(L,k,N,H,$):i.vertexAttribPointer(L,k,N,B,H,$)}function S(L,k,N,B){y();let H=B.attributes,$=N.getAttributes(),z=k.defaultAttributeValues;for(let nt in $){let X=$[nt];if(X.location>=0){let tt=H[nt];if(tt===void 0&&(nt==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),nt==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor)),tt!==void 0){let pt=tt.normalized,St=tt.itemSize,Qt=t.get(tt);if(Qt===void 0)continue;let Y=Qt.buffer,mt=Qt.type,At=Qt.bytesPerElement,It=mt===i.INT||mt===i.UNSIGNED_INT||tt.gpuType===Fa;if(tt.isInterleavedBufferAttribute){let ut=tt.data,Pt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,oe=tt.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Bt=0;Bt<X.locationSize;Bt++)_(X.location+Bt,ut.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Bt=0;Bt<X.locationSize;Bt++)g(X.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Bt=0;Bt<X.locationSize;Bt++)T(X.location+Bt,St/X.locationSize,mt,pt,Pt*At,(oe+St/X.locationSize*Bt)*At,It)}else{if(tt.isInstancedBufferAttribute){for(let ut=0;ut<X.locationSize;ut++)_(X.location+ut,tt.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ut=0;ut<X.locationSize;ut++)g(X.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ut=0;ut<X.locationSize;ut++)T(X.location+ut,St/X.locationSize,mt,pt,St*At,St/X.locationSize*ut*At,It)}}else if(z!==void 0){let pt=z[nt];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(X.location,pt);break;case 3:i.vertexAttrib3fv(X.location,pt);break;case 4:i.vertexAttrib4fv(X.location,pt);break;default:i.vertexAttrib1fv(X.location,pt)}}}}w()}function A(){U();for(let L in n){let k=n[L];for(let N in k){let B=k[N];for(let H in B){let $=B[H];for(let z in $)h($[z].object),delete $[z];delete B[H]}}delete n[L]}}function E(L){if(n[L.id]===void 0)return;let k=n[L.id];for(let N in k){let B=k[N];for(let H in B){let $=B[H];for(let z in $)h($[z].object),delete $[z];delete B[H]}}delete n[L.id]}function m(L){for(let k in n){let N=n[k];for(let B in N){let H=N[B];if(H[L.id]===void 0)continue;let $=H[L.id];for(let z in $)h($[z].object),delete $[z];delete H[L.id]}}}function M(L){for(let k in n){let N=n[k],B=L.isInstancedMesh===!0?L.id:0,H=N[B];if(H!==void 0){for(let $ in H){let z=H[$];for(let nt in z)h(z[nt].object),delete z[nt];delete H[$]}delete N[B],Object.keys(N).length===0&&delete n[k]}}}function U(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:g,disableUnusedAttributes:w}}function rg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ag(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==gn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let M=m===mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==He&&m!==Ge&&!M&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:S,maxSamples:A,samples:E}}function og(i){let t=this,e=null,n=0,s=!1,r=!1,a=new un,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,_=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let w=r?0:n,T=w*4,S=_.clippingState||null;l.value=S,S=h(p,u,T,f);for(let A=0;A!==T;++A)S[A]=e[A];_.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let _=f+y*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<_)&&(g=new Float32Array(_));for(let T=0,S=f;T!==y;++T,S+=4)a.copy(d[T]).applyMatrix4(w,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var eu=256,lg=3,cg=20,Mu=256,Su=16,hg=3,ug=new F,dg=new Wt,gs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new So(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=ug}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(dg));let g=new us(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(eu,pr(t))}_fromTexture(t,e){t.mapping===zn||t.mapping===ii?this._setSize(t.image.length===0?eu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Eo(t,!1,!1),n=Math.log2(t)-lg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Eo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fg(),this._integrationMaterial=pg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Su);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-hg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Mu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=mg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function fg(){return _s("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mu}u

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
	`)}function pg(){return _s("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Su}},`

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
	`)}function mg(){return _s("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cg}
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
	`)}function gg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ar||f===or)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let y=new _r(p.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===ar||f===or,y=f===zn||f===ii;if(p||y){let g=e.get(u),_=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new gs(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let w=u.image;return p&&w&&w.height>0||y&&w&&l(w)?(n===null&&(n=new gs(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===ar?u.mapping=zn:f===or&&(u.mapping=ii),u}function l(u){let f=0,p=6;for(let y=0;y<p;y++)u[y]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function _g(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&nn("WebGLRenderer: "+n+" extension not supported."),s}}}function xg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function d(p){let y=p.index,g=p.attributes.position,_=0;if(g===void 0)return;let w=y!==null?y.count:g.count-1,T=g.count>=65535?is:ns,S=new T(Math.ceil(w/3)*6,1),A=S.array;if(y!==null){let m=y.array;_=y.version;for(let M=0,U=0;M<w;M+=3){let R=m[M+0],L=m[M+1],k=m[M+2];A[U++]=R,A[U++]=L,A[U++]=L,A[U++]=k,A[U++]=k,A[U++]=R}}else{_=g.version;for(let m=0,M=0;m<w;m+=3){let U=m+0,R=m+1,L=m+2;A[M++]=U,A[M++]=R,A[M++]=R,A[M++]=L,A[M++]=L,A[M++]=U}}S.version=_;let E=r.get(p);E&&t.remove(E),r.set(p,S)}function u(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function vg(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let g=0;g<f;g++)y+=u[g];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function yg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Vt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Mg(i,t,e){let n=new WeakMap,s=new de;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let U=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),y===!0&&(T=3);let S=o.attributes.position.count*T,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*A*4*d),m=new Fs(E,S,A,d);m.type=Ge,m.needsUpdate=!0;let M=T*4;for(let R=0;R<d;R++){let L=g[R],k=_[R],N=w[R],B=S*A*4*R;for(let H=0;H<L.count;H++){let $=H*M;f===!0&&(s.fromBufferAttribute(L,H),E[B+$+0]=s.x,E[B+$+1]=s.y,E[B+$+2]=s.z,E[B+$+3]=0),p===!0&&(s.fromBufferAttribute(k,H),E[B+$+4]=s.x,E[B+$+5]=s.y,E[B+$+6]=s.z,E[B+$+7]=0),y===!0&&(s.fromBufferAttribute(N,H),E[B+$+8]=s.x,E[B+$+9]=s.y,E[B+$+10]=s.z,E[B+$+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:m,size:new _t(S,A)},n.set(o,u),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Sg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Eg={[Ml]:"LINEAR_TONE_MAPPING",[Sl]:"REINHARD_TONE_MAPPING",[El]:"CINEON_TONE_MAPPING",[bl]:"ACES_FILMIC_TONE_MAPPING",[Tl]:"AGX_TONE_MAPPING",[rr]:"NEUTRAL_TONE_MAPPING",[wl]:"CUSTOM_TONE_MAPPING"};function bg(i,t,e,n,s,r){let a=new Ye(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new $e;h.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Se([0,2,0,0,2,0],2));let d=new xa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ge(h,d),f=new sr(-1,1,1,-1,0,1),p=null,y=null,g=!1,_,w=null,T=[],S=!1,A=performance.now();this.setSize=function(E,m){a.setSize(E,m),o!==null&&o.setSize(E,m),l!==null&&l.setSize(E,m);for(let M=0;M<T.length;M++){let U=T[M];U.setSize&&U.setSize(E,m)}},this.setEffects=function(E){T=E,S=T.length>0&&T[0].isRenderPass===!0;let m=a.width,M=a.height;T.length>0&&o===null&&(o=new Ye(m,M,{type:mn,depthBuffer:!1,stencilBuffer:!1}),l=new Ye(m,M,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&T.some(R=>R.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new Bn(m,M),r===!0&&(c.format=Rn,c.type=Ti)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let R=0;R<T.length;R++){let L=T[R];L.setSize&&L.setSize(m,M),U&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(E,m){if(g||E.toneMapping===An&&T.length===0)return!1;if(w=m,m!==null){let M=m.width,U=m.height;(a.width!==M||a.height!==U)&&this.setSize(M,U)}return S===!1&&E.setRenderTarget(a),_=E.toneMapping,E.toneMapping=An,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=_,g=!0;let m=performance.now(),M=(m-A)/1e3;A=m;let U=a,R=o;for(let L=0;L<T.length;L++){let k=T[L];k.enabled!==!1&&(k.render(E,R,U,M),k.needsSwap!==!1&&(U=R,R=R===o?l:o))}if(p!==E.outputColorSpace||y!==E.toneMapping){p=E.outputColorSpace,y=E.toneMapping,d.defines={},se.getTransfer(p)===ce&&(d.defines.SRGB_TRANSFER="");let L=Eg[y];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=U.texture,E.setRenderTarget(w),E.render(u,f),w=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Eu=new Oe,bu=new Bn(1,1),wu=new Gs(1),Tu=new Fs,Au=new ha,Ru=new zs,nu=[],iu=[],su=new Float32Array(16),ru=new Float32Array(9),au=new Float32Array(4);function xs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nu[s];if(r===void 0&&(r=new Float32Array(s),nu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wo(i,t){let e=iu[t];e===void 0&&(e=new Int32Array(t),iu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function wg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function Pg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;au.set(n),i.uniformMatrix2fv(this.addr,!1,au),Ae(e,n)}}function Cg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;ru.set(n),i.uniformMatrix3fv(this.addr,!1,ru),Ae(e,n)}}function Ig(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;su.set(n),i.uniformMatrix4fv(this.addr,!1,su),Ae(e,n)}}function Lg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function Og(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function To(i){return i.version===0&&(i.compareFunction=Dl,i.needsUpdate=!0),i}function kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=To(bu):r=Eu,e.setTexture2D(t||r,s)}function Gg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Au,s)}function Vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=To(wu):r=Ru,e.setTextureCube(t||r,s)}function Hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Tu,s)}function Wg(i){switch(i){case 5126:return wg;case 35664:return Tg;case 35665:return Ag;case 35666:return Rg;case 35674:return Pg;case 35675:return Cg;case 35676:return Ig;case 5124:case 35670:return Lg;case 35667:case 35671:return Ng;case 35668:case 35672:return Fg;case 35669:case 35673:return Ug;case 5125:return Og;case 36294:return Dg;case 36295:return Bg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Hg}}function Qg(i,t){i.uniform1fv(this.addr,t)}function Xg(i,t){let e=xs(t,this.size,2);i.uniform2fv(this.addr,e)}function qg(i,t){let e=xs(t,this.size,3);i.uniform3fv(this.addr,e)}function Yg(i,t){let e=xs(t,this.size,4);i.uniform4fv(this.addr,e)}function Zg(i,t){let e=xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $g(i,t){let e=xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jg(i,t){let e=xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Kg(i,t){i.uniform1iv(this.addr,t)}function jg(i,t){i.uniform2iv(this.addr,t)}function t0(i,t){i.uniform3iv(this.addr,t)}function e0(i,t){i.uniform4iv(this.addr,t)}function n0(i,t){i.uniform1uiv(this.addr,t)}function i0(i,t){i.uniform2uiv(this.addr,t)}function s0(i,t){i.uniform3uiv(this.addr,t)}function r0(i,t){i.uniform4uiv(this.addr,t)}function a0(i,t,e){let n=this.cache,s=t.length,r=wo(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=To(bu):a=Eu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function o0(i,t,e){let n=this.cache,s=t.length,r=wo(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Au,r[a])}function l0(i,t,e){let n=this.cache,s=t.length,r=wo(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=To(wu):a=Ru;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function c0(i,t,e){let n=this.cache,s=t.length,r=wo(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Tu,r[a])}function h0(i){switch(i){case 5126:return Qg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return Zg;case 35675:return $g;case 35676:return Jg;case 5124:case 35670:return Kg;case 35667:case 35671:return jg;case 35668:case 35672:return t0;case 35669:case 35673:return e0;case 5125:return n0;case 36294:return i0;case 36295:return s0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return o0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return c0}}var ec=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wg(e.type)}},nc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h0(e.type)}},ic=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Kl=/(\w+)(\])?(\[|\.)?/g;function ou(i,t){i.seq.push(t),i.map[t.id]=t}function u0(i,t,e){let n=i.name,s=n.length;for(Kl.lastIndex=0;;){let r=Kl.exec(n),a=Kl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ou(e,c===void 0?new ec(o,i,t):new nc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new ic(o),ou(e,d)),e=d}}}var ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);u0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function lu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var d0=37297,f0=0;function p0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var cu=new Zt;function m0(i){se._getMatrix(cu,se.workingColorSpace,i);let t=`mat3( ${cu.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Ns:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+p0(i.getShaderSource(t),o)}else return r}function g0(i,t){let e=m0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _0={[Ml]:"Linear",[Sl]:"Reinhard",[El]:"Cineon",[bl]:"ACESFilmic",[Tl]:"AgX",[rr]:"Neutral",[wl]:"Custom"};function x0(i,t){let e=_0[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mo=new F;function v0(){se.getLuminanceCoefficients(Mo);let i=Mo.x.toFixed(4),t=Mo.y.toFixed(4),e=Mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function M0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function S0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function gr(i){return i!==""}function uu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function du(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E0=/^[ \t]*#include +<([\w\d./]+)>/gm;function sc(i){return i.replace(E0,b0)}function b0(i,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return sc(e)}var w0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fu(i){return i.replace(w0,T0)}function T0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var A0={[Si]:"SHADOWMAP_TYPE_PCF",[ds]:"SHADOWMAP_TYPE_VSM"};function R0(i){return A0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var P0={[ii]:"ENVMAP_MODE_REFRACTION"};function C0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":P0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var I0={[yl]:"ENVMAP_BLENDING_MULTIPLY",[Th]:"ENVMAP_BLENDING_MIX",[Ah]:"ENVMAP_BLENDING_ADD"};function L0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":I0[i.combine]||"ENVMAP_BLENDING_NONE"}function N0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=R0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=C0(e),d=L0(e),u=y0(e),f=M0(r),p=s.createProgram(),y,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(gr).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(gr).join(`
`),g.length>0&&(g+=`
`)):(y=[pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),g=[pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==An?"#define TONE_MAPPING":"",e.toneMapping!==An?te.tonemapping_pars_fragment:"",e.toneMapping!==An?x0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,g0("linearToOutputTexel",e.outputColorSpace),v0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gr).join(`
`)),a=sc(a),a=uu(a,e),a=du(a,e),o=sc(o),o=uu(o,e),o=du(o,e),a=fu(a),o=fu(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=_+y+a,T=_+g+o,S=lu(s,s.VERTEX_SHADER,w),A=lu(s,s.FRAGMENT_SHADER,T);s.attachShader(p,S),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(A)||"",B=L.trim(),H=k.trim(),$=N.trim(),z=!0,nt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,A);else{let X=hu(s,S,"vertex"),tt=hu(s,A,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+X+`
`+tt)}else B!==""?Ht("WebGLProgram: Program Info Log:",B):(H===""||$==="")&&(nt=!1);nt&&(R.diagnostics={runnable:z,programLog:B,vertexShader:{log:H,prefix:y},fragmentShader:{log:$,prefix:g}})}s.deleteShader(S),s.deleteShader(A),m=new ms(s,p),M=S0(s,p)}let m;this.getUniforms=function(){return m===void 0&&E(this),m};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,d0)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=f0++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=A,this}var F0=0,rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ac(t),e.set(t,n)),n}},ac=class{constructor(t){this.id=F0++,this.code=t,this.usedTimes=0}};function U0(i){return i===si||i===dr||i===fr}function O0(i,t,e,n,s,r){let a=new Us,o=new rc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,M,U,R,L,k){let N=R.fog,B=L.geometry,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,$=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,z=t.get(m.envMap||H,$),nt=u[m.type],X=n.precision;m.precision!==null&&(X=n.getMaxPrecision(m.precision),X!==m.precision&&Ht("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let tt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,pt=tt!==void 0?tt.length:0,St=0;B.morphAttributes.position!==void 0&&(St=1),B.morphAttributes.normal!==void 0&&(St=2),B.morphAttributes.color!==void 0&&(St=3);let Qt,Y,mt,At;if(nt){let Mt=Cn[nt];Qt=Mt.vertexShader,Y=Mt.fragmentShader}else{Qt=m.vertexShader,Y=m.fragmentShader;let Mt=o.getVertexShaderStage(m),Kt=o.getFragmentShaderStage(m);o.update(m,Mt,Kt),mt=Mt.id,At=Kt.id}let It=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Pt=L.isInstancedMesh===!0,oe=L.isBatchedMesh===!0,Bt=!!m.map,Xt=!!m.matcap,$t=!!z,j=$t&&z.isPMREMTexture===!0,gt=!!m.aoMap,dt=!!m.lightMap,Rt=!!m.bumpMap&&m.wireframe===!1,xt=!!m.normalMap,Gt=!!m.displacementMap,Ut=!!m.emissiveMap,Jt=!!m.metalnessMap,ee=!!m.roughnessMap,re=m.anisotropy>0,C=m.clearcoat>0,_e=m.diffuseRoughness>0,W=m.dispersion>0,ot=m.retroreflectivity>0,q=m.iridescence>0,kt=m.sheen>0,bt=m.transmission>0,Et=re&&!!m.anisotropyMap,b=C&&!!m.clearcoatMap,x=C&&!!m.clearcoatNormalMap,D=C&&!!m.clearcoatRoughnessMap,it=_e&&!!m.diffuseRoughnessMap,Z=q&&!!m.iridescenceMap,ct=q&&!!m.iridescenceThicknessMap,ht=kt&&!!m.sheenColorMap,J=kt&&!!m.sheenRoughnessMap,K=!!m.specularMap,ft=!!m.specularColorMap,Ct=!!m.specularIntensityMap,P=bt&&!!m.transmissionMap,O=bt&&!!m.thicknessMap,et=!!m.gradientMap,rt=!!m.alphaMap,lt=m.alphaTest>0,at=!!m.alphaHash,Dt=!!m.extensions,st=An;m.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(st=i.toneMapping);let Yt=j?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Lt={shaderID:nt,shaderType:m.type,shaderName:m.name,vertexShader:Qt,fragmentShader:Y,defines:m.defines,customVertexShaderID:mt,customFragmentShaderID:At,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:oe,batchingColor:oe&&L._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&L.instanceColor!==null,instancingMorph:Pt&&L.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Bt,matcap:Xt,envMap:$t,envMapMode:$t&&z.mapping,envMapPMREM:j,envMapMaxLod:j?Yt.length-1:null,envMapSize:j?Yt[0].width:null,aoMap:gt,lightMap:dt,bumpMap:Rt,normalMap:xt,displacementMap:Gt,emissiveMap:Ut,normalMapObjectSpace:xt&&m.normalMapType===Ch,normalMapTangentSpace:xt&&m.normalMapType===xo,packedNormalMap:xt&&m.normalMapType===xo&&U0(m.normalMap.format),metalnessMap:Jt,roughnessMap:ee,anisotropy:re,anisotropyMap:Et,clearcoat:C,clearcoatMap:b,clearcoatNormalMap:x,clearcoatRoughnessMap:D,diffuseRoughness:_e,diffuseRoughnessMap:it,dispersion:W,retroreflection:ot,iridescence:q,iridescenceMap:Z,iridescenceThicknessMap:ct,sheen:kt,sheenColorMap:ht,sheenRoughnessMap:J,specularMap:K,specularColorMap:ft,specularIntensityMap:Ct,transmission:bt,transmissionMap:P,thicknessMap:O,gradientMap:et,opaque:m.transparent===!1&&m.blending===fs&&m.alphaToCoverage===!1,alphaMap:rt,alphaTest:lt,alphaHash:at,combine:m.combine,mapUv:Bt&&f(m.map.channel),aoMapUv:gt&&f(m.aoMap.channel),lightMapUv:dt&&f(m.lightMap.channel),bumpMapUv:Rt&&f(m.bumpMap.channel),normalMapUv:xt&&f(m.normalMap.channel),displacementMapUv:Gt&&f(m.displacementMap.channel),emissiveMapUv:Ut&&f(m.emissiveMap.channel),metalnessMapUv:Jt&&f(m.metalnessMap.channel),roughnessMapUv:ee&&f(m.roughnessMap.channel),anisotropyMapUv:Et&&f(m.anisotropyMap.channel),clearcoatMapUv:b&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(m.sheenRoughnessMap.channel),specularMapUv:K&&f(m.specularMap.channel),specularColorMapUv:ft&&f(m.specularColorMap.channel),specularIntensityMapUv:Ct&&f(m.specularIntensityMap.channel),transmissionMapUv:P&&f(m.transmissionMap.channel),thicknessMapUv:O&&f(m.thicknessMap.channel),alphaMapUv:rt&&f(m.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(xt||re),vertexNormals:!!B.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(Bt||rt),fog:!!N,useFog:m.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||B.attributes.normal===void 0&&xt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ut,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:St,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Bt&&m.map.isVideoTexture===!0&&se.getTransfer(m.map.colorSpace)===ce,decodeVideoTextureEmissive:Ut&&m.emissiveMap.isVideoTexture===!0&&se.getTransfer(m.emissiveMap.colorSpace)===ce,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===je,flipSided:m.side===ke,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Dt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&m.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function y(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let U in m.defines)M.push(U),M.push(m.defines[U]);return m.isRawShaderMaterial===!1&&(g(M,m),_(M,m)),M.push(m.customProgramCacheKey),M.join()}function g(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function _(m,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function w(m){let M=u[m.type],U;if(M){let R=Cn[M];U=Zh.clone(R.uniforms)}else U=m.uniforms;return U}function T(m,M){let U=h.get(M);return U!==void 0?++U.usedTimes:(U=new N0(i,M,m,s),c.push(U),h.set(M,U)),U}function S(m){if(--m.usedTimes===0){let M=c.indexOf(m);c[M]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function A(m){o.remove(m)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:w,acquireProgram:T,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:E}}function D0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function B0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function mu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,y,g,_){let w=i[t];return w===void 0?(w={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:_},i[t]=w):(w.id=u.id,w.object=u,w.geometry=f,w.material=p,w.materialVariant=a(u),w.groupOrder=y,w.renderOrder=u.renderOrder,w.z=g,w.group=_),t++,w}function l(u,f,p,y,g,_,w){w.reversedDepth===!0&&(g=-g);let T=o(u,f,p,y,g,_);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):e.push(T)}function c(u,f,p,y,g,_){let w=o(u,f,p,y,g,_);p.transmission>0?n.unshift(w):p.transparent===!0?s.unshift(w):e.unshift(w)}function h(u,f){e.length>1&&e.sort(u||B0),n.length>1&&n.sort(f||mu),s.length>1&&s.sort(f||mu)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function z0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new gu,i.set(n,[a])):s>=r.length?(a=new gu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function k0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Wt};break;case"SpotLight":e={position:new F,direction:new F,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function G0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var V0=0;function H0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function W0(i){let t=new k0,e=G0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new he,a=new he;function o(c){let h=0,d=0,u=0,f=0,p=0,y=0,g=0,_=0,w=0,T=0,S=0,A=0,E=0,m=0,M=0,U=0;c.sort(H0);for(let L=0,k=c.length;L<k;L++){let N=c[L],B=N.color,H=N.intensity,$=N.distance,z=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===si?z=N.shadow.map.texture:z=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=B.r*H,d+=B.g*H,u+=B.b*H;else if(N.isSunLight){let nt=t.get(N);if(nt.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,tt=e.get(N);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=tt,n.sunShadowMap[p]=z;let pt=X.getViewportCount();for(let St=0;St<pt;St++)n.sunShadowMatrix[y+St]=X.getMatrix(St),n.sunShadowCascade[y+St]=X._cascadeData[St];y+=pt,p++}n.sun[f]=nt,f++}else if(N.isDirectionalLight){let nt=t.get(N);if(nt.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,tt=e.get(N);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.directionalShadow[g]=tt,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=N.shadow.matrix,A++}n.directional[g]=nt,g++}else if(N.isSpotLight){let nt=t.get(N);nt.position.setFromMatrixPosition(N.matrixWorld),nt.color.copy(B).multiplyScalar(H),nt.distance=$,nt.coneCos=Math.cos(N.angle),nt.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),nt.decay=N.decay,n.spot[w]=nt;let X=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,X.updateMatrices(N),N.castShadow&&U++),n.spotLightMatrix[w]=X.matrix,N.castShadow){let tt=e.get(N);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.spotShadow[w]=tt,n.spotShadowMap[w]=z,m++}w++}else if(N.isRectAreaLight){let nt=t.get(N);nt.color.copy(B).multiplyScalar(H),nt.halfWidth.set(N.width*.5,0,0),nt.halfHeight.set(0,N.height*.5,0),n.rectArea[T]=nt,T++}else if(N.isPointLight){let nt=t.get(N);if(nt.color.copy(N.color).multiplyScalar(N.intensity),nt.distance=N.distance,nt.decay=N.decay,N.castShadow){let X=N.shadow,tt=e.get(N);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,tt.shadowCameraNear=X.camera.near,tt.shadowCameraFar=X.camera.far,n.pointShadow[_]=tt,n.pointShadowMap[_]=z,n.pointShadowMatrix[_]=N.shadow.matrix,E++}n.point[_]=nt,_++}else if(N.isHemisphereLight){let nt=t.get(N);nt.skyColor.copy(N.color).multiplyScalar(H),nt.groundColor.copy(N.groundColor).multiplyScalar(H),n.hemi[S]=nt,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==_||R.spotLength!==w||R.rectAreaLength!==T||R.hemiLength!==S||R.numSunShadows!==p||R.numDirectionalShadows!==A||R.numPointShadows!==E||R.numSpotShadows!==m||R.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=g,n.spot.length=w,n.rectArea.length=T,n.point.length=_,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+M-U,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=U,R.sunLength=f,R.directionalLength=g,R.pointLength=_,R.spotLength=w,R.rectAreaLength=T,R.hemiLength=S,R.numSunShadows=p,R.numDirectionalShadows=A,R.numPointShadows=E,R.numSpotShadows=m,R.numSpotMaps=M,n.version=V0++)}function l(c,h){let d=0,u=0,f=0,p=0,y=0,g=0,_=h.matrixWorldInverse;for(let w=0,T=c.length;w<T;w++){let S=c[w];if(S.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(_),d++}else if(S.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(_),u++}else if(S.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(_),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(_),p++}else if(S.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(_),a.identity(),r.copy(S.matrixWorld),r.premultiply(_),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(_),f++}else if(S.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(_),g++}}}return{setup:o,setupView:l,state:n}}function _u(i){let t=new W0(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Q0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new _u(i),t.set(s,[o])):r>=a.length?(o=new _u(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var X0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q0=`uniform sampler2D shadow_pass;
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
}`,Y0=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Z0=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],xu=new he,mr=new F,jl=new F;function $0(i,t,e){let n=new $n,s=new _t,r=new _t,a=new de,o=new va,l=new ya,c={},h=e.maxTextureSize,d={[ni]:ke,[ke]:ni,[je]:je},u=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:X0,fragmentShader:q0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new $e;p.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ge(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Si;let _=this.type;this.render=function(E,m,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===oh&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Si);let U=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Ei),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let N=_!==this.type;N&&m.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=E.length;B<H;B++){let $=E[B],z=$.shadow;if(z===void 0){Ht("WebGLShadowMap:",$,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let nt=z.getFrameExtents();s.multiply(nt),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,z.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ds){if($.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Ye(s.x,s.y,{format:si,type:mn,minFilter:ze,magFilter:ze,generateMipmaps:!1}),z.map.texture.name=$.name+".shadowMap",z.map.depthTexture=new Bn(s.x,s.y,Ge),z.map.depthTexture.name=$.name+".shadowMapDepth",z.map.depthTexture.format=Sn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ve,z.map.depthTexture.magFilter=ve}else $.isPointLight?(z.map=new _r(s.x),z.map.depthTexture=new Gs(s.x,pn)):(z.map=new Ye(s.x,s.y),z.map.depthTexture=new Bn(s.x,s.y,pn)),z.map.depthTexture.name=$.name+".shadowMap",z.map.depthTexture.format=Sn,this.type===Si?(z.map.depthTexture.compareFunction=X?Ol:Ul,z.map.depthTexture.minFilter=ze,z.map.depthTexture.magFilter=ze):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ve,z.map.depthTexture.magFilter=ve);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let tt=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();$.isPointLight!==!0&&z.updateMatrices($,M);let pt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let St=0;St<tt;St++){let Qt=z.getCamera(St);if($.isPointLight){let Y=z.camera,mt=z.matrix,At=$.distance||Y.far;At!==Y.far&&(Y.far=At,Y.updateProjectionMatrix()),mr.setFromMatrixPosition($.matrixWorld),Y.position.copy(mr),jl.copy(Y.position),jl.add(Y0[St]),Y.up.copy(Z0[St]),Y.lookAt(jl),Y.updateMatrixWorld(),mt.makeTranslation(-mr.x,-mr.y,-mr.z),xu.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(xu,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,St),i.clear();else{St===0&&(i.setRenderTarget(z.map),i.clear());let Y=z.getViewport(St);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),k.viewport(a)}n=z.getFrustum(St),S(m,M,Qt,$,pt,this.type)}z.isPointLightShadow!==!0&&this.type===ds&&w(z,M),z.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(U,R,L)};function w(E,m){let M=t.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ye(s.x,s.y,{format:si,type:mn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(m,null,M,u,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(m,null,M,f,y,null)}function T(E,m,M,U){let R=null,L=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)R=L;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let k=R.uuid,N=m.uuid,B=c[k];B===void 0&&(B={},c[k]=B);let H=B[N];H===void 0&&(H=R.clone(),B[N]=H,m.addEventListener("dispose",A)),R=H}if(R.visible=m.visible,R.wireframe=m.wireframe,U===ds?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:d[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=i.properties.get(R);k.light=M}return R}function S(E,m,M,U,R,L){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===ds)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let B=t.update(E),H=E.material;if(Array.isArray(H)){let $=B.groups;for(let z=0,nt=$.length;z<nt;z++){let X=$[z],tt=H[X.materialIndex];if(tt&&tt.visible){let pt=T(E,tt,U,L);E.onBeforeShadow(i,E,m,M,B,pt,X),i.renderBufferDirect(M,null,B,pt,E,X),E.onAfterShadow(i,E,m,M,B,pt,X)}}}else if(H.visible){let $=T(E,H,U,L);E.onBeforeShadow(i,E,m,M,B,$,null),i.renderBufferDirect(M,null,B,$,E,null),E.onAfterShadow(i,E,m,M,B,$,null)}}let N=E.children;for(let B=0,H=N.length;B<H;B++)S(N[B],m,M,U,R,L)}function A(E){E.target.removeEventListener("dispose",A);for(let M in c){let U=c[M],R=E.target.uuid;R in U&&(U[R].dispose(),delete U[R])}}}function J0(i,t){function e(){let P=!1,O=new de,et=null,rt=new de(0,0,0,0);return{setMask:function(lt){et!==lt&&!P&&(i.colorMask(lt,lt,lt,lt),et=lt)},setLocked:function(lt){P=lt},setClear:function(lt,at,Dt,st,Yt){Yt===!0&&(lt*=st,at*=st,Dt*=st),O.set(lt,at,Dt,st),rt.equals(O)===!1&&(i.clearColor(lt,at,Dt,st),rt.copy(O))},reset:function(){P=!1,et=null,rt.set(-1,0,0,0)}}}function n(){let P=!1,O=!1,et=null,rt=null,lt=null;return{setReversed:function(at){if(O!==at){let Dt=t.get("EXT_clip_control");at?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),O=at;let st=lt;lt=null,this.setClear(st)}},getReversed:function(){return O},setTest:function(at){at?ut(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(at){et!==at&&!P&&(i.depthMask(at),et=at)},setFunc:function(at){if(O&&(at=Gh[at]),rt!==at){switch(at){case jr:i.depthFunc(i.NEVER);break;case ta:i.depthFunc(i.ALWAYS);break;case ea:i.depthFunc(i.LESS);break;case qi:i.depthFunc(i.LEQUAL);break;case na:i.depthFunc(i.EQUAL);break;case ia:i.depthFunc(i.GEQUAL);break;case sa:i.depthFunc(i.GREATER);break;case ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=at}},setLocked:function(at){P=at},setClear:function(at){lt!==at&&(lt=at,O&&(at=1-at),i.clearDepth(at))},reset:function(){P=!1,et=null,rt=null,lt=null,O=!1}}}function s(){let P=!1,O=null,et=null,rt=null,lt=null,at=null,Dt=null,st=null,Yt=null;return{setTest:function(Lt){P||(Lt?ut(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(Lt){O!==Lt&&!P&&(i.stencilMask(Lt),O=Lt)},setFunc:function(Lt,Mt,Kt){(et!==Lt||rt!==Mt||lt!==Kt)&&(i.stencilFunc(Lt,Mt,Kt),et=Lt,rt=Mt,lt=Kt)},setOp:function(Lt,Mt,Kt){(at!==Lt||Dt!==Mt||st!==Kt)&&(i.stencilOp(Lt,Mt,Kt),at=Lt,Dt=Mt,st=Kt)},setLocked:function(Lt){P=Lt},setClear:function(Lt){Yt!==Lt&&(i.clearStencil(Lt),Yt=Lt)},reset:function(){P=!1,O=null,et=null,rt=null,lt=null,at=null,Dt=null,st=null,Yt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],y=null,g=!1,_=null,w=null,T=null,S=null,A=null,E=null,m=null,M=new Wt(0,0,0),U=0,R=!1,L=null,k=null,N=null,B=null,H=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,nt=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=nt>=2);let tt=null,pt={},St=i.getParameter(i.SCISSOR_BOX),Qt=i.getParameter(i.VIEWPORT),Y=new de().fromArray(St),mt=new de().fromArray(Qt);function At(P,O,et,rt){let lt=new Uint8Array(4),at=i.createTexture();i.bindTexture(P,at),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<et;Dt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(O,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(O+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return at}let It={};It[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(i.DEPTH_TEST),a.setFunc(qi),xt(!1),Gt(pl),ut(i.CULL_FACE),dt(Ei);function ut(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Pt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function oe(P,O){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===O&&u[i.READ_FRAMEBUFFER]===O?!1:(i.bindFramebuffer(i.FRAMEBUFFER,O),u[i.DRAW_FRAMEBUFFER]=O,u[i.READ_FRAMEBUFFER]=O,!0):u[P]===O?!1:(i.bindFramebuffer(P,O),u[P]=O,!0)}function Bt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function Xt(P,O){let et=p,rt=!1;if(P){et=f.get(O),et===void 0&&(et=[],f.set(O,et));let lt=P.textures;if(et.length!==lt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Dt=lt.length;at<Dt;at++)et[at]=i.COLOR_ATTACHMENT0+at;et.length=lt.length,rt=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,rt=!0);rt&&i.drawBuffers(et)}function $t(P){return y!==P?(i.useProgram(P),y=P,!0):!1}let j={[bi]:i.FUNC_ADD,[ch]:i.FUNC_SUBTRACT,[hh]:i.FUNC_REVERSE_SUBTRACT};j[uh]=i.MIN,j[dh]=i.MAX;let gt={[fh]:i.ZERO,[ph]:i.ONE,[mh]:i.SRC_COLOR,[xl]:i.SRC_ALPHA,[Mh]:i.SRC_ALPHA_SATURATE,[vh]:i.DST_COLOR,[_h]:i.DST_ALPHA,[gh]:i.ONE_MINUS_SRC_COLOR,[vl]:i.ONE_MINUS_SRC_ALPHA,[yh]:i.ONE_MINUS_DST_COLOR,[xh]:i.ONE_MINUS_DST_ALPHA,[Sh]:i.CONSTANT_COLOR,[Eh]:i.ONE_MINUS_CONSTANT_COLOR,[bh]:i.CONSTANT_ALPHA,[wh]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(P,O,et,rt,lt,at,Dt,st,Yt,Lt){if(P===Ei){g===!0&&(Pt(i.BLEND),g=!1);return}if(g===!1&&(ut(i.BLEND),g=!0),P!==lh){if(P!==_||Lt!==R){if((w!==bi||A!==bi)&&(i.blendEquation(i.FUNC_ADD),w=bi,A=bi),Lt)switch(P){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ml:i.blendFunc(i.ONE,i.ONE);break;case gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Vt("WebGLState: Invalid blending: ",P);break}else switch(P){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ml:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gl:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _l:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",P);break}T=null,S=null,E=null,m=null,M.set(0,0,0),U=0,_=P,R=Lt}return}lt=lt||O,at=at||et,Dt=Dt||rt,(O!==w||lt!==A)&&(i.blendEquationSeparate(j[O],j[lt]),w=O,A=lt),(et!==T||rt!==S||at!==E||Dt!==m)&&(i.blendFuncSeparate(gt[et],gt[rt],gt[at],gt[Dt]),T=et,S=rt,E=at,m=Dt),(st.equals(M)===!1||Yt!==U)&&(i.blendColor(st.r,st.g,st.b,Yt),M.copy(st),U=Yt),_=P,R=!1}function Rt(P,O){P.side===je?Pt(i.CULL_FACE):ut(i.CULL_FACE);let et=P.side===ke;O&&(et=!et),xt(et),P.blending===fs&&P.transparent===!1?dt(Ei):dt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let rt=P.stencilWrite;o.setTest(rt),rt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Jt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function Gt(P){P!==rh?(ut(i.CULL_FACE),P!==k&&(P===pl?i.cullFace(i.BACK):P===ah?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),k=P}function Ut(P){P!==N&&(z&&i.lineWidth(P),N=P)}function Jt(P,O,et){P?(ut(i.POLYGON_OFFSET_FILL),(B!==O||H!==et)&&(B=O,H=et,a.getReversed()&&(O=-O,et=-et),i.polygonOffset(O,et))):Pt(i.POLYGON_OFFSET_FILL)}function ee(P){P?ut(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function re(P){P===void 0&&(P=i.TEXTURE0+$-1),tt!==P&&(i.activeTexture(P),tt=P)}function C(P,O,et){et===void 0&&(tt===null?et=i.TEXTURE0+$-1:et=tt);let rt=pt[et];rt===void 0&&(rt={type:void 0,texture:void 0},pt[et]=rt),(rt.type!==P||rt.texture!==O)&&(tt!==et&&(i.activeTexture(et),tt=et),i.bindTexture(P,O||It[P]),rt.type=P,rt.texture=O)}function _e(){let P=pt[tt];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function W(){try{i.compressedTexImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function q(){try{i.texSubImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function kt(){try{i.texSubImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function bt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function b(){try{i.texStorage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function x(){try{i.texStorage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function D(){try{i.texImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function it(){try{i.texImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function Z(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function ct(P,O){d[P]!==O&&(i.pixelStorei(P,O),d[P]=O)}function ht(P){Y.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function J(P){mt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),mt.copy(P))}function K(P,O){let et=c.get(O);et===void 0&&(et=new WeakMap,c.set(O,et));let rt=et.get(P);rt===void 0&&(rt=i.getUniformBlockIndex(O,P.name),i.uniformBlockBinding(O,rt,rt),et.set(P,rt))}function ft(P,O,et){let lt=c.get(O).get(P);l[lt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,lt,et),l[lt]=et)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,pt={},u={},l={},f=new WeakMap,p=[],y=null,g=!1,_=null,w=null,T=null,S=null,A=null,E=null,m=null,M=new Wt(0,0,0),U=0,R=!1,L=null,k=null,N=null,B=null,H=null,Y.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:Pt,bindFramebuffer:oe,getBoundFramebuffer:Bt,drawBuffers:Xt,useProgram:$t,setBlending:dt,setMaterial:Rt,setFlipSided:xt,setCullFace:Gt,setLineWidth:Ut,setPolygonOffset:Jt,setScissorTest:ee,activeTexture:re,bindTexture:C,unbindTexture:_e,compressedTexImage2D:W,compressedTexImage3D:ot,texImage2D:D,texImage3D:it,pixelStorei:ct,getParameter:Z,updateUBOMapping:K,uniformBlockBinding:ft,texStorage2D:b,texStorage3D:x,texSubImage2D:q,texSubImage3D:kt,compressedTexSubImage2D:bt,compressedTexSubImage3D:Et,scissor:ht,viewport:J,reset:Ct}}function K0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,y=new FinalizationRegistry(b=>p.delete(b)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(b,x){return g?new OffscreenCanvas(b,x):$i("canvas")}function w(b,x,D){let it=1,Z=Et(b);if((Z.width>D||Z.height>D)&&(it=D/Math.max(Z.width,Z.height)),it<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let ct=Math.floor(it*Z.width),ht=Math.floor(it*Z.height);u===void 0&&(u=_(ct,ht));let J=x?_(ct,ht):u;return J.width=ct,J.height=ht,J.getContext("2d").drawImage(b,0,0,ct,ht),Ht("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ct+"x"+ht+")."),J}else return"data"in b&&Ht("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),b;return b}function T(b){return b.type===Ge&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function S(b){i.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(b,x,D,it,Z,ct=!1){if(b!==null){if(i[b]!==void 0)return i[b];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ht;it&&(ht=t.get("EXT_texture_norm16"),ht||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=x;if(x===i.RED&&(D===i.FLOAT&&(J=i.R32F),D===i.HALF_FLOAT&&(J=i.R16F),D===i.UNSIGNED_BYTE&&(J=i.R8),D===i.UNSIGNED_SHORT&&ht&&(J=ht.R16_EXT),D===i.SHORT&&ht&&(J=ht.R16_SNORM_EXT)),x===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(J=i.R8UI),D===i.UNSIGNED_SHORT&&(J=i.R16UI),D===i.UNSIGNED_INT&&(J=i.R32UI),D===i.BYTE&&(J=i.R8I),D===i.SHORT&&(J=i.R16I),D===i.INT&&(J=i.R32I)),x===i.RG&&(D===i.FLOAT&&(J=i.RG32F),D===i.HALF_FLOAT&&(J=i.RG16F),D===i.UNSIGNED_BYTE&&(J=i.RG8),D===i.UNSIGNED_SHORT&&ht&&(J=ht.RG16_EXT),D===i.SHORT&&ht&&(J=ht.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(J=i.RG8UI),D===i.UNSIGNED_SHORT&&(J=i.RG16UI),D===i.UNSIGNED_INT&&(J=i.RG32UI),D===i.BYTE&&(J=i.RG8I),D===i.SHORT&&(J=i.RG16I),D===i.INT&&(J=i.RG32I)),x===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(J=i.RGB8UI),D===i.UNSIGNED_SHORT&&(J=i.RGB16UI),D===i.UNSIGNED_INT&&(J=i.RGB32UI),D===i.BYTE&&(J=i.RGB8I),D===i.SHORT&&(J=i.RGB16I),D===i.INT&&(J=i.RGB32I)),x===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),D===i.UNSIGNED_INT&&(J=i.RGBA32UI),D===i.BYTE&&(J=i.RGBA8I),D===i.SHORT&&(J=i.RGBA16I),D===i.INT&&(J=i.RGBA32I)),x===i.RGB&&(D===i.UNSIGNED_SHORT&&ht&&(J=ht.RGB16_EXT),D===i.SHORT&&ht&&(J=ht.RGB16_SNORM_EXT),D===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),x===i.RGBA){let K=ct?Ns:se.getTransfer(Z);D===i.FLOAT&&(J=i.RGBA32F),D===i.HALF_FLOAT&&(J=i.RGBA16F),D===i.UNSIGNED_BYTE&&(J=K===ce?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT&&ht&&(J=ht.RGBA16_EXT),D===i.SHORT&&ht&&(J=ht.RGBA16_SNORM_EXT),D===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function m(b,x){let D;return b?x===null||x===pn||x===Ti?D=i.DEPTH24_STENCIL8:x===Ge?D=i.DEPTH32F_STENCIL8:x===ps&&(D=i.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===pn||x===Ti?D=i.DEPTH_COMPONENT24:x===Ge?D=i.DEPTH_COMPONENT32F:x===ps&&(D=i.DEPTH_COMPONENT16),D}function M(b,x){return T(b)===!0||b.isFramebufferTexture&&b.minFilter!==ve&&b.minFilter!==ze?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function U(b){let x=new WeakRef(b);n.get(b).__ref=x,p.add(x),y.register(b,x,x)}function R(b){let x=n.get(b).__ref;x!==void 0&&(p.delete(x),y.unregister(x))}function L(b){N(b.target)}function k(b){B(b.target)}function N(b){b.removeEventListener("dispose",L),R(b),$(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&d.delete(b)}function B(b){b.removeEventListener("dispose",k),R(b),nt(b)}function H(){for(let b of p){let x=b.deref();x!==void 0&&(x.isRenderTarget===!0?B(x):N(x))}p.clear(),d.clear()}function $(b){let x=n.get(b);if(x.__webglInit===void 0)return;let D=b.source,it=f.get(D);if(it){let Z=it[x.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&z(b),Object.keys(it).length===0&&f.delete(D)}n.remove(b)}function z(b){let x=n.get(b);i.deleteTexture(x.__webglTexture);let D=b.source,it=f.get(D);delete it[x.__cacheKey],a.memory.textures--}function nt(b){let x=n.get(b);x.__depthDisposeCallback&&x.__depthDisposeCallback();let D=b.depthTexture;if(D&&D.renderTarget===b&&N(D),b.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let ct=0;ct<x.__webglFramebuffer[Z].length;ct++)i.deleteFramebuffer(x.__webglFramebuffer[Z][ct]);else i.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[Z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let it=b.textures;for(let Z=0,ct=it.length;Z<ct;Z++){let ht=n.get(it[Z]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(it[Z])}n.remove(b)}let X=0;function tt(){X=0}function pt(){return X}function St(b){X=b}function Qt(){let b=X;return b>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,b}function Y(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.mipmapsAutoUpdate),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function mt(b,x){let D=n.get(b);if(b.isVideoTexture&&kt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&D.__version!==b.version){let it=b.image;if(it===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(D,b,x);return}}else b.isExternalTexture&&(D.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+x)}function At(b,x){let D=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&D.__version!==b.version){dt(D,b,x);return}else b.isExternalTexture&&(D.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+x)}function It(b,x){let D=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&D.__version!==b.version){dt(D,b,x);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+x)}function ut(b,x){let D=n.get(b);if(b.version>0&&D.__version!==b.version){Rt(D,b,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+x)}let Pt={[Yi]:i.REPEAT,[Mn]:i.CLAMP_TO_EDGE,[aa]:i.MIRRORED_REPEAT},oe={[ve]:i.NEAREST,[Na]:i.NEAREST_MIPMAP_NEAREST,[Rl]:i.NEAREST_MIPMAP_LINEAR,[ze]:i.LINEAR,[Rh]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},Bt={[Lh]:i.NEVER,[Dl]:i.ALWAYS,[Nh]:i.LESS,[Ul]:i.LEQUAL,[Fh]:i.EQUAL,[Ol]:i.GEQUAL,[Uh]:i.GREATER,[Oh]:i.NOTEQUAL};function Xt(b,x){let D=x.magFilter,it=x.minFilter;if(x.type===Ge&&x.format!==Sn&&x.format!==Rn&&t.has("OES_texture_float_linear")===!1&&((D!==ve||it!==ve&&it!==Na)&&nn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),D=ve,it=it!==ve&&it!==ze&&x.mipmaps.length>0?Na:ve),i.texParameteri(b,i.TEXTURE_WRAP_S,Pt[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Pt[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Pt[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,oe[D]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,oe[it]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Bt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ve||x.minFilter!==Rl&&x.minFilter!==wi||x.type===Ge&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function $t(b,x){let D=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",L),U(x));let it=x.source,Z=f.get(it);Z===void 0&&(Z={},f.set(it,Z));let ct=Y(x);if(ct!==b.__cacheKey){Z[ct]===void 0&&(Z[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),Z[ct].usedTimes++;let ht=Z[b.__cacheKey];ht!==void 0&&(Z[b.__cacheKey].usedTimes--,ht.usedTimes===0&&z(x)),b.__cacheKey=ct,b.__webglTexture=Z[ct].texture}return D}function j(b,x,D){return Math.floor(Math.floor(b/D)/x)}function gt(b,x,D,it){let ct=b.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,D,it,x.data);else{ct.sort((Ct,P)=>Ct.start-P.start);let ht=0;for(let Ct=1;Ct<ct.length;Ct++){let P=ct[ht],O=ct[Ct],et=P.start+P.count,rt=j(O.start,x.width,4),lt=j(P.start,x.width,4);O.start<=et+1&&rt===lt&&j(O.start+O.count-1,x.width,4)===rt?P.count=Math.max(P.count,O.start+O.count-P.start):(++ht,ct[ht]=O)}ct.length=ht+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Ct=0,P=ct.length;Ct<P;Ct++){let O=ct[Ct],et=Math.floor(O.start/4),rt=Math.ceil(O.count/4),lt=et%x.width,at=Math.floor(et/x.width),Dt=rt,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,at),e.texSubImage2D(i.TEXTURE_2D,0,lt,at,Dt,st,D,it,x.data)}b.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function dt(b,x,D){let it=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(it=i.TEXTURE_3D);let Z=$t(b,x),ct=x.source;e.bindTexture(it,b.__webglTexture,i.TEXTURE0+D);let ht=n.get(ct);if(ct.version!==ht.__version||Z===!0){if(e.activeTexture(i.TEXTURE0+D),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let st=se.getPrimaries(se.workingColorSpace),Yt=x.colorSpace===kn?null:se.getPrimaries(x.colorSpace),Lt=x.colorSpace===kn||st===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let K=w(x.image,!1,s.maxTextureSize);K=bt(x,K);let ft=r.convert(x.format,x.colorSpace),Ct=r.convert(x.type),P=E(x.internalFormat,ft,Ct,x.normalized,x.colorSpace,x.isVideoTexture);Xt(it,x);let O,et=x.mipmaps,rt=x.isVideoTexture!==!0,lt=ht.__version===void 0||Z===!0,at=ct.dataReady,Dt=M(x,K);if(x.isDepthTexture)P=m(x.format===Rn,x.type),lt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,P,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,ft,Ct,null));else if(x.isDataTexture)if(et.length>0){rt&&lt&&e.texStorage2D(i.TEXTURE_2D,Dt,P,et[0].width,et[0].height);for(let st=0,Yt=et.length;st<Yt;st++)O=et[st],rt?at&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,O.width,O.height,ft,Ct,O.data):e.texImage2D(i.TEXTURE_2D,st,P,O.width,O.height,0,ft,Ct,O.data);x.generateMipmaps=!1}else rt?(lt&&e.texStorage2D(i.TEXTURE_2D,Dt,P,K.width,K.height),at&&gt(x,K,ft,Ct)):e.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,ft,Ct,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){rt&&lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,P,et[0].width,et[0].height,K.depth);for(let st=0,Yt=et.length;st<Yt;st++)if(O=et[st],x.format!==gn)if(ft!==null)if(rt){if(at)if(x.layerUpdates.size>0){let Lt=Xl(O.width,O.height,x.format,x.type);for(let Mt of x.layerUpdates){let Kt=O.data.subarray(Mt*Lt/O.data.BYTES_PER_ELEMENT,(Mt+1)*Lt/O.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Mt,O.width,O.height,1,ft,Kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,O.width,O.height,K.depth,ft,O.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,P,O.width,O.height,K.depth,0,O.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,O.width,O.height,K.depth,ft,Ct,O.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,P,O.width,O.height,K.depth,0,ft,Ct,O.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{rt&&lt&&e.texStorage2D(i.TEXTURE_2D,Dt,P,et[0].width,et[0].height);for(let st=0,Yt=et.length;st<Yt;st++)O=et[st],x.format!==gn?ft!==null?rt?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,O.width,O.height,ft,O.data):e.compressedTexImage2D(i.TEXTURE_2D,st,P,O.width,O.height,0,O.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?at&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,O.width,O.height,ft,Ct,O.data):e.texImage2D(i.TEXTURE_2D,st,P,O.width,O.height,0,ft,Ct,O.data)}else if(x.isDataArrayTexture)if(rt){if(lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,P,K.width,K.height,K.depth),at)if(x.layerUpdates.size>0){let st=Xl(K.width,K.height,x.format,x.type);for(let Yt of x.layerUpdates){let Lt=K.data.subarray(Yt*st/K.data.BYTES_PER_ELEMENT,(Yt+1)*st/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,K.width,K.height,1,ft,Ct,Lt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ft,Ct,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,ft,Ct,K.data);else if(x.isData3DTexture)rt?(lt&&e.texStorage3D(i.TEXTURE_3D,Dt,P,K.width,K.height,K.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ft,Ct,K.data)):e.texImage3D(i.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,ft,Ct,K.data);else if(x.isFramebufferTexture){if(lt)if(rt)e.texStorage2D(i.TEXTURE_2D,Dt,P,K.width,K.height);else{let st=K.width,Yt=K.height;for(let Lt=0;Lt<Dt;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,P,st,Yt,0,ft,Ct,null),st>>=1,Yt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==st){st.appendChild(K),d.add(x),st.onpaint=Kt=>{let Ee=Kt.changedElements;for(let rn of d)Ee.includes(rn.image)&&(rn.needsUpdate=!0)},st.requestPaint();return}let Yt;try{Yt=st.getElementImageDefaultSize(K)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;st.requestPaint();return}let Lt=Math.ceil(Yt.width),Mt=Math.ceil(Yt.height);if(Lt===0||Mt===0)return;(lt||b.__width!==Lt||b.__height!==Mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Lt,Mt,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=Lt,b.__height=Mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Lt,height:Mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(rt&&lt){let st=Et(et[0]);e.texStorage2D(i.TEXTURE_2D,Dt,P,st.width,st.height)}for(let st=0,Yt=et.length;st<Yt;st++)O=et[st],rt?at&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ft,Ct,O):e.texImage2D(i.TEXTURE_2D,st,P,ft,Ct,O);x.generateMipmaps=!1}else if(rt){if(lt){let st=Et(K);e.texStorage2D(i.TEXTURE_2D,Dt,P,st.width,st.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Ct,K)}else e.texImage2D(i.TEXTURE_2D,0,P,ft,Ct,K);T(x)&&x.mipmapsAutoUpdate===!0&&S(it),ht.__version=ct.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function Rt(b,x,D){if(x.image.length!==6)return;let it=$t(b,x),Z=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+D);let ct=n.get(Z);if(Z.version!==ct.__version||it===!0){e.activeTexture(i.TEXTURE0+D);let ht=se.getPrimaries(se.workingColorSpace),J=x.colorSpace===kn?null:se.getPrimaries(x.colorSpace),K=x.colorSpace===kn||ht===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ft=x.isCompressedTexture||x.image[0].isCompressedTexture,Ct=x.image[0]&&x.image[0].isDataTexture,P=[];for(let Mt=0;Mt<6;Mt++)!ft&&!Ct?P[Mt]=w(x.image[Mt],!0,s.maxCubemapSize):P[Mt]=Ct?x.image[Mt].image:x.image[Mt],P[Mt]=bt(x,P[Mt]);let O=P[0],et=r.convert(x.format,x.colorSpace),rt=r.convert(x.type),lt=E(x.internalFormat,et,rt,x.normalized,x.colorSpace),at=x.isVideoTexture!==!0,Dt=ct.__version===void 0||it===!0,st=Z.dataReady,Yt=M(x,O);Xt(i.TEXTURE_CUBE_MAP,x);let Lt;if(x.isDepthTexture){if(lt=m(x.format===Rn,x.type),Dt)if(at)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,lt,O.width,O.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,lt,O.width,O.height,0,et,rt,null)}else if(ft){at&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,lt,O.width,O.height);for(let Mt=0;Mt<6;Mt++){Lt=P[Mt].mipmaps;for(let Kt=0;Kt<Lt.length;Kt++){let Ee=Lt[Kt];x.format!==gn?et!==null?at?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt,0,0,Ee.width,Ee.height,et,Ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt,lt,Ee.width,Ee.height,0,Ee.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):at?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt,0,0,Ee.width,Ee.height,et,rt,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt,lt,Ee.width,Ee.height,0,et,rt,Ee.data)}}}else{if(Lt=x.mipmaps,at&&Dt){Lt.length>0&&Yt++;let Mt=Et(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,lt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Ct){at?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,P[Mt].width,P[Mt].height,et,rt,P[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,lt,P[Mt].width,P[Mt].height,0,et,rt,P[Mt].data);for(let Kt=0;Kt<Lt.length;Kt++){let rn=Lt[Kt].image[Mt].image;at?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt+1,0,0,rn.width,rn.height,et,rt,rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt+1,lt,rn.width,rn.height,0,et,rt,rn.data)}}else{at?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,et,rt,P[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,lt,et,rt,P[Mt]);for(let Kt=0;Kt<Lt.length;Kt++){let Ee=Lt[Kt];at?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt+1,0,0,et,rt,Ee.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt+1,lt,et,rt,Ee.image[Mt])}}}T(x)&&x.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ct.__version=Z.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function xt(b,x,D,it,Z,ct){let ht=r.convert(D.format,D.colorSpace),J=r.convert(D.type),K=E(D.internalFormat,ht,J,D.normalized,D.colorSpace),ft=n.get(x),Ct=n.get(D);if(Ct.__renderTarget=x,!ft.__hasExternalTextures){let P=Math.max(1,x.width>>ct),O=Math.max(1,x.height>>ct);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,ct,K,P,O,x.depth,0,ht,J,null):e.texImage2D(Z,ct,K,P,O,0,ht,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),q(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,Z,Ct.__webglTexture,0,ot(x)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,Z,Ct.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(b,x,D){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){let it=x.depthTexture,Z=it&&it.isDepthTexture?it.type:null,ct=m(x.stencilBuffer,Z),ht=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;q(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot(x),ct,x.width,x.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot(x),ct,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ct,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,b)}else{let it=x.textures;for(let Z=0;Z<it.length;Z++){let ct=it[Z],ht=r.convert(ct.format,ct.colorSpace),J=r.convert(ct.type),K=E(ct.internalFormat,ht,J,ct.normalized,ct.colorSpace);q(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot(x),K,x.width,x.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot(x),K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(b,x,D){let it=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(x.depthTexture);Z.__renderTarget=x;let ct=it?x.depthTexture.image[0]:x.depthTexture.image;(!Z.__webglTexture||ct.width!==x.width||ct.height!==x.height)&&(ct.width=x.width,ct.height=x.height,x.depthTexture.needsUpdate=!0),it?ut(x.depthTexture,0):mt(x.depthTexture,0);let ht=Z.__webglTexture,J=ot(x),K=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,ft=x.depthTexture.format===Rn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Sn)q(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,K,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ft,K,ht,0);else if(x.depthTexture.format===Rn)q(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,K,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ft,K,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(b){let x=n.get(b),D=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let it=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),it){let Z=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,it.removeEventListener("dispose",Z)};it.addEventListener("dispose",Z),x.__depthDisposeCallback=Z}x.__boundDepthTexture=it}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(D)for(let it=0;it<6;it++)Ut(x.__webglFramebuffer[it],b,it);else b.texture.mipmaps.length>0?Ut(x.__webglFramebuffer[0],b,0):Ut(x.__webglFramebuffer,b,0);else if(D){x.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[it]),x.__webglDepthbuffer[it]===void 0)x.__webglDepthbuffer[it]=i.createRenderbuffer(),Gt(x.__webglDepthbuffer[it],b,!1);else{let Z=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=x.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,ct)}}else if(b.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Gt(x.__webglDepthbuffer,b,!1);else{let Z=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(b,x,D){let it=n.get(b);x!==void 0&&xt(it.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Jt(b)}function re(b){let x=b.texture,D=n.get(b),it=n.get(x);b.addEventListener("dispose",k),U(b);let Z=b.textures,ct=b.isWebGLCubeRenderTarget===!0,ht=Z.length>1;if(ht||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=x.version,a.memory.textures++),ct){D.__webglFramebuffer=[];for(let J=0;J<6;J++)if(x.mipmaps.length>0){D.__webglFramebuffer[J]=[];for(let K=0;K<x.mipmaps.length;K++)D.__webglFramebuffer[J][K]=i.createFramebuffer()}else D.__webglFramebuffer[J]=i.createFramebuffer()}else{if(x.mipmaps.length>0){D.__webglFramebuffer=[];for(let J=0;J<x.mipmaps.length;J++)D.__webglFramebuffer[J]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(ht)for(let J=0,K=Z.length;J<K;J++){let ft=n.get(Z[J]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&q(b)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let J=0;J<Z.length;J++){let K=Z[J];D.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[J]);let ft=r.convert(K.format,K.colorSpace),Ct=r.convert(K.type),P=E(K.internalFormat,ft,Ct,K.normalized,K.colorSpace,b.isXRRenderTarget===!0),O=ot(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,O,P,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,D.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt(D.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,x);for(let J=0;J<6;J++)if(x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)xt(D.__webglFramebuffer[J][K],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else xt(D.__webglFramebuffer[J],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(x)?S(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let J=0,K=Z.length;J<K;J++){let ft=Z[J],Ct=n.get(ft),P=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(P=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Ct.__webglTexture),Xt(P,ft),xt(D.__webglFramebuffer,b,ft,i.COLOR_ATTACHMENT0+J,P,0),T(ft)&&S(P)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(J=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,it.__webglTexture),Xt(J,x),x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)xt(D.__webglFramebuffer[K],b,x,i.COLOR_ATTACHMENT0,J,K);else xt(D.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,J,0);T(x)?S(J):x.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}b.depthBuffer&&Jt(b)}function C(b){let x=b.textures;for(let D=0,it=x.length;D<it;D++){let Z=x[D];if(T(Z)&&Z.mipmapsAutoUpdate===!0){let ct=A(b),ht=n.get(Z).__webglTexture;e.bindTexture(ct,ht),S(ct),e.unbindTexture()}}}let _e=[];function W(b){if(b.samples>0){if(q(b)===!1){let x=b.textures,D=b.width,it=b.height,Z=i.COLOR_BUFFER_BIT,ct=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(b),J=x.length>1;if(J)for(let ft=0;ft<x.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let ft=0;ft<x.length;ft++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[ft]);let Ct=n.get(x[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,D,it,0,0,D,it,Z,i.NEAREST),l===!0&&(_e.length=0,_e.push(i.COLOR_ATTACHMENT0+ft),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&_e.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ft=0;ft<x.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,ht.__webglColorRenderbuffer[ft]);let Ct=n.get(x[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ot(b){return Math.min(s.maxSamples,b.samples)}function q(b){let x=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function kt(b){let x=a.render.frame;h.get(b)!==x&&(h.set(b,x),b.update())}function bt(b,x){let D=b.colorSpace,it=b.format,Z=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||D!==Ls&&D!==kn&&(se.getTransfer(D)===ce?(it!==gn||Z!==He)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",D)),x}function Et(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=Qt,this.resetTextureUnits=tt,this.getTextureUnits=pt,this.setTextureUnits=St,this.setTexture2D=mt,this.setTexture2DArray=At,this.setTexture3D=It,this.setTextureCube=ut,this.rebindTextures=ee,this.setupRenderTarget=re,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=q,this.dispose=H}function j0(i,t){function e(n,s=kn){let r,a=se.getTransfer(s);if(n===He)return i.UNSIGNED_BYTE;if(n===Ua)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Il)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ll)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pl)return i.BYTE;if(n===Cl)return i.SHORT;if(n===ps)return i.UNSIGNED_SHORT;if(n===Fa)return i.INT;if(n===pn)return i.UNSIGNED_INT;if(n===Ge)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===Nl)return i.ALPHA;if(n===Fl)return i.RGB;if(n===gn)return i.RGBA;if(n===Sn)return i.DEPTH_COMPONENT;if(n===Rn)return i.DEPTH_STENCIL;if(n===Da)return i.RED;if(n===Ba)return i.RED_INTEGER;if(n===si)return i.RG;if(n===za)return i.RG_INTEGER;if(n===ka)return i.RGBA_INTEGER;if(n===lr||n===cr||n===hr||n===ur)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ga||n===Va||n===Ha||n===Wa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qa||n===Xa||n===qa||n===Ya||n===Za||n===dr||n===$a)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qa||n===Xa)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ya)return r.COMPRESSED_R11_EAC;if(n===Za)return r.COMPRESSED_SIGNED_R11_EAC;if(n===dr)return r.COMPRESSED_RG11_EAC;if(n===$a)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ja||n===Ka||n===ja||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ka)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ja)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===to)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===no)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===io)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===so)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ro)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ao)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===co)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ho)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uo||n===fo||n===po)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===uo)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mo||n===go||n===fr||n===_o)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===mo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===go)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ti?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e_=`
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

}`,oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Vs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Tn({vertexShader:t_,fragmentShader:e_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new Kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lc=class extends En{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,y=typeof XRWebGLBinding<"u",g=new oc,_={},w=e.getContextAttributes(),T=null,S=null,A=[],E=[],m=new _t,M=null,U=null,R=new Ue;R.viewport=new de;let L=new Ue;L.viewport=new de;let k=[R,L],N=new Ia,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let mt=A[Y];return mt===void 0&&(mt=new ts,A[Y]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(Y){let mt=A[Y];return mt===void 0&&(mt=new ts,A[Y]=mt),mt.getGripSpace()},this.getHand=function(Y){let mt=A[Y];return mt===void 0&&(mt=new ts,A[Y]=mt),mt.getHandSpace()};function $(Y){let mt=E.indexOf(Y.inputSource);if(mt===-1)return;let At=A[mt];At!==void 0&&(At.update(Y.inputSource,Y.frame,c||a),At.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",nt);for(let Y=0;Y<A.length;Y++){let mt=E[Y];mt!==null&&(E[Y]=null,A[Y].disconnect(mt))}B=null,H=null,g.reset();for(let Y in _)delete _[Y];if(t.setRenderTarget(T),f=null,u=null,d=null,s=null,S=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(m.width,m.height,!1),U!==null){let Y=U.camera;Y.fov=U.fov,Y.zoom=U.zoom,Y.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",z),s.addEventListener("inputsourceschange",nt),w.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,It=null,ut=null;w.depth&&(ut=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=w.stencil?Rn:Sn,It=w.stencil?Ti:pn);let Pt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Ye(u.textureWidth,u.textureHeight,{format:gn,type:He,depthTexture:new Bn(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let At={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Ye(f.framebufferWidth,f.framebufferHeight,{format:gn,type:He,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function nt(Y){for(let mt=0;mt<Y.removed.length;mt++){let At=Y.removed[mt],It=E.indexOf(At);It>=0&&(E[It]=null,A[It].disconnect(At))}for(let mt=0;mt<Y.added.length;mt++){let At=Y.added[mt],It=E.indexOf(At);if(It===-1){for(let Pt=0;Pt<A.length;Pt++)if(Pt>=E.length){E.push(At),It=Pt;break}else if(E[Pt]===null){E[Pt]=At,It=Pt;break}if(It===-1)break}let ut=A[It];ut&&ut.connect(At)}}function X(Y,mt){mt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(mt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let mt=Y.near,At=Y.far;g.texture!==null&&(g.depthNear>0&&(mt=g.depthNear),g.depthFar>0&&(At=g.depthFar)),N.near=L.near=R.near=mt,N.far=L.far=R.far=At,(B!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,H=N.far),N.layers.mask=Y.layers.mask|6,R.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let It=Y.parent,ut=N.cameras;X(N,It);for(let Pt=0;Pt<ut.length;Pt++)X(ut[Pt],It);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),U===null&&Y.isPerspectiveCamera&&(U={camera:Y,fov:Y.fov,zoom:Y.zoom}),tt(Y,N,It)};function tt(Y,mt,At){At===null?Y.matrix.copy(mt.matrixWorld):(Y.matrix.copy(At.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(mt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(mt.projectionMatrix),Y.projectionMatrixInverse.copy(mt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ki*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Y){return _[Y]};let pt=null;function St(Y,mt){if(h=mt.getViewerPose(c||a),p=mt,h!==null){let At=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let It=!1;At.length!==N.cameras.length&&(N.cameras.length=0,It=!0);for(let Bt=0;Bt<At.length;Bt++){let Xt=At[Bt],$t=null;if(f!==null)$t=f.getViewport(Xt);else{let gt=d.getViewSubImage(u,Xt);$t=gt.viewport,Bt===0&&(t.setRenderTargetTextures(S,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(S))}let j=k[Bt];j===void 0&&(j=new Ue,j.layers.enable(Bt),j.viewport=new de,k[Bt]=j),j.matrix.fromArray(Xt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Xt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set($t.x,$t.y,$t.width,$t.height),Bt===0&&(N.matrix.copy(j.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),It===!0&&N.cameras.push(j)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Bt=d.getDepthInformation(At[0]);Bt&&Bt.isValid&&Bt.texture&&g.init(Bt,s.renderState)}if(ut&&ut.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let Bt=0;Bt<At.length;Bt++){let Xt=At[Bt].camera;if(Xt){let $t=_[Xt];$t||($t=new Vs,_[Xt]=$t);let j=d.getCameraImage(Xt);$t.sourceTexture=j}}}}for(let At=0;At<A.length;At++){let It=E[At],ut=A[At];It!==null&&ut!==void 0&&ut.update(It,mt,c||a)}pt&&pt(Y,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),p=null}let Qt=new vu;Qt.setAnimationLoop(St),this.setAnimationLoop=function(Y){pt=Y},this.dispose=function(){}}},n_=new he,Pu=new Zt;Pu.set(-1,0,0,0,1,0,0,0,1);function i_(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,Hl(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,w,T,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),d(g,_)):_.isMeshPhongMaterial?(r(g,_),h(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),u(g,_),_.isMeshPhysicalMaterial&&f(g,_,S)):_.isMeshMatcapMaterial?(r(g,_),p(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),y(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?l(g,_,w,T):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===ke&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===ke&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let w=t.get(_),T=w.envMap,S=w.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Pu),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,w,T){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*w,g.scale.value=T*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function h(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function d(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function u(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function f(g,_,w){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ke&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,_){_.matcap&&(g.matcap.value=_.matcap)}function y(g,_){let w=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s_(i,t,e,n){let s={},r={};function a(w,T){let S=T.program;n.uniformBlockBinding(w,S,s[w.id])}function o(w,T){let S=s[w.id];S===void 0&&(p(w),S=l(w),s[w.id]=S,w.addEventListener("dispose",g));let A=T.program;n.updateUBOMapping(w,A);let E=t.render.frame;r[w.id]!==E&&(c(w),r[w.id]=E)}function l(w){let T=i.createBuffer(),S=w.__size,A=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(w){let T=s[w.id],S=w.uniforms,A=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,m=S.length;E<m;E++){let M=S[E];if(Array.isArray(M))for(let U=0,R=M.length;U<R;U++)h(M[U],E,U,A);else h(M,E,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,T,S,A){if(u(w,T,S,A)===!0){let E=w.__offset,m=w.value;if(Array.isArray(m)){let M=0;for(let U=0;U<m.length;U++){let R=m[U],L=y(R,!0);d(R,w.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,w.__data)}}function d(w,T,S){typeof w=="number"||typeof w=="boolean"?T[S]=w:w.isMatrix3?(T[S]=w.elements[0],T[S+1]=w.elements[1],T[S+2]=w.elements[2],T[S+3]=0,T[S+4]=w.elements[3],T[S+5]=w.elements[4],T[S+6]=w.elements[5],T[S+7]=0,T[S+8]=w.elements[6],T[S+9]=w.elements[7],T[S+10]=w.elements[8],T[S+11]=0):ArrayBuffer.isView(w)?T.set(w.subarray(0,T.length-S),S):w.toArray(T,S)}function u(w,T,S,A){let E=w.value,m=T+"_"+S;if(Array.isArray(E)){A[m]===void 0&&(A[m]=[]);let M=A[m],U=!1;for(let R=0;R<E.length;R++)f(E[R],M,R)===!0&&(U=!0);return U}return f(E,A,m)}function f(w,T,S){if(T[S]===void 0)return typeof w=="number"||typeof w=="boolean"?T[S]=w:ArrayBuffer.isView(w)?T[S]=w.slice():T[S]=w.clone(),!0;{let A=T[S];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return T[S]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(A.equals(w)===!1)return A.copy(w),!0}}return!1}function p(w){let T=w.uniforms,S=0,A=16;for(let m=0,M=T.length;m<M;m++){let U=Array.isArray(T[m])?T[m]:[T[m]];for(let R=0,L=U.length;R<L;R++){let k=U[R],N=Array.isArray(k.value)?k.value:[k.value],B=Array.isArray(T[m])||Array.isArray(k.value),H=S;for(let z=0,nt=N.length;z<nt;z++){let X=N[z],tt=y(X,B),pt=S%A,St=pt%tt.boundary,Qt=pt+St;S+=St,Qt!==0&&A-Qt<tt.storage&&(S+=A-Qt),z===0&&(H=S),S+=tt.storage}let $=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new $((S-H)/Float32Array.BYTES_PER_ELEMENT),k.__offset=H}}let E=S%A;return E>0&&(S+=A-E),w.__size=S,w.__cache={},this}function y(w,T){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=16,S.storage=48):w.isMatrix4?(S.boundary=16,S.storage=64):w.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(S.boundary=16,S.storage=w.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",w),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(w){let T=w.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function _(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:_}}var r_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pn=null;function a_(){return Pn===null&&(Pn=new Bs(r_,16,16,si,mn),Pn.name="DFG_LUT",Pn.minFilter=ze,Pn.magFilter=ze,Pn.wrapS=Mn,Pn.wrapT=Mn,Pn.generateMipmaps=!1,Pn.needsUpdate=!0),Pn}var bo=class{constructor(t={}){let{canvas:e=Bh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=He}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=f,g=new Set([ka,za,Ba]),_=new Set([He,pn,ps,Ti,Ua,Oa]),w=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,E=null,m=[],M=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=An,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,k=null,N=null,B=null,H=null;this._outputColorSpace=Fe;let $=0,z=0,nt=null,X=-1,tt=null,pt=new de,St=new de,Qt=null,Y=new Wt(0),mt=0,At=e.width,It=e.height,ut=1,Pt=null,oe=null,Bt=new de(0,0,At,It),Xt=new de(0,0,At,It),$t=!1,j=new $n,gt=new da,dt=!1,Rt=!1,xt=new he,Gt=new F,Ut=new de,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function re(){return nt===null?ut:1}let C=n;function _e(v,I){return e.getContext(v,I)}let W,ot,q,kt,bt,Et,b,x,D,it,Z,ct,ht,J,K,ft,Ct,P,O,et,rt,lt,at;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),C===null){let I="webgl2";if(C=_e(I,v),C===null)throw _e(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(v){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Vt("WebGLRenderer: "+v.message),v}function Dt(){W=new _g(C),W.init(),rt=new j0(C,W),ot=new ag(C,W,t,rt),q=new J0(C,W),ot.reversedDepthBuffer&&u&&q.buffers.depth.setReversed(!0),N=C.createFramebuffer(),B=C.createFramebuffer(),H=C.createFramebuffer(),kt=new yg(C),bt=new D0,Et=new K0(C,W,q,bt,ot,rt,kt),b=new gg(R),x=new vf(C),lt=new sg(C,x),D=new xg(C,x,kt,lt),it=new Sg(C,D,x,lt,kt),P=new Mg(C,ot,Et),K=new og(bt),Z=new O0(R,b,W,ot,lt,K),ct=new i_(R,bt),ht=new z0,J=new Q0(W),Ct=new ig(R,b,q,it,p,l),ft=new $0(R,it,ot),at=new s_(C,kt,ot,q),O=new rg(C,W,kt),et=new vg(C,W,kt),kt.programs=Z.programs,R.capabilities=ot,R.extensions=W,R.properties=bt,R.renderLists=ht,R.shadowMap=ft,R.state=q,R.info=kt}y!==He&&(U=new bg(y,e.width,e.height,o,s,r));let st=new lc(R,C);this.xr=st,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let v=W.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=W.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(v){v===void 0||v===ut||(ut=v,this.setSize(At,It,!1))},this.getSize=function(v){return v.set(At,It)},this.setSize=function(v,I,Q=!0){if(st.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}At=v,It=I,e.width=Math.floor(v*ut),e.height=Math.floor(I*ut),Q===!0&&(e.style.width=v+"px",e.style.height=I+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(At*ut,It*ut).floor()},this.setDrawingBufferSize=function(v,I,Q){At=v,It=I,ut=Q,e.width=Math.floor(v*Q),e.height=Math.floor(I*Q),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(y===He){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(pt)},this.getViewport=function(v){return v.copy(Bt)},this.setViewport=function(v,I,Q,G){v.isVector4?Bt.set(v.x,v.y,v.z,v.w):Bt.set(v,I,Q,G),q.viewport(pt.copy(Bt).multiplyScalar(re()).round())},this.getScissor=function(v){return v.copy(Xt)},this.setScissor=function(v,I,Q,G){v.isVector4?Xt.set(v.x,v.y,v.z,v.w):Xt.set(v,I,Q,G),q.scissor(St.copy(Xt).multiplyScalar(re()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(v){q.setScissorTest($t=v)},this.setOpaqueSort=function(v){Pt=v},this.setTransparentSort=function(v){oe=v},this.getClearColor=function(v){return v.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,Q=!0){let G=0;if(v){let V=!1;if(nt!==null){let vt=nt.texture.format;V=g.has(vt)}if(V){let vt=nt.texture.type,Nt=_.has(vt),yt=Ct.getClearColor(),Tt=Ct.getClearAlpha(),zt=yt.r,qt=yt.g,ie=yt.b;Nt?(w[0]=zt,w[1]=qt,w[2]=ie,w[3]=Tt,C.clearBufferuiv(C.COLOR,0,w)):(T[0]=zt,T[1]=qt,T[2]=ie,T[3]=Tt,C.clearBufferiv(C.COLOR,0,T))}else G|=C.COLOR_BUFFER_BIT}I&&(G|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),k=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),U!==null&&U.dispose(),Ct.dispose(),ht.dispose(),J.dispose(),Et.dispose(),bt.dispose(),b.dispose(),it.dispose(),D.dispose(),lt.dispose(),at.dispose(),Z.dispose(),st.dispose(),st.removeEventListener("sessionstart",fc),st.removeEventListener("sessionend",pc),li.stop()};function Yt(v){v.preventDefault(),zl("WebGLRenderer: Context Lost."),L=!0}function Lt(){zl("WebGLRenderer: Context Restored."),L=!1;let v=kt.autoReset,I=ft.enabled,Q=ft.autoUpdate,G=ft.needsUpdate,V=ft.type;Dt(),kt.autoReset=v,ft.enabled=I,ft.autoUpdate=Q,ft.needsUpdate=G,ft.type=V}function Mt(v){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Kt(v){let I=v.target;I.removeEventListener("dispose",Kt),Ee(I)}function Ee(v){rn(v),bt.remove(v)}function rn(v){let I=bt.get(v).programs;I!==void 0&&(I.forEach(function(Q){Z.releaseProgram(Q)}),(v.isShaderMaterial||v.isNodeMaterial)&&Z.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,Q,G,V,vt){I===null&&(I=Jt);let Nt=V.isMesh&&V.matrixWorld.determinantAffine()<0,yt=zu(v,I,Q,G,V);q.setMaterial(G,Nt);let Tt=Q.index,zt=1;if(G.wireframe===!0){if(Tt=D.getWireframeAttribute(Q),Tt===void 0)return;zt=2}let qt=Q.drawRange,ie=Q.attributes.position,Ot=qt.start*zt,ne=(qt.start+qt.count)*zt;vt!==null&&(Ot=Math.max(Ot,vt.start*zt),ne=Math.min(ne,(vt.start+vt.count)*zt)),Tt!==null?(Ot=Math.max(Ot,0),ne=Math.min(ne,Tt.count)):ie!=null&&(Ot=Math.max(Ot,0),ne=Math.min(ne,ie.count));let Me=ne-Ot;if(Me<0||Me===1/0)return;lt.setup(V,G,yt,Q,Tt);let fe,ue=O;if(Tt!==null&&(fe=x.get(Tt),ue=et,ue.setIndex(fe)),V.isMesh)G.wireframe===!0?(q.setLineWidth(G.wireframeLinewidth*re()),ue.setMode(C.LINES)):ue.setMode(C.TRIANGLES);else if(V.isLine){let Ce=G.linewidth;Ce===void 0&&(Ce=1),q.setLineWidth(Ce*re()),V.isLineSegments?ue.setMode(C.LINES):V.isLineLoop?ue.setMode(C.LINE_LOOP):ue.setMode(C.LINE_STRIP)}else V.isPoints?ue.setMode(C.POINTS):V.isSprite&&ue.setMode(C.TRIANGLES);if(V.isBatchedMesh)if(W.get("WEBGL_multi_draw"))ue.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ce=V._multiDrawStarts,Ft=V._multiDrawCounts,Be=V._multiDrawCount,le=Tt?x.get(Tt).bytesPerElement:1,ci=bt.get(G).currentProgram.getUniforms();for(let Ie=0;Ie<Be;Ie++)ci.setValue(C,"_gl_DrawID",Ie),ue.render(Ce[Ie]/le,Ft[Ie])}else if(V.isInstancedMesh)ue.renderInstances(Ot,Me,V.count);else if(Q.isInstancedBufferGeometry){let Ce=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ft=Math.min(Q.instanceCount,Ce);ue.renderInstances(Ot,Me,Ft)}else ue.render(Ot,Me)};function dc(v,I,Q,G){k!==null&&v.isNodeMaterial&&k.setObject(G,v),dt===!0&&K.setState(v,Q,!1),v.transparent===!0&&v.side===je&&v.forceSinglePass===!1?(v.side=ke,v.needsUpdate=!0,vs(v,I,G),v.side=ni,v.needsUpdate=!0,vs(v,I,G),v.side=je):vs(v,I,G)}this.compile=function(v,I,Q=null){Q===null&&(Q=v),k!==null&&k.renderStart(v,I,Q),E=J.get(Q),E.init(I),M.push(E),Q.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),v!==Q&&v.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),Rt=this.localClippingEnabled,dt=K.init(this.clippingPlanes,Rt),dt===!0&&K.setGlobalState(this.clippingPlanes,I),k!==null&&ft.render(E.state.shadowsArray,Q,I);let G=new Set;return v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let vt=V.material;if(vt)if(Array.isArray(vt))for(let Nt=0;Nt<vt.length;Nt++){let yt=vt[Nt];dc(yt,Q,I,V),G.add(yt)}else dc(vt,Q,I,V),G.add(vt)}),E=M.pop(),k!==null&&k.renderEnd(),G},this.compileAsync=function(v,I,Q=null){let G=this.compile(v,I,Q);return new Promise(V=>{function vt(){if(G.forEach(function(Nt){let Tt=bt.get(Nt).currentProgram;(Tt===void 0||Tt.isReady())&&G.delete(Nt)}),G.size===0){V(v);return}setTimeout(vt,10)}W.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Co=null;function Du(v){Co&&Co(v)}function fc(){li.stop()}function pc(){li.start()}let li=new vu;li.setAnimationLoop(Du),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(v){Co=v,st.setAnimationLoop(v),v===null?li.stop():li.start()},st.addEventListener("sessionstart",fc),st.addEventListener("sessionend",pc),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(v,I);let Q=st.enabled===!0&&st.isPresenting===!0,G=U!==null&&(nt===null||Q)&&U.begin(R,nt);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(I),I=st.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,I,nt),E=J.get(v,M.length),E.init(I),E.state.textureUnits=Et.getTextureUnits(),M.push(E),xt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?gt.setFromArrayCamera(I):j.setFromProjectionMatrix(xt,en,I.reversedDepth),Rt=this.localClippingEnabled,dt=K.init(this.clippingPlanes,Rt),A=ht.get(v,m.length),A.init(),m.push(A),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Nt=R.xr.getDepthSensingMesh();Nt!==null&&Io(Nt,I,-1/0,R.sortObjects)}Io(v,I,0,R.sortObjects),A.finish(),k!==null&&k.updateLights(E.state.lightsArray),R.sortObjects===!0&&A.sort(Pt,oe),ee=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ee&&Ct.addToRenderList(A,v),this.info.autoReset===!0&&this.info.reset(),dt===!0&&K.beginShadows();let V=E.state.shadowsArray;if(ft.render(V,v,I),dt===!0&&K.endShadows(),(G&&U.hasRenderPass())===!1){let Nt=A.opaque,yt=A.transmissive;if(E.setupLights(),I.isArrayCamera){let Tt=I.cameras;if(yt.length>0)for(let zt=0,qt=Tt.length;zt<qt;zt++){let ie=Tt[zt];gc(Nt,yt,v,ie)}ee&&Ct.render(v);for(let zt=0,qt=Tt.length;zt<qt;zt++){let ie=Tt[zt];mc(A,v,ie,ie.viewport)}}else yt.length>0&&gc(Nt,yt,v,I),ee&&Ct.render(v),mc(A,v,I)}nt!==null&&z===0&&(Et.updateMultisampleRenderTarget(nt),Et.updateRenderTargetMipmap(nt)),G&&U.end(R),v.isScene===!0&&v.onAfterRender(R,v,I),lt.resetDefaultState(),X=-1,tt=null,M.pop(),M.length>0?(E=M[M.length-1],Et.setTextureUnits(E.state.textureUnits),dt===!0&&K.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,k!==null&&k.renderEnd()};function Io(v,I,Q,G){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)Q=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){let Nt=I.isArrayCamera?gt:j;if(!v.frustumCulled||v.intersectsFrustum(Nt)){G&&Ut.setFromMatrixPosition(v.matrixWorld).applyMatrix4(xt);let yt=it.update(v),Tt=v.material;Tt.visible&&A.push(v,yt,Tt,Q,Ut.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let Nt=I.isArrayCamera?gt:j;if(!v.frustumCulled||v.intersectsFrustum(Nt)){let yt=it.update(v),Tt=v.material;if(G&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ut.copy(v.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ut.copy(yt.boundingSphere.center)),Ut.applyMatrix4(v.matrixWorld).applyMatrix4(xt)),Array.isArray(Tt)){let zt=yt.groups;for(let qt=0,ie=zt.length;qt<ie;qt++){let Ot=zt[qt],ne=Tt[Ot.materialIndex];ne&&ne.visible&&A.push(v,yt,ne,Q,Ut.z,Ot,I)}}else Tt.visible&&A.push(v,yt,Tt,Q,Ut.z,null,I)}}}let vt=v.children;for(let Nt=0,yt=vt.length;Nt<yt;Nt++)Io(vt[Nt],I,Q,G)}function mc(v,I,Q,G){let{opaque:V,transmissive:vt,transparent:Nt}=v;E.setupLightsView(Q),dt===!0&&K.setGlobalState(R.clippingPlanes,Q),G&&q.viewport(pt.copy(G)),V.length>0&&yr(V,I,Q),vt.length>0&&yr(vt,I,Q),Nt.length>0&&yr(Nt,I,Q),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function gc(v,I,Q,G){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let Ot=W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new Ye(1,1,{generateMipmaps:!0,type:Ot?mn:He,minFilter:wi,samples:Math.max(4,ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let vt=E.state.transmissionRenderTarget[G.id],Nt=G.viewport||pt;vt.setSize(Nt.z*R.transmissionResolutionScale,Nt.w*R.transmissionResolutionScale);let yt=R.getRenderTarget(),Tt=R.getActiveCubeFace(),zt=R.getActiveMipmapLevel();R.setRenderTarget(vt),R.getClearColor(Y),mt=R.getClearAlpha(),mt<1&&R.setClearColor(16777215,.5),R.clear(),ee&&Ct.render(Q);let qt=R.toneMapping;R.toneMapping=An;let ie=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),dt===!0&&K.setGlobalState(R.clippingPlanes,G),yr(v,Q,G),Et.updateMultisampleRenderTarget(vt),Et.updateRenderTargetMipmap(vt),W.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ne=0,Me=I.length;ne<Me;ne++){let fe=I[ne],{object:ue,geometry:Ce,material:Ft,group:Be}=fe;if(Ft.side===je&&ue.layers.test(G.layers)){let le=Ft.side;Ft.side=ke,Ft.needsUpdate=!0,_c(ue,Q,G,Ce,Ft,Be),Ft.side=le,Ft.needsUpdate=!0,Ot=!0}}Ot===!0&&(Et.updateMultisampleRenderTarget(vt),Et.updateRenderTargetMipmap(vt))}R.setRenderTarget(yt,Tt,zt),R.setClearColor(Y,mt),ie!==void 0&&(G.viewport=ie),R.toneMapping=qt}function yr(v,I,Q){let G=I.isScene===!0?I.overrideMaterial:null;for(let V=0,vt=v.length;V<vt;V++){let Nt=v[V],{object:yt,geometry:Tt,group:zt}=Nt,qt=Nt.material;qt.allowOverride===!0&&G!==null&&(qt=G),yt.layers.test(Q.layers)&&_c(yt,I,Q,Tt,qt,zt)}}function _c(v,I,Q,G,V,vt){k!==null&&V.isNodeMaterial&&k.setObject(v,V),v.onBeforeRender(R,I,Q,G,V,vt),v.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(R,I,Q,G,v,vt),V.transparent===!0&&V.side===je&&V.forceSinglePass===!1?(V.side=ke,V.needsUpdate=!0,R.renderBufferDirect(Q,I,G,V,v,vt),V.side=ni,V.needsUpdate=!0,R.renderBufferDirect(Q,I,G,V,v,vt),V.side=je):R.renderBufferDirect(Q,I,G,V,v,vt),v.onAfterRender(R,I,Q,G,V,vt)}function xc(v){let I=0;for(let Q of v)Q.texture!==null&&I++;return I}function vs(v,I,Q){I.isScene!==!0&&(I=Jt);let G=bt.get(v),V=E.state.lights,vt=E.state.shadowsArray,Nt=V.state.version,yt=Z.getParameters(v,V.state,vt,I,Q,E.state.lightProbeGridArray),Tt=Z.getProgramCacheKey(yt),zt=G.programs;G.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,G.fog=I.fog;let qt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;G.envMap=b.get(v.envMap||G.environment,qt),G.envMapRotation=G.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,zt===void 0&&(v.addEventListener("dispose",Kt),zt=new Map,G.programs=zt,G.programVariants=new Map);let ie=zt.get(Tt);if(ie!==void 0){if(G.currentProgram===ie&&G.lightsStateVersion===Nt)return yc(v,yt),ie}else yt.uniforms=Z.getUniforms(v),k!==null&&v.isNodeMaterial&&k.build(v,Q,yt),v.onBeforeCompile(yt,R),ie=Z.acquireProgram(yt,Tt),zt.set(Tt,ie),G.uniforms=yt.uniforms;let Ot=G.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ot.clippingPlanes=K.uniform),yc(v,yt),G.needsLights=Gu(v),G.lightsStateVersion=Nt,G.needsLights&&(Ot.ambientLightColor.value=V.state.ambient,Ot.sunLights.value=V.state.sun,Ot.sunLightShadows.value=V.state.sunShadow,Ot.directionalLights.value=V.state.directional,Ot.directionalLightShadows.value=V.state.directionalShadow,Ot.spotLights.value=V.state.spot,Ot.spotLightShadows.value=V.state.spotShadow,Ot.rectAreaLights.value=V.state.rectArea,Ot.ltc_1.value=V.state.rectAreaLTC1,Ot.ltc_2.value=V.state.rectAreaLTC2,Ot.pointLights.value=V.state.point,Ot.pointLightShadows.value=V.state.pointShadow,Ot.hemisphereLights.value=V.state.hemi,Ot.sunShadowMatrix.value=V.state.sunShadowMatrix,Ot.sunShadowCascade.value=V.state.sunShadowCascade,Ot.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ot.spotLightMatrix.value=V.state.spotLightMatrix,Ot.spotLightMap.value=V.state.spotLightMap,Ot.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=xc(E.state.lightProbeGridArray),G.currentProgram=ie,G.uniformsList=null,ie}function Bu(v,I,Q,G,V){let vt=bt.get(v),Nt=vt.currentProgram.id+","+G+","+V,yt=vt.programVariants.get(Nt);return yt===void 0?(yt=vs(v,I,Q),vt.programVariants.set(Nt,yt)):(vt.currentProgram=yt,vt.uniformsList=null,vt.outputColorSpace=G,vt.toneMapping=V),yt}function vc(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=ms.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function yc(v,I){let Q=bt.get(v);Q.outputColorSpace=I.outputColorSpace,Q.batching=I.batching,Q.batchingColor=I.batchingColor,Q.instancing=I.instancing,Q.instancingColor=I.instancingColor,Q.instancingMorph=I.instancingMorph,Q.skinning=I.skinning,Q.morphTargets=I.morphTargets,Q.morphNormals=I.morphNormals,Q.morphColors=I.morphColors,Q.morphTargetsCount=I.morphTargetsCount,Q.numClippingPlanes=I.numClippingPlanes,Q.numIntersection=I.numClipIntersection,Q.vertexAlphas=I.vertexAlphas,Q.vertexTangents=I.vertexTangents,Q.toneMapping=I.toneMapping}function zu(v,I,Q,G,V){I.isScene!==!0&&(I=Jt),Et.resetTextureUnits();let vt=I.fog,Nt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?I.environment:null,yt=nt===null?R.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:se.workingColorSpace,Tt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,zt=b.get(G.envMap||Nt,Tt),qt=G.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ie=!!Q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ot=!!Q.morphAttributes.position,ne=!!Q.morphAttributes.normal,Me=!!Q.morphAttributes.color,fe=An;G.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(fe=R.toneMapping);let ue=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ce=ue!==void 0?ue.length:0,Ft=bt.get(G),Be=E.state.lights;if(dt===!0&&(Rt===!0||v!==tt)){let pe=v===tt&&G.id===X;K.setState(G,v,pe)}let le=!1,ci=!1;G.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==Be.state.version||V.isBatchedMesh&&Ft.batching===!1||!V.isBatchedMesh&&Ft.batching===!0||V.isBatchedMesh&&Ft.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ft.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ft.instancing===!1||!V.isInstancedMesh&&Ft.instancing===!0||V.isSkinnedMesh&&Ft.skinning===!1||!V.isSkinnedMesh&&Ft.skinning===!0||V.isInstancedMesh&&Ft.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ft.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ft.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ft.instancingMorph===!1&&V.morphTexture!==null||Ft.envMap!==zt||G.fog===!0&&Ft.fog!==vt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==K.numPlanes||Ft.numIntersection!==K.numIntersection)||Ft.vertexAlphas!==qt||Ft.vertexTangents!==ie||Ft.morphTargets!==Ot||Ft.morphNormals!==ne||Ft.morphColors!==Me||Ft.morphTargetsCount!==Ce||Ft.numLightProbeGrids!==xc(E.state.lightProbeGridArray)?le=!0:(Ft.outputColorSpace!==yt||Ft.toneMapping!==fe)&&(ci=!0):(le=!0,Ft.__version=G.version);let Ie=Ft.currentProgram;(le===!0||ci===!0)&&(Ie=ci===!0?Bu(G,I,V,yt,fe):vs(G,I,V),k&&G.isNodeMaterial&&k.onUpdateProgram(G,Ie,Ft));let Mr=!1,Vn=!1,hi=!1,ae=Ie.getUniforms(),Pe=Ft.uniforms;if(q.useProgram(Ie.program)&&(Mr=!0,Vn=!0,hi=!0),G.id!==X&&(X=G.id,Vn=!0),Mr||tt!==v){q.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ae.setValue(C,"projectionMatrix",v.projectionMatrix),ae.setValue(C,"viewMatrix",v.matrixWorldInverse);let we=ae.map.cameraPosition;we!==void 0&&we.setValue(C,Gt.setFromMatrixPosition(v.matrixWorld)),ot.logarithmicDepthBuffer&&ae.setValue(C,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ae.setValue(C,"isOrthographic",v.isOrthographicCamera===!0),tt!==v&&(tt=v,Vn=!0,hi=!0)}if(Ft.needsLights&&(Be.state.sunShadowMap.length>0&&ae.setValue(C,"sunShadowMap",Be.state.sunShadowMap,Et),Be.state.directionalShadowMap.length>0&&ae.setValue(C,"directionalShadowMap",Be.state.directionalShadowMap,Et),Be.state.spotShadowMap.length>0&&ae.setValue(C,"spotShadowMap",Be.state.spotShadowMap,Et),Be.state.pointShadowMap.length>0&&ae.setValue(C,"pointShadowMap",Be.state.pointShadowMap,Et)),V.isSkinnedMesh){ae.setOptional(C,V,"bindMatrix"),ae.setOptional(C,V,"bindMatrixInverse");let pe=V.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),ae.setValue(C,"boneTexture",pe.boneTexture,Et))}V.isBatchedMesh&&(ae.setOptional(C,V,"batchingTexture"),ae.setValue(C,"batchingTexture",V._matricesTexture,Et),ae.setOptional(C,V,"batchingIdTexture"),ae.setValue(C,"batchingIdTexture",V._indirectTexture,Et),ae.setOptional(C,V,"batchingColorTexture"),V._colorsTexture!==null&&ae.setValue(C,"batchingColorTexture",V._colorsTexture,Et));let an=Q.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&P.update(V,Q,Ie),(Vn||Ft.receiveShadow!==V.receiveShadow)&&(Ft.receiveShadow=V.receiveShadow,ae.setValue(C,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&I.environment!==null&&(Pe.envMapIntensity.value=I.environmentIntensity),Pe.dfgLUT!==void 0&&(Pe.dfgLUT.value=a_()),Vn){if(ae.setValue(C,"toneMappingExposure",R.toneMappingExposure),Ft.needsLights&&ku(Pe,hi),vt&&G.fog===!0&&ct.refreshFogUniforms(Pe,vt),ct.refreshMaterialUniforms(Pe,G,ut,It,E.state.transmissionRenderTarget[v.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let pe=S,we=0;for(let xn of E.state.lightProbeGridArray)xn.texture!==null&&(pe.textures[we]=xn.texture,pe.min[we]=xn.boundingBox.min,pe.max[we]=xn.boundingBox.max,pe.resolution[we]=xn.resolution,pe.intensity[we]=xn.intensity,we++);for(let xn in pe)pe[xn].length=we;Pe.probesSH.value=pe.textures,Pe.probesMin.value=pe.min,Pe.probesMax.value=pe.max,Pe.probesResolution.value=pe.resolution,Pe.probesIntensity.value=pe.intensity}ms.upload(C,vc(Ft),Pe,Et)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ms.upload(C,vc(Ft),Pe,Et),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ae.setValue(C,"center",V.center),ae.setValue(C,"modelViewMatrix",V.modelViewMatrix),ae.setValue(C,"normalMatrix",V.normalMatrix),ae.setValue(C,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let pe=G.uniformsGroups;for(let we=0,xn=pe.length;we<xn;we++){let Sc=pe[we];at.update(Sc,Ie),at.bind(Sc,Ie)}}return Ie}function ku(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function Gu(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(v,I,Q){let G=bt.get(v);G.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),bt.get(v.texture).__webglTexture=I,bt.get(v.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let Q=bt.get(v);Q.__webglFramebuffer=I,Q.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,Q=0){nt=v,$=I,z=Q;let G=null,V=!1,vt=!1;if(v){let yt=bt.get(v);if(yt.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(C.FRAMEBUFFER,yt.__webglFramebuffer),pt.copy(v.viewport),St.copy(v.scissor),Qt=v.scissorTest,q.viewport(pt),q.scissor(St),q.setScissorTest(Qt),X=-1;return}else if(yt.__webglFramebuffer===void 0)Et.setupRenderTarget(v);else if(yt.__hasExternalTextures)Et.rebindTextures(v,bt.get(v.texture).__webglTexture,bt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let qt=v.depthTexture;if(yt.__boundDepthTexture!==qt){if(qt!==null&&bt.has(qt)&&(v.width!==qt.image.width||v.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(v)}}let Tt=v.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(vt=!0);let zt=bt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(zt[I])?G=zt[I][Q]:G=zt[I],V=!0):v.samples>0&&Et.useMultisampledRTT(v)===!1?G=bt.get(v).__webglMultisampledFramebuffer:Array.isArray(zt)?G=zt[Q]:G=zt,pt.copy(v.viewport),St.copy(v.scissor),Qt=v.scissorTest}else pt.copy(Bt).multiplyScalar(ut).round(),St.copy(Xt).multiplyScalar(ut).round(),Qt=$t;if(Q!==0&&(G=N),q.bindFramebuffer(C.FRAMEBUFFER,G)&&q.drawBuffers(v,G),q.viewport(pt),q.scissor(St),q.setScissorTest(Qt),V){let yt=bt.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+I,yt.__webglTexture,Q)}else if(vt){let yt=I;for(let Tt=0;Tt<v.textures.length;Tt++){let zt=bt.get(v.textures[Tt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Tt,zt.__webglTexture,Q,yt)}}else if(v!==null&&Q!==0){let yt=bt.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,yt.__webglTexture,Q)}X=-1};function Mc(v){let I=bt.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=ot.textureFormatReadable(v.format),I.__typeReadable=ot.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,Q,G,V,vt,Nt,yt=0){if(!(v&&v.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=bt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Nt!==void 0&&(Tt=Tt[Nt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let zt=q.getBoundFramebuffer(C.READ_FRAMEBUFFER);q.bindFramebuffer(C.READ_FRAMEBUFFER,Tt);try{let qt=v.textures[yt],ie=qt.format,Ot=qt.type;v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+yt);let ne=Mc(qt);if(ne.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-G&&Q>=0&&Q<=v.height-V&&C.readPixels(I,Q,G,V,rt.convert(ie),rt.convert(Ot),vt)}finally{q.bindFramebuffer(C.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(v,I,Q,G,V,vt,Nt,yt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=bt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Nt!==void 0&&(Tt=Tt[Nt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(I>=0&&I<=v.width-G&&Q>=0&&Q<=v.height-V){let zt=q.getBoundFramebuffer(C.READ_FRAMEBUFFER);q.bindFramebuffer(C.READ_FRAMEBUFFER,Tt);let qt=v.textures[yt],ie=qt.format,Ot=qt.type;v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+yt);let ne=Mc(qt);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Me),C.bufferData(C.PIXEL_PACK_BUFFER,vt.byteLength,C.STREAM_READ),C.readPixels(I,Q,G,V,rt.convert(ie),rt.convert(Ot),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),q.bindFramebuffer(C.READ_FRAMEBUFFER,zt);let fe=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await kh(C,fe,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Me),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,vt),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Me),C.deleteSync(fe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,Q=0){let G=Math.pow(2,-Q),V=Math.floor(v.image.width*G),vt=Math.floor(v.image.height*G),Nt=I!==null?I.x:0,yt=I!==null?I.y:0;Et.setTexture2D(v,0),q.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,Q,0,0,Nt,yt,V,vt),q.unbindTexture()},this.copyTextureToTexture=function(v,I,Q=null,G=null,V=0,vt=0){let Nt,yt,Tt,zt,qt,ie,Ot,ne,Me,fe=v.isCompressedTexture?v.mipmaps[vt]:v.image;if(Q!==null)Nt=Q.max.x-Q.min.x,yt=Q.max.y-Q.min.y,Tt=Q.isBox3?Q.max.z-Q.min.z:1,zt=Q.min.x,qt=Q.min.y,ie=Q.isBox3?Q.min.z:0;else{let ae=Math.pow(2,-V);Nt=Math.floor(v.width*ae),yt=Math.floor(v.height*ae),v.isDataArrayTexture?Tt=fe.depth:v.isData3DTexture?Tt=Math.floor(fe.depth*ae):Tt=1,zt=0,qt=0,ie=0}G!==null?(Ot=G.x,ne=G.y,Me=G.z):(Ot=0,ne=0,Me=0);let ue=rt.convert(I.format),Ce=rt.convert(I.type),Ft;I.isData3DTexture?(Et.setTexture3D(I,0),Ft=C.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Et.setTexture2DArray(I,0),Ft=C.TEXTURE_2D_ARRAY):(Et.setTexture2D(I,0),Ft=C.TEXTURE_2D),q.activeTexture(C.TEXTURE0),q.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,I.flipY),q.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),q.pixelStorei(C.UNPACK_ALIGNMENT,I.unpackAlignment);let Be=q.getParameter(C.UNPACK_ROW_LENGTH),le=q.getParameter(C.UNPACK_IMAGE_HEIGHT),ci=q.getParameter(C.UNPACK_SKIP_PIXELS),Ie=q.getParameter(C.UNPACK_SKIP_ROWS),Mr=q.getParameter(C.UNPACK_SKIP_IMAGES);q.pixelStorei(C.UNPACK_ROW_LENGTH,fe.width),q.pixelStorei(C.UNPACK_IMAGE_HEIGHT,fe.height),q.pixelStorei(C.UNPACK_SKIP_PIXELS,zt),q.pixelStorei(C.UNPACK_SKIP_ROWS,qt),q.pixelStorei(C.UNPACK_SKIP_IMAGES,ie);let Vn=v.isDataArrayTexture||v.isData3DTexture,hi=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let ae=bt.get(v),Pe=bt.get(I),an=bt.get(ae.__renderTarget),pe=bt.get(Pe.__renderTarget);q.bindFramebuffer(C.READ_FRAMEBUFFER,an.__webglFramebuffer),q.bindFramebuffer(C.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let we=0;we<Tt;we++)Vn&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,bt.get(v).__webglTexture,V,ie+we),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,bt.get(I).__webglTexture,vt,Me+we)),C.blitFramebuffer(zt,qt,zt+Nt,qt+yt,Ot,ne,Ot+Nt,ne+yt,C.DEPTH_BUFFER_BIT,C.NEAREST);q.bindFramebuffer(C.READ_FRAMEBUFFER,null),q.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||bt.has(v)){let ae=bt.get(v),Pe=bt.get(I);q.bindFramebuffer(C.READ_FRAMEBUFFER,B),q.bindFramebuffer(C.DRAW_FRAMEBUFFER,H);for(let an=0;an<Tt;an++)Vn?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ae.__webglTexture,V,ie+an):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ae.__webglTexture,V),hi?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Pe.__webglTexture,vt,Me+an):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Pe.__webglTexture,vt),V!==0?C.blitFramebuffer(zt,qt,zt+Nt,qt+yt,Ot,ne,Ot+Nt,ne+yt,C.COLOR_BUFFER_BIT,C.NEAREST):hi?C.copyTexSubImage3D(Ft,vt,Ot,ne,Me+an,zt,qt,Nt,yt):C.copyTexSubImage2D(Ft,vt,Ot,ne,zt,qt,Nt,yt);q.bindFramebuffer(C.READ_FRAMEBUFFER,null),q.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else hi?v.isDataTexture||v.isData3DTexture?C.texSubImage3D(Ft,vt,Ot,ne,Me,Nt,yt,Tt,ue,Ce,fe.data):I.isCompressedArrayTexture?C.compressedTexSubImage3D(Ft,vt,Ot,ne,Me,fe.width,fe.height,Tt,ue,fe.data):C.texSubImage3D(Ft,vt,Ot,ne,Me,Nt,yt,Tt,ue,Ce,fe):v.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,vt,Ot,ne,Nt,yt,ue,Ce,fe.data):v.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,vt,Ot,ne,fe.width,fe.height,ue,fe.data):C.texSubImage2D(C.TEXTURE_2D,vt,Ot,ne,Nt,yt,ue,Ce,fe);q.pixelStorei(C.UNPACK_ROW_LENGTH,Be),q.pixelStorei(C.UNPACK_IMAGE_HEIGHT,le),q.pixelStorei(C.UNPACK_SKIP_PIXELS,ci),q.pixelStorei(C.UNPACK_SKIP_ROWS,Ie),q.pixelStorei(C.UNPACK_SKIP_IMAGES,Mr),vt===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&C.generateMipmap(Ft),q.unbindTexture()},this.initRenderTarget=function(v){bt.get(v).__webglFramebuffer===void 0&&Et.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Et.setTextureCube(v,0):v.isData3DTexture?Et.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Et.setTexture2DArray(v,0):Et.setTexture2D(v,0),q.unbindTexture()},this.resetState=function(){$=0,z=0,nt=null,q.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};function ri(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new $e;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Cu(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][u]);let p=Cu(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Cu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Ge:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Xe(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let y=h.getComponent(u,p);o.setComponent(u+d,p,y)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var l_=new Float64Array(1),by=new Int32Array(l_.buffer);var xr=new F;function sn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;xr.copy(t),xr[n]=0,xr.normalize();let c=.5*a/(a+o),h=1-xr.angleTo(i)/l;return Math.sign(xr[e])===1?h*c:o/(a+o)+c+c*(1-h)}var vr=class i extends wn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,h=new F(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,y=new F,g=.5/a;for(let _=0,w=0;_<d.length;_+=3,w+=2)switch(l.fromArray(d,_),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[_+0]=h.x*Math.sign(l.x)+c.x*r,d[_+1]=h.y*Math.sign(l.y)+c.y*r,d[_+2]=h.z*Math.sign(l.z)+c.z*r,u[_+0]=c.x,u[_+1]=c.y,u[_+2]=c.z,Math.floor(_/p)){case 0:y.set(1,0,0),f[w+0]=sn(y,c,"z","y",r,n),f[w+1]=1-sn(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),f[w+0]=1-sn(y,c,"z","y",r,n),f[w+1]=1-sn(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),f[w+0]=1-sn(y,c,"x","z",r,t),f[w+1]=sn(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),f[w+0]=1-sn(y,c,"x","z",r,t),f[w+1]=1-sn(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),f[w+0]=1-sn(y,c,"x","y",r,t),f[w+1]=1-sn(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),f[w+0]=sn(y,c,"x","y",r,t),f[w+1]=1-sn(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Iu="data:image/jpeg;base64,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gZ+ppcrAyKKnni8puOQelQUgCiiigAooooAs2VybK9t7xRuMEqShT32MDj9K3lh0dL8al9tzbiTzhEAfPzncEx0znjdnHeuYooA2tN1VbTU59RnQt50dypVezToyj8AWrq7nxhYSW7RLHM4d5XWJtojiWS28kRLjnaDz9K86op3A6zxRr9trjQfZovLETSNgqAVV9uEyDyFxxXJ0UUgMXUP9eP8Ad/qao1e1D/Xj/d/qao0AFFKQR1GKSgAopcHGe1JQAU1utPwcZ7UxutAF3S/+QhB/v/0rva4LS/8AkIQf7/8ASu9oAK0tG/5DGn/9fcH/AKMWs2tLRv8AkMaf/wBfcH/oxaAP7Wh0ooHSivnz0AooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD+Tj9tv/k7P4o/9h6X/ANFpXy1X1L+23/ydn8Uf+w9L/wCi0r5ar3ofCjgYVx+v/wDH6v8A1zH8zXYVx+v/APH6v/XMfzNUIxB1p9MUEkAU+gD/0fwp3ts2Z+XOce9NoorQByuyZCnG4YP0ptFFADlZkYMpwR0NN680UUAFOd2diznJPem0UAFOZ2YAMchRgU2igAp29tmzPy5zj3ptFABTldlBVTgMMH3ptFABTldkbchwR3ptFABQDg5FFFADmZnYuxyT1NNoooAczs+NxztGB9KbRRQA7exQR5+UHOPem0UUAODsqsoOA3X3ptFFADkdo23IcGm0UUAKCQQR2oZizFmOSeTSUUAFOZ2fG45wMD6U2igApxdigQn5QcgfWm0UAFODsFKA8N1Hrim0UAFOR2Q5Q4OCPzptFABSglSGHBHSkooAVmLMWY5J5NJRRQA5nZzljkgAfgKbRRQA4uxUIT8q9B9abRRQA4OwUoDweSPpTaKKAHK7ISVOMjH4Gm0UUAKrFWDLwRyKCSxLHqeTSUUAFOd2c7nOT0/Km0UAFOLsyhScheg9M02igApwdghQH5SckU2igApyuyZ2nGRg/Sm0UAFOVmRgynBHQ02igBSSTk96SiigBzOzncxyabRRQA5nZgFY5C8D2ptFFADt7bNmflznHvTaKKAHK7ICFONwwfpTaKKAHI7IwdDgjoaaeeTRRQAU53Z2LOck96bRQAU5nZgAxyFGB9KbRQAHpXR2/wDqI/8AdH8q5w9K6O3/ANRH/uj+VAEta9hqAiHkzn5f4T6e1ZFFAHbK6uNyEEHuKR3SMbnYKPeuMV3X7pI+lDMzfeJP1oA0r+/8/wDdRf6sdT61l0UUAdHptxHBdWty/KRSRuwHorAmu5m1KOGF743sEkl0syTNGh86cMMIrqQNuM/Mf515Mrun3SRTvOl/vmr5gO70fUrC0028s71WYzg7QijcTtIHzk8AHqCD+ddDc+KNHXynsYm8yNdm9o1zs86NwvJOcIrrn39K8j86X++aPOl/vmi6A9ft/EWlzJeTyt9mkBVYmWFGby/tJcIq8DiP5TVe28TaOjsTbeWNm1AUEgC+dLIYsZHBDrz7V5R50v8AfNHnS/3zRdAdxpmsW1gZ5Et1SVrZ44nUbsSMwKsQ2QMAEcVvHxLp00zuymBt83lTJEjGOJpEdEC8D7oZT6Zrynzpf75o86X++aLoD1VfEmjrbyKkDJG+4G0CLsbNwJdxk68oNhGP0qjrmu2F/HcR2qY85YwGEYT7kpfDDJzgEAGvOPOl/vmjzpf75ougLF4wJVR1FUqUkk5NJUsAooopAFFFFABRRRQAUUUUAFFFFAGLqH+vH+7/AFNUavah/rx/u/1NUaAHM7OcscnGPwFNoooAcXYqEJ4XoPrTaKKAHB2ClAeDyRUbdadTW60AXtLJGoQYOMtg/lXeVwWmf8hCD/f/AKV3tABWlo3/ACGNP/6+4P8A0YtZtaWjf8hjT/8Ar7g/9GLQB/a0OlFA6UV8+egFFFFABRRXj/xr+Onw8+APhBvGPxDvjbwOxitLaIb7m7mC7vLhj7nHJY4VR1NAHsFFfD2qftd+NPDngWD4teJ/hDrdj4InWKZr1L22lvYLaYjy7iazADKhBB5PGecV9R/DP4neCvi94PsvHPgHUE1HSr0Ha4+WSKRfvwzIeUkToyn8Mjmgdmd9RS4JpKBBRXmfxS+MPw6+C2iW3iP4l6umjadd3ItIZnjkkDzlGk2YjVj91ScnjivHP2lfjj43+Fvwch+NHwvsdI13RYoYLq7GotPHI1teNGttLbhCueZAWD84Ix3oHZn1fRXgP7L/AMW9a+OfwT0H4m+ILO3sb/VTciWC03eSggneJdu8k8hQTk9a9+oEwopcEckUlABRSgE9BmkoAKKXBHUUlABRRRQAUUuDjNePfE749/Cf4OX+laX8R9dj0e51vd9gjeKWTztriM4MasB8zAc4oA9goopSCOooASiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP5OP22/+Ts/ij/2Hpf/AEWlfLVfUv7bf/J2fxR/7D0v/otK+Wq96Hwo4GFcfr//AB+r/wBcx/M12Fcfr/8Ax+r/ANcx/M1QjFQlWDDgjpTySTk9TUY60+gD/9L8Kt/7sx4HJznvTKKK0Aej7AwwDuGOe30plFFAD438tw+AcdjyKaeTmkooAKfI/mOXwBnsOBTKKACnu+8KMAbRjjv9aZRQAU/f+78vA65z3plFABT1farLgHcMc9vpTKKACnxv5bh8A47HpTKKAClBwQfSkooAe773L4Az2HSmUUUAPd94UYA2jHHemUUUAPL5jEeBwc570yiigB6vtVlwDuxyeo+lMoooAfG/ltuwD14PvTKKKAFBwQfQ0rtvYvgDJzgdKbRQAU93344AwMcUyigAp5fKCPA4JOe/NMooAKkV9qMmAd2Oe4x6VHRQAU9H2HOAeCOfemUUAFOVtrBsZwc4NNooAczbmLYxk5wKbRRQA938wg4AwAOBjpTKKKAHl8oqYA2557nPrTKKKAHh8IyYHzEHPfimUUUASRv5ZJwDkEc1HRRQA5G2MGwDg5welIx3MW6ZOaSigAp8j+Y27AHAHHtTKKACns+5FXAG3PPc59aZRQAU8PiMx4HJznvTKKACno+zdwDkY5plFABT0fY4fAOOx6UyigBSckn1pKKKAHyP5jbsAew6UyiigB7PuVVwBtGMjv8AWmUUUAP3/uzHgcnOe9MoooAej7AwwDuGOe30plFFAD0fY4bAOOx6Uw8nNFFAAKfI/mOXwBnsOlMooAKez7wowBtGOO/1plFAAeldHb/6iP8A3R/KucPSujt/9RH/ALo/lQBLRRT/AC5NxXY24DJGDkDrkj0oAZRRRQAUUUUAFFPEUpjMwRjGrBS+DtDHkAnpk4OBTKACip/stz54tfJk89iFEWxt5LfdAXGcnIxxzUckckMjRSqyOhKsrAhlYcEEHkEelADKKKe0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FABTlALAMcAnk+lNooAcwUMQpyAeD602iigB7qqkBG3DAOff0plFFADyqBFYNljnI9KZRRQA8KhQsWwwIwPWmUUUAPjVGJDttwCR9fSmUUUAOQKWAY4BPJ9KRgAxAORng0lFABT5FVWwjbhgc0yigAp7KgVSrZJ6j0plFABTwqeWWLfMDwPamUUAFPRUbdubbgZHufSmUUAFOQKzgOdoPU+lNooAUgAkDkZpKKKAHyBVbCHcPWmUUUAPZUCqVbJI5HpTKKKAH7V8vdu+bONvt60yiigB6KjBtzbSBke59KZRRQA9ArOA52g9T6U09eKSigAFPkVVchG3DselMooAKeyoApVskjJHofSmUUAB6V0dv/qI/wDdH8q5w9K6O3/1Ef8Auj+VAEtFFS+Wv99f1osBFRUvlr/fX9aPLX++v607MCKipfLX++v60eWv99f1oswIqKl8tf76/rR5a/31/WizAioqXy1/vr+tHlr/AH1/WizAioqXy1/vr+tHlr/fX9aLMCKipfLX++v60eWv99f1oswIqKl8tf76/rR5a/31/WizAioqXy1/vr+tHlr/AH1/WizAioqXy1/vr+tHlr/fX9aLMCKipfLX++v60eWv99f1oswIqKl8tf76/rR5a/31/WizAioqXy1/vr+tHlr/AH1/WizAiop7KF6MD9KZSAxdQ/14/wB3+pqjV7UP9eP93+pqjQA91VSAjbhgH8e4plFFADyqBFYNljnI9KZRRQA8BdhYt8wIwPWom606mt1oAvaUFN/Dk4w3Hua7yuC0z/kIQf7/APSu9oAK0tG/5DGn/wDX3B/6MWs2tLRv+Qxp/wD19wf+jFoA/taHSigdKK+fPQCiiigAooooAKKa7LGhkkIVFBJZjgADqST0FZUniDQIby306XU7NLu7ANvA1xEJZg3KmNC25wcHBUHNAGvRRRQAUUUUAFFFFABRWdcavpNnewabd31tBd3WfIt5JkSWXHXy42IZvwBog1jSLq/n0q2vraa9tgGnto5kaaIHoXjBLKPqBQBo0UUUAFFFY+qeIdA0MxLrep2enmbPlC7uIoC+Ou3zGGcd8UAbFFVbK+stStY77TriK6tphujmgdZI3GcZV1JBGR2NWqACiiigAoqpfX9jpls97qVzDaW8eN808ixRrngZdyAPzpbG+sdTtY77TbiK7tphmOaB1kjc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2n0+zk1KeSGfUfOMUitEIIBE7RqZd5DEMynO3oKg03wdod0NFsLm5uF1DXLaaSLYEMMUkbyooYnllby+3TrXNWfi7ULWwjsJILa68jzPs8txH5kkHmkl9hJxgk5wQcHmoLbxRqdpdaTeReX5mjRtFbZXI2szud/PJy7UaAdXD4dsrzT7O51W5kSG20F9QxCibvkuzF5YPGc5zubn8KhPhPQw/wDaxuLkaQNLTUyuFNzl5/swiz9374yWxjFc0PFGpiz+w/u/L+wNp33efIabzzzn727v6VqaD4qa3urZNRlaK3trF7FPLiSVWjaQy4mjfiRdxPHHbHSjQCj4m0bTdMttJvdLlmlh1S0e5AmADoVmeLb8vBxs6967TWtC0LUZYraF5odRj8PW98oRVFufItRIyt/FucAnd61yXjDxBDr0thFbFmi061+zLIyLFvzI8pIjThFG7aoHYVSHijU/to1D935osP7N+7x5Hk+R0z97Z39aAOj/AOES0j/kDC4nOsnTv7QztX7N/qPtPlf3s+X/ABZxu7VXHhC1OrjThO+w6L/am7Azv+zmbZ/u54+lZ/8Awmeqf2f9j8q38/7N9j+2+X/pP2fG3y9+em35c4zt4zU0PjnVoLVYFhtWlWzbT/tLRZmNsylNhbPYHg4zRoBrv4U8OJqum6LJfTRzXVrDdzSSbEiUS23nLChP8bNhQzHAzXLeJtIi0e9jhgiuYVkiEmy6C7gSSDtdPldeOGH07U1vEl9JqkOqzxwTSQ28dt5ckYaNoooxEAyn/ZHX15FS3vii8vpFMtvbCKK0ezghEeY4Y5CWJjByQ+4khs8E0aAc1RRRSAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAph4NPprDvQA36V11pOLiBXz8wGG+tcjVm1upLWTevIPVfWgDr6Kr291DcLmM891PUVYoAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiio5Zo4V3SsFFACyOsSNI/CqMmuOlkaaRpW6sc1oXWqTTLJDEdkUgCsO7AHIz+IrLoAKkpgHNPoA/9D8O6KKK0AKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigApDyKWigCOinEd6bQAoJByDg+1WlvrtBhZD+PP86qUUAXDqd8P+Wn6Cj+1L3/np+gqnSYFAF3+1L3/np+go/tS9/wCen6CqO2jbQBe/tS9/56foKP7Uvf8Anp+gqjtNG00AXv7Uvf8Anp+go/tS9/56foKo7TRtNAF7+1L3/np+go/tS9/56foKo7TRtNAF7+1L3/np+go/tS9/56foKo7TRtNAF7+1L3/np+go/tS9/wCen6CqO00bTQBe/tS9/wCen6Cj+1L3/np+gqjtNG00AXv7Uvf+en6Cj+1L3/np+gqjtNG00AXv7Uvf+en6Cj+1L3/np+gqjtNG00AXv7Uvf+en6Cj+1L3/AJ6foKo7TRtNAF7+1L3/AJ6foKP7Uvf+en6CqO00bTQBe/tS9/56foKP7Uvf+en6CqO00bTQBe/tS9/56foKP7Uvf+en6CqO00bTQBe/tS9/56foKP7Uvf8Anp+gqjtNG00AXv7Uvf8Anp+go/tS9/56foKo7TRtNAF7+1L3/np+go/tS9/56foKo7TRtNAF7+1L3/np+go/tS9/56foKo7TRtNAF7+1L3/np+go/tS9/wCen6CqO00bTQBe/tS9/wCen6Cj+1L3/np+gqjtNG00AXv7Uvf+en6Cj+1L3/np+gqjtNG00AXv7Uvf+en6Cj+1L3/np+gqjtNG00AXv7Uvf+en6Cj+1L3/AJ6foKo7TRtNAF7+1L3/AJ6foKP7Uvf+en6CqO00bTQBe/tS9/56foKP7Uvf+en6CqO00bTQBe/tS9/56foKP7Uvf+en6CqO00bTQBe/tS9/56foKP7Uvf8Anp+gqjtNG00AXv7Uvf8Anp+go/tS9/56foKo7TRtNAF7+1L3/np+go/tS9/56foKo7TRtNAF7+1L3/np+go/tS9/56foKo7TRtoAvf2pe/8APT9BR/ad8f8Alp+gqltFLQBcOoXjDmQ/hgVVZ3c5dix9Sc02igAoopwHegBQMCloooA//9H8OMmjJpKK0AXJoyaSigBcmjJpKKAFyaMmkooAXJoyaSigBcmjJpKKAFyaMmkooAXJoyaSigBcmjJpKKAFyaMmkooAXJoyaSigBcmjJpKKAFyaMmkooAXJoyaSigBcmjJpKKAFyaMmkooAXJoyaSigBcmjJpKKAFyaMmkooAXJoyaSigBcmjJpKKAFyaMmkooAXJoyaSigBcmjJpKKAFyaMmkooAXJoyaSigBcmjJpKKAFyaMmkooAXJoyaSigBcmjJpKKAFyaMmkooAXJoyaSigBcmjJpKKAFyaMmkooAXJoyaSigBcmjJpKKAFyaMmkooAXJoyaSigBcmjJpKKAFyaMmkooAXJoyaSigBcmjJpKKAFyaMmkooAXJoyaSigBcmjJpKKAFyaMmkooAXJoyaSigBcmjJpKKAFyaMmkooAXJoyaSigBcmjJpKKAFyaMmkooAXJoyaSigBcmjJpKKAFyaMmkooAXJoyaSigBcmjJpKKAFyaMmkooAXJpjE5p1NbrQAmTRk0lFAC5NGTSUUALk0ZNJRQAuTRk0lFAC5NGTSUUALk0ZNJRQAuTRk0lFAC5NGTSUUALk0ZNJRQAuTRk0lFAC5NGTSUUALk0ZNJRQAuTRk0lFAC5NGTSUUALk0ZNJRQAuTRk0lFAC5NGTSUUALk0ZNJRQAuTRk0lFAC5NGTSUUALk0ZNJRQAuTRk0lFAC5NGTSUUALk0ZNJRQAuTRk0lFAC5NGTSUUALk0ZNJRQAuTRk0lFAC5NGTSUUALk0ZNJRQAuTRk0lFAC5NGTSUUALk0ZNJRQA4E5p+TUY60+gBcmjJpKKAP//Z";var{lerp:In,clamp:cc,smoothstep:Ao,damp:Pi}=vo,_n=matchMedia("(prefers-reduced-motion: reduce)").matches,Re={night:855566,bone:15592424,lime:13496414,graphite:2500650,coral:16743014},Lu=1.957;function h_(i,t){let e=new Jn,n=(s,r)=>{for(let a=0;a<6;a++){let o=Math.PI/6+a*Math.PI/3;s[a?"lineTo":"moveTo"](Math.cos(o)*r,Math.sin(o)*r)}s.closePath()};if(n(e,i),t){let s=new xi;n(s,t),e.holes.push(s)}return e}function ye(i,t,e=.03,n){let s=new yi(h_(i-e,n&&n+e),{depth:Math.max(t-e*2,.001),bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelSegments:3});return s.translate(0,0,-(t-e*2)/2),s}var ai=(i,t,e,n)=>i.translate(t,e,n),Nu=(i,t,e,n,s,r)=>ai(new wn(i,t,e).toNonIndexed(),n,s,r);function hc(i){return()=>(i=i*16807%2147483647)/2147483647}function u_(i){let e=()=>Object.assign(document.createElement("canvas"),{width:512,height:512}),n=e(),s=e(),r=n.getContext("2d"),a=s.getContext("2d"),o=hc(i);r.fillStyle="#17191a",r.fillRect(0,0,512,512),a.fillStyle="#000",a.fillRect(0,0,512,512);for(let c=0;c<90;c++){let h=o()*512,d=o()*512,u=Math.floor(o()*6),f=o()<.2,p=[[h,d]];for(let y=0;y<4;y++){let g=18+o()*70;h+=Math.cos(u*Math.PI/3)*g,d+=Math.sin(u*Math.PI/3)*g,p.push([h,d]),u+=o()<.5?1:-1}for(let[y,g]of[[r,f?"#cdf05e":"#4b5052"],[a,f?"#cdf05e":"#000"]]){y.strokeStyle=y.fillStyle=g,y.lineWidth=f?3:2,y.beginPath(),p.forEach((_,w)=>y[w?"lineTo":"moveTo"](..._)),y.stroke();for(let _ of[p[0],p[4]])y.beginPath(),y.arc(_[0],_[1],5,0,7),y.fill()}}let l=c=>{let h=new ks(c);return h.colorSpace=Fe,h.wrapS=h.wrapT=Yi,h.repeat.set(.5,.5),h.offset.set(.5,.5),h.anisotropy=4,h};return{map:l(n),emissiveMap:l(s)}}function Fu(i,t){let e=new bo({canvas:i,antialias:!0,powerPreference:"high-performance"});e.toneMapping=rr,e.toneMappingExposure=1.05,e.shadowMap.enabled=!0,e.shadowMap.type=Si;let n=new es,s=new Ue(32,1,.5,90);n.background=new Wt(Re.night),n.fog=new Os(Re.night,18,44);{let W=new es;W.background=new Wt(658187);let ot=(kt,bt,Et,b,x,D,it=16777215)=>{let Z=new ge(new Kn(kt,bt),new fn({color:new Wt(it).multiplyScalar(D),side:je}));Z.position.set(Et,b,x),Z.lookAt(0,0,0),W.add(Z)};ot(9,3,-3,8,5,7),ot(1.2,10,9,1,3,9),ot(1,9,-10,0,1,4),ot(8,1,2,-7,5,1.2,Re.lime),ot(6,6,0,3,-10,1.6);let q=new gs(e);n.environment=q.fromScene(W,.03).texture,q.dispose()}let r=new hs(16774890,2.4);r.position.set(-6,10,9),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:34}),r.shadow.bias=-6e-4,r.shadow.normalBias=.03,n.add(r);let a=new hs(15987950,.7);a.position.set(9,4,-8),n.add(a);let o=new ir(Re.lime,60,16,1.8);o.position.set(0,-1,-3.2),n.add(o);let l=W=>new ls(W),c={bone:new Mi({color:Re.bone,roughness:.34,clearcoat:.6,clearcoatRoughness:.2}),lime:new Mi({color:Re.lime,roughness:.3,clearcoat:.7,clearcoatRoughness:.15,emissive:Re.lime,emissiveIntensity:.12}),dark:l({color:3816767,metalness:.55,roughness:.42}),steel:l({color:11843511,metalness:.72,roughness:.3}),cut:l({color:1711132,roughness:.6,metalness:.2}),glow:new fn({color:Re.lime,toneMapped:!1}),chip:l({color:987153,metalness:.3,roughness:.5})},h={cap:ye(1,.3,.05),seam:ye(.93,.03,0),board:ye(.95,.05,.008),fins:ri([0,1,2,3,4].map(W=>ai(ye(.8,.035,.008),0,0,(W-2)*.09))),base:ri([ye(1,.2,.04),ai(ye(.62,.1,.02,.4),0,0,-.14)]),bolts:ri([0,1,2,3,4,5].map(W=>{let ot=W*Math.PI/3+Math.PI/6,q=new _i(.055,.055,.1,12);return q.rotateX(Math.PI/2),ai(q,Math.cos(ot)*.76,Math.sin(ot)*.76,.1)})),cut:ri([ye(.84,.02,0,.815),ye(.3,.02,0,.275),...[-2,-1,0,1,2].map(W=>{let ot=new yi(new Jn([[-.022,0],[.022,0],[.022,.13],[-.022,.13]].map(q=>new _t(...q))),{depth:.02,bevelEnabled:!1});return ai(ot,W*.075,-.62,-.01)})]),lamp:ai(ye(.055,.03,.008),0,.58,0),rods:ri([0,1,2].map(W=>{let ot=W*Math.PI*2/3,q=new _i(.035,.035,1,10);return q.rotateX(Math.PI/2),ai(q,Math.cos(ot)*.52,Math.sin(ot)*.52,0)}))},d=new Ve;n.add(d);let u=Array.from({length:7},(W,ot)=>{let q=new Ve,kt=hc(99+ot*71),bt=ot===0,Et=[Nu(.42,.42,.1,0,0,.07)];for(let Z=0;Z<16;Z++){let ct=kt()*6.28,ht=.4+kt()*.32;Et.push(Nu(.06+kt()*.13,.05+kt()*.1,.04+kt()*.07,Math.cos(ct)*ht,Math.sin(ct)*ht,.05))}let b=l({...u_(7+ot*31),emissive:16777215,emissiveIntensity:1.5,roughness:.5,metalness:.25}),x=(Z,ct)=>{let ht=new ge(Z,ct);return ht.castShadow=ht.receiveShadow=!0,q.add(ht),ht},D={cap:x(h.cap,bt?c.lime:c.bone),seam:x(h.seam,c.glow),board:x(h.board,b),chips:x(ri(Et),c.chip),fins:x(h.fins,c.steel),base:x(h.base,c.dark),bolts:x(h.bolts,c.steel),rods:x(h.rods,c.steel)};D.seam.castShadow=!1,D.cut=x(h.cut,c.cut),D.lamp=x(h.lamp,bt?c.cut:c.glow),D.cut.castShadow=D.lamp.castShadow=!1,d.add(q);let it=(ot-1)*Math.PI/3;return{g:q,p:D,a:it,home:bt?[0,0]:[Math.cos(it)*Lu,Math.sin(it)*Lu],open:0,now:null}});function f(W,ot){let q={cap:.32+ot*1.15,seam:.15+ot*.8,board:.08+ot*.42,fins:-.17-ot*.12,base:-.5-ot*.75};W.p.cap.position.z=q.cap,W.p.cut.position.z=W.p.lamp.position.z=q.cap+.146,W.p.seam.position.z=q.seam,W.p.board.position.z=W.p.chips.position.z=q.board,W.p.fins.position.z=q.fins,W.p.base.position.z=W.p.bolts.position.z=q.base,W.p.rods.scale.z=Math.max(q.cap-q.base-.1,.1),W.p.rods.position.z=(q.cap+q.base)/2}let p=new _i(1,1,1,8);p.rotateX(Math.PI/2);let y=new Zn(p,c.steel,18);y.frustumCulled=!1,d.add(y);let g=new Zn(ye(.1,.1,.015),c.glow,36);g.frustumCulled=!1,d.add(g);let _=34,w=26,T=new Zn(ye(.97,1.2,.05),l({color:1513754,metalness:.7,roughness:.42}),_*w);T.receiveShadow=!0,T.frustumCulled=!1,n.add(T);let S=new qe().setFromEuler(new dn(-Math.PI/2,0,0)),A=[];for(let W=0;W<w;W++)for(let ot=0;ot<_;ot++)A.push([(ot-_/2+W%2/2)*1.76,(W-w*.68)*1.525,hc(ot*91+W*57+3)()]);{let W=new Wt(5925663),ot=new Wt(16777215);A.forEach((q,kt)=>T.setColorAt(kt,q[2]>.965?new Wt(9,11,3.5):ot))}let E=new Ve;n.add(E);let m=[];{let W=new Ve;W.rotation.y=Math.PI/2,E.add(W);let ot=(q,kt,bt=0)=>{let Et=new ge(q,kt);return Et.position.z=bt,Et.castShadow=Et.receiveShadow=!0,W.add(Et),Et};ot(ye(2.35,.5,.06,1.2),c.dark),ot(ye(2.05,.58,.03,1.86),c.steel),ot(ye(1.34,.62,.03,1.2),c.bone),E.userData.light=ot(ye(1.72,.56,.01,1.64),new fn({color:Re.bone,toneMapped:!1}));for(let q=0;q<6;q++){let kt=q*Math.PI/3,bt=new Jn,Et=1.03,b=Et*Math.tan(Math.PI/6)-.012;bt.moveTo(.02,0),bt.lineTo(Et,b),bt.lineTo(Et,-b),bt.closePath();let x=new ge(new yi(bt,{depth:.1,bevelEnabled:!0,bevelSize:.008,bevelThickness:.02,bevelSegments:2}),c.steel);x.rotation.z=kt,x.position.z=-.05,x.castShadow=!0,W.add(x),m.push([x,kt])}}let M=[1.7,-1.7].map(W=>new as([[-5,0,0],[-2.5,0,0],[0,0,0],[1.6,0,0],[3.1,W,0],[5.2,W,0]].map(ot=>new F(...ot)),!1,"catmullrom",.35));for(let W of M)for(let ot of[-.17,.17]){let q=new ge(new Js(W,60,.03,8),c.steel);q.position.z=ot,q.castShadow=!0,E.add(q)}let U=l({color:Re.bone,roughness:.35,emissive:Re.lime,emissiveIntensity:0}),R=new Zn(ye(.2,.26,.035).rotateY(Math.PI/2),U,14);R.frustumCulled=!1,R.castShadow=!0,E.add(R);let L=new Ve;n.add(L);let k=W=>W.rotateX(-Math.PI/2);{let W=new ge(k(ye(1.5,4.6,.02,1.42)),new Mi({color:14673634,transparent:!0,opacity:.13,roughness:.05,metalness:0,envMapIntensity:2.2,side:je,depthWrite:!1}));W.renderOrder=2,L.add(W);let ot=(q,kt,bt)=>{let Et=new ge(k(q),kt);return Et.position.y=bt,Et.castShadow=Et.receiveShadow=!0,L.add(Et),Et};ot(ye(1.85,.42,.05),c.dark,-2.5),ot(ye(1.68,.1,.02),c.steel,-2.25),L.userData.warn=ot(ye(1.66,.035,.005,1.53),new fn({color:9080206}),1),L.userData.limit=ot(ye(1.8,.1,.015,1.53),new fn({color:Re.lime,toneMapped:!1}),1.86)}let N=Array.from({length:6},(W,ot)=>{let q=new ge(k(ri([ye(1.28,.7,.07),ai(ye(.7,.06,.01,.52),0,0,.36)])),ot===5?l({color:Re.coral,roughness:.4}):c.bone);return q.castShadow=q.receiveShadow=!0,q.visible=!1,q.position.y=7,L.add(q),{m:q,y:7,v:0}}),B=new Ve;n.add(B);{let ot=4.5921111111111115,q=new ge(new vr(7.4+.24,ot+.24,.22,4,.1),c.dark);q.castShadow=!0,B.add(q);let kt=new js().load(Iu);kt.colorSpace=Fe,kt.anisotropy=8;let bt=new ge(new Kn(7.4,ot),new fn({map:kt,toneMapped:!1}));bt.position.z=.115,B.add(bt);let Et=new ge(new vr(7.4+.34,ot+.34,.05,4,.02),c.glow);Et.position.z=-.12,B.add(Et)}let H=(W,ot=0)=>q=>{let kt=u[q];return[kt.home[0]*W,kt.home[1]*W,q?0:ot,0,0,0]},$=[{cam:[-.58,.3,14.5],side:.22,cell:W=>[...H(1.04)(W),W?.13+.13*(W*5%3):.5,1]},{cam:[.62,.62,21],side:.2,cell:W=>[...H(1.72,.5)(W),.8,1],rails:1},{cam:[-.72,.3,22],side:.235,small:1.3,gate:1,cell:W=>W===0?[-5.6,0,0,0,Math.PI/2,0,.35,1]:W<3?[5.9,W===1?1.7:-1.7,0,0,-Math.PI/2,0,.35,.95]:[(W-4.5)*5,15,-9,.2,0,0,0,.9]},{cam:[.45,.36,17],side:.2,small:1.35,vault:1,cell:W=>W?[Math.cos(u[W].a)*4,-2.6,Math.sin(u[W].a)*4,-Math.PI/2,0,0,.12,.82]:[0,-3.1,0,-Math.PI/2,0,0,0,.2]},{cam:[-.36,.16,17],side:.225,file:1,cell:W=>[u[W].home[0]*1.2+1.2,u[W].home[1]*1.45,-3,0,0,0,.3,1.15]},{cam:[.68,.2,13.5],side:.22,cell:W=>[...H(.905)(W),-.2,1]},{cam:[-.14,.06,14],side:.23,small:1.5,lime:1,cell:W=>[...H(1)(W),-.2,W?1:.98]}],z=0,nt=0,X=!0,tt=0,pt=0,St=0,Qt=0,Y=0,mt=0,At=0,It={x:0,y:0,sx:0,sy:0},ut={az:-.9,el:.5,d:22,side:.22},Pt=new F,oe=new qe,Bt=new he,Xt=new F,$t=new F,j=new F,gt=new F(0,0,1),dt=new Wt(Re.night),Rt=new Wt(Re.lime),xt=new Wt(Re.lime),Gt=0;function Ut(){z=innerWidth,nt=i.clientHeight||innerHeight,X=z>860,e.setPixelRatio(Math.min(devicePixelRatio,X?1.75:1.5)),e.setSize(z,nt,!1),s.aspect=z/nt,s.updateProjectionMatrix()}addEventListener("resize",Ut),Ut(),addEventListener("pointermove",W=>{W.pointerType==="mouse"&&(It.x=W.clientX/z*2-1,It.y=W.clientY/nt*2-1)},{passive:!0});let Jt=W=>{let ot=Math.floor(tt),q=Ao(tt-ot,0,1);return Math.max(0,2*In($[ot][W]||0,$[Math.min(ot+1,6)][W]||0,q)-1)};function ee(W){mt+=_n?0:W,tt=_n?pt:Pi(tt,pt,5,W),Math.abs(tt-pt)<4e-4&&(tt=pt);let ot=Math.floor(tt),q=Math.min(ot+1,6),kt=Ao(tt-ot,0,1),bt=$[ot],Et=$[q];It.sx=Pi(It.sx,_n?0:It.x,3,W),It.sy=Pi(It.sy,_n?0:It.y,3,W),u.forEach((O,et)=>{let rt=bt.cell(et),lt=Et.cell(et),at=rt.map((Yt,Lt)=>In(Yt,lt[Lt],kt)),Dt=_n?0:Math.sin(mt*.8+et*1.7)*.05;O.g.position.set(at[0],at[1]+(ot>=5?0:Dt*.6),at[2]+(ot>=5?0:Dt)),O.g.rotation.set(at[3],at[4],at[5]),O.g.scale.setScalar(at[7]);let st=_n?0:Math.sin(mt*.55+et)*.06*Math.min(1,at[6]*4);f(O,at[6]+st)});let b=Jt("rails");if(y.visible=g.visible=b>.02,y.visible){let O=0,et=0;for(let rt=1;rt<7;rt++){$t.copy(u[0].g.position),j.copy(u[rt].g.position),Pt.subVectors(j,$t);let lt=Pt.length(),at=Pt.x/lt,Dt=Pt.y/lt;oe.setFromUnitVectors(gt,Pt.normalize());for(let st of[-.2,0,.2])Xt.set(($t.x+j.x)/2-Dt*st,($t.y+j.y)/2+at*st,($t.z+j.z)/2-.5),y.setMatrixAt(O++,Bt.compose(Xt,oe,Pt.set(.03*b,.03*b,lt)));for(let st=0;st<6;st++){let Yt=(st%3-1)*.2,Lt=(mt*.22+st/6+rt*.13)%1,Mt=st%2?Lt:1-Lt;Xt.set(In($t.x,j.x,Mt)-Dt*Yt,In($t.y,j.y,Mt)+at*Yt,In($t.z,j.z,Mt)-.5),g.setMatrixAt(et++,Bt.compose(Xt,oe,Pt.setScalar(b)))}}y.instanceMatrix.needsUpdate=g.instanceMatrix.needsUpdate=!0}let x=Jt("gate");if(E.visible=x>.02,E.visible){E.scale.setScalar(x),Gt=_n?St:Pi(Gt,St,4,W);for(let[O,et]of m)O.position.set(Math.cos(et)*Gt,Math.sin(et)*Gt,-.05);E.userData.light.material.color.set(Re.bone).lerp(Rt,Gt),U.emissiveIntensity=Gt*.8,St&&(At+=W);for(let O=0;O<14;O++){let et=M[O%2],rt=.43-O*.029,lt=Math.max(rt,.04),at=St?(lt+Math.max(0,At-.5)*.16)%1:lt;et.getPointAt(cc(at,0,1),Xt),oe.setFromUnitVectors(Pt.set(1,0,0),et.getTangentAt(cc(at,0,1),j));let Dt=St?Ao(at,.02,.08)*(1-Ao(at,.93,.98)):1;Xt.y+=St?0:Math.sin(mt*2+O)*.025,R.setMatrixAt(O,Bt.compose(Xt,oe,Pt.setScalar(Math.max(Dt,.001))))}R.instanceMatrix.needsUpdate=!0}let D=Jt("vault");L.visible=D>.02,L.visible&&(L.scale.setScalar(D),L.rotation.y=mt*.08,Y=Math.max(0,Y-W*.7),N.forEach((O,et)=>{if(et<5){let rt=et<Qt,lt=-1.84+et*.75;rt&&!O.m.visible&&(O.m.visible=!0,O.y=_n?lt:5.5,O.v=0),rt||(O.m.visible=!1),rt&&(O.v-=26*W,O.y+=O.v*W,O.y<lt&&(O.y=lt,O.v=Math.abs(O.v)>1.5?-O.v*.22:0)),O.m.position.y=O.y}else{O.m.visible=Y>0;let rt=1-Y,lt=Math.min(rt/.3,1),at=Math.max(0,rt-.3)/.7;O.m.position.set(at*9,5.5-lt*lt*3.2+Math.sin(at*Math.PI*.8)*1.6-at*at*5,at*2),O.m.rotation.z=-at*3}}),L.userData.limit.material.color.set(Y>.1?Re.coral:Re.lime),L.userData.warn.material.color.set(Qt>=4?16762972:9080206));let it=Jt("file");B.visible=it>.02,B.visible&&(B.scale.setScalar(it),B.position.set(0,(1-it)*-3+(_n?0:Math.sin(mt*.7)*.06),1.4),B.rotation.set(0,In(1.2,0,it),0));let Z=tt>5.5?1:0;T.visible=!Z,T.visible&&(A.forEach((O,et)=>{let rt=Math.hypot(O[0],O[1]),lt=Math.sin(rt*.55-mt*.9)*.16+O[2]*.45;T.setMatrixAt(et,Bt.compose(Xt.set(O[0],-5.6+lt,O[1]),S,Pt.setScalar(1)))}),T.instanceMatrix.needsUpdate=!0),n.background.copy(Z?xt:dt),n.fog.color.copy(n.background),e.toneMappingExposure=1.05,o.visible=!Z,c.lime.emissiveIntensity=Z?.45:.12;let ct=O=>In(bt.cam[O],Et.cam[O],kt);ut.az=Pi(ut.az,ct(0),6,W),ut.el=Pi(ut.el,ct(1),6,W),ut.d=Pi(ut.d,ct(2),6,W),_n&&([ut.az,ut.el,ut.d]=[ct(0),ct(1),ct(2)]);let ht=ut.az+It.sx*.16+(_n?0:Math.sin(mt*.25)*.05),J=ut.el+It.sy*.08,K=X?Math.max(1,1.72/s.aspect):Math.max(1.12,.82/s.aspect)*In(bt.small||1,Et.small||1,kt),ft=ut.d*K;s.position.set(Math.sin(ht)*Math.cos(J)*ft,Math.sin(J)*ft,Math.cos(ht)*Math.cos(J)*ft),s.lookAt(0,0,0),n.fog.near=ft+4,n.fog.far=ft+30;let Ct=In(bt.side,Et.side,kt);s.setViewOffset(z,nt,X?-Ct*z:0,X?0:nt*(.23+.06*(In(bt.small||1,Et.small||1,kt)-1)/.35),z,nt),s.updateMatrixWorld();let P=cc((b-.75)*4,0,1);t.tags.forEach((O,et)=>{O.style.opacity=P,P&&(u[et].g.localToWorld(Pt.set(0,-.2,1.5)).project(s),O.style.transform=`translate(-50%,-50%) translate(${((Pt.x+1)/2*z).toFixed(1)}px,${((1-Pt.y)/2*nt).toFixed(1)}px)`)}),e.render(n,s)}let re=0,C=!1;function _e(W){requestAnimationFrame(_e);let ot=Math.min((W-re)/1e3,.05);re=W,!C&&!document.hidden&&ee(ot)}return requestAnimationFrame(_e),{go(W,ot){pt=W,C=ot},jump(W){pt=tt=W},approve(W){St=W?1:0,At=0},budget(W,ot){Qt=W,ot&&(Y=1)}}}var Gn=i=>document.querySelector(i),d_=document.documentElement,Ci;try{Ci=Fu(Gn("#stage"),{tags:[...document.querySelectorAll(".tag")]}),d_.classList.add("live")}catch(i){console.warn("3D is off:",i.message)}var f_=[...document.querySelectorAll("[data-stage]")],p_=Gn(".paper");function uc(i){if(!Ci)return;let t=innerHeight/2,e=f_.map(r=>{let a=r.getBoundingClientRect();return a.top+a.height/2}),n=0;for(let r=0;r<e.length-1;r++)if(e[r]<=t){let a=Math.min((t-e[r])/(e[r+1]-e[r]),1),o=Math.min(Math.max((a-.2)/.6,0),1);n=r+o}let s=p_.getBoundingClientRect();(i===!0||s.top<=0&&s.bottom>=innerHeight)&&Ci.jump(n),Ci.go(n,s.top<=0&&s.bottom>=innerHeight)}addEventListener("scroll",uc,{passive:!0});addEventListener("resize",uc);uc(!0);var Ro=Gn("#approve"),m_=Gn("#approve-note");Ro.onclick=()=>{let i=Ro.getAttribute("aria-pressed")!=="true";Ro.setAttribute("aria-pressed",i),Ro.textContent=i?"Stop all":"Approve 2 tasks",m_.textContent=i?"Approved. Iris and Finn are working.":"Waiting for you. Nothing has been sent.",Ci?.approve(i)};var oi=0,Uu=Gn("#spent"),Ou=Gn("#bar"),Po=Gn("#budget-note");Gn("#send").onclick=()=>{let i=oi===5;i||oi++,Uu.textContent=`$${(oi*.4).toFixed(2)}`,Ou.style.width=`${oi*20}%`,Po.textContent=i?"Refused. This request could go over $2.00, so it was never sent.":oi===5?"The limit is reached. Try one more.":oi===4?"Warning: 80% of today\u2019s budget is used.":"Sent. It fits in today\u2019s budget.",Po.classList.toggle("no",i),Ci?.budget(oi,i)};Gn("#reset").onclick=()=>{oi=0,Uu.textContent="$0.00",Ou.style.width="0",Po.textContent="A new day. Nothing used yet.",Po.classList.remove("no"),Ci?.budget(0)};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
