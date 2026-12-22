import{c as Se,e as Jg,p as ht,S as qh,C as Kl,m as En,h as Ei,a as Xa,i as Pf,M as fr,b as Qg,I as Oe,E as L0,d as to,f as la,w as Uo,s as tv,g as Jl,j as Vs,k as gn,l as D0,D as Fe,n as B,P as I0,o as $u,q as Zn,r as Pl,t as Ne,u as ft,v as os,W as ja,x as Yh,y as Bu,z as U0,A as ds,B as gi,F as ev,G as ml,H as nv,J as Ln,K as De,L as k0,N as hi,O as iv,Q as N0,R as Lf,T as sv,U as Zh,V as ov,X as z0,Y as jo,Z as ls,_ as Kh,$ as Df,a0 as $o,a1 as av,a2 as li,a3 as rv,a4 as Hu,a5 as Ge,a6 as lv,a7 as Jh,a8 as cv,a9 as fv,aa as Sc}from"./index-DQ2LsCxA.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vu="170",$i={ROTATE:0,DOLLY:1,PAN:2},rs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},uv=0,Qh=1,hv=2,O0=1,F0=2,ki=3,ps=0,vn=1,Bn=2,cs=0,$s=1,qn=2,td=3,ed=4,dv=5,Ls=100,pv=101,mv=102,gv=103,vv=104,xv=200,_v=201,yv=202,bv=203,If=204,Uf=205,Mv=206,Sv=207,wv=208,Ev=209,Tv=210,Av=211,Cv=212,Rv=213,Pv=214,kf=0,Nf=1,zf=2,qo=3,Of=4,Ff=5,$f=6,Bf=7,Gu=0,Lv=1,Dv=2,fs=0,Iv=1,Uv=2,kv=3,Nv=4,zv=5,Ov=6,Fv=7,$0=300,Yo=301,Zo=302,Hf=303,Vf=304,Ql=306,qa=1e3,Is=1001,Gf=1002,In=1003,$v=1004,Er=1005,yi=1006,wc=1007,Us=1008,Wi=1009,B0=1010,H0=1011,Ya=1012,Wu=1013,Gs=1014,bi=1015,ur=1016,Xu=1017,ju=1018,Ko=1020,V0=35902,G0=1021,W0=1022,ci=1023,X0=1024,j0=1025,Bo=1026,Jo=1027,qu=1028,Yu=1029,q0=1030,Zu=1031,Ku=1033,gl=33776,vl=33777,xl=33778,_l=33779,Wf=35840,Xf=35841,jf=35842,qf=35843,Yf=36196,Zf=37492,Kf=37496,Jf=37808,Qf=37809,tu=37810,eu=37811,nu=37812,iu=37813,su=37814,ou=37815,au=37816,ru=37817,lu=37818,cu=37819,fu=37820,uu=37821,yl=36492,hu=36494,du=36495,Y0=36283,pu=36284,mu=36285,gu=36286,Bv=3200,Hv=3201,Ju=0,Vv=1,as="",rn="srgb",ca="srgb-linear",tc="linear",ye="srgb",ro=7680,nd=519,Gv=512,Wv=513,Xv=514,Z0=515,jv=516,qv=517,Yv=518,Zv=519,vu=35044,Kn=35048,id="300 es",Oi=2e3,Ll=2001;class eo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bl=Math.PI/180,xu=180/Math.PI;function Bi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function sn(n,t,e){return Math.max(t,Math.min(e,n))}function Kv(n,t){return(n%t+t)%t}function Ec(n,t,e){return(1-e)*n+e*t}function _i(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function be(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Jv={DEG2RAD:bl};class Mt{constructor(t=0,e=0){Mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(sn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*i-a*s+t.x,this.y=o*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ee{constructor(t,e,i,s,o,a,r,l,c){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,a,r,l,c)}set(t,e,i,s,o,a,r,l,c){const f=this.elements;return f[0]=t,f[1]=s,f[2]=r,f[3]=e,f[4]=o,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,a=i[0],r=i[3],l=i[6],c=i[1],f=i[4],u=i[7],h=i[2],d=i[5],g=i[8],v=s[0],m=s[3],p=s[6],_=s[1],b=s[4],y=s[7],P=s[2],T=s[5],C=s[8];return o[0]=a*v+r*_+l*P,o[3]=a*m+r*b+l*T,o[6]=a*p+r*y+l*C,o[1]=c*v+f*_+u*P,o[4]=c*m+f*b+u*T,o[7]=c*p+f*y+u*C,o[2]=h*v+d*_+g*P,o[5]=h*m+d*b+g*T,o[8]=h*p+d*y+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*r*c-i*o*f+i*r*l+s*o*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],f=t[8],u=f*a-r*c,h=r*l-f*o,d=c*o-a*l,g=e*u+i*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-f*i)*v,t[2]=(r*i-s*a)*v,t[3]=h*v,t[4]=(f*e-s*l)*v,t[5]=(s*o-r*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,a,r){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*a+c*r)+a+t,-s*c,s*l,-s*(-c*a+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Tc.makeScale(t,e)),this}rotate(t){return this.premultiply(Tc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Tc=new ee;function K0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Dl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qv(){const n=Dl("canvas");return n.style.display="block",n}const sd={};function Oa(n){n in sd||(sd[n]=!0,console.warn(n))}function tx(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function ex(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function nx(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ue={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ye&&(n.r=Hi(n.r),n.g=Hi(n.g),n.b=Hi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ye&&(n.r=Ho(n.r),n.g=Ho(n.g),n.b=Ho(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===as?tc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Hi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ho(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const od=[.64,.33,.3,.6,.15,.06],ad=[.2126,.7152,.0722],rd=[.3127,.329],ld=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cd=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ue.define({[ca]:{primaries:od,whitePoint:rd,transfer:tc,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:ad,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:od,whitePoint:rd,transfer:ye,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:ad,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}});let lo;class ix{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{lo===void 0&&(lo=Dl("canvas")),lo.width=t.width,lo.height=t.height;const i=lo.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=lo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Dl("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=Hi(o[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Hi(e[i]/255)*255):e[i]=Hi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let sx=0;class J0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Bi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?o.push(Ac(s[a].image)):o.push(Ac(s[a]))}else o=Ac(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function Ac(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ix.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ox=0;class un extends eo{constructor(t=un.DEFAULT_IMAGE,e=un.DEFAULT_MAPPING,i=Is,s=Is,o=yi,a=Us,r=ci,l=Wi,c=un.DEFAULT_ANISOTROPY,f=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Bi(),this.name="",this.source=new J0(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qa:t.x=t.x-Math.floor(t.x);break;case Is:t.x=t.x<0?0:1;break;case Gf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qa:t.y=t.y-Math.floor(t.y);break;case Is:t.y=t.y<0?0:1;break;case Gf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=$0;un.DEFAULT_ANISOTROPY=1;class ze{constructor(t=0,e=0,i=0,s=1){ze.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*o,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*o,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*o,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,y=(d+1)/2,P=(p+1)/2,T=(f+h)/4,C=(u+v)/4,A=(g+m)/4;return b>y&&b>P?b<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(b),s=T/i,o=C/i):y>P?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=T/s,o=A/s):P<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),i=C/o,s=A/o),this.set(i,s,o,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(h-f)*(h-f));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(h-f)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ax extends eo{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new un(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new J0(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ws extends ax{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Q0 extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class rx extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,a,r){let l=i[s+0],c=i[s+1],f=i[s+2],u=i[s+3];const h=o[a+0],d=o[a+1],g=o[a+2],v=o[a+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u;return}if(r===1){t[e+0]=h,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==h||c!==d||f!==g){let m=1-r;const p=l*h+c*d+f*g+u*v,_=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const P=Math.sqrt(b),T=Math.atan2(P,p*_);m=Math.sin(m*T)/P,r=Math.sin(r*T)/P}const y=r*_;if(l=l*m+h*y,c=c*m+d*y,f=f*m+g*y,u=u*m+v*y,m===1-r){const P=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=P,c*=P,f*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,o,a){const r=i[s],l=i[s+1],c=i[s+2],f=i[s+3],u=o[a],h=o[a+1],d=o[a+2],g=o[a+3];return t[e]=r*g+f*u+l*d-c*h,t[e+1]=l*g+f*h+c*u-r*d,t[e+2]=c*g+f*d+r*h-l*u,t[e+3]=f*g-r*u-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,a=t._order,r=Math.cos,l=Math.sin,c=r(i/2),f=r(s/2),u=r(o/2),h=l(i/2),d=l(s/2),g=l(o/2);switch(a){case"XYZ":this._x=h*f*u+c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u-h*d*g;break;case"YXZ":this._x=h*f*u+c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u+h*d*g;break;case"ZXY":this._x=h*f*u-c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u-h*d*g;break;case"ZYX":this._x=h*f*u-c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u+h*d*g;break;case"YZX":this._x=h*f*u+c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u-h*d*g;break;case"XZY":this._x=h*f*u-c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],a=e[1],r=e[5],l=e[9],c=e[2],f=e[6],u=e[10],h=i+r+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(o-c)*d,this._z=(a-s)*d}else if(i>r&&i>u){const d=2*Math.sqrt(1+i-r-u);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(o+c)/d}else if(r>u){const d=2*Math.sqrt(1+r-i-u);this._w=(o-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+u-i-r);this._w=(a-s)/d,this._x=(o+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(sn(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,a=t._w,r=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+a*r+s*c-o*l,this._y=s*f+a*l+o*r-i*c,this._z=o*f+a*c+i*l-s*r,this._w=a*f-i*r-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,a=this._w;let r=a*t._w+i*t._x+s*t._y+o*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=i,this._y=s,this._z=o,this;const l=1-r*r;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,r),u=Math.sin((1-e)*f)/c,h=Math.sin(e*f)/c;return this._w=a*u+this._w*h,this._x=i*u+this._x*h,this._y=s*u+this._y*h,this._z=o*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,a=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*a,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*a,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,a=t.y,r=t.z,l=t.w,c=2*(a*s-r*i),f=2*(r*e-o*s),u=2*(o*i-a*e);return this.x=e+l*c+a*u-r*f,this.y=i+l*f+r*c-o*u,this.z=s+l*u+o*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,a=e.x,r=e.y,l=e.z;return this.x=s*l-o*r,this.y=o*a-i*l,this.z=i*r-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Cc.copy(this).projectOnVector(t),this.sub(Cc)}reflect(t){return this.sub(Cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(sn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cc=new D,fd=new wi;class no{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,ni):ni.fromBufferAttribute(o,a),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tr.copy(i.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}const s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sa),Ar.subVectors(this.max,Sa),co.subVectors(t.a,Sa),fo.subVectors(t.b,Sa),uo.subVectors(t.c,Sa),Ji.subVectors(fo,co),Qi.subVectors(uo,fo),Ss.subVectors(co,uo);let e=[0,-Ji.z,Ji.y,0,-Qi.z,Qi.y,0,-Ss.z,Ss.y,Ji.z,0,-Ji.x,Qi.z,0,-Qi.x,Ss.z,0,-Ss.x,-Ji.y,Ji.x,0,-Qi.y,Qi.x,0,-Ss.y,Ss.x,0];return!Rc(e,co,fo,uo,Ar)||(e=[1,0,0,0,1,0,0,0,1],!Rc(e,co,fo,uo,Ar))?!1:(Cr.crossVectors(Ji,Qi),e=[Cr.x,Cr.y,Cr.z],Rc(e,co,fo,uo,Ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ri=[new D,new D,new D,new D,new D,new D,new D,new D],ni=new D,Tr=new no,co=new D,fo=new D,uo=new D,Ji=new D,Qi=new D,Ss=new D,Sa=new D,Ar=new D,Cr=new D,ws=new D;function Rc(n,t,e,i,s){for(let o=0,a=n.length-3;o<=a;o+=3){ws.fromArray(n,o);const r=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=t.dot(ws),c=e.dot(ws),f=i.dot(ws);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>r)return!1}return!0}const lx=new no,wa=new D,Pc=new D;class io{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):lx.setFromPoints(t).getCenter(i);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wa.subVectors(t,this.center);const e=wa.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(wa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wa.copy(t.center).add(Pc)),this.expandByPoint(wa.copy(t.center).sub(Pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pi=new D,Lc=new D,Rr=new D,ts=new D,Dc=new D,Pr=new D,Ic=new D;class hr{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Lc.copy(t).add(e).multiplyScalar(.5),Rr.copy(e).sub(t).normalize(),ts.copy(this.origin).sub(Lc);const o=t.distanceTo(e)*.5,a=-this.direction.dot(Rr),r=ts.dot(this.direction),l=-ts.dot(Rr),c=ts.lengthSq(),f=Math.abs(1-a*a);let u,h,d,g;if(f>0)if(u=a*l-r,h=a*r-l,g=o*f,u>=0)if(h>=-g)if(h<=g){const v=1/f;u*=v,h*=v,d=u*(u+a*h+2*r)+h*(a*u+h+2*l)+c}else h=o,u=Math.max(0,-(a*h+r)),d=-u*u+h*(h+2*l)+c;else h=-o,u=Math.max(0,-(a*h+r)),d=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-a*o+r)),h=u>0?-o:Math.min(Math.max(-o,-l),o),d=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-o,-l),o),d=h*(h+2*l)+c):(u=Math.max(0,-(a*o+r)),h=u>0?o:Math.min(Math.max(-o,-l),o),d=-u*u+h*(h+2*l)+c);else h=a>0?-o:o,u=Math.max(0,-(a*h+r)),d=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Lc).addScaledVector(Rr,h),d}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);const i=Pi.dot(this.direction),s=Pi.dot(Pi)-i*i,o=t.radius*t.radius;if(s>o)return null;const a=Math.sqrt(o-s),r=i-a,l=i+a;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,a,r,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(o=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(o=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),i>a||o>s||((o>i||isNaN(i))&&(i=o),(a<s||isNaN(s))&&(s=a),u>=0?(r=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(r=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),i>l||r>s)||((r>i||i!==i)&&(i=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,i,s,o){Dc.subVectors(e,t),Pr.subVectors(i,t),Ic.crossVectors(Dc,Pr);let a=this.direction.dot(Ic),r;if(a>0){if(s)return null;r=1}else if(a<0)r=-1,a=-a;else return null;ts.subVectors(this.origin,t);const l=r*this.direction.dot(Pr.crossVectors(ts,Pr));if(l<0)return null;const c=r*this.direction.dot(Dc.cross(ts));if(c<0||l+c>a)return null;const f=-r*ts.dot(Ic);return f<0?null:this.at(f/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qt{constructor(t,e,i,s,o,a,r,l,c,f,u,h,d,g,v,m){Qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,a,r,l,c,f,u,h,d,g,v,m)}set(t,e,i,s,o,a,r,l,c,f,u,h,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=o,p[5]=a,p[9]=r,p[13]=l,p[2]=c,p[6]=f,p[10]=u,p[14]=h,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/ho.setFromMatrixColumn(t,0).length(),o=1/ho.setFromMatrixColumn(t,1).length(),a=1/ho.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,a=Math.cos(i),r=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const h=a*f,d=a*u,g=r*f,v=r*u;e[0]=l*f,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=h-v*c,e[9]=-r*l,e[2]=v-h*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const h=l*f,d=l*u,g=c*f,v=c*u;e[0]=h+v*r,e[4]=g*r-d,e[8]=a*c,e[1]=a*u,e[5]=a*f,e[9]=-r,e[2]=d*r-g,e[6]=v+h*r,e[10]=a*l}else if(t.order==="ZXY"){const h=l*f,d=l*u,g=c*f,v=c*u;e[0]=h-v*r,e[4]=-a*u,e[8]=g+d*r,e[1]=d+g*r,e[5]=a*f,e[9]=v-h*r,e[2]=-a*c,e[6]=r,e[10]=a*l}else if(t.order==="ZYX"){const h=a*f,d=a*u,g=r*f,v=r*u;e[0]=l*f,e[4]=g*c-d,e[8]=h*c+v,e[1]=l*u,e[5]=v*c+h,e[9]=d*c-g,e[2]=-c,e[6]=r*l,e[10]=a*l}else if(t.order==="YZX"){const h=a*l,d=a*c,g=r*l,v=r*c;e[0]=l*f,e[4]=v-h*u,e[8]=g*u+d,e[1]=u,e[5]=a*f,e[9]=-r*f,e[2]=-c*f,e[6]=d*u+g,e[10]=h-v*u}else if(t.order==="XZY"){const h=a*l,d=a*c,g=r*l,v=r*c;e[0]=l*f,e[4]=-u,e[8]=c*f,e[1]=h*u+v,e[5]=a*f,e[9]=d*u-g,e[2]=g*u-d,e[6]=r*f,e[10]=v*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cx,t,fx)}lookAt(t,e,i){const s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),es.crossVectors(i,Cn),es.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),es.crossVectors(i,Cn)),es.normalize(),Lr.crossVectors(Cn,es),s[0]=es.x,s[4]=Lr.x,s[8]=Cn.x,s[1]=es.y,s[5]=Lr.y,s[9]=Cn.y,s[2]=es.z,s[6]=Lr.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,a=i[0],r=i[4],l=i[8],c=i[12],f=i[1],u=i[5],h=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],_=i[3],b=i[7],y=i[11],P=i[15],T=s[0],C=s[4],A=s[8],E=s[12],w=s[1],U=s[5],X=s[9],V=s[13],H=s[2],q=s[6],Y=s[10],O=s[14],F=s[3],ct=s[7],K=s[11],j=s[15];return o[0]=a*T+r*w+l*H+c*F,o[4]=a*C+r*U+l*q+c*ct,o[8]=a*A+r*X+l*Y+c*K,o[12]=a*E+r*V+l*O+c*j,o[1]=f*T+u*w+h*H+d*F,o[5]=f*C+u*U+h*q+d*ct,o[9]=f*A+u*X+h*Y+d*K,o[13]=f*E+u*V+h*O+d*j,o[2]=g*T+v*w+m*H+p*F,o[6]=g*C+v*U+m*q+p*ct,o[10]=g*A+v*X+m*Y+p*K,o[14]=g*E+v*V+m*O+p*j,o[3]=_*T+b*w+y*H+P*F,o[7]=_*C+b*U+y*q+P*ct,o[11]=_*A+b*X+y*Y+P*K,o[15]=_*E+b*V+y*O+P*j,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],a=t[1],r=t[5],l=t[9],c=t[13],f=t[2],u=t[6],h=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+o*l*u-s*c*u-o*r*h+i*c*h+s*r*d-i*l*d)+v*(+e*l*d-e*c*h+o*a*h-s*a*d+s*c*f-o*l*f)+m*(+e*c*u-e*r*d-o*a*u+i*a*d+o*r*f-i*c*f)+p*(-s*r*f-e*l*u+e*r*h+s*a*u-i*a*h+i*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],f=t[8],u=t[9],h=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=u*m*c-v*h*c+v*l*d-r*m*d-u*l*p+r*h*p,b=g*h*c-f*m*c-g*l*d+a*m*d+f*l*p-a*h*p,y=f*v*c-g*u*c+g*r*d-a*v*d-f*r*p+a*u*p,P=g*u*l-f*v*l-g*r*h+a*v*h+f*r*m-a*u*m,T=e*_+i*b+s*y+o*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=_*C,t[1]=(v*h*o-u*m*o-v*s*d+i*m*d+u*s*p-i*h*p)*C,t[2]=(r*m*o-v*l*o+v*s*c-i*m*c-r*s*p+i*l*p)*C,t[3]=(u*l*o-r*h*o-u*s*c+i*h*c+r*s*d-i*l*d)*C,t[4]=b*C,t[5]=(f*m*o-g*h*o+g*s*d-e*m*d-f*s*p+e*h*p)*C,t[6]=(g*l*o-a*m*o-g*s*c+e*m*c+a*s*p-e*l*p)*C,t[7]=(a*h*o-f*l*o+f*s*c-e*h*c-a*s*d+e*l*d)*C,t[8]=y*C,t[9]=(g*u*o-f*v*o-g*i*d+e*v*d+f*i*p-e*u*p)*C,t[10]=(a*v*o-g*r*o+g*i*c-e*v*c-a*i*p+e*r*p)*C,t[11]=(f*r*o-a*u*o-f*i*c+e*u*c+a*i*d-e*r*d)*C,t[12]=P*C,t[13]=(f*v*s-g*u*s+g*i*h-e*v*h-f*i*m+e*u*m)*C,t[14]=(g*r*s-a*v*s-g*i*l+e*v*l+a*i*m-e*r*m)*C,t[15]=(a*u*s-f*r*s+f*i*l-e*u*l-a*i*h+e*r*h)*C,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,a=t.x,r=t.y,l=t.z,c=o*a,f=o*r;return this.set(c*a+i,c*r-s*l,c*l+s*r,0,c*r+s*l,f*r+i,f*l-s*a,0,c*l-s*r,f*l+s*a,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,a){return this.set(1,i,o,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,a=e._y,r=e._z,l=e._w,c=o+o,f=a+a,u=r+r,h=o*c,d=o*f,g=o*u,v=a*f,m=a*u,p=r*u,_=l*c,b=l*f,y=l*u,P=i.x,T=i.y,C=i.z;return s[0]=(1-(v+p))*P,s[1]=(d+y)*P,s[2]=(g-b)*P,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(h+p))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+b)*C,s[9]=(m-_)*C,s[10]=(1-(h+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=ho.set(s[0],s[1],s[2]).length();const a=ho.set(s[4],s[5],s[6]).length(),r=ho.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],ii.copy(this);const c=1/o,f=1/a,u=1/r;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=f,ii.elements[5]*=f,ii.elements[6]*=f,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,e.setFromRotationMatrix(ii),i.x=o,i.y=a,i.z=r,this}makePerspective(t,e,i,s,o,a,r=Oi){const l=this.elements,c=2*o/(e-t),f=2*o/(i-s),u=(e+t)/(e-t),h=(i+s)/(i-s);let d,g;if(r===Oi)d=-(a+o)/(a-o),g=-2*a*o/(a-o);else if(r===Ll)d=-a/(a-o),g=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,o,a,r=Oi){const l=this.elements,c=1/(e-t),f=1/(i-s),u=1/(a-o),h=(e+t)*c,d=(i+s)*f;let g,v;if(r===Oi)g=(a+o)*u,v=-2*u;else if(r===Ll)g=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ho=new D,ii=new Qt,cx=new D(0,0,0),fx=new D(1,1,1),es=new D,Lr=new D,Cn=new D,ud=new Qt,hd=new wi;class kn{constructor(t=0,e=0,i=0,s=kn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],a=s[4],r=s[8],l=s[1],c=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(sn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(r,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(r,d));break;case"XZY":this._z=Math.asin(-sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ud.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ud,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hd.setFromEuler(this),this.setFromQuaternion(hd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kn.DEFAULT_ORDER="XYZ";class Qu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ux=0;const dd=new D,po=new wi,Li=new Qt,Dr=new D,Ea=new D,hx=new D,dx=new wi,pd=new D(1,0,0),md=new D(0,1,0),gd=new D(0,0,1),vd={type:"added"},px={type:"removed"},mo={type:"childadded",child:null},Uc={type:"childremoved",child:null};class Be extends eo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Be.DEFAULT_UP.clone();const t=new D,e=new kn,i=new wi,s=new D(1,1,1);function o(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new ee}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=Be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return po.setFromAxisAngle(t,e),this.quaternion.multiply(po),this}rotateOnWorldAxis(t,e){return po.setFromAxisAngle(t,e),this.quaternion.premultiply(po),this}rotateX(t){return this.rotateOnAxis(pd,t)}rotateY(t){return this.rotateOnAxis(md,t)}rotateZ(t){return this.rotateOnAxis(gd,t)}translateOnAxis(t,e){return dd.copy(t).applyQuaternion(this.quaternion),this.position.add(dd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pd,t)}translateY(t){return this.translateOnAxis(md,t)}translateZ(t){return this.translateOnAxis(gd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Dr.copy(t):Dr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Ea,Dr,this.up):Li.lookAt(Dr,Ea,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),po.setFromRotationMatrix(Li),this.quaternion.premultiply(po.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vd),mo.child=t,this.dispatchEvent(mo),mo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(px),Uc.child=t,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vd),mo.child=t,this.dispatchEvent(mo),mo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,t,hx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,dx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(o(t.materials,this.material[l]));s.material=r}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(o(t.animations,l))}}if(e){const r=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),u=a(t.shapes),h=a(t.skeletons),d=a(t.animations),g=a(t.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(r){const l=[];for(const c in r){const f=r[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Be.DEFAULT_UP=new D(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const si=new D,Di=new D,kc=new D,Ii=new D,go=new D,vo=new D,xd=new D,Nc=new D,zc=new D,Oc=new D,Fc=new ze,$c=new ze,Bc=new ze;class Hn{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),si.subVectors(t,e),s.cross(si);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){si.subVectors(s,e),Di.subVectors(i,e),kc.subVectors(t,e);const a=si.dot(si),r=si.dot(Di),l=si.dot(kc),c=Di.dot(Di),f=Di.dot(kc),u=a*c-r*r;if(u===0)return o.set(0,0,0),null;const h=1/u,d=(c*l-r*f)*h,g=(a*f-r*l)*h;return o.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,i,s,o,a,r,l){return this.getBarycoord(t,e,i,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(r,Ii.z),l)}static getInterpolatedAttribute(t,e,i,s,o,a){return Fc.setScalar(0),$c.setScalar(0),Bc.setScalar(0),Fc.fromBufferAttribute(t,e),$c.fromBufferAttribute(t,i),Bc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Fc,o.x),a.addScaledVector($c,o.y),a.addScaledVector(Bc,o.z),a}static isFrontFacing(t,e,i,s){return si.subVectors(i,e),Di.subVectors(t,e),si.cross(Di).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),si.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return Hn.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return Hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let a,r;go.subVectors(s,i),vo.subVectors(o,i),Nc.subVectors(t,i);const l=go.dot(Nc),c=vo.dot(Nc);if(l<=0&&c<=0)return e.copy(i);zc.subVectors(t,s);const f=go.dot(zc),u=vo.dot(zc);if(f>=0&&u<=f)return e.copy(s);const h=l*u-f*c;if(h<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(i).addScaledVector(go,a);Oc.subVectors(t,o);const d=go.dot(Oc),g=vo.dot(Oc);if(g>=0&&d<=g)return e.copy(o);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return r=c/(c-g),e.copy(i).addScaledVector(vo,r);const m=f*g-d*u;if(m<=0&&u-f>=0&&d-g>=0)return xd.subVectors(o,s),r=(u-f)/(u-f+(d-g)),e.copy(s).addScaledVector(xd,r);const p=1/(m+v+h);return a=v*p,r=h*p,e.copy(i).addScaledVector(go,a).addScaledVector(vo,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const tm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function Hc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class zt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ue.workingColorSpace){if(t=Kv(t,1),e=sn(e,0,1),i=sn(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,a=2*i-o;this.r=Hc(a,o,t+1/3),this.g=Hc(a,o,t),this.b=Hc(a,o,t-1/3)}return ue.toWorkingColorSpace(this,s),this}setStyle(t,e=rn){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){const i=tm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=Ho(t.r),this.g=Ho(t.g),this.b=Ho(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return ue.fromWorkingColorSpace(an.copy(this),t),Math.round(sn(an.r*255,0,255))*65536+Math.round(sn(an.g*255,0,255))*256+Math.round(sn(an.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(an.copy(this),e);const i=an.r,s=an.g,o=an.b,a=Math.max(i,s,o),r=Math.min(i,s,o);let l,c;const f=(r+a)/2;if(r===a)l=0,c=0;else{const u=a-r;switch(c=f<=.5?u/(a+r):u/(2-a-r),a){case i:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-i)/u+2;break;case o:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=rn){ue.fromWorkingColorSpace(an.copy(this),t);const e=an.r,i=an.g,s=an.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(Ir);const i=Ec(ns.h,Ir.h,e),s=Ec(ns.s,Ir.s,e),o=Ec(ns.l,Ir.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new zt;zt.NAMES=tm;let mx=0;class qi extends eo{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=Bi(),this.name="",this.blending=$s,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=If,this.blendDst=Uf,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=qo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ro,this.stencilZFail=ro,this.stencilZPass=ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(i.blending=this.blending),this.side!==ps&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==If&&(i.blendSrc=this.blendSrc),this.blendDst!==Uf&&(i.blendDst=this.blendDst),this.blendEquation!==Ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ro&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ro&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ro&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const a=[];for(const r in o){const l=o[r];delete l.metadata,a.push(l)}return a}if(e){const o=s(t.textures),a=s(t.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Un extends qi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new D,Ur=new Mt;class ne{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vu,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ur.fromBufferAttribute(this,e),Ur.applyMatrix3(t),this.setXY(e,Ur.x,Ur.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=_i(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=be(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_i(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_i(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_i(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array),o=be(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vu&&(t.usage=this.usage),t}}class em extends ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class nm extends ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class te extends ne{constructor(t,e,i){super(new Float32Array(t),e,i)}}let gx=0;const On=new Qt,Vc=new Be,xo=new D,Rn=new no,Ta=new no,tn=new D;class fe extends eo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(K0(t)?nm:em)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new ee().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,i){return On.makeTranslation(t,e,i),this.applyMatrix4(On),this}scale(t,e,i){return On.makeScale(t,e,i),this.applyMatrix4(On),this}lookAt(t){return Vc.lookAt(t),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xo).negate(),this.translate(xo.x,xo.y,xo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(i,3))}else{for(let i=0,s=e.count;i<s;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new no);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];Rn.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new io);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){const r=e[o];Ta.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(Rn.min,Ta.min),Rn.expandByPoint(tn),tn.addVectors(Rn.max,Ta.max),Rn.expandByPoint(tn)):(Rn.expandByPoint(Ta.min),Rn.expandByPoint(Ta.max))}Rn.getCenter(i);let s=0;for(let o=0,a=t.count;o<a;o++)tn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(tn));if(e)for(let o=0,a=e.length;o<a;o++){const r=e[o],l=this.morphTargetsRelative;for(let c=0,f=r.count;c<f;c++)tn.fromBufferAttribute(r,c),l&&(xo.fromBufferAttribute(t,c),tn.add(xo)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ne(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let A=0;A<i.count;A++)r[A]=new D,l[A]=new D;const c=new D,f=new D,u=new D,h=new Mt,d=new Mt,g=new Mt,v=new D,m=new D;function p(A,E,w){c.fromBufferAttribute(i,A),f.fromBufferAttribute(i,E),u.fromBufferAttribute(i,w),h.fromBufferAttribute(o,A),d.fromBufferAttribute(o,E),g.fromBufferAttribute(o,w),f.sub(c),u.sub(c),d.sub(h),g.sub(h);const U=1/(d.x*g.y-g.x*d.y);isFinite(U)&&(v.copy(f).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(U),m.copy(u).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(U),r[A].add(v),r[E].add(v),r[w].add(v),l[A].add(m),l[E].add(m),l[w].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,E=_.length;A<E;++A){const w=_[A],U=w.start,X=w.count;for(let V=U,H=U+X;V<H;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const b=new D,y=new D,P=new D,T=new D;function C(A){P.fromBufferAttribute(s,A),T.copy(P);const E=r[A];b.copy(E),b.sub(P.multiplyScalar(P.dot(E))).normalize(),y.crossVectors(T,E);const U=y.dot(l[A])<0?-1:1;a.setXYZW(A,b.x,b.y,b.z,U)}for(let A=0,E=_.length;A<E;++A){const w=_[A],U=w.start,X=w.count;for(let V=U,H=U+X;V<H;V+=3)C(t.getX(V+0)),C(t.getX(V+1)),C(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const s=new D,o=new D,a=new D,r=new D,l=new D,c=new D,f=new D,u=new D;if(t)for(let h=0,d=t.count;h<d;h+=3){const g=t.getX(h+0),v=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),f.subVectors(a,o),u.subVectors(s,o),f.cross(u),r.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),r.add(f),l.add(f),c.add(f),i.setXYZ(g,r.x,r.y,r.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),o.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,o),u.subVectors(s,o),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(r,l){const c=r.array,f=r.itemSize,u=r.normalized,h=new c.constructor(l.length*f);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){r.isInterleavedBufferAttribute?d=l[v]*r.data.stride+r.offset:d=l[v]*f;for(let p=0;p<f;p++)h[g++]=c[d++]}return new ne(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new fe,i=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=t(l,i);e.setAttribute(r,c)}const o=this.morphAttributes;for(const r in o){const l=[],c=o[r];for(let f=0,u=c.length;f<u;f++){const h=c[f],d=t(h,i);l.push(d)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){const d=c[u];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(e))}const o=t.morphAttributes;for(const c in o){const f=[],u=o[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,f=a.length;c<f;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _d=new Qt,Es=new hr,kr=new io,yd=new D,Nr=new D,zr=new D,Or=new D,Gc=new D,Fr=new D,bd=new D,$r=new D;class le extends Be{constructor(t=new fe,e=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(o&&r){Fr.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const f=r[l],u=o[l];f!==0&&(Gc.fromBufferAttribute(u,t),a?Fr.addScaledVector(Gc,f):Fr.addScaledVector(Gc.sub(e),f))}e.add(Fr)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kr.copy(i.boundingSphere),kr.applyMatrix4(o),Es.copy(t.ray).recast(t.near),!(kr.containsPoint(Es.origin)===!1&&(Es.intersectSphere(kr,yd)===null||Es.origin.distanceToSquared(yd)>(t.far-t.near)**2))&&(_d.copy(o).invert(),Es.copy(t.ray).applyMatrix4(_d),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,i){let s;const o=this.geometry,a=this.material,r=o.index,l=o.attributes.position,c=o.attributes.uv,f=o.attributes.uv1,u=o.attributes.normal,h=o.groups,d=o.drawRange;if(r!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),b=Math.min(r.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,P=b;y<P;y+=3){const T=r.getX(y),C=r.getX(y+1),A=r.getX(y+2);s=Br(this,p,t,i,c,f,u,T,C,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(r.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const _=r.getX(m),b=r.getX(m+1),y=r.getX(m+2);s=Br(this,a,t,i,c,f,u,_,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,P=b;y<P;y+=3){const T=y,C=y+1,A=y+2;s=Br(this,p,t,i,c,f,u,T,C,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const _=m,b=m+1,y=m+2;s=Br(this,a,t,i,c,f,u,_,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function vx(n,t,e,i,s,o,a,r){let l;if(t.side===vn?l=i.intersectTriangle(a,o,s,!0,r):l=i.intersectTriangle(s,o,a,t.side===ps,r),l===null)return null;$r.copy(r),$r.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo($r);return c<e.near||c>e.far?null:{distance:c,point:$r.clone(),object:n}}function Br(n,t,e,i,s,o,a,r,l,c){n.getVertexPosition(r,Nr),n.getVertexPosition(l,zr),n.getVertexPosition(c,Or);const f=vx(n,t,e,i,Nr,zr,Or,bd);if(f){const u=new D;Hn.getBarycoord(bd,Nr,zr,Or,u),s&&(f.uv=Hn.getInterpolatedAttribute(s,r,l,c,u,new Mt)),o&&(f.uv1=Hn.getInterpolatedAttribute(o,r,l,c,u,new Mt)),a&&(f.normal=Hn.getInterpolatedAttribute(a,r,l,c,u,new D),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a:r,b:l,c,normal:new D,materialIndex:0};Hn.getNormal(Nr,zr,Or,h.normal),f.face=h,f.barycoord=u}return f}class _s extends fe{constructor(t=1,e=1,i=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:a};const r=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);const l=[],c=[],f=[],u=[];let h=0,d=0;g("z","y","x",-1,-1,i,e,t,a,o,0),g("z","y","x",1,-1,i,e,-t,a,o,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,o,4),g("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(u,2));function g(v,m,p,_,b,y,P,T,C,A,E){const w=y/C,U=P/A,X=y/2,V=P/2,H=T/2,q=C+1,Y=A+1;let O=0,F=0;const ct=new D;for(let K=0;K<Y;K++){const j=K*U-V;for(let kt=0;kt<q;kt++){const Nt=kt*w-X;ct[v]=Nt*_,ct[m]=j*b,ct[p]=H,c.push(ct.x,ct.y,ct.z),ct[v]=0,ct[m]=0,ct[p]=T>0?1:-1,f.push(ct.x,ct.y,ct.z),u.push(kt/C),u.push(1-K/A),O+=1}}for(let K=0;K<A;K++)for(let j=0;j<C;j++){const kt=h+j+q*K,Nt=h+j+q*(K+1),et=h+(j+1)+q*(K+1),st=h+(j+1)+q*K;l.push(kt,Nt,st),l.push(Nt,et,st),F+=6}r.addGroup(d,F,E),d+=F,h+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Qo(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function dn(n){const t={};for(let e=0;e<n.length;e++){const i=Qo(n[e]);for(const s in i)t[s]=i[s]}return t}function xx(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function im(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const th={clone:Qo,merge:dn};var _x=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xe extends qi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_x,this.fragmentShader=yx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qo(t.uniforms),this.uniformsGroups=xx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class sm extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Oi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const is=new D,Md=new Mt,Sd=new Mt;class Pn extends sm{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=xu*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xu*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,Md,Sd),e.subVectors(Sd,Md)}setViewOffset(t,e,i,s,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(bl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;o+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const r=this.filmOffset;r!==0&&(o+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _o=-90,yo=1;class bx extends Be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Pn(_o,yo,t,e);s.layers=this.layers,this.add(s);const o=new Pn(_o,yo,t,e);o.layers=this.layers,this.add(o);const a=new Pn(_o,yo,t,e);a.layers=this.layers,this.add(a);const r=new Pn(_o,yo,t,e);r.layers=this.layers,this.add(r);const l=new Pn(_o,yo,t,e);l.layers=this.layers,this.add(l);const c=new Pn(_o,yo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,a,r,l]=e;for(const c of e)this.remove(c);if(t===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ll)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,l,c,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,r),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class om extends un{constructor(t,e,i,s,o,a,r,l,c,f){t=t!==void 0?t:[],e=e!==void 0?e:Yo,super(t,e,i,s,o,a,r,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Mx extends Ws{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new om(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _s(5,5,5),o=new Xe({name:"CubemapFromEquirect",uniforms:Qo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:cs});o.uniforms.tEquirect.value=e;const a=new le(s,o),r=e.minFilter;return e.minFilter===Us&&(e.minFilter=yi),new bx(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(o)}}const Wc=new D,Sx=new D,wx=new ee;class ss{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Wc.subVectors(i,e).cross(Sx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Wc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||wx.getNormalMatrix(t),s=this.coplanarPoint(Wc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ts=new io,Hr=new D;class eh{constructor(t=new ss,e=new ss,i=new ss,s=new ss,o=new ss,a=new ss){this.planes=[t,e,i,s,o,a]}set(t,e,i,s,o,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(s),r[4].copy(o),r[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Oi){const i=this.planes,s=t.elements,o=s[0],a=s[1],r=s[2],l=s[3],c=s[4],f=s[5],u=s[6],h=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],_=s[13],b=s[14],y=s[15];if(i[0].setComponents(l-o,h-c,m-d,y-p).normalize(),i[1].setComponents(l+o,h+c,m+d,y+p).normalize(),i[2].setComponents(l+a,h+f,m+g,y+_).normalize(),i[3].setComponents(l-a,h-f,m-g,y-_).normalize(),i[4].setComponents(l-r,h-u,m-v,y-b).normalize(),e===Oi)i[5].setComponents(l+r,h+u,m+v,y+b).normalize();else if(e===Ll)i[5].setComponents(r,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){return Ts.center.set(0,0,0),Ts.radius=.7071067811865476,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Hr.x=s.normal.x>0?t.max.x:t.min.x,Hr.y=s.normal.y>0?t.max.y:t.min.y,Hr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function am(){let n=null,t=!1,e=null,i=null;function s(o,a){e(o,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Ex(n){const t=new WeakMap;function e(r,l){const c=r.array,f=r.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,f),r.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:u}}function i(r,l,c){const f=l.array,u=l.updateRanges;if(n.bindBuffer(c,r),u.length===0)n.bufferSubData(c,0,f);else{u.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<u.length;d++){const g=u[h],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,u[h]=v)}u.length=h+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];n.bufferSubData(c,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(n.deleteBuffer(l.buffer),t.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const f=t.get(r);(!f||f.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:s,remove:o,update:a}}class so extends fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,a=e/2,r=Math.floor(i),l=Math.floor(s),c=r+1,f=l+1,u=t/r,h=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<f;p++){const _=p*h-a;for(let b=0;b<c;b++){const y=b*u-o;g.push(y,-_,0),v.push(0,0,1),m.push(b/r),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<r;_++){const b=_+c*p,y=_+c*(p+1),P=_+1+c*(p+1),T=_+1+c*p;d.push(b,y,T),d.push(y,P,T)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new so(t.width,t.height,t.widthSegments,t.heightSegments)}}var Tx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ax=`#ifdef USE_ALPHAHASH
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
#endif`,Cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dx=`#ifdef USE_AOMAP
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
#endif`,Ix=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ux=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,kx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ox=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fx=`#ifdef USE_IRIDESCENCE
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
#endif`,$x=`#ifdef USE_BUMPMAP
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
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Yx=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Zx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Kx=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Jx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n1="gl_FragColor = linearToOutputTexel( gl_FragColor );",i1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,o1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,a1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,c1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d1=`#ifdef USE_GRADIENTMAP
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
}`,p1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v1=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,x1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,_1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,w1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,E1=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,T1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,A1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k1=`#if defined( USE_POINTS_UV )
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
#endif`,N1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B1=`#ifdef USE_MORPHTARGETS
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
#endif`,H1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,G1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,W1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q1=`#ifdef USE_NORMALMAP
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
#endif`,Y1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,e_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,l_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,c_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,f_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,u_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h_=`#ifdef USE_SKINNING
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
#endif`,d_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p_=`#ifdef USE_SKINNING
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
#endif`,m_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,__=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,y_=`#ifdef USE_TRANSMISSION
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const E_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T_=`uniform sampler2D t2D;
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`#include <common>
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
}`,D_=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,I_=`#define DISTANCE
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
}`,U_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`uniform float scale;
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
}`,O_=`uniform vec3 diffuse;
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
}`,F_=`#include <common>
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
}`,$_=`uniform vec3 diffuse;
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
}`,B_=`#define LAMBERT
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
}`,H_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,V_=`#define MATCAP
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
}`,G_=`#define MATCAP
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
}`,W_=`#define NORMAL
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
}`,X_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,j_=`#define PHONG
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
}`,q_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Y_=`#define STANDARD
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
}`,Z_=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,K_=`#define TOON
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
}`,J_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Q_=`uniform float size;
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
}`,ty=`uniform vec3 diffuse;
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
}`,ey=`#include <common>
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
}`,ny=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,iy=`uniform float rotation;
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
}`,sy=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Tx,alphahash_pars_fragment:Ax,alphamap_fragment:Cx,alphamap_pars_fragment:Rx,alphatest_fragment:Px,alphatest_pars_fragment:Lx,aomap_fragment:Dx,aomap_pars_fragment:Ix,batching_pars_vertex:Ux,batching_vertex:kx,begin_vertex:Nx,beginnormal_vertex:zx,bsdfs:Ox,iridescence_fragment:Fx,bumpmap_pars_fragment:$x,clipping_planes_fragment:Bx,clipping_planes_pars_fragment:Hx,clipping_planes_pars_vertex:Vx,clipping_planes_vertex:Gx,color_fragment:Wx,color_pars_fragment:Xx,color_pars_vertex:jx,color_vertex:qx,common:Yx,cube_uv_reflection_fragment:Zx,defaultnormal_vertex:Kx,displacementmap_pars_vertex:Jx,displacementmap_vertex:Qx,emissivemap_fragment:t1,emissivemap_pars_fragment:e1,colorspace_fragment:n1,colorspace_pars_fragment:i1,envmap_fragment:s1,envmap_common_pars_fragment:o1,envmap_pars_fragment:a1,envmap_pars_vertex:r1,envmap_physical_pars_fragment:x1,envmap_vertex:l1,fog_vertex:c1,fog_pars_vertex:f1,fog_fragment:u1,fog_pars_fragment:h1,gradientmap_pars_fragment:d1,lightmap_pars_fragment:p1,lights_lambert_fragment:m1,lights_lambert_pars_fragment:g1,lights_pars_begin:v1,lights_toon_fragment:_1,lights_toon_pars_fragment:y1,lights_phong_fragment:b1,lights_phong_pars_fragment:M1,lights_physical_fragment:S1,lights_physical_pars_fragment:w1,lights_fragment_begin:E1,lights_fragment_maps:T1,lights_fragment_end:A1,logdepthbuf_fragment:C1,logdepthbuf_pars_fragment:R1,logdepthbuf_pars_vertex:P1,logdepthbuf_vertex:L1,map_fragment:D1,map_pars_fragment:I1,map_particle_fragment:U1,map_particle_pars_fragment:k1,metalnessmap_fragment:N1,metalnessmap_pars_fragment:z1,morphinstance_vertex:O1,morphcolor_vertex:F1,morphnormal_vertex:$1,morphtarget_pars_vertex:B1,morphtarget_vertex:H1,normal_fragment_begin:V1,normal_fragment_maps:G1,normal_pars_fragment:W1,normal_pars_vertex:X1,normal_vertex:j1,normalmap_pars_fragment:q1,clearcoat_normal_fragment_begin:Y1,clearcoat_normal_fragment_maps:Z1,clearcoat_pars_fragment:K1,iridescence_pars_fragment:J1,opaque_fragment:Q1,packing:t_,premultiplied_alpha_fragment:e_,project_vertex:n_,dithering_fragment:i_,dithering_pars_fragment:s_,roughnessmap_fragment:o_,roughnessmap_pars_fragment:a_,shadowmap_pars_fragment:r_,shadowmap_pars_vertex:l_,shadowmap_vertex:c_,shadowmask_pars_fragment:f_,skinbase_vertex:u_,skinning_pars_vertex:h_,skinning_vertex:d_,skinnormal_vertex:p_,specularmap_fragment:m_,specularmap_pars_fragment:g_,tonemapping_fragment:v_,tonemapping_pars_fragment:x_,transmission_fragment:__,transmission_pars_fragment:y_,uv_pars_fragment:b_,uv_pars_vertex:M_,uv_vertex:S_,worldpos_vertex:w_,background_vert:E_,background_frag:T_,backgroundCube_vert:A_,backgroundCube_frag:C_,cube_vert:R_,cube_frag:P_,depth_vert:L_,depth_frag:D_,distanceRGBA_vert:I_,distanceRGBA_frag:U_,equirect_vert:k_,equirect_frag:N_,linedashed_vert:z_,linedashed_frag:O_,meshbasic_vert:F_,meshbasic_frag:$_,meshlambert_vert:B_,meshlambert_frag:H_,meshmatcap_vert:V_,meshmatcap_frag:G_,meshnormal_vert:W_,meshnormal_frag:X_,meshphong_vert:j_,meshphong_frag:q_,meshphysical_vert:Y_,meshphysical_frag:Z_,meshtoon_vert:K_,meshtoon_frag:J_,points_vert:Q_,points_frag:ty,shadow_vert:ey,shadow_frag:ny,sprite_vert:iy,sprite_frag:sy},Ct={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},vi={basic:{uniforms:dn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:dn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new zt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:dn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:dn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:dn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new zt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:dn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:dn([Ct.points,Ct.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:dn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:dn([Ct.common,Ct.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:dn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:dn([Ct.sprite,Ct.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:dn([Ct.common,Ct.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:dn([Ct.lights,Ct.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};vi.physical={uniforms:dn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Vr={r:0,b:0,g:0},As=new kn,oy=new Qt;function ay(n,t,e,i,s,o,a){const r=new zt(0);let l=o===!0?0:1,c,f,u=null,h=0,d=null;function g(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?e:t).get(b)),b}function v(_){let b=!1;const y=g(_);y===null?p(r,l):y&&y.isColor&&(p(y,1),b=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,b){const y=g(b);y&&(y.isCubeTexture||y.mapping===Ql)?(f===void 0&&(f=new le(new _s(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:Qo(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(P,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),As.copy(b.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(oy.makeRotationFromEuler(As)),f.material.toneMapped=ue.getTransfer(y.colorSpace)!==ye,(u!==y||h!==y.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,u=y,h=y.version,d=n.toneMapping),f.layers.enableAll(),_.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new le(new so(2,2),new Xe({name:"BackgroundMaterial",uniforms:Qo(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ue.getTransfer(y.colorSpace)!==ye,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,b){_.getRGB(Vr,im(n)),i.buffers.color.setClear(Vr.r,Vr.g,Vr.b,b,a)}return{getClearColor:function(){return r},setClearColor:function(_,b=1){r.set(_),l=b,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(r,l)},render:v,addToRenderList:m}}function ry(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let o=s,a=!1;function r(w,U,X,V,H){let q=!1;const Y=u(V,X,U);o!==Y&&(o=Y,c(o.object)),q=d(w,V,X,H),q&&g(w,V,X,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(w,U,X,V),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function f(w){return n.deleteVertexArray(w)}function u(w,U,X){const V=X.wireframe===!0;let H=i[w.id];H===void 0&&(H={},i[w.id]=H);let q=H[U.id];q===void 0&&(q={},H[U.id]=q);let Y=q[V];return Y===void 0&&(Y=h(l()),q[V]=Y),Y}function h(w){const U=[],X=[],V=[];for(let H=0;H<e;H++)U[H]=0,X[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:X,attributeDivisors:V,object:w,attributes:{},index:null}}function d(w,U,X,V){const H=o.attributes,q=U.attributes;let Y=0;const O=X.getAttributes();for(const F in O)if(O[F].location>=0){const K=H[F];let j=q[F];if(j===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(j=w.instanceColor)),K===void 0||K.attribute!==j||j&&K.data!==j.data)return!0;Y++}return o.attributesNum!==Y||o.index!==V}function g(w,U,X,V){const H={},q=U.attributes;let Y=0;const O=X.getAttributes();for(const F in O)if(O[F].location>=0){let K=q[F];K===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(K=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(K=w.instanceColor));const j={};j.attribute=K,K&&K.data&&(j.data=K.data),H[F]=j,Y++}o.attributes=H,o.attributesNum=Y,o.index=V}function v(){const w=o.newAttributes;for(let U=0,X=w.length;U<X;U++)w[U]=0}function m(w){p(w,0)}function p(w,U){const X=o.newAttributes,V=o.enabledAttributes,H=o.attributeDivisors;X[w]=1,V[w]===0&&(n.enableVertexAttribArray(w),V[w]=1),H[w]!==U&&(n.vertexAttribDivisor(w,U),H[w]=U)}function _(){const w=o.newAttributes,U=o.enabledAttributes;for(let X=0,V=U.length;X<V;X++)U[X]!==w[X]&&(n.disableVertexAttribArray(X),U[X]=0)}function b(w,U,X,V,H,q,Y){Y===!0?n.vertexAttribIPointer(w,U,X,H,q):n.vertexAttribPointer(w,U,X,V,H,q)}function y(w,U,X,V){v();const H=V.attributes,q=X.getAttributes(),Y=U.defaultAttributeValues;for(const O in q){const F=q[O];if(F.location>=0){let ct=H[O];if(ct===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(ct=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(ct=w.instanceColor)),ct!==void 0){const K=ct.normalized,j=ct.itemSize,kt=t.get(ct);if(kt===void 0)continue;const Nt=kt.buffer,et=kt.type,st=kt.bytesPerElement,Et=et===n.INT||et===n.UNSIGNED_INT||ct.gpuType===Wu;if(ct.isInterleavedBufferAttribute){const mt=ct.data,It=mt.stride,$t=ct.offset;if(mt.isInstancedInterleavedBuffer){for(let Bt=0;Bt<F.locationSize;Bt++)p(F.location+Bt,mt.meshPerAttribute);w.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Bt=0;Bt<F.locationSize;Bt++)m(F.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,Nt);for(let Bt=0;Bt<F.locationSize;Bt++)b(F.location+Bt,j/F.locationSize,et,K,It*st,($t+j/F.locationSize*Bt)*st,Et)}else{if(ct.isInstancedBufferAttribute){for(let mt=0;mt<F.locationSize;mt++)p(F.location+mt,ct.meshPerAttribute);w.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let mt=0;mt<F.locationSize;mt++)m(F.location+mt);n.bindBuffer(n.ARRAY_BUFFER,Nt);for(let mt=0;mt<F.locationSize;mt++)b(F.location+mt,j/F.locationSize,et,K,j*st,j/F.locationSize*mt*st,Et)}}else if(Y!==void 0){const K=Y[O];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(F.location,K);break;case 3:n.vertexAttrib3fv(F.location,K);break;case 4:n.vertexAttrib4fv(F.location,K);break;default:n.vertexAttrib1fv(F.location,K)}}}}_()}function P(){A();for(const w in i){const U=i[w];for(const X in U){const V=U[X];for(const H in V)f(V[H].object),delete V[H];delete U[X]}delete i[w]}}function T(w){if(i[w.id]===void 0)return;const U=i[w.id];for(const X in U){const V=U[X];for(const H in V)f(V[H].object),delete V[H];delete U[X]}delete i[w.id]}function C(w){for(const U in i){const X=i[U];if(X[w.id]===void 0)continue;const V=X[w.id];for(const H in V)f(V[H].object),delete V[H];delete X[w.id]}}function A(){E(),a=!0,o!==s&&(o=s,c(o.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:A,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function ly(n,t,e){let i;function s(c){i=c}function o(c,f){n.drawArrays(i,c,f),e.update(f,i,1)}function a(c,f,u){u!==0&&(n.drawArraysInstanced(i,c,f,u),e.update(f,i,u))}function r(c,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,u);let d=0;for(let g=0;g<u;g++)d+=f[g];e.update(d,i,1)}function l(c,f,u,h){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],f[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,f,0,h,0,u);let g=0;for(let v=0;v<u;v++)g+=f[v]*h[v];e.update(g,i,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function cy(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==ci&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(C){const A=C===ur&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Wi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==bi&&!A)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:P,maxSamples:T}}function fy(n){const t=this;let e=null,i=0,s=!1,o=!1;const a=new ss,r=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const d=u.length!==0||h||i!==0||s;return s=h,i=u.length,d},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||o&&!m)o?f(null):c();else{const _=o?0:i,b=_*4;let y=p.clippingState||null;l.value=y,y=f(g,h,b,d);for(let P=0;P!==b;++P)y[P]=e[P];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,h,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,_=h.matrixWorldInverse;r.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=d;b!==v;++b,y+=4)a.copy(u[b]).applyMatrix4(_,r),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function uy(n){let t=new WeakMap;function e(a,r){return r===Hf?a.mapping=Yo:r===Vf&&(a.mapping=Zo),a}function i(a){if(a&&a.isTexture){const r=a.mapping;if(r===Hf||r===Vf)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Mx(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const r=a.target;r.removeEventListener("dispose",s);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}class rm extends sm{constructor(t=-1,e=1,i=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,a=i+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,r-=f*this.view.offsetY,l=r-f*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ko=4,wd=[.125,.215,.35,.446,.526,.582],Ds=20,Xc=new rm,Ed=new zt;let jc=null,qc=0,Yc=0,Zc=!1;const Ps=(1+Math.sqrt(5))/2,bo=1/Ps,Td=[new D(-Ps,bo,0),new D(Ps,bo,0),new D(-bo,0,Ps),new D(bo,0,Ps),new D(0,Ps,-bo),new D(0,Ps,bo),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Ad{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){jc=this._renderer.getRenderTarget(),qc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),Zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,i,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jc,qc,Yc),this._renderer.xr.enabled=Zc,t.scissorTest=!1,Gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yo||t.mapping===Zo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jc=this._renderer.getRenderTarget(),qc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),Zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:yi,minFilter:yi,generateMipmaps:!1,type:ur,format:ci,colorSpace:ca,depthBuffer:!1},s=Cd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cd(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hy(o)),this._blurMaterial=dy(o,t,e)}return s}_compileMaterial(t){const e=new le(this._lodPlanes[0],t);this._renderer.compile(e,Xc)}_sceneToCubeUV(t,e,i,s){const r=new Pn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,h=f.toneMapping;f.getClearColor(Ed),f.toneMapping=fs,f.autoClear=!1;const d=new Un({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),g=new le(new _s,d);let v=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(Ed),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(r.up.set(0,l[p],0),r.lookAt(c[p],0,0)):_===1?(r.up.set(0,0,l[p]),r.lookAt(0,c[p],0)):(r.up.set(0,l[p],0),r.lookAt(0,0,c[p]));const b=this._cubeSize;Gr(s,_*b,p>2?b:0,b,b),f.setRenderTarget(s),v&&f.render(g,r),f.render(t,r)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=h,f.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Yo||t.mapping===Zo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rd());const o=s?this._cubemapMaterial:this._equirectMaterial,a=new le(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=t;const l=this._cubeSize;Gr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Xc)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=Td[(s-o-1)%Td.length];this._blur(t,o-1,o,a,r)}e.autoClear=i}_blur(t,e,i,s,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",o),this._halfBlur(a,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new le(this._lodPlanes[s],c),h=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*Ds-1),v=o/g,m=isFinite(o)?1+Math.floor(f*v):Ds;m>Ds&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ds}`);const p=[];let _=0;for(let C=0;C<Ds;++C){const A=C/v,E=Math.exp(-A*A/2);p.push(E),C===0?_+=E:C<m&&(_+=2*E)}for(let C=0;C<p.length;C++)p[C]=p[C]/_;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",r&&(h.poleAxis.value=r);const{_lodMax:b}=this;h.dTheta.value=g,h.mipInt.value=b-i;const y=this._sizeLods[s],P=3*y*(s>b-ko?s-b+ko:0),T=4*(this._cubeSize-y);Gr(e,P,T,3*y,2*y),l.setRenderTarget(e),l.render(u,Xc)}}function hy(n){const t=[],e=[],i=[];let s=n;const o=n-ko+1+wd.length;for(let a=0;a<o;a++){const r=Math.pow(2,s);e.push(r);let l=1/r;a>n-ko?l=wd[a-n+ko-1]:a===0&&(l=0),i.push(l);const c=1/(r-2),f=-c,u=1+c,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*d),b=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let T=0;T<d;T++){const C=T%3*2/3-1,A=T>2?0:-1,E=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];_.set(E,v*g*T),b.set(h,m*g*T);const w=[T,T,T,T,T,T];y.set(w,p*g*T)}const P=new fe;P.setAttribute("position",new ne(_,v)),P.setAttribute("uv",new ne(b,m)),P.setAttribute("faceIndex",new ne(y,p)),t.push(P),s>ko&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Cd(n,t,e){const i=new Ws(n,t,e);return i.texture.mapping=Ql,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Gr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function dy(n,t,e){const i=new Float32Array(Ds),s=new D(0,1,0);return new Xe({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Rd(){return new Xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Pd(){return new Xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function nh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function py(n){let t=new WeakMap,e=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===Hf||l===Vf,f=l===Yo||l===Zo;if(c||f){let u=t.get(r);const h=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==h)return e===null&&(e=new Ad(n)),u=c?e.fromEquirectangular(r,u):e.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),u.texture;if(u!==void 0)return u.texture;{const d=r.image;return c&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new Ad(n)),u=c?e.fromEquirectangular(r):e.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),r.addEventListener("dispose",o),u.texture):null}}}return r}function s(r){let l=0;const c=6;for(let f=0;f<c;f++)r[f]!==void 0&&l++;return l===c}function o(r){const l=r.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function my(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Oa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function gy(n,t,e,i){const s={},o=new WeakMap;function a(u){const h=u.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);for(const g in h.morphAttributes){const v=h.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}h.removeEventListener("dispose",a),delete s[h.id];const d=o.get(h);d&&(t.remove(d),o.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function r(u,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function l(u){const h=u.attributes;for(const g in h)t.update(h[g],n.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const v=d[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],n.ARRAY_BUFFER)}}function c(u){const h=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let b=0,y=_.length;b<y;b+=3){const P=_[b+0],T=_[b+1],C=_[b+2];h.push(P,T,T,C,C,P)}}else if(g!==void 0){const _=g.array;v=g.version;for(let b=0,y=_.length/3-1;b<y;b+=3){const P=b+0,T=b+1,C=b+2;h.push(P,T,T,C,C,P)}}else return;const m=new(K0(h)?nm:em)(h,1);m.version=v;const p=o.get(u);p&&t.remove(p),o.set(u,m)}function f(u){const h=o.get(u);if(h){const d=u.index;d!==null&&h.version<d.version&&c(u)}else c(u);return o.get(u)}return{get:r,update:l,getWireframeAttribute:f}}function vy(n,t,e){let i;function s(h){i=h}let o,a;function r(h){o=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,o,h*a),e.update(d,i,1)}function c(h,d,g){g!==0&&(n.drawElementsInstanced(i,d,o,h*a,g),e.update(d,i,g))}function f(h,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(h,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,o,h,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*v[_];e.update(p,i,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function xy(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,r){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=r*(o/3);break;case n.LINES:e.lines+=r*(o/2);break;case n.LINE_STRIP:e.lines+=r*(o-1);break;case n.LINE_LOOP:e.lines+=r*o;break;case n.POINTS:e.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function _y(n,t,e){const i=new WeakMap,s=new ze;function o(a,r,l){const c=a.morphTargetInfluences,f=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=f!==void 0?f.length:0;let h=i.get(r);if(h===void 0||h.count!==u){let E=function(){C.dispose(),i.delete(r),r.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();const d=r.morphAttributes.position!==void 0,g=r.morphAttributes.normal!==void 0,v=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],p=r.morphAttributes.normal||[],_=r.morphAttributes.color||[];let b=0;d===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let y=r.attributes.position.count*b,P=1;y>t.maxTextureSize&&(P=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const T=new Float32Array(y*P*4*u),C=new Q0(T,y,P,u);C.type=bi,C.needsUpdate=!0;const A=b*4;for(let w=0;w<u;w++){const U=m[w],X=p[w],V=_[w],H=y*P*4*w;for(let q=0;q<U.count;q++){const Y=q*A;d===!0&&(s.fromBufferAttribute(U,q),T[H+Y+0]=s.x,T[H+Y+1]=s.y,T[H+Y+2]=s.z,T[H+Y+3]=0),g===!0&&(s.fromBufferAttribute(X,q),T[H+Y+4]=s.x,T[H+Y+5]=s.y,T[H+Y+6]=s.z,T[H+Y+7]=0),v===!0&&(s.fromBufferAttribute(V,q),T[H+Y+8]=s.x,T[H+Y+9]=s.y,T[H+Y+10]=s.z,T[H+Y+11]=V.itemSize===4?s.w:1)}}h={count:u,texture:C,size:new Mt(y,P)},i.set(r,h),r.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const g=r.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:o}}function yy(n,t,e,i){let s=new WeakMap;function o(l){const c=i.render.frame,f=l.geometry,u=t.get(l,f);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return u}function a(){s=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}class lm extends un{constructor(t,e,i,s,o,a,r,l,c,f=Bo){if(f!==Bo&&f!==Jo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Bo&&(i=Gs),i===void 0&&f===Jo&&(i=Ko),super(null,s,o,a,r,l,f,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:In,this.minFilter=l!==void 0?l:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const cm=new un,Ld=new lm(1,1),fm=new Q0,um=new rx,hm=new om,Dd=[],Id=[],Ud=new Float32Array(16),kd=new Float32Array(9),Nd=new Float32Array(4);function fa(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=Dd[s];if(o===void 0&&(o=new Float32Array(s),Dd[s]=o),t!==0){i.toArray(o,0);for(let a=1,r=0;a!==t;++a)r+=e,n[a].toArray(o,r)}return o}function Ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ec(n,t){let e=Id[t];e===void 0&&(e=new Int32Array(t),Id[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function by(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function My(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function Sy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function wy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function Ey(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,i))return;Nd.set(i),n.uniformMatrix2fv(this.addr,!1,Nd),Je(e,i)}}function Ty(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,i))return;kd.set(i),n.uniformMatrix3fv(this.addr,!1,kd),Je(e,i)}}function Ay(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,i))return;Ud.set(i),n.uniformMatrix4fv(this.addr,!1,Ud),Je(e,i)}}function Cy(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ry(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function Py(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function Ly(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function Dy(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Iy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function Uy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function ky(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function Ny(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Ld.compareFunction=Z0,o=Ld):o=cm,e.setTexture2D(t||o,s)}function zy(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||um,s)}function Oy(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||hm,s)}function Fy(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||fm,s)}function $y(n){switch(n){case 5126:return by;case 35664:return My;case 35665:return Sy;case 35666:return wy;case 35674:return Ey;case 35675:return Ty;case 35676:return Ay;case 5124:case 35670:return Cy;case 35667:case 35671:return Ry;case 35668:case 35672:return Py;case 35669:case 35673:return Ly;case 5125:return Dy;case 36294:return Iy;case 36295:return Uy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Ny;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return Fy}}function By(n,t){n.uniform1fv(this.addr,t)}function Hy(n,t){const e=fa(t,this.size,2);n.uniform2fv(this.addr,e)}function Vy(n,t){const e=fa(t,this.size,3);n.uniform3fv(this.addr,e)}function Gy(n,t){const e=fa(t,this.size,4);n.uniform4fv(this.addr,e)}function Wy(n,t){const e=fa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Xy(n,t){const e=fa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function jy(n,t){const e=fa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function qy(n,t){n.uniform1iv(this.addr,t)}function Yy(n,t){n.uniform2iv(this.addr,t)}function Zy(n,t){n.uniform3iv(this.addr,t)}function Ky(n,t){n.uniform4iv(this.addr,t)}function Jy(n,t){n.uniform1uiv(this.addr,t)}function Qy(n,t){n.uniform2uiv(this.addr,t)}function tb(n,t){n.uniform3uiv(this.addr,t)}function eb(n,t){n.uniform4uiv(this.addr,t)}function nb(n,t,e){const i=this.cache,s=t.length,o=ec(e,s);Ke(i,o)||(n.uniform1iv(this.addr,o),Je(i,o));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||cm,o[a])}function ib(n,t,e){const i=this.cache,s=t.length,o=ec(e,s);Ke(i,o)||(n.uniform1iv(this.addr,o),Je(i,o));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||um,o[a])}function sb(n,t,e){const i=this.cache,s=t.length,o=ec(e,s);Ke(i,o)||(n.uniform1iv(this.addr,o),Je(i,o));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||hm,o[a])}function ob(n,t,e){const i=this.cache,s=t.length,o=ec(e,s);Ke(i,o)||(n.uniform1iv(this.addr,o),Je(i,o));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fm,o[a])}function ab(n){switch(n){case 5126:return By;case 35664:return Hy;case 35665:return Vy;case 35666:return Gy;case 35674:return Wy;case 35675:return Xy;case 35676:return jy;case 5124:case 35670:return qy;case 35667:case 35671:return Yy;case 35668:case 35672:return Zy;case 35669:case 35673:return Ky;case 5125:return Jy;case 36294:return Qy;case 36295:return tb;case 36296:return eb;case 35678:case 36198:case 36298:case 36306:case 35682:return nb;case 35679:case 36299:case 36307:return ib;case 35680:case 36300:case 36308:case 36293:return sb;case 36289:case 36303:case 36311:case 36292:return ob}}class rb{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=$y(e.type)}}class lb{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ab(e.type)}}class cb{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,a=s.length;o!==a;++o){const r=s[o];r.setValue(t,e[r.id],i)}}}const Kc=/(\w+)(\])?(\[|\.)?/g;function zd(n,t){n.seq.push(t),n.map[t.id]=t}function fb(n,t,e){const i=n.name,s=i.length;for(Kc.lastIndex=0;;){const o=Kc.exec(i),a=Kc.lastIndex;let r=o[1];const l=o[2]==="]",c=o[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===s){zd(e,c===void 0?new rb(r,n,t):new lb(r,n,t));break}else{let u=e.map[r];u===void 0&&(u=new cb(r),zd(e,u)),e=u}}}class Ml{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),a=t.getUniformLocation(e,o.name);fb(o,a,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,a=e.length;o!==a;++o){const r=e[o],l=i[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Od(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const ub=37297;let hb=0;function db(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=s;a<o;a++){const r=a+1;i.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return i.join(`
`)}const Fd=new ee;function pb(n){ue._getMatrix(Fd,ue.workingColorSpace,n);const t=`mat3( ${Fd.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(n)){case tc:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function $d(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+db(n.getShaderSource(t),a)}else return s}function mb(n,t){const e=pb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gb(n,t){let e;switch(t){case Iv:e="Linear";break;case Uv:e="Reinhard";break;case kv:e="Cineon";break;case Nv:e="ACESFilmic";break;case Ov:e="AgX";break;case Fv:e="Neutral";break;case zv:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Wr=new D;function vb(){ue.getLuminanceCoefficients(Wr);const n=Wr.x.toFixed(4),t=Wr.y.toFixed(4),e=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function _b(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function yb(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),a=o.name;let r=1;o.type===n.FLOAT_MAT2&&(r=2),o.type===n.FLOAT_MAT3&&(r=3),o.type===n.FLOAT_MAT4&&(r=4),e[a]={type:o.type,location:n.getAttribLocation(t,a),locationSize:r}}return e}function Fa(n){return n!==""}function Bd(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const bb=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(n){return n.replace(bb,Sb)}const Mb=new Map;function Sb(n,t){let e=ie[t];if(e===void 0){const i=Mb.get(t);if(i!==void 0)e=ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return _u(e)}const wb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vd(n){return n.replace(wb,Eb)}function Eb(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Gd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Tb(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===O0?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===F0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ki&&(t="SHADOWMAP_TYPE_VSM"),t}function Ab(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Yo:case Zo:t="ENVMAP_TYPE_CUBE";break;case Ql:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Cb(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Zo:t="ENVMAP_MODE_REFRACTION";break}return t}function Rb(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Gu:t="ENVMAP_BLENDING_MULTIPLY";break;case Lv:t="ENVMAP_BLENDING_MIX";break;case Dv:t="ENVMAP_BLENDING_ADD";break}return t}function Pb(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Lb(n,t,e,i){const s=n.getContext(),o=e.defines;let a=e.vertexShader,r=e.fragmentShader;const l=Tb(e),c=Ab(e),f=Cb(e),u=Rb(e),h=Pb(e),d=xb(e),g=_b(o),v=s.createProgram();let m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fa).join(`
`),p.length>0&&(p+=`
`)):(m=[Gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),p=[Gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fs?"#define TONE_MAPPING":"",e.toneMapping!==fs?ie.tonemapping_pars_fragment:"",e.toneMapping!==fs?gb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,mb("linearToOutputTexel",e.outputColorSpace),vb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fa).join(`
`)),a=_u(a),a=Bd(a,e),a=Hd(a,e),r=_u(r),r=Bd(r,e),r=Hd(r,e),a=Vd(a),r=Vd(r),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===id?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=_+m+a,y=_+p+r,P=Od(s,s.VERTEX_SHADER,b),T=Od(s,s.FRAGMENT_SHADER,y);s.attachShader(v,P),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(U){if(n.debug.checkShaderErrors){const X=s.getProgramInfoLog(v).trim(),V=s.getShaderInfoLog(P).trim(),H=s.getShaderInfoLog(T).trim();let q=!0,Y=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,P,T);else{const O=$d(s,P,"vertex"),F=$d(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+X+`
`+O+`
`+F)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(V===""||H==="")&&(Y=!1);Y&&(U.diagnostics={runnable:q,programLog:X,vertexShader:{log:V,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(P),s.deleteShader(T),A=new Ml(s,v),E=yb(s,v)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,ub)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hb++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=T,this}let Db=0;class Ib{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Ub(t),e.set(t,i)),i}}class Ub{constructor(t){this.id=Db++,this.code=t,this.usedTimes=0}}function kb(n,t,e,i,s,o,a){const r=new Qu,l=new Ib,c=new Set,f=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,w,U,X,V){const H=X.fog,q=V.geometry,Y=E.isMeshStandardMaterial?X.environment:null,O=(E.isMeshStandardMaterial?e:t).get(E.envMap||Y),F=O&&O.mapping===Ql?O.image.height:null,ct=g[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const K=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,j=K!==void 0?K.length:0;let kt=0;q.morphAttributes.position!==void 0&&(kt=1),q.morphAttributes.normal!==void 0&&(kt=2),q.morphAttributes.color!==void 0&&(kt=3);let Nt,et,st,Et;if(ct){const pe=vi[ct];Nt=pe.vertexShader,et=pe.fragmentShader}else Nt=E.vertexShader,et=E.fragmentShader,l.update(E),st=l.getVertexShaderID(E),Et=l.getFragmentShaderID(E);const mt=n.getRenderTarget(),It=n.state.buffers.depth.getReversed(),$t=V.isInstancedMesh===!0,Bt=V.isBatchedMesh===!0,oe=!!E.map,qt=!!E.matcap,ae=!!O,G=!!E.aoMap,Q=!!E.lightMap,xt=!!E.bumpMap,nt=!!E.normalMap,_t=!!E.displacementMap,Ut=!!E.emissiveMap,L=!!E.metalnessMap,M=!!E.roughnessMap,x=E.anisotropy>0,k=E.clearcoat>0,J=E.dispersion>0,at=E.iridescence>0,tt=E.sheen>0,Rt=E.transmission>0,St=x&&!!E.anisotropyMap,gt=k&&!!E.clearcoatMap,Kt=k&&!!E.clearcoatNormalMap,rt=k&&!!E.clearcoatRoughnessMap,yt=at&&!!E.iridescenceMap,Pt=at&&!!E.iridescenceThicknessMap,Ht=tt&&!!E.sheenColorMap,Lt=tt&&!!E.sheenRoughnessMap,Gt=!!E.specularMap,jt=!!E.specularColorMap,de=!!E.specularIntensityMap,W=Rt&&!!E.transmissionMap,Tt=Rt&&!!E.thicknessMap,it=!!E.gradientMap,dt=!!E.alphaMap,Dt=E.alphaTest>0,At=!!E.alphaHash,Yt=!!E.extensions;let Ae=fs;E.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(Ae=n.toneMapping);const Qe={shaderID:ct,shaderType:E.type,shaderName:E.name,vertexShader:Nt,fragmentShader:et,defines:E.defines,customVertexShaderID:st,customFragmentShaderID:Et,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Bt,batchingColor:Bt&&V._colorsTexture!==null,instancing:$t,instancingColor:$t&&V.instanceColor!==null,instancingMorph:$t&&V.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:mt===null?n.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:ca,alphaToCoverage:!!E.alphaToCoverage,map:oe,matcap:qt,envMap:ae,envMapMode:ae&&O.mapping,envMapCubeUVHeight:F,aoMap:G,lightMap:Q,bumpMap:xt,normalMap:nt,displacementMap:h&&_t,emissiveMap:Ut,normalMapObjectSpace:nt&&E.normalMapType===Vv,normalMapTangentSpace:nt&&E.normalMapType===Ju,metalnessMap:L,roughnessMap:M,anisotropy:x,anisotropyMap:St,clearcoat:k,clearcoatMap:gt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:rt,dispersion:J,iridescence:at,iridescenceMap:yt,iridescenceThicknessMap:Pt,sheen:tt,sheenColorMap:Ht,sheenRoughnessMap:Lt,specularMap:Gt,specularColorMap:jt,specularIntensityMap:de,transmission:Rt,transmissionMap:W,thicknessMap:Tt,gradientMap:it,opaque:E.transparent===!1&&E.blending===$s&&E.alphaToCoverage===!1,alphaMap:dt,alphaTest:Dt,alphaHash:At,combine:E.combine,mapUv:oe&&v(E.map.channel),aoMapUv:G&&v(E.aoMap.channel),lightMapUv:Q&&v(E.lightMap.channel),bumpMapUv:xt&&v(E.bumpMap.channel),normalMapUv:nt&&v(E.normalMap.channel),displacementMapUv:_t&&v(E.displacementMap.channel),emissiveMapUv:Ut&&v(E.emissiveMap.channel),metalnessMapUv:L&&v(E.metalnessMap.channel),roughnessMapUv:M&&v(E.roughnessMap.channel),anisotropyMapUv:St&&v(E.anisotropyMap.channel),clearcoatMapUv:gt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&v(E.sheenRoughnessMap.channel),specularMapUv:Gt&&v(E.specularMap.channel),specularColorMapUv:jt&&v(E.specularColorMap.channel),specularIntensityMapUv:de&&v(E.specularIntensityMap.channel),transmissionMapUv:W&&v(E.transmissionMap.channel),thicknessMapUv:Tt&&v(E.thicknessMap.channel),alphaMapUv:dt&&v(E.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(nt||x),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!q.attributes.uv&&(oe||dt),fog:!!H,useFog:E.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:It,skinning:V.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:kt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ae,decodeVideoTexture:oe&&E.map.isVideoTexture===!0&&ue.getTransfer(E.map.colorSpace)===ye,decodeVideoTextureEmissive:Ut&&E.emissiveMap.isVideoTexture===!0&&ue.getTransfer(E.emissiveMap.colorSpace)===ye,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Bn,flipSided:E.side===vn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Yt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&E.extensions.multiDraw===!0||Bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function p(E){const w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(const U in E.defines)w.push(U),w.push(E.defines[U]);return E.isRawShaderMaterial===!1&&(_(w,E),b(w,E),w.push(n.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function _(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function b(E,w){r.disableAll(),w.supportsVertexTextures&&r.enable(0),w.instancing&&r.enable(1),w.instancingColor&&r.enable(2),w.instancingMorph&&r.enable(3),w.matcap&&r.enable(4),w.envMap&&r.enable(5),w.normalMapObjectSpace&&r.enable(6),w.normalMapTangentSpace&&r.enable(7),w.clearcoat&&r.enable(8),w.iridescence&&r.enable(9),w.alphaTest&&r.enable(10),w.vertexColors&&r.enable(11),w.vertexAlphas&&r.enable(12),w.vertexUv1s&&r.enable(13),w.vertexUv2s&&r.enable(14),w.vertexUv3s&&r.enable(15),w.vertexTangents&&r.enable(16),w.anisotropy&&r.enable(17),w.alphaHash&&r.enable(18),w.batching&&r.enable(19),w.dispersion&&r.enable(20),w.batchingColor&&r.enable(21),E.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reverseDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),E.push(r.mask)}function y(E){const w=g[E.type];let U;if(w){const X=vi[w];U=th.clone(X.uniforms)}else U=E.uniforms;return U}function P(E,w){let U;for(let X=0,V=f.length;X<V;X++){const H=f[X];if(H.cacheKey===w){U=H,++U.usedTimes;break}}return U===void 0&&(U=new Lb(n,w,E,o),f.push(U)),U}function T(E){if(--E.usedTimes===0){const w=f.indexOf(E);f[w]=f[f.length-1],f.pop(),E.destroy()}}function C(E){l.remove(E)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:T,releaseShaderCache:C,programs:f,dispose:A}}function Nb(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let r=n.get(a);return r===void 0&&(r={},n.set(a,r)),r}function i(a){n.delete(a)}function s(a,r,l){n.get(a)[r]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function zb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Wd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xd(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function a(u,h,d,g,v,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:h,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function r(u,h,d,g,v,m){const p=a(u,h,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,h,d,g,v,m){const p=a(u,h,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,h){e.length>1&&e.sort(u||zb),i.length>1&&i.sort(h||Wd),s.length>1&&s.sort(h||Wd)}function f(){for(let u=t,h=n.length;u<h;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:r,unshift:l,finish:f,sort:c}}function Ob(){let n=new WeakMap;function t(i,s){const o=n.get(i);let a;return o===void 0?(a=new Xd,n.set(i,[a])):s>=o.length?(a=new Xd,o.push(a)):a=o[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Fb(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new zt};break;case"SpotLight":e={position:new D,direction:new D,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function $b(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Bb=0;function Hb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Vb(n){const t=new Fb,e=$b(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const s=new D,o=new Qt,a=new Qt;function r(c){let f=0,u=0,h=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,_=0,b=0,y=0,P=0,T=0,C=0;c.sort(Hb);for(let E=0,w=c.length;E<w;E++){const U=c[E],X=U.color,V=U.intensity,H=U.distance,q=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)f+=X.r*V,u+=X.g*V,h+=X.b*V;else if(U.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(U.sh.coefficients[Y],V);C++}else if(U.isDirectionalLight){const Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const O=U.shadow,F=e.get(U);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,i.directionalShadow[d]=F,i.directionalShadowMap[d]=q,i.directionalShadowMatrix[d]=U.shadow.matrix,_++}i.directional[d]=Y,d++}else if(U.isSpotLight){const Y=t.get(U);Y.position.setFromMatrixPosition(U.matrixWorld),Y.color.copy(X).multiplyScalar(V),Y.distance=H,Y.coneCos=Math.cos(U.angle),Y.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Y.decay=U.decay,i.spot[v]=Y;const O=U.shadow;if(U.map&&(i.spotLightMap[P]=U.map,P++,O.updateMatrices(U),U.castShadow&&T++),i.spotLightMatrix[v]=O.matrix,U.castShadow){const F=e.get(U);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,i.spotShadow[v]=F,i.spotShadowMap[v]=q,y++}v++}else if(U.isRectAreaLight){const Y=t.get(U);Y.color.copy(X).multiplyScalar(V),Y.halfWidth.set(U.width*.5,0,0),Y.halfHeight.set(0,U.height*.5,0),i.rectArea[m]=Y,m++}else if(U.isPointLight){const Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),Y.distance=U.distance,Y.decay=U.decay,U.castShadow){const O=U.shadow,F=e.get(U);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,F.shadowCameraNear=O.camera.near,F.shadowCameraFar=O.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=U.shadow.matrix,b++}i.point[g]=Y,g++}else if(U.isHemisphereLight){const Y=t.get(U);Y.skyColor.copy(U.color).multiplyScalar(V),Y.groundColor.copy(U.groundColor).multiplyScalar(V),i.hemi[p]=Y,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;const A=i.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==_||A.numPointShadows!==b||A.numSpotShadows!==y||A.numSpotMaps!==P||A.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+P-T,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,A.directionalLength=d,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=_,A.numPointShadows=b,A.numSpotShadows=y,A.numSpotMaps=P,A.numLightProbes=C,i.version=Bb++)}function l(c,f){let u=0,h=0,d=0,g=0,v=0;const m=f.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const b=c[p];if(b.isDirectionalLight){const y=i.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(b.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(b.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),a.identity(),o.copy(b.matrixWorld),o.premultiply(m),a.extractRotation(o),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const y=i.point[h];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:r,setupView:l,state:i}}function jd(n){const t=new Vb(n),e=[],i=[];function s(f){c.camera=f,e.length=0,i.length=0}function o(f){e.push(f)}function a(f){i.push(f)}function r(){t.setup(e)}function l(f){t.setupView(e,f)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:r,setupLightsView:l,pushLight:o,pushShadow:a}}function Gb(n){let t=new WeakMap;function e(s,o=0){const a=t.get(s);let r;return a===void 0?(r=new jd(n),t.set(s,[r])):o>=a.length?(r=new jd(n),a.push(r)):r=a[o],r}function i(){t=new WeakMap}return{get:e,dispose:i}}class Wb extends qi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Bv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Xb extends qi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const jb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Yb(n,t,e){let i=new eh;const s=new Mt,o=new Mt,a=new ze,r=new Wb({depthPacking:Hv}),l=new Xb,c={},f=e.maxTextureSize,u={[ps]:vn,[vn]:ps,[Bn]:Bn},h=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:jb,fragmentShader:qb}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new fe;g.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new le(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=O0;let p=this.type;this.render=function(T,C,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const E=n.getRenderTarget(),w=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),X=n.state;X.setBlending(cs),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const V=p!==ki&&this.type===ki,H=p===ki&&this.type!==ki;for(let q=0,Y=T.length;q<Y;q++){const O=T[q],F=O.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const ct=F.getFrameExtents();if(s.multiply(ct),o.copy(F.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(o.x=Math.floor(f/ct.x),s.x=o.x*ct.x,F.mapSize.x=o.x),s.y>f&&(o.y=Math.floor(f/ct.y),s.y=o.y*ct.y,F.mapSize.y=o.y)),F.map===null||V===!0||H===!0){const j=this.type!==ki?{minFilter:In,magFilter:In}:{};F.map!==null&&F.map.dispose(),F.map=new Ws(s.x,s.y,j),F.map.texture.name=O.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();const K=F.getViewportCount();for(let j=0;j<K;j++){const kt=F.getViewport(j);a.set(o.x*kt.x,o.y*kt.y,o.x*kt.z,o.y*kt.w),X.viewport(a),F.updateMatrices(O,j),i=F.getFrustum(),y(C,A,F.camera,O,this.type)}F.isPointLightShadow!==!0&&this.type===ki&&_(F,A),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,w,U)};function _(T,C){const A=t.update(v);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ws(s.x,s.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,A,h,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,A,d,v,null)}function b(T,C,A,E){let w=null;const U=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)w=U;else if(w=A.isPointLight===!0?l:r,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const X=w.uuid,V=C.uuid;let H=c[X];H===void 0&&(H={},c[X]=H);let q=H[V];q===void 0&&(q=w.clone(),H[V]=q,C.addEventListener("dispose",P)),w=q}if(w.visible=C.visible,w.wireframe=C.wireframe,E===ki?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:u[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const X=n.properties.get(w);X.light=A}return w}function y(T,C,A,E,w){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===ki)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const V=t.update(T),H=T.material;if(Array.isArray(H)){const q=V.groups;for(let Y=0,O=q.length;Y<O;Y++){const F=q[Y],ct=H[F.materialIndex];if(ct&&ct.visible){const K=b(T,ct,E,w);T.onBeforeShadow(n,T,C,A,V,K,F),n.renderBufferDirect(A,null,V,K,T,F),T.onAfterShadow(n,T,C,A,V,K,F)}}}else if(H.visible){const q=b(T,H,E,w);T.onBeforeShadow(n,T,C,A,V,q,null),n.renderBufferDirect(A,null,V,q,T,null),T.onAfterShadow(n,T,C,A,V,q,null)}}const X=T.children;for(let V=0,H=X.length;V<H;V++)y(X[V],C,A,E,w)}function P(T){T.target.removeEventListener("dispose",P);for(const A in c){const E=c[A],w=T.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}const Zb={[kf]:Nf,[zf]:$f,[Of]:Bf,[qo]:Ff,[Nf]:kf,[$f]:zf,[Bf]:Of,[Ff]:qo};function Kb(n,t){function e(){let W=!1;const Tt=new ze;let it=null;const dt=new ze(0,0,0,0);return{setMask:function(Dt){it!==Dt&&!W&&(n.colorMask(Dt,Dt,Dt,Dt),it=Dt)},setLocked:function(Dt){W=Dt},setClear:function(Dt,At,Yt,Ae,Qe){Qe===!0&&(Dt*=Ae,At*=Ae,Yt*=Ae),Tt.set(Dt,At,Yt,Ae),dt.equals(Tt)===!1&&(n.clearColor(Dt,At,Yt,Ae),dt.copy(Tt))},reset:function(){W=!1,it=null,dt.set(-1,0,0,0)}}}function i(){let W=!1,Tt=!1,it=null,dt=null,Dt=null;return{setReversed:function(At){if(Tt!==At){const Yt=t.get("EXT_clip_control");Tt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);const Ae=Dt;Dt=null,this.setClear(Ae)}Tt=At},getReversed:function(){return Tt},setTest:function(At){At?mt(n.DEPTH_TEST):It(n.DEPTH_TEST)},setMask:function(At){it!==At&&!W&&(n.depthMask(At),it=At)},setFunc:function(At){if(Tt&&(At=Zb[At]),dt!==At){switch(At){case kf:n.depthFunc(n.NEVER);break;case Nf:n.depthFunc(n.ALWAYS);break;case zf:n.depthFunc(n.LESS);break;case qo:n.depthFunc(n.LEQUAL);break;case Of:n.depthFunc(n.EQUAL);break;case Ff:n.depthFunc(n.GEQUAL);break;case $f:n.depthFunc(n.GREATER);break;case Bf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}dt=At}},setLocked:function(At){W=At},setClear:function(At){Dt!==At&&(Tt&&(At=1-At),n.clearDepth(At),Dt=At)},reset:function(){W=!1,it=null,dt=null,Dt=null,Tt=!1}}}function s(){let W=!1,Tt=null,it=null,dt=null,Dt=null,At=null,Yt=null,Ae=null,Qe=null;return{setTest:function(pe){W||(pe?mt(n.STENCIL_TEST):It(n.STENCIL_TEST))},setMask:function(pe){Tt!==pe&&!W&&(n.stencilMask(pe),Tt=pe)},setFunc:function(pe,Ce,Nn){(it!==pe||dt!==Ce||Dt!==Nn)&&(n.stencilFunc(pe,Ce,Nn),it=pe,dt=Ce,Dt=Nn)},setOp:function(pe,Ce,Nn){(At!==pe||Yt!==Ce||Ae!==Nn)&&(n.stencilOp(pe,Ce,Nn),At=pe,Yt=Ce,Ae=Nn)},setLocked:function(pe){W=pe},setClear:function(pe){Qe!==pe&&(n.clearStencil(pe),Qe=pe)},reset:function(){W=!1,Tt=null,it=null,dt=null,Dt=null,At=null,Yt=null,Ae=null,Qe=null}}}const o=new e,a=new i,r=new s,l=new WeakMap,c=new WeakMap;let f={},u={},h=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,b=null,y=null,P=null,T=null,C=new zt(0,0,0),A=0,E=!1,w=null,U=null,X=null,V=null,H=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,O=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),Y=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),Y=O>=2);let ct=null,K={};const j=n.getParameter(n.SCISSOR_BOX),kt=n.getParameter(n.VIEWPORT),Nt=new ze().fromArray(j),et=new ze().fromArray(kt);function st(W,Tt,it,dt){const Dt=new Uint8Array(4),At=n.createTexture();n.bindTexture(W,At),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Yt=0;Yt<it;Yt++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Tt,0,n.RGBA,1,1,dt,0,n.RGBA,n.UNSIGNED_BYTE,Dt):n.texImage2D(Tt+Yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Dt);return At}const Et={};Et[n.TEXTURE_2D]=st(n.TEXTURE_2D,n.TEXTURE_2D,1),Et[n.TEXTURE_CUBE_MAP]=st(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[n.TEXTURE_2D_ARRAY]=st(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Et[n.TEXTURE_3D]=st(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),mt(n.DEPTH_TEST),a.setFunc(qo),xt(!1),nt(Qh),mt(n.CULL_FACE),G(cs);function mt(W){f[W]!==!0&&(n.enable(W),f[W]=!0)}function It(W){f[W]!==!1&&(n.disable(W),f[W]=!1)}function $t(W,Tt){return u[W]!==Tt?(n.bindFramebuffer(W,Tt),u[W]=Tt,W===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Tt),W===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Tt),!0):!1}function Bt(W,Tt){let it=d,dt=!1;if(W){it=h.get(Tt),it===void 0&&(it=[],h.set(Tt,it));const Dt=W.textures;if(it.length!==Dt.length||it[0]!==n.COLOR_ATTACHMENT0){for(let At=0,Yt=Dt.length;At<Yt;At++)it[At]=n.COLOR_ATTACHMENT0+At;it.length=Dt.length,dt=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,dt=!0);dt&&n.drawBuffers(it)}function oe(W){return g!==W?(n.useProgram(W),g=W,!0):!1}const qt={[Ls]:n.FUNC_ADD,[pv]:n.FUNC_SUBTRACT,[mv]:n.FUNC_REVERSE_SUBTRACT};qt[gv]=n.MIN,qt[vv]=n.MAX;const ae={[xv]:n.ZERO,[_v]:n.ONE,[yv]:n.SRC_COLOR,[If]:n.SRC_ALPHA,[Tv]:n.SRC_ALPHA_SATURATE,[wv]:n.DST_COLOR,[Mv]:n.DST_ALPHA,[bv]:n.ONE_MINUS_SRC_COLOR,[Uf]:n.ONE_MINUS_SRC_ALPHA,[Ev]:n.ONE_MINUS_DST_COLOR,[Sv]:n.ONE_MINUS_DST_ALPHA,[Av]:n.CONSTANT_COLOR,[Cv]:n.ONE_MINUS_CONSTANT_COLOR,[Rv]:n.CONSTANT_ALPHA,[Pv]:n.ONE_MINUS_CONSTANT_ALPHA};function G(W,Tt,it,dt,Dt,At,Yt,Ae,Qe,pe){if(W===cs){v===!0&&(It(n.BLEND),v=!1);return}if(v===!1&&(mt(n.BLEND),v=!0),W!==dv){if(W!==m||pe!==E){if((p!==Ls||y!==Ls)&&(n.blendEquation(n.FUNC_ADD),p=Ls,y=Ls),pe)switch(W){case $s:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qn:n.blendFunc(n.ONE,n.ONE);break;case td:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ed:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case $s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case td:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ed:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}_=null,b=null,P=null,T=null,C.set(0,0,0),A=0,m=W,E=pe}return}Dt=Dt||Tt,At=At||it,Yt=Yt||dt,(Tt!==p||Dt!==y)&&(n.blendEquationSeparate(qt[Tt],qt[Dt]),p=Tt,y=Dt),(it!==_||dt!==b||At!==P||Yt!==T)&&(n.blendFuncSeparate(ae[it],ae[dt],ae[At],ae[Yt]),_=it,b=dt,P=At,T=Yt),(Ae.equals(C)===!1||Qe!==A)&&(n.blendColor(Ae.r,Ae.g,Ae.b,Qe),C.copy(Ae),A=Qe),m=W,E=!1}function Q(W,Tt){W.side===Bn?It(n.CULL_FACE):mt(n.CULL_FACE);let it=W.side===vn;Tt&&(it=!it),xt(it),W.blending===$s&&W.transparent===!1?G(cs):G(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),o.setMask(W.colorWrite);const dt=W.stencilWrite;r.setTest(dt),dt&&(r.setMask(W.stencilWriteMask),r.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),r.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Ut(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):It(n.SAMPLE_ALPHA_TO_COVERAGE)}function xt(W){w!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),w=W)}function nt(W){W!==uv?(mt(n.CULL_FACE),W!==U&&(W===Qh?n.cullFace(n.BACK):W===hv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):It(n.CULL_FACE),U=W}function _t(W){W!==X&&(Y&&n.lineWidth(W),X=W)}function Ut(W,Tt,it){W?(mt(n.POLYGON_OFFSET_FILL),(V!==Tt||H!==it)&&(n.polygonOffset(Tt,it),V=Tt,H=it)):It(n.POLYGON_OFFSET_FILL)}function L(W){W?mt(n.SCISSOR_TEST):It(n.SCISSOR_TEST)}function M(W){W===void 0&&(W=n.TEXTURE0+q-1),ct!==W&&(n.activeTexture(W),ct=W)}function x(W,Tt,it){it===void 0&&(ct===null?it=n.TEXTURE0+q-1:it=ct);let dt=K[it];dt===void 0&&(dt={type:void 0,texture:void 0},K[it]=dt),(dt.type!==W||dt.texture!==Tt)&&(ct!==it&&(n.activeTexture(it),ct=it),n.bindTexture(W,Tt||Et[W]),dt.type=W,dt.texture=Tt)}function k(){const W=K[ct];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{n.compressedTexImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function tt(){try{n.texSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Rt(){try{n.texSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function St(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function gt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Kt(){try{n.texStorage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function rt(){try{n.texStorage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function yt(){try{n.texImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pt(){try{n.texImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ht(W){Nt.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),Nt.copy(W))}function Lt(W){et.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),et.copy(W))}function Gt(W,Tt){let it=c.get(Tt);it===void 0&&(it=new WeakMap,c.set(Tt,it));let dt=it.get(W);dt===void 0&&(dt=n.getUniformBlockIndex(Tt,W.name),it.set(W,dt))}function jt(W,Tt){const dt=c.get(Tt).get(W);l.get(Tt)!==dt&&(n.uniformBlockBinding(Tt,dt,W.__bindingPointIndex),l.set(Tt,dt))}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},ct=null,K={},u={},h=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,b=null,y=null,P=null,T=null,C=new zt(0,0,0),A=0,E=!1,w=null,U=null,X=null,V=null,H=null,Nt.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:mt,disable:It,bindFramebuffer:$t,drawBuffers:Bt,useProgram:oe,setBlending:G,setMaterial:Q,setFlipSided:xt,setCullFace:nt,setLineWidth:_t,setPolygonOffset:Ut,setScissorTest:L,activeTexture:M,bindTexture:x,unbindTexture:k,compressedTexImage2D:J,compressedTexImage3D:at,texImage2D:yt,texImage3D:Pt,updateUBOMapping:Gt,uniformBlockBinding:jt,texStorage2D:Kt,texStorage3D:rt,texSubImage2D:tt,texSubImage3D:Rt,compressedTexSubImage2D:St,compressedTexSubImage3D:gt,scissor:Ht,viewport:Lt,reset:de}}function qd(n,t,e,i){const s=Jb(i);switch(e){case G0:return n*t;case X0:return n*t;case j0:return n*t*2;case qu:return n*t/s.components*s.byteLength;case Yu:return n*t/s.components*s.byteLength;case q0:return n*t*2/s.components*s.byteLength;case Zu:return n*t*2/s.components*s.byteLength;case W0:return n*t*3/s.components*s.byteLength;case ci:return n*t*4/s.components*s.byteLength;case Ku:return n*t*4/s.components*s.byteLength;case gl:case vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xl:case _l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xf:case qf:return Math.max(n,16)*Math.max(t,8)/4;case Wf:case jf:return Math.max(n,8)*Math.max(t,8)/2;case Yf:case Zf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Kf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qf:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case tu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case eu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case nu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case iu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case su:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ou:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case au:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ru:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case lu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case cu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case fu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case uu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case yl:case hu:case du:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Y0:case pu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case mu:case gu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jb(n){switch(n){case Wi:case B0:return{byteLength:1,components:1};case Ya:case H0:case ur:return{byteLength:2,components:1};case Xu:case ju:return{byteLength:2,components:4};case Gs:case Wu:case bi:return{byteLength:4,components:1};case V0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Qb(n,t,e,i,s,o,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,f=new WeakMap;let u;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,x){return d?new OffscreenCanvas(M,x):Dl("canvas")}function v(M,x,k){let J=1;const at=L(M);if((at.width>k||at.height>k)&&(J=k/Math.max(at.width,at.height)),J<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){const tt=Math.floor(J*at.width),Rt=Math.floor(J*at.height);u===void 0&&(u=g(tt,Rt));const St=x?g(tt,Rt):u;return St.width=tt,St.height=Rt,St.getContext("2d").drawImage(M,0,0,tt,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+tt+"x"+Rt+")."),St}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),M;return M}function m(M){return M.generateMipmaps}function p(M){n.generateMipmap(M)}function _(M){return M.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?n.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(M,x,k,J,at=!1){if(M!==null){if(n[M]!==void 0)return n[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let tt=x;if(x===n.RED&&(k===n.FLOAT&&(tt=n.R32F),k===n.HALF_FLOAT&&(tt=n.R16F),k===n.UNSIGNED_BYTE&&(tt=n.R8)),x===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(tt=n.R8UI),k===n.UNSIGNED_SHORT&&(tt=n.R16UI),k===n.UNSIGNED_INT&&(tt=n.R32UI),k===n.BYTE&&(tt=n.R8I),k===n.SHORT&&(tt=n.R16I),k===n.INT&&(tt=n.R32I)),x===n.RG&&(k===n.FLOAT&&(tt=n.RG32F),k===n.HALF_FLOAT&&(tt=n.RG16F),k===n.UNSIGNED_BYTE&&(tt=n.RG8)),x===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(tt=n.RG8UI),k===n.UNSIGNED_SHORT&&(tt=n.RG16UI),k===n.UNSIGNED_INT&&(tt=n.RG32UI),k===n.BYTE&&(tt=n.RG8I),k===n.SHORT&&(tt=n.RG16I),k===n.INT&&(tt=n.RG32I)),x===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),k===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),k===n.UNSIGNED_INT&&(tt=n.RGB32UI),k===n.BYTE&&(tt=n.RGB8I),k===n.SHORT&&(tt=n.RGB16I),k===n.INT&&(tt=n.RGB32I)),x===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),k===n.UNSIGNED_INT&&(tt=n.RGBA32UI),k===n.BYTE&&(tt=n.RGBA8I),k===n.SHORT&&(tt=n.RGBA16I),k===n.INT&&(tt=n.RGBA32I)),x===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),x===n.RGBA){const Rt=at?tc:ue.getTransfer(J);k===n.FLOAT&&(tt=n.RGBA32F),k===n.HALF_FLOAT&&(tt=n.RGBA16F),k===n.UNSIGNED_BYTE&&(tt=Rt===ye?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function y(M,x){let k;return M?x===null||x===Gs||x===Ko?k=n.DEPTH24_STENCIL8:x===bi?k=n.DEPTH32F_STENCIL8:x===Ya&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Gs||x===Ko?k=n.DEPTH_COMPONENT24:x===bi?k=n.DEPTH_COMPONENT32F:x===Ya&&(k=n.DEPTH_COMPONENT16),k}function P(M,x){return m(M)===!0||M.isFramebufferTexture&&M.minFilter!==In&&M.minFilter!==yi?Math.log2(Math.max(x.width,x.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?x.mipmaps.length:1}function T(M){const x=M.target;x.removeEventListener("dispose",T),A(x),x.isVideoTexture&&f.delete(x)}function C(M){const x=M.target;x.removeEventListener("dispose",C),w(x)}function A(M){const x=i.get(M);if(x.__webglInit===void 0)return;const k=M.source,J=h.get(k);if(J){const at=J[x.__cacheKey];at.usedTimes--,at.usedTimes===0&&E(M),Object.keys(J).length===0&&h.delete(k)}i.remove(M)}function E(M){const x=i.get(M);n.deleteTexture(x.__webglTexture);const k=M.source,J=h.get(k);delete J[x.__cacheKey],a.memory.textures--}function w(M){const x=i.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),i.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let at=0;at<x.__webglFramebuffer[J].length;at++)n.deleteFramebuffer(x.__webglFramebuffer[J][at]);else n.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)n.deleteFramebuffer(x.__webglFramebuffer[J]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const k=M.textures;for(let J=0,at=k.length;J<at;J++){const tt=i.get(k[J]);tt.__webglTexture&&(n.deleteTexture(tt.__webglTexture),a.memory.textures--),i.remove(k[J])}i.remove(M)}let U=0;function X(){U=0}function V(){const M=U;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),U+=1,M}function H(M){const x=[];return x.push(M.wrapS),x.push(M.wrapT),x.push(M.wrapR||0),x.push(M.magFilter),x.push(M.minFilter),x.push(M.anisotropy),x.push(M.internalFormat),x.push(M.format),x.push(M.type),x.push(M.generateMipmaps),x.push(M.premultiplyAlpha),x.push(M.flipY),x.push(M.unpackAlignment),x.push(M.colorSpace),x.join()}function q(M,x){const k=i.get(M);if(M.isVideoTexture&&_t(M),M.isRenderTargetTexture===!1&&M.version>0&&k.__version!==M.version){const J=M.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(k,M,x);return}}e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+x)}function Y(M,x){const k=i.get(M);if(M.version>0&&k.__version!==M.version){et(k,M,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+x)}function O(M,x){const k=i.get(M);if(M.version>0&&k.__version!==M.version){et(k,M,x);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+x)}function F(M,x){const k=i.get(M);if(M.version>0&&k.__version!==M.version){st(k,M,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+x)}const ct={[qa]:n.REPEAT,[Is]:n.CLAMP_TO_EDGE,[Gf]:n.MIRRORED_REPEAT},K={[In]:n.NEAREST,[$v]:n.NEAREST_MIPMAP_NEAREST,[Er]:n.NEAREST_MIPMAP_LINEAR,[yi]:n.LINEAR,[wc]:n.LINEAR_MIPMAP_NEAREST,[Us]:n.LINEAR_MIPMAP_LINEAR},j={[Gv]:n.NEVER,[Zv]:n.ALWAYS,[Wv]:n.LESS,[Z0]:n.LEQUAL,[Xv]:n.EQUAL,[Yv]:n.GEQUAL,[jv]:n.GREATER,[qv]:n.NOTEQUAL};function kt(M,x){if(x.type===bi&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===yi||x.magFilter===wc||x.magFilter===Er||x.magFilter===Us||x.minFilter===yi||x.minFilter===wc||x.minFilter===Er||x.minFilter===Us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(M,n.TEXTURE_WRAP_S,ct[x.wrapS]),n.texParameteri(M,n.TEXTURE_WRAP_T,ct[x.wrapT]),(M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY)&&n.texParameteri(M,n.TEXTURE_WRAP_R,ct[x.wrapR]),n.texParameteri(M,n.TEXTURE_MAG_FILTER,K[x.magFilter]),n.texParameteri(M,n.TEXTURE_MIN_FILTER,K[x.minFilter]),x.compareFunction&&(n.texParameteri(M,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(M,n.TEXTURE_COMPARE_FUNC,j[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===In||x.minFilter!==Er&&x.minFilter!==Us||x.type===bi&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(M,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Nt(M,x){let k=!1;M.__webglInit===void 0&&(M.__webglInit=!0,x.addEventListener("dispose",T));const J=x.source;let at=h.get(J);at===void 0&&(at={},h.set(J,at));const tt=H(x);if(tt!==M.__cacheKey){at[tt]===void 0&&(at[tt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),at[tt].usedTimes++;const Rt=at[M.__cacheKey];Rt!==void 0&&(at[M.__cacheKey].usedTimes--,Rt.usedTimes===0&&E(x)),M.__cacheKey=tt,M.__webglTexture=at[tt].texture}return k}function et(M,x,k){let J=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(J=n.TEXTURE_3D);const at=Nt(M,x),tt=x.source;e.bindTexture(J,M.__webglTexture,n.TEXTURE0+k);const Rt=i.get(tt);if(tt.version!==Rt.__version||at===!0){e.activeTexture(n.TEXTURE0+k);const St=ue.getPrimaries(ue.workingColorSpace),gt=x.colorSpace===as?null:ue.getPrimaries(x.colorSpace),Kt=x.colorSpace===as||St===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let rt=v(x.image,!1,s.maxTextureSize);rt=Ut(x,rt);const yt=o.convert(x.format,x.colorSpace),Pt=o.convert(x.type);let Ht=b(x.internalFormat,yt,Pt,x.colorSpace,x.isVideoTexture);kt(J,x);let Lt;const Gt=x.mipmaps,jt=x.isVideoTexture!==!0,de=Rt.__version===void 0||at===!0,W=tt.dataReady,Tt=P(x,rt);if(x.isDepthTexture)Ht=y(x.format===Jo,x.type),de&&(jt?e.texStorage2D(n.TEXTURE_2D,1,Ht,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,Ht,rt.width,rt.height,0,yt,Pt,null));else if(x.isDataTexture)if(Gt.length>0){jt&&de&&e.texStorage2D(n.TEXTURE_2D,Tt,Ht,Gt[0].width,Gt[0].height);for(let it=0,dt=Gt.length;it<dt;it++)Lt=Gt[it],jt?W&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Lt.width,Lt.height,yt,Pt,Lt.data):e.texImage2D(n.TEXTURE_2D,it,Ht,Lt.width,Lt.height,0,yt,Pt,Lt.data);x.generateMipmaps=!1}else jt?(de&&e.texStorage2D(n.TEXTURE_2D,Tt,Ht,rt.width,rt.height),W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,rt.width,rt.height,yt,Pt,rt.data)):e.texImage2D(n.TEXTURE_2D,0,Ht,rt.width,rt.height,0,yt,Pt,rt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){jt&&de&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Ht,Gt[0].width,Gt[0].height,rt.depth);for(let it=0,dt=Gt.length;it<dt;it++)if(Lt=Gt[it],x.format!==ci)if(yt!==null)if(jt){if(W)if(x.layerUpdates.size>0){const Dt=qd(Lt.width,Lt.height,x.format,x.type);for(const At of x.layerUpdates){const Yt=Lt.data.subarray(At*Dt/Lt.data.BYTES_PER_ELEMENT,(At+1)*Dt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,At,Lt.width,Lt.height,1,yt,Yt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,Lt.width,Lt.height,rt.depth,yt,Lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,Ht,Lt.width,Lt.height,rt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?W&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,Lt.width,Lt.height,rt.depth,yt,Pt,Lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,Ht,Lt.width,Lt.height,rt.depth,0,yt,Pt,Lt.data)}else{jt&&de&&e.texStorage2D(n.TEXTURE_2D,Tt,Ht,Gt[0].width,Gt[0].height);for(let it=0,dt=Gt.length;it<dt;it++)Lt=Gt[it],x.format!==ci?yt!==null?jt?W&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,Lt.width,Lt.height,yt,Lt.data):e.compressedTexImage2D(n.TEXTURE_2D,it,Ht,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?W&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Lt.width,Lt.height,yt,Pt,Lt.data):e.texImage2D(n.TEXTURE_2D,it,Ht,Lt.width,Lt.height,0,yt,Pt,Lt.data)}else if(x.isDataArrayTexture)if(jt){if(de&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Ht,rt.width,rt.height,rt.depth),W)if(x.layerUpdates.size>0){const it=qd(rt.width,rt.height,x.format,x.type);for(const dt of x.layerUpdates){const Dt=rt.data.subarray(dt*it/rt.data.BYTES_PER_ELEMENT,(dt+1)*it/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,dt,rt.width,rt.height,1,yt,Pt,Dt)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,yt,Pt,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ht,rt.width,rt.height,rt.depth,0,yt,Pt,rt.data);else if(x.isData3DTexture)jt?(de&&e.texStorage3D(n.TEXTURE_3D,Tt,Ht,rt.width,rt.height,rt.depth),W&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,yt,Pt,rt.data)):e.texImage3D(n.TEXTURE_3D,0,Ht,rt.width,rt.height,rt.depth,0,yt,Pt,rt.data);else if(x.isFramebufferTexture){if(de)if(jt)e.texStorage2D(n.TEXTURE_2D,Tt,Ht,rt.width,rt.height);else{let it=rt.width,dt=rt.height;for(let Dt=0;Dt<Tt;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,Ht,it,dt,0,yt,Pt,null),it>>=1,dt>>=1}}else if(Gt.length>0){if(jt&&de){const it=L(Gt[0]);e.texStorage2D(n.TEXTURE_2D,Tt,Ht,it.width,it.height)}for(let it=0,dt=Gt.length;it<dt;it++)Lt=Gt[it],jt?W&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,yt,Pt,Lt):e.texImage2D(n.TEXTURE_2D,it,Ht,yt,Pt,Lt);x.generateMipmaps=!1}else if(jt){if(de){const it=L(rt);e.texStorage2D(n.TEXTURE_2D,Tt,Ht,it.width,it.height)}W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,Pt,rt)}else e.texImage2D(n.TEXTURE_2D,0,Ht,yt,Pt,rt);m(x)&&p(J),Rt.__version=tt.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function st(M,x,k){if(x.image.length!==6)return;const J=Nt(M,x),at=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+k);const tt=i.get(at);if(at.version!==tt.__version||J===!0){e.activeTexture(n.TEXTURE0+k);const Rt=ue.getPrimaries(ue.workingColorSpace),St=x.colorSpace===as?null:ue.getPrimaries(x.colorSpace),gt=x.colorSpace===as||Rt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Kt=x.isCompressedTexture||x.image[0].isCompressedTexture,rt=x.image[0]&&x.image[0].isDataTexture,yt=[];for(let dt=0;dt<6;dt++)!Kt&&!rt?yt[dt]=v(x.image[dt],!0,s.maxCubemapSize):yt[dt]=rt?x.image[dt].image:x.image[dt],yt[dt]=Ut(x,yt[dt]);const Pt=yt[0],Ht=o.convert(x.format,x.colorSpace),Lt=o.convert(x.type),Gt=b(x.internalFormat,Ht,Lt,x.colorSpace),jt=x.isVideoTexture!==!0,de=tt.__version===void 0||J===!0,W=at.dataReady;let Tt=P(x,Pt);kt(n.TEXTURE_CUBE_MAP,x);let it;if(Kt){jt&&de&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Gt,Pt.width,Pt.height);for(let dt=0;dt<6;dt++){it=yt[dt].mipmaps;for(let Dt=0;Dt<it.length;Dt++){const At=it[Dt];x.format!==ci?Ht!==null?jt?W&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt,0,0,At.width,At.height,Ht,At.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt,Gt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt,0,0,At.width,At.height,Ht,Lt,At.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt,Gt,At.width,At.height,0,Ht,Lt,At.data)}}}else{if(it=x.mipmaps,jt&&de){it.length>0&&Tt++;const dt=L(yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Gt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(rt){jt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,yt[dt].width,yt[dt].height,Ht,Lt,yt[dt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Gt,yt[dt].width,yt[dt].height,0,Ht,Lt,yt[dt].data);for(let Dt=0;Dt<it.length;Dt++){const Yt=it[Dt].image[dt].image;jt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt+1,0,0,Yt.width,Yt.height,Ht,Lt,Yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt+1,Gt,Yt.width,Yt.height,0,Ht,Lt,Yt.data)}}else{jt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Ht,Lt,yt[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Gt,Ht,Lt,yt[dt]);for(let Dt=0;Dt<it.length;Dt++){const At=it[Dt];jt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt+1,0,0,Ht,Lt,At.image[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt+1,Gt,Ht,Lt,At.image[dt])}}}m(x)&&p(n.TEXTURE_CUBE_MAP),tt.__version=at.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function Et(M,x,k,J,at,tt){const Rt=o.convert(k.format,k.colorSpace),St=o.convert(k.type),gt=b(k.internalFormat,Rt,St,k.colorSpace),Kt=i.get(x),rt=i.get(k);if(rt.__renderTarget=x,!Kt.__hasExternalTextures){const yt=Math.max(1,x.width>>tt),Pt=Math.max(1,x.height>>tt);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,tt,gt,yt,Pt,x.depth,0,Rt,St,null):e.texImage2D(at,tt,gt,yt,Pt,0,Rt,St,null)}e.bindFramebuffer(n.FRAMEBUFFER,M),nt(x)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,at,rt.__webglTexture,0,xt(x)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,at,rt.__webglTexture,tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(M,x,k){if(n.bindRenderbuffer(n.RENDERBUFFER,M),x.depthBuffer){const J=x.depthTexture,at=J&&J.isDepthTexture?J.type:null,tt=y(x.stencilBuffer,at),Rt=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=xt(x);nt(x)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,tt,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,tt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,tt,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,M)}else{const J=x.textures;for(let at=0;at<J.length;at++){const tt=J[at],Rt=o.convert(tt.format,tt.colorSpace),St=o.convert(tt.type),gt=b(tt.internalFormat,Rt,St,tt.colorSpace),Kt=xt(x);k&&nt(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt,gt,x.width,x.height):nt(x)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Kt,gt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,gt,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function It(M,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,M),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(x.depthTexture);J.__renderTarget=x,(!J.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),q(x.depthTexture,0);const at=J.__webglTexture,tt=xt(x);if(x.depthTexture.format===Bo)nt(x)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(x.depthTexture.format===Jo)nt(x)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function $t(M){const x=i.get(M),k=M.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==M.depthTexture){const J=M.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),J){const at=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,J.removeEventListener("dispose",at)};J.addEventListener("dispose",at),x.__depthDisposeCallback=at}x.__boundDepthTexture=J}if(M.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");It(x.__webglFramebuffer,M)}else if(k){x.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[J]),x.__webglDepthbuffer[J]===void 0)x.__webglDepthbuffer[J]=n.createRenderbuffer(),mt(x.__webglDepthbuffer[J],M,!1);else{const at=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=x.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),mt(x.__webglDepthbuffer,M,!1);else{const J=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,at),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,at)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(M,x,k){const J=i.get(M);x!==void 0&&Et(J.__webglFramebuffer,M,M.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&$t(M)}function oe(M){const x=M.texture,k=i.get(M),J=i.get(x);M.addEventListener("dispose",C);const at=M.textures,tt=M.isWebGLCubeRenderTarget===!0,Rt=at.length>1;if(Rt||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=x.version,a.memory.textures++),tt){k.__webglFramebuffer=[];for(let St=0;St<6;St++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[St]=[];for(let gt=0;gt<x.mipmaps.length;gt++)k.__webglFramebuffer[St][gt]=n.createFramebuffer()}else k.__webglFramebuffer[St]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let St=0;St<x.mipmaps.length;St++)k.__webglFramebuffer[St]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let St=0,gt=at.length;St<gt;St++){const Kt=i.get(at[St]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=n.createTexture(),a.memory.textures++)}if(M.samples>0&&nt(M)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let St=0;St<at.length;St++){const gt=at[St];k.__webglColorRenderbuffer[St]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[St]);const Kt=o.convert(gt.format,gt.colorSpace),rt=o.convert(gt.type),yt=b(gt.internalFormat,Kt,rt,gt.colorSpace,M.isXRRenderTarget===!0),Pt=xt(M);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,yt,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,k.__webglColorRenderbuffer[St])}n.bindRenderbuffer(n.RENDERBUFFER,null),M.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(k.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),kt(n.TEXTURE_CUBE_MAP,x);for(let St=0;St<6;St++)if(x.mipmaps&&x.mipmaps.length>0)for(let gt=0;gt<x.mipmaps.length;gt++)Et(k.__webglFramebuffer[St][gt],M,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,gt);else Et(k.__webglFramebuffer[St],M,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);m(x)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let St=0,gt=at.length;St<gt;St++){const Kt=at[St],rt=i.get(Kt);e.bindTexture(n.TEXTURE_2D,rt.__webglTexture),kt(n.TEXTURE_2D,Kt),Et(k.__webglFramebuffer,M,Kt,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,0),m(Kt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let St=n.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(St=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,J.__webglTexture),kt(St,x),x.mipmaps&&x.mipmaps.length>0)for(let gt=0;gt<x.mipmaps.length;gt++)Et(k.__webglFramebuffer[gt],M,x,n.COLOR_ATTACHMENT0,St,gt);else Et(k.__webglFramebuffer,M,x,n.COLOR_ATTACHMENT0,St,0);m(x)&&p(St),e.unbindTexture()}M.depthBuffer&&$t(M)}function qt(M){const x=M.textures;for(let k=0,J=x.length;k<J;k++){const at=x[k];if(m(at)){const tt=_(M),Rt=i.get(at).__webglTexture;e.bindTexture(tt,Rt),p(tt),e.unbindTexture()}}}const ae=[],G=[];function Q(M){if(M.samples>0){if(nt(M)===!1){const x=M.textures,k=M.width,J=M.height;let at=n.COLOR_BUFFER_BIT;const tt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(M),St=x.length>1;if(St)for(let gt=0;gt<x.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let gt=0;gt<x.length;gt++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),St){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[gt]);const Kt=i.get(x[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Kt,0)}n.blitFramebuffer(0,0,k,J,0,0,k,J,at,n.NEAREST),l===!0&&(ae.length=0,G.length=0,ae.push(n.COLOR_ATTACHMENT0+gt),M.depthBuffer&&M.resolveDepthBuffer===!1&&(ae.push(tt),G.push(tt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ae))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),St)for(let gt=0;gt<x.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[gt]);const Kt=i.get(x[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,Kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){const x=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function xt(M){return Math.min(s.maxSamples,M.samples)}function nt(M){const x=i.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function _t(M){const x=a.render.frame;f.get(M)!==x&&(f.set(M,x),M.update())}function Ut(M,x){const k=M.colorSpace,J=M.format,at=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||k!==ca&&k!==as&&(ue.getTransfer(k)===ye?(J!==ci||at!==Wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function L(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=X,this.setTexture2D=q,this.setTexture2DArray=Y,this.setTexture3D=O,this.setTextureCube=F,this.rebindTextures=Bt,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=nt}function t2(n,t){function e(i,s=as){let o;const a=ue.getTransfer(s);if(i===Wi)return n.UNSIGNED_BYTE;if(i===Xu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ju)return n.UNSIGNED_SHORT_5_5_5_1;if(i===V0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===B0)return n.BYTE;if(i===H0)return n.SHORT;if(i===Ya)return n.UNSIGNED_SHORT;if(i===Wu)return n.INT;if(i===Gs)return n.UNSIGNED_INT;if(i===bi)return n.FLOAT;if(i===ur)return n.HALF_FLOAT;if(i===G0)return n.ALPHA;if(i===W0)return n.RGB;if(i===ci)return n.RGBA;if(i===X0)return n.LUMINANCE;if(i===j0)return n.LUMINANCE_ALPHA;if(i===Bo)return n.DEPTH_COMPONENT;if(i===Jo)return n.DEPTH_STENCIL;if(i===qu)return n.RED;if(i===Yu)return n.RED_INTEGER;if(i===q0)return n.RG;if(i===Zu)return n.RG_INTEGER;if(i===Ku)return n.RGBA_INTEGER;if(i===gl||i===vl||i===xl||i===_l)if(a===ye)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===gl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_l)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===gl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_l)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wf||i===Xf||i===jf||i===qf)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Wf)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xf)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jf)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qf)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yf||i===Zf||i===Kf)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Yf||i===Zf)return a===ye?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Kf)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Jf||i===Qf||i===tu||i===eu||i===nu||i===iu||i===su||i===ou||i===au||i===ru||i===lu||i===cu||i===fu||i===uu)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Jf)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qf)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tu)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===eu)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nu)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===iu)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===su)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ou)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===au)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ru)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lu)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cu)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fu)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uu)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yl||i===hu||i===du)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===yl)return a===ye?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===du)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Y0||i===pu||i===mu||i===gu)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===yl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===pu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mu)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ko?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class e2 extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class We extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const n2={type:"move"};class Jc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(n2)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new We;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const i2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s2=`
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

}`;class o2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new un,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Xe({vertexShader:i2,fragmentShader:s2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new so(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class a2 extends eo{constructor(t,e){super();const i=this;let s=null,o=1,a=null,r="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,g=null;const v=new o2,m=e.getContextAttributes();let p=null,_=null;const b=[],y=[],P=new Mt;let T=null;const C=new Pn;C.viewport=new ze;const A=new Pn;A.viewport=new ze;const E=[C,A],w=new e2;let U=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let st=b[et];return st===void 0&&(st=new Jc,b[et]=st),st.getTargetRaySpace()},this.getControllerGrip=function(et){let st=b[et];return st===void 0&&(st=new Jc,b[et]=st),st.getGripSpace()},this.getHand=function(et){let st=b[et];return st===void 0&&(st=new Jc,b[et]=st),st.getHandSpace()};function V(et){const st=y.indexOf(et.inputSource);if(st===-1)return;const Et=b[st];Et!==void 0&&(Et.update(et.inputSource,et.frame,c||a),Et.dispatchEvent({type:et.type,data:et.inputSource}))}function H(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",q);for(let et=0;et<b.length;et++){const st=y[et];st!==null&&(y[et]=null,b[et].disconnect(st))}U=null,X=null,v.reset(),t.setRenderTarget(p),d=null,h=null,u=null,s=null,_=null,Nt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){o=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){r=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",H),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ws(d.framebufferWidth,d.framebufferHeight,{format:ci,type:Wi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,Et=null,mt=null;m.depth&&(mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?Jo:Bo,Et=m.stencil?Ko:Gs);const It={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:o};u=new XRWebGLBinding(s,e),h=u.createProjectionLayer(It),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new Ws(h.textureWidth,h.textureHeight,{format:ci,type:Wi,depthTexture:new lm(h.textureWidth,h.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(r),Nt.setContext(s),Nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(et){for(let st=0;st<et.removed.length;st++){const Et=et.removed[st],mt=y.indexOf(Et);mt>=0&&(y[mt]=null,b[mt].disconnect(Et))}for(let st=0;st<et.added.length;st++){const Et=et.added[st];let mt=y.indexOf(Et);if(mt===-1){for(let $t=0;$t<b.length;$t++)if($t>=y.length){y.push(Et),mt=$t;break}else if(y[$t]===null){y[$t]=Et,mt=$t;break}if(mt===-1)break}const It=b[mt];It&&It.connect(Et)}}const Y=new D,O=new D;function F(et,st,Et){Y.setFromMatrixPosition(st.matrixWorld),O.setFromMatrixPosition(Et.matrixWorld);const mt=Y.distanceTo(O),It=st.projectionMatrix.elements,$t=Et.projectionMatrix.elements,Bt=It[14]/(It[10]-1),oe=It[14]/(It[10]+1),qt=(It[9]+1)/It[5],ae=(It[9]-1)/It[5],G=(It[8]-1)/It[0],Q=($t[8]+1)/$t[0],xt=Bt*G,nt=Bt*Q,_t=mt/(-G+Q),Ut=_t*-G;if(st.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Ut),et.translateZ(_t),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),It[10]===-1)et.projectionMatrix.copy(st.projectionMatrix),et.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const L=Bt+_t,M=oe+_t,x=xt-Ut,k=nt+(mt-Ut),J=qt*oe/M*L,at=ae*oe/M*L;et.projectionMatrix.makePerspective(x,k,J,at,L,M),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function ct(et,st){st===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(st.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let st=et.near,Et=et.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(Et=v.depthFar)),w.near=A.near=C.near=st,w.far=A.far=C.far=Et,(U!==w.near||X!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),U=w.near,X=w.far),C.layers.mask=et.layers.mask|2,A.layers.mask=et.layers.mask|4,w.layers.mask=C.layers.mask|A.layers.mask;const mt=et.parent,It=w.cameras;ct(w,mt);for(let $t=0;$t<It.length;$t++)ct(It[$t],mt);It.length===2?F(w,C,A):w.projectionMatrix.copy(C.projectionMatrix),K(et,w,mt)};function K(et,st,Et){Et===null?et.matrix.copy(st.matrixWorld):(et.matrix.copy(Et.matrixWorld),et.matrix.invert(),et.matrix.multiply(st.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(st.projectionMatrix),et.projectionMatrixInverse.copy(st.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=xu*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(et){l=et,h!==null&&(h.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let j=null;function kt(et,st){if(f=st.getViewerPose(c||a),g=st,f!==null){const Et=f.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let mt=!1;Et.length!==w.cameras.length&&(w.cameras.length=0,mt=!0);for(let $t=0;$t<Et.length;$t++){const Bt=Et[$t];let oe=null;if(d!==null)oe=d.getViewport(Bt);else{const ae=u.getViewSubImage(h,Bt);oe=ae.viewport,$t===0&&(t.setRenderTargetTextures(_,ae.colorTexture,h.ignoreDepthValues?void 0:ae.depthStencilTexture),t.setRenderTarget(_))}let qt=E[$t];qt===void 0&&(qt=new Pn,qt.layers.enable($t),qt.viewport=new ze,E[$t]=qt),qt.matrix.fromArray(Bt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Bt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(oe.x,oe.y,oe.width,oe.height),$t===0&&(w.matrix.copy(qt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),mt===!0&&w.cameras.push(qt)}const It=s.enabledFeatures;if(It&&It.includes("depth-sensing")){const $t=u.getDepthInformation(Et[0]);$t&&$t.isValid&&$t.texture&&v.init(t,$t,s.renderState)}}for(let Et=0;Et<b.length;Et++){const mt=y[Et],It=b[Et];mt!==null&&It!==void 0&&It.update(mt,st,c||a)}j&&j(et,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),g=null}const Nt=new am;Nt.setAnimationLoop(kt),this.setAnimationLoop=function(et){j=et},this.dispose=function(){}}}const Cs=new kn,r2=new Qt;function l2(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,im(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),u(m,p)):p.isMeshPhongMaterial?(o(m,p),f(m,p)):p.isMeshStandardMaterial?(o(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),v(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?l(m,p,_,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===vn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===vn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),b=_.envMap,y=_.envMapRotation;b&&(m.envMap.value=b,Cs.copy(y),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),m.envMapRotation.value.setFromMatrix4(r2.makeRotationFromEuler(Cs)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function c2(n,t,e,i){let s={},o={},a=[];const r=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){const y=b.program;i.uniformBlockBinding(_,y)}function c(_,b){let y=s[_.id];y===void 0&&(g(_),y=f(_),s[_.id]=y,_.addEventListener("dispose",m));const P=b.program;i.updateUBOMapping(_,P);const T=t.render.frame;o[_.id]!==T&&(h(_),o[_.id]=T)}function f(_){const b=u();_.__bindingPointIndex=b;const y=n.createBuffer(),P=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,P,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function u(){for(let _=0;_<r;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){const b=s[_.id],y=_.uniforms,P=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,C=y.length;T<C;T++){const A=Array.isArray(y[T])?y[T]:[y[T]];for(let E=0,w=A.length;E<w;E++){const U=A[E];if(d(U,T,E,P)===!0){const X=U.__offset,V=Array.isArray(U.value)?U.value:[U.value];let H=0;for(let q=0;q<V.length;q++){const Y=V[q],O=v(Y);typeof Y=="number"||typeof Y=="boolean"?(U.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,X+H,U.__data)):Y.isMatrix3?(U.__data[0]=Y.elements[0],U.__data[1]=Y.elements[1],U.__data[2]=Y.elements[2],U.__data[3]=0,U.__data[4]=Y.elements[3],U.__data[5]=Y.elements[4],U.__data[6]=Y.elements[5],U.__data[7]=0,U.__data[8]=Y.elements[6],U.__data[9]=Y.elements[7],U.__data[10]=Y.elements[8],U.__data[11]=0):(Y.toArray(U.__data,H),H+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,X,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,b,y,P){const T=_.value,C=b+"_"+y;if(P[C]===void 0)return typeof T=="number"||typeof T=="boolean"?P[C]=T:P[C]=T.clone(),!0;{const A=P[C];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return P[C]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function g(_){const b=_.uniforms;let y=0;const P=16;for(let C=0,A=b.length;C<A;C++){const E=Array.isArray(b[C])?b[C]:[b[C]];for(let w=0,U=E.length;w<U;w++){const X=E[w],V=Array.isArray(X.value)?X.value:[X.value];for(let H=0,q=V.length;H<q;H++){const Y=V[H],O=v(Y),F=y%P,ct=F%O.boundary,K=F+ct;y+=ct,K!==0&&P-K<O.storage&&(y+=P-K),X.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=y,y+=O.storage}}}const T=y%P;return T>0&&(y+=P-T),_.__size=y,_.__cache={},this}function v(_){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function m(_){const b=_.target;b.removeEventListener("dispose",m);const y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete o[b.id]}function p(){for(const _ in s)n.deleteBuffer(s[_]);a=[],s={},o={}}return{bind:l,update:c,dispose:p}}class f2{constructor(t={}){const{canvas:e=Qv(),context:i=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=fs,this.toneMappingExposure=1;const y=this;let P=!1,T=0,C=0,A=null,E=-1,w=null;const U=new ze,X=new ze;let V=null;const H=new zt(0);let q=0,Y=e.width,O=e.height,F=1,ct=null,K=null;const j=new ze(0,0,Y,O),kt=new ze(0,0,Y,O);let Nt=!1;const et=new eh;let st=!1,Et=!1;const mt=new Qt,It=new Qt,$t=new D,Bt=new ze,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function ae(){return A===null?F:1}let G=i;function Q(S,I){return e.getContext(S,I)}try{const S={alpha:!0,depth:s,stencil:o,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Vu}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",At,!1),G===null){const I="webgl2";if(G=Q(I,S),G===null)throw Q(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let xt,nt,_t,Ut,L,M,x,k,J,at,tt,Rt,St,gt,Kt,rt,yt,Pt,Ht,Lt,Gt,jt,de,W;function Tt(){xt=new my(G),xt.init(),jt=new t2(G,xt),nt=new cy(G,xt,t,jt),_t=new Kb(G,xt),nt.reverseDepthBuffer&&h&&_t.buffers.depth.setReversed(!0),Ut=new xy(G),L=new Nb,M=new Qb(G,xt,_t,L,nt,jt,Ut),x=new uy(y),k=new py(y),J=new Ex(G),de=new ry(G,J),at=new gy(G,J,Ut,de),tt=new yy(G,at,J,Ut),Ht=new _y(G,nt,M),rt=new fy(L),Rt=new kb(y,x,k,xt,nt,de,rt),St=new l2(y,L),gt=new Ob,Kt=new Gb(xt),Pt=new ay(y,x,k,_t,tt,d,l),yt=new Yb(y,tt,nt),W=new c2(G,Ut,nt,_t),Lt=new ly(G,xt,Ut),Gt=new vy(G,xt,Ut),Ut.programs=Rt.programs,y.capabilities=nt,y.extensions=xt,y.properties=L,y.renderLists=gt,y.shadowMap=yt,y.state=_t,y.info=Ut}Tt();const it=new a2(y,G);this.xr=it,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const S=xt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=xt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(S){S!==void 0&&(F=S,this.setSize(Y,O,!1))},this.getSize=function(S){return S.set(Y,O)},this.setSize=function(S,I,N=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=S,O=I,e.width=Math.floor(S*F),e.height=Math.floor(I*F),N===!0&&(e.style.width=S+"px",e.style.height=I+"px"),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set(Y*F,O*F).floor()},this.setDrawingBufferSize=function(S,I,N){Y=S,O=I,F=N,e.width=Math.floor(S*N),e.height=Math.floor(I*N),this.setViewport(0,0,S,I)},this.getCurrentViewport=function(S){return S.copy(U)},this.getViewport=function(S){return S.copy(j)},this.setViewport=function(S,I,N,$){S.isVector4?j.set(S.x,S.y,S.z,S.w):j.set(S,I,N,$),_t.viewport(U.copy(j).multiplyScalar(F).round())},this.getScissor=function(S){return S.copy(kt)},this.setScissor=function(S,I,N,$){S.isVector4?kt.set(S.x,S.y,S.z,S.w):kt.set(S,I,N,$),_t.scissor(X.copy(kt).multiplyScalar(F).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(S){_t.setScissorTest(Nt=S)},this.setOpaqueSort=function(S){ct=S},this.setTransparentSort=function(S){K=S},this.getClearColor=function(S){return S.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(S=!0,I=!0,N=!0){let $=0;if(S){let R=!1;if(A!==null){const Z=A.texture.format;R=Z===Ku||Z===Zu||Z===Yu}if(R){const Z=A.texture.type,ut=Z===Wi||Z===Gs||Z===Ya||Z===Ko||Z===Xu||Z===ju,bt=Pt.getClearColor(),wt=Pt.getClearAlpha(),Xt=bt.r,Zt=bt.g,Ot=bt.b;ut?(g[0]=Xt,g[1]=Zt,g[2]=Ot,g[3]=wt,G.clearBufferuiv(G.COLOR,0,g)):(v[0]=Xt,v[1]=Zt,v[2]=Ot,v[3]=wt,G.clearBufferiv(G.COLOR,0,v))}else $|=G.COLOR_BUFFER_BIT}I&&($|=G.DEPTH_BUFFER_BIT),N&&($|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),gt.dispose(),Kt.dispose(),L.dispose(),x.dispose(),k.dispose(),tt.dispose(),de.dispose(),W.dispose(),Rt.dispose(),it.dispose(),it.removeEventListener("sessionstart",bs),it.removeEventListener("sessionend",Ai),Tn.stop()};function dt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const S=Ut.autoReset,I=yt.enabled,N=yt.autoUpdate,$=yt.needsUpdate,R=yt.type;Tt(),Ut.autoReset=S,yt.enabled=I,yt.autoUpdate=N,yt.needsUpdate=$,yt.type=R}function At(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Yt(S){const I=S.target;I.removeEventListener("dispose",Yt),Ae(I)}function Ae(S){Qe(S),L.remove(S)}function Qe(S){const I=L.get(S).programs;I!==void 0&&(I.forEach(function(N){Rt.releaseProgram(N)}),S.isShaderMaterial&&Rt.releaseShaderCache(S))}this.renderBufferDirect=function(S,I,N,$,R,Z){I===null&&(I=oe);const ut=R.isMesh&&R.matrixWorld.determinant()<0,bt=ot(S,I,N,$,R);_t.setMaterial($,ut);let wt=N.index,Xt=1;if($.wireframe===!0){if(wt=at.getWireframeAttribute(N),wt===void 0)return;Xt=2}const Zt=N.drawRange,Ot=N.attributes.position;let me=Zt.start*Xt,Ee=(Zt.start+Zt.count)*Xt;Z!==null&&(me=Math.max(me,Z.start*Xt),Ee=Math.min(Ee,(Z.start+Z.count)*Xt)),wt!==null?(me=Math.max(me,0),Ee=Math.min(Ee,wt.count)):Ot!=null&&(me=Math.max(me,0),Ee=Math.min(Ee,Ot.count));const Re=Ee-me;if(Re<0||Re===1/0)return;de.setup(R,$,bt,N,wt);let yn,ve=Lt;if(wt!==null&&(yn=J.get(wt),ve=Gt,ve.setIndex(yn)),R.isMesh)$.wireframe===!0?(_t.setLineWidth($.wireframeLinewidth*ae()),ve.setMode(G.LINES)):ve.setMode(G.TRIANGLES);else if(R.isLine){let Vt=$.linewidth;Vt===void 0&&(Vt=1),_t.setLineWidth(Vt*ae()),R.isLineSegments?ve.setMode(G.LINES):R.isLineLoop?ve.setMode(G.LINE_LOOP):ve.setMode(G.LINE_STRIP)}else R.isPoints?ve.setMode(G.POINTS):R.isSprite&&ve.setMode(G.TRIANGLES);if(R.isBatchedMesh)if(R._multiDrawInstances!==null)ve.renderMultiDrawInstances(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount,R._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))ve.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{const Vt=R._multiDrawStarts,Ci=R._multiDrawCounts,xe=R._multiDrawCount,ei=wt?J.get(wt).bytesPerElement:1,ao=L.get($).currentProgram.getUniforms();for(let An=0;An<xe;An++)ao.setValue(G,"_gl_DrawID",An),ve.render(Vt[An]/ei,Ci[An])}else if(R.isInstancedMesh)ve.renderInstances(me,Re,R.count);else if(N.isInstancedBufferGeometry){const Vt=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Ci=Math.min(N.instanceCount,Vt);ve.renderInstances(me,Re,Ci)}else ve.render(me,Re)};function pe(S,I,N){S.transparent===!0&&S.side===Bn&&S.forceSinglePass===!1?(S.side=vn,S.needsUpdate=!0,Ms(S,I,N),S.side=ps,S.needsUpdate=!0,Ms(S,I,N),S.side=Bn):Ms(S,I,N)}this.compile=function(S,I,N=null){N===null&&(N=S),p=Kt.get(N),p.init(I),b.push(p),N.traverseVisible(function(R){R.isLight&&R.layers.test(I.layers)&&(p.pushLight(R),R.castShadow&&p.pushShadow(R))}),S!==N&&S.traverseVisible(function(R){R.isLight&&R.layers.test(I.layers)&&(p.pushLight(R),R.castShadow&&p.pushShadow(R))}),p.setupLights();const $=new Set;return S.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;const Z=R.material;if(Z)if(Array.isArray(Z))for(let ut=0;ut<Z.length;ut++){const bt=Z[ut];pe(bt,N,R),$.add(bt)}else pe(Z,N,R),$.add(Z)}),b.pop(),p=null,$},this.compileAsync=function(S,I,N=null){const $=this.compile(S,I,N);return new Promise(R=>{function Z(){if($.forEach(function(ut){L.get(ut).currentProgram.isReady()&&$.delete(ut)}),$.size===0){R(S);return}setTimeout(Z,10)}xt.get("KHR_parallel_shader_compile")!==null?Z():setTimeout(Z,10)})};let Ce=null;function Nn(S){Ce&&Ce(S)}function bs(){Tn.stop()}function Ai(){Tn.start()}const Tn=new am;Tn.setAnimationLoop(Nn),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(S){Ce=S,it.setAnimationLoop(S),S===null?Tn.stop():Tn.start()},it.addEventListener("sessionstart",bs),it.addEventListener("sessionend",Ai),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(I),I=it.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,I,A),p=Kt.get(S,b.length),p.init(I),b.push(p),It.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),et.setFromProjectionMatrix(It),Et=this.localClippingEnabled,st=rt.init(this.clippingPlanes,Et),m=gt.get(S,_.length),m.init(),_.push(m),it.enabled===!0&&it.isPresenting===!0){const Z=y.xr.getDepthSensingMesh();Z!==null&&xa(Z,I,-1/0,y.sortObjects)}xa(S,I,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ct,K),qt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,qt&&Pt.addToRenderList(m,S),this.info.render.frame++,st===!0&&rt.beginShadows();const N=p.state.shadowsArray;yt.render(N,S,I),st===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,R=m.transmissive;if(p.setupLights(),I.isArrayCamera){const Z=I.cameras;if(R.length>0)for(let ut=0,bt=Z.length;ut<bt;ut++){const wt=Z[ut];Sr($,R,S,wt)}qt&&Pt.render(S);for(let ut=0,bt=Z.length;ut<bt;ut++){const wt=Z[ut];_a(m,S,wt,wt.viewport)}}else R.length>0&&Sr($,R,S,I),qt&&Pt.render(S),_a(m,S,I);A!==null&&(M.updateMultisampleRenderTarget(A),M.updateRenderTargetMipmap(A)),S.isScene===!0&&S.onAfterRender(y,S,I),de.resetDefaultState(),E=-1,w=null,b.pop(),b.length>0?(p=b[b.length-1],st===!0&&rt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function xa(S,I,N,$){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)N=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||et.intersectsSprite(S)){$&&Bt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(It);const ut=tt.update(S),bt=S.material;bt.visible&&m.push(S,ut,bt,N,Bt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||et.intersectsObject(S))){const ut=tt.update(S),bt=S.material;if($&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Bt.copy(S.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Bt.copy(ut.boundingSphere.center)),Bt.applyMatrix4(S.matrixWorld).applyMatrix4(It)),Array.isArray(bt)){const wt=ut.groups;for(let Xt=0,Zt=wt.length;Xt<Zt;Xt++){const Ot=wt[Xt],me=bt[Ot.materialIndex];me&&me.visible&&m.push(S,ut,me,N,Bt.z,Ot)}}else bt.visible&&m.push(S,ut,bt,N,Bt.z,null)}}const Z=S.children;for(let ut=0,bt=Z.length;ut<bt;ut++)xa(Z[ut],I,N,$)}function _a(S,I,N,$){const R=S.opaque,Z=S.transmissive,ut=S.transparent;p.setupLightsView(N),st===!0&&rt.setGlobalState(y.clippingPlanes,N),$&&_t.viewport(U.copy($)),R.length>0&&oo(R,I,N),Z.length>0&&oo(Z,I,N),ut.length>0&&oo(ut,I,N),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Sr(S,I,N,$){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Ws(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?ur:Wi,minFilter:Us,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const Z=p.state.transmissionRenderTarget[$.id],ut=$.viewport||U;Z.setSize(ut.z,ut.w);const bt=y.getRenderTarget();y.setRenderTarget(Z),y.getClearColor(H),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),qt&&Pt.render(N);const wt=y.toneMapping;y.toneMapping=fs;const Xt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),st===!0&&rt.setGlobalState(y.clippingPlanes,$),oo(S,N,$),M.updateMultisampleRenderTarget(Z),M.updateRenderTargetMipmap(Z),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Ot=0,me=I.length;Ot<me;Ot++){const Ee=I[Ot],Re=Ee.object,yn=Ee.geometry,ve=Ee.material,Vt=Ee.group;if(ve.side===Bn&&Re.layers.test($.layers)){const Ci=ve.side;ve.side=vn,ve.needsUpdate=!0,wr(Re,N,$,yn,ve,Vt),ve.side=Ci,ve.needsUpdate=!0,Zt=!0}}Zt===!0&&(M.updateMultisampleRenderTarget(Z),M.updateRenderTargetMipmap(Z))}y.setRenderTarget(bt),y.setClearColor(H,q),Xt!==void 0&&($.viewport=Xt),y.toneMapping=wt}function oo(S,I,N){const $=I.isScene===!0?I.overrideMaterial:null;for(let R=0,Z=S.length;R<Z;R++){const ut=S[R],bt=ut.object,wt=ut.geometry,Xt=$===null?ut.material:$,Zt=ut.group;bt.layers.test(N.layers)&&wr(bt,I,N,wt,Xt,Zt)}}function wr(S,I,N,$,R,Z){S.onBeforeRender(y,I,N,$,R,Z),S.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),R.onBeforeRender(y,I,N,$,S,Z),R.transparent===!0&&R.side===Bn&&R.forceSinglePass===!1?(R.side=vn,R.needsUpdate=!0,y.renderBufferDirect(N,I,$,R,S,Z),R.side=ps,R.needsUpdate=!0,y.renderBufferDirect(N,I,$,R,S,Z),R.side=Bn):y.renderBufferDirect(N,I,$,R,S,Z),S.onAfterRender(y,I,N,$,R,Z)}function Ms(S,I,N){I.isScene!==!0&&(I=oe);const $=L.get(S),R=p.state.lights,Z=p.state.shadowsArray,ut=R.state.version,bt=Rt.getParameters(S,R.state,Z,I,N),wt=Rt.getProgramCacheKey(bt);let Xt=$.programs;$.environment=S.isMeshStandardMaterial?I.environment:null,$.fog=I.fog,$.envMap=(S.isMeshStandardMaterial?k:x).get(S.envMap||$.environment),$.envMapRotation=$.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,Xt===void 0&&(S.addEventListener("dispose",Yt),Xt=new Map,$.programs=Xt);let Zt=Xt.get(wt);if(Zt!==void 0){if($.currentProgram===Zt&&$.lightsStateVersion===ut)return z(S,bt),Zt}else bt.uniforms=Rt.getUniforms(S),S.onBeforeCompile(bt,y),Zt=Rt.acquireProgram(bt,wt),Xt.set(wt,Zt),$.uniforms=bt.uniforms;const Ot=$.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ot.clippingPlanes=rt.uniform),z(S,bt),$.needsLights=lt(S),$.lightsStateVersion=ut,$.needsLights&&(Ot.ambientLightColor.value=R.state.ambient,Ot.lightProbe.value=R.state.probe,Ot.directionalLights.value=R.state.directional,Ot.directionalLightShadows.value=R.state.directionalShadow,Ot.spotLights.value=R.state.spot,Ot.spotLightShadows.value=R.state.spotShadow,Ot.rectAreaLights.value=R.state.rectArea,Ot.ltc_1.value=R.state.rectAreaLTC1,Ot.ltc_2.value=R.state.rectAreaLTC2,Ot.pointLights.value=R.state.point,Ot.pointLightShadows.value=R.state.pointShadow,Ot.hemisphereLights.value=R.state.hemi,Ot.directionalShadowMap.value=R.state.directionalShadowMap,Ot.directionalShadowMatrix.value=R.state.directionalShadowMatrix,Ot.spotShadowMap.value=R.state.spotShadowMap,Ot.spotLightMatrix.value=R.state.spotLightMatrix,Ot.spotLightMap.value=R.state.spotLightMap,Ot.pointShadowMap.value=R.state.pointShadowMap,Ot.pointShadowMatrix.value=R.state.pointShadowMatrix),$.currentProgram=Zt,$.uniformsList=null,Zt}function ya(S){if(S.uniformsList===null){const I=S.currentProgram.getUniforms();S.uniformsList=Ml.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}function z(S,I){const N=L.get(S);N.outputColorSpace=I.outputColorSpace,N.batching=I.batching,N.batchingColor=I.batchingColor,N.instancing=I.instancing,N.instancingColor=I.instancingColor,N.instancingMorph=I.instancingMorph,N.skinning=I.skinning,N.morphTargets=I.morphTargets,N.morphNormals=I.morphNormals,N.morphColors=I.morphColors,N.morphTargetsCount=I.morphTargetsCount,N.numClippingPlanes=I.numClippingPlanes,N.numIntersection=I.numClipIntersection,N.vertexAlphas=I.vertexAlphas,N.vertexTangents=I.vertexTangents,N.toneMapping=I.toneMapping}function ot(S,I,N,$,R){I.isScene!==!0&&(I=oe),M.resetTextureUnits();const Z=I.fog,ut=$.isMeshStandardMaterial?I.environment:null,bt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ca,wt=($.isMeshStandardMaterial?k:x).get($.envMap||ut),Xt=$.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Zt=!!N.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ot=!!N.morphAttributes.position,me=!!N.morphAttributes.normal,Ee=!!N.morphAttributes.color;let Re=fs;$.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Re=y.toneMapping);const yn=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ve=yn!==void 0?yn.length:0,Vt=L.get($),Ci=p.state.lights;if(st===!0&&(Et===!0||S!==w)){const zn=S===w&&$.id===E;rt.setState($,S,zn)}let xe=!1;$.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Ci.state.version||Vt.outputColorSpace!==bt||R.isBatchedMesh&&Vt.batching===!1||!R.isBatchedMesh&&Vt.batching===!0||R.isBatchedMesh&&Vt.batchingColor===!0&&R.colorTexture===null||R.isBatchedMesh&&Vt.batchingColor===!1&&R.colorTexture!==null||R.isInstancedMesh&&Vt.instancing===!1||!R.isInstancedMesh&&Vt.instancing===!0||R.isSkinnedMesh&&Vt.skinning===!1||!R.isSkinnedMesh&&Vt.skinning===!0||R.isInstancedMesh&&Vt.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&Vt.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&Vt.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&Vt.instancingMorph===!1&&R.morphTexture!==null||Vt.envMap!==wt||$.fog===!0&&Vt.fog!==Z||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==rt.numPlanes||Vt.numIntersection!==rt.numIntersection)||Vt.vertexAlphas!==Xt||Vt.vertexTangents!==Zt||Vt.morphTargets!==Ot||Vt.morphNormals!==me||Vt.morphColors!==Ee||Vt.toneMapping!==Re||Vt.morphTargetsCount!==ve)&&(xe=!0):(xe=!0,Vt.__version=$.version);let ei=Vt.currentProgram;xe===!0&&(ei=Ms($,I,R));let ao=!1,An=!1,ba=!1;const Pe=ei.getUniforms(),pi=Vt.uniforms;if(_t.useProgram(ei.program)&&(ao=!0,An=!0,ba=!0),$.id!==E&&(E=$.id,An=!0),ao||w!==S){_t.buffers.depth.getReversed()?(mt.copy(S.projectionMatrix),ex(mt),nx(mt),Pe.setValue(G,"projectionMatrix",mt)):Pe.setValue(G,"projectionMatrix",S.projectionMatrix),Pe.setValue(G,"viewMatrix",S.matrixWorldInverse);const Zi=Pe.map.cameraPosition;Zi!==void 0&&Zi.setValue(G,$t.setFromMatrixPosition(S.matrixWorld)),nt.logarithmicDepthBuffer&&Pe.setValue(G,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Pe.setValue(G,"isOrthographic",S.isOrthographicCamera===!0),w!==S&&(w=S,An=!0,ba=!0)}if(R.isSkinnedMesh){Pe.setOptional(G,R,"bindMatrix"),Pe.setOptional(G,R,"bindMatrixInverse");const zn=R.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Pe.setValue(G,"boneTexture",zn.boneTexture,M))}R.isBatchedMesh&&(Pe.setOptional(G,R,"batchingTexture"),Pe.setValue(G,"batchingTexture",R._matricesTexture,M),Pe.setOptional(G,R,"batchingIdTexture"),Pe.setValue(G,"batchingIdTexture",R._indirectTexture,M),Pe.setOptional(G,R,"batchingColorTexture"),R._colorsTexture!==null&&Pe.setValue(G,"batchingColorTexture",R._colorsTexture,M));const Ma=N.morphAttributes;if((Ma.position!==void 0||Ma.normal!==void 0||Ma.color!==void 0)&&Ht.update(R,N,ei),(An||Vt.receiveShadow!==R.receiveShadow)&&(Vt.receiveShadow=R.receiveShadow,Pe.setValue(G,"receiveShadow",R.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(pi.envMap.value=wt,pi.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&I.environment!==null&&(pi.envMapIntensity.value=I.environmentIntensity),An&&(Pe.setValue(G,"toneMappingExposure",y.toneMappingExposure),Vt.needsLights&&pt(pi,ba),Z&&$.fog===!0&&St.refreshFogUniforms(pi,Z),St.refreshMaterialUniforms(pi,$,F,O,p.state.transmissionRenderTarget[S.id]),Ml.upload(G,ya(Vt),pi,M)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ml.upload(G,ya(Vt),pi,M),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Pe.setValue(G,"center",R.center),Pe.setValue(G,"modelViewMatrix",R.modelViewMatrix),Pe.setValue(G,"normalMatrix",R.normalMatrix),Pe.setValue(G,"modelMatrix",R.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const zn=$.uniformsGroups;for(let Zi=0,Ki=zn.length;Zi<Ki;Zi++){const jh=zn[Zi];W.update(jh,ei),W.bind(jh,ei)}}return ei}function pt(S,I){S.ambientLightColor.needsUpdate=I,S.lightProbe.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}function lt(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(S,I,N){L.get(S.texture).__webglTexture=I,L.get(S.depthTexture).__webglTexture=N;const $=L.get(S);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=N===void 0,$.__autoAllocateDepthBuffer||xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,I){const N=L.get(S);N.__webglFramebuffer=I,N.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(S,I=0,N=0){A=S,T=I,C=N;let $=!0,R=null,Z=!1,ut=!1;if(S){const wt=L.get(S);if(wt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(G.FRAMEBUFFER,null),$=!1;else if(wt.__webglFramebuffer===void 0)M.setupRenderTarget(S);else if(wt.__hasExternalTextures)M.rebindTextures(S,L.get(S.texture).__webglTexture,L.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ot=S.depthTexture;if(wt.__boundDepthTexture!==Ot){if(Ot!==null&&L.has(Ot)&&(S.width!==Ot.image.width||S.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(S)}}const Xt=S.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(ut=!0);const Zt=L.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Zt[I])?R=Zt[I][N]:R=Zt[I],Z=!0):S.samples>0&&M.useMultisampledRTT(S)===!1?R=L.get(S).__webglMultisampledFramebuffer:Array.isArray(Zt)?R=Zt[N]:R=Zt,U.copy(S.viewport),X.copy(S.scissor),V=S.scissorTest}else U.copy(j).multiplyScalar(F).floor(),X.copy(kt).multiplyScalar(F).floor(),V=Nt;if(_t.bindFramebuffer(G.FRAMEBUFFER,R)&&$&&_t.drawBuffers(S,R),_t.viewport(U),_t.scissor(X),_t.setScissorTest(V),Z){const wt=L.get(S.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+I,wt.__webglTexture,N)}else if(ut){const wt=L.get(S.texture),Xt=I||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,wt.__webglTexture,N||0,Xt)}E=-1},this.readRenderTargetPixels=function(S,I,N,$,R,Z,ut){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=L.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ut!==void 0&&(bt=bt[ut]),bt){_t.bindFramebuffer(G.FRAMEBUFFER,bt);try{const wt=S.texture,Xt=wt.format,Zt=wt.type;if(!nt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-$&&N>=0&&N<=S.height-R&&G.readPixels(I,N,$,R,jt.convert(Xt),jt.convert(Zt),Z)}finally{const wt=A!==null?L.get(A).__webglFramebuffer:null;_t.bindFramebuffer(G.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(S,I,N,$,R,Z,ut){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=L.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ut!==void 0&&(bt=bt[ut]),bt){const wt=S.texture,Xt=wt.format,Zt=wt.type;if(!nt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=S.width-$&&N>=0&&N<=S.height-R){_t.bindFramebuffer(G.FRAMEBUFFER,bt);const Ot=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ot),G.bufferData(G.PIXEL_PACK_BUFFER,Z.byteLength,G.STREAM_READ),G.readPixels(I,N,$,R,jt.convert(Xt),jt.convert(Zt),0);const me=A!==null?L.get(A).__webglFramebuffer:null;_t.bindFramebuffer(G.FRAMEBUFFER,me);const Ee=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await tx(G,Ee,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ot),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Z),G.deleteBuffer(Ot),G.deleteSync(Ee),Z}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,I=null,N=0){S.isTexture!==!0&&(Oa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,S=arguments[1]);const $=Math.pow(2,-N),R=Math.floor(S.image.width*$),Z=Math.floor(S.image.height*$),ut=I!==null?I.x:0,bt=I!==null?I.y:0;M.setTexture2D(S,0),G.copyTexSubImage2D(G.TEXTURE_2D,N,0,0,ut,bt,R,Z),_t.unbindTexture()},this.copyTextureToTexture=function(S,I,N=null,$=null,R=0){S.isTexture!==!0&&(Oa("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,S=arguments[1],I=arguments[2],R=arguments[3]||0,N=null);let Z,ut,bt,wt,Xt,Zt,Ot,me,Ee;const Re=S.isCompressedTexture?S.mipmaps[R]:S.image;N!==null?(Z=N.max.x-N.min.x,ut=N.max.y-N.min.y,bt=N.isBox3?N.max.z-N.min.z:1,wt=N.min.x,Xt=N.min.y,Zt=N.isBox3?N.min.z:0):(Z=Re.width,ut=Re.height,bt=Re.depth||1,wt=0,Xt=0,Zt=0),$!==null?(Ot=$.x,me=$.y,Ee=$.z):(Ot=0,me=0,Ee=0);const yn=jt.convert(I.format),ve=jt.convert(I.type);let Vt;I.isData3DTexture?(M.setTexture3D(I,0),Vt=G.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(M.setTexture2DArray(I,0),Vt=G.TEXTURE_2D_ARRAY):(M.setTexture2D(I,0),Vt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,I.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,I.unpackAlignment);const Ci=G.getParameter(G.UNPACK_ROW_LENGTH),xe=G.getParameter(G.UNPACK_IMAGE_HEIGHT),ei=G.getParameter(G.UNPACK_SKIP_PIXELS),ao=G.getParameter(G.UNPACK_SKIP_ROWS),An=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Re.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Re.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,wt),G.pixelStorei(G.UNPACK_SKIP_ROWS,Xt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Zt);const ba=S.isDataArrayTexture||S.isData3DTexture,Pe=I.isDataArrayTexture||I.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const pi=L.get(S),Ma=L.get(I),zn=L.get(pi.__renderTarget),Zi=L.get(Ma.__renderTarget);_t.bindFramebuffer(G.READ_FRAMEBUFFER,zn.__webglFramebuffer),_t.bindFramebuffer(G.DRAW_FRAMEBUFFER,Zi.__webglFramebuffer);for(let Ki=0;Ki<bt;Ki++)ba&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,L.get(S).__webglTexture,R,Zt+Ki),S.isDepthTexture?(Pe&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,L.get(I).__webglTexture,R,Ee+Ki),G.blitFramebuffer(wt,Xt,Z,ut,Ot,me,Z,ut,G.DEPTH_BUFFER_BIT,G.NEAREST)):Pe?G.copyTexSubImage3D(Vt,R,Ot,me,Ee+Ki,wt,Xt,Z,ut):G.copyTexSubImage2D(Vt,R,Ot,me,Ee+Ki,wt,Xt,Z,ut);_t.bindFramebuffer(G.READ_FRAMEBUFFER,null),_t.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Pe?S.isDataTexture||S.isData3DTexture?G.texSubImage3D(Vt,R,Ot,me,Ee,Z,ut,bt,yn,ve,Re.data):I.isCompressedArrayTexture?G.compressedTexSubImage3D(Vt,R,Ot,me,Ee,Z,ut,bt,yn,Re.data):G.texSubImage3D(Vt,R,Ot,me,Ee,Z,ut,bt,yn,ve,Re):S.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,R,Ot,me,Z,ut,yn,ve,Re.data):S.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,R,Ot,me,Re.width,Re.height,yn,Re.data):G.texSubImage2D(G.TEXTURE_2D,R,Ot,me,Z,ut,yn,ve,Re);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ci),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,xe),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ei),G.pixelStorei(G.UNPACK_SKIP_ROWS,ao),G.pixelStorei(G.UNPACK_SKIP_IMAGES,An),R===0&&I.generateMipmaps&&G.generateMipmap(Vt),_t.unbindTexture()},this.copyTextureToTexture3D=function(S,I,N=null,$=null,R=0){return S.isTexture!==!0&&(Oa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),N=arguments[0]||null,$=arguments[1]||null,S=arguments[2],I=arguments[3],R=arguments[4]||0),Oa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,I,N,$,R)},this.initRenderTarget=function(S){L.get(S).__webglFramebuffer===void 0&&M.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?M.setTextureCube(S,0):S.isData3DTexture?M.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?M.setTexture2DArray(S,0):M.setTexture2D(S,0),_t.unbindTexture()},this.resetState=function(){T=0,C=0,A=null,_t.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}class ih{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=i}clone(){return new ih(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class u2 extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class h2{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vu,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const hn=new D;class Il{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=_i(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=be(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_i(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_i(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_i(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_i(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),i=be(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array),o=be(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Il(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class sh extends qi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Mo;const Aa=new D,So=new D,wo=new D,Eo=new Mt,Ca=new Mt,dm=new Qt,Xr=new D,Ra=new D,jr=new D,Yd=new Mt,Qc=new Mt,Zd=new Mt;class pm extends Be{constructor(t=new sh){if(super(),this.isSprite=!0,this.type="Sprite",Mo===void 0){Mo=new fe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new h2(e,5);Mo.setIndex([0,1,2,0,2,3]),Mo.setAttribute("position",new Il(i,3,0,!1)),Mo.setAttribute("uv",new Il(i,2,3,!1))}this.geometry=Mo,this.material=t,this.center=new Mt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),So.setFromMatrixScale(this.matrixWorld),dm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),wo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&So.multiplyScalar(-wo.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const a=this.center;qr(Xr.set(-.5,-.5,0),wo,a,So,s,o),qr(Ra.set(.5,-.5,0),wo,a,So,s,o),qr(jr.set(.5,.5,0),wo,a,So,s,o),Yd.set(0,0),Qc.set(1,0),Zd.set(1,1);let r=t.ray.intersectTriangle(Xr,Ra,jr,!1,Aa);if(r===null&&(qr(Ra.set(-.5,.5,0),wo,a,So,s,o),Qc.set(0,1),r=t.ray.intersectTriangle(Xr,jr,Ra,!1,Aa),r===null))return;const l=t.ray.origin.distanceTo(Aa);l<t.near||l>t.far||e.push({distance:l,point:Aa.clone(),uv:Hn.getInterpolation(Aa,Xr,Ra,jr,Yd,Qc,Zd,new Mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function qr(n,t,e,i,s,o){Eo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ca.x=o*Eo.x-s*Eo.y,Ca.y=s*Eo.x+o*Eo.y):Ca.copy(Eo),n.copy(t),n.x+=Ca.x,n.y+=Ca.y,n.applyMatrix4(dm)}class d2 extends un{constructor(t=null,e=1,i=1,s,o,a,r,l,c=In,f=In,u,h){super(null,a,r,l,c,f,s,o,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ul extends ne{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const To=new Qt,Kd=new Qt,Yr=[],Jd=new no,p2=new Qt,Pa=new le,La=new io;class Si extends le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ul(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,p2)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new no),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,To),Jd.copy(t.boundingBox).applyMatrix4(To),this.boundingBox.union(Jd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new io),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,To),La.copy(t.boundingSphere).applyMatrix4(To),this.boundingSphere.union(La)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,a=t*o+1;for(let r=0;r<i.length;r++)i[r]=s[a+r]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Pa.geometry=this.geometry,Pa.material=this.material,Pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(i),t.ray.intersectsSphere(La)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,To),Kd.multiplyMatrices(i,To),Pa.matrixWorld=Kd,Pa.raycast(t,Yr);for(let a=0,r=Yr.length;a<r;a++){const l=Yr[a];l.instanceId=o,l.object=this,e.push(l)}Yr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ul(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new d2(new Float32Array(s*this.count),s,this.count,qu,bi));const o=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const r=this.geometry.morphTargetsRelative?1:1-a,l=s*t;o[l]=r,o.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class mm extends qi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const kl=new D,Nl=new D,Qd=new Qt,Da=new hr,Zr=new io,tf=new D,tp=new D;class gm extends Be{constructor(t=new fe,e=new mm){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)kl.fromBufferAttribute(e,s-1),Nl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=kl.distanceTo(Nl);t.setAttribute("lineDistance",new te(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zr.copy(i.boundingSphere),Zr.applyMatrix4(s),Zr.radius+=o,t.ray.intersectsSphere(Zr)===!1)return;Qd.copy(s).invert(),Da.copy(t.ray).applyMatrix4(Qd);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,f=i.index,h=i.attributes.position;if(f!==null){const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){const p=f.getX(v),_=f.getX(v+1),b=Kr(this,t,Da,l,p,_);b&&e.push(b)}if(this.isLineLoop){const v=f.getX(g-1),m=f.getX(d),p=Kr(this,t,Da,l,v,m);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){const p=Kr(this,t,Da,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=Kr(this,t,Da,l,g-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function Kr(n,t,e,i,s,o){const a=n.geometry.attributes.position;if(kl.fromBufferAttribute(a,s),Nl.fromBufferAttribute(a,o),e.distanceSqToSegment(kl,Nl,tf,tp)>i)return;tf.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(tf);if(!(l<t.near||l>t.far))return{distance:l,point:tp.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const ep=new D,np=new D;class m2 extends gm{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)ep.fromBufferAttribute(e,s),np.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ep.distanceTo(np);t.setAttribute("lineDistance",new te(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class nc extends qi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ip=new Qt,yu=new hr,Jr=new io,Qr=new D;class ua extends Be{constructor(t=new fe,e=new nc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jr.copy(i.boundingSphere),Jr.applyMatrix4(s),Jr.radius+=o,t.ray.intersectsSphere(Jr)===!1)return;ip.copy(s).invert(),yu.copy(t.ray).applyMatrix4(ip);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=i.index,u=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=h,v=d;g<v;g++){const m=c.getX(g);Qr.fromBufferAttribute(u,m),sp(Qr,m,l,s,t,e,this)}}else{const h=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=h,v=d;g<v;g++)Qr.fromBufferAttribute(u,g),sp(Qr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function sp(n,t,e,i,s,o,a){const r=yu.distanceSqToPoint(n);if(r<e){const l=new D;yu.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ha extends un{constructor(t,e,i,s,o,a,r,l,c){super(t,e,i,s,o,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ti{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const o=i.length;let a;e?a=e:a=t*i[o-1];let r=0,l=o-1,c;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),c=i[s]-a,c<0)r=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(o-1);const f=i[s],h=i[s+1]-f,d=(a-f)/h;return(s+d)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const a=this.getPoint(s),r=this.getPoint(o),l=e||(a.isVector2?new Mt:new D);return l.copy(r).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new D,s=[],o=[],a=[],r=new D,l=new Qt;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new D)}o[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const f=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),h<=c&&i.set(0,0,1),r.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],r),a[0].crossVectors(s[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),a[d]=a[d-1].clone(),r.crossVectors(s[d-1],s[d]),r.length()>Number.EPSILON){r.normalize();const g=Math.acos(sn(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(l.makeRotationAxis(r,g))}a[d].crossVectors(s[d],o[d])}if(e===!0){let d=Math.acos(sn(o[0].dot(o[t]),-1,1));d/=t,s[0].dot(r.crossVectors(o[0],o[t]))>0&&(d=-d);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class oh extends Ti{constructor(t=0,e=0,i=1,s=1,o=0,a=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=r,this.aRotation=l}getPoint(t,e=new Mt){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(a?o=0:o=s),this.aClockwise===!0&&!a&&(o===s?o=-s:o=o-s);const r=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*f-d*u+this.aX,c=h*u+d*f+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class g2 extends oh{constructor(t,e,i,s,o,a){super(t,e,i,i,s,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ah(){let n=0,t=0,e=0,i=0;function s(o,a,r,l){n=o,t=r,e=-3*o+3*a-2*r-l,i=2*o-2*a+r+l}return{initCatmullRom:function(o,a,r,l,c){s(a,r,c*(r-o),c*(l-a))},initNonuniformCatmullRom:function(o,a,r,l,c,f,u){let h=(a-o)/c-(r-o)/(c+f)+(r-a)/f,d=(r-a)/f-(l-a)/(f+u)+(l-r)/u;h*=f,d*=f,s(a,r,h,d)},calc:function(o){const a=o*o,r=a*o;return n+t*o+e*a+i*r}}}const tl=new D,ef=new ah,nf=new ah,sf=new ah;class v2 extends Ti{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){const i=e,s=this.points,o=s.length,a=(o-(this.closed?0:1))*t;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:l===0&&r===o-1&&(r=o-2,l=1);let c,f;this.closed||r>0?c=s[(r-1)%o]:(tl.subVectors(s[0],s[1]).add(s[0]),c=tl);const u=s[r%o],h=s[(r+1)%o];if(this.closed||r+2<o?f=s[(r+2)%o]:(tl.subVectors(s[o-1],s[o-2]).add(s[o-1]),f=tl),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(f),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ef.initNonuniformCatmullRom(c.x,u.x,h.x,f.x,g,v,m),nf.initNonuniformCatmullRom(c.y,u.y,h.y,f.y,g,v,m),sf.initNonuniformCatmullRom(c.z,u.z,h.z,f.z,g,v,m)}else this.curveType==="catmullrom"&&(ef.initCatmullRom(c.x,u.x,h.x,f.x,this.tension),nf.initCatmullRom(c.y,u.y,h.y,f.y,this.tension),sf.initCatmullRom(c.z,u.z,h.z,f.z,this.tension));return i.set(ef.calc(l),nf.calc(l),sf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function op(n,t,e,i,s){const o=(i-t)*.5,a=(s-e)*.5,r=n*n,l=n*r;return(2*e-2*i+o+a)*l+(-3*e+3*i-2*o-a)*r+o*n+e}function x2(n,t){const e=1-n;return e*e*t}function _2(n,t){return 2*(1-n)*n*t}function y2(n,t){return n*n*t}function Ga(n,t,e,i){return x2(n,t)+_2(n,e)+y2(n,i)}function b2(n,t){const e=1-n;return e*e*e*t}function M2(n,t){const e=1-n;return 3*e*e*n*t}function S2(n,t){return 3*(1-n)*n*n*t}function w2(n,t){return n*n*n*t}function Wa(n,t,e,i,s){return b2(n,t)+M2(n,e)+S2(n,i)+w2(n,s)}class vm extends Ti{constructor(t=new Mt,e=new Mt,i=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Mt){const i=e,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return i.set(Wa(t,s.x,o.x,a.x,r.x),Wa(t,s.y,o.y,a.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class E2 extends Ti{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){const i=e,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return i.set(Wa(t,s.x,o.x,a.x,r.x),Wa(t,s.y,o.y,a.y,r.y),Wa(t,s.z,o.z,a.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xm extends Ti{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class T2 extends Ti{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _m extends Ti{constructor(t=new Mt,e=new Mt,i=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Mt){const i=e,s=this.v0,o=this.v1,a=this.v2;return i.set(Ga(t,s.x,o.x,a.x),Ga(t,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rh extends Ti{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){const i=e,s=this.v0,o=this.v1,a=this.v2;return i.set(Ga(t,s.x,o.x,a.x),Ga(t,s.y,o.y,a.y),Ga(t,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ym extends Ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){const i=e,s=this.points,o=(s.length-1)*t,a=Math.floor(o),r=o-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(op(r,l.x,c.x,f.x,u.x),op(r,l.y,c.y,f.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}}var bu=Object.freeze({__proto__:null,ArcCurve:g2,CatmullRomCurve3:v2,CubicBezierCurve:vm,CubicBezierCurve3:E2,EllipseCurve:oh,LineCurve:xm,LineCurve3:T2,QuadraticBezierCurve:_m,QuadraticBezierCurve3:rh,SplineCurve:ym});class A2 extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bu[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const a=s[o]-i,r=this.curves[o],l=r.getLength(),c=l===0?0:1-a/l;return r.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const a=o[s],r=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(r);for(let c=0;c<l.length;c++){const f=l[c];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new bu[s.type]().fromJSON(s))}return this}}class ap extends A2{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new xm(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new _m(this.currentPoint.clone(),new Mt(t,e),new Mt(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,a){const r=new vm(this.currentPoint.clone(),new Mt(t,e),new Mt(i,s),new Mt(o,a));return this.curves.push(r),this.currentPoint.set(o,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new ym(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,a){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+r,e+l,i,s,o,a),this}absarc(t,e,i,s,o,a){return this.absellipse(t,e,i,i,s,o,a),this}ellipse(t,e,i,s,o,a,r,l){const c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,i,s,o,a,r,l),this}absellipse(t,e,i,s,o,a,r,l){const c=new oh(t,e,i,s,o,a,r,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Yi extends fe{constructor(t=1,e=1,i=1,s=32,o=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const f=[],u=[],h=[],d=[];let g=0;const v=[],m=i/2;let p=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2));function _(){const y=new D,P=new D;let T=0;const C=(e-t)/i;for(let A=0;A<=o;A++){const E=[],w=A/o,U=w*(e-t)+t;for(let X=0;X<=s;X++){const V=X/s,H=V*l+r,q=Math.sin(H),Y=Math.cos(H);P.x=U*q,P.y=-w*i+m,P.z=U*Y,u.push(P.x,P.y,P.z),y.set(q,C,Y).normalize(),h.push(y.x,y.y,y.z),d.push(V,1-w),E.push(g++)}v.push(E)}for(let A=0;A<s;A++)for(let E=0;E<o;E++){const w=v[E][A],U=v[E+1][A],X=v[E+1][A+1],V=v[E][A+1];(t>0||E!==0)&&(f.push(w,U,V),T+=3),(e>0||E!==o-1)&&(f.push(U,X,V),T+=3)}c.addGroup(p,T,0),p+=T}function b(y){const P=g,T=new Mt,C=new D;let A=0;const E=y===!0?t:e,w=y===!0?1:-1;for(let X=1;X<=s;X++)u.push(0,m*w,0),h.push(0,w,0),d.push(.5,.5),g++;const U=g;for(let X=0;X<=s;X++){const H=X/s*l+r,q=Math.cos(H),Y=Math.sin(H);C.x=E*Y,C.y=m*w,C.z=E*q,u.push(C.x,C.y,C.z),h.push(0,w,0),T.x=q*.5+.5,T.y=Y*.5*w+.5,d.push(T.x,T.y),g++}for(let X=0;X<s;X++){const V=P+X,H=U+X;y===!0?f.push(H,H+1,V):f.push(H+1,H,V),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class lh extends Yi{constructor(t=1,e=1,i=32,s=1,o=!1,a=0,r=Math.PI*2){super(0,t,e,i,s,o,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(t){return new lh(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ic extends fe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],a=[];r(s),c(i),f(),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(o.slice(),3)),this.setAttribute("uv",new te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(_){const b=new D,y=new D,P=new D;for(let T=0;T<e.length;T+=3)d(e[T+0],b),d(e[T+1],y),d(e[T+2],P),l(b,y,P,_)}function l(_,b,y,P){const T=P+1,C=[];for(let A=0;A<=T;A++){C[A]=[];const E=_.clone().lerp(y,A/T),w=b.clone().lerp(y,A/T),U=T-A;for(let X=0;X<=U;X++)X===0&&A===T?C[A][X]=E:C[A][X]=E.clone().lerp(w,X/U)}for(let A=0;A<T;A++)for(let E=0;E<2*(T-A)-1;E++){const w=Math.floor(E/2);E%2===0?(h(C[A][w+1]),h(C[A+1][w]),h(C[A][w])):(h(C[A][w+1]),h(C[A+1][w+1]),h(C[A+1][w]))}}function c(_){const b=new D;for(let y=0;y<o.length;y+=3)b.x=o[y+0],b.y=o[y+1],b.z=o[y+2],b.normalize().multiplyScalar(_),o[y+0]=b.x,o[y+1]=b.y,o[y+2]=b.z}function f(){const _=new D;for(let b=0;b<o.length;b+=3){_.x=o[b+0],_.y=o[b+1],_.z=o[b+2];const y=m(_)/2/Math.PI+.5,P=p(_)/Math.PI+.5;a.push(y,1-P)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){const b=a[_+0],y=a[_+2],P=a[_+4],T=Math.max(b,y,P),C=Math.min(b,y,P);T>.9&&C<.1&&(b<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),P<.2&&(a[_+4]+=1))}}function h(_){o.push(_.x,_.y,_.z)}function d(_,b){const y=_*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function g(){const _=new D,b=new D,y=new D,P=new D,T=new Mt,C=new Mt,A=new Mt;for(let E=0,w=0;E<o.length;E+=9,w+=6){_.set(o[E+0],o[E+1],o[E+2]),b.set(o[E+3],o[E+4],o[E+5]),y.set(o[E+6],o[E+7],o[E+8]),T.set(a[w+0],a[w+1]),C.set(a[w+2],a[w+3]),A.set(a[w+4],a[w+5]),P.copy(_).add(b).add(y).divideScalar(3);const U=m(P);v(T,w+0,_,U),v(C,w+2,b,U),v(A,w+4,y,U)}}function v(_,b,y,P){P<0&&_.x===1&&(a[b]=_.x-1),y.x===0&&y.z===0&&(a[b]=P/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ic(t.vertices,t.indices,t.radius,t.details)}}class bm extends ap{constructor(t){super(t),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new ap().fromJSON(s))}return this}}const C2={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let o=Mm(n,0,s,e,!0);const a=[];if(!o||o.next===o.prev)return a;let r,l,c,f,u,h,d;if(i&&(o=I2(n,t,o,e)),n.length>80*e){r=c=n[0],l=f=n[1];for(let g=e;g<s;g+=e)u=n[g],h=n[g+1],u<r&&(r=u),h<l&&(l=h),u>c&&(c=u),h>f&&(f=h);d=Math.max(c-r,f-l),d=d!==0?32767/d:0}return Za(o,a,e,r,l,d,0),a}};function Mm(n,t,e,i,s){let o,a;if(s===G2(n,t,e,i)>0)for(o=t;o<e;o+=i)a=rp(o,n[o],n[o+1],a);else for(o=e-i;o>=t;o-=i)a=rp(o,n[o],n[o+1],a);return a&&sc(a,a.next)&&(Ja(a),a=a.next),a}function Xs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(sc(e,e.next)||ke(e.prev,e,e.next)===0)){if(Ja(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Za(n,t,e,i,s,o,a){if(!n)return;!a&&o&&O2(n,i,s,o);let r=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,o?P2(n,i,s,o):R2(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Ja(n),n=c.next,r=c.next;continue}if(n=c,n===r){a?a===1?(n=L2(Xs(n),t,e),Za(n,t,e,i,s,o,2)):a===2&&D2(n,t,e,i,s,o):Za(Xs(n),t,e,i,s,o,1);break}}}function R2(n){const t=n.prev,e=n,i=n.next;if(ke(t,e,i)>=0)return!1;const s=t.x,o=e.x,a=i.x,r=t.y,l=e.y,c=i.y,f=s<o?s<a?s:a:o<a?o:a,u=r<l?r<c?r:c:l<c?l:c,h=s>o?s>a?s:a:o>a?o:a,d=r>l?r>c?r:c:l>c?l:c;let g=i.next;for(;g!==t;){if(g.x>=f&&g.x<=h&&g.y>=u&&g.y<=d&&No(s,r,o,l,a,c,g.x,g.y)&&ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function P2(n,t,e,i){const s=n.prev,o=n,a=n.next;if(ke(s,o,a)>=0)return!1;const r=s.x,l=o.x,c=a.x,f=s.y,u=o.y,h=a.y,d=r<l?r<c?r:c:l<c?l:c,g=f<u?f<h?f:h:u<h?u:h,v=r>l?r>c?r:c:l>c?l:c,m=f>u?f>h?f:h:u>h?u:h,p=Mu(d,g,t,e,i),_=Mu(v,m,t,e,i);let b=n.prevZ,y=n.nextZ;for(;b&&b.z>=p&&y&&y.z<=_;){if(b.x>=d&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&No(r,f,l,u,c,h,b.x,b.y)&&ke(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&No(r,f,l,u,c,h,y.x,y.y)&&ke(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&No(r,f,l,u,c,h,b.x,b.y)&&ke(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&No(r,f,l,u,c,h,y.x,y.y)&&ke(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function L2(n,t,e){let i=n;do{const s=i.prev,o=i.next.next;!sc(s,o)&&Sm(s,i,i.next,o)&&Ka(s,o)&&Ka(o,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(o.i/e|0),Ja(i),Ja(i.next),i=n=o),i=i.next}while(i!==n);return Xs(i)}function D2(n,t,e,i,s,o){let a=n;do{let r=a.next.next;for(;r!==a.prev;){if(a.i!==r.i&&B2(a,r)){let l=wm(a,r);a=Xs(a,a.next),l=Xs(l,l.next),Za(a,t,e,i,s,o,0),Za(l,t,e,i,s,o,0);return}r=r.next}a=a.next}while(a!==n)}function I2(n,t,e,i){const s=[];let o,a,r,l,c;for(o=0,a=t.length;o<a;o++)r=t[o]*i,l=o<a-1?t[o+1]*i:n.length,c=Mm(n,r,l,i,!1),c===c.next&&(c.steiner=!0),s.push($2(c));for(s.sort(U2),o=0;o<s.length;o++)e=k2(s[o],e);return e}function U2(n,t){return n.x-t.x}function k2(n,t){const e=N2(n,t);if(!e)return t;const i=wm(e,n);return Xs(i,i.next),Xs(e,e.next)}function N2(n,t){let e=t,i=-1/0,s;const o=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const h=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=o&&h>i&&(i=h,s=e.x<e.next.x?e:e.next,h===o))return s}e=e.next}while(e!==t);if(!s)return null;const r=s,l=s.x,c=s.y;let f=1/0,u;e=s;do o>=e.x&&e.x>=l&&o!==e.x&&No(a<c?o:i,a,l,c,a<c?i:o,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(o-e.x),Ka(e,n)&&(u<f||u===f&&(e.x>s.x||e.x===s.x&&z2(s,e)))&&(s=e,f=u)),e=e.next;while(e!==r);return s}function z2(n,t){return ke(n.prev,n,t.prev)<0&&ke(t.next,n,n.next)<0}function O2(n,t,e,i){let s=n;do s.z===0&&(s.z=Mu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,F2(s)}function F2(n){let t,e,i,s,o,a,r,l,c=1;do{for(e=n,n=null,o=null,a=0;e;){for(a++,i=e,r=0,t=0;t<c&&(r++,i=i.nextZ,!!i);t++);for(l=c;r>0||l>0&&i;)r!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,r--):(s=i,i=i.nextZ,l--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;e=i}o.nextZ=null,c*=2}while(a>1);return n}function Mu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function $2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function No(n,t,e,i,s,o,a,r){return(s-a)*(t-r)>=(n-a)*(o-r)&&(n-a)*(i-r)>=(e-a)*(t-r)&&(e-a)*(o-r)>=(s-a)*(i-r)}function B2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!H2(n,t)&&(Ka(n,t)&&Ka(t,n)&&V2(n,t)&&(ke(n.prev,n,t.prev)||ke(n,t.prev,t))||sc(n,t)&&ke(n.prev,n,n.next)>0&&ke(t.prev,t,t.next)>0)}function ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function sc(n,t){return n.x===t.x&&n.y===t.y}function Sm(n,t,e,i){const s=nl(ke(n,t,e)),o=nl(ke(n,t,i)),a=nl(ke(e,i,n)),r=nl(ke(e,i,t));return!!(s!==o&&a!==r||s===0&&el(n,e,t)||o===0&&el(n,i,t)||a===0&&el(e,n,i)||r===0&&el(e,t,i))}function el(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function nl(n){return n>0?1:n<0?-1:0}function H2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Sm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ka(n,t){return ke(n.prev,n,n.next)<0?ke(n,t,n.next)>=0&&ke(n,n.prev,t)>=0:ke(n,t,n.prev)<0||ke(n,n.next,t)<0}function V2(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function wm(n,t){const e=new Su(n.i,n.x,n.y),i=new Su(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function rp(n,t,e,i){const s=new Su(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ja(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Su(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function G2(n,t,e,i){let s=0;for(let o=t,a=e-i;o<e;o+=i)s+=(n[a]-n[o])*(n[o+1]+n[a+1]),a=o;return s}class Vo{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return Vo.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];lp(t),cp(i,t);let a=t.length;e.forEach(lp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,cp(i,e[l]);const r=C2.triangulate(i,s);for(let l=0;l<r.length;l+=3)o.push(r.slice(l,l+3));return o}}function lp(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function cp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class oc extends ic{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new oc(t.radius,t.detail)}}class ch extends ic{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ch(t.radius,t.detail)}}class fh extends fe{constructor(t=.5,e=1,i=32,s=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const r=[],l=[],c=[],f=[];let u=t;const h=(e-t)/s,d=new D,g=new Mt;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const p=o+m/i*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,f.push(g.x,g.y)}u+=h}for(let v=0;v<s;v++){const m=v*(i+1);for(let p=0;p<i;p++){const _=p+m,b=_,y=_+i+1,P=_+i+2,T=_+1;r.push(b,y,T),r.push(y,P,T)}}this.setIndex(r),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fh(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class uh extends fe{constructor(t=new bm([new Mt(0,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],o=[],a=[];let r=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(r,l,f),r+=l,l=0;this.setIndex(i),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(a,2));function c(f){const u=s.length/3,h=f.extractPoints(e);let d=h.shape;const g=h.holes;Vo.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const _=g[m];Vo.isClockWise(_)===!0&&(g[m]=_.reverse())}const v=Vo.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const _=g[m];d=d.concat(_)}for(let m=0,p=d.length;m<p;m++){const _=d[m];s.push(_.x,_.y,0),o.push(0,0,1),a.push(_.x,_.y)}for(let m=0,p=v.length;m<p;m++){const _=v[m],b=_[0]+u,y=_[1]+u,P=_[2]+u;i.push(b,y,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return W2(e,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];i.push(a)}return new uh(i,t.curveSegments)}}function W2(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class ac extends fe{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+r,Math.PI);let c=0;const f=[],u=new D,h=new D,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const _=[],b=p/i;let y=0;p===0&&a===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){const T=P/e;u.x=-t*Math.cos(s+T*o)*Math.sin(a+b*r),u.y=t*Math.cos(a+b*r),u.z=t*Math.sin(s+T*o)*Math.sin(a+b*r),g.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),m.push(T+y,1-b),_.push(c++)}f.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){const b=f[p][_+1],y=f[p][_],P=f[p+1][_],T=f[p+1][_+1];(p!==0||a>0)&&d.push(b,y,T),(p!==i-1||l<Math.PI)&&d.push(y,P,T)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ac(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class zl extends fe{constructor(t=new rh(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:o};const a=t.computeFrenetFrames(e,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const r=new D,l=new D,c=new Mt;let f=new D;const u=[],h=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2));function v(){for(let b=0;b<e;b++)m(b);m(o===!1?e:0),_(),p()}function m(b){f=t.getPointAt(b/e,f);const y=a.normals[b],P=a.binormals[b];for(let T=0;T<=s;T++){const C=T/s*Math.PI*2,A=Math.sin(C),E=-Math.cos(C);l.x=E*y.x+A*P.x,l.y=E*y.y+A*P.y,l.z=E*y.z+A*P.z,l.normalize(),h.push(l.x,l.y,l.z),r.x=f.x+i*l.x,r.y=f.y+i*l.y,r.z=f.z+i*l.z,u.push(r.x,r.y,r.z)}}function p(){for(let b=1;b<=e;b++)for(let y=1;y<=s;y++){const P=(s+1)*(b-1)+(y-1),T=(s+1)*b+(y-1),C=(s+1)*b+y,A=(s+1)*(b-1)+y;g.push(P,T,A),g.push(T,C,A)}}function _(){for(let b=0;b<=e;b++)for(let y=0;y<=s;y++)c.x=b/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new zl(new bu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Qa extends qi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ju,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class hh extends qi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ju,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class X2 extends mm{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}class Em extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class j2 extends Em{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const of=new Qt,fp=new D,up=new D;class q2{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eh,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;fp.setFromMatrixPosition(t.matrixWorld),e.position.copy(fp),up.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(up),e.updateMatrixWorld(),of.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(of),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(of)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Y2 extends q2{constructor(){super(new rm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Z2 extends Em{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new Y2}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class K2{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=hp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=hp();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function hp(){return performance.now()}const dp=new Qt;class J2{constructor(t,e,i=0,s=1/0){this.ray=new hr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Qu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return dp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dp),this}intersectObject(t,e=!0,i=[]){return wu(t,this,i,e),i.sort(pp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)wu(t[s],this,i,e);return i.sort(pp),i}}function pp(n,t){return n.distance-t.distance}function wu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let a=0,r=o.length;a<r;a++)wu(o[a],t,e,!0)}}class Go{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(sn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Q2 extends eo{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vu);const mp={type:"change"},dh={type:"start"},Tm={type:"end"},il=new hr,gp=new ss,tM=Math.cos(70*Jv.DEG2RAD),je=new D,bn=2*Math.PI,Me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},af=1e-6;class eM extends Q2{constructor(t,e=null){super(t,e),this.state=Me.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$i.ROTATE,MIDDLE:$i.DOLLY,RIGHT:$i.PAN},this.touches={ONE:rs.ROTATE,TWO:rs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new wi,this._lastTargetPosition=new D,this._quat=new wi().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Go,this._sphericalDelta=new Go,this._scale=1,this._panOffset=new D,this._rotateStart=new Mt,this._rotateEnd=new Mt,this._rotateDelta=new Mt,this._panStart=new Mt,this._panEnd=new Mt,this._panDelta=new Mt,this._dollyStart=new Mt,this._dollyEnd=new Mt,this._dollyDelta=new Mt,this._dollyDirection=new D,this._mouse=new Mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=iM.bind(this),this._onPointerDown=nM.bind(this),this._onPointerUp=sM.bind(this),this._onContextMenu=uM.bind(this),this._onMouseWheel=rM.bind(this),this._onKeyDown=lM.bind(this),this._onTouchStart=cM.bind(this),this._onTouchMove=fM.bind(this),this._onMouseDown=oM.bind(this),this._onMouseMove=aM.bind(this),this._interceptControlDown=hM.bind(this),this._interceptControlUp=dM.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(mp),this.update(),this.state=Me.NONE}update(t=null){const e=this.object.position;je.copy(e).sub(this.target),je.applyQuaternion(this._quat),this._spherical.setFromVector3(je),this.autoRotate&&this.state===Me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=bn:i>Math.PI&&(i-=bn),s<-Math.PI?s+=bn:s>Math.PI&&(s-=bn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=a!=this._spherical.radius}if(je.setFromSpherical(this._spherical),je.applyQuaternion(this._quatInverse),e.copy(this.target).add(je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const r=je.length();a=this._clampDistance(r*this._scale);const l=r-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const r=new D(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),a=je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(il.origin.copy(this.object.position),il.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(il.direction))<tM?this.object.lookAt(this.target):(gp.setFromNormalAndCoplanarPoint(this.object.up,this.target),il.intersectPlane(gp,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>af||8*(1-this._lastQuaternion.dot(this.object.quaternion))>af||this._lastTargetPosition.distanceToSquared(this.target)>af?(this.dispatchEvent(mp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?bn/60*this.autoRotateSpeed*t:bn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){je.setFromMatrixColumn(e,0),je.multiplyScalar(-t),this._panOffset.add(je)}_panUp(t,e){this.screenSpacePanning===!0?je.setFromMatrixColumn(e,1):(je.setFromMatrixColumn(e,0),je.crossVectors(this.object.up,je)),je.multiplyScalar(t),this._panOffset.add(je)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;je.copy(s).sub(this.target);let o=je.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,a=i.width,r=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(o/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(bn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-bn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(bn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-bn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(a,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function nM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function iM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function sM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Tm),this.state=Me.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function oM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case $i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Me.DOLLY;break;case $i.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Me.ROTATE}break;case $i.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Me.PAN}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(dh)}function aM(n){switch(this.state){case Me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function rM(n){this.enabled===!1||this.enableZoom===!1||this.state!==Me.NONE||(n.preventDefault(),this.dispatchEvent(dh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Tm))}function lM(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function cM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case rs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Me.TOUCH_ROTATE;break;case rs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Me.TOUCH_PAN;break;default:this.state=Me.NONE}break;case 2:switch(this.touches.TWO){case rs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Me.TOUCH_DOLLY_PAN;break;case rs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Me.TOUCH_DOLLY_ROTATE;break;default:this.state=Me.NONE}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(dh)}function fM(n){switch(this._trackPointer(n),this.state){case Me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Me.NONE}}function uM(n){this.enabled!==!1&&n.preventDefault()}function hM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function dM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class pM extends eM{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:$i.PAN,MIDDLE:$i.DOLLY,RIGHT:$i.ROTATE},this.touches={ONE:rs.PAN,TWO:rs.DOLLY_ROTATE}}}class ks extends Be{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new Mt(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}}const Ao=new D,vp=new Qt,xp=new Qt,_p=new D,yp=new D;class mM{constructor(t={}){const e=this;let i,s,o,a;const r={objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.getSize=function(){return{width:i,height:s}},this.render=function(g,v){g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),vp.copy(v.matrixWorldInverse),xp.multiplyMatrices(v.projectionMatrix,vp),f(g,g,v),d(g)},this.setSize=function(g,v){i=g,s=v,o=i/2,a=s/2,l.style.width=g+"px",l.style.height=v+"px"};function c(g){g.isCSS2DObject&&(g.element.style.display="none");for(let v=0,m=g.children.length;v<m;v++)c(g.children[v])}function f(g,v,m){if(g.visible===!1){c(g);return}if(g.isCSS2DObject){Ao.setFromMatrixPosition(g.matrixWorld),Ao.applyMatrix4(xp);const p=Ao.z>=-1&&Ao.z<=1&&g.layers.test(m.layers)===!0,_=g.element;_.style.display=p===!0?"":"none",p===!0&&(g.onBeforeRender(e,v,m),_.style.transform="translate("+-100*g.center.x+"%,"+-100*g.center.y+"%)translate("+(Ao.x*o+o)+"px,"+(-Ao.y*a+a)+"px)",_.parentNode!==l&&l.appendChild(_),g.onAfterRender(e,v,m));const b={distanceToCameraSquared:u(m,g)};r.objects.set(g,b)}for(let p=0,_=g.children.length;p<_;p++)f(g.children[p],v,m)}function u(g,v){return _p.setFromMatrixPosition(g.matrixWorld),yp.setFromMatrixPosition(v.matrixWorld),_p.distanceToSquared(yp)}function h(g){const v=[];return g.traverseVisible(function(m){m.isCSS2DObject&&v.push(m)}),v}function d(g){const v=h(g).sort(function(p,_){if(p.renderOrder!==_.renderOrder)return _.renderOrder-p.renderOrder;const b=r.objects.get(p).distanceToCameraSquared,y=r.objects.get(_).distanceToCameraSquared;return b-y}),m=v.length;for(let p=0,_=v.length;p<_;p++)v[p].element.style.zIndex=m-p}}}function gM(n,{mobile:t}){const e=new f2({antialias:!0,alpha:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1.6:2)),e.setClearColor(0,0),e.shadowMap.enabled=!t,e.shadowMap.type=F0,n.appendChild(e.domElement);const i=new mM;i.domElement.className="labels",n.appendChild(i.domElement);const s=new u2;s.fog=new ih(13625855,170,380);const o=new Pn(34,1,.5,2600);o.position.set(10,150,160);const a=new pM(o,e.domElement);a.enableDamping=!0,a.dampingFactor=.08,a.minDistance=6,a.maxDistance=230,a.minPolarAngle=.18,a.maxPolarAngle=1.3,a.zoomToCursor=!0,a.zoomSpeed=1.1,a.target.set(4,0,2);const r=new j2(14085375,10259050,1.25);s.add(r);const l=new Z2(16773596,2.5);l.castShadow=!t,l.shadow.mapSize.set(t?2048:4096,t?2048:4096),l.shadow.bias=-5e-4,l.shadow.normalBias=.03,l.shadow.camera.near=1,l.shadow.camera.far=400,s.add(l,l.target);const c=new D(.45,.8,.4).normalize(),f={left:0,bottom:0,top:0};let u=1,h=1;function d(){const H=n.clientWidth||window.innerWidth,q=n.clientHeight||window.innerHeight;(H!==u||q!==h)&&(u=H,h=q,e.setSize(u,h),i.setSize(u,h)),g()}function g(){const H=f.bottom-f.top,q=u+f.left,Y=h+Math.abs(H);o.aspect=q/Y,f.left||H?o.setViewOffset(q,Y,0,Math.max(0,H),u,h):o.clearViewOffset(),o.updateProjectionMatrix()}function v(H,q,Y=0){return Math.abs(H-f.left)<1&&Math.abs(q-f.bottom)<1&&Math.abs(Y-f.top)<1?!1:(f.left=H,f.bottom=q,f.top=Y,g(),!0)}window.addEventListener("resize",d),d();const m=matchMedia("(prefers-reduced-motion: reduce)").matches;let p=null;const _=new Go,b=new D;function y({target:H,dist:q,polar:Y,azim:O},F=1.4){const ct=a.target.clone();b.copy(o.position).sub(ct),_.setFromVector3(b);const K={r:_.radius,phi:_.phi,theta:_.theta};let j=O??K.theta,kt=j-K.theta;kt=((kt+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,j=K.theta+kt,p={t:0,dur:m?Math.min(F,.5):F,t0:ct,t1:H.clone(),from:K,to:{r:q??K.r,phi:Y??K.phi,theta:j},follow:null},a.enabled=!1,a.enableDamping=!1,a.maxDistance=1/0}function P(H){p&&(p.follow=H)}function T(H){if(!p)return;p.t+=H/p.dur;const q=Jg(Se(p.t,0,1)),Y=p.follow?p.follow():p.t1;a.target.lerpVectors(p.t0,Y,q);const O=m?0:Math.sin(q*Math.PI)*Math.min(12,p.t0.distanceTo(Y)*.12);_.set(p.from.r+(p.to.r-p.from.r)*q+O,p.from.phi+(p.to.phi-p.from.phi)*q,p.from.theta+(p.to.theta-p.from.theta)*q),o.position.setFromSpherical(_).add(a.target),o.lookAt(a.target),p.t>=1&&(a.maxDistance=Math.max(230,p.to.r*1.25),p=null,a.enabled=!0,a.enableDamping=!0)}const C=new D(4,0,2),A=30;e.shadowMap.autoUpdate=!1;const E=l.shadow.camera;E.left=-75,E.right=75,E.top=75,E.bottom=-75,E.near=1,E.far=420,E.updateProjectionMatrix();function w(H){c.copy(H).normalize(),l.position.copy(c).multiplyScalar(200).add(C),l.target.position.copy(C),l.target.updateMatrixWorld(),e.shadowMap.needsUpdate=!0}w(c);function U(H){const q=Math.round(H.x/A)*A,Y=Math.round(H.z/A)*A;q===C.x&&Y===C.z||(C.set(q,0,Y),w(c))}let X=o.near;function V(H){const q=Se(H*.02,.2,5),Y=Math.max(2600,H*2);(Math.abs(q-X)/X>.08||Math.abs(Y-o.far)>50)&&(o.near=q,o.far=Y,o.updateProjectionMatrix(),X=q)}return{renderer:e,labels:i,scene:s,camera:o,controls:a,hemi:r,sun:l,sunDir:c,resize:d,setInsets:v,flyTo:y,follow:P,setSun:w,size:()=>({W:u,H:h}),insets:()=>({...f}),update(H){T(H),a.update(),V(o.position.distanceTo(a.target)),U(a.target)},render(){e.render(s,o),i.render(s,o)}}}function Am(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),o={},a={},r=n[0].morphTargetsRelative,l=new fe;let c=0;for(let f=0;f<n.length;++f){const u=n[f];let h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(r!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,f),c+=d}}if(e){let f=0;const u=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+f);f+=n[h].attributes.position.count}l.setIndex(u)}for(const f in o){const u=bp(o[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(const f in a){const u=a[f][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<u;++h){const d=[];for(let v=0;v<a[f].length;++v)d.push(a[f][v][h]);const g=bp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}return l}function bp(n){let t,e,i,s=-1,o=0;for(let c=0;c<n.length;++c){const f=n[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=f.count*e}const a=new t(o),r=new ne(a,e,i);let l=0;for(let c=0;c<n.length;++c){const f=n[c];if(f.isInterleavedBufferAttribute){const u=l/e;for(let h=0,d=f.count;h<d;h++)for(let g=0;g<e;g++){const v=f.getComponent(h,g);r.setComponent(h+u,g,v)}}else a.set(f.array,l);l+=f.count*e}return s!==void 0&&(r.gpuType=s),r}const Mp=new Map;function da(n,t){let e=Mp.get(n);return e||(e=t(),e.deleteAttribute("uv"),Mp.set(n,e)),e}const Sp=()=>da("box",()=>new _s(1,1,1).translate(0,.5,0)),vM=(n,t)=>da(`cyl${n.toFixed(3)}|${t}`,()=>new Yi(n,1,1,t,1).translate(0,.5,0)),xM=n=>da(`cylc${n}`,()=>new Yi(1,1,1,n,1)),_M=n=>da(`ball${n}`,()=>new oc(1,n)),yM=()=>da("gable",()=>{const n=[-.5,0,-.5],t=[-.5,0,.5],e=[-.5,1,0],i=[.5,0,-.5],s=[.5,0,.5],o=[.5,1,0],a=[],r=(c,f,u)=>a.push(...c,...f,...u);r(n,t,e),r(i,o,s),r(t,s,o),r(t,o,e),r(n,e,o),r(n,o,i),r(n,i,s),r(n,s,t);const l=new fe;return l.setAttribute("position",new te(a,3)),l.setAttribute("uv",new te(new Array(a.length/3*2).fill(0),2)),l.computeVertexNormals(),l}),bM=()=>da("hip",()=>new Yi(0,Math.SQRT1_2,1,4,1).rotateY(Math.PI/4).translate(0,.5,0)),sl=new Qt,wp=new Qt,Ep=new wi,Tp=new kn,Ap=new D,Cp=new D,Rp=new Map;function MM(n){let t=Rp.get(n);return t||(t=new zt(n),Rp.set(n,t)),t}class Yn{constructor(){this.parts={solid:[],glow:[],neon:[]},this.stack=[new Qt],this.marks=[]}point(t,e,i){return new D(t,e,i).applyMatrix4(this.top)}mark(t,e,i,s,o={}){const a=Math.atan2(this.top.elements[8],this.top.elements[10]);return this.marks.push({...o,type:t,pos:this.point(e,i,s),ry:(o.ry||0)+a}),this}get top(){return this.stack[this.stack.length-1]}at(t,e,i,s,o,a=1){return sl.compose(Ap.set(t,e,i),Ep.setFromEuler(Tp.set(0,s||0,0)),Cp.set(a,a,a)),this.stack.push(this.top.clone().multiply(sl)),o(),this.stack.pop(),this}add(t,e,i={}){const s=t.index?t.toNonIndexed():t.clone();sl.compose(Ap.set(i.x||0,i.y||0,i.z||0),Ep.setFromEuler(Tp.set(i.rx||0,i.ry||0,i.rz||0,i.order||"XYZ")),Cp.set(i.sx??1,i.sy??1,i.sz??1)),wp.multiplyMatrices(this.top,sl),s.applyMatrix4(wp);const o=MM(e),a=s.attributes.position.count,r=new Float32Array(a*3);for(let l=0;l<a;l++)r[l*3]=o.r,r[l*3+1]=o.g,r[l*3+2]=o.b;return s.setAttribute("color",new ne(r,3)),s.attributes.uv&&s.deleteAttribute("uv"),this.parts[i.bucket||"solid"].push(s),this}box(t,e,i,s,o={}){return this.add(Sp(),s,{...o,sx:t,sy:e,sz:i})}cyl(t,e,i,s,o,a={}){const r=Math.max(e,1e-4);return this.add(vM(t/r,s),o,{...a,sx:r,sy:i,sz:r})}cone(t,e,i,s,o={}){return this.cyl(0,t,e,i,s,o)}cylC(t,e,i,s,o={}){return this.add(xM(i),s,{...o,sx:t,sy:e,sz:t})}ball(t,e,i={},s=0){return this.add(_M(s),e,{...i,sx:t*(i.sx??1),sy:t*(i.sy??1),sz:t*(i.sz??1)})}gable(t,e,i,s,o={}){return this.add(yM(),s,{...o,sx:t,sy:e,sz:i})}hip(t,e,i,s,o={}){return this.add(bM(),s,{...o,sx:t,sy:e,sz:i})}geo(t,e,i={}){return t.attributes.normal||t.computeVertexNormals(),this.add(t,e,i)}rod(t,e,i,s,o={}){const a=e[0]-t[0],r=e[1]-t[1],l=e[2]-t[2],c=Math.hypot(a,r,l);if(c<1e-4)return this;const f=Sp().clone().translate(0,-.5,0).scale(i,c,i),u=new D(a,r,l).normalize(),h=new wi().setFromUnitVectors(new D(0,1,0),u);return f.applyQuaternion(h).translate((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),this.add(f,s,o)}build(){const t={};for(const[e,i]of Object.entries(this.parts))i.length&&(t[e]=Am(i,!1),i.forEach(s=>s.dispose()));return t.marks=this.marks,this.parts={solid:[],glow:[],neon:[]},this.marks=[],t}}const wn={solid:new Qa({vertexColors:!0,flatShading:!0,roughness:.86,metalness:.02}),glow:new Un({vertexColors:!0}),neon:new Un({vertexColors:!0})},_e={uTime:{value:0},uNight:{value:0},uRain:{value:0},uPointScale:{value:800},uFade:{value:new Mt(170,380)}},SM=new zt(.17,.2,.26),wM=new zt(1,1,1);function EM(n,t=0){wn.glow.color.copy(SM).lerp(wM,n);const e=.68+.32*n;wn.neon.color.setRGB(e,e,e),wn.solid.roughness=.86-t*.3,wn.solid.metalness=.02+t*.1,_e.uNight.value=n,_e.uRain.value=t}const rf=new zt,ol={h:0,s:0,l:0};function Ie(n,t){return rf.set(n).getHSL(ol),rf.setHSL(ol.h,ol.s,Math.max(0,Math.min(1,ol.l+t))),`#${rf.getHexString()}`}function Pp(){return th.clone(Ct.fog)}const Lp={surface:new Xe({uniforms:{...Pp(),uTime:_e.uTime,uNight:_e.uNight,uRain:_e.uRain,uDay:{value:new zt("#4cb2e4")},uDeep:{value:new zt("#2a86c4")},uDark:{value:new zt("#132a4a")},uGlint:{value:new zt("#ffc978")}},vertexShader:`
      #include <fog_pars_vertex>
      varying vec3 vW;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vW = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      uniform float uTime; uniform float uNight; uniform float uRain;
      uniform vec3 uDay; uniform vec3 uDeep; uniform vec3 uDark; uniform vec3 uGlint;
      varying vec3 vW;
      #include <fog_pars_fragment>
      void main() {
        vec2 p = vW.xz;
        float w = sin(p.x * 2.3 + uTime * 1.4) * sin(p.y * 1.9 - uTime * 1.1)
                + 0.6 * sin((p.x + p.y) * 3.7 + uTime * 2.2)
                + uRain * 0.8 * sin(p.x * 11.0 + uTime * 9.0) * sin(p.y * 13.0 - uTime * 7.0);
        float ripple = smoothstep(0.85, 1.35, w);
        vec3 base = mix(uDay, uDeep, 0.4 + 0.3 * sin(p.x * 0.5 + p.y * 0.35));
        base = mix(base, uDark, uNight);
        vec3 glint = mix(vec3(0.85, 0.95, 1.0), uGlint, uNight);
        vec3 col = base + ripple * glint * (0.35 + 0.35 * uNight);
        gl_FragColor = vec4(col, 0.9);
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,transparent:!0,fog:!0}),fall:new Xe({uniforms:{...Pp(),uTime:_e.uTime,uNight:_e.uNight},vertexShader:`
      #include <fog_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      uniform float uTime; uniform float uNight;
      varying vec2 vUv;
      #include <fog_pars_fragment>
      float hash(float n) { return fract(sin(n) * 43758.5453); }
      void main() {
        float lane = floor(vUv.x * 7.0);
        float sp = 0.8 + hash(lane) * 0.7;
        float s = fract(vUv.y * 2.2 - uTime * sp + hash(lane + 3.7));
        float streak = smoothstep(0.0, 0.2, s) * (1.0 - smoothstep(0.5, 1.0, s));
        vec3 water = mix(vec3(0.42, 0.72, 0.92), vec3(0.08, 0.16, 0.3), uNight);
        vec3 foam = mix(vec3(1.0), vec3(0.45, 0.52, 0.66), uNight);
        float lip = 1.0 - smoothstep(0.0, 0.07, vUv.y);
        vec3 col = mix(water, foam, clamp(streak * 0.6 + lip, 0.0, 1.0));
        float a = (0.5 + 0.4 * streak + 0.3 * lip) * (1.0 - smoothstep(0.35, 1.0, vUv.y));
        gl_FragColor = vec4(col, a);
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,transparent:!0,depthWrite:!1,side:Bn,fog:!0})},Ye=Math.PI,se={tile:["#e9dcc5","#d8c6a5","#cfd6d0","#e8cfc4","#d4d9c2","#efe6d8","#c7bda8","#bfc9cf","#e4d3b4","#d9c9b8","#c9d4c0"],iron:["#e6e6e2","#b9c0c4","#8a5a3c","#d9d2c3","#6f7b83"],sheet:["#3d7fb8","#e8e4da","#5aa7a0","#a8502f","#7aa0c8","#d6d0c0","#8fb3a0"],scooter:["#ece8df","#c8102e","#1f4e9c","#2b2b2b","#9fd3c7","#f2c14e","#7d8b99","#ffffff","#e98fa4","#6b8e5a","#d9d9d9"],awning:[["#d7262e","#f4efe6"],["#1f4e9c","#f4efe6"],["#1e7a46","#f4efe6"],["#f2a516","#fff6dd"],["#7b4b94","#efe6f4"]],stool:["#d7262e","#2a6fdb","#f2c14e","#2fa36b","#d7262e"],lit:["#ffd98a","#ffe7b0","#fff1cf","#cfe6ff","#ffcf8a","#ffe0a3"],shirt:["#e74c3c","#3498db","#f1c40f","#2ecc71","#ecf0f1","#34495e","#e67e22","#9b59b6","#1abc9c","#f5b7b1","#95a5a6"],leaf:["#4f9a43","#5aa64a","#3f8a3d","#68ad4f","#4a8f52"]},Ol="#34445e";function pa(n,t,e,i,s,o,a,r={}){const l=a()<(r.litRate??.68);n.box(s,o,.03,l?ht(a,se.lit):Ol,{x:t,y:e,z:i,bucket:"glow"}),r.sill!==!1&&n.box(s+.08,.04,.07,r.sillColor||"#e2ddd2",{x:t,y:e-.04,z:i+.02})}function rc(n,t,e,i,s,o,a,r){n.box(s+.05,.04,.15,a,{x:t,y:e-.03,z:i+.15/2}),n.box(s+.05,.035,.15,a,{x:t,y:e+o-.01,z:i+.15/2});for(const f of[-1,1])n.box(.03,o,.03,a,{x:t+f*(s/2+.01),y:e,z:i+.15});const c=Math.max(2,Math.round(s/.2));for(let f=1;f<c;f++)n.box(.014,o,.014,a,{x:t-s/2+f*s/c,y:e,z:i+.15});n.box(s,.014,.014,a,{x:t,y:e+o*.55,z:i+.15}),r&&r()<.35&&n.ball(.07,ht(r,se.leaf),{x:t+(r()-.5)*s*.6,y:e+.06,z:i+.15*.6})}function ph(n,t,e,i,s=0){n.at(t,e,i,s,()=>{n.box(.34,.24,.18,"#ebe8e1",{z:.09}),n.cylC(.075,.02,8,"#4a4f55",{rx:Ye/2,x:-.04,y:.12,z:.185}),n.box(.3,.025,.2,"#8d949b",{y:-.025,z:.1})})}function mh(n,t,e,i,s,o){n.box(s,.01,.01,"#bdbdbd",{x:t,y:e,z:i});const a=Math.max(2,Math.floor(s/.15));for(let r=0;r<a;r++){if(o()<.3)continue;const l=.13+o()*.1;n.box(.1,l,.015,ht(o,se.shirt),{x:t-s/2+(r+.5)*(s/a),y:e-l,z:i})}}function gh(n,t,e,i,s){n.box(t,.18,.07,s,{y:i,z:e/2-.07/2}),n.box(t,.18,.07,s,{y:i,z:-e/2+.07/2}),n.box(.07,.18,e,s,{y:i,x:t/2-.07/2}),n.box(.07,.18,e,s,{y:i,x:-t/2+.07/2})}function vh(n,t,e,i,s){if(s()<.55){for(const[o,a]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.box(.035,.28,.035,"#7d848b",{x:t+o*.15,y:e,z:i+a*.15});n.cyl(.22,.22,.46,10,"#cfd4d8",{x:t,y:e+.28,z:i}),n.cyl(.08,.22,.08,10,"#e1e5e8",{x:t,y:e+.74,z:i})}else n.box(.46,.05,.46,"#8a8f94",{x:t,y:e,z:i}),n.cyl(.2,.23,.44,10,ht(s,["#d8c27a","#4a90c8","#e5e1d5"]),{x:t,y:e+.05,z:i}),n.cyl(.09,.2,.09,10,"#efe9d9",{x:t,y:e+.49,z:i})}function Cm(n,t,e,i,s,o,a){const r=ht(a,["#d9d6cf","#c4cdd3","#e6e1d4","#cfd8d2"]),l=ht(a,se.sheet),c=.62;n.box(s,c,o,r,{x:t,y:e,z:i}),n.gable(s+.14,.24,o+.16,l,{x:t,y:e+c,z:i}),n.box(s*.36,.2,.03,a()<.55?"#ffe2a0":Ol,{x:t-s*.18,y:e+.26,z:i+o/2+.01,bucket:"glow"})}function TM(n,t,e,i){n.box(.5,.04,.42,"#24324a",{x:t,y:e+.18,z:i,rx:-.5}),n.cylC(.07,.5,8,"#eeeeee",{x:t,y:e+.36,z:i-.18,rz:Ye/2}),n.box(.04,.3,.04,"#888",{x:t-.2,y:e,z:i-.15}),n.box(.04,.3,.04,"#888",{x:t+.2,y:e,z:i-.15})}function lc(n,t,e,i,s){const o=s();if(o<.55)Cm(n,-t*.12,i,-e*.12,t*.58,e*.5,s);else if(o<.8)for(let a=0;a<4;a++){const r=-t/2+.35+a*.3;n.box(.24,.12,.18,"#f2f2f2",{x:r,y:i,z:-e*.25}),n.ball(.11,ht(s,se.leaf),{x:r,y:i+.17,z:-e*.25,sy:.7})}vh(n,t*.27,i,e*.2,s),s()<.35&&TM(n,-t*.25,i,e*.28)}function cc(n,t,e,i,s,o={}){n.at(t,o.y||0,e,i,()=>{n.cylC(.07,.05,8,"#1e1e1e",{rz:Ye/2,y:.07,z:.19}),n.cylC(.07,.05,8,"#1e1e1e",{rz:Ye/2,y:.07,z:-.19}),n.box(.15,.06,.3,Ie(s,-.12),{y:.09}),n.box(.17,.15,.22,s,{y:.11,z:-.13}),n.box(.15,.04,.22,"#1d1d1d",{y:.26,z:-.12}),n.box(.16,.24,.06,s,{y:.09,z:.21,rx:-.22}),n.box(.24,.025,.025,"#2a2a2a",{y:.33,z:.23}),n.box(.07,.05,.03,"#fff6d6",{y:.27,z:.27,bucket:"glow"}),o.helmet&&n.ball(.06,o.helmet,{y:.33,z:-.14})})}function al(n,t,e,i,s,o=.75,a=0){for(let l=t;l<=e;l+=.24)s()>o||cc(n,l+(s()-.5)*.05,i+(s()-.5)*.06,a+(s()-.5)*.18,ht(s,se.scooter),{helmet:s()<.3?ht(s,["#f5f5f5","#e63946","#1d3557","#ffb703"]):null})}function en(n,t,e,i,s="round",o=1){if(s==="palm"){const l=(2.5+i()*.9)*o;n.cyl(.055*o,.085*o,l,6,"#a39782",{x:t,z:e});const c=ht(i,["#3f8f3a","#4c9a3f","#2f7d3a"]);for(let f=0;f<7;f++){const u=f/7*Ye*2+i()*.5;n.box(.13*o,.03*o,.85*o,c,{x:t+Math.sin(u)*.33*o,y:l-.08*o,z:e+Math.cos(u)*.33*o,ry:u,rx:.42,order:"YXZ"})}n.ball(.1*o,"#6b5a3a",{x:t,y:l-.05,z:e});return}if(s==="banyan"){n.cyl(.2*o,.3*o,1.3*o,7,"#7b6a55",{x:t,z:e});for(let l=0;l<5;l++){const c=i()*Ye*2,f=(.5+i()*.7)*o;n.box(.025,1.4*o,.025,"#8c7a62",{x:t+Math.sin(c)*f,z:e+Math.cos(c)*f})}for(let l=0;l<6;l++){const c=l/6*Ye*2;n.ball((.75+i()*.3)*o,ht(i,se.leaf),{x:t+Math.sin(c)*.75*o,y:(1.55+i()*.35)*o,z:e+Math.cos(c)*.75*o,sy:.7})}n.ball(.95*o,ht(i,se.leaf),{x:t,y:1.95*o,z:e,sy:.7});return}if(s==="cone"){n.cyl(.05*o,.07*o,.4*o,5,"#6d5a43",{x:t,z:e}),n.cone(.42*o,.8*o,7,"#2f6f45",{x:t,y:.3*o,z:e}),n.cone(.32*o,.6*o,7,"#367a4c",{x:t,y:.75*o,z:e});return}const a=(.75+i()*.3)*o;n.cyl(.045*o,.07*o,a,6,"#76644d",{x:t,z:e});const r=ht(i,se.leaf);n.ball(.42*o,r,{x:t,y:a+.25*o,z:e,sy:.85}),n.ball(.3*o,Ie(r,.06),{x:t+.2*o,y:a+.45*o,z:e-.1*o}),n.ball(.28*o,Ie(r,-.05),{x:t-.18*o,y:a+.4*o,z:e+.12*o})}function Rm(n,t,e,i,s=1){n.ball(.22*s,ht(i,se.leaf),{x:t,y:.12*s,z:e,sy:.75})}function AM(n,t,e,i=0){n.at(t,0,e,i,()=>{n.cyl(.03,.045,1.95,6,"#59606a"),n.box(.035,.035,.5,"#59606a",{y:1.92,z:-.22}),n.box(.13,.05,.22,"#3a3f45",{y:1.86,z:-.45}),n.box(.1,.02,.17,"#fff3c4",{y:1.845,z:-.45,bucket:"neon"}),n.mark("halo",0,1.8,-.45,{color:"#ffd98a",size:1.7}),n.mark("pool",0,.03,-.45,{r:1.35,color:"#ffcb6b"})})}function CM(n,t,e){n.cyl(.045,.065,2.6,6,"#8d8a82",{x:t,z:e}),n.box(.7,.04,.05,"#6c6a64",{x:t,y:2.38,z:e}),n.box(.48,.04,.05,"#6c6a64",{x:t,y:2.18,z:e}),n.cyl(.08,.08,.22,8,"#7d8278",{x:t+.13,y:1.75,z:e})}function $a(n,t,e,i=.22,s="#1f1f1f"){const o=[(t[0]+e[0])/2,(t[1]+e[1])/2-i,(t[2]+e[2])/2];n.rod(t,o,.012,s),n.rod(o,e,.012,s)}function js(n,t,e,i=0,s="#8b5e3c"){n.at(t,0,e,i,()=>{n.box(.6,.04,.2,s,{y:.2}),n.box(.6,.16,.035,s,{y:.24,z:-.09});for(const o of[-1,1])n.box(.04,.2,.18,"#555",{x:o*.25})}),n.mark("sit",t,.2,e,{ry:i,seat:"bench"})}function Mi(n,t,e,i,s={}){s.round??i()<.5?n.cyl(.32,.32,.03,10,s.top||"#e9e4d8",{x:t,y:.34,z:e}):n.box(.55,.03,.42,s.top||"#e9e4d8",{x:t,y:.34,z:e}),n.box(.04,.34,.04,"#8a8a8a",{x:t,z:e});const a=s.n||4;for(let r=0;r<a;r++){const l=r/a*Ye*2+.4,c=t+Math.sin(l)*.42,f=e+Math.cos(l)*.42;n.cyl(.07,.085,.19,6,s.stool||ht(i,se.stool),{x:c,z:f}),n.mark("sit",c,.19,f,{ry:l+Ye,seat:"stool",shop:s.shop})}}function Mn(n,t,e,i,s="#d7262e",o=1){n.ball(.15*o,s,{x:t,y:e,z:i,sy:1.2,bucket:"neon"},1),n.cyl(.07*o,.07*o,.05*o,6,"#d9a520",{x:t,y:e+.16*o,z:i}),n.cyl(.07*o,.07*o,.05*o,6,"#d9a520",{x:t,y:e-.21*o,z:i}),n.box(.02*o,.12*o,.02*o,"#d9a520",{x:t,y:e-.33*o,z:i}),n.mark("halo",t,e,i,{color:s==="#f4efe6"?"#ffe9c2":"#ff6a4a",size:1.15*o})}function Vn(n,t,e,i,s,o={}){const a=o.sag??.3;$a(n,t,e,a,"#2a2a2a");for(let r=1;r<=i;r++){const l=r/(i+1),c=t[0]+(e[0]-t[0])*l,f=t[2]+(e[2]-t[2])*l,u=t[1]+(e[1]-t[1])*l-a*4*l*(1-l);if(o.bulbs){const h=o.colors?ht(s,o.colors):"#ffe3a1";n.ball(.045,h,{x:c,y:u-.05,z:f,bucket:"neon"}),r%2===0&&n.mark("halo",c,u-.05,f,{color:h,size:.6})}else{const h=o.colors?o.colors[r%o.colors.length]:"#d7262e";Mn(n,c,u-.25*(o.s||.6),f,h,o.s||.6)}}}function xh(n,t,e,i,s,o,a){const r=Math.max(3,Math.round(s/.24));for(let l=0;l<r;l++)n.box(s/r+.002,.03,o,a[l%2],{x:t-s/2+(l+.5)*(s/r),y:e,z:i,rx:.32});n.box(s,.1,.02,a[0],{x:t,y:e-.1-o*.16,z:i+o/2-.02})}function Io(n,t,e,i,s,o={}){n.at(t,0,e,i,()=>{n.box(.9,.52,.45,"#c3c9ce",{y:.1}),n.box(.84,.22,.38,o.glass||"#fff1c4",{y:.62,bucket:"glow"}),n.box(.9,.03,.45,"#9aa0a6",{y:.84}),n.box(.9,.06,.02,o.trim||"#d7262e",{y:.5,z:.235});for(const a of[-1,1])n.cylC(.09,.04,8,"#262626",{x:a*.33,y:.09,z:.24,rz:Ye/2});n.cyl(.13,.13,.32,8,"#3d6fb6",{x:.55,z:-.1}),o.umbrella!==!1&&(n.cyl(.018,.018,1.15,4,"#777",{x:-.4,y:.6}),n.cone(.75,.28,8,o.umbrella||ht(s,["#d7262e","#1f4e9c","#f2a516","#2a9d8f","#e76f51"]),{x:-.4,y:1.62})),n.ball(.045,"#fff3c4",{y:1.08,z:.05,bucket:"neon"}),n.mark("halo",0,1.08,.05,{color:"#ffd27a",size:1.3}),n.mark("pool",0,.03,.3,{r:.9,color:"#ffcf7a"}),n.mark("steam",.15,.95,0,{shop:o.shop})})}function Dp(n,t,e,i,s={}){n.box(1.1,.55,.38,"#c6ccd1",{x:t,z:e}),n.box(1.12,.03,.4,"#a1a8ae",{x:t,y:.55,z:e}),n.cyl(.17,.15,.24,10,"#9ea4aa",{x:t-.28,y:.58,z:e}),n.cyl(.14,.14,.12,10,"#d7c9a4",{x:t+.22,y:.58,z:e}),n.box(.4,.18,.3,s.glass||"#fff1c4",{x:t+.22,y:.7,z:e,bucket:"glow"}),n.mark("steam",t-.28,.85,e,{shop:s.shop})}function RM(n,t,e,i){const s=["#2e7d32","#c62828","#f9a825"];for(let o=0;o<4;o++)n.box(.32,.18,.24,ht(i,s),{x:t+o%2*.02,y:o*.18,z:e})}function Ip(n,t,e,i,s){n.at(t,0,e,i,()=>{n.box(.5,.5,.5,ht(s,["#ff5fa2","#3fa7ff","#ffcf3f"])),n.box(.46,.55,.46,"#dff4ff",{y:.5,bucket:"glow"}),n.box(.5,.12,.5,"#f4f4f4",{y:1.05});for(let o=0;o<6;o++)n.ball(.06,ht(s,["#ff8fab","#ffd166","#06d6a0","#118ab2","#ef476f"]),{x:(s()-.5)*.3,y:.58,z:(s()-.5)*.3,bucket:"neon"});n.mark("halo",0,.8,.3,{color:"#ff7ad9",size:1.2})})}function Up(n,t,e,i="#c99a6b"){n.cyl(.24,.18,.75,12,"#f3efe6",{x:t,z:e}),n.cyl(.215,.17,.6,12,i,{x:t,y:.03,z:e});for(let s=0;s<6;s++)n.ball(.045,"#2b1a12",{x:t+Math.sin(s)*.1,y:.1,z:e+Math.cos(s)*.1+.12});n.ball(.24,"#f7f3ea",{x:t,y:.75,z:e,sy:.35}),n.cyl(.03,.03,.5,6,"#e63946",{x:t+.06,y:.72,z:e,rz:-.25})}function Pm(n,t,e,i,s,o="#1f2a44"){for(let r=0;r<3;r++)n.box(s/3-.03,.32,.015,o,{x:t-s/2+(r+.5)*(s/3),y:e,z:i})}function PM(n,t,e,i,s=.9){for(let o=e+.1;o<i-.05;o+=.24)n.box(s,.012,.12,"#f4f4ee",{x:t,y:.02,z:o})}function kp(n,t,e,i,s,o,a,r=0){const l=ht(a,se.tile),c=ht(a,se.iron),f=1.15,u=1,h=f+(o-1)*u;return n.at(t,0,e,r,()=>{n.box(i,h,s,l),n.box(.6,.95,.03,"#7c848c",{x:-i*.25,z:s/2+.01}),n.box(.55,.45,.03,a()<.5?"#ffe2a0":Ol,{x:i*.22,y:.4,z:s/2+.01,bucket:"glow"});const d=2;for(let g=1;g<o;g++){const v=f+(g-1)*u+.28;n.box(i+.02,.05,s+.02,Ie(l,-.1),{y:f+(g-1)*u-.025});for(let m=0;m<d;m++){const p=-i/2+i*(m+.5)/d,_=i/d*.56;pa(n,p,v,s/2+.01,_,.46,a),a()<.75?rc(n,p,v,s/2+.01,_+.05,.5,c,a):a()<.5&&ph(n,p+_/2+.22,v+.04,s/2,0),a()<.18&&mh(n,p,v+.5,s/2+.18,_,a)}for(const m of[-1,1])n.box(.03,.42,s*.36,a()<.6?ht(a,se.lit):Ol,{x:m*(i/2+.01),y:v,bucket:"glow"})}n.box(i+.05,.07,s+.05,Ie(l,-.14),{y:h}),gh(n,i,s,h+.07,Ie(l,-.04)),lc(n,i,s,h+.07,a)}),h}function LM(n,t,e,i,s,o,a,r=0){const l=i/o;n.at(t,0,e,r,()=>{for(let c=0;c<o;c++){const f=2+Math.floor(a()*3),u=-i/2+(c+.5)*l,h=ht(a,se.tile),d=1.15+(f-1)*.95;n.box(l-.04,d,s,h,{x:u}),a()<.5?n.box(l*.7,.85,.03,"#8f969c",{x:u,z:s/2+.01}):n.box(l*.7,.8,.03,ht(a,se.lit),{x:u,z:s/2+.01,bucket:"glow"});for(let g=1;g<f;g++){const v=1.15+(g-1)*.95+.26;pa(n,u,v,s/2+.01,l*.5,.42,a),a()<.7&&rc(n,u,v,s/2+.01,l*.55,.46,ht(a,se.iron),a)}n.box(l-.02,.06,s+.03,Ie(h,-.14),{x:u,y:d}),a()<.6?vh(n,u+.1,d+.06,-s*.15,a):a()<.7&&Cm(n,u,d+.06,-s*.1,l*.7,s*.55,a)}})}function Wo(n,t,e,i,s,o,a,r={}){const l=r.h||o*.4,c=r.ridge||"#e0a526";n.gable(s,l,o,a,{x:t,y:e,z:i}),n.box(s*.9,.09,.11,c,{x:t,y:e+l-.03,z:i});for(const f of[-1,1])n.box(.48,.07,.1,c,{x:t+f*(s*.45+.16),y:e+l+.05,z:i,rz:f*.55}),n.box(.14,.05,.09,c,{x:t+f*(s*.45+.38),y:e+l+.2,z:i,rz:f*1});n.ball(.1,"#e8453c",{x:t,y:e+l+.12,z:i}),n.box(.08,.12,.08,c,{x:t,y:e+l+.02,z:i});for(const f of[-1,1])n.box(.36,.09,.06,"#2f9e73",{x:t+f*.34,y:e+l+.06,z:i,rz:-f*.25}),n.box(.12,.12,.06,"#f2c14e",{x:t+f*.54,y:e+l+.12,z:i})}function DM(n,t,e){n.box(.36,.25,.36,"#6d5a3f",{x:t,z:e}),n.cyl(.2,.16,.22,8,"#8a6f45",{x:t,y:.25,z:e}),n.cyl(.04,.12,.25,8,"#8a6f45",{x:t,y:.47,z:e}),n.mark("incense",t,.62,e)}function Eu(n,t,e,i,s,o=1,a={}){const r=a.roof||ht(s,["#d9822b","#2f8f5b","#d9822b"]);n.at(t,0,e,i,()=>{n.box(3,.18,2.4,"#b6a691",{z:.1}),n.box(2.5,1.15,1.5,"#d8c8b0",{y:.18,z:-.2}),n.box(2.3,.12,.05,"#2f9e73",{y:1.2,z:.56});for(const l of[-1.05,-.38,.38,1.05])n.cyl(.07,.07,1.12,8,"#b3261e",{x:l,y:.18,z:.72});n.box(.86,.86,.05,"#a51c1c",{y:.18,z:.57}),n.box(.04,.86,.06,"#e0a526",{y:.18,z:.6});for(const l of[-1,1])n.box(.42,.62,.05,"#a51c1c",{x:l*.78,y:.24,z:.57});Wo(n,0,1.3,.05,3.1,1.95,r,{h:.68}),Wo(n,0,1,.95,2,.55,r,{h:.24}),Mn(n,-.62,1,1,"#d7262e",.85),Mn(n,.62,1,1,"#d7262e",.85),DM(n,0,1.75);for(let l=0;l<3;l++)n.mark("stand",-.6+l*.6,.18,1.45+l%2*.25,{ry:Ye})},o)}function IM(n,t,e,i,s){n.at(t,0,e,i,()=>{n.box(1,.12,.9,"#b6a691"),n.box(.72,.62,.55,"#c4372a",{y:.12,z:-.1}),n.box(.34,.4,.03,"#ffcf7a",{y:.2,z:.19,bucket:"glow"}),Wo(n,0,.74,-.05,1,.8,"#d9822b",{h:.3}),Mn(n,-.3,.62,.3,"#d7262e",.55),Mn(n,.3,.62,.3,"#d7262e",.55),n.box(.16,.14,.12,"#6d5a3f",{y:.12,z:.32}),n.mark("incense",0,.3,.32),en(n,1,-.25,s,"banyan",.62),n.box(.5,.03,.34,"#8b5e3c",{x:.95,y:.3,z:.65}),n.box(.04,.3,.04,"#5c4030",{x:.95,z:.65});for(const[o,a,r]of[[.6,.65,Ye/2],[1.3,.65,-Ye/2]])n.cyl(.07,.08,.18,6,"#2a6fdb",{x:o,z:a}),n.mark("sit",o,.18,a,{ry:r,seat:"stool",elder:!0})})}function UM(n,t,e,i,s){n.at(t,0,e,i,()=>{n.box(2.5,1.2,1.7,"#f4f4f0"),n.box(2.36,.82,.03,"#eef8ff",{y:.12,z:.86,bucket:"glow"}),n.box(2.54,.13,.05,"#2a6fdb",{y:1,z:.86}),n.box(2.54,.05,.05,"#7fd1ff",{y:.95,z:.86}),n.box(.5,.25,.05,"#ffffff",{x:.85,y:1.22,z:.82,bucket:"neon"}),n.box(2.6,.06,1.85,"#d9d9d4",{y:1.2}),n.mark("pool",0,.03,1.2,{r:1.6,color:"#d8f0ff"}),n.mark("halo",0,.6,.95,{color:"#e8f6ff",size:2.2}),js(n,-.7,1.25,Ye);for(let o=0;o<3;o++)cc(n,.3+o*.25,1.35,Ye+(s()-.5)*.2,ht(s,se.scooter));n.box(.22,.4,.22,"#3d8c5c",{x:1.1,z:1}),n.box(.22,.4,.22,"#3b78c2",{x:.85,z:1}),n.mark("stand",-.3,0,1.05,{ry:0})})}function kM(n,t,e,i){n.at(t,0,e,i,()=>{n.box(.95,.025,1.5,"#2b2f36");for(let s=0;s<5;s++)n.box(.9,.012,.12,"#565d66",{y:.02,z:-.5+s*.22});n.box(.07,.42,1.5,"#c9ced3",{x:-.51}),n.box(.07,.42,1.5,"#c9ced3",{x:.51}),n.box(1.09,.42,.07,"#c9ced3",{z:-.75}),n.box(1.25,.05,1.7,"#9fd0ef",{y:1.15,rx:.1});for(const s of[-1,1])n.box(.05,1.18,.05,"#8d949b",{x:s*.58,z:.72});n.box(.06,1.35,.06,"#8d949b",{x:.78,z:.9}),n.box(.3,.3,.06,"#0070bd",{x:.78,y:1.35,z:.9,bucket:"neon"}),n.mark("halo",.78,1.5,.95,{color:"#7cc4ff",size:1}),n.mark("stand",-.2,0,1,{ry:0})})}function Np(n,t,e,i,s){n.at(t,0,e,i,()=>{n.box(1.3,.04,.5,"#6d7680",{y:1}),n.box(1.2,.9,.03,"#bfe3f7",{y:.08,z:-.22});for(const o of[-1,1])n.box(.05,1,.05,"#6d7680",{x:o*.6,z:-.2});n.box(.05,1.2,.05,"#6d7680",{x:.85,z:.2}),n.box(.32,.28,.04,"#2a6fdb",{x:.85,y:1.15,z:.2}),n.box(.08,.16,.04,"#ffdd55",{x:.85,y:.7,z:.22,bucket:"neon"})}),js(n,t,e,i)}function NM(n,t,e,i,s,o,a=0){n.at(t,0,e,a,()=>{n.box(i,.015,s,"#6b7076",{y:.005});const r=Math.max(1,Math.floor(s/.7));for(let l=0;l<r;l++){const c=-s/2+(l+.5)*(s/r);n.box(i-.1,.01,.025,"#f4f4ee",{y:.015,z:c+.3});for(let f=-i/2+.15;f<i/2-.1;f+=.24)n.box(.02,.01,.55,"#f4f4ee",{x:f-.12,y:.015,z:c}),o()<.82&&cc(n,f,c,l%2?Ye:0,ht(o,se.scooter))}})}function zM(n,t,e,i,s,o){n.at(t,0,e,0,()=>{n.box(i,.02,s,"#8fc47a",{y:0}),n.box(1.2,.08,1.2,"#b6a691",{x:-i*.18,z:-s*.1});for(const[a,r]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.cyl(.04,.04,.85,6,"#b3261e",{x:-i*.18+a*.45,y:.08,z:-s*.1+r*.45});n.hip(1.4,.5,1.4,"#2f8f5b",{x:-i*.18,y:.93,z:-s*.1}),n.ball(.07,"#e0a526",{x:-i*.18,y:1.45,z:-s*.1}),n.mark("sit",-i*.18-.25,.25,-s*.1+.2,{ry:.5,seat:"bench",elder:!0}),n.mark("sit",-i*.18+.25,.25,-s*.1+.2,{ry:-.5,seat:"bench",elder:!0}),n.box(.05,.6,.05,"#f2c14e",{x:i*.25,z:s*.15}),n.box(.5,.05,.05,"#f2c14e",{x:i*.25,y:.6,z:s*.15}),n.cylC(.12,.04,10,"#2a6fdb",{x:i*.25+.2,y:.45,z:s*.15,rx:Ye/2}),n.mark("stand",i*.25-.15,0,s*.15+.25,{ry:Ye,elder:!0}),en(n,i*.3,-s*.3,o,"round",1.1),en(n,-i*.38,s*.32,o,"round",.9),js(n,i*.05,s*.36,Ye)})}function _h(n,t,e,i,s=3){for(let o=0;o<s;o++){const a=t+o*.18;n.cyl(.07,.06,.12,6,ht(i,["#b5523b","#7a5a45","#2f6f9f"]),{x:a,z:e}),n.ball(.1,ht(i,se.leaf),{x:a,y:.2,z:e,sy:.9})}}const Ft=Math.PI;function Lm(n,t,e,i){n.at(t,0,e,i,()=>{n.box(.26,.13,.52,"#f6c700",{y:.06}),n.box(.24,.1,.28,"#f6c700",{y:.19,z:-.03}),n.box(.245,.07,.29,"#2a3340",{y:.2,z:-.03}),n.box(.1,.04,.06,"#ffffff",{y:.29,z:-.03});for(const[s,o]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.cylC(.05,.04,8,"#1a1a1a",{x:s*.13,y:.05,z:o*.17,rz:Ft/2})})}function lf(n,t,e,i,s,o=8){for(let a=0;a<i;a++){const r=t*(1-a/(i+.6));n.cyl(r*.97,r,e/i,o,s[a%s.length],{y:a*e/i,ry:a*.3})}}function OM(n,t,e,i,s,o={}){n.at(t,.02,e,i,()=>{const a=o.hull||"#f4f1ea";n.box(.42,.16,1,a,{y:0}),n.box(.3,.12,.25,a,{y:.02,z:.58,rx:-.5}),n.box(.44,.04,1.02,o.stripe||ht(s,["#1f4e9c","#c8102e","#2a9d8f"]),{y:.1}),n.box(.3,.26,.38,"#e8e2d6",{y:.16,z:-.12}),n.box(.31,.08,.3,"#9fd0ef",{y:.3,z:-.1,bucket:"glow"}),n.box(.34,.04,.42,o.roof||"#c8102e",{y:.42,z:-.12})})}function FM(n,t,e,i){n.at(t,.02,e,i,()=>{n.box(.42,.18,.6,"#fbfbf7",{y:0}),n.ball(.2,"#fbfbf7",{y:.16,z:-.2,sx:1.1,sy:.7}),n.box(.08,.42,.08,"#fbfbf7",{y:.16,z:.24,rx:-.2}),n.ball(.09,"#fbfbf7",{y:.6,z:.3}),n.cone(.04,.1,6,"#f28c28",{y:.58,z:.4,rx:Ft/2}),n.box(.3,.04,.22,"#ff8fab",{y:.2,z:-.05})})}const Ns={taipei101:{name:"台北 101",slots:["BR","BL","BC"],build(n,{rng:t}){const e="#6f9a94",i="#a9c9c2";n.box(2.2,.55,2,"#a6b0ae"),n.box(2.24,.05,2.04,"#d6dcda",{y:.55}),n.box(1.5,.9,1.5,e,{y:.55});let s=1.45;for(let o=0;o<8;o++)n.cyl(.8,.6,.94,4,e,{y:s,ry:Ft/4}),n.cyl(.83,.83,.05,4,i,{y:s+.92,ry:Ft/4}),n.box(.12,.12,.04,"#d9b44a",{y:s+.35,z:.47}),s+=.97;n.cyl(.42,.52,.6,4,e,{y:s,ry:Ft/4}),s+=.6,n.cyl(.24,.3,.5,4,i,{y:s,ry:Ft/4}),s+=.5,n.cyl(.025,.08,1.7,6,"#e3e7ea",{y:s}),n.mark("beacon101",0,1.45,0,{top:s+1.7}),n.mark("stand",-.8,.55,1.1,{}),n.mark("stand",.6,.55,1.15,{}),en(n,-1.3,1.1,t,"round",.7),en(n,1.25,1.1,t,"round",.7)}},raoheGate:{name:"饒河街夜市",slots:["FL","FR"],build(n,{rng:t,slot:e}){for(const i of[-1,1])n.box(.26,2.2,.26,"#b3261e",{x:i*1.2,z:.4}),n.box(.38,.22,.38,"#d9a520",{x:i*1.2,z:.4});n.box(2.8,.42,.3,"#b3261e",{y:2,z:.4}),n.box(2.3,.28,.04,"#ffd23f",{y:2.07,z:.57,bucket:"neon"}),n.mark("halo",0,2.2,.7,{color:"#ffcf3f",size:2.4}),Wo(n,0,2.42,.4,3.2,.7,"#2f8f5b",{h:.38}),Vn(n,[-1.2,1.85,.62],[1.2,1.85,.62],5,t,{s:.55}),Io(n,-.75,-.55,0,t),Io(n,.85,-.55,0,t),n.cyl(.26,.3,.55,10,"#a0552e",{x:.05,z:-.15}),n.cyl(.2,.24,.05,10,"#ff7b2e",{x:.05,y:.55,z:-.15,bucket:"neon"}),n.mark("halo",.05,.6,-.15,{color:"#ff8a3d",size:1.3}),n.mark("steam",.05,.65,-.15,{});for(let i=0;i<5;i++)n.mark("stand",-1+i*.5,0,.2+i%2*.35,{ry:Ft*(i%2)})}},mainStation:{name:"台北車站",slots:["BC"],build(n,{rng:t}){n.box(4.2,.1,3,"#c9c2b4"),n.box(3.6,1.5,2.2,"#e6d7b5",{y:.1,z:-.2});for(let e=0;e<6;e++)n.box(.32,.95,.03,"#ffe7b8",{x:-1.5+e*.6,y:.35,z:.91,bucket:"glow"});n.box(1.3,.85,.08,"#cfeaff",{y:.1,z:.93,bucket:"glow"}),n.box(3.9,.1,2.5,"#d8c7a2",{y:1.6,z:-.2}),n.hip(3.9,1,2.4,"#55654f",{y:1.7,z:-.2}),n.box(1.3,.06,.06,"#d9a520",{y:2.55,z:-.2});for(let e=0;e<4;e++)Lm(n,-1.4+e*.6,1.2,Ft/2);for(let e=0;e<6;e++)n.mark("stand",-1.6+e*.6,.1,1.15+e%2*.25,{ry:e%3-1});n.mark("halo",0,1,1.1,{color:"#e8f4ff",size:2.6})}},izakayaLanterns:{name:"條通",slots:["BL","BR","FL","FR"],build(n,{rng:t}){n.box(3,.02,2.2,"#5d5650");for(let e=0;e<3;e++){const i=-1+e*1,s=ht(t,["#6b4a32","#5a3d2b","#7a5a40"]);n.box(.92,1.6,1.1,s,{x:i,z:-.5}),n.box(.8,.75,.03,ht(t,["#ffd08a","#ffc27a","#ffe0a8"]),{x:i,y:.08,z:.06,bucket:"glow"}),Pm(n,i,.62,.08,.7,ht(t,["#1f2a44","#5a1f1f","#e8e0d0"])),n.gable(.98,.3,1.2,"#3b3b3b",{x:i,y:1.6,z:-.5}),n.box(.12,.5,.3,"#fff7e6",{x:i+.38,y:.9,z:.2,bucket:"neon"}),n.mark("halo",i+.38,1.15,.3,{color:"#fff2d0",size:1}),Mn(n,i-.3,1.2,.2,e%2?"#f4efe6":"#d7262e",.6)}Vn(n,[-1.4,1.75,.5],[1.4,1.75,.9],6,t,{s:.5,colors:["#d7262e","#f4efe6"]});for(let e=0;e<3;e++)n.mark("stand",-.9+e*.9,0,.55,{ry:Ft})}},deptStore:{name:"東區百貨",slots:["BC","BR","BL"],build(n,{rng:t}){n.box(3.6,4.8,2.2,"#dcdcd8",{z:-.2});for(let e=0;e<6;e++)n.box(3.3,.45,.03,e%2?"#ffe7c4":"#d8f0ff",{y:.35+e*.75,z:.91,bucket:"glow"});n.box(1.6,1.2,.05,"#ff5fa2",{x:.7,y:2.4,z:.95,bucket:"neon"}),n.box(1.5,.35,.06,"#5ef0ff",{x:.7,y:2.55,z:.96,bucket:"neon"}),n.box(1.5,.2,.06,"#ffd23f",{x:.7,y:3.1,z:.96,bucket:"neon"}),n.mark("halo",.7,2.9,1.2,{color:"#ff7ad9",size:4}),n.box(3.8,.12,2.4,"#bdbdb8",{y:4.8,z:-.2}),n.box(2.4,.08,.6,"#cfd4d8",{y:1,z:1.15});for(let e=0;e<5;e++)n.mark("stand",-1.4+e*.7,0,1.25+e%2*.2,{ry:e%3-1})}},neon:{name:"霓虹街",slots:["BR","BL","FR","FL"],build(n,{rng:t}){const e=["#ff4fd8","#5ef0ff","#ffd23f","#a6ff4f","#ff7a45","#b388ff"];for(let i=0;i<2;i++){const s=-.7+i*1.45,o=2.6+i*.7;n.box(1.35,o,1.6,ht(t,se.tile),{x:s,z:-.3}),n.box(1.2,.9,.03,ht(t,["#ffe0a8","#f3c6ff"]),{x:s,y:.1,z:.51,bucket:"glow"});for(let a=1;a<3;a++)pa(n,s,1.1+a*.65,.51,.8,.35,t);for(let a=0;a<3;a++){const r=ht(t,e),l=1+a*.75+t()*.2;n.box(.08,.6,.36,r,{x:s+.62-a*.04,y:l,z:.7,bucket:"neon"}),n.mark("halo",s+.62,l+.3,.75,{color:r,size:1.5})}}n.box(2.4,.3,.06,"#ff4fd8",{x:0,y:2.9,z:.55,bucket:"neon"}),n.mark("halo",0,3.05,.7,{color:"#ff4fd8",size:2.6});for(let i=0;i<3;i++)n.mark("stand",-.8+i*.8,0,.9,{ry:Ft})}},redHouse:{name:"西門紅樓",slots:["BL","BR","FL"],build(n,{rng:t}){const e="#a83a2a",i="#efe3cf";n.box(3,.08,2.4,"#c9b9a0"),n.cyl(1,1,1.65,8,e,{x:-.3,y:.08,z:.25,ry:Ft/8});for(const s of[.75,1.65])n.cyl(1.04,1.04,.08,8,i,{x:-.3,y:s,z:.25,ry:Ft/8});for(let s=0;s<8;s++){const o=s/8*Ft*2,a=t()<.7?"#ffd98a":"#34445e";for(const r of[.25,1])n.box(.26,.4,.03,a,{x:-.3+Math.sin(o)*.93,y:r,z:.25+Math.cos(o)*.93,ry:o,bucket:"glow"})}n.cyl(.3,1.1,.6,8,"#4a3b36",{x:-.3,y:1.73,z:.25,ry:Ft/8}),n.cyl(.2,.22,.32,8,i,{x:-.3,y:2.3,z:.25,ry:Ft/8}),n.cone(.26,.42,8,"#4a3b36",{x:-.3,y:2.62,z:.25,ry:Ft/8}),n.box(1.6,1.15,1.1,e,{x:.7,y:.08,z:-.65}),n.gable(1.7,.4,1.2,"#4a3b36",{x:.7,y:1.23,z:-.65});for(let s=0;s<3;s++)n.box(.24,.42,.03,"#ffd98a",{x:.25+s*.45,y:.4,z:-.09,bucket:"glow"});n.mark("halo",-.3,1.2,1.3,{color:"#ffd9a0",size:2.6});for(let s=0;s<4;s++)n.mark("stand",-1.2+s*.6,.08,1.35,{ry:Ft})}},longshanTemple:{name:"龍山寺",slots:["BC"],build(n,{rng:t}){n.box(4,.1,3,"#c4b6a0"),n.box(2.6,1.6,1,"#d8c8b0",{y:.1,z:-1});for(const e of[-1,-.35,.35,1])n.cyl(.06,.06,1.6,8,"#b3261e",{x:e,y:.1,z:-.48});Wo(n,0,1.7,-1,3,1.3,"#d9822b",{h:.5}),Wo(n,0,2.25,-1,2.2,.9,"#d9822b",{h:.42}),Eu(n,0,.45,0,t,1.05,{roof:"#d9822b"}),Vn(n,[-1.8,1.6,1.4],[1.8,1.6,1.4],7,t,{s:.5});for(let e=0;e<6;e++)n.mark("stand",-1.5+e*.6,.1,1.45+e%2*.2,{ry:Ft})}},temple:{name:"廟口",slots:["BL","BR","BC"],build(n,{rng:t}){Eu(n,0,-.1,0,t,.9),en(n,1.45,-.6,t,"banyan",.5)}},outlet:{name:"林口商場",slots:["BC","BR"],build(n,{rng:t}){n.box(4,.08,3,"#d9d6cf"),n.box(3.8,1.5,2,"#f2efe8",{y:.08,z:-.4}),n.cylC(1,3.9,12,"#e3ddd2",{y:1.58,z:-.4,rz:Ft/2,sx:1,sz:1}),n.box(3.9,1,2.1,"#f2efe8",{y:.58,z:-.4});for(let i=0;i<7;i++)n.box(.04,1.1,.04,"#a47148",{x:-1.8+i*.6,y:.3,z:.62});n.box(3.4,.8,.03,"#ffe9c7",{y:.2,z:.61,bucket:"glow"});const e=["#e63946","#2a9d8f","#ffb703","#457b9d","#f4a261"];for(let i=0;i<5;i++)n.box(.03,1.6,.03,"#888",{x:-1.6+i*.8,z:1.2}),n.box(.03,.5,.3,e[i],{x:-1.6+i*.8,y:1.05,z:1.36});for(let i=0;i<6;i++)n.mark("stand",-1.5+i*.6,.08,.95+i%2*.2,{ry:i%3-1});en(n,-1.8,1,t,"palm",.7),en(n,1.8,1,t,"palm",.7)}},nightMarketHall:{name:"士林夜市",slots:["BC"],build(n,{rng:t}){n.box(4,.06,3,"#8a8580"),n.box(3.4,1.4,1.8,"#c45c3b",{y:.06,z:-.5}),n.gable(3.6,.8,2,"#7a3b2a",{y:1.46,z:-.5}),n.box(2.8,.75,.03,"#ffd08a",{y:.12,z:.41,bucket:"glow"}),n.box(2.6,.35,.05,"#ffd23f",{y:1,z:.43,bucket:"neon"}),n.mark("halo",0,1.15,.6,{color:"#ffcf3f",size:3.2});const e=["#d7262e","#f2a516","#1f4e9c","#2a9d8f"];for(let i=0;i<4;i++)Io(n,-1.5+i*1,.95,0,t,{umbrella:e[i]});Vn(n,[-1.9,1.9,1.5],[1.9,1.9,1.5],9,t,{bulbs:!0,sag:.2});for(let i=0;i<7;i++)n.mark("stand",-1.7+i*.55,.06,1.45+i%2*.22,{ry:Ft*(i%2)})}},palms:{name:"椰林大道",slots:["FL","FR","FC","BL","BR"],build(n,{rng:t,island:e}){n.box(3,.02,.6,"#d9cfbd",{z:0});for(let i=0;i<4;i++)en(n,-1.2+i*.8,-.55,t,"palm",.95),en(n,-1.2+i*.8,.55,t,"palm",.95);if(e.id==="gongguan")for(let i=0;i<6;i++){const s=-1+i*.32;n.at(s,0,.15,.3,()=>{n.cylC(.08,.02,8,"#2a2a2a",{z:.14,y:.08,rz:Ft/2}),n.cylC(.08,.02,8,"#2a2a2a",{z:-.14,y:.08,rz:Ft/2}),n.box(.02,.02,.3,ht(t,["#e63946","#1d3557","#2a9d8f","#f4f1de"]),{y:.14})})}}},officeTowers:{name:"內湖科技園區",slots:["BC","BR"],build(n,{rng:t}){n.box(4,.06,3,"#cfd3d6");const e=[[-1.2,-.3,1.2,5.6],[.35,-.6,1.3,7],[1.5,.2,.9,4.2]];for(const[i,s,o,a]of e){const r=ht(t,["#5c7c92","#6a8aa0","#4f6f86"]);n.box(o,a,o,r,{x:i,z:s});for(let l=0;l<Math.floor(a/.5);l++)n.box(o+.02,.05,o+.02,"#c9d3da",{x:i,y:.4+l*.5,z:s}),t()<.75&&n.box(o-.1,.25,.02,ht(t,["#e8f4ff","#fff3d6","#dcefff"]),{x:i,y:.5+l*.5,z:s+o/2+.01,bucket:"glow"});n.box(o*.6,.3,o*.6,"#9fb2bf",{x:i,y:a,z:s})}for(let i=0;i<6;i++)n.mark("stand",-1.6+i*.6,.06,1.2,{ry:Ft*(i%2)})}},lake:{name:"碧湖公園",slots:["FL","FR"],water:"pond",build(n,{rng:t}){n.cyl(1.45,1.45,.04,14,"#4b9fd1",{y:0}),n.cyl(1.55,1.6,.03,14,"#b9ad94",{y:-.005});for(let e=0;e<6;e++){const i=t()*Ft*2,s=.5+t()*.7;n.cyl(.12,.12,.02,7,"#5fae55",{x:Math.sin(i)*s,y:.04,z:Math.cos(i)*s}),t()<.4&&n.ball(.04,"#ff9fc4",{x:Math.sin(i)*s,y:.08,z:Math.cos(i)*s})}for(let e=0;e<7;e++){const i=e/6,s=Math.sin(i*Ft)*.35;n.box(.32,.05,.36,"#c8382e",{x:-1.4+i*2.8*.5+.7,y:.06+s,z:-.2+i*.02})}n.hip(.9,.4,.9,"#2f8f5b",{x:1.15,y:.75,z:-.85});for(const[e,i]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.cyl(.03,.03,.75,6,"#b3261e",{x:1.15+e*.3,z:-.85+i*.3});en(n,-1.3,-.9,t,"round",.9),js(n,-.9,1.2,Ft)}},expoHall:{name:"南港展覽館",slots:["BC"],build(n,{rng:t}){n.box(4,.06,3,"#cfd3d6"),n.box(3.8,1.6,2.1,"#e9ecef",{y:.06,z:-.35});for(let e=0;e<6;e++)n.box(.66,.12,2.3,e%2?"#9fb7c9":"#bcd0de",{x:-1.6+e*.64,y:1.68+e%2*.12,z:-.35,rz:(e%2?-1:1)*.12});n.box(3.4,1.2,.03,"#d8efff",{y:.2,z:.71,bucket:"glow"});for(let e=0;e<4;e++)n.box(.5,.9,.04,ht(t,["#e63946","#2a9d8f","#ffb703","#457b9d"]),{x:-1.5+e,y:1.6,z:.95});for(let e=0;e<7;e++)n.mark("stand",-1.7+e*.55,.06,1.15+e%2*.25,{ry:e%3-1})}},baroqueRow:{name:"迪化街",slots:["BL","BR","BC"],build(n,{rng:t}){const e=["#a9533a","#b5603f","#c98a5a","#9c4a33"];for(let i=0;i<3;i++){const s=-1+i*1,o=e[i%e.length],a=2+i%2,r=1.2+(a-1)*.95;n.box(.98,r,1.8,o,{x:s,z:-.2}),n.box(.7,.8,.03,ht(t,["#ffd98a","#ffe0a8"]),{x:s,y:.08,z:.71,bucket:"glow"});for(let l=1;l<a;l++){const c=1.2+(l-1)*.95+.25;n.box(.4,.45,.03,t()<.7?"#ffd98a":"#34445e",{x:s,y:c,z:.71,bucket:"glow"}),n.cylC(.2,.03,10,"#efe3cf",{x:s,y:c+.45,z:.72,rx:Ft/2}),n.box(.98,.06,.06,"#efe3cf",{x:s,y:c-.3,z:.72})}n.box(.98,.35,.12,o,{x:s,y:r,z:.64}),n.gable(.14,.35,.6,o,{x:s,y:r+.35,z:.64,ry:Ft/2}),n.cylC(.09,.03,10,"#efe3cf",{x:s,y:r+.47,z:.71,rx:Ft/2}),n.ball(.06,"#efe3cf",{x:s-.44,y:r+.42,z:.64}),n.ball(.06,"#efe3cf",{x:s+.44,y:r+.42,z:.64})}for(let i=0;i<5;i++)n.cyl(.11,.13,.2,8,ht(t,["#e8d3a8","#d4a373","#b5838d","#c9b37e"]),{x:-1.3+i*.55,z:.95});for(let i=0;i<3;i++)n.mark("stand",-.9+i*.9,0,1.2,{ry:Ft})}},nightStalls:{name:"夜市",slots:["FR","FL","FC"],build(n,{rng:t}){n.box(3,.02,2.2,"#77716b");const e=["#d7262e","#f2a516","#1f4e9c","#2a9d8f","#e76f51","#7b4b94"];for(let i=0;i<3;i++)Io(n,-1+i*1,-.55,0,t,{umbrella:e[i]}),Io(n,-1+i*1,.75,Ft,t,{umbrella:e[i+3]});Vn(n,[-1.5,1.85,.1],[1.5,1.85,.1],9,t,{bulbs:!0,sag:.18,colors:["#ffe3a1","#ffd0d0","#fff3b0"]}),Mi(n,1.2,.1,t,{n:3,round:!1});for(let i=0;i<6;i++)n.mark("stand",-1.2+i*.5,0,.1+i%2*.12,{ry:i%2*Ft})}},hotspring:{name:"北投溫泉",slots:["BC"],extra:{slot:"FL",build:"thermalValley"},build(n,{rng:t}){n.box(3.8,.3,2.6,"#9a9488",{z:-.2}),n.box(3.4,1,2,"#6b4a32",{y:.3,z:-.3});for(let e=0;e<5;e++)n.box(.5,.55,.03,"#ffd9a0",{x:-1.3+e*.65,y:.45,z:.71,bucket:"glow"});n.box(3.6,.1,2.2,"#efe6d6",{y:1.3,z:-.3}),n.box(2.6,.75,1.5,"#efe6d6",{y:1.4,z:-.4});for(let e=0;e<4;e++)n.box(.4,.4,.03,"#ffd9a0",{x:-.95+e*.63,y:1.55,z:.36,bucket:"glow"});n.hip(3,.7,1.9,"#3a3d42",{y:2.15,z:-.4}),n.gable(1.2,.5,.2,"#3a3d42",{y:1.95,z:.5}),Mn(n,-1.4,1,.85,"#f4efe6",.6),Mn(n,1.4,1,.85,"#f4efe6",.6),n.mark("steam",-1.6,1.3,-1.2,{}),n.mark("steam",1.6,1.3,-1.2,{});for(let e=0;e<3;e++)n.mark("stand",-.8+e*.8,.3,1,{ry:Ft})}},thermalValley:{name:"地熱谷",slots:[],build(n,{rng:t}){n.cyl(1.35,1.45,.05,11,"#b8d8c8",{y:0}),n.cyl(1.2,1.2,.04,11,"#8fd3c3",{y:.03});for(let e=0;e<9;e++){const i=e/9*Ft*2;n.ball(.18+t()*.12,"#8a8378",{x:Math.sin(i)*1.35,y:.06,z:Math.cos(i)*1.35,sy:.6})}for(let e=0;e<10;e++){const i=e/10*Ft*2;n.box(.03,.4,.03,"#5c4a3a",{x:Math.sin(i)*1.6,z:Math.cos(i)*1.6})}for(let e=0;e<4;e++)n.mark("steam",(t()-.5)*1.4,.1,(t()-.5)*1.2,{big:!0});n.mark("stand",.4,0,1.75,{ry:Ft}),n.mark("stand",-.5,0,1.7,{ry:Ft})}},jiufen:{name:"九份老街",slots:["BC"],build(n,{rng:t}){lf(n,2.4,2.6,4,["#7fae67","#86b56e","#79a862","#8cbb73"],9);const e=[[-1.4,.2,.8,0],[1.3,.3,.8,1],[-.9,-.8,1.45,1],[.95,-.6,1.45,2],[-.3,-1.4,2,2],[.5,.65,.2,0]];for(const[i,s,o]of e){const a=ht(t,["#8a5a3c","#6b4a32","#d9cdb8","#a67c52"]);n.box(.75,.7,.6,a,{x:i,y:o,z:s}),n.gable(.85,.28,.7,ht(t,["#3a3d42","#2f4f4f","#4a3b36"]),{x:i,y:o+.7,z:s}),n.box(.5,.3,.03,"#ffcf8a",{x:i,y:o+.2,z:s+.31,bucket:"glow"}),Mn(n,i-.25,o+.55,s+.38,"#d7262e",.45),Mn(n,i+.25,o+.55,s+.38,"#d7262e",.45)}for(let i=0;i<8;i++)n.box(.45,.1,.3,"#b9b2a6",{x:.05,y:i*.3,z:1.6-i*.38});n.box(1.1,.9,.8,"#5a3d2b",{x:.1,y:2.6,z:-.5}),n.box(1,.4,.03,"#ffc27a",{x:.1,y:2.85,z:-.09,bucket:"glow"}),n.gable(1.25,.4,.95,"#3a3d42",{x:.1,y:3.5,z:-.5});for(let i=0;i<5;i++)Mn(n,-.35+i*.22,3.35,-.02,"#d7262e",.4);for(let i=0;i<5;i++)n.mark("stand",-.3+i*.2,.3*i,1.55-i*.38,{ry:Ft})}},queenHead:{name:"野柳女王頭",slots:["FR"],water:"sea",build(n,{rng:t}){n.cyl(1.2,1.5,.3,9,"#c9a77a",{x:.1,y:-.12,z:-.2});for(let e=0;e<6;e++)n.ball(.2+t()*.15,"#b89268",{x:-.9+t()*1.8,y:.1,z:-.8+t()*1,sy:.6});n.cyl(.11,.2,.75,8,"#c19a6b",{x:.2,y:.15,z:.1}),n.ball(.38,"#d1a876",{x:.28,y:1.08,z:.08,sx:.85,sy:.75,sz:1.15},1),n.ball(.2,"#c49a6c",{x:.36,y:1.33,z:.25,sy:.6},1),n.mark("stand",-.5,.18,.4,{ry:.6}),n.mark("stand",-.7,.18,0,{ry:1.2})}},loversBridge:{name:"淡水情人橋",slots:["FR"],water:"river",build(n,{rng:t}){for(let e=0;e<9;e++){const i=e/8,s=-1.5+i*3,o=.12+Math.sin(i*Ft)*.45;n.box(.5,.06,.38,"#f4f2ee",{x:0,y:o,z:s}),n.box(.04,.16,.38,"#d9d9d9",{x:-.25,y:o+.06,z:s}),n.box(.04,.16,.38,"#d9d9d9",{x:.25,y:o+.06,z:s})}n.rod([.3,.2,-1.2],[.55,2.4,.2],.1,"#f8f8f8");for(let e=0;e<6;e++)n.rod([.55,2.3-e*.12,.2],[.22,.6,-1.2+e*.5],.012,"#dcdcdc");n.mark("halo",.55,2.4,.2,{color:"#cfe6ff",size:1.6}),n.mark("stand",0,.6,0,{ry:Ft/2}),n.mark("stand",.1,.55,.4,{ry:-Ft/2})}},boats:{name:"淡水渡船頭",slots:["FL"],water:"river",build(n,{rng:t}){n.box(1,.12,.4,"#8b6a4a",{x:-.6,y:0,z:-1.05});for(let e=0;e<3;e++)n.box(.06,.3,.06,"#5c4030",{x:-1+e*.4,y:-.2,z:-.9});n.mark("boat",-.3,0,-.2,{ry:Ft/2,range:1.2}),n.mark("boat",.9,0,.5,{ry:-Ft/2,range:.8}),n.mark("stand",-.9,.12,-1.1,{ry:Ft})}},stationTower:{name:"板橋車站",slots:["BC","BR"],build(n,{rng:t}){n.box(4,.06,3,"#cfd3d6"),n.box(2.6,1.8,2,"#9fb7c9",{x:-.5,z:-.3});for(let e=0;e<3;e++)n.box(2.4,.35,.03,"#e8f4ff",{x:-.5,y:.25+e*.55,z:.71,bucket:"glow"});n.box(2.8,.15,2.2,"#e3e7ea",{x:-.5,y:1.8,z:-.3}),n.box(1.1,6.2,1.1,"#7f9aaa",{x:1.35,z:-.6});for(let e=0;e<11;e++)n.box(1.12,.06,1.12,"#d8e2e8",{x:1.35,y:.5+e*.55,z:-.6});for(let e=0;e<11;e++)t()<.7&&n.box(.9,.25,.02,"#fff3d6",{x:1.35,y:.6+e*.55,z:-.04,bucket:"glow"});n.box(.8,.5,.8,"#b8c7d1",{x:1.35,y:6.2,z:-.6}),n.ball(.06,"#ff3b30",{x:1.35,y:6.8,z:-.6,bucket:"neon"});for(let e=0;e<6;e++)n.mark("stand",-1.6+e*.6,.06,1.1+e%2*.2,{ry:e%3-1})}},hillHouses:{name:"寶藏巖",slots:["BL","BR","BC"],build(n,{rng:t}){lf(n,1.6,1.4,3,["#7fae67","#8cbb73","#79a862"],8);const e=[[-.8,.5,0],[.7,.4,0],[-.4,-.3,.47],[.5,-.4,.47],[0,-.9,.93]];for(const[i,s,o]of e){const a=ht(t,["#f2d7a7","#cde2d0","#f2b8a2","#bcd4e6","#efe6d6"]);n.box(.6,.55,.5,a,{x:i,y:o,z:s}),n.box(.65,.05,.55,ht(t,se.sheet),{x:i,y:o+.55,z:s}),n.box(.24,.22,.03,t()<.6?"#ffd98a":"#34445e",{x:i,y:o+.18,z:s+.26,bucket:"glow"}),t()<.5&&mh(n,i,o+.5,s+.3,.4,t)}for(let i=0;i<4;i++)n.box(.25,.08,.22,"#c9c1b4",{x:.15,y:i*.32,z:1-i*.35});n.mark("stand",.15,.4,.6,{ry:Ft})}},teaTerraces:{name:"貓空茶園",slots:["BC"],build(n,{rng:t}){lf(n,2.6,2.8,5,["#5f9f4f","#4f8f45","#67a956","#4a8a40","#5a9a4b"],10);for(let e=0;e<4;e++){const i=2.3-e*.45,s=(e+1)*.56;for(let o=0;o<9;o++){const a=-Ft*.75+o/8*Ft*1.5;n.ball(.13,"#3e7d36",{x:Math.sin(a)*i,y:s,z:Math.cos(a)*i,sy:.7})}}n.box(1.2,.7,.9,"#7a5a40",{y:2.8,z:-.3}),n.box(1,.35,.03,"#ffc27a",{y:3,z:.16,bucket:"glow"}),n.gable(1.35,.4,1.05,"#3a3d42",{y:3.5,z:-.3}),n.box(1.3,.05,.6,"#8b6a4a",{y:2.8,z:.45});for(let e=0;e<4;e++)Mn(n,-.45+e*.3,3.35,.2,"#d7262e",.4);Mi(n,.35,.5,t,{n:2,round:!0}),n.mark("gondolaTop",1,3.15,.2,{}),n.mark("sit",-.3,2.95,.55,{ry:Ft,seat:"stool"})}},gondola:{name:"貓空纜車",slots:["FR","FL"],build(n,{rng:t}){n.box(1.6,1.2,1.2,"#e9ecef",{y:0,z:-.2}),n.box(1.4,.5,.03,"#d8efff",{y:.3,z:.41,bucket:"glow"}),n.box(1.8,.12,1.4,"#2f8f5b",{y:1.2,z:-.2}),n.cylC(.4,.15,14,"#59606a",{y:1.5,z:-.2}),n.box(.15,1.2,.15,"#9aa0a6",{x:-.6,y:1.32,z:-.6}),n.mark("gondolaBase",0,1.6,-.2,{}),n.mark("stand",-.4,0,.75,{ry:Ft}),n.mark("stand",.3,0,.8,{ry:Ft})}},brickArcade:{name:"三峽老街",slots:["BL","BC","BR"],build(n,{rng:t}){const e="#b0573c";n.box(3,2,1.4,e,{z:-.5}),n.box(3,.04,.6,"#c9b08f",{z:.5});for(let i=0;i<4;i++){const s=-1.5+i;n.box(.22,1.25,.22,e,{x:s+(i===0?.11:0),z:.7})}for(let i=0;i<3;i++){const s=-1+i;n.box(.8,.7,.03,ht(t,["#ffd98a","#ffe0a8"]),{x:s,y:.1,z:.22,bucket:"glow"}),n.cylC(.4,.22,12,e,{x:s,y:1.1,z:.7,rx:Ft/2,sy:.22}),n.box(.35,.4,.03,t()<.7?"#ffd98a":"#34445e",{x:s,y:1.45,z:.81,bucket:"glow"}),n.box(.98,.45,.14,e,{x:s,y:2,z:.75}),n.gable(.14,.3,.5,"#efe3cf",{x:s,y:2.45,z:.75,ry:Ft/2})}n.box(3,.9,.22,e,{y:1.25,z:.7}),n.box(3.04,.06,.26,"#efe3cf",{y:1.25,z:.7}),n.box(.6,.45,.35,"#d9a520",{x:.9,z:1.05}),n.box(.55,.15,.3,"#fff1c4",{x:.9,y:.45,z:1.05,bucket:"glow"});for(let i=0;i<3;i++)n.mark("stand",-.9+i*.8,.04,.95,{ry:Ft})}},kilns:{name:"鶯歌陶瓷",slots:["BR","BL","FR","FL"],build(n,{rng:t}){n.cylC(.75,1.8,10,"#a85a3c",{x:-.4,y:0,z:-.2,rz:Ft/2}),n.box(1.8,.05,1.5,"#8a8378",{x:-.4,y:-.02,z:-.2}),n.box(.5,.5,.05,"#ff8a3d",{x:-.4,y:.05,z:.56,bucket:"neon"}),n.mark("halo",-.4,.3,.7,{color:"#ff8a3d",size:1.4}),n.box(.45,2.8,.45,"#9c4a33",{x:.95,z:-.6}),n.box(.55,.12,.55,"#7a3a28",{x:.95,y:2.8,z:-.6}),n.mark("smoke",.95,3,-.6,{});for(let e=0;e<7;e++){const i=-1.2+e%4*.42,s=.75+Math.floor(e/4)*.4,o=ht(t,["#7a4b2a","#3e5c76","#a3794f","#2f4f4f","#c9b37e"]);n.cyl(.12,.14,.28,10,o,{x:i,z:s}),n.ball(.15,o,{x:i,y:.25,z:s,sy:.6})}n.box(.5,.35,.4,"#8b6a4a",{x:1,z:.75}),n.cyl(.13,.13,.06,12,"#9c7a5a",{x:1,y:.35,z:.75}),n.mark("sit",1,.2,1.15,{ry:Ft,seat:"stool"})}},soyMilk:{name:"永和豆漿",slots:["BL","BR","FL","FR"],build(n,{rng:t}){n.box(2.8,1.25,1.4,"#f4f1ea",{z:-.45}),n.box(2.6,.85,.03,"#fff0c8",{y:.1,z:.26,bucket:"glow"}),n.box(2.9,.45,.08,"#d7262e",{y:1.25,z:.26,bucket:"neon"}),n.box(2.4,.22,.09,"#ffe14d",{y:1.36,z:.27,bucket:"neon"}),n.mark("halo",0,1.45,.5,{color:"#ff6b5b",size:3}),n.box(3,.08,1.6,"#cfcfca",{y:1.7,z:-.45}),n.box(1.2,.55,.4,"#c6ccd1",{x:-.7,z:.55}),n.cyl(.24,.2,.3,10,"#9ea4aa",{x:-1,y:.55,z:.55}),n.cyl(.22,.2,.06,10,"#d4b483",{x:-.4,y:.55,z:.55}),n.mark("steam",-1,.9,.55,{big:!0}),n.mark("steam",-.4,.7,.55,{}),Mi(n,.55,.65,t,{n:3,round:!1}),Mi(n,1.2,.95,t,{n:2,round:!1})}},goldenPagoda:{name:"緬甸街",slots:["BR","BL","BC"],build(n,{rng:t}){const e="#e0b23a";n.box(2,.3,2,"#f2efe8",{z:-.2}),n.box(1.6,.25,1.6,"#f2efe8",{y:.3,z:-.2}),n.cyl(.62,.72,.3,12,e,{y:.55,z:-.2}),n.ball(.62,e,{y:1.1,z:-.2,sy:.8},1),n.cyl(.18,.32,.35,12,e,{y:1.5,z:-.2}),n.cone(.18,1.1,12,e,{y:1.85,z:-.2}),n.ball(.06,"#ffffff",{y:2.98,z:-.2,bucket:"neon"}),n.mark("halo",0,1.6,-.2,{color:"#ffd36b",size:3.2}),n.box(1,1,.8,"#f2e6c9",{x:-1,z:.8}),n.box(1,.25,.05,"#1e7a46",{x:-1,y:.75,z:1.21,bucket:"neon"}),n.box(.8,.5,.03,"#fff0c8",{x:-1,y:.15,z:1.21,bucket:"glow"}),en(n,1.1,.8,t,"palm",.6),n.mark("stand",.2,0,.95,{ry:Ft})}},bitanBridge:{name:"碧潭吊橋",slots:["FL"],water:"river",build(n,{rng:t}){for(const e of[-1.35,1.35]){for(const i of[-.32,.32])n.box(.12,1.5,.12,"#f4f2ee",{x:i,z:e});n.box(.8,.14,.14,"#f4f2ee",{y:1.5,z:e}),n.box(.5,.2,.05,"#c8102e",{y:1.25,z:e+(e>0?.08:-.08)})}for(let e=0;e<12;e++){const i=e/11,s=-1.35+i*2.7,o=.35-Math.sin(i*Ft)*.1;n.box(.5,.04,.25,"#b9a58a",{y:o,z:s});for(const a of[-.27,.27]){const r=1.5-Math.sin(i*Ft)*.95;n.box(.02,r-o,.02,"#e8e8e8",{x:a,y:o,z:s})}}for(const e of[-.27,.27]){let i=null;for(let s=0;s<=8;s++){const o=s/8,a=[e,1.5-Math.sin(o*Ft)*.95,-1.35+o*2.7];i&&n.rod(i,a,.03,"#f4f2ee"),i=a}}n.mark("halo",0,1.6,-1.35,{color:"#ffe3a1",size:1.2}),n.mark("halo",0,1.6,1.35,{color:"#ffe3a1",size:1.2}),n.mark("stand",0,.3,-.3,{ry:Ft/2}),n.mark("stand",.05,.3,.5,{ry:-Ft/2})}},swanBoats:{name:"碧潭天鵝船",slots:["FR"],water:"river",build(n,{rng:t}){n.box(.9,.12,.5,"#8b6a4a",{x:.6,y:0,z:-1.05}),n.mark("swan",-.5,0,-.2,{ry:.6,range:.6}),n.mark("swan",.4,0,.3,{ry:-.4,range:.5}),n.mark("swan",-.1,0,.7,{ry:2.5,range:.5}),n.mark("stand",.6,.12,-1.1,{ry:Ft})}}},Sl={boat:OM,swan:FM,taxi:Lm},wl='"PingFang TC","Noto Sans TC","Microsoft JhengHei","Heiti TC",sans-serif',$M='"BiauKai","Kaiti TC","TW-Kai","DFKai-SB","STKaiti","Noto Serif TC",serif',Xo={W:512,H:192,ASPECT:512/96,VW:.5};function BM(n){var t;return["oldhouse","stall"].includes((t=n.look)==null?void 0:t.style)?$M:wl}function zp(n,t,e,i,s,o,a=20){let r=s;for(n.font=`${i} ${r}px ${e}`;n.measureText(t).width>o&&r>a;)r-=2,n.font=`${i} ${r}px ${e}`;return r}function HM(n,t,e=1){var E,w,U,X;const i=Math.round(Xo.W*e),s=Math.round(Xo.H*e),o=s/2,a=document.createElement("canvas");a.width=i,a.height=s;const r=a.getContext("2d"),[l,c]=qh[(E=n.look)==null?void 0:E.sign]||qh.red,f=BM(n),u=e;r.fillStyle=l,r.fillRect(0,0,i,o);const h=r.createLinearGradient(0,0,0,o);h.addColorStop(0,"rgba(255,255,255,0.18)"),h.addColorStop(.5,"rgba(255,255,255,0)"),h.addColorStop(1,"rgba(0,0,0,0.18)"),r.fillStyle=h,r.fillRect(0,0,i,o),r.strokeStyle=c,r.globalAlpha=.85,r.lineWidth=3*u,r.strokeRect(7*u,7*u,i-14*u,o-14*u),r.globalAlpha=1;const d=!n.real,g=d?56*u:0,v=i-g,m=n.icon||((w=Kl[n.cat])==null?void 0:w.icon)||"";r.textBaseline="middle",r.fillStyle=c;const p=zp(r,n.name,f,900,66*u,Math.min(i*.66,v-60*u),26*u),_=r.measureText(n.name).width;r.font=`600 ${Math.round(22*u)}px ${wl}`;const b=n.sub||"",y=r.measureText(b).width,P=m?44*u:0,T=b&&P+_+18*u+y<v-24*u,C=P+_+(T?y+18*u:0);let A=g+(v-C)/2;if(m&&(r.font=`${Math.round(34*u)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`,r.textAlign="left",r.fillText(m,A,o/2+2*u),A+=P),r.font=`900 ${p}px ${f}`,r.textAlign="left",r.shadowColor="rgba(0,0,0,0.25)",r.shadowOffsetY=2*u,r.fillText(n.name,A,o/2+3*u),r.shadowColor="transparent",A+=_+18*u,T&&(r.font=`600 ${Math.round(22*u)}px ${wl}`,r.globalAlpha=.85,r.fillText(b,A,o/2+4*u),r.globalAlpha=1),d){const V=28*u,H=70*u;r.fillStyle="#ffc233",r.beginPath(),r.moveTo(V,0),r.lineTo(H,0),r.lineTo(0,H),r.lineTo(0,V),r.closePath(),r.fill(),r.save(),r.translate((V+H)/4,(V+H)/4),r.rotate(-Math.PI/4),r.font=`900 ${Math.round(21*u)}px ${wl}`,r.fillStyle="#3b2200",r.textAlign="center",r.fillText("示範",0,1*u),r.restore()}if(t>0){const V=Math.min(i,Math.round(o*t/Xo.VW));r.save(),r.translate(0,s),r.rotate(-Math.PI/2);const H=((U=n.look)==null?void 0:U.sign)==="white"?"#c8102e":l,q=((X=n.look)==null?void 0:X.sign)==="white"?"#fff6dc":c;r.fillStyle=H,r.fillRect(0,0,o,V),r.strokeStyle=q,r.lineWidth=3*u,r.strokeRect(6*u,6*u,o-12*u,V-12*u);const Y=14*u;if(!/[\u3400-\u9fff]/.test(n.name)){r.translate(o/2,V/2),r.rotate(Math.PI/2);const j=zp(r,n.name,f,900,o*.62,V-Y*2,10*u);return r.font=`900 ${j}px ${f}`,r.fillStyle=q,r.textAlign="center",r.textBaseline="middle",r.fillText(n.name,0,j*.04),r.restore(),{canvas:a,vPx:V}}const O=[...n.name],F=Math.min(o*.78,(V-Y*2)/O.length),ct=Math.floor(F*.92);r.font=`900 ${ct}px ${f}`,r.fillStyle=q,r.textAlign="center",r.textBaseline="middle";const K=(V-F*O.length)/2;return O.forEach((j,kt)=>r.fillText(j,o/2,K+F*(kt+.5)+ct*.04)),r.restore(),{canvas:a,vPx:V}}return{canvas:a,vPx:0}}function VM(n,t,e=Xo.W){const i=[],s=[],o=[],a=(f,u,h)=>{for(const d of[0,1,2,0,2,3])i.push(...f[d]),s.push(...u),o.push(...h[d])},r=n.h;a([[r.x0,r.y0,r.z],[r.x1,r.y0,r.z],[r.x1,r.y1,r.z],[r.x0,r.y1,r.z]],[0,0,1],[[0,.5],[1,.5],[1,1],[0,1]]);const l=n.v;if(l&&t>0){const f=t/e,u=l.x+.042,h=l.x-.042;a([[u,l.y0,l.z1],[u,l.y0,l.z0],[u,l.y1,l.z0],[u,l.y1,l.z1]],[1,0,0],[[f,0],[f,.5],[0,.5],[0,0]]),a([[h,l.y0,l.z0],[h,l.y0,l.z1],[h,l.y1,l.z1],[h,l.y1,l.z0]],[-1,0,0],[[f,0],[f,.5],[0,.5],[0,0]])}const c=new fe;return c.setAttribute("position",new te(i,3)),c.setAttribute("normal",new te(s,3)),c.setAttribute("uv",new te(o,2)),c}function GM(n,t){const e=new ha(n);return e.colorSpace=rn,e.anisotropy=t,new Qa({map:e,emissiveMap:e,emissive:16777215,emissiveIntensity:.3,roughness:.55,metalness:0})}const zs=Math.PI,Wt=1.3,qs=1.05,mn=.7,ma={snack:"#ffdc9a",noodle:"#ffd890",rice:"#ffe2a6",stirfry:"#ffd27f",hotpot:"#ffcf8f",breakfast:"#fff0c8",cafe:"#ffe6bd",dessert:"#fff1dc",drink:"#fff7e6",bar:"#ffb066",play:"#f3c6ff"};function Ys(n,t,e,i=.12){const s=-n/2+i,o=n/2-i;return{x0:s,x1:o,y0:t,y1:t+(o-s)/Xo.ASPECT,z:e+.085}}function dr(n,t,e,i){return{x:n,z0:t+.01,z1:t+.01+Xo.VW,y0:e,y1:e+i}}function WM(n,t,e="#2c2f33",i=null){const s=t.h,o=(s.x0+s.x1)/2;if(n.box(s.x1-s.x0+.08,s.y1-s.y0+.08,.08,e,{x:o,y:s.y0-.04,z:s.z-.085+.04-.002}),i){const r=s.x1-s.x0+.14,l=s.y1-s.y0+.14,c=s.z+.01;n.box(r,.03,.03,i,{x:o,y:s.y1+.04,z:c,bucket:"neon"}),n.box(r,.03,.03,i,{x:o,y:s.y0-.07,z:c,bucket:"neon"}),n.box(.03,l,.03,i,{x:s.x0-.07,y:s.y0-.07,z:c,bucket:"neon"}),n.box(.03,l,.03,i,{x:s.x1+.07,y:s.y0-.07,z:c,bucket:"neon"}),n.mark("halo",o,(s.y0+s.y1)/2,c+.1,{color:i,size:2.6})}const a=t.v;a&&(n.box(.08,a.y1-a.y0+.08,a.z1-a.z0+.05,e,{x:a.x,y:a.y0-.04,z:(a.z0+a.z1)/2+.01}),n.mark("halo",a.x,(a.y0+a.y1)/2,(a.z0+a.z1)/2,{color:"#ffe4b0",size:1.6,sign:!0})),n.mark("halo",o,(s.y0+s.y1)/2,s.z+.15,{color:"#fff0c8",size:2.2,sign:!0})}function fc(n,t,e,i,s,o){n.box(t,i,.03,s,{y:.04,z:e,bucket:"glow"}),n.box(t*.9,.42,.06,"#3a3430",{y:.04,z:e+.03}),o()<.6&&n.box(.35,.5,.05,"#4a4038",{x:t*.25,y:.46,z:e+.03}),n.box(t+.1,.17,.12,"#8f969c",{y:.04+i,z:e+.06})}function yh(n,t,e){n.box(t,.04,mn,"#cdbd9f",{z:e-mn/2}),n.box(t,.05,.06,"#9a8a72",{z:e-.03})}function XM(n,t){const{w:e,d:i,floors:s,rng:o,shop:a}=t,r=i/2,l=Wt+(s-1)*qs,c=ht(o,se.tile),f=ht(o,se.iron);n.box(e-.04,Wt,i-mn,Ie(c,-.07),{z:-mn/2}),yh(n,e,r);for(const h of[-1,1])n.box(.22,Wt,.22,c,{x:h*(e/2-.11),z:r-.11});fc(n,e-.62,r-mn+.015,Wt-.3,ma[a.cat]||"#ffe0a0",o),n.box(e,l-Wt,i,c,{y:Wt});for(let h=2;h<=s;h++){const d=Wt+(h-2)*qs;h>2&&n.box(e+.03,.05,i+.03,Ie(c,-.1),{y:d-.025});const g=h===2?d+.64:d+.27,v=h===2?.3:.5;for(const m of[-1,1]){const p=m*e*.22;pa(n,p,g,r+.005,e*.3,v,o),o()<.72&&rc(n,p,g,r,e*.32,v+.03,f,o)}o()<.45&&ph(n,-e*.44,g+.02,r,0),h===s&&o()<.35&&mh(n,-e*.22,g+v+.02,r+.17,e*.3,o);for(const m of[-1,1])n.box(.03,v,i*.3,o()<.55?ht(o,se.lit):"#34445e",{x:m*(e/2+.01),y:g,z:-i*.15,bucket:"glow"})}n.box(e+.06,.07,i+.06,Ie(c,-.15),{y:l}),gh(n,e,i,l+.07,Ie(c,-.04)),lc(n,e,i,l+.07,o);const u={h:Ys(e,Wt+.02,r),v:dr(e/2-.2,r,Wt+.68,Se((s-1)*.92,1.1,2.6))};return{H:l,G:Wt,sign:u,arcade:!0,front:{x:0,y:Wt-.26,w:e-.62,h:Wt-.3,z:r-mn+.1}}}function jM(n,t){const{w:e,d:i,rng:s,shop:o}=t,a=Math.min(3,Math.max(1,t.floors)),r=i/2,l=ht(s,["#a9533a","#b5603f","#9c4a33","#b8664a"]),c="#efe3cf",f=Wt+(a-1)*qs;n.box(e-.04,Wt,i-mn,Ie(l,-.05),{z:-mn/2}),yh(n,e,r);for(const h of[-1,1])n.box(.26,Wt,.26,l,{x:h*(e/2-.13),z:r-.13});n.box(e-.5,.15,.24,l,{y:Wt-.15,z:r-.12});for(const h of[-1,1])n.box(.32,.12,.24,l,{x:h*(e/2-.4),y:Wt-.3,z:r-.12,rz:h*.62});if(fc(n,e-.7,r-mn+.015,Wt-.36,ma[o.cat]||"#ffe0a0",s),a>1){n.box(e,f-Wt,i,l,{y:Wt});for(let h=2;h<=a;h++){const d=Wt+(h-2)*qs;n.box(e+.04,.06,i+.04,c,{y:d-.03});const g=h===2?d+.64:d+.25,v=h===2?.26:.46;for(const m of[-1,0,1]){const p=m*e*.3,_=s()<.65?ht(s,se.lit):"#34445e";n.box(.4,v,.03,_,{x:p,y:g,z:r+.005,bucket:"glow"}),n.cylC(.2,.03,10,_,{x:p,y:g+v,z:r+.005,rx:zs/2,bucket:"glow"}),n.box(.48,.05,.08,c,{x:p,y:g-.05,z:r+.03}),n.box(.08,.08,.05,c,{x:p,y:g+v+.17,z:r+.03})}}}n.box(e+.06,.09,i+.06,c,{y:f}),n.box(e,.34,.12,l,{y:f+.09,z:r-.06}),n.box(e+.04,.05,.16,c,{y:f+.43,z:r-.06}),n.gable(.14,.42,e*.5,l,{y:f+.48,z:r-.07,ry:zs/2}),n.gable(.16,.06,e*.54,c,{y:f+.88,z:r-.07,ry:zs/2}),n.cylC(.12,.03,10,c,{y:f+.68,z:r+0,rx:zs/2});for(const h of[-1,1])n.box(.1,.3,.1,c,{x:h*(e/2-.05),y:f+.48,z:r-.06}),n.ball(.07,c,{x:h*(e/2-.05),y:f+.84,z:r-.06});s()<.6&&lc(n,e*.8,i*.6,f+.09,s);const u={h:Ys(e,Wt+.02,r,.2),v:a>=2?dr(e/2-.2,r,Wt+.66,Se((a-1)*.85,1,1.9)):null};return a===1&&(u.h=Ys(e,Wt+.08,r,.25)),{H:f+.9,G:Wt,sign:u,arcade:!0,front:{x:0,y:Wt-.32,w:e-.7,h:Wt-.36,z:r-mn+.1}}}function qM(n,t){const{w:e,d:i,rng:s,shop:o}=t,a=Math.min(2,Math.max(1,t.floors)),r=i/2,l=ht(s,se.tile),c=i-1.05,f=-i/2+c,u=1.25,h=a===2?u+qs:u;n.box(e-.1,h,c,l,{z:-i/2+c/2}),fc(n,e-.7,f+.015,u-.32,ma[o.cat]||"#ffe0a0",s);const d=ht(s,se.awning);xh(n,0,u-.02,f+.52,e-.05,1.05,d);for(const v of[-1,1])n.box(.05,u-.25,.05,"#9aa0a6",{x:v*(e/2-.1),z:r-.08});if(Io(n,.3,f+.55,0,s,{shop:o.id,umbrella:!1,trim:d[0]}),n.ball(.05,"#fff3c4",{x:-.7,y:u-.25,z:f+.6,bucket:"neon"}),n.mark("halo",-.7,u-.25,f+.6,{color:"#ffd27a",size:1.3}),a===2){const v=u+.72;pa(n,-.5,v,f+.005,.8,.26,s),rc(n,-.5,v,f,.84,.3,ht(s,se.iron),s),n.box(e-.04,.07,c+.06,Ie(l,-.15),{y:h,z:-i/2+c/2}),lc(n,e-.2,c,h+.07,s)}else n.gable(e+.05,.28,c+.2,ht(s,se.sheet),{y:h,z:-i/2+c/2});const g={h:Ys(e-.25,u+.18,f,.1),v:null};return a===2&&(g.v=dr(e/2-.25,f,u+.2,1.15)),{H:Math.max(h+.3,g.h.y1),G:u,sign:g,arcade:!1,front:{x:0,y:u-.28,w:e-.7,h:u-.32,z:f+.1}}}function YM(n,t){const{w:e,d:i,rng:s,shop:o}=t,a=Math.min(3,Math.max(1,t.floors)),r=i/2,l=ht(s,["#f3efe7","#e9e4da","#34403f","#d9cfc0","#fbfaf7"]),c=ht(s,["#8b5e3c","#a47148","#6b4a32"]),f=.5,u=r-f,h=Wt+(a-1)*qs;n.box(e-.04,h,i-f,l,{z:-f/2}),n.box(e*.56,Wt-.38,.03,ma.cafe,{x:-e*.13,y:.14,z:u+.01,bucket:"glow"}),n.box(e*.6,.05,.05,c,{x:-e*.13,y:Wt-.24,z:u+.02}),n.box(e*.6,.05,.05,c,{x:-e*.13,y:.1,z:u+.02}),n.box(.48,Wt-.24,.04,c,{x:e*.3,z:u+.02}),n.box(.06,.06,.05,"#d9a520",{x:e*.22,y:.55,z:u+.05}),n.box(e-.15,.04,.55,ht(s,["#1f3b2f","#2b2b2b","#7a2e2e","#e2d6bf"]),{y:Wt-.06,z:u+.24,rx:.33}),n.box(e,.06,f,c,{z:r-f/2}),_h(n,-e/2+.2,r-.16,s,3),n.cyl(.13,.13,.03,10,"#f2efe8",{x:e*.05,y:.36,z:r-.2}),n.box(.03,.36,.03,"#333",{x:e*.05,z:r-.2});for(const g of[-1,1])n.box(.16,.2,.16,"#f2efe8",{x:e*.05+g*.28,z:r-.2}),n.mark("sit",e*.05+g*.28,.2,r-.2,{ry:g>0?-zs/2:zs/2,seat:"stool",shop:o.id});for(let g=2;g<=a;g++){const v=Wt+(g-2)*qs,m=g===2?v+.62:v+.24,p=g===2?.34:.56;pa(n,-e*.12,m,u+.005,e*.62,p,s,{litRate:.85}),n.box(e*.62+.06,.04,.05,"#222",{x:-e*.12,y:m+p,z:u+.02}),n.box(.04,p,.05,"#222",{x:-e*.12,y:m,z:u+.02})}n.box(e+.04,.07,i-f+.04,Ie(l,-.12),{y:h,z:-f/2}),gh(n,e,i-f,h+.07,Ie(l,-.05));for(let g=0;g<3;g++)n.ball(.16,ht(s,se.leaf),{x:-e/2+.4+g*.5,y:h+.25,z:-.5});Vn(n,[-e/2+.15,h+.75,u-.2],[e/2-.15,h+.75,u-.2],6,s,{bulbs:!0,sag:.15});for(const g of[-1,1])n.box(.03,.7,.03,"#333",{x:g*(e/2-.15),y:h+.07,z:u-.2});const d={h:Ys(e*.74,Wt+.06,u,.05),v:dr(e/2-.2,u,Wt+.1,.9)};return{H:h+.8,G:Wt,sign:d,arcade:!1,front:{x:-e*.13,y:Wt-.26,w:e*.56,h:Wt-.38,z:u+.06}}}function ZM(n,t){const{w:e,d:i,rng:s,shop:o}=t,a=Math.max(3,Math.min(10,t.floors)),r=i/2,l=.95,c=Wt+(a-1)*l,f=ht(s,["#d9dcdf","#bfc5ca","#e8e2d6","#c9c3b8"]);n.box(e-.04,Wt,i-mn,"#cfd2d4",{z:-mn/2}),yh(n,e,r);for(const h of[-1,1])n.box(.24,Wt,.24,f,{x:h*(e/2-.12),z:r-.12});fc(n,e-.62,r-mn+.015,Wt-.3,ma[o.cat]||"#ffe0a0",s),n.box(e,c-Wt,i,f,{y:Wt});for(let h=3;h<=a;h++){const d=Wt+(h-2)*l;n.box(e-.18,l*.58,.03,s()<.72?ht(s,se.lit):"#34445e",{y:d+.2,z:r+.01,bucket:"glow"});for(const g of[-1,1])n.box(.03,l*.58,i-.3,s()<.6?ht(s,se.lit):"#34445e",{x:g*(e/2+.01),y:d+.2,bucket:"glow"});s()<.3&&ph(n,-e*.44,d+.08,r,0)}n.box(e+.1,.16,i+.1,Ie(f,-.12),{y:c}),n.box(e*.5,.5,i*.4,Ie(f,-.05),{y:c+.16,z:-.3}),n.box(.04,.9,.04,"#777",{x:e*.3,y:c+.16,z:.3}),n.ball(.05,"#ff3b30",{x:e*.3,y:c+1.08,z:.3,bucket:"neon"}),vh(n,-e*.28,c+.16,i*.25,s);const u={h:Ys(e,Wt+.02,r),v:dr(e/2-.2,r,Wt+.7,Se((a-2)*.85,1.3,2.6))};return{H:c+.2,G:Wt,sign:u,arcade:!0,front:{x:0,y:Wt-.26,w:e-.62,h:Wt-.3,z:r-mn+.1}}}function Op(n,t,e,i,s,o,a,r,l,c){n.box(s,o,a,r,{x:t,y:e,z:i});const f=Math.floor(s/.16);for(let u=0;u<=f;u++)n.box(.03,o-.08,.03,Ie(r,-.1),{x:t-s/2+u*s/f,y:e+.04,z:i+a/2+.01});for(let u=0;u<=8;u++)n.box(.03,o-.08,.03,Ie(r,-.1),{x:t+s/2+.01,y:e+.04,z:i-a/2+u*a/8});n.box(s+.04,.06,a+.04,Ie(r,-.2),{x:t,y:e+o-.03,z:i}),c&&n.box(s-.6,o-.4,.03,c,{x:t,y:e+.12,z:i+a/2+.03,bucket:"glow"})}function KM(n,t){const{w:e,d:i,rng:s,shop:o}=t,a=Math.min(2,Math.max(1,t.floors)),r=i/2,l=ht(s,["#e76f51","#2a9d8f","#f4a261","#3d7fb8","#e9c46a"]),c=ht(s,["#264653","#e76f51","#2a9d8f","#8d99ae"]),f=e-.2,u=1.15,h=1.6,d=r-.75-h/2;Op(n,0,0,d,f,u,h,l,s,ma[o.cat]||"#ffe0a0"),a===2&&Op(n,-.15,u,d-.1,f*.82,u,h,c,s,ht(s,se.lit)),n.box(e,.08,.75,"#8b5e3c",{z:r-.375});for(const m of[-1,1])n.box(.05,1.7,.05,"#3a3a3a",{x:m*(e/2-.08),z:r-.06});Vn(n,[-e/2+.08,1.7,r-.06],[e/2-.08,1.7,r-.06],7,s,{bulbs:!0,sag:.18,colors:["#ffe3a1","#ffb3c7","#a5e8ff","#fff3b0"]}),Mi(n,-.6,r-.38,s,{n:2,shop:o.id,round:!0});const g=a===2?u*2:u,v={h:Ys(f*.86,u+.06,d+h/2+(a===2?-.1:0),.05),v:null};return a===1&&n.box(f*.9,.08,.06,"#2c2f33",{y:u,z:d+h/2+.03}),{H:Math.max(g,v.h.y1)+.2,G:u,sign:v,arcade:!1,front:{x:0,y:u-.28,w:f-.6,h:u-.4,z:d+h/2+.06}}}const Fp={tiantian:XM,oldhouse:jM,stall:qM,cafe:YM,tower:ZM,container:KM};function JM(n,t,e,i,s,o){const a=o/2,r=t.cat;if(!e.arcade){r==="drink"&&Up(n,-s/2+.3,a+.12,ht(i,["#c99a6b","#e8c39e","#9ec96b"]));return}const l=a-.32;["snack","noodle","breakfast","rice"].includes(r)?(Dp(n,-.62,l,i,{shop:t.id}),i()<.7&&Mi(n,.55,a-.3,i,{n:2,shop:t.id,round:!1})):r==="dessert"?(Dp(n,-.62,l,i,{shop:t.id,glass:"#d8f1ff"}),Mi(n,.55,a-.3,i,{n:2,shop:t.id,round:!0})):r==="stirfry"||r==="hotpot"?(Mi(n,-.55,a-.3,i,{n:4,shop:t.id,round:!0,top:"#f1ece2"}),Mi(n,.62,a+.32,i,{n:3,shop:t.id,round:!0,top:"#f1ece2"}),RM(n,s/2-.42,a-.55,i),n.mark("steam",-.55,.5,a-.3,{shop:t.id})):r==="drink"?(Up(n,-s/2+.42,a+.12,ht(i,["#c99a6b","#e8c39e","#9ec96b"])),n.box(1,.75,.3,"#f4f1ea",{x:.35,z:l+.05}),n.box(.95,.3,.03,"#fff7e0",{x:.35,y:.75,z:l+.21,bucket:"glow"})):r==="bar"?(Mn(n,-.75,Wt-.38,a-.12,"#d7262e",.75),Mn(n,.75,Wt-.38,a-.12,"#f4efe6",.75),Pm(n,0,Wt-.5,a-mn+.06,s-.8,ht(i,["#1f2a44","#5a1f1f","#2d2d2d"])),n.cyl(.16,.16,.42,10,"#7a4f2e",{x:.9,z:a-.35}),n.box(.5,.05,.5,"#5c3d24",{x:.9,y:.42,z:a-.35})):r==="play"?(Ip(n,-.8,l-.05,0,i),Ip(n,-.2,l-.05,0,i),n.box(.5,.9,.06,"#1a1a2e",{x:.75,y:.1,z:l}),n.box(.42,.6,.03,"#7cf7ff",{x:.75,y:.25,z:l+.04,bucket:"neon"})):r==="cafe"&&(_h(n,-s/2+.35,a-.15,i,3),js(n,.6,a-.2,zs))}function QM(n,t,e,i,s){var c,f;const o=Fp[(c=t.look)==null?void 0:c.style]?t.look.style:"tiantian",a=Math.max(1,Math.min(10,((f=t.look)==null?void 0:f.floors)||2)),r=Fp[o](n,{w:i,d:s,floors:a,rng:e,shop:t}),l=t.cat==="bar"?ht(e,["#ff4fd8","#5ef0ff","#ff7a45"]):t.cat==="play"?ht(e,["#5ef0ff","#ff4fd8","#a6ff4f"]):null;return WM(n,r.sign,"#2c2f33",l),JM(n,t,r,e,i,s),r.style=o,r.vLen=r.sign.v?r.sign.v.y1-r.sign.v.y0:0,r.labelY=Math.max(r.H,r.sign.v?r.sign.v.y1:0)+.45,r.queue={x:.15,z:s/2+.32},r}const ce=Math.PI,Zs=8.6,fi=Zs*Math.cos(ce/6),Ba=Array.from({length:6},(n,t)=>[Zs*Math.sin(t*ce/3),Zs*Math.cos(t*ce/3)]),tS=Array.from({length:6},(n,t)=>[Math.sin(ce/6+t*ce/3),Math.cos(ce/6+t*ce/3)]),zo=9.2,Ze={shopZ:-.8,shopW:3,shopD:2.8,shopXs:[-4.65,-1.55,1.55,4.65],road:[.62,2.48],walk:3.05,river:[3.1,5.9],queueZ:.98,slots:{BC:[0,-5.6],BL:[-4.1,-4],BR:[4.1,-4],FL:[-3.3,4.5],FR:[3.3,4.5],FC:[0,6.15]},water:{river:{bed:-.34,level:-.14},sea:{bed:-.42,level:-.17}}},$p=(Ze.road[0]+Ze.road[1])/2,eS={BC:[-2.4,-7.4,2.4,-3.9],BL:[-5.9,-5.7,-2.3,-2.35],BR:[2.3,-5.7,5.9,-2.35],FL:[-5.1,3,-1.5,6.1],FR:[1.5,3,5.1,6.1],FC:[-1.5,5.3,1.5,7.7]};function nS(n,t,e=0){return tS.every(([i,s])=>i*n+s*t<=fi-e)}function bh(n,t,e){return n==="river"?e>Ze.river[0]-.15&&e<Ze.river[1]+.15:n==="sea"?e>3&&.6*t+.8*e>4.45&&t<Fl[0]+.15&&e<Fl[1]+.15:!1}function Mh(n,t,e){let i=!1;for(let s=0,o=n.length-1;s<n.length;o=s++){const[a,r]=n[s],[l,c]=n[o];r>e!=c>e&&t<(l-a)*(e-r)/(c-r)+a&&(i=!i)}return i}const uc=(n,t,e)=>n.some(i=>Mh(i,t,e));function Sh(n){let t=0;for(let e=0;e<n.length;e++){const[i,s]=n[e],[o,a]=n[(e+1)%n.length];t+=i*a-o*s}return t/2}function Dm(n,t,e){const i=t[0]-n[0],s=t[1]-n[1],o=Math.hypot(i,s)||1;return[e*s/o,-e*i/o]}function Im(n,t,e){let i=1/0;for(let s=0;s<n.length;s++){const[o,a]=n[s],[r,l]=n[(s+1)%n.length],c=r-o,f=l-a,u=Se(((t-o)*c+(e-a)*f)/(c*c+f*f||1),0,1);i=Math.min(i,Math.hypot(t-o-c*u,e-a-f*u))}return i}function iS(n,t,[e,i],[s,o]){const a=s-e,r=o-i,l=Se(((n-e)*a+(t-i)*r)/(a*a+r*r||1),0,1);return Math.hypot(n-e-a*l,t-i-r*l)}function sS(n,t,e,i){const s=[];for(let o=0;o<n.length;o++){const a=n[o],r=n[(o+1)%n.length],l=t*a[0]+e*a[1]-i,c=t*r[0]+e*r[1]-i;if(l<=0&&s.push(a),l<0&&c>0||l>0&&c<0){const f=l/(l-c);s.push([a[0]+(r[0]-a[0])*f,a[1]+(r[1]-a[1])*f])}}return s.filter((o,a)=>{const r=s[(a+1)%s.length];return Math.abs(o[0]-r[0])+Math.abs(o[1]-r[1])>1e-6})}const Bp=(n,t)=>t.reduce((e,i)=>e.length?sS(e,...i):e,n),oS=([n,t,e])=>[-n,-t,-e],aS=n=>n.map((t,e)=>[...n.slice(0,e),oS(t)]);function Hp(n,t,e){let i=0,s=1;for(const[o,a,r]of e){const l=o*n[0]+a*n[1]-r,c=o*(t[0]-n[0])+a*(t[1]-n[1]);if(Math.abs(c)<1e-9){if(l>0)return null;continue}const f=-l/c;c>0?s=Math.min(s,f):i=Math.max(i,f)}return s-i>1e-6?[i,s]:null}function rS(n,t,e,i){const s=t*t+e*e,o=[t*i/s,e*i/s],a=[-e,t],r=[];for(let c=0;c<n.length;c++){const f=n[c],u=n[(c+1)%n.length],h=t*f[0]+e*f[1]-i,d=t*u[0]+e*u[1]-i;if(h>=0==d>=0)continue;const g=h/(h-d),v=[f[0]+(u[0]-f[0])*g,f[1]+(u[1]-f[1])*g];r.push(((v[0]-o[0])*a[0]+(v[1]-o[1])*a[1])/s)}r.sort((c,f)=>c-f);const l=[];for(let c=0;c+1<r.length;c+=2)l.push([[o[0]+a[0]*r[c],o[1]+a[1]*r[c]],[o[0]+a[0]*r[c+1],o[1]+a[1]*r[c+1]]]);return l}const rl=(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e],Fl=[fi+7,Zs+6],lS={river:{region:[[0,1,Ze.river[1]],[0,-1,-3.1]],bank:"#b0a690",bedColor:"#6f8c86"},sea:{region:[[0,-1,-3.1],[-.6,-.8,-4.6],[1,0,Fl[0]],[0,1,Fl[1]]],bank:"#e2cf9c",bedColor:"#d6c391"}};class cS{constructor(){this.pos=[],this.nor=[],this.col=[]}tri(t,e,i,s,o){const a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],r=[i[0]-t[0],i[1]-t[1],i[2]-t[2]];let l=[a[1]*r[2]-a[2]*r[1],a[2]*r[0]-a[0]*r[2],a[0]*r[1]-a[1]*r[0]];o&&l[0]*o[0]+l[1]*o[1]+l[2]*o[2]<0&&([e,i]=[i,e],l=l.map(u=>-u));const c=Math.hypot(...l)||1,f=new zt(s);for(const u of[t,e,i])this.pos.push(u[0],u[1],u[2]),this.nor.push(l[0]/c,l[1]/c,l[2]/c),this.col.push(f.r,f.g,f.b)}quad(t,e,i,s,o,a){this.tri(t,e,i,o,a),this.tri(t,i,s,o,a)}fan(t,e,i,s=fS){for(let o=1;o<t.length-1;o++)this.tri([t[0][0],e,t[0][1]],[t[o][0],e,t[o][1]],[t[o+1][0],e,t[o+1][1]],i,s)}geometry(){const t=new fe;return t.setAttribute("position",new te(this.pos,3)),t.setAttribute("normal",new te(this.nor,3)),t.setAttribute("color",new te(this.col,3)),t}}const fS=[0,1,0],uS=[0,-1,0],Vp=["#8a7461","#776656","#66594c","#574d44","#4a423b"];function hS(n,t,e){let i=1/0,s=-1/0,o=1/0,a=-1/0;for(const[h,d]of t)i=Math.min(i,h),s=Math.max(s,h),o=Math.min(o,d),a=Math.max(a,d);const r=Math.max(1.2,Math.max(s-i,a-o)/16),l=[];for(let h=i+r/2;h<s;h+=r)for(let d=o+r/2;d<a;d+=r)Mh(t,h,d)&&l.push([h,d,Im(t,h,d)]);l.sort((h,d)=>d[2]-h[2]);const c=[];for(const h of l){if(c.length>=7)break;const d=Math.min(h[2]*.95,9);if(d<.8)break;c.some(g=>Math.hypot(g[0]-h[0],g[1]-h[1])<(g[2]+d)*.75)||c.push([h[0],h[1],d])}const f=7,u=-2.2+.02;for(const[h,d,g]of c){const v=1.2+g*1.05,m=[[u,g],[u-v*.35,g*.72],[u-v*.7,g*.4]],p=m.map(([y,P],T)=>Array.from({length:f},(C,A)=>{const E=(A+T%2*.5)/f*ce*2,w=T===0?P:P*(.82+e()*.3);return[h+Math.sin(E)*w,T===0?y:y+(e()-.5)*.5,d+Math.cos(E)*w]}));for(let y=0;y<m.length-1;y++)for(let P=0;P<f;P++){const T=p[y][P],C=p[y][(P+1)%f],A=p[y+1][(P+1)%f],E=p[y+1][P],w=y===0&&e()<.22?ht(e,["#6f8a4f","#7d9655","#647f48"]):Vp[y+1];n.quad(T,C,A,E,w,[(T[0]+C[0])/2-h,-.3,(T[2]+C[2])/2-d])}const _=[h+(e()-.5)*.6,u-v,d+(e()-.5)*.6],b=p[p.length-1];for(let y=0;y<f;y++)n.tri(b[y],b[(y+1)%f],_,Vp[4],[b[y][0]-h,-.6,b[y][2]-d])}}function Um(n,t,e,i){const s=new cS,o=Ie(t,-.1),a="#9b7653",r="#86664a",l="#755a42",c=lS[i],f=i?Ze.water[i]:null,u=c==null?void 0:c.region,h=u?aS(u):null,d=[],g=[];for(const m of n){const p=Sh(m)>0?1:-1,_=Vo.triangulateShape(m.map(([b,y])=>new Mt(b,y)),[]);for(const[b,y,P]of _){const T=[m[b],m[y],m[P]];if(s.fan(T,-2.2,"#5d5046",uS),!u){s.fan(T,0,t);continue}const C=Bp(T,u);C.length>=3&&(s.fan(C,f.bed,c.bedColor),d.push(C));for(const A of h){const E=Bp(T,A);E.length>=3&&s.fan(E,0,t)}}for(let b=0;b<m.length;b++){const y=m[b],P=m[(b+1)%m.length],T=Dm(y,P,p),C=[T[0],0,T[1]],A=u?Hp(y,P,u):null,E=A?[[0,A[0],!1],[A[0],A[1],!0],[A[1],1,!1]].filter(([w,U])=>U-w>1e-6):[[0,1,!1]];for(const[w,U,X]of E){const V=rl(y,P,w),H=rl(y,P,U),q=X?[[-.6,f.bed,a]]:[[-.14,0,o],[-.6,-.14,a]];q.push([-1.35,-.6,r],[-2.2,-1.35,l]);for(const[Y,O,F]of q)s.quad([V[0],Y,V[1]],[H[0],Y,H[1]],[H[0],O,H[1]],[V[0],O,V[1]],F,C);X&&g.push({P:V,Q:H,n:T})}}u&&u.forEach(([b,y,P],T)=>{const C=u.filter((A,E)=>E!==T);for(const[A,E]of rS(m,b,y,P)){const w=Hp(A,E,C);if(!w)continue;const U=rl(A,E,w[0]),X=rl(A,E,w[1]);s.quad([U[0],f.bed,U[1]],[X[0],f.bed,X[1]],[X[0],0,X[1]],[U[0],0,U[1]],c.bank,[-b,0,-y])}}),hS(s,m,e)}const v=u?{kind:i,tris:d,level:f.level,edges:g}:null;return{geo:s.geometry(),water:v}}function cf(n,t){const e=n[0],i=Sh(e)>0?1:-1;let s=0;const o=e.map((u,h)=>{const d=e[(h+1)%e.length],g=Math.hypot(d[0]-u[0],d[1]-u[1]);return s+=g,g});let a=t()*s,r=0;for(;r<e.length-1&&a>o[r];)a-=o[r++];const l=e[r],c=e[(r+1)%e.length],f=Se(a/(o[r]||1),.05,.95);return{x:l[0]+(c[0]-l[0])*f,z:l[1]+(c[1]-l[1])*f,n:Dm(l,c,i)}}function km(n,t,e,i,s=1){const o=-2.1500000000000004;for(let a=0;a<Math.round(10*s);a++){const r=cf(t,e),l=.8+e()*2.4,c=r.x-r.n[0]*.25,f=r.z-r.n[1]*.25;n.rod([c,o,f],[c-r.n[0]*.4+(e()-.5)*.4,o-l,f-r.n[1]*.4+(e()-.5)*.4],.05,ht(e,["#5b4632","#4e3d2c","#6a5440"]))}for(let a=0;a<Math.round(16*s);a++){const r=cf(t,e);if(i&&bh(i.kind,r.x,r.z))continue;const l=2+Math.floor(e()*4),c=r.x+r.n[0]*.06,f=r.z+r.n[1]*.06;for(let u=0;u<l;u++)n.ball(.13+e()*.08,ht(e,se.leaf),{x:c+(e()-.5)*.12,y:-.1-u*.27,z:f+(e()-.5)*.12,sy:1.25})}for(let a=0;a<3;a++){const r=cf(t,e),l=1.6+e()*2.2,c=r.x+r.n[0]*l,f=r.z+r.n[1]*l;if(uc(t,c,f))continue;const u=-3.6-e()*3.6,h=.35+e()*.45;n.ball(h,ht(e,["#7a6a58","#8a7461","#66594c"]),{x:c,y:u,z:f,sx:1.25,sy:.85}),n.ball(h*.8,ht(e,se.leaf),{x:c,y:u+h*.62,z:f,sx:1.4,sy:.32})}}const dS={beitou:"hill",wenshan:"hill",xindian:"hill",northcoast:"hill",keelung:"hill",qingpu:"farm",daxi:"farm",tamsui:"town",xinzhuang:"town",neihu:"town",nangang:"town",sanying:"town"},Nm=["#ece6da","#ddd6c8","#cfd6dc","#e8d6c2","#c3cbd0","#f2ede2","#d9cfc0"],pS=["#b5523b","#8a8f94","#c46a3c","#6f7a83"],mS=["#b8d47a","#9cc865","#d8cf7a","#a7cf6e","#c9d98a"];function Ia(n,t,e,i,s=1){n.cyl(.05*s,.07*s,.36*s,4,"#6d5a43",{x:t,z:e}),i()<.5?n.cone(.42*s,1.15*s,6,ht(i,se.leaf),{x:t,y:.28*s,z:e}):n.ball(.48*s,ht(i,se.leaf),{x:t,y:.72*s,z:e,sy:.9})}function Gp(n,t,e,i,s,o){const a=1+Math.floor(i()*3);for(let r=0;r<a;r++){const l=.55+i()*.7,c=.55+i()*.7,f=(.45+i()*1.3)*s,u=t+(i()-.5)*1,h=e+(i()-.5)*1;n.box(l,f,c,ht(i,Nm),{x:u,z:h}),n.box(l*.92,.06,c*.92,"#9aa1a6",{x:u,y:f,z:h}),o&&f>.7&&n.box(l*.66,.07,.02,"#fff1c4",{x:u,y:f*.62,z:h+c/2+.01,bucket:"glow"})}}function ff(n,t,e,i){const s=(i()-.5)*.6;n.at(t,0,e,s,()=>{n.box(.9,.5,.62,ht(i,Nm)),n.gable(.98,.32,.7,ht(i,pS),{y:.5})})}function Wp(n,t,e,i){const s=Math.round(i()*3)*(ce/2)+(i()-.5)*.3;n.at(t,0,e,s,()=>{const o=ht(i,mS);n.box(1.7,.03,1.15,o);for(let a=0;a<3;a++)n.box(1.65,.035,.05,Ie(o,-.12),{z:-.38+a*.38})})}function gS(n,t,e,i,s){const o=ht(i,["#7fb069","#6fa35c","#8dbb6f","#76a862"]);n.cone(1.5*s,(.9+i()*.9)*s,7,o,{x:t,z:e,ry:i()*ce}),i()<.6&&n.cone(.95*s,(.7+i()*.6)*s,6,Ie(o,-.08),{x:t+(i()-.5)*1.6*s,z:e+(i()-.5)*1.2*s})}function vS(n,t,e,i,s,o,a){const r=t.country||dS[t.id]||"city",l=a?120:210,c=i()*100,f=(v,m)=>Math.sin(v*.19+c)*Math.cos(m*.23-c*.7)+.5*Math.sin((v+m)*.41+c*1.3),u=Se(.7+t.residents*.45,.8,1.5);let h=0;for(const v of e)h+=Math.abs(Sh(v));const d=Math.max(r==="city"?1.9:2.2,Math.sqrt(Math.max(1,h-270)/l));let g=0;for(const v of e){let m=1/0,p=-1/0,_=1/0,b=-1/0;for(const[y,P]of v)m=Math.min(m,y),p=Math.max(p,y),_=Math.min(_,P),b=Math.max(b,P);for(let y=m+d/2;y<p;y+=d)for(let P=_+d/2;P<b;P+=d){if(g>=l)return;const T=y+(i()-.5)*d*.7,C=P+(i()-.5)*d*.7;if(Math.hypot(T,C)<zo+.8||!Mh(v,T,C)||bh(s,T,C))continue;const A=Im(v,T,C);if(A<.75||o.some(([U,X])=>iS(T,C,U,X)<1.5))continue;g++;const E=f(T,C),w=i();if(r==="city")E>-.55?Gp(n,T,C,i,u*(A>4?1.15:.9),w<.7):w<.6?Ia(n,T,C,i,.9+i()*.3):Rm(n,T,C,i,1.4);else if(r==="town")E>.35?Gp(n,T,C,i,.75,w<.5):E>-.3?(w<.55?ff:Ia)(n,T,C,i,1):w<.6?Wp(n,T,C,i):Ia(n,T,C,i,1.1);else if(r==="hill"){const U=Se(A/3,.7,1.6);E>.25&&A>2.2&&Math.hypot(T,C)>zo+2.6*U?gS(n,T,C,i,U):E>-.45||w<.5?Ia(n,T,C,i,.9+i()*.5):ff(n,T,C,i)}else E>.15?Wp(n,T,C,i):E>-.25&&w<.35?n.cylC(.55+i()*.45,.03,10,"#7fb3c9",{x:T,y:.02,z:C}):w<.45?ff(n,T,C,i):Ia(n,T,C,i,1)}}}function xS(n,t,e,i){const[s,o]=Ze.road,a=2*fi;n.box(a,.012,3.12,t.pave,{z:-.94}),n.box(a,.024,o-s,"#5c6066",{z:(s+o)/2});for(let f=0;f<3;f++)n.box(.4+e()*.6,.027,.3+e()*.4,ht(e,["#53575d","#676b71"]),{x:(e()-.5)*a*.8,z:s+.35+e()*(o-s-.7)});n.box(a,.03,.05,"#d1352e",{z:s+.07}),n.box(a,.03,.05,"#e5bf35",{z:o-.07});const r=(o+Ze.walk)/2;n.box(a,.08,Ze.walk-o,t.pave,{z:r}),n.box(a,.085,.06,"#c9c2b4",{z:o+.03}),PM(n,0,s,o,.95);for(const f of[-6.3,-2.2,2.3,6.3])AM(n,f,r+.05,0);const l=[-4.3,.9,4.4];for(const f of l)CM(n,f,r+.12);for(let f=0;f<l.length-1;f++)$a(n,[l[f],2.38,r+.12],[l[f+1],2.38,r+.12],.2),$a(n,[l[f]+.25,2.18,r+.12],[l[f+1]+.25,2.18,r+.12],.27);for(const f of l)$a(n,[f,2.32,r+.12],[f+(e()-.5)*1.8,1.6,.6],.22),e()<.6&&$a(n,[f+.3,2.16,r+.12],[f+(e()-.5)*2.4,1.5,.6],.18);for(const f of[-5.3,-1,3.4])en(n,f,r+.05,e,"round",.72);const c=Se(.3+t.residents*.28,.35,.8);al(n,-6.9,-.9,o-.3,e,c,ce),al(n,.9,6.9,o-.3,e,c,ce),al(n,-7,-6.35,s+.33,e,.9,0),al(n,6.35,7,s+.33,e,.9,0);for(const[f,u]of[[-1,i.left],[1,i.right]]){if(u)continue;const h=f*(fi-.22);for(let d=0;d<6;d++)n.box(.08,.3,.3,d%2?"#f4f4f0":"#d7262e",{x:h,y:.2,z:s+.16+d*.31});for(const d of[s+.1,o-.1])n.box(.06,.55,.06,"#59606a",{x:h,z:d})}}function _S(n){if(n<=4)return{w:Ze.shopW,xs:n===4?Ze.shopXs:Array.from({length:n},(e,i)=>(i-(n-1)/2)*3.1)};const t=Math.min(3.1,13.8/n);return{w:t-.1,xs:Array.from({length:n},(e,i)=>(i-(n-1)/2)*t)}}function yS(n,t){const{w:e,xs:i}=_S(t.length);return t.map((s,o)=>{const a=i[o],r=Ze.shopZ,l=En(Ei(s.id)),c=n.marks.length;let f;n.at(a,0,r,0,()=>{f=QM(n,s,l,e,Ze.shopD)});for(let h=c;h<n.marks.length;h++)n.marks[h].shop==null&&(n.marks[h].shop=s.id);const u=a<0?-1:1;return{shop:s,index:o,x:a,z:r,w:e,spec:f,queue:{x:a+f.queue.x,z:Ze.queueZ,dir:u}}})}function uf(n,t,e,i,s){const[o,a]=Ze.slots[e];switch(t){case"apartments":{const r=Se(Math.round(3+s()*2+i.residents),3,7);kp(n,o-.85,a,1.6,2,r,s),kp(n,o+.85,a+.12,1.6,2,Se(r+Math.round(s()*2-1),3,7),s);break}case"houses":LM(n,o,a+.2,3.3,1.7,4,s);break;case"park":zM(n,o,a,3.2,2.6,s);break;case"lot":NM(n,o,a,3,2.1,s),en(n,o+1.7,a-.9,s,"round",.8);break;case"conv":n.box(3.1,.03,2.9,i.pave,{x:o,z:a}),UM(n,o,a-.5,0,s);break;case"shrine":n.box(2.6,.03,2,i.pave,{x:o,z:a}),IM(n,o-.55,a-.2,0,s);break;case"templeSmall":Eu(n,o,a,0,s,.82);break;case"mrt":n.box(3.1,.03,2.7,i.pave,{x:o,z:a}),kM(n,o-.75,a-.15,0),Np(n,o+.85,a+.55,0);for(let r=0;r<4;r++)n.at(o+.35+r*.28,0,a-.65,.25,()=>{n.cylC(.08,.02,8,"#2a2a2a",{z:.14,y:.08,rz:ce/2}),n.cylC(.08,.02,8,"#2a2a2a",{z:-.14,y:.08,rz:ce/2}),n.box(.03,.03,.3,"#f2c14e",{y:.14})});break;case"market":{n.box(3.1,.03,2.6,i.pave,{x:o,z:a});for(let r=0;r<3;r++){const l=o-1+r;xh(n,l,1,a-.2,.9,.9,ht(s,se.awning));for(const c of[-1,1])n.box(.04,.9,.04,"#888",{x:l+c*.42,z:a+.2});n.box(.8,.45,.55,"#c9b28a",{x:l,z:a-.2});for(let c=0;c<6;c++)n.ball(.07,ht(s,["#e63946","#f4a261","#8ac926","#ffca3a","#6a994e","#ff924c"]),{x:l-.3+c%3*.3,y:.5,z:a-.35+Math.floor(c/3)*.28});n.mark("stand",l,0,a+.55,{ry:ce})}break}case"bus":Np(n,o-.4,a-.2,0),en(n,o+.9,a-.3,s,"round",.85),_h(n,o-1.1,a+.5,s,3);break;case"plaza":n.box(2.4,.03,1.8,i.pave,{x:o,z:a}),js(n,o-.5,a+.2,ce),js(n,o+.5,a+.2,ce),en(n,o,a-.5,s,"round",1);break}}function zm(n,t){return t==="river"?n==="FL"||n==="FR"||n==="FC":t==="sea"?n==="FR"||n==="FC":!1}function bS(n,t,e,i,s,o){const a=u=>!i.has(u)&&!zm(u,s),r=["FL","FR"].filter(a);e()<.5&&r.reverse();const l=["BL","BR","BC"].filter(a),c=[];t.stations.length&&c.push("mrt"),c.push("conv"),t.residents>=1.2&&c.push("market");for(const u of r){const h=c.shift()||ht(e,["park","lot","park"]);i.set(u,h),uf(n,h,u,t,e)}let f=!1;if(a("FC")){const u=o?ht(e,["bus","plaza"]):"shrine";f=u==="shrine",i.set("FC",u),uf(n,u,"FC",t,e)}for(const u of l){let h;!o&&!f?(h="templeSmall",f=!0):c.length&&c[0]!=="market"?h=c.shift():h=t.residents>=1?ht(e,["apartments","apartments","houses"]):ht(e,["houses","park","apartments"]),i.set(u,h),uf(n,h,u,t,e)}}function Om(n,t,e,i,s=["round"],o=[Ba]){const a=[],r=[...e.keys()].map(c=>eS[c]),l=(c,f)=>!nS(c,f,.5)||!uc(o,c,f)||f>-2.55&&f<3.15||bh(i,c,f)||r.some(([u,h,d,g])=>c>u-.2&&c<d+.2&&f>h-.2&&f<g+.2)?!1:a.every(([u,h])=>Math.hypot(u-c,h-f)>.85);for(let c=0;c<160&&a.length<26;c++){const f=(t()*2-1)*fi,u=(t()*2-1)*Zs;if(!l(f,u))continue;a.push([f,u]);const h=t();if(h<.45)en(n,f,u,t,ht(t,s),.8+t()*.45);else if(h<.75)Rm(n,f,u,t,.9+t()*.6);else{const d=ht(t,["#ff8fab","#ffd166","#ffffff","#f4a261","#cdb4db"]);for(let g=0;g<5;g++)n.ball(.045,d,{x:f+(t()-.5)*.5,y:.05,z:u+(t()-.5)*.5})}}}function MS(n,t){const e=t.find(a=>a.type==="gondolaBase"),i=t.find(a=>a.type==="gondolaTop");if(!e||!i)return null;const s=new D(e.pos.x,4.7,e.pos.z),o=new D(i.pos.x,i.pos.y+1.9,i.pos.z);n.box(.16,s.y-e.pos.y,.16,"#9aa0a6",{x:s.x,y:e.pos.y,z:s.z}),n.box(.16,o.y-i.pos.y,.16,"#9aa0a6",{x:o.x,y:i.pos.y,z:o.z});for(const a of[s,o])n.box(.6,.08,.12,"#7d848b",{x:a.x,y:a.y-.05,z:a.z});for(const a of[-.22,.22]){let r=null;for(let l=0;l<=10;l++){const c=l/10,f=[s.x+(o.x-s.x)*c+a,s.y+(o.y-s.y)*c-Math.sin(c*ce)*.35,s.z+(o.z-s.z)*c];r&&n.rod(r,f,.025,"#3a3d42"),r=f}}return{a:s,b:o,sag:.35}}const Fm=new Un({visible:!1}),SS=new _s(1,1,.04);let ll=null;function wS(){if(ll)return ll;const n=document.createElement("canvas");n.width=16,n.height=64;const t=n.getContext("2d");for(let i=0;i<64;i+=8)t.fillStyle="#c4c9ce",t.fillRect(0,i,16,5),t.fillStyle="#8e959b",t.fillRect(0,i+5,16,3);const e=new ha(n);return e.colorSpace=rn,e.wrapS=qa,e.wrapT=qa,e.repeat.set(1,3),ll=new Qa({map:e,roughness:.55,metalness:.35}),ll}const Xp=new Qt;function $m(n){const t=Math.max(.002,n.k);Xp.makeScale(n.w,n.h*t,1).setPosition(n.x,n.top-n.h*t/2,n.z),n.inst.setMatrixAt(n.index,Xp),n.inst.instanceMatrix.needsUpdate=!0}function Bm(n,t){for(const e of["solid","glow","neon"]){if(!t[e])continue;const i=new le(t[e],wn[e]);i.castShadow=e==="solid",i.receiveShadow=e==="solid",i.matrixAutoUpdate=!1,i.updateMatrix(),n.add(i)}}function ES(n,t){const e=[];for(const h of t.tris)for(let d=1;d<h.length-1;d++){const[g,v,m]=[h[0],h[d],h[d+1]],p=(v[1]-g[1])*(m[0]-g[0])-(v[0]-g[0])*(m[1]-g[1])>0;for(const _ of p?[g,v,m]:[g,m,v])e.push(_[0],t.level,_[1])}const i=new fe;i.setAttribute("position",new te(e,3)),i.computeVertexNormals();const s=new le(i,Lp.surface);s.renderOrder=1,n.add(s);const o=[],a=[],r=[],l=7.5,c=5;for(const{P:h,Q:d,n:g}of t.edges){const v=Math.hypot(d[0]-h[0],d[1]-h[1]),m=o.length/3;for(let p=0;p<=c;p++){const _=p/c,b=.05+.9*_*_,y=t.level+.02-l*_;for(const[P,T]of[[h,0],[d,v]])o.push(P[0]+g[0]*b,y,P[1]+g[1]*b),a.push(T,_)}for(let p=0;p<c;p++){const _=m+p*2;r.push(_,_+1,_+3,_,_+3,_+2)}}if(!o.length)return;const f=new fe;f.setAttribute("position",new te(o,3)),f.setAttribute("uv",new te(a,2)),f.setIndex(r);const u=new le(f,Lp.fall);u.renderOrder=2,n.add(u)}function TS(n,t,e,i){const s=new Si(SS,wS(),Math.max(1,t.length));s.frustumCulled=!1,n.add(s);const o=[];return{shops:t.map((r,l)=>{const{canvas:c,vPx:f}=HM(r.shop,r.spec.vLen,i.mobile?.75:1),u=GM(c,i.aniso||4),h=new le(VM(r.spec.sign,f,c.width),u);h.position.set(r.x,0,r.z),n.add(h);const d=r.spec.H+.4,g=new le(new _s(r.w,d,Ze.shopD+.4),Fm);g.position.set(r.x,d/2,r.z+.2),g.userData={kind:"shop",id:r.shop.id},n.add(g),o.push(g);const v=r.spec.front,m={inst:s,index:l,x:r.x+v.x,top:v.y,w:v.w,h:v.h,z:r.z+v.z,k:1,target:1};return $m(m),{...r,island:e,sign:h,signMat:u,proxy:g,shutter:m,anchor:new D(r.x,r.spec.labelY,r.z+.5)}}),pickables:o}}function Hm(n,t,e){const i=new uh(e.map(o=>new bm(o.map(([a,r])=>new Mt(a,-r)))));i.rotateX(-ce/2);const s=new le(i,Fm);return s.position.y=.3,s.userData={kind:"island",id:t},n.add(s),s}function AS(n,t,e={}){const i=En(Ei(n.id)),s=new Yn,o=n.landmarks.filter(C=>Ns[C]),a=o.map(C=>Ns[C].water).find(C=>C==="river"||C==="sea")||null,r=Xa[n.id].parts,l=Um(r,n.ground,i,a);s.parts.solid.push(l.geo);const c=Math.sqrt(Xa[n.id].area/250);km(s,r,i,l.water,Se(c,1,5)),xS(s,n,i,e.ends||{});const f=yS(s,t),u=new Map;for(const C of o){const A=Ns[C],E=A.slots.find(X=>!u.has(X)&&(A.water?!0:!zm(X,a)));if(!E)continue;u.set(E,C);const[w,U]=Ze.slots[E];if(s.at(w,0,U,0,()=>A.build(s,{rng:i,slot:E,island:n})),A.extra&&!u.has(A.extra.slot)){u.set(A.extra.slot,A.extra.build);const[X,V]=Ze.slots[A.extra.slot];s.at(X,0,V,0,()=>Ns[A.extra.build].build(s,{rng:i,slot:A.extra.slot,island:n}))}}const h=o.some(C=>C==="temple"||C==="longshanTemple");bS(s,n,i,u,a,h),a==="sea"&&(s.mark("boat",1.9,0,6.6,{ry:.5,range:.5,fishing:!0}),s.mark("boat",5.4,0,3.9,{ry:-.9,range:.4,fishing:!0}));const d=MS(s,s.marks),g=["northcoast","xindian","wenshan","beitou"].includes(n.id)?["round","cone","cone"]:["round","round","cone"];Om(s,i,u,a,g,r);const[v,m]=Pf(n.id),p=Vm().map(([C,A])=>[[C[0]-v,C[1]-m],[A[0]-v,A[1]-m]]);vS(s,n,r,i,a,p,e.mobile);const _=s.build(),b=new We;b.position.set(v,0,m),b.name=n.id,Bm(b,_),l.water&&ES(b,l.water);const{shops:y,pickables:P}=TS(b,f,n.id,e),T=Hm(b,n.id,r);return{id:n.id,data:n,parts:r,group:b,shops:y,marks:_.marks,water:l.water,waterKind:a,gondola:d,slots:u,anchor:new D(0,7.4,-1.2),pickables:[...P,T]}}function CS(n,t,e,i,s,o){n.at(t,0,e,i,()=>{n.box(1.7,1,.95,s,{y:.22}),n.box(.62,.72,.95,Ie(s,-.12),{x:1.16,y:.22}),n.box(.5,.3,.97,"#2a3340",{x:1.2,y:.62}),n.box(1.2,.45,.03,"#fff1c4",{x:-.15,y:.62,z:.48,bucket:"glow"}),n.box(1.3,.05,.2,"#c3c9ce",{x:-.15,y:.6,z:.57}),xh(n,-.15,1.18,.66,1.4,.4,ht(o,se.awning));for(const[a,r]of[[-.55,1],[.95,1],[-.55,-1],[.95,-1]])n.cylC(.15,.1,10,"#1e1e1e",{x:a,y:.15,z:r*.46,rz:ce/2});n.box(.05,.35,.3,"#2b2b2b",{x:-1,y:.2,z:.75}),n.mark("halo",-.15,.85,.65,{color:"#ffd27a",size:1.8}),n.mark("steam",-.5,1.3,.1,{}),n.mark("pool",-.15,.03,1,{r:1.2,color:"#ffcf7a"});for(let a=0;a<3;a++)n.mark("stand",-.6+a*.4,0,.95+a%2*.15,{ry:ce})})}const hf={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]]};function jp(n,t,e,i,s,o){n.at(t,0,e,i,()=>{n.box(s,s,s,"#fbfaf7");const a=s*.27,r=s*.085,l=c=>c===1||c===4?"#d7262e":"#1f1f1f";for(const[c,f]of hf[o.top])n.cylC(df(o.top,r),.02,10,l(o.top),{x:c*a,y:s+.005,z:f*a});for(const[c,f]of hf[o.front])n.cylC(df(o.front,r),.02,10,l(o.front),{x:c*a,y:s/2+f*a,z:s/2+.005,rx:ce/2});for(const[c,f]of hf[o.right])n.cylC(df(o.right,r),.02,10,l(o.right),{x:s/2+.005,y:s/2+f*a,z:c*a,rz:ce/2})})}const df=(n,t)=>n===1?t*1.8:t;function RS(n,t){const e=new D(4.2,3.55,-3.7),i=2.55,s=12,o=new Yn;for(const v of[-.24,.24]){for(let m=0;m<36;m++){const p=m/36*ce*2,_=(m+1)/36*ce*2;o.rod([Math.cos(p)*i,Math.sin(p)*i,v],[Math.cos(_)*i,Math.sin(_)*i,v],.07,"#f4f4f4")}for(let m=0;m<s;m++){const p=m/s*ce*2;o.rod([0,0,v],[Math.cos(p)*i,Math.sin(p)*i,v],.035,"#dfe3e8")}}const a=["#ff5fa2","#5ef0ff","#ffd23f","#a6ff4f","#ff8a3d","#b388ff"];for(let v=0;v<s*2;v++){const m=v/(s*2)*ce*2;o.ball(.075,a[v%a.length],{x:Math.cos(m)*i,y:Math.sin(m)*i,z:.3,bucket:"neon"}),o.ball(.05,a[(v+2)%a.length],{x:Math.cos(m)*i*.55,y:Math.sin(m)*i*.55,z:.28,bucket:"neon"})}o.cylC(.34,.66,12,"#c9ced3",{rx:ce/2}),o.cylC(.2,.7,12,"#ff5fa2",{rx:ce/2,bucket:"neon"});const r=o.build(),l=new We;l.position.copy(e);for(const v of["solid","neon"])r[v]&&l.add(new le(r[v],wn[v]));n.add(l);const c=new Yn;c.box(.46,.36,.4,"#ffffff",{y:-.42}),c.cone(.3,.14,8,"#ffffff",{y:-.06}),c.box(.03,.12,.03,"#bbbbbb",{y:-.06});const f=new Yn;f.box(.48,.16,.42,"#fff1c4",{y:-.3,bucket:"glow"});const u=new Si(c.build().solid,wn.solid,s),h=new Si(f.build().glow,wn.glow,s),d=["#ff6b6b","#ffd166","#06d6a0","#4cc9f0","#f72585","#b5179e"],g=new zt;for(let v=0;v<s;v++)u.setColorAt(v,g.set(d[v%d.length]));for(const v of[u,h])v.frustumCulled=!1,n.add(v);return{wheel:l,body:u,win:h,hub:e,RW:i,n:s,angle:t()*ce}}function PS(n){const t=document.createElement("canvas");t.width=512,t.height=256;const e=new ha(t);e.colorSpace=rn;const i=new Un({map:e}),s=new le(new so(3.6,1.8),i);s.position.set(0,1.62,-6.05),n.add(s);function o(a,r="🎪"){const l=t.getContext("2d"),c=l.createLinearGradient(0,0,512,256);c.addColorStop(0,a.c1||"#ff5fa2"),c.addColorStop(1,a.c2||"#5e60ce"),l.fillStyle=c,l.fillRect(0,0,512,256),l.fillStyle="rgba(255,255,255,0.08)";for(let f=0;f<512;f+=8)l.fillRect(f,0,2,256);l.textAlign="center",l.textBaseline="middle",l.fillStyle="#fff",l.font='72px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif',l.fillText(r,256,70),l.font='900 76px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif',l.shadowColor="rgba(0,0,0,0.35)",l.shadowOffsetY=4,l.fillText(a.name,256,150),l.shadowColor="transparent",l.font='700 30px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif',l.fillText(a.tagline,256,214),l.fillStyle="#ff3b30",l.beginPath(),l.arc(30,28,9,0,ce*2),l.fill(),l.fillStyle="#fff",l.font="800 20px sans-serif",l.textAlign="left",l.fillText("LIVE",46,29),e.needsUpdate=!0}return{mesh:s,draw:o}}function LS(n={}){const t=En(Ei("event-island")),e="#a3d48b",i="#f1e4cb",s=new Yn,o=Um([Ba],e,t,null);s.parts.solid.push(o.geo),km(s,[Ba],t,null),s.box(2*fi,.014,7.6,i,{z:.6});for(let _=-10;_<=10;_++)for(let b=-5;b<=5;b++){if((_+b)%2!==0)continue;const y=_*.7,P=.6+b*.7;Math.abs(y)>fi-.4||s.box(.68,.018,.68,(_*7+b*3)%5===0?"#ffd6a5":"#f7d9b6",{x:y,z:P})}s.box(4.6,.5,2.3,"#3b3a4a",{z:-5.25}),s.box(4.62,.06,.06,"#ff5fa2",{y:.47,z:-4.1,bucket:"neon"});for(const _ of[-1,1])s.box(.2,3.3,.2,"#c0c4c8",{x:_*2.2,z:-6.1}),s.box(.2,3.3,.2,"#c0c4c8",{x:_*2.2,z:-4.5}),s.box(.5,.9,.45,"#26262e",{x:_*2.65,y:.5,z:-4.6});s.box(4.6,.2,.2,"#c0c4c8",{y:3.3,z:-6.1}),s.box(4.6,.2,.2,"#c0c4c8",{y:3.3,z:-4.5}),s.box(3.8,2,.12,"#15151c",{y:.62,z:-6.15});const a=["#ff5fa2","#5ef0ff","#ffd23f","#a6ff4f","#b388ff"];for(let _=0;_<5;_++){const b=-1.8+_*.9;s.box(.22,.22,.26,"#222",{x:b,y:3.05,z:-4.5}),s.box(.16,.16,.04,a[_],{x:b,y:3.08,z:-4.36,bucket:"neon"}),s.mark("halo",b,3.15,-4.3,{color:a[_],size:2})}for(let _=0;_<14;_++)s.mark("stand",-2.2+_%7*.72+(t()-.5)*.2,0,-3.5+Math.floor(_/7)*.55,{ry:ce,fan:!0});const r=[4.2,3.55,-3.7];s.box(2.6,.12,1.6,"#c9c2b4",{x:r[0],z:r[2]});for(const _ of[-1,1])for(const b of[-.42,.42])s.rod([r[0],r[1],r[2]+b],[r[0]+_*1.45,.1,r[2]+b*1.6],.12,"#e9ecef");s.box(.7,.6,.5,"#ff6b6b",{x:r[0]+1,z:r[2]+1}),s.box(.6,.25,.03,"#fff1c4",{x:r[0]+1,y:.3,z:r[2]+1.26,bucket:"glow"});for(let _=0;_<4;_++)s.mark("stand",r[0]-.6+_*.35,.12,r[2]+.95,{ry:ce});s.box(2.4,.2,1.8,"#d9cfbd",{x:-4.2,z:-3.6}),jp(s,-4.75,-3.7,.25,1.15,{top:3,front:2,right:6}),jp(s,-3.45,-3.45,-.35,1.15,{top:4,front:1,right:5});const l=["#ff9f1c","#2ec4b6","#e71d36","#9b5de5"];[-5.3,-1.8,1.8,5.3].forEach((_,b)=>CS(s,_,-.6,0,l[b],t));for(let _=0;_<4;_++){const b=-4.5+_*3,y=2.4+_%2*.8;Mi(s,b,y,t,{n:4,round:!0,top:"#f6f1e6"}),s.cyl(.02,.02,1.25,4,"#777",{x:b,z:y}),s.cone(.75,.28,8,ht(t,["#ff5fa2","#ffd23f","#5ef0ff","#a6ff4f"]),{x:b,y:1.2,z:y})}const c=[[-6.6,-2.4],[6.6,-2.4],[-6.6,4.4],[6.6,4.4],[0,4.9]];for(const[_,b]of c)s.box(.08,2.7,.08,"#59606a",{x:_,z:b});Vn(s,[-6.6,2.6,-2.4],[6.6,2.6,4.4],14,t,{bulbs:!0,sag:.4,colors:["#ffe3a1","#ffb3c7","#a5e8ff","#fff3b0"]}),Vn(s,[6.6,2.6,-2.4],[-6.6,2.6,4.4],14,t,{bulbs:!0,sag:.4,colors:["#ffe3a1","#ffb3c7","#a5e8ff","#fff3b0"]}),Vn(s,[-6.6,2.6,4.4],[0,2.6,4.9],7,t,{sag:.25,s:.55}),Vn(s,[0,2.6,4.9],[6.6,2.6,4.4],7,t,{sag:.25,s:.55});for(const _ of[-1,1])s.box(.3,2.2,.3,"#ff5fa2",{x:_*1.5,z:6.6});for(let _=0;_<=12;_++){const b=_/12,y=ce*b;s.ball(.12,["#ffd23f","#ff5fa2","#5ef0ff"][_%3],{x:-Math.cos(y)*1.5,y:2.2+Math.sin(y)*.7,z:6.6,bucket:"neon"})}s.mark("halo",0,2.7,6.7,{color:"#ffd23f",size:3});for(let _=0;_<9;_++){const b=-5.4+(t()-.5)*1.2,y=4.6+(t()-.5)*1,P=1.6+t()*.9;s.rod([b,P-.15,y],[-5.4,.3,4.6],.01,"#dddddd"),s.ball(.2,ht(t,["#ff5fa2","#ffd23f","#5ef0ff","#a6ff4f","#ff8a3d","#b388ff"]),{x:b,y:P,z:y,sy:1.2})}s.box(.3,.3,.3,"#8b6a4a",{x:-5.4,z:4.6});const f=new Map([["BC","stage"],["BR","wheel"],["BL","dice"],["FL","balloon"],["FR","plaza"],["FC","gate"]]);for(let _=0;_<12;_++)s.mark("stand",-6+t()*12,0,.6+t()*1.2,{ry:t()*ce*2});Om(s,t,f,null,["round","palm"]);const u=s.build(),h=new We,[d,g]=Qg();h.position.set(d,0,g),h.name="event",Bm(h,u);const v=RS(h,t),m=PS(h),p=Hm(h,"event",[Ba]);return{id:"event",data:{id:"event",residents:1,ground:e,pave:i},parts:[Ba],group:h,shops:[],marks:u.marks,water:null,waterKind:null,gondola:null,ferris:v,screen:m,anchor:new D(0,7,-1.2),pickables:[p],event:!0}}let Ua=null;function Vm(){if(Ua)return Ua;const n=new Set;Ua=[];for(const t of fr)for(let e=0;e<t.path.length-1;e++){const[i,s]=[t.path[e],t.path[e+1]],o=[i,s].sort().join("|");if(n.has(o))continue;n.add(o);const a=Pf(i),r=Pf(s),l=Math.hypot(r[0]-a[0],r[1]-a[1]),c=[(r[0]-a[0])/l,(r[1]-a[1])/l];Ua.push([[a[0]+c[0]*zo,a[1]+c[1]*zo],[r[0]-c[0]*zo,r[1]-c[1]*zo],i,s])}return Ua}function qp(n,t){return Oe.some(e=>{const i=Xa[e.id];return i&&uc(i.parts,n-i.x,t-i.z)})}const El=Math.PI,Ui=1.55;function DS(n,t,e,i){const s=e-t,o=(t+e)/2;n.box(s+.2,.14,1.3,"#f3eadb",{x:o,y:-.14,z:i}),n.box(s+.2,.03,.9,"#c9a27a",{x:o,z:i});const a=["#ffd23f","#ff5fa2","#5ef0ff","#a6ff4f","#ff8a3d","#b388ff"];for(const r of[i-.62,i+.62]){let l=null;for(let c=0;c<=18;c++){const f=c/18,u=[t+s*f,Math.sin(f*El)*2.3,r];l&&n.rod(l,u,.12,"#d7262e"),c>0&&c<18&&n.ball(.07,a[c%a.length],{x:u[0],y:u[1]+.1,z:r,bucket:"neon"}),l=u}for(let c=1;c<9;c++){const f=c/9;n.rod([t+s*f,Math.sin(f*El)*2.3,r],[t+s*f,0,r],.03,"#f4f4f4")}for(let c=t+.2;c<e;c+=.45)n.box(.04,.3,.04,"#f4f4f4",{x:c,z:r})}for(let r=1;r<6;r++){const l=r/6;n.mark("halo",t+s*l,Math.sin(l*El)*2.3+.1,i,{color:a[r%a.length],size:1.6})}}function IS(n){const t=new Yn;for(const s of[-1,0,1])t.box(.36,.34,.94,"#f4f4f2",{z:s}),t.box(.37,.06,.95,n,{y:.08,z:s}),t.box(.37,.1,.8,"#d8ecff",{y:.19,z:s,bucket:"glow"}),t.box(.3,.03,.9,"#c7cbd0",{y:.34,z:s});for(const s of[-1,1])t.box(.3,.14,.02,"#2a3340",{y:.17,z:s*1.48}),t.box(.08,.04,.02,"#fff6d6",{x:.1,y:.07,z:s*1.48,bucket:"neon"}),t.box(.08,.04,.02,"#fff6d6",{x:-.1,y:.07,z:s*1.48,bucket:"neon"});const e=t.build(),i=new We;for(const s of["solid","glow","neon"])e[s]&&i.add(new le(e[s],wn[s]));return i}function US(n,t){const e=new Map(n.map(f=>[f.id,f])),i=new Yn,s=new We,o=e.get(L0.id);if(o&&t){const f=o.group.position,u=t.group.position,h=Math.hypot(u.x-f.x,u.z-f.z),d=[(u.x-f.x)/h,(u.z-f.z)/h];let g=Zs;for(;g<h-Zs&&qp(f.x+d[0]*(g+.2),f.z+d[1]*(g+.2));)g+=.2;i.at(f.x,0,f.z,Math.atan2(-d[1],d[0]),()=>DS(i,g-.6,h-fi+.3,0))}const a=new Map;for(const f of fr)for(let u=0;u<f.path.length-1;u++){const h=[f.path[u],f.path[u+1]].sort().join("|");a.has(h)||a.set(h,[]),a.get(h).push(f)}const r=[];for(const[f,u,h,d]of Vm()){if(!e.has(h)||!e.has(d))continue;const g=a.get([h,d].sort().join("|"))||[],v=Math.hypot(u[0]-f[0],u[1]-f[1]),m=[(u[0]-f[0])/v,(u[1]-f[1])/v],p=[-m[1],m[0]],_=Math.atan2(m[0],m[1]),b=g.length*.66,y=Math.floor(v/2.6);for(let P=0;P<=y;P++){const T=v*P/Math.max(1,y),C=f[0]+m[0]*T,A=f[1]+m[1]*T;qp(C,A)&&i.at(C,0,A,_,()=>{i.box(.26,Ui-.4,.26,"#cfcac0"),i.box(b+.2,.16,.42,"#bdb7ac",{y:Ui-.55})})}g.forEach((P,T)=>{const C=(T-(g.length-1)/2)*.66,A=f[0]+p[0]*C,E=f[1]+p[1]*C;i.at(A+m[0]*v*.5,0,E+m[1]*v*.5,_,()=>{i.box(.5,.24,v,"#c9c4bb",{y:Ui-.39}),i.box(.52,.07,v,P.color,{y:Ui-.2});for(const V of[-.12,.12])i.box(.035,.04,v,"#7b7f85",{x:V,y:Ui-.13});for(const V of[-1,1]){const H=V*(v/2-.5);i.box(.62,.9,1,"#d6d1c7",{y:0,z:H}),i.box(.64,.08,1.02,P.color,{y:Ui+.62,z:H}),i.box(.66,.06,1.1,"#e9e4da",{y:Ui+.7,z:H});for(const q of[-.28,.28])i.box(.05,.7,.05,"#9aa0a6",{x:q,y:Ui-.12,z:H})}});const w=IS(P.color);w.visible=!1,s.add(w);const U=En(Ei(`${h}${d}${P.id}`)),X=3.2+U()*.8;r.push({g:w,sx:A,sz:E,d:m,span:v,ry:_,speed:X,period:v/X+3+U()*6,off:U()*30})})}const l=i.build();for(const f of["solid","glow","neon"]){if(!l[f])continue;const u=new le(l[f],wn[f]);u.castShadow=f==="solid",u.receiveShadow=f==="solid",u.matrixAutoUpdate=!1,u.updateMatrix(),s.add(u)}function c(f){for(const u of r){const h=(f+u.off)/u.period,d=Math.floor(h),g=(h-d)*u.period,m=(u.span-1.2)/u.speed;if(g>m){u.g.visible=!1;continue}u.g.visible=!0;let p=.6+g*u.speed,_=u.ry;d%2&&(p=u.span-p,_+=El),u.g.position.set(u.sx+u.d[0]*p,Ui,u.sz+u.d[1]*p),u.g.rotation.y=_}}return{object:s,marks:l.marks,update:c}}const $l=Math.PI,Oo=new zt,Yp=new Qt,kS=`
uniform float uTime;
uniform float uNight;
uniform float uScale;
uniform vec2 uFade;
attribute vec3 aColor;
attribute float aSize;
attribute float aOn;
varying vec3 vColor;
varying float vA;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float d = -mv.z;
  float flick = 0.9 + 0.1 * sin(uTime * 2.3 + position.x * 1.7 + position.z * 2.9);
  // 鏡頭貼很近時把光暈收淡，才不會蓋掉招牌上的字
  vA = uNight * aOn * flick * (1.0 - smoothstep(uFade.x, uFade.y, d)) * mix(0.3, 1.0, smoothstep(5.0, 22.0, d));
  vColor = aColor;
  gl_PointSize = vA > 0.004 ? min(aSize * uScale / d, 300.0) : 0.0;
  gl_Position = projectionMatrix * mv;
}`,NS=`
varying vec3 vColor;
varying float vA;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  float a = exp(-r2 * 3.2) * (1.0 - r2) * vA;
  gl_FragColor = vec4(vColor, a);
  #include <colorspace_fragment>
}`;function Gm(n,t={}){const e=Math.max(1,n.length),i=new Float32Array(e*3),s=new Float32Array(e*3),o=new Float32Array(e),a=new Float32Array(e).fill(1);n.forEach((h,d)=>{i.set([h.pos.x,h.pos.y,h.pos.z],d*3),Oo.set(h.color),s.set([Oo.r,Oo.g,Oo.b],d*3),o[d]=h.size});const r=new fe,l=new ne(i,3);t.dynamic&&l.setUsage(Kn),r.setAttribute("position",l),r.setAttribute("aColor",new ne(s,3)),r.setAttribute("aSize",new ne(o,1));const c=new ne(a,1).setUsage(Kn);r.setAttribute("aOn",c);const f=new Xe({uniforms:{uTime:_e.uTime,uNight:_e.uNight,uScale:_e.uPointScale,uFade:_e.uFade},vertexShader:kS,fragmentShader:NS,transparent:!0,depthWrite:!1,blending:qn}),u=new ua(r,f);return u.frustumCulled=!1,u.renderOrder=5,{object:u,count:n.length,set(h,d){a[h]=d},commit(){c.needsUpdate=!0},move(h,d,g,v){i[h*3]=d,i[h*3+1]=g,i[h*3+2]=v},commitPos(){l.needsUpdate=!0}}}const zS=`
uniform float uNight;
attribute float aOn;
varying vec2 vUv;
varying vec3 vCol;
varying float vA;
void main() {
  vUv = uv;
  vCol = instanceColor;
  vA = aOn * uNight;
  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
}`,OS=`
varying vec2 vUv;
varying vec3 vCol;
varying float vA;
void main() {
  float r = length(vUv - 0.5) * 2.0;
  float a = pow(max(0.0, 1.0 - r), 1.7) * vA * 0.7;
  if (a < 0.003) discard;
  gl_FragColor = vec4(vCol, a);
  #include <colorspace_fragment>
}`;function FS(n){const t=Math.max(1,n.length),e=new so(1,1);e.rotateX(-$l/2);const i=new Ul(new Float32Array(t).fill(1),1).setUsage(Kn);e.setAttribute("aOn",i);const s=new Xe({uniforms:{uNight:_e.uNight},vertexShader:zS,fragmentShader:OS,transparent:!0,depthWrite:!1,blending:qn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),o=new Si(e,s,t);return n.forEach((a,r)=>{const l=a.r*2;Yp.makeScale(l,1,l).setPosition(a.pos.x,Math.max(a.pos.y,.095),a.pos.z),o.setMatrixAt(r,Yp),o.setColorAt(r,Oo.set(a.color))}),n.length||o.setColorAt(0,Oo.set("#000")),o.count=n.length,o.frustumCulled=!1,o.renderOrder=4,{object:o,set(a,r){i.array[a]=r},commit(){i.needsUpdate=!0}}}const $S={steam:0,big:1,smoke:2,incense:3},Zp=[5,9,7,4],BS=`
uniform float uTime;
uniform float uScale;
attribute float aSeed;
attribute float aKind;
attribute float aOn;
varying float vA;
varying float vKind;
void main() {
  float speed = aKind < 0.5 ? 0.33 : (aKind < 1.5 ? 0.16 : (aKind < 2.5 ? 0.11 : 0.2));
  float rise = aKind < 0.5 ? 0.85 : (aKind < 1.5 ? 1.9 : (aKind < 2.5 ? 3.4 : 1.2));
  float grow = aKind < 0.5 ? 0.38 : (aKind < 1.5 ? 1.15 : (aKind < 2.5 ? 1.3 : 0.2));
  float base = aKind < 0.5 ? 0.1 : (aKind < 1.5 ? 0.4 : (aKind < 2.5 ? 0.3 : 0.05));
  float t = fract(uTime * speed + aSeed);
  vec3 p = position;
  float sw = aSeed * 37.0;
  p.y += t * rise;
  p.x += sin(sw + uTime * 0.9) * 0.12 * t + t * t * 0.35;
  p.z += cos(sw * 1.3 + uTime * 0.7) * 0.12 * t;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vA = aOn * sin(t * 3.14159) * (aKind > 2.5 ? 0.45 : 0.5);
  vKind = aKind;
  gl_PointSize = vA > 0.003 ? (base + grow * t) * uScale / -mv.z : 0.0;
  gl_Position = projectionMatrix * mv;
}`,HS=`
uniform float uNight;
varying float vA;
varying float vKind;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  vec3 c = vKind < 1.5 ? vec3(1.0) : (vKind < 2.5 ? vec3(0.58, 0.57, 0.6) : vec3(0.84, 0.87, 0.92));
  c *= mix(1.0, 0.72, uNight);
  gl_FragColor = vec4(c, (1.0 - r2) * (1.0 - r2) * vA);
  #include <colorspace_fragment>
}`;function VS(n){const t=En(99),e=[];n.forEach((d,g)=>{const v=$S[d.kind]??0;for(let m=0;m<Zp[v];m++)e.push({e:g,k:v,seed:(m+t()*.6)/Zp[v],x:d.pos.x,y:d.pos.y,z:d.pos.z})});const i=Math.max(1,e.length),s=new Float32Array(i*3),o=new Float32Array(i),a=new Float32Array(i),r=new Float32Array(i).fill(1),l=new Int32Array(i);e.forEach((d,g)=>{s.set([d.x,d.y,d.z],g*3),o[g]=d.seed,a[g]=d.k,l[g]=d.e});const c=new fe;c.setAttribute("position",new ne(s,3)),c.setAttribute("aSeed",new ne(o,1)),c.setAttribute("aKind",new ne(a,1));const f=new ne(r,1).setUsage(Kn);c.setAttribute("aOn",f);const u=new Xe({uniforms:{uTime:_e.uTime,uScale:_e.uPointScale,uNight:_e.uNight},vertexShader:BS,fragmentShader:HS,transparent:!0,depthWrite:!1}),h=new ua(c,u);return h.frustumCulled=!1,h.renderOrder=6,{object:h,setEmitter(d,g){for(let v=0;v<e.length;v++)l[v]===d&&(r[v]=g)},commit(){f.needsUpdate=!0}}}const GS=`
uniform float uTime;
uniform float uRain;
uniform vec3 uCenter;
attribute float aEnd;
varying float vA;
void main() {
  vec3 p = position;
  p.y = mod(p.y - uTime * 26.0, 64.0) - 18.0;
  p.x = mod(p.x - uCenter.x + 75.0, 150.0) - 75.0 + uCenter.x;
  p.z = mod(p.z - uCenter.z + 75.0, 150.0) - 75.0 + uCenter.z;
  p.y += aEnd * 1.15;
  p.x += aEnd * 0.16;
  vA = uRain * (0.22 + 0.3 * aEnd);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,WS=`
varying float vA;
void main() {
  gl_FragColor = vec4(0.82, 0.88, 0.97, vA);
}`;function XS(n){const t=En(7),e=new Float32Array(n*6),i=new Float32Array(n*2);for(let l=0;l<n;l++){const c=(t()-.5)*150,f=t()*64,u=(t()-.5)*150;e.set([c,f,u,c,f,u],l*6),i[l*2+1]=1}const s=new fe;s.setAttribute("position",new ne(e,3)),s.setAttribute("aEnd",new ne(i,1));const o={value:new D},a=new Xe({uniforms:{uTime:_e.uTime,uRain:_e.uRain,uCenter:o},vertexShader:GS,fragmentShader:WS,transparent:!0,depthWrite:!1}),r=new m2(s,a);return r.frustumCulled=!1,r.visible=!1,r.renderOrder=7,{object:r,update(l){o.value.copy(l),r.visible=_e.uRain.value>.01}}}const jS=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,qS=`
uniform vec3 uTop;
uniform vec3 uHorizon;
uniform vec3 uBottom;
uniform float uNight;
uniform float uTime;
varying vec3 vDir;
float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 c = h > 0.0 ? mix(uHorizon, uTop, pow(clamp(h, 0.0, 1.0), 0.55)) : mix(uHorizon, uBottom, pow(clamp(-h, 0.0, 1.0), 0.42));
  if (uNight > 0.01 && h > -0.12) {
    vec3 q = floor(d * 260.0);
    float s = hash(q);
    float tw = 0.55 + 0.45 * sin(uTime * 1.7 + s * 90.0);
    c += vec3(step(0.9972, s) * uNight * tw * smoothstep(-0.12, 0.08, h));
  }
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;function YS(){const n={uTop:{value:new zt("#4aa3e8")},uHorizon:{value:new zt("#bfe3ff")},uBottom:{value:new zt("#e8f3ff")},uNight:_e.uNight,uTime:_e.uTime},t=new le(new ac(800,32,16),new Xe({uniforms:n,vertexShader:jS,fragmentShader:qS,side:vn,depthWrite:!1,fog:!1}));return t.frustumCulled=!1,t.renderOrder=-10,{object:t,uniforms:n,update(e){t.position.copy(e.position)}}}const ZS=`
#include <fog_pars_vertex>
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vec4 mvPosition = viewMatrix * w;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,KS=`
#include <fog_pars_fragment>
uniform float uTime;
uniform vec3 uLight;
uniform vec3 uShade;
uniform vec3 uGlow;
uniform float uNight;
uniform vec3 uShadows[21];
varying vec3 vW;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}
void main() {
  vec2 p = vW.xz * 0.014 + vec2(uTime * 0.006, uTime * 0.0025);
  float n = fbm(p);
  float puff = smoothstep(0.32, 0.78, n);
  vec3 c = mix(uShade, uLight, puff);
  float sh = 0.0;
  for (int i = 0; i < 21; i++) {
    vec3 s = uShadows[i];
    if (s.z <= 0.0) continue;
    float d = length(vW.xz - s.xy);
    sh = max(sh, 1.0 - smoothstep(s.z * 0.45, s.z, d));
  }
  c *= 1.0 - sh * mix(0.22, 0.1, uNight);
  // 夜裡島底下有城市的暖光滲出來
  float glow = 0.0;
  for (int i = 0; i < 21; i++) {
    vec3 s = uShadows[i];
    if (s.z <= 0.0) continue;
    glow = max(glow, 1.0 - smoothstep(0.0, 15.0, length(vW.xz - s.xy)));
  }
  c += uGlow * glow * glow * uNight * 0.14;
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;function JS(n=-34){const t={...th.clone(Ct.fog),uTime:_e.uTime,uNight:_e.uNight,uLight:{value:new zt("#ffffff")},uShade:{value:new zt("#cfe3f5")},uGlow:{value:new zt("#ffb36b")},uShadows:{value:Array.from({length:21},()=>new D(0,0,0))}},e=new so(2400,2400,1,1);e.rotateX(-$l/2);const i=new le(e,new Xe({uniforms:t,vertexShader:ZS,fragmentShader:KS,fog:!0,depthWrite:!0}));return i.position.y=n,i.renderOrder=-5,{object:i,uniforms:t,y:n,setShadows(s,o){const a=Math.max(.25,o.y);s.forEach((r,l)=>{if(l>=21)return;const c=(r.y-n)/a;t.uShadows.value[l].set(r.x-o.x*c*.6,r.z-o.z*c*.6,11.5)})},update(s){i.position.x=s.position.x,i.position.z=s.position.z}}}function QS(n=14,t=3){const e=En(t),i=new We,s=new hh({color:"#ffffff",emissive:"#ffffff",emissiveIntensity:.18,flatShading:!0}),o=new oc(1,1),a=[];for(let l=0;l<n;l++){const c=[],f=4+Math.floor(e()*4);for(let m=0;m<f;m++){const p=o.clone(),_=1.4+e()*1.6;p.scale(_*1.25,_*.75,_),p.translate((m-f/2)*1.6+e()*.8,e()*.9,(e()-.5)*1.8),c.push(p)}const u=tw(c),h=new le(u,s),d=e()*$l*2,g=e()<.6?-8-e()*14:6+e()*10,v=(g>0?205:190)+e()*40;h.position.y=g,h.scale.setScalar(.9+e()*1.1),h.rotation.y=e()*$l,i.add(h),a.push({mesh:h,a:d,r:v,speed:.4+e()*.6})}const r=l=>l.mesh.position.set(Math.cos(l.a)*l.r+3,l.mesh.position.y,Math.sin(l.a)*l.r*.72-10);return a.forEach(r),{object:i,material:s,update(l){for(const c of a)c.a+=c.speed/c.r*l,r(c)}}}function tw(n){let t=0;for(const a of n)t+=a.index?a.index.count:a.attributes.position.count;const e=new Float32Array(t*3),i=new Float32Array(t*3);let s=0;for(const a of n){const r=a.index?a.toNonIndexed():a;e.set(r.attributes.position.array,s*3),i.set(r.attributes.normal.array,s*3),s+=r.attributes.position.count}const o=new fe;return o.setAttribute("position",new ne(e,3)),o.setAttribute("normal",new ne(i,3)),o}const Kp={Su:0,Mo:1,Tu:2,We:3,Th:4,Fr:5,Sa:6},ew=[1,2,3,4,5,6,0],Tl=["日","一","二","三","四","五","六"],Os=7*1440,pf=new Map;function nw(n){const t=new Set;for(const e of n.split(",")){if(e==="PH"||e==="SH")continue;const i=/^(Mo|Tu|We|Th|Fr|Sa|Su)(?:-(Mo|Tu|We|Th|Fr|Sa|Su))?$/.exec(e);if(!i)return null;const s=Kp[i[1]],o=i[2]?Kp[i[2]]:s;for(let a=s;t.add(a),a!==o;a=(a+1)%7);}return t}function iw(n){if(n==="off"||n==="closed")return[];const t=[];for(const e of n.split(",")){const i=/^(\d{1,2}):(\d{2})-(\d{1,2}):(\d{2})$/.exec(e);if(!i)return null;const s=+i[1]*60+ +i[2];let o=+i[3]*60+ +i[4];o<=s&&(o+=1440),t.push([s,o])}return t}function wh(n){if(!n)return null;if(pf.has(n))return pf.get(n);let t=null;const e=n.trim();if(e==="24/7")t=Array.from({length:7},()=>[[0,1440]]);else{t=Array.from({length:7},()=>[]);for(const i of e.split(/\s*(?:;|\|\|)\s*/).filter(Boolean)){const s=/^((?:(?:Mo|Tu|We|Th|Fr|Sa|Su|PH|SH)(?:-(?:Mo|Tu|We|Th|Fr|Sa|Su))?,?)+)?\s*(.*)$/.exec(i.replace(/\s*,\s*/g,",")),o=s[1]?nw(s[1].replace(/,$/,"")):new Set([0,1,2,3,4,5,6]),a=iw(s[2].trim()||"00:00-24:00");if(!o||!a){t=null;break}for(const r of o)t[r]=a}}return pf.set(n,t),t}function Eh(n,t){const e=(t%Os+Os)%Os,i=Math.floor(e/1440),s=e%1440;if(n[i].some(([a,r])=>s>=a&&s<r))return!0;const o=(i+6)%7;return n[o].some(([,a])=>a>1440&&s+1440<a)}function sw(n,t){if(!n)return{open:!1,unknown:!0,opensIn:1/0,label:"時間請洽店家"};const e=(t%Os+Os)%Os;if(Eh(n,e)){let s=e;for(let a=!0;a&&s-e<1440;){a=!1;const r=Math.floor(s%Os/1440),l=s-s%1440;for(const[c,f]of n[r])s>=l+c&&s<l+f&&(s=l+f,a=!0);for(const[,c]of n[(r+6)%7])c>1440&&s<l+c-1440&&(s=l+c-1440,a=!0)}const o=s-e;return o>=1440?{open:!0,closesIn:o,closing:!1,label:"24 小時營業"}:{open:!0,closesIn:o,closing:o<=30,label:o<=30?`再 ${o} 分打烊`:`營業中・到 ${Bl(s%1440)}`}}let i=1/0;for(let s=0;s<=7;s++){const o=Math.floor(e/1440)+s;for(const[a]of n[o%7])o*1440+a>e&&(i=Math.min(i,o*1440+a-e))}return i===1/0?{open:!1,opensIn:1/0,label:"暫停營業"}:{open:!1,opensIn:i,label:i<=60?`${i} 分後開門`:`休息中・${ow(e,i)}${Bl((e+i)%1440)} 開`}}function ow(n,t){const e=Math.floor((n+t)/1440)-Math.floor(n/1440);return e===0?"":e===1?"明天 ":`週${Tl[Math.floor((n+t)/1440)%7]} `}const Bl=n=>n===1440?"24:00":`${String(Math.floor(n/60)%24).padStart(2,"0")}:${String(n%60).padStart(2,"0")}`,Wm=(n,t)=>n[t].map(([e,i])=>e===0&&i===1440?"24 小時":`${Bl(e)}–${Bl(i)}`).join("、")||"休息";function Th(n){const t=[];for(const e of ew){const i=Wm(n,e),s=t[t.length-1];s&&s.key===i?s.days.push(e):t.push({key:i,days:[e]})}return t.length===1?t[0].key==="24 小時"?"24 小時":`每天 ${t[0].key}`:t.map(({key:e,days:i})=>`${i.length>2?`週${Tl[i[0]]}至週${Tl[i[i.length-1]]}`:i.map(o=>`週${Tl[o]}`).join("、")} ${e}`).join("；")}const pr=Object.fromEntries(to.map(n=>[n.id,n])),Vi={};var P0;for(const n of to)(Vi[P0=n.island]||(Vi[P0]=[])).push(n);const Jp=[.42,.3,.16,.08,.06,.12,.3,.52,.58,.5,.55,.78,.9,.72,.6,.6,.66,.84,1,.97,.88,.76,.64,.52];function aw(n){const t=(n%Fe+Fe)%Fe/60,e=Math.floor(t),i=t-e;return Jp[e]*(1-i)+Jp[(e+1)%24]*i}const rw=new Set(["nightMarketHall","raoheGate","nightStalls","neon","izakayaLanterns"]);function Xm(n,t,e=!1){const i=Vi[n]||[],s=t%Fe,o=aw(s);let a=0;for(const u of i)a+=la(u,t);a=i.length?a/i.length:o;const r=gn[n],l=r?r.residents:1;let c=.42*o+.58*Math.min(1,a*1.35);c*=.72+.28*Math.min(1,l/1.3);const f=s/60;return r&&r.landmarks.some(u=>rw.has(u))&&(f>=18||f<1)&&(c=Math.min(1,c*1.25)),e&&(c*=.78),Se(c,.03,1)}function lw(n,t){return fr.some(e=>e.path.includes(n)&&e.path.includes(t))}function cw(n){return fr.filter(t=>t.path.includes(n)).filter((t,e,i)=>i.findIndex(s=>s.name===t.name)===e)}const mf=new Map;function hc(n){if(mf.has(n.id))return mf.get(n.id);const e=n.queue==="long"||["play","bar","dessert","cafe","hotpot"].includes(n.cat)?2.3:1.35;let i=0;const s=Oe.map(o=>{const a=Jl(o,n.island);let r=(.4+o.residents)*Math.exp(-a/e);return a===0?r*=2.2:lw(o.id,n.island)&&(r*=1.35),r+=.35*(n.voices||[]).filter(l=>l.home===o.id).length,i+=r,{island:o.id,w:r}});for(const o of s)o.w/=i;return s.sort((o,a)=>a.w-o.w),mf.set(n.id,s),s}function ga(n){const t=n.found||{},e=Object.keys(Vs).reduce((i,s)=>i+(t[s]||0),0)||1;return Object.keys(Vs).map(i=>({ch:i,p:(t[i]||0)/e})).sort((i,s)=>s.p-i.p)}const gf=new Map;function fw(n){if(gf.has(n.id))return gf.get(n.id);let t=0;for(let i=0;i<7;i++)t+=D0(n,i).reduce((s,o)=>s+o,0);const e=t/168;return gf.set(n.id,e),e}function Al(n,{mode:t="now",shopId:e=null,islandId:i=null,rain:s=!1,limit:o=48}={}){var c;const a=e?[pr[e]]:i?Vi[i]||[]:to,r=!!(e||i),l=[];for(const f of a){if(!f)continue;let u=t==="month"?fw(f)*1.6:la(f,n);if(r&&u<.2&&(u=.2),u<=.02)continue;const h=u*Math.sqrt(f.visits/1e3)*(s&&!((c=f.flags)!=null&&c.rainOK)?.6:1);for(const d of hc(f)){if(d.island===f.island)continue;const g=h*d.w;g<.004||l.push({from:d.island,to:f.island,shop:f.id,w:g})}}return l.sort((f,u)=>u.w-f.w),l.slice(0,o)}function uw(n){const t=new Map;for(const i of Vi[n]||[])for(const s of hc(i))t.set(s.island,(t.get(s.island)||0)+s.w*i.visits);const e=[...t.values()].reduce((i,s)=>i+s,0)||1;return[...t.entries()].map(([i,s])=>({island:i,p:s/e})).sort((i,s)=>s.p-i.p)}function hw(n){const t={};for(const i of Vi[n]||[])for(const{ch:s,p:o}of ga(i))t[s]=(t[s]||0)+o*i.visits;const e=Object.values(t).reduce((i,s)=>i+s,0)||1;return Object.entries(t).map(([i,s])=>({ch:i,p:s/e})).sort((i,s)=>s.p-i.p)}function dw(n,t=6){return to.map(e=>({shop:e,c:la(e,n)})).filter(e=>e.c>0).sort((e,i)=>i.c*Math.sqrt(i.shop.visits)-e.c*Math.sqrt(e.shop.visits)).slice(0,t)}const pw=["阿明","小美","阿宏","佩佩","小胖","阿嬤","志明","春嬌","阿凱","小芸","老王","阿傑","宅宅","小柯","阿珠","嘉嘉","大頭","阿翔","小魚","阿德","奶茶","小安","阿Ben","瑋瑋"],mw=["","","","剛下班的","騎車的","帶小孩的","一個人的","加班完的","大學生","夜貓子"],Qp={snack:["一口接一口停不下來","這攤我從國小吃到現在","老闆記得我要加辣"],noodle:["湯頭喝到見底","麵條Q到會彈","冬天就是要這碗"],rice:["滷汁淋好淋滿","白飯不小心多吃一碗","便當界的天花板"],stirfry:["啤酒先上三手","老闆火力全開","一桌菜吵吵鬧鬧最好吃"],hotpot:["湯底一喝就回不去","冬天的救贖","肉盤直接加點"],breakfast:["阿姨叫我帥哥","蛋餅皮脆到發出聲音","奶茶一定要大冰奶"],cafe:["插座在窗邊那排","拿鐵拉花好可愛","待一個下午剛剛好"],dessert:["芒果給好給滿","吃完整個人涼起來","剉冰山快塌了"],drink:["半糖少冰剛剛好","珍珠今天特別Q","排了一下但值得"],bar:["小酌一杯聊到深夜","調酒師超會聊","下班的靈魂充電站"],play:["玩到忘記時間","輸的請宵夜","這週的紓壓額度用完"]};function t0(n,t=Math.random){const e=to.map(r=>({s:r,c:la(r,n)})).filter(r=>r.c>.05);if(!e.length)return null;const{s:i}=Uo(e,r=>r.c*Math.sqrt(r.s.visits),t),s=Uo(hc(i),r=>r.w,t).island,o=Uo(ga(i),r=>r.p,t).ch,a=Uo([1,2,2,3,4,4,5,6],()=>1,t);return{shop:i.id,from:s,via:o,party:a,who:`${ht(t,mw)}${ht(t,pw)}`,line:ht(t,Qp[i.cat]||Qp.snack),mow:n}}function ti(n,t){if(n.place)return{...sw(n.week,t),crowd:0};const e=tv(n,t);return{...e,crowd:e.open?la(n,t):0}}const Fs=Math.PI,ai=new Qt,jm=new D,Hl=new wi,qm=new kn,Ym=new D,Ha=new zt,Ni=new Qt().makeScale(0,0,0),gw=["#e74c3c","#3498db","#f1c40f","#2ecc71","#ecf0f1","#ecf0f1","#34495e","#e67e22","#9b59b6","#1abc9c","#f5b7b1","#95a5a6","#ffffff","#ff6b6b","#ffd6a5","#a0c4ff","#cdb4db","#1d3557","#2b2d42","#ef476f"],vw=["#2b3a55","#1f1f24","#3c4a63","#556070","#8a7a60","#2f4f6f","#5b5b5b","#384d7a","#c2b59b","#1f1f24"],xw=["#1b1714","#1b1714","#1b1714","#2a1f1a","#3b2a20","#4a3426","#14110f","#6b4a33","#8a5a3c"],_w=["#cfcfcf","#b9b9b9","#e6e6e6","#a8a8a8"],yw=["#f5f5f5","#e63946","#1d3557","#ffb703","#2a9d8f","#ffffff","#ff8fab","#3a3a3a","#8ecae6"],bw=["#e9f1f5","#e9f1f5","#e9f1f5","#1d3557","#c8102e","#ffd166","#2a9d8f","#3a3a3a","#ff8fab","#8ecae6"],Mw=["#ece8df","#c8102e","#1f4e9c","#2b2b2b","#9fd3c7","#f2c14e","#7d8b99","#ffffff","#e98fa4","#6b8e5a","#d9d9d9"],Vl="#f0c4a0";function Zm(n){const t=n.map(([e,i])=>{const s=new Yn;i(s);const o=s.build().solid;return o.setAttribute("aPart",new te(new Float32Array(o.attributes.position.count).fill(e),1)),o});return Am(t,!1)}const Sn="#ffffff";function Sw(){return Zm([[0,n=>{n.box(.19,.2,.11,Sn,{y:.235});for(const t of[-.122,.122])n.box(.05,.17,.06,Sn,{x:t,y:.255})}],[1,n=>{for(const t of[-.045,.045])n.box(.075,.235,.085,Sn,{x:t})}],[2,n=>{n.box(.13,.125,.12,Vl,{y:.44});for(const t of[-.122,.122])n.box(.045,.045,.05,Vl,{x:t,y:.212})}],[3,n=>{n.box(.14,.045,.13,Sn,{y:.555}),n.box(.14,.085,.035,Sn,{y:.475,z:-.05})}]])}function ww(){return Zm([[0,n=>{n.box(.19,.2,.11,Sn,{y:.19});for(const t of[-.122,.122])n.box(.05,.13,.06,Sn,{x:t,y:.25}),n.box(.05,.05,.14,Sn,{x:t,y:.25,z:.08})}],[1,n=>{for(const t of[-.045,.045])n.box(.075,.07,.2,Sn,{x:t,y:.125,z:.07}),n.box(.07,.15,.075,Sn,{x:t,y:-.02,z:.15})}],[2,n=>{n.box(.13,.125,.12,Vl,{y:.395});for(const t of[-.1,.1])n.box(.045,.045,.05,Vl,{x:t,y:.25,z:.15})}],[3,n=>{n.box(.14,.045,.13,Sn,{y:.51}),n.box(.14,.085,.035,Sn,{y:.43,z:-.05})}]])}function Ew(){const n=new hh({vertexColors:!0});return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aPart;
attribute vec3 aShirt;
attribute vec3 aPants;
attribute vec3 aHair;`).replace("#include <color_vertex>",`#include <color_vertex>
  vColor.rgb *= aPart < 0.5 ? aShirt : (aPart < 1.5 ? aPants : (aPart < 2.5 ? vec3(1.0) : aHair));`)},n.customProgramCacheKey=()=>"chiabao-crowd",n}function Tw(){const n=new Yn;return n.box(.014,.42,.014,Sn,{x:.07,y:.26}),n.cone(.26,.11,8,Sn,{x:.07,y:.62}),n.build().solid}class e0{constructor(t,e,i){this.max=e,this.shirt=new Float32Array(e*3),this.pants=new Float32Array(e*3),this.hair=new Float32Array(e*3),this.attrs=[["aShirt",this.shirt],["aPants",this.pants],["aHair",this.hair]].map(([s,o])=>{const a=new Ul(o,3);return t.setAttribute(s,a),a}),this.mesh=new Si(t,Ew(),e),this.mesh.instanceMatrix.setUsage(Kn),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0;for(let s=0;s<e;s++)this.mesh.setMatrixAt(s,Ni);this.free=[];for(let s=e-1;s>=0;s--)this.free.push(s);if(this.umb=new Uint8Array(e),i){this.umbMesh=new Si(Tw(),new hh({color:"#ffffff"}),e),this.umbMesh.instanceMatrix.setUsage(Kn),this.umbMesh.frustumCulled=!1;const s=En(5);for(let o=0;o<e;o++)this.umbMesh.setMatrixAt(o,Ni),this.umbMesh.setColorAt(o,Ha.set(ht(s,bw)))}this.dirty=!0,this.colorsDirty=!1}alloc(t,e){const i=this.free.pop();if(i===void 0)return-1;const s=ht(e,gw),o=t==="elder"?ht(e,_w):t==="rider"?ht(e,yw):ht(e,xw),a=t==="elder"&&e()<.5?ht(e,["#7a7066","#5b5b5b","#3c4a63"]):ht(e,vw);return Ha.set(s).toArray(this.shirt,i*3),Ha.set(a).toArray(this.pants,i*3),Ha.set(o).toArray(this.hair,i*3),this.colorsDirty=!0,i}release(t){t<0||(this.mesh.setMatrixAt(t,Ni),this.umbMesh&&this.umb[t]&&this.umbMesh.setMatrixAt(t,Ni),this.umb[t]=0,this.free.push(t),this.dirty=!0)}place(t,e,i,s,o,a=1,r=0){Hl.setFromEuler(qm.set(r,o,0,"YXZ")),ai.compose(jm.set(e,i,s),Hl,Ym.set(a,a,a)),this.mesh.setMatrixAt(t,ai),this.umbMesh&&this.umbMesh.setMatrixAt(t,this.umb[t]?ai:Ni),this.dirty=!0}placeMatrix(t,e){this.mesh.setMatrixAt(t,e),this.dirty=!0}flush(){if(this.dirty&&(this.mesh.instanceMatrix.needsUpdate=!0,this.umbMesh&&(this.umbMesh.instanceMatrix.needsUpdate=!0),this.dirty=!1),this.colorsDirty){for(const t of this.attrs)t.needsUpdate=!0;this.colorsDirty=!1}}}function Aw(n,t,e){if(t<=0)return 0;const i=n.queue==="long"?9:n.queue==="short"?4.5:1.3;let s=Math.round(i*t**1.5);return e&&(s=Math.round(s*.75)),Se(s,0,9)}function Cw(n){return n>=5&&n<10?.9:n>=10&&n<12?.6:n>=12&&n<14?.3:n>=14&&n<18?.7:n>=18&&n<21?.35:.02}function Rw(n,t){const e=n.shop&&t.crowd.get(n.shop.id)||0;switch(n.kind){case"sit":return n.shop?Se(e*1.25,0,1):t.act*.55*(t.rain?.3:1);case"elder":return Cw(t.h)*(t.rain?.45:1);case"elderStand":return(t.h>=5&&t.h<9?.9:.06)*(t.rain?.2:1);case"fan":return t.h>=18&&t.h<22?.95:t.h>=11&&t.h<18?.35:.04;default:return n.shop?Se(e*1.1,0,1):Se(t.act*.95,0,1)*(t.rain?.6:1)}}function Pw(n){var o;const t=En(Ei(`${n.id}:spots`)),{x:e,z:i}=n.group.position,s=[];for(const a of n.shops)for(let r=0;r<9;r++)s.push({kind:"queue",crowd:"stand",shop:a.shop,k:r,x:e+a.queue.x+a.queue.dir*r*.29+(t()-.5)*.05,y:0,z:i+a.queue.z+(t()-.5)*.1,ry:Fs+(t()-.5)*.7,s:t()<.1?.74:.94+t()*.12,look:t()<.08?"elder":"person",outdoor:!0,idx:-1});for(const a of n.marks){if(a.type!=="sit"&&a.type!=="stand")continue;const r=a.shop&&((o=n.shops.find(u=>u.shop.id===a.shop))==null?void 0:o.shop)||null,l=a.type==="sit",c=l?a.elder?"elder":"sit":a.fan?"fan":a.elder?"elderStand":"stand",f=c==="elder"||c==="elderStand";s.push({kind:c,crowd:l?"sit":"stand",shop:r,x:e+a.pos.x,y:a.pos.y,z:i+a.pos.z,ry:a.ry+(t()-.5)*.3,s:f?.93:t()<.1?.74:.94+t()*.12,look:f||t()<.08?"elder":"person",outdoor:!l&&!r,thr:t(),idx:-1})}return s}function vf(n){const t=new Yn;n(t);const e=t.build(),i=new We;for(const s of["solid","glow","neon"])e[s]&&i.add(new le(e[s],wn[s]));return i}function Lw(n){const t=[];for(const e of n){const i=En(Ei(`${e.id}:props`)),s=e.water?e.water.level:-.14;for(const o of e.marks)if(o.type==="boat"){const a=vf(r=>{o.fishing?(Sl.boat(r,0,0,0,i,{hull:"#f4f1ea",stripe:"#1f4e9c",roof:"#2a9d8f"}),r.box(.03,.62,.03,"#d9d9d9",{y:.12,z:.25}),Vn(r,[0,.72,-.45],[0,.72,.5],6,i,{bulbs:!0,sag:.06,colors:["#fff6d0","#fff1b8"]})):Sl.boat(r,0,0,0,i)});e.group.add(a),t.push({kind:"boat",g:a,x:o.pos.x,z:o.pos.z,ry:o.ry,range:o.range||.5,y:s-.03,ph:i()*10})}else if(o.type==="swan"){const a=vf(r=>Sl.swan(r,0,0,0));e.group.add(a),t.push({kind:"swan",g:a,x:o.pos.x,z:o.pos.z,ry:o.ry,range:o.range||.5,y:s-.02,ph:i()*10})}if(e.gondola){const o=["#f6f6f6","#4cc9f0","#f72585","#ffd166","#06d6a0","#f6f6f6"];for(let a=0;a<6;a++){const r=vf(l=>{l.box(.02,.24,.02,"#555",{y:-.24}),l.box(.34,.03,.3,"#e9ecef",{y:-.26}),l.box(.32,.3,.28,o[a],{y:-.56}),l.box(.33,.11,.29,"#fff1c4",{y:-.42,bucket:"glow"})});e.group.add(r),t.push({kind:"gondola",g:r,line:e.gondola,k:a,dir:a%2?1:-1})}}e.ferris&&t.push({kind:"ferris",f:e.ferris})}return t}const cl=new D;function Dw(n,t,e){for(const i of n)if(i.kind==="boat"||i.kind==="swan"){const s=i.kind==="swan",o=Math.sin(t*(s?.12:.16)+i.ph)*i.range,a=s?Math.cos(t*.12+i.ph)*i.range*.6:0;i.g.position.set(i.x+Math.sin(i.ry)*o+Math.cos(i.ry)*a,i.y+Math.sin(t*1.3+i.ph)*.022,i.z+Math.cos(i.ry)*o-Math.sin(i.ry)*a),i.g.rotation.set(Math.sin(t*1.1+i.ph)*.04,i.ry+(s?Math.sin(t*.12+i.ph)*.6:0),Math.sin(t*.9+i.ph)*.05)}else if(i.kind==="gondola"){const s=i.line;let o=(t*.022+i.k/6)%1;i.dir<0&&(o=1-o);const a=i.dir<0?.22:-.22;cl.lerpVectors(s.a,s.b,o),i.g.position.set(cl.x+a,cl.y-Math.sin(o*Fs)*s.sag-.02,cl.z),i.g.rotation.y=Math.atan2(s.b.x-s.a.x,s.b.z-s.a.z),i.g.rotation.z=Math.sin(t*1.6+i.k)*.04}else if(i.kind==="ferris"){const s=i.f;s.angle+=e*.11,s.wheel.rotation.z=s.angle;for(let o=0;o<s.n;o++){const a=s.angle+o/s.n*Fs*2;ai.makeTranslation(s.hub.x+Math.cos(a)*s.RW,s.hub.y+Math.sin(a)*s.RW,s.hub.z+.02),s.body.setMatrixAt(o,ai),s.win.setMatrixAt(o,ai)}s.body.instanceMatrix.needsUpdate=!0,s.win.instanceMatrix.needsUpdate=!0}}function Iw(n,{mobile:t,eventBuilt:e}={}){const i=e?[...n,e]:n,s=En(2024),o=new e0(Sw(),t?1500:2600,!0),a=new e0(ww(),t?700:1100,!1),r={stand:o,sit:a},l=new We;l.add(o.mesh,o.umbMesh,a.mesh),o.umbMesh.visible=!1;const c=i.map(O=>({built:O,spots:Pw(O),act:0})),f=n.map(O=>({islands:[O],z:O.group.position.z,x0:O.group.position.x-fi+.35,x1:O.group.position.x+fi-.35,walkers:[],rides:[]}));new Map(f.map(O=>[O.islands[0].id,O]));const u=(O,F)=>{let ct=O.islands[0];for(const K of O.islands)Math.abs(K.group.position.x-F)<Math.abs(ct.group.position.x-F)&&(ct=K);return ct},h=t?50:90,d=new Yn;cc(d,0,0,0,"#ffffff");const g=d.build(),v=new Si(g.solid,wn.solid,h),m=new Si(g.glow,wn.glow,h),p=new Yn;Sl.taxi(p,0,0,0);const _=new Si(p.build().solid,wn.solid,12);for(const O of[v,m,_]){O.instanceMatrix.setUsage(Kn),O.frustumCulled=!1;for(let F=0;F<O.count;F++)O.setMatrixAt(F,Ni)}for(let O=0;O<h;O++)v.setColorAt(O,Ha.set(ht(s,Mw)));l.add(v,m,_);const b=[];for(let O=h-1;O>=0;O--)b.push(O);const y=[];for(let O=11;O>=0;O--)y.push(O);const P=Gm(Array.from({length:(h+12)*2},(O,F)=>({pos:new D(0,-999,0),color:F%2?"#ff4d4d":"#fff2c6",size:F%2?.35:.85})),{dynamic:!0});l.add(P.object);const T=Lw(i);function C(O,F,ct){const K=r[O.crowd];if(F&&O.idx<0){if(O.idx=K.alloc(O.look,s),O.idx<0)return}else if(!F&&O.idx>=0){K.release(O.idx),O.idx=-1;return}if(O.idx<0)return;K.umbMesh&&(K.umb[O.idx]=ct&&O.outdoor?1:0);const j=O.crowd==="sit"?O.y-.13:O.y;K.place(O.idx,O.x,j,O.z,O.ry,O.s,O.look==="elder"&&O.crowd==="stand"?.12:0)}function A(O,F,ct){const K=o.alloc(s()<.1?"elder":"person",s);if(K<0)return;const j={idx:K,x:F,lane:s()<.5?2.6:2.95,dir:s()<.5?-1:1,speed:.32+s()*.18,ph:s()*10,s:s()<.12?.74:.94+s()*.12};o.umb[K]=ct?1:0,O.walkers.push(j)}function E(O){const F=s()<.12&&y.length,ct=F?y.pop():b.pop();if(ct===void 0)return;const K=F?-1:a.alloc("rider",s);O.rides.push({taxi:!!F,v:ct,rider:K,x:O.x0+s()*(O.x1-O.x0),east:s()<.5,speed:F?2.4+s()*.6:1.5+s()*1.1,ph:s()*10})}function w(O){const F=O.rides.pop();F&&(F.taxi?(_.setMatrixAt(F.v,Ni),y.push(F.v)):(v.setMatrixAt(F.v,Ni),m.setMatrixAt(F.v,Ni),b.push(F.v),a.release(F.rider)))}let U=!1;function X(O,F){const ct=O%1440/60;for(const K of c){const j=K.built.id;K.act=Xm(j,O,F);const kt=new Map(K.built.shops.map(et=>[et.shop.id,la(et.shop,O)])),Nt={act:K.act,crowd:kt,h:ct,rain:F};for(const et of K.spots){const st=et.kind==="queue"?et.k<Aw(et.shop,kt.get(et.shop.id)||0,F):et.thr<Rw(et,Nt);C(et,st,F)}}for(const K of f){const j=new Map;for(const st of K.islands){const Et=c.find(It=>It.built===st),mt=Math.round((1+Et.act*(4+st.data.residents*7))*(F?.6:1)*(t?.7:1));j.set(st,Math.min(mt,18))}const kt=new Map(K.islands.map(st=>[st,[]]));for(const st of K.walkers)kt.get(u(K,st.x)).push(st);for(const st of K.islands){const Et=kt.get(st),mt=j.get(st);for(;Et.length>mt;){const It=Et.pop();o.release(It.idx),K.walkers.splice(K.walkers.indexOf(It),1)}for(let It=Et.length;It<mt;It++)A(K,st.group.position.x+(s()*2-1)*(fi-.5),F)}if(F!==U)for(const st of K.walkers)o.umb[st.idx]=F?1:0;const Nt=K.islands.reduce((st,Et)=>st+c.find(mt=>mt.built===Et).act,0)/K.islands.length,et=Math.round(K.islands.length*(.6+Nt*2.6)*(t?.7:1));for(;K.rides.length>et;)w(K);for(;K.rides.length<et&&(b.length||y.length);)E(K)}o.umbMesh.visible=F,U=F}const V=new Qt,H=new Qt().makeTranslation(0,.19,-.1);let q=0;function Y(O,F,ct){for(const K of f){for(const j of K.walkers){j.x+=j.dir*j.speed*O,j.x>K.x1?(j.x=K.x1,j.dir=-1):j.x<K.x0&&(j.x=K.x0,j.dir=1),j.ph+=O*j.speed*16;const kt=Math.abs(Math.sin(j.ph))*.025;o.place(j.idx,j.x,kt,K.z+j.lane,j.dir>0?Fs/2:-Fs/2,j.s,Math.sin(j.ph)*.05)}for(const j of K.rides){j.x+=(j.east?1:-1)*j.speed*O,j.x>K.x1-.2?(j.x=K.x1-.2,j.east=!1):j.x<K.x0+.2&&(j.x=K.x0+.2,j.east=!0);const kt=K.z+$p+(j.east?.43:-.43),Nt=j.east?Fs/2:-Fs/2;Hl.setFromEuler(qm.set(0,Nt,Math.sin(F*2+j.ph)*.03)),ai.compose(jm.set(j.x,.03,kt),Hl,Ym.set(1,1,1)),j.taxi?_.setMatrixAt(j.v,ai):(v.setMatrixAt(j.v,ai),m.setMatrixAt(j.v,ai),j.rider>=0&&a.placeMatrix(j.rider,V.multiplyMatrices(ai,H)))}}if(ct>.02){q=0;for(const K of f)for(const j of K.rides){const kt=j.east?1:-1,Nt=K.z+$p+(j.east?.43:-.43),et=(j.taxi,.3);P.move(q++,j.x+kt*et,j.taxi?.15:.3,Nt),P.move(q++,j.x-kt*.28,.2,Nt)}for(let K=q;K<P.count;K++)P.move(K,0,-999,0);P.commitPos()}v.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,Dw(T,F,O),o.flush(),a.flush()}return{object:l,setTime:X,update:Y,activity:O=>{var F;return((F=c.find(ct=>ct.built.id===O))==null?void 0:F.act)??0},stats(){return{standing:o.max-o.free.length,sitting:a.max-a.free.length,rides:f.reduce((O,F)=>O+F.rides.length,0)}}}}const Co=28,Uw=`
uniform float uTime;
uniform float uScale;
uniform float uFocus;
uniform float uPx;
attribute vec3 aB;
attribute vec3 aC;
attribute float aPhase;
attribute float aSpeed;
attribute vec3 aColor;
attribute float aDim;
varying vec3 vColor;
varying float vA;
void main() {
  float t = fract(uTime * aSpeed + aPhase);
  float u = 1.0 - t;
  vec3 p = u * u * position + 2.0 * u * t * aB + t * t * aC;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vColor = aColor;
  vA = smoothstep(0.0, 0.08, t) * (1.0 - smoothstep(0.88, 1.0, t)) * mix(1.0, 0.12, aDim) * smoothstep(14.0, 34.0, -mv.z);
  gl_PointSize = clamp((0.5 - 0.2 * uFocus) * uScale / -mv.z, 3.6 * uPx, 5.5 * uPx);
  gl_Position = projectionMatrix * mv;
}`,kw=`
varying vec3 vColor;
varying float vA;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  float core = smoothstep(0.35, 0.0, r2);
  float a = (exp(-r2 * 3.0) * 0.8 + core * 0.6) * vA;
  gl_FragColor = vec4(mix(vColor, vec3(1.0), core * 0.5), a);
  #include <colorspace_fragment>
}`,Nw=`
uniform vec2 uRes;
uniform float uWidth;
attribute vec3 aOther;
attribute float aSide;
attribute float aEnd;
attribute float aT;
attribute float aW;
varying float vT;
varying float vW;
varying float vS;
varying float vDepth;
void main() {
  vT = aT;
  vW = aW;
  vS = aSide;
  vec4 a = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  vDepth = a.w;
  vec4 b = projectionMatrix * modelViewMatrix * vec4(aOther, 1.0);
  vec2 d = (b.xy / b.w - a.xy / a.w) * uRes;
  d = length(d) > 0.0001 ? normalize(d) : vec2(1.0, 0.0);
  if (aEnd > 0.5) d = -d;
  vec2 n = vec2(-d.y, d.x);
  float w = uWidth * (0.55 + 0.45 * aW);
  a.xy += n * aSide * w / uRes * a.w;
  gl_Position = a;
}`,zw=`
uniform vec3 uColor;
uniform float uOpacity;
uniform float uFloor;
uniform float uTime;
varying float vT;
varying float vW;
varying float vS;
varying float vDepth;
void main() {
  float a = sin(vT * 3.14159) * uOpacity * (uFloor + (1.0 - uFloor) * vW);
  // 離鏡頭太近的那段淡掉：拉近看店時，光弧才不會變成橫過畫面的雜線
  a *= smoothstep(14.0, 34.0, vDepth);
  float dash = 0.78 + 0.22 * sin(vT * 50.0 - uTime * 4.0);
  float edge = 1.0 - smoothstep(0.35, 1.0, abs(vS));
  gl_FragColor = vec4(uColor, a * dash * edge);
  #include <colorspace_fragment>
}`;function xf(n,t,e,i,s){const o=1-i;return s.set(o*o*n.x+2*o*i*t.x+i*i*e.x,o*o*n.y+2*o*i*t.y+i*i*e.y,o*o*n.z+2*o*i*t.z+i*i*e.z)}function Ow(n,t,{mobile:e}={}){const i=new We,s=e?900:1800,o=64,a=new fe,r=new Float32Array(s*3),l=new Float32Array(s*3),c=new Float32Array(s*3),f=new Float32Array(s),u=new Float32Array(s),h=new Float32Array(s*3),d=new Float32Array(s),g=new Array(s).fill(null),v={position:new ne(r,3),aB:new ne(l,3),aC:new ne(c,3),aPhase:new ne(f,1),aSpeed:new ne(u,1),aColor:new ne(h,3),aDim:new ne(d,1)};for(const[Q,xt]of Object.entries(v))a.setAttribute(Q,xt.setUsage(Kn));a.setDrawRange(0,0);const m={value:0},p=new ua(a,new Xe({uniforms:{uTime:_e.uTime,uScale:_e.uPointScale,uFocus:m,uPx:{value:Math.min(window.devicePixelRatio||1,e?1.6:2)}},vertexShader:Uw,fragmentShader:kw,transparent:!0,depthWrite:!1,blending:qn}));p.frustumCulled=!1,p.renderOrder=8,i.add(p);const _=o*Co,b=new fe,y=new Float32Array(_*4*3),P=new Float32Array(_*4*3),T=new Float32Array(_*4),C=new Float32Array(_*4),A=new Float32Array(_*4),E=new Float32Array(_*4),w=new Uint32Array(_*6);for(let Q=0;Q<_;Q++){const xt=Q*4;T.set([-1,1,-1,1],xt),C.set([0,0,1,1],xt),w.set([xt,xt+2,xt+1,xt+1,xt+2,xt+3],Q*6)}const U=(Q,xt)=>new ne(Q,xt).setUsage(Kn);b.setAttribute("position",U(y,3)),b.setAttribute("aOther",U(P,3)),b.setAttribute("aSide",new ne(T,1)),b.setAttribute("aEnd",new ne(C,1)),b.setAttribute("aT",U(A,1)),b.setAttribute("aW",U(E,1)),b.setIndex(new ne(w,1)),b.setDrawRange(0,0);const X=new Mt(1,1),V=Math.min(window.devicePixelRatio||1,e?1.6:2),H=new Xe({uniforms:{uColor:{value:new zt("#fff2d6")},uOpacity:{value:.32},uFloor:{value:.35},uTime:_e.uTime,uRes:{value:X},uWidth:{value:3.2*V}},vertexShader:Nw,fragmentShader:zw,transparent:!0,depthWrite:!1,blending:qn}),q=new le(b,H);q.frustumCulled=!1,q.renderOrder=8,q.onBeforeRender=Q=>Q.getDrawingBufferSize(X),i.add(q);const Y=new D,O=new D,F=new D,ct=new D,K=new D,j=new zt;let kt=[];function Nt(Q,{channel:xt=null,focused:nt=!1,route:_t=!1,strong:Ut=!1}={}){kt=Q,m.value=nt?1:0;const L=Q.reduce((k,J)=>Math.max(k,J.w),1e-4);let M=0,x=0;for(const k of Q){const J=n.get(k.from),at=t.get(k.shop)||n.get(k.to);if(!J||!at||J===at)continue;const tt=En(Ei(`${k.from}>${k.shop}`));Y.copy(J).add(ct.set((tt()-.5)*3,.8,(tt()-.5)*3)),F.copy(at);const Rt=Math.hypot(F.x-Y.x,F.z-Y.z);O.set((Y.x+F.x)/2,Math.max(Y.y,F.y)+4+Rt*.34,(Y.z+F.z)/2);const St=k.w/L;if(x<o){for(let yt=0;yt<Co;yt++){const Pt=yt/Co,Ht=(yt+1)/Co;xf(Y,O,F,Pt,ct),xf(Y,O,F,Ht,K);const Lt=(x*Co+yt)*4;for(let Gt=0;Gt<4;Gt++){const jt=Gt<2?ct:K,de=Gt<2?K:ct;y.set([jt.x,jt.y,jt.z],(Lt+Gt)*3),P.set([de.x,de.y,de.z],(Lt+Gt)*3),A[Lt+Gt]=Gt<2?Pt:Ht,E[Lt+Gt]=St}}x++}const gt=pr[k.shop],Kt=gt?ga(gt):[{ch:"passby",p:1}],rt=Se(Math.round(2+St*(nt?12:16)),2,18);for(let yt=0;yt<rt&&M<s;yt++){const Pt=Uo(Kt,Ht=>Ht.p,tt).ch;r.set([Y.x,Y.y,Y.z],M*3),l.set([O.x+(tt()-.5)*1.2,O.y+(tt()-.5)*1,O.z+(tt()-.5)*1.2],M*3),c.set([F.x,F.y,F.z],M*3),f[M]=(yt+tt()*.8)/rt,u[M]=(.045+tt()*.02)*(18/(12+Rt*.4)),j.set(Vs[Pt].color),h.set([j.r,j.g,j.b],M*3),g[M]=Pt,d[M]=xt&&xt!==Pt?1:0,M++}}for(const k of Object.values(v))k.needsUpdate=!0;a.setDrawRange(0,M);for(const k of["position","aOther","aT","aW"])b.attributes[k].needsUpdate=!0;return b.setDrawRange(0,x*Co*6),st=nt,Et=_t,mt=Ut,It(),{dots:M,arcs:x}}let et=1,st=!1,Et=!1,mt=!1;function It(){const Q=et>.5,xt=Q?qn:$s;for(const _t of[H,p.material])_t.blending!==xt&&(_t.blending=xt,_t.needsUpdate=!0);if(H.uniforms.uFloor.value=Q?.35:.6,Et){H.uniforms.uColor.value.set(Q?"#ffd27a":"#ff4a12"),H.uniforms.uOpacity.value=Q?.85:.95,H.uniforms.uWidth.value=(Q?6:6.5)*V;return}const nt=st?0:mt?2:1;H.uniforms.uColor.value.set(Q?"#fff2d6":"#ff5a1f"),H.uniforms.uOpacity.value=(Q?[.5,.5,.72]:[.75,.8,.92])[nt],H.uniforms.uWidth.value=(Q?[2.6,3.6,4.6]:[3.2,4.2,5.2])[nt]*V}function $t(Q){et=Q,It()}function Bt(Q){const xt=a.drawRange.count;for(let nt=0;nt<xt;nt++)d[nt]=Q&&Q!==g[nt]?1:0;v.aDim.needsUpdate=!0}const oe=new fe,qt=new X2({color:"#ff5f8f",dashSize:.9,gapSize:.6,transparent:!0,opacity:.95,depthWrite:!1}),ae=new gm(oe,qt);ae.frustumCulled=!1,ae.renderOrder=9,i.add(ae);function G(Q){if(Q.length<2){ae.visible=!1;return}const xt=[];for(let nt=0;nt<Q.length-1;nt++){const _t=Q[nt],Ut=Q[nt+1],L=Math.hypot(Ut.x-_t.x,Ut.z-_t.z),M=new D((_t.x+Ut.x)/2,Math.max(_t.y,Ut.y)+2.5+L*.22,(_t.z+Ut.z)/2);for(let x=0;x<=20;x++)xt.push(xf(_t,M,Ut,x/20,new D))}oe.setFromPoints(xt),ae.computeLineDistances(),ae.visible=!0}return{object:i,set:Nt,setChannel:Bt,setTrail:G,setNight:$t,get flows(){return kt},setVisible(Q){p.visible=Q,q.visible=Q}}}const Ro=240,Po={x:11,y:12,z:10},Fw={xmas:{fall:1.1,sway:.5,size:.42,colors:["#ffffff","#dfeaff"],dot:"snow"},newyear:{fall:1.7,sway:1.1,size:.4,colors:["#ffd23f","#ff5fa2","#7fe9ff","#ffffff"],dot:"paper"},valentine:{fall:-.9,sway:.7,size:.85,colors:["#ff5f8f","#ff9ab8","#ffd0de"],dot:"heart"}};function Km(n){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d");if(e.fillStyle="#fff",n==="paper")e.fillRect(18,10,28,44);else if(n==="heart")e.beginPath(),e.moveTo(32,56),e.bezierCurveTo(-8,28,12,2,32,18),e.bezierCurveTo(52,2,72,28,32,56),e.fill();else{const i=e.createRadialGradient(32,32,0,32,32,30);i.addColorStop(0,"#fff"),i.addColorStop(.5,"rgba(255,255,255,.85)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,64,64)}return new ha(t)}function n0(n,t,e){const i=document.createElement("canvas");i.width=1024,i.height=384;const s=i.getContext("2d");s.textAlign="center",s.textBaseline="middle",s.font='900 300px "PingFang TC","Noto Sans TC",sans-serif',s.shadowColor=e,s.shadowBlur=50,s.fillStyle=t,s.fillText(n,512,200),s.fillText(n,512,200);const o=new ha(i);o.colorSpace=rn;const a=new pm(new sh({map:o,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1}));return a.renderOrder=8,a.scale.set(8,3,1),a}const _f=120;function $w(){const n=new We,t=new Qa({color:"#1f7a46",emissive:"#0d4a2a",emissiveIntensity:.7,roughness:.9,flatShading:!0}),e=[[1.75,2.1,1.5],[1.35,1.9,2.7],[.92,1.6,3.8]];e.forEach(([u,h,d])=>{const g=new le(new lh(u,h,9),t);g.position.y=d,n.add(g)});const i=new le(new Yi(.24,.3,.7,8),new Qa({color:"#6b4423"}));i.position.y=.35,n.add(i);const s=[],o=[],a=new zt;for(let u=0;u<_f;u++){const h=u/_f,d=h*Math.PI*14,g=.6+h*3.85,v=.06+Math.max(...e.map(([m,p,_])=>g<_-p/2?0:m*(1-(g-_+p/2)/p)));s.push(Math.cos(d)*v,g,Math.sin(d)*v),a.set(["#ffd23f","#ff4d5e","#7fe9ff","#ffffff"][u%4]),o.push(a.r,a.g,a.b)}const r=new fe;r.setAttribute("position",new te(s,3)),r.setAttribute("color",new te(o,3));const l=new ua(r,new nc({size:.75,map:Km("snow"),vertexColors:!0,transparent:!0,depthWrite:!1,blending:qn,fog:!1}));l.renderOrder=8;const c=new le(new ch(.36),new Un({color:"#ffe27a",fog:!1}));c.position.y=4.85,n.add(l,c);let f=1;return{object:n,update(u,h,d,g){f=d?g?1:Math.min(1,f+u*.7):0,r.setDrawRange(0,Math.floor(_f*f)),l.material.opacity=g?1:.8+Math.sin(h*4)*.2,c.visible=f>=1,g||(c.rotation.y+=u*1.4)}}}function Bw({reduced:n=!1}={}){const t=new We,e=new Float32Array(Ro*3),i=new Float32Array(Ro*3),s=Float32Array.from({length:Ro},()=>Math.random()*6.28);for(let v=0;v<Ro;v++)e.set([(Math.random()*2-1)*Po.x,Math.random()*Po.y,(Math.random()*2-1)*Po.z],v*3);const o=new fe;o.setAttribute("position",new ne(e,3).setUsage(Kn)),o.setAttribute("color",new ne(i,3));const a=new ua(o,new nc({size:.4,vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1}));a.frustumCulled=!1,a.renderOrder=7,t.add(a);const r={},l={};let c=null,f="",u=null,h=!0,d=0;function g(v,m){if(v==="xmas"){const b=$w();return b.object.position.set(0,.1,-7.4),b.object.scale.setScalar(1.6),b}const p=v==="newyear"?n0(String(m),"#fff3c0","#ffb700"):n0("♥","#ff5f8f","#ff2f6f");p.position.set(0,8.4,-3);let _=1;return{object:p,update(b,y,P,T){_+=((P?1:0)-_)*(T?1:Math.min(1,b*3)),p.material.opacity=_*(T?1:.88+Math.sin(y*2.4)*.12)}}}return{object:t,set(v,m=!0){var b;h=m;const p=v?`${v.id}-${v.year}`:"";if(p===f||(f=p,c=v?Fw[v.id]:null,t.visible=!!c,u&&(u.object.visible=!1),u=null,!c))return;u=l[p]||(l[p]=g(v.id,v.year)),u.object.parent||t.add(u.object),u.object.visible=!0,a.material.map=r[b=c.dot]||(r[b]=Km(c.dot)),a.material.size=c.size,a.material.needsUpdate=!0;const _=new zt;for(let y=0;y<Ro;y++)_.set(c.colors[y%c.colors.length]),i.set([_.r,_.g,_.b],y*3);o.attributes.color.needsUpdate=!0},update(v){if(c&&(d+=v,u.update(v,d,h,n),!n)){for(let m=0;m<Ro;m++){e[m*3]+=Math.sin(d+s[m])*c.sway*v;let p=e[m*3+1]-c.fall*(.7+m%5*.12)*v;p<0?p+=Po.y:p>Po.y&&(p-=Po.y),e[m*3+1]=p}o.attributes.position.needsUpdate=!0}}}}const Hw=[[-5.4,-4.6],[-1.8,-5.6],[1.8,-4.6],[5.4,-5.4],[-5.4,3.6],[-1.8,4.8],[1.8,3.6],[5.4,4.6],[-4.4,-.6],[0,-1.2],[4.4,-.6],[0,1.6]],fl={off:{color:"#9db8ff",power:.22,h:3.4},lit:{color:"#ffc933",power:.95,h:8},been:{color:"#ff5fa2",power:.95,h:6.6},hot:{color:"#35f0d0",power:1,h:8.6},busy:{color:"#ff9a3c",power:.95,h:3.6}},i0=1.15,Lo=420,Vw=36,s0=`
varying float vY;
void main() {
  vY = uv.y;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,o0=`
uniform vec3 uColor;
uniform float uPower;
uniform float uPulse;
uniform float uTime;
varying float vY;
void main() {
  float a = pow(1.0 - vY, 1.6) * uPower;
  a *= 1.0 - uPulse * (0.35 + 0.35 * sin(uTime * 7.0));
  gl_FragColor = vec4(mix(uColor, vec3(1.0), 0.35 * (1.0 - vY)), a);
  #include <colorspace_fragment>
}`;function Gw(n,{onPick:t,reduced:e=!1}={}){const i=new We;i.visible=!1,n.group.add(i);const s=([Q,xt])=>{let nt=1;for(;nt>.3&&!uc(n.parts,Q*nt,xt*nt);)nt-=.05;return new D(Q*nt,.1,xt*nt)},o=new Yi(.34,.5,1,18,1,!0).translate(0,.5,0),a=new fh(.55,.95,28).rotateX(-Math.PI/2),r={transparent:!0,depthWrite:!1,depthTest:!1,blending:qn,side:Bn},l=Hw.map(Q=>{const xt=s(Q),nt=new Xe({uniforms:{uColor:{value:new zt},uPower:{value:0},uPulse:{value:0},uTime:_e.uTime},vertexShader:s0,fragmentShader:o0,...r}),_t=new le(o,nt),Ut=new le(a,new Un({...r,fog:!1}));_t.position.copy(xt),Ut.position.copy(xt).setY(.16),_t.renderOrder=9,Ut.renderOrder=9;const L=document.createElement("button");L.addEventListener("click",x=>{x.stopPropagation(),L.dataset.id&&(t==null||t(L.dataset.id))});const M=new ks(L);return i.add(_t,Ut,M),{pos:xt,beam:_t,ring:Ut,label:M,el:L,heat:0,h:.01,to:fl.off,power:0,id:null}}),c=new Un({color:"#ffe27a",transparent:!0,opacity:.95,depthWrite:!1,depthTest:!1,fog:!1}),f=new Un({color:"#7fe9ff",transparent:!0,opacity:.4,depthWrite:!1,depthTest:!1,fog:!1}),u=new We,h=new We;i.add(u,h);const d=(Q,xt)=>{const nt=Math.hypot(xt.x-Q.x,xt.z-Q.z);return new rh(Q,new D((Q.x+xt.x)/2,Math.max(Q.y,xt.y)+2.6+nt*.36,(Q.z+xt.z)/2),xt)},g=Q=>{for(const xt of[...Q.children])xt.geometry.dispose(),Q.remove(xt)},v=Q=>Q.pos.clone().setY(4.2),m=(Q,xt,nt,_t,Ut)=>{const L=new le(new zl(d(nt,_t),28,Ut,6),xt);L.renderOrder=10,Q.add(L)},p=document.createElement("div");p.className="neon-guest",p.innerHTML="<span>✈️</span>";const _=new ks(p);_.visible=!1,i.add(_);let b=null,y=[];const P=new Float32Array(Lo*3).fill(-999),T=new Float32Array(Lo*3),C=new Float32Array(Lo*3),A=new Float32Array(Lo),E=new fe;E.setAttribute("position",new ne(P,3).setUsage(Kn)),E.setAttribute("color",new ne(T,3).setUsage(Kn));const w=new ua(E,new nc({size:.75,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!1,blending:qn,fog:!1}));w.frustumCulled=!1,w.renderOrder=11,i.add(w);const U=document.createElement("canvas");U.width=U.height=32;const X=U.getContext("2d"),V=X.createRadialGradient(16,16,0,16,16,16);V.addColorStop(0,"#fff"),V.addColorStop(.4,"rgba(255,255,255,.7)"),V.addColorStop(1,"rgba(255,255,255,0)"),X.fillStyle=V,X.fillRect(0,0,32,32),w.material.map=new ha(U);const H=Bw({reduced:e});i.add(H.object);const q=Array.from({length:Vw},()=>{const Q=new pm(new sh({map:w.material.map,color:"#ffe9a8",transparent:!0,depthWrite:!1,depthTest:!1,blending:qn,fog:!1}));return Q.scale.setScalar(1.1),Q.renderOrder=11,Q.visible=!1,i.add(Q),{s:Q,t:1,curve:null}});function Y(Q,xt,nt=0){const _t=Bt(Q),Ut=Bt(xt),L=q.find(M=>M.t>=1);e||!_t||!Ut||!L||(L.curve=d(v(_t),v(Ut)),L.t=-nt)}const O=document.createElement("div"),F=new ks(O),ct=new le(o,new Xe({uniforms:{uColor:{value:new zt("#ffc933")},uPower:{value:.95},uPulse:{value:0},uTime:_e.uTime},vertexShader:s0,fragmentShader:o0,...r}));ct.renderOrder=9;const K=new We;K.visible=!1,K.add(ct,F),i.add(K);let j=null;function kt(Q){if(!(((Q==null?void 0:Q.id)||"")===((j==null?void 0:j.id)||"")&&(Q==null?void 0:Q.note)===(j==null?void 0:j.note))){if(j!=null&&j.tube&&(j.tube.geometry.dispose(),K.remove(j.tube)),j=Q?{...Q,h:(j==null?void 0:j.id)===Q.id?j.h:.01}:null,K.visible=!!j,F.visible=!!j,!j){O.remove();return}O.className="neon-label lit next",O.innerHTML=`<span>${Q.icon}</span><b>${B(Q.name)}</b><small>${B(Q.note)}</small>`,ct.position.copy(Q.pos),j.end=Q.pos.clone().setY(Q.pos.y+6),j.curve=d(new D(0,5,0),j.end),j.tube=new le(new zl(j.curve,48,.16,6),f),j.tube.renderOrder=10,K.add(j.tube)}}function Nt(){if(!j)return;if(_.visible=!0,e){_.position.copy(j.end);return}const Q=y.map(Bt).filter(Boolean),xt=Q.length?v(Q.at(-1)):new D(0,5,0);b={t:0,curve:d(xt,j.end),from:null,end:{pos:j.pos,to:fl.lit},slow:2.4},_.position.copy(xt)}function et(){const Q=y.map(Bt).filter(Boolean).at(-1);b=null,_.visible=!!Q,Q&&_.position.copy(v(Q))}let st=0,Et=0,mt=[];const It=new zt;function $t(Q,xt,nt,_t=5){for(let Ut=0;Ut<xt;Ut++){const L=st++%Lo,M=Math.random()*2-1,x=Math.random()*Math.PI*2,k=Math.sqrt(1-M*M),J=_t*(.7+Math.random()*.4);P.set([Q.x,Q.y,Q.z],L*3),C.set([k*Math.cos(x)*J,M*J,k*Math.sin(x)*J],L*3),It.set(nt),T.set([It.r,It.g,It.b],L*3),A[L]=1.5}Et=1.6}const Bt=Q=>l.find(xt=>xt.id===Q),oe=Q=>`${Q.icon}|${Q.name}|${Q.note}|${Q.state}`;function qt(Q){if(i.visible=!!Q,!Q){kt(null);for(const x of q)x.t=1,x.s.visible=!1;b=null,y=[],_.visible=!1,mt=[],g(u),g(h);for(const x of l)x.id=null,x.key="",x.h=.01,x.power=0,x.el.remove();return}H.set(Q.season||null,!Q.dark),kt(Q.next||null),l.forEach((x,k)=>{const J=Q.venues[k],at=!!J;if(x.beam.visible=x.ring.visible=x.label.visible=at,!at){x.id=null;return}x.id=J.id,x.heat=J.heat||0,x.key!==oe(J)&&(x.key=oe(J),x.to=fl[J.state]||fl.off,x.beam.material.uniforms.uColor.value.set(x.to.color),x.beam.material.uniforms.uPulse.value=J.state==="hot"&&!e?1:0,x.ring.material.color.set(x.to.color),x.el.className=`neon-label ${J.state}`,x.el.dataset.id=J.id,x.el.setAttribute("aria-label",`${J.name}，${J.note}`),x.el.innerHTML=`<span>${J.icon}</span><b>${B(J.name)}</b><small>${B(J.note)}</small>`)});const xt=(Q.plan||[]).join(">");if(h.userData.key!==xt||!xt){h.userData.key=xt,g(h);const x=(Q.plan||[]).map(Bt).filter(Boolean);for(let k=1;k<x.length;k++)m(h,f,v(x[k-1]),v(x[k]),.13)}if(Q.path.join(">")===y.join(">"))return;const nt=Q.path.length===y.length+1&&y.every((x,k)=>x===Q.path[k]),_t=nt?Bt(y.at(-1)):null;y=[...Q.path];const Ut=y.map(Bt).filter(Boolean),L=Ut.at(-1);g(u);const M=nt?Ut.length-1:Ut.length;for(let x=1;x<M;x++)Ut[x]!==Ut[x-1]&&m(u,c,v(Ut[x-1]),v(Ut[x]),.09);if(b=null,_.visible=!!L,!!L)if(nt&&!e){const x=_t?v(_t):new D(L.pos.x-7,11,L.pos.z-7);b={t:0,curve:d(x,v(L)),from:_t?x:null,end:L},_.position.copy(x)}else nt&&_t&&_t!==L&&m(u,c,v(_t),v(L),.09),_.position.copy(v(L))}function ae(Q=null,xt=1){if(e)return;const nt=Q&&Bt(Q);if(nt){mt.push({at:0,pos:nt.pos.clone().setY(5.5),n:60,color:"#ffd23f"});return}Array(xt).fill(["#ff5fa2","#ffd23f","#35f0d0","#9b8cff","#ff8a4c","#ffffff"]).flat().forEach((Ut,L)=>mt.push({at:L*.38,pos:new D((Math.random()-.5)*11,6.5+Math.random()*3,(Math.random()-.7)*7),n:68,color:Ut}))}function G(Q){if(!i.visible)return;H.update(Q);const xt=e?1:Math.min(1,Q*4);for(const nt of l)nt.id&&(nt.h+=(nt.to.h+nt.heat*6-nt.h)*xt,nt.power+=(nt.to.power-nt.power)*xt,nt.beam.scale.set(1,nt.h,1),nt.beam.material.uniforms.uPower.value=nt.power,nt.ring.material.opacity=Math.min(1,nt.power*.9),nt.label.position.set(nt.pos.x,nt.h*.45+.9,nt.pos.z));j&&(j.h+=(13-j.h)*(e?1:Math.min(1,Q*2)),ct.scale.set(2.2,j.h,2.2),F.position.copy(j.pos).setY(j.pos.y+j.h*.5+1));for(const nt of q)nt.t>=1||(nt.t=Math.min(1,nt.t+Q/i0),nt.s.visible=nt.t>0&&nt.t<1,nt.s.visible&&nt.curve.getPoint(nt.t,nt.s.position));if(b){b.t=Math.min(1,b.t+Q/(b.slow||i0));const nt=b.t*b.t*(3-2*b.t);if(b.curve.getPoint(nt,_.position),b.t>=1){const{from:_t,end:Ut,slow:L}=b;b=null,_t&&m(u,c,_t,v(Ut),.09),$t(v(Ut).setY(Ut.pos.y+(L?7:5)),L?90:34,Ut.to.color,L?6:3.2)}}if(mt.length){for(const nt of mt)nt.at-=Q;for(const nt of mt.filter(_t=>_t.at<=0))$t(nt.pos,nt.n,nt.color);mt=mt.filter(nt=>nt.at>0)}if(Et>0){Et-=Q;for(let nt=0;nt<Lo;nt++){if(A[nt]<=0)continue;if(A[nt]-=Q,A[nt]<=0){P[nt*3+1]=-999;continue}const _t=1-Q*1.5;for(let L=0;L<3;L++)C[nt*3+L]*=_t,P[nt*3+L]+=C[nt*3+L]*Q;C[nt*3+1]-=Q*2.4;const Ut=1-Q*1.1;for(let L=0;L<3;L++)T[nt*3+L]*=Ut}E.attributes.position.needsUpdate=!0,E.attributes.color.needsUpdate=!0}}return{set:qt,fireworks:ae,hop:Y,flyNext:Nt,flyBack:et,update:G}}const Xi={name:"華娛里程",status:"試玩版・規劃中"},ri={window:30,points:[100,200,300],again:100},ta=[{id:"guest",name:"旅人",need:0,perk:"開始累積里程"},{id:"silver",name:"銀卡",need:3,perk:"優先訂位"},{id:"gold",name:"金卡",need:6,perk:"可參加包島之夜"},{id:"black",name:"黑卡",invite:!0,perk:"會員老闆推薦才有，不販售"}],Ah=[{id:"seat",icon:"🛋",name:"離峰升級好位",text:"平日換包廂或前排",cost:300},{id:"mystery",icon:"🎫",name:"神秘登機證",text:"換了才知道今晚飛哪家",cost:300},{id:"fast",icon:"⚡",name:"免排隊快速通關",text:"熱門時段直接進場",cost:600},{id:"island",icon:"🏝",name:"包島之夜入場",text:"會員店聯合活動",cost:1e3,tier:"gold"}],he={region:"north",island:"zhongshan",name:"中山北車",area:"台北中山北車",seats:8},mr=[{id:"s1",name:"示範餐廳",venue:"food",offer:"平日套餐升級"},{id:"s2",name:"示範酒吧",venue:"bar",offer:"離峰留好位"},{id:"s3",name:"示範 Live House",venue:"live",offer:"平日場次前排"},{id:"s4",name:"示範 KTV",venue:"ktv",offer:"平日包廂升級"},{id:"s5",name:"示範桌遊店",venue:"game",offer:"平日體驗名額"},{id:"s6",name:"示範舒壓館",venue:"relax",offer:"白天體驗時段"},{id:"s7",name:"示範派對空間",venue:"club",offer:"平日派對入場名額"},{id:"s8",name:"示範宵夜店",venue:"food",offer:"宵夜免排隊"}],Tu=12,Jm=[...mr.map(n=>n.offer),"聯合活動場地","還沒想好，先聊聊"],Gi={bonus:200,slots:["平日 14:00–17:00","平日 18:00 前","平日 21:00 後","週日晚上"],counts:[3,5,10]},Bs={bonus:300,stops:3},dc=[{id:"xmas",icon:"🎄",name:"聖誕節",from:"12-24",to:"12-26",act:"點亮聖誕樹",show:5,done:"聖誕快樂",route:{name:"交換禮物之夜",stops:["food","game","club"],bonus:500}},{id:"newyear",icon:"🎆",name:"跨年",from:"12-31",to:"01-01",act:"一起倒數",show:10,done:"{year} 新年快樂",route:{name:"一路唱到明年",stops:["food","ktv","live"],bonus:500}},{id:"valentine",icon:"💘",name:"情人節",from:"02-13",to:"02-14",act:"放出愛心",show:3,done:"情人節快樂",route:{name:"兩個人的一晚",stops:["relax","food","live"],bonus:500}}],Ww=7,Ks=[{id:"ximen",name:"西門萬華",icon:"🎬"},{id:"east",name:"東區",icon:"🛍"},{id:"xinyi",name:"信義松山",icon:"🌃"}],Ch={bonus:500},Fi={guests:60,from:720,to:1200},Xw={gift:"伴手禮",class:"體驗課程",relax:"舒壓放鬆",stay:"住宿露營"},Le="2026-12-22",qe="店家官網",jw=[{island:"gongguan",key:"hochia",cat:"noodle",name:"好呷拉麵 師大店",addr:"台北市大安區師大路49巷12-1號",links:{web:"https://www.hochia203.com/article-Information.html",ig:"https://www.instagram.com/hochiaramen/"},tips:["開幕公告寫 11:30–14:30、17:00–22:30，公休日請先確認"],source:qe,checked:Le},{island:"zhongshan",key:"cheeseduke",cat:"dessert",name:"起士公爵 京站店",addr:"台北市大同區承德路一段1號B3",hours:"Su-Th 11:00-21:30; Fr-Sa 11:00-22:00",links:{web:"https://shop.cheeseduke.com.tw/pages/where-to-buy"},source:qe,checked:Le},{island:"zhongshan",key:"chirlebrown",cat:"dessert",name:"查理布朗 台北車站店",addr:"台北市中正區北平西路3號1樓",hours:"Mo-Su 10:00-22:00",links:{web:"https://www.chirlebrown.com.tw/pages/stories"},tips:["靠近台北車站南二門"],source:qe,checked:Le},{island:"zhongshan",key:"mrsbear",cat:"dessert",name:"熊夫人甜點",addr:"台北市中山區中原街160號1樓",hours:"Mo-Fr 10:00-19:00; Sa 15:00-21:00; Su off",links:{web:"https://www.mrsbear.tw/",fb:"https://www.facebook.com/mrsbeardessert/"},tips:["甜點私廚只在週六，要先預約"],source:qe,checked:Le},{island:"zhongshan",key:"dengyi",cat:"drink",sub:"漢方茶",name:"登義 南西分行",addr:"台北市中山區南京西路14號4樓",hours:"Su-Th 11:00-22:00; Fr-Sa 11:00-22:30",links:{web:"https://www.dengyihanyo.com/pages/physical-stores",ig:"https://www.instagram.com/dengyi1985/"},tips:["在誠品生活南西店裡"],source:qe,checked:Le},{island:"xindian",key:"dengyi",cat:"drink",sub:"漢方茶",name:"登義 新店分行",addr:"新北市新店區中興路三段70號B1",hours:"Su-Th 11:00-21:30; Fr-Sa 11:00-22:00",links:{web:"https://www.dengyihanyo.com/pages/physical-stores",ig:"https://www.instagram.com/dengyi1985/"},tips:["在裕隆城裡"],source:qe,checked:Le},{island:"dadaocheng",key:"cfhoney",cat:"gift",sub:"蜂蜜專賣",name:"泉發蜂蜜 民族總店",addr:"台北市大同區民族西路218號",links:{web:"https://www.cfhoney.com/"},tips:["官網寫 10:00–19:00，公休日請先確認"],source:qe,checked:Le},{island:"xinyi",key:"suntone",cat:"dessert",sub:"漢餅糕點",name:"三統漢菓子 永春總店",addr:"台北市信義區松山路315-5號",hours:"Mo-Su 08:30-21:00",links:{web:"https://www.suntone.com.tw/pages/store-information"},source:qe,checked:Le},{island:"xinyi",key:"shengred",cat:"hotpot",name:"深紅鍋物 民權店",addr:"台北市松山區民權東路三段106巷32號",hours:"Mo 17:00-22:00; Tu-Fr 11:30-14:00,17:00-22:00; Sa-Su 11:00-15:00,17:00-22:00",links:{web:"https://www.shengred.com/pages/branch-location"},source:qe,checked:Le},{island:"xinyi",key:"goldjoy",cat:"class",sub:"共享空間、課程",name:"鑫喜文創",addr:"台北市信義區忠孝東路五段71巷11弄25號1樓",links:{web:"https://goldjoy.com.tw/"},tips:["開放時間和課程看官網公告"],source:qe,checked:Le},{island:"gongguan",key:"howhowgym",cat:"sport",sub:"健身房",name:"好好健身 東門店",addr:"台北市大安區信義路二段36號1樓",links:{web:"https://www.howhowgym.com/dongmenclub",ig:"https://www.instagram.com/howhowgym/"},source:qe,checked:Le},{island:"wenshan",key:"dfacademy",cat:"class",sub:"樂齡課程",name:"多扶學堂",addr:"台北市文山區羅斯福路五段214號2樓",links:{web:"https://dfacademy.tw/"},tips:["開課時間看官網公告"],source:qe,checked:Le},{island:"keelung",key:"tanuki",cat:"meal",sub:"燒肉",name:"狸小路燒肉 廟口店",addr:"基隆市仁愛區愛二路43號1樓",hours:"Mo-Su 11:30-23:30",links:{fb:"https://www.facebook.com/tanukikoji/"},source:"公開食記（2026-06-30）",checked:Le},{island:"northcoast",key:"daybreak",cat:"stay",sub:"九份民宿",name:"曉宅山",addr:"新北市瑞芳區豎崎路49號",links:{web:"https://daybreaktw.com",ig:"https://www.instagram.com/daybreak_tw/"},reserve:!0,source:qe,checked:Le},{island:"xitun",key:"arbaking",cat:"dessert",name:"法布甜 大墩創始店",addr:"台中市西屯區大墩路979號",hours:"Mo-Su 10:00-21:00",links:{web:"https://www.arbaking.com.tw/pages/faputien-store-locations"},source:qe,checked:Le},{island:"xitun",key:"hongchuan",cat:"gift",sub:"酒類專賣",name:"弘川藏酒閣 黎明店",addr:"台中市西屯區黎明路三段30號",adult:!0,links:{web:"https://www.9cow.com.tw/",ig:"https://www.instagram.com/hongchuan2021_/"},tips:["營業時間各處寫的不同，出發前先確認","未滿 18 歲不能買酒；喝酒不開車，飲酒過量有害健康"],source:qe,checked:Le},{island:"xitun",key:"viyang",cat:"relax",name:"VIYANG 孋樣 台中店",addr:"台中市西屯區市政北七路155號",links:{web:"https://www.viyang.com.tw/?page_id=17071"},tips:["官網寫 11:00–20:00，公休日請先確認"],source:qe,checked:Le},{island:"nantun",key:"redang",cat:"meal",sub:"南洋蔬食",name:"熱浪小島 大墩店",addr:"台中市南屯區大墩路868號",links:{web:"https://www.pulau-redang.com/"},tips:["外送平台寫 11:00–20:00，內用時間請先確認"],source:qe,checked:Le},{island:"zhubei",key:"litiezhu",cat:"hotpot",name:"李鐵柱火鍋村 竹北店",addr:"新竹縣竹北市光明一路266號",hours:"Mo-Th 11:30-14:30,17:30-22:30; Fr 11:30-14:30,17:30-23:00; Sa 11:30-23:00; Su 11:30-22:30",links:{web:"https://inline.app/booking/-M7a9o8kmXRfWdLAfEUD:inline-live-1"},source:"公開報導（2026-04-17）",checked:Le},{island:"zhubei",key:"jiaben",cat:"meal",sub:"川湘合菜",name:"阿本家 竹北文和店",addr:"新竹縣竹北市文和街90號",links:{ig:"https://www.instagram.com/jia.ben.a/"},tips:["各平台寫的營業時間不同，出發前先確認"],source:"店家 Instagram",checked:Le},{island:"zhudong",key:"woorao",cat:"stay",sub:"豪華露營",name:"蟬說：霧繞",addr:"新竹縣五峰鄉桃山村白蘭298之3號",links:{web:"https://www.chanshuo.tw/building"},reserve:!0,source:"店家官網與訂房頁",checked:Le},{island:"zhudong",key:"wooyuu",cat:"stay",sub:"豪華露營",name:"蟬說：霧語",addr:"新竹縣五峰鄉桃山村白蘭315之5號",links:{web:"https://www.chanshuo.tw/building"},reserve:!0,source:"店家官網與訂房頁",checked:Le},{island:"zhushan",key:"xitou",cat:"stay",sub:"露營",name:"蟬說：溪頭",addr:"南投縣鹿谷鄉森林巷9號",links:{web:"https://www.chanshuo.tw/building"},reserve:!0,source:"店家官網與訂房頁",checked:Le},{island:"tainan",key:"dlsveg",cat:"breakfast",sub:"蔬食早午餐",name:"得來素 台南裕文店",addr:"台南市東區裕文路15號",links:{web:"https://www.dlsveg.com.tw/index.php?module=intro&mn=3"},tips:["2025 年食記寫 06:30–13:30、不定期公休，出發前先確認"],source:qe,checked:Le},{island:"chiayi",key:"reshock",cat:"cafe",name:"里響咖啡",addr:"嘉義市東區中正路355號",hours:"Mo-Su 10:00-20:00",links:{web:"https://www.reshockcoffee.com/"},source:qe,checked:Le}],gr={meal:"🍽",snack:"🥟",noodle:"🍜",hotpot:"🍲",breakfast:"🥪",cafe:"☕",dessert:"🍰",drink:"🧋",bar:"🍻",fast:"🍔",movie:"🎬",ktv:"🎤",games:"🕹",sport:"🏸",museum:"🖼",stage:"🎭",park:"🎡",bath:"♨️",outdoor:"🌳",gift:"🎁",class:"🎨",relax:"💆",stay:"🏡"},Qm=["meal","noodle","snack","hotpot","breakfast","fast","cafe","dessert","drink","bar","gift"],Rh=["outdoor","museum","park","movie","ktv","games","sport","stage","bath","class","relax","stay"];Object.assign(Zn,Xw);function qw(n,[t,e,i,s,o,a,r,l,c]){return{id:`${n}-${c}`,island:n,real:!0,place:!0,kind:t?"play":"eat",name:i,cat:e,sub:Zn[e]||"",icon:gr[e]||"📍",addr:a||"",lat:s,lon:o,osm:c,links:l?{web:l}:{},week:wh(r),price:null,visits:0,source:{note:"OpenStreetMap",checked:$u}}}function Yw(n){return{id:`${n.island}-p${n.key}`,island:n.island,real:!0,place:!0,partner:!0,kind:Rh.includes(n.cat)?"play":"eat",name:n.name,cat:n.cat,sub:n.sub||Zn[n.cat]||"",icon:gr[n.cat]||"📍",addr:n.addr,links:n.links||{},week:wh(n.hours||""),adult:!!n.adult,flags:n.reserve?{reserve:!0}:null,tips:n.tips||[],price:null,visits:0,source:{note:n.source,checked:n.checked}}}const Au=Object.fromEntries(Object.keys(I0).map(n=>[n,jw.filter(t=>t.island===n).map(Yw)])),vr=Object.fromEntries(Object.entries(I0).map(([n,t])=>[n,[...t.map(e=>qw(n,e)),...Au[n]]])),Zw={rice:"meal",stirfry:"meal",play:"games"},_n=n=>n.place?n.cat:Zw[n.cat]||n.cat,Gl=n=>n.kind||(n.cat==="play"?"play":"eat"),ji=[...to.filter(n=>n.real),...Object.values(vr).flat()],Kw=Object.fromEntries(Object.values(vr).flat().map(n=>[n.id,n])),we=n=>pr[n]||Kw[n]||null;function pc(n,t){if((n==null?void 0:n.lat)==null||(t==null?void 0:t.lat)==null)return null;const e=Math.PI/180,i=(t.lon-n.lon)*e*Math.cos((n.lat+t.lat)/2*e),s=(t.lat-n.lat)*e;return Math.hypot(i,s)*6371e3}const Cu=n=>n<1e3?`${Math.max(10,Math.round(n/10)*10)} 公尺`:`${(n/1e3).toFixed(1)} 公里`;function Jw(n,t=4){return(vr[n.island]||[]).filter(e=>e.id!==n.id&&e.kind==="eat").map(e=>({p:e,m:pc(n,e)})).filter(e=>e.m!=null).sort((e,i)=>e.m-i.m).slice(0,t)}const mi=Math.PI,a0=()=>new Promise(n=>requestAnimationFrame(()=>n())),Qw=[[0,"#0a1030","#1f2b56","#46568a","#252f5a","#a9bcff",.55,"#6c80c2","#3a3050",.8],[4.6,"#0d1436","#26325f","#4a5a8c","#27315c","#a9bcff",.55,"#6c80c2","#3a3050",.8],[5.6,"#33437a","#e9a07f","#e8c1b3","#8f86a8","#ffb38a",1,"#a5a8d6","#6e5b62",.85],[6.5,"#5f8fd0","#ffd2a8","#fff0e2","#d9cbd0","#ffc896",1.8,"#cfdcf5","#9a8a72",1.05],[8.2,"#3f9be6","#cbe8ff","#ffffff","#bcd6ef","#fff1dc",2.45,"#d6ecff","#9c8a6a",1.2],[15.8,"#3f9be6","#cbe8ff","#ffffff","#bcd6ef","#fff1dc",2.45,"#d6ecff","#9c8a6a",1.2],[17.4,"#5d86c4","#ffd6a8","#fff2e4","#e5cdc6","#ffc78a",2,"#e6dcf0","#a08868",1.1],[18.3,"#3d4c8c","#ff9a6b","#f7c3a6","#a88da6","#ff8f5e",1.25,"#b4a6d6","#7b6066",.92],[19.3,"#18204c","#5b4b7e","#66639a","#353563","#a9b8ff",.62,"#7a84c4","#433556",.84],[20.6,"#0a1030","#1f2b56","#46568a","#252f5a","#a9bcff",.55,"#6c80c2","#3a3050",.8],[24,"#0a1030","#1f2b56","#46568a","#252f5a","#a9bcff",.55,"#6c80c2","#3a3050",.8]],ul=Qw.map(n=>n.map(t=>typeof t=="string"?new zt(t):t)),tE=new zt("#8d99a6"),eE=new zt("#1c2330");function nE(n){let t=0;for(;t<ul.length-2&&ul[t+1][0]<=n;)t++;const e=ul[t],i=ul[t+1],s=Se((n-e[0])/(i[0]-e[0]||1),0,1),o=a=>typeof e[a]=="number"?ev(e[a],i[a],s):e[a].clone().lerp(i[a],s);return{top:o(1),horizon:o(2),seaLight:o(3),seaShade:o(4),sun:o(5),sunI:o(6),hemiSky:o(7),hemiGround:o(8),hemiI:o(9)}}const r0=["#9b5de5","#ff3b3b","#ff8c1a","#ffd60a","#2ec46b","#2f8dff","#5a4fff"],l0={rain:{c1:"#4a6fa5",c2:"#24395f",icon:"☔"},late:{c1:"#3a0ca3",c2:"#f72585",icon:"🌙"},morning:{c1:"#ffb703",c2:"#fb5607",icon:"🍳"},afternoon:{c1:"#06d6a0",c2:"#118ab2",icon:"🍰"},evening:{c1:"#ff5fa2",c2:"#5e60ce",icon:"🍻"}};function tg(n,t){const e=n/60;return t?"rain":e>=22||e<4?"late":e<11?"morning":e<17?"afternoon":"evening"}const yf=new Map;function iE(n,t,e){const i=[];for(const o of n){let a=0;for(let f=0;f<o.length;f++){const[u,h]=o[f],[d,g]=o[(f+1)%o.length];a+=u*g-d*h}const r=a>0?1:-1,l=o.length,c=o.map((f,u)=>{const h=o[(u+l-1)%l],d=o[(u+1)%l],g=[f[0]-h[0],f[1]-h[1]],v=[d[0]-f[0],d[1]-f[1]],m=Math.hypot(...g)||1,p=Math.hypot(...v)||1,_=[r*(g[1]/m+v[1]/p),-r*(g[0]/m+v[0]/p)],b=Math.hypot(..._)||1;return[_[0]/b,_[1]/b]});for(let f=0;f<l;f++){const u=(f+1)%l,h=(d,g)=>[o[d][0]+c[d][0]*g,0,o[d][1]+c[d][1]*g];i.push(...h(f,t),...h(u,t),...h(u,e),...h(f,t),...h(u,e),...h(f,e))}}const s=new fe;return s.setAttribute("position",new te(i,3)),s}function bf(n,t,e,i){const s=new Un({color:n,transparent:!0,opacity:t,depthWrite:!1,side:Bn,blending:qn}),o=new le(new fe,s);return o.renderOrder=3,o.visible=!1,o.userData.w=[e,i],o}function Mf(n,t,e){const i=`${t.id}:${n.userData.w.join(",")}`;yf.has(i)||yf.set(i,iE(t.parts,...n.userData.w)),n.geometry=yf.get(i),n.position.copy(t.group.position).setY(e)}async function sE(n,{mobile:t,onProgress:e}={}){var ya;const{scene:i,camera:s,controls:o,renderer:a}=n,r=Math.min(8,a.capabilities.getMaxAnisotropy()),l=YS(),c=JS(),f=QS(t?9:14);i.add(l.object,c.object,f.object);const u=[],h=new Map,d=Oe.length+2;for(let z=0;z<Oe.length;z++){const ot=Oe[z],pt=AS(ot,Vi[ot.id]||[],{mobile:t,aniso:r});i.add(pt.group),u.push(pt),h.set(ot.id,pt),e==null||e((z+1)/d,ot.name),await a0()}const g=LS({});i.add(g.group),h.set("event",g);const v=US(u,g);i.add(v.object),e==null||e((Oe.length+1)/d,"活動島"),await a0();const m=[...u,g],p=new Map;for(const z of m)for(const ot of z.shops)p.set(ot.shop.id,ot);const _=[],b=[],y=[],P=[],T=[],C=[];let A=null;const E=(z,ot,pt)=>{z.type==="halo"?(_.push({pos:ot,color:z.color,size:z.size}),b.push(z.shop||null)):z.type==="pool"?(y.push({pos:ot,color:z.color,r:z.r}),P.push(z.shop||null)):z.type==="steam"||z.type==="smoke"||z.type==="incense"?(T.push({pos:ot,kind:z.type==="steam"?z.big?"big":"steam":z.type}),C.push(z.shop||null)):z.type==="beacon101"&&(A={island:pt,pos:ot,top:z.top})};for(const z of m)for(const ot of z.marks)E(ot,ot.pos.clone().add(z.group.position),z);for(const z of v.marks)E(z,z.pos.clone(),null);let w=null;if(A){const z=new Un({color:"#2f8dff",transparent:!0,opacity:0,depthWrite:!1}),ot=new We;for(let pt=0;pt<8;pt++){const lt=new le(new Yi(.845,.845,.09,4,1,!0),z);lt.rotation.y=mi/4,lt.position.set(A.pos.x,1.45+pt*.97+.9,A.pos.z),ot.add(lt)}i.add(ot),_.push({pos:new D(A.pos.x,A.top+.2,A.pos.z),color:"#ffffff",size:3.2}),b.push(null),w={mat:z,halo:_.length-1,group:ot}}const U=Gm(_),X=FS(y),V=VS(T),H=XS(t?1400:3200);i.add(U.object,X.object,V.object,H.object);const q=Iw(u,{mobile:t,eventBuilt:g});i.add(q.object);const Y=new Map(m.map(z=>[z.id,z.group.position.clone().setY(.6)])),O=new Map([...p.values()].map(z=>[z.shop.id,new D(z.x,z.spec.H*.75,z.z+1.2).add(h.get(z.island).group.position)])),F=Ow(Y,O,{mobile:t});i.add(F.object);const ct=h.has(he.island)?Gw(h.get(he.island),{onPick:z=>ds("neon",z),reduced:matchMedia("(prefers-reduced-motion: reduce)").matches}):null,K=bf("#fff2b3",.75,.08,.5),j=bf("#ff7a59",.95,.1,.7);i.add(K,j);const kt=[0,1,2].map(()=>{const z=bf("#ffe066",1,0,1);return i.add(z),z});let Nt=0;function et(z,ot=5){kt.forEach((pt,lt)=>{const S=h.get(z[lt]);pt.visible=!!S,S&&Mf(pt,S,.05)}),Nt=ot}const st={island:new Map,shop:new Map};for(const z of m){const ot=z.id==="event"?Pl:z.data,pt=document.createElement("button");pt.className=`isl-label${z.id==="event"?" is-event":""}`,pt.dataset.id=z.id,pt.innerHTML=`<span class="tok c-${z.id==="event"?"ev":ot.city}"></span><span class="nm">${B(ot.name)}</span><span class="heat"><i></i></span>`,pt.addEventListener("click",S=>{S.stopPropagation(),Ne(z.id==="event"?"event":"island",z.id)});const lt=new ks(pt);lt.position.copy(z.anchor),z.group.add(lt),st.island.set(z.id,{obj:lt,el:pt})}for(const z of p.values()){const ot=document.createElement("button");ot.className=`shop-label${z.shop.real?"":" demo"}`,ot.dataset.id=z.shop.id,ot.innerHTML=`<span class="ic">${z.shop.icon||((ya=Kl[z.shop.cat])==null?void 0:ya.icon)||"🍴"}</span><span class="tx"><b>${B(z.shop.name)}${z.shop.real?"":'<i class="dm">示範</i>'}</b><em></em></span>`,ot.addEventListener("click",lt=>{lt.stopPropagation(),Ne("shop",z.shop.id)});const pt=new ks(ot);pt.position.copy(z.anchor),pt.visible=!1,h.get(z.island).group.add(pt),st.shop.set(z.shop.id,{obj:pt,el:ot})}const Et=document.createElement("div");Et.className="pin3d",Et.innerHTML="<span>📍</span>";const mt=new ks(Et);mt.visible=!1,i.add(mt);const It=240,$t=new Si(new ac(.12,8,6),new Un({color:"#ffd23f",fog:!1}),It);$t.frustumCulled=!1,$t.count=0;const Bt=new Qt;let oe=null,qt=[];function ae(z,ot){var I;if(!ot.lm)return null;const pt=(I=[...z.slots||new Map].find(([,N])=>N===ot.lm))==null?void 0:I[0];if(!pt)return null;const[lt,S]=Ze.slots[pt];return new D(lt,S<0?3.6:1.4,S)}function G(z,ot){var N,$;for(const R of qt)(N=R.parent)==null||N.remove(R);qt=[],($=$t.parent)==null||$.remove($t),oe=null;const pt=z&&h.get(z);if(!pt||!(ot!=null&&ot.length))return;oe=z;const lt=[];for(const R of ot){const Z=ae(pt,R.at);if(!Z)continue;R.state!=="secret"&&lt.push(Z);const ut=document.createElement("button");ut.className=`arc-pin ${R.state}`,ut.innerHTML=`<b>${B(R.label)}</b>`,ut.addEventListener("click",wt=>{wt.stopPropagation(),ds("arc-pin",R.key)});const bt=new ks(ut);bt.position.copy(Z),pt.group.add(bt),qt.push(bt)}let S=0;const I=new D;for(let R=0;R<lt.length-1&&S<It;R++){const Z=lt[R],ut=lt[R+1],bt=Math.hypot(ut.x-Z.x,ut.z-Z.z),wt=new D((Z.x+ut.x)/2,Math.max(Z.y,ut.y)+.8+bt*.16,(Z.z+ut.z)/2),Xt=Math.max(2,Math.round((bt+Math.abs(ut.y-Z.y))/.42));for(let Zt=1;Zt<Xt&&S<It;Zt++){const Ot=Zt/Xt;I.copy(Z).multiplyScalar((1-Ot)**2).addScaledVector(wt,2*Ot*(1-Ot)).addScaledVector(ut,Ot*Ot),$t.setMatrixAt(S++,Bt.makeTranslation(I.x,I.y,I.z))}}$t.count=S,S&&($t.instanceMatrix.needsUpdate=!0,pt.group.add($t))}const Q=new D,xt=new D(-.42,.8,.5).normalize(),nt=new D,_t=new D,Ut=new zt;let L=0,M=null,x=new Map;function k(){const z=ml(),ot=gi(),pt=z/60;L=nv(z);const lt=ft.rain?1:0;EM(L,lt),F.setNight(L);const S=nE(pt);if(lt){const R=tE.clone().lerp(eE,L);for(const Z of["top","horizon","seaLight","seaShade","hemiSky"])S[Z].lerp(R,Z==="seaShade"?.55:.68);S.sunI*=.35,S.hemiI*=.92}l.uniforms.uTop.value.copy(S.top),l.uniforms.uHorizon.value.copy(S.horizon),l.uniforms.uBottom.value.copy(S.horizon).lerp(S.seaShade,.5),c.uniforms.uLight.value.copy(S.seaLight),c.uniforms.uShade.value.copy(S.seaShade),Ut.copy(S.horizon).lerp(S.seaShade,.35),i.fog.color.copy(Ut),n.sun.color.copy(S.sun),n.sun.intensity=S.sunI,n.hemi.color.copy(S.hemiSky),n.hemi.groundColor.copy(S.hemiGround),n.hemi.intensity=S.hemiI,f.material.color.copy(S.seaLight),f.material.emissive.copy(S.seaLight),f.material.emissiveIntensity=.22*(1-L)+.06;const I=Se((pt-6)/12.5,0,1)*mi;Q.set(Math.cos(I)*.8,.18+Math.sin(I)*.85,.62).normalize(),nt.copy(Q).lerp(xt,L).normalize(),nt.dot(_t)<.99995&&(_t.copy(nt),n.setSun(nt)),c.setShadows(m.map(R=>R.group.position.clone().setY(-5)),nt),x=new Map;for(const R of p.values()){const Z=ti(R.shop,ot);x.set(R.shop.id,Z),R.shutter.target=Z.open?0:1,R.signMat.emissiveIntensity=Z.open?.3+1.15*L:.04,R.signMat.color.setScalar(Z.open?1:.55+.45*(1-L));const ut=st.shop.get(R.shop.id);ut.el.classList.toggle("closed",!Z.open);const bt=Z.closing?Z.label:"營業中";ut.el.querySelector("em").textContent=Z.open?R.shop.real?bt:`${Bu(Z.crowd)}・${bt}`:Z.label}const N=R=>{var Z;return R?(Z=x.get(R))==null?void 0:Z.open:!0};if(b.forEach((R,Z)=>U.set(Z,N(R)?1:0)),P.forEach((R,Z)=>X.set(Z,N(R)?1:0)),C.forEach((R,Z)=>V.setEmitter(Z,R?N(R)?1:0:1)),w){const R=r0[Yh()];w.mat.color.set(R),w.mat.opacity=L*.9,U.set(w.halo,1)}U.commit(),X.commit(),V.commit(),q.setTime(ot,ft.rain);for(const R of m){const Z=st.island.get(R.id),ut=q.activity(R.id);Z.el.querySelector(".heat i").style.width=`${Math.round(ut*100)}%`,Z.el.classList.toggle("busy",ut>.62)}const $=tg(z,ft.rain);if($!==M){M=$;const R=Pl.themes[$];g.screen.draw({...R,...l0[$]},l0[$].icon);const Z=st.island.get("event");Z.el.querySelector(".nm").textContent=R.name}tt()}let J=!0,at=null;function tt(){const z=gi();let ot,pt=!1;if(at&&(ft.view==="finder"||ft.view==="tonight")){F.set(at,{channel:null,route:!0});return}if(ft.view==="miles"&&ct){F.set([]);return}ft.view==="shop"&&ft.shopId?(ot=Al(z,{shopId:ft.shopId,mode:ft.flowMode,rain:ft.rain}),pt=!0):(ft.view==="island"||ft.view==="event")&&ft.islandId&&ft.islandId!=="event"?(ot=Al(z,{islandId:ft.islandId,mode:ft.flowMode,rain:ft.rain,limit:40}),pt=!0):ot=Al(z,{mode:ft.flowMode,rain:ft.rain,limit:t?34:48}),F.set(ot,{channel:ft.flowChannel,focused:pt,strong:ft.view==="flows"})}function Rt(z,ot,pt=1){const{W:lt,H:S}=n.size(),I=n.insets(),N=S+Math.abs(I.bottom-I.top),$=Math.tan(s.fov*mi/360),R=$*(S-I.bottom-I.top)/N,Z=$*(lt-I.left)/N;return Math.max(ot/R,z*pt/Z)}const St=()=>{const{W:z,H:ot}=n.size(),pt=ot>z*1.1,lt=U0,S=(lt.maxX-lt.minX)/2+6,I=(lt.maxZ-lt.minZ)/2+6,N=I>S,$=Se(Rt(S,I*(N?.95:.8),pt?.97:1),120,1400),R=(lt.minZ+lt.maxZ)/2+(N?-I*.08:4);return Pt({target:new D((lt.minX+lt.maxX)/2,0,R),dist:$,polar:pt?.62:N?.64:.72,azim:0})},gt=new Pn,Kt=new Go,rt=new D;function yt(z,ot){gt.copy(s),gt.position.setFromSpherical(Kt.set(z.dist,z.polar,z.azim)).add(z.target),gt.lookAt(z.target),gt.updateMatrixWorld();const{W:pt,H:lt}=n.size(),S={top:1/0,bot:-1/0,left:1/0,right:-1/0};for(const{p:I,hw:N}of ot){rt.copy(I).project(gt);const $=(rt.x+1)/2*pt,R=(1-rt.y)/2*lt;S.top=Math.min(S.top,R),S.bot=Math.max(S.bot,R),S.left=Math.min(S.left,$-N),S.right=Math.max(S.right,$+N)}return S}function Pt(z){const{W:ot,H:pt}=n.size(),lt=n.insets(),S=24,I=lt.top+S,N=pt-lt.bottom-S,$=lt.left+8,R=ot-8;if(N-I<80||R-$<120)return z;const Z=[...st.island.values()].map(bt=>({p:bt.obj.getWorldPosition(new D),hw:(bt.el.offsetWidth||70)/2})),ut=bt=>2*bt*Math.tan(s.fov*mi/360)/(pt+Math.abs(lt.bottom-lt.top));for(let bt=0;bt<8;bt++){let wt=yt(z,Z);if(wt.top>=I-2&&wt.bot<=N+2&&wt.left>=$-2&&wt.right<=R+2)break;const Xt=Math.max((wt.bot-wt.top)/(N-I),(wt.right-wt.left)/(R-$));Xt>1&&(z.dist=Math.min(z.dist*Xt*1.03,3600),wt=yt(z,Z)),z.target.x+=((wt.left+wt.right)/2-($+R)/2)*ut(z.dist),z.target.z+=((wt.top+wt.bot)/2-(I+N)/2)*ut(z.dist)/Math.cos(z.polar)}return z}const Ht=["overview","finder","flows","passport","guild","miles"];function Lt(z=!1){if(ft.view==="miles"&&ct){jt(z);return}Ht.includes(ft.view)&&(z?Tt(St()):n.flyTo(St(),.9))}function Gt(z,ot){const pt=h.get(z);if(!pt)return;const lt=pt.group.position,S=n.size().H>n.size().W,I=Se(S?Rt(7,6.5):Rt(10,9),28,80),N={target:new D(lt.x,.5,lt.z+.4),dist:I,polar:.92,azim:0};n.flyTo(N,1.5)}function jt(z){const ot=h.get(he.island).group.position,pt=n.size().H>n.size().W,lt={target:new D(ot.x,.5,ot.z+(pt?-4.4:-2)),dist:Se(pt?Rt(8.6,8.5):Rt(10,10),28,80),polar:.92,azim:0};z?Tt(lt):n.flyTo(lt,1.5)}function de(z){var I;const ot=h.get(he.island).group.position,pt=(I=h.get(z))==null?void 0:I.group.position;if(!pt)return;const lt=n.size().H>n.size().W,S=Se(Rt((Math.abs(ot.x-pt.x)/2+12)*(lt?1.3:1),Math.abs(ot.z-pt.z)/2+(lt?12:13)),34,900);n.flyTo({target:new D((ot.x+pt.x)/2,.5,(ot.z+pt.z)/2-4),dist:S,polar:.85,azim:0},1.5)}function W(z){const ot=p.get(z);if(!ot)return;const pt=h.get(ot.island).group.position,lt=n.size().H>n.size().W,S=ot.anchor.y,I=Se(9+S*1.6,12,20)*(lt?1.3:1);n.flyTo({target:new D(pt.x+ot.x,S*(lt?.85:.5),pt.z+ot.z+1),dist:I,polar:1,azim:ot.x*.035},1.4)}function Tt({target:z,dist:ot,polar:pt,azim:lt}){o.maxDistance=Math.max(230,ot*1.25),o.target.copy(z);const S=new Go(ot,pt,lt);s.position.setFromSpherical(S).add(z),s.lookAt(z),o.update()}function it(z){for(const[ot,pt]of st.shop)pt.obj.visible=!!z&&p.get(ot).island===z;for(const[ot,pt]of st.island)pt.el.classList.toggle("dim",!!z&&ot!==z)}function dt({view:z,id:ot}){var pt,lt,S;if(z!=="miles"&&(ct==null||ct.set(null)),z==="miles"&&ct){it(null);for(const I of st.island.values())I.obj.visible=!1;j.visible=!1,mt.visible=!1,jt(),Dt(),tt();return}for(const I of st.island.values())I.obj.visible=!0;if(z==="overview")it(null),j.visible=!1,mt.visible=!1,n.flyTo(St(),1.6);else if(z==="island"||z==="event")it(ot),At(ot),mt.visible=!1,Gt(ot);else if(z==="tonight")it(null),mt.visible=!1;else if(z==="arc"){const I=(pt=Ln[ot])==null?void 0:pt.island;it(I),At(I),mt.visible=!1,Gt(I)}else if(z==="finder"||z==="flows"||z==="passport"||z==="guild"||z==="miles"){it(null),j.visible=!1,mt.visible=!1;const I=St(),N=new Go().setFromVector3(s.position.clone().sub(o.target)),$=Math.abs(((N.theta-I.azim+mi)%(2*mi)+2*mi)%(2*mi)-mi);(N.radius<I.dist*.7||$>.4)&&n.flyTo(I,1.6)}else if(z==="shop"){const I=p.get(ot);if(!I){const N=(lt=we(ot))==null?void 0:lt.island;if(!h.has(N))return;it(N),At(N),mt.visible=!1;for(const[,$]of st.shop)$.el.classList.remove("sel");Gt(N),Dt(),tt();return}it(I.island),At(I.island),h.get(I.island).group.add(mt),mt.position.copy(I.anchor),mt.visible=!0;for(const[N,$]of st.shop)$.el.classList.toggle("sel",N===ot);Et.style.translate=((S=st.shop.get(ot))==null?void 0:S.el.style.translate)||"",W(ot)}Dt(),tt()}function Dt(){var lt,S,I,N;const z=!!at&&(ft.view==="finder"||ft.view==="tonight"),ot=new Map;z&&at.forEach(($,R)=>ot.set($.to,[...ot.get($.to)||[],$.rank??R+1]));const pt=z?(lt=at[0])==null?void 0:lt.from:null;for(const[$,R]of st.island){const Z=ot.get($);(S=R.el.querySelector(".rk"))==null||S.remove(),(I=R.el.querySelector(".me"))==null||I.remove(),Z&&R.el.insertAdjacentHTML("beforeend",`<span class="rk">${Z.join("・")}</span>`),z&&$===pt&&R.el.insertAdjacentHTML("beforeend",'<span class="me">你在這</span>'),R.el.classList.toggle("pick",!!Z),R.el.classList.toggle("top",!!Z&&Z[0]===(((N=at[0])==null?void 0:N.rank)??1)),R.el.classList.toggle("unpicked",z&&!Z&&$!==pt)}}function At(z){const ot=h.get(z);ot&&(Mf(j,ot,.04),j.visible=!0)}const Yt=new J2,Ae=new Mt,Qe=m.map(z=>z.pickables[z.pickables.length-1]);function pe(z,ot){var I;const pt=a.domElement.getBoundingClientRect();Ae.set((z-pt.left)/pt.width*2-1,-((ot-pt.top)/pt.height)*2+1),Yt.setFromCamera(Ae,s);const lt=ft.view==="shop"?(I=we(ft.shopId))==null?void 0:I.island:ft.islandId;if(lt&&h.get(lt)){const N=Yt.intersectObjects(h.get(lt).pickables.slice(0,-1),!1);if(N.length)return N[0].object.userData}const S=Yt.intersectObjects(Qe,!1);return S.length?S[0].object.userData:null}let Ce=null;function Nn(z){var lt,S,I,N,$;const ot=z?z.kind==="shop"?(lt=we(z.id))==null?void 0:lt.island:z.id:null;if(ot===(Ce==null?void 0:Ce.island)&&(z==null?void 0:z.id)===(Ce==null?void 0:Ce.id))return;if((Ce==null?void 0:Ce.kind)==="shop"&&((S=st.shop.get(Ce.id))==null||S.el.classList.remove("hover")),Ce&&((I=st.island.get(Ce.island))==null||I.el.classList.remove("hover")),Ce=z?{...z,island:ot}:null,a.domElement.style.cursor=z?"pointer":"",!z){K.visible=!1;return}(N=st.island.get(ot))==null||N.el.classList.add("hover"),z.kind==="shop"&&(($=st.shop.get(z.id))==null||$.el.classList.add("hover"));const pt=h.get(ot);Mf(K,pt,.03),K.visible=ot!==ft.islandId}const bs=a.domElement;let Ai=null,Tn=null;bs.addEventListener("pointerdown",z=>{Ai={x:z.clientX,y:z.clientY,t:performance.now()}}),bs.addEventListener("pointermove",z=>{z.pointerType==="mouse"&&(Tn={x:z.clientX,y:z.clientY})}),bs.addEventListener("pointerleave",()=>Nn(null)),bs.addEventListener("pointerup",z=>{if(!Ai)return;const ot=Math.hypot(z.clientX-Ai.x,z.clientY-Ai.y),pt=performance.now()-Ai.t<450;if(Ai=null,ot>7||!pt)return;const lt=pe(z.clientX,z.clientY);lt&&(lt.kind==="shop"?Ne("shop",lt.id):(lt.id!==ft.islandId||ft.view==="shop")&&Ne(lt.id==="event"?"event":"island",lt.id))});function xa(z,ot){if(_e.uTime.value=ot,Nt>0){Nt-=z;const S=.55+.45*Math.sin(ot*9);for(const I of kt)I.material.opacity=Nt>0?S*Math.min(1,Nt):0,Nt<=0&&(I.visible=!1)}Tn&&(Nn(pe(Tn.x,Tn.y)),Tn=null);for(const S of p.values()){const I=S.shutter;Math.abs(I.k-I.target)>.002&&(I.k+=(I.target-I.k)*Math.min(1,z*2.2),$m(I))}ct==null||ct.update(z),q.update(z,ot,L),v.update(ot),f.update(z),l.update(s),c.update(s),H.update(o.target);const pt=s.position.distanceTo(o.target);i.fog.near=70+pt*.85,i.fog.far=260+pt*1.25,_e.uFade.value.set(i.fog.near,i.fog.far);const lt=pt>=75;if(lt!==_a&&(_a=lt,document.body.classList.toggle("far",lt),!lt))for(const S of st.island.values())S.el.style.translate="",delete S.el.dataset.nudge;++oo%6===0&&(lt?Sr():wr())}let _a=null;function Sr(){const z=n.size().W,ot=[];for(const N of st.island.values()){const $=/translate\(([-\d.e]+)px, ?([-\d.e]+)px\)\s*$/.exec(N.el.style.transform),R=N.el.offsetWidth,Z=N.el.offsetHeight;if(!$||!R)continue;const ut=Number($[1]),bt=Number($[2]),wt=ut<0||ut>z?0:ut+R/2>z-4?z-4-(ut+R/2):ut-R/2<4?4-(ut-R/2):0;ot.push({el:N.el,l:ut-R/2+wt,r:ut+R/2+wt,t:bt-Z/2,b:bt+Z/2,dx:wt,dy:0})}ot.sort((N,$)=>$.t-N.t);const pt=n.insets().top+4,lt=[],S=N=>lt.find($=>N.l<$.r+2&&N.r>$.l-2&&N.t+N.dy<$.b+$.dy+2&&N.b+N.dy>$.t+$.dy-2),I=N=>{const $=N.r-N.l,R=N.b-N.t+2,Z=[];for(let ut=-3;ut<=3;ut++)for(const bt of[0,-.6,.6,-1.1,1.1,-1.6,1.6])Z.push([bt*$,ut*R]);Z.sort((ut,bt)=>Math.hypot(ut[0],ut[1])-Math.hypot(bt[0],bt[1]));for(const[ut,bt]of Z){const wt={l:N.l+ut,r:N.r+ut,t:N.t,b:N.b,dy:bt};if(wt.l>=4&&wt.r<=z-4&&wt.t+bt>=pt&&!S(wt))return[ut,bt]}return null};for(const N of ot){for(let R=0,Z;R<6&&(Z=S(N));R++)N.dy=Z.t+Z.dy-2-N.b;if(N.t+N.dy<pt&&N.dy<0){N.dy=0;const R=I(N);if(R)N.l+=R[0],N.r+=R[0],N.dx+=R[0],N.dy=R[1];else for(let Z=0,ut;Z<6&&(ut=S(N));Z++)N.dy=ut.b+ut.dy+2-N.t}lt.push(N);const $=`${Math.round(N.dx)} ${Math.round(N.dy)}`;$!==(N.el.dataset.nudge||"0 0")&&(N.el.dataset.nudge=$,N.el.style.translate=$==="0 0"?"":`${Math.round(N.dx)}px ${Math.round(N.dy)}px`)}}let oo=0;function wr(){const z=[];for(const lt of st.shop.values()){if(!lt.obj.visible)continue;const S=/translate\(([-\d.e]+)px, ?([-\d.e]+)px\)\s*$/.exec(lt.el.style.transform),I=lt.el.offsetWidth,N=lt.el.offsetHeight;if(!S||!I)continue;const $=Number(S[1]),R=Number(S[2]);z.push({el:lt.el,l:$-I/2,r:$+I/2,t:R-N/2,b:R+N/2,dy:0})}z.sort((lt,S)=>S.t-lt.t);const ot=n.size().W,pt=[];for(const lt of z){for(let N=0;N<6;N++){const $=pt.find(R=>lt.l<R.r+4&&lt.r>R.l-4&&lt.t+lt.dy<R.b+R.dy+3&&lt.b+lt.dy>R.t+R.dy-3);if(!$)break;lt.dy=$.t+$.dy-3-lt.b}pt.push(lt);const S=lt.r>ot-6?ot-6-lt.r:lt.l<6?6-lt.l:0,I=`${Math.round(S)} ${Math.round(lt.dy)}`;I!==(lt.el.dataset.off||"0 0")&&(lt.el.dataset.off=I,lt.el.style.translate=I==="0 0"?"":`${Math.round(S)}px ${Math.round(lt.dy)}px`,lt.el.classList.contains("sel")&&(Et.style.translate=lt.el.style.translate))}}function Ms(){const{H:z}=n.size();_e.uPointScale.value=z*a.getPixelRatio()/(2*Math.tan(s.fov*mi/360))}return window.addEventListener("resize",Ms),Ms(),os("time",k),os("nav",dt),os("flows",tt),k(),Tt(St()),e==null||e(1,"完成"),{islands:h,shops:p,update:xa,applyTime:k,refreshFlows:tt,flows:F,life:q,overviewView:St,refit:Lt,jump:Tt,setFlowsVisible(z){J=z,F.setVisible(z)},setCustomFlows(z){at=z,Dt(),tt()},neon:ct,focusPilot:jt,focusPair:de,fromPilot:z=>h.get(z).group.position.clone().sub(h.get(he.island).group.position).setY(.1),pulse:et,setArcRoute:G,get arcRouteIsland(){return oe},focusIsland(z){At(z),Gt(z)},markIsland(z){z?At(z):j.visible=!1},setTrail(z){const ot=z.map(pt=>{var lt;return O.get(pt)||Y.get((lt=we(pt))==null?void 0:lt.island)}).filter((pt,lt,S)=>pt&&pt!==S[lt-1]).map(pt=>pt.clone());F.setTrail(ot)},shopWorldPos(z){var ot;return((ot=O.get(z))==null?void 0:ot.clone())||null},get flowsOn(){return J},islandScreenPos(z){const ot=h.get(z);if(!ot)return null;const pt=ot.group.position.clone().setY(2).project(s),{W:lt,H:S}=n.size();return{x:(pt.x*.5+.5)*lt,y:(-pt.y*.5+.5)*S}},weekdayColor101:()=>r0[Yh()],WEEKDAYS:ja}}const Wl={here:{label:"就在這座島",hops:0},near:{label:"隔壁島也行",hops:1},any:{label:"都可以",hops:1/0}},hl={kind:"eat",cats:[],range:"any",from:De.region.hub,sureOpen:!1};function oE(n,t){return n===t?null:fr.find(e=>e.path.includes(n)&&e.path.includes(t))||null}const c0=["meal","noodle","hotpot","snack","fast"],f0=[{from:4,to:10.5,name:"早餐時段",good:["breakfast","snack","noodle","cafe"],meh:["fast","meal","drink"]},{from:10.5,to:14,name:"午餐時段",good:c0,meh:["breakfast","cafe"]},{from:14,to:17,name:"下午茶時段",good:["dessert","cafe","drink"],meh:["snack","noodle","fast"]},{from:17,to:21,name:"晚餐時段",good:c0,meh:["bar","cafe"]},{from:21,to:28,name:"宵夜時段",good:["snack","noodle","bar","hotpot","fast","meal"],meh:["dessert","drink","breakfast"]}];function eg(n,t){let e=t/60;e<4&&(e+=24);const i=f0.find(s=>e>=s.from&&e<s.to)||f0[4];return{name:i.name,s:i.good.includes(n)?1:i.meh.includes(n)?.45:.1}}const u0=n=>n>=18.5*60||n<5.5*60;function aE(n,t,e,i=Math.floor(t/Fe)){var f,u,h;const s=[],o={closed:0,unknown:0,cat:0,far:0},a=t%Fe,r=((f=gn[n.from])==null?void 0:f.name)||"",l=((u=Wl[n.range])==null?void 0:u.hops)??1/0;let c=0;for(const d of ji){if(Gl(d)!==n.kind)continue;c++;const g=_n(d);if(n.cats.length&&!n.cats.includes(g)){o.cat++;continue}const v=Jl(n.from,d.island);if(v>l){o.far++;continue}const m=ti(d,t),p=g==="outdoor"&&m.unknown,_=!m.open&&m.opensIn<=60;if(!m.open&&!_&&!m.unknown){o.closed++;continue}if(n.sureOpen&&!m.open&&!p){o.unknown++;continue}const b=[];let y=0;p?(y+=u0(a)?12:30,b.push(u0(a)?{ok:!1,text:"戶外，天黑了要留意照明"}:{ok:!0,text:"戶外，天還亮著"})):m.unknown?(y+=14,b.push({ok:null,text:"沒登記營業時間，出發前先確認"})):_?(y+=16,b.push({ok:null,text:`還沒開，再 ${m.opensIn} 分鐘開門`})):m.closing?(y+=10,b.push({ok:!1,text:`快打烊了（${m.label}）`})):(y+=40,b.push({ok:!0,text:m.label}));const P=oE(n.from,d.island);let T=Math.exp(-v/1.3);if(P&&(T=Math.max(T,.5+.08*(3-Math.min(3,v)))),y+=38*T,v===0?b.push({ok:!0,text:`就在${r}`}):P?b.push({ok:!0,text:`從${r}搭${P.name}直達`,color:P.color}):v===1?b.push({ok:!0,text:`在隔壁的${((h=gn[d.island])==null?void 0:h.name)||"島"}`}):b.push({ok:v>=3?!1:null,text:`離${r} ${v} 座島`}),n.kind==="eat"&&!n.cats.length){const A=eg(g,a);y+=15*A.s,A.s===1&&b.push({ok:!0,text:`${A.name}常見的${Zn[g]}`})}else y+=15;const C=Object.keys(d.links||{}).length>0;d.addr?y+=4:b.push({ok:null,text:"沒有登記地址，用地圖搜店名"}),C&&(y+=3,b.push({ok:!0,text:"有官網或社群可以先看"})),e&&(g==="outdoor"||g==="park")&&(y-=30,b.unshift({ok:!1,text:"下雨天，這裡是戶外"})),d.adult&&b.unshift({ok:null,text:"限 18 歲以上"}),s.push({shop:d,score:Se(Math.round(y),1,99),reasons:b,status:m,tie:Ei(`${i}|${d.id}`)})}return s.sort((d,g)=>g.score-d.score||d.tie-g.tie),{list:s,dropped:o,total:c}}function tr(n,{island:t=null,cats:e=null,n:i=3,rng:s=Math.random}={}){const o=ji.filter(f=>{if(Gl(f)!=="eat"||f.adult||t&&f.island!==t)return!1;const u=ti(f,n);return u.open&&!u.closing}),a=o.filter(f=>e?e.includes(_n(f)):eg(_n(f),n%Fe).s===1),r=a.length||e?a:o,l=[],c=[...r];for(;l.length<i&&c.length;)l.push(c.splice(Math.floor(s()*c.length),1)[0]);return l}function ng(n,t,e){return tr(n,{...e,rng:En(Ei(`${t}|${Math.floor(n/60)}`))})}function h0(n){const t=[];return n.cat&&t.push(`類別不符 ${n.cat} 家`),n.far&&t.push(`太遠 ${n.far} 家`),n.closed&&t.push(`現在沒開 ${n.closed} 家`),n.unknown&&t.push(`不確定有沒有開 ${n.unknown} 家`),t.join("、")}const xr=De.region.id===k0?"chiabao.passport.v1":`chiabao.passport.v1.${De.region.id}`,ig="chiabao.prefs.v1";function sg(n,t){try{const e=localStorage.getItem(n);return e?JSON.parse(e):t}catch{return t}}function _r(n,t){try{localStorage.setItem(n,JSON.stringify(t))}catch{}}let Te=sg(xr,null)||{checkins:[]};Array.isArray(Te.checkins)||(Te={checkins:[]});(!Te.arcs||typeof Te.arcs!="object")&&(Te.arcs={});let Cl=sg(ig,{});function er(){return Te}function rE(n){const t=we(n.shop);if(!t)return null;const e={shop:t.id,name:t.name,island:t.island,via:n.via,party:n.party||1,mow:n.mow,rain:!!n.rain,oracle:!!n.oracle,at:Date.now()};return Te.checkins.push(e),_r(xr,Te),ds("passport",e),e}function lE(){Te.checkins.pop(),_r(xr,Te),ds("passport",null)}function nr(){const n=new Map;for(const t of Te.checkins)n.set(t.island,(n.get(t.island)||0)+1);return n}function og(n){return Te.checkins.filter(t=>t.shop===n)}const dl=n=>(n??0)%Fe/60,cE=n=>Te.checkins.filter(t=>{var e;return((e=we(t.shop))==null?void 0:e.cat)===n}).length,fE=[{id:"first",icon:"🍚",name:"第一口",desc:"第一次打卡",need:1,count:()=>Te.checkins.length},{id:"night",icon:"🌙",name:"宵夜魂",desc:"晚上 10 點後打卡 3 次",need:3,count:()=>Te.checkins.filter(n=>dl(n.mow)>=22||dl(n.mow)<4).length},{id:"early",icon:"🌅",name:"早起的鳥",desc:"早上 9 點前打卡 2 次",need:2,count:()=>Te.checkins.filter(n=>dl(n.mow)>=4&&dl(n.mow)<9).length},{id:"rain",icon:"☔",name:"雨天不怕",desc:"下雨天打卡 2 次",need:2,count:()=>Te.checkins.filter(n=>n.rain).length},{id:"dice",icon:"🎲",name:"天選之人",desc:"去一家擲骰抽到的店",need:1,count:()=>Te.checkins.filter(n=>n.via==="dice").length},{id:"oracle",icon:"🙏",name:"神明指路",desc:"擲到聖筊後去吃",need:1,count:()=>Te.checkins.filter(n=>n.oracle).length},{id:"crew",icon:"🍻",name:"揪團王",desc:"4 人以上一起打卡 3 次",need:3,count:()=>Te.checkins.filter(n=>n.party>=4).length},{id:"snack",icon:"🥟",name:"小吃控",desc:"吃 3 家小吃",need:3,count:()=>cE("snack")},{id:"tour5",icon:"🗺️",name:"跳島新手",desc:"集滿 5 座島章",need:5,count:()=>nr().size},{id:"tour19",icon:"👑",name:`${De.region.area}走透透`,desc:`集滿 ${Oe.length} 座島章`,need:Oe.length,count:()=>nr().size}];function Ru(){return fE.map(n=>{const t=Math.min(n.need,n.count());return{...n,n:t,got:t>=n.need}})}function Js(n){const t=Te.arcs[n.id]||{},e=n.eps.map((s,o)=>{var a;return((a=t.eps)==null?void 0:a[o])||null}),i=e.filter(Boolean).length;return{eps:e,n:i,total:n.eps.length,secret:t.secret||null,done:t.done||null,next:e.findIndex(s=>!s)}}function uE(n,t){const e=Te.arcs[n.id]||{eps:{}};e.eps=e.eps||{},t==="secret"?e.secret=e.secret||Date.now():e.eps[t]=e.eps[t]||Date.now();const i=!e.done&&n.eps.every((s,o)=>e.eps[o]);return i&&(e.done=Date.now()),Te.arcs[n.id]=e,_r(xr,Te),ds("passport",null),{arcDone:i}}function hE(n){delete Te.arcs[n.id],_r(xr,Te),ds("passport",null)}function Xl(n,t){return Cl[n]??t}function jl(n,t){Cl={...Cl,[n]:t},_r(ig,Cl)}const ge=(n,t=document)=>t.querySelector(n),Sf=(n,t=document)=>[...t.querySelectorAll(n)];function ka(n){const t=document.createElement("template");return t.innerHTML=n.trim(),t.content.firstElementChild}function re(n){var t;return n==="event"?Pl.name:((t=gn[n])==null?void 0:t.name)||n}function ms(n){const t=Math.floor((n%(7*Fe)+7*Fe)%(7*Fe)/Fe);return`${ja[t]} ${hi(n)}`}const d0=[{from:4,to:10.5,name:"早餐時間",icon:"🥪"},{from:10.5,to:14,name:"午餐時間",icon:"🍱"},{from:14,to:17,name:"下午茶時間",icon:"🍧"},{from:17,to:21,name:"晚餐時間",icon:"🍲"},{from:21,to:28,name:"宵夜時間",icon:"🌙"}];function ag(n){let t=n/60;return t<4&&(t+=24),d0.find(e=>t>=e.from&&t<e.to)||d0[4]}function dE(n){var t;return((t=Kl[n])==null?void 0:t.icon)||"🍴"}function di(n){return n.icon||dE(n.cat)}function Pu(n){var t;return((t=Kl[n])==null?void 0:t.label)||""}function ea(n){var t;return((t=Vs[n])==null?void 0:t.label)||n}function gs(n){var t;return((t=Vs[n])==null?void 0:t.color)||"#ccc"}function mc(n){if(!n)return"價位請洽店家";const[t,e]=n;return t===e?`$${t}`:`$${t}–${e}`}function gc(n){return[re(n.island),n.sub,n.place?n.addr:mc(n.price)].filter(Boolean).join(" · ")}function na(n){return`${Math.round(n*100)}%`}function Xn(n){return n>=1e4?`${(n/1e4).toFixed(1)} 萬`:n.toLocaleString("zh-TW")}function rg(n){const t=n<=0?0:n<.3?1:n<.55?2:n<.8?3:4;return`<span class="dots d${t}" aria-label="人潮 ${t}/4">${"<i></i>".repeat(4)}</span>`}function lg(n){return n.open?n.closing?`<span class="pill warn">${B(n.label)}</span>`:'<span class="pill on">營業中</span>':`<span class="pill off">${B(n.label)}</span>`}function pE(n){return n<.3?"#8fd6c4":n<.55?"#ffd25e":n<.8?"#ff9a4d":"#ff5a4a"}function mE(n,t,e){let i="";for(let a=0;a<24;a++){const r=(6+a)%24,l=6+a>=24?(t+1)%7:t,c=D0(n,l)[r],f=a*10+1;if(c<=0)i+=`<rect x="${f}" y="57" width="8" height="3" rx="1.5" class="b-off"/>`;else{const u=Math.max(4,c*50);i+=`<rect x="${f}" y="${(60-u).toFixed(1)}" width="8" height="${u.toFixed(1)}" rx="2.5" fill="${pE(c)}"/>`}}const s=(e/1440*240).toFixed(1);let o="";for(const a of[0,3,6,9,12,15,18,21])o+=`<text x="${a*10+5}" y="74">${(6+a)%24}</text>`;return`<svg class="busy" viewBox="0 0 240 78" role="img" aria-label="24 小時人潮">
    ${i}
    <line x1="${s}" x2="${s}" y1="6" y2="62" class="b-now"/>
    <circle cx="${s}" cy="5" r="3.2" class="b-dot"/>
    ${o}
  </svg>`}function Ph(n,{legend:t=!0,active:e=null}={}){const i=n.filter(o=>o.p>.004).map(o=>`<i style="width:${(o.p*100).toFixed(2)}%;background:${gs(o.ch)}" title="${B(ea(o.ch))} ${na(o.p)}"></i>`).join("");if(!t)return`<div class="stack">${i}</div>`;const s=n.filter(o=>o.p>.004).map(o=>`<button class="leg${e===o.ch?" on":""}" data-ch="${o.ch}"><b style="background:${gs(o.ch)}"></b>${B(ea(o.ch))}<em>${na(o.p)}</em></button>`).join("");return`<div class="stack">${i}</div><div class="legend">${s}</div>`}function Lu(n,{max:t=null}={}){const e=t??Math.max(...n.map(i=>i.p),1e-4);return`<div class="rows">${n.map(i=>`<div class="row${i.go?" link":""}"${i.go?` data-go="${i.go}"`:""}>
        <span class="rl">${i.label}</span>
        <span class="rb"><i style="width:${Math.max(3,i.p/e*100).toFixed(1)}%;${i.color?`background:${i.color}`:""}"></i></span>
        <span class="rv">${i.value??na(i.p)}</span>
      </div>`).join("")}</div>`}const Lh=20,Du=n=>gr[n]||"📍",Dh=(n,t)=>`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${n.name} ${n.addr||t.name}`)}`,wf={};function Ih(n){return wf[n]??(wf[n]={kind:"all",cat:"",q:"",open:!1,shown:Lh})}function Rs(n,t){const e=Ih(n);Object.assign(e,t),"shown"in t||(e.shown=Lh),"kind"in t&&(e.cat="")}const cg=n=>vr[n]||[];function fg(n,t){return n.week?Eh(n.week,t)?"open":"closed":n.cat==="outdoor"?null:"unknown"}function gE(n,t,e){const i=fg(n,e),s=i==="open"?'<span class="pill on">營業中</span>':i==="closed"?'<span class="pill off">休息中</span>':"",o=n.week?Th(n.week):n.cat==="outdoor"?"":"營業時間請洽店家",a=Dh(n,t);return`<li class="pl">
    <span class="pl-ic">${Du(n.cat)}</span>
    <div class="pl-b">
      <p class="pl-t"><button class="pl-name" data-go="shop:${n.id}">${B(n.name)}</button><small>${B(Zn[n.cat]||"")}</small>${n.partner?'<i class="tag partner">合作店家</i>':""}${s}</p>
      ${n.addr?`<p class="pl-a">${B(n.addr)}</p>`:""}
      ${o?`<p class="pl-h">${B(o)}</p>`:""}
      <p class="pl-l"><a data-go="shop:${n.id}">看這家・打卡 →</a><a href="${B(a)}" target="_blank" rel="noopener">地圖 ↗</a>${n.links.web?`<a href="${B(n.links.web)}" target="_blank" rel="noopener">官網 ↗</a>`:""}</p>
    </div>
  </li>`}function ug(n,t){const e=gn[n],i=Ih(n),s=i.q.trim().toLowerCase(),o={open:0,unknown:1,null:1,closed:2},a=cg(n).filter(l=>(i.kind==="all"||l.kind===i.kind)&&(!i.cat||l.cat===i.cat)).filter(l=>!s||l.name.toLowerCase().includes(s)||l.addr.includes(s)||(Zn[l.cat]||"").includes(s)).map(l=>({p:l,st:fg(l,t.mow)})).filter(({st:l})=>!i.open||l==="open").sort((l,c)=>o[l.st]-o[c.st]);if(!a.length)return`<p class="pl-empty">${i.open?"這個時間沒有符合的店開著，拉時間軸換個時段看看。":"找不到符合的店，換個關鍵字試試。"}</p>`;const r=a.length-i.shown;return`<p class="pl-count">${a.length} 家${i.open?"現在有開":""}</p>
    <ul class="pl-list">${a.slice(0,i.shown).map(({p:l})=>gE(l,e,t.mow)).join("")}</ul>
    ${r>0?`<button class="btn pl-more" data-act="pl-more">再看 ${Math.min(r,Lh)} 家（還有 ${r} 家）</button>`:""}`}function vE(n,t){const e=cg(n);if(!e.length)return"";const i=Ih(n),s=l=>e.filter(c=>c.kind===l).length,o=(l,c)=>`<button class="chip${i.kind===l?" on":""}" data-act="pl-kind:${l}">${c}</button>`,a={};for(const l of e)(i.kind==="all"||l.kind===i.kind)&&(a[l.cat]=(a[l.cat]||0)+1);const r=Object.entries(a).sort((l,c)=>c[1]-l[1]).map(([l,c])=>`<button class="chip${i.cat===l?" on":""}" data-act="pl-cat:${l}">${gr[l]||""} ${B(Zn[l])} ${c}</button>`).join("");return`<section class="places">
    <h3>📍 島上的 ${e.length} 家 <small>真實的店和好玩的地方</small></h3>
    <div class="chips pick pl-tabs">${o("all",`全部 ${e.length}`)}${o("eat",`🍜 吃 ${s("eat")}`)}${o("play",`🎳 玩 ${s("play")}`)}</div>
    <div class="chips pick pl-cats">${r}</div>
    <div class="pl-tools">
      <input class="pl-q" type="search" placeholder="搜尋店名、地址或類別" value="${B(i.q)}" data-pl-q aria-label="搜尋島上的店">
      <button class="chip${i.open?" on":""}" data-act="pl-open">只看現在有開</button>
    </div>
    <div class="pl-body">${ug(n,t)}</div>
    <p class="note">這一區的店和地點來自 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap 貢獻者</a>（ODbL 授權，${B($u)} 抓取），依離捷運站或老街的距離分島。標「合作店家」的不是來自 OpenStreetMap，資料取自店家公開資訊。地址、營業時間有寫才顯示，請以店家公告為準。</p>
  </section>`}const Iu=Array.from({length:6},(n,t)=>[8.6*Math.sin(t*Math.PI/3),8.6*Math.cos(t*Math.PI/3)]),xE=n=>{var t;return n==="event"?[Iu]:((t=Xa[n])==null?void 0:t.parts)||[Iu]},zi=n=>Math.round(n*10)/10,Uu=(n,t=0,e=0)=>n.map(i=>`M${i.map(([s,o])=>`${zi(s+t)} ${zi(o+e)}`).join("L")}Z`).join("");function hg(n,t="isl-sil"){const e=xE(n);let i=1/0,s=-1/0,o=1/0,a=-1/0;for(const f of e)for(const[u,h]of f)i=Math.min(i,u),s=Math.max(s,u),o=Math.min(o,h),a=Math.max(a,h);const r=Math.max(s-i,a-o)*.06,l=[i-r,o-r,s-i+r*2,a-o+r*2].map(zi).join(" "),c=Math.max(s-i,a-o)*.045;return`<svg class="${t}" viewBox="${l}" aria-hidden="true"><path d="${Uu(e)}"/><circle cx="0" cy="0" r="${zi(c)}"/></svg>`}function _E(n){const t=U0,e=6,i=[t.minX-e,t.minZ-e,t.maxX-t.minX+e*2,t.maxZ-t.minZ+e*2].map(zi).join(" "),s=Oe.map(l=>{const c=Xa[l.id];if(!c)return"";const f=n.get(l.id)||0;return`<g class="sm-isl${f?" got":""}" data-go="island:${l.id}" role="button" tabindex="0" aria-label="${B(l.name)}${f?"（已集章）":""}">
      <title>${B(l.name)}</title><path d="${Uu(c.parts,c.x,c.z)}"/>
      ${f?`<text class="sm-mark" x="${zi(c.mx)}" y="${zi(c.mz-7)}">已呷${f>1?`×${f}`:""}</text>`:""}
      <text x="${zi(c.mx)}" y="${zi(c.mz+4)}">${B(l.name)}</text>
    </g>`}).join(""),[o,a]=iv,r=`<g class="sm-isl event" data-go="event:event" role="button" tabindex="0" aria-label="活動島"><title>活動島</title><path d="${Uu([Iu],o,a)}"/></g>`;return`<svg class="stamp-svg" viewBox="${i}">${s}${r}</svg>`}const vc={snack:"#ffe1c7",noodle:"#ffe9b0",rice:"#ffe0d2",stirfry:"#ffd3cf",hotpot:"#ffd0d8",breakfast:"#fff1b8",cafe:"#ead7c7",dessert:"#d9f1ff",drink:"#e7dcff",bar:"#d9def7",play:"#d3f5e4",meal:"#ffe0d2",fast:"#ffe9b0",movie:"#d9def7",ktv:"#ffd0d8",games:"#d3f5e4",sport:"#d3f5e4",museum:"#ead7c7",stage:"#e7dcff",park:"#fff1b8",bath:"#d9f1ff",outdoor:"#d5efc9",gift:"#ffe3ec",class:"#e7dcff",relax:"#d9f1ff",stay:"#d5efc9"};let pl=null;function dg(){if(pl)return pl;const n={};for(const e of to)for(const{ch:i,p:s}of ga(e))n[i]=(n[i]||0)+s*e.visits;const t=Object.values(n).reduce((e,i)=>e+i,0);return pl=Object.entries(n).map(([e,i])=>({ch:e,p:i/t})).sort((e,i)=>i.p-e.p),pl}function yE(n){return n<.25?"安靜":n<.45?"有人氣":n<.65?"熱鬧":n<.82?"很熱鬧":"擠爆"}function ia(n,t,{reason:e="",score:i=null,compact:s=!1,tags:o=!0}={}){const a=ti(n,t),r=og(n.id).length;return`<button class="scard${a.open?"":" closed"}${s?" compact":""}" data-go="shop:${n.id}">
    <span class="sic" style="background:${vc[n.cat]||"#eee"}">${di(n)}</span>
    <span class="sbody">
      <span class="sname"><b class="snm">${B(n.name)}</b>${o?Uh(n):""}${r?'<i class="stamp-mini" title="你來過">✓</i>':""}</span>
      <span class="smeta">${B(gc(n))}</span>
      ${e?`<span class="sreason">${e}</span>`:""}
    </span>
    <span class="sside">
      ${i!=null?`<span class="score"><b>${i}</b><small>契合</small></span>`:""}
      ${lg(a)}
      ${a.open&&!n.real?`<span class="crowd">${rg(a.crowd)}<em>${Bu(a.crowd)}</em></span>`:""}
    </span>
  </button>`}function Uh(n){return`${n.partner?'<i class="tag partner" title="實際存在的店，跟呷飽島團隊合作過；推薦排名不加分">合作店家</i>':n.real?'<i class="tag real" title="實際存在的店，資料以店家公告為準">真實店家</i>':'<i class="tag demo" title="虛構的示範店，現實中找不到">示範</i>'}${n.adult?'<i class="tag adult" title="限 18 歲以上">18+</i>':""}`}function pg(n){const t=Js(n),e=t.done?"已完成・再看一次":t.n?`進度 ${t.n}/${t.total}・繼續走`:B(n.hook);return`<button class="arc-banner${t.done?" done":""}" data-go="arc:${n.id}">
    <span class="ab-ic">${n.host.icon}</span>
    <span class="ab-b"><small>📖 ${jo.name}・第 ${n.no} 篇・${B(re(n.island))}篇</small><b>${B(n.title)}</b><em>${e}</em></span>
    <span class="ab-go">→</span>
  </button>`}function bE(){const n=$o.filter(i=>!Js(i).done),t=n.find(i=>i.island===De.region.hub)||n[0],e=n.find(i=>Js(i).n>0)||t||$o[$o.length-1];return e?pg(e):""}function kh(n){const{mow:t,minutes:e,rain:i}=n,s=ag(e),o=dw(t,3),a=ng(t,"overview",{n:5}),r=ji.map(c=>ti(c,t)).filter(c=>!c.unknown),l=r.filter(c=>c.open).length;return`
  <section class="hero">
    <p class="kicker">${s.icon} ${ms(t)} · ${s.name}${i?" · 下雨中 ☔":""}</p>
    <h2>現在${B(De.region.area)}有 <b>${Xn(l)}</b> 家真實店家開著，<br/>你想去哪座島呷飽？</h2>
    <p class="lead">${Oe.length} 座島＝${B(De.region.area)} ${Oe.length} 個生活圈，島的形狀照真實的區里畫。島上收錄 ${Xn(ji.length)} 個真實店家和好玩的地方，其中 ${Xn(r.length)} 個查得到營業時間。</p>
    ${l<r.length*.12?`<p class="quiet">🌙 這個時間只剩 ${l} 家還亮著燈。<button class="link-btn" data-act="dinner">看晚餐時段最熱鬧的樣子 →</button></p>`:""}
    <div class="cta-row">
      <button class="btn primary big" data-act="finder">🎯 幫我挑一家</button>
      <button class="btn big" data-act="dice">🎲 擲骰</button>
      <button class="btn big" data-act="poe">🙏 擲筊</button>
    </div>
  </section>
  <button class="arc-banner night" data-act="tonight">
    <span class="ab-ic">🌃</span>
    <span class="ab-b"><small>呷飽，然後呢？</small><b>今晚攻略：一晚走三家</b><em>幾個人、幾點出發，幫你排好吃飯、喝一杯、玩</em></span>
    <span class="ab-go">→</span>
  </button>
  ${bE()}
  <section>
    <h3>🏮 現在有開的真實店家 <small>每小時換一批</small></h3>
    <div class="cards">${a.length?a.map(c=>ia(c,t)).join(""):'<p class="empty">這個時間沒有查得到營業時間又開著的店，拉一下時間軸看看白天？</p>'}</div>
  </section>
  <section>
    <h3>🔥 此刻最熱 <span class="demo">示範</span> <small>用示範店的模擬人潮排的</small></h3>
    <div class="cards">${o.length?o.map(({shop:c})=>ia(c,t)).join(""):'<p class="empty">這個時間大家都睡了，拉一下時間軸看看白天？</p>'}</div>
  </section>
  <section>
    <h3>🧭 大家怎麼找到店 <span class="demo">示範</span> <small>點顏色，地圖上只看那一種</small></h3>
    ${Ph(dg(),{active:n.flowChannel})}
    <button class="link-btn" data-act="flows">看完整足跡與熱門路線 →</button>
  </section>
  <section>
    <h3>📣 島民動態 <span class="demo">示範</span></h3>
    <ul class="feed" id="feed"></ul>
  </section>
  <button class="link-btn guild-link" data-act="guild">🏮 你是娛樂場域的老闆？看看客人會怎麼走到你家 →</button>
  ${yr()}`}function yr(){return`<p class="note">標「真實店家」的是實際存在的店，資料以店家公告為準；「島上的 100 家」是 OpenStreetMap 上的真實店家；標「合作店家」的是跟我們團隊合作過的店，推薦排名用同一套規則、不加分；標「示範」的店家、人潮、留言與數字是虛構的，地標是公開地點。正式版的「大家的足跡」會來自真實打卡。島的形狀資料來源：${av}。</p>`}const ME={ig:"Instagram",fb:"Facebook",threads:"Threads",web:"官網"};function SE(n,t){var o,a;const e=B(Dh(n,gn[n.island])),i=n.osm?`<a href="https://www.openstreetmap.org/${{n:"node",w:"way",r:"relation"}[n.osm[0]]}/${n.osm.slice(1)}" target="_blank" rel="noopener">© OpenStreetMap 貢獻者 ↗</a>（${B(n.source.checked)} 抓取）`:`${B(((o=n.source)==null?void 0:o.note)||"店家公開資訊")}（${B(((a=n.source)==null?void 0:a.checked)||"")} 查核）`,s=Object.entries(n.links||{}).map(([r,l])=>`<a class="chip link" href="${B(l)}" target="_blank" rel="noopener">${B(ME[r]||r)} ↗</a>`);return`<section>
    <h3>📍 店家資訊</h3>
    <div class="rows plain">
      <div class="row"><span class="rl">營業時間</span><span class="rv">${B(t)}</span></div>
      ${n.price?`<div class="row"><span class="rl">價位</span><span class="rv">${B(mc(n.price))}</span></div>`:""}
      <div class="row"><span class="rl">地址</span><span class="rv sel">${B(n.addr||"沒有登記地址")} <a href="${e}" target="_blank" rel="noopener">地圖 ↗</a></span></div>
      ${n.phone?`<div class="row"><span class="rl">電話</span><span class="rv sel">${B(n.phone)}</span></div>`:""}
    </div>
    ${s.length?`<div class="chips">${s.join("")}</div>`:""}
    <p class="hint">資料來源：${i}。營業時間可能會變，出發前請以店家公告為準。</p>
  </section>`}function p0(n){const t=pr[n.shop];if(!t)return"";const e=n.party>1?`${n.party} 個人`:"一個人";return`<li class="fi">
    <span class="fav" style="background:${gs(n.via)}">${B(n.who.slice(-2,-1)||n.who[0])}</span>
    <span class="ft"><b>${B(n.who)}</b>${e}從<b>${B(re(n.from))}</b>去
      <a data-go="shop:${t.id}">${B(t.name)}</a>
      <span class="via" style="--c:${gs(n.via)}">${B(ea(n.via))}</span>
      <em>「${B(n.line)}」</em></span>
  </li>`}function wE(n,t){var u,h;const e=gn[n];if(!e)return kh(t);const{mow:i}=t,s=Vi[n]||[],o=Xm(n,i,t.rain),a=cw(n),r=ov(n),l=e.landmarks.map(d=>Ns[d]&&z0(e,d,Ns[d].name)).filter(Boolean),c=uw(n).slice(0,6),f=er().checkins.filter(d=>d.island===n).length;return`
  <header class="ihead">
    <span class="tokbig">${hg(n)}</span>
    <span class="ih">
      <h2>${B(e.name)}${f?' <span class="stamp-chip">已集章</span>':""}</h2>
      <p>${B(((u=ls[e.city])==null?void 0:u.label)||De.region.area)} · ${B(e.tagline)}</p>
    </span>
  </header>
  <p class="vibe">${B(e.vibe)}</p>
  <div class="facts">
    <div class="fact"><span>現在</span><b>${yE(o)}</b><span class="heatbar"><i style="width:${Math.round(o*100)}%"></i></span></div>
    <div class="fact"><span>${De.region.rail}</span>${a.length?a.map(d=>`<em class="mrt" style="--c:${d.color}">${B(d.name)}</em>`).join(""):"<b>騎車、公車比較快</b>"}</div>
  </div>
  <p class="tip"><b>在地人才知道</b>${B(e.localTip)}</p>
  ${Kh[n]?pg(Kh[n]):Df.includes(n)?`<p class="arc-soon">📖 ${jo.name}：${B(e.name)}篇連載準備中</p>`:""}
  <section>
    <h3>🏪 街上的店 <small>點店名，鏡頭飛過去</small></h3>
    <div class="cards">${s.map(d=>ia(d,i)).join("")}</div>
  </section>
  ${(h=Au[n])!=null&&h.length?`<section>
    <h3>🤝 合作店家 <small>真實店家，另外列出，不影響推薦排名</small></h3>
    <div class="cards">${Au[n].map(d=>ia(d,i,{tags:!1})).join("")}</div>
  </section>`:""}
  ${vE(n,t)}
  <section>
    <h3>🏝 客人從哪些島來 <span class="demo">示範</span> <small>${De.region.rail}直達的島來得多</small></h3>
    ${Lu(c.map(d=>({label:B(re(d.island))+(d.island===n?"<small>（在地）</small>":""),p:d.p,go:d.island===n?null:`island:${d.island}`})))}
  </section>
  <section>
    <h3>📱 怎麼找到這座島的店 <span class="demo">示範</span></h3>
    ${Ph(hw(n),{active:t.flowChannel})}
  </section>
  ${l.length?`<section><h3>🏛 島上地標</h3><div class="chips">${l.map(d=>`<span class="chip">${B(d)}</span>`).join("")}</div></section>`:""}
  <section>
    <h3>↔ 隔壁島</h3>
    <div class="chips">${r.map(d=>`<button class="chip link" data-go="island:${d.id}">${B(d.name)}</button>`).join("")}${n===L0.id?'<button class="chip link event" data-go="event:event">🌈 彩虹橋到活動島</button>':""}</div>
  </section>
  ${yr()}`}const EE={rain:["hotpot","noodle","cafe","meal"],late:null,morning:["breakfast","cafe","snack","noodle"],afternoon:["dessert","cafe","drink"],evening:["hotpot","meal","noodle","snack"]};function TE(n){const{mow:t,minutes:e,rain:i}=n,s=tg(e,i),o=Pl.themes[s],a=ng(t,`event-${s}`,{n:6,cats:EE[s]}),r=[["早餐島","04:00–11:00"],["午後島","11:00–17:00"],["下班島","17:00–22:00"],["宵夜島","22:00–04:00"],["雨天島","只要下雨"]];return`
  <header class="ihead event">
    <span class="tokbig">${hg("event")}</span>
    <span class="ih"><h2>活動島・${B(o.name)}</h2><p>${B(o.tagline)}</p></span>
  </header>
  <p class="vibe">${B(o.desc)}</p>
  <p class="tip"><b>怎麼玩</b>活動島會跟著時間換主題，擲骰擲到 7 就會來這裡。摩天輪、餐車、舞台都在，下面是現在有開、又合這個時段的真實店家。</p>
  <section>
    <h3>✨ ${B(o.name)}推薦 <small>現在有開的真實店家，每小時換一批</small></h3>
    <div class="cards">${a.length?a.map(l=>ia(l,t)).join(""):'<p class="empty">這個時段沒有符合主題又開著的店，換個時間看看。</p>'}</div>
  </section>
  <section>
    <h3>🗓 一天的主題</h3>
    <div class="rows plain">${r.map(([l,c])=>`<div class="row"><span class="rl">${l===o.name?`<b>${l}</b> ← 現在`:l}</span><span class="rv">${c}</span></div>`).join("")}</div>
  </section>
  ${yr()}`}function AE(n,t){var b,y,P,T,C;const e=we(n);if(!e)return kh(t);const i=e.real&&!e.visits,{mow:s,baseDay:o,slider:a}=t,r=ti(e,s),l=Math.floor(s/Fe)%7,c=i?null:N0(e,l),f=i?[]:ga(e),u=i?[]:hc(e).slice(0,5),h=e.place?Jw(e):[],d=Object.keys(Lf).reduce((A,E)=>{var w;return A+(((w=e.fits)==null?void 0:w[E])||0)},0)||1,g=Object.entries(Lf).map(([A,E])=>{var w,U;return{k:A,label:E,p:(((w=e.fits)==null?void 0:w[A])||0)/d,votes:((U=e.fits)==null?void 0:U[A])||0}}).sort((A,E)=>E.p-A.p),v=Object.entries(sv).filter(([A])=>{var E;return(E=e.flags)==null?void 0:E[A]}),m=og(e.id).length,p=e.place?e.week?Th(e.week):"沒有登記，出發前先確認":e.hours?e.hours.map(([A,E])=>`${A}–${E}`).join("、"):"營業時間請洽店家",_=e.hours?(b=e.off)!=null&&b.length?`・${e.off.map(A=>ja[A]).join("、")}公休`:"・全年無休":"";return`
  <header class="shead">
    <span class="sic big" style="background:${vc[e.cat]||"#eee"}">${di(e)}</span>
    <span class="ih">
      <h2>${B(e.name)}${Uh(e)}</h2>
      <p><button class="inline-link" data-go="island:${e.island}">${B(re(e.island))}</button> · ${[e.place?"":Pu(e.cat),e.sub,e.real&&!e.price?"":mc(e.price)].filter(Boolean).map(B).join(" · ")}</p>
    </span>
  </header>
  ${e.real?"":`<div class="demo-note">
    <p><b>這是虛構的示範店</b>，用來展示打卡、人潮、揪團怎麼玩。店名、菜單、價格和留言都是編的，現實中找不到。</p>
    <button class="btn" data-act="to-places:${e.island}">看${B(re(e.island))}真的店 →</button>
  </div>`}
  <div class="status-row">
    ${lg(r)}
    ${r.open&&!e.real?`<span class="crowd big">${rg(r.crowd)}<em>現在${Bu(r.crowd)}</em></span>`:""}
    ${Zh[e.queue]?`<span class="pill ghost">${B(Zh[e.queue])}</span>`:""}
    ${(y=e.flags)!=null&&y.reserve&&e.real?'<span class="pill ghost">要先預約</span>':""}
  </div>
  <div class="cta-row">
    <button class="btn primary" data-act="checkin">📍 ${m?`再打卡・已 ${m} 次`:"我在這，打卡"}</button>
    <button class="btn" data-act="poe-shop">🙏 問神明</button>
    <button class="btn" data-act="crew">🍻 揪團</button>
    <button class="btn icon" data-act="share" title="分享卡">🔗</button>
  </div>
  ${e.real?SE(e,p+_):`<section>
    <h3>⏰ ${ja[l]}的人潮 <small>${p}${_}</small></h3>
    ${mE(e,o,a)}
    <p class="hint">${c?`想避開人潮：<b>${hi(c.hour*60)}</b> 前後人最少。`:"這天沒有營業。"}${e.queue==="long"?"尖峰時段通常要排隊。":""}</p>
  </section>`}
  ${e.signature?`<section>
    <h3>⭐ 招牌</h3>
    <div class="signature"><span>${B(e.signature.name)}</span><b>$${e.signature.price}</b></div>
    <ul class="menu">${(e.menu||[]).map(A=>`<li><span>${B(A.name)}</span><i></i><b>$${A.price}</b></li>`).join("")}</ul>
  </section>`:""}
  ${h.length?`<section>
    <h3>🚶 附近還有 <small>直線距離</small></h3>
    <ul class="near">${h.map(({p:A,m:E})=>`<li><button data-go="shop:${A.id}"><span>${di(A)}</span><b>${B(A.name)}</b><small>${B(A.sub)}・${Cu(E)}</small></button></li>`).join("")}</ul>
  </section>`:""}
  ${i?`<section>
    <h3>🌱 還沒有的資料</h3>
    <p class="empty">人潮、評價、價位和「適合誰」還沒有真實資料，所以先不寫。你的打卡現在只記在自己的護照裡，正式版開始累積島民打卡後，才會出現在這裡。</p>
  </section>`:`<section>
    <h3>👥 適合誰 <small>${Xn(d)} 位島民投票</small></h3>
    ${Lu(g.map(A=>({label:B(A.label),p:A.p,value:`${na(A.p)}`})),{max:g[0].p})}
  </section>
  <section>
    <h3>🧭 大家怎麼找到這家</h3>
    ${Ph(f,{active:t.flowChannel})}
    <div class="stats">
      <div><b>${Xn(e.visits)}</b><span>本月打卡</span></div>
      <div><b>${na(e.revisit)}</b><span>回訪率</span></div>
      <div><b>${B(re(u[0].island))}</b><span>最多人從這來</span></div>
    </div>
  </section>
  <section>
    <h3>🏝 客人從哪裡來</h3>
    ${Lu(u.map(A=>({label:B(re(A.island))+(A.island===e.island?"<small>（在地）</small>":""),p:A.w,go:`island:${A.island}`})))}
  </section>`}
  ${e.owner?`<section><h3>${e.real?"🏷 店家自我介紹":"🧑‍🍳 老闆說"}</h3><blockquote class="owner">${B(e.owner)}</blockquote></section>`:""}
  ${(P=e.tips)!=null&&P.length?`<section><h3>${e.real?"📌 去之前要知道":"💡 內行吃法"}</h3><ul class="tips">${e.tips.map(A=>`<li>${B(A)}</li>`).join("")}</ul></section>`:""}
  ${e.real&&!((T=e.voices)!=null&&T.length)?"":`<section>
    <h3>💬 島民怎麼說${e.real?"":' <span class="demo">示範</span>'}</h3>
    ${(C=e.voices)!=null&&C.length?`<div class="voices">${e.voices.map(RE).join("")}</div>`:'<p class="empty">還沒有島民留言。</p>'}
  </section>`}
  ${v.length?`<section><h3>✅ 店家條件</h3><div class="chips">${v.map(([,A])=>`<span class="chip ok">${B(A)}</span>`).join("")}</div></section>`:""}
  ${yr()}`}const CE={晴:"☀️",陰:"☁️",雨:"🌧"};function RE(n){return`<div class="voice">
    <span class="vav" style="background:${gs(n.via)}">${B(n.who[0])}</span>
    <div class="vb">
      <p class="vm"><b>${B(n.who)}</b><span>${B(re(n.home))}來・${B(n.when)}・${n.party>1?`${n.party} 人`:"一個人"}・${CE[n.weather]||""}</span></p>
      <p class="vt">${B(n.text)}</p>
      <span class="via" style="--c:${gs(n.via)}">${B(ea(n.via))}</span>
    </div>
  </div>`}function PE(n){var l;const{mow:t,rain:e}=n,i=Al(t,{mode:n.flowMode,rain:e,limit:60}),s=new Map;for(const c of i){const f=`${c.from}>${c.shop}`;s.set(f,(s.get(f)||0)+c.w)}const o=[...s.entries()].sort((c,f)=>f[1]-c[1]).slice(0,8),a=((l=o[0])==null?void 0:l[1])||1,r=er().checkins.length;return`
  <header class="ihead plain"><span class="ih"><h2>🧭 大家的足跡 <span class="demo">示範</span></h2><p>${n.flowMode==="month"?"本月累積":`${ms(t)} 此刻`}</p></span></header>
  <p class="vibe">每一道光弧，是一群人從住的島出發去吃東西；光點的顏色，是他們<b>怎麼找到這家店</b>的。</p>
  <div class="seg" role="tablist">
    <button class="${n.flowMode==="now"?"on":""}" data-act="flowmode:now">此刻</button>
    <button class="${n.flowMode==="month"?"on":""}" data-act="flowmode:month">本月</button>
  </div>
  <section>
    <h3>🎨 光點顏色 <small>點一種，地圖上只亮那一種</small></h3>
    <div class="legend big">${Object.entries(Vs).map(([c,f])=>{var u;return`<button class="leg${n.flowChannel===c?" on":""}" data-ch="${c}"><b style="background:${f.color}"></b>${B(f.label)}<em>${na(((u=dg().find(h=>h.ch===c))==null?void 0:u.p)||0)}</em></button>`}).join("")}</div>
  </section>
  <section>
    <h3>🛣 ${n.flowMode==="month"?"本月":"此刻"}最多人走的路線</h3>
    ${o.length?`<ol class="routes">${o.map(([c,f],u)=>{const[h,d]=c.split(">"),g=pr[d],v=ga(g).reduce((m,p)=>p.p>m.p?p:m);return`<li data-go="shop:${d}">
          <span class="rt-n">${u+1}</span>
          <span class="rt-b">
            <span class="rt-t"><small>${B(re(h))} →</small> ${di(g)} <b>${B(g.name)}</b></span>
            <span class="rb"><i style="width:${Math.max(6,f/a*100).toFixed(1)}%"></i></span>
          </span>
          <span class="via" style="--c:${gs(v.ch)}">${B(ea(v.ch))}</span>
        </li>`}).join("")}</ol>`:'<p class="empty">這個時間路上沒什麼人。</p>'}
  </section>
  <section>
    <h3>👣 我的足跡</h3>
    <p class="hint">${r>=2?`你打卡過 ${r} 次，地圖上的<b style="color:#ff5f8f">粉紅虛線</b>就是你的路線。`:"打卡兩次以上，地圖上就會畫出你自己的跳島路線。"}</p>
    <button class="btn" data-act="passport">📒 打開我的護照</button>
  </section>
  ${yr()}`}const ql=5,m0={eat:"🍜 吃喝",play:"🎳 玩樂"};let ku=!1;function LE(){ku=!ku}let pn=0,Nu=[];function g0(){pn=0}function DE(){pn=pn+ql<Nu.length?pn+ql:0}const Nh=n=>n.list.slice(pn,pn+ql);function IE(n,t){const e=aE(n,t.mow,t.rain);return Nu=e.list,pn>=Nu.length&&(pn=0),e}function UE(n,t,e){const i=Nh(e),s=Object.keys(ls).filter(f=>Oe.some(u=>u.city===f)).map(f=>{var u;return`<optgroup label="${((u=ls[f])==null?void 0:u.label)||f}">${Oe.filter(h=>h.city===f).map(h=>`<option value="${h.id}"${t.from===h.id?" selected":""}>${B(h.name)}</option>`).join("")}</optgroup>`}).join(""),o=n.mobile,a=!o||ku,r=(t.kind==="play"?Rh:Qm).filter(f=>ji.some(u=>_n(u)===f)),l=t.kind==="play"?"想玩什麼":"想吃什麼",c=[m0[t.kind],t.cats.length?t.cats.map(f=>Zn[f]).join("、"):"類別都可以",`從${re(t.from)}出發`,t.range==="any"?"":Wl[t.range].label,t.sureOpen?"確定有開":""].filter(Boolean).join("・");return`
  <p class="hint lead-hint">推的都是真實店家。條件一改，排行馬上重排；每一家都寫出加分和要注意的地方。</p>
  <div class="cond${a?" open":""}">
  ${o?`<button class="cond-sum" data-act="cond"><b>${B(c)}</b><em>${a?"收起 ▴":"改條件 ▾"}</em></button>`:""}
  <div class="form">
    <div class="field">
      <label>想吃還是想玩？</label>
      <div class="chips pick">${Object.entries(m0).map(([f,u])=>`<button class="chip${t.kind===f?" on":""}" data-q="kind:${f}">${u}</button>`).join("")}</div>
    </div>
    <div class="field">
      <label>${l}？<small>可以多選</small></label>
      <div class="chips pick">
        <button class="chip${t.cats.length?"":" on"}" data-q="cat:all">都可以</button>
        ${r.map(f=>`<button class="chip${t.cats.includes(f)?" on":""}" data-q="cat:${f}">${gr[f]} ${B(Zn[f])}</button>`).join("")}
      </div>
    </div>
    <div class="field">
      <label>願意跑多遠？</label>
      <div class="chips pick">${Object.entries(Wl).map(([f,u])=>`<button class="chip${t.range===f?" on":""}" data-q="range:${f}">${B(u.label)}</button>`).join("")}</div>
    </div>
    <div class="field two">
      <label>你現在在哪？
        <select data-q="from">${s}</select>
      </label>
      <label class="switch"><input type="checkbox" data-q="sureOpen"${t.sureOpen?" checked":""}/><span></span>只看確定有開</label>
    </div>
  </div>
  </div>
  <section>
    <h3>🏆 ${pn?`第 ${pn+1}–${pn+i.length} 名`:`最適合你的 ${i.length} 家`} <small>${n.rain?"已考慮下雨・":""}從${B(re(t.from))}出發</small></h3>
    ${i.length?`<ol class="results">${i.map((f,u)=>`<li class="result">
            <span class="rank r${pn+u+1}">${pn+u+1}</span>
            ${ia(f.shop,n.mow,{score:f.score})}
            <ul class="why">${f.reasons.slice(0,5).map(h=>`<li class="${h.ok===!0?"ok":h.ok===!1?"bad":"meh"}"${h.color?` style="--c:${h.color}"`:""}>${B(h.text)}</li>`).join("")}</ul>
          </li>`).join("")}</ol>
        ${e.list.length>ql?'<button class="btn wide" data-act="more-picks">🔄 換一批</button>':""}`:`<p class="empty">條件太嚴格了，一家都沒有 🥲 試試看把「${l}」或「願意跑多遠」改成都可以，或用時間軸換個時段。</p>`}
    <p class="hint">共 ${e.total.toLocaleString("zh-TW")} 個${t.kind==="play"?"玩樂地點":"吃喝店家"}，符合的有 ${e.list.length.toLocaleString("zh-TW")} 個${h0(e.dropped)?`；已排除：${h0(e.dropped)}`:""}。</p>
  </section>
  <details class="explain">
    <summary>契合度怎麼算的？</summary>
    <p>只看查得到的資料（括號是比重）：<b>現在有沒有開</b>（40，沒登記營業時間的排後面）、<b>離你多近</b>（38，同一座島最好，有直達車加分）、<b>時段合不合</b>（15，沒指定${l}時才看，晚餐時間先推正餐）、<b>資料齊不齊</b>（7，有地址、有官網或社群）；下雨時，戶外的地方往後排。同分的店每天換一次順序，按「換一批」可以一直往下看。</p>
    <p>價位、排隊、好不好吃都還沒有真實資料，所以不算進去。店家資料來自 OpenStreetMap 和店家公開資訊，出發前請以店家公告為準。</p>
    <p>沒有付費排名，也不會因為店家下廣告而往前。標「合作店家」的是跟我們團隊合作過的店，用同一套規則排，不加分。</p>
  </details>
  ${i.length?`<button class="btn primary wide" data-act="poe-top">🙏 讓神明在${pn?"這三家":"前三名"}裡選一家</button>`:""}`}function kE(n,t){return Nh(t).map((e,i)=>({from:n.from,to:e.shop.island,shop:e.shop.id,w:5-i*.6,rank:pn+i+1}))}const NE={1:[[50,50]],2:[[28,28],[72,72]],3:[[25,25],[50,50],[75,75]],4:[[28,28],[72,28],[28,72],[72,72]],5:[[25,25],[75,25],[50,50],[25,75],[75,75]],6:[[28,22],[72,22],[28,50],[72,50],[28,78],[72,78]]};function zE(n){const t=n===1||n===4,e=n===1?13:8.5;return`<svg viewBox="0 0 100 100"><rect x="2" y="2" width="96" height="96" rx="18" fill="#fffdf7"/>${NE[n].map(([i,s])=>`<circle cx="${i}" cy="${s}" r="${e}" fill="${t?"#d7263d":"#1d2433"}"/>`).join("")}</svg>`}const OE={1:[0,0],6:[0,180],3:[0,-90],4:[0,90],5:[-90,0],2:[90,0]};function v0(n){return`<div class="die" id="${n}"><div class="cube">${[["front",1],["back",6],["right",3],["left",4],["top",5],["bottom",2]].map(([e,i])=>`<div class="f ${e}">${zE(i)}</div>`).join("")}</div></div>`}const x0={2:1,3:2,4:3,5:4,6:5,7:6,8:5,9:4,10:3,11:2,12:1};function FE(n,t){const[e]=tr(t,{island:n,n:1});if(e)return e;const i=(vr[n]||[]).filter(s=>s.kind==="eat"&&ti(s,t).unknown);return i[Math.floor(Math.random()*i.length)]||null}function $E(n){const t=n.openModal(`
    <div class="dice-modal">
      <h2>🎲 擲骰子，看今天去哪座島</h2>
      <p class="sub">兩顆骰子加起來是 7 就去活動島，其他點數就從 ${Oe.length} 座島裡抽一座給你。</p>
      <div class="dice-stage">${v0("d1")}${v0("d2")}</div>
      <div class="dice-result" aria-live="polite"></div>
      <div class="cta-row center"><button class="btn primary big" data-roll>擲！</button></div>
    </div>`,{cls:"wide"}),e=t.el,i=e.querySelector(".dice-result"),s=e.querySelector("[data-roll]");let o=!1;function a(){if(o)return;o=!0,s.disabled=!0,i.innerHTML='<p class="rolling">骰子滾滾滾……</p>';const r=1+Math.floor(Math.random()*6),l=1+Math.floor(Math.random()*6),c=r+l;for(const[f,u,h]of[["d1",r,0],["d2",l,1]]){const d=e.querySelector(`#${f} .cube`),[g,v]=OE[u],m=720+h*360,p=1080-h*360;d.style.transition="none",d.style.transform="rotateX(0deg) rotateY(0deg)",d.offsetWidth,d.style.transition=`transform ${1.1+h*.25}s cubic-bezier(.2,.75,.25,1)`,d.style.transform=`rotateX(${g+m}deg) rotateY(${v+p}deg)`,e.querySelector(`#${f}`).classList.remove("land"),e.offsetWidth,e.querySelector(`#${f}`).classList.add("land")}setTimeout(()=>{var v,m;o=!1,s.disabled=!1,s.textContent="再擲一次",s.classList.remove("primary");const f=c===7,u=f?null:Oe[Math.floor(Math.random()*Oe.length)];let h,d;f?([h]=tr(n.mow(),{n:1}),d="event",n.world.pulse(["event"])):(d=u.id,h=FE(d,n.mow()),n.world.pulse([d]));const g=x0[c]<=2;i.innerHTML=`
        <p class="sum"><span>${r}</span>＋<span>${l}</span>＝<b>${c}</b>${g?'<em class="rare">稀有！</em>':""}</p>
        <p class="sub">${f?`擲出 7 的機率是 ${(x0[7]/36*100).toFixed(1)}%　→ 活動島！`:`骰子幫你抽到 → ${B(u.name)}`}</p>
        ${h?`<div class="pick-card">
          <span class="pk-ic">${di(h)}</span>
          <span class="pk-b"><b>${B(h.name)}</b><small>${B(gc(h))}</small></span>
        </div>
        ${ti(h,n.mow()).unknown?'<p class="sub small">這家沒有登記營業時間，出發前先確認一下。</p>':""}
        <div class="cta-row center">
          <button class="btn primary" data-go-shop="${h.id}">就決定是你了 →</button>
          ${d!==h.island?'<button class="btn" data-go-island="event">去活動島看看</button>':""}
        </div>`:'<p class="sub">這個時間島上的店都休息了，再擲一次吧。</p>'}`,(v=i.querySelector("[data-go-shop]"))==null||v.addEventListener("click",()=>{n.onPick(h.id,"dice"),t.close(),n.go("shop",h.id)}),(m=i.querySelector("[data-go-island]"))==null||m.addEventListener("click",()=>{t.close(),n.go("event","event")})},1500)}s.addEventListener("click",a),setTimeout(a,250)}function Do(n){const t=n==="flat";return`<svg viewBox="0 0 120 66" class="jiao-svg ${n}">
    <defs>
      <linearGradient id="jr-${n}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${t?"#f08a6a":"#e0262c"}"/>
        <stop offset="1" stop-color="${t?"#cf4a32":"#7a0a0f"}"/>
      </linearGradient>
    </defs>
    <path d="M6 54 C16 4 104 4 114 54 C96 32 24 32 6 54 Z" fill="url(#jr-${n})" stroke="#5b0a0d" stroke-width="2" stroke-linejoin="round"/>
    ${t?'<path d="M18 44 C30 18 90 18 102 44" stroke="#ffd2b8" stroke-width="1.6" fill="none" opacity=".75"/><path d="M30 36 C44 24 76 24 90 36" stroke="#ffd2b8" stroke-width="1.2" fill="none" opacity=".45"/>':'<path d="M22 30 C38 12 82 12 98 30" stroke="#ffb3a8" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>'}
  </svg>`}function Ef(n,t){let e=0,i=0;const s=n.openModal(`
    <div class="poe-modal">
      <h2>🙏 擲筊問神明</h2>
      <p class="pray"></p>
      <div class="poe-stage"><div class="jiao j1"></div><div class="jiao j2"></div></div>
      <div class="poe-result" aria-live="polite"></div>
      <div class="cta-row center"><button class="btn primary big" data-throw>擲筊</button></div>
      <p class="sub small">一正一反是「聖筊」＝神明同意；兩個平面朝上是「笑筊」＝神明在笑，再問一次；兩個凸面朝上是「陰筊」＝不行喔。</p>
    </div>`,{cls:"wide"}),o=s.el,a=o.querySelector(".pray"),r=o.querySelector(".poe-result"),l=o.querySelector("[data-throw]"),c=o.querySelector(".j1"),f=o.querySelector(".j2");c.innerHTML=Do("flat"),f.innerHTML=Do("round");const u=g=>we(t[g]);function h(){const g=u(e);a.innerHTML=g?`弟子誠心請示：今天去 <b>${B(re(g.island))}</b> ${g.kind==="play"?"的":"吃"} <b>${B(g.name)}</b>，好嗎？`:"弟子誠心請示：今天該吃什麼？"}h();let d=!1;l.addEventListener("click",()=>{if(d)return;d=!0,i++,l.disabled=!0,r.innerHTML="";const g=Math.random(),v=g<.5?"holy":g<.75?"laugh":"no",m=v==="holy"?Math.random()<.5?["flat","round"]:["round","flat"]:v==="laugh"?["flat","flat"]:["round","round"];for(const p of[c,f])p.classList.remove("toss"),p.offsetWidth,p.classList.add("toss");setTimeout(()=>{c.innerHTML=Do(m[0]),f.innerHTML=Do(m[1])},520),setTimeout(()=>{var _,b,y;d=!1,l.disabled=!1;const p=u(e);if(v==="holy")r.innerHTML=`<p class="verdict holy">聖筊！神明說好 🙏</p>
          ${p?`<div class="cta-row center"><button class="btn primary" data-go-shop>出發去 ${B(p.name)} →</button></div>`:""}`,l.textContent="再擲一次",l.classList.toggle("primary",!p),(_=r.querySelector("[data-go-shop]"))==null||_.addEventListener("click",()=>{n.onPick(p.id,null,{oracle:!0}),s.close(),n.go("shop",p.id)}),(b=n.confetti)==null||b.call(n);else if(v==="laugh")r.innerHTML='<p class="verdict laugh">笑筊…神明笑笑不說話，再問一次 😆</p>',l.textContent="再擲一次",l.classList.add("primary");else{const P=e+1<t.length;r.innerHTML=`<p class="verdict no">陰筊，神明覺得不太好 🙅</p>
          ${P?'<div class="cta-row center"><button class="btn" data-next>換下一家問問</button></div>':""}`,l.textContent="不死心再擲",l.classList.add("primary"),(y=r.querySelector("[data-next]"))==null||y.addEventListener("click",()=>{e++,h(),r.innerHTML="",l.textContent="擲筊",c.innerHTML=Do("flat"),f.innerHTML=Do("round")})}i>=6&&v!=="holy"&&r.insertAdjacentHTML("beforeend",'<p class="sub small">擲了這麼多次……神明可能想叫你自己決定 😂</p>')},1250)})}const Jt='"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';function ys(n,t=""){return`${location.origin+location.pathname}#${n}${t?`-${t}`:""}`}function BE(n){return ys("shop",n)}function sa(n,t,e,i,s,o){n.beginPath(),n.moveTo(t+o,e),n.arcTo(t+i,e,t+i,e+s,o),n.arcTo(t+i,e+s,t,e+s,o),n.arcTo(t,e+s,t,e,o),n.arcTo(t,e,t+i,e,o),n.closePath()}function Qs(n,t,e,i){n.beginPath();for(let s=0;s<6;s++){const o=Math.PI/3*s+Math.PI/6;n[s?"lineTo":"moveTo"](t+i*Math.cos(o),e+i*Math.sin(o))}n.closePath()}const HE="，。、；：！？」』）〉》…,.!?)";function mg(n,t,e){const i=[];let s="";for(const o of t)n.measureText(s+o).width>e&&s?HE.includes(o)&&s.length>1?(i.push(s.slice(0,-1)),s=s.slice(-1)+o):(i.push(s),s=o):s+=o;return s&&i.push(s),i}function $e(n,t,e,i,s,o,a){let r=o;for(n.font=`900 ${r}px ${Jt}`;n.measureText(t).width>s&&r>a;)r-=2,n.font=`900 ${r}px ${Jt}`;n.fillText(t,e,i,s)}function VE(n,t){var e;return n.week?Wm(n.week,t):n.hours?(e=n.off)!=null&&e.includes(t)?"休息":n.hours.map(([i,s])=>`${i}–${s}`).join("、"):"洽店家"}function GE(n,t){var d,g;const s=document.createElement("canvas");s.width=1080,s.height=1350;const o=s.getContext("2d"),a=o.createLinearGradient(0,0,0,1350);a.addColorStop(0,"#ffefd8"),a.addColorStop(1,"#ffd2b0"),o.fillStyle=a,o.fillRect(0,0,1080,1350),o.globalAlpha=.18,o.strokeStyle="#e8412c",o.lineWidth=3;for(let v=0;v<1470;v+=104)for(let m=v/104%2?60:0;m<1200;m+=120)Qs(o,m,v,56),o.stroke();o.globalAlpha=1,o.fillStyle="#e8412c",Qs(o,120,118,62),o.fill(),o.fillStyle="#fff",o.font=`900 64px ${Jt}`,o.textAlign="center",o.textBaseline="middle",o.fillText("呷",120,122),o.textAlign="left",o.fillStyle="#1d2433",o.font=`900 58px ${Jt}`,o.fillText(li.name,205,100),o.font=`700 30px ${Jt}`,o.fillStyle="#7a4a3a",o.fillText(li.slogan,207,152),sa(o,70,230,940,900,48),o.fillStyle="#fff",o.shadowColor="rgba(120,40,20,.18)",o.shadowBlur=40,o.shadowOffsetY=16,o.fill(),o.shadowColor="transparent",o.fillStyle=vc[n.cat]||"#ffe8d0",o.beginPath(),o.arc(1080/2,360,92,0,Math.PI*2),o.fill(),o.font=`110px ${Jt}`,o.textAlign="center",o.fillText(di(n),1080/2,368),o.fillStyle="#1d2433";let r=92;for(o.font=`900 ${r}px ${Jt}`;o.measureText(n.name).width>840&&r>56;)r-=4,o.font=`900 ${r}px ${Jt}`;o.fillText(n.name,1080/2,540),o.font=`700 36px ${Jt}`,o.fillStyle="#6b7385",o.fillText(`${[`${re(n.island)}島`,n.place?"":Pu(n.cat),n.sub].filter(Boolean).join(" · ")}`,1080/2,614),sa(o,150,670,780,120,30),o.fillStyle="#fff4e0",o.fill(),o.fillStyle="#e8412c",o.font=`800 30px ${Jt}`,o.fillText(n.signature?"招牌":"地址",1080/2,708),o.fillStyle="#1d2433",$e(o,n.signature?`${n.signature.name}　$${n.signature.price}`:n.addr||"用店名在地圖上搜尋",1080/2,760,740,n.signature?46:32,20);const l=Math.floor(t/Fe)%7,c=n.real?null:N0(n,l),f=Object.entries(Lf).sort((v,m)=>{var p,_;return(((p=n.fits)==null?void 0:p[m[0]])||0)-(((_=n.fits)==null?void 0:_[v[0]])||0)})[0];(n.real?[[VE(n,l),"今天營業時間"],(d=n.flags)!=null&&d.reserve?["要預約","訂位"]:[n.place?n.sub:Pu(n.cat),"類別"],n.adult?["18+","年齡限制"]:[re(n.island),"在哪座島"]]:[[c?hi(c.hour*60):"—","人最少的時段"],[`${Math.round(n.revisit*100)}%`,"回訪率"],[f[1],"最適合"]]).forEach(([v,m],p)=>{const _=220+p*320;o.fillStyle="#1d2433",$e(o,v,_,880,256,54,26),o.fillStyle="#8a93a6",o.font=`700 28px ${Jt}`,o.fillText(m,_,932)});const h=(g=n.voices)==null?void 0:g[0];if(h){o.fillStyle="#4a5468",o.font=`600 32px ${Jt}`;const v=mg(o,`「${h.text}」`,780).slice(0,2);v.forEach((m,p)=>o.fillText(m,1080/2,1010+p*46)),o.fillStyle="#8a93a6",o.font=`600 26px ${Jt}`,o.fillText(`— ${h.who}・${re(h.home)}來`,1080/2,1010+v.length*46+12)}return o.fillStyle="#7a4a3a",o.font=`800 34px ${Jt}`,o.fillText(`${n.price?`${mc(n.price)} ／人　·　`:""}${li.sub}`,1080/2,1210),o.font=`600 24px ${Jt}`,o.fillStyle="#a07a6a",o.fillText(n.real?"真實店家・資料以店家公告為準":"原型示範資料：店家與數字為虛構",1080/2,1268),s}function WE(n,t){const e=we(t);if(!e)return;const s=GE(e,n.mow()).toDataURL("image/png"),o=BE(e.id),a=`${e.name}（${re(e.island)}）｜${e.signature?`${e.signature.name} $${e.signature.price}`:e.sub}｜呷飽島`;n.openModal(`
    <div class="share">
      <h2>🔗 分享這家店</h2>
      <img class="share-img" src="${s}" alt="${B(e.name)} 分享卡"/>
      <div class="cta-row center">
        ${`<a class="btn primary" href="${s}" download="呷飽島-${B(e.name)}.png">⬇ 下載分享卡</a>`}
        <button class="btn" data-copy>複製連結</button>
        <a class="btn" target="_blank" rel="noopener" href="https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(o)}&text=${encodeURIComponent(a)}">LINE 分享</a>
      </div>
      <p class="sub small">連結會直接打開這家店。</p>
    </div>`,{cls:"wide"}).el.querySelector("[data-copy]").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(`${a}
${o}`),n.toast("已複製連結")}catch{n.toast("瀏覽器不讓複製，請手動選取網址")}})}function XE(n,t){const e=_n(n);return ji.filter(i=>i.id!==n.id&&i.island===n.island&&Gl(i)===Gl(n)&&!i.adult).map(i=>{const s=ti(i,t),o=pc(n,i);return{x:i,score:(s.open&&!s.closing?2:s.unknown?.6:0)+(_n(i)===e?1.2:0)+(o==null?0:Math.max(0,1.5-o/600))}}).sort((i,s)=>s.score-i.score).slice(0,6).map(i=>i.x)}function jE(n,t){const e=we(t);if(!e)return;const i=[...e.real?[e]:[],...XE(e,n.mow())].slice(0,6),s=new Set(i.slice(0,3).map(r=>r.id)),o=n.openModal(`
    <div class="crew">
      <h2>🍻 揪團投票</h2>
      <p class="sub">${e.real?"":"示範店現實中找不到，下面換成同一座島附近的真實店家。"}勾 2–4 家給朋友選。複製訊息貼到群組，朋友點連結就能投票。</p>
      <div class="crew-list">${i.map(r=>`<label class="crew-opt"><input type="checkbox" value="${r.id}"${s.has(r.id)?" checked":""}/>
            <span>${di(r)}</span><b>${B(r.name)}</b><small>${B(gc(r))}・${B(ti(r,n.mow()).label)}</small></label>`).join("")}</div>
      <div class="cta-row center"><button class="btn primary big" data-copy>複製揪團訊息</button></div>
      <p class="sub small">原型只示範發起與投一票；正式版會即時統計整團的票數。</p>
    </div>`),a=o.el;a.querySelectorAll("input").forEach(r=>r.addEventListener("change",()=>{r.checked?s.add(r.value):s.delete(r.value),s.size>4&&(r.checked=!1,s.delete(r.value),n.toast("最多 4 家，不然會吵不完 😂"))})),a.querySelector("[data-copy]").addEventListener("click",async()=>{if(s.size<2){n.toast("至少選 2 家才有得投");return}const r=i.filter(u=>s.has(u.id)).map(u=>u.id),l=["1️⃣","2️⃣","3️⃣","4️⃣"],c=ys("vote",r.join(".")),f=`🍻 揪團！今天吃哪家？
${r.map((u,h)=>`${l[h]} ${we(u).name}（${[re(we(u).island),we(u).sub].filter(Boolean).join("・")}）`).join(`
`)}
👉 投票：${c}`;try{await navigator.clipboard.writeText(f),n.toast("揪團訊息已複製，貼到群組吧！"),o.close()}catch{a.querySelector(".crew-list").insertAdjacentHTML("afterend",`<textarea class="copybox" readonly>${B(f)}</textarea>`)}})}function qE(n,t){const e=t.map(s=>we(s)).filter(Boolean);if(e.length<2)return;const i=n.openModal(`
    <div class="crew">
      <h2>🗳 朋友揪你吃飯！</h2>
      <p class="sub">選一家你最想去的：</p>
      <div class="vote-list">${e.map(s=>`<button class="vote-opt" data-v="${s.id}"><span>${di(s)}</span><b>${B(s.name)}</b><small>${B(gc(s))}</small></button>`).join("")}</div>
      <p class="sub small">原型只記你自己的這一票；正式版會即時統計整團。</p>
    </div>`);i.el.querySelectorAll("[data-v]").forEach(s=>s.addEventListener("click",()=>{n.onPick(s.dataset.v,"vote"),n.toast(`你投了「${we(s.dataset.v).name}」！`),i.close(),n.go("shop",s.dataset.v)}))}function YE(n){return ys("arc",n)}function gg(n,t){return n?n.when==="rain"?!!t.rain:n.when==="late"?t.minutes>=1320||t.minutes<120:!1:!1}function vg(n,t){var e;return z0(gn[n],t,((e=Ns[t])==null?void 0:e.name)||"")}function xg(n,t){return we(`${n}-${t}`)}function _g(n,t){var e;return t.place?((e=xg(n.island,t.place))==null?void 0:e.name)||"":t.pick?`自選${Zn[t.pick]||"一家"}`:vg(n.island,t.lm)}function yg(n){const t=Js(n);return n.eps.map((e,i)=>t.eps[i]?"done":i===t.next?"now":"lock")}function ZE(n,t){const e=Ln[n];if(!e)return null;const i=yg(e),s=e.eps.map((o,a)=>({key:String(a),at:o.at,state:i[a],label:i[a]==="done"?"✓":String(a+1)}));return gg(e.secret,t)&&s.push({key:"secret",at:e.secret.at,state:"secret",label:"★"}),s}function KE(n){return Math.floor((n%10080+10080)%10080/1440)}function bg(n,t,e){var l;if(t.at.place){const c=xg(n.island,t.at.place);if(!c)return"";const f=gn[n.island],u=c.week?Eh(c.week,e.mow)?'<span class="pill on">營業中</span>':'<span class="pill off">休息中</span>':"";return`<button class="ep-where link" data-go="shop:${c.id}"><span>${Du(c.cat)}</span><b>${B(c.name)}</b><small>${B(Zn[c.cat]||"")}</small></button>${u}
      <p class="ep-info">${c.addr?`${B(c.addr)}<br>`:""}${B(c.week?Th(c.week):"營業時間請洽店家")}</p>
      <p class="pl-l"><a href="${B(Dh(c,f))}" target="_blank" rel="noopener">地圖 ↗</a>${c.links.web?`<a href="${B(c.links.web)}" target="_blank" rel="noopener">官網 ↗</a>`:""}</p>`}if(t.at.pick)return`<button class="ep-where link" data-act="arc-pick:${B(t.at.pick)}"><span>${Du(t.at.pick)}</span><b>島上的 100 家挑一家${B(Zn[t.at.pick]||"")}</b></button>`;const[i,s]=t.win||[0,1440],o=(l=t.off)==null?void 0:l.days.includes(KE(e.mow)),a=!o&&e.minutes>=i&&e.minutes<s,r=o?`今天不適合・${t.off.label}`:a?"現在適合去":`建議 ${hi(i)}–${hi(s)}`;return`<span class="ep-where"><span>🏛</span><b>${B(vg(n.island,t.at.lm))}</b></span><span class="pill ${a?"on":"off"}">${B(r)}</span>${t.off&&!o?`<span class="pill off">${B(t.off.label)}</span>`:""}`}function JE(n,t,e,i,s){const o=i==="lock";return`
  <article class="ep ${i}" id="ep-${e}">
    <span class="ep-n">${i==="done"?"✓":e+1}</span>
    <div class="ep-b">
      <h4><small>第 ${e+1} 話</small>${o?"？？？":B(t.title)}</h4>
      ${o?'<p class="ep-lock">完成上一話才看得到</p>':`<div class="ep-at">${bg(n,t,s)}</div>
      <p class="ep-story">${B(t.story)}</p>
      <p class="ep-task"><b>任務</b>${B(t.task)}</p>
      ${i==="now"?`<button class="btn primary" data-act="arc-ep:${e}">📍 我到了，完成這一話</button>`:""}`}
    </div>
  </article>`}function QE(n,t){const e=n.secret;if(!e)return"";const i=Js(n);return!gg(e,t)&&!i.secret?`<article class="ep secret lock"><span class="ep-n">★</span><div class="ep-b"><h4><small>隱藏話</small>？？？</h4><p class="ep-lock">${B(e.hint)}。可以拉時間軸、切換天氣試試看。</p></div></article>`:`
  <article class="ep secret${i.secret?" done":" now"}" id="ep-secret">
    <span class="ep-n">${i.secret?"✓":"★"}</span>
    <div class="ep-b">
      <h4><small>隱藏話・${B(e.hint)}</small>${B(e.title)}</h4>
      <div class="ep-at">${bg(n,e,t)}</div>
      <p class="ep-story">${B(e.story)}</p>
      <p class="ep-task"><b>任務</b>${B(e.task)}</p>
      ${i.secret?"":'<button class="btn primary" data-act="arc-ep:secret">📍 我到了，完成隱藏話</button>'}
    </div>
  </article>`}function Mg(n,t){return Df.length?`${n}：${Df.map(e=>{var i;return B(((i=gn[e])==null?void 0:i.name)||"")}).join("、")}……`:B(t)}function t3(n){const t=n.next.map(({arc:e,line:i})=>{const s=Ln[e],o=rv[i];return`<button class="route-row" data-go="arc:${s.id}"><em class="mrt" style="--c:${o.color}">${B(o.name)}</em><b>第 ${s.no} 篇・${B(re(s.island))}篇</b><span>${B(s.title)} →</span></button>`});return t.length||t.push(`<p class="empty">${Mg("下一篇連載準備中","這一篇是這條航線的終點站。")}</p>`),t.join("")}function e3(n,t){const e=Ln[n];if(!e)return"";const i=Js(e),s=yg(e);return`
  <header class="ihead arc-head">
    <span class="arc-no"><small>第</small>${e.no}<small>篇</small></span>
    <span class="ih">
      <h2>${B(e.title)}${i.done?' <span class="stamp-chip">完</span>':""}</h2>
      <p>${B(re(e.island))}篇 · ${e.eps.length} 話 · 進度 ${i.n}/${i.total}</p>
    </span>
  </header>
  <div class="arc-bar"><i style="width:${i.n/i.total*100}%"></i></div>
  <div class="host"><span class="host-ic">${e.host.icon}</span><p><b>${B(e.host.name)}</b><small>${B(e.host.who)}</small><span>${B(e.intro)}</span></p></div>
  <section class="eps">${e.eps.map((o,a)=>JE(e,o,a,s[a],t)).join("")}${QE(e,t)}</section>
  ${i.done?`<section class="arc-end"><p class="host-say">${e.host.icon} ${B(e.outro)}</p>
        <div class="cta-row"><button class="btn" data-act="arc-card">🖼 看完成卡</button><button class="btn" data-go="island:${e.island}">🏝 回到島上</button></div></section>`:""}
  <section>
    <h3>⛴ 下一站</h3>
    ${t3(e)}
  </section>
  ${i.n||i.secret?'<button class="link-btn danger" data-act="arc-reset">重新走一次這一篇</button>':""}
  <p class="note">劇情人物是虛構的；劇情裡的店是「島上的 100 家」裡的真實店家，資料來自 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap 貢獻者</a>，營業時間、地址請以店家公告為準，出發前先確認。地標是公開地點。每一篇都能直接走；「我到了」是自己按的，進度只存在這台裝置的瀏覽器裡（原型）。</p>`}function n3(){const n=$o.map(t=>{const e=Js(t),i=e.done?'<i class="rt done">完</i>':`<i class="rt">${e.n}/${e.total}</i>`;return`<button class="route-row" data-go="arc:${t.id}"><span class="rr-no">${t.no}</span><b>${B(re(t.island))}篇・${B(t.title)}</b>${i}</button>`});return n.push(`<p class="empty">${Mg("連載準備中",`${$o.length} 座島、${$o.length} 篇都上線了。`)}</p>`),n.join("")}function i3(n,t,e){const i=Ln[t];if(!i)return;const s=e==="secret"?i.secret:i.eps[Number(e)];if(!s)return;(a=>{const{arcDone:r}=uE(i,e==="secret"?"secret":Number(e));setTimeout(()=>{n.toast(e==="secret"?`★ 隱藏話「${s.title}」完成`:`📖 第 ${Number(e)+1} 話「${s.title}」完成`),r&&setTimeout(()=>Sg(n,i),2400)},a)})(0)}function s3(n,t){const e=Ln[t];if(!e)return;const i=n.openModal(`
    <div class="checkin">
      <h2>重新走一次「${B(e.title)}」？</h2>
      <p class="sub">這一篇的進度會清掉，店家打卡紀錄和島章會留著。</p>
      <div class="cta-row center"><button class="btn" data-no>先不要</button><button class="btn primary" data-yes>重新開始</button></div>
    </div>`);i.el.querySelector("[data-no]").addEventListener("click",i.close),i.el.querySelector("[data-yes]").addEventListener("click",()=>{hE(e),i.close(),n.toast("進度清掉了，從第 1 話開始")})}function Sg(n,t,{celebrate:e=!0}={}){var l;const i=o3(t).toDataURL("image/png"),s=YE(t.id),o=t.next.map(c=>Ln[c.arc]).filter(Boolean),a=`我在呷飽島走完「${re(t.island)}篇：${t.title}」🏝 ${t.eps.map(c=>_g(t,c.at)).join("→")}`,r=n.openModal(`
    <div class="share">
      <h2>${e?"🎉 ":""}${B(re(t.island))}篇完成！</h2>
      <img class="share-img" src="${i}" alt="${B(t.title)} 完成卡"/>
      ${o.length?`<p class="sub">順路的下一篇：${o.map(c=>`<b>${B(re(c.island))}篇「${B(c.title)}」</b>`).join("、")}</p>`:'<p class="sub">下一篇連載準備中，敬請期待。</p>'}
      <div class="cta-row center">
        ${`<a class="btn" href="${i}" download="呷飽島-${B(t.title)}.png">⬇ 下載完成卡</a>`}
        <a class="btn" target="_blank" rel="noopener" href="https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(s)}&text=${encodeURIComponent(a)}">LINE 分享</a>
        ${o.length?`<button class="btn primary" data-next="${o[0].id}">前往下一篇 →</button>`:""}
      </div>
      <p class="sub small">分享的連結會直接打開這一篇。</p>
    </div>`,{cls:"wide"});(l=r.el.querySelector("[data-next]"))==null||l.addEventListener("click",()=>{r.close(),n.go("arc",r.el.querySelector("[data-next]").dataset.next)}),e&&n.confetti()}function o3(n){const i=document.createElement("canvas");i.width=1080,i.height=1350;const s=i.getContext("2d"),o=s.createLinearGradient(0,0,0,1350);o.addColorStop(0,"#14213d"),o.addColorStop(1,"#2a3f6e"),s.fillStyle=o,s.fillRect(0,0,1080,1350),s.globalAlpha=.12,s.strokeStyle="#ffd23f",s.lineWidth=3;for(let h=0;h<1470;h+=104)for(let d=h/104%2?60:0;d<1200;d+=120)Qs(s,d,h,56),s.stroke();s.globalAlpha=1,s.textAlign="center",s.textBaseline="middle",s.fillStyle="#e8412c",Qs(s,120,118,62),s.fill(),s.fillStyle="#fff",s.font=`900 64px ${Jt}`,s.fillText("呷",120,122),s.textAlign="left",s.font=`900 58px ${Jt}`,s.fillText(li.name,205,100),s.font=`700 30px ${Jt}`,s.fillStyle="#ffd23f",s.fillText(`${jo.name}・第 ${n.no} 篇`,207,152),sa(s,70,230,940,920,48),s.fillStyle="#fffaf0",s.fill(),s.textAlign="center",s.fillStyle="#8a93a6",s.font=`800 34px ${Jt}`,s.fillText(`${re(n.island)}篇`,1080/2,320),s.fillStyle="#1d2433";let a=96;for(s.font=`900 ${a}px ${Jt}`;s.measureText(n.title).width>620&&a>60;)a-=4,s.font=`900 ${a}px ${Jt}`;s.fillText(n.title,1080/2,410),s.save(),s.translate(930,290),s.rotate(-.22),s.strokeStyle="#e8412c",s.lineWidth=7,s.beginPath(),s.arc(0,0,60,0,Math.PI*2),s.stroke(),s.fillStyle="#e8412c",s.font=`900 60px ${Jt}`,s.fillText("完",0,4),s.restore();const r=520,l=112;s.setLineDash([12,10]),s.strokeStyle="#f0b48a",s.lineWidth=6,s.beginPath(),s.moveTo(220,r),s.lineTo(220,r+l*(n.eps.length-1)),s.stroke(),s.setLineDash([]),n.eps.forEach((h,d)=>{const g=r+d*l;s.fillStyle="#e8412c",s.beginPath(),s.arc(220,g,34,0,Math.PI*2),s.fill(),s.fillStyle="#fff",s.textAlign="center",s.font=`900 36px ${Jt}`,s.fillText(String(d+1),220,g+2),s.textAlign="left",s.fillStyle="#1d2433",s.font=`900 40px ${Jt}`,s.fillText(_g(n,h.at),290,g-18),s.fillStyle="#8a93a6",s.font=`700 28px ${Jt}`,s.fillText(h.title,290,g+26)}),s.textAlign="center",s.fillStyle="#4a5468",s.font=`600 32px ${Jt}`;const c=mg(s,n.outro,780).slice(0,3),f=r+l*n.eps.length+10;c.forEach((h,d)=>s.fillText(h,1080/2,f+d*46)),s.fillStyle="#8a93a6",s.font=`600 26px ${Jt}`,s.fillText(`— ${n.host.name}`,1080/2,f+c.length*46+10),s.fillStyle="#ffd23f",s.font=`800 34px ${Jt}`;const u=n.next.map(h=>Ln[h.arc]).filter(Boolean)[0];return s.fillText(u?`下一站：${re(u.island)}篇「${u.title}」`:`${jo.name}　·　${li.sub}`,1080/2,1220),s.font=`600 24px ${Jt}`,s.fillStyle="#aab4c8",s.fillText("劇情人物為虛構・店家資料來自 OpenStreetMap",1080/2,1278),i}function _0(n,t,e={}){const i=we(t);if(!i)return;let s=n.presetVia(t)||"passby",o=2;const a=new Set(Ru().filter(c=>c.got).map(c=>c.id)),r=n.openModal(`
    <div class="checkin">
      <p class="ck-shop"><span>${di(i)}</span><b>${B(i.name)}</b><small>${B(re(i.island))} · ${ms(n.mow())}${n.rain()?" · ☔":""}</small></p>
      <h2>你是怎麼知道這家的？</h2>
      <p class="sub">這一題會變成地圖上的足跡顏色，幫下一個人知道「好店都是怎麼被找到的」。</p>
      <div class="chips pick ch-pick">${Object.entries(Vs).map(([c,f])=>`<button class="chip${s===c?" on":""}" data-via="${c}" style="--c:${f.color}"><b></b>${B(f.label)}</button>`).join("")}</div>
      <div class="party">
        <span>幾個人一起？</span>
        <button class="step" data-p="-1" aria-label="少一個">−</button>
        <b class="pn">${o}</b>
        <button class="step" data-p="1" aria-label="多一個">＋</button>
      </div>
      <div class="cta-row center"><button class="btn primary big" data-ok>蓋章！</button></div>
    </div>`),l=r.el;l.querySelectorAll("[data-via]").forEach(c=>c.addEventListener("click",()=>{s=c.dataset.via,l.querySelectorAll("[data-via]").forEach(f=>f.classList.toggle("on",f===c))})),l.querySelectorAll("[data-p]").forEach(c=>c.addEventListener("click",()=>{o=Math.max(1,Math.min(12,o+Number(c.dataset.p))),l.querySelector(".pn").textContent=o})),l.querySelector("[data-ok]").addEventListener("click",()=>{var u;const c=!nr().has(i.island);rE({shop:i.id,via:s,party:o,mow:n.mow(),rain:n.rain(),oracle:n.oracleFor(i.id)}),r.close(),n.stampFx(i,c),(u=e.onDone)==null||u.call(e),Ru().filter(h=>h.got&&!a.has(h.id)).forEach((h,d)=>setTimeout(()=>n.toast(`${h.icon} 解鎖徽章「${h.name}」`,"badge"),1400+d*1600))})}function a3(n){const t=er(),e=nr(),i=Ru(),s=[...t.checkins].reverse().slice(0,30);return`
  <header class="ihead plain"><span class="ih"><h2>📒 我的呷飽護照</h2><p>集章 ${e.size}/${Oe.length} · 打卡 ${t.checkins.length} 次</p></span></header>
  <div class="stamp-map">${_E(e)}</div>
  <section>
    <h3>📖 ${jo.name} <small>${jo.sub}</small></h3>
    ${n3()}
  </section>
  <section>
    <h3>🏅 徽章 <small>${i.filter(o=>o.got).length}/${i.length}</small></h3>
    <div class="badges">${i.map(o=>`<div class="badge${o.got?" got":""}" title="${B(o.desc)}">
          <span class="bi">${o.icon}</span><b>${B(o.name)}</b><small>${B(o.desc)}</small>
          <span class="bp"><i style="width:${o.n/o.need*100}%"></i></span>
        </div>`).join("")}</div>
  </section>
  <section>
    <h3>🕘 打卡紀錄</h3>
    ${s.length?`<ul class="log">${s.map(o=>{const a=we(o.shop)||(o.name?{name:o.name,island:o.island}:null);return a?`<li${a.id?` data-go="shop:${a.id}"`:""}>
              <span class="lg-ic">${di(a)}</span>
              <span class="lg-b"><b>${B(a.name)}</b><small>${B(re(a.island))} · ${ms(o.mow)}${o.rain?" · ☔":""} · ${o.party>1?`${o.party} 人`:"一個人"}${o.oracle?" · 🙏 聖筊":""}</small></span>
              <span class="via" style="--c:${gs(o.via)}">${B(ea(o.via))}</span>
            </li>`:""}).join("")}</ul>
        <button class="link-btn danger" data-act="undo-checkin">刪除最後一筆打卡</button>`:'<p class="empty">還沒有打卡。逛到想去的店，按「我在這，打卡」就會蓋上島章；打卡兩次以上，地圖上會出現你的跳島路線。</p>'}
  </section>
  <p class="note">護照只存在這台裝置的瀏覽器裡（原型）。正式版會用帳號保存，你的打卡也會匿名匯進「大家的足跡」。</p>`}const zh={1:"1 個人",2:"2 個人",4:"3–5 人",6:"6 人以上"},y0={people:2,drink:!0},vs={eat:{icon:"🍽",label:"吃飯",stay:75,min:60},drink:{icon:"🍻",label:"喝一杯",stay:75,min:60},sweet:{icon:"🍰",label:"甜點飲料",stay:45,min:30},play:{icon:"🎉",label:"玩",stay:90,min:60}},r3={eat:{1:{noodle:1,snack:.9,meal:.7,fast:.4,hotpot:.4},2:{meal:1,noodle:.8,hotpot:.8,snack:.7,fast:.2},4:{hotpot:1,meal:1,noodle:.5,snack:.5,fast:.2},6:{hotpot:1,meal:.9,noodle:.2,snack:.3,fast:.2}},drink:{1:{bar:1},2:{bar:1},4:{bar:1},6:{bar:1}},sweet:{1:{cafe:1,dessert:1,drink:.6},2:{cafe:1,dessert:1,drink:.5},4:{cafe:.8,dessert:1,drink:.6},6:{cafe:.5,dessert:.8,drink:.8}},play:{1:{movie:1,stage:.8,games:.5,bath:.6,relax:.6,sport:.4},2:{movie:1,games:.8,stage:.8,ktv:.6,bath:.6,relax:.6,sport:.4},4:{ktv:1,games:1,movie:.6,stage:.5,sport:.6,bath:.3,relax:.2},6:{ktv:1,games:.9,movie:.3,stage:.4,sport:.6,bath:.2,relax:.1}}},l3=["sport","bath","relax"],wg={movie:120,stage:120},Eg=(n,t)=>t==="play"&&wg[_n(n)]||vs[t].stay,c3=(n,t)=>t==="play"&&wg[_n(n)]||vs[t].min,b0=n=>Math.ceil(n/5)*5;function Tg(n,t){const e=pc(n,t);return e==null?{m:null,mode:"unknown",mins:n.island===t.island?20:35}:e<=1200?{m:e,mode:"walk",mins:Math.max(5,b0(e*1.3/75))}:{m:e,mode:"ride",mins:b0(10+e*1.4/350)}}function Ag(n,t,e){const i=ti(n,e%Hu);return i.unknown?{state:"unknown",st:i}:{state:i.open&&i.closesIn>=c3(n,t)?"ok":"bad",st:i}}function f3(n,t,e,i,s){var u;const o=n.preview?1:(u=r3[t][e.people])==null?void 0:u[_n(n)];if(!o)return null;const a=i?i.leave+Tg(i.shop,n).mins:e.start,{state:r,st:l}=Ag(n,t,a);if(r==="bad")return null;let c=r==="ok"?40:6;l.closesIn>=Fe&&["games","sport","movie"].includes(_n(n))&&(c-=22);const f=Jl(e.from,n.island);if(i){const h=pc(i.shop,n);h==null?c+=i.shop.island===n.island?8:-10:c+=30*Math.exp(-h/700)-Math.max(0,h-2e3)/200}else c+=f===0?30:6;return c+=o*14,n.addr&&(c+=2),Object.keys(n.links||{}).length&&(c+=2),c+=Ei(`${s}|${n.id}`)%600/100,{shop:n,slot:t,at:a,leave:a+Eg(n,t),s:c}}function xc(n,{skip:t=[],keep:e=null,order:i=null,mine:s=null}={}){var f;const o=Math.floor(n.start/Fe),a=ji.filter(u=>Jl(n.from,u.island)<=1&&!t.includes(u.id)),r=n.drink?"drink":"sweet",l=i?[i]:[["eat",r,"play"],["eat","play",r]];let c=null;for(const u of l){let h=[{stops:[],s:0}];u.forEach((d,g)=>{const v=[];for(const m of h){const p=m.stops.at(-1)||null,_=new Set(m.stops.map(T=>T.shop.id)),b=(s==null?void 0:s.slot)===d?[s.shop]:e!=null&&e[g]?[we(e[g])].filter(Boolean):a,y=T=>b.filter(C=>!_.has(C.id)&&!(T==="play"&&m.stops.some(A=>A.slot==="drink")&&l3.includes(_n(C)))).map(C=>f3(C,T,n,p,o)).filter(Boolean);let P=y(d);!P.length&&d==="drink"&&(P=y("sweet")),P.sort((T,C)=>C.s-T.s),P.length||v.push({stops:m.stops,s:m.s-40});for(const T of P.slice(0,g?4:40))v.push({stops:[...m.stops,T],s:m.s+T.s})}v.sort((m,p)=>p.s-m.s),h=v.slice(0,40)}),(f=h[0])!=null&&f.stops.length&&(!c||h[0].s>c.s)&&(c=h[0])}return c?c.stops.map(u=>({id:u.shop.id,slot:u.slot,...u.shop.preview?{shop:u.shop}:{}})):[]}function Rl(n,t){let e=t,i=null;return n.map(({id:s,slot:o,shop:a})=>({shop:a||we(s),slot:o})).filter(s=>s.shop&&vs[s.slot]).map(({shop:s,slot:o})=>{const a=i?Tg(i,s):null,r=e+((a==null?void 0:a.mins)||0),{state:l,st:c}=Ag(s,o,r);return e=r+Eg(s,o),i=s,{shop:s,slot:o,leg:a,at:r,leave:e,state:l,st:c}})}const Cg={eat:"e",drink:"d",sweet:"s",play:"p"},u3=Object.fromEntries(Object.entries(Cg).map(([n,t])=>[t,n]));function h3(n,t){const e=t%Hu,i=e%Fe,s=`${String(Math.floor(i/60)).padStart(2,"0")}${String(i%60).padStart(2,"0")}`;return[...n.map(o=>o.id),`${n.map(o=>Cg[o.slot]).join("")}-${Math.floor(e/Fe)}-${s}`].join(".")}function d3(n){const t=String(n||"").split("."),e=/^([edsp]{1,3})-([0-6])-([01]\d|2[0-3])([0-5]\d)$/.exec(t.pop()||"");if(!e||t.length!==e[1].length)return null;const i=t.map((s,o)=>({id:s,slot:u3[e[1][o]]}));return i.some(s=>{var o;return!((o=we(s.id))!=null&&o.real)})?null:{stops:i,start:Number(e[2])*Fe+Number(e[3])*60+Number(e[4])}}const Tf=n=>n.lat!=null?`${n.lat},${n.lon}`:`${n.name} ${n.addr||""}`.trim();function p3(n){if(n.length<2)return"";const t=encodeURIComponent,e=n.slice(1,-1).map(i=>Tf(i.shop)).join("|");return`https://www.google.com/maps/dir/?api=1&origin=${t(Tf(n[0].shop))}&destination=${t(Tf(n.at(-1).shop))}${e?`&waypoints=${t(e)}`:""}`}const m3=[[720,"18:00"],[780,"19:00"],[840,"20:00"],[900,"21:00"],[960,"22:00"]],Na=Xl("tonight",{}),xn={from:Na.from,people:zh[Na.people]?Na.people:y0.people,drink:typeof Na.drink=="boolean"?Na.drink:y0.drink};let cn=[],Hs=[],Fo=null,ln=0,Dn=null;function va(){return gn[xn.from]||(xn.from=De.region.hub),xn.from}const M0=()=>(Dn==null?void 0:Dn.code)||"";function Rg(){Fo=null,Hs=[],Dn=null}function Af(n){const[t,e]=n.split("="),i=t==="people"?Number(e):t==="drink"?e==="1":e;xn[t]===i&&!Dn||(xn[t]=i,jl("tonight",{...xn}),Rg())}function g3(){Hs.push(...cn.map(t=>t.id)),Dn=null;const n=xc({...xn,from:va(),start:ln},{skip:Hs});n.length<cn.length?(Hs=[],Fo=null):cn=n}function v3(n){const t=Object.fromEntries(cn.map((i,s)=>[s,i.id]).filter(([i])=>i!==n)),e=xc({...xn,from:va(),start:ln},{skip:[...Hs,cn[n].id],keep:t,order:cn.map(i=>i.slot)});return e.length<cn.length?!1:(Hs.push(cn[n].id),Dn=null,cn=e,!0)}function x3(n){const t=d3(n);if(!t)return null;cn=t.stops,ln=t.start,Dn={start:ln,code:n},xn.from=we(cn[0].id).island;const e=ln%Fe,i=Math.floor(ln/Fe);return e<360?{baseDay:i-1,slider:e+1080}:{baseDay:i,slider:e-360}}function _3(n){if(Dn&&n.mow!==Dn.start&&(Dn=null),Dn)return Rl(cn,ln);ln=ft.live?Math.ceil(n.mow/5)*5%Hu:n.mow;let t=Fo==null?[]:Rl(cn,ln);const e=Fo==null?1/0:Math.abs(ln-Fo);return(!t.length||e>60||t.some(i=>i.state==="bad"))&&(cn=xc({...xn,from:va(),start:ln},{skip:Hs}),Fo=ln,t=Rl(cn,ln)),t}let Ve=[];const Pg=n=>n.m==null?`距離不明，先抓 ${n.mins} 分鐘`:n.mode==="walk"?`走路約 ${n.mins} 分・直線 ${Cu(n.m)}`:`搭車約 ${n.mins} 分・直線 ${Cu(n.m)}`,y3={walk:"🚶",ride:"🚕",unknown:"📍"};function b3(n){return n.shop.preview?'<span class="tn-st me">你的店</span>':n.state==="ok"?`<span class="tn-st ok">到店時${B(n.st.label)}</span>`:n.state==="unknown"?'<span class="tn-st meh">沒登記營業時間，先確認</span>':`<span class="tn-st bad">${n.st.open?`待不久：${B(n.st.label)}`:"到店時沒開"}</span>`}function Lg(n,{swap:t=!1}={}){return`<ol class="tn-stops">${n.map((e,i)=>{const s=e.shop,o=s.partner||s.adult?Uh(s):_n(s)==="bar"?'<i class="tag adult">18+</i>':"",a=`<span class="sic" style="background:${vc[s.cat]||"#eee"}">${di(s)}</span>
        <span class="tn-b"><span class="sname"><b class="snm">${B(s.name)}</b>${o}</span>
        <span class="smeta">${B([re(s.island),s.sub,s.addr].filter(Boolean).join(" · "))}</span>${b3(e)}</span>`;return`${e.leg?`<li class="tn-leg">${y3[e.leg.mode]} ${B(Pg(e.leg))}</li>`:""}
      <li class="tn-stop${s.preview?" mine":""}">
        <div class="tn-t"><b>${hi(e.at)}</b><small>${vs[e.slot].icon} ${vs[e.slot].label}</small></div>
        ${s.preview?`<div class="tn-card">${a}</div>`:`<button class="tn-card" data-go="shop:${s.id}">${a}</button>`}
        ${t?`<button class="tn-swap" data-act="tn-swap:${i}" aria-label="第 ${i+1} 站換一家">🔄<small>換一家</small></button>`:""}
      </li>`}).join("")}</ol>`}function M3(n){const t=e=>n.some(i=>_n(i.shop)===e);return[t("bar")&&"喝酒不開車，未滿 18 歲不能喝酒；飲酒過量有害健康。",(t("movie")||t("stage"))&&"電影、表演的場次沒有資料，先查場次再出發。",xn.people>=4&&"人多先打電話訂位，有沒有位子我們查不到。",n.some(e=>e.state==="unknown")&&"標「先確認」的店沒有登記營業時間，出發前先問。",n.some(e=>e.state==="bad")&&"有店到的時候沒開或快打烊，按「換一家」換掉那一站。"].filter(Boolean)}function S3(n){Ve=_3(n);const t=Object.keys(ls).filter(o=>Oe.some(a=>a.city===o)).map(o=>`<optgroup label="${ls[o].label||o}">${Oe.filter(a=>a.city===o).map(a=>`<option value="${a.id}"${va()===a.id?" selected":""}>${B(a.name)}</option>`).join("")}</optgroup>`).join(""),e=(o,a,r)=>`<button class="chip${o?" on":""}" data-act="${a}">${r}</button>`,i=M3(Ve),s=p3(Ve);return`
  ${Dn?'<p class="tn-shared">💌 朋友排好的攻略。想改哪一站，按「換一家」就會變成你的版本。</p>':""}
  <div class="tn-form">
    <label class="tn-row"><span>從哪出發</span><select data-tn-from>${t}</select></label>
    <div class="tn-row"><span>幾點出發</span><div class="chips pick">${e(ft.live,"tn-start:now","現在")}${m3.map(([o,a])=>e(!ft.live&&n.slider===o,`tn-start:${o}`,a)).join("")}</div></div>
    <div class="tn-row"><span>幾個人</span><div class="chips pick">${Object.entries(zh).map(([o,a])=>e(xn.people===Number(o),`tn-set:people=${o}`,a)).join("")}</div></div>
    <div class="tn-row"><span>喝酒嗎</span><div class="chips pick">${e(xn.drink,"tn-set:drink=1","🍻 喝一杯")}${e(!xn.drink,"tn-set:drink=0","🍰 不喝酒")}</div></div>
  </div>
  <section>
    <h3>🌃 ${B(ms(ln))} 出發 <small>${Ve.length?`${Ve.length} 站，約 ${hi(Ve.at(-1).leave)} 結束`:""}</small></h3>
    ${Ve.length?Lg(Ve,{swap:!0}):'<p class="empty">這個時間附近排不出行程，換個時間或換一座島出發試試。</p>'}
    ${Ve.length&&Ve.length<3?'<p class="hint">附近查不到適合的第三站，先排到這裡。</p>':""}
    ${Ve.length?`<div class="cta-row">
        <button class="btn primary big" data-act="tn-share">💌 揪朋友</button>
        ${s?`<a class="btn big" href="${B(s)}" target="_blank" rel="noopener">🗺 開路線</a>`:""}
        <button class="btn big" data-act="tn-again">🔄 整組換</button>
      </div>`:""}
    ${i.length?`<ul class="tn-notes">${i.map(o=>`<li>${o}</li>`).join("")}</ul>`:""}
  </section>
  <details class="explain">
    <summary>怎麼排出來的？</summary>
    <p>從出發的島和隔壁島的真實店家裡挑：到店時確定開著、而且待得夠久的優先，再看離上一站多近、這類店適不適合你們的人數（這是我們訂的一般原則）。喝完酒不排運動、泡湯和按摩。</p>
    <p>停留時間和交通時間是估的：吃飯、喝一杯各抓 75 分鐘，玩 90 分鐘，看電影和表演 2 小時。價位、評價、有沒有位子都沒有資料，所以沒算進去。沒有付費排名。</p>
  </details>
  <button class="link-btn guild-link" data-act="guild">🏮 你是娛樂場域的老闆？看看客人會怎麼走到你家 →</button>`}function w3(){return Ve.map((n,t)=>({from:t?Ve[t-1].shop.island:va(),to:n.shop.island,shop:n.shop.id,w:5-t,rank:t+1}))}function Dg(n,{title:t,sub:e,foot:i}){const a=document.createElement("canvas");a.width=1080,a.height=1350;const r=a.getContext("2d"),l=r.createLinearGradient(0,0,0,1350);l.addColorStop(0,"#1a1440"),l.addColorStop(.6,"#4a2a7a"),l.addColorStop(1,"#c2446e"),r.fillStyle=l,r.fillRect(0,0,1080,1350),r.globalAlpha=.12,r.strokeStyle="#ffd23f",r.lineWidth=3;for(let h=0;h<1470;h+=104)for(let d=h/104%2?60:0;d<1200;d+=120)Qs(r,d,h,56),r.stroke();r.globalAlpha=1,r.textBaseline="middle",r.textAlign="center",r.fillStyle="#e8412c",Qs(r,120,112,56),r.fill(),r.fillStyle="#fff",r.font=`900 58px ${Jt}`,r.fillText("呷",120,116),r.textAlign="left",r.font=`900 46px ${Jt}`,r.fillText(li.name,200,112),$e(r,t,70,250,940,78,40),r.fillStyle="#ffd23f",$e(r,e,72,326,936,36,22);const c=390,f=268;n.slice(0,3).forEach((h,d)=>{const g=c+d*f,v=!!h.shop.preview;sa(r,70,g,940,212,36),r.fillStyle=v?"#ffd23f":"#fffaf0",r.fill(),r.fillStyle="#e8412c",r.font=`900 60px ${Jt}`,r.fillText(hi(h.at),110,g+78),r.fillStyle="#6b5a4a",r.font=`800 32px ${Jt}`,r.fillText(`${vs[h.slot].icon} ${vs[h.slot].label}`,112,g+144),r.fillStyle="#1d2433",$e(r,h.shop.name,330,g+66,640,54,28),r.fillStyle="#4a5468",$e(r,[re(h.shop.island),h.shop.sub].filter(Boolean).join("・"),330,g+122,640,30,20),r.fillStyle=v?"#8a5a00":"#8a7a6a",$e(r,v?"你的店在這裡":h.state==="ok"?`到店時${h.st.label}`:h.state==="unknown"?"營業時間先確認":"到店時可能沒開",330,g+168,640,26,18);const m=n[d+1];m&&d<2&&(r.fillStyle="rgba(255,255,255,.92)",r.font=`700 26px ${Jt}`,r.fillText(`↓ ${Pg(m.leg)}`,112,g+241))}),r.textAlign="center",r.fillStyle="#fff",$e(r,i,1080/2,1238,940,30,20),r.fillStyle="rgba(255,255,255,.75)";const u=`${n.some(h=>h.shop.preview)?"前後是附近店家示意，不是商會成員・":""}${n.some(h=>_n(h.shop)==="bar")?"喝酒不開車，未滿 18 歲不能喝酒・":""}營業時間以店家公告為準`;return $e(r,u,1080/2,1290,940,24,18),a}function br(n,{heading:t,canvas:e,file:i,msg:s,link:o,lineText:a,note:r}){const l=e.toDataURL("image/png"),c=n.openModal(`
    <div class="share">
      <h2>${t}</h2>
      <img class="share-img" src="${l}" alt="${B(i)}"/>
      <div class="cta-row center">
        <button class="btn primary" data-copy>複製訊息</button>
        <a class="btn" target="_blank" rel="noopener" href="https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(o)}&text=${encodeURIComponent(a)}">LINE 分享</a>
        ${`<a class="btn" href="${l}" download="${B(i)}.png">⬇ 下載圖片</a>`}
      </div>
      <p class="sub small">${r}</p>
    </div>`,{cls:"wide"});c.el.querySelector("[data-copy]").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(s),n.toast("已複製，貼到群組吧！")}catch{c.el.querySelector(".copybox")||c.el.querySelector(".share").insertAdjacentHTML("beforeend",`<textarea class="copybox" readonly>${B(s)}</textarea>`)}})}function E3(n){if(!Ve.length)return;const t=re(Ve[0].shop.island),e=ys("tonight",h3(cn,ln)),i=ms(ln),s=`🌃 ${i} ${t}出發，一晚走 ${Ve.length} 家！
${Ve.map(o=>`${hi(o.at)} ${vs[o.slot].icon} ${o.shop.name}${o.shop.addr?`（${o.shop.addr}）`:""}${o.state==="unknown"?"※營業時間先確認":""}`).join(`
`)}
👉 路線在這：${e}`;br(n,{heading:"💌 揪朋友一起走",canvas:Dg(Ve,{title:`${t}，一晚走 ${Ve.length} 家`,sub:`${i} 出發・${zh[xn.people]}`,foot:"呷飽，然後呢？排一條你們的今晚攻略"}),file:`今晚攻略-${t}`,msg:s,link:e,lineText:`🌃 ${i} ${t}出發：${Ve.map(o=>o.shop.name).join(" → ")}`,note:"朋友點開連結，會看到一模一樣的三站和時間。"})}const Gn={name:"華娛樂",status:"籌備中",contact:{label:"到 Threads 找發起人聊",url:"https://www.threads.com/@paulweng_bicome"}},S0=[{icon:"🍽",name:"餐飲酒飲",eg:"餐廳、餐酒館、酒吧",map:!0,members:[]},{icon:"🎸",name:"音樂展演",eg:"Live House、展演空間",map:!0,members:[]},{icon:"🪩",name:"夜間娛樂場域",eg:"夜店、KTV、派對空間",map:!0,members:[]},{icon:"🎲",name:"休閒娛樂體驗",eg:"桌遊、電玩、密室、運動",map:!0,members:[]},{icon:"💆",name:"身心療癒",eg:"按摩、泡湯、瑜伽",map:!0,members:[]},{icon:"🔊",name:"產業供應鏈與硬體",eg:"燈光音響、設備、酒水",members:[]},{icon:"📣",name:"品牌影響力與內容",eg:"行銷、攝影、創作者",members:[]},{icon:"🤖",name:"AI 數位賦能",eg:"會員系統、數據、自動化",members:[]}],Jn={bar:{label:"酒吧、餐酒館",slot:"drink",cat:"bar",icon:"🍸"},live:{label:"Live House、展演",slot:"play",cat:"stage",icon:"🎸"},club:{label:"夜店、派對空間",slot:"play",cat:"stage",icon:"🪩"},ktv:{label:"KTV",slot:"play",cat:"ktv",icon:"🎤"},game:{label:"桌遊、電玩、密室",slot:"play",cat:"games",icon:"🎲"},relax:{label:"身心療癒",slot:"play",cat:"relax",icon:"💆"},food:{label:"餐廳",slot:"eat",cat:"meal",icon:"🍽"}},T3=[{icon:"🗺",name:"上地圖",text:"店家頁、營業時間、怎麼去",now:!0},{icon:"🌃",name:"排進今晚攻略",text:"客人排行程時有機會走到你家；照同一套規則排，不賣排名",now:!0},{icon:"📒",name:"華娛里程",text:"客人多走一家店，點數就更多",demo:!0},{icon:"📊",name:"場域月報",text:"這個月誰帶了幾個客人給你"}],A3=["bar","ktv","games","movie","stage","bath","sport"],Ig=5*Fe,us={name:"",venue:"bar",island:""};let xi=null;function C3(n){us[n.dataset.gd]=n.value}const zu=()=>gn[us.island]?us.island:De.region.hub;function R3(n){const t=e=>{const i=ji.filter(s=>s.island===n&&s[e]!=null).map(s=>s[e]).sort((s,o)=>s-o);return i[i.length>>1]??null};return{lat:t("lat"),lon:t("lon")}}function P3(){const n=Jn[us.venue],t={id:"preview",preview:!0,place:!0,kind:n.slot==="play"?"play":"eat",name:us.name.trim().slice(0,24)||"你的店",island:zu(),cat:n.cat,sub:n.label,icon:n.icon,addr:"",links:{},week:wh("24/7"),...R3(zu())},e=Ig+1140;xi=Rl(xc({from:t.island,people:4,drink:us.venue!=="relax",start:e},{mine:{shop:t,slot:n.slot}}),e)}function L3(){const n=ji.filter(a=>A3.includes(_n(a))),t=n.map(a=>ti(a,Ig+1320)),e=t.filter(a=>!a.unknown).length,i=t.filter(a=>a.open).length,s=(a,r,l)=>`<option value="${a}"${l?" selected":""}>${B(r)}</option>`,o=a=>`<li class="gd-cat${a.members.length?" has":""}"><span>${a.icon}</span><b>${B(a.name)}</b><small>${B(a.eg)}</small><em>${a.members.length?a.members.map(B).join("、"):"招募中"}</em></li>`;return`
  <section class="gd-hero">
    <p class="kicker">🏮 ${Gn.name}商會・${Gn.status}</p>
    <h2>一個客人，<br/>一晚走進三家店</h2>
    <p>吃飯、喝一杯、看表演、唱歌，本來就是同一群客人。${Gn.name}想把各自找客的娛樂場域串成一條路線，讓客人從別家走到你家，也從你家走到下一家。</p>
  </section>
  <section>
    <h3>🔦 客人晚上找得到你嗎？</h3>
    <div class="stats gd-stats">
      <div><b>${n.length}</b><span>${B(De.region.name)}娛樂場域</span></div>
      <div><b>${e}</b><span>查得到營業時間</span></div>
      <div><b>${i}</b><span>週五 22:00 確定有開</span></div>
    </div>
    <p class="hint">島上收錄的酒吧、KTV、電玩桌遊、電影、表演、泡湯、運動，不是全部的店；營業時間主要來自 OpenStreetMap（${$u}）。沒登記不代表沒開，是客人查不到。</p>
  </section>
  <section class="gd-try">
    <h3>🎬 把你的店放進一晚的行程</h3>
    <div class="gd-form">
      <label>店名<input type="text" data-gd="name" maxlength="24" placeholder="輸入你的店名" value="${B(us.name)}"/></label>
      <label>哪一種店<select data-gd="venue">${Object.entries(Jn).map(([a,r])=>s(a,r.label,us.venue===a)).join("")}</select></label>
      <label>在哪座島<select data-gd="island">${Oe.map(a=>s(a.id,a.name,zu()===a.id)).join("")}</select></label>
      <button class="btn primary wide" data-act="gd-try">看客人怎麼走到我家</button>
    </div>
    ${xi?`<div class="gd-result">
      <p class="gd-cap"><b>預覽</b>週五晚上 7 點，4 個人從${B(re(xi.find(a=>a.shop.preview).shop.island))}出發</p>
      ${Lg(xi)}
      <button class="btn wide" data-act="gd-share">🖼 存成圖片、分享</button>
      <p class="hint">這是試排：你的店還沒上地圖，位置先放在島中間；店名只留在這支手機或電腦裡。前後的店是從公開資料挑的附近店家，不代表它們加入了商會。</p>
    </div>`:""}
  </section>
  <button class="arc-banner night ml-banner" data-act="miles"><span class="ab-ic">✈️</span><span class="ab-b"><small>試玩版・規劃中</small><b>點亮中山北車：把你的店放上島</b><em>輸入店名就亮燈，看客人從別家飛過來</em></span><span class="ab-go">→</span></button>
  <section>
    <h3>🎁 加入後會有什麼</h3>
    <ul class="gd-perks">${T3.map(a=>`<li><span>${a.icon}</span><div><b>${B(a.name)}<i class="${a.now?"now":""}">${a.now?"現在就有":a.demo?"可試玩":"規劃中"}</i></b><small>${B(a.text)}</small></div></li>`).join("")}</ul>
  </section>
  <section>
    <h3>🧩 正在找這些夥伴</h3>
    <p class="gd-sub">客人會走進去的場域</p>
    <ul class="gd-cats">${S0.filter(a=>a.map).map(o).join("")}</ul>
    <p class="gd-sub">場域背後的夥伴</p>
    <ul class="gd-cats">${S0.filter(a=>!a.map).map(o).join("")}</ul>
  </section>
  <section class="gd-cta">
    <b>想一起把客人留在這座島？</b>
    <button class="btn primary big" data-act="miles:join">✍️ 我的店想加入</button>
    <a class="btn" href="${Gn.contact.url}" target="_blank" rel="noopener">${B(Gn.contact.label)} ↗</a>
    <button class="btn" data-act="tonight">先看客人端的今晚攻略</button>
  </section>`}function D3(n){if(!(xi!=null&&xi.length))return;const t=xi.find(s=>s.shop.preview).shop,e=ys("guild",De.region.id==="north"?"":De.region.id),i=`如果「${t.name}」排進客人的一晚：${xi.map(s=>s.shop.name).join(" → ")}`;br(n,{heading:"🖼 你的店，排進一晚的行程",canvas:Dg(xi,{title:`一晚三家，有一家是${t.name}`,sub:`預覽・週五晚上從${re(t.island)}出發`,foot:`${Gn.name}商會${Gn.status}，一起把客人串起來`}),file:`娛樂商會預覽-${t.name}`,msg:`${i}
👉 換你的店試試：${e}`,link:e,lineText:i,note:"圖上標「預覽」。連結會打開招募頁，對方可以換成自己的店名。"})}const _c=()=>({day:1,log:[],used:[],bonus:[],black:!1}),Oh=()=>({venues:mr.map(n=>({...n})),seq:0,flash:null,route:null,season:null,next:null,guest:_c()}),Ug=n=>new Set(n.log.filter(t=>n.day-t.day<ri.window).map(t=>t.id));function yc(n,t){if(n.log.some(s=>s.id===t&&s.day===n.day))return{ok:!1,points:0};const e=Ug(n);if(e.has(t))return{ok:!0,points:ri.again,again:!0};const i=e.size+1;return{ok:!0,points:ri.points[Math.min(i,ri.points.length)-1],nth:i}}function I3(n,t){const e=yc(n,t.id);return e.ok?{...n,log:[...n.log,{id:t.id,name:t.name,day:n.day,points:e.points,nth:e.nth||0}]}:n}const w0=n=>(n||[]).reduce((t,e)=>t+e.points,0),U3=n=>w0(n.log)+w0(n.bonus),kg=n=>U3(n)-n.used.reduce((t,e)=>t+e.cost,0),Fh=n=>new Set(n.log.map(t=>t.id)).size;function ir(n){if(n.black)return ta.find(e=>e.invite);const t=Fh(n);return ta.filter(e=>!e.invite&&t>=e.need).at(-1)}function k3(n){if(n.black)return null;const t=Fh(n),e=ta.find(i=>!i.invite&&t<i.need);return e?{...e,left:e.need-t}:null}function Ng(n,t){const e=s=>ta.findIndex(o=>o.id===s);if(t.tier&&e(ir(n).id)<e(t.tier))return{ok:!1,why:`${ta[e(t.tier)].name}以上`};const i=t.cost-kg(n);return i>0?{ok:!1,why:`還差 ${i} 點`}:{ok:!0}}function N3(n,t){const e=Ah.find(i=>i.id===t);return!e||!Ng(n,e).ok?n:{...n,used:[...n.used,{id:t,cost:e.cost,day:n.day}]}}function z3(n){const t=[];return n.log.forEach((e,i)=>{const s=n.log[i-1];s&&s.id!==e.id&&e.day-s.day<ri.window&&t.push({from:s.id,to:e.id})}),t}const $h=(n,t)=>(n.bonus||[]).some(e=>e.key===t),Ou=(n,t,e)=>({...n,bonus:[...n.bonus||[],{key:t,points:e}]}),Bh=(n,t)=>!!n.flash&&n.flash.venue===t&&n.flash.left>0&&!$h(n.guest,`flash${n.flash.id}`),zg=n=>!!n.route&&$h(n.guest,`route${n.route.id}`),Yl=n=>{var t;return((t=dc.find(e=>e.id===(n==null?void 0:n.season)))==null?void 0:t.route.bonus)||Bs.bonus};function Og(n){var e;const t=Ug(n.guest);return(((e=n.route)==null?void 0:e.stops)||[]).map(i=>({id:i,done:t.has(i)}))}function O3(n,t){const e=n.venues.find(r=>r.id===t);if(!e||!yc(n.guest,t).ok)return null;const i=Bh(n,t)?Gi.bonus:0;let s={...n,guest:I3(n.guest,e)};const o=s.guest.log.at(-1).points;i&&(s={...s,flash:{...n.flash,left:n.flash.left-1},guest:Ou(s.guest,`flash${n.flash.id}`,i)});const a=s.route&&!zg(s)&&Og(s).every(r=>r.done)?Yl(s.route):0;return a&&(s={...s,guest:Ou(s.guest,`route${s.route.id}`,a)}),{demo:s,base:o,flash:i,route:a}}function F3(n,{venue:t,slot:e,count:i}){return n.venues.some(s=>s.id===t)?{...n,seq:n.seq+1,flash:{id:n.seq+1,venue:t,slot:e,left:i,total:i}}:n}function Hh(n,{name:t,stops:e}){const i=[...new Set(e)].filter(s=>n.venues.some(o=>o.id===s));return i.length!==Bs.stops?n:{...n,seq:n.seq+1,route:{id:n.seq+1,name:String(t||"").trim().slice(0,16)||"今晚不回家",stops:i}}}function $3(n,{name:t,venue:e}){const i=String(t||"").trim().slice(0,24);if(!i)return{demo:n,error:"先輸入店名"};if(n.venues.some(c=>c.name===i))return{demo:n,error:"這家已經在上面了"};const s={id:`m${n.seq+1}`,name:i,venue:e,mine:!0},o=n.venues.findIndex(c=>!c.mine&&c.venue===e);if(o<0&&n.venues.length>=Tu)return{demo:n,error:`試玩最多放 ${Tu} 家`};const a=o<0?[...n.venues,s]:n.venues.map((c,f)=>f===o?s:c),r=o<0?null:n.venues[o].id,l=c=>c===r?s.id:c;return{demo:{...n,seq:n.seq+1,venues:a,guest:n.guest.log.some(c=>c.id===r)?_c():n.guest,flash:n.flash&&{...n.flash,venue:l(n.flash.venue)},route:n.route&&{...n.route,stops:n.route.stops.map(l)}},added:s}}function B3({stores:n,guests:t,pct:e,spend:i,cost:s}){const o=Math.round(t*e/100);return{each:o,total:o*n,sales:o*i,gifts:o*s}}function H3(n){var t,e,i;return!!n&&Array.isArray(n.venues)&&n.venues.length>0&&n.venues.every(s=>(s==null?void 0:s.id)&&typeof s.name=="string")&&Array.isArray((t=n.guest)==null?void 0:t.log)&&Array.isArray((e=n.guest)==null?void 0:e.used)&&Number.isInteger((i=n.guest)==null?void 0:i.day)&&Number.isInteger(n.seq)&&(!n.route||Array.isArray(n.route.stops))}const sr=n=>dc.find(t=>t.id===n)||null;function bc(n,t=new Date){const e=(s,o)=>new Date(s,Number(o.slice(0,2))-1,Number(o.slice(3))),i=new Date(t.getFullYear(),t.getMonth(),t.getDate());for(let s=i.getFullYear()-1;;s++){const o=e(s,n.from),a=e(n.to<n.from?s+1:s,n.to);if(a>=i)return{on:o<=i,days:Math.max(0,Math.round((o-i)/864e5)),year:a.getFullYear()}}}function Fg(n=new Date){const[t]=dc.map(e=>({s:e,days:bc(e,n).days})).sort((e,i)=>e.days-i.days);return t.days<=Ww?t.s:null}function V3(n,t){const e=[...n.venues].sort((o,a)=>+!!a.mine-+!!o.mine),i=t.route.stops.map(o=>{var a;return(a=e.find(r=>r.venue===o))==null?void 0:a.id}),s=Hh(n,{name:t.route.name,stops:i});return s===n?n:{...s,route:{...s.route,season:t.id}}}const Vh=n=>Math.min(he.seats,n.venues.filter(t=>t.mine).length),$g=n=>Vh(n)>=he.seats;function Bg(n,t){return $g(n)&&Ks.some(e=>e.id===t)?{...n,next:t}:n}function G3(n){return!n.next||$h(n.guest,"cross")?n:{...n,guest:Ou(n.guest,"cross",Ch.bonus)}}const E0={eat:[[18,3],[20,1.4],[22,.6],[24,1.6]],drink:[[18,.5],[20,1.6],[22,2.4],[24,1.4]],play:[[18,.7],[20,2],[22,2],[24,1]]},W3=(n,t)=>(E0[n]||E0.play).reduce((e,[i,s])=>t/60+6>=i?s:e,.5);function X3(n,t=7){const e=En(t);return{guests:Array.from({length:Fi.guests},()=>{const s=n.route&&e()<.3?n.route.stops:null,o=s?s.length:1+Math.floor(e()*3.4);let a=Fi.from+Math.floor(e()**1.3*240);const r=[];for(let l=0;l<o&&a<Fi.to-20;l++){const c=n.venues.filter(h=>!r.some(d=>d.id===h.id)),f=s?s[l]:c.length?Uo(c,h=>{var d,g;return W3((d=Jn[h.venue])==null?void 0:d.slot,a)*(((g=n.flash)==null?void 0:g.venue)===h.id?1.6:1)},e).id:null;if(!f)break;const u=Math.min(Fi.to,a+45+Math.floor(e()*55));r.push({id:f,from:a,to:u}),a=u+8}return r})}}function or(n,t){const e={},i={};let s=0,o=0;for(const a of n.guests){const r=a.filter(l=>l.from<=t);r.length&&s++,r.length>1&&o++,r.forEach((l,c)=>{if(t<l.to&&(e[l.id]=(e[l.id]||0)+1),c){const f=`${r[c-1].id}|${l.id}`;i[f]=(i[f]||0)+1}})}return{here:e,moves:i,out:s,multi:o}}const j3=(n,t,e)=>n.guests.flatMap(i=>i.slice(1).map((s,o)=>({from:i[o].id,to:s.id,at:s.from})).filter(s=>s.at>t&&s.at<=e)),q3=n=>btoa(String.fromCharCode(...new TextEncoder().encode(n))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),Y3=n=>new TextDecoder().decode(Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),t=>t.charCodeAt(0)));function Z3(n){const t=e=>n.venues.findIndex(i=>i.id===e);return q3(JSON.stringify([n.venues.map(e=>e.mine?[e.name,e.venue]:e.id),n.route?[n.route.name,n.route.stops.map(t),n.route.season||0]:0,n.season||0,n.next||0]))}function K3(n){try{const[t,e,i,s]=JSON.parse(Y3(n));if(!Array.isArray(t)||!t.length||t.length>Tu)return null;const o=t.map((r,l)=>{if(typeof r=="string")return{...mr.find(f=>f.id===r)};const c=String(r[0]||"").trim().slice(0,24);return c&&Object.hasOwn(Jn,r[1])?{id:`m${l+1}`,name:c,venue:r[1],mine:!0}:{}});if(o.some(r=>!r.id)||new Set(o.map(r=>r.id)).size!==o.length)return null;let a={...Oh(),venues:o,seq:o.length};if(Array.isArray(e)&&Array.isArray(e[1])){const r=Hh(a,{name:e[0],stops:e[1].map(l=>{var c;return(c=o[l])==null?void 0:c.id})});r!==a&&(a={...r,route:{...r.route,...sr(e[2])&&{season:e[2]}}})}return(i==="none"||sr(i))&&(a.season=i),Bg(a,s)}catch{return null}}const T0=n=>n.split("-").map(Number).join("/"),Hg=n=>`${T0(n.from)}–${T0(n.to)}`,A0=n=>{const t=(n+360)%1440;return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`},Cf=(n,t)=>{var e;return((e=n.venues.find(i=>i.id===t))==null?void 0:e.name)||""};function J3(n){const t=[...dc,{id:"none",icon:"🌙",name:"平常"}].map(s=>`<button class="chip${((n==null?void 0:n.id)||"none")===s.id?" on":""}" aria-pressed="${((n==null?void 0:n.id)||"none")===s.id}" data-act="ml-season:${s.id}">${s.icon} ${s.name}</button>`).join("");if(!n)return`<section class="ml-fest"><h3>🎨 島上過什麼節</h3><div class="chips pick">${t}</div><p class="hint">選一個節日，整座島跟著換裝。節日前一週會自動換。</p></section>`;const e=bc(n),i=e.on?"正在開航":e.days===1?"明天開航":`再 ${e.days} 天開航`;return`<section class="ml-fest f-${n.id}">
    <h3>🎨 島上過什麼節</h3>
    <div class="chips pick">${t}</div>
    <div class="ml-ltd"><small>${n.icon} 限定航線・只開 ${Hg(n)}</small><b>${n.route.name}</b>
      <p>${n.route.stops.map(s=>`<span>${Jn[s].icon} ${Jn[s].label}</span>`).join("<i>→</i>")}</p>
      <em>走完多 ${n.route.bonus} 點・${i}</em></div>
    <div class="cta-row">
      <button class="btn primary" data-act="ml-show">${n.icon} ${n.act}</button>
      <button class="btn" data-act="ml-festfly">✈️ 試飛限定航線</button>
    </div>
    <p class="hint">日期和點數是規劃中的例子。試飛會換掉目前的聯名航線。</p>
  </section>`}function Vg(n,t){var r;const e=or(t.sim,t.min),i=t.done?or(t.sim,Fi.to):e,s=Object.entries(e.here).sort((l,c)=>c[1]-l[1]).slice(0,3),o=Object.entries(i.moves).sort((l,c)=>c[1]-l[1]).slice(0,3),a=((r=s[0])==null?void 0:r[1])||1;return`<div class="stats gd-stats">
      <div><b>${t.done?"02:00":A0(t.min)}</b><span>${t.done?"一晚結束":"模擬時間"}</span></div>
      <div><b>${i.out}</b><span>位客人出門</span></div>
      <div><b>${i.multi}</b><span>位去了兩家以上</span></div>
    </div>
    <p class="ml-lb">${t.done?`最熱鬧的 ${A0(t.min)}，人在哪`:"現在人最多"}</p>
    <ul class="ml-heat">${s.map(([l,c])=>`<li><b>${B(Cf(n,l))}</b><i style="--w:${Math.round(c/a*100)}%"></i><em>${c} 人</em></li>`).join("")||"<li><b>還沒有人出門</b></li>"}</ul>
    <p class="ml-lb">最多人走的路</p>
    <ul class="ml-refs">${o.map(([l,c])=>{const[f,u]=l.split("|");return`<li><b>${B(Cf(n,f))}</b><i>→</i><b>${B(Cf(n,u))}</b><em>${c} 次</em></li>`}).join("")||"<li><b>還沒有人走到第二家</b></li>"}</ul>`}function Q3(n){const t=he.seats-Vh(n),e=Ks.find(s=>s.id===n.next);if(e)return`<section class="gd-try"><h3>🏝 下一座島：${e.icon} ${e.name}</h3>
      <p class="hint">${he.name}八家全亮，${e.name}開始招募。從${he.name}跨島走一趟，多 ${Ch.bonus} 點，一位客人一次。</p>
      <button class="btn primary wide" data-act="ml-cross">✈️ 客人跨島飛一趟</button></section>`;const i=$g(n);return`<section class="gd-try"><h3>${i?"🔓 選下一座島":"🔒 下一座島"}</h3>
    <p class="hint">${i?"八家全亮了，接下來開哪一座？":`再點亮 ${t} 家，就能開下一座島。`}</p>
    <div class="ml-next">${Ks.map(s=>`<button data-act="ml-next:${s.id}"${i?"":" disabled"}><span>${i?s.icon:"🔒"}</span><b>${s.name}</b></button>`).join("")}</div>
    ${i?"":'<button class="btn wide" data-act="ml-peek">▶ 先看解鎖那一刻</button>'}</section>`}function tT({demo:n,season:t,crowd:e,shared:i}){return`${J3(t)}
  <section class="gd-try">
    <h3>🌃 全島一起玩</h3>
    <button class="btn primary wide" data-act="ml-crowd">▶ ${e?"再播一次":`看 ${Fi.guests} 位客人玩一晚`}</button>
    <div class="ml-crowd">${e?Vg(n,e):""}</div>
    <p class="hint">這是電腦模擬的客人，不是真的人潮。有快閃票的店多一點人，三成客人照聯名航線走。</p>
  </section>
  ${Q3(n)}
  <button class="btn primary wide" data-act="ml-share">🔗 分享這座島，打開看到一樣的店</button>
  ${i?"":'<p class="hint">連結裡會有你點亮的店名、航線和節日。</p>'}`}const Gg={play:"客人怎麼玩",party:"全島活動",owner:"老闆怎麼玩",join:"我想加入"},C0=Xl("milesDemo",null);let vt=H3(C0)?C0:Oh(),Wn="play",Qn=0,oi=null;const ar={name:"",venue:"live"},oa={stores:6,guests:200,pct:10,spend:800,cost:100},fn={name:"",venue:"live",area:he.area,offer:Jm[0]},$n={venue:"",slot:Gi.slots[0],count:5},nn={name:"",stops:[]};let jn=null,Ue=null,aa=!1,rr=null,ra=!1,Zl=!1;const Fn=()=>!jn&&jl("milesDemo",vt),Mr=()=>vt.season==="none"?null:sr(vt.season)||Fg(),Va=n=>{vt={...vt,guest:n},Fn()},xs=n=>{var t;return((t=Jn[n.venue])==null?void 0:t.icon)||"🏮"},Wg=n=>Object.entries(Jn).map(([t,e])=>`<option value="${t}"${t===n?" selected":""}>${B(e.label)}</option>`).join(""),eT=()=>Wn==="play"||Wn==="party",nT=()=>jn?`#miles-i.${jn.code}`:`#miles${Wn==="play"?"":`-${Wn}`}`;function Fu(n=""){if(n.startsWith("i.")){const t=n.slice(2),e=K3(t);if(e){jn={code:t,own:(jn==null?void 0:jn.own)||vt},vt=e,Wn="party";return}}Wn=Gg[n]?n:"play"}let ui=null;const Xg={baseDay:5,slider:13.5*60};function iT(){De.region.id!==he.region||ui||(ui={baseDay:ft.baseDay,slider:ft.slider,live:ft.live},Ge({...Xg,live:!1}))}function sT(){var t;if(Qn++,(t=document.querySelector(".ml-count"))==null||t.remove(),Ue=null,aa=ra=Zl=!1,rr=null,!ui)return;const n=ui;ui=null,Ge(n)}const hs=n=>vt.venues.find(t=>t.id===n),lr=()=>Vh(vt),oT=n=>vt.guest.log.some(t=>t.id===n&&t.day===vt.guest.day),jg=n=>yc(vt.guest,n).points+(Bh(vt,n)?Gi.bonus:0);function Mc(n){var a;const t=n.neon;if(!t)return;const e=Mr(),i=Ks.find(r=>r.id===(rr||vt.next)),s=Ue&&or(Ue.sim,Ue.min).here,o=s&&Math.max(1,...Object.values(s));t.set({season:e&&{id:e.id,year:bc(e).year},dark:aa,next:i&&{...i,pos:n.fromPilot(i.id),note:"下一座島"},venues:vt.venues.map(r=>{var u;if(s){const h=s[r.id]||0;return{id:r.id,icon:xs(r),name:r.name,state:h?"busy":"off",heat:h/o,note:`${h&&h===o?"👑 ":""}${h} 人`}}const l=oT(r.id),c=((u=vt.flash)==null?void 0:u.venue)===r.id&&vt.flash.left>0,f=c?"hot":l?"been":r.mine?"lit":"off";return{id:r.id,icon:xs(r),name:r.name,state:f,note:`${c?`⚡ 剩 ${vt.flash.left}・`:""}${l?"來過了":`+${jg(r.id)}`}`}}),path:Ue?[]:vt.guest.log.map(r=>r.id),plan:((a=vt.route)==null?void 0:a.stops)||[]})}function aT(){const n=vt.guest,t=ir(n),e=k3(n),i=Fh(n),s=e?e.need:Math.max(i,6),o=e?`再去 ${e.left} 家不同的店，升${e.name}`:n.black?"會員老闆推薦的貴賓":"黑卡要由會員老闆推薦";return`<div class="ml-pass t-${t.id}">
    <div class="ml-top"><span>${Xi.name}<small>試玩</small></span><b>${t.name}</b></div>
    <div class="ml-num"><b>${Xn(kg(n))}</b><span>點可用</span></div>
    <div class="ml-dots" role="img" aria-label="去過 ${i} 家不同的店">${Array.from({length:s},(a,r)=>`<i class="${r<i?"on":""}"></i>`).join("")}</div>
    <p>去過 ${i} 家不同的店・${o}</p>
  </div>`}function rT(n){const t=yc(vt.guest,n.id),e=t.ok&&Bh(vt,n.id),i=t.ok?e?`⚡ 剩 ${vt.flash.left} 張`:t.again?"再來一次":`第 ${t.nth} 家`:"今天來過了";return`<button class="ml-v${n.mine?" mine":""}${e?" hot":""}${(oi==null?void 0:oi.id)===n.id?" hit":""}" data-act="ml-visit:${n.id}"${t.ok?"":" disabled"}>
    <span>${xs(n)}</span><b>${B(n.name)}</b><small>${i}</small><em>${t.ok?`+${jg(n.id)}`:`✓ +${(oi==null?void 0:oi.id)===n.id?oi.points:vt.guest.log.findLast(s=>s.id===n.id).points}`}</em></button>`}function lT(){const n=lr();return`<div class="ml-lamps"><b>點亮${he.name}</b><span role="img" aria-label="${he.seats} 家裡點亮了 ${n} 家">${Array.from({length:he.seats},(t,e)=>`<i class="${e<n?"on":""}"></i>`).join("")}</span><em>${n}／${he.seats} 家</em></div>`}function qg(){var e;if(!vt.route)return"";const n=Og(vt),t=zg(vt);return`<div class="ml-route${t?" done":""}"><small>${((e=sr(vt.route.season))==null?void 0:e.icon)||"✈️"} ${vt.route.season?"節日限定航線":"聯名航線"}</small><b>${B(vt.route.name)}</b>
    <p>${n.map(i=>{var s;return`<span class="${i.done?"on":""}">${i.done?"✓ ":""}${B(((s=hs(i.id))==null?void 0:s.name)||"")}</span>`}).join("<i>→</i>")}</p>
    <em>${t?`走完了，多拿 ${Yl(vt.route)} 點`:`三家走完，再多 ${Yl(vt.route)} 點`}</em></div>`}function cT(n){const t=Ng(vt.guest,n);return`<li class="${t.ok?"ok":""}"><span>${n.icon}</span><div><b>${B(n.name)}</b><small>${B(n.text)}</small></div>
    <button class="btn${t.ok?" primary":""}" data-act="ml-redeem:${n.id}"${t.ok?"":" disabled"}>${t.ok?`用 ${n.cost} 點換`:t.why}</button></li>`}function fT(){const n=vt.guest,t=ir(n).id==="gold";return`${aT()}
  ${t?'<button class="btn wide ml-black" data-act="ml-black">🖤 會員老闆推薦這位客人成為黑卡</button>':""}
  ${qg()}
  <section>
    <h3>📍 點島上的光柱或這裡，就是到店 <small>第 ${n.day} 天</small></h3>
    <div class="ml-vs">${vt.venues.map(rT).join("")}</div>
    <div class="cta-row ml-ctl">
      <button class="btn primary" data-act="ml-auto">▶ 示範一晚</button>
      <button class="btn" data-act="ml-day:1">隔天</button>
      <button class="btn" data-act="ml-day:7">過一週</button>
      <button class="btn" data-act="ml-reset">換客人</button>
    </div>
  </section>
  <section class="gd-try">
    <h3>💡 把你的店點亮</h3>
    <div class="gd-form">
      <label>店名<input type="text" data-ml="add.name" maxlength="24" placeholder="輸入店名，島上就亮起來" value="${B(ar.name)}"/></label>
      <label>哪一種店<select data-ml="add.venue">${Wg(ar.venue)}</select></label>
      <button class="btn primary ml-add" data-act="ml-add">點亮我的店</button>
    </div>
    ${vt.venues.some(e=>e.mine)?'<p class="hint">試玩點亮的店只存在這台裝置，不代表已加入商會。<button class="link-btn" data-act="ml-clear">全部熄燈，重新開始</button></p>':""}
  </section>
  <section>
    <h3>🎁 能換什麼 <small>示意，實際由會員店提供</small></h3>
    <ul class="ml-rw">${Ah.map(cT).join("")}</ul>
  </section>
  <details class="explain">
    <summary>點數怎麼算？</summary>
    <p>${ri.window} 天內去的第 1 家 ${ri.points[0]} 點、第 2 家 ${ri.points[1]} 點、第 3 家起每家 ${ri.points[2]} 點；去過的店改天再去 ${ri.again} 點，同一家一天算一次。快閃票多 ${Gi.bonus} 點，一人一張；聯名航線走完多 ${Bs.bonus} 點，節日限定航線和跨島另外算。</p>
    <p>等級看去過幾家不同的店：${ta.filter(e=>e.need).map(e=>`${e.name} ${e.need} 家`).join("、")}，換掉點數不會降級。黑卡由會員老闆推薦，不販售。</p>
    <p>點數只送不賣，也不能換現金；喝多少酒跟點數無關。以上是規劃中的規則，上線前可能調整。</p>
  </details>`}function Yg(){const n=B3(oa);return`<div class="stats gd-stats">
      <div><b>${Xn(n.each)}</b><span>每家每月多幾位別家帶來的客人</span></div>
      <div><b>$${Xn(n.sales)}</b><span>這些客人的消費</span></div>
      <div><b>$${Xn(n.gifts)}</b><span>要準備的獎品成本</span></div>
    </div>
    <p class="hint">${oa.stores} 家店合起來，一個月有 ${Xn(n.total)} 人次從一家走到另一家。</p>`}const za=(n,t,e,i,s,o)=>`<label class="ml-sl"><span>${t}<b data-ml-out="${n}">${Xn(oa[n])}${o}</b></span><input type="range" data-ml="est.${n}" data-unit="${o}" min="${e}" max="${i}" step="${s}" value="${oa[n]}" aria-label="${t}"/></label>`;function uT(){var a;const n=z3(vt.guest),t=r=>{var l,c;return((l=vt.venues.find(f=>f.id===r))==null?void 0:l.name)||((c=vt.guest.log.find(f=>f.id===r))==null?void 0:c.name)||""},e=new Map;for(const r of n)e.set(`${r.from}|${r.to}`,(e.get(`${r.from}|${r.to}`)||0)+1);const i=r=>vt.venues.map(l=>`<option value="${l.id}"${l.id===r?" selected":""}>${B(l.name)}</option>`).join(""),s=(r,l,c,f="")=>`<div class="chips pick">${r.map((u,h)=>`<button class="chip${u===c?" on":""}" aria-pressed="${u===c}" data-act="${l}:${h}">${u}${f}</button>`).join("")}</div>`,o=vt.flash;return hs($n.venue)||($n.venue=(vt.venues.find(r=>r.mine)||vt.venues[1]).id),nn.stops=nn.stops.filter(hs),`<section class="gd-try">
    <h3>⚡ 今天位子空，放一批快閃票</h3>
    <div class="gd-form">
      <label class="full">哪一家<select data-ml="flash.venue">${i($n.venue)}</select></label>
    </div>
    <p class="ml-lb">什麼時段</p>${s(Gi.slots,"ml-slot",$n.slot)}
    <p class="ml-lb">放幾張</p>${s(Gi.counts,"ml-count",$n.count," 張")}
    <button class="btn primary wide" data-act="ml-flash">⚡ 放出快閃票，島上發光</button>
    ${o?`<div class="ml-live"><b>${B(((a=hs(o.venue))==null?void 0:a.name)||"")}</b><small>${B(o.slot)}・每張多 ${Gi.bonus} 點</small><em>${o.left?`剩 ${o.left}／${o.total} 張`:`${o.total} 張換完了`}</em>
      ${o.left?'<button class="btn" data-act="ml-rush">▶ 模擬客人來換</button>':""}</div>`:""}
  </section>
  <section class="gd-try">
    <h3>✈️ 找兩家店，合推一條航線</h3>
    <p class="ml-lb">照順序點三家</p>
    <div class="chips pick">${vt.venues.map(r=>{const l=nn.stops.indexOf(r.id);return`<button class="chip${l>=0?" on":""}" aria-pressed="${l>=0}" data-act="ml-stop:${r.id}">${l>=0?`${l+1} `:""}${xs(r)} ${B(r.name)}</button>`}).join("")}</div>
    <div class="gd-form"><label class="full">航線名稱<input type="text" data-ml="route.name" maxlength="16" placeholder="例如：下班不回家" value="${B(nn.name)}"/></label></div>
    <button class="btn primary wide" data-act="ml-route"${nn.stops.length===Bs.stops?"":" disabled"}>${nn.stops.length===Bs.stops?"✈️ 開航":`再選 ${Bs.stops-nn.stops.length} 家`}</button>
    ${vt.route?`${qg()}<div class="cta-row"><button class="btn primary" data-act="ml-auto">▶ 看客人飛一趟</button><button class="btn" data-act="ml-poster">🖼 航線海報</button></div>`:""}
  </section>
  <section>
    <h3>🤝 誰把客人帶給誰</h3>
    ${e.size?`<ul class="ml-refs">${[...e].map(([r,l])=>{const[c,f]=r.split("|");return`<li><b>${B(t(c))}</b><i>→</i><b>${B(t(f))}</b><em>${l} 次</em></li>`}).join("")}</ul>
      <p class="hint">這是剛才試玩的那位客人走出來的。正式版每家店只看得到人數，看不到別家的客人名單。</p>`:'<p class="empty">先到「客人怎麼玩」點兩家店，這裡就會出現帶客紀錄。<br/><button class="btn primary" data-act="ml-auto">▶ 自動示範一晚</button></p>'}
  </section>
  <section class="gd-try">
    <h3>🧮 換成你的數字算算看</h3>
    ${za("stores","一起參加的店",3,30,1," 家")}
    ${za("guests","每家每月客人",50,3e3,50," 位")}
    ${za("pct","會走去另一家的比例",1,40,1,"%")}
    ${za("spend","一位客人平均消費",100,5e3,100," 元")}
    ${za("cost","一份獎品的成本",0,1e3,50," 元")}
    <div class="ml-est">${Yg()}</div>
    <p class="hint">預設數字是舉例，不是預測。算法假設每家條件一樣、客人平均分到其他店，而且每人都換一份獎。</p>
  </section>
  <button class="btn primary wide" data-act="ml-tab:join">我的店也想參加 →</button>`}const Gh=()=>{var n;return`我想加入${Gn.name}！
店名／公司：${fn.name.trim()||"（請填）"}
類型：${((n=Jn[fn.venue])==null?void 0:n.label)||"產業夥伴（供應鏈、行銷、數位）"}
地點：${fn.area.trim()||"（請填）"}
想先提供：${fn.offer}`};function hT(){return`<section>
    <h3>🛫 ${he.name}首航，找 ${he.seats} 種店</h3>
    <ul class="ml-seats">${mr.map((n,t)=>`<li><button class="${fn.seat===n.id?"on":""}" data-act="ml-seat:${n.id}"><i>${t+1}</i><span>${xs(n)}</span><b>${B(n.name.replace("示範","").trim())}</b><small>建議出：${B(n.offer)}</small></button></li>`).join("")}</ul>
    <p class="hint">席位都還在招募。點一個，下面的訊息會幫你填好；店在別區也可以先報名。</p>
  </section>
  <section class="gd-try" id="ml-form">
    <h3>✍️ 三十秒寫好加入訊息</h3>
    <div class="gd-form">
      <label>店名或公司<input type="text" data-ml="join.name" maxlength="24" placeholder="你的店名或公司" value="${B(fn.name)}"/></label>
      <label>類型<select data-ml="join.venue">${Wg(fn.venue)}<option value="partner"${fn.venue==="partner"?" selected":""}>產業夥伴（供應鏈、行銷、數位）</option></select></label>
      <label>在哪裡<input type="text" data-ml="join.area" maxlength="20" placeholder="例如：台北中山" value="${B(fn.area)}"/></label>
      <label class="full">願意先提供<select data-ml="join.offer">${Jm.map(n=>`<option${n===fn.offer?" selected":""}>${B(n)}</option>`).join("")}</select></label>
    </div>
    <pre class="ml-msg">${B(Gh())}</pre>
    <div class="cta-row">
      <button class="btn primary big" data-act="ml-copy">① 複製訊息</button>
      <a class="btn big" href="${Gn.contact.url}" target="_blank" rel="noopener">② 到 Threads 私訊發起人 ↗</a>
    </div>
    <p class="hint">這裡不會送出或保存你填的資料，要自己貼到私訊。</p>
  </section>
  <button class="btn wide" data-act="ml-card">🎟 做一張邀請卡，找朋友的店一起來</button>`}function dT(){return`
  <p class="kicker">✈️ ${Xi.status}</p>
  ${lT()}
  <div class="ml-tabs" role="tablist">${Object.entries(Gg).map(([n,t])=>`<button role="tab" aria-selected="${n===Wn}" class="${n===Wn?"on":""}" data-act="ml-tab:${n}">${t}</button>`).join("")}</div>
  ${De.region.id===he.region?"":`<button class="btn wide ml-north" data-act="ml-north">🏝 到${he.name}島，看店家亮起來</button>`}
  ${jn?'<div class="ml-shared"><p>👀 這是別人分享的試玩島，店名是對方輸入的，不代表已加入商會。</p><div class="cta-row"><button class="btn" data-act="ml-mine">回到我的島</button><button class="btn" data-act="ml-keep">存成我的島</button></div></div>':""}
  ${Wn==="party"?tT({demo:vt,season:Mr(),crowd:Ue,shared:jn}):Wn==="owner"?uT():Wn==="join"?hT():fT()}
  <button class="link-btn guild-link" data-act="guild">🏮 回到${Gn.name}商會介紹 →</button>`}function pT(n,t){const[e,i]=n.dataset.ml.split(".");e==="est"?(oa[i]=Number(n.value),t.querySelector(`[data-ml-out="${i}"]`).textContent=`${Xn(oa[i])}${n.dataset.unit}`,t.querySelector(".ml-est").innerHTML=Yg()):e==="add"?ar[i]=n.value:e==="flash"?$n[i]=n.value:e==="route"?nn[i]=n.value:(fn[i]=n.value,t.querySelector(".ml-msg").textContent=Gh())}function Zg(n,t){const e=ir(vt.guest).id,i=O3(vt,n);if(!i)return;vt=i.demo,Fn(),oi={id:n,points:i.base+i.flash},i.flash&&t.toast(`⚡ 用掉一張快閃票，多 ${i.flash} 點`);const s=ir(vt.guest);s.id!==e&&t.toast(`🎉 升等「${s.name}」：${s.perk}`,"badge"),i.route&&t.toast(`✈️ 走完「${vt.route.name}」，多 ${i.route} 點`,"badge"),(s.id!==e||i.route)&&cr(t)}function cr(n,t){n.world.neon?n.world.neon.fireworks(t):n.confetti()}function R0(n,t){var s;const e=++Qn;Wn="play",Va(_c()),oi=null,n.showIsland(),t(!0);let i=(s=vt.route)==null?void 0:s.stops.map(hs).filter(Boolean);if(!(i!=null&&i.length)){const o=new Set,a=[...vt.venues].sort((l,c)=>+!!c.mine-+!!l.mine),r={eat:0,drink:1,play:2};i=a.filter(l=>!o.has(l.venue)&&o.add(l.venue)).slice(0,3),i.sort((l,c)=>{var f,u;return(r[(f=Jn[l.venue])==null?void 0:f.slot]??3)-(r[(u=Jn[c.venue])==null?void 0:u.slot]??3)})}i.forEach((o,a)=>setTimeout(()=>{e===Qn&&(ui&&Ge({slider:(13+a*1.5)*60}),Zg(o.id,n),t())},1300+a*2100))}function mT(n,t){const e=++Qn;n.showIsland();const i=()=>{var s;e!==Qn||!((s=vt.flash)!=null&&s.left)||(vt={...vt,flash:{...vt.flash,left:vt.flash.left-1}},Fn(),cr(n,vt.flash.venue),vt.flash.left||n.toast(`⚡ ${vt.flash.total} 張換完了`,"badge"),t(),setTimeout(i,650))};setTimeout(i,700)}function gT(n,t){const e=Mr();if(!e)return;const i=++Qn,s=e.done.replace("{year}",bc(e).year);n.showIsland(),aa=!0,ui&&e.id==="newyear"&&(ra=!0,Ge({slider:1079})),t();const o=document.createElement("div");o.className="ml-count",o.setAttribute("role","status"),document.body.append(o);let a=e.show;const r=()=>{if(i===Qn){if(a>0){o.innerHTML=`<b>${a--}</b>`,setTimeout(r,1e3);return}aa=!1,ra&&Ge({slider:1080}),o.classList.add("done"),o.innerHTML=`<strong>${s}</strong>`,Mc(n.world),n.world.neon?n.world.neon.fireworks(null,3):n.confetti(),setTimeout(()=>o.remove(),4200)}};r()}function vT(n,t){var a;const e=++Qn;Ue={sim:X3(vt),min:Fi.from,done:!1},ra=!!ui,n.showIsland(),t(),(a=document.querySelector(".ml-crowd"))==null||a.closest("section").scrollIntoView({behavior:"smooth",block:"start"});let i={min:Ue.min,n:0};const s=()=>{const r=document.querySelector(".ml-crowd");r&&(r.innerHTML=Vg(vt,Ue)),Mc(n.world)},o=()=>{if(e!==Qn)return;const r=Ue.min;Ue.min=r+10,j3(Ue.sim,r,Ue.min).forEach((c,f)=>{var u;return(u=n.world.neon)==null?void 0:u.hop(c.from,c.to,f*.12)});const l=Object.values(or(Ue.sim,Ue.min).here).reduce((c,f)=>c+f,0);if(l>i.n&&(i={min:Ue.min,n:l}),Ue.min>=Fi.to){Object.assign(Ue,{min:i.min,done:!0}),ui&&Ge({slider:i.min}),t();const c=or(Ue.sim,Fi.to);n.toast(`🌃 模擬一晚：${c.out} 位客人，${c.multi} 位去了兩家以上`,"badge"),cr(n);return}ui&&Ue.min%30===0&&Ge({slider:Ue.min}),s(),setTimeout(o,360)};setTimeout(o,900)}function Rf(n,t,e,i){if(!n.world.neon)return n.toast(`先到${he.name}島`);const s=++Qn,o=Ks.find(r=>r.id===e);rr=e,Zl=!0,n.showIsland(),t(),n.world.focusPair(e);const a=(r,l)=>setTimeout(()=>s===Qn&&r(),l);a(()=>n.world.neon.flyNext(),1700),a(()=>{const r=i?G3(vt):vt,l=r!==vt;vt=r,Fn(),t(),n.toast(l?`✈️ 跨島到${o.name}，多 ${Ch.bonus} 點`:i?`✈️ 飛到${o.name}了，跨島點數一位客人一次`:`${o.icon} 八家全亮，就能開${o.name}`,"badge")},4200),a(()=>Kg(n),7200)}function Kg(n){var e;const t=Ue||aa||rr;(e=document.querySelector(".ml-count"))==null||e.remove(),Ue=null,aa=!1,rr=null,ra&&ui&&Ge({slider:Xg.slider}),ra=!1,Zl&&(n.world.neon.flyBack(),n.world.focusPilot()),Zl=!1,t&&Mc(n.world)}function xT(n,t,e,i){var s,o,a,r;if(Qn++,oi=null,Kg(e),n==="ml-show")return gT(e,i);if(n==="ml-crowd")return vT(e,i);if(n==="ml-peek")return Rf(e,i,Ks[0].id,!1);if(n==="ml-cross")return Rf(e,i,vt.next,!0);if(n==="ml-share")return wT(e);if(n==="ml-next")return vt=Bg(vt,t),Fn(),e.toast(`🔓 下一座島：${(s=Ks.find(l=>l.id===vt.next))==null?void 0:s.name}`,"badge"),Rf(e,i,vt.next,!0);if(n==="ml-festfly")return vt=V3(vt,Mr()),Fn(),R0(e,i);if(n==="ml-auto")return R0(e,i);if(n==="ml-rush")return mT(e,i);if(n==="ml-north")return location.reload();if(n==="ml-tab"){Fu(t),i(!0);return}if(n==="ml-copy"){if(!fn.name.trim()||!fn.area.trim())return e.toast("先填店名和地點");(o=navigator.clipboard)==null||o.writeText(Gh()).then(()=>e.toast("已複製，到 Threads 私訊貼上"),()=>e.toast("這個瀏覽器不能自動複製，請長按上面的文字"));return}if(n==="ml-card")return yT(e);if(n==="ml-poster")return MT(e);if(n==="ml-visit")Zg(t,e);else if(n==="ml-season")vt={...vt,season:t===(((a=Fg())==null?void 0:a.id)||"none")?null:t},Fn();else if(n==="ml-mine"||n==="ml-keep"){if(!jn)return;n==="ml-mine"&&(vt=jn.own),jn=null,Fn(),n==="ml-keep"&&e.toast("已存成你的島")}else if(n==="ml-day")Va({...vt.guest,day:vt.guest.day+Number(t)});else if(n==="ml-reset")Va(_c());else if(n==="ml-slot")$n.slot=Gi.slots[t];else if(n==="ml-count")$n.count=Gi.counts[t];else if(n==="ml-flash"){vt=F3(vt,$n),Fn(),e.showIsland(),i(),cr(e,$n.venue),e.toast(`⚡ ${hs($n.venue).name} 放出 ${$n.count} 張快閃票`);return}else if(n==="ml-stop")if(nn.stops.includes(t))nn.stops=nn.stops.filter(l=>l!==t);else if(nn.stops.length<Bs.stops)nn.stops=[...nn.stops,t];else return e.toast("一條航線三家，先取消一家");else if(n==="ml-route")vt=Hh(vt,nn),Fn(),nn.name="",nn.stops=[],e.toast(`✈️ 「${vt.route.name}」開航`);else if(n==="ml-seat"){const l=mr.find(c=>c.id===t);if(!l)return;Object.assign(fn,{seat:l.id,venue:l.venue,offer:l.offer,area:fn.area||he.area}),i(),(r=document.getElementById("ml-form"))==null||r.scrollIntoView({behavior:"smooth",block:"start"});return}else if(n==="ml-clear")vt=Oh(),Fn();else if(n==="ml-add"){const l=$3(vt,ar);if(l.error)return e.toast(l.error);const c=lr()<he.seats;vt=l.demo,ar.name="",Fn(),oi=l.added,e.showIsland(),i(!0);const f=c&&lr()===he.seats;cr(e,f?null:l.added.id),e.toast(f?`🎆 ${he.seats} 家全亮，${he.name}準備首航`:`💡 「${l.added.name}」亮了`,f?"badge":void 0);return}else if(n==="ml-black")Va({...vt.guest,black:!0}),e.confetti(),e.openModal(`<div class="ml-reveal black"><small>${Xi.name}</small><b>黑卡</b><p>不販售，只有會員老闆能推薦。</p></div>`);else if(n==="ml-redeem"){const l=Ah.find(u=>u.id===t),c=N3(vt.guest,t);if(!l||c===vt.guest)return;Va(c),e.confetti();let f="";if(t==="mystery"){const u=new Set(c.log.map(v=>v.id)),h=vt.venues.filter(v=>!u.has(v.id)),d=h.length?h:vt.venues,g=d[Math.floor(Math.random()*d.length)];f=`<p class="to">今晚飛往<br/><strong>${xs(g)} ${B(g.name)}</strong></p>`}e.openModal(`<div class="ml-reveal"><small>${Xi.name}・試玩兌換</small><span>${l.icon}</span><b>${B(l.name)}</b>${f||`<p>${B(l.text)}</p>`}<p class="fine">示範畫面，不能到店使用</p></div>`)}i()}function Wh(n,t,e){const o=document.createElement("canvas");o.width=1080,o.height=1350;const a=o.getContext("2d"),r=a.createLinearGradient(0,0,1080,1350);return r.addColorStop(0,"#14102e"),r.addColorStop(.6,"#3f2468"),r.addColorStop(1,"#a83a66"),a.fillStyle=r,a.fillRect(0,0,1080,1350),a.textBaseline="middle",a.textAlign="center",a.fillStyle="#e8412c",Qs(a,120,112,56),a.fill(),a.fillStyle="#fff",a.font=`900 58px ${Jt}`,a.fillText("呷",120,116),a.textAlign="left",a.font=`900 46px ${Jt}`,a.fillText(li.name,200,112),$e(a,n,70,262,940,72,40),a.fillStyle="#ffd23f",$e(a,t,72,338,936,38,24),sa(a,70,420,940,660,44),a.fillStyle="#fffaf0",a.fill(),sa(a,70,420,940,120,44),a.fillStyle="#e8412c",a.fill(),a.fillRect(70,490,940,50),a.fillStyle="#fff",a.font=`900 42px ${Jt}`,$e(a,e,116,482,848,42,26),{c:o,ctx:a,W:1080}}function Xh(n,t,e,i){n.textAlign="center",n.fillStyle="#fff",$e(n,e,t/2,1172,t-140,40,24),n.fillStyle="rgba(255,255,255,.75)",$e(n,i,t/2,1262,t-140,26,18)}function _T(n){const{c:t,ctx:e,W:i}=Wh(`一起點亮${he.name}`,`${Gn.name}商會${Gn.status}，首航找 ${he.seats} 種店`,`✈ ${Xi.name}・邀請登機`);return e.fillStyle="#8a7a6a",e.font=`800 30px ${Jt}`,e.fillText("邀請人",116,600),e.fillStyle="#1d2433",$e(e,n,116,668,i-232,72,36),e.strokeStyle="#d9cdb8",e.lineWidth=4,e.setLineDash([14,12]),e.beginPath(),e.moveTo(100,744),e.lineTo(i-100,744),e.stroke(),e.setLineDash([]),ri.points.forEach((s,o)=>{const a=116+o*290;e.fillStyle="#8a7a6a",e.font=`800 30px ${Jt}`,e.fillText(`第 ${o+1} 家`,a,806),e.fillStyle="#e8412c",e.font=`900 72px ${Jt}`,e.fillText(`+${s}`,a,874)}),e.fillStyle="#1d2433",$e(e,"客人多走一家店，點數就更多；",116,966,i-232,38,24),$e(e,"各店用離峰空位當獎品，互相帶客。",116,1020,i-232,38,24),Xh(e,i,"打開連結，把你的店名放進去，看島亮起來","規劃中的試玩版，規則和獎品上線前可能調整"),t}function yT(n){const t=fn.name.trim();if(!t)return n.toast("先在上面填店名或公司，會寫在卡片上");const e=ys("miles"),i=`${t}邀你一起玩「${Xi.name}」：客人多走一家店，大家都多一位客人。`;br(n,{heading:"🎟 邀請朋友的店一起來",canvas:_T(t),file:`${Xi.name}邀請卡`,msg:`${i}
👉 放上你的店名試玩：${e}`,link:e,lineText:i,note:"卡片上的邀請人，用的是你填的店名或公司。"})}function bT(){const n=sr(vt.route.season),{c:t,ctx:e,W:i}=Wh(`${n?`${n.icon} `:""}${vt.route.name}`,n?`${he.name}・${n.name}限定，只開 ${Hg(n)}`:`${he.name}・三家店合推的一晚`,`✈ ${Xi.name}・${n?"節日限定航線":"聯名航線"}`),s=vt.route.stops.map(hs);s.forEach((a,r)=>{const l=630+r*128;r&&(e.fillStyle="#d9cdb8",e.fillRect(149,l-86,6,44)),e.beginPath(),e.arc(152,l,40,0,Math.PI*2),e.fillStyle="#ffe9b0",e.fill(),e.textAlign="center",e.fillStyle="#1d2433",e.font=`40px ${Jt}`,e.fillText(xs(a),152,l+3),e.textAlign="left",$e(e,a.name,220,l,i-336,52,28)}),e.fillStyle="#e8412c",$e(e,`三家走完，再多 ${Yl(vt.route)} 點`,116,1022,i-232,40,24);const o=s.some(a=>{var r;return((r=Jn[a.venue])==null?void 0:r.slot)==="drink"||a.venue==="club"});return Xh(e,i,"你也來組一條航線",`${o?"喝酒不開車，未滿 18 歲不能喝酒・":""}試玩示意，店家與獎品以正式公告為準`),t}function MT(n){if(!vt.route)return;const t=vt.route.stops.map(s=>hs(s).name).join(" → "),e=ys("miles"),i=`✈️ 聯名航線「${vt.route.name}」試玩：${t}`;br(n,{heading:"🖼 聯名航線海報",canvas:bT(),file:`聯名航線-${vt.route.name}`,msg:`${i}
👉 換你組一條：${e}`,link:e,lineText:i,note:"這是試玩示意圖。要用真的店名對外發布，先取得那幾家店同意。"})}function ST(n){const t=Mr(),{c:e,ctx:i,W:s}=Wh(`${t?`${t.icon} `:""}${he.name}亮了 ${lr()} 家`,"打開連結，看同一座島",`✈ ${Xi.name}・一起玩這座島`);return n.slice(0,5).forEach((o,a)=>{const r=612+a*88;i.textAlign="center",i.fillStyle="#1d2433",i.font=`46px ${Jt}`,i.fillText(xs(o),146,r+3),i.textAlign="left",$e(i,o.name,206,r,s-330,46,26)}),n.length>5&&(i.fillStyle="#e8412c",$e(i,`還有 ${n.length-5} 家在島上`,116,1040,s-232,34,22)),Xh(i,s,"把你的店也點亮","試玩示意，不代表店家已加入商會"),e}function wT(n){const t=vt.venues.filter(s=>s.mine);if(!t.length)return n.toast("先到「客人怎麼玩」點亮一家店");const e=ys("miles",`i.${Z3(vt)}`),i=`${he.name}島亮了 ${lr()} 家，一起來玩（試玩版）`;br(n,{heading:"🔗 分享這座島",canvas:ST(t),file:`${he.name}島`,msg:`${i}
👉 ${e}`,link:e,lineText:i,note:"拿到連結的人都看得到這些店名；對方改了，不會動到你的島。要用真的店名對外發布，先取得那幾家店同意。"})}const ET=[1,2,3,4,5,6,0],TT=["日","一","二","三","四","五","六"],AT=[[90,"早餐"],[360,"午餐"],[540,"下午茶"],[750,"晚餐"],[1020,"宵夜"],[1230,"深夜"]],CT={overview:`${De.region.area}總覽`,arc:"呷飽航路",finder:"幫我挑",flows:"大家的足跡",passport:"我的護照",event:"活動島",tonight:"今晚攻略",guild:"華娛樂商會",miles:"華娛里程"};function RT({stage:n,world:t}){const e=document.getElementById("ui"),i=Object.keys(ls).filter(L=>ls[L].dot&&Oe.some(M=>M.city===L)).map(L=>ls[L]);e.innerHTML=`
  <header class="topbar">
    <button class="brand" data-act="home" aria-label="回到總覽">
      <span class="logo"><b>呷</b></span>
      <span class="bt"><b>${li.name}</b><small>${De.region.tag}</small></span>
    </button>
    <button class="region-chip" data-act="regions" title="換一區逛逛" aria-label="目前在${De.region.name}，換一區逛逛"><span>📍</span><b>${De.region.name}</b><i>▾</i></button>
    <span class="slogan">${li.slogan}</span>
    <div class="tb-right">
      <button class="clock" data-act="live" title="回到現在時間"><i class="live-dot"></i><b class="ck-time">--:--</b><small class="ck-day"></small></button>
      <button class="wx" data-act="rain" title="切換晴天／下雨"><span class="wx-ic">☀️</span><small class="wx-tx">晴天</small></button>
    </div>
  </header>
  <nav class="dock" aria-label="主要功能">
    <button class="dk primary" data-act="finder"><span>🎯</span>幫我挑</button>
    <button class="dk" data-act="tonight"><span>🌃</span>今晚</button>
    <button class="dk" data-act="dice"><span>🎲</span>擲骰</button>
    <button class="dk" data-act="poe"><span>🙏</span>擲筊</button>
    <button class="dk" data-act="flows"><span>🧭</span>足跡</button>
    <button class="dk" data-act="passport"><span>📒</span>護照<em class="dk-n" hidden>0</em></button>
  </nav>
  <aside class="panel" aria-label="資訊面板">
    <div class="grab" data-act="sheet" aria-label="拉開或收起"><i></i></div>
    <div class="ph">
      <button class="ph-back" data-act="back" aria-label="上一頁">‹</button>
      <div class="ph-title"></div>
      <button class="ph-fold" data-act="fold" aria-label="收起面板" title="收起面板">⟨</button>
    </div>
    <div class="pb"></div>
  </aside>
  <button class="unfold" data-act="fold" title="打開面板">⟩</button>
  <div class="timebar">
    <div class="tb-row">
      <div class="days">${ET.map(L=>`<button data-act="day:${L}" data-day="${L}">${TT[L]}</button>`).join("")}</div>
      <div class="tb-now"><b class="tb-time"></b><span class="tb-period"></span></div>
      <div class="tb-btns">
        <button class="tb-play" data-act="play" title="縮時播放一天">▶</button>
        <button class="tb-live" data-act="live" title="回到現在">現在</button>
      </div>
    </div>
    <div class="tb-track">
      <input class="tb-range" type="range" min="0" max="1439" step="5" aria-label="一天中的時間"/>
      <div class="tb-ticks">${AT.map(([L,M])=>`<span style="left:${L/1439*100}%">${M}</span>`).join("")}</div>
    </div>
  </div>
  <div class="maplegend">
    <b>地圖怎麼看</b>
    <span><i class="arc"></i>光弧＝此刻的人流</span>
    <span><i class="dot" style="background:#ff6b5b"></i><i class="dot" style="background:#ffcf3f"></i><i class="dot" style="background:#a78bfa"></i><i class="dot" style="background:#38bdf8"></i>光點顏色＝怎麼找到店</span>
    <span>${i.map(L=>`<i class="dot" style="background:${L.dot}"></i>`).join("")}名牌圓點＝${i.map(L=>L.short).join("、")}</span>
  </div>
  <div class="toasts" aria-live="polite"></div>
  <div class="modal-root"></div>`;const s=ge(".panel",e),o=ge(".pb",e),a=ge(".ph-title",e),r=ge(".timebar",e),l=ge(".tb-range",e),c=ge(".toasts",e),f=ge(".modal-root",e),u=matchMedia("(max-width: 760px)"),h=()=>u.matches;let d="peek";function g(){document.body.classList.toggle("is-mobile",h()),h()?(r.parentElement!==s&&s.insertBefore(r,o),_(d,!1)):(r.parentElement!==e&&e.insertBefore(r,ge(".maplegend",e)),s.style.transform=""),requestAnimationFrame(m)}let v=!1;function m(){const L=h(),M=Math.max(ge(".topbar",e).getBoundingClientRect().bottom,L?ge(".dock",e).getBoundingClientRect().bottom:0)+4;let x=0,k;L?k=Math.max(0,Math.min(innerHeight*.6,innerHeight-s.getBoundingClientRect().top)):(x=s.classList.contains("folded")?0:s.getBoundingClientRect().right,k=Math.max(0,innerHeight-r.getBoundingClientRect().top)),(n.setInsets(x,k,M)||!v)&&t.refit(!v),v=!0}u.addEventListener("change",g),window.addEventListener("resize",()=>requestAnimationFrame(m));function p(L){const M=s.offsetHeight,x=L==="min"?148:L==="full"?M:Math.min(M,innerHeight*.44);return Math.max(0,M-x)}function _(L,M=!0){d=L,s.classList.toggle("anim",M),s.style.transform=`translateY(${p(L)}px)`,s.dataset.sheet=L,setTimeout(m,M?320:0)}let b=null,y=!1;const P=ge(".grab",e),T=L=>{var M;h()&&(b={y:L.clientY,t0:p(d),moved:!1},s.classList.remove("anim"),(M=P.setPointerCapture)==null||M.call(P,L.pointerId))};P.addEventListener("pointerdown",T),ge(".ph",e).addEventListener("pointerdown",L=>{L.target.closest("button")||T(L)}),window.addEventListener("pointermove",L=>{if(!b)return;const M=L.clientY-b.y;Math.abs(M)>4&&(b.moved=!0);const x=Math.max(0,Math.min(s.offsetHeight-120,b.t0+M));s.style.transform=`translateY(${x}px)`}),window.addEventListener("pointerup",L=>{if(!b)return;const M=b;if(b=null,!M.moved)return;const x=M.t0+(L.clientY-M.y),k=["full","peek","min"].map(J=>[J,Math.abs(p(J)-x)]);k.sort((J,at)=>J[1]-at[1]),_(k[0][0]),y=!0,setTimeout(()=>y=!1,50)});let C=null;function A(L,{cls:M=""}={}){E();const x=ka(`<div class="modal ${M}"><div class="mbg"></div><div class="mcard" role="dialog" aria-modal="true"><button class="mx" aria-label="關閉">×</button>${L}</div></div>`);f.appendChild(x),requestAnimationFrame(()=>x.classList.add("in"));const k=()=>{(C==null?void 0:C.wrap)===x&&(x.classList.remove("in"),setTimeout(()=>x.remove(),250),C=null)};return x.querySelector(".mbg").addEventListener("click",k),x.querySelector(".mx").addEventListener("click",k),C={wrap:x,close:k},{el:x.querySelector(".mcard"),close:k}}function E(){C==null||C.close()}async function w(){const{MAP_W:L,MAP_H:M,COUNTY_PATHS:x,HSR_POINTS:k,TRA_POINTS:J,LABEL_XY:at}=await fv(async()=>{const{MAP_W:rt,MAP_H:yt,COUNTY_PATHS:Pt,HSR_POINTS:Ht,TRA_POINTS:Lt,LABEL_XY:Gt}=await import("./taiwan-map-Z7OpFbCl.js");return{MAP_W:rt,MAP_H:yt,COUNTY_PATHS:Pt,HSR_POINTS:Ht,TRA_POINTS:Lt,LABEL_XY:Gt}},[]),tt=De.region.id,Rt=rt=>Sc.find(yt=>yt.counties.includes(rt)),St=Object.entries(x).map(([rt,yt])=>{var Gt;const Pt=Rt(rt),Ht=(Pt==null?void 0:Pt.open)&&!((Gt=Pt.later)!=null&&Gt.includes(rt)),Lt=`tw-c r-${(Pt==null?void 0:Pt.id)||"none"}${Ht?" open":""}${(Pt==null?void 0:Pt.id)===tt?" here":""}`;return`<path d="${yt}" class="${Lt}"${Ht&&Pt.id!==tt?` data-act="region:${Pt.id}"`:""}><title>${B(rt)}</title></path>`}).join(""),gt=Sc.map(rt=>{const[yt,Pt]=at[rt.id];return`<g class="tw-l${rt.open?"":" soon"}${rt.id===tt?" here":""}" transform="translate(${yt} ${Pt})"><text>${B(rt.name)}</text>${rt.id===tt?'<text class="me" y="22">● 你在這</text>':rt.open?`<text class="n" y="21">${rt.islands.length} 座島</text>`:'<text class="n" y="21">準備中</text>'}</g>`}).join(""),Kt=Sc.map(rt=>{const yt=rt.open?B(rt.sub):`${B(rt.tag)}・準備中`;return`<button class="rg-btn${rt.id===tt?" here":""}" ${rt.open?`data-act="region:${rt.id}"`:"disabled"}><b>${B(rt.name)}</b><small>${yt}</small>${rt.id===tt?"<em>你在這</em>":""}</button>`}).join("");A(`
      <div class="regions">
        <h2>換一區逛逛</h2>
        <div class="rg-body">
          <svg class="tw-map" viewBox="0 0 ${L} ${M}" role="img" aria-label="台灣分區地圖">
            ${St}
            <polyline class="tw-tra" points="${J}" />
            <polyline class="tw-hsr" points="${k}" />
            ${gt}
          </svg>
          <div class="rg-side">
            <div class="rg-list">${Kt}</div>
            <p class="rg-lines"><span><i class="hsr"></i>高鐵</span><span><i class="tra"></i>台鐵</span>跨區航線（示意）</p>
            <p class="sub small">換區會直接換到那一區的總覽，重新讀取那一區的島和店家。澎湖、金門、馬祖等離島這次還沒收進來。</p>
          </div>
        </div>
      </div>`,{cls:"wide region-modal"})}function U(L,M=""){const x=ka(`<div class="toast ${M}">${B(L)}</div>`);c.appendChild(x),requestAnimationFrame(()=>x.classList.add("in")),setTimeout(()=>{x.classList.remove("in"),setTimeout(()=>x.remove(),300)},2800)}function X(){const L=ka('<div class="confetti"></div>'),M=["#ff6b4a","#ffcf3f","#34d399","#38bdf8","#f472b6","#a78bfa"];for(let x=0;x<46;x++){const k=document.createElement("i");k.style.left=`${Math.random()*100}%`,k.style.background=M[x%M.length],k.style.animationDelay=`${Math.random()*.4}s`,k.style.animationDuration=`${1.6+Math.random()*1.2}s`,k.style.setProperty("--r",`${(Math.random()-.5)*720}deg`),k.style.setProperty("--x",`${(Math.random()-.5)*160}px`),L.appendChild(k)}e.appendChild(L),setTimeout(()=>L.remove(),3200)}function V(L,M){const x=nr().size,k=ka(`<div class="stampfx"><div class="stamp"><small>呷飽島</small><b>${B(re(L.island))}</b><span>已呷</span><em>${ms(gi())}</em></div></div>`);e.appendChild(k),setTimeout(()=>k.classList.add("out"),1500),setTimeout(()=>k.remove(),2100),setTimeout(()=>U(M?`🏝 集到「${re(L.island)}」島章！（${x}/${Oe.length}）`:`📍 打卡成功：${L.name}`),600),M&&X()}let H=null;const q={world:t,go:Ne,openModal:A,toast:U,confetti:X,stampFx:V,showIsland:()=>h()&&_("peek"),mow:()=>gi(),rain:()=>ft.rain,onPick(L,M,x={}){H={shop:L,via:M,oracle:!!x.oracle}},checkin:(L,M)=>_0(q,L,M),presetVia:L=>(H==null?void 0:H.shop)===L?H.via:null,oracleFor:L=>!!((H==null?void 0:H.shop)===L&&H.oracle)},Y=Xl("finder",{}),O={...hl};for(const L of Object.keys(hl))Y[L]!=null&&(O[L]=Y[L]);O.kind!=="play"&&(O.kind="eat"),Wl[O.range]||(O.range=hl.range),O.cats=[].concat(O.cats).filter(L=>(O.kind==="play"?Rh:Qm).includes(L)),gn[O.from]||(O.from=hl.from);let F=null;function ct(L=null){L&&gn[L]&&Af(`from=${L}`),ft.slider<660&&(G(),Ge({live:!1,slider:780}),U("🌃 時間撥到晚上 7 點")),Ne("tonight")}function K(L){const[M,x]=L.dataset.q.split(":");M==="kind"?(O.kind!==x&&(O.cats=[]),O.kind=x):M==="range"?O.range=x:M==="cat"?x==="all"?O.cats=[]:O.cats=O.cats.includes(x)?O.cats.filter(k=>k!==x):[...O.cats,x]:M==="from"?O.from=L.value:M==="sureOpen"&&(O.sureOpen=L.checked),jl("finder",{...O}),g0(),M==="from"&&t.markIsland(O.from),Nt()}let j="";function kt(){return{mow:gi(),minutes:ml(),rain:ft.rain,slider:ft.slider,baseDay:ft.baseDay,flowMode:ft.flowMode,flowChannel:ft.flowChannel,mobile:h()}}function Nt(){var tt;const L=kt();let M,x=CT[ft.view]||"";switch(ft.view){case"island":M=wE(ft.id,L),x=`${re(ft.id)}島`;break;case"event":M=TE(L);break;case"arc":M=e3(ft.id,L),x=`${re(ft.id)}篇`;break;case"shop":M=AE(ft.id,L),x=((tt=we(ft.id))==null?void 0:tt.name)||"";break;case"finder":F=IE(O,L),M=UE(L,O,F),t.setCustomFlows(kE(O,F));break;case"tonight":M=S3(L),t.setCustomFlows(w3());break;case"guild":M=L3();break;case"miles":M=dT(),Mc(t);break;case"flows":M=PE(L);break;case"passport":M=a3();break;default:M=kh(L)}const k=`${ft.view}|${ft.id}`,J=k===j,at=o.scrollTop;o.innerHTML=M,o.scrollTop=J?at:0,j=k,a.textContent=x,st(L),s.dataset.view=ft.view,ge(".ph-back",e).hidden=ft.view==="overview",ft.view==="overview"&&$t(),Sf(".dk",e).forEach(Rt=>Rt.classList.toggle("on",Rt.dataset.act===ft.view)),e.classList.toggle("show-legend",ft.view==="overview"||ft.view==="flows")}let et="";function st(L){const M=ft.view==="arc"?ZE(ft.id,L):null,x=M?`${ft.id}|${M.map(k=>k.key+k.state).join(",")}`:"";x!==et&&(et=x,t.setArcRoute(M?Ln[ft.id].island:null,M))}let Et=null;function mt(){Et||(Et=setTimeout(()=>{Et=null;const L=document.activeElement;L&&o.contains(L)&&(L.tagName==="SELECT"||L.tagName==="INPUT")||Nt()},200))}const It=[];for(let L=0;L<5;L++){const M=t0(gi());M&&It.push(M)}function $t(L=null){const M=ge("#feed",o);if(M){if(L){const x=ka(p0(L));if(!x)return;for(x.classList.add("new"),M.prepend(x);M.children.length>6;)M.lastElementChild.remove();return}M.innerHTML=It.slice(0,6).map(p0).join("")}}setInterval(()=>{if(document.hidden)return;const L=t0(gi());L&&(It.unshift(L),It.length=Math.min(It.length,12),ft.view==="overview"&&$t(L))},4200);let Bt=!1,oe=0,qt=null;function ae(){const L=ml(),M=ag(L);ge(".ck-time",e).textContent=hi(L),ge(".ck-day",e).textContent=`${ms(gi()).slice(0,2)}${ft.live?"・現在":""}`,ge(".clock",e).classList.toggle("is-live",ft.live),ge(".tb-time",e).innerHTML=`<span class="tb-day">${ja[ft.baseDay]}${ft.slider>=1080?"深夜":""} </span>${hi(L)}`,ge(".tb-period",e).textContent=`${M.icon} ${M.name}`,qt==null&&document.activeElement!==l&&(l.value=ft.slider),Sf(".days button",e).forEach(x=>x.classList.toggle("on",Number(x.dataset.day)===ft.baseDay)),ge(".tb-live",e).classList.toggle("on",ft.live),ge(".tb-play",e).classList.toggle("on",Bt),ge(".tb-play",e).textContent=Bt?"❚❚":"▶",ge(".wx-ic",e).textContent=ft.rain?"🌧":"☀️",ge(".wx-tx",e).textContent=ft.rain?"下雨":"晴天",document.body.classList.toggle("night",L>=1110||L<330)}l.addEventListener("input",()=>{G(),qt=Number(l.value)});function G(){Bt&&(Bt=!1,ae())}function Q(L,M){var J,at,tt,Rt,St;const[x,k]=L.split(":");if(x.startsWith("ml-")){x==="ml-tab"&&h()&&_(k==="play"||k==="party"?"peek":"full"),xT(x,k,q,gt=>{ft.view==="miles"&&(Nt(),gt&&(o.scrollTop=0),nt())});return}switch(x){case"home":Ne("overview");break;case"regions":w();break;case"region":k===De.region.id?E():cv(k);break;case"back":Jh();break;case"fold":s.classList.toggle("folded"),document.body.classList.toggle("panel-folded",s.classList.contains("folded")),setTimeout(m,320);break;case"sheet":if(y)break;_(d==="full"?"min":d==="min"?"peek":"full");break;case"live":G(),Ge({live:!0}),U("回到台北現在時間");break;case"cond":LE(),Nt();break;case"dinner":G(),Ge({live:!1,slider:750}),U("🍲 時間撥到 18:30 晚餐時段");break;case"rain":lv(!ft.rain),U(ft.rain?"☔ 下雨了：「幫我挑」會把戶外的地方往後排":"☀️ 雨停了");break;case"play":Bt=!Bt,oe=0,Bt&&U("⏩ 縮時播放：看一天的島怎麼醒來、熱鬧、打烊"),ae();break;case"day":G(),Ge({baseDay:Number(k),live:!1});break;case"finder":{const gt=ft.view==="shop"?(J=we(ft.shopId))==null?void 0:J.island:ft.view==="island"?ft.id:null;gt&&gn[gt]&&(O.from=gt),g0(),Ne("finder"),t.markIsland(O.from);break}case"tonight":{const gt=ft.view==="shop"?(at=we(ft.shopId))==null?void 0:at.island:ft.view==="island"?ft.id:null;ct(gt);break}case"tn-start":G(),k==="now"?Ge({live:!0}):Ge({live:!1,slider:Number(k)}),Rg(),Nt();break;case"tn-set":Af(k),Nt();break;case"tn-swap":v3(Number(k))||U("這一站附近沒有別家可以換了"),Nt();break;case"tn-again":g3(),Nt();break;case"tn-share":E3(q);break;case"guild":Ne("guild");break;case"miles":Fu(k),Ne("miles");break;case"gd-try":P3(),Nt(),(tt=ge(".gd-result",e))==null||tt.scrollIntoView({behavior:"smooth",block:"start"});break;case"gd-share":D3(q);break;case"more-picks":DE(),Nt(),(Rt=ge(".results",e))==null||Rt.scrollIntoView({block:"start"});break;case"dice":$E(q);break;case"poe":{const gt=ft.view==="shop"?we(ft.shopId):null,Kt=(gt==null?void 0:gt.island)||(ft.view==="island"?ft.id:null);let rt=gt!=null&&gt.real?[gt.id]:tr(gi(),{island:Kt}).map(yt=>yt.id);rt.length||(rt=tr(gi()).map(yt=>yt.id)),rt.length?Ef(q,rt):U("這個時間查不到有開的店，把時間往白天拉再問神明");break}case"poe-shop":Ef(q,[ft.shopId]);break;case"poe-top":F!=null&&F.list.length&&Ef(q,Nh(F).slice(0,3).map(gt=>gt.shop.id));break;case"flows":Ne("flows");break;case"passport":Ne("passport");break;case"checkin":_0(q,ft.shopId);break;case"share":WE(q,ft.shopId);break;case"crew":jE(q,ft.shopId);break;case"flowmode":ft.flowMode=k,ds("flows"),Nt();break;case"arc-ep":i3(q,ft.id,k);break;case"arc-pick":{const gt=Ln[ft.id];if(!gt)break;Rs(gt.island,{kind:"all"}),Rs(gt.island,{cat:k}),Ne("island",gt.island),requestAnimationFrame(()=>{var Kt;return(Kt=ge(".places",e))==null?void 0:Kt.scrollIntoView({block:"start"})});break}case"to-places":Ne("island",k),requestAnimationFrame(()=>{var gt;return(gt=ge(".places",e))==null?void 0:gt.scrollIntoView({block:"start"})});break;case"arc-reset":s3(q,ft.id);break;case"arc-card":Ln[ft.id]&&Sg(q,Ln[ft.id],{celebrate:!1});break;case"pl-kind":Rs(ft.id,{kind:k}),Nt();break;case"pl-cat":{const gt={cat:k};(St=ge(`[data-act="pl-cat:${k}"]`,e))!=null&&St.classList.contains("on")&&(gt.cat=""),Rs(ft.id,gt),Nt();break}case"pl-open":Rs(ft.id,{open:!M.classList.contains("on")}),Nt();break;case"pl-more":Rs(ft.id,{shown:Sf(".pl",e).length+20}),Nt();break;case"undo-checkin":lE(),U("已刪除最後一筆打卡");break}}e.addEventListener("click",L=>{const M=L.target.closest("[data-go],[data-act],[data-ch],[data-q]");if(!(!M||!e.contains(M)||M.tagName==="SELECT"||M.tagName==="INPUT"))if(M.dataset.go){const[x,k]=M.dataset.go.split(":");Ne(x,k)}else M.dataset.ch?(ft.flowChannel=ft.flowChannel===M.dataset.ch?null:M.dataset.ch,t.flows.setChannel(ft.flowChannel),Nt(),ft.flowChannel&&U(`只看「${M.textContent.replace(/\d+%$/,"").trim()}」的光點`)):M.dataset.q?K(M):M.dataset.act&&Q(M.dataset.act,M)}),e.addEventListener("change",L=>{const M=L.target.closest("[data-q]");M&&K(M),L.target.matches("[data-tn-from]")&&(Af(`from=${L.target.value}`),L.target.blur(),Nt(),t.focusIsland(L.target.value))}),e.addEventListener("input",L=>{L.target.matches("[data-gd]")&&C3(L.target),L.target.matches("[data-ml]")&&pT(L.target,o);const M=L.target.closest("[data-pl-q]");!M||ft.view!=="island"||(Rs(ft.id,{q:M.value}),ge(".pl-body",e).innerHTML=ug(ft.id,kt()))}),window.addEventListener("keydown",L=>{L.key==="Escape"&&(C?E():ft.view!=="overview"&&Jh())}),os("nav",({view:L})=>{E(),L==="miles"?iT():sT(),Nt(),h()?_(["passport","tonight","guild"].includes(L)||L==="miles"&&!eT()?"full":"peek"):s.classList.contains("folded")&&L!=="overview"&&Q("fold"),L==="tonight"&&t.focusIsland(va()),nt()}),os("arc-pin",L=>{const M=ge(`#ep-${L}`,o);M&&(h()&&_("full"),M.scrollIntoView({behavior:"smooth",block:"start"}),M.classList.remove("flash"),M.offsetWidth,M.classList.add("flash"))}),os("neon",L=>Q(`ml-visit:${L}`)),os("time",()=>{ae(),ft.view!=="miles"&&mt()}),os("passport",()=>{const L=er().checkins.length,M=ge(".dk-n",e);M.hidden=!L,M.textContent=L,t.setTrail(er().checkins.slice(-14).map(x=>x.shop)),Nt()});const xt=De.region.id===k0;function nt(){const L=ft.view,M=De.region.id,x=L==="shop"||L==="island"||L==="arc"?`#${L}-${ft.id}`:L==="tonight"?`#tonight${M0()?`-${M0()}`:xt?"":`-r.${M}`}`:L==="guild"?xt?"#guild":`#guild-${M}`:L==="miles"?nT():L==="event"?xt?"#event":`#event-${M}`:xt?"":`#region-${M}`;location.hash!==x&&history.replaceState(null,"",x||location.pathname+location.search)}function _t(){const L=/^#(shop|island|arc|vote|event|region|tonight|guild|miles)(?:[-=](.*))?$/.exec(location.hash);if(!L)return!1;const[,M,x=""]=L;if(M==="shop"&&we(x))Ne("shop",x);else if(M==="island"&&x)Ne("island",x);else if(M==="arc"&&Ln[x])Ne("arc",x);else if(M==="event")Ne("event","event");else if(M==="guild")Ne("guild");else if(M==="miles")Fu(x),Ne("miles");else if(M==="tonight"){const k=x3(x);k?(Ge({live:!1,...k}),Ne("tonight")):ct()}else{if(M==="region")return!1;if(M==="vote")qE(q,x.split(/[.,]/).filter(Boolean));else return!1}return!0}function Ut(){var at;if(_t()||Xl("seenIntro",!1))return;const M=ml(),x=M>=120&&M<360,{el:k,close:J}=A(`
      <div class="intro">
        <p class="kicker">${li.sub}</p>
        <h2>歡迎上島，${li.slogan}！</h2>
        <ul>
          <li><span>🏝</span><p><b>一座島＝一個生活圈</b>點島就飛過去，看島上的真實店家現在有沒有開、怎麼去。</p></li>
          <li><span>🧭</span><p><b>光弧是大家的足跡（示範）</b>從住的島出發去吃東西；光點顏色是「怎麼找到這家店」的。</p></li>
          <li><span>🎯</span><p><b>不知道吃什麼？</b>「幫我挑」從真實店家裡挑，把理由攤開給你看；也可以擲骰、擲筊交給天意。</p></li>
          <li><span>⏰</span><p><b>拉下面的時間軸</b>看島從早餐、午餐一路熱鬧到宵夜；按 ▶ 縮時播放一整天。</p></li>
        </ul>
        ${x?'<p class="sub">現在是半夜，大部分的店都打烊了，可以把時間拉到晚餐時段看看最熱鬧的樣子。</p>':""}
        <div class="cta-row center">
          <button class="btn primary big" data-start>開始逛 →</button>
          ${x?'<button class="btn big" data-dinner>直接看晚餐時段</button>':""}
        </div>
        <p class="sub small">標「真實店家」的實際存在；標「示範」的店家、人潮與留言是虛構的。</p>
      </div>`,{cls:"wide intro-modal"});k.querySelector("[data-start]").addEventListener("click",J),(at=k.querySelector("[data-dinner]"))==null||at.addEventListener("click",()=>{Ge({live:!1,slider:750}),J()}),jl("seenIntro",!0)}return g(),ae(),Nt(),ds("passport",null),{intro:Ut,update(L){if(qt!=null&&(Ge({live:!1,slider:qt}),qt=null),Bt&&(oe+=L,oe>=.125)){const M=Math.max(1,Math.round(oe*32));oe=0;let x=ft.slider+M,k=ft.baseDay;x>1439&&(x-=1440,k=(k+1)%7),Ge({live:!1,slider:x,baseDay:k})}}}}async function LT({loader:n,bar:t,msg:e,mobile:i}){Ge({live:!0});const s=gM(document.getElementById("stage"),{mobile:i}),o=await sE(s,{mobile:i,onProgress(f,u){t.style.width=`${Math.round(f*100)}%`,e.textContent=f<1?`正在蓋：${u}`:"開店囉！"}}),a=RT({stage:s,world:o}),r=new K2;let l=0;function c(f){var u;l+=f,(u=a.update)==null||u.call(a,f),s.update(f),o.update(f,l),s.render()}s.renderer.setAnimationLoop(()=>c(Math.min(r.getDelta(),.1))),setInterval(()=>{ft.live&&!document.hidden&&Ge({})},3e4),requestAnimationFrame(()=>{var f;n.classList.add("done"),setTimeout(()=>n.remove(),900),(f=a.intro)==null||f.call(a)})}export{LT as boot};
