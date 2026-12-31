var sh="187";var rh=0,ja=1,ah=2;var Ls=1,oh=2,ss=3,rs=0,en=1,Rn=2,vn=0,Ns=1,Qa=2,eo=3,to=4,lh=5;var as=100,ch=101,hh=102,uh=103,dh=104,fh=200,ph=201,mh=202,gh=203,_h=204,xh=205,vh=206,yh=207,Mh=208,Sh=209,bh=210,Eh=211,wh=212,Th=213,Ah=214,Rh=0,Ch=1,Ih=2,no=3,Ph=4,Lh=5,Nh=6,Dh=7,Uh=0,Fh=1,Oh=2,ln=0,Ds=1,Us=2,Fs=3,Os=4,Bs=5,zs=6,ks=7;var Gs=301,os=302,Ur=303,Fr=304,Bh=1e3,Or=1001,zh=1002,yn=1003,kh=1004;var Hs=1005;var cn=1006,Br=1007;var ii=1008;var Mn=1009,Gh=1010,Hh=1011,Ws=1012,io=1013,si=1014,Gn=1015,hn=1016,so=1017,ro=1018,Mi=1020,Wh=35902,Vh=35899,Xh=1021,qh=1022,Hn=1023,ls=1026,ri=1027,Yh=1028,ao=1029,Si=1030,oo=1031;var lo=1033,zr=33776,kr=33777,Gr=33778,Hr=33779,co=35840,ho=35841,uo=35842,fo=35843,po=36196,mo=37492,go=37496,_o=37488,xo=37489,Wr=37490,vo=37491,yo=37808,Mo=37809,So=37810,bo=37811,Eo=37812,wo=37813,To=37814,Ao=37815,Ro=37816,Co=37817,Io=37818,Po=37819,Lo=37820,No=37821,Do=36492,Uo=36494,Fo=36495,Oo=36283,Bo=36284,Vr=36285,zo=36286;var ko=0,Zh=1,bi="",Ei="srgb",Go="srgb-linear",Ho="linear",dt="srgb";var $h=512,Jh=513,Kh=514,Wo=515,jh=516,Qh=517,Vo=518,Xo=519;var qo="300 es",Yo=2e3;function Zd(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function $d(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Is(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function eu(){let e=Is("canvas");return e.style.display="block",e}var Dc={},ts=null;function Zo(...e){let t="THREE."+e.shift();if(ts)ts("log",t,...e);else console.log(t,...e)}function tu(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function De(...e){e=tu(e);let t="THREE."+e.shift();if(ts)ts("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Ue(...e){e=tu(e);let t="THREE."+e.shift();if(ts)ts("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function As(...e){let t=e.join(" ");if(t in Dc)return;Dc[t]=!0,De(...e)}function nu(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var iu={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Wn{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uc=1234567,Rs=Math.PI/180,ns=180/Math.PI;function cs(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vt[e&255]+Vt[e>>8&255]+Vt[e>>16&255]+Vt[e>>24&255]+"-"+Vt[t&255]+Vt[t>>8&255]+"-"+Vt[t>>16&15|64]+Vt[t>>24&255]+"-"+Vt[n&63|128]+Vt[n>>8&255]+"-"+Vt[n>>16&255]+Vt[n>>24&255]+Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function je(e,t,n){return Math.max(t,Math.min(n,e))}function $o(e,t){return(e%t+t)%t}function Jd(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Kd(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Cs(e,t,n){return(1-n)*e+n*t}function jd(e,t,n,i){return Cs(e,t,1-Math.exp(-n*i))}function Qd(e,t=1){return t-Math.abs($o(e,t*2)-t)}function ef(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function tf(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function nf(e,t){return e+Math.floor(Math.random()*(t-e+1))}function sf(e,t){return e+Math.random()*(t-e)}function rf(e){return e*(.5-Math.random())}function af(e){if(e!==void 0)Uc=e;let t=Uc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function of(e){return e*Rs}function lf(e){return e*ns}function cf(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function hf(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Jo(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function uf(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":e.set(o*h,l*u,l*d,o*c);break;case"YZY":e.set(l*d,o*h,l*u,o*c);break;case"ZXZ":e.set(l*u,l*d,o*h,o*c);break;case"XZX":e.set(o*h,l*g,l*f,o*c);break;case"YXY":e.set(l*f,o*h,l*g,o*c);break;case"ZYZ":e.set(l*g,l*f,o*h,o*c);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ko(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function su(e,t){if(t.constructor===Float32Array)return e;let n=Ko(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function ru(e,t){if(t.constructor===Float32Array)return e;let n=Ko(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var lt={DEG2RAD:Rs,RAD2DEG:ns,generateUUID:cs,clamp:je,euclideanModulo:$o,mapLinear:Jd,inverseLerp:Kd,lerp:Cs,damp:jd,pingpong:Qd,smoothstep:ef,smootherstep:tf,randInt:nf,randFloat:sf,randFloatSpread:rf,seededRandom:af,degToRad:of,radToDeg:lf,isPowerOfTwo:cf,ceilPowerOfTwo:hf,floorPowerOfTwo:Jo,setQuaternionFromProperEuler:uf,normalize:ru,denormalize:su};class Ve{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Sn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],f=s[r+2],g=s[r+3];if(h!==g||o!==u||l!==d||c!==f){let x=o*u+l*d+c*f+h*g;if(x<0)u=-u,d=-d,f=-f,g=-g,x=-x;let p=1-a;if(x<.9995){let m=Math.acos(x),b=Math.sin(m);p=Math.sin(p*m)/b,a=Math.sin(a*m)/b,o=o*p+u*a,l=l*p+d*a,c=c*p+f*a,h=h*p+g*a}else{o=o*p+u*a,l=l*p+d*a,c=c*p+f*a,h=h*p+g*a;let m=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=m,l*=m,c*=m,h*=m}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],f=s[r+3];return e[t]=a*f+c*h+o*d-l*u,e[t+1]=o*f+c*u+l*h-a*d,e[t+2]=l*f+c*d+a*u-o*h,e[t+3]=c*f-a*h-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),u=o(n/2),d=o(i/2),f=o(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h-u*d*f;break;case"YXZ":this._x=u*c*h+l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h+u*d*f;break;case"ZXY":this._x=u*c*h-l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h-u*d*f;break;case"ZYX":this._x=u*c*h-l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h+u*d*f;break;case"YZX":this._x=u*c*h+l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h-u*d*f;break;case"XZY":this._x=u*c*h-l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h+u*d*f;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],u=n+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-o)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(c-o)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<1e-8)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Na.copy(this).projectOnVector(e),this.sub(Na)}reflect(e){return this.sub(Na.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Na=new H,Fc=new Sn;class Be{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],f=n[8],g=i[0],x=i[3],p=i[6],m=i[1],b=i[4],E=i[7],M=i[2],w=i[5],A=i[8];return s[0]=r*g+a*m+o*M,s[3]=r*x+a*b+o*w,s[6]=r*p+a*E+o*A,s[1]=l*g+c*m+h*M,s[4]=l*x+c*b+h*w,s[7]=l*p+c*E+h*A,s[2]=u*g+d*m+f*M,s[5]=u*x+d*b+f*w,s[8]=u*p+d*E+f*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,u=a*o-c*s,d=l*s-r*o,f=t*h+n*u+i*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=h*g,e[1]=(i*l-c*n)*g,e[2]=(a*n-i*r)*g,e[3]=u*g,e[4]=(c*t-i*o)*g,e[5]=(i*s-a*t)*g,e[6]=d*g,e[7]=(n*o-l*t)*g,e[8]=(r*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return As("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Da.makeScale(e,t)),this}rotate(e){return As("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Da.makeRotation(-e)),this}translate(e,t){return As("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Da.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Da=new Be,Oc=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bc=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function df(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=kn(s.r),s.g=kn(s.g),s.b=kn(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=es(s.r),s.g=es(s.g),s.b=es(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Oc,fromXYZ:Bc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Oc,fromXYZ:Bc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var $e=df();function kn(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function es(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var zi;class jo{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(zi===void 0)zi=Is("canvas");zi.width=e.width,zi.height=e.height;let i=zi.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=zi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Is("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=kn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(kn(t[n]/255)*255);else t[n]=kn(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var ff=0;class Vs{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Ua(i[r].image));else s.push(Ua(i[r]))}else s=Ua(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Ua(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return jo.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return De("Texture: Unable to serialize Texture."),{}}var pf=0,Fa=new H;class qt extends Wn{constructor(e=qt.DEFAULT_IMAGE,t=qt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=qt.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=cs(),this.name="",this.source=new Vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fa).x}get height(){return this.source.getSize(Fa).y}get depth(){return this.source.getSize(Fa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=300;qt.DEFAULT_ANISOTROPY=1;class Et{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<1e-4)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=.01,a=.1,o=e.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],f=o[9],g=o[2],x=o[6],p=o[10];if(Math.abs(c-u)<.01&&Math.abs(h-g)<.01&&Math.abs(f-x)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+g)<.1&&Math.abs(f+x)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,E=(d+1)/2,M=(p+1)/2,w=(c+u)/4,A=(h+g)/4,_=(f+x)/4;if(b>E&&b>M)if(b<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(b),i=w/n,s=A/n;else if(E>M)if(E<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(E),n=w/i,s=_/i;else if(M<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(M),n=A/s,i=_/s;return this.set(n,i,s,t),this}let m=Math.sqrt((x-f)*(x-f)+(h-g)*(h-g)+(u-c)*(u-c));if(Math.abs(m)<.001)m=1;return this.x=(x-f)/m,this.y=(h-g)/m,this.z=(u-c)/m,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qo extends Wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new qt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)if(this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0)this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Vs(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zt extends Qo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Xr extends qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class el extends qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class ut{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,u,d,f,g,x){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,u,d,f,g,x)}set(e,t,n,i,s,r,a,o,l,c,h,u,d,f,g,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=o,p[2]=l,p[6]=c,p[10]=h,p[14]=u,p[3]=d,p[7]=f,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ut().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ki.setFromMatrixColumn(e,0).length(),s=1/ki.setFromMatrixColumn(e,1).length(),r=1/ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*c,d=r*h,f=a*c,g=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=d+f*l,t[5]=u-g*l,t[9]=-a*o,t[2]=g-u*l,t[6]=f+d*l,t[10]=r*o}else if(e.order==="YXZ"){let u=o*c,d=o*h,f=l*c,g=l*h;t[0]=u+g*a,t[4]=f*a-d,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=d*a-f,t[6]=g+u*a,t[10]=r*o}else if(e.order==="ZXY"){let u=o*c,d=o*h,f=l*c,g=l*h;t[0]=u-g*a,t[4]=-r*h,t[8]=f+d*a,t[1]=d+f*a,t[5]=r*c,t[9]=g-u*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let u=r*c,d=r*h,f=a*c,g=a*h;t[0]=o*c,t[4]=f*l-d,t[8]=u*l+g,t[1]=o*h,t[5]=g*l+u,t[9]=d*l-f,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let u=r*o,d=r*l,f=a*o,g=a*l;t[0]=o*c,t[4]=g-u*h,t[8]=f*h+d,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=d*h+f,t[10]=u-g*h}else if(e.order==="XZY"){let u=r*o,d=r*l,f=a*o,g=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=u*h+g,t[5]=r*c,t[9]=d*h-f,t[2]=f*h-d,t[6]=a*c,t[10]=g*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mf,e,gf)}lookAt(e,t,n){let i=this.elements;if(tn.subVectors(e,t),tn.lengthSq()===0)tn.z=1;if(tn.normalize(),jn.crossVectors(n,tn),jn.lengthSq()===0){if(Math.abs(n.z)===1)tn.x+=1e-4;else tn.z+=1e-4;tn.normalize(),jn.crossVectors(n,tn)}return jn.normalize(),pr.crossVectors(tn,jn),i[0]=jn.x,i[4]=pr.x,i[8]=tn.x,i[1]=jn.y,i[5]=pr.y,i[9]=tn.y,i[2]=jn.z,i[6]=pr.z,i[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],f=n[2],g=n[6],x=n[10],p=n[14],m=n[3],b=n[7],E=n[11],M=n[15],w=i[0],A=i[4],_=i[8],y=i[12],I=i[1],F=i[5],R=i[9],U=i[13],J=i[2],C=i[6],q=i[10],K=i[14],O=i[3],P=i[7],B=i[11],W=i[15];return s[0]=r*w+a*I+o*J+l*O,s[4]=r*A+a*F+o*C+l*P,s[8]=r*_+a*R+o*q+l*B,s[12]=r*y+a*U+o*K+l*W,s[1]=c*w+h*I+u*J+d*O,s[5]=c*A+h*F+u*C+d*P,s[9]=c*_+h*R+u*q+d*B,s[13]=c*y+h*U+u*K+d*W,s[2]=f*w+g*I+x*J+p*O,s[6]=f*A+g*F+x*C+p*P,s[10]=f*_+g*R+x*q+p*B,s[14]=f*y+g*U+x*K+p*W,s[3]=m*w+b*I+E*J+M*O,s[7]=m*A+b*F+E*C+M*P,s[11]=m*_+b*R+E*q+M*B,s[15]=m*y+b*U+E*K+M*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],u=e[10],d=e[14],f=e[3],g=e[7],x=e[11],p=e[15],m=o*d-l*u,b=a*d-l*h,E=a*u-o*h,M=r*d-l*c,w=r*u-o*c,A=r*h-a*c;return t*(g*m-x*b+p*E)-n*(f*m-x*M+p*w)+i*(f*b-g*M+p*A)-s*(f*E-g*w+x*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],u=e[10],d=e[11],f=e[12],g=e[13],x=e[14],p=e[15],m=t*a-n*r,b=t*o-i*r,E=t*l-s*r,M=n*o-i*a,w=n*l-s*a,A=i*l-s*o,_=c*g-h*f,y=c*x-u*f,I=c*p-d*f,F=h*x-u*g,R=h*p-d*g,U=u*p-d*x,J=m*U-b*R+E*F+M*I-w*y+A*_;if(J===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/J;return e[0]=(a*U-o*R+l*F)*C,e[1]=(i*R-n*U-s*F)*C,e[2]=(g*A-x*w+p*M)*C,e[3]=(u*w-h*A-d*M)*C,e[4]=(o*I-r*U-l*y)*C,e[5]=(t*U-i*I+s*y)*C,e[6]=(x*E-f*A-p*b)*C,e[7]=(c*A-u*E+d*b)*C,e[8]=(r*R-a*I+l*_)*C,e[9]=(n*I-t*R-s*_)*C,e[10]=(f*w-g*E+p*m)*C,e[11]=(h*E-c*w-d*m)*C,e[12]=(a*y-r*F-o*_)*C,e[13]=(t*F-n*y+i*_)*C,e[14]=(g*b-f*M-x*m)*C,e[15]=(c*M-h*b+u*m)*C,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,u=s*l,d=s*c,f=s*h,g=r*c,x=r*h,p=a*h,m=o*l,b=o*c,E=o*h,{x:M,y:w,z:A}=n;return i[0]=(1-(g+p))*M,i[1]=(d+E)*M,i[2]=(f-b)*M,i[3]=0,i[4]=(d-E)*w,i[5]=(1-(u+p))*w,i[6]=(x+m)*w,i[7]=0,i[8]=(f+b)*A,i[9]=(x-m)*A,i[10]=(1-(u+g))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=ki.set(i[0],i[1],i[2]).length(),a=ki.set(i[4],i[5],i[6]).length(),o=ki.set(i[8],i[9],i[10]).length();if(s<0)r=-r;gn.copy(this);let l=1/r,c=1/a,h=1/o;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=c,gn.elements[5]*=c,gn.elements[6]*=c,gn.elements[8]*=h,gn.elements[9]*=h,gn.elements[10]*=h,t.setFromRotationMatrix(gn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2e3,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(o)f=s/(r-s),g=r*s/(r-s);else if(a===2e3)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===2001)f=-r/(r-s),g=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2e3,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),f,g;if(o)f=1/(r-s),g=r/(r-s);else if(a===2e3)f=-2/(r-s),g=-(r+s)/(r-s);else if(a===2001)f=-1/(r-s),g=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var ki=new H,gn=new ut,mf=new H(0,0,0),gf=new H(1,1,1),jn=new H,pr=new H,tn=new H,zc=new ut,kc=new Sn;class An{constructor(e=0,t=0,n=0,i=An.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-je(c,-1,1)),Math.abs(c)<.9999999)this._y=Math.atan2(a,d),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(je(u,-1,1)),Math.abs(u)<.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,d);break;case"XZY":if(this._z=Math.asin(-je(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return zc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kc.setFromEuler(this),this.setFromQuaternion(kc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class qr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var _f=0,Gc=new H,Gi=new Sn,Un=new ut,mr=new H,Ms=new H,xf=new H,vf=new Sn,Hc=new H(1,0,0),Wc=new H(0,1,0),Vc=new H(0,0,1),Xc={type:"added"},yf={type:"removed"},Hi={type:"childadded",child:null},Oa={type:"childremoved",child:null};class jt extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();let e=new H,t=new An,n=new Sn,i=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ut},normalMatrix:{value:new Be}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.premultiply(Gi),this}rotateX(e){return this.rotateOnAxis(Hc,e)}rotateY(e){return this.rotateOnAxis(Wc,e)}rotateZ(e){return this.rotateOnAxis(Vc,e)}translateOnAxis(e,t){return Gc.copy(e).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hc,e)}translateY(e){return this.translateOnAxis(Wc,e)}translateZ(e){return this.translateOnAxis(Vc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)mr.copy(e);else mr.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Un.lookAt(Ms,mr,this.up);else Un.lookAt(mr,Ms,this.up);if(this.quaternion.setFromRotationMatrix(Un),i)Un.extractRotation(i.matrixWorld),Gi.setFromRotationMatrix(Un),this.quaternion.premultiply(Gi.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Ue("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null;else Ue("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(yf),Oa.child=e,this.dispatchEvent(Oa),Oa.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld);return e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,e,xf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,vf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null)i.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),u=r(e.skeletons),d=r(e.animations),f=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(f.length>0)n.nodes=f}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}jt.DEFAULT_UP=new H(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Qi extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}var Mf={type:"move"};class Xs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let g of e.hand.values()){let x=t.getJointPose(g,n),p=this._getHandJoint(l,g);if(x!==null)p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius;p.visible=x!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=.02,f=.005;if(l.inputState.pinching&&u>d+f)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&u<=d-f)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Mf)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},gr={h:0,s:0,l:0};function Ba(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return e+(t-e)*6*n;if(n<.5)return t;if(n<.6666666666666666)return e+(t-e)*6*(.6666666666666666-n);return e}class Oe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=$e.workingColorSpace){if(e=$o(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Ba(r,s,e+.3333333333333333),this.g=Ba(r,s,e),this.b=Ba(r,s,e-.3333333333333333)}return $e.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)De("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=au[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else De("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return $e.workingToColorSpace(Xt.copy(this),e),Math.round(je(Xt.r*255,0,255))*65536+Math.round(je(Xt.g*255,0,255))*256+Math.round(je(Xt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Xt.copy(this),t);let{r:n,g:i,b:s}=Xt,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e="srgb"){$e.workingToColorSpace(Xt.copy(this),e);let{r:t,g:n,b:i}=Xt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(gr);let n=Cs(Qn.h,gr.h,t),i=Cs(Qn.s,gr.s,t),s=Cs(Qn.l,gr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Xt=new Oe;Oe.NAMES=au;class qs{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=n}clone(){return new qs(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Yr extends jt{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var _n=new H,Fn=new H,za=new H,On=new H,Wi=new H,Vi=new H,qc=new H,ka=new H,Ga=new H,Ha=new H,Wa=new Et,Va=new Et,Xa=new Et;class on{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),_n.subVectors(e,t),i.cross(_n);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){_n.subVectors(i,t),Fn.subVectors(n,t),za.subVectors(e,t);let r=_n.dot(_n),a=_n.dot(Fn),o=_n.dot(za),l=Fn.dot(Fn),c=Fn.dot(za),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*o-a*c)*u,f=(r*c-a*o)*u;return s.set(1-d-f,f,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,On)===null)return!1;return On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,On)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,On.x),o.addScaledVector(r,On.y),o.addScaledVector(a,On.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Wa.setScalar(0),Va.setScalar(0),Xa.setScalar(0),Wa.fromBufferAttribute(e,t),Va.fromBufferAttribute(e,n),Xa.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Wa,s.x),r.addScaledVector(Va,s.y),r.addScaledVector(Xa,s.z),r}static isFrontFacing(e,t,n,i){return _n.subVectors(n,t),Fn.subVectors(e,t),_n.cross(Fn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),_n.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return on.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return on.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return on.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return on.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return on.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Wi.subVectors(i,n),Vi.subVectors(s,n),ka.subVectors(e,n);let o=Wi.dot(ka),l=Vi.dot(ka);if(o<=0&&l<=0)return t.copy(n);Ga.subVectors(e,i);let c=Wi.dot(Ga),h=Vi.dot(Ga);if(c>=0&&h<=c)return t.copy(i);let u=o*h-c*l;if(u<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(Wi,r);Ha.subVectors(e,s);let d=Wi.dot(Ha),f=Vi.dot(Ha);if(f>=0&&d<=f)return t.copy(s);let g=d*l-o*f;if(g<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(Vi,a);let x=c*f-d*h;if(x<=0&&h-c>=0&&d-f>=0)return qc.subVectors(s,i),a=(h-c)/(h-c+(d-f)),t.copy(i).addScaledVector(qc,a);let p=1/(x+g+u);return r=g*p,a=u*p,t.copy(n).addScaledVector(Wi,r).addScaledVector(Vi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Vn{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,xn);else xn.fromBufferAttribute(s,r);xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();_r.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();_r.copy(n.boundingBox)}_r.applyMatrix4(e.matrixWorld),this.union(_r)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ss),xr.subVectors(this.max,Ss),Xi.subVectors(e.a,Ss),qi.subVectors(e.b,Ss),Yi.subVectors(e.c,Ss),ei.subVectors(qi,Xi),ti.subVectors(Yi,qi),_i.subVectors(Xi,Yi);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-_i.z,_i.y,ei.z,0,-ei.x,ti.z,0,-ti.x,_i.z,0,-_i.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-_i.y,_i.x,0];if(!qa(t,Xi,qi,Yi,xr))return!1;if(t=[1,0,0,0,1,0,0,0,1],!qa(t,Xi,qi,Yi,xr))return!1;return vr.crossVectors(ei,ti),t=[vr.x,vr.y,vr.z],qa(t,Xi,qi,Yi,xr)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Bn=[new H,new H,new H,new H,new H,new H,new H,new H],xn=new H,_r=new Vn,Xi=new H,qi=new H,Yi=new H,ei=new H,ti=new H,_i=new H,Ss=new H,xr=new H,vr=new H,xi=new H;function qa(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){xi.fromArray(e,r);let o=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),l=t.dot(xi),c=n.dot(xi),h=i.dot(xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var At=new H,yr=new Ve,Sf=0;class Qt extends Wn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Ko(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix3(e),this.setXY(t,yr.x,yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):su(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ru(e,this.array)}}class Zr extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class $r extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class vt extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var bf=new Vn,bs=new H,Ya=new H;class wi{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else bf.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);let t=bs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(bs,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Ya.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(Ya)),this.expandByPoint(bs.copy(e.center).sub(Ya));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Ef=0,an=new ut,Za=new jt,Zi=new H,nn=new Vn,Es=new Vn,Bt=new H;class Jt extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new(Zd(e)?$r:Zr)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Be().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return Za.lookAt(e),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Vn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(nn.setFromBufferAttribute(s),this.morphTargetsRelative)Bt.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Bt);else this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new wi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Es.setFromBufferAttribute(a),this.morphTargetsRelative)Bt.addVectors(nn.min,Es.min),nn.expandByPoint(Bt),Bt.addVectors(nn.max,Es.max),nn.expandByPoint(Bt);else nn.expandByPoint(Es.min),nn.expandByPoint(Es.max)}nn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Bt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Bt));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Bt.fromBufferAttribute(a,l),o)Zi.fromBufferAttribute(e,l),Bt.add(Zi);i=Math.max(i,n.distanceToSquared(Bt))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let y=0;y<n.count;y++)a[y]=new H,o[y]=new H;let c=new H,h=new H,u=new H,d=new Ve,f=new Ve,g=new Ve,x=new H,p=new H;function m(y,I,F){l[y]=l[I]=l[F]=1,c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,F),d.fromBufferAttribute(s,y),f.fromBufferAttribute(s,I),g.fromBufferAttribute(s,F),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);if(!isFinite(R))return;x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[y].add(x),a[I].add(x),a[F].add(x),o[y].add(p),o[I].add(p),o[F].add(p)}let b=this.groups;if(b.length===0)b=[{start:0,count:e.count}];for(let y=0,I=b.length;y<I;++y){let F=b[y],{start:R,count:U}=F;for(let J=R,C=R+U;J<C;J+=3)m(e.getX(J+0),e.getX(J+1),e.getX(J+2))}let E=new H,M=new H,w=new H,A=new H;function _(y){w.fromBufferAttribute(i,y),A.copy(w);let I=a[y];E.copy(I),E.sub(w.multiplyScalar(w.dot(I))).normalize(),M.crossVectors(A,I);let R=M.dot(o[y])<0?-1:1;r.setXYZW(y,E.x,E.y,E.z,R)}for(let y=0,I=n.count;y<I;++y)if(l[y])_(y);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new H,s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H;if(e)for(let u=0,d=e.count;u<d;u+=3){let f=e.getX(u+0),g=e.getX(u+1),x=e.getX(u+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),a.add(c),o.add(c),l.add(c),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,u=new l.constructor(o.length*c),d=0,f=0;for(let g=0,x=o.length;g<x;g++){if(a.isInterleavedBufferAttribute)d=o[g]*a.data.stride+a.offset;else d=o[g]*c;for(let p=0;p<c;p++)u[f++]=l[d++]}return new Qt(u,c,h)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Jt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=e(u,n);o.push(d)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var $a=new H,wf=new H,Tf=new Be;class Tn{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=$a.subVectors(n,t).cross(wf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta($a),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tf.getNormalMatrix(e),i=this.coplanarPoint($a).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Af=0;class hs extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Oe().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Tn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Ve().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var zn=new H,Ja=new H,Mr=new H,Sr=new H;class tl{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Ja.copy(e).add(t).multiplyScalar(.5),Mr.copy(t).sub(e).normalize(),Sr.copy(this.origin).sub(Ja);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Mr),a=Sr.dot(this.direction),o=-Sr.dot(Mr),l=Sr.lengthSq(),c=Math.abs(1-r*r),h,u,d,f;if(c>0)if(h=r*o-a,u=r*a-o,f=s*c,h>=0)if(u>=-f)if(u<=f){let g=1/c;h*=g,u*=g,d=h*(h+r*u+2*a)+u*(r*h+u+2*o)+l}else u=s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else u=-s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else if(u<=-f)h=Math.max(0,-(-r*s+a)),u=h>0?-s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else if(u<=f)h=0,u=Math.min(Math.max(-s,-o),s),d=u*(u+2*o)+l;else h=Math.max(0,-(r*s+a)),u=h>0?s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Ja).addScaledVector(Mr,u);return d}intersectSphere(e,t){if(e.radius<0)return null;zn.subVectors(e.center,this.origin);let n=zn.dot(this.direction),i=zn.dot(zn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l;else n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l;if(c>=0)s=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c;else s=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-u.z)*h,o=(e.max.z-u.z)*h;else a=(e.max.z-u.z)*h,o=(e.min.z-u.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=e.x-r.x,u=e.y-r.y,d=e.z-r.z,f=t.x-r.x,g=t.y-r.y,x=t.z-r.z,p=n.x-r.x,m=n.y-r.y,b=n.z-r.z,E=Math.abs(o),M=Math.abs(l),w=Math.abs(c),A,_,y,I,F,R,U,J,C,q,K,O;if(E>=M&&E>=w)if(y=o,R=h,C=f,O=p,o>=0)A=l,_=c,I=u,F=d,U=g,J=x,q=m,K=b;else A=c,_=l,I=d,F=u,U=x,J=g,q=b,K=m;else if(M>=w)if(y=l,R=u,C=g,O=m,l>=0)A=c,_=o,I=d,F=h,U=x,J=f,q=b,K=p;else A=o,_=c,I=h,F=d,U=f,J=x,q=p,K=b;else if(y=c,R=d,C=x,O=b,c>=0)A=o,_=l,I=h,F=u,U=f,J=g,q=p,K=m;else A=l,_=o,I=u,F=h,U=g,J=f,q=m,K=p;if(y===0)return null;let P=A/y,B=_/y,W=1/y,ee=I-P*R,le=F-B*R,Y=U-P*C,ne=J-B*C,ve=q-P*O,ye=K-B*O,Se=ve*ne-ye*Y,_e=ee*ye-le*ve,qe=Y*le-ne*ee;if(i){if(Se<0||_e<0||qe<0)return null}else if((Se<0||_e<0||qe<0)&&(Se>0||_e>0||qe>0))return null;let Fe=Se+_e+qe;if(Fe===0)return null;let Le=W*(Se*R+_e*C+qe*O);if(Fe>0?Le<0:Le>0)return null;return this.at(Le/Fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ti extends hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Yc=new ut,vi=new tl,br=new wi,Zc=new H,Er=new H,wr=new H,Tr=new H,Ka=new H,Ar=new H,$c=new H,Rr=new H;class Gt extends jt{constructor(e=new Jt,t=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Ar.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let c=a[o],h=s[o];if(c===0)continue;if(Ka.fromBufferAttribute(h,e),r)Ar.addScaledVector(Ka,c);else Ar.addScaledVector(Ka.sub(t),c)}t.add(Ar)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(br.copy(n.boundingSphere),br.applyMatrix4(s),vi.copy(e.ray).recast(e.near),br.containsPoint(vi.origin)===!1){if(vi.intersectSphere(br,Zc)===null)return;if(vi.origin.distanceToSquared(Zc)>(e.far-e.near)**2)return}if(Yc.copy(s).invert(),vi.copy(e.ray).applyMatrix4(Yc),n.boundingBox!==null){if(vi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,vi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(a!==null)if(Array.isArray(r))for(let f=0,g=u.length;f<g;f++){let x=u[f],p=r[x.materialIndex],m=Math.max(x.start,d.start),b=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let E=m,M=b;E<M;E+=3){let w=a.getX(E),A=a.getX(E+1),_=a.getX(E+2);if(i=Cr(this,p,e,n,l,c,h,w,A,_),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let f=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=f,p=g;x<p;x+=3){let m=a.getX(x),b=a.getX(x+1),E=a.getX(x+2);if(i=Cr(this,r,e,n,l,c,h,m,b,E),i)i.faceIndex=Math.floor(x/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let f=0,g=u.length;f<g;f++){let x=u[f],p=r[x.materialIndex],m=Math.max(x.start,d.start),b=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let E=m,M=b;E<M;E+=3){let w=E,A=E+1,_=E+2;if(i=Cr(this,p,e,n,l,c,h,w,A,_),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let f=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let x=f,p=g;x<p;x+=3){let m=x,b=x+1,E=x+2;if(i=Cr(this,r,e,n,l,c,h,m,b,E),i)i.faceIndex=Math.floor(x/3),t.push(i)}}}}function Rf(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Rr.copy(o),Rr.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Rr);if(c<n.near||c>n.far)return null;return{distance:c,point:Rr.clone(),object:e}}function Cr(e,t,n,i,s,r,a,o,l,c){e.getVertexPosition(o,Er),e.getVertexPosition(l,wr),e.getVertexPosition(c,Tr);let h=Rf(e,t,n,i,Er,wr,Tr,$c);if(h){let u=new H;if(on.getBarycoord($c,Er,wr,Tr,u),s)h.uv=on.getInterpolatedAttribute(s,o,l,c,u,new Ve);if(r)h.uv1=on.getInterpolatedAttribute(r,o,l,c,u,new Ve);if(a){if(h.normal=on.getInterpolatedAttribute(a,o,l,c,u,new H),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a:o,b:l,c,normal:new H,materialIndex:0};on.getNormal(Er,wr,Tr,d.normal),h.face=d,h.barycoord=u}return h}class Jr extends qt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,u){super(null,r,a,o,l,c,i,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ps extends Qt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var $i=new ut,Jc=new ut,Ir=[],Kc=new Vn,Cf=new ut,ws=new Gt,Ts=new wi;class Kr extends Gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Cf)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Vn;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$i),Kc.copy(e.boundingBox).applyMatrix4($i),this.boundingBox.union(Kc)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new wi;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$i),Ts.copy(e.boundingSphere).applyMatrix4($i),this.boundingSphere.union(Ts)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Ts.copy(this.boundingSphere),Ts.applyMatrix4(n),e.ray.intersectsSphere(Ts)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,$i),Jc.multiplyMatrices(n,$i),ws.matrixWorld=Jc,ws.raycast(e,Ir);for(let r=0,a=Ir.length;r<a;r++){let o=Ir[r];o.instanceId=s,o.object=this,t.push(o)}Ir.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Jr(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var yi=new wi,If=new Ve(.5,.5),Pr=new H;class is{constructor(e=new Tn,t=new Tn,n=new Tn,i=new Tn,s=new Tn,r=new Tn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],p=s[11],m=s[12],b=s[13],E=s[14],M=s[15];if(i[0].setComponents(l-r,d-c,p-f,M-m).normalize(),i[1].setComponents(l+r,d+c,p+f,M+m).normalize(),i[2].setComponents(l+a,d+h,p+g,M+b).normalize(),i[3].setComponents(l-a,d-h,p-g,M-b).normalize(),n)i[4].setComponents(o,u,x,E).normalize(),i[5].setComponents(l-o,d-u,p-x,M-E).normalize();else if(i[4].setComponents(l-o,d-u,p-x,M-E).normalize(),t===2e3)i[5].setComponents(l+o,d+u,p+x,M+E).normalize();else if(t===2001)i[5].setComponents(o,u,x,E).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){yi.center.set(0,0,0);let t=If.distanceTo(e.center);return yi.radius=.7071067811865476+t,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Pr.x=i.normal.x>0?e.max.x:e.min.x,Pr.y=i.normal.y>0?e.max.y:e.min.y,Pr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var jc=new ut;class jr{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(jc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new is;n[i].setFromProjectionMatrix(jc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new is;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new jr().copy(this)}}class Qr extends qt{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ai extends qt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,i,s,r,a,o,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ea extends ai{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ta extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Pt extends Jt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=0,d=0;f("z","y","x",-1,-1,n,t,e,r,s,0),f("z","y","x",1,-1,n,t,-e,r,s,1),f("x","z","y",1,1,e,n,t,i,r,2),f("x","z","y",1,-1,e,n,-t,i,r,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(h,2));function f(g,x,p,m,b,E,M,w,A,_,y){let I=E/A,F=M/_,R=E/2,U=M/2,J=w/2,C=A+1,q=_+1,K=0,O=0,P=new H;for(let B=0;B<q;B++){let W=B*F-U;for(let ee=0;ee<C;ee++){let le=ee*I-R;P[g]=le*m,P[x]=W*b,P[p]=J,l.push(P.x,P.y,P.z),P[g]=0,P[x]=0,P[p]=w>0?1:-1,c.push(P.x,P.y,P.z),h.push(ee/A),h.push(1-B/_),K+=1}}for(let B=0;B<_;B++)for(let W=0;W<A;W++){let ee=u+W+C*B,le=u+W+C*(B+1),Y=u+(W+1)+C*(B+1),ne=u+(W+1)+C*B;o.push(ee,le,ne),o.push(le,Y,ne),O+=6}a.addGroup(d,O,y),d+=O,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Xn extends Jt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new H,c=new Ve;r.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){let d=n+h/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[u]/e+1)/2,c.y=(r[u+1]/e+1)/2,o.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xn(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ys extends Jt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],d=[],f=0,g=[],x=n/2,p=0;if(m(),r===!1){if(e>0)b(!0);if(t>0)b(!1)}this.setIndex(c),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(d,2));function m(){let E=new H,M=new H,w=0,A=(t-e)/n;for(let _=0;_<=s;_++){let y=[],I=_/s,F=I*(t-e)+e;for(let R=0;R<=i;R++){let U=R/i,J=U*o+a,C=Math.sin(J),q=Math.cos(J);M.x=F*C,M.y=-I*n+x,M.z=F*q,h.push(M.x,M.y,M.z),E.set(C,A,q).normalize(),u.push(E.x,E.y,E.z),d.push(U,1-I),y.push(f++)}g.push(y)}for(let _=0;_<i;_++)for(let y=0;y<s;y++){let I=g[y][_],F=g[y+1][_],R=g[y+1][_+1],U=g[y][_+1];if(e>0||y!==0)c.push(I,F,U),w+=3;if(t>0||y!==s-1)c.push(F,R,U),w+=3}l.addGroup(p,w,0),p+=w}function b(E){let M=f,w=new Ve,A=new H,_=0,y=E===!0?e:t,I=E===!0?1:-1;for(let R=1;R<=i;R++)h.push(0,x*I,0),u.push(0,I,0),d.push(.5,.5),f++;let F=f;for(let R=0;R<=i;R++){let J=R/i*o+a,C=Math.cos(J),q=Math.sin(J);A.x=y*q,A.y=x*I,A.z=y*C,h.push(A.x,A.y,A.z),u.push(0,I,0),w.x=C*.5+.5,w.y=q*.5*I+.5,d.push(w.x,w.y),f++}for(let R=0;R<i;R++){let U=M+R,J=F+R;if(E===!0)c.push(J,J+1,U);else c.push(J+1,J,U);_+=3}l.addGroup(p,_,E===!0?1:2),p+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ys(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class St extends Jt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,u=t/o,d=[],f=[],g=[],x=[];for(let p=0;p<c;p++){let m=p*u-r;for(let b=0;b<l;b++){let E=b*h-s;f.push(E,-m,0),g.push(0,0,1),x.push(b/a),x.push(1-p/o)}}for(let p=0;p<o;p++)for(let m=0;m<a;m++){let b=m+l*p,E=m+l*(p+1),M=m+1+l*(p+1),w=m+1+l*p;d.push(b,E,w),d.push(E,M,w)}this.setIndex(d),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(g,3)),this.setAttribute("uv",new vt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.width,e.height,e.widthSegments,e.heightSegments)}}class Zs extends Jt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new H,u=new H,d=[],f=[],g=[],x=[];for(let p=0;p<=n;p++){let m=[],b=p/n,E=r+b*a,M=e*Math.cos(E),w=Math.sqrt(e*e-M*M),A=0;if(p===0&&r===0)A=.5/t;else if(p===n&&o===Math.PI)A=-.5/t;for(let _=0;_<=t;_++){let y=_/t,I=i+y*s;h.x=-w*Math.cos(I),h.y=M,h.z=w*Math.sin(I),f.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),x.push(y+A,1-b),m.push(l++)}c.push(m)}for(let p=0;p<n;p++)for(let m=0;m<t;m++){let b=c[p][m+1],E=c[p][m],M=c[p+1][m],w=c[p+1][m+1];if(p!==0||r>0)d.push(b,E,w);if(p!==n-1||o<Math.PI)d.push(E,M,w)}this.setIndex(d),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(g,3)),this.setAttribute("uv",new vt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Ai(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Qc(s))if(s.isRenderTargetTexture)De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Qc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Yt(e){let t={};for(let n=0;n<e.length;n++){let i=Ai(e[n]);for(let s in i)t[s]=i[s]}return t}function Qc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Pf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function nl(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return $e.workingColorSpace}var us={clone:Ai,merge:Yt},Lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zt extends hs{constructor(e){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lf,this.fragmentShader=Nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ai(e.uniforms),this.uniformsGroups=Pf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ve().fromArray(i.value);break;case"v3":this.uniforms[n].value=new H().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Et().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Be().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class $s extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class il extends hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class sl extends hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ji(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Lr(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Ri{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class rl extends Ri{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(n-t)/(i-t),g=f*f,x=g*f,p=-u*x+2*u*g-u*f,m=(1+u)*x+(-1.5-2*u)*g+(-.5+u)*f+1,b=(-1-d)*x+(1.5+d)*g+.5*f,E=d*x-d*g;for(let M=0;M!==a;++M)s[M]=p*r[c+M]+m*r[l+M]+b*r[o+M]+E*r[h+M];return s}}class al extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let u=0;u!==a;++u)s[u]=r[l+u]*h+r[o+u]*c;return s}}class ol extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ll extends Ri{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let f=(n-t)/(i-t),g=1-f;for(let x=0;x!==a;++x)s[x]=r[l+x]*g+r[o+x]*f;return s}let u=a*2,d=e-1;for(let f=0;f!==a;++f){let g=r[l+f],x=r[o+f],p=d*u+f*2,m=h[p],b=h[p+1],E=e*u+f*2,M=c[E],w=c[E+1],A=Uf(n,t,m,M,i);s[f]=ou(A,g,b,w,x)}return s}}function ou(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Df(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Uf(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=ou(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=Df(r,t,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class un{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ji(t,this.TimeBufferType),this.values=Ji(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ji(e.times,Array),values:Ji(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Lr(e.settings))n.settings={inTangents:Ji(e.settings.inTangents,Array),outTangents:Ji(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ll(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Lr(this.settings))eh(this.settings.inTangents,e),eh(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Lr(this.settings))th(this.settings.inTangents,e),th(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Ue("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Ue("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Ue("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){Ue("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if($d(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Ue("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,u=h-n,d=h+n;for(let f=0;f!==n;++f){let g=t[h+f];if(g!==t[u+f]||g!==t[d+f]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Lr(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function eh(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function th(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=2301;class Ci extends un{constructor(e,t,n){super(e,t,n)}}Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=2300;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;class cl extends un{constructor(e,t,n,i){super(e,t,n,i)}}cl.prototype.ValueTypeName="color";class hl extends un{constructor(e,t,n,i){super(e,t,n,i)}}hl.prototype.ValueTypeName="number";class ul extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Sn.slerpFlat(s,0,r,l-a,r,l,o);return s}}class na extends un{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}}na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;class Ii extends un{constructor(e,t,n){super(e,t,n)}}Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=2300;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;class dl extends un{constructor(e,t,n,i){super(e,t,n,i)}}dl.prototype.ValueTypeName="vector";class fl{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],f=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var lu=new fl;class pl{constructor(e){if(this.manager=e!==void 0?e:lu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=new H,Dr=new Sn,wn=new H;class ia extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Nr,Dr,wn),wn.x===1&&wn.y===1&&wn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Nr,Dr,wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){if(super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Nr,Dr,wn),wn.x===1&&wn.y===1&&wn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Nr,Dr,wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var ni=new H,nh=new Ve,ih=new Ve;class Kt extends ia{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ns*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,nh,ih),t.subVectors(ih,nh)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Js extends ia{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}var Ki=-90,ji=1;class Ks extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Kt(Ki,ji,e,t);i.layers=this.layers,this.add(i);let s=new Kt(Ki,ji,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Ki,ji,e,t);r.layers=this.layers,this.add(r);let a=new Kt(Ki,ji,e,t);a.layers=this.layers,this.add(a);let o=new Kt(Ki,ji,e,t);o.layers=this.layers,this.add(o);let l=new Kt(Ki,ji,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;if(e.isWebGLRenderer===!0)x=e.state.buffers.depth.getReversed();else x=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),x&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,u,d),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class ml extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class sa{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){if(this._document=e,e.hidden!==void 0)this._pageVisibilityHandler=Ff.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1)}disconnect(){if(this._pageVisibilityHandler!==null)this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null;this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){if(this._pageVisibilityHandler!==null&&this._document.hidden===!0)this._delta=0;else this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta;return this}}function Ff(){if(this._document.hidden===!1)this.reset()}var gl="\\[\\]\\.:\\/",Of=new RegExp("["+gl+"]","g"),_l="[^"+gl+"]",Bf="[^"+gl.replace("\\.","")+"]",zf=/((?:WC+[\/:])*)/.source.replace("WC",_l),kf=/(WCOD+)?/.source.replace("WCOD",Bf),Gf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_l),Hf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_l),Wf=new RegExp("^"+zf+kf+Gf+Hf+"$"),Vf=["material","materials","bones","map"];class cu{constructor(e,t,n){let i=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ht{constructor(e,t,n){this.path=t,this.parsedPath=n||ht.parseTrackName(t),this.node=ht.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new ht(e,t,n);else return new ht.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Of,"")}static parseTrackName(e){let t=Wf.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Vf.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=ht.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ht.Composite=cu;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ov=new Float32Array(1);class hu{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function xl(e,t,n,i){let s=Xf(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Xf(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)De("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function Lu(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Kf(e){let t=new WeakMap;function n(o,l){let{array:c,usage:h}=o,u=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=e.HALF_FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute)f=e.HALF_FLOAT;else f=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=e.SHORT;else if(c instanceof Uint32Array)f=e.UNSIGNED_INT;else if(c instanceof Int32Array)f=e.INT;else if(c instanceof Int8Array)f=e.BYTE;else if(c instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let{array:h,updateRanges:u}=l;if(e.bindBuffer(c,o),u.length===0)e.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];if(x.start<=g.start+g.count+1)g.count=Math.max(g.count,x.start+x.count-g.start);else++d,u[d]=x}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];e.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=t.get(o);if(l)e.deleteBuffer(l.buffer),t.delete(o)}function a(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let h=t.get(o);if(!h||h.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qf=`#ifdef USE_ALPHAHASH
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
#endif`,ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ap=`#ifdef USE_BATCHING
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
#endif`,op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,up=`#ifdef USE_IRIDESCENCE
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
#endif`,dp=`#ifdef USE_BUMPMAP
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mp=`#define PI 3.141592653589793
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
} // validated`,Sp=`vec3 transformedNormal = objectNormal;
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
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Wp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zp=`PhysicalMaterial material;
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
#endif`,$p=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Jp=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,om=`#if defined( USE_POINTS_UV )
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
#endif`,lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,um=`#if defined( USE_MORPHCOLORS )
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
#endif`,dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`#ifdef USE_MORPHTARGETS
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
#endif`,pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ym=`#ifdef USE_NORMALMAP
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
#endif`,Mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fm=`float getShadowMask() {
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
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jm=`uniform sampler2D t2D;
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`#include <common>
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
}`,sg=`#if DEPTH_PACKING == 3200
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
}`,rg=`#define DISTANCE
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
}`,ag=`#define DISTANCE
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`uniform float scale;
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,dg=`uniform vec3 diffuse;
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
}`,fg=`#define LAMBERT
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define MATCAP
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
}`,gg=`#define MATCAP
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
}`,_g=`#define NORMAL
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
}`,xg=`#define NORMAL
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
}`,vg=`#define PHONG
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
}`,yg=`#define PHONG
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
}`,Mg=`#define STANDARD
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
}`,Sg=`#define STANDARD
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
}`,bg=`#define TOON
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
}`,Eg=`#define TOON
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
}`,wg=`uniform float size;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Rg=`uniform vec3 color;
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
}`,Cg=`uniform float rotation;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:jf,alphahash_pars_fragment:Qf,alphamap_fragment:ep,alphamap_pars_fragment:tp,alphatest_fragment:np,alphatest_pars_fragment:ip,aomap_fragment:sp,aomap_pars_fragment:rp,batching_pars_vertex:ap,batching_vertex:op,begin_vertex:lp,beginnormal_vertex:cp,bsdfs:hp,iridescence_fragment:up,bumpmap_pars_fragment:dp,clipping_planes_fragment:fp,clipping_planes_pars_fragment:pp,clipping_planes_pars_vertex:mp,clipping_planes_vertex:gp,color_fragment:_p,color_pars_fragment:xp,color_pars_vertex:vp,color_vertex:yp,common:Mp,defaultnormal_vertex:Sp,displacementmap_pars_vertex:bp,displacementmap_vertex:Ep,emissivemap_fragment:wp,emissivemap_pars_fragment:Tp,colorspace_fragment:Ap,colorspace_pars_fragment:Rp,envmap_fragment:Cp,envmap_common_pars_fragment:Ip,envmap_pars_fragment:Pp,envmap_pars_vertex:Lp,envmap_physical_pars_fragment:Wp,envmap_vertex:Np,fog_vertex:Dp,fog_pars_vertex:Up,fog_fragment:Fp,fog_pars_fragment:Op,gradientmap_pars_fragment:Bp,lightmap_pars_fragment:zp,lights_lambert_fragment:kp,lights_lambert_pars_fragment:Gp,lights_pars_begin:Hp,lights_toon_fragment:Vp,lights_toon_pars_fragment:Xp,lights_phong_fragment:qp,lights_phong_pars_fragment:Yp,lights_physical_fragment:Zp,lights_physical_pars_fragment:$p,lights_fragment_begin:Jp,lights_fragment_maps:Kp,lights_fragment_end:jp,lightprobes_pars_fragment:Qp,logdepthbuf_fragment:em,logdepthbuf_pars_fragment:tm,logdepthbuf_pars_vertex:nm,logdepthbuf_vertex:im,map_fragment:sm,map_pars_fragment:rm,map_particle_fragment:am,map_particle_pars_fragment:om,metalnessmap_fragment:lm,metalnessmap_pars_fragment:cm,morphinstance_vertex:hm,morphcolor_vertex:um,morphnormal_vertex:dm,morphtarget_pars_vertex:fm,morphtarget_vertex:pm,normal_fragment_begin:mm,normal_fragment_maps:gm,normal_pars_fragment:_m,normal_pars_vertex:xm,normal_vertex:vm,normalmap_pars_fragment:ym,clearcoat_normal_fragment_begin:Mm,clearcoat_normal_fragment_maps:Sm,clearcoat_pars_fragment:bm,iridescence_pars_fragment:Em,opaque_fragment:wm,packing:Tm,premultiplied_alpha_fragment:Am,project_vertex:Rm,dithering_fragment:Cm,dithering_pars_fragment:Im,roughnessmap_fragment:Pm,roughnessmap_pars_fragment:Lm,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:Dm,shadowmap_vertex:Um,shadowmask_pars_fragment:Fm,skinbase_vertex:Om,skinning_pars_vertex:Bm,skinning_vertex:zm,skinnormal_vertex:km,specularmap_fragment:Gm,specularmap_pars_fragment:Hm,tonemapping_fragment:Wm,tonemapping_pars_fragment:Vm,transmission_fragment:Xm,transmission_pars_fragment:qm,uv_pars_fragment:Ym,uv_pars_vertex:Zm,uv_vertex:$m,worldpos_vertex:Jm,background_vert:Km,background_frag:jm,backgroundCube_vert:Qm,backgroundCube_frag:eg,cube_vert:tg,cube_frag:ng,depth_vert:ig,depth_frag:sg,distance_vert:rg,distance_frag:ag,equirect_vert:og,equirect_frag:lg,linedashed_vert:cg,linedashed_frag:hg,meshbasic_vert:ug,meshbasic_frag:dg,meshlambert_vert:fg,meshlambert_frag:pg,meshmatcap_vert:mg,meshmatcap_frag:gg,meshnormal_vert:_g,meshnormal_frag:xg,meshphong_vert:vg,meshphong_frag:yg,meshphysical_vert:Mg,meshphysical_frag:Sg,meshtoon_vert:bg,meshtoon_frag:Eg,points_vert:wg,points_frag:Tg,shadow_vert:Ag,shadow_frag:Rg,sprite_vert:Cg,sprite_frag:Ig},pe={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},In={basic:{uniforms:Yt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Yt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Yt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Yt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Yt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Yt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Yt([pe.points,pe.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Yt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Yt([pe.common,pe.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Yt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Yt([pe.sprite,pe.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:Yt([pe.common,pe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:Yt([pe.lights,pe.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};In.physical={uniforms:Yt([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var ra={r:0,b:0,g:0},Pg=new ut,Nu=new Be;Nu.set(-1,0,0,0,1,0,0,0,1);function Lg(e,t,n,i,s,r){let a=new Oe(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(b){let E=b.isScene===!0?b.background:null;if(E&&E.isTexture){let M=b.backgroundBlurriness>0;E=t.get(E,M)}return E}function g(b){let E=!1,M=f(b);if(M===null)p(a,o);else if(M&&M.isColor)p(M,1),E=!0;let w=e.xr.getEnvironmentBlendMode();if(w==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(w==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||E)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function x(b,E){let M=f(E);if(M&&M.isCubeTexture){if(c===void 0)c=new Gt(new Pt(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:Ai(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Pg.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Nu);if(c.material.toneMapped=$e.getTransfer(M.colorSpace)!==dt,h!==M||u!==M.version||d!==e.toneMapping)c.material.needsUpdate=!0,h=M,u=M.version,d=e.toneMapping;c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)}else if(M&&M.isTexture){if(l===void 0)l=new Gt(new St(2,2),new Zt({name:"BackgroundMaterial",uniforms:Ai(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=$e.getTransfer(M.colorSpace)!==dt,M.matrixAutoUpdate===!0)M.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(M.matrix),h!==M||u!==M.version||d!==e.toneMapping)l.material.needsUpdate=!0,h=M,u=M.version,d=e.toneMapping;l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)}}function p(b,E){b.getRGB(ra,nl(e)),n.buffers.color.setClear(ra.r,ra.g,ra.b,E,r)}function m(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0}return{getClearColor:function(){return a},setClearColor:function(b,E=1){a.set(b),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,p(a,o)},render:g,addToRenderList:x,dispose:m}}function Ng(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(R,U,J,C,q){let K=!1,O=u(R,C,J,U);if(r!==O)r=O,c(r.object);if(K=f(R,C,J,q),K)g(R,C,J,q);if(q!==null)t.update(q,e.ELEMENT_ARRAY_BUFFER);if(K||a){if(a=!1,M(R,U,J,C),q!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(q).buffer)}}function l(){return e.createVertexArray()}function c(R){return e.bindVertexArray(R)}function h(R){return e.deleteVertexArray(R)}function u(R,U,J,C){let q=C.wireframe===!0,K=i[U.id];if(K===void 0)K={},i[U.id]=K;let O=R.isInstancedMesh===!0?R.id:0,P=K[O];if(P===void 0)P={},K[O]=P;let B=P[J.id];if(B===void 0)B={},P[J.id]=B;let W=B[q];if(W===void 0)W=d(l()),B[q]=W;return W}function d(R){let U=[],J=[],C=[];for(let q=0;q<n;q++)U[q]=0,J[q]=0,C[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:J,attributeDivisors:C,object:R,attributes:{},index:null}}function f(R,U,J,C){let q=r.attributes,K=U.attributes,O=0,P=J.getAttributes();for(let B in P)if(P[B].location>=0){let ee=q[B],le=K[B];if(le===void 0){if(B==="instanceMatrix"&&R.instanceMatrix)le=R.instanceMatrix;if(B==="instanceColor"&&R.instanceColor)le=R.instanceColor}if(ee===void 0)return!0;if(ee.attribute!==le)return!0;if(le&&ee.data!==le.data)return!0;O++}if(r.attributesNum!==O)return!0;if(r.index!==C)return!0;return!1}function g(R,U,J,C){let q={},K=U.attributes,O=0,P=J.getAttributes();for(let B in P)if(P[B].location>=0){let ee=K[B];if(ee===void 0){if(B==="instanceMatrix"&&R.instanceMatrix)ee=R.instanceMatrix;if(B==="instanceColor"&&R.instanceColor)ee=R.instanceColor}let le={};if(le.attribute=ee,ee&&ee.data)le.data=ee.data;q[B]=le,O++}r.attributes=q,r.attributesNum=O,r.index=C}function x(){let R=r.newAttributes;for(let U=0,J=R.length;U<J;U++)R[U]=0}function p(R){m(R,0)}function m(R,U){let J=r.newAttributes,C=r.enabledAttributes,q=r.attributeDivisors;if(J[R]=1,C[R]===0)e.enableVertexAttribArray(R),C[R]=1;if(q[R]!==U)e.vertexAttribDivisor(R,U),q[R]=U}function b(){let R=r.newAttributes,U=r.enabledAttributes;for(let J=0,C=U.length;J<C;J++)if(U[J]!==R[J])e.disableVertexAttribArray(J),U[J]=0}function E(R,U,J,C,q,K,O){if(O===!0)e.vertexAttribIPointer(R,U,J,q,K);else e.vertexAttribPointer(R,U,J,C,q,K)}function M(R,U,J,C){x();let q=C.attributes,K=J.getAttributes(),O=U.defaultAttributeValues;for(let P in K){let B=K[P];if(B.location>=0){let W=q[P];if(W===void 0){if(P==="instanceMatrix"&&R.instanceMatrix)W=R.instanceMatrix;if(P==="instanceColor"&&R.instanceColor)W=R.instanceColor}if(W!==void 0){let ee=W.normalized,le=W.itemSize,Y=t.get(W);if(Y===void 0)continue;let{buffer:ne,type:ve,bytesPerElement:ye}=Y,Se=ve===e.INT||ve===e.UNSIGNED_INT||W.gpuType===io;if(W.isInterleavedBufferAttribute){let _e=W.data,qe=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Fe=W.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Le=0;Le<B.locationSize;Le++)m(B.location+Le,_e.meshPerAttribute);if(R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0)C._maxInstanceCount=_e.meshPerAttribute*_e.count}else for(let Le=0;Le<B.locationSize;Le++)p(B.location+Le);e.bindBuffer(e.ARRAY_BUFFER,ne);for(let Le=0;Le<B.locationSize;Le++)E(B.location+Le,le/B.locationSize,ve,ee,qe*ye,(Fe+le/B.locationSize*Le)*ye,Se)}else{if(W.isInstancedBufferAttribute){for(let _e=0;_e<B.locationSize;_e++)m(B.location+_e,W.meshPerAttribute);if(R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0)C._maxInstanceCount=W.meshPerAttribute*W.count}else for(let _e=0;_e<B.locationSize;_e++)p(B.location+_e);e.bindBuffer(e.ARRAY_BUFFER,ne);for(let _e=0;_e<B.locationSize;_e++)E(B.location+_e,le/B.locationSize,ve,ee,le*ye,le/B.locationSize*_e*ye,Se)}}else if(O!==void 0){let ee=O[P];if(ee!==void 0)switch(ee.length){case 2:e.vertexAttrib2fv(B.location,ee);break;case 3:e.vertexAttrib3fv(B.location,ee);break;case 4:e.vertexAttrib4fv(B.location,ee);break;default:e.vertexAttrib1fv(B.location,ee)}}}}b()}function w(){I();for(let R in i){let U=i[R];for(let J in U){let C=U[J];for(let q in C){let K=C[q];for(let O in K)h(K[O].object),delete K[O];delete C[q]}}delete i[R]}}function A(R){if(i[R.id]===void 0)return;let U=i[R.id];for(let J in U){let C=U[J];for(let q in C){let K=C[q];for(let O in K)h(K[O].object),delete K[O];delete C[q]}}delete i[R.id]}function _(R){for(let U in i){let J=i[U];for(let C in J){let q=J[C];if(q[R.id]===void 0)continue;let K=q[R.id];for(let O in K)h(K[O].object),delete K[O];delete q[R.id]}}}function y(R){for(let U in i){let J=i[U],C=R.isInstancedMesh===!0?R.id:0,q=J[C];if(q===void 0)continue;for(let K in q){let O=q[K];for(let P in O)h(O[P].object),delete O[P];delete q[K]}if(delete J[C],Object.keys(J).length===0)delete i[U]}}function I(){if(F(),a=!0,r===s)return;r=s,c(r.object)}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:F,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:b}}function Dg(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ug(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){if(_!==Hn&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(_){let y=_===hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(_!==Mn&&_!==Gn&&!y&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(_){if(_==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";_="mediump"}if(_==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)De("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:M,maxSamples:w,samples:A}}function Fg(e){let t=this,n=null,i=0,s=!1,r=!1,a=new Tn,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let{clippingPlanes:g,clipIntersection:x,clipShadows:p}=u,m=e.get(u);if(!s||g===null||g.length===0||r&&!p)if(r)h(null);else c();else{let b=r?0:i,E=b*4,M=m.clippingState||null;l.value=M,M=h(g,d,E,f);for(let w=0;w!==E;++w)M[w]=n[w];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,b=d.matrixWorldInverse;if(o.getNormalMatrix(b),p===null||p.length<m)p=new Float32Array(m);for(let E=0,M=f;E!==x;++E,M+=4)a.copy(u[E]).applyMatrix4(b,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}class la extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Qr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Pt(5,5,5),s=new Zt({name:"CubemapFromEquirect",uniforms:Ai(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:vn});s.uniforms.tEquirect.value=t;let r=new Gt(i,s),a=t.minFilter;if(t.minFilter===ii)t.minFilter=cn;return new Ks(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}var uu=256,Og=3,Bg=20,Du=256,Uu=16,zg=3,kg=new H,Gg=new Oe;class oa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ks(1,10,null),this._boxMesh=new Gt(new Pt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:r=256,position:a=kg}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:f}=o,g=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,g===null)e.background=o.getClearColor(Gg);let x=new Ks(n,i,c);if(x.position.copy(a),x.update(o,e),o.autoClear=h,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=f,e.background=g,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=pu(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=fu(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(uu,Jo(e))}_fromTexture(e,t){if(e.mapping===Gs||e.mapping===os)this._setSize(e.image.length===0?uu:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=du(e,!1,!1),n=Math.log2(e)-Og;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=du(t,!0,e)}return this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;if(e.mapping===Gs||e.mapping===os){if(this._cubemapMaterial===null)this._cubemapMaterial=pu();t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=fu();t=this._equirectMaterial}t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Hg(),this._integrationMaterial=Wg();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Uu);for(let r=0;r<=n;r++){let a=oa.lodToRoughness(r,n);if(r>n-zg)s.roughness.value=a,this._renderCube(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+.5*Math.log2(6/(Du*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=o,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=Vg();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}}function du(e,t,n){return new la(e,{minFilter:ii,generateMipmaps:t,type:hn,colorSpace:Go,depthBuffer:n})}function tr(e,t,n){return new Zt({name:e,uniforms:t,vertexShader:Ye.cube_vert,fragmentShader:n,side:en,blending:vn,depthTest:!1,depthWrite:!1})}function Hg(){return tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Du}u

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
	`)}function Wg(){return tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uu}},`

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
	`)}function Vg(){return tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bg}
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
	`)}function fu(){return tr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pu(){return tr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xg(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,f=!1){if(d===null||d===void 0)return null;if(f)return a(d);return r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ur||f===Fr)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new la(g.height);return x.fromEquirectangularTexture(e,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Ur||f===Fr,x=f===Gs||f===os;if(g||x){let p=n.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m){if(i===null)i=new oa(e);return p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),p.texture}else if(p!==void 0)return p.texture;else{let b=d.image;if(g&&b&&b.height>0||x&&b&&l(b)){if(i===null)i=new oa(e);return p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),d.addEventListener("dispose",h),p.texture}else return null}}}return d}function o(d,f){if(f===Ur)d.mapping=Gs;else if(f===Fr)d.mapping=os;return d}function l(d){let f=0,g=6;for(let x=0;x<g;x++)if(d[x]!==void 0)f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);if(g!==void 0)t.delete(f),g.dispose()}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=n.get(f);if(g!==void 0)n.delete(f),g.dispose()}function u(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function qg(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)As("WebGLRenderer: "+i+" extension not supported.");return s}}}function Yg(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((g)=>delete s[g]);function o(g){l(g.target)}function l(g){if(g.index!==null)t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);if(x)t.remove(x),r.delete(g);if(i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0)delete g._maxInstanceCount;n.memory.geometries--}function c(g,x){if(s[x.id]!==void 0)return x;return x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++,x}function h(g){let x=g.attributes;for(let p in x)t.update(x[p],e.ARRAY_BUFFER)}function u(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let b=x!==null?x.array.length:p.array.length/3-1,M=new(p.count>=65535?$r:Zr)(Math.ceil(b/3)*6,1),w=M.array;if(x!==null){let _=x.array;m=x.version;for(let y=0,I=0;y<b;y+=3){let F=_[y+0],R=_[y+1],U=_[y+2];w[I++]=F,w[I++]=R,w[I++]=R,w[I++]=U,w[I++]=U,w[I++]=F}}else{m=p.version;for(let _=0,y=0;_<b;_+=3){let I=_+0,F=_+1,R=_+2;w[y++]=I,w[y++]=F,w[y++]=F,w[y++]=R,w[y++]=R,w[y++]=I}}M.version=m;let A=r.get(g);if(A)t.remove(A);r.set(g,M)}function d(g){let x=r.get(g);if(x){let p=g.index;if(p!==null){if(x.version<p.version)u(g)}}else u(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();if(x!==void 0)l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Zg(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){e.drawElements(i,d,r,u*a),n.update(d,i,1)}function c(u,d,f){if(f===0)return;e.drawElementsInstanced(i,d,r,u*a,f),n.update(d,i,f)}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];n.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $g(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Jg(e,t,n){let i=new WeakMap,s=new Et;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let I=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",I)};if(d!==void 0)d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],E=0;if(f===!0)E=1;if(g===!0)E=2;if(x===!0)E=3;let M=o.attributes.position.count*E,w=1;if(M>t.maxTextureSize)w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize;let A=new Float32Array(M*w*4*u),_=new Xr(A,M,w,u);_.type=Gn,_.needsUpdate=!0;let y=E*4;for(let F=0;F<u;F++){let R=p[F],U=m[F],J=b[F],C=M*w*4*F;for(let q=0;q<R.count;q++){let K=q*y;if(f===!0)s.fromBufferAttribute(R,q),A[C+K+0]=s.x,A[C+K+1]=s.y,A[C+K+2]=s.z,A[C+K+3]=0;if(g===!0)s.fromBufferAttribute(U,q),A[C+K+4]=s.x,A[C+K+5]=s.y,A[C+K+6]=s.z,A[C+K+7]=0;if(x===!0)s.fromBufferAttribute(J,q),A[C+K+8]=s.x,A[C+K+9]=s.y,A[C+K+10]=s.z,A[C+K+11]=J.itemSize===4?s.w:1}}d={count:u,texture:_,size:new Ve(M,w)},i.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function Kg(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h)t.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let f=c.skeleton;if(r.get(f)!==h)f.update(),r.set(f,h)}return d}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var jg={[Ds]:"LINEAR_TONE_MAPPING",[Us]:"REINHARD_TONE_MAPPING",[Fs]:"CINEON_TONE_MAPPING",[Os]:"ACES_FILMIC_TONE_MAPPING",[zs]:"AGX_TONE_MAPPING",[ks]:"NEUTRAL_TONE_MAPPING",[Bs]:"CUSTOM_TONE_MAPPING"};function Qg(e,t,n,i,s,r){let a=new zt(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Jt;h.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new vt([0,2,0,0,2,0],2));let u=new $s({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Gt(h,u),f=new Js(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,b=null,E=[],M=!1;this.setSize=function(w,A){if(a.setSize(w,A),o!==null)o.setSize(w,A);if(l!==null)l.setSize(w,A);for(let _=0;_<E.length;_++){let y=E[_];if(y.setSize)y.setSize(w,A)}},this.setEffects=function(w){E=w,M=E.length>0&&E[0].isRenderPass===!0;let{width:A,height:_}=a;if(E.length>0&&o===null)o=new zt(A,_,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new zt(A,_,{type:hn,depthBuffer:!1,stencilBuffer:!1});let y=s===!0&&E.some((I)=>I.needsDepthTexture===!0);if(y!==(a.depthTexture!==null)){if(y===!0&&c===null){if(c=new ai(A,_),r===!0)c.format=ri,c.type=Mi}a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y}for(let I=0;I<E.length;I++){let F=E[I];if(F.setSize)F.setSize(A,_);if(y&&F.needsDepthTexture===!0&&F.setDepthTexture)F.setDepthTexture(c)}},this.begin=function(w,A){if(p)return!1;if(w.toneMapping===ln&&E.length===0)return!1;if(b=A,A!==null){let{width:_,height:y}=A;if(a.width!==_||a.height!==y)this.setSize(_,y)}if(M===!1)w.setRenderTarget(a);return m=w.toneMapping,w.toneMapping=ln,!0},this.hasRenderPass=function(){return M},this.end=function(w,A){w.toneMapping=m,p=!0;let _=a,y=o;for(let I=0;I<E.length;I++){let F=E[I];if(F.enabled===!1)continue;if(F.render(w,y,_,A),F.needsSwap!==!1)_=y,y=y===o?l:o}if(g!==w.outputColorSpace||x!==w.toneMapping){if(g=w.outputColorSpace,x=w.toneMapping,u.defines={},$e.getTransfer(g)===dt)u.defines.SRGB_TRANSFER="";let I=jg[x];if(I)u.defines[I]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(b),w.render(d,f),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();h.dispose(),u.dispose()}}var Fu=new qt,Ou=new ai(1,1),Bu=new ea(1),zu=new Xr,ku=new el,Gu=new Qr,mu=[],gu=[],_u=new Float32Array(16),xu=new Float32Array(9),vu=new Float32Array(4);function ds(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=mu[s];if(r===void 0)r=new Float32Array(s),mu[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Lt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Nt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function ca(e,t){let n=gu[t];if(n===void 0)n=new Int32Array(t),gu[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function e0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function t0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Lt(n,t))return;e.uniform2fv(this.addr,t),Nt(n,t)}}function n0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Lt(n,t))return;e.uniform3fv(this.addr,t),Nt(n,t)}}function i0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Lt(n,t))return;e.uniform4fv(this.addr,t),Nt(n,t)}}function s0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Lt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Nt(n,t)}else{if(Lt(n,i))return;vu.set(i),e.uniformMatrix2fv(this.addr,!1,vu),Nt(n,i)}}function r0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Lt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Nt(n,t)}else{if(Lt(n,i))return;xu.set(i),e.uniformMatrix3fv(this.addr,!1,xu),Nt(n,i)}}function a0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Lt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Nt(n,t)}else{if(Lt(n,i))return;_u.set(i),e.uniformMatrix4fv(this.addr,!1,_u),Nt(n,i)}}function o0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function l0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Lt(n,t))return;e.uniform2iv(this.addr,t),Nt(n,t)}}function c0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Lt(n,t))return;e.uniform3iv(this.addr,t),Nt(n,t)}}function h0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Lt(n,t))return;e.uniform4iv(this.addr,t),Nt(n,t)}}function u0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function d0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Lt(n,t))return;e.uniform2uiv(this.addr,t),Nt(n,t)}}function f0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Lt(n,t))return;e.uniform3uiv(this.addr,t),Nt(n,t)}}function p0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Lt(n,t))return;e.uniform4uiv(this.addr,t),Nt(n,t)}}function ha(e){if(e.version===0)e.compareFunction=Xo,e.needsUpdate=!0;return e}function m0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=ha(Ou);else r=Fu;n.setTexture2D(t||r,s)}function g0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||ku,s)}function _0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=ha(Bu);else r=Gu;n.setTextureCube(t||r,s)}function x0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||zu,s)}function v0(e){switch(e){case 5126:return e0;case 35664:return t0;case 35665:return n0;case 35666:return i0;case 35674:return s0;case 35675:return r0;case 35676:return a0;case 5124:case 35670:return o0;case 35667:case 35671:return l0;case 35668:case 35672:return c0;case 35669:case 35673:return h0;case 5125:return u0;case 36294:return d0;case 36295:return f0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return _0;case 36289:case 36303:case 36311:case 36292:return x0}}function y0(e,t){e.uniform1fv(this.addr,t)}function M0(e,t){let n=ds(t,this.size,2);e.uniform2fv(this.addr,n)}function S0(e,t){let n=ds(t,this.size,3);e.uniform3fv(this.addr,n)}function b0(e,t){let n=ds(t,this.size,4);e.uniform4fv(this.addr,n)}function E0(e,t){let n=ds(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function w0(e,t){let n=ds(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function T0(e,t){let n=ds(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function A0(e,t){e.uniform1iv(this.addr,t)}function R0(e,t){e.uniform2iv(this.addr,t)}function C0(e,t){e.uniform3iv(this.addr,t)}function I0(e,t){e.uniform4iv(this.addr,t)}function P0(e,t){e.uniform1uiv(this.addr,t)}function L0(e,t){e.uniform2uiv(this.addr,t)}function N0(e,t){e.uniform3uiv(this.addr,t)}function D0(e,t){e.uniform4uiv(this.addr,t)}function U0(e,t,n){let i=this.cache,s=t.length,r=ca(n,s);if(!Lt(i,r))e.uniform1iv(this.addr,r),Nt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=ha(Ou);else a=Fu;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function F0(e,t,n){let i=this.cache,s=t.length,r=ca(n,s);if(!Lt(i,r))e.uniform1iv(this.addr,r),Nt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||ku,r[a])}function O0(e,t,n){let i=this.cache,s=t.length,r=ca(n,s);if(!Lt(i,r))e.uniform1iv(this.addr,r),Nt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=ha(Bu);else a=Gu;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function B0(e,t,n){let i=this.cache,s=t.length,r=ca(n,s);if(!Lt(i,r))e.uniform1iv(this.addr,r),Nt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||zu,r[a])}function z0(e){switch(e){case 5126:return y0;case 35664:return M0;case 35665:return S0;case 35666:return b0;case 35674:return E0;case 35675:return w0;case 35676:return T0;case 5124:case 35670:return A0;case 35667:case 35671:return R0;case 35668:case 35672:return C0;case 35669:case 35673:return I0;case 5125:return P0;case 36294:return L0;case 36295:return N0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return B0}}class Hu{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=v0(t.type)}}class Wu{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z0(t.type)}}class Vu{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var vl=/(\w+)(\])?(\[|\.)?/g;function yu(e,t){e.seq.push(t),e.map[t.id]=t}function k0(e,t,n){let i=e.name,s=i.length;vl.lastIndex=0;while(!0){let r=vl.exec(i),a=vl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){yu(n,c===void 0?new Hu(o,e,t):new Wu(o,e,t));break}else{let u=n.map[o];if(u===void 0)u=new Vu(o),yu(n,u);n=u}}}class er{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);k0(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Mu(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var G0=37297,H0=0;function W0(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Su=new Be;function V0(e){$e._getMatrix(Su,$e.workingColorSpace,e);let t=`mat3( ${Su.elements.map((n)=>n.toFixed(4))} )`;switch($e.getTransfer(e)){case Ho:return[t,"LinearTransferOETF"];case dt:return[t,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function bu(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+W0(e.getShaderSource(t),o)}else return r}function X0(e,t){let n=V0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var q0={[Ds]:"Linear",[Us]:"Reinhard",[Fs]:"Cineon",[Os]:"ACESFilmic",[zs]:"AgX",[ks]:"Neutral",[Bs]:"Custom"};function Y0(e,t){let n=q0[t];if(n===void 0)return De("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var aa=new H;function Z0(){$e.getLuminanceCoefficients(aa);let e=aa.x.toFixed(4),t=aa.y.toFixed(4),n=aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function $0(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function J0(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function K0(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Qs(e){return e!==""}function Eu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var j0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(e){return e.replace(j0,Q0)}function Q0(e,t){let n=Ye[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ml(n)}var e_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tu(e){return e.replace(e_,t_)}function t_(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Au(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;if(e.precision==="highp")t+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")t+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")t+=`
#define LOW_PRECISION`;return t}var n_={[Ls]:"SHADOWMAP_TYPE_PCF",[ss]:"SHADOWMAP_TYPE_VSM"};function i_(e){return n_[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var s_={[os]:"ENVMAP_MODE_REFRACTION"};function r_(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return s_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var a_={[Uh]:"ENVMAP_BLENDING_MULTIPLY",[Fh]:"ENVMAP_BLENDING_MIX",[Oh]:"ENVMAP_BLENDING_ADD"};function o_(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return a_[e.combine]||"ENVMAP_BLENDING_NONE"}function l_(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=i_(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=r_(n),u=o_(n),d=$0(n),f=J0(r),g=s.createProgram(),x,p,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Qs).join(`
`),x.length>0)x+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Qs).join(`
`),p.length>0)p+=`
`}else x=[Au(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),p=[Au(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ln?"#define TONE_MAPPING":"",n.toneMapping!==ln?Ye.tonemapping_pars_fragment:"",n.toneMapping!==ln?Y0("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,X0("linearToOutputTexel",n.outputColorSpace),Z0(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Qs).join(`
`);if(a=Ml(a),a=Eu(a,n),a=wu(a,n),o=Ml(o),o=Eu(o,n),o=wu(o,n),a=Tu(a),o=Tu(o),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",n.glslVersion===qo?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===qo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let b=m+x+a,E=m+p+o,M=Mu(s,s.VERTEX_SHADER,b),w=Mu(s,s.FRAGMENT_SHADER,E);if(s.attachShader(g,M),s.attachShader(g,w),n.index0AttributeName!==void 0)s.bindAttribLocation(g,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(g,0,"position");s.linkProgram(g);function A(F){if(e.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(M)||"",J=s.getShaderInfoLog(w)||"",C=R.trim(),q=U.trim(),K=J.trim(),O=!0,P=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,g,M,w);else{let B=bu(s,M,"vertex"),W=bu(s,w,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+C+`
`+B+`
`+W)}else if(C!=="")De("WebGLProgram: Program Info Log:",C);else if(q===""||K==="")P=!1;if(P)F.diagnostics={runnable:O,programLog:C,vertexShader:{log:q,prefix:x},fragmentShader:{log:K,prefix:p}}}s.deleteShader(M),s.deleteShader(w),_=new er(s,g),y=K0(s,g)}let _;this.getUniforms=function(){if(_===void 0)A(this);return _};let y;this.getAttributes=function(){if(y===void 0)A(this);return y};let I=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(I===!1)I=s.getProgramParameter(g,G0);return I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=H0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}var c_=0;class Xu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new qu(e),t.set(e,n);return n}}class qu{constructor(e){this.id=c_++,this.code=e,this.usedTimes=0}}function h_(e){return e===Si||e===Wr||e===Vr}function u_(e,t,n,i,s,r){let a=new qr,o=new Xu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){if(l.add(_),_===0)return"uv";return`uv${_}`}function g(_,y,I,F,R,U){let J=F.fog,C=R.geometry,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?F.environment:null,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=t.get(_.envMap||q,K),P=d[_.type],B=i.precision;if(_.precision!==null){if(B=i.getMaxPrecision(_.precision),B!==_.precision)De("WebGLProgram.getParameters:",_.precision,"not supported, using",B,"instead.")}let W=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ee=W!==void 0?W.length:0,le=0;if(C.morphAttributes.position!==void 0)le=1;if(C.morphAttributes.normal!==void 0)le=2;if(C.morphAttributes.color!==void 0)le=3;let Y,ne,ve,ye;if(P){let ge=In[P];Y=ge.vertexShader,ne=ge.fragmentShader}else{Y=_.vertexShader,ne=_.fragmentShader;let ge=o.getVertexShaderStage(_),pt=o.getFragmentShaderStage(_);o.update(_,ge,pt),ve=ge.id,ye=pt.id}let Se=e.getRenderTarget(),_e=e.state.buffers.depth.getReversed(),qe=R.isInstancedMesh===!0,Fe=R.isBatchedMesh===!0,Le=!!_.map,rt=!!_.matcap,ke=!!O,ft=ke&&O.isPMREMTexture===!0,He=!!_.aoMap,gt=!!_.lightMap,Ze=!!_.bumpMap&&_.wireframe===!1,ct=!!_.normalMap,xt=!!_.displacementMap,yt=!!_.emissiveMap,wt=!!_.metalnessMap,Dt=!!_.roughnessMap,D=_.anisotropy>0,It=_.clearcoat>0,et=_.diffuseRoughness>0,bt=_.dispersion>0,ue=_.retroreflectivity>0,at=_.iridescence>0,Re=_.sheen>0,Ne=_.transmission>0,Ut=D&&!!_.anisotropyMap,T=It&&!!_.clearcoatMap,v=It&&!!_.clearcoatNormalMap,z=It&&!!_.clearcoatRoughnessMap,ie=et&&!!_.diffuseRoughnessMap,te=at&&!!_.iridescenceMap,se=at&&!!_.iridescenceThicknessMap,ae=Re&&!!_.sheenColorMap,X=Re&&!!_.sheenRoughnessMap,j=!!_.specularMap,ce=!!_.specularColorMap,L=!!_.specularIntensityMap,Q=Ne&&!!_.transmissionMap,Z=Ne&&!!_.thicknessMap,re=!!_.gradientMap,oe=!!_.alphaMap,fe=_.alphaTest>0,Ce=!!_.alphaHash,Ae=!!_.extensions,me=ln;if(_.toneMapped){if(Se===null||Se.isXRRenderTarget===!0)me=e.toneMapping}let Pe=ft?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,We={shaderID:P,shaderType:_.type,shaderName:_.name,vertexShader:Y,fragmentShader:ne,defines:_.defines,customVertexShaderID:ve,customFragmentShaderID:ye,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:B,batching:Fe,batchingColor:Fe&&R._colorsTexture!==null,instancing:qe,instancingColor:qe&&R.instanceColor!==null,instancingMorph:qe&&R.morphTexture!==null,outputColorSpace:Se===null?e.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Le,matcap:rt,envMap:ke,envMapMode:ke&&O.mapping,envMapPMREM:ft,envMapMaxLod:ft?Pe.length-1:null,envMapSize:ft?Pe[0].width:null,aoMap:He,lightMap:gt,bumpMap:Ze,normalMap:ct,displacementMap:xt,emissiveMap:yt,normalMapObjectSpace:ct&&_.normalMapType===Zh,normalMapTangentSpace:ct&&_.normalMapType===ko,packedNormalMap:ct&&_.normalMapType===ko&&h_(_.normalMap.format),metalnessMap:wt,roughnessMap:Dt,anisotropy:D,anisotropyMap:Ut,clearcoat:It,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:z,diffuseRoughness:et,diffuseRoughnessMap:ie,dispersion:bt,retroreflection:ue,iridescence:at,iridescenceMap:te,iridescenceThicknessMap:se,sheen:Re,sheenColorMap:ae,sheenRoughnessMap:X,specularMap:j,specularColorMap:ce,specularIntensityMap:L,transmission:Ne,transmissionMap:Q,thicknessMap:Z,gradientMap:re,opaque:_.transparent===!1&&_.blending===Ns&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:fe,alphaHash:Ce,combine:_.combine,mapUv:Le&&f(_.map.channel),aoMapUv:He&&f(_.aoMap.channel),lightMapUv:gt&&f(_.lightMap.channel),bumpMapUv:Ze&&f(_.bumpMap.channel),normalMapUv:ct&&f(_.normalMap.channel),displacementMapUv:xt&&f(_.displacementMap.channel),emissiveMapUv:yt&&f(_.emissiveMap.channel),metalnessMapUv:wt&&f(_.metalnessMap.channel),roughnessMapUv:Dt&&f(_.roughnessMap.channel),anisotropyMapUv:Ut&&f(_.anisotropyMap.channel),clearcoatMapUv:T&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:se&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:X&&f(_.sheenRoughnessMap.channel),specularMapUv:j&&f(_.specularMap.channel),specularColorMapUv:ce&&f(_.specularColorMap.channel),specularIntensityMapUv:L&&f(_.specularIntensityMap.channel),transmissionMapUv:Q&&f(_.transmissionMap.channel),thicknessMapUv:Z&&f(_.thicknessMap.channel),alphaMapUv:oe&&f(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ct||D),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!C.attributes.uv&&(Le||oe),fog:!!J,useFog:_.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&ct===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:le,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:U.filter((ge)=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:me,decodeVideoTexture:Le&&_.map.isVideoTexture===!0&&$e.getTransfer(_.map.colorSpace)===dt,decodeVideoTextureEmissive:yt&&_.emissiveMap.isVideoTexture===!0&&$e.getTransfer(_.emissiveMap.colorSpace)===dt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Rn,flipSided:_.side===en,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ae&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&_.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function x(_){let y=[];if(_.shaderID)y.push(_.shaderID);else y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID);if(_.defines!==void 0)for(let I in _.defines)y.push(I),y.push(_.defines[I]);if(_.isRawShaderMaterial===!1)p(y,_),m(y,_),y.push(e.outputColorSpace);return y.push(_.customProgramCacheKey),y.join()}function p(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function m(_,y){if(a.disableAll(),y.instancing)a.enable(0);if(y.instancingColor)a.enable(1);if(y.instancingMorph)a.enable(2);if(y.matcap)a.enable(3);if(y.envMap)a.enable(4);if(y.normalMapObjectSpace)a.enable(5);if(y.normalMapTangentSpace)a.enable(6);if(y.clearcoat)a.enable(7);if(y.iridescence)a.enable(8);if(y.alphaTest)a.enable(9);if(y.vertexColors)a.enable(10);if(y.vertexAlphas)a.enable(11);if(y.vertexUv1s)a.enable(12);if(y.vertexUv2s)a.enable(13);if(y.vertexUv3s)a.enable(14);if(y.vertexTangents)a.enable(15);if(y.anisotropy)a.enable(16);if(y.alphaHash)a.enable(17);if(y.batching)a.enable(18);if(y.dispersion)a.enable(19);if(y.retroreflection)a.enable(24);if(y.diffuseRoughness)a.enable(25);if(y.batchingColor)a.enable(20);if(y.gradientMap)a.enable(21);if(y.packedNormalMap)a.enable(22);if(y.vertexNormals)a.enable(23);if(_.push(a.mask),a.disableAll(),y.fog)a.enable(0);if(y.useFog)a.enable(1);if(y.flatShading)a.enable(2);if(y.logarithmicDepthBuffer)a.enable(3);if(y.reversedDepthBuffer)a.enable(4);if(y.skinning)a.enable(5);if(y.morphTargets)a.enable(6);if(y.morphNormals)a.enable(7);if(y.morphColors)a.enable(8);if(y.premultipliedAlpha)a.enable(9);if(y.shadowMapEnabled)a.enable(10);if(y.doubleSided)a.enable(11);if(y.flipSided)a.enable(12);if(y.useDepthPacking)a.enable(13);if(y.dithering)a.enable(14);if(y.transmission)a.enable(15);if(y.sheen)a.enable(16);if(y.opaque)a.enable(17);if(y.pointsUvs)a.enable(18);if(y.decodeVideoTexture)a.enable(19);if(y.decodeVideoTextureEmissive)a.enable(20);if(y.alphaToCoverage)a.enable(21);if(y.numLightProbeGrids>0)a.enable(22);if(y.hasPositionAttribute)a.enable(23);_.push(a.mask)}function b(_){let y=d[_.type],I;if(y){let F=In[y];I=us.clone(F.uniforms)}else I=_.uniforms;return I}function E(_,y){let I=h.get(y);if(I!==void 0)++I.usedTimes;else I=new l_(e,y,_,s),c.push(I),h.set(y,I);return I}function M(_){if(--_.usedTimes===0){let y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:b,acquireProgram:E,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:A}}function d_(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function f_(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Ru(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Cu(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d){let f=0;if(d.isInstancedMesh)f+=2;if(d.isSkinnedMesh)f+=1;return f}function o(d,f,g,x,p,m){let b=e[t];if(b===void 0)b={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:m},e[t]=b;else b.id=d.id,b.object=d,b.geometry=f,b.material=g,b.materialVariant=a(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=p,b.group=m;return t++,b}function l(d,f,g,x,p,m,b){if(b.reversedDepth===!0)p=-p;let E=o(d,f,g,x,p,m);if(g.transmission>0)i.push(E);else if(g.transparent===!0)s.push(E);else n.push(E)}function c(d,f,g,x,p,m){let b=o(d,f,g,x,p,m);if(g.transmission>0)i.unshift(b);else if(g.transparent===!0)s.unshift(b);else n.unshift(b)}function h(d,f){if(n.length>1)n.sort(d||f_);if(i.length>1)i.sort(f||Ru);if(s.length>1)s.sort(f||Ru)}function u(){for(let d=t,f=e.length;d<f;d++){let g=e[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function p_(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new Cu,e.set(i,[a]);else if(s>=r.length)a=new Cu,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function m_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new H,color:new Oe};break;case"SpotLight":n={position:new H,direction:new H,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new H,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new H,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":n={color:new Oe,position:new H,halfWidth:new H,halfHeight:new H};break}return e[t.id]=n,n}}}function g_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var __=0;function x_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function v_(e){let t=new m_,n=g_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let s=new H,r=new ut,a=new ut;function o(c){let h=0,u=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,b=0,E=0,M=0,w=0,A=0,_=0,y=0,I=0,F=0;c.sort(x_);for(let U=0,J=c.length;U<J;U++){let C=c[U],{color:q,intensity:K,distance:O}=C,P=null;if(C.shadow&&C.shadow.map)if(C.shadow.map.texture.format===Si)P=C.shadow.map.texture;else P=C.shadow.map.depthTexture||C.shadow.map.texture;if(C.isAmbientLight)h+=q.r*K,u+=q.g*K,d+=q.b*K;else if(C.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(C.sh.coefficients[B],K);F++}else if(C.isSunLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,ee=n.get(C);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=ee,i.sunShadowMap[g]=P;let le=W.getViewportCount();for(let Y=0;Y<le;Y++)i.sunShadowMatrix[x+Y]=W.getMatrix(Y),i.sunShadowCascade[x+Y]=W._cascadeData[Y];x+=le,g++}i.sun[f]=B,f++}else if(C.isDirectionalLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,ee=n.get(C);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,i.directionalShadow[p]=ee,i.directionalShadowMap[p]=P,i.directionalShadowMatrix[p]=C.shadow.matrix,w++}i.directional[p]=B,p++}else if(C.isSpotLight){let B=t.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(q).multiplyScalar(K),B.distance=O,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,i.spot[b]=B;let W=C.shadow;if(C.map){if(i.spotLightMap[y]=C.map,y++,W.updateMatrices(C),C.castShadow)I++}if(i.spotLightMatrix[b]=W.matrix,C.castShadow){let ee=n.get(C);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,i.spotShadow[b]=ee,i.spotShadowMap[b]=P,_++}b++}else if(C.isRectAreaLight){let B=t.get(C);B.color.copy(q).multiplyScalar(K),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),i.rectArea[E]=B,E++}else if(C.isPointLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let W=C.shadow,ee=n.get(C);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,ee.shadowCameraNear=W.camera.near,ee.shadowCameraFar=W.camera.far,i.pointShadow[m]=ee,i.pointShadowMap[m]=P,i.pointShadowMatrix[m]=C.shadow.matrix,A++}i.point[m]=B,m++}else if(C.isHemisphereLight){let B=t.get(C);B.skyColor.copy(C.color).multiplyScalar(K),B.groundColor.copy(C.groundColor).multiplyScalar(K),i.hemi[M]=B,M++}}if(E>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2;else i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;if(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==b||R.rectAreaLength!==E||R.hemiLength!==M||R.numSunShadows!==g||R.numDirectionalShadows!==w||R.numPointShadows!==A||R.numSpotShadows!==_||R.numSpotMaps!==y||R.numLightProbes!==F)i.sun.length=f,i.directional.length=p,i.spot.length=b,i.rectArea.length=E,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+y-I,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=F,R.sunLength=f,R.directionalLength=p,R.pointLength=m,R.spotLength=b,R.rectAreaLength=E,R.hemiLength=M,R.numSunShadows=g,R.numDirectionalShadows=w,R.numPointShadows=A,R.numSpotShadows=_,R.numSpotMaps=y,R.numLightProbes=F,i.version=__++}function l(c,h){let u=0,d=0,f=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let b=0,E=c.length;b<E;b++){let M=c[b];if(M.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(M.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Iu(e){let t=new v_(e),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function a(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function o(u){i.push(u)}function l(){t.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function y_(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Iu(e),t.set(s,[o]);else if(r>=a.length)o=new Iu(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var M_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,b_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],E_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Pu=new ut,js=new H,yl=new H;function w_(e,t,n){let i=new is,s=new Ve,r=new Ve,a=new Et,o=new il,l=new sl,c={},h=n.maxTextureSize,u={[rs]:en,[en]:rs,[Rn]:Rn},d=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:M_,fragmentShader:S_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Jt;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Gt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ls;let m=this.type;this.render=function(A,_,y){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(A.length===0)return;if(this.type===oh)De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ls;let I=e.getRenderTarget(),F=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),U=e.state;if(U.setBlending(vn),U.buffers.depth.getReversed()===!0)U.buffers.color.setClear(0,0,0,0);else U.buffers.color.setClear(1,1,1,1);U.buffers.depth.setTest(!0),U.setScissorTest(!1);let J=m!==this.type;if(J)_.traverse(function(C){if(C.material)if(Array.isArray(C.material))C.material.forEach((q)=>q.needsUpdate=!0);else C.material.needsUpdate=!0});for(let C=0,q=A.length;C<q;C++){let K=A[C],O=K.shadow;if(O===void 0){De("WebGLShadowMap:",K,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let P=O.getFrameExtents();if(s.multiply(P),r.copy(O.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/P.x),s.x=r.x*P.x,O.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/P.y),s.y=r.y*P.y,O.mapSize.y=r.y}let B=e.state.buffers.depth.getReversed();if(O.camera._reversedDepth=B,O.map===null||J===!0){if(O.map!==null){if(O.map.depthTexture!==null)O.map.depthTexture.dispose(),O.map.depthTexture=null;O.map.dispose()}if(this.type===ss){if(K.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new zt(s.x,s.y,{format:Si,type:hn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),O.map.texture.name=K.name+".shadowMap",O.map.depthTexture=new ai(s.x,s.y,Gn),O.map.depthTexture.name=K.name+".shadowMapDepth",O.map.depthTexture.format=ls,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=yn,O.map.depthTexture.magFilter=yn}else{if(K.isPointLight)O.map=new la(s.x),O.map.depthTexture=new ea(s.x,si);else O.map=new zt(s.x,s.y),O.map.depthTexture=new ai(s.x,s.y,si);if(O.map.depthTexture.name=K.name+".shadowMap",O.map.depthTexture.format=ls,this.type===Ls)O.map.depthTexture.compareFunction=B?Vo:Wo,O.map.depthTexture.minFilter=cn,O.map.depthTexture.magFilter=cn;else O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=yn,O.map.depthTexture.magFilter=yn}O.camera.updateProjectionMatrix()}if(O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y))O.map.setSize(s.x,s.y);let W=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();if(K.isPointLight!==!0)O.updateMatrices(K,y);let ee=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:y.layers;for(let le=0;le<W;le++){let Y=O.getCamera(le);if(K.isPointLight){let{camera:ne,matrix:ve}=O,ye=K.distance||ne.far;if(ye!==ne.far)ne.far=ye,ne.updateProjectionMatrix();js.setFromMatrixPosition(K.matrixWorld),ne.position.copy(js),yl.copy(ne.position),yl.add(b_[le]),ne.up.copy(E_[le]),ne.lookAt(yl),ne.updateMatrixWorld(),ve.makeTranslation(-js.x,-js.y,-js.z),Pu.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Pu,ne.coordinateSystem,ne.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)e.setRenderTarget(O.map,le),e.clear();else{if(le===0)e.setRenderTarget(O.map),e.clear();let ne=O.getViewport(le);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),U.viewport(a)}i=O.getFrustum(le),M(_,y,Y,K,ee,this.type)}if(O.isPointLightShadow!==!0&&this.type===ss)b(O,y);O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,e.setRenderTarget(I,F,R)};function b(A,_){let y=t.update(x);if(d.defines.VSM_SAMPLES!==A.blurSamples)d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new zt(s.x,s.y,{format:Si,type:hn});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(_,null,y,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(_,null,y,f,x,null)}function E(A,_,y,I){let F=null,R=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)F=R;else if(F=y.isPointLight===!0?l:o,e.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=F.uuid,J=_.uuid,C=c[U];if(C===void 0)C={},c[U]=C;let q=C[J];if(q===void 0)q=F.clone(),C[J]=q,_.addEventListener("dispose",w);F=q}if(F.visible=_.visible,F.wireframe=_.wireframe,I===ss)F.side=_.shadowSide!==null?_.shadowSide:_.side;else F.side=_.shadowSide!==null?_.shadowSide:u[_.side];if(F.alphaMap=_.alphaMap,F.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,F.map=_.map,F.clipShadows=_.clipShadows,F.clippingPlanes=_.clippingPlanes,F.clipIntersection=_.clipIntersection,F.displacementMap=_.displacementMap,F.displacementScale=_.displacementScale,F.displacementBias=_.displacementBias,F.wireframeLinewidth=_.wireframeLinewidth,F.linewidth=_.linewidth,y.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let U=e.properties.get(F);U.light=y}return F}function M(A,_,y,I,F,R){if(A.visible===!1)return;if(A.layers.test(F)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&R===ss)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);let C=t.update(A),q=A.material;if(Array.isArray(q)){let K=C.groups;for(let O=0,P=K.length;O<P;O++){let B=K[O],W=q[B.materialIndex];if(W&&W.visible){let ee=E(A,W,I,R);A.onBeforeShadow(e,A,_,y,C,ee,B),e.renderBufferDirect(y,null,C,ee,A,B),A.onAfterShadow(e,A,_,y,C,ee,B)}}}else if(q.visible){let K=E(A,q,I,R);A.onBeforeShadow(e,A,_,y,C,K,null),e.renderBufferDirect(y,null,C,K,A,null),A.onAfterShadow(e,A,_,y,C,K,null)}}}let J=A.children;for(let C=0,q=J.length;C<q;C++)M(J[C],_,y,I,F,R)}function w(A){A.target.removeEventListener("dispose",w);for(let y in c){let I=c[y],F=A.target.uuid;if(F in I)I[F].dispose(),delete I[F]}}}function T_(e,t){function n(){let L=!1,Q=new Et,Z=null,re=new Et(0,0,0,0);return{setMask:function(oe){if(Z!==oe&&!L)e.colorMask(oe,oe,oe,oe),Z=oe},setLocked:function(oe){L=oe},setClear:function(oe,fe,Ce,Ae,me){if(me===!0)oe*=Ae,fe*=Ae,Ce*=Ae;if(Q.set(oe,fe,Ce,Ae),re.equals(Q)===!1)e.clearColor(oe,fe,Ce,Ae),re.copy(Q)},reset:function(){L=!1,Z=null,re.set(-1,0,0,0)}}}function i(){let L=!1,Q=!1,Z=null,re=null,oe=null;return{setReversed:function(fe){if(Q!==fe){let Ce=t.get("EXT_clip_control");if(fe)Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT);else Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT);Q=fe;let Ae=oe;oe=null,this.setClear(Ae)}},getReversed:function(){return Q},setTest:function(fe){if(fe)_e(e.DEPTH_TEST);else qe(e.DEPTH_TEST)},setMask:function(fe){if(Z!==fe&&!L)e.depthMask(fe),Z=fe},setFunc:function(fe){if(Q)fe=iu[fe];if(re!==fe){switch(fe){case Rh:e.depthFunc(e.NEVER);break;case Ch:e.depthFunc(e.ALWAYS);break;case Ih:e.depthFunc(e.LESS);break;case no:e.depthFunc(e.LEQUAL);break;case Ph:e.depthFunc(e.EQUAL);break;case Lh:e.depthFunc(e.GEQUAL);break;case Nh:e.depthFunc(e.GREATER);break;case Dh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}re=fe}},setLocked:function(fe){L=fe},setClear:function(fe){if(oe!==fe){if(oe=fe,Q)fe=1-fe;e.clearDepth(fe)}},reset:function(){L=!1,Z=null,re=null,oe=null,Q=!1}}}function s(){let L=!1,Q=null,Z=null,re=null,oe=null,fe=null,Ce=null,Ae=null,me=null;return{setTest:function(Pe){if(!L)if(Pe)_e(e.STENCIL_TEST);else qe(e.STENCIL_TEST)},setMask:function(Pe){if(Q!==Pe&&!L)e.stencilMask(Pe),Q=Pe},setFunc:function(Pe,We,ge){if(Z!==Pe||re!==We||oe!==ge)e.stencilFunc(Pe,We,ge),Z=Pe,re=We,oe=ge},setOp:function(Pe,We,ge){if(fe!==Pe||Ce!==We||Ae!==ge)e.stencilOp(Pe,We,ge),fe=Pe,Ce=We,Ae=ge},setLocked:function(Pe){L=Pe},setClear:function(Pe){if(me!==Pe)e.clearStencil(Pe),me=Pe},reset:function(){L=!1,Q=null,Z=null,re=null,oe=null,fe=null,Ce=null,Ae=null,me=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],x=null,p=!1,m=null,b=null,E=null,M=null,w=null,A=null,_=null,y=new Oe(0,0,0),I=0,F=!1,R=null,U=null,J=null,C=null,q=null,K=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,P=0,B=e.getParameter(e.VERSION);if(B.indexOf("WebGL")!==-1)P=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=P>=1;else if(B.indexOf("OpenGL ES")!==-1)P=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=P>=2;let W=null,ee={},le=e.getParameter(e.SCISSOR_BOX),Y=e.getParameter(e.VIEWPORT),ne=new Et().fromArray(le),ve=new Et().fromArray(Y);function ye(L,Q,Z,re){let oe=new Uint8Array(4),fe=e.createTexture();e.bindTexture(L,fe),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ce=0;Ce<Z;Ce++)if(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)e.texImage3D(Q,0,e.RGBA,1,1,re,0,e.RGBA,e.UNSIGNED_BYTE,oe);else e.texImage2D(Q+Ce,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,oe);return fe}let Se={};Se[e.TEXTURE_2D]=ye(e.TEXTURE_2D,e.TEXTURE_2D,1),Se[e.TEXTURE_CUBE_MAP]=ye(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[e.TEXTURE_2D_ARRAY]=ye(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Se[e.TEXTURE_3D]=ye(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(e.DEPTH_TEST),a.setFunc(no),Ze(!1),ct(ja),_e(e.CULL_FACE),He(vn);function _e(L){if(h[L]!==!0)e.enable(L),h[L]=!0}function qe(L){if(h[L]!==!1)e.disable(L),h[L]=!1}function Fe(L,Q){if(d[L]!==Q){if(e.bindFramebuffer(L,Q),d[L]=Q,L===e.DRAW_FRAMEBUFFER)d[e.FRAMEBUFFER]=Q;if(L===e.FRAMEBUFFER)d[e.DRAW_FRAMEBUFFER]=Q;return!0}return!1}function Le(L,Q){let Z=g,re=!1;if(L){if(Z=f.get(Q),Z===void 0)Z=[],f.set(Q,Z);let oe=L.textures;if(Z.length!==oe.length||Z[0]!==e.COLOR_ATTACHMENT0){for(let fe=0,Ce=oe.length;fe<Ce;fe++)Z[fe]=e.COLOR_ATTACHMENT0+fe;Z.length=oe.length,re=!0}}else if(Z[0]!==e.BACK)Z[0]=e.BACK,re=!0;if(re)e.drawBuffers(Z)}function rt(L){if(x!==L)return e.useProgram(L),x=L,!0;return!1}let ke={[as]:e.FUNC_ADD,[ch]:e.FUNC_SUBTRACT,[hh]:e.FUNC_REVERSE_SUBTRACT};ke[uh]=e.MIN,ke[dh]=e.MAX;let ft={[fh]:e.ZERO,[ph]:e.ONE,[mh]:e.SRC_COLOR,[_h]:e.SRC_ALPHA,[bh]:e.SRC_ALPHA_SATURATE,[Mh]:e.DST_COLOR,[vh]:e.DST_ALPHA,[gh]:e.ONE_MINUS_SRC_COLOR,[xh]:e.ONE_MINUS_SRC_ALPHA,[Sh]:e.ONE_MINUS_DST_COLOR,[yh]:e.ONE_MINUS_DST_ALPHA,[Eh]:e.CONSTANT_COLOR,[wh]:e.ONE_MINUS_CONSTANT_COLOR,[Th]:e.CONSTANT_ALPHA,[Ah]:e.ONE_MINUS_CONSTANT_ALPHA};function He(L,Q,Z,re,oe,fe,Ce,Ae,me,Pe){if(L===vn){if(p===!0)qe(e.BLEND),p=!1;return}if(p===!1)_e(e.BLEND),p=!0;if(L!==lh){if(L!==m||Pe!==F){if(b!==as||w!==as)e.blendEquation(e.FUNC_ADD),b=as,w=as;if(Pe)switch(L){case Ns:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Qa:e.blendFunc(e.ONE,e.ONE);break;case eo:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case to:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ue("WebGLState: Invalid blending: ",L);break}else switch(L){case Ns:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Qa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case eo:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case to:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",L);break}E=null,M=null,A=null,_=null,y.set(0,0,0),I=0,m=L,F=Pe}return}if(oe=oe||Q,fe=fe||Z,Ce=Ce||re,Q!==b||oe!==w)e.blendEquationSeparate(ke[Q],ke[oe]),b=Q,w=oe;if(Z!==E||re!==M||fe!==A||Ce!==_)e.blendFuncSeparate(ft[Z],ft[re],ft[fe],ft[Ce]),E=Z,M=re,A=fe,_=Ce;if(Ae.equals(y)===!1||me!==I)e.blendColor(Ae.r,Ae.g,Ae.b,me),y.copy(Ae),I=me;m=L,F=!1}function gt(L,Q){L.side===Rn?qe(e.CULL_FACE):_e(e.CULL_FACE);let Z=L.side===en;if(Q)Z=!Z;Ze(Z),L.blending===Ns&&L.transparent===!1?He(vn):He(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let re=L.stencilWrite;if(o.setTest(re),re)o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass);yt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?_e(e.SAMPLE_ALPHA_TO_COVERAGE):qe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(L){if(R!==L){if(L)e.frontFace(e.CW);else e.frontFace(e.CCW);R=L}}function ct(L){if(L!==rh){if(_e(e.CULL_FACE),L!==U)if(L===ja)e.cullFace(e.BACK);else if(L===ah)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else qe(e.CULL_FACE);U=L}function xt(L){if(L!==J){if(O)e.lineWidth(L);J=L}}function yt(L,Q,Z){if(L){if(_e(e.POLYGON_OFFSET_FILL),C!==Q||q!==Z){if(C=Q,q=Z,a.getReversed())Q=-Q,Z=-Z;e.polygonOffset(Q,Z)}}else qe(e.POLYGON_OFFSET_FILL)}function wt(L){if(L)_e(e.SCISSOR_TEST);else qe(e.SCISSOR_TEST)}function Dt(L){if(L===void 0)L=e.TEXTURE0+K-1;if(W!==L)e.activeTexture(L),W=L}function D(L,Q,Z){if(Z===void 0)if(W===null)Z=e.TEXTURE0+K-1;else Z=W;let re=ee[Z];if(re===void 0)re={type:void 0,texture:void 0},ee[Z]=re;if(re.type!==L||re.texture!==Q){if(W!==Z)e.activeTexture(Z),W=Z;e.bindTexture(L,Q||Se[L]),re.type=L,re.texture=Q}}function It(){let L=ee[W];if(L!==void 0&&L.type!==void 0)e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0}function et(){try{e.compressedTexImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function bt(){try{e.compressedTexImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function ue(){try{e.texSubImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function at(){try{e.texSubImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function Re(){try{e.compressedTexSubImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function Ne(){try{e.compressedTexSubImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function Ut(){try{e.texStorage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function T(){try{e.texStorage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function v(){try{e.texImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function z(){try{e.texImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function ie(L){if(u[L]!==void 0)return u[L];else return e.getParameter(L)}function te(L,Q){if(u[L]!==Q)e.pixelStorei(L,Q),u[L]=Q}function se(L){if(ne.equals(L)===!1)e.scissor(L.x,L.y,L.z,L.w),ne.copy(L)}function ae(L){if(ve.equals(L)===!1)e.viewport(L.x,L.y,L.z,L.w),ve.copy(L)}function X(L,Q){let Z=c.get(Q);if(Z===void 0)Z=new WeakMap,c.set(Q,Z);let re=Z.get(L);if(re===void 0)re=e.getUniformBlockIndex(Q,L.name),e.uniformBlockBinding(Q,re,re),Z.set(L,re)}function j(L,Q,Z){let oe=c.get(Q).get(L);if(l[oe]!==Z)e.bindBufferBase(e.UNIFORM_BUFFER,oe,Z),l[oe]=Z}function ce(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,ee={},d={},l={},f=new WeakMap,g=[],x=null,p=!1,m=null,b=null,E=null,M=null,w=null,A=null,_=null,y=new Oe(0,0,0),I=0,F=!1,R=null,U=null,J=null,C=null,q=null,ne.set(0,0,e.canvas.width,e.canvas.height),ve.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:qe,bindFramebuffer:Fe,drawBuffers:Le,useProgram:rt,setBlending:He,setMaterial:gt,setFlipSided:Ze,setCullFace:ct,setLineWidth:xt,setPolygonOffset:yt,setScissorTest:wt,activeTexture:Dt,bindTexture:D,unbindTexture:It,compressedTexImage2D:et,compressedTexImage3D:bt,texImage2D:v,texImage3D:z,pixelStorei:te,getParameter:ie,updateUBOMapping:X,uniformBlockBinding:j,texStorage2D:Ut,texStorage3D:T,texSubImage2D:ue,texSubImage3D:at,compressedTexSubImage2D:Re,compressedTexSubImage3D:Ne,scissor:se,viewport:ae,reset:ce}}function A_(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,x=new FinalizationRegistry((T)=>g.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function m(T,v){return p?new OffscreenCanvas(T,v):Is("canvas")}function b(T,v,z){let ie=1,te=Ut(T);if(te.width>z||te.height>z)ie=z/Math.max(te.width,te.height);if(ie<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let se=Math.floor(ie*te.width),ae=Math.floor(ie*te.height);if(d===void 0)d=m(se,ae);let X=v?m(se,ae):d;return X.width=se,X.height=ae,X.getContext("2d").drawImage(T,0,0,se,ae),De("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+se+"x"+ae+")."),X}else{if("data"in T)De("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+").");return T}return T}function E(T){return T.generateMipmaps}function M(T){e.generateMipmap(T)}function w(T){if(T.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function A(T,v,z,ie,te,se=!1){if(T!==null){if(e[T]!==void 0)return e[T];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ae;if(ie){if(ae=t.get("EXT_texture_norm16"),!ae)De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let X=v;if(v===e.RED){if(z===e.FLOAT)X=e.R32F;if(z===e.HALF_FLOAT)X=e.R16F;if(z===e.UNSIGNED_BYTE)X=e.R8;if(z===e.UNSIGNED_SHORT&&ae)X=ae.R16_EXT;if(z===e.SHORT&&ae)X=ae.R16_SNORM_EXT}if(v===e.RED_INTEGER){if(z===e.UNSIGNED_BYTE)X=e.R8UI;if(z===e.UNSIGNED_SHORT)X=e.R16UI;if(z===e.UNSIGNED_INT)X=e.R32UI;if(z===e.BYTE)X=e.R8I;if(z===e.SHORT)X=e.R16I;if(z===e.INT)X=e.R32I}if(v===e.RG){if(z===e.FLOAT)X=e.RG32F;if(z===e.HALF_FLOAT)X=e.RG16F;if(z===e.UNSIGNED_BYTE)X=e.RG8;if(z===e.UNSIGNED_SHORT&&ae)X=ae.RG16_EXT;if(z===e.SHORT&&ae)X=ae.RG16_SNORM_EXT}if(v===e.RG_INTEGER){if(z===e.UNSIGNED_BYTE)X=e.RG8UI;if(z===e.UNSIGNED_SHORT)X=e.RG16UI;if(z===e.UNSIGNED_INT)X=e.RG32UI;if(z===e.BYTE)X=e.RG8I;if(z===e.SHORT)X=e.RG16I;if(z===e.INT)X=e.RG32I}if(v===e.RGB_INTEGER){if(z===e.UNSIGNED_BYTE)X=e.RGB8UI;if(z===e.UNSIGNED_SHORT)X=e.RGB16UI;if(z===e.UNSIGNED_INT)X=e.RGB32UI;if(z===e.BYTE)X=e.RGB8I;if(z===e.SHORT)X=e.RGB16I;if(z===e.INT)X=e.RGB32I}if(v===e.RGBA_INTEGER){if(z===e.UNSIGNED_BYTE)X=e.RGBA8UI;if(z===e.UNSIGNED_SHORT)X=e.RGBA16UI;if(z===e.UNSIGNED_INT)X=e.RGBA32UI;if(z===e.BYTE)X=e.RGBA8I;if(z===e.SHORT)X=e.RGBA16I;if(z===e.INT)X=e.RGBA32I}if(v===e.RGB){if(z===e.UNSIGNED_SHORT&&ae)X=ae.RGB16_EXT;if(z===e.SHORT&&ae)X=ae.RGB16_SNORM_EXT;if(z===e.UNSIGNED_INT_5_9_9_9_REV)X=e.RGB9_E5;if(z===e.UNSIGNED_INT_10F_11F_11F_REV)X=e.R11F_G11F_B10F}if(v===e.RGBA){let j=se?Ho:$e.getTransfer(te);if(z===e.FLOAT)X=e.RGBA32F;if(z===e.HALF_FLOAT)X=e.RGBA16F;if(z===e.UNSIGNED_BYTE)X=j===dt?e.SRGB8_ALPHA8:e.RGBA8;if(z===e.UNSIGNED_SHORT&&ae)X=ae.RGBA16_EXT;if(z===e.SHORT&&ae)X=ae.RGBA16_SNORM_EXT;if(z===e.UNSIGNED_SHORT_4_4_4_4)X=e.RGBA4;if(z===e.UNSIGNED_SHORT_5_5_5_1)X=e.RGB5_A1}if(X===e.R16F||X===e.R32F||X===e.RG16F||X===e.RG32F||X===e.RGBA16F||X===e.RGBA32F)t.get("EXT_color_buffer_float");return X}function _(T,v){let z;if(T){if(v===null||v===si||v===Mi)z=e.DEPTH24_STENCIL8;else if(v===Gn)z=e.DEPTH32F_STENCIL8;else if(v===Ws)z=e.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(v===null||v===si||v===Mi)z=e.DEPTH_COMPONENT24;else if(v===Gn)z=e.DEPTH_COMPONENT32F;else if(v===Ws)z=e.DEPTH_COMPONENT16;return z}function y(T,v){if(E(T)===!0||T.isFramebufferTexture&&T.minFilter!==yn&&T.minFilter!==cn)return Math.log2(Math.max(v.width,v.height))+1;else if(T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return v.mipmaps.length;else return 1}function I(T){let v=new WeakRef(T);i.get(T).__ref=v,g.add(v),x.register(T,v,v)}function F(T){let v=i.get(T).__ref;if(v===void 0)return;g.delete(v),x.unregister(v)}function R(T){J(T.target)}function U(T){C(T.target)}function J(T){if(T.removeEventListener("dispose",R),F(T),K(T),T.isVideoTexture)h.delete(T);if(T.isHTMLTexture)u.delete(T)}function C(T){T.removeEventListener("dispose",U),F(T),P(T)}function q(){for(let T of g){let v=T.deref();if(v===void 0)continue;if(v.isRenderTarget===!0)C(v);else J(v)}g.clear(),u.clear()}function K(T){let v=i.get(T);if(v.__webglInit===void 0)return;let z=T.source,ie=f.get(z);if(ie){let te=ie[v.__cacheKey];if(te.usedTimes--,te.usedTimes===0)O(T);if(Object.keys(ie).length===0)f.delete(z)}i.remove(T)}function O(T){let v=i.get(T);e.deleteTexture(v.__webglTexture);let z=T.source,ie=f.get(z);delete ie[v.__cacheKey],a.memory.textures--}function P(T){let v=i.get(T);if(v.__depthDisposeCallback)v.__depthDisposeCallback();let z=T.depthTexture;if(z&&z.renderTarget===T)J(z);if(T.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(v.__webglFramebuffer[te]))for(let se=0;se<v.__webglFramebuffer[te].length;se++)e.deleteFramebuffer(v.__webglFramebuffer[te][se]);else e.deleteFramebuffer(v.__webglFramebuffer[te]);if(v.__webglDepthbuffer)e.deleteRenderbuffer(v.__webglDepthbuffer[te])}else{if(Array.isArray(v.__webglFramebuffer))for(let te=0;te<v.__webglFramebuffer.length;te++)e.deleteFramebuffer(v.__webglFramebuffer[te]);else e.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer)e.deleteRenderbuffer(v.__webglDepthbuffer);if(v.__webglMultisampledFramebuffer)e.deleteFramebuffer(v.__webglMultisampledFramebuffer);if(v.__webglColorRenderbuffer){for(let te=0;te<v.__webglColorRenderbuffer.length;te++)if(v.__webglColorRenderbuffer[te])e.deleteRenderbuffer(v.__webglColorRenderbuffer[te])}if(v.__webglDepthRenderbuffer)e.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ie=T.textures;for(let te=0,se=ie.length;te<se;te++){let ae=i.get(ie[te]);if(ae.__webglTexture)e.deleteTexture(ae.__webglTexture),a.memory.textures--;i.remove(ie[te])}i.remove(T)}let B=0;function W(){B=0}function ee(){return B}function le(T){B=T}function Y(){let T=B;if(T>=s.maxTextures)De("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures);return B+=1,T}function ne(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function ve(T,v){let z=i.get(T);if(T.isVideoTexture)Re(T);if(T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){let ie=T.image;if(ie===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(z,T,v);return}}else if(T.isExternalTexture)z.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,z.__webglTexture,e.TEXTURE0+v)}function ye(T,v){let z=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){gt(z,T,v);return}else if(T.isExternalTexture)z.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,z.__webglTexture,e.TEXTURE0+v)}function Se(T,v){let z=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){gt(z,T,v);return}n.bindTexture(e.TEXTURE_3D,z.__webglTexture,e.TEXTURE0+v)}function _e(T,v){let z=i.get(T);if(T.version>0&&z.__version!==T.version){Ze(z,T,v);return}n.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+v)}let qe={[Bh]:e.REPEAT,[Or]:e.CLAMP_TO_EDGE,[zh]:e.MIRRORED_REPEAT},Fe={[yn]:e.NEAREST,[kh]:e.NEAREST_MIPMAP_NEAREST,[Hs]:e.NEAREST_MIPMAP_LINEAR,[cn]:e.LINEAR,[Br]:e.LINEAR_MIPMAP_NEAREST,[ii]:e.LINEAR_MIPMAP_LINEAR},Le={[$h]:e.NEVER,[Xo]:e.ALWAYS,[Jh]:e.LESS,[Wo]:e.LEQUAL,[Kh]:e.EQUAL,[Vo]:e.GEQUAL,[jh]:e.GREATER,[Qh]:e.NOTEQUAL};function rt(T,v){if(v.type===Gn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===cn||v.magFilter===Br||v.magFilter===Hs||v.magFilter===ii||v.minFilter===cn||v.minFilter===Br||v.minFilter===Hs||v.minFilter===ii))De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(T,e.TEXTURE_WRAP_S,qe[v.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,qe[v.wrapT]),T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)e.texParameteri(T,e.TEXTURE_WRAP_R,qe[v.wrapR]);if(e.texParameteri(T,e.TEXTURE_MAG_FILTER,Fe[v.magFilter]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,Fe[v.minFilter]),v.compareFunction)e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,Le[v.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===yn)return;if(v.minFilter!==Hs&&v.minFilter!==ii)return;if(v.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ke(T,v){let z=!1;if(T.__webglInit===void 0)T.__webglInit=!0,v.addEventListener("dispose",R),I(v);let ie=v.source,te=f.get(ie);if(te===void 0)te={},f.set(ie,te);let se=ne(v);if(se!==T.__cacheKey){if(te[se]===void 0)te[se]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,z=!0;te[se].usedTimes++;let ae=te[T.__cacheKey];if(ae!==void 0){if(te[T.__cacheKey].usedTimes--,ae.usedTimes===0)O(v)}T.__cacheKey=se,T.__webglTexture=te[se].texture}return z}function ft(T,v,z){return Math.floor(Math.floor(T/z)/v)}function He(T,v,z,ie){let se=T.updateRanges;if(se.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,v.width,v.height,z,ie,v.data);else{se.sort((L,Q)=>L.start-Q.start);let ae=0;for(let L=1;L<se.length;L++){let Q=se[ae],Z=se[L],re=Q.start+Q.count,oe=ft(Z.start,v.width,4),fe=ft(Q.start,v.width,4);if(Z.start<=re+1&&oe===fe&&ft(Z.start+Z.count-1,v.width,4)===oe)Q.count=Math.max(Q.count,Z.start+Z.count-Q.start);else++ae,se[ae]=Z}se.length=ae+1;let X=n.getParameter(e.UNPACK_ROW_LENGTH),j=n.getParameter(e.UNPACK_SKIP_PIXELS),ce=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,v.width);for(let L=0,Q=se.length;L<Q;L++){let Z=se[L],re=Math.floor(Z.start/4),oe=Math.ceil(Z.count/4),fe=re%v.width,Ce=Math.floor(re/v.width),Ae=oe,me=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,fe),n.pixelStorei(e.UNPACK_SKIP_ROWS,Ce),n.texSubImage2D(e.TEXTURE_2D,0,fe,Ce,Ae,1,z,ie,v.data)}T.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,X),n.pixelStorei(e.UNPACK_SKIP_PIXELS,j),n.pixelStorei(e.UNPACK_SKIP_ROWS,ce)}}function gt(T,v,z){let ie=e.TEXTURE_2D;if(v.isDataArrayTexture||v.isCompressedArrayTexture)ie=e.TEXTURE_2D_ARRAY;if(v.isData3DTexture)ie=e.TEXTURE_3D;let te=ke(T,v),se=v.source;n.bindTexture(ie,T.__webglTexture,e.TEXTURE0+z);let ae=i.get(se);if(se.version!==ae.__version||te===!0){if(n.activeTexture(e.TEXTURE0+z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let me=$e.getPrimaries($e.workingColorSpace),Pe=v.colorSpace===bi?null:$e.getPrimaries(v.colorSpace),We=v.colorSpace===bi||me===Pe?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}n.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment);let j=b(v.image,!1,s.maxTextureSize);j=Ne(v,j);let ce=r.convert(v.format,v.colorSpace),L=r.convert(v.type),Q=A(v.internalFormat,ce,L,v.normalized,v.colorSpace,v.isVideoTexture);rt(ie,v);let Z,re=v.mipmaps,oe=v.isVideoTexture!==!0,fe=ae.__version===void 0||te===!0,Ce=se.dataReady,Ae=y(v,j);if(v.isDepthTexture){if(Q=_(v.format===ri,v.type),fe)if(oe)n.texStorage2D(e.TEXTURE_2D,1,Q,j.width,j.height);else n.texImage2D(e.TEXTURE_2D,0,Q,j.width,j.height,0,ce,L,null)}else if(v.isDataTexture)if(re.length>0){if(oe&&fe)n.texStorage2D(e.TEXTURE_2D,Ae,Q,re[0].width,re[0].height);for(let me=0,Pe=re.length;me<Pe;me++)if(Z=re[me],oe){if(Ce)n.texSubImage2D(e.TEXTURE_2D,me,0,0,Z.width,Z.height,ce,L,Z.data)}else n.texImage2D(e.TEXTURE_2D,me,Q,Z.width,Z.height,0,ce,L,Z.data);v.generateMipmaps=!1}else if(oe){if(fe)n.texStorage2D(e.TEXTURE_2D,Ae,Q,j.width,j.height);if(Ce)He(v,j,ce,L)}else n.texImage2D(e.TEXTURE_2D,0,Q,j.width,j.height,0,ce,L,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){if(oe&&fe)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,Q,re[0].width,re[0].height,j.depth);for(let me=0,Pe=re.length;me<Pe;me++)if(Z=re[me],v.format!==Hn)if(ce!==null)if(oe){if(Ce)if(v.layerUpdates.size>0){let We=xl(Z.width,Z.height,v.format,v.type);for(let ge of v.layerUpdates){let pt=Z.data.subarray(ge*We/Z.data.BYTES_PER_ELEMENT,(ge+1)*We/Z.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,me,0,0,ge,Z.width,Z.height,1,ce,pt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,me,0,0,0,Z.width,Z.height,j.depth,ce,Z.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,me,Q,Z.width,Z.height,j.depth,0,Z.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(oe){if(Ce)n.texSubImage3D(e.TEXTURE_2D_ARRAY,me,0,0,0,Z.width,Z.height,j.depth,ce,L,Z.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,me,Q,Z.width,Z.height,j.depth,0,ce,L,Z.data);if(v.layerUpdates.size>0)v.clearLayerUpdates()}else{if(oe&&fe)n.texStorage2D(e.TEXTURE_2D,Ae,Q,re[0].width,re[0].height);for(let me=0,Pe=re.length;me<Pe;me++)if(Z=re[me],v.format!==Hn)if(ce!==null)if(oe){if(Ce)n.compressedTexSubImage2D(e.TEXTURE_2D,me,0,0,Z.width,Z.height,ce,Z.data)}else n.compressedTexImage2D(e.TEXTURE_2D,me,Q,Z.width,Z.height,0,Z.data);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(oe){if(Ce)n.texSubImage2D(e.TEXTURE_2D,me,0,0,Z.width,Z.height,ce,L,Z.data)}else n.texImage2D(e.TEXTURE_2D,me,Q,Z.width,Z.height,0,ce,L,Z.data)}else if(v.isDataArrayTexture)if(oe){if(fe)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,Q,j.width,j.height,j.depth);if(Ce)if(v.layerUpdates.size>0){let me=xl(j.width,j.height,v.format,v.type);for(let Pe of v.layerUpdates){let We=j.data.subarray(Pe*me/j.data.BYTES_PER_ELEMENT,(Pe+1)*me/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Pe,j.width,j.height,1,ce,L,We)}v.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ce,L,j.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Q,j.width,j.height,j.depth,0,ce,L,j.data);else if(v.isData3DTexture)if(oe){if(fe)n.texStorage3D(e.TEXTURE_3D,Ae,Q,j.width,j.height,j.depth);if(Ce)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ce,L,j.data)}else n.texImage3D(e.TEXTURE_3D,0,Q,j.width,j.height,j.depth,0,ce,L,j.data);else if(v.isFramebufferTexture){if(fe)if(oe)n.texStorage2D(e.TEXTURE_2D,Ae,Q,j.width,j.height);else{let me=j.width,Pe=j.height;for(let We=0;We<Ae;We++)n.texImage2D(e.TEXTURE_2D,We,Q,me,Pe,0,ce,L,null),me>>=1,Pe>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in e){let me=e.canvas;if(!me.hasAttribute("layoutsubtree"))me.setAttribute("layoutsubtree","true");if(j.parentNode!==me){me.appendChild(j),u.add(v),me.onpaint=(Pe)=>{let We=Pe.changedElements;for(let ge of u)if(We.includes(ge.image))ge.needsUpdate=!0},me.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,j);else{let{RGBA:We,RGBA:ge,UNSIGNED_BYTE:pt}=e;e.texElementImage2D(e.TEXTURE_2D,0,We,ge,pt,j)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(re.length>0){if(oe&&fe){let me=Ut(re[0]);n.texStorage2D(e.TEXTURE_2D,Ae,Q,me.width,me.height)}for(let me=0,Pe=re.length;me<Pe;me++)if(Z=re[me],oe){if(Ce)n.texSubImage2D(e.TEXTURE_2D,me,0,0,ce,L,Z)}else n.texImage2D(e.TEXTURE_2D,me,Q,ce,L,Z);v.generateMipmaps=!1}else if(oe){if(fe){let me=Ut(j);n.texStorage2D(e.TEXTURE_2D,Ae,Q,me.width,me.height)}if(Ce)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ce,L,j)}else n.texImage2D(e.TEXTURE_2D,0,Q,ce,L,j);if(E(v)&&v.mipmapsAutoUpdate===!0)M(ie);if(ae.__version=se.version,v.onUpdate)v.onUpdate(v)}T.__version=v.version}function Ze(T,v,z){if(v.image.length!==6)return;let ie=ke(T,v),te=v.source;n.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+z);let se=i.get(te);if(te.version!==se.__version||ie===!0){n.activeTexture(e.TEXTURE0+z);let ae=$e.getPrimaries($e.workingColorSpace),X=v.colorSpace===bi?null:$e.getPrimaries(v.colorSpace),j=v.colorSpace===bi||ae===X?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ce=v.isCompressedTexture||v.image[0].isCompressedTexture,L=v.image[0]&&v.image[0].isDataTexture,Q=[];for(let ge=0;ge<6;ge++){if(!ce&&!L)Q[ge]=b(v.image[ge],!0,s.maxCubemapSize);else Q[ge]=L?v.image[ge].image:v.image[ge];Q[ge]=Ne(v,Q[ge])}let Z=Q[0],re=r.convert(v.format,v.colorSpace),oe=r.convert(v.type),fe=A(v.internalFormat,re,oe,v.normalized,v.colorSpace),Ce=v.isVideoTexture!==!0,Ae=se.__version===void 0||ie===!0,me=te.dataReady,Pe=y(v,Z);rt(e.TEXTURE_CUBE_MAP,v);let We;if(v.isDepthTexture){if(fe=_(v.format===ri,v.type),Ae)if(Ce)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,fe,Z.width,Z.height);else for(let ge=0;ge<6;ge++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,fe,Z.width,Z.height,0,re,oe,null)}else if(ce){if(Ce&&Ae)n.texStorage2D(e.TEXTURE_CUBE_MAP,Pe,fe,Z.width,Z.height);for(let ge=0;ge<6;ge++){We=Q[ge].mipmaps;for(let pt=0;pt<We.length;pt++){let Ft=We[pt];if(v.format!==Hn)if(re!==null)if(Ce){if(me)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,pt,0,0,Ft.width,Ft.height,re,Ft.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,pt,fe,Ft.width,Ft.height,0,Ft.data);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ce){if(me)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,pt,0,0,Ft.width,Ft.height,re,oe,Ft.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,pt,fe,Ft.width,Ft.height,0,re,oe,Ft.data)}}}else{if(We=v.mipmaps,Ce&&Ae){if(We.length>0)Pe++;let ge=Ut(Q[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Pe,fe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(L){if(Ce){if(me)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Q[ge].width,Q[ge].height,re,oe,Q[ge].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,fe,Q[ge].width,Q[ge].height,0,re,oe,Q[ge].data);for(let pt=0;pt<We.length;pt++){let Nn=We[pt].image[ge].image;if(Ce){if(me)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,pt+1,0,0,Nn.width,Nn.height,re,oe,Nn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,pt+1,fe,Nn.width,Nn.height,0,re,oe,Nn.data)}}else{if(Ce){if(me)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,re,oe,Q[ge])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,fe,re,oe,Q[ge]);for(let pt=0;pt<We.length;pt++){let Ft=We[pt];if(Ce){if(me)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,pt+1,0,0,re,oe,Ft.image[ge])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,pt+1,fe,re,oe,Ft.image[ge])}}}if(E(v)&&v.mipmapsAutoUpdate===!0)M(e.TEXTURE_CUBE_MAP);if(se.__version=te.version,v.onUpdate)v.onUpdate(v)}T.__version=v.version}function ct(T,v,z,ie,te,se){let ae=r.convert(z.format,z.colorSpace),X=r.convert(z.type),j=A(z.internalFormat,ae,X,z.normalized,z.colorSpace),ce=i.get(v),L=i.get(z);if(L.__renderTarget=v,!ce.__hasExternalTextures){let Q=Math.max(1,v.width>>se),Z=Math.max(1,v.height>>se);if(te===e.TEXTURE_3D||te===e.TEXTURE_2D_ARRAY)n.texImage3D(te,se,j,Q,Z,v.depth,0,ae,X,null);else n.texImage2D(te,se,j,Q,Z,0,ae,X,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,T),at(v))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,te,L.__webglTexture,0,ue(v));else if(te===e.TEXTURE_2D||te>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,ie,te,L.__webglTexture,se);n.bindFramebuffer(e.FRAMEBUFFER,null)}function xt(T,v,z){if(e.bindRenderbuffer(e.RENDERBUFFER,T),v.depthBuffer){let ie=v.depthTexture,te=ie&&ie.isDepthTexture?ie.type:null,se=_(v.stencilBuffer,te),ae=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(at(v))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(v),se,v.width,v.height);else if(z)e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(v),se,v.width,v.height);else e.renderbufferStorage(e.RENDERBUFFER,se,v.width,v.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,T)}else{let ie=v.textures;for(let te=0;te<ie.length;te++){let se=ie[te],ae=r.convert(se.format,se.colorSpace),X=r.convert(se.type),j=A(se.internalFormat,ae,X,se.normalized,se.colorSpace);if(at(v))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(v),j,v.width,v.height);else if(z)e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(v),j,v.width,v.height);else e.renderbufferStorage(e.RENDERBUFFER,j,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function yt(T,v,z){let ie=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(v.depthTexture);te.__renderTarget=v;let se=ie?v.depthTexture.image[0]:v.depthTexture.image;if(!te.__webglTexture||se.width!==v.width||se.height!==v.height)se.width=v.width,se.height=v.height,v.depthTexture.needsUpdate=!0;if(ie)_e(v.depthTexture,0);else ve(v.depthTexture,0);let ae=te.__webglTexture,X=ue(v),j=ie?e.TEXTURE_CUBE_MAP_POSITIVE_X+z:e.TEXTURE_2D,ce=v.depthTexture.format===ri?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(v.depthTexture.format===ls)if(at(v))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,j,ae,0,X);else e.framebufferTexture2D(e.FRAMEBUFFER,ce,j,ae,0);else if(v.depthTexture.format===ri)if(at(v))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,j,ae,0,X);else e.framebufferTexture2D(e.FRAMEBUFFER,ce,j,ae,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(T){let v=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let ie=T.depthTexture;if(v.__depthDisposeCallback)v.__depthDisposeCallback();if(ie){let te=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ie.removeEventListener("dispose",te)};ie.addEventListener("dispose",te),v.__depthDisposeCallback=te}v.__boundDepthTexture=ie}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(z)for(let ie=0;ie<6;ie++)yt(v.__webglFramebuffer[ie],T,ie);else if(T.texture.mipmaps.length>0)yt(v.__webglFramebuffer[0],T,0);else yt(v.__webglFramebuffer,T,0);else if(z){v.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[ie]),v.__webglDepthbuffer[ie]===void 0)v.__webglDepthbuffer[ie]=e.createRenderbuffer(),xt(v.__webglDepthbuffer[ie],T,!1);else{let te=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=v.__webglDepthbuffer[ie];e.bindRenderbuffer(e.RENDERBUFFER,se),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,se)}}else{if(T.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer);if(v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=e.createRenderbuffer(),xt(v.__webglDepthbuffer,T,!1);else{let te=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=v.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,se),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,se)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Dt(T,v,z){let ie=i.get(T);if(v!==void 0)ct(ie.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(z!==void 0)wt(T)}function D(T){let v=T.texture,z=i.get(T),ie=i.get(v);T.addEventListener("dispose",U),I(T);let te=T.textures,se=T.isWebGLCubeRenderTarget===!0,ae=te.length>1;if(!ae){if(ie.__webglTexture===void 0)ie.__webglTexture=e.createTexture();ie.__version=v.version,a.memory.textures++}if(se){z.__webglFramebuffer=[];for(let X=0;X<6;X++)if(v.mipmaps.length>0){z.__webglFramebuffer[X]=[];for(let j=0;j<v.mipmaps.length;j++)z.__webglFramebuffer[X][j]=e.createFramebuffer()}else z.__webglFramebuffer[X]=e.createFramebuffer()}else{if(v.mipmaps.length>0){z.__webglFramebuffer=[];for(let X=0;X<v.mipmaps.length;X++)z.__webglFramebuffer[X]=e.createFramebuffer()}else z.__webglFramebuffer=e.createFramebuffer();if(ae)for(let X=0,j=te.length;X<j;X++){let ce=i.get(te[X]);if(ce.__webglTexture===void 0)ce.__webglTexture=e.createTexture(),a.memory.textures++}if(T.samples>0&&at(T)===!1){z.__webglMultisampledFramebuffer=e.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let X=0;X<te.length;X++){let j=te[X];z.__webglColorRenderbuffer[X]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,z.__webglColorRenderbuffer[X]);let ce=r.convert(j.format,j.colorSpace),L=r.convert(j.type),Q=A(j.internalFormat,ce,L,j.normalized,j.colorSpace,T.isXRRenderTarget===!0),Z=ue(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,Z,Q,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+X,e.RENDERBUFFER,z.__webglColorRenderbuffer[X])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer)z.__webglDepthRenderbuffer=e.createRenderbuffer(),xt(z.__webglDepthRenderbuffer,T,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(se){n.bindTexture(e.TEXTURE_CUBE_MAP,ie.__webglTexture),rt(e.TEXTURE_CUBE_MAP,v);for(let X=0;X<6;X++)if(v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)ct(z.__webglFramebuffer[X][j],T,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,j);else ct(z.__webglFramebuffer[X],T,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);if(E(v))M(e.TEXTURE_CUBE_MAP);else if(v.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,v.mipmaps.length-1);n.unbindTexture()}else if(ae){for(let X=0,j=te.length;X<j;X++){let ce=te[X],L=i.get(ce),Q=e.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)Q=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(Q,L.__webglTexture),rt(Q,ce),ct(z.__webglFramebuffer,T,ce,e.COLOR_ATTACHMENT0+X,Q,0),E(ce))M(Q)}n.unbindTexture()}else{let X=e.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)X=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(X,ie.__webglTexture),rt(X,v),v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)ct(z.__webglFramebuffer[j],T,v,e.COLOR_ATTACHMENT0,X,j);else ct(z.__webglFramebuffer,T,v,e.COLOR_ATTACHMENT0,X,0);if(E(v))M(X);else if(v.mipmaps.length>0)e.texParameteri(X,e.TEXTURE_MAX_LEVEL,v.mipmaps.length-1);n.unbindTexture()}if(T.depthBuffer)wt(T)}function It(T){let v=T.textures;for(let z=0,ie=v.length;z<ie;z++){let te=v[z];if(E(te)&&te.mipmapsAutoUpdate===!0){let se=w(T),ae=i.get(te).__webglTexture;n.bindTexture(se,ae),M(se),n.unbindTexture()}}}let et=[];function bt(T){if(T.samples>0){if(at(T)===!1){let{textures:v,width:z,height:ie}=T,te=e.COLOR_BUFFER_BIT,se=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=i.get(T),X=v.length>1;if(X)for(let ce=0;ce<v.length;ce++)n.bindFramebuffer(e.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let ce=0;ce<v.length;ce++){if(T.resolveDepthBuffer){if(T.depthBuffer)te|=e.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)te|=e.STENCIL_BUFFER_BIT}if(X){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ae.__webglColorRenderbuffer[ce]);let L=i.get(v[ce]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,L,0)}if(e.blitFramebuffer(0,0,z,ie,0,0,z,ie,te,e.NEAREST),l===!0){if(et.length=0,et.push(e.COLOR_ATTACHMENT0+ce),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1)et.push(se);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,et)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),X)for(let ce=0;ce<v.length;ce++){n.bindFramebuffer(e.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,ae.__webglColorRenderbuffer[ce]);let L=i.get(v[ce]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.TEXTURE_2D,L,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let v=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[v])}}}function ue(T){return Math.min(s.maxSamples,T.samples)}function at(T){let v=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Re(T){let v=a.render.frame;if(h.get(T)!==v)h.set(T,v),T.update()}function Ne(T,v){let{colorSpace:z,format:ie,type:te}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return v;if(z!==Go&&z!==bi)if($e.getTransfer(z)===dt){if(ie!==Hn||te!==Mn)De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Ue("WebGLTextures: Unsupported texture color space:",z);return v}function Ut(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)c.width=T.displayWidth,c.height=T.displayHeight;else c.width=T.width,c.height=T.height;return c}this.allocateTextureUnit=Y,this.resetTextureUnits=W,this.getTextureUnits=ee,this.setTextureUnits=le,this.setTexture2D=ve,this.setTexture2DArray=ye,this.setTexture3D=Se,this.setTextureCube=_e,this.rebindTextures=Dt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=at,this.dispose=q}function R_(e,t){function n(i,s=bi){let r,a=$e.getTransfer(s);if(i===Mn)return e.UNSIGNED_BYTE;if(i===so)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ro)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Wh)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Vh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gh)return e.BYTE;if(i===Hh)return e.SHORT;if(i===Ws)return e.UNSIGNED_SHORT;if(i===io)return e.INT;if(i===si)return e.UNSIGNED_INT;if(i===Gn)return e.FLOAT;if(i===hn)return e.HALF_FLOAT;if(i===Xh)return e.ALPHA;if(i===qh)return e.RGB;if(i===Hn)return e.RGBA;if(i===ls)return e.DEPTH_COMPONENT;if(i===ri)return e.DEPTH_STENCIL;if(i===Yh)return e.RED;if(i===ao)return e.RED_INTEGER;if(i===Si)return e.RG;if(i===oo)return e.RG_INTEGER;if(i===lo)return e.RGBA_INTEGER;if(i===zr||i===kr||i===Gr||i===Hr)if(a===dt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===co||i===ho||i===uo||i===fo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===po||i===mo||i===go||i===_o||i===xo||i===Wr||i===vo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===po||i===mo)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===go)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===_o)return r.COMPRESSED_R11_EAC;if(i===xo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Wr)return r.COMPRESSED_RG11_EAC;if(i===vo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yo||i===Mo||i===So||i===bo||i===Eo||i===wo||i===To||i===Ao||i===Ro||i===Co||i===Io||i===Po||i===Lo||i===No)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===So)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Eo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===To)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ao)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ro)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Co)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Io)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Po)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===No)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Do||i===Uo||i===Fo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Do)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Oo||i===Bo||i===Vr||i===zo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Oo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Mi)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var C_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I_=`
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

}`;class Yu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ta(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:C_,fragmentShader:I_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new St(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zu extends Wn{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,f=null,g=typeof XRWebGLBinding<"u",x=new Yu,p={},m=t.getContextAttributes(),b=null,E=null,M=[],w=[],A=new Ve,_=null,y=null,I=new Kt;I.viewport=new Et;let F=new Kt;F.viewport=new Et;let R=[I,F],U=new ml,J=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=M[Y];if(ne===void 0)ne=new Xs,M[Y]=ne;return ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=M[Y];if(ne===void 0)ne=new Xs,M[Y]=ne;return ne.getGripSpace()},this.getHand=function(Y){let ne=M[Y];if(ne===void 0)ne=new Xs,M[Y]=ne;return ne.getHandSpace()};function q(Y){let ne=w.indexOf(Y.inputSource);if(ne===-1)return;let ve=M[ne];if(ve!==void 0)ve.update(Y.inputSource,Y.frame,l||r),ve.dispatchEvent({type:Y.type,data:Y.inputSource})}function K(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",O);for(let Y=0;Y<M.length;Y++){let ne=w[Y];if(ne===null)continue;w[Y]=null,M[Y].disconnect(ne)}J=null,C=null,x.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(b),d=null,u=null,h=null,i=null,E=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(A.width,A.height,!1),y!==null){let Y=y.camera;Y.fov=y.fov,Y.zoom=y.zoom,Y.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){if(s=Y,n.isPresenting===!0)De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){if(a=Y,n.isPresenting===!0)De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&g)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",K),i.addEventListener("inputsourceschange",O),m.xrCompatible!==!0)await t.makeXRCompatible();if(_=e.getPixelRatio(),e.getSize(A),!(g&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ve={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,ve),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new zt(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ve=null,ye=null,Se=null;if(m.depth)Se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=m.stencil?ri:ls,ye=m.stencil?Mi:si;let _e={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(_e),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new zt(u.textureWidth,u.textureHeight,{format:Hn,type:Mn,depthTexture:new ai(u.textureWidth,u.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),le.setContext(i),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(Y){for(let ne=0;ne<Y.removed.length;ne++){let ve=Y.removed[ne],ye=w.indexOf(ve);if(ye>=0)w[ye]=null,M[ye].disconnect(ve)}for(let ne=0;ne<Y.added.length;ne++){let ve=Y.added[ne],ye=w.indexOf(ve);if(ye===-1){for(let _e=0;_e<M.length;_e++)if(_e>=w.length){w.push(ve),ye=_e;break}else if(w[_e]===null){w[_e]=ve,ye=_e;break}if(ye===-1)break}let Se=M[ye];if(Se)Se.connect(ve)}}function P(Y,ne){if(ne===null)Y.matrixWorld.copy(Y.matrix);else Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix);Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let{near:ne,far:ve}=Y;if(x.texture!==null){if(x.depthNear>0)ne=x.depthNear;if(x.depthFar>0)ve=x.depthFar}if(U.near=F.near=I.near=ne,U.far=F.far=I.far=ve,J!==U.near||C!==U.far)i.updateRenderState({depthNear:U.near,depthFar:U.far}),J=U.near,C=U.far;U.layers.mask=Y.layers.mask|6,I.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;let ye=Y.parent,Se=U.cameras;P(U,ye);for(let _e=0;_e<Se.length;_e++)P(Se[_e],ye);if(U.projectionMatrix.copy(I.projectionMatrix),U.projectionMatrixInverse.copy(I.projectionMatrixInverse),y===null&&Y.isPerspectiveCamera)y={camera:Y,fov:Y.fov,zoom:Y.zoom};B(Y,U,ye)};function B(Y,ne,ve){if(ve===null)Y.matrix.copy(ne.matrixWorld);else Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld);if(Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera)Y.fov=ns*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1}this.getCamera=function(){return U},this.getFoveation=function(){if(u===null&&d===null)return;return o},this.setFoveation=function(Y){if(o=Y,u!==null)u.fixedFoveation=Y;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=Y},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(U)},this.getCameraTexture=function(Y){return p[Y]};let W=null;function ee(Y,ne){if(c=ne.getViewerPose(l||r),f=ne,c!==null){let ve=c.views;if(d!==null)e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E);let ye=!1;if(ve.length!==U.cameras.length)U.cameras.length=0,ye=!0;for(let Fe=0;Fe<ve.length;Fe++){let Le=ve[Fe],rt=null;if(d!==null)rt=d.getViewport(Le);else{let ft=h.getViewSubImage(u,Le);if(rt=ft.viewport,Fe===0)e.setRenderTargetTextures(E,ft.colorTexture,ft.depthStencilTexture),e.setRenderTarget(E)}let ke=R[Fe];if(ke===void 0)ke=new Kt,ke.layers.enable(Fe),ke.viewport=new Et,R[Fe]=ke;if(ke.matrix.fromArray(Le.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Le.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(rt.x,rt.y,rt.width,rt.height),Fe===0)U.matrix.copy(ke.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale);if(ye===!0)U.cameras.push(ke)}let Se=i.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let Fe=h.getDepthInformation(ve[0]);if(Fe&&Fe.isValid&&Fe.texture)x.init(Fe,i.renderState)}if(Se&&Se.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let Fe=0;Fe<ve.length;Fe++){let Le=ve[Fe].camera;if(Le){let rt=p[Le];if(!rt)rt=new ta,p[Le]=rt;let ke=h.getCameraImage(Le);rt.sourceTexture=ke}}}}for(let ve=0;ve<M.length;ve++){let ye=w[ve],Se=M[ve];if(ye!==null&&Se!==void 0)Se.update(ye,ne,l||r)}if(W)W(Y,ne);if(ne.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:ne});f=null}let le=new Lu;le.setAnimationLoop(ee),this.setAnimationLoop=function(Y){W=Y},this.dispose=function(){}}}var P_=new ut,$u=new Be;$u.set(-1,0,0,0,1,0,0,0,1);function L_(e,t){function n(p,m){if(p.matrixAutoUpdate===!0)p.updateMatrix();m.value.copy(p.matrix)}function i(p,m){if(m.color.getRGB(p.fogColor.value,nl(e)),m.isFog)p.fogNear.value=m.near,p.fogFar.value=m.far;else if(m.isFogExp2)p.fogDensity.value=m.density}function s(p,m,b,E,M){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(p,m);else if(m.isMeshLambertMaterial){if(r(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(p,m),u(p,m);else if(m.isMeshPhongMaterial){if(r(p,m),h(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(p,m),d(p,m),m.isMeshPhysicalMaterial)f(p,m,M)}else if(m.isMeshMatcapMaterial)r(p,m),g(p,m);else if(m.isMeshDepthMaterial)r(p,m);else if(m.isMeshDistanceMaterial)r(p,m),x(p,m);else if(m.isMeshNormalMaterial)r(p,m);else if(m.isLineBasicMaterial){if(a(p,m),m.isLineDashedMaterial)o(p,m)}else if(m.isPointsMaterial)l(p,m,b,E);else if(m.isSpriteMaterial)c(p,m);else if(m.isShadowMaterial)p.color.value.copy(m.color),p.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(p,m){if(p.opacity.value=m.opacity,m.color)p.diffuse.value.copy(m.color);if(m.emissive)p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.bumpMap){if(p.bumpMap.value=m.bumpMap,n(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===en)p.bumpScale.value*=-1}if(m.normalMap){if(p.normalMap.value=m.normalMap,n(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===en)p.normalScale.value.negate()}if(m.displacementMap)p.displacementMap.value=m.displacementMap,n(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias;if(m.emissiveMap)p.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,p.emissiveMapTransform);if(m.specularMap)p.specularMap.value=m.specularMap,n(m.specularMap,p.specularMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest;let b=t.get(m),{envMap:E,envMapRotation:M}=b;if(E){if(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(P_.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply($u);p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio}if(m.lightMap)p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,p.lightMapTransform);if(m.aoMap)p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,p.aoMapTransform)}function a(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map)p.map.value=m.map,n(m.map,p.mapTransform)}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,E){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=E*.5,m.map)p.map.value=m.map,n(m.map,p.uvTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function c(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){if(m.gradientMap)p.gradientMap.value=m.gradientMap}function d(p,m){if(p.metalness.value=m.metalness,m.metalnessMap)p.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=m.roughness,m.roughnessMap)p.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,p.roughnessMapTransform);if(m.envMap)p.envMapIntensity.value=m.envMapIntensity}function f(p,m,b){if(p.ior.value=m.ior,m.diffuseRoughness>0){if(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(m.sheen>0){if(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)p.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,p.sheenColorMapTransform);if(m.sheenRoughnessMap)p.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)p.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,p.clearcoatMapTransform);if(m.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(p.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===en)p.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)p.dispersion.value=m.dispersion;if(m.retroreflectivity>0)p.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)p.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,p.iridescenceMapTransform);if(m.iridescenceThicknessMap)p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(m.transmission>0){if(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap)p.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=m.thickness,m.thicknessMap)p.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)p.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap)p.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,p.specularColorMapTransform);if(m.specularIntensityMap)p.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,p.specularIntensityMapTransform)}function g(p,m){if(m.matcap)p.matcap.value=m.matcap}function x(p,m){let b=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function N_(e,t,n,i){let s={},r={};function a(b,E){let M=E.program;i.uniformBlockBinding(b,M,s[b.id])}function o(b,E){let M=s[b.id];if(M===void 0)g(b),M=l(b),s[b.id]=M,b.addEventListener("dispose",p);let w=E.program;i.updateUBOMapping(b,w);let A=t.render.frame;if(r[b.id]!==A)c(b),r[b.id]=A}function l(b){let E=e.createBuffer(),{__size:M,usage:w}=b;return e.bindBuffer(e.UNIFORM_BUFFER,E),e.bufferData(e.UNIFORM_BUFFER,M,w),e.bindBuffer(e.UNIFORM_BUFFER,null),E}function c(b){let E=s[b.id],{uniforms:M,__cache:w}=b;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let A=0,_=M.length;A<_;A++){let y=M[A];if(Array.isArray(y))for(let I=0,F=y.length;I<F;I++)h(y[I],A,I,w);else h(y,A,0,w)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(b,E,M,w){if(d(b,E,M,w)===!0){let{__offset:A,value:_}=b;if(Array.isArray(_)){let y=0;for(let I=0;I<_.length;I++){let F=_[I],R=x(F,!0);u(F,b.__data,y),y+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,b.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,b.__data)}}function u(b,E,M){if(typeof b==="number"||typeof b==="boolean")E[M]=b;else if(b.isMatrix3)E[M]=b.elements[0],E[M+1]=b.elements[1],E[M+2]=b.elements[2],E[M+3]=0,E[M+4]=b.elements[3],E[M+5]=b.elements[4],E[M+6]=b.elements[5],E[M+7]=0,E[M+8]=b.elements[6],E[M+9]=b.elements[7],E[M+10]=b.elements[8],E[M+11]=0;else if(ArrayBuffer.isView(b))E.set(b.subarray(0,E.length-M),M);else b.toArray(E,M)}function d(b,E,M,w){let A=b.value,_=E+"_"+M;if(Array.isArray(A)){if(w[_]===void 0)w[_]=[];let y=w[_],I=!1;for(let F=0;F<A.length;F++)if(f(A[F],y,F)===!0)I=!0;return I}return f(A,w,_)}function f(b,E,M){if(E[M]===void 0){if(typeof b==="number"||typeof b==="boolean")E[M]=b;else if(ArrayBuffer.isView(b))E[M]=b.slice();else E[M]=b.clone();return!0}else{let w=E[M];if(typeof b==="number"||typeof b==="boolean"){if(w!==b)return E[M]=b,!0}else if(ArrayBuffer.isView(b))return!0;else if(w.equals(b)===!1)return w.copy(b),!0}return!1}function g(b){let E=b.uniforms,M=0,w=16;for(let _=0,y=E.length;_<y;_++){let I=Array.isArray(E[_])?E[_]:[E[_]];for(let F=0,R=I.length;F<R;F++){let U=I[F],J=Array.isArray(U.value)?U.value:[U.value],C=Array.isArray(E[_])||Array.isArray(U.value),q=M;for(let O=0,P=J.length;O<P;O++){let B=J[O],W=x(B,C),ee=M%w,le=ee%W.boundary,Y=ee+le;if(M+=le,Y!==0&&w-Y<W.storage)M+=w-Y;if(O===0)q=M;M+=W.storage}let K=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new K((M-q)/Float32Array.BYTES_PER_ELEMENT),U.__offset=q}}let A=M%w;if(A>0)M+=w-A;return b.__size=M,b.__cache={},this}function x(b,E){let M={boundary:0,storage:0};if(typeof b==="number"||typeof b==="boolean")M.boundary=4,M.storage=4;else if(b.isVector2)M.boundary=8,M.storage=8;else if(b.isVector3||b.isColor)M.boundary=16,M.storage=12;else if(b.isVector4)M.boundary=16,M.storage=16;else if(b.isMatrix3)M.boundary=16,M.storage=48;else if(b.isMatrix4)M.boundary=16,M.storage=64;else if(b.isTexture)De("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(b))M.boundary=16,M.storage=b.byteLength;else De("WebGLRenderer: Unsupported uniform value type.",b);if(E===!0)M.boundary=16,M.storage=Math.ceil(M.storage/16)*16;return M}function p(b){let E=b.target;E.removeEventListener("dispose",p),e.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let b in s)e.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var D_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cn=null;function U_(){if(Cn===null)Cn=new Jr(D_,16,16,Si,hn),Cn.name="DFG_LUT",Cn.minFilter=cn,Cn.magFilter=cn,Cn.wrapS=Or,Cn.wrapT=Or,Cn.generateMipmaps=!1,Cn.needsUpdate=!0;return Cn}class Sl{constructor(e={}){let{canvas:t=eu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Mn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let g=d,x=new Set([lo,oo,ao]),p=new Set([Mn,si,Ws,Mi,so,ro]),m=new Uint32Array(4),b=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},M=null,w=null,A=[],_=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,R=null,U=null,J=null,C=null;this._outputColorSpace=Ei;let q=0,K=0,O=null,P=-1,B=null,W=new Et,ee=new Et,le=null,Y=new Oe(0),ne=0,{width:ve,height:ye}=t,Se=1,_e=null,qe=null,Fe=new Et(0,0,ve,ye),Le=new Et(0,0,ve,ye),rt=!1,ke=new is,ft=new jr,He=!1,gt=!1,Ze=new ut,ct=new H,xt=new Et,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function Dt(){return O===null?Se:1}let D=n;function It(S,N){return t.getContext(S,N)}let et,bt,ue,at,Re,Ne,Ut,T,v,z,ie,te,se,ae,X,j,ce,L,Q,Z,re,oe,fe;try{let S={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${sh}`);if(t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",We,!1),D===null){if(D=It("webgl2",S),D===null)if(It("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ce()}catch(S){throw t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",We,!1),Ue("WebGLRenderer: "+S.message),S}function Ce(){if(et=new qg(D),et.init(),re=new R_(D,et),bt=new Ug(D,et,e,re),ue=new T_(D,et),bt.reversedDepthBuffer&&u)ue.buffers.depth.setReversed(!0);U=D.createFramebuffer(),J=D.createFramebuffer(),C=D.createFramebuffer(),at=new $g(D),Re=new d_,Ne=new A_(D,et,ue,Re,bt,re,at),Ut=new Xg(I),T=new Kf(D),oe=new Ng(D,T),v=new Yg(D,T,at,oe),z=new Kg(D,v,T,oe,at),L=new Jg(D,bt,Ne),X=new Fg(Re),ie=new u_(I,Ut,et,bt,oe,X),te=new L_(I,Re),se=new p_,ae=new y_(et),ce=new Lg(I,Ut,ue,z,f,o),j=new w_(I,z,bt),fe=new N_(D,at,bt,ue),Q=new Dg(D,et,at),Z=new Zg(D,et,at),at.programs=ie.programs,I.capabilities=bt,I.extensions=et,I.properties=Re,I.renderLists=se,I.shadowMap=j,I.state=ue,I.info=at}if(g!==Mn)y=new Qg(g,t.width,t.height,a,i,s);let Ae=new Zu(I,D);this.xr=Ae,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let S=et.get("WEBGL_lose_context");if(S)S.loseContext()},this.forceContextRestore=function(){let S=et.get("WEBGL_lose_context");if(S)S.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(S){if(S===void 0)return;Se=S,this.setSize(ve,ye,!1)},this.getSize=function(S){return S.set(ve,ye)},this.setSize=function(S,N,V=!0){if(Ae.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}if(ve=S,ye=N,t.width=Math.floor(S*Se),t.height=Math.floor(N*Se),V===!0)t.style.width=S+"px",t.style.height=N+"px";if(y!==null)y.setSize(t.width,t.height);this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(ve*Se,ye*Se).floor()},this.setDrawingBufferSize=function(S,N,V){ve=S,ye=N,Se=V,t.width=Math.floor(S*V),t.height=Math.floor(N*V),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(g===Mn){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(W)},this.getViewport=function(S){return S.copy(Fe)},this.setViewport=function(S,N,V,k){if(S.isVector4)Fe.set(S.x,S.y,S.z,S.w);else Fe.set(S,N,V,k);ue.viewport(W.copy(Fe).multiplyScalar(Dt()).round())},this.getScissor=function(S){return S.copy(Le)},this.setScissor=function(S,N,V,k){if(S.isVector4)Le.set(S.x,S.y,S.z,S.w);else Le.set(S,N,V,k);ue.scissor(ee.copy(Le).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(S){ue.setScissorTest(rt=S)},this.setOpaqueSort=function(S){_e=S},this.setTransparentSort=function(S){qe=S},this.getClearColor=function(S){return S.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor(...arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,V=!0){let k=0;if(S){let G=!1;if(O!==null){let de=O.texture.format;G=x.has(de)}if(G){let de=O.texture.type,Me=p.has(de),he=ce.getClearColor(),xe=ce.getClearAlpha(),{r:Te,g:Ge,b:Je}=he;if(Me)m[0]=Te,m[1]=Ge,m[2]=Je,m[3]=xe,D.clearBufferuiv(D.COLOR,0,m);else b[0]=Te,b[1]=Ge,b[2]=Je,b[3]=xe,D.clearBufferiv(D.COLOR,0,b)}else k|=D.COLOR_BUFFER_BIT}if(N)k|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(V)k|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(k!==0)D.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),R=S},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",We,!1),ce.dispose(),se.dispose(),ae.dispose(),Ne.dispose(),Re.dispose(),Ut.dispose(),z.dispose(),v.dispose(),oe.dispose(),fe.dispose(),ie.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Ec),Ae.removeEventListener("sessionend",wc),pi.stop()};function me(S){S.preventDefault(),Zo("WebGLRenderer: Context Lost."),F=!0}function Pe(){Zo("WebGLRenderer: Context Restored."),F=!1;let S=at.autoReset,N=j.enabled,V=j.autoUpdate,k=j.needsUpdate,G=j.type;Ce(),at.autoReset=S,j.enabled=N,j.autoUpdate=V,j.needsUpdate=k,j.type=G}function We(S){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ge(S){let N=S.target;N.removeEventListener("dispose",ge),pt(N)}function pt(S){Ft(S),Re.remove(S)}function Ft(S){let N=Re.get(S).programs;if(N!==void 0){if(N.forEach(function(V){ie.releaseProgram(V)}),S.isShaderMaterial)ie.releaseShaderCache(S)}}this.renderBufferDirect=function(S,N,V,k,G,de){if(N===null)N=yt;let Me=G.isMesh&&G.matrixWorld.determinantAffine()<0,he=Xd(S,N,V,k,G);ue.setMaterial(k,Me);let xe=V.index,Te=1;if(k.wireframe===!0){if(xe=v.getWireframeAttribute(V),xe===void 0)return;Te=2}let Ge=V.drawRange,Je=V.attributes.position,be=Ge.start*Te,Ke=(Ge.start+Ge.count)*Te;if(de!==null)be=Math.max(be,de.start*Te),Ke=Math.min(Ke,(de.start+de.count)*Te);if(xe!==null)be=Math.max(be,0),Ke=Math.min(Ke,xe.count);else if(Je!==void 0&&Je!==null)be=Math.max(be,0),Ke=Math.min(Ke,Je.count);let Tt=Ke-be;if(Tt<0||Tt===1/0)return;oe.setup(G,k,he,V,xe);let _t,mt=Q;if(xe!==null)_t=T.get(xe),mt=Z,mt.setIndex(_t);if(G.isMesh)if(k.wireframe===!0)ue.setLineWidth(k.wireframeLinewidth*Dt()),mt.setMode(D.LINES);else mt.setMode(D.TRIANGLES);else if(G.isLine){let Ht=k.linewidth;if(Ht===void 0)Ht=1;if(ue.setLineWidth(Ht*Dt()),G.isLineSegments)mt.setMode(D.LINES);else if(G.isLineLoop)mt.setMode(D.LINE_LOOP);else mt.setMode(D.LINE_STRIP)}else if(G.isPoints)mt.setMode(D.POINTS);else if(G.isSprite)mt.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(!et.get("WEBGL_multi_draw")){let{_multiDrawStarts:Ht,_multiDrawCounts:Ee,_multiDrawCount:$t}=G,ot=xe?T.get(xe).bytesPerElement:1,mi=Re.get(k).currentProgram.getUniforms();for(let Wt=0;Wt<$t;Wt++)mi.setValue(D,"_gl_DrawID",Wt),mt.render(Ht[Wt]/ot,Ee[Wt])}else mt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)mt.renderInstances(be,Tt,G.count);else if(V.isInstancedBufferGeometry){let Ht=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ee=Math.min(V.instanceCount,Ht);mt.renderInstances(be,Tt,Ee)}else mt.render(be,Tt)};function Nn(S,N,V,k){if(R!==null&&S.isNodeMaterial)R.setObject(k,S);if(He===!0)X.setState(S,V,!1);if(S.transparent===!0&&S.side===Rn&&S.forceSinglePass===!1)S.side=en,S.needsUpdate=!0,ys(S,N,k),S.side=rs,S.needsUpdate=!0,ys(S,N,k),S.side=Rn;else ys(S,N,k)}this.compile=function(S,N,V=null){if(V===null)V=S;if(R!==null)R.renderStart(S,N,V);if(w=ae.get(V),w.init(N),_.push(w),V.traverseVisible(function(G){if(G.isLight&&G.layers.test(N.layers)){if(w.pushLight(G),G.castShadow)w.pushShadow(G)}}),S!==V)S.traverseVisible(function(G){if(G.isLight&&G.layers.test(N.layers)){if(w.pushLight(G),G.castShadow)w.pushShadow(G)}});if(w.setupLights(),R!==null)R.updateLights(w.state.lightsArray);if(gt=this.localClippingEnabled,He=X.init(this.clippingPlanes,gt),He===!0)X.setGlobalState(this.clippingPlanes,N);if(R!==null)j.render(w.state.shadowsArray,V,N);let k=new Set;if(S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let de=G.material;if(de)if(Array.isArray(de))for(let Me=0;Me<de.length;Me++){let he=de[Me];Nn(he,V,N,G),k.add(he)}else Nn(de,V,N,G),k.add(de)}),w=_.pop(),R!==null)R.renderEnd();return k},this.compileAsync=function(S,N,V=null){let k=this.compile(S,N,V);return new Promise((G)=>{function de(){if(k.forEach(function(Me){let xe=Re.get(Me).currentProgram;if(xe===void 0||xe.isReady())k.delete(Me)}),k.size===0){G(S);return}setTimeout(de,10)}if(et.get("KHR_parallel_shader_compile")!==null)de();else setTimeout(de,10)})};let Pa=null;function Wd(S){if(Pa)Pa(S)}function Ec(){pi.stop()}function wc(){pi.start()}let pi=new Lu;if(pi.setAnimationLoop(Wd),typeof self<"u")pi.setContext(self);this.setAnimationLoop=function(S){Pa=S,Ae.setAnimationLoop(S),S===null?pi.stop():pi.start()},Ae.addEventListener("sessionstart",Ec),Ae.addEventListener("sessionend",wc),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(R!==null)R.renderStart(S,N);let V=Ae.enabled===!0&&Ae.isPresenting===!0,k=y!==null&&(O===null||V)&&y.begin(I,O);if(S.matrixWorldAutoUpdate===!0)S.updateMatrixWorld();if(N.parent===null&&N.matrixWorldAutoUpdate===!0)N.updateMatrixWorld();if(Ae.enabled===!0&&Ae.isPresenting===!0&&(y===null||y.isCompositing()===!1)){if(Ae.cameraAutoUpdate===!0)Ae.updateCamera(N);N=Ae.getCamera()}if(S.isScene===!0)S.onBeforeRender(I,S,N,O);if(w=ae.get(S,_.length),w.init(N),w.state.textureUnits=Ne.getTextureUnits(),_.push(w),Ze.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera)ft.setFromArrayCamera(N);else ke.setFromProjectionMatrix(Ze,Yo,N.reversedDepth);if(gt=this.localClippingEnabled,He=X.init(this.clippingPlanes,gt),M=se.get(S,A.length),M.init(),A.push(M),this.info.render.frame++,Ae.enabled===!0&&Ae.isPresenting===!0){let Me=I.xr.getDepthSensingMesh();if(Me!==null)La(Me,N,-1/0,I.sortObjects)}if(La(S,N,0,I.sortObjects),M.finish(),R!==null)R.updateLights(w.state.lightsArray);if(I.sortObjects===!0)M.sort(_e,qe);if(wt=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,wt)ce.addToRenderList(M,S);if(this.info.autoReset===!0)this.info.reset();if(He===!0)X.beginShadows();let G=w.state.shadowsArray;if(j.render(G,S,N),He===!0)X.endShadows();if((k&&y.hasRenderPass())===!1){let Me=M.opaque,he=M.transmissive;if(w.setupLights(),N.isArrayCamera){let xe=N.cameras;if(he.length>0)for(let Te=0,Ge=xe.length;Te<Ge;Te++){let Je=xe[Te];Ac(Me,he,S,Je)}if(wt)ce.render(S);for(let Te=0,Ge=xe.length;Te<Ge;Te++){let Je=xe[Te];Tc(M,S,Je,Je.viewport)}}else{if(he.length>0)Ac(Me,he,S,N);if(wt)ce.render(S);Tc(M,S,N)}}if(O!==null&&K===0)Ne.updateMultisampleRenderTarget(O),Ne.updateRenderTargetMipmap(O);if(k)y.end(I);if(S.isScene===!0)S.onAfterRender(I,S,N);if(oe.resetDefaultState(),P=-1,B=null,_.pop(),_.length>0){if(w=_[_.length-1],Ne.setTextureUnits(w.state.textureUnits),He===!0)X.setGlobalState(I.clippingPlanes,w.state.camera)}else w=null;if(A.pop(),A.length>0)M=A[A.length-1];else M=null;if(R!==null)R.renderEnd()};function La(S,N,V,k){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD){if(S.autoUpdate===!0)S.update(N)}else if(S.isLight){if(w.pushLight(S),S.castShadow)w.pushShadow(S)}else if(S.isSprite){let Me=N.isArrayCamera?ft:ke;if(!S.frustumCulled||S.intersectsFrustum(Me)){if(k)xt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ze);let he=z.update(S),xe=S.material;if(xe.visible)M.push(S,he,xe,V,xt.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Me=N.isArrayCamera?ft:ke;if(!S.frustumCulled||S.intersectsFrustum(Me)){let he=z.update(S),xe=S.material;if(k){if(S.boundingSphere!==void 0){if(S.boundingSphere===null)S.computeBoundingSphere();xt.copy(S.boundingSphere.center)}else{if(he.boundingSphere===null)he.computeBoundingSphere();xt.copy(he.boundingSphere.center)}xt.applyMatrix4(S.matrixWorld).applyMatrix4(Ze)}if(Array.isArray(xe)){let Te=he.groups;for(let Ge=0,Je=Te.length;Ge<Je;Ge++){let be=Te[Ge],Ke=xe[be.materialIndex];if(Ke&&Ke.visible)M.push(S,he,Ke,V,xt.z,be,N)}}else if(xe.visible)M.push(S,he,xe,V,xt.z,null,N)}}}let de=S.children;for(let Me=0,he=de.length;Me<he;Me++)La(de[Me],N,V,k)}function Tc(S,N,V,k){let{opaque:G,transmissive:de,transparent:Me}=S;if(w.setupLightsView(V),He===!0)X.setGlobalState(I.clippingPlanes,V);if(k)ue.viewport(W.copy(k));if(G.length>0)dr(G,N,V);if(de.length>0)dr(de,N,V);if(Me.length>0)dr(Me,N,V);ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Ac(S,N,V,k){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[k.id]===void 0){let be=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[k.id]=new zt(1,1,{generateMipmaps:!0,type:be?hn:Mn,minFilter:ii,samples:Math.max(4,bt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let de=w.state.transmissionRenderTarget[k.id],Me=k.viewport||W;de.setSize(Me.z*I.transmissionResolutionScale,Me.w*I.transmissionResolutionScale);let he=I.getRenderTarget(),xe=I.getActiveCubeFace(),Te=I.getActiveMipmapLevel();if(I.setRenderTarget(de),I.getClearColor(Y),ne=I.getClearAlpha(),ne<1)I.setClearColor(16777215,.5);if(I.clear(),wt)ce.render(V);let Ge=I.toneMapping;I.toneMapping=ln;let Je=k.viewport;if(k.viewport!==void 0)k.viewport=void 0;if(w.setupLightsView(k),He===!0)X.setGlobalState(I.clippingPlanes,k);if(dr(S,V,k),Ne.updateMultisampleRenderTarget(de),Ne.updateRenderTargetMipmap(de),et.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let Ke=0,Tt=N.length;Ke<Tt;Ke++){let _t=N[Ke],{object:mt,geometry:Ht,material:Ee,group:$t}=_t;if(Ee.side===Rn&&mt.layers.test(k.layers)){let ot=Ee.side;Ee.side=en,Ee.needsUpdate=!0,Rc(mt,V,k,Ht,Ee,$t),Ee.side=ot,Ee.needsUpdate=!0,be=!0}}if(be===!0)Ne.updateMultisampleRenderTarget(de),Ne.updateRenderTargetMipmap(de)}if(I.setRenderTarget(he,xe,Te),I.setClearColor(Y,ne),Je!==void 0)k.viewport=Je;I.toneMapping=Ge}function dr(S,N,V){let k=N.isScene===!0?N.overrideMaterial:null;for(let G=0,de=S.length;G<de;G++){let Me=S[G],{object:he,geometry:xe,group:Te}=Me,Ge=Me.material;if(Ge.allowOverride===!0&&k!==null)Ge=k;if(he.layers.test(V.layers))Rc(he,N,V,xe,Ge,Te)}}function Rc(S,N,V,k,G,de){if(R!==null&&G.isNodeMaterial)R.setObject(S,G);if(S.onBeforeRender(I,N,V,k,G,de),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(I,N,V,k,S,de),G.transparent===!0&&G.side===Rn&&G.forceSinglePass===!1)G.side=en,G.needsUpdate=!0,I.renderBufferDirect(V,N,k,G,S,de),G.side=rs,G.needsUpdate=!0,I.renderBufferDirect(V,N,k,G,S,de),G.side=Rn;else I.renderBufferDirect(V,N,k,G,S,de);S.onAfterRender(I,N,V,k,G,de)}function Cc(S){let N=0;for(let V of S)if(V.texture!==null)N++;return N}function ys(S,N,V){if(N.isScene!==!0)N=yt;let k=Re.get(S),G=w.state.lights,de=w.state.shadowsArray,Me=G.state.version,he=ie.getParameters(S,G.state,de,N,V,w.state.lightProbeGridArray),xe=ie.getProgramCacheKey(he),Te=k.programs;k.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,k.fog=N.fog;let Ge=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;if(k.envMap=Ut.get(S.envMap||k.environment,Ge),k.envMapRotation=k.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Te===void 0)S.addEventListener("dispose",ge),Te=new Map,k.programs=Te,k.programVariants=new Map;let Je=Te.get(xe);if(Je!==void 0){if(k.currentProgram===Je&&k.lightsStateVersion===Me)return Pc(S,he),Je}else{if(he.uniforms=ie.getUniforms(S),R!==null&&S.isNodeMaterial)R.build(S,V,he);S.onBeforeCompile(he,I),Je=ie.acquireProgram(he,xe),Te.set(xe,Je),k.uniforms=he.uniforms}let be=k.uniforms;if(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)be.clippingPlanes=X.uniform;if(Pc(S,he),k.needsLights=Yd(S),k.lightsStateVersion=Me,k.needsLights)be.ambientLightColor.value=G.state.ambient,be.lightProbe.value=G.state.probe,be.sunLights.value=G.state.sun,be.sunLightShadows.value=G.state.sunShadow,be.directionalLights.value=G.state.directional,be.directionalLightShadows.value=G.state.directionalShadow,be.spotLights.value=G.state.spot,be.spotLightShadows.value=G.state.spotShadow,be.rectAreaLights.value=G.state.rectArea,be.ltc_1.value=G.state.rectAreaLTC1,be.ltc_2.value=G.state.rectAreaLTC2,be.pointLights.value=G.state.point,be.pointLightShadows.value=G.state.pointShadow,be.hemisphereLights.value=G.state.hemi,be.sunShadowMatrix.value=G.state.sunShadowMatrix,be.sunShadowCascade.value=G.state.sunShadowCascade,be.directionalShadowMatrix.value=G.state.directionalShadowMatrix,be.spotLightMatrix.value=G.state.spotLightMatrix,be.spotLightMap.value=G.state.spotLightMap,be.pointShadowMatrix.value=G.state.pointShadowMatrix;return k.numLightProbeGrids=Cc(w.state.lightProbeGridArray),k.currentProgram=Je,k.uniformsList=null,Je}function Vd(S,N,V,k,G){let de=Re.get(S),Me=de.currentProgram.id+","+k+","+G,he=de.programVariants.get(Me);if(he===void 0)he=ys(S,N,V),de.programVariants.set(Me,he);else de.currentProgram=he,de.uniformsList=null,de.outputColorSpace=k,de.toneMapping=G;return he}function Ic(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=er.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Pc(S,N){let V=Re.get(S);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function Xd(S,N,V,k,G){if(N.isScene!==!0)N=yt;Ne.resetTextureUnits();let de=N.fog,Me=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?N.environment:null,he=O===null?I.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:$e.workingColorSpace,xe=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Te=Ut.get(k.envMap||Me,xe),Ge=k.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Je=!!V.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),be=!!V.morphAttributes.position,Ke=!!V.morphAttributes.normal,Tt=!!V.morphAttributes.color,_t=ln;if(k.toneMapped){if(O===null||O.isXRRenderTarget===!0)_t=I.toneMapping}let mt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ht=mt!==void 0?mt.length:0,Ee=Re.get(k),$t=w.state.lights;if(He===!0){if(gt===!0||S!==B){let Mt=S===B&&k.id===P;X.setState(k,S,Mt)}}let ot=!1,mi=!1;if(k.version===Ee.__version){if(Ee.needsLights&&Ee.lightsStateVersion!==$t.state.version)ot=!0;else if(G.isBatchedMesh&&Ee.batching===!1)ot=!0;else if(!G.isBatchedMesh&&Ee.batching===!0)ot=!0;else if(G.isBatchedMesh&&Ee.batchingColor===!0&&G._colorsTexture===null)ot=!0;else if(G.isBatchedMesh&&Ee.batchingColor===!1&&G._colorsTexture!==null)ot=!0;else if(G.isInstancedMesh&&Ee.instancing===!1)ot=!0;else if(!G.isInstancedMesh&&Ee.instancing===!0)ot=!0;else if(G.isSkinnedMesh&&Ee.skinning===!1)ot=!0;else if(!G.isSkinnedMesh&&Ee.skinning===!0)ot=!0;else if(G.isInstancedMesh&&Ee.instancingColor===!0&&G.instanceColor===null)ot=!0;else if(G.isInstancedMesh&&Ee.instancingColor===!1&&G.instanceColor!==null)ot=!0;else if(G.isInstancedMesh&&Ee.instancingMorph===!0&&G.morphTexture===null)ot=!0;else if(G.isInstancedMesh&&Ee.instancingMorph===!1&&G.morphTexture!==null)ot=!0;else if(Ee.envMap!==Te)ot=!0;else if(k.fog===!0&&Ee.fog!==de)ot=!0;else if(Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==X.numPlanes||Ee.numIntersection!==X.numIntersection))ot=!0;else if(Ee.vertexAlphas!==Ge)ot=!0;else if(Ee.vertexTangents!==Je)ot=!0;else if(Ee.morphTargets!==be)ot=!0;else if(Ee.morphNormals!==Ke)ot=!0;else if(Ee.morphColors!==Tt)ot=!0;else if(Ee.morphTargetsCount!==Ht)ot=!0;else if(Ee.numLightProbeGrids!==Cc(w.state.lightProbeGridArray))ot=!0;else if(Ee.outputColorSpace!==he||Ee.toneMapping!==_t)mi=!0}else ot=!0,Ee.__version=k.version;let Wt=Ee.currentProgram;if(ot===!0||mi===!0){if(Wt=mi===!0?Vd(k,N,G,he,_t):ys(k,N,G),R&&k.isNodeMaterial)R.onUpdateProgram(k,Wt,Ee)}let fr=!1,Kn=!1,gi=!1,it=Wt.getUniforms(),kt=Ee.uniforms;if(ue.useProgram(Wt.program))fr=!0,Kn=!0,gi=!0;if(k.id!==P)P=k.id,Kn=!0;if(fr||B!==S){if(ue.buffers.depth.getReversed()&&S.reversedDepth!==!0)S._reversedDepth=!0,S.updateProjectionMatrix();it.setValue(D,"projectionMatrix",S.projectionMatrix),it.setValue(D,"viewMatrix",S.matrixWorldInverse);let Ot=it.map.cameraPosition;if(Ot!==void 0)Ot.setValue(D,ct.setFromMatrixPosition(S.matrixWorld));if(bt.logarithmicDepthBuffer)it.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2));if(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)it.setValue(D,"isOrthographic",S.isOrthographicCamera===!0);if(B!==S)B=S,Kn=!0,gi=!0}if(Ee.needsLights){if($t.state.sunShadowMap.length>0)it.setValue(D,"sunShadowMap",$t.state.sunShadowMap,Ne);if($t.state.directionalShadowMap.length>0)it.setValue(D,"directionalShadowMap",$t.state.directionalShadowMap,Ne);if($t.state.spotShadowMap.length>0)it.setValue(D,"spotShadowMap",$t.state.spotShadowMap,Ne);if($t.state.pointShadowMap.length>0)it.setValue(D,"pointShadowMap",$t.state.pointShadowMap,Ne)}if(G.isSkinnedMesh){it.setOptional(D,G,"bindMatrix"),it.setOptional(D,G,"bindMatrixInverse");let Mt=G.skeleton;if(Mt){if(Mt.boneTexture===null)Mt.computeBoneTexture();it.setValue(D,"boneTexture",Mt.boneTexture,Ne)}}if(G.isBatchedMesh){if(it.setOptional(D,G,"batchingTexture"),it.setValue(D,"batchingTexture",G._matricesTexture,Ne),it.setOptional(D,G,"batchingIdTexture"),it.setValue(D,"batchingIdTexture",G._indirectTexture,Ne),it.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null)it.setValue(D,"batchingColorTexture",G._colorsTexture,Ne)}let mn=V.morphAttributes;if(mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)L.update(G,V,Wt);if(Kn||Ee.receiveShadow!==G.receiveShadow)Ee.receiveShadow=G.receiveShadow,it.setValue(D,"receiveShadow",G.receiveShadow);if((k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&N.environment!==null)kt.envMapIntensity.value=N.environmentIntensity;if(kt.dfgLUT!==void 0)kt.dfgLUT.value=U_();if(Kn){if(it.setValue(D,"toneMappingExposure",I.toneMappingExposure),Ee.needsLights)qd(kt,gi);if(de&&k.fog===!0)te.refreshFogUniforms(kt,de);if(te.refreshMaterialUniforms(kt,k,Se,ye,w.state.transmissionRenderTarget[S.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let Mt=E,Ot=0;for(let Dn of w.state.lightProbeGridArray){if(Dn.texture===null)continue;Mt.textures[Ot]=Dn.texture,Mt.min[Ot]=Dn.boundingBox.min,Mt.max[Ot]=Dn.boundingBox.max,Mt.resolution[Ot]=Dn.resolution,Ot++}for(let Dn in Mt)Mt[Dn].length=Ot;kt.probesSH.value=Mt.textures,kt.probesMin.value=Mt.min,kt.probesMax.value=Mt.max,kt.probesResolution.value=Mt.resolution}er.upload(D,Ic(Ee),kt,Ne)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0)er.upload(D,Ic(Ee),kt,Ne),k.uniformsNeedUpdate=!1;if(k.isSpriteMaterial)it.setValue(D,"center",G.center);if(it.setValue(D,"modelViewMatrix",G.modelViewMatrix),it.setValue(D,"normalMatrix",G.normalMatrix),it.setValue(D,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){let Mt=k.uniformsGroups;for(let Ot=0,Dn=Mt.length;Ot<Dn;Ot++){let Nc=Mt[Ot];fe.update(Nc,Wt),fe.bind(Nc,Wt)}}return Wt}function qd(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Yd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(S,N,V){let k=Re.get(S);if(k.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1)k.__useRenderToTexture=!1;Re.get(S.texture).__webglTexture=N,Re.get(S.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:V,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let V=Re.get(S);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,V=0){O=S,q=N,K=V;let k=null,G=!1,de=!1;if(S){let he=Re.get(S);if(he.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(D.FRAMEBUFFER,he.__webglFramebuffer),W.copy(S.viewport),ee.copy(S.scissor),le=S.scissorTest,ue.viewport(W),ue.scissor(ee),ue.setScissorTest(le),P=-1;return}else if(he.__webglFramebuffer===void 0)Ne.setupRenderTarget(S);else if(he.__hasExternalTextures)Ne.rebindTextures(S,Re.get(S.texture).__webglTexture,Re.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ge=S.depthTexture;if(he.__boundDepthTexture!==Ge){if(Ge!==null&&Re.has(Ge)&&(S.width!==Ge.image.width||S.height!==Ge.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(S)}}let xe=S.texture;if(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)de=!0;let Te=Re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget){if(Array.isArray(Te[N]))k=Te[N][V];else k=Te[N];G=!0}else if(S.samples>0&&Ne.useMultisampledRTT(S)===!1)k=Re.get(S).__webglMultisampledFramebuffer;else if(Array.isArray(Te))k=Te[V];else k=Te;W.copy(S.viewport),ee.copy(S.scissor),le=S.scissorTest}else W.copy(Fe).multiplyScalar(Se).floor(),ee.copy(Le).multiplyScalar(Se).floor(),le=rt;if(V!==0)k=U;if(ue.bindFramebuffer(D.FRAMEBUFFER,k))ue.drawBuffers(S,k);if(ue.viewport(W),ue.scissor(ee),ue.setScissorTest(le),G){let he=Re.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,he.__webglTexture,V)}else if(de){let he=N;for(let xe=0;xe<S.textures.length;xe++){let Te=Re.get(S.textures[xe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+xe,Te.__webglTexture,V,he)}}else if(S!==null&&V!==0){let he=Re.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,he.__webglTexture,V)}P=-1};function Lc(S){let N=Re.get(S);if(N.__readFormat!==S.format||N.__readType!==S.type)N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=bt.textureFormatReadable(S.format),N.__typeReadable=bt.textureTypeReadable(S.type);return N}if(this.readRenderTargetPixels=function(S,N,V,k,G,de,Me,he=0){if(!(S&&S.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Me!==void 0){if(xe=xe[Me],Array.isArray(xe))xe=xe[0]}if(xe){ue.bindFramebuffer(D.FRAMEBUFFER,xe);try{let Te=S.textures[he],{format:Ge,type:Je}=Te;if(S.textures.length>1)D.readBuffer(D.COLOR_ATTACHMENT0+he);let be=Lc(Te);if(be.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(N>=0&&N<=S.width-k&&(V>=0&&V<=S.height-G))D.readPixels(N,V,k,G,re.convert(Ge),re.convert(Je),de)}finally{let Te=O!==null?Re.get(O).__webglFramebuffer:null;ue.bindFramebuffer(D.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(S,N,V,k,G,de,Me,he=0){if(!(S&&S.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Me!==void 0){if(xe=xe[Me],Array.isArray(xe))xe=xe[0]}if(xe)if(N>=0&&N<=S.width-k&&(V>=0&&V<=S.height-G)){ue.bindFramebuffer(D.FRAMEBUFFER,xe);let Te=S.textures[he],{format:Ge,type:Je}=Te;if(S.textures.length>1)D.readBuffer(D.COLOR_ATTACHMENT0+he);let be=Lc(Te);if(be.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ke),D.bufferData(D.PIXEL_PACK_BUFFER,de.byteLength,D.STREAM_READ),D.readPixels(N,V,k,G,re.convert(Ge),re.convert(Je),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let Tt=O!==null?Re.get(O).__webglFramebuffer:null;ue.bindFramebuffer(D.FRAMEBUFFER,Tt);let _t=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await nu(D,_t,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ke),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,de),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ke),D.deleteSync(_t),de}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,V=0){let k=Math.pow(2,-V),G=Math.floor(S.image.width*k),de=Math.floor(S.image.height*k),Me=N!==null?N.x:0,he=N!==null?N.y:0;Ne.setTexture2D(S,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,Me,he,G,de),ue.unbindTexture()},this.copyTextureToTexture=function(S,N,V=null,k=null,G=0,de=0){let Me,he,xe,Te,Ge,Je,be,Ke,Tt,_t=S.isCompressedTexture?S.mipmaps[de]:S.image;if(V!==null)Me=V.max.x-V.min.x,he=V.max.y-V.min.y,xe=V.isBox3?V.max.z-V.min.z:1,Te=V.min.x,Ge=V.min.y,Je=V.isBox3?V.min.z:0;else{let it=Math.pow(2,-G);if(Me=Math.floor(_t.width*it),he=Math.floor(_t.height*it),S.isDataArrayTexture)xe=_t.depth;else if(S.isData3DTexture)xe=Math.floor(_t.depth*it);else xe=1;Te=0,Ge=0,Je=0}if(k!==null)be=k.x,Ke=k.y,Tt=k.z;else be=0,Ke=0,Tt=0;let mt=re.convert(N.format),Ht=re.convert(N.type),Ee;if(N.isData3DTexture)Ne.setTexture3D(N,0),Ee=D.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)Ne.setTexture2DArray(N,0),Ee=D.TEXTURE_2D_ARRAY;else Ne.setTexture2D(N,0),Ee=D.TEXTURE_2D;ue.activeTexture(D.TEXTURE0),ue.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),ue.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ue.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let $t=ue.getParameter(D.UNPACK_ROW_LENGTH),ot=ue.getParameter(D.UNPACK_IMAGE_HEIGHT),mi=ue.getParameter(D.UNPACK_SKIP_PIXELS),Wt=ue.getParameter(D.UNPACK_SKIP_ROWS),fr=ue.getParameter(D.UNPACK_SKIP_IMAGES);ue.pixelStorei(D.UNPACK_ROW_LENGTH,_t.width),ue.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_t.height),ue.pixelStorei(D.UNPACK_SKIP_PIXELS,Te),ue.pixelStorei(D.UNPACK_SKIP_ROWS,Ge),ue.pixelStorei(D.UNPACK_SKIP_IMAGES,Je);let Kn=S.isDataArrayTexture||S.isData3DTexture,gi=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let it=Re.get(S),kt=Re.get(N),mn=Re.get(it.__renderTarget),Mt=Re.get(kt.__renderTarget);ue.bindFramebuffer(D.READ_FRAMEBUFFER,mn.__webglFramebuffer),ue.bindFramebuffer(D.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Ot=0;Ot<xe;Ot++){if(Kn)D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(S).__webglTexture,G,Je+Ot),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(N).__webglTexture,de,Tt+Ot);D.blitFramebuffer(Te,Ge,Te+Me,Ge+he,be,Ke,be+Me,Ke+he,D.DEPTH_BUFFER_BIT,D.NEAREST)}ue.bindFramebuffer(D.READ_FRAMEBUFFER,null),ue.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||Re.has(S)){let it=Re.get(S),kt=Re.get(N);ue.bindFramebuffer(D.READ_FRAMEBUFFER,J),ue.bindFramebuffer(D.DRAW_FRAMEBUFFER,C);for(let mn=0;mn<xe;mn++){if(Kn)D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,it.__webglTexture,G,Je+mn);else D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,it.__webglTexture,G);if(gi)D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,kt.__webglTexture,de,Tt+mn);else D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,kt.__webglTexture,de);if(G!==0)D.blitFramebuffer(Te,Ge,Te+Me,Ge+he,be,Ke,be+Me,Ke+he,D.COLOR_BUFFER_BIT,D.NEAREST);else if(gi)D.copyTexSubImage3D(Ee,de,be,Ke,Tt+mn,Te,Ge,Me,he);else D.copyTexSubImage2D(Ee,de,be,Ke,Te,Ge,Me,he)}ue.bindFramebuffer(D.READ_FRAMEBUFFER,null),ue.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(gi)if(S.isDataTexture||S.isData3DTexture)D.texSubImage3D(Ee,de,be,Ke,Tt,Me,he,xe,mt,Ht,_t.data);else if(N.isCompressedArrayTexture)D.compressedTexSubImage3D(Ee,de,be,Ke,Tt,Me,he,xe,mt,_t.data);else D.texSubImage3D(Ee,de,be,Ke,Tt,Me,he,xe,mt,Ht,_t);else if(S.isDataTexture)D.texSubImage2D(D.TEXTURE_2D,de,be,Ke,Me,he,mt,Ht,_t.data);else if(S.isCompressedTexture)D.compressedTexSubImage2D(D.TEXTURE_2D,de,be,Ke,_t.width,_t.height,mt,_t.data);else D.texSubImage2D(D.TEXTURE_2D,de,be,Ke,Me,he,mt,Ht,_t);if(ue.pixelStorei(D.UNPACK_ROW_LENGTH,$t),ue.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ot),ue.pixelStorei(D.UNPACK_SKIP_PIXELS,mi),ue.pixelStorei(D.UNPACK_SKIP_ROWS,Wt),ue.pixelStorei(D.UNPACK_SKIP_IMAGES,fr),de===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0)D.generateMipmap(Ee);ue.unbindTexture()},this.initRenderTarget=function(S){if(Re.get(S).__webglFramebuffer===void 0)Ne.setupRenderTarget(S)},this.initTexture=function(S){if(S.isCubeTexture)Ne.setTextureCube(S,0);else if(S.isData3DTexture)Ne.setTexture3D(S,0);else if(S.isDataArrayTexture||S.isCompressedArrayTexture)Ne.setTexture2DArray(S,0);else Ne.setTexture2D(S,0);ue.unbindTexture()},this.resetState=function(){q=0,K=0,O=null,ue.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}var Ju={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class oi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var F_=new Js(-1,1,1,-1,0,1);class Ku extends Jt{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}}var O_=new Ku;class Pi{constructor(e){this._mesh=new Gt(O_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,F_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class nr extends oi{constructor(e,t="tDiffuse"){if(super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Zt)this.uniforms=e.uniforms,this.material=e;else if(e)this.uniforms=us.clone(e.uniforms),this.material=new Zt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader});this._fsQuad=new Pi(this.material)}render(e,t,n){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=n.texture;if(this._fsQuad.material=this.material,this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ua extends oi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;if(this.inverse)r=0,a=1;else r=1,a=0;if(s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear)e.clear();if(e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear)e.clear();e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class bl extends oi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class El{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ve);this._width=n.width,this._height=n.height,t=new zt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nr(Ju),this.copyPass.material.blending=vn,this.timer=new sa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);if(t!==-1)this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){if(this.timer.update(),e===void 0)e=this.timer.getDelta();let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled===!1)continue;if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}if(ua!==void 0){if(r instanceof ua)n=!0;else if(r instanceof bl)n=!1}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}var ir={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class wl extends oi{constructor(){super(),this.isOutputPass=!0,this.uniforms=us.clone(ir.uniforms),this.material=new $s({name:ir.name,uniforms:this.uniforms,vertexShader:ir.vertexShader,fragmentShader:ir.fragmentShader}),this._fsQuad=new Pi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){if(this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping){if(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},$e.getTransfer(this._outputColorSpace)===dt)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===Ds)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===Us)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===Fs)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===Os)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===zs)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===ks)this.material.defines.NEUTRAL_TONE_MAPPING="";else if(this._toneMapping===Bs)this.material.defines.CUSTOM_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}var sn={palette:{bg:"#000000",invBg:"#c9d6d8",invShape:"#0a0d0f"},accents:{second:.6,none:.3,third:.1},schedule:{sceneMin:120,sceneMax:240,transMin:15,transMax:25,invWaitMin:300,invWaitMax:600,invRamp:4,invHoldMin:8,invHoldMax:15,jump:1.5},vignette:.15,invFogReach:2.5,msaa:4,maxDt:.1,cursorHideMs:3e3};var Tl=["open","dim","wheel","zero","pan","tilt","focus","zero","zero","zero","zero","speed"],Li={pilot250:{label:"PR Lighting Pilot 250 (PR-2250)",modes:{"15ch":[...Tl,"panFine","tiltFine","zero"],"14ch":[...Tl,"panFine","tiltFine"],"12ch":Tl},params:[{key:"speed",label:"Szybkość silników",min:0,max:255,def:0},{key:"wheel",label:"Koło kolorów",min:0,max:199,def:24},{key:"focus",label:"Ostrość",min:0,max:255,def:128},{key:"panCenter",label:"Obrót: środek",min:0,max:255,def:128},{key:"panRange",label:"Obrót: zakres",min:0,max:60,def:30},{key:"tiltCenter",label:"Pochylenie: środek",min:0,max:255,def:128},{key:"tiltRange",label:"Pochylenie: zakres",min:0,max:60,def:18}]},tourled50:{label:"Expolite TourLED 50 XCR",modes:{"ARC.2":["r","g","b","w"],"AR1.D":["dim","r","g","b"],"AR2.D":["dim","r","g","b","w"],"AR2.S":["dim","r","g","b","w","zero"]},params:[]},quadPhaseHp:{label:"ADJ Quad Phase HP",modes:{"4":["quadColor","quadRotation","zero","quadShutter"]},params:[{key:"rotation",label:"Obrót",min:0,max:245,def:116,perScene:!0}]},revo4:{label:"American DJ Revo 4",modes:{"4":["revoOn","revoPattern","revoColor","zero"]},params:[{key:"pattern",label:"Wzór",min:1,max:12,def:1,perScene:!0}]}},bn=(e)=>Li[e],fs=(e)=>bn(e.model).modes[e.mode],ps=(e)=>Object.fromEntries(bn(e).params.map((t)=>[t.key,t.def]));var dn=["left","right","topLeft","topRight"],B_=["dim","flash","none"],ms=(e,t,n,i,s)=>({id:e,model:t,mode:n,address:i,zone:s,params:ps(t)}),Qu={on:!0,color:"#ff0000",brightness:.75,effect:"dim",strength:.9,sensitivity:.7,gap:3,symmetry:!1,wave:!0,perScene:!0,counter:!0,breathing:!0,movement:.8,pulse:.75},Rl=()=>({resolution:"1080",colors:{default:"#e8eef0",second:"#ff1a0a",third:"#1a4dff"},secondOn:!0,thirdOn:!0,accentFreq:.5,whiteBackground:!0,lights:{...Qu,host:"192.168.4.1",net:0,subnet:0,universe:0},fixtures:[ms("pilot-l","pilot250","15ch",1,"left"),ms("par-l","tourled50","ARC.2",16,"left"),ms("quad","quadPhaseHp","4",20,"topLeft"),ms("revo","revo4","4",24,"topRight"),ms("par-r","tourled50","ARC.2",28,"right"),ms("pilot-r","pilot250","15ch",32,"right")]}),sr=(e)=>e&&typeof e==="object"&&!Array.isArray(e)?e:{},li=(e,t,n,i)=>typeof e==="number"&&Number.isFinite(e)?Math.min(n,Math.max(t,e)):i,rr=(e,t,n,i)=>Math.round(li(e,t,n,i)),qn=(e,t)=>typeof e==="boolean"?e:t,da=(e,t)=>typeof e==="string"&&/^#[0-9a-f]{6}$/i.test(e)?e:t,fa=(e,t,n)=>t.includes(e)?e:n;function Cl(e){if(!/^((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(?!$)|$)){4}$/.test(e))return!1;let[t,n]=e.split(".").map(Number);return t===10||t===127||t===172&&n>=16&&n<=31||t===192&&n===168||t===169&&n===254}var Il=()=>Math.random().toString(36).slice(2,10);function z_(e){let t=Rl(),n=sr(e),i=sr(n.colors),s=sr(n.lights),r=new Set,a=Array.isArray(n.fixtures)?n.fixtures.slice(0,64).flatMap((o)=>{let l=sr(o);if(typeof l.model!=="string"||!Object.hasOwn(Li,l.model))return[];let c=l.model,h=Object.keys(bn(c).modes),u=sr(l.params),d=typeof l.id==="string"&&l.id&&!r.has(l.id)?l.id:Il();return r.add(d),[{id:d,model:c,mode:fa(l.mode,h,h[0]),address:rr(l.address,1,512,1),zone:fa(l.zone,dn,"left"),params:Object.fromEntries(bn(c).params.map((f)=>[f.key,rr(u[f.key],f.min,f.max,f.def)]))}]}):t.fixtures;return{resolution:fa(n.resolution,["1080","1440","2160"],t.resolution),colors:{default:da(i.default,t.colors.default),second:da(i.second,t.colors.second),third:da(i.third,t.colors.third)},secondOn:qn(n.secondOn,t.secondOn),thirdOn:qn(n.thirdOn,t.thirdOn),accentFreq:li(n.accentFreq,0,1,t.accentFreq),whiteBackground:qn(n.whiteBackground,t.whiteBackground),lights:{on:qn(s.on,t.lights.on),host:typeof s.host==="string"&&Cl(s.host)?s.host:t.lights.host,net:rr(s.net,0,127,t.lights.net),subnet:rr(s.subnet,0,15,t.lights.subnet),universe:rr(s.universe,0,15,t.lights.universe),color:da(s.color,t.lights.color),brightness:li(s.brightness,0,1,t.lights.brightness),effect:fa(s.effect,B_,t.lights.effect),strength:li(s.strength,0,1,t.lights.strength),sensitivity:li(s.sensitivity,0,1,t.lights.sensitivity),gap:li(s.gap,.5,15,t.lights.gap),symmetry:qn(s.symmetry,t.lights.symmetry),wave:qn(s.wave,t.lights.wave),perScene:qn(s.perScene,t.lights.perScene),counter:qn(s.counter,t.lights.counter),breathing:qn(s.breathing,t.lights.breathing),movement:li(s.movement,0,1,t.lights.movement),pulse:li(s.pulse,0,1,t.lights.pulse)},fixtures:a}}function k_(e){let t=Rl().fixtures,n=[{"pilot-l":1,"pilot-r":16,"par-l":31,"par-r":35,quad:39,revo:43},{"pilot-l":1,"par-l":2,quad:3,revo:4,"par-r":5,"pilot-r":6}],i=(s)=>e.fixtures.every((r)=>s[r.id]===r.address);if(e.fixtures.length!==t.length||!n.some(i))return!1;for(let s of e.fixtures)s.address=t.find((r)=>r.id===s.id).address;return e.fixtures.sort((s,r)=>s.address-r.address),!0}function G_(e){let t=e.fixtures.filter((s)=>s.model==="pilot250"&&s.params.panRange===12&&s.params.tiltRange===10),{panRange:n,tiltRange:i}=ps("pilot250");for(let s of t)Object.assign(s.params,{panRange:n,tiltRange:i});return t.length>0}var Al="visualiser.settings",H_=[["visualiser.readdressed",k_],["visualiser.widened",G_],["visualiser.showLightsV1",(e)=>(Object.assign(e.lights,Qu),!0)]];function W_(){try{let e=z_(JSON.parse(localStorage.getItem(Al)??"null"));for(let[t,n]of H_){if(localStorage.getItem(t))continue;if(n(e))localStorage.setItem(Al,JSON.stringify(e));localStorage.setItem(t,"1")}return e}catch{return Rl()}}var ze=W_(),ar={n:0};function ed(){try{localStorage.setItem(Al,JSON.stringify(ze))}catch{}}var ju;function fn(){ar.n++,clearTimeout(ju),ju=setTimeout(ed,300)}globalThis.addEventListener?.("pagehide",()=>{if(ar.n)ed()});var V_=1e3,X_=5e3,q_=`
  uniform sampler2D tA; uniform sampler2D tB; uniform float blend;
  uniform vec3 plain; uniform vec3 inverted; uniform vec3 second; uniform vec3 third;
  uniform bool secondOn; uniform bool thirdOn;

  float dist(vec3 a, vec3 b) { vec3 d = a - b; return dot(d, d); }

  // x: 1 for an accent colour, y: brightness
  vec2 classify(vec3 c) {
    float m = max(c.r, max(c.g, c.b));
    if (m < 0.03) return vec2(0.0, m); // also skips the near-black shapes of an inverted scene
    c /= m;
    float other = min(dist(c, plain), dist(c, inverted));
    float accent = min(secondOn ? dist(c, second) : 9.0, thirdOn ? dist(c, third) : 9.0);
    return vec2(accent < other ? 1.0 : 0.0, m);
  }

  void main() {
    int zone = int(gl_FragCoord.x); // left, right, topLeft, topRight
    bool top = zone > 1;
    vec2 size = top ? vec2(0.5, 0.15) : vec2(0.15, 1.0);
    vec2 origin = zone == 0 ? vec2(0.0) : zone == 1 ? vec2(0.85, 0.0) : zone == 2 ? vec2(0.0, 0.85) : vec2(0.5, 0.85);
    vec2 sum = vec2(0.0);
    for (int i = 0; i < 64; i++)
      for (int j = 0; j < 16; j++) {
        vec2 p = (vec2(float(i), float(j)) + 0.5) / vec2(64.0, 16.0);
        vec2 uv = origin + size * (top ? p : p.yx);
        vec2 s = classify(texture2D(tA, uv).rgb);
        if (blend > 0.0) s = mix(s, classify(texture2D(tB, uv).rgb), blend);
        sum += s;
      }
    gl_FragColor = vec4(sqrt(sum / 1024.0), 0.0, 1.0); // sqrt: a few small dots would vanish in 8 linear bits
  }`;class Pl{renderer;accent=new Float64Array(4);light=0;target=new zt(4,1,{depthBuffer:!1,minFilter:yn,magFilter:yn});uniforms={tA:{value:null},tB:{value:null},blend:{value:0},plain:{value:new Oe},inverted:{value:pa(new Oe,sn.palette.invBg)},second:{value:new Oe},third:{value:new Oe},secondOn:{value:!1},thirdOn:{value:!1}};quad=new Pi(new Zt({uniforms:this.uniforms,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:q_,blending:vn,depthTest:!1,depthWrite:!1}));pixels=new Uint8Array(16);busy=!1;lastResult=0;retryAt=0;constructor(e){this.renderer=e}sample(e){let t=performance.now();if(t-this.lastResult>V_)this.accent.fill(0),this.light=0;if(this.busy||t<this.retryAt)return;let n=this.uniforms;n.tA.value=e.a,n.tB.value=e.b,n.blend.value=e.blend,pa(n.plain.value,ze.colors.default),pa(n.second.value,ze.colors.second),pa(n.third.value,ze.colors.third),n.secondOn.value=ze.secondOn,n.thirdOn.value=ze.thirdOn;try{this.renderer.setRenderTarget(this.target),this.quad.render(this.renderer)}finally{this.renderer.setRenderTarget(null),n.tA.value=n.tB.value=null}this.busy=!0,this.renderer.readRenderTargetPixelsAsync(this.target,0,0,4,1,this.pixels).then(this.done).catch(this.failed).finally(this.free)}done=()=>{this.lastResult=performance.now(),this.light=0;for(let e=0;e<4;e++)this.accent[e]=(this.pixels[e*4]/255)**2,this.light+=(this.pixels[e*4+1]/255)**2/4};failed=(e)=>{this.retryAt=performance.now()+X_,console.warn("lights: edge readback failed, retrying in 5 s",e)};free=()=>{this.busy=!1}}function pa(e,t){return e.set(t),e.multiplyScalar(1/(Math.max(e.r,e.g,e.b)||1))}var td={tourled50:{x:2.1,y:1.25},pilot250:{x:1.4,y:1.1},quadPhaseHp:{x:.7,y:1.25},revo4:{x:.7,y:1.25}},Ll=(e)=>e.zone==="right"||e.zone==="topRight",Nl=(e)=>td[e.model].x*(Ll(e)?1:-1),Dl=(e)=>td[e.model].y;var Y_={spheres:{pattern:1,rotation:112,headTempo:.2},columns:{pattern:2,rotation:140,headTempo:.25,figure:"scissors"},bars:{pattern:3,rotation:104,headTempo:.3,figure:"sweep"},stripes:{pattern:4,rotation:148,headTempo:.4,figure:"scissors"},lattice:{pattern:5,rotation:116,headTempo:.18},wave:{pattern:6,rotation:137,headTempo:.22},tunnel:{pattern:7,rotation:98,headTempo:.45,figure:"scissors"},arcs:{pattern:8,rotation:152,headTempo:.3,figure:"eight"},tiles:{pattern:9,rotation:108,headTempo:.25},weave:{pattern:10,rotation:144,headTempo:.35,figure:"eight"},radar:{pattern:11,rotation:110,headTempo:.2},shockwave:{pattern:12,rotation:142,headTempo:.2},modular:{pattern:5,rotation:108,headTempo:.32,figure:"open"},silk:{pattern:6,rotation:145,headTempo:.22,figure:"sweep"},drift:{pattern:1,rotation:106,headTempo:.29,figure:"sweep"},puzzle:{pattern:9,rotation:150,headTempo:.36,figure:"open"},velvet:{pattern:8,rotation:111,headTempo:.23,figure:"eight"},infinity:{pattern:10,rotation:142,headTempo:.31,figure:"eight"}},ma={pattern:11,rotation:114,headTempo:.25},nd=(e)=>Y_[e]??ma;var En=(e,t,n)=>Math.min(n,Math.max(t,e)),Ct=(e)=>e>0?Math.min(1,e):0,Fl=(e)=>e>0?Math.min(255,Math.round(e)):0,ci=(e,t,n)=>{let i=e.params[t];return Number.isFinite(i)?i:n},Ul=["R","G","B","W","RG","RB","RW","GB","GW","BW","RGB","RGW","RBW","GBW","RGBW"],Z_=8,$_=9,J_=[10,31,53,76,98,119,140,161,183,204,225,245],K_=.3,j_=.25;class Ol{r=0;g=0;b=0;band=0;flashBand=0;hex="";set(e){if(e===this.hex)return;this.hex=e;let t=parseInt(e.slice(1),16)||0;this.r=((t>>16)/255)**2.2,this.g=((t>>8&255)/255)**2.2,this.b=((t&255)/255)**2.2;let n=this.max||1,i=1/0;Ul.forEach((r,a)=>{let o=r.includes("W")?1:0,l=[..."RGB"].map((u)=>o+(r.includes(u)?1:0)),c=Math.max(...l),h=Math.hypot(this.r/n-l[0]/c,this.g/n-l[1]/c,this.b/n-l[2]/c);if(h<i)i=h,this.band=a});let s=Ul[this.band];this.flashBand=s.includes("W")?this.band:Ul.indexOf(s+"W")}get max(){return Math.max(this.r,this.g,this.b)}}var id=(e)=>{let t=Fl(ci(e,"wheel",0));return t>=5&&t<=7?4:t};function sd(e,t,n,i){let s=fs(t)??[],r=255*(s.includes("dim")?1:Ct(n.level)),a=s.includes("panFine"),o=n.highlight??0,l=o>.5?3:n.white>j_?i.flashBand:i.band,c=r*(1-o),h=s.includes("w")?0:r*o,u=(d)=>a?Math.floor(En(d,0,255)):Fl(d);for(let d=0;d<s.length;d++){let f=0;switch(s[d]){case"zero":break;case"open":f=255;break;case"dim":f=255*n.level;break;case"r":f=i.r*c+h;break;case"g":f=i.g*c+h;break;case"b":f=i.b*c+h;break;case"w":f=n.white*K_*255*(1-o)+o*r;break;case"wheel":f=id(t);break;case"pan":f=u(n.pan);break;case"tilt":f=u(n.tilt);break;case"panFine":f=Math.floor(En(n.pan,0,255)%1*256);break;case"tiltFine":f=Math.floor(En(n.tilt,0,255)%1*256);break;case"focus":f=ci(t,"focus",128);break;case"speed":f=a||n.fast?ci(t,"speed",0):120;break;case"quadColor":f=Z_+17*l;break;case"quadRotation":f=Math.min(245,n.rotation);break;case"quadShutter":f=n.lit?255:0;break;case"revoOn":f=n.lit?50:0;break;case"revoPattern":f=J_[En(Math.round(n.pattern),1,12)-1]??0;break;case"revoColor":f=$_+17*l;break}e[t.address-1+d]=Fl(f)}}function Bl(e,t){for(let n of["wheel","zero"])for(let i of t){let s=fs(i)??[];for(let r=0;r<s.length;r++)if(s[r]===n)e[i.address-1+r]=n==="zero"?0:id(i)}}var Yn=512,rd=4e3;var hi=.02,ad=.25,xa=(e)=>1-Math.exp(-hi/e),Q_=xa(.12),ex=xa(10),tx=xa(2),nx=xa(30),ix=.25,sx=.4,rx=1.2,ax=4,ox=.4,lx=.6,cx=.5,od=15,hx=.15,ux=4,dx=90,ld=15,fx=5,px=1.8,cd=.08,mx=.4,hd=1,gx=2.1,zl=.35,_x=.5,xx=.15,vx=.6,yx=40,Mx=215,Sx=1.2,ga=Math.PI*2,bx=(e)=>.05*.04**Ct(e),Ex=()=>({signal:0,average:-1,touching:!1,active:!1,age:0,idle:1/0,dim:0,flash:0,env:0});class Gl{s;frame=new Uint8Array(Yn);zones;detectors=dn.map(Ex);delayed=dn.map(()=>new Float32Array(od));ring=0;carry=0;fast=0;slow=0;panPhase=0;tiltPhase=0;pulsePhase=0;heads=new Map;tested=!1;color=new Ol;o={level:0,white:0,lit:!1,pan:0,tilt:0,rotation:0,pattern:1};constructor(e){this.s=e;this.zones=Object.fromEntries(dn.map((t)=>[t,{level:0,active:!1}]))}update(e,t,n,i,s=null){let{lights:r,fixtures:a}=this.s,o=Ct(e.dt/ad)*ad,l=Ct(e.directed??0);for(this.carry+=o;this.carry>=hi;this.carry-=hi)this.step(t,Ct(n));dn.forEach((M,w)=>{this.zones[M].level=Math.sqrt(this.detectors[w].signal)*(1-l),this.zones[M].active=l<.5&&this.detectors[w].active}),this.color.set(r.color);let c=r.perScene?nd(e.scene):ma,h=Ct(r.movement),u=c.headTempo*(1+fx*h),d=i!==null||this.tested;this.tested=i!==null;let f=d?1/0:(ld+(dx-ld)*h)*o;this.panPhase=(this.panPhase+u*o)%ga,this.tiltPhase=(this.tiltPhase+u*.73*o)%ga,this.pulsePhase=(this.pulsePhase+ga/px*o)%ga;let g=r.perScene?Math.sin(Math.PI*Ct(e.progress)):0,x=r.counter?1-(1-zl)*Ct(e.inversion):1,p=Ct(r.strength),m=r.breathing?1+hx*Math.tanh(ux*(this.fast-this.slow)/(this.slow+.01)):1,b=Ct(r.pulse)*(1-l),E=this.o;E.fast=d,this.frame.fill(0);for(let M of a){let w=Math.max(0,dn.indexOf(M.zone)),A=Ll(M),_=M.model==="tourled50",y=this.head(M),F=(_&&w<2&&r.wave?this.delayed[w][this.ring]:this.detectors[w].env)*(1-l),R=Ct(e.light?.(Nl(M),Dl(M))??0);if(r.symmetry)R=Math.max(R,Ct(e.light?.(-Nl(M),Dl(M))??0));if(r.effect==="none")R=0;if(y.glow+=En(R-y.glow,-o/vx,o/xx),l>0){let ne=this.zones[M.zone];ne.level=Math.max(ne.level,y.glow),ne.active||=y.glow>.5}let U=1+Math.min(0,F)*p*(1-zl),J=Math.max(0,F,y.glow)*p,C=r.effect==="none"?1:1-_x*p*l,q=1;if(_){let ne=.5+.5*Math.cos(this.pulsePhase+(A&&!r.symmetry?Math.PI:0));q=m*cd**(b*(1-ne))*(1+mx*b*ne)}let K=Ct(this.rest*Math.max(cd,q*Math.max(zl,U*x*C)));E.level=K+(x-K)*J,E.white=(c.figure?Math.max(0,F)*p:J)*x,E.lit=this.rest>0;let O=Math.max(Math.abs(F),y.glow)*p,P=A?-1:1,B=A&&!r.symmetry?gx:0,W=this.panPhase+B,ee=Math.sin(W),le=Math.sin(this.tiltPhase+B);switch(c.figure){case"open":if(r.effect!=="none")ee+=(.86-ee)*l*p;break;case"eight":le=Math.sin(2*W);break;case"sweep":ee=Math.sin(this.panPhase)*(r.symmetry?1:P);break;case"scissors":ee=En(1.55*Math.sin(this.panPhase),-1,1);break}let Y=r.perScene?O:y.glow;if(ee-=(hd+ee)*Y,ee=P*(ee+(hd-ee)*g),le+=(.72-le)*Y*(r.perScene?1:0),i!==null)E.level=M.id===i?1:0,E.white=0,E.lit=M.id===i,ee=le=O=0;if(i===null||M.id===i){let ne=i!==null?s:null;y.pan=ud(y.pan,ne?En(ne.pan,0,255):_a(M,"pan",ee),f),y.tilt=ud(y.tilt,ne?En(ne.tilt,0,255):_a(M,"tilt",le),f)}if(O>.3&&!y.hit)y.hits=(y.hits+1)%12;if(y.hit=O>(y.hit?.15:.3),!c.figure||!l||r.effect==="none")y.march=(y.march+o/Sx)%12;E.highlight=c.figure&&y.hit&&y.hits%3===0?Ct((y.glow*p-.48)/.28):0,this.write(this.frame,M,y,c,i!==null||!r.perScene,O)}if(Bl(this.frame,a),this.heads.size>a.length){for(let M of this.heads.keys())if(!a.some((w)=>w.id===M))this.heads.delete(M)}return this.frame}calmFrame(){return this.still(!0)}darkFrame(){return this.still(!1)}still(e){let t=new Uint8Array(Yn);this.color.set(this.s.lights.color),this.o.level=e?this.rest:0,this.o.white=0,this.o.highlight=0,this.o.fast=!1,this.o.lit=e&&this.rest>0;for(let n of this.s.fixtures){let i=e?kl(n):this.heads.get(n.id)??kl(n);this.write(t,n,i,ma,!this.s.lights.perScene,0)}return Bl(t,this.s.fixtures),Array.from(t)}get rest(){return this.color.max>0?Ct(this.s.lights.brightness):0}write(e,t,n,i,s,r){let a=this.o;a.pan=n.pan,a.tilt=n.tilt;let o=s?ci(t,"rotation",i.rotation):i.rotation,l=o>=10&&o<=120?yx:o>=135?Mx:o;a.rotation=o+(l-o)*r;let c=s?ci(t,"pattern",i.pattern):i.pattern;a.pattern=s?c:(c-1+n.hits+Math.floor(n.march))%12+1,sd(e,t,a,this.color)}head(e){let t=this.heads.get(e.id);if(!t)this.heads.set(e.id,t=kl(e));return t}step(e,t){let{symmetry:n}=this.s.lights;for(let i=0;i<4;i+=2){let s=Ct(e[i]),r=Ct(e[i+1]),a=this.detectors[i],o=this.detectors[i+1];if(this.detect(a,n?Math.max(s,r):s),n)Object.assign(o,a);else this.detect(o,r)}if(this.delayed.forEach((i,s)=>i[this.ring]=this.detectors[s].env),this.ring=(this.ring+1)%od,this.slow<=0)this.fast=this.slow=t;this.fast+=(t-this.fast)*tx,this.slow+=(t-this.slow)*nx}detect(e,t){let{effect:n,gap:i,sensitivity:s}=this.s.lights;if(e.average<0)e.signal=e.average=t;e.signal+=(t-e.signal)*Q_,e.average+=(e.signal-e.average)*ex,e.age+=hi,e.idle+=hi;let r=e.signal-e.average*(1+ix),a=bx(s);if(!e.touching&&r>a){if(e.touching=!0,!e.active&&e.idle>=Math.max(i,cx)){if(e.active=!0,e.age=e.idle=0,n==="flash")e.flash=1}}else if(e.touching&&r<a/2)e.touching=!1;if(e.age>=(e.touching?ax:ox))e.active=!1;let o=e.active&&n==="dim";if(o)e.idle=0;e.dim=Ct(e.dim+(o?hi/sx:-hi/rx)),e.env=e.flash*e.flash-e.dim*e.dim*(3-2*e.dim),e.flash=Ct(e.flash-hi/lx)}}var ud=(e,t,n)=>e+En(t-e,-n,n),_a=(e,t,n)=>En(ci(e,`${t}Center`,128)+n*ci(e,`${t}Range`,0),0,255),kl=(e)=>({pan:_a(e,"pan",0),tilt:_a(e,"tilt",0),glow:0,hit:!1,hits:0,march:0});var wx=2e3,Tx=4096;class Hl{status="off";ws=null;timer;config="";goodbye="";start(){if(this.status!=="off")return;this.drop(),this.goodbye="",this.connect()}stop(e){let t=JSON.stringify({type:"stop",dark:e});this.status="off";let n=this.ws?.readyState===WebSocket.OPEN;if(n)this.ws.send(t);if(this.drop(),!n)this.goodbye=t,this.connect()}drop(){clearTimeout(this.timer);let e=this.ws;this.ws=null,e?.close()}configure(e){if(e===this.config)return;if(this.config=e,this.ws?.readyState===WebSocket.OPEN)this.ws.send(e)}frame(e){let t=this.ws;if(t?.readyState===WebSocket.OPEN&&t.bufferedAmount<=Tx)t.send(e)}connect=()=>{if(!this.goodbye)this.status="connecting";let e=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/dmx`);this.ws=e,e.onopen=()=>{if(this.ws!==e)return;if(this.goodbye)return e.send(this.config),e.send(this.goodbye),this.goodbye="",this.drop();this.status="connected",e.send(this.config)},e.onmessage=(t)=>{if(this.ws!==e||this.goodbye)return;this.status=JSON.parse(t.data).ok?"connected":"offNetwork"},e.onclose=(t)=>{if(this.ws!==e)return;if(this.ws=null,t.code===rd)this.status="replaced";else{if(!this.goodbye)this.status="connecting";this.timer=setTimeout(this.connect,wx)}}}}var Wl=.04,dd=12e4;function fd(e){let t=new Pl(e),n=new Gl(ze),i=new Hl,s=0,r=0,a=-1,o=null,l=null,c=0,h=()=>o!==null&&performance.now()<c?o:null;function u(d){let f=ze.lights;if(!f.on){if(i.status==="off")return;i.stop(n.darkFrame()),o=null;for(let x of dn)Object.assign(n.zones[x],{level:0,active:!1});return}if(s+=d.dt,r+=d.dt,r<Wl)return;let g=s;if(s=0,r=Math.min(r-Wl,Wl),a!==ar.n){if(a=ar.n,h()!==null)c=performance.now()+dd;let{host:x,net:p,subnet:m,universe:b}=f;i.configure(JSON.stringify({type:"config",host:x,net:p,subnet:m,universe:b,calm:n.calmFrame()}))}i.start(),i.frame(n.update({...d,dt:g},t.accent,t.light,h(),l)),t.sample(d)}return{update:u,test(d,f){o=ze.lights.on?d:null,l=f??null,c=performance.now()+dd},get testing(){return h()},get aim(){return h()===null?null:l},get status(){return i.status},zones:n.zones}}var va={left:"Lewa",right:"Prawa",topLeft:"Góra lewa",topRight:"Góra prawa"},Ax={dim:"Przyciemnienie",flash:"Rozbłysk",none:"Brak"},Rx={off:"Sterowanie lampami jest wyłączone.",connecting:"Brak połączenia z serwerem na tym komputerze. Próbuję połączyć…",connected:"Wysyłam sygnał do sieci lamp. To nie potwierdza, że same lampy go odbierają.",offNetwork:"Ten komputer nie jest w sieci lamp, więc nic do nich nie dociera. Połącz Wi-Fi z siecią freeDMX (np. lightcp).",replaced:"Światłami steruje teraz inna karta. Odśwież tę stronę, żeby je przejąć."},pd=64,Cx=100,Ix=4e3,Px=5e3,Lx={tilt:["Pochylenie",[90,128,166]],pan:["Obrót",[108,128,148]]},Nx={pan:128,tilt:90},di=0;function we(e,t={},...n){let i=Object.assign(document.createElement(e),t);return i.append(...n),i}function Zn(e,t){if(e.textContent!==t)e.textContent=t}var ql=(e,t)=>(t.id||=`panel-${++di}`,e.setAttribute("aria-describedby",`${e.getAttribute("aria-describedby")??""} ${t.id}`.trim()),t);function $n(e,t,n){t.id=`panel-${++di}`;let i=we("div",{className:"field"},we("label",{htmlFor:t.id},e),t);if(n)i.append(ql(t,we("p",{className:"hint"},n)));return i}function ui(e,t,n,i,s,r){let{min:a,max:o,step:l}=t,c=we("input",{type:"range",min:`${a}`,max:`${o}`,step:`${l}`,value:`${n}`}),h=we("span",{className:"value",ariaHidden:"true"}),u=()=>h.textContent=c.ariaValueText=i(c.valueAsNumber);c.addEventListener("input",()=>{s(c.valueAsNumber),fn(),u()}),u();let d=$n(e,c,r);return d.classList.add("slider"),c.before(h),{root:d,input:c}}var gs={min:0,max:1,step:.01},_s=(e)=>`${Math.round(e*100)}%`;function Vl(e,t,n){let i=we("input",{type:"color",value:t});i.addEventListener("input",()=>{n(i.value),fn()});let s=$n(e,i);return s.classList.add("row"),s}function gd(e,t){let n=we("input",{type:"checkbox",role:"switch",checked:e});return n.addEventListener("change",()=>{t(n.checked),fn()}),n}function Ni(e,t,n,i){let s=gd(n,i),r=we("span",{className:"hint"},t),a=we("span",{id:`panel-${++di}`},e);return s.setAttribute("aria-labelledby",a.id),ql(s,r),we("label",{className:"toggle"},we("span",{},a,r),s)}function xs(e,t,n){let i=we("select",{},...e.map(([s,r])=>we("option",{value:s},r)));return i.value=t,i.addEventListener("change",()=>n(i.value)),i}function _d(e,t,n,i,s){let r=$n(e,t),a=ql(t,we("p",{className:"error",role:"alert"}));r.append(a);let o=(l)=>{Zn(a,l),t.ariaInvalid=l?"true":null};return t.addEventListener("input",()=>n()||o("")),t.addEventListener("change",()=>{let l=n();if(o(l&&`${l} Nadal działa: ${s()}.`),l)return;i(),fn()}),r}function ya(e,t,n,i,s){let r=we("input",{type:"number",min:`${t}`,max:`${n}`,step:"1",required:!0,value:`${i()}`});return _d(e,r,()=>r.validity.valid?"":`Wpisz liczbę od ${t} do ${n}.`,()=>s(r.valueAsNumber),()=>`${i()}`)}var or=(e)=>e.address+fs(e).length-1,xd=(e)=>`kanały ${e.address}–${or(e)}`,Xl=(e)=>`${bn(e.model).label} (${xd(e)})`,vd=(e,t)=>e.address<=or(t)&&t.address<=or(e);function Dx(e){let t={...e,address:1};for(;or(t)<=Yn;t.address++)if(!ze.fixtures.some((n)=>vd(t,n)))return t.address;return}function Ux(e){let t=ze.fixtures.filter((n)=>n!==e&&vd(e,n)).map((n)=>`${Xl(e)} i ${Xl(n)} mają wspólne kanały. Zmień adres jednej z nich.`);if(or(e)>Yn){let n=Yn-fs(e).length+1;t.push(`${Xl(e)} wychodzi poza kanał ${Yn}. Najwyższy możliwy adres to ${n}.`)}return t.join(`
`)}var md=(e)=>{let t=we("span",{className:"icon",ariaHidden:"true"});return t.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,t},Fx='<circle cx="12" cy="12" r="3"/><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>',Ox='<path d="M6 6l12 12M18 6L6 18"/>';function yd({lights:e,rebuild:t,resize:n}){let i=ze.lights,s,r=()=>{clearTimeout(s),s=setTimeout(t,150)},a=(P,B,W)=>{let ee=`${W}On`,le=Vl(P,ze.colors[W],(ne)=>ze.colors[W]=ne),Y=gd(ze[ee],(ne)=>{if(ze[ee]=ne,ne)r()});return Y.ariaLabel=B,le.append(Y),le},o=ui("Ilość kolorowych kształtów",gs,ze.accentFreq,_s,(P)=>ze.accentFreq=P,"0% to brak, 50% to zwykła ilość. Obraz zmieni się po puszczeniu suwaka.");o.input.addEventListener("change",r);let l=[we("div",{className:"group"},Vl("Kolor domyślny",ze.colors.default,(P)=>ze.colors.default=P),a("Drugi kolor","Używaj drugiego koloru","second"),a("Trzeci kolor","Używaj trzeciego koloru","third")),we("div",{className:"group"},$n("Limit rozdzielczości",xs([["1080","Full HD"],["1440","QHD (1440p)"],["2160","4K UHD"]],ze.resolution,(P)=>{ze.resolution=P,n(),fn()}),"Na dużym ekranie wybierz wyższy limit. Jeśli przejścia tracą płynność, wróć do Full HD."),o.root,Ni("Białe tło","Co kilka minut tło na chwilę robi się białe.",ze.whiteBackground,(P)=>ze.whiteBackground=P))],c=we("p",{className:"status",role:"status"}),h=we("input",{type:"text",value:i.host,autocomplete:"off",spellcheck:!1,inputMode:"decimal"}),u=dn.map((P)=>{let B=we("meter",{min:0,max:1,ariaLabel:va[P]}),W=we("span",{className:"active"},"efekt");return{zone:P,bar:B,active:W,root:we("div",{className:"meter"},we("span",{},va[P]),B,W)}}),d=()=>U.classList.toggle("per-scene",i.perScene),f=(P,...B)=>we("div",{className:"group"},we("h3",{},P),...B),g=[we("div",{className:"group"},Ni("Sterowanie lampami","Główny włącznik. Po wyłączeniu lampy gasną, a obraz działa dalej.",i.on,(P)=>{if(i.on=P,!P)e.test(null);J()}),c),f("Połączenie",_d("Adres IP urządzenia freeDMX",h,()=>Cl(h.value.trim())?"":"Wpisz adres z sieci lokalnej, na przykład 192.168.4.1.",()=>i.host=h.value=h.value.trim(),()=>i.host),we("div",{className:"columns"},ya("Net",0,127,()=>i.net,(P)=>i.net=P),ya("Subnet",0,15,()=>i.subnet,(P)=>i.subnet=P),ya("Universe",0,15,()=>i.universe,(P)=>i.universe=P))),f("Kolor i efekt",Vl("Kolor bazowy lamp",i.color,(P)=>i.color=P),ui("Jasność",gs,i.brightness,_s,(P)=>i.brightness=P).root,$n("Efekt",xs(Object.entries(Ax),i.effect,(P)=>{i.effect=P,fn()}),"Reakcja na kolor przy krawędzi. W scenach sterujących lampami wybierz „Brak”, żeby wyłączyć reakcję na ruch obrazu."),ui("Siła efektu",gs,i.strength,_s,(P)=>i.strength=P).root,ui("Czułość",gs,i.sensitivity,_s,(P)=>i.sensitivity=P,"Im wyższa, tym mniejszy kształt uruchamia efekt.").root,ui("Najkrótsza przerwa między efektami",{min:.5,max:15,step:.5},i.gap,(P)=>`${P.toLocaleString("pl")} s`,(P)=>i.gap=P,"Liczona osobno dla każdej strony.").root),f("Podgląd stref na żywo",we("p",{className:"hint"},"Paski pokazują sygnał ze sceny lub ilość koloru przy krawędziach obrazu."),...u.map((P)=>P.root)),f("Zachowanie",ui("Tempo głowic",gs,i.movement,_s,(P)=>i.movement=P,"Jak daleko się wychylają, ustawisz niżej przy każdej lampie.").root,ui("Pulsowanie LED parów",gs,i.pulse,_s,(P)=>i.pulse=P,"Na zmianę lewy i prawy, a przy włączonej symetrii razem.").root,Ni("Symetria","Obie strony reagują razem, a głowy ruszają się lustrzanie.",i.symmetry,(P)=>i.symmetry=P),Ni("Fala przez ramę","Efekt z boku trafia najpierw do głowy, chwilę później do TourLED.",i.wave,(P)=>i.wave=P),Ni("Układ na scenę","Obraz prowadzi figury głowic, obrót Quad Phase i wzory Revo. W sześciu nowych scenach LED-y czasem przechodzą w biel. Wyłącz, żeby ustawić wzór i obrót ręcznie.",i.perScene,(P)=>{i.perScene=P,d()}),Ni("Przygaszanie przy białym tle","Lampy ciemnieją, gdy tło robi się białe.",i.counter,(P)=>i.counter=P),Ni("Oddychanie","TourLED lekko falują razem z jasnością obrazu.",i.breathing,(P)=>i.breathing=P))],x=new Map,p=we("ul",{className:"lamps"}),m=we("p",{className:"hint",id:`panel-${++di}`}),b=()=>x.forEach((P)=>P.update());function E(P){let B=we("span",{className:"title",id:`panel-${++di}`}),W=we("span",{className:"hint"}),ee=we("p",{className:"error",role:"status"}),le=we("button",{type:"button",className:"test"});le.setAttribute("aria-describedby",`${B.id} ${m.id}`),le.addEventListener("click",()=>{e.test(e.testing===P.id?null:P.id),J()});let Y=we("button",{type:"button"},"Zatrzymaj test");Y.addEventListener("click",()=>{e.test(null),J()});let ne=[],ve=()=>{if(ne.length=0,!("panCenter"in P.params))return[];let He=["tilt","pan"].map((Ze)=>{let[ct,xt]=Lx[Ze],yt=we("span",{id:`panel-${++di}`},ct),wt=xt.map((D)=>{let It=we("button",{type:"button",ariaLabel:`${ct} ${D}`},`${D}`);return It.addEventListener("click",()=>{let et=e.testing===P.id&&e.aim||Nx;e.test(P.id,{...et,[Ze]:D}),J()}),ne.push({axis:Ze,value:D,button:It}),It}),Dt=we("div",{className:"aims",role:"group"},yt,...wt);return Dt.setAttribute("aria-labelledby",yt.id),Dt}),gt="Głowica jedzie tam od razu po kliknięciu. Zapisane ustawienia się nie zmieniają.";return[we("div",{className:"field"},we("h3",{},"Test pozycji"),we("p",{className:"hint"},gt),...He,Y)]},ye=we("div",{className:"group"}),Se=()=>{let He=bn(P.model),gt=xs(Object.keys(He.modes).map((Ze)=>[Ze,Ze]),P.mode,(Ze)=>{P.mode=Ze,fn(),b()});ye.replaceChildren(we("div",{className:"columns"},$n("Tryb",gt),ya("Adres",1,Yn,()=>P.address,(Ze)=>{P.address=Ze,b()})),...ve(),...He.params.map((Ze)=>{let ct=Ze.key==="wheel"?"Instrukcja lampy nie podaje, gdzie jest czerwony. Przesuwaj, aż głowa zaświeci na czerwono.":Ze.key==="speed"?"Najszybciej jest na jednym z końców, 0 albo 255. Klikaj pozycje testowe i zostaw ten szybszy.":void 0,{root:xt}=ui(Ze.label,{...Ze,step:1},P.params[Ze.key]??Ze.def,String,(yt)=>{if(P.params[Ze.key]=yt,Ze.key.endsWith("Center")&&e.testing===P.id)e.test(P.id)},ct);return xt.classList.toggle("manual",!!Ze.perScene),xt}))};Se();let _e=xs(Object.entries(Li).map(([He,gt])=>[He,gt.label]),P.model,(He)=>{P.model=He,P.mode=Object.keys(bn(He).modes)[0],P.params=ps(He),fn(),Se(),b()}),qe=xs(dn.map((He)=>[He,va[He]]),P.zone,(He)=>{P.zone=He,fn(),b()}),Fe=we("button",{type:"button",className:"remove"},"Usuń lampę"),Le;Fe.addEventListener("click",(He)=>{if(He.detail>1)return;if(!Le){Fe.textContent="Kliknij jeszcze raz, żeby usunąć",Le=setTimeout(()=>{Le=void 0,Fe.textContent="Usuń lampę"},Ix);return}if(clearTimeout(Le),e.testing===P.id)e.test(null);let gt=(ke.nextElementSibling??ke.previousElementSibling)?.querySelector("summary");ze.fixtures.splice(ze.fixtures.indexOf(P),1),x.delete(P.id),ke.remove(),(gt??A).focus(),fn(),b()});let rt=we("summary",{},we("span",{},B,W)),ke=we("li",{},le,we("details",{},rt,we("div",{className:"group body"},$n("Model",_e),$n("Miejsce",qe),ye,Fe)),ee),ft={root:ke,summary:rt,test:le,aims:ne,stop:Y,update(){Zn(B,bn(P.model).label),Zn(W,`${va[P.zone]}, tryb ${P.mode}, ${xd(P)}`),Zn(ee,Ux(P))}};return x.set(P.id,ft),p.append(ke),ft}let M=Object.keys(Li)[0],w=we("p",{className:"error",role:"alert"}),A=we("button",{type:"button"},"Dodaj");A.addEventListener("click",()=>{let P={id:Il(),model:M,mode:Object.keys(bn(M).modes)[0],address:1,zone:"left",params:ps(M)},B=Dx(P);if(ze.fixtures.length>=pd||!B){Zn(w,B?`Można dodać najwyżej ${pd} lampy.`:"Brak wolnych kanałów na tę lampę.");return}Zn(w,""),P.address=B,ze.fixtures.push(P),fn();let W=E(P);b(),J(),W.root.querySelector("details").open=!0,W.summary.focus({preventScroll:!0}),W.root.scrollIntoView({block:"nearest"})}),ze.fixtures.forEach(E),b();let _=$n("Nowa lampa",xs(Object.entries(Li).map(([P,B])=>[P,B.label]),M,(P)=>M=P),"Dostanie pierwszy wolny adres.");_.classList.add("add"),_.append(A,w);let y=(P,...B)=>{let W=we("h2",{id:`panel-${++di}`,tabIndex:-1},P),ee=we("section",{},W,...B);ee.setAttribute("aria-labelledby",W.id);let le=we("button",{type:"button"},P);return le.addEventListener("click",()=>{ee.scrollIntoView(),W.focus({preventScroll:!0})}),{root:ee,jump:le}},I=[y("Obraz",...l),y("Światła",...g),y("Lampy",m,p,_)],F=we("h1",{id:`panel-${++di}`},"Ustawienia"),R=we("button",{type:"button",className:"icon-button",ariaLabel:"Zamknij ustawienia"},md(Ox)),U=we("dialog",{className:"panel"},we("header",{},F,R,we("nav",{ariaLabel:"Sekcje"},...I.map((P)=>P.jump))),we("div",{className:"scroll"},...I.map((P)=>P.root)));U.setAttribute("aria-labelledby",F.id),U.setAttribute("closedby","any"),d();function J(){Zn(c,Rx[e.status]),c.dataset.status=e.status;for(let P of u){let{level:B,active:W}=e.zones[P.zone];P.bar.value=B,P.active.classList.toggle("on",W)}Zn(m,!i.on?"Przycisk „Sprawdź” działa dopiero po włączeniu sterowania lampami w sekcji Światła.":e.status==="connected"?"„Sprawdź” świeci tylko tą jedną lampą i samo kończy się po 2 minutach. Potem lampy od razu wracają do pokazu.":"Sygnał nie dochodzi teraz do lamp, więc „Sprawdź” żadnej nie zaświeci.");for(let[P,B]of x){let W=e.testing===P;B.test.disabled=!i.on,B.test.classList.toggle("on",W),Zn(B.test,W?"Zatrzymaj":"Sprawdź"),B.stop.disabled=!W;for(let{axis:ee,value:le,button:Y}of B.aims)Y.disabled=!i.on,Y.ariaPressed=`${W&&e.aim?.[ee]===le}`}}let C=navigator.keyboard,q,K=we("button",{type:"button",className:"gear",ariaLabel:"Ustawienia"},md(Fx));K.addEventListener("click",()=>{if(U.open)return;U.showModal(),J(),clearInterval(q),q=setInterval(J,Cx),C?.lock?.(["Escape"])?.catch(()=>{})}),U.addEventListener("close",()=>{e.test(null),clearInterval(q),C?.unlock?.()}),R.addEventListener("click",(P)=>{if(P.detail<2)U.close()}),U.addEventListener("keydown",(P)=>{if(P.stopPropagation(),P.repeat&&P.key==="Enter")P.preventDefault()});let O;return K.addEventListener("focus",()=>{clearTimeout(O),O=setTimeout(()=>K.blur(),Px)}),document.body.append(K,U),{get open(){return U.open},showGear(P){K.classList.toggle("visible",P)}}}function Yl(e){let t=e>>>0,n=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return n.range=(i,s)=>i+n()*(s-i),n.int=(i,s)=>Math.floor(n.range(i,s+1)),n.pick=(i)=>i[Math.floor(n()*i.length)],n}var Md=(e)=>e*e*(3-2*e);class Zl{names;rng;cfg;current;next=null;blend=0;inversion=0;inverting=!1;ids=0;sceneLeft;transT=0;transDur=0;invWait;invT=0;invHold=0;constructor(e,t,n,i=sn.schedule){this.names=e;this.rng=t;this.cfg=i;this.current=this.slot(n!==void 0&&e.includes(n)?n:t.pick(e)),this.sceneLeft=t.range(i.sceneMin,i.sceneMax),this.invWait=t.range(i.invWaitMin,i.invWaitMax)}slot(e){return{id:this.ids++,name:e,seed:this.rng.int(0,2147483647)}}skip(){if(this.next)return;this.next=this.slot(this.rng.pick(this.names.filter((e)=>e!==this.current.name))),this.transT=0,this.transDur=this.rng.range(this.cfg.transMin,this.cfg.transMax)}step(e){if(this.next)this.finish();let t=this.names.length;this.next=this.slot(this.names[(this.names.indexOf(this.current.name)+e+t)%t]),this.transT=0,this.transDur=this.cfg.jump}finish(){this.current=this.next,this.next=null,this.blend=0,this.sceneLeft=this.rng.range(this.cfg.sceneMin,this.cfg.sceneMax)}update(e){let t=this.cfg;if(this.next){this.transT+=e;let n=Math.min(1,this.transT/this.transDur);if(this.blend=Md(n),n>=1)this.finish()}else if((this.sceneLeft-=e)<=0)this.skip();if(!this.inverting){if((this.invWait-=e)<=0&&!this.next)this.inverting=!0,this.invT=0,this.invHold=this.rng.range(t.invHoldMin,t.invHoldMax)}else{this.invT+=e;let n=2*t.invRamp+this.invHold,i=Math.max(0,Math.min(1,Math.min(this.invT,n-this.invT)/t.invRamp));if(this.inversion=.75*i+.25*Md(i),this.invT>=n)this.inverting=!1,this.inversion=0,this.invWait=this.rng.range(t.invWaitMin,t.invWaitMax)}}}function bd(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},o=e[0].morphTargetsRelative,l=new Jt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<e.length;++h){let u=e[h],d=0,f=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;if(r[g]===void 0)r[g]=[];r[g].push(u.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==e[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;if(a[g]===void 0)a[g]=[];a[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(n)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(n){let h=0,u=[];for(let d=0;d<e.length;++d){let f=e[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=e[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Sd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)continue;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let g=Sd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Sd(e){let t,n,i,s=-1,r=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0)t=h.array.constructor;if(t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0)n=h.itemSize;if(n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0)i=h.normalized;if(i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1)s=h.gpuType;if(s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*n}let a=new t(r),o=new Qt(a,n,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let u=l/n;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<n;g++){let x=h.getComponent(d,g);o.setComponent(d+u,g,x)}}else a.set(h.array,l);l+=h.count*n}if(s!==void 0)o.gpuType=s;return o}var Jl=sn.palette,Bx=new Oe,Ma=(e,t={r:0,g:0,b:0})=>Bx.set(e).getRGB(t,Ei),Ed=Ma(Jl.bg),zx=Ma(Jl.invBg),wd=Ma(Jl.invShape),kx={r:0,g:0,b:0},$l=(e,t,n,i)=>e.setRGB(t.r+(n.r-t.r)*i,t.g+(n.g-t.g)*i,t.b+(n.b-t.b)*i,Ei);class Td{accentName;bg=new Oe;fg=new Oe;black=new Oe;accent=new Oe;constructor(e){this.accentName=e;this.set(0)}set(e){$l(this.bg,Ed,zx,e),$l(this.fg,Ma(ze.colors.default,kx),wd,e),$l(this.black,Ed,wd,e);let t=this.accentName;if(t==="none"||!ze[`${t}On`])this.accent.copy(this.fg);else this.accent.set(ze.colors[t])}}function Gx(e){let t=sn.accents,n=ze.secondOn?t.second:0,i=ze.thirdOn?t.third:0,s=e()*(n+i+t.none*2*(1-ze.accentFreq));if(ze.accentFreq===0)return"none";return s<n?"second":s<n+i?"third":"none"}var tt=(e)=>Math.min(1,e*2*ze.accentFreq);class Qe{scene=new Yr;camera=new Kt(50,1.7777777777777777,.1,500);look;fogRange=[0,0];init(e){this.look=new Td(Gx(e)),this.scene.background=this.look.bg,this.build(e)}update(e,t,n){this.look.set(n);let i=this.scene.fog;if(i){let s=1+(sn.invFogReach-1)*n;i.near=this.fogRange[0]*s,i.far=this.fogRange[1]*s}this.animate(t,e)}dispose(){this.scene.traverse((e)=>{let t=e;if(t.geometry?.dispose(),t.material?.dispose(),t.isInstancedMesh)t.dispose()})}get cover(){return Math.tan(lt.degToRad(this.camera.fov/2))*Math.hypot(1,2.2)}fog(e,t){let n=new qs(0,e,t);n.color=this.look.bg,this.fogRange=[e,t],this.scene.fog=n}}function rn(e,t){let n=e.getAttribute("normal"),i=new Float32Array(n.count*3);for(let s=0;s<n.count;s++)i.fill(t(n.getX(s),n.getY(s),n.getZ(s)),s*3,s*3+3);return e.setAttribute("color",new Qt(i,3))}function Ad(e=.05){let t=(n,i)=>rn(new Zs(1,40,10,0,Math.PI*2,n,Math.PI/2),()=>i);return bd([t(0,1),t(Math.PI/2,e)])}function vs(e,t,n,i){let s=new Ti({vertexColors:t.hasAttribute("color")});s.color=n;let r=new Kr(t,s,Math.max(i,1));return r.count=i,r.frustumCulled=!1,e.add(r),r}function nt(e,t,n,i){let s=i.filter(Boolean).length,r=vs(e,t,n.fg,i.length-s),a=vs(e,t,n.accent,s),o=0,l=0;return i.map((c)=>c?{m:a,i:o++,accent:!0}:{m:r,i:l++})}var Hx=new ut,Wx=new H,Vx=new Sn,Xx=new H,qx=new An,Yx=new Oe;function Xe(e,t,n,i,s,r=s,a=s,o=0,l=0,c=0){e.m.setMatrixAt(e.i,Hx.compose(Wx.set(t,n,i),Vx.setFromEuler(qx.set(o,l,c)),Xx.set(s,r,a))),e.m.instanceMatrix.needsUpdate=!0}function st(e,t){e.m.setColorAt(e.i,Yx.setRGB(t,t,t))}var Ie=(e,t)=>(e%t+t)%t,Pn=(e,t)=>(.5+.5*Math.cos(e))**t;var lr=Math.PI*2;class Kl extends Qe{items=[];dist=1;build(e){this.dist=1/Math.tan(lt.degToRad(this.camera.fov/2));let t=this.cover*this.dist,n=e.range(.07,.2),i=e.range(.03,.09),s=e.range(.1,.45),r=tt(.18),a=[];for(let l=e.range(.1,.4);l<t;){let c=.012+e()**2*n,h=l+c,u=e.range(.04,.09)*e.pick([-1,1]),d=e.int(1,3+Math.round(l*2)),f=e.range(0,lr);for(let g=0;g<d;g++){let x=e()<r,p=Math.min(lr/d*e.range(.3,.85),x?e.range(.35,1):lr),m=e()<s,b=m?e.range(.07,.12)/h:2*Math.acos(1-6e-4/h),E=Math.max(1,Math.round(p/b)),M=2*h*Math.sin(p/E/2)*(m?.5:1),w={r:l+c/2,w:M,th:c,v:u,level:e.range(.45,1),accent:x};for(let A=0;A<E;A++)a.push({...w,a0:f+lr*g/d+p*(A+.5)/E})}l=h+i*e.range(.4,2.2)}let o=nt(this.scene,new St(1,1),this.look,a.map((l)=>l.accent));a.forEach((l,c)=>{let h=o[c];st(h,h.accent?1:l.level),this.items.push({ref:h,r:l.r,a0:l.a0,w:l.w,th:l.th,v:l.v})})}animate(e){for(let t of this.items){let n=Ie(t.a0+e*t.v,lr);Xe(t.ref,Math.cos(n)*t.r,Math.sin(n)*t.r,-this.dist,t.th,t.w,1,0,0,n)}}}var Zx=Math.PI*2;class jl extends Qe{items=[];dist=1;k=[0,0];speed=0;tilt=0;ph=0;build(e){this.dist=1/Math.tan(lt.degToRad(this.camera.fov/2));let t=this.cover*this.dist;this.tilt=e.range(-.15,.15),this.ph=e.range(0,6.3),this.k=[e.range(.4,1.1)*e.pick([-1,1]),e.range(.7,2)*e.pick([-1,1])],this.speed=e.range(.14,.26);let n=e.range(.12,.3),i=e.range(.015,.04),s=e.range(1,2.6),r=tt(.13),a=[];for(let c=-t;c<t;){let h=.03+e()**1.5*n,u=e.range(.03,.08)*e.pick([-1,1]),d=[],f=0;while(f<2*t+s){let g=e()<r,x=g?e.range(.3,.9):s*e.range(.2,1);d.push({u0:f+x/2,len:x,accent:g}),f+=x+(e()<.3?e.range(.2,.9):i)}for(let g of d)a.push({...g,span:f,y:c+h/2,h,v:u});c+=h+i}let o=rn(new Pt(1,1,1),(c,h,u)=>u>.5?1:u<-.5?.1:h?.5:.1),l=nt(this.scene,o,this.look,a.map((c)=>c.accent));a.forEach((c,h)=>{let u=l[h];st(u,u.accent?1:e.range(.6,1)),this.items.push({...c,ref:u})})}animate(e){let t=Ie(e*this.speed,Zx);for(let n of this.items){let i=Ie(n.u0+e*n.v,n.span)-n.span/2;Xe(n.ref,i,n.y,-this.dist,n.len,n.h,.012,i*this.k[0]+n.y*this.k[1]+t)}this.camera.rotation.set(0,0,this.tilt+Math.sin(e*.012+this.ph)*.08)}}var Rd=2.2;class Ql extends Qe{marks=[];squares=[];dist=1;build(e){this.dist=1/Math.tan(lt.degToRad(this.camera.fov/2));let t=e.range(.1,.24),n=e.range(.025,.07),i=e.range(.15,.5),s=tt(.07),r=[];for(let f=-Rd-e.range(0,.1);f<Rd;){let g=.03+e()**2*t,x=g*e.range(.3,.8),p=Array.from({length:e.int(2,6)},()=>e()<i?Math.min(g*e.range(2,6),.8):g),m=p.reduce((w,A)=>w+A+x,0),b=Math.ceil((2+2*Math.max(...p))/m)*m,E=e.range(.03,.085)*e.pick([-1,1]),M=e.range(.5,1);for(let w=0,A=0;w<b-x/2;A++){let _=p[A%p.length];r.push({x:f+g/2,w:g,len:_,y0:w+_/2,span:b,v:E,level:M,accent:e()<s}),w+=_+x}f+=g+n*e.range(.5,1.8)}let a=r.flatMap((f)=>f.len>f.w?[f.accent,f.accent]:[f.accent]),o=nt(this.scene,new Xn(.5,56),this.look,a),l=r.filter((f)=>f.len>f.w),c=nt(this.scene,new St(1,1),this.look,l.map((f)=>f.accent)),h=0,u=0;for(let{level:f,...g}of r){let x=g.len>g.w,p={...g,ends:o.slice(h,h+=x?2:1),body:x?c[u++]:void 0};for(let m of p.body?[...p.ends,p.body]:p.ends)st(m,m.accent?1:f);this.marks.push(p)}let d=e.pick([-1,1]);[{color:this.look.black,size:e.range(.6,.95),sx:d},{color:this.look.accent,size:e.range(.35,.65),sx:-d}].forEach(({color:f,size:g,sx:x},p)=>{let m=new Ti;m.color=f;let b=new Gt(new St(g,g),m);this.scene.add(b),this.squares.push({mesh:b,x:x*e.range(.3,.8),y:e.range(-.3,.3),z:.01*(p+1)-this.dist,f:e.range(.015,.03),ph:e.range(0,6.3),ax:e.range(.4,.9)})})}animate(e){let t=-this.dist;for(let n of this.marks){let i=Ie(n.y0+e*n.v,n.span)-n.span/2,s=(n.len-n.w)/2;if(Xe(n.ends[0],n.x,i-s,t,n.w),!n.body)continue;Xe(n.ends[1],n.x,i+s,t,n.w),Xe(n.body,n.x,i,t,n.w,2*s)}for(let n of this.squares)n.mesh.position.set(n.x+Math.sin(e*n.f+n.ph)*n.ax,n.y+Math.sin(e*n.f*.7+n.ph)*.2,n.z)}}var Sa=Math.PI*2;class ec extends Qe{items=[];dist=1;k=[0,0];speed=0;swing=1;tilt=0;ph=0;w=0;build(e){this.camera.fov=16,this.camera.updateProjectionMatrix(),this.dist=1/Math.tan(lt.degToRad(this.camera.fov/2));let t=this.cover*this.dist;this.k=[Sa/e.range(2.4,4.5)*e.pick([-1,1]),e.range(.3,1.2)*e.pick([-1,1])],this.speed=Sa/e.range(7,10),this.swing=e.range(.85,1.05),this.tilt=e.range(-.2,.2),this.ph=e.range(0,Sa);let n=[e.range(.055,.075),e.range(.11,.15),e.range(.2,.3)],i=e.range(.6,.95),s=tt(.1),r=[];for(let l=-t;l<t;){let c=e.pick(n),h=c*i,u=Math.ceil((2*t+2*c)/h),d=e.range(.03,.08)*e.pick([-1,1]),f=e.range(-1.1,1.1),g=e.range(.6,1);for(let x=0;x<u;x++)r.push({u0:x*h,span:u*h,y:l+c,r:c,th:h*.2,v:d,shift:f,level:g});l+=2*c+.03}let a=rn(new Ys(1,1,1,48).rotateZ(Math.PI/2),(l)=>l>.5?1:l<-.5?.12:.03),o=nt(this.scene,a,this.look,r.map(()=>e()<s));r.forEach(({level:l,...c},h)=>{st(o[h],o[h].accent?1:l),this.items.push({...c,ref:o[h]})})}light(e){return Pn(e*this.k[0]-this.w,4)}animate(e){this.w=Ie(e*this.speed,Sa);for(let t of this.items){let n=Ie(t.u0+e*t.v,t.span)-t.span/2,i=-this.swing*Math.cos(n*this.k[0]+t.y*this.k[1]+t.shift-this.w);Xe(t.ref,n,t.y,-this.dist,t.th,t.r,t.r,0,i)}this.camera.rotation.set(0,0,this.tilt+Math.sin(e*.012+this.ph)*.08)}}var tc=Math.PI*2,Cd=64,$x=`
  for (int i = 0; i < 7; i++) {
    float k = float(i);
    float edge = 1.15 - 0.34 * k + 0.17 * sin(p.x * bend.x - phase + 1.9 * k) + 0.1 * sin(p.x * bend.y + drift.x + 2.6 * k);
    float d = edge - p.y;
    float cover = smoothstep(-0.5, 0.5, d / fwidth(d));
    float crest = 0.5 + 0.5 * cos(p.x * 2.25 - phase + 0.5 * k);
    // stripes get denser down in the shadow of the next fold
    vec3 fold = stripe(density * d * (1.0 + 0.9 * d), p.x * 1.6 + 7.3 * k, 0.12 + 0.72 * crest * exp(-1.3 * max(d, 0.0)), k, 1e4);
    color = mix(color, fold, cover);
  }`,Jx=`
  float c = cos(phase * 0.5), s = sin(phase * 0.5);
  vec2 q = mat2(c, -s, s, c) * (p - 0.14 * drift) * vec2(0.8 + 0.08 * drift.x, 1.35 + 0.12 * drift.y);
  float r = length(q);
  float depth = log(max(r, 0.01) / 0.3);
  float a = atan(q.y, q.x) / ${tc};
  float pleat = bend.x * 0.022 * sin(depth * bend.y * 1.6 - phase) + 0.05 * depth;
  float crest = 0.5 + 0.5 * cos(2.0 * atan(p.y, p.x) - phase);
  float d = r - 0.3;
  color = mix(color, stripe((a + pleat) * density, depth * 3.0, 0.16 + 0.64 * crest, 0.0, density),
    smoothstep(-0.5, 0.5, d / fwidth(d)));`;class ba extends Qe{kind;phase=0;offset=0;speed=0;slide=0;uniforms={phase:{value:0},drift:{value:new Ve},aspect:{value:1},slide:{value:0},bend:{value:new Ve},density:{value:1},share:{value:0}};constructor(e){super();this.kind=e}build(e){let t=this.uniforms;this.offset=e.range(0,tc),this.speed=e.range(.47,.68)*e.pick([-1,1]),this.slide=e.range(.05,.1)*e.pick([-1,1]),t.bend.value.set(e.range(1.3,2.2),e.range(2.4,3.6)),t.density.value=this.kind==="silk"?e.range(15,24):e.int(40,72),t.share.value=tt(.08);let n=new Zt({uniforms:{...t,fg:{value:this.look.fg},accent:{value:this.look.accent},bg:{value:this.look.bg}},vertexShader:`
        varying vec2 coord;
        void main() {
          coord = position.xy;
          gl_Position = vec4(coord, 0., 1.);
        }`,fragmentShader:`
        varying vec2 coord;
        uniform float phase, aspect, slide, density, share;
        uniform vec2 drift, bend;
        uniform vec3 fg, accent, bg;

        float hash(vec3 v) {
          v = fract(v * vec3(0.1031, 0.1130, 0.0973));
          v += dot(v, v.yzx + 33.33);
          return fract((v.x + v.y) * v.z);
        }

        vec3 dash(float n, float id, float seed, vec3 plain) {
          float kind = hash(vec3(id, mod(n, ${Cd}.0), seed + 3.0));
          return kind > 0.93 ? bg : kind < share ? accent : plain;
        }

        // Hard edges, softened over one pixel only.
        vec3 stripe(float v, float u, float fill, float seed, float count) {
          float soft = max(1e-5, min(fwidth(v), fwidth(fract(v / count + 0.5) * count))); // atan() jumps at its seam
          float id = mod(floor(v), count);
          float on = clamp((0.5 * fill - abs(fract(v) - 0.5)) / soft + 0.5, 0.0, 1.0);
          on = mix(on, fill, smoothstep(0.5, 1.2, soft)); // too fine to resolve: its average instead of moire
          float pace = 1.0 + floor(3.0 * hash(vec3(id, seed, 1.0)));
          float along = u + pace * slide + 40.0 * hash(vec3(id, seed, 2.0));
          vec3 plain = fg * (0.5 + 0.5 * hash(vec3(id, seed, 4.0)));
          // colour of this dash and of the closest next one, blended over the pixel where they meet
          float part = fract(along) - 0.5;
          float near = clamp((0.5 - abs(part)) / max(1e-5, fwidth(u)) + 0.5, 0.0, 1.0);
          vec3 ink = mix(dash(floor(along) + (part < 0.0 ? -1.0 : 1.0), id, seed, plain), dash(floor(along), id, seed, plain), near);
          return mix(bg, ink, on);
        }

        void main() {
          vec2 p = coord * vec2(aspect, 1.);
          vec3 color = bg;
          ${this.kind==="silk"?$x:Jx}
          gl_FragColor = vec4(color, 1.);
          #include <colorspace_fragment>
        }`}),i=new Gt(new St(2,2),n);i.frustumCulled=!1,this.scene.add(i)}animate(e){let t=this.uniforms,n=e*.127+this.offset,i=e*.073-this.offset,s=this.speed*e+this.offset+.83*Math.sin(n)+.64*Math.cos(i);this.phase=t.phase.value=Ie(s,tc*2),t.aspect.value=this.camera.aspect,t.slide.value=Ie(e*this.slide,Cd),t.drift.value.set(Math.sin(n),Math.cos(i))}light(e,t){let n=this.kind==="silk"?2.25*e:2*Math.atan2(t,e);return(.5+.5*Math.cos(this.phase-n))**6}}var Di=Math.PI*2,Ln=720,Kx=[(e,t)=>t.set(1.6*Math.sin(e),.8*Math.sin(2*e),.55*Math.cos(e)),(e,t)=>t.set(.6*(2*Math.sin(2*e)-Math.sin(e)),.34*(2*Math.cos(2*e)+Math.cos(e)),-.4*Math.sin(3*e)),(e,t)=>t.set(1.65*Math.sin(2*e),.8*Math.sin(3*e),.4*Math.cos(5*e))];class nc extends Qe{slats=[];path=[];dist=1;speed=0;swells=1;pace=0;twists=0;spin=0;wide=.1;ph=0;w=0;m=new ut;x=new H;y=new H;z=new H;p=new H;build(e){this.camera.fov=40,this.camera.updateProjectionMatrix(),this.dist=1/Math.tan(lt.degToRad(this.camera.fov/2));let t=e.pick(Kx),n=Array.from({length:Ln*4+1},(h,u)=>t(Di*u/Ln/4,new H)),i=[0];for(let h=1;h<n.length;h++)i.push(i[h-1]+n[h].distanceTo(n[h-1]));let s=i.at(-1);for(let h=0,u=0;h<Ln;h++){while(i[u+1]<s*h/Ln)u++;this.path.push({p:n[u],along:new H,side:new H,up:new H})}this.path.forEach((h,u)=>{h.along.subVectors(this.path[(u+2)%Ln].p,this.path[(u+Ln-2)%Ln].p).normalize(),h.side.set(-h.along.y,h.along.x,0).normalize(),h.up.crossVectors(h.along,h.side)});let r=e.int(3,6);this.wide=e.range(.45,.65)/r,this.speed=e.range(.03,.05)*e.pick([-1,1])/s,this.swells=Math.max(2,Math.round(s/e.range(2.5,4))),this.pace=Di/e.range(6.5,9),this.twists=e.pick([1,2,2,3]),this.spin=e.range(.05,.1)*e.pick([-1,1]),this.ph=e.range(0,Di);let a=tt(.1),o=[];for(let h=0;h<r;h++){let u=Math.round(s/e.range(.05,.13)),d=this.speed*e.range(.6,1.6);for(let f=0;f<u;f++)o.push({s0:f/u,lane:h-(r-1)/2,v:d,len:s/u*.74,level:e.range(.6,1)})}let l=rn(new Pt(1,1,1),(h,u,d)=>d>.5?1:d<-.5?.16:.06),c=nt(this.scene,l,this.look,o.map(()=>e()<a));o.forEach(({level:h,...u},d)=>{st(c[d],c[d].accent?1:h),this.slats.push({...u,ref:c[d]})})}swell(e,t){return Pn(e*Di*this.swells-this.w,t)}light(e,t){let n=0,i=1/0;return this.path.forEach(({p:s},r)=>{let a=Math.hypot(s.x-e,s.y-t);if(a<i)[i,n]=[a,r]}),this.swell(n/Ln,3)}animate(e){let{m:t,x:n,y:i,z:s,p:r,wide:a}=this;this.w=Ie(e*this.pace,Di);let o=Ie(this.ph+e*this.spin,Di);for(let l of this.slats){let c=Ie(l.s0+e*l.v,1),h=this.path[Math.floor(c*Ln)%Ln],u=c*Di*this.twists+o,d=.3+.7*this.swell(c,1);i.copy(h.side).multiplyScalar(Math.cos(u)).addScaledVector(h.up,Math.sin(u)),s.crossVectors(h.along,i),r.copy(h.p).addScaledVector(i,l.lane*a),r.z-=this.dist,t.makeBasis(n.copy(h.along).multiplyScalar(l.len),i.multiplyScalar(a*.84*d),s.multiplyScalar(.012)).setPosition(r),l.ref.m.setMatrixAt(l.ref.i,t),l.ref.m.instanceMatrix.needsUpdate=!0}this.camera.rotation.set(0,0,.08*Math.sin(e*.012+this.ph))}}class ic extends Qe{items=[];gap=1;loop=0;speed=0;roll=0;ph=0;build(e){let t=this.gap=e.range(5,8),n=Math.ceil(44/t);this.loop=n*t;let i=this.loop-1.5*t;this.fog(i*.35,i),this.speed=e.range(1.2,2.4),this.roll=e.range(.005,.012)*e.pick([-1,1]),this.ph=e.range(0,6.3);let s=e.range(.5,.75),r=e.range(.4,.65),a=this.cover*i,o=Math.ceil(a/t),l=[];for(let u=-o+.5;u<o;u++)for(let d=-o+.5;d<o;d++){if(Math.hypot(u,d)*t>a)continue;for(let f=0;f<n;f++)if(e()<s)l.push([u*t,d*t,f*t])}let c=rn(new Pt(1,1,1),(u,d,f)=>f>.5?1:u?.15:.06),h=nt(this.scene,c,this.look,l.map(()=>e()<tt(.05)));l.forEach(([u,d,f],g)=>{let x=h[g];st(x,x.accent?1:e.range(.6,1));let p=t*r*e.range(.55,1.25),m=e()<.5?p:t*r*e.range(.55,1.25);this.items.push({ref:x,x:u,y:d,z0:f,w:p,h:m,d:t*e.range(.25,.9)})})}animate(e){let t=this.gap;for(let n of this.items){let i=Ie(n.z0+e*this.speed,this.loop),s=Math.min(1,(this.loop-i)/(2*t));Xe(n.ref,n.x,n.y,t-i,n.w*s,n.h*s,n.d)}this.camera.rotation.set(0,0,Ie(this.ph+e*this.roll,Math.PI*2))}}var Jn=Math.PI*2,jx=Math.atan(Math.SQRT1_2);class sc extends Qe{cubes=[];dist=1;size=1;k=[0,0];ring=0;speed=0;open=1;sharp=1;roll=0;ph=0;w=0;build(e){this.camera.fov=12,this.camera.updateProjectionMatrix(),this.dist=1/Math.tan(lt.degToRad(this.camera.fov/2));let t=e.range(.2,.36);this.size=t/Math.SQRT2;let n=e.range(0,Jn),i=e.pick([0,1])*(Jn/e.range(2.6,4));this.k=[Math.cos(n)*i,Math.sin(n)*i],this.ring=i?0:Jn/e.range(2.2,3.4),this.speed=Jn/e.range(7,9.5),this.open=e.range(.6,.8),this.sharp=e.range(1.2,2.2),this.roll=e.range(.003,.008)*e.pick([-1,1]),this.ph=e.range(0,Jn);let s=this.cover*this.dist+t,r=t*Math.sqrt(.75),a=Math.ceil(s/r),o=Math.ceil(s/t),l=[];for(let u=-a;u<=a;u++)for(let d=-o;d<=o;d++){let f=(d+(u&1)/2)*t,g=u*r;if(Math.hypot(f,g)<s)l.push([f,g])}let c=tt(.07),h=rn(new Pt(1,1,1),(u,d)=>d?1:u?.04:.3);nt(this.scene,h,this.look,l.map(()=>e()<c)).forEach((u,d)=>{st(u,u.accent?1:e.range(.6,1)),this.cubes.push({ref:u,x:l[d][0],y:l[d][1]})})}at(e,t){return this.w-e*this.k[0]-t*this.k[1]-Math.hypot(e,t)*this.ring}light(e,t){return Pn(this.at(e,t),3)}animate(e){this.w=Ie(e*this.speed,2*Jn);for(let t of this.cubes){let n=this.at(t.x,t.y),i=Math.floor(n/Jn+.5),s=n/Jn+.5-i,r=lt.smoothstep(s,.2,.8),a=this.size*(.97-this.open*Pn(n,this.sharp));Xe(t.ref,t.x,t.y,-this.dist,a,a,a,jx,(i+r)*Math.PI/2-Math.PI/4)}this.camera.rotation.set(0,0,Ie(this.ph+e*this.roll,Jn))}}var Ea=Math.PI*2,Qx=1.8;class rc extends Qe{blocks=[];dist=1;wave=1;speed=[0,0];tilt=0;ph=0;w=[0,0];build(e){this.camera.fov=60,this.camera.updateProjectionMatrix(),this.dist=1/Math.tan(lt.degToRad(this.camera.fov/2)),this.wave=Ea/e.range(2.4,4);let t=Ea/e.range(7,9);this.speed=[t,t*e.pick([.84,1.16])],this.tilt=e.range(-.25,.25),this.ph=e.range(0,Ea);let n=e.range(.24,.36),i=.022,s=e.int(4,6),r=2*Math.ceil(this.cover*(this.dist+.4)/n),a=new Int32Array(r*r).fill(-1),o=(x,p)=>x<0||p<0||x>=r||p>=r?-2:a[p*r+x],l=(x,p,m)=>[-1,1].some((b)=>[-1,1].some((E)=>o(x+b,p)===m&&o(x,p+E)===m&&o(x+b,p+E)===m)),c=[];for(let x=0;x<r*r;x++){if(a[x]!==-1)continue;let p=c.length,m=[[x%r,Math.floor(x/r)]];a[x]=p;while(m.length<s){let b=m.flatMap(([M,w])=>[[M+1,w],[M-1,w],[M,w+1],[M,w-1]]).filter(([M,w])=>o(M,w)===-1&&!l(M,w,p));if(!b.length)break;let E=e.pick(b);a[E[1]*r+E[0]]=p,m.push(E)}c.push(m)}let h=tt(.09),u=e.range(.1,.22),d=c.flatMap((x,p)=>{if(e()<u)return[];let m=(x.reduce((E,M)=>E+M[0]+.5,0)/x.length-r/2)*n,b={side:m<0?0:1,at:Math.abs(m)*this.wave+e.range(-.7,.7),depth:Qx*e.range(.25,1),level:e.range(.5,1),accent:e()<h};return x.flatMap(([E,M])=>{let w=(E+.5-r/2)*n,A=(M+.5-r/2)*n,_=n-i,y=[{...b,x:w,y:A,w:_,h:_}];if(o(E+1,M)===p)y.push({...b,x:w+n/2,y:A,w:2*i,h:_});if(o(E,M+1)===p)y.push({...b,x:w,y:A+n/2,w:_,h:2*i});return y})}),f=rn(new Pt(1,1,1),(x,p,m)=>m>.5?1:x?.09:.03).translate(0,0,-.5),g=nt(this.scene,f,this.look,d.map((x)=>x.accent));d.forEach(({level:x,accent:p,...m},b)=>{st(g[b],p?1:x),this.blocks.push({...m,ref:g[b]})})}light(e){return Pn(this.w[e<0?0:1]-Math.abs(e)*this.wave,3)}animate(e){this.w=this.speed.map((t)=>Ie(e*t,Ea));for(let t of this.blocks){let n=Pn(this.w[t.side]-t.at,1.3);Xe(t.ref,t.x,t.y,-this.dist-n*t.depth,t.w,t.h,.9)}this.camera.rotation.set(0,0,this.tilt+Math.sin(e*.012+this.ph)*.1)}}var Ui=Math.PI*2,Id=2.3,Pd=1.1;class ac extends Qe{items=[];dist=1;eye=0;sector=Ui;speed=0;fade=1;beam=0;build(e){this.dist=1/Math.tan(lt.degToRad(this.camera.fov/2)),this.eye=e.pick([0,0,-.85]);let t=e.pick(this.eye?[2,3]:[1,2,2,3]);this.sector=Ui/t,this.speed=e.range(.38,.55)*e.pick([-1,1]),this.fade=e.range(1.1,1.8);let n=e.range(.08,.2),i=tt(.06),s=[],r=Math.hypot(Id,Pd-this.eye);for(let o=.12;o<r;){let l=.05+e()**2*n,c=o+l/2,h=Math.max(6,Math.round(Ui*c/(Math.max(l,.08)*e.range(.9,1.8)))),u=e.range(0,Ui);for(let d=0;d<h;d++){let f=u+Ui*d/h,g=Math.cos(f)*c,x=Math.sin(f)*c+this.eye;if(Math.abs(g)>Id||Math.abs(x)>Pd)continue;s.push({x:g,y:x,a:f,w:Ui*c/h,h:l,accent:e()<i})}o+=l+.012}let a=nt(this.scene,new St(1,1),this.look,s.map((o)=>o.accent));s.forEach(({accent:o,...l},c)=>{st(a[c],o?1:e.range(.6,1)),this.items.push({...l,ref:a[c],fade:this.fade*(o?.4:1)})})}glow(e,t){return Math.exp(-t*Ie(Math.sign(this.speed)*(this.beam-e),this.sector))}light(e,t){return this.glow(Math.atan2(t-this.eye,e),this.fade)}animate(e){this.beam=Ie(e*this.speed,Ui);for(let t of this.items){let n=this.glow(t.a,t.fade);Xe(t.ref,t.x,t.y,-this.dist,t.h*(.12+.88*n),t.w*(.12+.76*n),1,0,0,t.a)}}}var oc=Math.PI*2,ev=96,Ld=.2,tv=1.1;class lc extends Qe{rows=[];core;coreSize=.1;dist=1;bursts=1;gap=6;speed=.4;spin=0;t=0;build(e){this.dist=1/Math.tan(lt.degToRad(this.camera.fov/2)),this.speed=e.range(.34,.46),this.gap=e.range(5,6.5),this.coreSize=e.range(.14,.24),this.spin=e.range(.01,.03)*e.pick([-1,1]);let t=e.range(.1,.17),n=e.pick([24,30,36]),i=e.pick([.5,.5,.2,-.2,.35,-.35])*(oc/n),s=this.speed*this.gap-t,r=e.range(.15,.24),a=e.range(.025,.05),o=[{behind:0,th:t,fill:1,turn:0}];for(let g=t+a;g<s;){let x=g/s,p=r*(1-.75*x);o.push({behind:g,th:p,fill:.85*(1-x)**.8+.06,turn:o.length*i}),g+=p+a}this.bursts=Math.ceil(Ld/this.gap+(this.cover*this.dist+s+r)/this.speed/this.gap);let l=tt(.05),c=Array.from({length:this.bursts},(g,x)=>o.map((p)=>({...p,burst:x}))).flat(),h=(g)=>g.behind?n:ev,u=c.flatMap((g)=>Array.from({length:h(g)},()=>!g.behind||e()<l)),d=nt(this.scene,new St(1,1),this.look,u),f=0;for(let g of c){let x=Array.from({length:h(g)},(m,b)=>({ref:d[f++],a:oc*b/h(g)+g.turn})),p=g.behind?e.range(.65,1):1;for(let m of x)st(m.ref,m.ref.accent?1:p);this.rows.push({...g,shards:x})}this.core=nt(this.scene,new Xn(1,64),this.look,[!1])[0],st(this.core,1)}reach(e){return(Ie(this.t-e*this.gap,this.bursts*this.gap)-Ld)*this.speed}light(e,t){let n=1/0;for(let i=0;i<this.bursts;i++){let s=this.reach(i)-Math.hypot(e,t);if(s>=0&&s<n)n=s}return Math.exp(-n/this.speed/tv)}animate(e){this.t=e;let t=Ie(e*this.spin,oc);for(let s of this.rows){let r=this.reach(s.burst)-s.behind,a=Math.min(s.th,r/2),o=r-a/2,l=2*r*Math.tan(Math.PI/s.shards.length)*s.fill;for(let c of s.shards){let h=c.a+t;if(r<=0)Xe(c.ref,0,0,1,0);else Xe(c.ref,Math.cos(h)*o,Math.sin(h)*o,-this.dist,a,l,1,0,0,h)}}let n=Ie(e,this.gap)/this.gap,i=this.coreSize*(.25+.75*(n<.94?n/.94:(1-n)/.06)**1.5);Xe(this.core,0,0,.001-this.dist,i)}}var fi=Math.PI*2,nv=.381966;class cc extends Qe{items=[];dist=1;edge=1;power=1;size=1;rate=0;k=[0,0];ring=0;phase=0;roll=0;ph=0;build(e){this.camera.fov=16,this.dist=1/Math.tan(lt.degToRad(this.camera.fov/2)),this.edge=this.cover*this.dist*1.12,this.power=e.range(.8,1.15);let t=e.int(260,520);this.size=.5*Math.sqrt(fi*this.power/t)*e.range(.66,.88),this.rate=e.range(.04,.07)*t/(this.edge*this.power);let n=e.range(0,fi),i=e.pick([0,1])*(fi/e.range(2.4,4.5));this.k=[Math.cos(n)*i,Math.sin(n)*i],this.ring=i?0:fi/e.range(1.6,3.2),this.phase=e.range(.15,.28)*e.pick([-1,1]),this.roll=e.range(.004,.012)*e.pick([-1,1]),this.ph=e.range(0,fi);let s=tt(.09),r=fi*Math.round(nv*t)/t;nt(this.scene,Ad(.02),this.look,Array.from({length:t},()=>e()<s)).forEach((a,o)=>{st(a,a.accent?1:e.range(.7,1)),this.items.push({ref:a,cos:Math.cos(o*r),sin:Math.sin(o*r)})})}animate(e){let{items:t,edge:n,power:i,size:s,k:r,ring:a}=this,o=t.length,l=Ie(e*this.phase,fi);t.forEach((c,h)=>{let u=Ie(e*this.rate-h,o),d=n*(u/o)**i,f=c.cos*d,g=c.sin*d,x=n*s*(u/o)**(i-.5)*Math.min(1,u/8);Xe(c.ref,f,g,-this.dist,x,x,x,0,f*r[0]+g*r[1]+d*a-l,Math.PI/2)}),this.camera.rotation.set(0,0,Ie(this.ph+e*this.roll,fi))}}var hc=120,Nd=8,cr=hc+12;class uc extends Qe{dashes=[];boxes=[];speed=0;ph=0;build(e){this.fog(hc*.55,hc),this.speed=e.range(2,5),this.ph=e.range(0,6.3);let t=e.range(4,7),n=e.range(.7,1.7),i=e()<.5?{len:e.range(5,12),gap:e.range(4,9),skew:e.range(.4,1.6)*e.pick([-1,1])}:null;this.camera.position.y=t*e.range(.25,.45);let s=[],r=tt(.08);for(let c of[0,t]){let h=e.range(12,22);for(let u=-h;u<h;){let d=.12+e()**2*n,f=!i&&e()<.25,g=f?cr:i?.len??e.range(4,30),x=f?cr:g+(i?.gap??e.range(2,14)),p=Math.ceil((cr+g)/x),m=i?Math.abs(u+d/2)*i.skew:e.range(0,x),b={level:e.range(.55,1),accent:e()<r};for(let E=0;E<p;E++){let{level:M,accent:w}=f?b:{level:e.range(.55,1),accent:e()<r};s.push({x:u+d/2,y:c,w:w?Math.max(d,.4):d,len:g,z0:m+E*x,loop:p*x,level:M,accent:w})}u+=d+e.range(.4,2.4)}}let a=nt(this.scene,new Pt(1,1,1),this.look,s.map((c)=>c.accent));s.forEach((c,h)=>{st(a[h],c.level),this.dashes.push({ref:a[h],x:c.x,y:c.y,w:c.w,len:c.len,z0:c.z0,loop:c.loop})});let o=e.int(10,20),l=vs(this.scene,new Pt(1,1,1),this.look.black,o);for(let c=0;c<o;c++){let h=e.range(.6,3.5),u=e.range(.4,t*.5),d=e()<.6,f=(h/2+2+e()*14)*e.pick([-1,1]);this.boxes.push({ref:{m:l,i:c},x:f,y:d?u/2:t-u/2,z0:e.range(0,cr),w:h,h:u,d:e.range(.6,4)})}}animate(e){let t=e*this.speed;for(let n of this.dashes){let i=Ie(n.z0+t,n.loop),s=n.w*Math.min(1,(n.loop-i)/20);Xe(n.ref,n.x,n.y,Nd-i+n.len/2,s,.02,n.len)}for(let n of this.boxes)Xe(n.ref,n.x,n.y,Nd-Ie(n.z0+t,cr),n.w,n.h,n.d);this.camera.rotation.set(0,0,Math.sin(e*.01+this.ph)*.1)}}var Fi=Math.PI*2;class dc extends Qe{items=[];dist=1;span=1;pitch=.3;drift=[0,0];k=[0,0];eye=[0,0];ring=0;blend=0;speed=0;sharp=1;roll=0;ph=0;build(e){this.dist=1/Math.tan(lt.degToRad(this.camera.fov/2)),this.pitch=e.range(.17,.32);let t=Math.ceil(2*this.cover*this.dist/this.pitch)+2;this.span=t*this.pitch;let n=e.range(0,Fi),i=e.range(.025,.045);this.drift=[Math.cos(n)*i,Math.sin(n)*i];let s=e.range(0,Fi),r=Fi/e.range(1.4,3.2);this.k=[Math.cos(s)*r,Math.sin(s)*r],this.eye=[e.range(-1.2,1.2),e.range(-.7,.7)],this.ring=Fi/e.range(1.2,2.6),this.blend=e.pick([0,.5,1]),this.speed=e.range(.2,.4),this.sharp=e.range(1.2,2.6),this.roll=e.range(.003,.008)*e.pick([-1,1]),this.ph=e.range(0,Fi);let a=Array.from({length:t*t},()=>e()<tt(.06));nt(this.scene,new St(1,1),this.look,a).forEach((o,l)=>{st(o,o.accent?1:e.range(.6,1)),this.items.push({ref:o,x0:l%t*this.pitch,y0:Math.floor(l/t)*this.pitch})})}animate(e){let{span:t,pitch:n,drift:i,k:s,eye:r,ring:a,blend:o,sharp:l}=this,c=Ie(e*i[0],t),h=Ie(e*i[1],t),u=Ie(e*this.speed,Fi);for(let d of this.items){let f=Ie(d.x0+c,t)-t/2,g=Ie(d.y0+h,t)-t/2,x=Math.sin(f*s[0]+g*s[1]-u),p=Math.sin(Math.hypot(f-r[0],g-r[1])*a-u),m=.5+.5*(x+(p-x)*o);Xe(d.ref,f,g,-this.dist,n*(.1+.76*m**l))}this.camera.rotation.set(0,0,Ie(this.ph+e*this.roll,Fi))}}var fc=10;class pc extends Qe{items=[];near=0;loop=0;speed=0;roll=0;ph=0;build(e){this.near=fc/this.cover,this.speed=e.range(2,3.2),this.roll=e.range(.004,.01)*e.pick([-1,1]),this.ph=e.range(0,6.3);let t=e.range(6.5,9.5),n=e.range(.7,1.9),i=e.range(.3,.75),s=e.pick([0,0,1,-1])*e.range(.003,.007),r=tt(.16),a=[];for(let l=0;l<150;l+=t*e.range(.6,1.5)){let c=.25+e()**2*n,h=e.range(.5,1),u=e()<i?e.int(1,4):0,d=e.range(.5,1),f=e()<r,g=2*fc+c;for(let x=0;x<4;x++){let p=u?e()<r:f,m=l*s+x*Math.PI/2,b={v:fc+c/2,z0:l,th:c,rz:m,level:h,accent:p};if(!u)a.push({...b,u:c/2,len:g});for(let E=0;E<u;E++)if(e()<d)a.push({...b,u:c/2+((E+.5)/u-.5)*g,len:g/u*.72})}this.loop=l+t}this.fog(this.loop*.4,this.loop);let o=nt(this.scene,new St(1,1),this.look,a.map((l)=>l.accent));a.forEach((l,c)=>{let h=o[c];st(h,h.accent?1:l.level);let u=Math.cos(l.rz),d=Math.sin(l.rz);this.items.push({ref:h,x:u*l.u-d*l.v,y:d*l.u+u*l.v,z0:l.z0,len:l.len,th:l.th,rz:l.rz})})}animate(e){for(let t of this.items){let n=Ie(t.z0+e*this.speed,this.loop),i=t.th*Math.min(1,4*n/this.loop);Xe(t.ref,t.x,t.y,n-this.loop-this.near,t.len,i,1,0,0,t.rz)}this.camera.rotation.set(0,0,Ie(this.ph+e*this.roll,Math.PI*2))}}class mc{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,i,s,r=.5*(Math.sqrt(3)-1),a=(e+t)*r,o=Math.floor(e+a),l=Math.floor(t+a),c=(3-Math.sqrt(3))/6,h=(o+l)*c,u=o-h,d=l-h,f=e-u,g=t-d,x,p;if(f>g)x=1,p=0;else x=0,p=1;let m=f-x+c,b=g-p+c,E=f-1+2*c,M=g-1+2*c,w=o&255,A=l&255,_=this.perm[w+this.perm[A]]%12,y=this.perm[w+x+this.perm[A+p]]%12,I=this.perm[w+1+this.perm[A+1]]%12,F=.5-f*f-g*g;if(F<0)n=0;else F*=F,n=F*F*this._dot(this.grad3[_],f,g);let R=.5-m*m-b*b;if(R<0)i=0;else R*=R,i=R*R*this._dot(this.grad3[y],m,b);let U=.5-E*E-M*M;if(U<0)s=0;else U*=U,s=U*U*this._dot(this.grad3[I],E,M);return 70*(n+i+s)}noise3d(e,t,n){let i,s,r,a,o=.3333333333333333,l=(e+t+n)*.3333333333333333,c=Math.floor(e+l),h=Math.floor(t+l),u=Math.floor(n+l),d=.16666666666666666,f=(c+h+u)*.16666666666666666,g=c-f,x=h-f,p=u-f,m=e-g,b=t-x,E=n-p,M,w,A,_,y,I;if(m>=b)if(b>=E)M=1,w=0,A=0,_=1,y=1,I=0;else if(m>=E)M=1,w=0,A=0,_=1,y=0,I=1;else M=0,w=0,A=1,_=1,y=0,I=1;else if(b<E)M=0,w=0,A=1,_=0,y=1,I=1;else if(m<E)M=0,w=1,A=0,_=0,y=1,I=1;else M=0,w=1,A=0,_=1,y=1,I=0;let F=m-M+.16666666666666666,R=b-w+.16666666666666666,U=E-A+.16666666666666666,J=m-_+.3333333333333333,C=b-y+.3333333333333333,q=E-I+.3333333333333333,K=m-1+.5,O=b-1+.5,P=E-1+.5,B=c&255,W=h&255,ee=u&255,le=this.perm[B+this.perm[W+this.perm[ee]]]%12,Y=this.perm[B+M+this.perm[W+w+this.perm[ee+A]]]%12,ne=this.perm[B+_+this.perm[W+y+this.perm[ee+I]]]%12,ve=this.perm[B+1+this.perm[W+1+this.perm[ee+1]]]%12,ye=.6-m*m-b*b-E*E;if(ye<0)i=0;else ye*=ye,i=ye*ye*this._dot3(this.grad3[le],m,b,E);let Se=.6-F*F-R*R-U*U;if(Se<0)s=0;else Se*=Se,s=Se*Se*this._dot3(this.grad3[Y],F,R,U);let _e=.6-J*J-C*C-q*q;if(_e<0)r=0;else _e*=_e,r=_e*_e*this._dot3(this.grad3[ne],J,C,q);let qe=.6-K*K-O*O-P*P;if(qe<0)a=0;else qe*=qe,a=qe*qe*this._dot3(this.grad3[ve],K,O,P);return 32*(i+s+r+a)}noise4d(e,t,n,i){let s=this.grad4,r=this.simplex,a=this.perm,o=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,c,h,u,d,f,g=(e+t+n+i)*o,x=Math.floor(e+g),p=Math.floor(t+g),m=Math.floor(n+g),b=Math.floor(i+g),E=(x+p+m+b)*l,M=x-E,w=p-E,A=m-E,_=b-E,y=e-M,I=t-w,F=n-A,R=i-_,U=y>I?32:0,J=y>F?16:0,C=I>F?8:0,q=y>R?4:0,K=I>R?2:0,O=F>R?1:0,P=U+J+C+q+K+O,B=r[P][0]>=3?1:0,W=r[P][1]>=3?1:0,ee=r[P][2]>=3?1:0,le=r[P][3]>=3?1:0,Y=r[P][0]>=2?1:0,ne=r[P][1]>=2?1:0,ve=r[P][2]>=2?1:0,ye=r[P][3]>=2?1:0,Se=r[P][0]>=1?1:0,_e=r[P][1]>=1?1:0,qe=r[P][2]>=1?1:0,Fe=r[P][3]>=1?1:0,Le=y-B+l,rt=I-W+l,ke=F-ee+l,ft=R-le+l,He=y-Y+2*l,gt=I-ne+2*l,Ze=F-ve+2*l,ct=R-ye+2*l,xt=y-Se+3*l,yt=I-_e+3*l,wt=F-qe+3*l,Dt=R-Fe+3*l,D=y-1+4*l,It=I-1+4*l,et=F-1+4*l,bt=R-1+4*l,ue=x&255,at=p&255,Re=m&255,Ne=b&255,Ut=a[ue+a[at+a[Re+a[Ne]]]]%32,T=a[ue+B+a[at+W+a[Re+ee+a[Ne+le]]]]%32,v=a[ue+Y+a[at+ne+a[Re+ve+a[Ne+ye]]]]%32,z=a[ue+Se+a[at+_e+a[Re+qe+a[Ne+Fe]]]]%32,ie=a[ue+1+a[at+1+a[Re+1+a[Ne+1]]]]%32,te=.6-y*y-I*I-F*F-R*R;if(te<0)c=0;else te*=te,c=te*te*this._dot4(s[Ut],y,I,F,R);let se=.6-Le*Le-rt*rt-ke*ke-ft*ft;if(se<0)h=0;else se*=se,h=se*se*this._dot4(s[T],Le,rt,ke,ft);let ae=.6-He*He-gt*gt-Ze*Ze-ct*ct;if(ae<0)u=0;else ae*=ae,u=ae*ae*this._dot4(s[v],He,gt,Ze,ct);let X=.6-xt*xt-yt*yt-wt*wt-Dt*Dt;if(X<0)d=0;else X*=X,d=X*X*this._dot4(s[z],xt,yt,wt,Dt);let j=.6-D*D-It*It-et*et-bt*bt;if(j<0)f=0;else j*=j,f=j*j*this._dot4(s[ie],D,It,et,bt);return 27*(c+h+u+d+f)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,i){return e[0]*t+e[1]*n+e[2]*i}_dot4(e,t,n,i,s){return e[0]*t+e[1]*n+e[2]*i+e[3]*s}}var wa=Math.PI*2;class gc extends Qe{noise;dots=[];dist=1;pitch=.1;scale=1;bands=1;flow=[0,0];speed=0;travel=0;sharp=1;roll=0;ph=0;build(e){this.noise=new mc({random:e}),this.dist=1/Math.tan(lt.degToRad(this.camera.fov/2)),this.pitch=e.range(.098,.14),this.scale=e.range(.35,.65),this.bands=e.range(4,8);let t=e.range(0,wa),n=e.range(.03,.06);this.flow=[Math.cos(t)*n,Math.sin(t)*n],this.speed=e.range(.012,.022),this.travel=e.range(.12,.25)*e.pick([-1,1]),this.sharp=e.range(1,2.2),this.roll=e.range(.004,.01)*e.pick([-1,1]),this.ph=e.range(0,wa);let i=this.cover*this.dist+this.pitch,s=this.pitch*Math.sqrt(.75),r=Math.ceil(i/s),a=Math.ceil(i/this.pitch),o=[];for(let c=-r;c<=r;c++)for(let h=-a;h<=a;h++){let u=(h+(c&1)/2)*this.pitch,d=c*s;if(Math.hypot(u,d)<i)o.push([u,d])}let l=tt(.05);nt(this.scene,new Xn(1,48),this.look,o.map(()=>e()<l)).forEach((c,h)=>{st(c,c.accent?1:e.range(.65,1)),this.dots.push({ref:c,x:o[h][0],y:o[h][1]})})}animate(e){let{scale:t,pitch:n,flow:i,bands:s,sharp:r}=this,a=e*i[0],o=e*i[1],l=Ie(e*this.travel,wa);for(let c of this.dots){let h=.5+.5*Math.sin(this.noise.noise3d((c.x-a)*t,(c.y-o)*t,e*this.speed)*s-l);Xe(c.ref,c.x,c.y,-this.dist,n*(.07+.4*h**r))}this.camera.rotation.set(0,0,Ie(this.ph+e*this.roll,wa))}}var Ta=1e-4;class _c extends Qe{rows=[];cols=[];dist=1;margin=.02;tilt=0;ph=0;build(e){this.dist=1/Math.tan(lt.degToRad(this.camera.fov/2)),this.camera.near=1;let t=this.cover*this.dist,n=this.margin=e.range(.014,.024);this.tilt=e.range(-.15,.15),this.ph=e.range(0,6.3);let i=tt(.14),s=e.range(.07,.2),r=e.range(.08,.2),a=()=>{let b=[];for(let E=-t;E<t;){let M=.025+e()**1.5*s;b.push({pos:E+M/2,w:M}),E+=M+2*n+r*e.range(.4,1.6)}return b},o=e.range(1.2,3),l=(b)=>{let E=e.range(.045,.11)*e.pick([-1,1]),M=[],w=0;while(w<2*t+o){let A=e()<i,_=A?e.range(.3,.9):o*e.range(.25,1);M.push({u0:w+_/2,len:_,level:e.range(.45,1),accent:A}),w+=_+e.range(.2,1.4)}return M.map((A)=>({...A,...b,v:E,span:w}))},c=a(),h=c.flatMap(l),u=a().flatMap((b,E)=>{let M=c.filter((w,A)=>(A+E)%2===0);return l(b).map((w)=>{let A=M.map((_,y)=>M.filter((I,F)=>F>=y&&I.pos-I.w/2-_.pos-_.w/2<w.len+4*n).length);return{...w,over:M,n:Math.max(...A)}})}),d=[...h.map((b)=>b.accent),...u.flatMap((b)=>Array(1+b.n).fill(b.accent))],f=nt(this.scene,new St(1,1),this.look,d),g=vs(this.scene,new St(1,1),this.look.bg,d.length-u.length),x=0,p=0,m=(b)=>{let E=f[x++];return st(E,E.accent?1:b),E};for(let b of h)this.rows.push({...b,ref:m(b.level),back:{m:g,i:p++}});for(let b of u){let E=m(b.level),M=Array.from({length:b.n},()=>({ref:m(b.level),back:{m:g,i:p++}}));this.cols.push({...b,ref:E,patches:M})}}animate(e){let t=this.margin,n=-this.dist;for(let i of this.rows){let s=Ie(i.u0+e*i.v,i.span)-i.span/2;Xe(i.back,s,i.pos,n+Ta,i.len+2*t,i.w+2*t),Xe(i.ref,s,i.pos,n+2*Ta,i.len,i.w)}for(let i of this.cols){let s=Ie(i.u0+e*i.v,i.span)-i.span/2,r=s-i.len/2,a=s+i.len/2;Xe(i.ref,i.pos,s,n,i.w,i.len);let o=0;for(let l of i.over){let c=l.pos-l.w/2-t,h=l.pos+l.w/2+t;if(a+t<=c||r-t>=h||o===i.patches.length)continue;let u=i.patches[o++],d=Math.max(c,r-t),f=Math.min(h,a+t);Xe(u.back,i.pos,(d+f)/2,n+3*Ta,i.w+2*t,f-d);let g=Math.max(c-t,r),x=Math.max(g,Math.min(h+t,a));Xe(u.ref,i.pos,(g+x)/2,n+4*Ta,i.w,x-g)}for(;o<i.patches.length;o++)Xe(i.patches[o].back,0,0,1,0),Xe(i.patches[o].ref,0,0,1,0)}this.camera.rotation.set(0,0,this.tilt+Math.sin(e*.012+this.ph)*.08)}}var xc={spheres:()=>new cc,columns:()=>new Ql,bars:()=>new jl,stripes:()=>new uc,lattice:()=>new ic,wave:()=>new gc,tunnel:()=>new pc,arcs:()=>new Kl,tiles:()=>new dc,weave:()=>new _c,radar:()=>new ac,shockwave:()=>new lc,modular:()=>new sc,silk:()=>new ba("silk"),drift:()=>new ec,puzzle:()=>new rc,velvet:()=>new ba("velvet"),infinity:()=>new nc};var Ra=new URLSearchParams(location.search),iv=Number(Ra.get("speed"))||1,sv=Ra.has("seed")?Number(Ra.get("seed")):Date.now(),Dd=-1/0;function Ca(e,t){if(performance.now()-Dd<1e4)return;Dd=performance.now(),console.error(e,t)}function rv(){try{return new Sl({antialias:!1,powerPreference:"high-performance"})}catch(e){throw setTimeout(()=>location.reload(),5e3),e}}var pn=rv();pn.toneMapping=ln;document.body.appendChild(pn.domElement);pn.domElement.addEventListener("webglcontextlost",()=>location.reload());var Aa=new nr({uniforms:{tA:{value:null},tB:{value:null},blend:{value:0},vignette:{value:sn.vignette}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
    uniform sampler2D tA; uniform sampler2D tB; uniform float blend; uniform float vignette;
    varying vec2 vUv;
    void main() {
      vec4 c = mix(texture2D(tA, vUv), texture2D(tB, vUv), blend);
      vec2 d = vUv - 0.5;
      gl_FragColor = vec4(c.rgb * (1.0 - vignette * dot(d, d) * 2.0), 1.0);
    }`}),ur=new El(pn);ur.addPass(Aa);ur.addPass(new wl);var vc="spheres",Bi=new Map,hr=new Ve;function yc(e){e.target.setSize(hr.x,hr.y),e.scene.camera.aspect=hr.x/hr.y,e.scene.camera.updateProjectionMatrix()}function Mc(e,t){let n=xc[e]();try{return n.init(Yl(t)),n}catch(i){if(n.dispose(),e===vc)throw i;return Ca(`scene ${e} failed to build`,i),Mc(vc,t)}}function Bd(e,t){let n=Mc(t,e.slot.seed);e.scene.dispose(),e.scene=n,yc(e)}function Ud(e){let t=Bi.get(e.id);if(!t){let n=Mc(e.name,e.seed),i=new zt(1,1,{samples:sn.msaa,colorSpace:Ei});t={slot:e,scene:n,target:i},yc(t),Bi.set(e.id,t)}return t}function Sc(){let e=innerWidth,t=innerHeight,n=devicePixelRatio,i=Number(ze.resolution)**2*1.7777777777777777,s=Math.min(n,Math.sqrt(i/Math.max(1,e*t)));pn.setPixelRatio(s),pn.setSize(e,t),ur.setPixelRatio(s),ur.setSize(e,t),pn.getDrawingBufferSize(hr),Bi.forEach(yc)}addEventListener("resize",Sc);Sc();var Oi=new Zl(Object.keys(xc),Yl(sv),Ra.get("scene")??void 0),bc=fd(pn),Ia=yd({lights:bc,resize:Sc,rebuild:()=>Bi.forEach((e)=>Bd(e,e.slot.name))});window.addEventListener("keydown",(e)=>{if(Ia.open||e.ctrlKey||e.metaKey||e.altKey)return;let t=e.key.toLowerCase();if(t==="n")Oi.skip();if(t==="arrowright")Oi.step(1);if(t==="arrowleft")Oi.step(-1);if(t==="escape"){if(document.fullscreenElement)document.exitFullscreen();else if(matchMedia("(display-mode: fullscreen)").matches)resizeTo(screen.availWidth*.8,screen.availHeight*.8)}if(t==="f")if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>{})});var zd=()=>void navigator.wakeLock?.request("screen").catch(()=>{});document.addEventListener("visibilitychange",()=>document.visibilityState==="visible"&&zd());zd();var kd=performance.now();addEventListener("mousemove",()=>{kd=performance.now(),document.body.style.cursor="",Ia.showGear(!0)});var Gd=0,Fd=performance.now();function Hd(e){requestAnimationFrame(Hd);let t=Math.min(Math.max(e-Fd,0)/1e3,sn.maxDt),n=t*iv;if(Fd=e,Gd+=n,e-kd>sn.cursorHideMs&&!Ia.open)document.body.style.cursor="none",Ia.showGear(!1);try{av(n,t)}catch(i){Ca("frame failed",i)}}function Od(e,t,n){e.scene.update(t,Gd,n),pn.setRenderTarget(e.target),pn.render(e.scene.scene,e.scene.camera)}function av(e,t){Oi.update(e);let{current:n,next:i,blend:s}=Oi,r=ze.whiteBackground?Oi.inversion:0;for(let[l,c]of Bi){if(l===n.id||l===i?.id)continue;c.scene.dispose(),c.target.dispose(),Bi.delete(l)}let a=Ud(n),o=i?Ud(i):a;for(let l of o===a?[a]:[a,o])try{Od(l,e,r)}catch(c){Ca(`scene ${l.slot.name} failed`,c),Bd(l,vc),Od(l,e,r)}Aa.uniforms.tA.value=a.target.texture,Aa.uniforms.tB.value=o.target.texture,Aa.uniforms.blend.value=s,ur.render();try{bc.update({dt:t,scene:n.name,progress:s,inversion:r,a:a.target.texture,b:o.target.texture,blend:s,directed:(a.scene.light?1-s:0)+(o.scene.light?s:0),light:(l,c)=>(a.scene.light?.(l,c)??0)*(1-s)+(o.scene.light?.(l,c)??0)*s})}catch(l){pn.setRenderTarget(null),Ca("lights failed",l)}}requestAnimationFrame(Hd);window.__viz={renderer:pn,sched:Oi,live:Bi,lights:bc,settings:ze};
