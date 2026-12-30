import{c as Me,e as Tv,p as _t,S as ld,C as ac,m as Tn,h as xi,a as qa,i as Hf,M as mr,b as Av,I as Ge,E as Q0,d as ao,f as da,w as Oo,s as Cv,g as rc,j as Ys,k as Sn,l as tm,D as ze,n as z,P as em,V as Rv,o as cd,q as nh,r as Qn,t as $l,u as Ie,v as ft,x as yi,W as Ya,y as fd,z as wi,A as ci,B as ih,F as nm,G as Pv,H as El,J as Lv,K as Fn,L as Ne,N as im,O as ti,Q as Dv,R as Ue,T as sm,U as Vf,X as Iv,Y as ud,Z as kv,_ as om,$ as Zo,a0 as xs,a1 as hd,a2 as Gf,a3 as Go,a4 as Uv,a5 as di,a6 as Nv,a7 as sh,a8 as zv,a9 as dd,aa as Ov,ab as Fv,ac as Ic}from"./index-DjWMu73D.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const oh="170",qi={ROTATE:0,DOLLY:1,PAN:2},gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$v=0,pd=1,Bv=2,am=1,rm=2,Vi=3,Ss=0,wn=1,$n=2,ys=0,Xs=1,In=2,md=3,gd=4,Hv=5,Fs=100,Vv=101,Gv=102,Wv=103,Xv=104,jv=200,qv=201,Yv=202,Kv=203,Wf=204,Xf=205,Zv=206,Jv=207,Qv=208,t1=209,e1=210,n1=211,i1=212,s1=213,o1=214,jf=0,qf=1,Yf=2,Jo=3,Kf=4,Zf=5,Jf=6,Qf=7,ah=0,a1=1,r1=2,_s=0,l1=1,c1=2,f1=3,u1=4,h1=5,d1=6,p1=7,lm=300,Qo=301,ta=302,tu=303,eu=304,lc=306,Ka=1e3,Bs=1001,nu=1002,Bn=1003,m1=1004,kr=1005,Ei=1006,kc=1007,Hs=1008,Qi=1009,cm=1010,fm=1011,Za=1012,rh=1013,Ks=1014,Ti=1015,gr=1016,lh=1017,ch=1018,ea=1020,um=35902,hm=1021,dm=1022,pi=1023,pm=1024,mm=1025,Wo=1026,na=1027,fh=1028,uh=1029,gm=1030,hh=1031,dh=1033,Tl=33776,Al=33777,Cl=33778,Rl=33779,iu=35840,su=35841,ou=35842,au=35843,ru=36196,lu=37492,cu=37496,fu=37808,uu=37809,hu=37810,du=37811,pu=37812,mu=37813,gu=37814,vu=37815,xu=37816,yu=37817,_u=37818,bu=37819,Mu=37820,Su=37821,Pl=36492,wu=36494,Eu=36495,vm=36283,Tu=36284,Au=36285,Cu=36286,g1=3200,v1=3201,ph=0,x1=1,ps="",un="srgb",pa="srgb-linear",cc="linear",Ae="srgb",uo=7680,vd=519,y1=512,_1=513,b1=514,xm=515,M1=516,S1=517,w1=518,E1=519,Ru=35044,kn=35048,xd="300 es",Xi=2e3,Bl=2001;class ro{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ll=Math.PI/180,Pu=180/Math.PI;function Yi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function ln(n,t,e){return Math.max(t,Math.min(e,n))}function T1(n,t){return(n%t+t)%t}function Uc(n,t,e){return(1-e)*n+e*t}function Si(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ce(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const A1={DEG2RAD:Ll};class Ct{constructor(t=0,e=0){Ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*i-a*s+t.x,this.y=o*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(t,e,i,s,o,a,r,l,c){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,a,r,l,c)}set(t,e,i,s,o,a,r,l,c){const f=this.elements;return f[0]=t,f[1]=s,f[2]=r,f[3]=e,f[4]=o,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,a=i[0],r=i[3],l=i[6],c=i[1],f=i[4],u=i[7],h=i[2],d=i[5],g=i[8],v=s[0],m=s[3],p=s[6],_=s[1],x=s[4],y=s[7],P=s[2],E=s[5],T=s[8];return o[0]=a*v+r*_+l*P,o[3]=a*m+r*x+l*E,o[6]=a*p+r*y+l*T,o[1]=c*v+f*_+u*P,o[4]=c*m+f*x+u*E,o[7]=c*p+f*y+u*T,o[2]=h*v+d*_+g*P,o[5]=h*m+d*x+g*E,o[8]=h*p+d*y+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*r*c-i*o*f+i*r*l+s*o*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],f=t[8],u=f*a-r*c,h=r*l-f*o,d=c*o-a*l,g=e*u+i*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-f*i)*v,t[2]=(r*i-s*a)*v,t[3]=h*v,t[4]=(f*e-s*l)*v,t[5]=(s*o-r*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,a,r){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*a+c*r)+a+t,-s*c,s*l,-s*(-c*a+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Nc.makeScale(t,e)),this}rotate(t){return this.premultiply(Nc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Nc=new fe;function ym(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Hl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function C1(){const n=Hl("canvas");return n.style.display="block",n}const yd={};function Oa(n){n in yd||(yd[n]=!0,console.warn(n))}function R1(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function P1(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function L1(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ee={enabled:!0,workingColorSpace:pa,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ae&&(n.r=Ki(n.r),n.g=Ki(n.g),n.b=Ki(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ae&&(n.r=Xo(n.r),n.g=Xo(n.g),n.b=Xo(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ps?cc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const _d=[.64,.33,.3,.6,.15,.06],bd=[.2126,.7152,.0722],Md=[.3127,.329],Sd=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wd=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee.define({[pa]:{primaries:_d,whitePoint:Md,transfer:cc,toXYZ:Sd,fromXYZ:wd,luminanceCoefficients:bd,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:_d,whitePoint:Md,transfer:Ae,toXYZ:Sd,fromXYZ:wd,luminanceCoefficients:bd,outputColorSpaceConfig:{drawingBufferColorSpace:un}}});let ho;class D1{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ho===void 0&&(ho=Hl("canvas")),ho.width=t.width,ho.height=t.height;const i=ho.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ho}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Hl("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=Ki(o[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ki(e[i]/255)*255):e[i]=Ki(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let I1=0;class _m{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=Yi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?o.push(zc(s[a].image)):o.push(zc(s[a]))}else o=zc(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function zc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?D1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let k1=0;class pn extends ro{constructor(t=pn.DEFAULT_IMAGE,e=pn.DEFAULT_MAPPING,i=Bs,s=Bs,o=Ei,a=Hs,r=pi,l=Qi,c=pn.DEFAULT_ANISOTROPY,f=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=Yi(),this.name="",this.source=new _m(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ka:t.x=t.x-Math.floor(t.x);break;case Bs:t.x=t.x<0?0:1;break;case nu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ka:t.y=t.y-Math.floor(t.y);break;case Bs:t.y=t.y<0?0:1;break;case nu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=lm;pn.DEFAULT_ANISOTROPY=1;class Ve{constructor(t=0,e=0,i=0,s=1){Ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*o,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*o,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*o,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,y=(d+1)/2,P=(p+1)/2,E=(f+h)/4,T=(u+v)/4,A=(g+m)/4;return x>y&&x>P?x<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(x),s=E/i,o=T/i):y>P?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=E/s,o=A/s):P<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),i=T/o,s=A/o),this.set(i,s,o,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(h-f)*(h-f));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(h-f)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class U1 extends ro{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new pn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new _m(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zs extends U1{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class bm extends pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class N1 extends pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,a,r){let l=i[s+0],c=i[s+1],f=i[s+2],u=i[s+3];const h=o[a+0],d=o[a+1],g=o[a+2],v=o[a+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u;return}if(r===1){t[e+0]=h,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==h||c!==d||f!==g){let m=1-r;const p=l*h+c*d+f*g+u*v,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const P=Math.sqrt(x),E=Math.atan2(P,p*_);m=Math.sin(m*E)/P,r=Math.sin(r*E)/P}const y=r*_;if(l=l*m+h*y,c=c*m+d*y,f=f*m+g*y,u=u*m+v*y,m===1-r){const P=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=P,c*=P,f*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,o,a){const r=i[s],l=i[s+1],c=i[s+2],f=i[s+3],u=o[a],h=o[a+1],d=o[a+2],g=o[a+3];return t[e]=r*g+f*u+l*d-c*h,t[e+1]=l*g+f*h+c*u-r*d,t[e+2]=c*g+f*d+r*h-l*u,t[e+3]=f*g-r*u-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,a=t._order,r=Math.cos,l=Math.sin,c=r(i/2),f=r(s/2),u=r(o/2),h=l(i/2),d=l(s/2),g=l(o/2);switch(a){case"XYZ":this._x=h*f*u+c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u-h*d*g;break;case"YXZ":this._x=h*f*u+c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u+h*d*g;break;case"ZXY":this._x=h*f*u-c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u-h*d*g;break;case"ZYX":this._x=h*f*u-c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u+h*d*g;break;case"YZX":this._x=h*f*u+c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u-h*d*g;break;case"XZY":this._x=h*f*u-c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],a=e[1],r=e[5],l=e[9],c=e[2],f=e[6],u=e[10],h=i+r+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(o-c)*d,this._z=(a-s)*d}else if(i>r&&i>u){const d=2*Math.sqrt(1+i-r-u);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(o+c)/d}else if(r>u){const d=2*Math.sqrt(1+r-i-u);this._w=(o-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+u-i-r);this._w=(a-s)/d,this._x=(o+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ln(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,a=t._w,r=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+a*r+s*c-o*l,this._y=s*f+a*l+o*r-i*c,this._z=o*f+a*c+i*l-s*r,this._w=a*f-i*r-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,a=this._w;let r=a*t._w+i*t._x+s*t._y+o*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=i,this._y=s,this._z=o,this;const l=1-r*r;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,r),u=Math.sin((1-e)*f)/c,h=Math.sin(e*f)/c;return this._w=a*u+this._w*h,this._x=i*u+this._x*h,this._y=s*u+this._y*h,this._z=o*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ed.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ed.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,a=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*a,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*a,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,a=t.y,r=t.z,l=t.w,c=2*(a*s-r*i),f=2*(r*e-o*s),u=2*(o*i-a*e);return this.x=e+l*c+a*u-r*f,this.y=i+l*f+r*c-o*u,this.z=s+l*u+o*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,a=e.x,r=e.y,l=e.z;return this.x=s*l-o*r,this.y=o*a-i*l,this.z=i*r-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Oc.copy(this).projectOnVector(t),this.sub(Oc)}reflect(t){return this.sub(Oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Oc=new D,Ed=new Pi;class lo{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,oi):oi.fromBufferAttribute(o,a),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ur.copy(i.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}const s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sa),Nr.subVectors(this.max,Sa),po.subVectors(t.a,Sa),mo.subVectors(t.b,Sa),go.subVectors(t.c,Sa),rs.subVectors(mo,po),ls.subVectors(go,mo),Ls.subVectors(po,go);let e=[0,-rs.z,rs.y,0,-ls.z,ls.y,0,-Ls.z,Ls.y,rs.z,0,-rs.x,ls.z,0,-ls.x,Ls.z,0,-Ls.x,-rs.y,rs.x,0,-ls.y,ls.x,0,-Ls.y,Ls.x,0];return!Fc(e,po,mo,go,Nr)||(e=[1,0,0,0,1,0,0,0,1],!Fc(e,po,mo,go,Nr))?!1:(zr.crossVectors(rs,ls),e=[zr.x,zr.y,zr.z],Fc(e,po,mo,go,Nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const zi=[new D,new D,new D,new D,new D,new D,new D,new D],oi=new D,Ur=new lo,po=new D,mo=new D,go=new D,rs=new D,ls=new D,Ls=new D,Sa=new D,Nr=new D,zr=new D,Ds=new D;function Fc(n,t,e,i,s){for(let o=0,a=n.length-3;o<=a;o+=3){Ds.fromArray(n,o);const r=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=t.dot(Ds),c=e.dot(Ds),f=i.dot(Ds);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>r)return!1}return!0}const z1=new lo,wa=new D,$c=new D;class co{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):z1.setFromPoints(t).getCenter(i);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wa.subVectors(t,this.center);const e=wa.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(wa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wa.copy(t.center).add($c)),this.expandByPoint(wa.copy(t.center).sub($c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Oi=new D,Bc=new D,Or=new D,cs=new D,Hc=new D,Fr=new D,Vc=new D;class vr{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Bc.copy(t).add(e).multiplyScalar(.5),Or.copy(e).sub(t).normalize(),cs.copy(this.origin).sub(Bc);const o=t.distanceTo(e)*.5,a=-this.direction.dot(Or),r=cs.dot(this.direction),l=-cs.dot(Or),c=cs.lengthSq(),f=Math.abs(1-a*a);let u,h,d,g;if(f>0)if(u=a*l-r,h=a*r-l,g=o*f,u>=0)if(h>=-g)if(h<=g){const v=1/f;u*=v,h*=v,d=u*(u+a*h+2*r)+h*(a*u+h+2*l)+c}else h=o,u=Math.max(0,-(a*h+r)),d=-u*u+h*(h+2*l)+c;else h=-o,u=Math.max(0,-(a*h+r)),d=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-a*o+r)),h=u>0?-o:Math.min(Math.max(-o,-l),o),d=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-o,-l),o),d=h*(h+2*l)+c):(u=Math.max(0,-(a*o+r)),h=u>0?o:Math.min(Math.max(-o,-l),o),d=-u*u+h*(h+2*l)+c);else h=a>0?-o:o,u=Math.max(0,-(a*h+r)),d=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Bc).addScaledVector(Or,h),d}intersectSphere(t,e){Oi.subVectors(t.center,this.origin);const i=Oi.dot(this.direction),s=Oi.dot(Oi)-i*i,o=t.radius*t.radius;if(s>o)return null;const a=Math.sqrt(o-s),r=i-a,l=i+a;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,a,r,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(o=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(o=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),i>a||o>s||((o>i||isNaN(i))&&(i=o),(a<s||isNaN(s))&&(s=a),u>=0?(r=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(r=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),i>l||r>s)||((r>i||i!==i)&&(i=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,i,s,o){Hc.subVectors(e,t),Fr.subVectors(i,t),Vc.crossVectors(Hc,Fr);let a=this.direction.dot(Vc),r;if(a>0){if(s)return null;r=1}else if(a<0)r=-1,a=-a;else return null;cs.subVectors(this.origin,t);const l=r*this.direction.dot(Fr.crossVectors(cs,Fr));if(l<0)return null;const c=r*this.direction.dot(Hc.cross(cs));if(c<0||l+c>a)return null;const f=-r*cs.dot(Vc);return f<0?null:this.at(f/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,i,s,o,a,r,l,c,f,u,h,d,g,v,m){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,a,r,l,c,f,u,h,d,g,v,m)}set(t,e,i,s,o,a,r,l,c,f,u,h,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=o,p[5]=a,p[9]=r,p[13]=l,p[2]=c,p[6]=f,p[10]=u,p[14]=h,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/vo.setFromMatrixColumn(t,0).length(),o=1/vo.setFromMatrixColumn(t,1).length(),a=1/vo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,a=Math.cos(i),r=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const h=a*f,d=a*u,g=r*f,v=r*u;e[0]=l*f,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=h-v*c,e[9]=-r*l,e[2]=v-h*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const h=l*f,d=l*u,g=c*f,v=c*u;e[0]=h+v*r,e[4]=g*r-d,e[8]=a*c,e[1]=a*u,e[5]=a*f,e[9]=-r,e[2]=d*r-g,e[6]=v+h*r,e[10]=a*l}else if(t.order==="ZXY"){const h=l*f,d=l*u,g=c*f,v=c*u;e[0]=h-v*r,e[4]=-a*u,e[8]=g+d*r,e[1]=d+g*r,e[5]=a*f,e[9]=v-h*r,e[2]=-a*c,e[6]=r,e[10]=a*l}else if(t.order==="ZYX"){const h=a*f,d=a*u,g=r*f,v=r*u;e[0]=l*f,e[4]=g*c-d,e[8]=h*c+v,e[1]=l*u,e[5]=v*c+h,e[9]=d*c-g,e[2]=-c,e[6]=r*l,e[10]=a*l}else if(t.order==="YZX"){const h=a*l,d=a*c,g=r*l,v=r*c;e[0]=l*f,e[4]=v-h*u,e[8]=g*u+d,e[1]=u,e[5]=a*f,e[9]=-r*f,e[2]=-c*f,e[6]=d*u+g,e[10]=h-v*u}else if(t.order==="XZY"){const h=a*l,d=a*c,g=r*l,v=r*c;e[0]=l*f,e[4]=-u,e[8]=c*f,e[1]=h*u+v,e[5]=a*f,e[9]=d*u-g,e[2]=g*u-d,e[6]=r*f,e[10]=v*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(O1,t,F1)}lookAt(t,e,i){const s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),fs.crossVectors(i,Nn),fs.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),fs.crossVectors(i,Nn)),fs.normalize(),$r.crossVectors(Nn,fs),s[0]=fs.x,s[4]=$r.x,s[8]=Nn.x,s[1]=fs.y,s[5]=$r.y,s[9]=Nn.y,s[2]=fs.z,s[6]=$r.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,a=i[0],r=i[4],l=i[8],c=i[12],f=i[1],u=i[5],h=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],_=i[3],x=i[7],y=i[11],P=i[15],E=s[0],T=s[4],A=s[8],w=s[12],S=s[1],L=s[5],H=s[9],B=s[13],O=s[2],F=s[6],N=s[10],W=s[14],U=s[3],nt=s[7],Z=s[11],X=s[15];return o[0]=a*E+r*S+l*O+c*U,o[4]=a*T+r*L+l*F+c*nt,o[8]=a*A+r*H+l*N+c*Z,o[12]=a*w+r*B+l*W+c*X,o[1]=f*E+u*S+h*O+d*U,o[5]=f*T+u*L+h*F+d*nt,o[9]=f*A+u*H+h*N+d*Z,o[13]=f*w+u*B+h*W+d*X,o[2]=g*E+v*S+m*O+p*U,o[6]=g*T+v*L+m*F+p*nt,o[10]=g*A+v*H+m*N+p*Z,o[14]=g*w+v*B+m*W+p*X,o[3]=_*E+x*S+y*O+P*U,o[7]=_*T+x*L+y*F+P*nt,o[11]=_*A+x*H+y*N+P*Z,o[15]=_*w+x*B+y*W+P*X,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],a=t[1],r=t[5],l=t[9],c=t[13],f=t[2],u=t[6],h=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+o*l*u-s*c*u-o*r*h+i*c*h+s*r*d-i*l*d)+v*(+e*l*d-e*c*h+o*a*h-s*a*d+s*c*f-o*l*f)+m*(+e*c*u-e*r*d-o*a*u+i*a*d+o*r*f-i*c*f)+p*(-s*r*f-e*l*u+e*r*h+s*a*u-i*a*h+i*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],f=t[8],u=t[9],h=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=u*m*c-v*h*c+v*l*d-r*m*d-u*l*p+r*h*p,x=g*h*c-f*m*c-g*l*d+a*m*d+f*l*p-a*h*p,y=f*v*c-g*u*c+g*r*d-a*v*d-f*r*p+a*u*p,P=g*u*l-f*v*l-g*r*h+a*v*h+f*r*m-a*u*m,E=e*_+i*x+s*y+o*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=_*T,t[1]=(v*h*o-u*m*o-v*s*d+i*m*d+u*s*p-i*h*p)*T,t[2]=(r*m*o-v*l*o+v*s*c-i*m*c-r*s*p+i*l*p)*T,t[3]=(u*l*o-r*h*o-u*s*c+i*h*c+r*s*d-i*l*d)*T,t[4]=x*T,t[5]=(f*m*o-g*h*o+g*s*d-e*m*d-f*s*p+e*h*p)*T,t[6]=(g*l*o-a*m*o-g*s*c+e*m*c+a*s*p-e*l*p)*T,t[7]=(a*h*o-f*l*o+f*s*c-e*h*c-a*s*d+e*l*d)*T,t[8]=y*T,t[9]=(g*u*o-f*v*o-g*i*d+e*v*d+f*i*p-e*u*p)*T,t[10]=(a*v*o-g*r*o+g*i*c-e*v*c-a*i*p+e*r*p)*T,t[11]=(f*r*o-a*u*o-f*i*c+e*u*c+a*i*d-e*r*d)*T,t[12]=P*T,t[13]=(f*v*s-g*u*s+g*i*h-e*v*h-f*i*m+e*u*m)*T,t[14]=(g*r*s-a*v*s-g*i*l+e*v*l+a*i*m-e*r*m)*T,t[15]=(a*u*s-f*r*s+f*i*l-e*u*l-a*i*h+e*r*h)*T,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,a=t.x,r=t.y,l=t.z,c=o*a,f=o*r;return this.set(c*a+i,c*r-s*l,c*l+s*r,0,c*r+s*l,f*r+i,f*l-s*a,0,c*l-s*r,f*l+s*a,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,a){return this.set(1,i,o,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,a=e._y,r=e._z,l=e._w,c=o+o,f=a+a,u=r+r,h=o*c,d=o*f,g=o*u,v=a*f,m=a*u,p=r*u,_=l*c,x=l*f,y=l*u,P=i.x,E=i.y,T=i.z;return s[0]=(1-(v+p))*P,s[1]=(d+y)*P,s[2]=(g-x)*P,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(h+p))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(g+x)*T,s[9]=(m-_)*T,s[10]=(1-(h+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=vo.set(s[0],s[1],s[2]).length();const a=vo.set(s[4],s[5],s[6]).length(),r=vo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],ai.copy(this);const c=1/o,f=1/a,u=1/r;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=f,ai.elements[5]*=f,ai.elements[6]*=f,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,e.setFromRotationMatrix(ai),i.x=o,i.y=a,i.z=r,this}makePerspective(t,e,i,s,o,a,r=Xi){const l=this.elements,c=2*o/(e-t),f=2*o/(i-s),u=(e+t)/(e-t),h=(i+s)/(i-s);let d,g;if(r===Xi)d=-(a+o)/(a-o),g=-2*a*o/(a-o);else if(r===Bl)d=-a/(a-o),g=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,o,a,r=Xi){const l=this.elements,c=1/(e-t),f=1/(i-s),u=1/(a-o),h=(e+t)*c,d=(i+s)*f;let g,v;if(r===Xi)g=(a+o)*u,v=-2*u;else if(r===Bl)g=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const vo=new D,ai=new ce,O1=new D(0,0,0),F1=new D(1,1,1),fs=new D,$r=new D,Nn=new D,Td=new ce,Ad=new Pi;class Hn{constructor(t=0,e=0,i=0,s=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],a=s[4],r=s[8],l=s[1],c=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ln(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(r,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(ln(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(r,d));break;case"XZY":this._z=Math.asin(-ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Td.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Td,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class mh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $1=0;const Cd=new D,xo=new Pi,Fi=new ce,Br=new D,Ea=new D,B1=new D,H1=new Pi,Rd=new D(1,0,0),Pd=new D(0,1,0),Ld=new D(0,0,1),Dd={type:"added"},V1={type:"removed"},yo={type:"childadded",child:null},Gc={type:"childremoved",child:null};class je extends ro{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=je.DEFAULT_UP.clone();const t=new D,e=new Hn,i=new Pi,s=new D(1,1,1);function o(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new fe}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xo.setFromAxisAngle(t,e),this.quaternion.multiply(xo),this}rotateOnWorldAxis(t,e){return xo.setFromAxisAngle(t,e),this.quaternion.premultiply(xo),this}rotateX(t){return this.rotateOnAxis(Rd,t)}rotateY(t){return this.rotateOnAxis(Pd,t)}rotateZ(t){return this.rotateOnAxis(Ld,t)}translateOnAxis(t,e){return Cd.copy(t).applyQuaternion(this.quaternion),this.position.add(Cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rd,t)}translateY(t){return this.translateOnAxis(Pd,t)}translateZ(t){return this.translateOnAxis(Ld,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Br.copy(t):Br.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Ea,Br,this.up):Fi.lookAt(Br,Ea,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),xo.setFromRotationMatrix(Fi),this.quaternion.premultiply(xo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dd),yo.child=t,this.dispatchEvent(yo),yo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(V1),Gc.child=t,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dd),yo.child=t,this.dispatchEvent(yo),yo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,t,B1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,H1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(o(t.materials,this.material[l]));s.material=r}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(o(t.animations,l))}}if(e){const r=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),u=a(t.shapes),h=a(t.skeletons),d=a(t.animations),g=a(t.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(r){const l=[];for(const c in r){const f=r[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}je.DEFAULT_UP=new D(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ri=new D,$i=new D,Wc=new D,Bi=new D,_o=new D,bo=new D,Id=new D,Xc=new D,jc=new D,qc=new D,Yc=new Ve,Kc=new Ve,Zc=new Ve;class Xn{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ri.subVectors(t,e),s.cross(ri);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){ri.subVectors(s,e),$i.subVectors(i,e),Wc.subVectors(t,e);const a=ri.dot(ri),r=ri.dot($i),l=ri.dot(Wc),c=$i.dot($i),f=$i.dot(Wc),u=a*c-r*r;if(u===0)return o.set(0,0,0),null;const h=1/u,d=(c*l-r*f)*h,g=(a*f-r*l)*h;return o.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,i,s,o,a,r,l){return this.getBarycoord(t,e,i,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Bi.x),l.addScaledVector(a,Bi.y),l.addScaledVector(r,Bi.z),l)}static getInterpolatedAttribute(t,e,i,s,o,a){return Yc.setScalar(0),Kc.setScalar(0),Zc.setScalar(0),Yc.fromBufferAttribute(t,e),Kc.fromBufferAttribute(t,i),Zc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Yc,o.x),a.addScaledVector(Kc,o.y),a.addScaledVector(Zc,o.z),a}static isFrontFacing(t,e,i,s){return ri.subVectors(i,e),$i.subVectors(t,e),ri.cross($i).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),ri.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return Xn.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return Xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let a,r;_o.subVectors(s,i),bo.subVectors(o,i),Xc.subVectors(t,i);const l=_o.dot(Xc),c=bo.dot(Xc);if(l<=0&&c<=0)return e.copy(i);jc.subVectors(t,s);const f=_o.dot(jc),u=bo.dot(jc);if(f>=0&&u<=f)return e.copy(s);const h=l*u-f*c;if(h<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(i).addScaledVector(_o,a);qc.subVectors(t,o);const d=_o.dot(qc),g=bo.dot(qc);if(g>=0&&d<=g)return e.copy(o);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return r=c/(c-g),e.copy(i).addScaledVector(bo,r);const m=f*g-d*u;if(m<=0&&u-f>=0&&d-g>=0)return Id.subVectors(o,s),r=(u-f)/(u-f+(d-g)),e.copy(s).addScaledVector(Id,r);const p=1/(m+v+h);return a=v*p,r=h*p,e.copy(i).addScaledVector(_o,a).addScaledVector(bo,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Mm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function Jc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Vt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Ee.workingColorSpace){if(t=T1(t,1),e=ln(e,0,1),i=ln(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,a=2*i-o;this.r=Jc(a,o,t+1/3),this.g=Jc(a,o,t),this.b=Jc(a,o,t-1/3)}return Ee.toWorkingColorSpace(this,s),this}setStyle(t,e=un){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){const i=Mm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Xo(t.r),this.g=Xo(t.g),this.b=Xo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return Ee.fromWorkingColorSpace(fn.copy(this),t),Math.round(ln(fn.r*255,0,255))*65536+Math.round(ln(fn.g*255,0,255))*256+Math.round(ln(fn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.fromWorkingColorSpace(fn.copy(this),e);const i=fn.r,s=fn.g,o=fn.b,a=Math.max(i,s,o),r=Math.min(i,s,o);let l,c;const f=(r+a)/2;if(r===a)l=0,c=0;else{const u=a-r;switch(c=f<=.5?u/(a+r):u/(2-a-r),a){case i:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-i)/u+2;break;case o:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Ee.workingColorSpace){return Ee.fromWorkingColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=un){Ee.fromWorkingColorSpace(fn.copy(this),t);const e=fn.r,i=fn.g,s=fn.b;return t!==un?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(us),this.setHSL(us.h+t,us.s+e,us.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(us),t.getHSL(Hr);const i=Uc(us.h,Hr.h,e),s=Uc(us.s,Hr.s,e),o=Uc(us.l,Hr.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new Vt;Vt.NAMES=Mm;let G1=0;class is extends ro{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=Yi(),this.name="",this.blending=Xs,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wf,this.blendDst=Xf,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(i.blending=this.blending),this.side!==Ss&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wf&&(i.blendSrc=this.blendSrc),this.blendDst!==Xf&&(i.blendDst=this.blendDst),this.blendEquation!==Fs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Jo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==uo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==uo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==uo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const a=[];for(const r in o){const l=o[r];delete l.metadata,a.push(l)}return a}if(e){const o=s(t.textures),a=s(t.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class En extends is{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const qe=new D,Vr=new Ct;class le{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ru,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Vr.fromBufferAttribute(this,e),Vr.applyMatrix3(t),this.setXY(e,Vr.x,Vr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Si(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ce(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Si(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Si(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Si(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Si(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array),s=Ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array),s=Ce(s,this.array),o=Ce(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ru&&(t.usage=this.usage),t}}class Sm extends le{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class wm extends le{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class se extends le{constructor(t,e,i){super(new Float32Array(t),e,i)}}let W1=0;const Vn=new ce,Qc=new je,Mo=new D,zn=new lo,Ta=new lo,nn=new D;class xe extends ro{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ym(t)?wm:Sm)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new fe().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,i){return Vn.makeTranslation(t,e,i),this.applyMatrix4(Vn),this}scale(t,e,i){return Vn.makeScale(t,e,i),this.applyMatrix4(Vn),this}lookAt(t){return Qc.lookAt(t),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mo).negate(),this.translate(Mo.x,Mo.y,Mo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(i,3))}else{for(let i=0,s=e.count;i<s;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];zn.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){const r=e[o];Ta.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(zn.min,Ta.min),zn.expandByPoint(nn),nn.addVectors(zn.max,Ta.max),zn.expandByPoint(nn)):(zn.expandByPoint(Ta.min),zn.expandByPoint(Ta.max))}zn.getCenter(i);let s=0;for(let o=0,a=t.count;o<a;o++)nn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(nn));if(e)for(let o=0,a=e.length;o<a;o++){const r=e[o],l=this.morphTargetsRelative;for(let c=0,f=r.count;c<f;c++)nn.fromBufferAttribute(r,c),l&&(Mo.fromBufferAttribute(t,c),nn.add(Mo)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new le(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let A=0;A<i.count;A++)r[A]=new D,l[A]=new D;const c=new D,f=new D,u=new D,h=new Ct,d=new Ct,g=new Ct,v=new D,m=new D;function p(A,w,S){c.fromBufferAttribute(i,A),f.fromBufferAttribute(i,w),u.fromBufferAttribute(i,S),h.fromBufferAttribute(o,A),d.fromBufferAttribute(o,w),g.fromBufferAttribute(o,S),f.sub(c),u.sub(c),d.sub(h),g.sub(h);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(v.copy(f).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(L),r[A].add(v),r[w].add(v),r[S].add(v),l[A].add(m),l[w].add(m),l[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,w=_.length;A<w;++A){const S=_[A],L=S.start,H=S.count;for(let B=L,O=L+H;B<O;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const x=new D,y=new D,P=new D,E=new D;function T(A){P.fromBufferAttribute(s,A),E.copy(P);const w=r[A];x.copy(w),x.sub(P.multiplyScalar(P.dot(w))).normalize(),y.crossVectors(E,w);const L=y.dot(l[A])<0?-1:1;a.setXYZW(A,x.x,x.y,x.z,L)}for(let A=0,w=_.length;A<w;++A){const S=_[A],L=S.start,H=S.count;for(let B=L,O=L+H;B<O;B+=3)T(t.getX(B+0)),T(t.getX(B+1)),T(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const s=new D,o=new D,a=new D,r=new D,l=new D,c=new D,f=new D,u=new D;if(t)for(let h=0,d=t.count;h<d;h+=3){const g=t.getX(h+0),v=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),f.subVectors(a,o),u.subVectors(s,o),f.cross(u),r.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),r.add(f),l.add(f),c.add(f),i.setXYZ(g,r.x,r.y,r.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),o.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,o),u.subVectors(s,o),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(r,l){const c=r.array,f=r.itemSize,u=r.normalized,h=new c.constructor(l.length*f);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){r.isInterleavedBufferAttribute?d=l[v]*r.data.stride+r.offset:d=l[v]*f;for(let p=0;p<f;p++)h[g++]=c[d++]}return new le(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new xe,i=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=t(l,i);e.setAttribute(r,c)}const o=this.morphAttributes;for(const r in o){const l=[],c=o[r];for(let f=0,u=c.length;f<u;f++){const h=c[f],d=t(h,i);l.push(d)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){const d=c[u];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(e))}const o=t.morphAttributes;for(const c in o){const f=[],u=o[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,f=a.length;c<f;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kd=new ce,Is=new vr,Gr=new co,Ud=new D,Wr=new D,Xr=new D,jr=new D,tf=new D,qr=new D,Nd=new D,Yr=new D;class pe extends je{constructor(t=new xe,e=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(o&&r){qr.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const f=r[l],u=o[l];f!==0&&(tf.fromBufferAttribute(u,t),a?qr.addScaledVector(tf,f):qr.addScaledVector(tf.sub(e),f))}e.add(qr)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gr.copy(i.boundingSphere),Gr.applyMatrix4(o),Is.copy(t.ray).recast(t.near),!(Gr.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Gr,Ud)===null||Is.origin.distanceToSquared(Ud)>(t.far-t.near)**2))&&(kd.copy(o).invert(),Is.copy(t.ray).applyMatrix4(kd),!(i.boundingBox!==null&&Is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,i){let s;const o=this.geometry,a=this.material,r=o.index,l=o.attributes.position,c=o.attributes.uv,f=o.attributes.uv1,u=o.attributes.normal,h=o.groups,d=o.drawRange;if(r!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),x=Math.min(r.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,P=x;y<P;y+=3){const E=r.getX(y),T=r.getX(y+1),A=r.getX(y+2);s=Kr(this,p,t,i,c,f,u,E,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(r.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const _=r.getX(m),x=r.getX(m+1),y=r.getX(m+2);s=Kr(this,a,t,i,c,f,u,_,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,P=x;y<P;y+=3){const E=y,T=y+1,A=y+2;s=Kr(this,p,t,i,c,f,u,E,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const _=m,x=m+1,y=m+2;s=Kr(this,a,t,i,c,f,u,_,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function X1(n,t,e,i,s,o,a,r){let l;if(t.side===wn?l=i.intersectTriangle(a,o,s,!0,r):l=i.intersectTriangle(s,o,a,t.side===Ss,r),l===null)return null;Yr.copy(r),Yr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Yr);return c<e.near||c>e.far?null:{distance:c,point:Yr.clone(),object:n}}function Kr(n,t,e,i,s,o,a,r,l,c){n.getVertexPosition(r,Wr),n.getVertexPosition(l,Xr),n.getVertexPosition(c,jr);const f=X1(n,t,e,i,Wr,Xr,jr,Nd);if(f){const u=new D;Xn.getBarycoord(Nd,Wr,Xr,jr,u),s&&(f.uv=Xn.getInterpolatedAttribute(s,r,l,c,u,new Ct)),o&&(f.uv1=Xn.getInterpolatedAttribute(o,r,l,c,u,new Ct)),a&&(f.normal=Xn.getInterpolatedAttribute(a,r,l,c,u,new D),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a:r,b:l,c,normal:new D,materialIndex:0};Xn.getNormal(Wr,Xr,jr,h.normal),f.face=h,f.barycoord=u}return f}class Cs extends xe{constructor(t=1,e=1,i=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:a};const r=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);const l=[],c=[],f=[],u=[];let h=0,d=0;g("z","y","x",-1,-1,i,e,t,a,o,0),g("z","y","x",1,-1,i,e,-t,a,o,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,o,4),g("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(u,2));function g(v,m,p,_,x,y,P,E,T,A,w){const S=y/T,L=P/A,H=y/2,B=P/2,O=E/2,F=T+1,N=A+1;let W=0,U=0;const nt=new D;for(let Z=0;Z<N;Z++){const X=Z*L-B;for(let V=0;V<F;V++){const et=V*S-H;nt[v]=et*_,nt[m]=X*x,nt[p]=O,c.push(nt.x,nt.y,nt.z),nt[v]=0,nt[m]=0,nt[p]=E>0?1:-1,f.push(nt.x,nt.y,nt.z),u.push(V/T),u.push(1-Z/A),W+=1}}for(let Z=0;Z<A;Z++)for(let X=0;X<T;X++){const V=h+X+F*Z,et=h+X+F*(Z+1),J=h+(X+1)+F*(Z+1),q=h+(X+1)+F*Z;l.push(V,et,q),l.push(et,J,q),U+=6}r.addGroup(d,U,w),d+=U,h+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ia(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function _n(n){const t={};for(let e=0;e<n.length;e++){const i=ia(n[e]);for(const s in i)t[s]=i[s]}return t}function j1(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Em(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}const gh={clone:ia,merge:_n};var q1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Be extends is{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q1,this.fragmentShader=Y1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ia(t.uniforms),this.uniformsGroups=j1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Tm extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hs=new D,zd=new Ct,Od=new Ct;class On extends Tm{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Pu*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ll*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pu*2*Math.atan(Math.tan(Ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,zd,Od),e.subVectors(Od,zd)}setViewOffset(t,e,i,s,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ll*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;o+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const r=this.filmOffset;r!==0&&(o+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const So=-90,wo=1;class K1 extends je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new On(So,wo,t,e);s.layers=this.layers,this.add(s);const o=new On(So,wo,t,e);o.layers=this.layers,this.add(o);const a=new On(So,wo,t,e);a.layers=this.layers,this.add(a);const r=new On(So,wo,t,e);r.layers=this.layers,this.add(r);const l=new On(So,wo,t,e);l.layers=this.layers,this.add(l);const c=new On(So,wo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,a,r,l]=e;for(const c of e)this.remove(c);if(t===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,l,c,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,r),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Am extends pn{constructor(t,e,i,s,o,a,r,l,c,f){t=t!==void 0?t:[],e=e!==void 0?e:Qo,super(t,e,i,s,o,a,r,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Z1 extends Zs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Am(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ei}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cs(5,5,5),o=new Be({name:"CubemapFromEquirect",uniforms:ia(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:ys});o.uniforms.tEquirect.value=e;const a=new pe(s,o),r=e.minFilter;return e.minFilter===Hs&&(e.minFilter=Ei),new K1(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(o)}}const ef=new D,J1=new D,Q1=new fe;class ds{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ef.subVectors(i,e).cross(J1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ef),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Q1.getNormalMatrix(t),s=this.coplanarPoint(ef).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ks=new co,Zr=new D;class vh{constructor(t=new ds,e=new ds,i=new ds,s=new ds,o=new ds,a=new ds){this.planes=[t,e,i,s,o,a]}set(t,e,i,s,o,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(s),r[4].copy(o),r[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Xi){const i=this.planes,s=t.elements,o=s[0],a=s[1],r=s[2],l=s[3],c=s[4],f=s[5],u=s[6],h=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],_=s[13],x=s[14],y=s[15];if(i[0].setComponents(l-o,h-c,m-d,y-p).normalize(),i[1].setComponents(l+o,h+c,m+d,y+p).normalize(),i[2].setComponents(l+a,h+f,m+g,y+_).normalize(),i[3].setComponents(l-a,h-f,m-g,y-_).normalize(),i[4].setComponents(l-r,h-u,m-v,y-x).normalize(),e===Xi)i[5].setComponents(l+r,h+u,m+v,y+x).normalize();else if(e===Bl)i[5].setComponents(r,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){return ks.center.set(0,0,0),ks.radius=.7071067811865476,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Zr.x=s.normal.x>0?t.max.x:t.min.x,Zr.y=s.normal.y>0?t.max.y:t.min.y,Zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Cm(){let n=null,t=!1,e=null,i=null;function s(o,a){e(o,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function tx(n){const t=new WeakMap;function e(r,l){const c=r.array,f=r.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,f),r.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:u}}function i(r,l,c){const f=l.array,u=l.updateRanges;if(n.bindBuffer(c,r),u.length===0)n.bufferSubData(c,0,f);else{u.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<u.length;d++){const g=u[h],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,u[h]=v)}u.length=h+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];n.bufferSubData(c,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(n.deleteBuffer(l.buffer),t.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const f=t.get(r);(!f||f.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:s,remove:o,update:a}}class fo extends xe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,a=e/2,r=Math.floor(i),l=Math.floor(s),c=r+1,f=l+1,u=t/r,h=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<f;p++){const _=p*h-a;for(let x=0;x<c;x++){const y=x*u-o;g.push(y,-_,0),v.push(0,0,1),m.push(x/r),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<r;_++){const x=_+c*p,y=_+c*(p+1),P=_+1+c*(p+1),E=_+1+c*p;d.push(x,y,E),d.push(y,P,E)}this.setIndex(d),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fo(t.width,t.height,t.widthSegments,t.heightSegments)}}var ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nx=`#ifdef USE_ALPHAHASH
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
#endif`,ix=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ox=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rx=`#ifdef USE_AOMAP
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
#endif`,lx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cx=`#ifdef USE_BATCHING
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
#endif`,fx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,px=`#ifdef USE_IRIDESCENCE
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
#endif`,mx=`#ifdef USE_BUMPMAP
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wx=`#define PI 3.141592653589793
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
} // validated`,Ex=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ix=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$x=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hx=`#ifdef USE_GRADIENTMAP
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
}`,Vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xx=`uniform bool receiveShadow;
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
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jx=`PhysicalMaterial material;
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
#endif`,Qx=`struct PhysicalMaterial {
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
}`,ty=`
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
#endif`,ey=`#if defined( RE_IndirectDiffuse )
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ay=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ry=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ly=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fy=`#if defined( USE_POINTS_UV )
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
#endif`,uy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,py=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,my=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gy=`#ifdef USE_MORPHTARGETS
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
#endif`,vy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,by=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,My=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sy=`#ifdef USE_NORMALMAP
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
#endif`,wy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ey=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ty=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ay=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ry=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Py=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ly=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Iy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ky=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Oy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fy=`float getShadowMask() {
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
}`,$y=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,Hy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vy=`#ifdef USE_SKINNING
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
#endif`,Gy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qy=`#ifdef USE_TRANSMISSION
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
#endif`,Yy=`#ifdef USE_TRANSMISSION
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const t_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e_=`uniform sampler2D t2D;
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`#include <common>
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
}`,r_=`#if DEPTH_PACKING == 3200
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
}`,l_=`#define DISTANCE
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
}`,c_=`#define DISTANCE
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h_=`uniform float scale;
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
}`,d_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#define LAMBERT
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
}`,v_=`#define LAMBERT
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
}`,x_=`#define MATCAP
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
}`,y_=`#define MATCAP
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
}`,__=`#define NORMAL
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
}`,b_=`#define NORMAL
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
}`,M_=`#define PHONG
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
}`,S_=`#define PHONG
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
}`,w_=`#define STANDARD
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
}`,E_=`#define STANDARD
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
}`,T_=`#define TOON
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
}`,A_=`#define TOON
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
}`,C_=`uniform float size;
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
}`,R_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,L_=`uniform vec3 color;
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
}`,D_=`uniform float rotation;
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
}`,I_=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:ex,alphahash_pars_fragment:nx,alphamap_fragment:ix,alphamap_pars_fragment:sx,alphatest_fragment:ox,alphatest_pars_fragment:ax,aomap_fragment:rx,aomap_pars_fragment:lx,batching_pars_vertex:cx,batching_vertex:fx,begin_vertex:ux,beginnormal_vertex:hx,bsdfs:dx,iridescence_fragment:px,bumpmap_pars_fragment:mx,clipping_planes_fragment:gx,clipping_planes_pars_fragment:vx,clipping_planes_pars_vertex:xx,clipping_planes_vertex:yx,color_fragment:_x,color_pars_fragment:bx,color_pars_vertex:Mx,color_vertex:Sx,common:wx,cube_uv_reflection_fragment:Ex,defaultnormal_vertex:Tx,displacementmap_pars_vertex:Ax,displacementmap_vertex:Cx,emissivemap_fragment:Rx,emissivemap_pars_fragment:Px,colorspace_fragment:Lx,colorspace_pars_fragment:Dx,envmap_fragment:Ix,envmap_common_pars_fragment:kx,envmap_pars_fragment:Ux,envmap_pars_vertex:Nx,envmap_physical_pars_fragment:jx,envmap_vertex:zx,fog_vertex:Ox,fog_pars_vertex:Fx,fog_fragment:$x,fog_pars_fragment:Bx,gradientmap_pars_fragment:Hx,lightmap_pars_fragment:Vx,lights_lambert_fragment:Gx,lights_lambert_pars_fragment:Wx,lights_pars_begin:Xx,lights_toon_fragment:qx,lights_toon_pars_fragment:Yx,lights_phong_fragment:Kx,lights_phong_pars_fragment:Zx,lights_physical_fragment:Jx,lights_physical_pars_fragment:Qx,lights_fragment_begin:ty,lights_fragment_maps:ey,lights_fragment_end:ny,logdepthbuf_fragment:iy,logdepthbuf_pars_fragment:sy,logdepthbuf_pars_vertex:oy,logdepthbuf_vertex:ay,map_fragment:ry,map_pars_fragment:ly,map_particle_fragment:cy,map_particle_pars_fragment:fy,metalnessmap_fragment:uy,metalnessmap_pars_fragment:hy,morphinstance_vertex:dy,morphcolor_vertex:py,morphnormal_vertex:my,morphtarget_pars_vertex:gy,morphtarget_vertex:vy,normal_fragment_begin:xy,normal_fragment_maps:yy,normal_pars_fragment:_y,normal_pars_vertex:by,normal_vertex:My,normalmap_pars_fragment:Sy,clearcoat_normal_fragment_begin:wy,clearcoat_normal_fragment_maps:Ey,clearcoat_pars_fragment:Ty,iridescence_pars_fragment:Ay,opaque_fragment:Cy,packing:Ry,premultiplied_alpha_fragment:Py,project_vertex:Ly,dithering_fragment:Dy,dithering_pars_fragment:Iy,roughnessmap_fragment:ky,roughnessmap_pars_fragment:Uy,shadowmap_pars_fragment:Ny,shadowmap_pars_vertex:zy,shadowmap_vertex:Oy,shadowmask_pars_fragment:Fy,skinbase_vertex:$y,skinning_pars_vertex:By,skinning_vertex:Hy,skinnormal_vertex:Vy,specularmap_fragment:Gy,specularmap_pars_fragment:Wy,tonemapping_fragment:Xy,tonemapping_pars_fragment:jy,transmission_fragment:qy,transmission_pars_fragment:Yy,uv_pars_fragment:Ky,uv_pars_vertex:Zy,uv_vertex:Jy,worldpos_vertex:Qy,background_vert:t_,background_frag:e_,backgroundCube_vert:n_,backgroundCube_frag:i_,cube_vert:s_,cube_frag:o_,depth_vert:a_,depth_frag:r_,distanceRGBA_vert:l_,distanceRGBA_frag:c_,equirect_vert:f_,equirect_frag:u_,linedashed_vert:h_,linedashed_frag:d_,meshbasic_vert:p_,meshbasic_frag:m_,meshlambert_vert:g_,meshlambert_frag:v_,meshmatcap_vert:x_,meshmatcap_frag:y_,meshnormal_vert:__,meshnormal_frag:b_,meshphong_vert:M_,meshphong_frag:S_,meshphysical_vert:w_,meshphysical_frag:E_,meshtoon_vert:T_,meshtoon_frag:A_,points_vert:C_,points_frag:R_,shadow_vert:P_,shadow_frag:L_,sprite_vert:D_,sprite_frag:I_},Ut={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},_i={basic:{uniforms:_n([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:_n([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:_n([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:_n([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:_n([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:_n([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:_n([Ut.points,Ut.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:_n([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:_n([Ut.common,Ut.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:_n([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:_n([Ut.sprite,Ut.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:_n([Ut.common,Ut.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:_n([Ut.lights,Ut.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};_i.physical={uniforms:_n([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const Jr={r:0,b:0,g:0},Us=new Hn,k_=new ce;function U_(n,t,e,i,s,o,a){const r=new Vt(0);let l=o===!0?0:1,c,f,u=null,h=0,d=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1;const y=g(_);y===null?p(r,l):y&&y.isColor&&(p(y,1),x=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,x){const y=g(x);y&&(y.isCubeTexture||y.mapping===lc)?(f===void 0&&(f=new pe(new Cs(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:ia(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(P,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Us.copy(x.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(k_.makeRotationFromEuler(Us)),f.material.toneMapped=Ee.getTransfer(y.colorSpace)!==Ae,(u!==y||h!==y.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,u=y,h=y.version,d=n.toneMapping),f.layers.enableAll(),_.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new pe(new fo(2,2),new Be({name:"BackgroundMaterial",uniforms:ia(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Ee.getTransfer(y.colorSpace)!==Ae,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,x){_.getRGB(Jr,Em(n)),i.buffers.color.setClear(Jr.r,Jr.g,Jr.b,x,a)}return{getClearColor:function(){return r},setClearColor:function(_,x=1){r.set(_),l=x,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(r,l)},render:v,addToRenderList:m}}function N_(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let o=s,a=!1;function r(S,L,H,B,O){let F=!1;const N=u(B,H,L);o!==N&&(o=N,c(o.object)),F=d(S,B,H,O),F&&g(S,B,H,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,y(S,L,H,B),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function f(S){return n.deleteVertexArray(S)}function u(S,L,H){const B=H.wireframe===!0;let O=i[S.id];O===void 0&&(O={},i[S.id]=O);let F=O[L.id];F===void 0&&(F={},O[L.id]=F);let N=F[B];return N===void 0&&(N=h(l()),F[B]=N),N}function h(S){const L=[],H=[],B=[];for(let O=0;O<e;O++)L[O]=0,H[O]=0,B[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:B,object:S,attributes:{},index:null}}function d(S,L,H,B){const O=o.attributes,F=L.attributes;let N=0;const W=H.getAttributes();for(const U in W)if(W[U].location>=0){const Z=O[U];let X=F[U];if(X===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(X=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(X=S.instanceColor)),Z===void 0||Z.attribute!==X||X&&Z.data!==X.data)return!0;N++}return o.attributesNum!==N||o.index!==B}function g(S,L,H,B){const O={},F=L.attributes;let N=0;const W=H.getAttributes();for(const U in W)if(W[U].location>=0){let Z=F[U];Z===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor));const X={};X.attribute=Z,Z&&Z.data&&(X.data=Z.data),O[U]=X,N++}o.attributes=O,o.attributesNum=N,o.index=B}function v(){const S=o.newAttributes;for(let L=0,H=S.length;L<H;L++)S[L]=0}function m(S){p(S,0)}function p(S,L){const H=o.newAttributes,B=o.enabledAttributes,O=o.attributeDivisors;H[S]=1,B[S]===0&&(n.enableVertexAttribArray(S),B[S]=1),O[S]!==L&&(n.vertexAttribDivisor(S,L),O[S]=L)}function _(){const S=o.newAttributes,L=o.enabledAttributes;for(let H=0,B=L.length;H<B;H++)L[H]!==S[H]&&(n.disableVertexAttribArray(H),L[H]=0)}function x(S,L,H,B,O,F,N){N===!0?n.vertexAttribIPointer(S,L,H,O,F):n.vertexAttribPointer(S,L,H,B,O,F)}function y(S,L,H,B){v();const O=B.attributes,F=H.getAttributes(),N=L.defaultAttributeValues;for(const W in F){const U=F[W];if(U.location>=0){let nt=O[W];if(nt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor)),nt!==void 0){const Z=nt.normalized,X=nt.itemSize,V=t.get(nt);if(V===void 0)continue;const et=V.buffer,J=V.type,q=V.bytesPerElement,lt=J===n.INT||J===n.UNSIGNED_INT||nt.gpuType===rh;if(nt.isInterleavedBufferAttribute){const xt=nt.data,Nt=xt.stride,Et=nt.offset;if(xt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<U.locationSize;Rt++)p(U.location+Rt,xt.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Rt=0;Rt<U.locationSize;Rt++)m(U.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,et);for(let Rt=0;Rt<U.locationSize;Rt++)x(U.location+Rt,X/U.locationSize,J,Z,Nt*q,(Et+X/U.locationSize*Rt)*q,lt)}else{if(nt.isInstancedBufferAttribute){for(let xt=0;xt<U.locationSize;xt++)p(U.location+xt,nt.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let xt=0;xt<U.locationSize;xt++)m(U.location+xt);n.bindBuffer(n.ARRAY_BUFFER,et);for(let xt=0;xt<U.locationSize;xt++)x(U.location+xt,X/U.locationSize,J,Z,X*q,X/U.locationSize*xt*q,lt)}}else if(N!==void 0){const Z=N[W];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(U.location,Z);break;case 3:n.vertexAttrib3fv(U.location,Z);break;case 4:n.vertexAttrib4fv(U.location,Z);break;default:n.vertexAttrib1fv(U.location,Z)}}}}_()}function P(){A();for(const S in i){const L=i[S];for(const H in L){const B=L[H];for(const O in B)f(B[O].object),delete B[O];delete L[H]}delete i[S]}}function E(S){if(i[S.id]===void 0)return;const L=i[S.id];for(const H in L){const B=L[H];for(const O in B)f(B[O].object),delete B[O];delete L[H]}delete i[S.id]}function T(S){for(const L in i){const H=i[L];if(H[S.id]===void 0)continue;const B=H[S.id];for(const O in B)f(B[O].object),delete B[O];delete H[S.id]}}function A(){w(),a=!0,o!==s&&(o=s,c(o.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:A,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function z_(n,t,e){let i;function s(c){i=c}function o(c,f){n.drawArrays(i,c,f),e.update(f,i,1)}function a(c,f,u){u!==0&&(n.drawArraysInstanced(i,c,f,u),e.update(f,i,u))}function r(c,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,u);let d=0;for(let g=0;g<u;g++)d+=f[g];e.update(d,i,1)}function l(c,f,u,h){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],f[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,f,0,h,0,u);let g=0;for(let v=0;v<u;v++)g+=f[v]*h[v];e.update(g,i,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function O_(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==pi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(T){const A=T===gr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Qi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ti&&!A)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:P,maxSamples:E}}function F_(n){const t=this;let e=null,i=0,s=!1,o=!1;const a=new ds,r=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const d=u.length!==0||h||i!==0||s;return s=h,i=u.length,d},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||o&&!m)o?f(null):c();else{const _=o?0:i,x=_*4;let y=p.clippingState||null;l.value=y,y=f(g,h,x,d);for(let P=0;P!==x;++P)y[P]=e[P];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,h,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,_=h.matrixWorldInverse;r.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=d;x!==v;++x,y+=4)a.copy(u[x]).applyMatrix4(_,r),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function $_(n){let t=new WeakMap;function e(a,r){return r===tu?a.mapping=Qo:r===eu&&(a.mapping=ta),a}function i(a){if(a&&a.isTexture){const r=a.mapping;if(r===tu||r===eu)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Z1(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const r=a.target;r.removeEventListener("dispose",s);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}class Rm extends Tm{constructor(t=-1,e=1,i=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,a=i+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,r-=f*this.view.offsetY,l=r-f*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Fo=4,Fd=[.125,.215,.35,.446,.526,.582],$s=20,nf=new Rm,$d=new Vt;let sf=null,of=0,af=0,rf=!1;const Os=(1+Math.sqrt(5))/2,Eo=1/Os,Bd=[new D(-Os,Eo,0),new D(Os,Eo,0),new D(-Eo,0,Os),new D(Eo,0,Os),new D(0,Os,-Eo),new D(0,Os,Eo),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Hd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){sf=this._renderer.getRenderTarget(),of=this._renderer.getActiveCubeFace(),af=this._renderer.getActiveMipmapLevel(),rf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,i,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sf,of,af),this._renderer.xr.enabled=rf,t.scissorTest=!1,Qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qo||t.mapping===ta?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sf=this._renderer.getRenderTarget(),of=this._renderer.getActiveCubeFace(),af=this._renderer.getActiveMipmapLevel(),rf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ei,minFilter:Ei,generateMipmaps:!1,type:gr,format:pi,colorSpace:pa,depthBuffer:!1},s=Vd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vd(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B_(o)),this._blurMaterial=H_(o,t,e)}return s}_compileMaterial(t){const e=new pe(this._lodPlanes[0],t);this._renderer.compile(e,nf)}_sceneToCubeUV(t,e,i,s){const r=new On(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,h=f.toneMapping;f.getClearColor($d),f.toneMapping=_s,f.autoClear=!1;const d=new En({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),g=new pe(new Cs,d);let v=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy($d),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(r.up.set(0,l[p],0),r.lookAt(c[p],0,0)):_===1?(r.up.set(0,0,l[p]),r.lookAt(0,c[p],0)):(r.up.set(0,l[p],0),r.lookAt(0,0,c[p]));const x=this._cubeSize;Qr(s,_*x,p>2?x:0,x,x),f.setRenderTarget(s),v&&f.render(g,r),f.render(t,r)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=h,f.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Qo||t.mapping===ta;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gd());const o=s?this._cubemapMaterial:this._equirectMaterial,a=new pe(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=t;const l=this._cubeSize;Qr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,nf)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=Bd[(s-o-1)%Bd.length];this._blur(t,o-1,o,a,r)}e.autoClear=i}_blur(t,e,i,s,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",o),this._halfBlur(a,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new pe(this._lodPlanes[s],c),h=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*$s-1),v=o/g,m=isFinite(o)?1+Math.floor(f*v):$s;m>$s&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$s}`);const p=[];let _=0;for(let T=0;T<$s;++T){const A=T/v,w=Math.exp(-A*A/2);p.push(w),T===0?_+=w:T<m&&(_+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",r&&(h.poleAxis.value=r);const{_lodMax:x}=this;h.dTheta.value=g,h.mipInt.value=x-i;const y=this._sizeLods[s],P=3*y*(s>x-Fo?s-x+Fo:0),E=4*(this._cubeSize-y);Qr(e,P,E,3*y,2*y),l.setRenderTarget(e),l.render(u,nf)}}function B_(n){const t=[],e=[],i=[];let s=n;const o=n-Fo+1+Fd.length;for(let a=0;a<o;a++){const r=Math.pow(2,s);e.push(r);let l=1/r;a>n-Fo?l=Fd[a-n+Fo-1]:a===0&&(l=0),i.push(l);const c=1/(r-2),f=-c,u=1+c,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*d),x=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let E=0;E<d;E++){const T=E%3*2/3-1,A=E>2?0:-1,w=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];_.set(w,v*g*E),x.set(h,m*g*E);const S=[E,E,E,E,E,E];y.set(S,p*g*E)}const P=new xe;P.setAttribute("position",new le(_,v)),P.setAttribute("uv",new le(x,m)),P.setAttribute("faceIndex",new le(y,p)),t.push(P),s>Fo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Vd(n,t,e){const i=new Zs(n,t,e);return i.texture.mapping=lc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function H_(n,t,e){const i=new Float32Array($s),s=new D(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:$s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xh(),fragmentShader:`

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
		`,blending:ys,depthTest:!1,depthWrite:!1})}function Gd(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xh(),fragmentShader:`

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
		`,blending:ys,depthTest:!1,depthWrite:!1})}function Wd(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ys,depthTest:!1,depthWrite:!1})}function xh(){return`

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
	`}function V_(n){let t=new WeakMap,e=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===tu||l===eu,f=l===Qo||l===ta;if(c||f){let u=t.get(r);const h=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==h)return e===null&&(e=new Hd(n)),u=c?e.fromEquirectangular(r,u):e.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),u.texture;if(u!==void 0)return u.texture;{const d=r.image;return c&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new Hd(n)),u=c?e.fromEquirectangular(r):e.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),r.addEventListener("dispose",o),u.texture):null}}}return r}function s(r){let l=0;const c=6;for(let f=0;f<c;f++)r[f]!==void 0&&l++;return l===c}function o(r){const l=r.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function G_(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Oa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function W_(n,t,e,i){const s={},o=new WeakMap;function a(u){const h=u.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);for(const g in h.morphAttributes){const v=h.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}h.removeEventListener("dispose",a),delete s[h.id];const d=o.get(h);d&&(t.remove(d),o.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function r(u,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function l(u){const h=u.attributes;for(const g in h)t.update(h[g],n.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const v=d[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],n.ARRAY_BUFFER)}}function c(u){const h=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let x=0,y=_.length;x<y;x+=3){const P=_[x+0],E=_[x+1],T=_[x+2];h.push(P,E,E,T,T,P)}}else if(g!==void 0){const _=g.array;v=g.version;for(let x=0,y=_.length/3-1;x<y;x+=3){const P=x+0,E=x+1,T=x+2;h.push(P,E,E,T,T,P)}}else return;const m=new(ym(h)?wm:Sm)(h,1);m.version=v;const p=o.get(u);p&&t.remove(p),o.set(u,m)}function f(u){const h=o.get(u);if(h){const d=u.index;d!==null&&h.version<d.version&&c(u)}else c(u);return o.get(u)}return{get:r,update:l,getWireframeAttribute:f}}function X_(n,t,e){let i;function s(h){i=h}let o,a;function r(h){o=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,o,h*a),e.update(d,i,1)}function c(h,d,g){g!==0&&(n.drawElementsInstanced(i,d,o,h*a,g),e.update(d,i,g))}function f(h,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(h,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,o,h,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*v[_];e.update(p,i,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function j_(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,r){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=r*(o/3);break;case n.LINES:e.lines+=r*(o/2);break;case n.LINE_STRIP:e.lines+=r*(o-1);break;case n.LINE_LOOP:e.lines+=r*o;break;case n.POINTS:e.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function q_(n,t,e){const i=new WeakMap,s=new Ve;function o(a,r,l){const c=a.morphTargetInfluences,f=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=f!==void 0?f.length:0;let h=i.get(r);if(h===void 0||h.count!==u){let w=function(){T.dispose(),i.delete(r),r.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();const d=r.morphAttributes.position!==void 0,g=r.morphAttributes.normal!==void 0,v=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],p=r.morphAttributes.normal||[],_=r.morphAttributes.color||[];let x=0;d===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let y=r.attributes.position.count*x,P=1;y>t.maxTextureSize&&(P=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const E=new Float32Array(y*P*4*u),T=new bm(E,y,P,u);T.type=Ti,T.needsUpdate=!0;const A=x*4;for(let S=0;S<u;S++){const L=m[S],H=p[S],B=_[S],O=y*P*4*S;for(let F=0;F<L.count;F++){const N=F*A;d===!0&&(s.fromBufferAttribute(L,F),E[O+N+0]=s.x,E[O+N+1]=s.y,E[O+N+2]=s.z,E[O+N+3]=0),g===!0&&(s.fromBufferAttribute(H,F),E[O+N+4]=s.x,E[O+N+5]=s.y,E[O+N+6]=s.z,E[O+N+7]=0),v===!0&&(s.fromBufferAttribute(B,F),E[O+N+8]=s.x,E[O+N+9]=s.y,E[O+N+10]=s.z,E[O+N+11]=B.itemSize===4?s.w:1)}}h={count:u,texture:T,size:new Ct(y,P)},i.set(r,h),r.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const g=r.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:o}}function Y_(n,t,e,i){let s=new WeakMap;function o(l){const c=i.render.frame,f=l.geometry,u=t.get(l,f);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return u}function a(){s=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}class Pm extends pn{constructor(t,e,i,s,o,a,r,l,c,f=Wo){if(f!==Wo&&f!==na)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Wo&&(i=Ks),i===void 0&&f===na&&(i=ea),super(null,s,o,a,r,l,f,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:Bn,this.minFilter=l!==void 0?l:Bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Lm=new pn,Xd=new Pm(1,1),Dm=new bm,Im=new N1,km=new Am,jd=[],qd=[],Yd=new Float32Array(16),Kd=new Float32Array(9),Zd=new Float32Array(4);function ma(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=jd[s];if(o===void 0&&(o=new Float32Array(s),jd[s]=o),t!==0){i.toArray(o,0);for(let a=1,r=0;a!==t;++a)r+=e,n[a].toArray(o,r)}return o}function Qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function fc(n,t){let e=qd[t];e===void 0&&(e=new Int32Array(t),qd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function K_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Z_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2fv(this.addr,t),tn(e,t)}}function J_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;n.uniform3fv(this.addr,t),tn(e,t)}}function Q_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4fv(this.addr,t),tn(e,t)}}function tb(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;Zd.set(i),n.uniformMatrix2fv(this.addr,!1,Zd),tn(e,i)}}function eb(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;Kd.set(i),n.uniformMatrix3fv(this.addr,!1,Kd),tn(e,i)}}function nb(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;Yd.set(i),n.uniformMatrix4fv(this.addr,!1,Yd),tn(e,i)}}function ib(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function sb(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2iv(this.addr,t),tn(e,t)}}function ob(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3iv(this.addr,t),tn(e,t)}}function ab(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4iv(this.addr,t),tn(e,t)}}function rb(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function lb(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2uiv(this.addr,t),tn(e,t)}}function cb(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3uiv(this.addr,t),tn(e,t)}}function fb(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4uiv(this.addr,t),tn(e,t)}}function ub(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Xd.compareFunction=xm,o=Xd):o=Lm,e.setTexture2D(t||o,s)}function hb(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Im,s)}function db(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||km,s)}function pb(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Dm,s)}function mb(n){switch(n){case 5126:return K_;case 35664:return Z_;case 35665:return J_;case 35666:return Q_;case 35674:return tb;case 35675:return eb;case 35676:return nb;case 5124:case 35670:return ib;case 35667:case 35671:return sb;case 35668:case 35672:return ob;case 35669:case 35673:return ab;case 5125:return rb;case 36294:return lb;case 36295:return cb;case 36296:return fb;case 35678:case 36198:case 36298:case 36306:case 35682:return ub;case 35679:case 36299:case 36307:return hb;case 35680:case 36300:case 36308:case 36293:return db;case 36289:case 36303:case 36311:case 36292:return pb}}function gb(n,t){n.uniform1fv(this.addr,t)}function vb(n,t){const e=ma(t,this.size,2);n.uniform2fv(this.addr,e)}function xb(n,t){const e=ma(t,this.size,3);n.uniform3fv(this.addr,e)}function yb(n,t){const e=ma(t,this.size,4);n.uniform4fv(this.addr,e)}function _b(n,t){const e=ma(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function bb(n,t){const e=ma(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Mb(n,t){const e=ma(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Sb(n,t){n.uniform1iv(this.addr,t)}function wb(n,t){n.uniform2iv(this.addr,t)}function Eb(n,t){n.uniform3iv(this.addr,t)}function Tb(n,t){n.uniform4iv(this.addr,t)}function Ab(n,t){n.uniform1uiv(this.addr,t)}function Cb(n,t){n.uniform2uiv(this.addr,t)}function Rb(n,t){n.uniform3uiv(this.addr,t)}function Pb(n,t){n.uniform4uiv(this.addr,t)}function Lb(n,t,e){const i=this.cache,s=t.length,o=fc(e,s);Qe(i,o)||(n.uniform1iv(this.addr,o),tn(i,o));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Lm,o[a])}function Db(n,t,e){const i=this.cache,s=t.length,o=fc(e,s);Qe(i,o)||(n.uniform1iv(this.addr,o),tn(i,o));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Im,o[a])}function Ib(n,t,e){const i=this.cache,s=t.length,o=fc(e,s);Qe(i,o)||(n.uniform1iv(this.addr,o),tn(i,o));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||km,o[a])}function kb(n,t,e){const i=this.cache,s=t.length,o=fc(e,s);Qe(i,o)||(n.uniform1iv(this.addr,o),tn(i,o));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Dm,o[a])}function Ub(n){switch(n){case 5126:return gb;case 35664:return vb;case 35665:return xb;case 35666:return yb;case 35674:return _b;case 35675:return bb;case 35676:return Mb;case 5124:case 35670:return Sb;case 35667:case 35671:return wb;case 35668:case 35672:return Eb;case 35669:case 35673:return Tb;case 5125:return Ab;case 36294:return Cb;case 36295:return Rb;case 36296:return Pb;case 35678:case 36198:case 36298:case 36306:case 35682:return Lb;case 35679:case 36299:case 36307:return Db;case 35680:case 36300:case 36308:case 36293:return Ib;case 36289:case 36303:case 36311:case 36292:return kb}}class Nb{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=mb(e.type)}}class zb{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ub(e.type)}}class Ob{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,a=s.length;o!==a;++o){const r=s[o];r.setValue(t,e[r.id],i)}}}const lf=/(\w+)(\])?(\[|\.)?/g;function Jd(n,t){n.seq.push(t),n.map[t.id]=t}function Fb(n,t,e){const i=n.name,s=i.length;for(lf.lastIndex=0;;){const o=lf.exec(i),a=lf.lastIndex;let r=o[1];const l=o[2]==="]",c=o[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===s){Jd(e,c===void 0?new Nb(r,n,t):new zb(r,n,t));break}else{let u=e.map[r];u===void 0&&(u=new Ob(r),Jd(e,u)),e=u}}}class Dl{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),a=t.getUniformLocation(e,o.name);Fb(o,a,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,a=e.length;o!==a;++o){const r=e[o],l=i[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Qd(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const $b=37297;let Bb=0;function Hb(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=s;a<o;a++){const r=a+1;i.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return i.join(`
`)}const tp=new fe;function Vb(n){Ee._getMatrix(tp,Ee.workingColorSpace,n);const t=`mat3( ${tp.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case cc:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ep(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Hb(n.getShaderSource(t),a)}else return s}function Gb(n,t){const e=Vb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wb(n,t){let e;switch(t){case l1:e="Linear";break;case c1:e="Reinhard";break;case f1:e="Cineon";break;case u1:e="ACESFilmic";break;case d1:e="AgX";break;case p1:e="Neutral";break;case h1:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const tl=new D;function Xb(){Ee.getLuminanceCoefficients(tl);const n=tl.x.toFixed(4),t=tl.y.toFixed(4),e=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function qb(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Yb(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),a=o.name;let r=1;o.type===n.FLOAT_MAT2&&(r=2),o.type===n.FLOAT_MAT3&&(r=3),o.type===n.FLOAT_MAT4&&(r=4),e[a]={type:o.type,location:n.getAttribLocation(t,a),locationSize:r}}return e}function Fa(n){return n!==""}function np(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ip(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Kb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(n){return n.replace(Kb,Jb)}const Zb=new Map;function Jb(n,t){let e=ue[t];if(e===void 0){const i=Zb.get(t);if(i!==void 0)e=ue[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Lu(e)}const Qb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sp(n){return n.replace(Qb,t2)}function t2(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function op(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function e2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===am?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===rm?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Vi&&(t="SHADOWMAP_TYPE_VSM"),t}function n2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Qo:case ta:t="ENVMAP_TYPE_CUBE";break;case lc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function i2(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ta:t="ENVMAP_MODE_REFRACTION";break}return t}function s2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ah:t="ENVMAP_BLENDING_MULTIPLY";break;case a1:t="ENVMAP_BLENDING_MIX";break;case r1:t="ENVMAP_BLENDING_ADD";break}return t}function o2(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function a2(n,t,e,i){const s=n.getContext(),o=e.defines;let a=e.vertexShader,r=e.fragmentShader;const l=e2(e),c=n2(e),f=i2(e),u=s2(e),h=o2(e),d=jb(e),g=qb(o),v=s.createProgram();let m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fa).join(`
`),p.length>0&&(p+=`
`)):(m=[op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),p=[op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_s?"#define TONE_MAPPING":"",e.toneMapping!==_s?ue.tonemapping_pars_fragment:"",e.toneMapping!==_s?Wb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Gb("linearToOutputTexel",e.outputColorSpace),Xb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fa).join(`
`)),a=Lu(a),a=np(a,e),a=ip(a,e),r=Lu(r),r=np(r,e),r=ip(r,e),a=sp(a),r=sp(r),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===xd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=_+m+a,y=_+p+r,P=Qd(s,s.VERTEX_SHADER,x),E=Qd(s,s.FRAGMENT_SHADER,y);s.attachShader(v,P),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(L){if(n.debug.checkShaderErrors){const H=s.getProgramInfoLog(v).trim(),B=s.getShaderInfoLog(P).trim(),O=s.getShaderInfoLog(E).trim();let F=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,P,E);else{const W=ep(s,P,"vertex"),U=ep(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+W+`
`+U)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||O==="")&&(N=!1);N&&(L.diagnostics={runnable:F,programLog:H,vertexShader:{log:B,prefix:m},fragmentShader:{log:O,prefix:p}})}s.deleteShader(P),s.deleteShader(E),A=new Dl(s,v),w=Yb(s,v)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,$b)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bb++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=E,this}let r2=0;class l2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new c2(t),e.set(t,i)),i}}class c2{constructor(t){this.id=r2++,this.code=t,this.usedTimes=0}}function f2(n,t,e,i,s,o,a){const r=new mh,l=new l2,c=new Set,f=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,S,L,H,B){const O=H.fog,F=B.geometry,N=w.isMeshStandardMaterial?H.environment:null,W=(w.isMeshStandardMaterial?e:t).get(w.envMap||N),U=W&&W.mapping===lc?W.image.height:null,nt=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const Z=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,X=Z!==void 0?Z.length:0;let V=0;F.morphAttributes.position!==void 0&&(V=1),F.morphAttributes.normal!==void 0&&(V=2),F.morphAttributes.color!==void 0&&(V=3);let et,J,q,lt;if(nt){const be=_i[nt];et=be.vertexShader,J=be.fragmentShader}else et=w.vertexShader,J=w.fragmentShader,l.update(w),q=l.getVertexShaderID(w),lt=l.getFragmentShaderID(w);const xt=n.getRenderTarget(),Nt=n.state.buffers.depth.getReversed(),Et=B.isInstancedMesh===!0,Rt=B.isBatchedMesh===!0,Qt=!!w.map,Yt=!!w.matcap,te=!!W,$=!!w.aoMap,rt=!!w.lightMap,yt=!!w.bumpMap,ut=!!w.normalMap,wt=!!w.displacementMap,Ht=!!w.emissiveMap,I=!!w.metalnessMap,M=!!w.roughnessMap,b=w.anisotropy>0,k=w.clearcoat>0,it=w.dispersion>0,gt=w.iridescence>0,ct=w.sheen>0,kt=w.transmission>0,Lt=b&&!!w.anisotropyMap,St=k&&!!w.clearcoatMap,ie=k&&!!w.clearcoatNormalMap,mt=k&&!!w.clearcoatRoughnessMap,Tt=gt&&!!w.iridescenceMap,zt=gt&&!!w.iridescenceThicknessMap,qt=ct&&!!w.sheenColorMap,Ot=ct&&!!w.sheenRoughnessMap,Zt=!!w.specularMap,Jt=!!w.specularColorMap,me=!!w.specularIntensityMap,G=kt&&!!w.transmissionMap,It=kt&&!!w.thicknessMap,dt=!!w.gradientMap,bt=!!w.alphaMap,Ft=w.alphaTest>0,$t=!!w.alphaHash,ae=!!w.extensions;let ke=_s;w.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(ke=n.toneMapping);const en={shaderID:nt,shaderType:w.type,shaderName:w.name,vertexShader:et,fragmentShader:J,defines:w.defines,customVertexShaderID:q,customFragmentShaderID:lt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Rt,batchingColor:Rt&&B._colorsTexture!==null,instancing:Et,instancingColor:Et&&B.instanceColor!==null,instancingMorph:Et&&B.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:xt===null?n.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:pa,alphaToCoverage:!!w.alphaToCoverage,map:Qt,matcap:Yt,envMap:te,envMapMode:te&&W.mapping,envMapCubeUVHeight:U,aoMap:$,lightMap:rt,bumpMap:yt,normalMap:ut,displacementMap:h&&wt,emissiveMap:Ht,normalMapObjectSpace:ut&&w.normalMapType===x1,normalMapTangentSpace:ut&&w.normalMapType===ph,metalnessMap:I,roughnessMap:M,anisotropy:b,anisotropyMap:Lt,clearcoat:k,clearcoatMap:St,clearcoatNormalMap:ie,clearcoatRoughnessMap:mt,dispersion:it,iridescence:gt,iridescenceMap:Tt,iridescenceThicknessMap:zt,sheen:ct,sheenColorMap:qt,sheenRoughnessMap:Ot,specularMap:Zt,specularColorMap:Jt,specularIntensityMap:me,transmission:kt,transmissionMap:G,thicknessMap:It,gradientMap:dt,opaque:w.transparent===!1&&w.blending===Xs&&w.alphaToCoverage===!1,alphaMap:bt,alphaTest:Ft,alphaHash:$t,combine:w.combine,mapUv:Qt&&v(w.map.channel),aoMapUv:$&&v(w.aoMap.channel),lightMapUv:rt&&v(w.lightMap.channel),bumpMapUv:yt&&v(w.bumpMap.channel),normalMapUv:ut&&v(w.normalMap.channel),displacementMapUv:wt&&v(w.displacementMap.channel),emissiveMapUv:Ht&&v(w.emissiveMap.channel),metalnessMapUv:I&&v(w.metalnessMap.channel),roughnessMapUv:M&&v(w.roughnessMap.channel),anisotropyMapUv:Lt&&v(w.anisotropyMap.channel),clearcoatMapUv:St&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:ie&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&v(w.sheenRoughnessMap.channel),specularMapUv:Zt&&v(w.specularMap.channel),specularColorMapUv:Jt&&v(w.specularColorMap.channel),specularIntensityMapUv:me&&v(w.specularIntensityMap.channel),transmissionMapUv:G&&v(w.transmissionMap.channel),thicknessMapUv:It&&v(w.thicknessMap.channel),alphaMapUv:bt&&v(w.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ut||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!F.attributes.uv&&(Qt||bt),fog:!!O,useFog:w.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Nt,skinning:B.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:V,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ke,decodeVideoTexture:Qt&&w.map.isVideoTexture===!0&&Ee.getTransfer(w.map.colorSpace)===Ae,decodeVideoTextureEmissive:Ht&&w.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(w.emissiveMap.colorSpace)===Ae,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===$n,flipSided:w.side===wn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ae&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&w.extensions.multiDraw===!0||Rt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return en.vertexUv1s=c.has(1),en.vertexUv2s=c.has(2),en.vertexUv3s=c.has(3),c.clear(),en}function p(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)S.push(L),S.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(_(S,w),x(S,w),S.push(n.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function _(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function x(w,S){r.disableAll(),S.supportsVertexTextures&&r.enable(0),S.instancing&&r.enable(1),S.instancingColor&&r.enable(2),S.instancingMorph&&r.enable(3),S.matcap&&r.enable(4),S.envMap&&r.enable(5),S.normalMapObjectSpace&&r.enable(6),S.normalMapTangentSpace&&r.enable(7),S.clearcoat&&r.enable(8),S.iridescence&&r.enable(9),S.alphaTest&&r.enable(10),S.vertexColors&&r.enable(11),S.vertexAlphas&&r.enable(12),S.vertexUv1s&&r.enable(13),S.vertexUv2s&&r.enable(14),S.vertexUv3s&&r.enable(15),S.vertexTangents&&r.enable(16),S.anisotropy&&r.enable(17),S.alphaHash&&r.enable(18),S.batching&&r.enable(19),S.dispersion&&r.enable(20),S.batchingColor&&r.enable(21),w.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reverseDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),w.push(r.mask)}function y(w){const S=g[w.type];let L;if(S){const H=_i[S];L=gh.clone(H.uniforms)}else L=w.uniforms;return L}function P(w,S){let L;for(let H=0,B=f.length;H<B;H++){const O=f[H];if(O.cacheKey===S){L=O,++L.usedTimes;break}}return L===void 0&&(L=new a2(n,S,w,o),f.push(L)),L}function E(w){if(--w.usedTimes===0){const S=f.indexOf(w);f[S]=f[f.length-1],f.pop(),w.destroy()}}function T(w){l.remove(w)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:E,releaseShaderCache:T,programs:f,dispose:A}}function u2(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let r=n.get(a);return r===void 0&&(r={},n.set(a,r)),r}function i(a){n.delete(a)}function s(a,r,l){n.get(a)[r]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function h2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ap(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function rp(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function a(u,h,d,g,v,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:h,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function r(u,h,d,g,v,m){const p=a(u,h,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,h,d,g,v,m){const p=a(u,h,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,h){e.length>1&&e.sort(u||h2),i.length>1&&i.sort(h||ap),s.length>1&&s.sort(h||ap)}function f(){for(let u=t,h=n.length;u<h;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:r,unshift:l,finish:f,sort:c}}function d2(){let n=new WeakMap;function t(i,s){const o=n.get(i);let a;return o===void 0?(a=new rp,n.set(i,[a])):s>=o.length?(a=new rp,o.push(a)):a=o[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function p2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Vt};break;case"SpotLight":e={position:new D,direction:new D,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function m2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let g2=0;function v2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function x2(n){const t=new p2,e=m2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const s=new D,o=new ce,a=new ce;function r(c){let f=0,u=0,h=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,_=0,x=0,y=0,P=0,E=0,T=0;c.sort(v2);for(let w=0,S=c.length;w<S;w++){const L=c[w],H=L.color,B=L.intensity,O=L.distance,F=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=H.r*B,u+=H.g*B,h+=H.b*B;else if(L.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(L.sh.coefficients[N],B);T++}else if(L.isDirectionalLight){const N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,U=e.get(L);U.shadowIntensity=W.intensity,U.shadowBias=W.bias,U.shadowNormalBias=W.normalBias,U.shadowRadius=W.radius,U.shadowMapSize=W.mapSize,i.directionalShadow[d]=U,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=L.shadow.matrix,_++}i.directional[d]=N,d++}else if(L.isSpotLight){const N=t.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(H).multiplyScalar(B),N.distance=O,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,i.spot[v]=N;const W=L.shadow;if(L.map&&(i.spotLightMap[P]=L.map,P++,W.updateMatrices(L),L.castShadow&&E++),i.spotLightMatrix[v]=W.matrix,L.castShadow){const U=e.get(L);U.shadowIntensity=W.intensity,U.shadowBias=W.bias,U.shadowNormalBias=W.normalBias,U.shadowRadius=W.radius,U.shadowMapSize=W.mapSize,i.spotShadow[v]=U,i.spotShadowMap[v]=F,y++}v++}else if(L.isRectAreaLight){const N=t.get(L);N.color.copy(H).multiplyScalar(B),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=N,m++}else if(L.isPointLight){const N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),N.distance=L.distance,N.decay=L.decay,L.castShadow){const W=L.shadow,U=e.get(L);U.shadowIntensity=W.intensity,U.shadowBias=W.bias,U.shadowNormalBias=W.normalBias,U.shadowRadius=W.radius,U.shadowMapSize=W.mapSize,U.shadowCameraNear=W.camera.near,U.shadowCameraFar=W.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=L.shadow.matrix,x++}i.point[g]=N,g++}else if(L.isHemisphereLight){const N=t.get(L);N.skyColor.copy(L.color).multiplyScalar(B),N.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[p]=N,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;const A=i.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==_||A.numPointShadows!==x||A.numSpotShadows!==y||A.numSpotMaps!==P||A.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+P-E,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,A.directionalLength=d,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=_,A.numPointShadows=x,A.numSpotShadows=y,A.numSpotMaps=P,A.numLightProbes=T,i.version=g2++)}function l(c,f){let u=0,h=0,d=0,g=0,v=0;const m=f.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const x=c[p];if(x.isDirectionalLight){const y=i.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(x.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),a.identity(),o.copy(x.matrixWorld),o.premultiply(m),a.extractRotation(o),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const y=i.point[h];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),h++}else if(x.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:r,setupView:l,state:i}}function lp(n){const t=new x2(n),e=[],i=[];function s(f){c.camera=f,e.length=0,i.length=0}function o(f){e.push(f)}function a(f){i.push(f)}function r(){t.setup(e)}function l(f){t.setupView(e,f)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:r,setupLightsView:l,pushLight:o,pushShadow:a}}function y2(n){let t=new WeakMap;function e(s,o=0){const a=t.get(s);let r;return a===void 0?(r=new lp(n),t.set(s,[r])):o>=a.length?(r=new lp(n),a.push(r)):r=a[o],r}function i(){t=new WeakMap}return{get:e,dispose:i}}class _2 extends is{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=g1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class b2 extends is{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const M2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S2=`uniform sampler2D shadow_pass;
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
}`;function w2(n,t,e){let i=new vh;const s=new Ct,o=new Ct,a=new Ve,r=new _2({depthPacking:v1}),l=new b2,c={},f=e.maxTextureSize,u={[Ss]:wn,[wn]:Ss,[$n]:$n},h=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:M2,fragmentShader:S2}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new xe;g.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new pe(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=am;let p=this.type;this.render=function(E,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const w=n.getRenderTarget(),S=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),H=n.state;H.setBlending(ys),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const B=p!==Vi&&this.type===Vi,O=p===Vi&&this.type!==Vi;for(let F=0,N=E.length;F<N;F++){const W=E[F],U=W.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const nt=U.getFrameExtents();if(s.multiply(nt),o.copy(U.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(o.x=Math.floor(f/nt.x),s.x=o.x*nt.x,U.mapSize.x=o.x),s.y>f&&(o.y=Math.floor(f/nt.y),s.y=o.y*nt.y,U.mapSize.y=o.y)),U.map===null||B===!0||O===!0){const X=this.type!==Vi?{minFilter:Bn,magFilter:Bn}:{};U.map!==null&&U.map.dispose(),U.map=new Zs(s.x,s.y,X),U.map.texture.name=W.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();const Z=U.getViewportCount();for(let X=0;X<Z;X++){const V=U.getViewport(X);a.set(o.x*V.x,o.y*V.y,o.x*V.z,o.y*V.w),H.viewport(a),U.updateMatrices(W,X),i=U.getFrustum(),y(T,A,U.camera,W,this.type)}U.isPointLightShadow!==!0&&this.type===Vi&&_(U,A),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,S,L)};function _(E,T){const A=t.update(v);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Zs(s.x,s.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(T,null,A,h,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(T,null,A,d,v,null)}function x(E,T,A,w){let S=null;const L=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)S=L;else if(S=A.isPointLight===!0?l:r,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const H=S.uuid,B=T.uuid;let O=c[H];O===void 0&&(O={},c[H]=O);let F=O[B];F===void 0&&(F=S.clone(),O[B]=F,T.addEventListener("dispose",P)),S=F}if(S.visible=T.visible,S.wireframe=T.wireframe,w===Vi?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const H=n.properties.get(S);H.light=A}return S}function y(E,T,A,w,S){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Vi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const B=t.update(E),O=E.material;if(Array.isArray(O)){const F=B.groups;for(let N=0,W=F.length;N<W;N++){const U=F[N],nt=O[U.materialIndex];if(nt&&nt.visible){const Z=x(E,nt,w,S);E.onBeforeShadow(n,E,T,A,B,Z,U),n.renderBufferDirect(A,null,B,Z,E,U),E.onAfterShadow(n,E,T,A,B,Z,U)}}}else if(O.visible){const F=x(E,O,w,S);E.onBeforeShadow(n,E,T,A,B,F,null),n.renderBufferDirect(A,null,B,F,E,null),E.onAfterShadow(n,E,T,A,B,F,null)}}const H=E.children;for(let B=0,O=H.length;B<O;B++)y(H[B],T,A,w,S)}function P(E){E.target.removeEventListener("dispose",P);for(const A in c){const w=c[A],S=E.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const E2={[jf]:qf,[Yf]:Jf,[Kf]:Qf,[Jo]:Zf,[qf]:jf,[Jf]:Yf,[Qf]:Kf,[Zf]:Jo};function T2(n,t){function e(){let G=!1;const It=new Ve;let dt=null;const bt=new Ve(0,0,0,0);return{setMask:function(Ft){dt!==Ft&&!G&&(n.colorMask(Ft,Ft,Ft,Ft),dt=Ft)},setLocked:function(Ft){G=Ft},setClear:function(Ft,$t,ae,ke,en){en===!0&&(Ft*=ke,$t*=ke,ae*=ke),It.set(Ft,$t,ae,ke),bt.equals(It)===!1&&(n.clearColor(Ft,$t,ae,ke),bt.copy(It))},reset:function(){G=!1,dt=null,bt.set(-1,0,0,0)}}}function i(){let G=!1,It=!1,dt=null,bt=null,Ft=null;return{setReversed:function($t){if(It!==$t){const ae=t.get("EXT_clip_control");It?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT);const ke=Ft;Ft=null,this.setClear(ke)}It=$t},getReversed:function(){return It},setTest:function($t){$t?xt(n.DEPTH_TEST):Nt(n.DEPTH_TEST)},setMask:function($t){dt!==$t&&!G&&(n.depthMask($t),dt=$t)},setFunc:function($t){if(It&&($t=E2[$t]),bt!==$t){switch($t){case jf:n.depthFunc(n.NEVER);break;case qf:n.depthFunc(n.ALWAYS);break;case Yf:n.depthFunc(n.LESS);break;case Jo:n.depthFunc(n.LEQUAL);break;case Kf:n.depthFunc(n.EQUAL);break;case Zf:n.depthFunc(n.GEQUAL);break;case Jf:n.depthFunc(n.GREATER);break;case Qf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bt=$t}},setLocked:function($t){G=$t},setClear:function($t){Ft!==$t&&(It&&($t=1-$t),n.clearDepth($t),Ft=$t)},reset:function(){G=!1,dt=null,bt=null,Ft=null,It=!1}}}function s(){let G=!1,It=null,dt=null,bt=null,Ft=null,$t=null,ae=null,ke=null,en=null;return{setTest:function(be){G||(be?xt(n.STENCIL_TEST):Nt(n.STENCIL_TEST))},setMask:function(be){It!==be&&!G&&(n.stencilMask(be),It=be)},setFunc:function(be,gn,Un){(dt!==be||bt!==gn||Ft!==Un)&&(n.stencilFunc(be,gn,Un),dt=be,bt=gn,Ft=Un)},setOp:function(be,gn,Un){($t!==be||ae!==gn||ke!==Un)&&(n.stencilOp(be,gn,Un),$t=be,ae=gn,ke=Un)},setLocked:function(be){G=be},setClear:function(be){en!==be&&(n.clearStencil(be),en=be)},reset:function(){G=!1,It=null,dt=null,bt=null,Ft=null,$t=null,ae=null,ke=null,en=null}}}const o=new e,a=new i,r=new s,l=new WeakMap,c=new WeakMap;let f={},u={},h=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,x=null,y=null,P=null,E=null,T=new Vt(0,0,0),A=0,w=!1,S=null,L=null,H=null,B=null,O=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,W=0;const U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(U)[1]),N=W>=1):U.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),N=W>=2);let nt=null,Z={};const X=n.getParameter(n.SCISSOR_BOX),V=n.getParameter(n.VIEWPORT),et=new Ve().fromArray(X),J=new Ve().fromArray(V);function q(G,It,dt,bt){const Ft=new Uint8Array(4),$t=n.createTexture();n.bindTexture(G,$t),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ae=0;ae<dt;ae++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(It,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,Ft):n.texImage2D(It+ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ft);return $t}const lt={};lt[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),lt[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),lt[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),xt(n.DEPTH_TEST),a.setFunc(Jo),yt(!1),ut(pd),xt(n.CULL_FACE),$(ys);function xt(G){f[G]!==!0&&(n.enable(G),f[G]=!0)}function Nt(G){f[G]!==!1&&(n.disable(G),f[G]=!1)}function Et(G,It){return u[G]!==It?(n.bindFramebuffer(G,It),u[G]=It,G===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=It),G===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=It),!0):!1}function Rt(G,It){let dt=d,bt=!1;if(G){dt=h.get(It),dt===void 0&&(dt=[],h.set(It,dt));const Ft=G.textures;if(dt.length!==Ft.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let $t=0,ae=Ft.length;$t<ae;$t++)dt[$t]=n.COLOR_ATTACHMENT0+$t;dt.length=Ft.length,bt=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,bt=!0);bt&&n.drawBuffers(dt)}function Qt(G){return g!==G?(n.useProgram(G),g=G,!0):!1}const Yt={[Fs]:n.FUNC_ADD,[Vv]:n.FUNC_SUBTRACT,[Gv]:n.FUNC_REVERSE_SUBTRACT};Yt[Wv]=n.MIN,Yt[Xv]=n.MAX;const te={[jv]:n.ZERO,[qv]:n.ONE,[Yv]:n.SRC_COLOR,[Wf]:n.SRC_ALPHA,[e1]:n.SRC_ALPHA_SATURATE,[Qv]:n.DST_COLOR,[Zv]:n.DST_ALPHA,[Kv]:n.ONE_MINUS_SRC_COLOR,[Xf]:n.ONE_MINUS_SRC_ALPHA,[t1]:n.ONE_MINUS_DST_COLOR,[Jv]:n.ONE_MINUS_DST_ALPHA,[n1]:n.CONSTANT_COLOR,[i1]:n.ONE_MINUS_CONSTANT_COLOR,[s1]:n.CONSTANT_ALPHA,[o1]:n.ONE_MINUS_CONSTANT_ALPHA};function $(G,It,dt,bt,Ft,$t,ae,ke,en,be){if(G===ys){v===!0&&(Nt(n.BLEND),v=!1);return}if(v===!1&&(xt(n.BLEND),v=!0),G!==Hv){if(G!==m||be!==w){if((p!==Fs||y!==Fs)&&(n.blendEquation(n.FUNC_ADD),p=Fs,y=Fs),be)switch(G){case Xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case In:n.blendFunc(n.ONE,n.ONE);break;case md:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case In:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case md:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}_=null,x=null,P=null,E=null,T.set(0,0,0),A=0,m=G,w=be}return}Ft=Ft||It,$t=$t||dt,ae=ae||bt,(It!==p||Ft!==y)&&(n.blendEquationSeparate(Yt[It],Yt[Ft]),p=It,y=Ft),(dt!==_||bt!==x||$t!==P||ae!==E)&&(n.blendFuncSeparate(te[dt],te[bt],te[$t],te[ae]),_=dt,x=bt,P=$t,E=ae),(ke.equals(T)===!1||en!==A)&&(n.blendColor(ke.r,ke.g,ke.b,en),T.copy(ke),A=en),m=G,w=!1}function rt(G,It){G.side===$n?Nt(n.CULL_FACE):xt(n.CULL_FACE);let dt=G.side===wn;It&&(dt=!dt),yt(dt),G.blending===Xs&&G.transparent===!1?$(ys):$(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),o.setMask(G.colorWrite);const bt=G.stencilWrite;r.setTest(bt),bt&&(r.setMask(G.stencilWriteMask),r.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),r.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ht(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?xt(n.SAMPLE_ALPHA_TO_COVERAGE):Nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function yt(G){S!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),S=G)}function ut(G){G!==$v?(xt(n.CULL_FACE),G!==L&&(G===pd?n.cullFace(n.BACK):G===Bv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Nt(n.CULL_FACE),L=G}function wt(G){G!==H&&(N&&n.lineWidth(G),H=G)}function Ht(G,It,dt){G?(xt(n.POLYGON_OFFSET_FILL),(B!==It||O!==dt)&&(n.polygonOffset(It,dt),B=It,O=dt)):Nt(n.POLYGON_OFFSET_FILL)}function I(G){G?xt(n.SCISSOR_TEST):Nt(n.SCISSOR_TEST)}function M(G){G===void 0&&(G=n.TEXTURE0+F-1),nt!==G&&(n.activeTexture(G),nt=G)}function b(G,It,dt){dt===void 0&&(nt===null?dt=n.TEXTURE0+F-1:dt=nt);let bt=Z[dt];bt===void 0&&(bt={type:void 0,texture:void 0},Z[dt]=bt),(bt.type!==G||bt.texture!==It)&&(nt!==dt&&(n.activeTexture(dt),nt=dt),n.bindTexture(G,It||lt[G]),bt.type=G,bt.texture=It)}function k(){const G=Z[nt];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function it(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ct(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function kt(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Lt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function St(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ie(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Tt(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function zt(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qt(G){et.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),et.copy(G))}function Ot(G){J.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),J.copy(G))}function Zt(G,It){let dt=c.get(It);dt===void 0&&(dt=new WeakMap,c.set(It,dt));let bt=dt.get(G);bt===void 0&&(bt=n.getUniformBlockIndex(It,G.name),dt.set(G,bt))}function Jt(G,It){const bt=c.get(It).get(G);l.get(It)!==bt&&(n.uniformBlockBinding(It,bt,G.__bindingPointIndex),l.set(It,bt))}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},nt=null,Z={},u={},h=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,x=null,y=null,P=null,E=null,T=new Vt(0,0,0),A=0,w=!1,S=null,L=null,H=null,B=null,O=null,et.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:xt,disable:Nt,bindFramebuffer:Et,drawBuffers:Rt,useProgram:Qt,setBlending:$,setMaterial:rt,setFlipSided:yt,setCullFace:ut,setLineWidth:wt,setPolygonOffset:Ht,setScissorTest:I,activeTexture:M,bindTexture:b,unbindTexture:k,compressedTexImage2D:it,compressedTexImage3D:gt,texImage2D:Tt,texImage3D:zt,updateUBOMapping:Zt,uniformBlockBinding:Jt,texStorage2D:ie,texStorage3D:mt,texSubImage2D:ct,texSubImage3D:kt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:St,scissor:qt,viewport:Ot,reset:me}}function cp(n,t,e,i){const s=A2(i);switch(e){case hm:return n*t;case pm:return n*t;case mm:return n*t*2;case fh:return n*t/s.components*s.byteLength;case uh:return n*t/s.components*s.byteLength;case gm:return n*t*2/s.components*s.byteLength;case hh:return n*t*2/s.components*s.byteLength;case dm:return n*t*3/s.components*s.byteLength;case pi:return n*t*4/s.components*s.byteLength;case dh:return n*t*4/s.components*s.byteLength;case Tl:case Al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Cl:case Rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case su:case au:return Math.max(n,16)*Math.max(t,8)/4;case iu:case ou:return Math.max(n,8)*Math.max(t,8)/2;case ru:case lu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case cu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case hu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case du:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case pu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case mu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case gu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case vu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case xu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case yu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case _u:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case bu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Mu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Su:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Pl:case wu:case Eu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case vm:case Tu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Au:case Cu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function A2(n){switch(n){case Qi:case cm:return{byteLength:1,components:1};case Za:case fm:case gr:return{byteLength:2,components:1};case lh:case ch:return{byteLength:2,components:4};case Ks:case rh:case Ti:return{byteLength:4,components:1};case um:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function C2(n,t,e,i,s,o,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,f=new WeakMap;let u;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,b){return d?new OffscreenCanvas(M,b):Hl("canvas")}function v(M,b,k){let it=1;const gt=I(M);if((gt.width>k||gt.height>k)&&(it=k/Math.max(gt.width,gt.height)),it<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){const ct=Math.floor(it*gt.width),kt=Math.floor(it*gt.height);u===void 0&&(u=g(ct,kt));const Lt=b?g(ct,kt):u;return Lt.width=ct,Lt.height=kt,Lt.getContext("2d").drawImage(M,0,0,ct,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+ct+"x"+kt+")."),Lt}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),M;return M}function m(M){return M.generateMipmaps}function p(M){n.generateMipmap(M)}function _(M){return M.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?n.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(M,b,k,it,gt=!1){if(M!==null){if(n[M]!==void 0)return n[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let ct=b;if(b===n.RED&&(k===n.FLOAT&&(ct=n.R32F),k===n.HALF_FLOAT&&(ct=n.R16F),k===n.UNSIGNED_BYTE&&(ct=n.R8)),b===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(ct=n.R8UI),k===n.UNSIGNED_SHORT&&(ct=n.R16UI),k===n.UNSIGNED_INT&&(ct=n.R32UI),k===n.BYTE&&(ct=n.R8I),k===n.SHORT&&(ct=n.R16I),k===n.INT&&(ct=n.R32I)),b===n.RG&&(k===n.FLOAT&&(ct=n.RG32F),k===n.HALF_FLOAT&&(ct=n.RG16F),k===n.UNSIGNED_BYTE&&(ct=n.RG8)),b===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(ct=n.RG8UI),k===n.UNSIGNED_SHORT&&(ct=n.RG16UI),k===n.UNSIGNED_INT&&(ct=n.RG32UI),k===n.BYTE&&(ct=n.RG8I),k===n.SHORT&&(ct=n.RG16I),k===n.INT&&(ct=n.RG32I)),b===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(ct=n.RGB8UI),k===n.UNSIGNED_SHORT&&(ct=n.RGB16UI),k===n.UNSIGNED_INT&&(ct=n.RGB32UI),k===n.BYTE&&(ct=n.RGB8I),k===n.SHORT&&(ct=n.RGB16I),k===n.INT&&(ct=n.RGB32I)),b===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(ct=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(ct=n.RGBA16UI),k===n.UNSIGNED_INT&&(ct=n.RGBA32UI),k===n.BYTE&&(ct=n.RGBA8I),k===n.SHORT&&(ct=n.RGBA16I),k===n.INT&&(ct=n.RGBA32I)),b===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(ct=n.RGB9_E5),b===n.RGBA){const kt=gt?cc:Ee.getTransfer(it);k===n.FLOAT&&(ct=n.RGBA32F),k===n.HALF_FLOAT&&(ct=n.RGBA16F),k===n.UNSIGNED_BYTE&&(ct=kt===Ae?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(ct=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(ct=n.RGB5_A1)}return(ct===n.R16F||ct===n.R32F||ct===n.RG16F||ct===n.RG32F||ct===n.RGBA16F||ct===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function y(M,b){let k;return M?b===null||b===Ks||b===ea?k=n.DEPTH24_STENCIL8:b===Ti?k=n.DEPTH32F_STENCIL8:b===Za&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ks||b===ea?k=n.DEPTH_COMPONENT24:b===Ti?k=n.DEPTH_COMPONENT32F:b===Za&&(k=n.DEPTH_COMPONENT16),k}function P(M,b){return m(M)===!0||M.isFramebufferTexture&&M.minFilter!==Bn&&M.minFilter!==Ei?Math.log2(Math.max(b.width,b.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?b.mipmaps.length:1}function E(M){const b=M.target;b.removeEventListener("dispose",E),A(b),b.isVideoTexture&&f.delete(b)}function T(M){const b=M.target;b.removeEventListener("dispose",T),S(b)}function A(M){const b=i.get(M);if(b.__webglInit===void 0)return;const k=M.source,it=h.get(k);if(it){const gt=it[b.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&w(M),Object.keys(it).length===0&&h.delete(k)}i.remove(M)}function w(M){const b=i.get(M);n.deleteTexture(b.__webglTexture);const k=M.source,it=h.get(k);delete it[b.__cacheKey],a.memory.textures--}function S(M){const b=i.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),i.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(b.__webglFramebuffer[it]))for(let gt=0;gt<b.__webglFramebuffer[it].length;gt++)n.deleteFramebuffer(b.__webglFramebuffer[it][gt]);else n.deleteFramebuffer(b.__webglFramebuffer[it]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[it])}else{if(Array.isArray(b.__webglFramebuffer))for(let it=0;it<b.__webglFramebuffer.length;it++)n.deleteFramebuffer(b.__webglFramebuffer[it]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let it=0;it<b.__webglColorRenderbuffer.length;it++)b.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[it]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const k=M.textures;for(let it=0,gt=k.length;it<gt;it++){const ct=i.get(k[it]);ct.__webglTexture&&(n.deleteTexture(ct.__webglTexture),a.memory.textures--),i.remove(k[it])}i.remove(M)}let L=0;function H(){L=0}function B(){const M=L;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),L+=1,M}function O(M){const b=[];return b.push(M.wrapS),b.push(M.wrapT),b.push(M.wrapR||0),b.push(M.magFilter),b.push(M.minFilter),b.push(M.anisotropy),b.push(M.internalFormat),b.push(M.format),b.push(M.type),b.push(M.generateMipmaps),b.push(M.premultiplyAlpha),b.push(M.flipY),b.push(M.unpackAlignment),b.push(M.colorSpace),b.join()}function F(M,b){const k=i.get(M);if(M.isVideoTexture&&wt(M),M.isRenderTargetTexture===!1&&M.version>0&&k.__version!==M.version){const it=M.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(k,M,b);return}}e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+b)}function N(M,b){const k=i.get(M);if(M.version>0&&k.__version!==M.version){J(k,M,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+b)}function W(M,b){const k=i.get(M);if(M.version>0&&k.__version!==M.version){J(k,M,b);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+b)}function U(M,b){const k=i.get(M);if(M.version>0&&k.__version!==M.version){q(k,M,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+b)}const nt={[Ka]:n.REPEAT,[Bs]:n.CLAMP_TO_EDGE,[nu]:n.MIRRORED_REPEAT},Z={[Bn]:n.NEAREST,[m1]:n.NEAREST_MIPMAP_NEAREST,[kr]:n.NEAREST_MIPMAP_LINEAR,[Ei]:n.LINEAR,[kc]:n.LINEAR_MIPMAP_NEAREST,[Hs]:n.LINEAR_MIPMAP_LINEAR},X={[y1]:n.NEVER,[E1]:n.ALWAYS,[_1]:n.LESS,[xm]:n.LEQUAL,[b1]:n.EQUAL,[w1]:n.GEQUAL,[M1]:n.GREATER,[S1]:n.NOTEQUAL};function V(M,b){if(b.type===Ti&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ei||b.magFilter===kc||b.magFilter===kr||b.magFilter===Hs||b.minFilter===Ei||b.minFilter===kc||b.minFilter===kr||b.minFilter===Hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(M,n.TEXTURE_WRAP_S,nt[b.wrapS]),n.texParameteri(M,n.TEXTURE_WRAP_T,nt[b.wrapT]),(M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY)&&n.texParameteri(M,n.TEXTURE_WRAP_R,nt[b.wrapR]),n.texParameteri(M,n.TEXTURE_MAG_FILTER,Z[b.magFilter]),n.texParameteri(M,n.TEXTURE_MIN_FILTER,Z[b.minFilter]),b.compareFunction&&(n.texParameteri(M,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(M,n.TEXTURE_COMPARE_FUNC,X[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Bn||b.minFilter!==kr&&b.minFilter!==Hs||b.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(M,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function et(M,b){let k=!1;M.__webglInit===void 0&&(M.__webglInit=!0,b.addEventListener("dispose",E));const it=b.source;let gt=h.get(it);gt===void 0&&(gt={},h.set(it,gt));const ct=O(b);if(ct!==M.__cacheKey){gt[ct]===void 0&&(gt[ct]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),gt[ct].usedTimes++;const kt=gt[M.__cacheKey];kt!==void 0&&(gt[M.__cacheKey].usedTimes--,kt.usedTimes===0&&w(b)),M.__cacheKey=ct,M.__webglTexture=gt[ct].texture}return k}function J(M,b,k){let it=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(it=n.TEXTURE_3D);const gt=et(M,b),ct=b.source;e.bindTexture(it,M.__webglTexture,n.TEXTURE0+k);const kt=i.get(ct);if(ct.version!==kt.__version||gt===!0){e.activeTexture(n.TEXTURE0+k);const Lt=Ee.getPrimaries(Ee.workingColorSpace),St=b.colorSpace===ps?null:Ee.getPrimaries(b.colorSpace),ie=b.colorSpace===ps||Lt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let mt=v(b.image,!1,s.maxTextureSize);mt=Ht(b,mt);const Tt=o.convert(b.format,b.colorSpace),zt=o.convert(b.type);let qt=x(b.internalFormat,Tt,zt,b.colorSpace,b.isVideoTexture);V(it,b);let Ot;const Zt=b.mipmaps,Jt=b.isVideoTexture!==!0,me=kt.__version===void 0||gt===!0,G=ct.dataReady,It=P(b,mt);if(b.isDepthTexture)qt=y(b.format===na,b.type),me&&(Jt?e.texStorage2D(n.TEXTURE_2D,1,qt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,qt,mt.width,mt.height,0,Tt,zt,null));else if(b.isDataTexture)if(Zt.length>0){Jt&&me&&e.texStorage2D(n.TEXTURE_2D,It,qt,Zt[0].width,Zt[0].height);for(let dt=0,bt=Zt.length;dt<bt;dt++)Ot=Zt[dt],Jt?G&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Ot.width,Ot.height,Tt,zt,Ot.data):e.texImage2D(n.TEXTURE_2D,dt,qt,Ot.width,Ot.height,0,Tt,zt,Ot.data);b.generateMipmaps=!1}else Jt?(me&&e.texStorage2D(n.TEXTURE_2D,It,qt,mt.width,mt.height),G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt.width,mt.height,Tt,zt,mt.data)):e.texImage2D(n.TEXTURE_2D,0,qt,mt.width,mt.height,0,Tt,zt,mt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Jt&&me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,qt,Zt[0].width,Zt[0].height,mt.depth);for(let dt=0,bt=Zt.length;dt<bt;dt++)if(Ot=Zt[dt],b.format!==pi)if(Tt!==null)if(Jt){if(G)if(b.layerUpdates.size>0){const Ft=cp(Ot.width,Ot.height,b.format,b.type);for(const $t of b.layerUpdates){const ae=Ot.data.subarray($t*Ft/Ot.data.BYTES_PER_ELEMENT,($t+1)*Ft/Ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,$t,Ot.width,Ot.height,1,Tt,ae)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,Ot.width,Ot.height,mt.depth,Tt,Ot.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,qt,Ot.width,Ot.height,mt.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?G&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,Ot.width,Ot.height,mt.depth,Tt,zt,Ot.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,qt,Ot.width,Ot.height,mt.depth,0,Tt,zt,Ot.data)}else{Jt&&me&&e.texStorage2D(n.TEXTURE_2D,It,qt,Zt[0].width,Zt[0].height);for(let dt=0,bt=Zt.length;dt<bt;dt++)Ot=Zt[dt],b.format!==pi?Tt!==null?Jt?G&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,Ot.width,Ot.height,Tt,Ot.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,qt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?G&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Ot.width,Ot.height,Tt,zt,Ot.data):e.texImage2D(n.TEXTURE_2D,dt,qt,Ot.width,Ot.height,0,Tt,zt,Ot.data)}else if(b.isDataArrayTexture)if(Jt){if(me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,qt,mt.width,mt.height,mt.depth),G)if(b.layerUpdates.size>0){const dt=cp(mt.width,mt.height,b.format,b.type);for(const bt of b.layerUpdates){const Ft=mt.data.subarray(bt*dt/mt.data.BYTES_PER_ELEMENT,(bt+1)*dt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,bt,mt.width,mt.height,1,Tt,zt,Ft)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Tt,zt,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,qt,mt.width,mt.height,mt.depth,0,Tt,zt,mt.data);else if(b.isData3DTexture)Jt?(me&&e.texStorage3D(n.TEXTURE_3D,It,qt,mt.width,mt.height,mt.depth),G&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Tt,zt,mt.data)):e.texImage3D(n.TEXTURE_3D,0,qt,mt.width,mt.height,mt.depth,0,Tt,zt,mt.data);else if(b.isFramebufferTexture){if(me)if(Jt)e.texStorage2D(n.TEXTURE_2D,It,qt,mt.width,mt.height);else{let dt=mt.width,bt=mt.height;for(let Ft=0;Ft<It;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,qt,dt,bt,0,Tt,zt,null),dt>>=1,bt>>=1}}else if(Zt.length>0){if(Jt&&me){const dt=I(Zt[0]);e.texStorage2D(n.TEXTURE_2D,It,qt,dt.width,dt.height)}for(let dt=0,bt=Zt.length;dt<bt;dt++)Ot=Zt[dt],Jt?G&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Tt,zt,Ot):e.texImage2D(n.TEXTURE_2D,dt,qt,Tt,zt,Ot);b.generateMipmaps=!1}else if(Jt){if(me){const dt=I(mt);e.texStorage2D(n.TEXTURE_2D,It,qt,dt.width,dt.height)}G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt,zt,mt)}else e.texImage2D(n.TEXTURE_2D,0,qt,Tt,zt,mt);m(b)&&p(it),kt.__version=ct.version,b.onUpdate&&b.onUpdate(b)}M.__version=b.version}function q(M,b,k){if(b.image.length!==6)return;const it=et(M,b),gt=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+k);const ct=i.get(gt);if(gt.version!==ct.__version||it===!0){e.activeTexture(n.TEXTURE0+k);const kt=Ee.getPrimaries(Ee.workingColorSpace),Lt=b.colorSpace===ps?null:Ee.getPrimaries(b.colorSpace),St=b.colorSpace===ps||kt===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const ie=b.isCompressedTexture||b.image[0].isCompressedTexture,mt=b.image[0]&&b.image[0].isDataTexture,Tt=[];for(let bt=0;bt<6;bt++)!ie&&!mt?Tt[bt]=v(b.image[bt],!0,s.maxCubemapSize):Tt[bt]=mt?b.image[bt].image:b.image[bt],Tt[bt]=Ht(b,Tt[bt]);const zt=Tt[0],qt=o.convert(b.format,b.colorSpace),Ot=o.convert(b.type),Zt=x(b.internalFormat,qt,Ot,b.colorSpace),Jt=b.isVideoTexture!==!0,me=ct.__version===void 0||it===!0,G=gt.dataReady;let It=P(b,zt);V(n.TEXTURE_CUBE_MAP,b);let dt;if(ie){Jt&&me&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,Zt,zt.width,zt.height);for(let bt=0;bt<6;bt++){dt=Tt[bt].mipmaps;for(let Ft=0;Ft<dt.length;Ft++){const $t=dt[Ft];b.format!==pi?qt!==null?Jt?G&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ft,0,0,$t.width,$t.height,qt,$t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ft,Zt,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ft,0,0,$t.width,$t.height,qt,Ot,$t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ft,Zt,$t.width,$t.height,0,qt,Ot,$t.data)}}}else{if(dt=b.mipmaps,Jt&&me){dt.length>0&&It++;const bt=I(Tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,Zt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(mt){Jt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Tt[bt].width,Tt[bt].height,qt,Ot,Tt[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Zt,Tt[bt].width,Tt[bt].height,0,qt,Ot,Tt[bt].data);for(let Ft=0;Ft<dt.length;Ft++){const ae=dt[Ft].image[bt].image;Jt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ft+1,0,0,ae.width,ae.height,qt,Ot,ae.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ft+1,Zt,ae.width,ae.height,0,qt,Ot,ae.data)}}else{Jt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,qt,Ot,Tt[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Zt,qt,Ot,Tt[bt]);for(let Ft=0;Ft<dt.length;Ft++){const $t=dt[Ft];Jt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ft+1,0,0,qt,Ot,$t.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ft+1,Zt,qt,Ot,$t.image[bt])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),ct.__version=gt.version,b.onUpdate&&b.onUpdate(b)}M.__version=b.version}function lt(M,b,k,it,gt,ct){const kt=o.convert(k.format,k.colorSpace),Lt=o.convert(k.type),St=x(k.internalFormat,kt,Lt,k.colorSpace),ie=i.get(b),mt=i.get(k);if(mt.__renderTarget=b,!ie.__hasExternalTextures){const Tt=Math.max(1,b.width>>ct),zt=Math.max(1,b.height>>ct);gt===n.TEXTURE_3D||gt===n.TEXTURE_2D_ARRAY?e.texImage3D(gt,ct,St,Tt,zt,b.depth,0,kt,Lt,null):e.texImage2D(gt,ct,St,Tt,zt,0,kt,Lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,M),ut(b)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,gt,mt.__webglTexture,0,yt(b)):(gt===n.TEXTURE_2D||gt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,gt,mt.__webglTexture,ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(M,b,k){if(n.bindRenderbuffer(n.RENDERBUFFER,M),b.depthBuffer){const it=b.depthTexture,gt=it&&it.isDepthTexture?it.type:null,ct=y(b.stencilBuffer,gt),kt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=yt(b);ut(b)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt,ct,b.width,b.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,ct,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ct,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,M)}else{const it=b.textures;for(let gt=0;gt<it.length;gt++){const ct=it[gt],kt=o.convert(ct.format,ct.colorSpace),Lt=o.convert(ct.type),St=x(ct.internalFormat,kt,Lt,ct.colorSpace),ie=yt(b);k&&ut(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,St,b.width,b.height):ut(b)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,St,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,St,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(M,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,M),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=i.get(b.depthTexture);it.__renderTarget=b,(!it.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),F(b.depthTexture,0);const gt=it.__webglTexture,ct=yt(b);if(b.depthTexture.format===Wo)ut(b)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,gt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,gt,0);else if(b.depthTexture.format===na)ut(b)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,gt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function Et(M){const b=i.get(M),k=M.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==M.depthTexture){const it=M.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),it){const gt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,it.removeEventListener("dispose",gt)};it.addEventListener("dispose",gt),b.__depthDisposeCallback=gt}b.__boundDepthTexture=it}if(M.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Nt(b.__webglFramebuffer,M)}else if(k){b.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[it]),b.__webglDepthbuffer[it]===void 0)b.__webglDepthbuffer[it]=n.createRenderbuffer(),xt(b.__webglDepthbuffer[it],M,!1);else{const gt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),xt(b.__webglDepthbuffer,M,!1);else{const it=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,gt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(M,b,k){const it=i.get(M);b!==void 0&&lt(it.__webglFramebuffer,M,M.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Et(M)}function Qt(M){const b=M.texture,k=i.get(M),it=i.get(b);M.addEventListener("dispose",T);const gt=M.textures,ct=M.isWebGLCubeRenderTarget===!0,kt=gt.length>1;if(kt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=b.version,a.memory.textures++),ct){k.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[Lt]=[];for(let St=0;St<b.mipmaps.length;St++)k.__webglFramebuffer[Lt][St]=n.createFramebuffer()}else k.__webglFramebuffer[Lt]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let Lt=0;Lt<b.mipmaps.length;Lt++)k.__webglFramebuffer[Lt]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(kt)for(let Lt=0,St=gt.length;Lt<St;Lt++){const ie=i.get(gt[Lt]);ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture(),a.memory.textures++)}if(M.samples>0&&ut(M)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Lt=0;Lt<gt.length;Lt++){const St=gt[Lt];k.__webglColorRenderbuffer[Lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[Lt]);const ie=o.convert(St.format,St.colorSpace),mt=o.convert(St.type),Tt=x(St.internalFormat,ie,mt,St.colorSpace,M.isXRRenderTarget===!0),zt=yt(M);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,Tt,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,k.__webglColorRenderbuffer[Lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),M.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),xt(k.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ct){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),V(n.TEXTURE_CUBE_MAP,b);for(let Lt=0;Lt<6;Lt++)if(b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)lt(k.__webglFramebuffer[Lt][St],M,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,St);else lt(k.__webglFramebuffer[Lt],M,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);m(b)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let Lt=0,St=gt.length;Lt<St;Lt++){const ie=gt[Lt],mt=i.get(ie);e.bindTexture(n.TEXTURE_2D,mt.__webglTexture),V(n.TEXTURE_2D,ie),lt(k.__webglFramebuffer,M,ie,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,0),m(ie)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let Lt=n.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(Lt=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Lt,it.__webglTexture),V(Lt,b),b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)lt(k.__webglFramebuffer[St],M,b,n.COLOR_ATTACHMENT0,Lt,St);else lt(k.__webglFramebuffer,M,b,n.COLOR_ATTACHMENT0,Lt,0);m(b)&&p(Lt),e.unbindTexture()}M.depthBuffer&&Et(M)}function Yt(M){const b=M.textures;for(let k=0,it=b.length;k<it;k++){const gt=b[k];if(m(gt)){const ct=_(M),kt=i.get(gt).__webglTexture;e.bindTexture(ct,kt),p(ct),e.unbindTexture()}}}const te=[],$=[];function rt(M){if(M.samples>0){if(ut(M)===!1){const b=M.textures,k=M.width,it=M.height;let gt=n.COLOR_BUFFER_BIT;const ct=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(M),Lt=b.length>1;if(Lt)for(let St=0;St<b.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let St=0;St<b.length;St++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(gt|=n.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(gt|=n.STENCIL_BUFFER_BIT)),Lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[St]);const ie=i.get(b[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ie,0)}n.blitFramebuffer(0,0,k,it,0,0,k,it,gt,n.NEAREST),l===!0&&(te.length=0,$.length=0,te.push(n.COLOR_ATTACHMENT0+St),M.depthBuffer&&M.resolveDepthBuffer===!1&&(te.push(ct),$.push(ct),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,te))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Lt)for(let St=0;St<b.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,kt.__webglColorRenderbuffer[St]);const ie=i.get(b[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,ie,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){const b=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function yt(M){return Math.min(s.maxSamples,M.samples)}function ut(M){const b=i.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function wt(M){const b=a.render.frame;f.get(M)!==b&&(f.set(M,b),M.update())}function Ht(M,b){const k=M.colorSpace,it=M.format,gt=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||k!==pa&&k!==ps&&(Ee.getTransfer(k)===Ae?(it!==pi||gt!==Qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function I(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=H,this.setTexture2D=F,this.setTexture2DArray=N,this.setTexture3D=W,this.setTextureCube=U,this.rebindTextures=Rt,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=ut}function R2(n,t){function e(i,s=ps){let o;const a=Ee.getTransfer(s);if(i===Qi)return n.UNSIGNED_BYTE;if(i===lh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ch)return n.UNSIGNED_SHORT_5_5_5_1;if(i===um)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cm)return n.BYTE;if(i===fm)return n.SHORT;if(i===Za)return n.UNSIGNED_SHORT;if(i===rh)return n.INT;if(i===Ks)return n.UNSIGNED_INT;if(i===Ti)return n.FLOAT;if(i===gr)return n.HALF_FLOAT;if(i===hm)return n.ALPHA;if(i===dm)return n.RGB;if(i===pi)return n.RGBA;if(i===pm)return n.LUMINANCE;if(i===mm)return n.LUMINANCE_ALPHA;if(i===Wo)return n.DEPTH_COMPONENT;if(i===na)return n.DEPTH_STENCIL;if(i===fh)return n.RED;if(i===uh)return n.RED_INTEGER;if(i===gm)return n.RG;if(i===hh)return n.RG_INTEGER;if(i===dh)return n.RGBA_INTEGER;if(i===Tl||i===Al||i===Cl||i===Rl)if(a===Ae)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Tl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Al)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Tl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Al)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===iu||i===su||i===ou||i===au)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===iu)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===su)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ou)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===au)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ru||i===lu||i===cu)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===ru||i===lu)return a===Ae?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===cu)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fu||i===uu||i===hu||i===du||i===pu||i===mu||i===gu||i===vu||i===xu||i===yu||i===_u||i===bu||i===Mu||i===Su)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===fu)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uu)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hu)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===du)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pu)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mu)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gu)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vu)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xu)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yu)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_u)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bu)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mu)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Su)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pl||i===wu||i===Eu)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Pl)return a===Ae?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vm||i===Tu||i===Au||i===Cu)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Pl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Tu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Au)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ea?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class P2 extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class We extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const L2={type:"move"};class cf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(L2)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new We;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const D2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I2=`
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

}`;class k2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new pn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Be({vertexShader:D2,fragmentShader:I2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new fo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class U2 extends ro{constructor(t,e){super();const i=this;let s=null,o=1,a=null,r="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,g=null;const v=new k2,m=e.getContextAttributes();let p=null,_=null;const x=[],y=[],P=new Ct;let E=null;const T=new On;T.viewport=new Ve;const A=new On;A.viewport=new Ve;const w=[T,A],S=new P2;let L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let q=x[J];return q===void 0&&(q=new cf,x[J]=q),q.getTargetRaySpace()},this.getControllerGrip=function(J){let q=x[J];return q===void 0&&(q=new cf,x[J]=q),q.getGripSpace()},this.getHand=function(J){let q=x[J];return q===void 0&&(q=new cf,x[J]=q),q.getHandSpace()};function B(J){const q=y.indexOf(J.inputSource);if(q===-1)return;const lt=x[q];lt!==void 0&&(lt.update(J.inputSource,J.frame,c||a),lt.dispatchEvent({type:J.type,data:J.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",F);for(let J=0;J<x.length;J++){const q=y[J];q!==null&&(y[J]=null,x[J].disconnect(q))}L=null,H=null,v.reset(),t.setRenderTarget(p),d=null,h=null,u=null,s=null,_=null,et.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Zs(d.framebufferWidth,d.framebufferHeight,{format:pi,type:Qi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let q=null,lt=null,xt=null;m.depth&&(xt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=m.stencil?na:Wo,lt=m.stencil?ea:Ks);const Nt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:o};u=new XRWebGLBinding(s,e),h=u.createProjectionLayer(Nt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new Zs(h.textureWidth,h.textureHeight,{format:pi,type:Qi,depthTexture:new Pm(h.textureWidth,h.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(r),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function F(J){for(let q=0;q<J.removed.length;q++){const lt=J.removed[q],xt=y.indexOf(lt);xt>=0&&(y[xt]=null,x[xt].disconnect(lt))}for(let q=0;q<J.added.length;q++){const lt=J.added[q];let xt=y.indexOf(lt);if(xt===-1){for(let Et=0;Et<x.length;Et++)if(Et>=y.length){y.push(lt),xt=Et;break}else if(y[Et]===null){y[Et]=lt,xt=Et;break}if(xt===-1)break}const Nt=x[xt];Nt&&Nt.connect(lt)}}const N=new D,W=new D;function U(J,q,lt){N.setFromMatrixPosition(q.matrixWorld),W.setFromMatrixPosition(lt.matrixWorld);const xt=N.distanceTo(W),Nt=q.projectionMatrix.elements,Et=lt.projectionMatrix.elements,Rt=Nt[14]/(Nt[10]-1),Qt=Nt[14]/(Nt[10]+1),Yt=(Nt[9]+1)/Nt[5],te=(Nt[9]-1)/Nt[5],$=(Nt[8]-1)/Nt[0],rt=(Et[8]+1)/Et[0],yt=Rt*$,ut=Rt*rt,wt=xt/(-$+rt),Ht=wt*-$;if(q.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ht),J.translateZ(wt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Nt[10]===-1)J.projectionMatrix.copy(q.projectionMatrix),J.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const I=Rt+wt,M=Qt+wt,b=yt-Ht,k=ut+(xt-Ht),it=Yt*Qt/M*I,gt=te*Qt/M*I;J.projectionMatrix.makePerspective(b,k,it,gt,I,M),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function nt(J,q){q===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(q.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let q=J.near,lt=J.far;v.texture!==null&&(v.depthNear>0&&(q=v.depthNear),v.depthFar>0&&(lt=v.depthFar)),S.near=A.near=T.near=q,S.far=A.far=T.far=lt,(L!==S.near||H!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,H=S.far),T.layers.mask=J.layers.mask|2,A.layers.mask=J.layers.mask|4,S.layers.mask=T.layers.mask|A.layers.mask;const xt=J.parent,Nt=S.cameras;nt(S,xt);for(let Et=0;Et<Nt.length;Et++)nt(Nt[Et],xt);Nt.length===2?U(S,T,A):S.projectionMatrix.copy(T.projectionMatrix),Z(J,S,xt)};function Z(J,q,lt){lt===null?J.matrix.copy(q.matrixWorld):(J.matrix.copy(lt.matrixWorld),J.matrix.invert(),J.matrix.multiply(q.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(q.projectionMatrix),J.projectionMatrixInverse.copy(q.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Pu*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let X=null;function V(J,q){if(f=q.getViewerPose(c||a),g=q,f!==null){const lt=f.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let xt=!1;lt.length!==S.cameras.length&&(S.cameras.length=0,xt=!0);for(let Et=0;Et<lt.length;Et++){const Rt=lt[Et];let Qt=null;if(d!==null)Qt=d.getViewport(Rt);else{const te=u.getViewSubImage(h,Rt);Qt=te.viewport,Et===0&&(t.setRenderTargetTextures(_,te.colorTexture,h.ignoreDepthValues?void 0:te.depthStencilTexture),t.setRenderTarget(_))}let Yt=w[Et];Yt===void 0&&(Yt=new On,Yt.layers.enable(Et),Yt.viewport=new Ve,w[Et]=Yt),Yt.matrix.fromArray(Rt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Rt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Et===0&&(S.matrix.copy(Yt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),xt===!0&&S.cameras.push(Yt)}const Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){const Et=u.getDepthInformation(lt[0]);Et&&Et.isValid&&Et.texture&&v.init(t,Et,s.renderState)}}for(let lt=0;lt<x.length;lt++){const xt=y[lt],Nt=x[lt];xt!==null&&Nt!==void 0&&Nt.update(xt,q,c||a)}X&&X(J,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),g=null}const et=new Cm;et.setAnimationLoop(V),this.setAnimationLoop=function(J){X=J},this.dispose=function(){}}}const Ns=new Hn,N2=new ce;function z2(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Em(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),u(m,p)):p.isMeshPhongMaterial?(o(m,p),f(m,p)):p.isMeshStandardMaterial?(o(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),v(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?l(m,p,_,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),x=_.envMap,y=_.envMapRotation;x&&(m.envMap.value=x,Ns.copy(y),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),m.envMapRotation.value.setFromMatrix4(N2.makeRotationFromEuler(Ns)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function O2(n,t,e,i){let s={},o={},a=[];const r=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){const y=x.program;i.uniformBlockBinding(_,y)}function c(_,x){let y=s[_.id];y===void 0&&(g(_),y=f(_),s[_.id]=y,_.addEventListener("dispose",m));const P=x.program;i.updateUBOMapping(_,P);const E=t.render.frame;o[_.id]!==E&&(h(_),o[_.id]=E)}function f(_){const x=u();_.__bindingPointIndex=x;const y=n.createBuffer(),P=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,P,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function u(){for(let _=0;_<r;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){const x=s[_.id],y=_.uniforms,P=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let E=0,T=y.length;E<T;E++){const A=Array.isArray(y[E])?y[E]:[y[E]];for(let w=0,S=A.length;w<S;w++){const L=A[w];if(d(L,E,w,P)===!0){const H=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let O=0;for(let F=0;F<B.length;F++){const N=B[F],W=v(N);typeof N=="number"||typeof N=="boolean"?(L.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,H+O,L.__data)):N.isMatrix3?(L.__data[0]=N.elements[0],L.__data[1]=N.elements[1],L.__data[2]=N.elements[2],L.__data[3]=0,L.__data[4]=N.elements[3],L.__data[5]=N.elements[4],L.__data[6]=N.elements[5],L.__data[7]=0,L.__data[8]=N.elements[6],L.__data[9]=N.elements[7],L.__data[10]=N.elements[8],L.__data[11]=0):(N.toArray(L.__data,O),O+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,x,y,P){const E=_.value,T=x+"_"+y;if(P[T]===void 0)return typeof E=="number"||typeof E=="boolean"?P[T]=E:P[T]=E.clone(),!0;{const A=P[T];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return P[T]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(_){const x=_.uniforms;let y=0;const P=16;for(let T=0,A=x.length;T<A;T++){const w=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,L=w.length;S<L;S++){const H=w[S],B=Array.isArray(H.value)?H.value:[H.value];for(let O=0,F=B.length;O<F;O++){const N=B[O],W=v(N),U=y%P,nt=U%W.boundary,Z=U+nt;y+=nt,Z!==0&&P-Z<W.storage&&(y+=P-Z),H.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=W.storage}}}const E=y%P;return E>0&&(y+=P-E),_.__size=y,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){const x=_.target;x.removeEventListener("dispose",m);const y=a.indexOf(x.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete o[x.id]}function p(){for(const _ in s)n.deleteBuffer(s[_]);a=[],s={},o={}}return{bind:l,update:c,dispose:p}}class F2{constructor(t={}){const{canvas:e=C1(),context:i=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this.toneMapping=_s,this.toneMappingExposure=1;const y=this;let P=!1,E=0,T=0,A=null,w=-1,S=null;const L=new Ve,H=new Ve;let B=null;const O=new Vt(0);let F=0,N=e.width,W=e.height,U=1,nt=null,Z=null;const X=new Ve(0,0,N,W),V=new Ve(0,0,N,W);let et=!1;const J=new vh;let q=!1,lt=!1;const xt=new ce,Nt=new ce,Et=new D,Rt=new Ve,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function te(){return A===null?U:1}let $=i;function rt(R,j){return e.getContext(R,j)}try{const R={alpha:!0,depth:s,stencil:o,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${oh}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",$t,!1),$===null){const j="webgl2";if($=rt(j,R),$===null)throw rt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let yt,ut,wt,Ht,I,M,b,k,it,gt,ct,kt,Lt,St,ie,mt,Tt,zt,qt,Ot,Zt,Jt,me,G;function It(){yt=new G_($),yt.init(),Jt=new R2($,yt),ut=new O_($,yt,t,Jt),wt=new T2($,yt),ut.reverseDepthBuffer&&h&&wt.buffers.depth.setReversed(!0),Ht=new j_($),I=new u2,M=new C2($,yt,wt,I,ut,Jt,Ht),b=new $_(y),k=new V_(y),it=new tx($),me=new N_($,it),gt=new W_($,it,Ht,me),ct=new Y_($,gt,it,Ht),qt=new q_($,ut,M),mt=new F_(I),kt=new f2(y,b,k,yt,ut,me,mt),Lt=new z2(y,I),St=new d2,ie=new y2(yt),zt=new U_(y,b,k,wt,ct,d,l),Tt=new w2(y,ct,ut),G=new O2($,Ht,ut,wt),Ot=new z_($,yt,Ht),Zt=new X_($,yt,Ht),Ht.programs=kt.programs,y.capabilities=ut,y.extensions=yt,y.properties=I,y.renderLists=St,y.shadowMap=Tt,y.state=wt,y.info=Ht}It();const dt=new U2(y,$);this.xr=dt,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){const R=yt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=yt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R!==void 0&&(U=R,this.setSize(N,W,!1))},this.getSize=function(R){return R.set(N,W)},this.setSize=function(R,j,ot=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,W=j,e.width=Math.floor(R*U),e.height=Math.floor(j*U),ot===!0&&(e.style.width=R+"px",e.style.height=j+"px"),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(N*U,W*U).floor()},this.setDrawingBufferSize=function(R,j,ot){N=R,W=j,U=ot,e.width=Math.floor(R*ot),e.height=Math.floor(j*ot),this.setViewport(0,0,R,j)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(X)},this.setViewport=function(R,j,ot,at){R.isVector4?X.set(R.x,R.y,R.z,R.w):X.set(R,j,ot,at),wt.viewport(L.copy(X).multiplyScalar(U).round())},this.getScissor=function(R){return R.copy(V)},this.setScissor=function(R,j,ot,at){R.isVector4?V.set(R.x,R.y,R.z,R.w):V.set(R,j,ot,at),wt.scissor(H.copy(V).multiplyScalar(U).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(R){wt.setScissorTest(et=R)},this.setOpaqueSort=function(R){nt=R},this.setTransparentSort=function(R){Z=R},this.getClearColor=function(R){return R.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(R=!0,j=!0,ot=!0){let at=0;if(R){let Y=!1;if(A!==null){const At=A.texture.format;Y=At===dh||At===hh||At===uh}if(Y){const At=A.texture.type,Bt=At===Qi||At===Ks||At===Za||At===ea||At===lh||At===ch,Wt=zt.getClearColor(),Xt=zt.getClearAlpha(),ne=Wt.r,oe=Wt.g,C=Wt.b;Bt?(g[0]=ne,g[1]=oe,g[2]=C,g[3]=Xt,$.clearBufferuiv($.COLOR,0,g)):(v[0]=ne,v[1]=oe,v[2]=C,v[3]=Xt,$.clearBufferiv($.COLOR,0,v))}else at|=$.COLOR_BUFFER_BIT}j&&(at|=$.DEPTH_BUFFER_BIT),ot&&(at|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",$t,!1),St.dispose(),ie.dispose(),I.dispose(),b.dispose(),k.dispose(),ct.dispose(),me.dispose(),G.dispose(),kt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Cr),dt.removeEventListener("sessionend",Rr),Ii.stop()};function bt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const R=Ht.autoReset,j=Tt.enabled,ot=Tt.autoUpdate,at=Tt.needsUpdate,Y=Tt.type;It(),Ht.autoReset=R,Tt.enabled=j,Tt.autoUpdate=ot,Tt.needsUpdate=at,Tt.type=Y}function $t(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ae(R){const j=R.target;j.removeEventListener("dispose",ae),ke(j)}function ke(R){en(R),I.remove(R)}function en(R){const j=I.get(R).programs;j!==void 0&&(j.forEach(function(ot){kt.releaseProgram(ot)}),R.isShaderMaterial&&kt.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,ot,at,Y,At){j===null&&(j=Qt);const Bt=Y.isMesh&&Y.matrixWorld.determinant()<0,Wt=Dr(R,j,ot,at,Y);wt.setMaterial(at,Bt);let Xt=ot.index,ne=1;if(at.wireframe===!0){if(Xt=gt.getWireframeAttribute(ot),Xt===void 0)return;ne=2}const oe=ot.drawRange,C=ot.attributes.position;let K=oe.start*ne,st=(oe.start+oe.count)*ne;At!==null&&(K=Math.max(K,At.start*ne),st=Math.min(st,(At.start+At.count)*ne)),Xt!==null?(K=Math.max(K,0),st=Math.min(st,Xt.count)):C!=null&&(K=Math.max(K,0),st=Math.min(st,C.count));const tt=st-K;if(tt<0||tt===1/0)return;me.setup(Y,at,Wt,ot,Xt);let pt,vt=Ot;if(Xt!==null&&(pt=it.get(Xt),vt=Zt,vt.setIndex(pt)),Y.isMesh)at.wireframe===!0?(wt.setLineWidth(at.wireframeLinewidth*te()),vt.setMode($.LINES)):vt.setMode($.TRIANGLES);else if(Y.isLine){let Q=at.linewidth;Q===void 0&&(Q=1),wt.setLineWidth(Q*te()),Y.isLineSegments?vt.setMode($.LINES):Y.isLineLoop?vt.setMode($.LINE_LOOP):vt.setMode($.LINE_STRIP)}else Y.isPoints?vt.setMode($.POINTS):Y.isSprite&&vt.setMode($.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)vt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(yt.get("WEBGL_multi_draw"))vt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Q=Y._multiDrawStarts,Dt=Y._multiDrawCounts,ht=Y._multiDrawCount,Pt=Xt?it.get(Xt).bytesPerElement:1,jt=I.get(at).currentProgram.getUniforms();for(let ee=0;ee<ht;ee++)jt.setValue($,"_gl_DrawID",ee),vt.render(Q[ee]/Pt,Dt[ee])}else if(Y.isInstancedMesh)vt.renderInstances(K,tt,Y.count);else if(ot.isInstancedBufferGeometry){const Q=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Dt=Math.min(ot.instanceCount,Q);vt.renderInstances(K,tt,Dt)}else vt.render(K,tt)};function be(R,j,ot){R.transparent===!0&&R.side===$n&&R.forceSinglePass===!1?(R.side=wn,R.needsUpdate=!0,ss(R,j,ot),R.side=Ss,R.needsUpdate=!0,ss(R,j,ot),R.side=$n):ss(R,j,ot)}this.compile=function(R,j,ot=null){ot===null&&(ot=R),p=ie.get(ot),p.init(j),x.push(p),ot.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),R!==ot&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();const at=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const At=Y.material;if(At)if(Array.isArray(At))for(let Bt=0;Bt<At.length;Bt++){const Wt=At[Bt];be(Wt,ot,Y),at.add(Wt)}else be(At,ot,Y),at.add(At)}),x.pop(),p=null,at},this.compileAsync=function(R,j,ot=null){const at=this.compile(R,j,ot);return new Promise(Y=>{function At(){if(at.forEach(function(Bt){I.get(Bt).currentProgram.isReady()&&at.delete(Bt)}),at.size===0){Y(R);return}setTimeout(At,10)}yt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let gn=null;function Un(R){gn&&gn(R)}function Cr(){Ii.stop()}function Rr(){Ii.start()}const Ii=new Cm;Ii.setAnimationLoop(Un),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(R){gn=R,dt.setAnimationLoop(R),R===null?Ii.stop():Ii.start()},dt.addEventListener("sessionstart",Cr),dt.addEventListener("sessionend",Rr),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(j),j=dt.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,j,A),p=ie.get(R,x.length),p.init(j),x.push(p),Nt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),J.setFromProjectionMatrix(Nt),lt=this.localClippingEnabled,q=mt.init(this.clippingPlanes,lt),m=St.get(R,_.length),m.init(),_.push(m),dt.enabled===!0&&dt.isPresenting===!0){const At=y.xr.getDepthSensingMesh();At!==null&&ki(At,j,-1/0,y.sortObjects)}ki(R,j,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(nt,Z),Yt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Yt&&zt.addToRenderList(m,R),this.info.render.frame++,q===!0&&mt.beginShadows();const ot=p.state.shadowsArray;Tt.render(ot,R,j),q===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const at=m.opaque,Y=m.transmissive;if(p.setupLights(),j.isArrayCamera){const At=j.cameras;if(Y.length>0)for(let Bt=0,Wt=At.length;Bt<Wt;Bt++){const Xt=At[Bt];Pr(at,Y,R,Xt)}Yt&&zt.render(R);for(let Bt=0,Wt=At.length;Bt<Wt;Bt++){const Xt=At[Bt];si(m,R,Xt,Xt.viewport)}}else Y.length>0&&Pr(at,Y,R,j),Yt&&zt.render(R),si(m,R,j);A!==null&&(M.updateMultisampleRenderTarget(A),M.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(y,R,j),me.resetDefaultState(),w=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],q===!0&&mt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function ki(R,j,ot,at){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||J.intersectsSprite(R)){at&&Rt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Nt);const Bt=ct.update(R),Wt=R.material;Wt.visible&&m.push(R,Bt,Wt,ot,Rt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||J.intersectsObject(R))){const Bt=ct.update(R),Wt=R.material;if(at&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Rt.copy(R.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Rt.copy(Bt.boundingSphere.center)),Rt.applyMatrix4(R.matrixWorld).applyMatrix4(Nt)),Array.isArray(Wt)){const Xt=Bt.groups;for(let ne=0,oe=Xt.length;ne<oe;ne++){const C=Xt[ne],K=Wt[C.materialIndex];K&&K.visible&&m.push(R,Bt,K,ot,Rt.z,C)}}else Wt.visible&&m.push(R,Bt,Wt,ot,Rt.z,null)}}const At=R.children;for(let Bt=0,Wt=At.length;Bt<Wt;Bt++)ki(At[Bt],j,ot,at)}function si(R,j,ot,at){const Y=R.opaque,At=R.transmissive,Bt=R.transparent;p.setupLightsView(ot),q===!0&&mt.setGlobalState(y.clippingPlanes,ot),at&&wt.viewport(L.copy(at)),Y.length>0&&Ui(Y,j,ot),At.length>0&&Ui(At,j,ot),Bt.length>0&&Ui(Bt,j,ot),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Pr(R,j,ot,at){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[at.id]===void 0&&(p.state.transmissionRenderTarget[at.id]=new Zs(1,1,{generateMipmaps:!0,type:yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float")?gr:Qi,minFilter:Hs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));const At=p.state.transmissionRenderTarget[at.id],Bt=at.viewport||L;At.setSize(Bt.z,Bt.w);const Wt=y.getRenderTarget();y.setRenderTarget(At),y.getClearColor(O),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),Yt&&zt.render(ot);const Xt=y.toneMapping;y.toneMapping=_s;const ne=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),p.setupLightsView(at),q===!0&&mt.setGlobalState(y.clippingPlanes,at),Ui(R,ot,at),M.updateMultisampleRenderTarget(At),M.updateRenderTargetMipmap(At),yt.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let C=0,K=j.length;C<K;C++){const st=j[C],tt=st.object,pt=st.geometry,vt=st.material,Q=st.group;if(vt.side===$n&&tt.layers.test(at.layers)){const Dt=vt.side;vt.side=wn,vt.needsUpdate=!0,Ni(tt,ot,at,pt,vt,Q),vt.side=Dt,vt.needsUpdate=!0,oe=!0}}oe===!0&&(M.updateMultisampleRenderTarget(At),M.updateRenderTargetMipmap(At))}y.setRenderTarget(Wt),y.setClearColor(O,F),ne!==void 0&&(at.viewport=ne),y.toneMapping=Xt}function Ui(R,j,ot){const at=j.isScene===!0?j.overrideMaterial:null;for(let Y=0,At=R.length;Y<At;Y++){const Bt=R[Y],Wt=Bt.object,Xt=Bt.geometry,ne=at===null?Bt.material:at,oe=Bt.group;Wt.layers.test(ot.layers)&&Ni(Wt,j,ot,Xt,ne,oe)}}function Ni(R,j,ot,at,Y,At){R.onBeforeRender(y,j,ot,at,Y,At),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(y,j,ot,at,R,At),Y.transparent===!0&&Y.side===$n&&Y.forceSinglePass===!1?(Y.side=wn,Y.needsUpdate=!0,y.renderBufferDirect(ot,j,at,Y,R,At),Y.side=Ss,Y.needsUpdate=!0,y.renderBufferDirect(ot,j,at,Y,R,At),Y.side=$n):y.renderBufferDirect(ot,j,at,Y,R,At),R.onAfterRender(y,j,ot,at,Y,At)}function ss(R,j,ot){j.isScene!==!0&&(j=Qt);const at=I.get(R),Y=p.state.lights,At=p.state.shadowsArray,Bt=Y.state.version,Wt=kt.getParameters(R,Y.state,At,j,ot),Xt=kt.getProgramCacheKey(Wt);let ne=at.programs;at.environment=R.isMeshStandardMaterial?j.environment:null,at.fog=j.fog,at.envMap=(R.isMeshStandardMaterial?k:b).get(R.envMap||at.environment),at.envMapRotation=at.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,ne===void 0&&(R.addEventListener("dispose",ae),ne=new Map,at.programs=ne);let oe=ne.get(Xt);if(oe!==void 0){if(at.currentProgram===oe&&at.lightsStateVersion===Bt)return Lr(R,Wt),oe}else Wt.uniforms=kt.getUniforms(R),R.onBeforeCompile(Wt,y),oe=kt.acquireProgram(Wt,Xt),ne.set(Xt,oe),at.uniforms=Wt.uniforms;const C=at.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(C.clippingPlanes=mt.uniform),Lr(R,Wt),at.needsLights=vn(R),at.lightsStateVersion=Bt,at.needsLights&&(C.ambientLightColor.value=Y.state.ambient,C.lightProbe.value=Y.state.probe,C.directionalLights.value=Y.state.directional,C.directionalLightShadows.value=Y.state.directionalShadow,C.spotLights.value=Y.state.spot,C.spotLightShadows.value=Y.state.spotShadow,C.rectAreaLights.value=Y.state.rectArea,C.ltc_1.value=Y.state.rectAreaLTC1,C.ltc_2.value=Y.state.rectAreaLTC2,C.pointLights.value=Y.state.point,C.pointLightShadows.value=Y.state.pointShadow,C.hemisphereLights.value=Y.state.hemi,C.directionalShadowMap.value=Y.state.directionalShadowMap,C.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,C.spotShadowMap.value=Y.state.spotShadowMap,C.spotLightMatrix.value=Y.state.spotLightMatrix,C.spotLightMap.value=Y.state.spotLightMap,C.pointShadowMap.value=Y.state.pointShadowMap,C.pointShadowMatrix.value=Y.state.pointShadowMatrix),at.currentProgram=oe,at.uniformsList=null,oe}function Ma(R){if(R.uniformsList===null){const j=R.currentProgram.getUniforms();R.uniformsList=Dl.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function Lr(R,j){const ot=I.get(R);ot.outputColorSpace=j.outputColorSpace,ot.batching=j.batching,ot.batchingColor=j.batchingColor,ot.instancing=j.instancing,ot.instancingColor=j.instancingColor,ot.instancingMorph=j.instancingMorph,ot.skinning=j.skinning,ot.morphTargets=j.morphTargets,ot.morphNormals=j.morphNormals,ot.morphColors=j.morphColors,ot.morphTargetsCount=j.morphTargetsCount,ot.numClippingPlanes=j.numClippingPlanes,ot.numIntersection=j.numClipIntersection,ot.vertexAlphas=j.vertexAlphas,ot.vertexTangents=j.vertexTangents,ot.toneMapping=j.toneMapping}function Dr(R,j,ot,at,Y){j.isScene!==!0&&(j=Qt),M.resetTextureUnits();const At=j.fog,Bt=at.isMeshStandardMaterial?j.environment:null,Wt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:pa,Xt=(at.isMeshStandardMaterial?k:b).get(at.envMap||Bt),ne=at.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,oe=!!ot.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),C=!!ot.morphAttributes.position,K=!!ot.morphAttributes.normal,st=!!ot.morphAttributes.color;let tt=_s;at.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(tt=y.toneMapping);const pt=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,vt=pt!==void 0?pt.length:0,Q=I.get(at),Dt=p.state.lights;if(q===!0&&(lt===!0||R!==S)){const An=R===S&&at.id===w;mt.setState(at,R,An)}let ht=!1;at.version===Q.__version?(Q.needsLights&&Q.lightsStateVersion!==Dt.state.version||Q.outputColorSpace!==Wt||Y.isBatchedMesh&&Q.batching===!1||!Y.isBatchedMesh&&Q.batching===!0||Y.isBatchedMesh&&Q.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Q.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Q.instancing===!1||!Y.isInstancedMesh&&Q.instancing===!0||Y.isSkinnedMesh&&Q.skinning===!1||!Y.isSkinnedMesh&&Q.skinning===!0||Y.isInstancedMesh&&Q.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Q.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Q.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Q.instancingMorph===!1&&Y.morphTexture!==null||Q.envMap!==Xt||at.fog===!0&&Q.fog!==At||Q.numClippingPlanes!==void 0&&(Q.numClippingPlanes!==mt.numPlanes||Q.numIntersection!==mt.numIntersection)||Q.vertexAlphas!==ne||Q.vertexTangents!==oe||Q.morphTargets!==C||Q.morphNormals!==K||Q.morphColors!==st||Q.toneMapping!==tt||Q.morphTargetsCount!==vt)&&(ht=!0):(ht=!0,Q.__version=at.version);let Pt=Q.currentProgram;ht===!0&&(Pt=ss(at,j,Y));let jt=!1,ee=!1,de=!1;const ge=Pt.getUniforms(),Se=Q.uniforms;if(wt.useProgram(Pt.program)&&(jt=!0,ee=!0,de=!0),at.id!==w&&(w=at.id,ee=!0),jt||S!==R){wt.buffers.depth.getReversed()?(xt.copy(R.projectionMatrix),P1(xt),L1(xt),ge.setValue($,"projectionMatrix",xt)):ge.setValue($,"projectionMatrix",R.projectionMatrix),ge.setValue($,"viewMatrix",R.matrixWorldInverse);const os=ge.map.cameraPosition;os!==void 0&&os.setValue($,Et.setFromMatrixPosition(R.matrixWorld)),ut.logarithmicDepthBuffer&&ge.setValue($,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&ge.setValue($,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,ee=!0,de=!0)}if(Y.isSkinnedMesh){ge.setOptional($,Y,"bindMatrix"),ge.setOptional($,Y,"bindMatrixInverse");const An=Y.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),ge.setValue($,"boneTexture",An.boneTexture,M))}Y.isBatchedMesh&&(ge.setOptional($,Y,"batchingTexture"),ge.setValue($,"batchingTexture",Y._matricesTexture,M),ge.setOptional($,Y,"batchingIdTexture"),ge.setValue($,"batchingIdTexture",Y._indirectTexture,M),ge.setOptional($,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ge.setValue($,"batchingColorTexture",Y._colorsTexture,M));const xn=ot.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&qt.update(Y,ot,Pt),(ee||Q.receiveShadow!==Y.receiveShadow)&&(Q.receiveShadow=Y.receiveShadow,ge.setValue($,"receiveShadow",Y.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(Se.envMap.value=Xt,Se.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&j.environment!==null&&(Se.envMapIntensity.value=j.environmentIntensity),ee&&(ge.setValue($,"toneMappingExposure",y.toneMappingExposure),Q.needsLights&&Ir(Se,de),At&&at.fog===!0&&Lt.refreshFogUniforms(Se,At),Lt.refreshMaterialUniforms(Se,at,U,W,p.state.transmissionRenderTarget[R.id]),Dl.upload($,Ma(Q),Se,M)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Dl.upload($,Ma(Q),Se,M),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&ge.setValue($,"center",Y.center),ge.setValue($,"modelViewMatrix",Y.modelViewMatrix),ge.setValue($,"normalMatrix",Y.normalMatrix),ge.setValue($,"modelMatrix",Y.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){const An=at.uniformsGroups;for(let os=0,as=An.length;os<as;os++){const rd=An[os];G.update(rd,Pt),G.bind(rd,Pt)}}return Pt}function Ir(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function vn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,j,ot){I.get(R.texture).__webglTexture=j,I.get(R.depthTexture).__webglTexture=ot;const at=I.get(R);at.__hasExternalTextures=!0,at.__autoAllocateDepthBuffer=ot===void 0,at.__autoAllocateDepthBuffer||yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),at.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,j){const ot=I.get(R);ot.__webglFramebuffer=j,ot.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(R,j=0,ot=0){A=R,E=j,T=ot;let at=!0,Y=null,At=!1,Bt=!1;if(R){const Xt=I.get(R);if(Xt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer($.FRAMEBUFFER,null),at=!1;else if(Xt.__webglFramebuffer===void 0)M.setupRenderTarget(R);else if(Xt.__hasExternalTextures)M.rebindTextures(R,I.get(R.texture).__webglTexture,I.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const C=R.depthTexture;if(Xt.__boundDepthTexture!==C){if(C!==null&&I.has(C)&&(R.width!==C.image.width||R.height!==C.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(R)}}const ne=R.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Bt=!0);const oe=I.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(oe[j])?Y=oe[j][ot]:Y=oe[j],At=!0):R.samples>0&&M.useMultisampledRTT(R)===!1?Y=I.get(R).__webglMultisampledFramebuffer:Array.isArray(oe)?Y=oe[ot]:Y=oe,L.copy(R.viewport),H.copy(R.scissor),B=R.scissorTest}else L.copy(X).multiplyScalar(U).floor(),H.copy(V).multiplyScalar(U).floor(),B=et;if(wt.bindFramebuffer($.FRAMEBUFFER,Y)&&at&&wt.drawBuffers(R,Y),wt.viewport(L),wt.scissor(H),wt.setScissorTest(B),At){const Xt=I.get(R.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+j,Xt.__webglTexture,ot)}else if(Bt){const Xt=I.get(R.texture),ne=j||0;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,Xt.__webglTexture,ot||0,ne)}w=-1},this.readRenderTargetPixels=function(R,j,ot,at,Y,At,Bt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=I.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Wt=Wt[Bt]),Wt){wt.bindFramebuffer($.FRAMEBUFFER,Wt);try{const Xt=R.texture,ne=Xt.format,oe=Xt.type;if(!ut.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-at&&ot>=0&&ot<=R.height-Y&&$.readPixels(j,ot,at,Y,Jt.convert(ne),Jt.convert(oe),At)}finally{const Xt=A!==null?I.get(A).__webglFramebuffer:null;wt.bindFramebuffer($.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(R,j,ot,at,Y,At,Bt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=I.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Wt=Wt[Bt]),Wt){const Xt=R.texture,ne=Xt.format,oe=Xt.type;if(!ut.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=R.width-at&&ot>=0&&ot<=R.height-Y){wt.bindFramebuffer($.FRAMEBUFFER,Wt);const C=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,C),$.bufferData($.PIXEL_PACK_BUFFER,At.byteLength,$.STREAM_READ),$.readPixels(j,ot,at,Y,Jt.convert(ne),Jt.convert(oe),0);const K=A!==null?I.get(A).__webglFramebuffer:null;wt.bindFramebuffer($.FRAMEBUFFER,K);const st=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await R1($,st,4),$.bindBuffer($.PIXEL_PACK_BUFFER,C),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,At),$.deleteBuffer(C),$.deleteSync(st),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,j=null,ot=0){R.isTexture!==!0&&(Oa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1]);const at=Math.pow(2,-ot),Y=Math.floor(R.image.width*at),At=Math.floor(R.image.height*at),Bt=j!==null?j.x:0,Wt=j!==null?j.y:0;M.setTexture2D(R,0),$.copyTexSubImage2D($.TEXTURE_2D,ot,0,0,Bt,Wt,Y,At),wt.unbindTexture()},this.copyTextureToTexture=function(R,j,ot=null,at=null,Y=0){R.isTexture!==!0&&(Oa("WebGLRenderer: copyTextureToTexture function signature has changed."),at=arguments[0]||null,R=arguments[1],j=arguments[2],Y=arguments[3]||0,ot=null);let At,Bt,Wt,Xt,ne,oe,C,K,st;const tt=R.isCompressedTexture?R.mipmaps[Y]:R.image;ot!==null?(At=ot.max.x-ot.min.x,Bt=ot.max.y-ot.min.y,Wt=ot.isBox3?ot.max.z-ot.min.z:1,Xt=ot.min.x,ne=ot.min.y,oe=ot.isBox3?ot.min.z:0):(At=tt.width,Bt=tt.height,Wt=tt.depth||1,Xt=0,ne=0,oe=0),at!==null?(C=at.x,K=at.y,st=at.z):(C=0,K=0,st=0);const pt=Jt.convert(j.format),vt=Jt.convert(j.type);let Q;j.isData3DTexture?(M.setTexture3D(j,0),Q=$.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(M.setTexture2DArray(j,0),Q=$.TEXTURE_2D_ARRAY):(M.setTexture2D(j,0),Q=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,j.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,j.unpackAlignment);const Dt=$.getParameter($.UNPACK_ROW_LENGTH),ht=$.getParameter($.UNPACK_IMAGE_HEIGHT),Pt=$.getParameter($.UNPACK_SKIP_PIXELS),jt=$.getParameter($.UNPACK_SKIP_ROWS),ee=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,tt.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,tt.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,Xt),$.pixelStorei($.UNPACK_SKIP_ROWS,ne),$.pixelStorei($.UNPACK_SKIP_IMAGES,oe);const de=R.isDataArrayTexture||R.isData3DTexture,ge=j.isDataArrayTexture||j.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Se=I.get(R),xn=I.get(j),An=I.get(Se.__renderTarget),os=I.get(xn.__renderTarget);wt.bindFramebuffer($.READ_FRAMEBUFFER,An.__webglFramebuffer),wt.bindFramebuffer($.DRAW_FRAMEBUFFER,os.__webglFramebuffer);for(let as=0;as<Wt;as++)de&&$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,I.get(R).__webglTexture,Y,oe+as),R.isDepthTexture?(ge&&$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,I.get(j).__webglTexture,Y,st+as),$.blitFramebuffer(Xt,ne,At,Bt,C,K,At,Bt,$.DEPTH_BUFFER_BIT,$.NEAREST)):ge?$.copyTexSubImage3D(Q,Y,C,K,st+as,Xt,ne,At,Bt):$.copyTexSubImage2D(Q,Y,C,K,st+as,Xt,ne,At,Bt);wt.bindFramebuffer($.READ_FRAMEBUFFER,null),wt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else ge?R.isDataTexture||R.isData3DTexture?$.texSubImage3D(Q,Y,C,K,st,At,Bt,Wt,pt,vt,tt.data):j.isCompressedArrayTexture?$.compressedTexSubImage3D(Q,Y,C,K,st,At,Bt,Wt,pt,tt.data):$.texSubImage3D(Q,Y,C,K,st,At,Bt,Wt,pt,vt,tt):R.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Y,C,K,At,Bt,pt,vt,tt.data):R.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Y,C,K,tt.width,tt.height,pt,tt.data):$.texSubImage2D($.TEXTURE_2D,Y,C,K,At,Bt,pt,vt,tt);$.pixelStorei($.UNPACK_ROW_LENGTH,Dt),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,ht),$.pixelStorei($.UNPACK_SKIP_PIXELS,Pt),$.pixelStorei($.UNPACK_SKIP_ROWS,jt),$.pixelStorei($.UNPACK_SKIP_IMAGES,ee),Y===0&&j.generateMipmaps&&$.generateMipmap(Q),wt.unbindTexture()},this.copyTextureToTexture3D=function(R,j,ot=null,at=null,Y=0){return R.isTexture!==!0&&(Oa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,at=arguments[1]||null,R=arguments[2],j=arguments[3],Y=arguments[4]||0),Oa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,j,ot,at,Y)},this.initRenderTarget=function(R){I.get(R).__webglFramebuffer===void 0&&M.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?M.setTextureCube(R,0):R.isData3DTexture?M.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?M.setTexture2DArray(R,0):M.setTexture2D(R,0),wt.unbindTexture()},this.resetState=function(){E=0,T=0,A=null,wt.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}}class yh{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=i}clone(){return new yh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class $2 extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class B2{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ru,this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const yn=new D;class Vl{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Si(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ce(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Si(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Si(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Si(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Si(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array),s=Ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array),s=Ce(s,this.array),o=Ce(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Vl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class _h extends is{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let To;const Aa=new D,Ao=new D,Co=new D,Ro=new Ct,Ca=new Ct,Um=new ce,el=new D,Ra=new D,nl=new D,fp=new Ct,ff=new Ct,up=new Ct;class Nm extends je{constructor(t=new _h){if(super(),this.isSprite=!0,this.type="Sprite",To===void 0){To=new xe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new B2(e,5);To.setIndex([0,1,2,0,2,3]),To.setAttribute("position",new Vl(i,3,0,!1)),To.setAttribute("uv",new Vl(i,2,3,!1))}this.geometry=To,this.material=t,this.center=new Ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ao.setFromMatrixScale(this.matrixWorld),Um.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Co.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ao.multiplyScalar(-Co.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const a=this.center;il(el.set(-.5,-.5,0),Co,a,Ao,s,o),il(Ra.set(.5,-.5,0),Co,a,Ao,s,o),il(nl.set(.5,.5,0),Co,a,Ao,s,o),fp.set(0,0),ff.set(1,0),up.set(1,1);let r=t.ray.intersectTriangle(el,Ra,nl,!1,Aa);if(r===null&&(il(Ra.set(-.5,.5,0),Co,a,Ao,s,o),ff.set(0,1),r=t.ray.intersectTriangle(el,nl,Ra,!1,Aa),r===null))return;const l=t.ray.origin.distanceTo(Aa);l<t.near||l>t.far||e.push({distance:l,point:Aa.clone(),uv:Xn.getInterpolation(Aa,el,Ra,nl,fp,ff,up,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function il(n,t,e,i,s,o){Ro.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ca.x=o*Ro.x-s*Ro.y,Ca.y=s*Ro.x+o*Ro.y):Ca.copy(Ro),n.copy(t),n.x+=Ca.x,n.y+=Ca.y,n.applyMatrix4(Um)}class H2 extends pn{constructor(t=null,e=1,i=1,s,o,a,r,l,c=Bn,f=Bn,u,h){super(null,a,r,l,c,f,s,o,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gl extends le{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Po=new ce,hp=new ce,sl=[],dp=new lo,V2=new ce,Pa=new pe,La=new co;class Ri extends pe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,V2)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new lo),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Po),dp.copy(t.boundingBox).applyMatrix4(Po),this.boundingBox.union(dp)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new co),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Po),La.copy(t.boundingSphere).applyMatrix4(Po),this.boundingSphere.union(La)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,a=t*o+1;for(let r=0;r<i.length;r++)i[r]=s[a+r]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Pa.geometry=this.geometry,Pa.material=this.material,Pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(i),t.ray.intersectsSphere(La)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Po),hp.multiplyMatrices(i,Po),Pa.matrixWorld=hp,Pa.raycast(t,sl);for(let a=0,r=sl.length;a<r;a++){const l=sl[a];l.instanceId=o,l.object=this,e.push(l)}sl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new H2(new Float32Array(s*this.count),s,this.count,fh,Ti));const o=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const r=this.geometry.morphTargetsRelative?1:1-a,l=s*t;o[l]=r,o.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class zm extends is{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Wl=new D,Xl=new D,pp=new ce,Da=new vr,ol=new co,uf=new D,mp=new D;class Om extends je{constructor(t=new xe,e=new zm){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)Wl.fromBufferAttribute(e,s-1),Xl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Wl.distanceTo(Xl);t.setAttribute("lineDistance",new se(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ol.copy(i.boundingSphere),ol.applyMatrix4(s),ol.radius+=o,t.ray.intersectsSphere(ol)===!1)return;pp.copy(s).invert(),Da.copy(t.ray).applyMatrix4(pp);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,f=i.index,h=i.attributes.position;if(f!==null){const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){const p=f.getX(v),_=f.getX(v+1),x=al(this,t,Da,l,p,_);x&&e.push(x)}if(this.isLineLoop){const v=f.getX(g-1),m=f.getX(d),p=al(this,t,Da,l,v,m);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){const p=al(this,t,Da,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=al(this,t,Da,l,g-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function al(n,t,e,i,s,o){const a=n.geometry.attributes.position;if(Wl.fromBufferAttribute(a,s),Xl.fromBufferAttribute(a,o),e.distanceSqToSegment(Wl,Xl,uf,mp)>i)return;uf.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(uf);if(!(l<t.near||l>t.far))return{distance:l,point:mp.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const gp=new D,vp=new D;class G2 extends Om{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)gp.fromBufferAttribute(e,s),vp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+gp.distanceTo(vp);t.setAttribute("lineDistance",new se(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class uc extends is{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const xp=new ce,Du=new vr,rl=new co,ll=new D;class Rs extends je{constructor(t=new xe,e=new uc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rl.copy(i.boundingSphere),rl.applyMatrix4(s),rl.radius+=o,t.ray.intersectsSphere(rl)===!1)return;xp.copy(s).invert(),Du.copy(t.ray).applyMatrix4(xp);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=i.index,u=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=h,v=d;g<v;g++){const m=c.getX(g);ll.fromBufferAttribute(u,m),yp(ll,m,l,s,t,e,this)}}else{const h=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=h,v=d;g<v;g++)ll.fromBufferAttribute(u,g),yp(ll,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function yp(n,t,e,i,s,o,a){const r=Du.distanceSqToPoint(n);if(r<e){const l=new D;Du.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ga extends pn{constructor(t,e,i,s,o,a,r,l,c){super(t,e,i,s,o,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Li{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const o=i.length;let a;e?a=e:a=t*i[o-1];let r=0,l=o-1,c;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),c=i[s]-a,c<0)r=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(o-1);const f=i[s],h=i[s+1]-f,d=(a-f)/h;return(s+d)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const a=this.getPoint(s),r=this.getPoint(o),l=e||(a.isVector2?new Ct:new D);return l.copy(r).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new D,s=[],o=[],a=[],r=new D,l=new ce;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new D)}o[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const f=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),h<=c&&i.set(0,0,1),r.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],r),a[0].crossVectors(s[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),a[d]=a[d-1].clone(),r.crossVectors(s[d-1],s[d]),r.length()>Number.EPSILON){r.normalize();const g=Math.acos(ln(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(l.makeRotationAxis(r,g))}a[d].crossVectors(s[d],o[d])}if(e===!0){let d=Math.acos(ln(o[0].dot(o[t]),-1,1));d/=t,s[0].dot(r.crossVectors(o[0],o[t]))>0&&(d=-d);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class bh extends Li{constructor(t=0,e=0,i=1,s=1,o=0,a=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=r,this.aRotation=l}getPoint(t,e=new Ct){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(a?o=0:o=s),this.aClockwise===!0&&!a&&(o===s?o=-s:o=o-s);const r=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*f-d*u+this.aX,c=h*u+d*f+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class W2 extends bh{constructor(t,e,i,s,o,a){super(t,e,i,i,s,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Mh(){let n=0,t=0,e=0,i=0;function s(o,a,r,l){n=o,t=r,e=-3*o+3*a-2*r-l,i=2*o-2*a+r+l}return{initCatmullRom:function(o,a,r,l,c){s(a,r,c*(r-o),c*(l-a))},initNonuniformCatmullRom:function(o,a,r,l,c,f,u){let h=(a-o)/c-(r-o)/(c+f)+(r-a)/f,d=(r-a)/f-(l-a)/(f+u)+(l-r)/u;h*=f,d*=f,s(a,r,h,d)},calc:function(o){const a=o*o,r=a*o;return n+t*o+e*a+i*r}}}const cl=new D,hf=new Mh,df=new Mh,pf=new Mh;class X2 extends Li{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){const i=e,s=this.points,o=s.length,a=(o-(this.closed?0:1))*t;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:l===0&&r===o-1&&(r=o-2,l=1);let c,f;this.closed||r>0?c=s[(r-1)%o]:(cl.subVectors(s[0],s[1]).add(s[0]),c=cl);const u=s[r%o],h=s[(r+1)%o];if(this.closed||r+2<o?f=s[(r+2)%o]:(cl.subVectors(s[o-1],s[o-2]).add(s[o-1]),f=cl),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(f),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),hf.initNonuniformCatmullRom(c.x,u.x,h.x,f.x,g,v,m),df.initNonuniformCatmullRom(c.y,u.y,h.y,f.y,g,v,m),pf.initNonuniformCatmullRom(c.z,u.z,h.z,f.z,g,v,m)}else this.curveType==="catmullrom"&&(hf.initCatmullRom(c.x,u.x,h.x,f.x,this.tension),df.initCatmullRom(c.y,u.y,h.y,f.y,this.tension),pf.initCatmullRom(c.z,u.z,h.z,f.z,this.tension));return i.set(hf.calc(l),df.calc(l),pf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function _p(n,t,e,i,s){const o=(i-t)*.5,a=(s-e)*.5,r=n*n,l=n*r;return(2*e-2*i+o+a)*l+(-3*e+3*i-2*o-a)*r+o*n+e}function j2(n,t){const e=1-n;return e*e*t}function q2(n,t){return 2*(1-n)*n*t}function Y2(n,t){return n*n*t}function Wa(n,t,e,i){return j2(n,t)+q2(n,e)+Y2(n,i)}function K2(n,t){const e=1-n;return e*e*e*t}function Z2(n,t){const e=1-n;return 3*e*e*n*t}function J2(n,t){return 3*(1-n)*n*n*t}function Q2(n,t){return n*n*n*t}function Xa(n,t,e,i,s){return K2(n,t)+Z2(n,e)+J2(n,i)+Q2(n,s)}class Fm extends Li{constructor(t=new Ct,e=new Ct,i=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ct){const i=e,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return i.set(Xa(t,s.x,o.x,a.x,r.x),Xa(t,s.y,o.y,a.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class tM extends Li{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){const i=e,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return i.set(Xa(t,s.x,o.x,a.x,r.x),Xa(t,s.y,o.y,a.y,r.y),Xa(t,s.z,o.z,a.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $m extends Li{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eM extends Li{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bm extends Li{constructor(t=new Ct,e=new Ct,i=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ct){const i=e,s=this.v0,o=this.v1,a=this.v2;return i.set(Wa(t,s.x,o.x,a.x),Wa(t,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hc extends Li{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){const i=e,s=this.v0,o=this.v1,a=this.v2;return i.set(Wa(t,s.x,o.x,a.x),Wa(t,s.y,o.y,a.y),Wa(t,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hm extends Li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){const i=e,s=this.points,o=(s.length-1)*t,a=Math.floor(o),r=o-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(_p(r,l.x,c.x,f.x,u.x),_p(r,l.y,c.y,f.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}}var Iu=Object.freeze({__proto__:null,ArcCurve:W2,CatmullRomCurve3:X2,CubicBezierCurve:Fm,CubicBezierCurve3:tM,EllipseCurve:bh,LineCurve:$m,LineCurve3:eM,QuadraticBezierCurve:Bm,QuadraticBezierCurve3:hc,SplineCurve:Hm});class nM extends Li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Iu[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const a=s[o]-i,r=this.curves[o],l=r.getLength(),c=l===0?0:1-a/l;return r.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const a=o[s],r=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(r);for(let c=0;c<l.length;c++){const f=l[c];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Iu[s.type]().fromJSON(s))}return this}}class bp extends nM{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new $m(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new Bm(this.currentPoint.clone(),new Ct(t,e),new Ct(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,a){const r=new Fm(this.currentPoint.clone(),new Ct(t,e),new Ct(i,s),new Ct(o,a));return this.curves.push(r),this.currentPoint.set(o,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Hm(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,a){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+r,e+l,i,s,o,a),this}absarc(t,e,i,s,o,a){return this.absellipse(t,e,i,i,s,o,a),this}ellipse(t,e,i,s,o,a,r,l){const c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,i,s,o,a,r,l),this}absellipse(t,e,i,s,o,a,r,l){const c=new bh(t,e,i,s,o,a,r,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Di extends xe{constructor(t=1,e=1,i=1,s=32,o=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const f=[],u=[],h=[],d=[];let g=0;const v=[],m=i/2;let p=0;_(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2));function _(){const y=new D,P=new D;let E=0;const T=(e-t)/i;for(let A=0;A<=o;A++){const w=[],S=A/o,L=S*(e-t)+t;for(let H=0;H<=s;H++){const B=H/s,O=B*l+r,F=Math.sin(O),N=Math.cos(O);P.x=L*F,P.y=-S*i+m,P.z=L*N,u.push(P.x,P.y,P.z),y.set(F,T,N).normalize(),h.push(y.x,y.y,y.z),d.push(B,1-S),w.push(g++)}v.push(w)}for(let A=0;A<s;A++)for(let w=0;w<o;w++){const S=v[w][A],L=v[w+1][A],H=v[w+1][A+1],B=v[w][A+1];(t>0||w!==0)&&(f.push(S,L,B),E+=3),(e>0||w!==o-1)&&(f.push(L,H,B),E+=3)}c.addGroup(p,E,0),p+=E}function x(y){const P=g,E=new Ct,T=new D;let A=0;const w=y===!0?t:e,S=y===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,m*S,0),h.push(0,S,0),d.push(.5,.5),g++;const L=g;for(let H=0;H<=s;H++){const O=H/s*l+r,F=Math.cos(O),N=Math.sin(O);T.x=w*N,T.y=m*S,T.z=w*F,u.push(T.x,T.y,T.z),h.push(0,S,0),E.x=F*.5+.5,E.y=N*.5*S+.5,d.push(E.x,E.y),g++}for(let H=0;H<s;H++){const B=P+H,O=L+H;y===!0?f.push(O,O+1,B):f.push(O+1,O,B),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Di(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Sh extends Di{constructor(t=1,e=1,i=32,s=1,o=!1,a=0,r=Math.PI*2){super(0,t,e,i,s,o,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(t){return new Sh(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dc extends xe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],a=[];r(s),c(i),f(),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(o.slice(),3)),this.setAttribute("uv",new se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(_){const x=new D,y=new D,P=new D;for(let E=0;E<e.length;E+=3)d(e[E+0],x),d(e[E+1],y),d(e[E+2],P),l(x,y,P,_)}function l(_,x,y,P){const E=P+1,T=[];for(let A=0;A<=E;A++){T[A]=[];const w=_.clone().lerp(y,A/E),S=x.clone().lerp(y,A/E),L=E-A;for(let H=0;H<=L;H++)H===0&&A===E?T[A][H]=w:T[A][H]=w.clone().lerp(S,H/L)}for(let A=0;A<E;A++)for(let w=0;w<2*(E-A)-1;w++){const S=Math.floor(w/2);w%2===0?(h(T[A][S+1]),h(T[A+1][S]),h(T[A][S])):(h(T[A][S+1]),h(T[A+1][S+1]),h(T[A+1][S]))}}function c(_){const x=new D;for(let y=0;y<o.length;y+=3)x.x=o[y+0],x.y=o[y+1],x.z=o[y+2],x.normalize().multiplyScalar(_),o[y+0]=x.x,o[y+1]=x.y,o[y+2]=x.z}function f(){const _=new D;for(let x=0;x<o.length;x+=3){_.x=o[x+0],_.y=o[x+1],_.z=o[x+2];const y=m(_)/2/Math.PI+.5,P=p(_)/Math.PI+.5;a.push(y,1-P)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){const x=a[_+0],y=a[_+2],P=a[_+4],E=Math.max(x,y,P),T=Math.min(x,y,P);E>.9&&T<.1&&(x<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),P<.2&&(a[_+4]+=1))}}function h(_){o.push(_.x,_.y,_.z)}function d(_,x){const y=_*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function g(){const _=new D,x=new D,y=new D,P=new D,E=new Ct,T=new Ct,A=new Ct;for(let w=0,S=0;w<o.length;w+=9,S+=6){_.set(o[w+0],o[w+1],o[w+2]),x.set(o[w+3],o[w+4],o[w+5]),y.set(o[w+6],o[w+7],o[w+8]),E.set(a[S+0],a[S+1]),T.set(a[S+2],a[S+3]),A.set(a[S+4],a[S+5]),P.copy(_).add(x).add(y).divideScalar(3);const L=m(P);v(E,S+0,_,L),v(T,S+2,x,L),v(A,S+4,y,L)}}function v(_,x,y,P){P<0&&_.x===1&&(a[x]=_.x-1),y.x===0&&y.z===0&&(a[x]=P/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dc(t.vertices,t.indices,t.radius,t.details)}}class Vm extends bp{constructor(t){super(t),this.uuid=Yi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new bp().fromJSON(s))}return this}}const iM={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let o=Gm(n,0,s,e,!0);const a=[];if(!o||o.next===o.prev)return a;let r,l,c,f,u,h,d;if(i&&(o=lM(n,t,o,e)),n.length>80*e){r=c=n[0],l=f=n[1];for(let g=e;g<s;g+=e)u=n[g],h=n[g+1],u<r&&(r=u),h<l&&(l=h),u>c&&(c=u),h>f&&(f=h);d=Math.max(c-r,f-l),d=d!==0?32767/d:0}return Ja(o,a,e,r,l,d,0),a}};function Gm(n,t,e,i,s){let o,a;if(s===yM(n,t,e,i)>0)for(o=t;o<e;o+=i)a=Mp(o,n[o],n[o+1],a);else for(o=e-i;o>=t;o-=i)a=Mp(o,n[o],n[o+1],a);return a&&pc(a,a.next)&&(tr(a),a=a.next),a}function Js(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(pc(e,e.next)||$e(e.prev,e,e.next)===0)){if(tr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ja(n,t,e,i,s,o,a){if(!n)return;!a&&o&&dM(n,i,s,o);let r=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,o?oM(n,i,s,o):sM(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),tr(n),n=c.next,r=c.next;continue}if(n=c,n===r){a?a===1?(n=aM(Js(n),t,e),Ja(n,t,e,i,s,o,2)):a===2&&rM(n,t,e,i,s,o):Ja(Js(n),t,e,i,s,o,1);break}}}function sM(n){const t=n.prev,e=n,i=n.next;if($e(t,e,i)>=0)return!1;const s=t.x,o=e.x,a=i.x,r=t.y,l=e.y,c=i.y,f=s<o?s<a?s:a:o<a?o:a,u=r<l?r<c?r:c:l<c?l:c,h=s>o?s>a?s:a:o>a?o:a,d=r>l?r>c?r:c:l>c?l:c;let g=i.next;for(;g!==t;){if(g.x>=f&&g.x<=h&&g.y>=u&&g.y<=d&&$o(s,r,o,l,a,c,g.x,g.y)&&$e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function oM(n,t,e,i){const s=n.prev,o=n,a=n.next;if($e(s,o,a)>=0)return!1;const r=s.x,l=o.x,c=a.x,f=s.y,u=o.y,h=a.y,d=r<l?r<c?r:c:l<c?l:c,g=f<u?f<h?f:h:u<h?u:h,v=r>l?r>c?r:c:l>c?l:c,m=f>u?f>h?f:h:u>h?u:h,p=ku(d,g,t,e,i),_=ku(v,m,t,e,i);let x=n.prevZ,y=n.nextZ;for(;x&&x.z>=p&&y&&y.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&$o(r,f,l,u,c,h,x.x,x.y)&&$e(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&$o(r,f,l,u,c,h,y.x,y.y)&&$e(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&$o(r,f,l,u,c,h,x.x,x.y)&&$e(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&$o(r,f,l,u,c,h,y.x,y.y)&&$e(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function aM(n,t,e){let i=n;do{const s=i.prev,o=i.next.next;!pc(s,o)&&Wm(s,i,i.next,o)&&Qa(s,o)&&Qa(o,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(o.i/e|0),tr(i),tr(i.next),i=n=o),i=i.next}while(i!==n);return Js(i)}function rM(n,t,e,i,s,o){let a=n;do{let r=a.next.next;for(;r!==a.prev;){if(a.i!==r.i&&gM(a,r)){let l=Xm(a,r);a=Js(a,a.next),l=Js(l,l.next),Ja(a,t,e,i,s,o,0),Ja(l,t,e,i,s,o,0);return}r=r.next}a=a.next}while(a!==n)}function lM(n,t,e,i){const s=[];let o,a,r,l,c;for(o=0,a=t.length;o<a;o++)r=t[o]*i,l=o<a-1?t[o+1]*i:n.length,c=Gm(n,r,l,i,!1),c===c.next&&(c.steiner=!0),s.push(mM(c));for(s.sort(cM),o=0;o<s.length;o++)e=fM(s[o],e);return e}function cM(n,t){return n.x-t.x}function fM(n,t){const e=uM(n,t);if(!e)return t;const i=Xm(e,n);return Js(i,i.next),Js(e,e.next)}function uM(n,t){let e=t,i=-1/0,s;const o=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const h=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=o&&h>i&&(i=h,s=e.x<e.next.x?e:e.next,h===o))return s}e=e.next}while(e!==t);if(!s)return null;const r=s,l=s.x,c=s.y;let f=1/0,u;e=s;do o>=e.x&&e.x>=l&&o!==e.x&&$o(a<c?o:i,a,l,c,a<c?i:o,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(o-e.x),Qa(e,n)&&(u<f||u===f&&(e.x>s.x||e.x===s.x&&hM(s,e)))&&(s=e,f=u)),e=e.next;while(e!==r);return s}function hM(n,t){return $e(n.prev,n,t.prev)<0&&$e(t.next,n,n.next)<0}function dM(n,t,e,i){let s=n;do s.z===0&&(s.z=ku(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,pM(s)}function pM(n){let t,e,i,s,o,a,r,l,c=1;do{for(e=n,n=null,o=null,a=0;e;){for(a++,i=e,r=0,t=0;t<c&&(r++,i=i.nextZ,!!i);t++);for(l=c;r>0||l>0&&i;)r!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,r--):(s=i,i=i.nextZ,l--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;e=i}o.nextZ=null,c*=2}while(a>1);return n}function ku(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function mM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function $o(n,t,e,i,s,o,a,r){return(s-a)*(t-r)>=(n-a)*(o-r)&&(n-a)*(i-r)>=(e-a)*(t-r)&&(e-a)*(o-r)>=(s-a)*(i-r)}function gM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!vM(n,t)&&(Qa(n,t)&&Qa(t,n)&&xM(n,t)&&($e(n.prev,n,t.prev)||$e(n,t.prev,t))||pc(n,t)&&$e(n.prev,n,n.next)>0&&$e(t.prev,t,t.next)>0)}function $e(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function pc(n,t){return n.x===t.x&&n.y===t.y}function Wm(n,t,e,i){const s=ul($e(n,t,e)),o=ul($e(n,t,i)),a=ul($e(e,i,n)),r=ul($e(e,i,t));return!!(s!==o&&a!==r||s===0&&fl(n,e,t)||o===0&&fl(n,i,t)||a===0&&fl(e,n,i)||r===0&&fl(e,t,i))}function fl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ul(n){return n>0?1:n<0?-1:0}function vM(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Wm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Qa(n,t){return $e(n.prev,n,n.next)<0?$e(n,t,n.next)>=0&&$e(n,n.prev,t)>=0:$e(n,t,n.prev)<0||$e(n,n.next,t)<0}function xM(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Xm(n,t){const e=new Uu(n.i,n.x,n.y),i=new Uu(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function Mp(n,t,e,i){const s=new Uu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function tr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Uu(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function yM(n,t,e,i){let s=0;for(let o=t,a=e-i;o<e;o+=i)s+=(n[a]-n[o])*(n[o+1]+n[a+1]),a=o;return s}class jo{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return jo.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];Sp(t),wp(i,t);let a=t.length;e.forEach(Sp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,wp(i,e[l]);const r=iM.triangulate(i,s);for(let l=0;l<r.length;l+=3)o.push(r.slice(l,l+3));return o}}function Sp(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function wp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class mc extends dc{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new mc(t.radius,t.detail)}}class wh extends dc{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wh(t.radius,t.detail)}}class gc extends xe{constructor(t=.5,e=1,i=32,s=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const r=[],l=[],c=[],f=[];let u=t;const h=(e-t)/s,d=new D,g=new Ct;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const p=o+m/i*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,f.push(g.x,g.y)}u+=h}for(let v=0;v<s;v++){const m=v*(i+1);for(let p=0;p<i;p++){const _=p+m,x=_,y=_+i+1,P=_+i+2,E=_+1;r.push(x,y,E),r.push(y,P,E)}}this.setIndex(r),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Eh extends xe{constructor(t=new Vm([new Ct(0,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],o=[],a=[];let r=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(r,l,f),r+=l,l=0;this.setIndex(i),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(a,2));function c(f){const u=s.length/3,h=f.extractPoints(e);let d=h.shape;const g=h.holes;jo.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const _=g[m];jo.isClockWise(_)===!0&&(g[m]=_.reverse())}const v=jo.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const _=g[m];d=d.concat(_)}for(let m=0,p=d.length;m<p;m++){const _=d[m];s.push(_.x,_.y,0),o.push(0,0,1),a.push(_.x,_.y)}for(let m=0,p=v.length;m<p;m++){const _=v[m],x=_[0]+u,y=_[1]+u,P=_[2]+u;i.push(x,y,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return _M(e,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];i.push(a)}return new Eh(i,t.curveSegments)}}function _M(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class vc extends xe{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+r,Math.PI);let c=0;const f=[],u=new D,h=new D,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const _=[],x=p/i;let y=0;p===0&&a===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){const E=P/e;u.x=-t*Math.cos(s+E*o)*Math.sin(a+x*r),u.y=t*Math.cos(a+x*r),u.z=t*Math.sin(s+E*o)*Math.sin(a+x*r),g.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),m.push(E+y,1-x),_.push(c++)}f.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){const x=f[p][_+1],y=f[p][_],P=f[p+1][_],E=f[p+1][_+1];(p!==0||a>0)&&d.push(x,y,E),(p!==i-1||l<Math.PI)&&d.push(y,P,E)}this.setIndex(d),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class er extends xe{constructor(t=new hc(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:o};const a=t.computeFrenetFrames(e,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const r=new D,l=new D,c=new Ct;let f=new D;const u=[],h=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2));function v(){for(let x=0;x<e;x++)m(x);m(o===!1?e:0),_(),p()}function m(x){f=t.getPointAt(x/e,f);const y=a.normals[x],P=a.binormals[x];for(let E=0;E<=s;E++){const T=E/s*Math.PI*2,A=Math.sin(T),w=-Math.cos(T);l.x=w*y.x+A*P.x,l.y=w*y.y+A*P.y,l.z=w*y.z+A*P.z,l.normalize(),h.push(l.x,l.y,l.z),r.x=f.x+i*l.x,r.y=f.y+i*l.y,r.z=f.z+i*l.z,u.push(r.x,r.y,r.z)}}function p(){for(let x=1;x<=e;x++)for(let y=1;y<=s;y++){const P=(s+1)*(x-1)+(y-1),E=(s+1)*x+(y-1),T=(s+1)*x+y,A=(s+1)*(x-1)+y;g.push(P,E,A),g.push(E,T,A)}}function _(){for(let x=0;x<=e;x++)for(let y=0;y<=s;y++)c.x=x/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new er(new Iu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class nr extends is{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ph,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Th extends is{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ph,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bM extends zm{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}class jm extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class MM extends jm{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const mf=new ce,Ep=new D,Tp=new D;class SM{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vh,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Ep.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ep),Tp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tp),e.updateMatrixWorld(),mf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(mf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class wM extends SM{constructor(){super(new Rm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class EM extends jm{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new wM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class TM{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ap(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ap();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ap(){return performance.now()}const Cp=new ce;class Rp{constructor(t,e,i=0,s=1/0){this.ray=new vr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new mh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Cp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cp),this}intersectObject(t,e=!0,i=[]){return Nu(t,this,i,e),i.sort(Pp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Nu(t[s],this,i,e);return i.sort(Pp),i}}function Pp(n,t){return n.distance-t.distance}function Nu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let a=0,r=o.length;a<r;a++)Nu(o[a],t,e,!0)}}class qo{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ln(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class AM extends ro{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oh);const Lp={type:"change"},Ah={type:"start"},qm={type:"end"},hl=new vr,Dp=new ds,CM=Math.cos(70*A1.DEG2RAD),Ye=new D,Cn=2*Math.PI,Re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gf=1e-6;class RM extends AM{constructor(t,e=null){super(t,e),this.state=Re.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qi.ROTATE,MIDDLE:qi.DOLLY,RIGHT:qi.PAN},this.touches={ONE:gs.ROTATE,TWO:gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Pi,this._lastTargetPosition=new D,this._quat=new Pi().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qo,this._sphericalDelta=new qo,this._scale=1,this._panOffset=new D,this._rotateStart=new Ct,this._rotateEnd=new Ct,this._rotateDelta=new Ct,this._panStart=new Ct,this._panEnd=new Ct,this._panDelta=new Ct,this._dollyStart=new Ct,this._dollyEnd=new Ct,this._dollyDelta=new Ct,this._dollyDirection=new D,this._mouse=new Ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=LM.bind(this),this._onPointerDown=PM.bind(this),this._onPointerUp=DM.bind(this),this._onContextMenu=FM.bind(this),this._onMouseWheel=UM.bind(this),this._onKeyDown=NM.bind(this),this._onTouchStart=zM.bind(this),this._onTouchMove=OM.bind(this),this._onMouseDown=IM.bind(this),this._onMouseMove=kM.bind(this),this._interceptControlDown=$M.bind(this),this._interceptControlUp=BM.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Lp),this.update(),this.state=Re.NONE}update(t=null){const e=this.object.position;Ye.copy(e).sub(this.target),Ye.applyQuaternion(this._quat),this._spherical.setFromVector3(Ye),this.autoRotate&&this.state===Re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Cn:i>Math.PI&&(i-=Cn),s<-Math.PI?s+=Cn:s>Math.PI&&(s-=Cn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=a!=this._spherical.radius}if(Ye.setFromSpherical(this._spherical),Ye.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ye),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const r=Ye.length();a=this._clampDistance(r*this._scale);const l=r-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const r=new D(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),a=Ye.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(hl.origin.copy(this.object.position),hl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(hl.direction))<CM?this.object.lookAt(this.target):(Dp.setFromNormalAndCoplanarPoint(this.object.up,this.target),hl.intersectPlane(Dp,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>gf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gf||this._lastTargetPosition.distanceToSquared(this.target)>gf?(this.dispatchEvent(Lp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Cn/60*this.autoRotateSpeed*t:Cn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ye.setFromMatrixColumn(e,0),Ye.multiplyScalar(-t),this._panOffset.add(Ye)}_panUp(t,e){this.screenSpacePanning===!0?Ye.setFromMatrixColumn(e,1):(Ye.setFromMatrixColumn(e,0),Ye.crossVectors(this.object.up,Ye)),Ye.multiplyScalar(t),this._panOffset.add(Ye)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ye.copy(s).sub(this.target);let o=Ye.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,a=i.width,r=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(o/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(a,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function PM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function LM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function DM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qm),this.state=Re.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function IM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Re.DOLLY;break;case qi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Re.ROTATE}break;case qi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Re.PAN}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(Ah)}function kM(n){switch(this.state){case Re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function UM(n){this.enabled===!1||this.enableZoom===!1||this.state!==Re.NONE||(n.preventDefault(),this.dispatchEvent(Ah),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(qm))}function NM(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function zM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case gs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Re.TOUCH_ROTATE;break;case gs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Re.TOUCH_PAN;break;default:this.state=Re.NONE}break;case 2:switch(this.touches.TWO){case gs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Re.TOUCH_DOLLY_PAN;break;case gs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Re.TOUCH_DOLLY_ROTATE;break;default:this.state=Re.NONE}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(Ah)}function OM(n){switch(this._trackPointer(n),this.state){case Re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Re.NONE}}function FM(n){this.enabled!==!1&&n.preventDefault()}function $M(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function BM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class HM extends RM{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:qi.PAN,MIDDLE:qi.DOLLY,RIGHT:qi.ROTATE},this.touches={ONE:gs.PAN,TWO:gs.DOLLY_ROTATE}}}class Ai extends je{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new Ct(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}}const Lo=new D,Ip=new ce,kp=new ce,Up=new D,Np=new D;class VM{constructor(t={}){const e=this;let i,s,o,a;const r={objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.getSize=function(){return{width:i,height:s}},this.render=function(g,v){g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),Ip.copy(v.matrixWorldInverse),kp.multiplyMatrices(v.projectionMatrix,Ip),f(g,g,v),d(g)},this.setSize=function(g,v){i=g,s=v,o=i/2,a=s/2,l.style.width=g+"px",l.style.height=v+"px"};function c(g){g.isCSS2DObject&&(g.element.style.display="none");for(let v=0,m=g.children.length;v<m;v++)c(g.children[v])}function f(g,v,m){if(g.visible===!1){c(g);return}if(g.isCSS2DObject){Lo.setFromMatrixPosition(g.matrixWorld),Lo.applyMatrix4(kp);const p=Lo.z>=-1&&Lo.z<=1&&g.layers.test(m.layers)===!0,_=g.element;_.style.display=p===!0?"":"none",p===!0&&(g.onBeforeRender(e,v,m),_.style.transform="translate("+-100*g.center.x+"%,"+-100*g.center.y+"%)translate("+(Lo.x*o+o)+"px,"+(-Lo.y*a+a)+"px)",_.parentNode!==l&&l.appendChild(_),g.onAfterRender(e,v,m));const x={distanceToCameraSquared:u(m,g)};r.objects.set(g,x)}for(let p=0,_=g.children.length;p<_;p++)f(g.children[p],v,m)}function u(g,v){return Up.setFromMatrixPosition(g.matrixWorld),Np.setFromMatrixPosition(v.matrixWorld),Up.distanceToSquared(Np)}function h(g){const v=[];return g.traverseVisible(function(m){m.isCSS2DObject&&v.push(m)}),v}function d(g){const v=h(g).sort(function(p,_){if(p.renderOrder!==_.renderOrder)return _.renderOrder-p.renderOrder;const x=r.objects.get(p).distanceToCameraSquared,y=r.objects.get(_).distanceToCameraSquared;return x-y}),m=v.length;for(let p=0,_=v.length;p<_;p++)v[p].element.style.zIndex=m-p}}}function GM(n,{mobile:t}){const e=new F2({antialias:!0,alpha:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1.6:2)),e.setClearColor(0,0),e.shadowMap.enabled=!t,e.shadowMap.type=rm,n.appendChild(e.domElement);const i=new VM;i.domElement.className="labels",n.appendChild(i.domElement);const s=new $2;s.fog=new yh(13625855,170,380);const o=new On(34,1,.5,2600);o.position.set(10,150,160);const a=new HM(o,e.domElement);a.enableDamping=!0,a.dampingFactor=.08,a.minDistance=6,a.maxDistance=230,a.minPolarAngle=.18,a.maxPolarAngle=1.3,a.zoomToCursor=!0,a.zoomSpeed=1.1,a.target.set(4,0,2);const r=new MM(14085375,10259050,1.25);s.add(r);const l=new EM(16773596,2.5);l.castShadow=!t,l.shadow.mapSize.set(t?2048:4096,t?2048:4096),l.shadow.bias=-5e-4,l.shadow.normalBias=.03,l.shadow.camera.near=1,l.shadow.camera.far=400,s.add(l,l.target);const c=new D(.45,.8,.4).normalize(),f={left:0,bottom:0,top:0};let u=1,h=1;function d(){const O=n.clientWidth||window.innerWidth,F=n.clientHeight||window.innerHeight;(O!==u||F!==h)&&(u=O,h=F,e.setSize(u,h),i.setSize(u,h)),g()}function g(){const O=f.bottom-f.top,F=u+f.left,N=h+Math.abs(O);o.aspect=F/N,f.left||O?o.setViewOffset(F,N,0,Math.max(0,O),u,h):o.clearViewOffset(),o.updateProjectionMatrix()}function v(O,F,N=0){return Math.abs(O-f.left)<1&&Math.abs(F-f.bottom)<1&&Math.abs(N-f.top)<1?!1:(f.left=O,f.bottom=F,f.top=N,g(),!0)}window.addEventListener("resize",d),d();const m=matchMedia("(prefers-reduced-motion: reduce)").matches;let p=null;const _=new qo,x=new D;function y({target:O,dist:F,polar:N,azim:W},U=1.4){const nt=a.target.clone();x.copy(o.position).sub(nt),_.setFromVector3(x);const Z={r:_.radius,phi:_.phi,theta:_.theta};let X=W??Z.theta,V=X-Z.theta;V=((V+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,X=Z.theta+V,p={t:0,dur:m?Math.min(U,.5):U,t0:nt,t1:O.clone(),from:Z,to:{r:F??Z.r,phi:N??Z.phi,theta:X},follow:null},a.enabled=!1,a.enableDamping=!1,a.maxDistance=1/0}function P(O){p&&(p.follow=O)}function E(O){if(!p)return;p.t+=O/p.dur;const F=Tv(Me(p.t,0,1)),N=p.follow?p.follow():p.t1;a.target.lerpVectors(p.t0,N,F);const W=m?0:Math.sin(F*Math.PI)*Math.min(12,p.t0.distanceTo(N)*.12);_.set(p.from.r+(p.to.r-p.from.r)*F+W,p.from.phi+(p.to.phi-p.from.phi)*F,p.from.theta+(p.to.theta-p.from.theta)*F),o.position.setFromSpherical(_).add(a.target),o.lookAt(a.target),p.t>=1&&(a.maxDistance=Math.max(230,p.to.r*1.25),p=null,a.enabled=!0,a.enableDamping=!0)}const T=new D(4,0,2),A=30;e.shadowMap.autoUpdate=!1;const w=l.shadow.camera;w.left=-75,w.right=75,w.top=75,w.bottom=-75,w.near=1,w.far=420,w.updateProjectionMatrix();function S(O){c.copy(O).normalize(),l.position.copy(c).multiplyScalar(200).add(T),l.target.position.copy(T),l.target.updateMatrixWorld(),e.shadowMap.needsUpdate=!0}S(c);function L(O){const F=Math.round(O.x/A)*A,N=Math.round(O.z/A)*A;F===T.x&&N===T.z||(T.set(F,0,N),S(c))}let H=o.near;function B(O){const F=Me(O*.02,.2,5),N=Math.max(2600,O*2);(Math.abs(F-H)/H>.08||Math.abs(N-o.far)>50)&&(o.near=F,o.far=N,o.updateProjectionMatrix(),H=F)}return{renderer:e,labels:i,scene:s,camera:o,controls:a,hemi:r,sun:l,sunDir:c,resize:d,setInsets:v,flyTo:y,follow:P,setSun:S,size:()=>({W:u,H:h}),insets:()=>({...f}),update(O){E(O),a.update(),B(o.position.distanceTo(a.target)),L(a.target)},render(){e.render(s,o),i.render(s,o)}}}function Ym(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),o={},a={},r=n[0].morphTargetsRelative,l=new xe;let c=0;for(let f=0;f<n.length;++f){const u=n[f];let h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(r!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,f),c+=d}}if(e){let f=0;const u=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+f);f+=n[h].attributes.position.count}l.setIndex(u)}for(const f in o){const u=zp(o[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(const f in a){const u=a[f][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<u;++h){const d=[];for(let v=0;v<a[f].length;++v)d.push(a[f][v][h]);const g=zp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}return l}function zp(n){let t,e,i,s=-1,o=0;for(let c=0;c<n.length;++c){const f=n[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=f.count*e}const a=new t(o),r=new le(a,e,i);let l=0;for(let c=0;c<n.length;++c){const f=n[c];if(f.isInterleavedBufferAttribute){const u=l/e;for(let h=0,d=f.count;h<d;h++)for(let g=0;g<e;g++){const v=f.getComponent(h,g);r.setComponent(h+u,g,v)}}else a.set(f.array,l);l+=f.count*e}return s!==void 0&&(r.gpuType=s),r}const Op=new Map;function va(n,t){let e=Op.get(n);return e||(e=t(),e.deleteAttribute("uv"),Op.set(n,e)),e}const Fp=()=>va("box",()=>new Cs(1,1,1).translate(0,.5,0)),WM=(n,t)=>va(`cyl${n.toFixed(3)}|${t}`,()=>new Di(n,1,1,t,1).translate(0,.5,0)),XM=n=>va(`cylc${n}`,()=>new Di(1,1,1,n,1)),jM=n=>va(`ball${n}`,()=>new mc(1,n)),qM=()=>va("gable",()=>{const n=[-.5,0,-.5],t=[-.5,0,.5],e=[-.5,1,0],i=[.5,0,-.5],s=[.5,0,.5],o=[.5,1,0],a=[],r=(c,f,u)=>a.push(...c,...f,...u);r(n,t,e),r(i,o,s),r(t,s,o),r(t,o,e),r(n,e,o),r(n,o,i),r(n,i,s),r(n,s,t);const l=new xe;return l.setAttribute("position",new se(a,3)),l.setAttribute("uv",new se(new Array(a.length/3*2).fill(0),2)),l.computeVertexNormals(),l}),YM=()=>va("hip",()=>new Di(0,Math.SQRT1_2,1,4,1).rotateY(Math.PI/4).translate(0,.5,0)),dl=new ce,$p=new ce,Bp=new Pi,Hp=new Hn,Vp=new D,Gp=new D,Wp=new Map;function KM(n){let t=Wp.get(n);return t||(t=new Vt(n),Wp.set(n,t)),t}class Jn{constructor(){this.parts={solid:[],glow:[],neon:[]},this.stack=[new ce],this.marks=[]}point(t,e,i){return new D(t,e,i).applyMatrix4(this.top)}mark(t,e,i,s,o={}){const a=Math.atan2(this.top.elements[8],this.top.elements[10]);return this.marks.push({...o,type:t,pos:this.point(e,i,s),ry:(o.ry||0)+a}),this}get top(){return this.stack[this.stack.length-1]}at(t,e,i,s,o,a=1){return dl.compose(Vp.set(t,e,i),Bp.setFromEuler(Hp.set(0,s||0,0)),Gp.set(a,a,a)),this.stack.push(this.top.clone().multiply(dl)),o(),this.stack.pop(),this}add(t,e,i={}){const s=t.index?t.toNonIndexed():t.clone();dl.compose(Vp.set(i.x||0,i.y||0,i.z||0),Bp.setFromEuler(Hp.set(i.rx||0,i.ry||0,i.rz||0,i.order||"XYZ")),Gp.set(i.sx??1,i.sy??1,i.sz??1)),$p.multiplyMatrices(this.top,dl),s.applyMatrix4($p);const o=KM(e),a=s.attributes.position.count,r=new Float32Array(a*3);for(let l=0;l<a;l++)r[l*3]=o.r,r[l*3+1]=o.g,r[l*3+2]=o.b;return s.setAttribute("color",new le(r,3)),s.attributes.uv&&s.deleteAttribute("uv"),this.parts[i.bucket||"solid"].push(s),this}box(t,e,i,s,o={}){return this.add(Fp(),s,{...o,sx:t,sy:e,sz:i})}cyl(t,e,i,s,o,a={}){const r=Math.max(e,1e-4);return this.add(WM(t/r,s),o,{...a,sx:r,sy:i,sz:r})}cone(t,e,i,s,o={}){return this.cyl(0,t,e,i,s,o)}cylC(t,e,i,s,o={}){return this.add(XM(i),s,{...o,sx:t,sy:e,sz:t})}ball(t,e,i={},s=0){return this.add(jM(s),e,{...i,sx:t*(i.sx??1),sy:t*(i.sy??1),sz:t*(i.sz??1)})}gable(t,e,i,s,o={}){return this.add(qM(),s,{...o,sx:t,sy:e,sz:i})}hip(t,e,i,s,o={}){return this.add(YM(),s,{...o,sx:t,sy:e,sz:i})}geo(t,e,i={}){return t.attributes.normal||t.computeVertexNormals(),this.add(t,e,i)}rod(t,e,i,s,o={}){const a=e[0]-t[0],r=e[1]-t[1],l=e[2]-t[2],c=Math.hypot(a,r,l);if(c<1e-4)return this;const f=Fp().clone().translate(0,-.5,0).scale(i,c,i),u=new D(a,r,l).normalize(),h=new Pi().setFromUnitVectors(new D(0,1,0),u);return f.applyQuaternion(h).translate((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),this.add(f,s,o)}build(){const t={};for(const[e,i]of Object.entries(this.parts))i.length&&(t[e]=Ym(i,!1),i.forEach(s=>s.dispose()));return t.marks=this.marks,this.parts={solid:[],glow:[],neon:[]},this.marks=[],t}}const Ln={solid:new nr({vertexColors:!0,flatShading:!0,roughness:.86,metalness:.02}),glow:new En({vertexColors:!0}),neon:new En({vertexColors:!0})},_e={uTime:{value:0},uNight:{value:0},uRain:{value:0},uPointScale:{value:800},uFade:{value:new Ct(170,380)}},ZM=new Vt(.17,.2,.26),JM=new Vt(1,1,1);function QM(n,t=0){Ln.glow.color.copy(ZM).lerp(JM,n);const e=.68+.32*n;Ln.neon.color.setRGB(e,e,e),Ln.solid.roughness=.86-t*.3,Ln.solid.metalness=.02+t*.1,_e.uNight.value=n,_e.uRain.value=t}const vf=new Vt,pl={h:0,s:0,l:0};function Oe(n,t){return vf.set(n).getHSL(pl),vf.setHSL(pl.h,pl.s,Math.max(0,Math.min(1,pl.l+t))),`#${vf.getHexString()}`}function Xp(){return gh.clone(Ut.fog)}const jp={surface:new Be({uniforms:{...Xp(),uTime:_e.uTime,uNight:_e.uNight,uRain:_e.uRain,uDay:{value:new Vt("#4cb2e4")},uDeep:{value:new Vt("#2a86c4")},uDark:{value:new Vt("#132a4a")},uGlint:{value:new Vt("#ffc978")}},vertexShader:`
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
      }`,transparent:!0,fog:!0}),fall:new Be({uniforms:{...Xp(),uTime:_e.uTime,uNight:_e.uNight},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1,side:$n,fog:!0})},Ze=Math.PI,he={tile:["#e9dcc5","#d8c6a5","#cfd6d0","#e8cfc4","#d4d9c2","#efe6d8","#c7bda8","#bfc9cf","#e4d3b4","#d9c9b8","#c9d4c0"],iron:["#e6e6e2","#b9c0c4","#8a5a3c","#d9d2c3","#6f7b83"],sheet:["#3d7fb8","#e8e4da","#5aa7a0","#a8502f","#7aa0c8","#d6d0c0","#8fb3a0"],scooter:["#ece8df","#c8102e","#1f4e9c","#2b2b2b","#9fd3c7","#f2c14e","#7d8b99","#ffffff","#e98fa4","#6b8e5a","#d9d9d9"],awning:[["#d7262e","#f4efe6"],["#1f4e9c","#f4efe6"],["#1e7a46","#f4efe6"],["#f2a516","#fff6dd"],["#7b4b94","#efe6f4"]],stool:["#d7262e","#2a6fdb","#f2c14e","#2fa36b","#d7262e"],lit:["#ffd98a","#ffe7b0","#fff1cf","#cfe6ff","#ffcf8a","#ffe0a3"],shirt:["#e74c3c","#3498db","#f1c40f","#2ecc71","#ecf0f1","#34495e","#e67e22","#9b59b6","#1abc9c","#f5b7b1","#95a5a6"],leaf:["#4f9a43","#5aa64a","#3f8a3d","#68ad4f","#4a8f52"]},jl="#34445e";function xa(n,t,e,i,s,o,a,r={}){const l=a()<(r.litRate??.68);n.box(s,o,.03,l?_t(a,he.lit):jl,{x:t,y:e,z:i,bucket:"glow"}),r.sill!==!1&&n.box(s+.08,.04,.07,r.sillColor||"#e2ddd2",{x:t,y:e-.04,z:i+.02})}function xc(n,t,e,i,s,o,a,r){n.box(s+.05,.04,.15,a,{x:t,y:e-.03,z:i+.15/2}),n.box(s+.05,.035,.15,a,{x:t,y:e+o-.01,z:i+.15/2});for(const f of[-1,1])n.box(.03,o,.03,a,{x:t+f*(s/2+.01),y:e,z:i+.15});const c=Math.max(2,Math.round(s/.2));for(let f=1;f<c;f++)n.box(.014,o,.014,a,{x:t-s/2+f*s/c,y:e,z:i+.15});n.box(s,.014,.014,a,{x:t,y:e+o*.55,z:i+.15}),r&&r()<.35&&n.ball(.07,_t(r,he.leaf),{x:t+(r()-.5)*s*.6,y:e+.06,z:i+.15*.6})}function Ch(n,t,e,i,s=0){n.at(t,e,i,s,()=>{n.box(.34,.24,.18,"#ebe8e1",{z:.09}),n.cylC(.075,.02,8,"#4a4f55",{rx:Ze/2,x:-.04,y:.12,z:.185}),n.box(.3,.025,.2,"#8d949b",{y:-.025,z:.1})})}function Rh(n,t,e,i,s,o){n.box(s,.01,.01,"#bdbdbd",{x:t,y:e,z:i});const a=Math.max(2,Math.floor(s/.15));for(let r=0;r<a;r++){if(o()<.3)continue;const l=.13+o()*.1;n.box(.1,l,.015,_t(o,he.shirt),{x:t-s/2+(r+.5)*(s/a),y:e-l,z:i})}}function Ph(n,t,e,i,s){n.box(t,.18,.07,s,{y:i,z:e/2-.07/2}),n.box(t,.18,.07,s,{y:i,z:-e/2+.07/2}),n.box(.07,.18,e,s,{y:i,x:t/2-.07/2}),n.box(.07,.18,e,s,{y:i,x:-t/2+.07/2})}function Lh(n,t,e,i,s){if(s()<.55){for(const[o,a]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.box(.035,.28,.035,"#7d848b",{x:t+o*.15,y:e,z:i+a*.15});n.cyl(.22,.22,.46,10,"#cfd4d8",{x:t,y:e+.28,z:i}),n.cyl(.08,.22,.08,10,"#e1e5e8",{x:t,y:e+.74,z:i})}else n.box(.46,.05,.46,"#8a8f94",{x:t,y:e,z:i}),n.cyl(.2,.23,.44,10,_t(s,["#d8c27a","#4a90c8","#e5e1d5"]),{x:t,y:e+.05,z:i}),n.cyl(.09,.2,.09,10,"#efe9d9",{x:t,y:e+.49,z:i})}function Km(n,t,e,i,s,o,a){const r=_t(a,["#d9d6cf","#c4cdd3","#e6e1d4","#cfd8d2"]),l=_t(a,he.sheet),c=.62;n.box(s,c,o,r,{x:t,y:e,z:i}),n.gable(s+.14,.24,o+.16,l,{x:t,y:e+c,z:i}),n.box(s*.36,.2,.03,a()<.55?"#ffe2a0":jl,{x:t-s*.18,y:e+.26,z:i+o/2+.01,bucket:"glow"})}function tS(n,t,e,i){n.box(.5,.04,.42,"#24324a",{x:t,y:e+.18,z:i,rx:-.5}),n.cylC(.07,.5,8,"#eeeeee",{x:t,y:e+.36,z:i-.18,rz:Ze/2}),n.box(.04,.3,.04,"#888",{x:t-.2,y:e,z:i-.15}),n.box(.04,.3,.04,"#888",{x:t+.2,y:e,z:i-.15})}function yc(n,t,e,i,s){const o=s();if(o<.55)Km(n,-t*.12,i,-e*.12,t*.58,e*.5,s);else if(o<.8)for(let a=0;a<4;a++){const r=-t/2+.35+a*.3;n.box(.24,.12,.18,"#f2f2f2",{x:r,y:i,z:-e*.25}),n.ball(.11,_t(s,he.leaf),{x:r,y:i+.17,z:-e*.25,sy:.7})}Lh(n,t*.27,i,e*.2,s),s()<.35&&tS(n,-t*.25,i,e*.28)}function _c(n,t,e,i,s,o={}){n.at(t,o.y||0,e,i,()=>{n.cylC(.07,.05,8,"#1e1e1e",{rz:Ze/2,y:.07,z:.19}),n.cylC(.07,.05,8,"#1e1e1e",{rz:Ze/2,y:.07,z:-.19}),n.box(.15,.06,.3,Oe(s,-.12),{y:.09}),n.box(.17,.15,.22,s,{y:.11,z:-.13}),n.box(.15,.04,.22,"#1d1d1d",{y:.26,z:-.12}),n.box(.16,.24,.06,s,{y:.09,z:.21,rx:-.22}),n.box(.24,.025,.025,"#2a2a2a",{y:.33,z:.23}),n.box(.07,.05,.03,"#fff6d6",{y:.27,z:.27,bucket:"glow"}),o.helmet&&n.ball(.06,o.helmet,{y:.33,z:-.14})})}function ml(n,t,e,i,s,o=.75,a=0){for(let l=t;l<=e;l+=.24)s()>o||_c(n,l+(s()-.5)*.05,i+(s()-.5)*.06,a+(s()-.5)*.18,_t(s,he.scooter),{helmet:s()<.3?_t(s,["#f5f5f5","#e63946","#1d3557","#ffb703"]):null})}function on(n,t,e,i,s="round",o=1){if(s==="palm"){const l=(2.5+i()*.9)*o;n.cyl(.055*o,.085*o,l,6,"#a39782",{x:t,z:e});const c=_t(i,["#3f8f3a","#4c9a3f","#2f7d3a"]);for(let f=0;f<7;f++){const u=f/7*Ze*2+i()*.5;n.box(.13*o,.03*o,.85*o,c,{x:t+Math.sin(u)*.33*o,y:l-.08*o,z:e+Math.cos(u)*.33*o,ry:u,rx:.42,order:"YXZ"})}n.ball(.1*o,"#6b5a3a",{x:t,y:l-.05,z:e});return}if(s==="banyan"){n.cyl(.2*o,.3*o,1.3*o,7,"#7b6a55",{x:t,z:e});for(let l=0;l<5;l++){const c=i()*Ze*2,f=(.5+i()*.7)*o;n.box(.025,1.4*o,.025,"#8c7a62",{x:t+Math.sin(c)*f,z:e+Math.cos(c)*f})}for(let l=0;l<6;l++){const c=l/6*Ze*2;n.ball((.75+i()*.3)*o,_t(i,he.leaf),{x:t+Math.sin(c)*.75*o,y:(1.55+i()*.35)*o,z:e+Math.cos(c)*.75*o,sy:.7})}n.ball(.95*o,_t(i,he.leaf),{x:t,y:1.95*o,z:e,sy:.7});return}if(s==="cone"){n.cyl(.05*o,.07*o,.4*o,5,"#6d5a43",{x:t,z:e}),n.cone(.42*o,.8*o,7,"#2f6f45",{x:t,y:.3*o,z:e}),n.cone(.32*o,.6*o,7,"#367a4c",{x:t,y:.75*o,z:e});return}const a=(.75+i()*.3)*o;n.cyl(.045*o,.07*o,a,6,"#76644d",{x:t,z:e});const r=_t(i,he.leaf);n.ball(.42*o,r,{x:t,y:a+.25*o,z:e,sy:.85}),n.ball(.3*o,Oe(r,.06),{x:t+.2*o,y:a+.45*o,z:e-.1*o}),n.ball(.28*o,Oe(r,-.05),{x:t-.18*o,y:a+.4*o,z:e+.12*o})}function Zm(n,t,e,i,s=1){n.ball(.22*s,_t(i,he.leaf),{x:t,y:.12*s,z:e,sy:.75})}function eS(n,t,e,i=0){n.at(t,0,e,i,()=>{n.cyl(.03,.045,1.95,6,"#59606a"),n.box(.035,.035,.5,"#59606a",{y:1.92,z:-.22}),n.box(.13,.05,.22,"#3a3f45",{y:1.86,z:-.45}),n.box(.1,.02,.17,"#fff3c4",{y:1.845,z:-.45,bucket:"neon"}),n.mark("halo",0,1.8,-.45,{color:"#ffd98a",size:1.7}),n.mark("pool",0,.03,-.45,{r:1.35,color:"#ffcb6b"})})}function nS(n,t,e){n.cyl(.045,.065,2.6,6,"#8d8a82",{x:t,z:e}),n.box(.7,.04,.05,"#6c6a64",{x:t,y:2.38,z:e}),n.box(.48,.04,.05,"#6c6a64",{x:t,y:2.18,z:e}),n.cyl(.08,.08,.22,8,"#7d8278",{x:t+.13,y:1.75,z:e})}function $a(n,t,e,i=.22,s="#1f1f1f"){const o=[(t[0]+e[0])/2,(t[1]+e[1])/2-i,(t[2]+e[2])/2];n.rod(t,o,.012,s),n.rod(o,e,.012,s)}function Qs(n,t,e,i=0,s="#8b5e3c"){n.at(t,0,e,i,()=>{n.box(.6,.04,.2,s,{y:.2}),n.box(.6,.16,.035,s,{y:.24,z:-.09});for(const o of[-1,1])n.box(.04,.2,.18,"#555",{x:o*.25})}),n.mark("sit",t,.2,e,{ry:i,seat:"bench"})}function Ci(n,t,e,i,s={}){s.round??i()<.5?n.cyl(.32,.32,.03,10,s.top||"#e9e4d8",{x:t,y:.34,z:e}):n.box(.55,.03,.42,s.top||"#e9e4d8",{x:t,y:.34,z:e}),n.box(.04,.34,.04,"#8a8a8a",{x:t,z:e});const a=s.n||4;for(let r=0;r<a;r++){const l=r/a*Ze*2+.4,c=t+Math.sin(l)*.42,f=e+Math.cos(l)*.42;n.cyl(.07,.085,.19,6,s.stool||_t(i,he.stool),{x:c,z:f}),n.mark("sit",c,.19,f,{ry:l+Ze,seat:"stool",shop:s.shop})}}function Rn(n,t,e,i,s="#d7262e",o=1){n.ball(.15*o,s,{x:t,y:e,z:i,sy:1.2,bucket:"neon"},1),n.cyl(.07*o,.07*o,.05*o,6,"#d9a520",{x:t,y:e+.16*o,z:i}),n.cyl(.07*o,.07*o,.05*o,6,"#d9a520",{x:t,y:e-.21*o,z:i}),n.box(.02*o,.12*o,.02*o,"#d9a520",{x:t,y:e-.33*o,z:i}),n.mark("halo",t,e,i,{color:s==="#f4efe6"?"#ffe9c2":"#ff6a4a",size:1.15*o})}function jn(n,t,e,i,s,o={}){const a=o.sag??.3;$a(n,t,e,a,"#2a2a2a");for(let r=1;r<=i;r++){const l=r/(i+1),c=t[0]+(e[0]-t[0])*l,f=t[2]+(e[2]-t[2])*l,u=t[1]+(e[1]-t[1])*l-a*4*l*(1-l);if(o.bulbs){const h=o.colors?_t(s,o.colors):"#ffe3a1";n.ball(.045,h,{x:c,y:u-.05,z:f,bucket:"neon"}),r%2===0&&n.mark("halo",c,u-.05,f,{color:h,size:.6})}else{const h=o.colors?o.colors[r%o.colors.length]:"#d7262e";Rn(n,c,u-.25*(o.s||.6),f,h,o.s||.6)}}}function Dh(n,t,e,i,s,o,a){const r=Math.max(3,Math.round(s/.24));for(let l=0;l<r;l++)n.box(s/r+.002,.03,o,a[l%2],{x:t-s/2+(l+.5)*(s/r),y:e,z:i,rx:.32});n.box(s,.1,.02,a[0],{x:t,y:e-.1-o*.16,z:i+o/2-.02})}function zo(n,t,e,i,s,o={}){n.at(t,0,e,i,()=>{n.box(.9,.52,.45,"#c3c9ce",{y:.1}),n.box(.84,.22,.38,o.glass||"#fff1c4",{y:.62,bucket:"glow"}),n.box(.9,.03,.45,"#9aa0a6",{y:.84}),n.box(.9,.06,.02,o.trim||"#d7262e",{y:.5,z:.235});for(const a of[-1,1])n.cylC(.09,.04,8,"#262626",{x:a*.33,y:.09,z:.24,rz:Ze/2});n.cyl(.13,.13,.32,8,"#3d6fb6",{x:.55,z:-.1}),o.umbrella!==!1&&(n.cyl(.018,.018,1.15,4,"#777",{x:-.4,y:.6}),n.cone(.75,.28,8,o.umbrella||_t(s,["#d7262e","#1f4e9c","#f2a516","#2a9d8f","#e76f51"]),{x:-.4,y:1.62})),n.ball(.045,"#fff3c4",{y:1.08,z:.05,bucket:"neon"}),n.mark("halo",0,1.08,.05,{color:"#ffd27a",size:1.3}),n.mark("pool",0,.03,.3,{r:.9,color:"#ffcf7a"}),n.mark("steam",.15,.95,0,{shop:o.shop})})}function qp(n,t,e,i,s={}){n.box(1.1,.55,.38,"#c6ccd1",{x:t,z:e}),n.box(1.12,.03,.4,"#a1a8ae",{x:t,y:.55,z:e}),n.cyl(.17,.15,.24,10,"#9ea4aa",{x:t-.28,y:.58,z:e}),n.cyl(.14,.14,.12,10,"#d7c9a4",{x:t+.22,y:.58,z:e}),n.box(.4,.18,.3,s.glass||"#fff1c4",{x:t+.22,y:.7,z:e,bucket:"glow"}),n.mark("steam",t-.28,.85,e,{shop:s.shop})}function iS(n,t,e,i){const s=["#2e7d32","#c62828","#f9a825"];for(let o=0;o<4;o++)n.box(.32,.18,.24,_t(i,s),{x:t+o%2*.02,y:o*.18,z:e})}function Yp(n,t,e,i,s){n.at(t,0,e,i,()=>{n.box(.5,.5,.5,_t(s,["#ff5fa2","#3fa7ff","#ffcf3f"])),n.box(.46,.55,.46,"#dff4ff",{y:.5,bucket:"glow"}),n.box(.5,.12,.5,"#f4f4f4",{y:1.05});for(let o=0;o<6;o++)n.ball(.06,_t(s,["#ff8fab","#ffd166","#06d6a0","#118ab2","#ef476f"]),{x:(s()-.5)*.3,y:.58,z:(s()-.5)*.3,bucket:"neon"});n.mark("halo",0,.8,.3,{color:"#ff7ad9",size:1.2})})}function Kp(n,t,e,i="#c99a6b"){n.cyl(.24,.18,.75,12,"#f3efe6",{x:t,z:e}),n.cyl(.215,.17,.6,12,i,{x:t,y:.03,z:e});for(let s=0;s<6;s++)n.ball(.045,"#2b1a12",{x:t+Math.sin(s)*.1,y:.1,z:e+Math.cos(s)*.1+.12});n.ball(.24,"#f7f3ea",{x:t,y:.75,z:e,sy:.35}),n.cyl(.03,.03,.5,6,"#e63946",{x:t+.06,y:.72,z:e,rz:-.25})}function Jm(n,t,e,i,s,o="#1f2a44"){for(let r=0;r<3;r++)n.box(s/3-.03,.32,.015,o,{x:t-s/2+(r+.5)*(s/3),y:e,z:i})}function sS(n,t,e,i,s=.9){for(let o=e+.1;o<i-.05;o+=.24)n.box(s,.012,.12,"#f4f4ee",{x:t,y:.02,z:o})}function Zp(n,t,e,i,s,o,a,r=0){const l=_t(a,he.tile),c=_t(a,he.iron),f=1.15,u=1,h=f+(o-1)*u;return n.at(t,0,e,r,()=>{n.box(i,h,s,l),n.box(.6,.95,.03,"#7c848c",{x:-i*.25,z:s/2+.01}),n.box(.55,.45,.03,a()<.5?"#ffe2a0":jl,{x:i*.22,y:.4,z:s/2+.01,bucket:"glow"});const d=2;for(let g=1;g<o;g++){const v=f+(g-1)*u+.28;n.box(i+.02,.05,s+.02,Oe(l,-.1),{y:f+(g-1)*u-.025});for(let m=0;m<d;m++){const p=-i/2+i*(m+.5)/d,_=i/d*.56;xa(n,p,v,s/2+.01,_,.46,a),a()<.75?xc(n,p,v,s/2+.01,_+.05,.5,c,a):a()<.5&&Ch(n,p+_/2+.22,v+.04,s/2,0),a()<.18&&Rh(n,p,v+.5,s/2+.18,_,a)}for(const m of[-1,1])n.box(.03,.42,s*.36,a()<.6?_t(a,he.lit):jl,{x:m*(i/2+.01),y:v,bucket:"glow"})}n.box(i+.05,.07,s+.05,Oe(l,-.14),{y:h}),Ph(n,i,s,h+.07,Oe(l,-.04)),yc(n,i,s,h+.07,a)}),h}function oS(n,t,e,i,s,o,a,r=0){const l=i/o;n.at(t,0,e,r,()=>{for(let c=0;c<o;c++){const f=2+Math.floor(a()*3),u=-i/2+(c+.5)*l,h=_t(a,he.tile),d=1.15+(f-1)*.95;n.box(l-.04,d,s,h,{x:u}),a()<.5?n.box(l*.7,.85,.03,"#8f969c",{x:u,z:s/2+.01}):n.box(l*.7,.8,.03,_t(a,he.lit),{x:u,z:s/2+.01,bucket:"glow"});for(let g=1;g<f;g++){const v=1.15+(g-1)*.95+.26;xa(n,u,v,s/2+.01,l*.5,.42,a),a()<.7&&xc(n,u,v,s/2+.01,l*.55,.46,_t(a,he.iron),a)}n.box(l-.02,.06,s+.03,Oe(h,-.14),{x:u,y:d}),a()<.6?Lh(n,u+.1,d+.06,-s*.15,a):a()<.7&&Km(n,u,d+.06,-s*.1,l*.7,s*.55,a)}})}function Yo(n,t,e,i,s,o,a,r={}){const l=r.h||o*.4,c=r.ridge||"#e0a526";n.gable(s,l,o,a,{x:t,y:e,z:i}),n.box(s*.9,.09,.11,c,{x:t,y:e+l-.03,z:i});for(const f of[-1,1])n.box(.48,.07,.1,c,{x:t+f*(s*.45+.16),y:e+l+.05,z:i,rz:f*.55}),n.box(.14,.05,.09,c,{x:t+f*(s*.45+.38),y:e+l+.2,z:i,rz:f*1});n.ball(.1,"#e8453c",{x:t,y:e+l+.12,z:i}),n.box(.08,.12,.08,c,{x:t,y:e+l+.02,z:i});for(const f of[-1,1])n.box(.36,.09,.06,"#2f9e73",{x:t+f*.34,y:e+l+.06,z:i,rz:-f*.25}),n.box(.12,.12,.06,"#f2c14e",{x:t+f*.54,y:e+l+.12,z:i})}function aS(n,t,e){n.box(.36,.25,.36,"#6d5a3f",{x:t,z:e}),n.cyl(.2,.16,.22,8,"#8a6f45",{x:t,y:.25,z:e}),n.cyl(.04,.12,.25,8,"#8a6f45",{x:t,y:.47,z:e}),n.mark("incense",t,.62,e)}function zu(n,t,e,i,s,o=1,a={}){const r=a.roof||_t(s,["#d9822b","#2f8f5b","#d9822b"]);n.at(t,0,e,i,()=>{n.box(3,.18,2.4,"#b6a691",{z:.1}),n.box(2.5,1.15,1.5,"#d8c8b0",{y:.18,z:-.2}),n.box(2.3,.12,.05,"#2f9e73",{y:1.2,z:.56});for(const l of[-1.05,-.38,.38,1.05])n.cyl(.07,.07,1.12,8,"#b3261e",{x:l,y:.18,z:.72});n.box(.86,.86,.05,"#a51c1c",{y:.18,z:.57}),n.box(.04,.86,.06,"#e0a526",{y:.18,z:.6});for(const l of[-1,1])n.box(.42,.62,.05,"#a51c1c",{x:l*.78,y:.24,z:.57});Yo(n,0,1.3,.05,3.1,1.95,r,{h:.68}),Yo(n,0,1,.95,2,.55,r,{h:.24}),Rn(n,-.62,1,1,"#d7262e",.85),Rn(n,.62,1,1,"#d7262e",.85),aS(n,0,1.75);for(let l=0;l<3;l++)n.mark("stand",-.6+l*.6,.18,1.45+l%2*.25,{ry:Ze})},o)}function rS(n,t,e,i,s){n.at(t,0,e,i,()=>{n.box(1,.12,.9,"#b6a691"),n.box(.72,.62,.55,"#c4372a",{y:.12,z:-.1}),n.box(.34,.4,.03,"#ffcf7a",{y:.2,z:.19,bucket:"glow"}),Yo(n,0,.74,-.05,1,.8,"#d9822b",{h:.3}),Rn(n,-.3,.62,.3,"#d7262e",.55),Rn(n,.3,.62,.3,"#d7262e",.55),n.box(.16,.14,.12,"#6d5a3f",{y:.12,z:.32}),n.mark("incense",0,.3,.32),on(n,1,-.25,s,"banyan",.62),n.box(.5,.03,.34,"#8b5e3c",{x:.95,y:.3,z:.65}),n.box(.04,.3,.04,"#5c4030",{x:.95,z:.65});for(const[o,a,r]of[[.6,.65,Ze/2],[1.3,.65,-Ze/2]])n.cyl(.07,.08,.18,6,"#2a6fdb",{x:o,z:a}),n.mark("sit",o,.18,a,{ry:r,seat:"stool",elder:!0})})}function lS(n,t,e,i,s){n.at(t,0,e,i,()=>{n.box(2.5,1.2,1.7,"#f4f4f0"),n.box(2.36,.82,.03,"#eef8ff",{y:.12,z:.86,bucket:"glow"}),n.box(2.54,.13,.05,"#2a6fdb",{y:1,z:.86}),n.box(2.54,.05,.05,"#7fd1ff",{y:.95,z:.86}),n.box(.5,.25,.05,"#ffffff",{x:.85,y:1.22,z:.82,bucket:"neon"}),n.box(2.6,.06,1.85,"#d9d9d4",{y:1.2}),n.mark("pool",0,.03,1.2,{r:1.6,color:"#d8f0ff"}),n.mark("halo",0,.6,.95,{color:"#e8f6ff",size:2.2}),Qs(n,-.7,1.25,Ze);for(let o=0;o<3;o++)_c(n,.3+o*.25,1.35,Ze+(s()-.5)*.2,_t(s,he.scooter));n.box(.22,.4,.22,"#3d8c5c",{x:1.1,z:1}),n.box(.22,.4,.22,"#3b78c2",{x:.85,z:1}),n.mark("stand",-.3,0,1.05,{ry:0})})}function cS(n,t,e,i){n.at(t,0,e,i,()=>{n.box(.95,.025,1.5,"#2b2f36");for(let s=0;s<5;s++)n.box(.9,.012,.12,"#565d66",{y:.02,z:-.5+s*.22});n.box(.07,.42,1.5,"#c9ced3",{x:-.51}),n.box(.07,.42,1.5,"#c9ced3",{x:.51}),n.box(1.09,.42,.07,"#c9ced3",{z:-.75}),n.box(1.25,.05,1.7,"#9fd0ef",{y:1.15,rx:.1});for(const s of[-1,1])n.box(.05,1.18,.05,"#8d949b",{x:s*.58,z:.72});n.box(.06,1.35,.06,"#8d949b",{x:.78,z:.9}),n.box(.3,.3,.06,"#0070bd",{x:.78,y:1.35,z:.9,bucket:"neon"}),n.mark("halo",.78,1.5,.95,{color:"#7cc4ff",size:1}),n.mark("stand",-.2,0,1,{ry:0})})}function Jp(n,t,e,i,s){n.at(t,0,e,i,()=>{n.box(1.3,.04,.5,"#6d7680",{y:1}),n.box(1.2,.9,.03,"#bfe3f7",{y:.08,z:-.22});for(const o of[-1,1])n.box(.05,1,.05,"#6d7680",{x:o*.6,z:-.2});n.box(.05,1.2,.05,"#6d7680",{x:.85,z:.2}),n.box(.32,.28,.04,"#2a6fdb",{x:.85,y:1.15,z:.2}),n.box(.08,.16,.04,"#ffdd55",{x:.85,y:.7,z:.22,bucket:"neon"})}),Qs(n,t,e,i)}function fS(n,t,e,i,s,o,a=0){n.at(t,0,e,a,()=>{n.box(i,.015,s,"#6b7076",{y:.005});const r=Math.max(1,Math.floor(s/.7));for(let l=0;l<r;l++){const c=-s/2+(l+.5)*(s/r);n.box(i-.1,.01,.025,"#f4f4ee",{y:.015,z:c+.3});for(let f=-i/2+.15;f<i/2-.1;f+=.24)n.box(.02,.01,.55,"#f4f4ee",{x:f-.12,y:.015,z:c}),o()<.82&&_c(n,f,c,l%2?Ze:0,_t(o,he.scooter))}})}function uS(n,t,e,i,s,o){n.at(t,0,e,0,()=>{n.box(i,.02,s,"#8fc47a",{y:0}),n.box(1.2,.08,1.2,"#b6a691",{x:-i*.18,z:-s*.1});for(const[a,r]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.cyl(.04,.04,.85,6,"#b3261e",{x:-i*.18+a*.45,y:.08,z:-s*.1+r*.45});n.hip(1.4,.5,1.4,"#2f8f5b",{x:-i*.18,y:.93,z:-s*.1}),n.ball(.07,"#e0a526",{x:-i*.18,y:1.45,z:-s*.1}),n.mark("sit",-i*.18-.25,.25,-s*.1+.2,{ry:.5,seat:"bench",elder:!0}),n.mark("sit",-i*.18+.25,.25,-s*.1+.2,{ry:-.5,seat:"bench",elder:!0}),n.box(.05,.6,.05,"#f2c14e",{x:i*.25,z:s*.15}),n.box(.5,.05,.05,"#f2c14e",{x:i*.25,y:.6,z:s*.15}),n.cylC(.12,.04,10,"#2a6fdb",{x:i*.25+.2,y:.45,z:s*.15,rx:Ze/2}),n.mark("stand",i*.25-.15,0,s*.15+.25,{ry:Ze,elder:!0}),on(n,i*.3,-s*.3,o,"round",1.1),on(n,-i*.38,s*.32,o,"round",.9),Qs(n,i*.05,s*.36,Ze)})}function Ih(n,t,e,i,s=3){for(let o=0;o<s;o++){const a=t+o*.18;n.cyl(.07,.06,.12,6,_t(i,["#b5523b","#7a5a45","#2f6f9f"]),{x:a,z:e}),n.ball(.1,_t(i,he.leaf),{x:a,y:.2,z:e,sy:.9})}}const Gt=Math.PI;function Qm(n,t,e,i){n.at(t,0,e,i,()=>{n.box(.26,.13,.52,"#f6c700",{y:.06}),n.box(.24,.1,.28,"#f6c700",{y:.19,z:-.03}),n.box(.245,.07,.29,"#2a3340",{y:.2,z:-.03}),n.box(.1,.04,.06,"#ffffff",{y:.29,z:-.03});for(const[s,o]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.cylC(.05,.04,8,"#1a1a1a",{x:s*.13,y:.05,z:o*.17,rz:Gt/2})})}function xf(n,t,e,i,s,o=8){for(let a=0;a<i;a++){const r=t*(1-a/(i+.6));n.cyl(r*.97,r,e/i,o,s[a%s.length],{y:a*e/i,ry:a*.3})}}function hS(n,t,e,i,s,o={}){n.at(t,.02,e,i,()=>{const a=o.hull||"#f4f1ea";n.box(.42,.16,1,a,{y:0}),n.box(.3,.12,.25,a,{y:.02,z:.58,rx:-.5}),n.box(.44,.04,1.02,o.stripe||_t(s,["#1f4e9c","#c8102e","#2a9d8f"]),{y:.1}),n.box(.3,.26,.38,"#e8e2d6",{y:.16,z:-.12}),n.box(.31,.08,.3,"#9fd0ef",{y:.3,z:-.1,bucket:"glow"}),n.box(.34,.04,.42,o.roof||"#c8102e",{y:.42,z:-.12})})}function dS(n,t,e,i){n.at(t,.02,e,i,()=>{n.box(.42,.18,.6,"#fbfbf7",{y:0}),n.ball(.2,"#fbfbf7",{y:.16,z:-.2,sx:1.1,sy:.7}),n.box(.08,.42,.08,"#fbfbf7",{y:.16,z:.24,rx:-.2}),n.ball(.09,"#fbfbf7",{y:.6,z:.3}),n.cone(.04,.1,6,"#f28c28",{y:.58,z:.4,rx:Gt/2}),n.box(.3,.04,.22,"#ff8fab",{y:.2,z:-.05})})}const Vs={taipei101:{name:"台北 101",slots:["BR","BL","BC"],build(n,{rng:t}){const e="#6f9a94",i="#a9c9c2";n.box(2.2,.55,2,"#a6b0ae"),n.box(2.24,.05,2.04,"#d6dcda",{y:.55}),n.box(1.5,.9,1.5,e,{y:.55});let s=1.45;for(let o=0;o<8;o++)n.cyl(.8,.6,.94,4,e,{y:s,ry:Gt/4}),n.cyl(.83,.83,.05,4,i,{y:s+.92,ry:Gt/4}),n.box(.12,.12,.04,"#d9b44a",{y:s+.35,z:.47}),s+=.97;n.cyl(.42,.52,.6,4,e,{y:s,ry:Gt/4}),s+=.6,n.cyl(.24,.3,.5,4,i,{y:s,ry:Gt/4}),s+=.5,n.cyl(.025,.08,1.7,6,"#e3e7ea",{y:s}),n.mark("beacon101",0,1.45,0,{top:s+1.7}),n.mark("stand",-.8,.55,1.1,{}),n.mark("stand",.6,.55,1.15,{}),on(n,-1.3,1.1,t,"round",.7),on(n,1.25,1.1,t,"round",.7)}},raoheGate:{name:"饒河街夜市",slots:["FL","FR"],build(n,{rng:t,slot:e}){for(const i of[-1,1])n.box(.26,2.2,.26,"#b3261e",{x:i*1.2,z:.4}),n.box(.38,.22,.38,"#d9a520",{x:i*1.2,z:.4});n.box(2.8,.42,.3,"#b3261e",{y:2,z:.4}),n.box(2.3,.28,.04,"#ffd23f",{y:2.07,z:.57,bucket:"neon"}),n.mark("halo",0,2.2,.7,{color:"#ffcf3f",size:2.4}),Yo(n,0,2.42,.4,3.2,.7,"#2f8f5b",{h:.38}),jn(n,[-1.2,1.85,.62],[1.2,1.85,.62],5,t,{s:.55}),zo(n,-.75,-.55,0,t),zo(n,.85,-.55,0,t),n.cyl(.26,.3,.55,10,"#a0552e",{x:.05,z:-.15}),n.cyl(.2,.24,.05,10,"#ff7b2e",{x:.05,y:.55,z:-.15,bucket:"neon"}),n.mark("halo",.05,.6,-.15,{color:"#ff8a3d",size:1.3}),n.mark("steam",.05,.65,-.15,{});for(let i=0;i<5;i++)n.mark("stand",-1+i*.5,0,.2+i%2*.35,{ry:Gt*(i%2)})}},mainStation:{name:"台北車站",slots:["BC"],build(n,{rng:t}){n.box(4.2,.1,3,"#c9c2b4"),n.box(3.6,1.5,2.2,"#e6d7b5",{y:.1,z:-.2});for(let e=0;e<6;e++)n.box(.32,.95,.03,"#ffe7b8",{x:-1.5+e*.6,y:.35,z:.91,bucket:"glow"});n.box(1.3,.85,.08,"#cfeaff",{y:.1,z:.93,bucket:"glow"}),n.box(3.9,.1,2.5,"#d8c7a2",{y:1.6,z:-.2}),n.hip(3.9,1,2.4,"#55654f",{y:1.7,z:-.2}),n.box(1.3,.06,.06,"#d9a520",{y:2.55,z:-.2});for(let e=0;e<4;e++)Qm(n,-1.4+e*.6,1.2,Gt/2);for(let e=0;e<6;e++)n.mark("stand",-1.6+e*.6,.1,1.15+e%2*.25,{ry:e%3-1});n.mark("halo",0,1,1.1,{color:"#e8f4ff",size:2.6})}},izakayaLanterns:{name:"條通",slots:["BL","BR","FL","FR"],build(n,{rng:t}){n.box(3,.02,2.2,"#5d5650");for(let e=0;e<3;e++){const i=-1+e*1,s=_t(t,["#6b4a32","#5a3d2b","#7a5a40"]);n.box(.92,1.6,1.1,s,{x:i,z:-.5}),n.box(.8,.75,.03,_t(t,["#ffd08a","#ffc27a","#ffe0a8"]),{x:i,y:.08,z:.06,bucket:"glow"}),Jm(n,i,.62,.08,.7,_t(t,["#1f2a44","#5a1f1f","#e8e0d0"])),n.gable(.98,.3,1.2,"#3b3b3b",{x:i,y:1.6,z:-.5}),n.box(.12,.5,.3,"#fff7e6",{x:i+.38,y:.9,z:.2,bucket:"neon"}),n.mark("halo",i+.38,1.15,.3,{color:"#fff2d0",size:1}),Rn(n,i-.3,1.2,.2,e%2?"#f4efe6":"#d7262e",.6)}jn(n,[-1.4,1.75,.5],[1.4,1.75,.9],6,t,{s:.5,colors:["#d7262e","#f4efe6"]});for(let e=0;e<3;e++)n.mark("stand",-.9+e*.9,0,.55,{ry:Gt})}},deptStore:{name:"東區百貨",slots:["BC","BR","BL"],build(n,{rng:t}){n.box(3.6,4.8,2.2,"#dcdcd8",{z:-.2});for(let e=0;e<6;e++)n.box(3.3,.45,.03,e%2?"#ffe7c4":"#d8f0ff",{y:.35+e*.75,z:.91,bucket:"glow"});n.box(1.6,1.2,.05,"#ff5fa2",{x:.7,y:2.4,z:.95,bucket:"neon"}),n.box(1.5,.35,.06,"#5ef0ff",{x:.7,y:2.55,z:.96,bucket:"neon"}),n.box(1.5,.2,.06,"#ffd23f",{x:.7,y:3.1,z:.96,bucket:"neon"}),n.mark("halo",.7,2.9,1.2,{color:"#ff7ad9",size:4}),n.box(3.8,.12,2.4,"#bdbdb8",{y:4.8,z:-.2}),n.box(2.4,.08,.6,"#cfd4d8",{y:1,z:1.15});for(let e=0;e<5;e++)n.mark("stand",-1.4+e*.7,0,1.25+e%2*.2,{ry:e%3-1})}},neon:{name:"霓虹街",slots:["BR","BL","FR","FL"],build(n,{rng:t}){const e=["#ff4fd8","#5ef0ff","#ffd23f","#a6ff4f","#ff7a45","#b388ff"];for(let i=0;i<2;i++){const s=-.7+i*1.45,o=2.6+i*.7;n.box(1.35,o,1.6,_t(t,he.tile),{x:s,z:-.3}),n.box(1.2,.9,.03,_t(t,["#ffe0a8","#f3c6ff"]),{x:s,y:.1,z:.51,bucket:"glow"});for(let a=1;a<3;a++)xa(n,s,1.1+a*.65,.51,.8,.35,t);for(let a=0;a<3;a++){const r=_t(t,e),l=1+a*.75+t()*.2;n.box(.08,.6,.36,r,{x:s+.62-a*.04,y:l,z:.7,bucket:"neon"}),n.mark("halo",s+.62,l+.3,.75,{color:r,size:1.5})}}n.box(2.4,.3,.06,"#ff4fd8",{x:0,y:2.9,z:.55,bucket:"neon"}),n.mark("halo",0,3.05,.7,{color:"#ff4fd8",size:2.6});for(let i=0;i<3;i++)n.mark("stand",-.8+i*.8,0,.9,{ry:Gt})}},redHouse:{name:"西門紅樓",slots:["BL","BR","FL"],build(n,{rng:t}){const e="#a83a2a",i="#efe3cf";n.box(3,.08,2.4,"#c9b9a0"),n.cyl(1,1,1.65,8,e,{x:-.3,y:.08,z:.25,ry:Gt/8});for(const s of[.75,1.65])n.cyl(1.04,1.04,.08,8,i,{x:-.3,y:s,z:.25,ry:Gt/8});for(let s=0;s<8;s++){const o=s/8*Gt*2,a=t()<.7?"#ffd98a":"#34445e";for(const r of[.25,1])n.box(.26,.4,.03,a,{x:-.3+Math.sin(o)*.93,y:r,z:.25+Math.cos(o)*.93,ry:o,bucket:"glow"})}n.cyl(.3,1.1,.6,8,"#4a3b36",{x:-.3,y:1.73,z:.25,ry:Gt/8}),n.cyl(.2,.22,.32,8,i,{x:-.3,y:2.3,z:.25,ry:Gt/8}),n.cone(.26,.42,8,"#4a3b36",{x:-.3,y:2.62,z:.25,ry:Gt/8}),n.box(1.6,1.15,1.1,e,{x:.7,y:.08,z:-.65}),n.gable(1.7,.4,1.2,"#4a3b36",{x:.7,y:1.23,z:-.65});for(let s=0;s<3;s++)n.box(.24,.42,.03,"#ffd98a",{x:.25+s*.45,y:.4,z:-.09,bucket:"glow"});n.mark("halo",-.3,1.2,1.3,{color:"#ffd9a0",size:2.6});for(let s=0;s<4;s++)n.mark("stand",-1.2+s*.6,.08,1.35,{ry:Gt})}},longshanTemple:{name:"龍山寺",slots:["BC"],build(n,{rng:t}){n.box(4,.1,3,"#c4b6a0"),n.box(2.6,1.6,1,"#d8c8b0",{y:.1,z:-1});for(const e of[-1,-.35,.35,1])n.cyl(.06,.06,1.6,8,"#b3261e",{x:e,y:.1,z:-.48});Yo(n,0,1.7,-1,3,1.3,"#d9822b",{h:.5}),Yo(n,0,2.25,-1,2.2,.9,"#d9822b",{h:.42}),zu(n,0,.45,0,t,1.05,{roof:"#d9822b"}),jn(n,[-1.8,1.6,1.4],[1.8,1.6,1.4],7,t,{s:.5});for(let e=0;e<6;e++)n.mark("stand",-1.5+e*.6,.1,1.45+e%2*.2,{ry:Gt})}},temple:{name:"廟口",slots:["BL","BR","BC"],build(n,{rng:t}){zu(n,0,-.1,0,t,.9),on(n,1.45,-.6,t,"banyan",.5)}},outlet:{name:"林口商場",slots:["BC","BR"],build(n,{rng:t}){n.box(4,.08,3,"#d9d6cf"),n.box(3.8,1.5,2,"#f2efe8",{y:.08,z:-.4}),n.cylC(1,3.9,12,"#e3ddd2",{y:1.58,z:-.4,rz:Gt/2,sx:1,sz:1}),n.box(3.9,1,2.1,"#f2efe8",{y:.58,z:-.4});for(let i=0;i<7;i++)n.box(.04,1.1,.04,"#a47148",{x:-1.8+i*.6,y:.3,z:.62});n.box(3.4,.8,.03,"#ffe9c7",{y:.2,z:.61,bucket:"glow"});const e=["#e63946","#2a9d8f","#ffb703","#457b9d","#f4a261"];for(let i=0;i<5;i++)n.box(.03,1.6,.03,"#888",{x:-1.6+i*.8,z:1.2}),n.box(.03,.5,.3,e[i],{x:-1.6+i*.8,y:1.05,z:1.36});for(let i=0;i<6;i++)n.mark("stand",-1.5+i*.6,.08,.95+i%2*.2,{ry:i%3-1});on(n,-1.8,1,t,"palm",.7),on(n,1.8,1,t,"palm",.7)}},nightMarketHall:{name:"士林夜市",slots:["BC"],build(n,{rng:t}){n.box(4,.06,3,"#8a8580"),n.box(3.4,1.4,1.8,"#c45c3b",{y:.06,z:-.5}),n.gable(3.6,.8,2,"#7a3b2a",{y:1.46,z:-.5}),n.box(2.8,.75,.03,"#ffd08a",{y:.12,z:.41,bucket:"glow"}),n.box(2.6,.35,.05,"#ffd23f",{y:1,z:.43,bucket:"neon"}),n.mark("halo",0,1.15,.6,{color:"#ffcf3f",size:3.2});const e=["#d7262e","#f2a516","#1f4e9c","#2a9d8f"];for(let i=0;i<4;i++)zo(n,-1.5+i*1,.95,0,t,{umbrella:e[i]});jn(n,[-1.9,1.9,1.5],[1.9,1.9,1.5],9,t,{bulbs:!0,sag:.2});for(let i=0;i<7;i++)n.mark("stand",-1.7+i*.55,.06,1.45+i%2*.22,{ry:Gt*(i%2)})}},palms:{name:"椰林大道",slots:["FL","FR","FC","BL","BR"],build(n,{rng:t,island:e}){n.box(3,.02,.6,"#d9cfbd",{z:0});for(let i=0;i<4;i++)on(n,-1.2+i*.8,-.55,t,"palm",.95),on(n,-1.2+i*.8,.55,t,"palm",.95);if(e.id==="gongguan")for(let i=0;i<6;i++){const s=-1+i*.32;n.at(s,0,.15,.3,()=>{n.cylC(.08,.02,8,"#2a2a2a",{z:.14,y:.08,rz:Gt/2}),n.cylC(.08,.02,8,"#2a2a2a",{z:-.14,y:.08,rz:Gt/2}),n.box(.02,.02,.3,_t(t,["#e63946","#1d3557","#2a9d8f","#f4f1de"]),{y:.14})})}}},officeTowers:{name:"內湖科技園區",slots:["BC","BR"],build(n,{rng:t}){n.box(4,.06,3,"#cfd3d6");const e=[[-1.2,-.3,1.2,5.6],[.35,-.6,1.3,7],[1.5,.2,.9,4.2]];for(const[i,s,o,a]of e){const r=_t(t,["#5c7c92","#6a8aa0","#4f6f86"]);n.box(o,a,o,r,{x:i,z:s});for(let l=0;l<Math.floor(a/.5);l++)n.box(o+.02,.05,o+.02,"#c9d3da",{x:i,y:.4+l*.5,z:s}),t()<.75&&n.box(o-.1,.25,.02,_t(t,["#e8f4ff","#fff3d6","#dcefff"]),{x:i,y:.5+l*.5,z:s+o/2+.01,bucket:"glow"});n.box(o*.6,.3,o*.6,"#9fb2bf",{x:i,y:a,z:s})}for(let i=0;i<6;i++)n.mark("stand",-1.6+i*.6,.06,1.2,{ry:Gt*(i%2)})}},lake:{name:"碧湖公園",slots:["FL","FR"],water:"pond",build(n,{rng:t}){n.cyl(1.45,1.45,.04,14,"#4b9fd1",{y:0}),n.cyl(1.55,1.6,.03,14,"#b9ad94",{y:-.005});for(let e=0;e<6;e++){const i=t()*Gt*2,s=.5+t()*.7;n.cyl(.12,.12,.02,7,"#5fae55",{x:Math.sin(i)*s,y:.04,z:Math.cos(i)*s}),t()<.4&&n.ball(.04,"#ff9fc4",{x:Math.sin(i)*s,y:.08,z:Math.cos(i)*s})}for(let e=0;e<7;e++){const i=e/6,s=Math.sin(i*Gt)*.35;n.box(.32,.05,.36,"#c8382e",{x:-1.4+i*2.8*.5+.7,y:.06+s,z:-.2+i*.02})}n.hip(.9,.4,.9,"#2f8f5b",{x:1.15,y:.75,z:-.85});for(const[e,i]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.cyl(.03,.03,.75,6,"#b3261e",{x:1.15+e*.3,z:-.85+i*.3});on(n,-1.3,-.9,t,"round",.9),Qs(n,-.9,1.2,Gt)}},expoHall:{name:"南港展覽館",slots:["BC"],build(n,{rng:t}){n.box(4,.06,3,"#cfd3d6"),n.box(3.8,1.6,2.1,"#e9ecef",{y:.06,z:-.35});for(let e=0;e<6;e++)n.box(.66,.12,2.3,e%2?"#9fb7c9":"#bcd0de",{x:-1.6+e*.64,y:1.68+e%2*.12,z:-.35,rz:(e%2?-1:1)*.12});n.box(3.4,1.2,.03,"#d8efff",{y:.2,z:.71,bucket:"glow"});for(let e=0;e<4;e++)n.box(.5,.9,.04,_t(t,["#e63946","#2a9d8f","#ffb703","#457b9d"]),{x:-1.5+e,y:1.6,z:.95});for(let e=0;e<7;e++)n.mark("stand",-1.7+e*.55,.06,1.15+e%2*.25,{ry:e%3-1})}},baroqueRow:{name:"迪化街",slots:["BL","BR","BC"],build(n,{rng:t}){const e=["#a9533a","#b5603f","#c98a5a","#9c4a33"];for(let i=0;i<3;i++){const s=-1+i*1,o=e[i%e.length],a=2+i%2,r=1.2+(a-1)*.95;n.box(.98,r,1.8,o,{x:s,z:-.2}),n.box(.7,.8,.03,_t(t,["#ffd98a","#ffe0a8"]),{x:s,y:.08,z:.71,bucket:"glow"});for(let l=1;l<a;l++){const c=1.2+(l-1)*.95+.25;n.box(.4,.45,.03,t()<.7?"#ffd98a":"#34445e",{x:s,y:c,z:.71,bucket:"glow"}),n.cylC(.2,.03,10,"#efe3cf",{x:s,y:c+.45,z:.72,rx:Gt/2}),n.box(.98,.06,.06,"#efe3cf",{x:s,y:c-.3,z:.72})}n.box(.98,.35,.12,o,{x:s,y:r,z:.64}),n.gable(.14,.35,.6,o,{x:s,y:r+.35,z:.64,ry:Gt/2}),n.cylC(.09,.03,10,"#efe3cf",{x:s,y:r+.47,z:.71,rx:Gt/2}),n.ball(.06,"#efe3cf",{x:s-.44,y:r+.42,z:.64}),n.ball(.06,"#efe3cf",{x:s+.44,y:r+.42,z:.64})}for(let i=0;i<5;i++)n.cyl(.11,.13,.2,8,_t(t,["#e8d3a8","#d4a373","#b5838d","#c9b37e"]),{x:-1.3+i*.55,z:.95});for(let i=0;i<3;i++)n.mark("stand",-.9+i*.9,0,1.2,{ry:Gt})}},nightStalls:{name:"夜市",slots:["FR","FL","FC"],build(n,{rng:t}){n.box(3,.02,2.2,"#77716b");const e=["#d7262e","#f2a516","#1f4e9c","#2a9d8f","#e76f51","#7b4b94"];for(let i=0;i<3;i++)zo(n,-1+i*1,-.55,0,t,{umbrella:e[i]}),zo(n,-1+i*1,.75,Gt,t,{umbrella:e[i+3]});jn(n,[-1.5,1.85,.1],[1.5,1.85,.1],9,t,{bulbs:!0,sag:.18,colors:["#ffe3a1","#ffd0d0","#fff3b0"]}),Ci(n,1.2,.1,t,{n:3,round:!1});for(let i=0;i<6;i++)n.mark("stand",-1.2+i*.5,0,.1+i%2*.12,{ry:i%2*Gt})}},hotspring:{name:"北投溫泉",slots:["BC"],extra:{slot:"FL",build:"thermalValley"},build(n,{rng:t}){n.box(3.8,.3,2.6,"#9a9488",{z:-.2}),n.box(3.4,1,2,"#6b4a32",{y:.3,z:-.3});for(let e=0;e<5;e++)n.box(.5,.55,.03,"#ffd9a0",{x:-1.3+e*.65,y:.45,z:.71,bucket:"glow"});n.box(3.6,.1,2.2,"#efe6d6",{y:1.3,z:-.3}),n.box(2.6,.75,1.5,"#efe6d6",{y:1.4,z:-.4});for(let e=0;e<4;e++)n.box(.4,.4,.03,"#ffd9a0",{x:-.95+e*.63,y:1.55,z:.36,bucket:"glow"});n.hip(3,.7,1.9,"#3a3d42",{y:2.15,z:-.4}),n.gable(1.2,.5,.2,"#3a3d42",{y:1.95,z:.5}),Rn(n,-1.4,1,.85,"#f4efe6",.6),Rn(n,1.4,1,.85,"#f4efe6",.6),n.mark("steam",-1.6,1.3,-1.2,{}),n.mark("steam",1.6,1.3,-1.2,{});for(let e=0;e<3;e++)n.mark("stand",-.8+e*.8,.3,1,{ry:Gt})}},thermalValley:{name:"地熱谷",slots:[],build(n,{rng:t}){n.cyl(1.35,1.45,.05,11,"#b8d8c8",{y:0}),n.cyl(1.2,1.2,.04,11,"#8fd3c3",{y:.03});for(let e=0;e<9;e++){const i=e/9*Gt*2;n.ball(.18+t()*.12,"#8a8378",{x:Math.sin(i)*1.35,y:.06,z:Math.cos(i)*1.35,sy:.6})}for(let e=0;e<10;e++){const i=e/10*Gt*2;n.box(.03,.4,.03,"#5c4a3a",{x:Math.sin(i)*1.6,z:Math.cos(i)*1.6})}for(let e=0;e<4;e++)n.mark("steam",(t()-.5)*1.4,.1,(t()-.5)*1.2,{big:!0});n.mark("stand",.4,0,1.75,{ry:Gt}),n.mark("stand",-.5,0,1.7,{ry:Gt})}},jiufen:{name:"九份老街",slots:["BC"],build(n,{rng:t}){xf(n,2.4,2.6,4,["#7fae67","#86b56e","#79a862","#8cbb73"],9);const e=[[-1.4,.2,.8,0],[1.3,.3,.8,1],[-.9,-.8,1.45,1],[.95,-.6,1.45,2],[-.3,-1.4,2,2],[.5,.65,.2,0]];for(const[i,s,o]of e){const a=_t(t,["#8a5a3c","#6b4a32","#d9cdb8","#a67c52"]);n.box(.75,.7,.6,a,{x:i,y:o,z:s}),n.gable(.85,.28,.7,_t(t,["#3a3d42","#2f4f4f","#4a3b36"]),{x:i,y:o+.7,z:s}),n.box(.5,.3,.03,"#ffcf8a",{x:i,y:o+.2,z:s+.31,bucket:"glow"}),Rn(n,i-.25,o+.55,s+.38,"#d7262e",.45),Rn(n,i+.25,o+.55,s+.38,"#d7262e",.45)}for(let i=0;i<8;i++)n.box(.45,.1,.3,"#b9b2a6",{x:.05,y:i*.3,z:1.6-i*.38});n.box(1.1,.9,.8,"#5a3d2b",{x:.1,y:2.6,z:-.5}),n.box(1,.4,.03,"#ffc27a",{x:.1,y:2.85,z:-.09,bucket:"glow"}),n.gable(1.25,.4,.95,"#3a3d42",{x:.1,y:3.5,z:-.5});for(let i=0;i<5;i++)Rn(n,-.35+i*.22,3.35,-.02,"#d7262e",.4);for(let i=0;i<5;i++)n.mark("stand",-.3+i*.2,.3*i,1.55-i*.38,{ry:Gt})}},queenHead:{name:"野柳女王頭",slots:["FR"],water:"sea",build(n,{rng:t}){n.cyl(1.2,1.5,.3,9,"#c9a77a",{x:.1,y:-.12,z:-.2});for(let e=0;e<6;e++)n.ball(.2+t()*.15,"#b89268",{x:-.9+t()*1.8,y:.1,z:-.8+t()*1,sy:.6});n.cyl(.11,.2,.75,8,"#c19a6b",{x:.2,y:.15,z:.1}),n.ball(.38,"#d1a876",{x:.28,y:1.08,z:.08,sx:.85,sy:.75,sz:1.15},1),n.ball(.2,"#c49a6c",{x:.36,y:1.33,z:.25,sy:.6},1),n.mark("stand",-.5,.18,.4,{ry:.6}),n.mark("stand",-.7,.18,0,{ry:1.2})}},loversBridge:{name:"淡水情人橋",slots:["FR"],water:"river",build(n,{rng:t}){for(let e=0;e<9;e++){const i=e/8,s=-1.5+i*3,o=.12+Math.sin(i*Gt)*.45;n.box(.5,.06,.38,"#f4f2ee",{x:0,y:o,z:s}),n.box(.04,.16,.38,"#d9d9d9",{x:-.25,y:o+.06,z:s}),n.box(.04,.16,.38,"#d9d9d9",{x:.25,y:o+.06,z:s})}n.rod([.3,.2,-1.2],[.55,2.4,.2],.1,"#f8f8f8");for(let e=0;e<6;e++)n.rod([.55,2.3-e*.12,.2],[.22,.6,-1.2+e*.5],.012,"#dcdcdc");n.mark("halo",.55,2.4,.2,{color:"#cfe6ff",size:1.6}),n.mark("stand",0,.6,0,{ry:Gt/2}),n.mark("stand",.1,.55,.4,{ry:-Gt/2})}},boats:{name:"淡水渡船頭",slots:["FL"],water:"river",build(n,{rng:t}){n.box(1,.12,.4,"#8b6a4a",{x:-.6,y:0,z:-1.05});for(let e=0;e<3;e++)n.box(.06,.3,.06,"#5c4030",{x:-1+e*.4,y:-.2,z:-.9});n.mark("boat",-.3,0,-.2,{ry:Gt/2,range:1.2}),n.mark("boat",.9,0,.5,{ry:-Gt/2,range:.8}),n.mark("stand",-.9,.12,-1.1,{ry:Gt})}},stationTower:{name:"板橋車站",slots:["BC","BR"],build(n,{rng:t}){n.box(4,.06,3,"#cfd3d6"),n.box(2.6,1.8,2,"#9fb7c9",{x:-.5,z:-.3});for(let e=0;e<3;e++)n.box(2.4,.35,.03,"#e8f4ff",{x:-.5,y:.25+e*.55,z:.71,bucket:"glow"});n.box(2.8,.15,2.2,"#e3e7ea",{x:-.5,y:1.8,z:-.3}),n.box(1.1,6.2,1.1,"#7f9aaa",{x:1.35,z:-.6});for(let e=0;e<11;e++)n.box(1.12,.06,1.12,"#d8e2e8",{x:1.35,y:.5+e*.55,z:-.6});for(let e=0;e<11;e++)t()<.7&&n.box(.9,.25,.02,"#fff3d6",{x:1.35,y:.6+e*.55,z:-.04,bucket:"glow"});n.box(.8,.5,.8,"#b8c7d1",{x:1.35,y:6.2,z:-.6}),n.ball(.06,"#ff3b30",{x:1.35,y:6.8,z:-.6,bucket:"neon"});for(let e=0;e<6;e++)n.mark("stand",-1.6+e*.6,.06,1.1+e%2*.2,{ry:e%3-1})}},hillHouses:{name:"寶藏巖",slots:["BL","BR","BC"],build(n,{rng:t}){xf(n,1.6,1.4,3,["#7fae67","#8cbb73","#79a862"],8);const e=[[-.8,.5,0],[.7,.4,0],[-.4,-.3,.47],[.5,-.4,.47],[0,-.9,.93]];for(const[i,s,o]of e){const a=_t(t,["#f2d7a7","#cde2d0","#f2b8a2","#bcd4e6","#efe6d6"]);n.box(.6,.55,.5,a,{x:i,y:o,z:s}),n.box(.65,.05,.55,_t(t,he.sheet),{x:i,y:o+.55,z:s}),n.box(.24,.22,.03,t()<.6?"#ffd98a":"#34445e",{x:i,y:o+.18,z:s+.26,bucket:"glow"}),t()<.5&&Rh(n,i,o+.5,s+.3,.4,t)}for(let i=0;i<4;i++)n.box(.25,.08,.22,"#c9c1b4",{x:.15,y:i*.32,z:1-i*.35});n.mark("stand",.15,.4,.6,{ry:Gt})}},teaTerraces:{name:"貓空茶園",slots:["BC"],build(n,{rng:t}){xf(n,2.6,2.8,5,["#5f9f4f","#4f8f45","#67a956","#4a8a40","#5a9a4b"],10);for(let e=0;e<4;e++){const i=2.3-e*.45,s=(e+1)*.56;for(let o=0;o<9;o++){const a=-Gt*.75+o/8*Gt*1.5;n.ball(.13,"#3e7d36",{x:Math.sin(a)*i,y:s,z:Math.cos(a)*i,sy:.7})}}n.box(1.2,.7,.9,"#7a5a40",{y:2.8,z:-.3}),n.box(1,.35,.03,"#ffc27a",{y:3,z:.16,bucket:"glow"}),n.gable(1.35,.4,1.05,"#3a3d42",{y:3.5,z:-.3}),n.box(1.3,.05,.6,"#8b6a4a",{y:2.8,z:.45});for(let e=0;e<4;e++)Rn(n,-.45+e*.3,3.35,.2,"#d7262e",.4);Ci(n,.35,.5,t,{n:2,round:!0}),n.mark("gondolaTop",1,3.15,.2,{}),n.mark("sit",-.3,2.95,.55,{ry:Gt,seat:"stool"})}},gondola:{name:"貓空纜車",slots:["FR","FL"],build(n,{rng:t}){n.box(1.6,1.2,1.2,"#e9ecef",{y:0,z:-.2}),n.box(1.4,.5,.03,"#d8efff",{y:.3,z:.41,bucket:"glow"}),n.box(1.8,.12,1.4,"#2f8f5b",{y:1.2,z:-.2}),n.cylC(.4,.15,14,"#59606a",{y:1.5,z:-.2}),n.box(.15,1.2,.15,"#9aa0a6",{x:-.6,y:1.32,z:-.6}),n.mark("gondolaBase",0,1.6,-.2,{}),n.mark("stand",-.4,0,.75,{ry:Gt}),n.mark("stand",.3,0,.8,{ry:Gt})}},brickArcade:{name:"三峽老街",slots:["BL","BC","BR"],build(n,{rng:t}){const e="#b0573c";n.box(3,2,1.4,e,{z:-.5}),n.box(3,.04,.6,"#c9b08f",{z:.5});for(let i=0;i<4;i++){const s=-1.5+i;n.box(.22,1.25,.22,e,{x:s+(i===0?.11:0),z:.7})}for(let i=0;i<3;i++){const s=-1+i;n.box(.8,.7,.03,_t(t,["#ffd98a","#ffe0a8"]),{x:s,y:.1,z:.22,bucket:"glow"}),n.cylC(.4,.22,12,e,{x:s,y:1.1,z:.7,rx:Gt/2,sy:.22}),n.box(.35,.4,.03,t()<.7?"#ffd98a":"#34445e",{x:s,y:1.45,z:.81,bucket:"glow"}),n.box(.98,.45,.14,e,{x:s,y:2,z:.75}),n.gable(.14,.3,.5,"#efe3cf",{x:s,y:2.45,z:.75,ry:Gt/2})}n.box(3,.9,.22,e,{y:1.25,z:.7}),n.box(3.04,.06,.26,"#efe3cf",{y:1.25,z:.7}),n.box(.6,.45,.35,"#d9a520",{x:.9,z:1.05}),n.box(.55,.15,.3,"#fff1c4",{x:.9,y:.45,z:1.05,bucket:"glow"});for(let i=0;i<3;i++)n.mark("stand",-.9+i*.8,.04,.95,{ry:Gt})}},kilns:{name:"鶯歌陶瓷",slots:["BR","BL","FR","FL"],build(n,{rng:t}){n.cylC(.75,1.8,10,"#a85a3c",{x:-.4,y:0,z:-.2,rz:Gt/2}),n.box(1.8,.05,1.5,"#8a8378",{x:-.4,y:-.02,z:-.2}),n.box(.5,.5,.05,"#ff8a3d",{x:-.4,y:.05,z:.56,bucket:"neon"}),n.mark("halo",-.4,.3,.7,{color:"#ff8a3d",size:1.4}),n.box(.45,2.8,.45,"#9c4a33",{x:.95,z:-.6}),n.box(.55,.12,.55,"#7a3a28",{x:.95,y:2.8,z:-.6}),n.mark("smoke",.95,3,-.6,{});for(let e=0;e<7;e++){const i=-1.2+e%4*.42,s=.75+Math.floor(e/4)*.4,o=_t(t,["#7a4b2a","#3e5c76","#a3794f","#2f4f4f","#c9b37e"]);n.cyl(.12,.14,.28,10,o,{x:i,z:s}),n.ball(.15,o,{x:i,y:.25,z:s,sy:.6})}n.box(.5,.35,.4,"#8b6a4a",{x:1,z:.75}),n.cyl(.13,.13,.06,12,"#9c7a5a",{x:1,y:.35,z:.75}),n.mark("sit",1,.2,1.15,{ry:Gt,seat:"stool"})}},soyMilk:{name:"永和豆漿",slots:["BL","BR","FL","FR"],build(n,{rng:t}){n.box(2.8,1.25,1.4,"#f4f1ea",{z:-.45}),n.box(2.6,.85,.03,"#fff0c8",{y:.1,z:.26,bucket:"glow"}),n.box(2.9,.45,.08,"#d7262e",{y:1.25,z:.26,bucket:"neon"}),n.box(2.4,.22,.09,"#ffe14d",{y:1.36,z:.27,bucket:"neon"}),n.mark("halo",0,1.45,.5,{color:"#ff6b5b",size:3}),n.box(3,.08,1.6,"#cfcfca",{y:1.7,z:-.45}),n.box(1.2,.55,.4,"#c6ccd1",{x:-.7,z:.55}),n.cyl(.24,.2,.3,10,"#9ea4aa",{x:-1,y:.55,z:.55}),n.cyl(.22,.2,.06,10,"#d4b483",{x:-.4,y:.55,z:.55}),n.mark("steam",-1,.9,.55,{big:!0}),n.mark("steam",-.4,.7,.55,{}),Ci(n,.55,.65,t,{n:3,round:!1}),Ci(n,1.2,.95,t,{n:2,round:!1})}},goldenPagoda:{name:"緬甸街",slots:["BR","BL","BC"],build(n,{rng:t}){const e="#e0b23a";n.box(2,.3,2,"#f2efe8",{z:-.2}),n.box(1.6,.25,1.6,"#f2efe8",{y:.3,z:-.2}),n.cyl(.62,.72,.3,12,e,{y:.55,z:-.2}),n.ball(.62,e,{y:1.1,z:-.2,sy:.8},1),n.cyl(.18,.32,.35,12,e,{y:1.5,z:-.2}),n.cone(.18,1.1,12,e,{y:1.85,z:-.2}),n.ball(.06,"#ffffff",{y:2.98,z:-.2,bucket:"neon"}),n.mark("halo",0,1.6,-.2,{color:"#ffd36b",size:3.2}),n.box(1,1,.8,"#f2e6c9",{x:-1,z:.8}),n.box(1,.25,.05,"#1e7a46",{x:-1,y:.75,z:1.21,bucket:"neon"}),n.box(.8,.5,.03,"#fff0c8",{x:-1,y:.15,z:1.21,bucket:"glow"}),on(n,1.1,.8,t,"palm",.6),n.mark("stand",.2,0,.95,{ry:Gt})}},bitanBridge:{name:"碧潭吊橋",slots:["FL"],water:"river",build(n,{rng:t}){for(const e of[-1.35,1.35]){for(const i of[-.32,.32])n.box(.12,1.5,.12,"#f4f2ee",{x:i,z:e});n.box(.8,.14,.14,"#f4f2ee",{y:1.5,z:e}),n.box(.5,.2,.05,"#c8102e",{y:1.25,z:e+(e>0?.08:-.08)})}for(let e=0;e<12;e++){const i=e/11,s=-1.35+i*2.7,o=.35-Math.sin(i*Gt)*.1;n.box(.5,.04,.25,"#b9a58a",{y:o,z:s});for(const a of[-.27,.27]){const r=1.5-Math.sin(i*Gt)*.95;n.box(.02,r-o,.02,"#e8e8e8",{x:a,y:o,z:s})}}for(const e of[-.27,.27]){let i=null;for(let s=0;s<=8;s++){const o=s/8,a=[e,1.5-Math.sin(o*Gt)*.95,-1.35+o*2.7];i&&n.rod(i,a,.03,"#f4f2ee"),i=a}}n.mark("halo",0,1.6,-1.35,{color:"#ffe3a1",size:1.2}),n.mark("halo",0,1.6,1.35,{color:"#ffe3a1",size:1.2}),n.mark("stand",0,.3,-.3,{ry:Gt/2}),n.mark("stand",.05,.3,.5,{ry:-Gt/2})}},swanBoats:{name:"碧潭天鵝船",slots:["FR"],water:"river",build(n,{rng:t}){n.box(.9,.12,.5,"#8b6a4a",{x:.6,y:0,z:-1.05}),n.mark("swan",-.5,0,-.2,{ry:.6,range:.6}),n.mark("swan",.4,0,.3,{ry:-.4,range:.5}),n.mark("swan",-.1,0,.7,{ry:2.5,range:.5}),n.mark("stand",.6,.12,-1.1,{ry:Gt})}}},Il={boat:hS,swan:dS,taxi:Qm},kl='"PingFang TC","Noto Sans TC","Microsoft JhengHei","Heiti TC",sans-serif',pS='"BiauKai","Kaiti TC","TW-Kai","DFKai-SB","STKaiti","Noto Serif TC",serif',Ko={W:512,H:192,ASPECT:512/96,VW:.5};function mS(n){var t;return["oldhouse","stall"].includes((t=n.look)==null?void 0:t.style)?pS:kl}function Qp(n,t,e,i,s,o,a=20){let r=s;for(n.font=`${i} ${r}px ${e}`;n.measureText(t).width>o&&r>a;)r-=2,n.font=`${i} ${r}px ${e}`;return r}function gS(n,t,e=1){var w,S,L,H;const i=Math.round(Ko.W*e),s=Math.round(Ko.H*e),o=s/2,a=document.createElement("canvas");a.width=i,a.height=s;const r=a.getContext("2d"),[l,c]=ld[(w=n.look)==null?void 0:w.sign]||ld.red,f=mS(n),u=e;r.fillStyle=l,r.fillRect(0,0,i,o);const h=r.createLinearGradient(0,0,0,o);h.addColorStop(0,"rgba(255,255,255,0.18)"),h.addColorStop(.5,"rgba(255,255,255,0)"),h.addColorStop(1,"rgba(0,0,0,0.18)"),r.fillStyle=h,r.fillRect(0,0,i,o),r.strokeStyle=c,r.globalAlpha=.85,r.lineWidth=3*u,r.strokeRect(7*u,7*u,i-14*u,o-14*u),r.globalAlpha=1;const d=!n.real,g=d?56*u:0,v=i-g,m=n.icon||((S=ac[n.cat])==null?void 0:S.icon)||"";r.textBaseline="middle",r.fillStyle=c;const p=Qp(r,n.name,f,900,66*u,Math.min(i*.66,v-60*u),26*u),_=r.measureText(n.name).width;r.font=`600 ${Math.round(22*u)}px ${kl}`;const x=n.sub||"",y=r.measureText(x).width,P=m?44*u:0,E=x&&P+_+18*u+y<v-24*u,T=P+_+(E?y+18*u:0);let A=g+(v-T)/2;if(m&&(r.font=`${Math.round(34*u)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`,r.textAlign="left",r.fillText(m,A,o/2+2*u),A+=P),r.font=`900 ${p}px ${f}`,r.textAlign="left",r.shadowColor="rgba(0,0,0,0.25)",r.shadowOffsetY=2*u,r.fillText(n.name,A,o/2+3*u),r.shadowColor="transparent",A+=_+18*u,E&&(r.font=`600 ${Math.round(22*u)}px ${kl}`,r.globalAlpha=.85,r.fillText(x,A,o/2+4*u),r.globalAlpha=1),d){const B=28*u,O=70*u;r.fillStyle="#ffc233",r.beginPath(),r.moveTo(B,0),r.lineTo(O,0),r.lineTo(0,O),r.lineTo(0,B),r.closePath(),r.fill(),r.save(),r.translate((B+O)/4,(B+O)/4),r.rotate(-Math.PI/4),r.font=`900 ${Math.round(21*u)}px ${kl}`,r.fillStyle="#3b2200",r.textAlign="center",r.fillText("示範",0,1*u),r.restore()}if(t>0){const B=Math.min(i,Math.round(o*t/Ko.VW));r.save(),r.translate(0,s),r.rotate(-Math.PI/2);const O=((L=n.look)==null?void 0:L.sign)==="white"?"#c8102e":l,F=((H=n.look)==null?void 0:H.sign)==="white"?"#fff6dc":c;r.fillStyle=O,r.fillRect(0,0,o,B),r.strokeStyle=F,r.lineWidth=3*u,r.strokeRect(6*u,6*u,o-12*u,B-12*u);const N=14*u;if(!/[\u3400-\u9fff]/.test(n.name)){r.translate(o/2,B/2),r.rotate(Math.PI/2);const X=Qp(r,n.name,f,900,o*.62,B-N*2,10*u);return r.font=`900 ${X}px ${f}`,r.fillStyle=F,r.textAlign="center",r.textBaseline="middle",r.fillText(n.name,0,X*.04),r.restore(),{canvas:a,vPx:B}}const W=[...n.name],U=Math.min(o*.78,(B-N*2)/W.length),nt=Math.floor(U*.92);r.font=`900 ${nt}px ${f}`,r.fillStyle=F,r.textAlign="center",r.textBaseline="middle";const Z=(B-U*W.length)/2;return W.forEach((X,V)=>r.fillText(X,o/2,Z+U*(V+.5)+nt*.04)),r.restore(),{canvas:a,vPx:B}}return{canvas:a,vPx:0}}function vS(n,t,e=Ko.W){const i=[],s=[],o=[],a=(f,u,h)=>{for(const d of[0,1,2,0,2,3])i.push(...f[d]),s.push(...u),o.push(...h[d])},r=n.h;a([[r.x0,r.y0,r.z],[r.x1,r.y0,r.z],[r.x1,r.y1,r.z],[r.x0,r.y1,r.z]],[0,0,1],[[0,.5],[1,.5],[1,1],[0,1]]);const l=n.v;if(l&&t>0){const f=t/e,u=l.x+.042,h=l.x-.042;a([[u,l.y0,l.z1],[u,l.y0,l.z0],[u,l.y1,l.z0],[u,l.y1,l.z1]],[1,0,0],[[f,0],[f,.5],[0,.5],[0,0]]),a([[h,l.y0,l.z0],[h,l.y0,l.z1],[h,l.y1,l.z1],[h,l.y1,l.z0]],[-1,0,0],[[f,0],[f,.5],[0,.5],[0,0]])}const c=new xe;return c.setAttribute("position",new se(i,3)),c.setAttribute("normal",new se(s,3)),c.setAttribute("uv",new se(o,2)),c}function xS(n,t){const e=new ga(n);return e.colorSpace=un,e.anisotropy=t,new nr({map:e,emissiveMap:e,emissive:16777215,emissiveIntensity:.3,roughness:.55,metalness:0})}const Gs=Math.PI,Kt=1.3,to=1.05,Mn=.7,ya={snack:"#ffdc9a",noodle:"#ffd890",rice:"#ffe2a6",stirfry:"#ffd27f",hotpot:"#ffcf8f",breakfast:"#fff0c8",cafe:"#ffe6bd",dessert:"#fff1dc",drink:"#fff7e6",bar:"#ffb066",play:"#f3c6ff"};function eo(n,t,e,i=.12){const s=-n/2+i,o=n/2-i;return{x0:s,x1:o,y0:t,y1:t+(o-s)/Ko.ASPECT,z:e+.085}}function xr(n,t,e,i){return{x:n,z0:t+.01,z1:t+.01+Ko.VW,y0:e,y1:e+i}}function yS(n,t,e="#2c2f33",i=null){const s=t.h,o=(s.x0+s.x1)/2;if(n.box(s.x1-s.x0+.08,s.y1-s.y0+.08,.08,e,{x:o,y:s.y0-.04,z:s.z-.085+.04-.002}),i){const r=s.x1-s.x0+.14,l=s.y1-s.y0+.14,c=s.z+.01;n.box(r,.03,.03,i,{x:o,y:s.y1+.04,z:c,bucket:"neon"}),n.box(r,.03,.03,i,{x:o,y:s.y0-.07,z:c,bucket:"neon"}),n.box(.03,l,.03,i,{x:s.x0-.07,y:s.y0-.07,z:c,bucket:"neon"}),n.box(.03,l,.03,i,{x:s.x1+.07,y:s.y0-.07,z:c,bucket:"neon"}),n.mark("halo",o,(s.y0+s.y1)/2,c+.1,{color:i,size:2.6})}const a=t.v;a&&(n.box(.08,a.y1-a.y0+.08,a.z1-a.z0+.05,e,{x:a.x,y:a.y0-.04,z:(a.z0+a.z1)/2+.01}),n.mark("halo",a.x,(a.y0+a.y1)/2,(a.z0+a.z1)/2,{color:"#ffe4b0",size:1.6,sign:!0})),n.mark("halo",o,(s.y0+s.y1)/2,s.z+.15,{color:"#fff0c8",size:2.2,sign:!0})}function bc(n,t,e,i,s,o){n.box(t,i,.03,s,{y:.04,z:e,bucket:"glow"}),n.box(t*.9,.42,.06,"#3a3430",{y:.04,z:e+.03}),o()<.6&&n.box(.35,.5,.05,"#4a4038",{x:t*.25,y:.46,z:e+.03}),n.box(t+.1,.17,.12,"#8f969c",{y:.04+i,z:e+.06})}function kh(n,t,e){n.box(t,.04,Mn,"#cdbd9f",{z:e-Mn/2}),n.box(t,.05,.06,"#9a8a72",{z:e-.03})}function _S(n,t){const{w:e,d:i,floors:s,rng:o,shop:a}=t,r=i/2,l=Kt+(s-1)*to,c=_t(o,he.tile),f=_t(o,he.iron);n.box(e-.04,Kt,i-Mn,Oe(c,-.07),{z:-Mn/2}),kh(n,e,r);for(const h of[-1,1])n.box(.22,Kt,.22,c,{x:h*(e/2-.11),z:r-.11});bc(n,e-.62,r-Mn+.015,Kt-.3,ya[a.cat]||"#ffe0a0",o),n.box(e,l-Kt,i,c,{y:Kt});for(let h=2;h<=s;h++){const d=Kt+(h-2)*to;h>2&&n.box(e+.03,.05,i+.03,Oe(c,-.1),{y:d-.025});const g=h===2?d+.64:d+.27,v=h===2?.3:.5;for(const m of[-1,1]){const p=m*e*.22;xa(n,p,g,r+.005,e*.3,v,o),o()<.72&&xc(n,p,g,r,e*.32,v+.03,f,o)}o()<.45&&Ch(n,-e*.44,g+.02,r,0),h===s&&o()<.35&&Rh(n,-e*.22,g+v+.02,r+.17,e*.3,o);for(const m of[-1,1])n.box(.03,v,i*.3,o()<.55?_t(o,he.lit):"#34445e",{x:m*(e/2+.01),y:g,z:-i*.15,bucket:"glow"})}n.box(e+.06,.07,i+.06,Oe(c,-.15),{y:l}),Ph(n,e,i,l+.07,Oe(c,-.04)),yc(n,e,i,l+.07,o);const u={h:eo(e,Kt+.02,r),v:xr(e/2-.2,r,Kt+.68,Me((s-1)*.92,1.1,2.6))};return{H:l,G:Kt,sign:u,arcade:!0,front:{x:0,y:Kt-.26,w:e-.62,h:Kt-.3,z:r-Mn+.1}}}function bS(n,t){const{w:e,d:i,rng:s,shop:o}=t,a=Math.min(3,Math.max(1,t.floors)),r=i/2,l=_t(s,["#a9533a","#b5603f","#9c4a33","#b8664a"]),c="#efe3cf",f=Kt+(a-1)*to;n.box(e-.04,Kt,i-Mn,Oe(l,-.05),{z:-Mn/2}),kh(n,e,r);for(const h of[-1,1])n.box(.26,Kt,.26,l,{x:h*(e/2-.13),z:r-.13});n.box(e-.5,.15,.24,l,{y:Kt-.15,z:r-.12});for(const h of[-1,1])n.box(.32,.12,.24,l,{x:h*(e/2-.4),y:Kt-.3,z:r-.12,rz:h*.62});if(bc(n,e-.7,r-Mn+.015,Kt-.36,ya[o.cat]||"#ffe0a0",s),a>1){n.box(e,f-Kt,i,l,{y:Kt});for(let h=2;h<=a;h++){const d=Kt+(h-2)*to;n.box(e+.04,.06,i+.04,c,{y:d-.03});const g=h===2?d+.64:d+.25,v=h===2?.26:.46;for(const m of[-1,0,1]){const p=m*e*.3,_=s()<.65?_t(s,he.lit):"#34445e";n.box(.4,v,.03,_,{x:p,y:g,z:r+.005,bucket:"glow"}),n.cylC(.2,.03,10,_,{x:p,y:g+v,z:r+.005,rx:Gs/2,bucket:"glow"}),n.box(.48,.05,.08,c,{x:p,y:g-.05,z:r+.03}),n.box(.08,.08,.05,c,{x:p,y:g+v+.17,z:r+.03})}}}n.box(e+.06,.09,i+.06,c,{y:f}),n.box(e,.34,.12,l,{y:f+.09,z:r-.06}),n.box(e+.04,.05,.16,c,{y:f+.43,z:r-.06}),n.gable(.14,.42,e*.5,l,{y:f+.48,z:r-.07,ry:Gs/2}),n.gable(.16,.06,e*.54,c,{y:f+.88,z:r-.07,ry:Gs/2}),n.cylC(.12,.03,10,c,{y:f+.68,z:r+0,rx:Gs/2});for(const h of[-1,1])n.box(.1,.3,.1,c,{x:h*(e/2-.05),y:f+.48,z:r-.06}),n.ball(.07,c,{x:h*(e/2-.05),y:f+.84,z:r-.06});s()<.6&&yc(n,e*.8,i*.6,f+.09,s);const u={h:eo(e,Kt+.02,r,.2),v:a>=2?xr(e/2-.2,r,Kt+.66,Me((a-1)*.85,1,1.9)):null};return a===1&&(u.h=eo(e,Kt+.08,r,.25)),{H:f+.9,G:Kt,sign:u,arcade:!0,front:{x:0,y:Kt-.32,w:e-.7,h:Kt-.36,z:r-Mn+.1}}}function MS(n,t){const{w:e,d:i,rng:s,shop:o}=t,a=Math.min(2,Math.max(1,t.floors)),r=i/2,l=_t(s,he.tile),c=i-1.05,f=-i/2+c,u=1.25,h=a===2?u+to:u;n.box(e-.1,h,c,l,{z:-i/2+c/2}),bc(n,e-.7,f+.015,u-.32,ya[o.cat]||"#ffe0a0",s);const d=_t(s,he.awning);Dh(n,0,u-.02,f+.52,e-.05,1.05,d);for(const v of[-1,1])n.box(.05,u-.25,.05,"#9aa0a6",{x:v*(e/2-.1),z:r-.08});if(zo(n,.3,f+.55,0,s,{shop:o.id,umbrella:!1,trim:d[0]}),n.ball(.05,"#fff3c4",{x:-.7,y:u-.25,z:f+.6,bucket:"neon"}),n.mark("halo",-.7,u-.25,f+.6,{color:"#ffd27a",size:1.3}),a===2){const v=u+.72;xa(n,-.5,v,f+.005,.8,.26,s),xc(n,-.5,v,f,.84,.3,_t(s,he.iron),s),n.box(e-.04,.07,c+.06,Oe(l,-.15),{y:h,z:-i/2+c/2}),yc(n,e-.2,c,h+.07,s)}else n.gable(e+.05,.28,c+.2,_t(s,he.sheet),{y:h,z:-i/2+c/2});const g={h:eo(e-.25,u+.18,f,.1),v:null};return a===2&&(g.v=xr(e/2-.25,f,u+.2,1.15)),{H:Math.max(h+.3,g.h.y1),G:u,sign:g,arcade:!1,front:{x:0,y:u-.28,w:e-.7,h:u-.32,z:f+.1}}}function SS(n,t){const{w:e,d:i,rng:s,shop:o}=t,a=Math.min(3,Math.max(1,t.floors)),r=i/2,l=_t(s,["#f3efe7","#e9e4da","#34403f","#d9cfc0","#fbfaf7"]),c=_t(s,["#8b5e3c","#a47148","#6b4a32"]),f=.5,u=r-f,h=Kt+(a-1)*to;n.box(e-.04,h,i-f,l,{z:-f/2}),n.box(e*.56,Kt-.38,.03,ya.cafe,{x:-e*.13,y:.14,z:u+.01,bucket:"glow"}),n.box(e*.6,.05,.05,c,{x:-e*.13,y:Kt-.24,z:u+.02}),n.box(e*.6,.05,.05,c,{x:-e*.13,y:.1,z:u+.02}),n.box(.48,Kt-.24,.04,c,{x:e*.3,z:u+.02}),n.box(.06,.06,.05,"#d9a520",{x:e*.22,y:.55,z:u+.05}),n.box(e-.15,.04,.55,_t(s,["#1f3b2f","#2b2b2b","#7a2e2e","#e2d6bf"]),{y:Kt-.06,z:u+.24,rx:.33}),n.box(e,.06,f,c,{z:r-f/2}),Ih(n,-e/2+.2,r-.16,s,3),n.cyl(.13,.13,.03,10,"#f2efe8",{x:e*.05,y:.36,z:r-.2}),n.box(.03,.36,.03,"#333",{x:e*.05,z:r-.2});for(const g of[-1,1])n.box(.16,.2,.16,"#f2efe8",{x:e*.05+g*.28,z:r-.2}),n.mark("sit",e*.05+g*.28,.2,r-.2,{ry:g>0?-Gs/2:Gs/2,seat:"stool",shop:o.id});for(let g=2;g<=a;g++){const v=Kt+(g-2)*to,m=g===2?v+.62:v+.24,p=g===2?.34:.56;xa(n,-e*.12,m,u+.005,e*.62,p,s,{litRate:.85}),n.box(e*.62+.06,.04,.05,"#222",{x:-e*.12,y:m+p,z:u+.02}),n.box(.04,p,.05,"#222",{x:-e*.12,y:m,z:u+.02})}n.box(e+.04,.07,i-f+.04,Oe(l,-.12),{y:h,z:-f/2}),Ph(n,e,i-f,h+.07,Oe(l,-.05));for(let g=0;g<3;g++)n.ball(.16,_t(s,he.leaf),{x:-e/2+.4+g*.5,y:h+.25,z:-.5});jn(n,[-e/2+.15,h+.75,u-.2],[e/2-.15,h+.75,u-.2],6,s,{bulbs:!0,sag:.15});for(const g of[-1,1])n.box(.03,.7,.03,"#333",{x:g*(e/2-.15),y:h+.07,z:u-.2});const d={h:eo(e*.74,Kt+.06,u,.05),v:xr(e/2-.2,u,Kt+.1,.9)};return{H:h+.8,G:Kt,sign:d,arcade:!1,front:{x:-e*.13,y:Kt-.26,w:e*.56,h:Kt-.38,z:u+.06}}}function wS(n,t){const{w:e,d:i,rng:s,shop:o}=t,a=Math.max(3,Math.min(10,t.floors)),r=i/2,l=.95,c=Kt+(a-1)*l,f=_t(s,["#d9dcdf","#bfc5ca","#e8e2d6","#c9c3b8"]);n.box(e-.04,Kt,i-Mn,"#cfd2d4",{z:-Mn/2}),kh(n,e,r);for(const h of[-1,1])n.box(.24,Kt,.24,f,{x:h*(e/2-.12),z:r-.12});bc(n,e-.62,r-Mn+.015,Kt-.3,ya[o.cat]||"#ffe0a0",s),n.box(e,c-Kt,i,f,{y:Kt});for(let h=3;h<=a;h++){const d=Kt+(h-2)*l;n.box(e-.18,l*.58,.03,s()<.72?_t(s,he.lit):"#34445e",{y:d+.2,z:r+.01,bucket:"glow"});for(const g of[-1,1])n.box(.03,l*.58,i-.3,s()<.6?_t(s,he.lit):"#34445e",{x:g*(e/2+.01),y:d+.2,bucket:"glow"});s()<.3&&Ch(n,-e*.44,d+.08,r,0)}n.box(e+.1,.16,i+.1,Oe(f,-.12),{y:c}),n.box(e*.5,.5,i*.4,Oe(f,-.05),{y:c+.16,z:-.3}),n.box(.04,.9,.04,"#777",{x:e*.3,y:c+.16,z:.3}),n.ball(.05,"#ff3b30",{x:e*.3,y:c+1.08,z:.3,bucket:"neon"}),Lh(n,-e*.28,c+.16,i*.25,s);const u={h:eo(e,Kt+.02,r),v:xr(e/2-.2,r,Kt+.7,Me((a-2)*.85,1.3,2.6))};return{H:c+.2,G:Kt,sign:u,arcade:!0,front:{x:0,y:Kt-.26,w:e-.62,h:Kt-.3,z:r-Mn+.1}}}function t0(n,t,e,i,s,o,a,r,l,c){n.box(s,o,a,r,{x:t,y:e,z:i});const f=Math.floor(s/.16);for(let u=0;u<=f;u++)n.box(.03,o-.08,.03,Oe(r,-.1),{x:t-s/2+u*s/f,y:e+.04,z:i+a/2+.01});for(let u=0;u<=8;u++)n.box(.03,o-.08,.03,Oe(r,-.1),{x:t+s/2+.01,y:e+.04,z:i-a/2+u*a/8});n.box(s+.04,.06,a+.04,Oe(r,-.2),{x:t,y:e+o-.03,z:i}),c&&n.box(s-.6,o-.4,.03,c,{x:t,y:e+.12,z:i+a/2+.03,bucket:"glow"})}function ES(n,t){const{w:e,d:i,rng:s,shop:o}=t,a=Math.min(2,Math.max(1,t.floors)),r=i/2,l=_t(s,["#e76f51","#2a9d8f","#f4a261","#3d7fb8","#e9c46a"]),c=_t(s,["#264653","#e76f51","#2a9d8f","#8d99ae"]),f=e-.2,u=1.15,h=1.6,d=r-.75-h/2;t0(n,0,0,d,f,u,h,l,s,ya[o.cat]||"#ffe0a0"),a===2&&t0(n,-.15,u,d-.1,f*.82,u,h,c,s,_t(s,he.lit)),n.box(e,.08,.75,"#8b5e3c",{z:r-.375});for(const m of[-1,1])n.box(.05,1.7,.05,"#3a3a3a",{x:m*(e/2-.08),z:r-.06});jn(n,[-e/2+.08,1.7,r-.06],[e/2-.08,1.7,r-.06],7,s,{bulbs:!0,sag:.18,colors:["#ffe3a1","#ffb3c7","#a5e8ff","#fff3b0"]}),Ci(n,-.6,r-.38,s,{n:2,shop:o.id,round:!0});const g=a===2?u*2:u,v={h:eo(f*.86,u+.06,d+h/2+(a===2?-.1:0),.05),v:null};return a===1&&n.box(f*.9,.08,.06,"#2c2f33",{y:u,z:d+h/2+.03}),{H:Math.max(g,v.h.y1)+.2,G:u,sign:v,arcade:!1,front:{x:0,y:u-.28,w:f-.6,h:u-.4,z:d+h/2+.06}}}const e0={tiantian:_S,oldhouse:bS,stall:MS,cafe:SS,tower:wS,container:ES};function TS(n,t,e,i,s,o){const a=o/2,r=t.cat;if(!e.arcade){r==="drink"&&Kp(n,-s/2+.3,a+.12,_t(i,["#c99a6b","#e8c39e","#9ec96b"]));return}const l=a-.32;["snack","noodle","breakfast","rice"].includes(r)?(qp(n,-.62,l,i,{shop:t.id}),i()<.7&&Ci(n,.55,a-.3,i,{n:2,shop:t.id,round:!1})):r==="dessert"?(qp(n,-.62,l,i,{shop:t.id,glass:"#d8f1ff"}),Ci(n,.55,a-.3,i,{n:2,shop:t.id,round:!0})):r==="stirfry"||r==="hotpot"?(Ci(n,-.55,a-.3,i,{n:4,shop:t.id,round:!0,top:"#f1ece2"}),Ci(n,.62,a+.32,i,{n:3,shop:t.id,round:!0,top:"#f1ece2"}),iS(n,s/2-.42,a-.55,i),n.mark("steam",-.55,.5,a-.3,{shop:t.id})):r==="drink"?(Kp(n,-s/2+.42,a+.12,_t(i,["#c99a6b","#e8c39e","#9ec96b"])),n.box(1,.75,.3,"#f4f1ea",{x:.35,z:l+.05}),n.box(.95,.3,.03,"#fff7e0",{x:.35,y:.75,z:l+.21,bucket:"glow"})):r==="bar"?(Rn(n,-.75,Kt-.38,a-.12,"#d7262e",.75),Rn(n,.75,Kt-.38,a-.12,"#f4efe6",.75),Jm(n,0,Kt-.5,a-Mn+.06,s-.8,_t(i,["#1f2a44","#5a1f1f","#2d2d2d"])),n.cyl(.16,.16,.42,10,"#7a4f2e",{x:.9,z:a-.35}),n.box(.5,.05,.5,"#5c3d24",{x:.9,y:.42,z:a-.35})):r==="play"?(Yp(n,-.8,l-.05,0,i),Yp(n,-.2,l-.05,0,i),n.box(.5,.9,.06,"#1a1a2e",{x:.75,y:.1,z:l}),n.box(.42,.6,.03,"#7cf7ff",{x:.75,y:.25,z:l+.04,bucket:"neon"})):r==="cafe"&&(Ih(n,-s/2+.35,a-.15,i,3),Qs(n,.6,a-.2,Gs))}function AS(n,t,e,i,s){var c,f;const o=e0[(c=t.look)==null?void 0:c.style]?t.look.style:"tiantian",a=Math.max(1,Math.min(10,((f=t.look)==null?void 0:f.floors)||2)),r=e0[o](n,{w:i,d:s,floors:a,rng:e,shop:t}),l=t.cat==="bar"?_t(e,["#ff4fd8","#5ef0ff","#ff7a45"]):t.cat==="play"?_t(e,["#5ef0ff","#ff4fd8","#a6ff4f"]):null;return yS(n,r.sign,"#2c2f33",l),TS(n,t,r,e,i,s),r.style=o,r.vLen=r.sign.v?r.sign.v.y1-r.sign.v.y0:0,r.labelY=Math.max(r.H,r.sign.v?r.sign.v.y1:0)+.45,r.queue={x:.15,z:s/2+.32},r}const ye=Math.PI,no=8.6,mi=no*Math.cos(ye/6),Ba=Array.from({length:6},(n,t)=>[no*Math.sin(t*ye/3),no*Math.cos(t*ye/3)]),CS=Array.from({length:6},(n,t)=>[Math.sin(ye/6+t*ye/3),Math.cos(ye/6+t*ye/3)]),Bo=9.2,Je={shopZ:-.8,shopW:3,shopD:2.8,shopXs:[-4.65,-1.55,1.55,4.65],road:[.62,2.48],walk:3.05,river:[3.1,5.9],queueZ:.98,slots:{BC:[0,-5.6],BL:[-4.1,-4],BR:[4.1,-4],FL:[-3.3,4.5],FR:[3.3,4.5],FC:[0,6.15]},water:{river:{bed:-.34,level:-.14},sea:{bed:-.42,level:-.17}}},n0=(Je.road[0]+Je.road[1])/2,RS={BC:[-2.4,-7.4,2.4,-3.9],BL:[-5.9,-5.7,-2.3,-2.35],BR:[2.3,-5.7,5.9,-2.35],FL:[-5.1,3,-1.5,6.1],FR:[1.5,3,5.1,6.1],FC:[-1.5,5.3,1.5,7.7]};function PS(n,t,e=0){return CS.every(([i,s])=>i*n+s*t<=mi-e)}function Uh(n,t,e){return n==="river"?e>Je.river[0]-.15&&e<Je.river[1]+.15:n==="sea"?e>3&&.6*t+.8*e>4.45&&t<ql[0]+.15&&e<ql[1]+.15:!1}function Nh(n,t,e){let i=!1;for(let s=0,o=n.length-1;s<n.length;o=s++){const[a,r]=n[s],[l,c]=n[o];r>e!=c>e&&t<(l-a)*(e-r)/(c-r)+a&&(i=!i)}return i}const _a=(n,t,e)=>n.some(i=>Nh(i,t,e));function zh(n){let t=0;for(let e=0;e<n.length;e++){const[i,s]=n[e],[o,a]=n[(e+1)%n.length];t+=i*a-o*s}return t/2}function tg(n,t,e){const i=t[0]-n[0],s=t[1]-n[1],o=Math.hypot(i,s)||1;return[e*s/o,-e*i/o]}function eg(n,t,e){let i=1/0;for(let s=0;s<n.length;s++){const[o,a]=n[s],[r,l]=n[(s+1)%n.length],c=r-o,f=l-a,u=Me(((t-o)*c+(e-a)*f)/(c*c+f*f||1),0,1);i=Math.min(i,Math.hypot(t-o-c*u,e-a-f*u))}return i}function LS(n,t,[e,i],[s,o]){const a=s-e,r=o-i,l=Me(((n-e)*a+(t-i)*r)/(a*a+r*r||1),0,1);return Math.hypot(n-e-a*l,t-i-r*l)}function DS(n,t,e,i){const s=[];for(let o=0;o<n.length;o++){const a=n[o],r=n[(o+1)%n.length],l=t*a[0]+e*a[1]-i,c=t*r[0]+e*r[1]-i;if(l<=0&&s.push(a),l<0&&c>0||l>0&&c<0){const f=l/(l-c);s.push([a[0]+(r[0]-a[0])*f,a[1]+(r[1]-a[1])*f])}}return s.filter((o,a)=>{const r=s[(a+1)%s.length];return Math.abs(o[0]-r[0])+Math.abs(o[1]-r[1])>1e-6})}const i0=(n,t)=>t.reduce((e,i)=>e.length?DS(e,...i):e,n),IS=([n,t,e])=>[-n,-t,-e],kS=n=>n.map((t,e)=>[...n.slice(0,e),IS(t)]);function s0(n,t,e){let i=0,s=1;for(const[o,a,r]of e){const l=o*n[0]+a*n[1]-r,c=o*(t[0]-n[0])+a*(t[1]-n[1]);if(Math.abs(c)<1e-9){if(l>0)return null;continue}const f=-l/c;c>0?s=Math.min(s,f):i=Math.max(i,f)}return s-i>1e-6?[i,s]:null}function US(n,t,e,i){const s=t*t+e*e,o=[t*i/s,e*i/s],a=[-e,t],r=[];for(let c=0;c<n.length;c++){const f=n[c],u=n[(c+1)%n.length],h=t*f[0]+e*f[1]-i,d=t*u[0]+e*u[1]-i;if(h>=0==d>=0)continue;const g=h/(h-d),v=[f[0]+(u[0]-f[0])*g,f[1]+(u[1]-f[1])*g];r.push(((v[0]-o[0])*a[0]+(v[1]-o[1])*a[1])/s)}r.sort((c,f)=>c-f);const l=[];for(let c=0;c+1<r.length;c+=2)l.push([[o[0]+a[0]*r[c],o[1]+a[1]*r[c]],[o[0]+a[0]*r[c+1],o[1]+a[1]*r[c+1]]]);return l}const gl=(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e],ql=[mi+7,no+6],NS={river:{region:[[0,1,Je.river[1]],[0,-1,-3.1]],bank:"#b0a690",bedColor:"#6f8c86"},sea:{region:[[0,-1,-3.1],[-.6,-.8,-4.6],[1,0,ql[0]],[0,1,ql[1]]],bank:"#e2cf9c",bedColor:"#d6c391"}};class zS{constructor(){this.pos=[],this.nor=[],this.col=[]}tri(t,e,i,s,o){const a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],r=[i[0]-t[0],i[1]-t[1],i[2]-t[2]];let l=[a[1]*r[2]-a[2]*r[1],a[2]*r[0]-a[0]*r[2],a[0]*r[1]-a[1]*r[0]];o&&l[0]*o[0]+l[1]*o[1]+l[2]*o[2]<0&&([e,i]=[i,e],l=l.map(u=>-u));const c=Math.hypot(...l)||1,f=new Vt(s);for(const u of[t,e,i])this.pos.push(u[0],u[1],u[2]),this.nor.push(l[0]/c,l[1]/c,l[2]/c),this.col.push(f.r,f.g,f.b)}quad(t,e,i,s,o,a){this.tri(t,e,i,o,a),this.tri(t,i,s,o,a)}fan(t,e,i,s=OS){for(let o=1;o<t.length-1;o++)this.tri([t[0][0],e,t[0][1]],[t[o][0],e,t[o][1]],[t[o+1][0],e,t[o+1][1]],i,s)}geometry(){const t=new xe;return t.setAttribute("position",new se(this.pos,3)),t.setAttribute("normal",new se(this.nor,3)),t.setAttribute("color",new se(this.col,3)),t}}const OS=[0,1,0],FS=[0,-1,0],o0=["#8a7461","#776656","#66594c","#574d44","#4a423b"];function $S(n,t,e){let i=1/0,s=-1/0,o=1/0,a=-1/0;for(const[h,d]of t)i=Math.min(i,h),s=Math.max(s,h),o=Math.min(o,d),a=Math.max(a,d);const r=Math.max(1.2,Math.max(s-i,a-o)/16),l=[];for(let h=i+r/2;h<s;h+=r)for(let d=o+r/2;d<a;d+=r)Nh(t,h,d)&&l.push([h,d,eg(t,h,d)]);l.sort((h,d)=>d[2]-h[2]);const c=[];for(const h of l){if(c.length>=7)break;const d=Math.min(h[2]*.95,9);if(d<.8)break;c.some(g=>Math.hypot(g[0]-h[0],g[1]-h[1])<(g[2]+d)*.75)||c.push([h[0],h[1],d])}const f=7,u=-2.2+.02;for(const[h,d,g]of c){const v=1.2+g*1.05,m=[[u,g],[u-v*.35,g*.72],[u-v*.7,g*.4]],p=m.map(([y,P],E)=>Array.from({length:f},(T,A)=>{const w=(A+E%2*.5)/f*ye*2,S=E===0?P:P*(.82+e()*.3);return[h+Math.sin(w)*S,E===0?y:y+(e()-.5)*.5,d+Math.cos(w)*S]}));for(let y=0;y<m.length-1;y++)for(let P=0;P<f;P++){const E=p[y][P],T=p[y][(P+1)%f],A=p[y+1][(P+1)%f],w=p[y+1][P],S=y===0&&e()<.22?_t(e,["#6f8a4f","#7d9655","#647f48"]):o0[y+1];n.quad(E,T,A,w,S,[(E[0]+T[0])/2-h,-.3,(E[2]+T[2])/2-d])}const _=[h+(e()-.5)*.6,u-v,d+(e()-.5)*.6],x=p[p.length-1];for(let y=0;y<f;y++)n.tri(x[y],x[(y+1)%f],_,o0[4],[x[y][0]-h,-.6,x[y][2]-d])}}function ng(n,t,e,i){const s=new zS,o=Oe(t,-.1),a="#9b7653",r="#86664a",l="#755a42",c=NS[i],f=i?Je.water[i]:null,u=c==null?void 0:c.region,h=u?kS(u):null,d=[],g=[];for(const m of n){const p=zh(m)>0?1:-1,_=jo.triangulateShape(m.map(([x,y])=>new Ct(x,y)),[]);for(const[x,y,P]of _){const E=[m[x],m[y],m[P]];if(s.fan(E,-2.2,"#5d5046",FS),!u){s.fan(E,0,t);continue}const T=i0(E,u);T.length>=3&&(s.fan(T,f.bed,c.bedColor),d.push(T));for(const A of h){const w=i0(E,A);w.length>=3&&s.fan(w,0,t)}}for(let x=0;x<m.length;x++){const y=m[x],P=m[(x+1)%m.length],E=tg(y,P,p),T=[E[0],0,E[1]],A=u?s0(y,P,u):null,w=A?[[0,A[0],!1],[A[0],A[1],!0],[A[1],1,!1]].filter(([S,L])=>L-S>1e-6):[[0,1,!1]];for(const[S,L,H]of w){const B=gl(y,P,S),O=gl(y,P,L),F=H?[[-.6,f.bed,a]]:[[-.14,0,o],[-.6,-.14,a]];F.push([-1.35,-.6,r],[-2.2,-1.35,l]);for(const[N,W,U]of F)s.quad([B[0],N,B[1]],[O[0],N,O[1]],[O[0],W,O[1]],[B[0],W,B[1]],U,T);H&&g.push({P:B,Q:O,n:E})}}u&&u.forEach(([x,y,P],E)=>{const T=u.filter((A,w)=>w!==E);for(const[A,w]of US(m,x,y,P)){const S=s0(A,w,T);if(!S)continue;const L=gl(A,w,S[0]),H=gl(A,w,S[1]);s.quad([L[0],f.bed,L[1]],[H[0],f.bed,H[1]],[H[0],0,H[1]],[L[0],0,L[1]],c.bank,[-x,0,-y])}}),$S(s,m,e)}const v=u?{kind:i,tris:d,level:f.level,edges:g}:null;return{geo:s.geometry(),water:v}}function yf(n,t){const e=n[0],i=zh(e)>0?1:-1;let s=0;const o=e.map((u,h)=>{const d=e[(h+1)%e.length],g=Math.hypot(d[0]-u[0],d[1]-u[1]);return s+=g,g});let a=t()*s,r=0;for(;r<e.length-1&&a>o[r];)a-=o[r++];const l=e[r],c=e[(r+1)%e.length],f=Me(a/(o[r]||1),.05,.95);return{x:l[0]+(c[0]-l[0])*f,z:l[1]+(c[1]-l[1])*f,n:tg(l,c,i)}}function ig(n,t,e,i,s=1){const o=-2.1500000000000004;for(let a=0;a<Math.round(10*s);a++){const r=yf(t,e),l=.8+e()*2.4,c=r.x-r.n[0]*.25,f=r.z-r.n[1]*.25;n.rod([c,o,f],[c-r.n[0]*.4+(e()-.5)*.4,o-l,f-r.n[1]*.4+(e()-.5)*.4],.05,_t(e,["#5b4632","#4e3d2c","#6a5440"]))}for(let a=0;a<Math.round(16*s);a++){const r=yf(t,e);if(i&&Uh(i.kind,r.x,r.z))continue;const l=2+Math.floor(e()*4),c=r.x+r.n[0]*.06,f=r.z+r.n[1]*.06;for(let u=0;u<l;u++)n.ball(.13+e()*.08,_t(e,he.leaf),{x:c+(e()-.5)*.12,y:-.1-u*.27,z:f+(e()-.5)*.12,sy:1.25})}for(let a=0;a<3;a++){const r=yf(t,e),l=1.6+e()*2.2,c=r.x+r.n[0]*l,f=r.z+r.n[1]*l;if(_a(t,c,f))continue;const u=-3.6-e()*3.6,h=.35+e()*.45;n.ball(h,_t(e,["#7a6a58","#8a7461","#66594c"]),{x:c,y:u,z:f,sx:1.25,sy:.85}),n.ball(h*.8,_t(e,he.leaf),{x:c,y:u+h*.62,z:f,sx:1.4,sy:.32})}}const BS={beitou:"hill",wenshan:"hill",xindian:"hill",northcoast:"hill",keelung:"hill",qingpu:"farm",daxi:"farm",tamsui:"town",xinzhuang:"town",neihu:"town",nangang:"town",sanying:"town"},sg=["#ece6da","#ddd6c8","#cfd6dc","#e8d6c2","#c3cbd0","#f2ede2","#d9cfc0"],HS=["#b5523b","#8a8f94","#c46a3c","#6f7a83"],VS=["#b8d47a","#9cc865","#d8cf7a","#a7cf6e","#c9d98a"];function Ia(n,t,e,i,s=1){n.cyl(.05*s,.07*s,.36*s,4,"#6d5a43",{x:t,z:e}),i()<.5?n.cone(.42*s,1.15*s,6,_t(i,he.leaf),{x:t,y:.28*s,z:e}):n.ball(.48*s,_t(i,he.leaf),{x:t,y:.72*s,z:e,sy:.9})}function a0(n,t,e,i,s,o){const a=1+Math.floor(i()*3);for(let r=0;r<a;r++){const l=.55+i()*.7,c=.55+i()*.7,f=(.45+i()*1.3)*s,u=t+(i()-.5)*1,h=e+(i()-.5)*1;n.box(l,f,c,_t(i,sg),{x:u,z:h}),n.box(l*.92,.06,c*.92,"#9aa1a6",{x:u,y:f,z:h}),o&&f>.7&&n.box(l*.66,.07,.02,"#fff1c4",{x:u,y:f*.62,z:h+c/2+.01,bucket:"glow"})}}function _f(n,t,e,i){const s=(i()-.5)*.6;n.at(t,0,e,s,()=>{n.box(.9,.5,.62,_t(i,sg)),n.gable(.98,.32,.7,_t(i,HS),{y:.5})})}function r0(n,t,e,i){const s=Math.round(i()*3)*(ye/2)+(i()-.5)*.3;n.at(t,0,e,s,()=>{const o=_t(i,VS);n.box(1.7,.03,1.15,o);for(let a=0;a<3;a++)n.box(1.65,.035,.05,Oe(o,-.12),{z:-.38+a*.38})})}function GS(n,t,e,i,s){const o=_t(i,["#7fb069","#6fa35c","#8dbb6f","#76a862"]);n.cone(1.5*s,(.9+i()*.9)*s,7,o,{x:t,z:e,ry:i()*ye}),i()<.6&&n.cone(.95*s,(.7+i()*.6)*s,6,Oe(o,-.08),{x:t+(i()-.5)*1.6*s,z:e+(i()-.5)*1.2*s})}function WS(n,t,e,i,s,o,a){const r=t.country||BS[t.id]||"city",l=a?120:210,c=i()*100,f=(v,m)=>Math.sin(v*.19+c)*Math.cos(m*.23-c*.7)+.5*Math.sin((v+m)*.41+c*1.3),u=Me(.7+t.residents*.45,.8,1.5);let h=0;for(const v of e)h+=Math.abs(zh(v));const d=Math.max(r==="city"?1.9:2.2,Math.sqrt(Math.max(1,h-270)/l));let g=0;for(const v of e){let m=1/0,p=-1/0,_=1/0,x=-1/0;for(const[y,P]of v)m=Math.min(m,y),p=Math.max(p,y),_=Math.min(_,P),x=Math.max(x,P);for(let y=m+d/2;y<p;y+=d)for(let P=_+d/2;P<x;P+=d){if(g>=l)return;const E=y+(i()-.5)*d*.7,T=P+(i()-.5)*d*.7;if(Math.hypot(E,T)<Bo+.8||!Nh(v,E,T)||Uh(s,E,T))continue;const A=eg(v,E,T);if(A<.75||o.some(([L,H])=>LS(E,T,L,H)<1.5))continue;g++;const w=f(E,T),S=i();if(r==="city")w>-.55?a0(n,E,T,i,u*(A>4?1.15:.9),S<.7):S<.6?Ia(n,E,T,i,.9+i()*.3):Zm(n,E,T,i,1.4);else if(r==="town")w>.35?a0(n,E,T,i,.75,S<.5):w>-.3?(S<.55?_f:Ia)(n,E,T,i,1):S<.6?r0(n,E,T,i):Ia(n,E,T,i,1.1);else if(r==="hill"){const L=Me(A/3,.7,1.6);w>.25&&A>2.2&&Math.hypot(E,T)>Bo+2.6*L?GS(n,E,T,i,L):w>-.45||S<.5?Ia(n,E,T,i,.9+i()*.5):_f(n,E,T,i)}else w>.15?r0(n,E,T,i):w>-.25&&S<.35?n.cylC(.55+i()*.45,.03,10,"#7fb3c9",{x:E,y:.02,z:T}):S<.45?_f(n,E,T,i):Ia(n,E,T,i,1)}}}function XS(n,t,e,i){const[s,o]=Je.road,a=2*mi;n.box(a,.012,3.12,t.pave,{z:-.94}),n.box(a,.024,o-s,"#5c6066",{z:(s+o)/2});for(let f=0;f<3;f++)n.box(.4+e()*.6,.027,.3+e()*.4,_t(e,["#53575d","#676b71"]),{x:(e()-.5)*a*.8,z:s+.35+e()*(o-s-.7)});n.box(a,.03,.05,"#d1352e",{z:s+.07}),n.box(a,.03,.05,"#e5bf35",{z:o-.07});const r=(o+Je.walk)/2;n.box(a,.08,Je.walk-o,t.pave,{z:r}),n.box(a,.085,.06,"#c9c2b4",{z:o+.03}),sS(n,0,s,o,.95);for(const f of[-6.3,-2.2,2.3,6.3])eS(n,f,r+.05,0);const l=[-4.3,.9,4.4];for(const f of l)nS(n,f,r+.12);for(let f=0;f<l.length-1;f++)$a(n,[l[f],2.38,r+.12],[l[f+1],2.38,r+.12],.2),$a(n,[l[f]+.25,2.18,r+.12],[l[f+1]+.25,2.18,r+.12],.27);for(const f of l)$a(n,[f,2.32,r+.12],[f+(e()-.5)*1.8,1.6,.6],.22),e()<.6&&$a(n,[f+.3,2.16,r+.12],[f+(e()-.5)*2.4,1.5,.6],.18);for(const f of[-5.3,-1,3.4])on(n,f,r+.05,e,"round",.72);const c=Me(.3+t.residents*.28,.35,.8);ml(n,-6.9,-.9,o-.3,e,c,ye),ml(n,.9,6.9,o-.3,e,c,ye),ml(n,-7,-6.35,s+.33,e,.9,0),ml(n,6.35,7,s+.33,e,.9,0);for(const[f,u]of[[-1,i.left],[1,i.right]]){if(u)continue;const h=f*(mi-.22);for(let d=0;d<6;d++)n.box(.08,.3,.3,d%2?"#f4f4f0":"#d7262e",{x:h,y:.2,z:s+.16+d*.31});for(const d of[s+.1,o-.1])n.box(.06,.55,.06,"#59606a",{x:h,z:d})}}function jS(n){if(n<=4)return{w:Je.shopW,xs:n===4?Je.shopXs:Array.from({length:n},(e,i)=>(i-(n-1)/2)*3.1)};const t=Math.min(3.1,13.8/n);return{w:t-.1,xs:Array.from({length:n},(e,i)=>(i-(n-1)/2)*t)}}function qS(n,t){const{w:e,xs:i}=jS(t.length);return t.map((s,o)=>{const a=i[o],r=Je.shopZ,l=Tn(xi(s.id)),c=n.marks.length;let f;n.at(a,0,r,0,()=>{f=AS(n,s,l,e,Je.shopD)});for(let h=c;h<n.marks.length;h++)n.marks[h].shop==null&&(n.marks[h].shop=s.id);const u=a<0?-1:1;return{shop:s,index:o,x:a,z:r,w:e,spec:f,queue:{x:a+f.queue.x,z:Je.queueZ,dir:u}}})}function bf(n,t,e,i,s){const[o,a]=Je.slots[e];switch(t){case"apartments":{const r=Me(Math.round(3+s()*2+i.residents),3,7);Zp(n,o-.85,a,1.6,2,r,s),Zp(n,o+.85,a+.12,1.6,2,Me(r+Math.round(s()*2-1),3,7),s);break}case"houses":oS(n,o,a+.2,3.3,1.7,4,s);break;case"park":uS(n,o,a,3.2,2.6,s);break;case"lot":fS(n,o,a,3,2.1,s),on(n,o+1.7,a-.9,s,"round",.8);break;case"conv":n.box(3.1,.03,2.9,i.pave,{x:o,z:a}),lS(n,o,a-.5,0,s);break;case"shrine":n.box(2.6,.03,2,i.pave,{x:o,z:a}),rS(n,o-.55,a-.2,0,s);break;case"templeSmall":zu(n,o,a,0,s,.82);break;case"mrt":n.box(3.1,.03,2.7,i.pave,{x:o,z:a}),cS(n,o-.75,a-.15,0),Jp(n,o+.85,a+.55,0);for(let r=0;r<4;r++)n.at(o+.35+r*.28,0,a-.65,.25,()=>{n.cylC(.08,.02,8,"#2a2a2a",{z:.14,y:.08,rz:ye/2}),n.cylC(.08,.02,8,"#2a2a2a",{z:-.14,y:.08,rz:ye/2}),n.box(.03,.03,.3,"#f2c14e",{y:.14})});break;case"market":{n.box(3.1,.03,2.6,i.pave,{x:o,z:a});for(let r=0;r<3;r++){const l=o-1+r;Dh(n,l,1,a-.2,.9,.9,_t(s,he.awning));for(const c of[-1,1])n.box(.04,.9,.04,"#888",{x:l+c*.42,z:a+.2});n.box(.8,.45,.55,"#c9b28a",{x:l,z:a-.2});for(let c=0;c<6;c++)n.ball(.07,_t(s,["#e63946","#f4a261","#8ac926","#ffca3a","#6a994e","#ff924c"]),{x:l-.3+c%3*.3,y:.5,z:a-.35+Math.floor(c/3)*.28});n.mark("stand",l,0,a+.55,{ry:ye})}break}case"bus":Jp(n,o-.4,a-.2,0),on(n,o+.9,a-.3,s,"round",.85),Ih(n,o-1.1,a+.5,s,3);break;case"plaza":n.box(2.4,.03,1.8,i.pave,{x:o,z:a}),Qs(n,o-.5,a+.2,ye),Qs(n,o+.5,a+.2,ye),on(n,o,a-.5,s,"round",1);break}}function og(n,t){return t==="river"?n==="FL"||n==="FR"||n==="FC":t==="sea"?n==="FR"||n==="FC":!1}function YS(n,t,e,i,s,o){const a=u=>!i.has(u)&&!og(u,s),r=["FL","FR"].filter(a);e()<.5&&r.reverse();const l=["BL","BR","BC"].filter(a),c=[];t.stations.length&&c.push("mrt"),c.push("conv"),t.residents>=1.2&&c.push("market");for(const u of r){const h=c.shift()||_t(e,["park","lot","park"]);i.set(u,h),bf(n,h,u,t,e)}let f=!1;if(a("FC")){const u=o?_t(e,["bus","plaza"]):"shrine";f=u==="shrine",i.set("FC",u),bf(n,u,"FC",t,e)}for(const u of l){let h;!o&&!f?(h="templeSmall",f=!0):c.length&&c[0]!=="market"?h=c.shift():h=t.residents>=1?_t(e,["apartments","apartments","houses"]):_t(e,["houses","park","apartments"]),i.set(u,h),bf(n,h,u,t,e)}}function ag(n,t,e,i,s=["round"],o=[Ba]){const a=[],r=[...e.keys()].map(c=>RS[c]),l=(c,f)=>!PS(c,f,.5)||!_a(o,c,f)||f>-2.55&&f<3.15||Uh(i,c,f)||r.some(([u,h,d,g])=>c>u-.2&&c<d+.2&&f>h-.2&&f<g+.2)?!1:a.every(([u,h])=>Math.hypot(u-c,h-f)>.85);for(let c=0;c<160&&a.length<26;c++){const f=(t()*2-1)*mi,u=(t()*2-1)*no;if(!l(f,u))continue;a.push([f,u]);const h=t();if(h<.45)on(n,f,u,t,_t(t,s),.8+t()*.45);else if(h<.75)Zm(n,f,u,t,.9+t()*.6);else{const d=_t(t,["#ff8fab","#ffd166","#ffffff","#f4a261","#cdb4db"]);for(let g=0;g<5;g++)n.ball(.045,d,{x:f+(t()-.5)*.5,y:.05,z:u+(t()-.5)*.5})}}}function KS(n,t){const e=t.find(a=>a.type==="gondolaBase"),i=t.find(a=>a.type==="gondolaTop");if(!e||!i)return null;const s=new D(e.pos.x,4.7,e.pos.z),o=new D(i.pos.x,i.pos.y+1.9,i.pos.z);n.box(.16,s.y-e.pos.y,.16,"#9aa0a6",{x:s.x,y:e.pos.y,z:s.z}),n.box(.16,o.y-i.pos.y,.16,"#9aa0a6",{x:o.x,y:i.pos.y,z:o.z});for(const a of[s,o])n.box(.6,.08,.12,"#7d848b",{x:a.x,y:a.y-.05,z:a.z});for(const a of[-.22,.22]){let r=null;for(let l=0;l<=10;l++){const c=l/10,f=[s.x+(o.x-s.x)*c+a,s.y+(o.y-s.y)*c-Math.sin(c*ye)*.35,s.z+(o.z-s.z)*c];r&&n.rod(r,f,.025,"#3a3d42"),r=f}}return{a:s,b:o,sag:.35}}const rg=new En({visible:!1}),ZS=new Cs(1,1,.04);let vl=null;function JS(){if(vl)return vl;const n=document.createElement("canvas");n.width=16,n.height=64;const t=n.getContext("2d");for(let i=0;i<64;i+=8)t.fillStyle="#c4c9ce",t.fillRect(0,i,16,5),t.fillStyle="#8e959b",t.fillRect(0,i+5,16,3);const e=new ga(n);return e.colorSpace=un,e.wrapS=Ka,e.wrapT=Ka,e.repeat.set(1,3),vl=new nr({map:e,roughness:.55,metalness:.35}),vl}const l0=new ce;function lg(n){const t=Math.max(.002,n.k);l0.makeScale(n.w,n.h*t,1).setPosition(n.x,n.top-n.h*t/2,n.z),n.inst.setMatrixAt(n.index,l0),n.inst.instanceMatrix.needsUpdate=!0}function cg(n,t){for(const e of["solid","glow","neon"]){if(!t[e])continue;const i=new pe(t[e],Ln[e]);i.castShadow=e==="solid",i.receiveShadow=e==="solid",i.matrixAutoUpdate=!1,i.updateMatrix(),n.add(i)}}function QS(n,t){const e=[];for(const h of t.tris)for(let d=1;d<h.length-1;d++){const[g,v,m]=[h[0],h[d],h[d+1]],p=(v[1]-g[1])*(m[0]-g[0])-(v[0]-g[0])*(m[1]-g[1])>0;for(const _ of p?[g,v,m]:[g,m,v])e.push(_[0],t.level,_[1])}const i=new xe;i.setAttribute("position",new se(e,3)),i.computeVertexNormals();const s=new pe(i,jp.surface);s.renderOrder=1,n.add(s);const o=[],a=[],r=[],l=7.5,c=5;for(const{P:h,Q:d,n:g}of t.edges){const v=Math.hypot(d[0]-h[0],d[1]-h[1]),m=o.length/3;for(let p=0;p<=c;p++){const _=p/c,x=.05+.9*_*_,y=t.level+.02-l*_;for(const[P,E]of[[h,0],[d,v]])o.push(P[0]+g[0]*x,y,P[1]+g[1]*x),a.push(E,_)}for(let p=0;p<c;p++){const _=m+p*2;r.push(_,_+1,_+3,_,_+3,_+2)}}if(!o.length)return;const f=new xe;f.setAttribute("position",new se(o,3)),f.setAttribute("uv",new se(a,2)),f.setIndex(r);const u=new pe(f,jp.fall);u.renderOrder=2,n.add(u)}function tw(n,t,e,i){const s=new Ri(ZS,JS(),Math.max(1,t.length));s.frustumCulled=!1,n.add(s);const o=[];return{shops:t.map((r,l)=>{const{canvas:c,vPx:f}=gS(r.shop,r.spec.vLen,i.mobile?.75:1),u=xS(c,i.aniso||4),h=new pe(vS(r.spec.sign,f,c.width),u);h.position.set(r.x,0,r.z),n.add(h);const d=r.spec.H+.4,g=new pe(new Cs(r.w,d,Je.shopD+.4),rg);g.position.set(r.x,d/2,r.z+.2),g.userData={kind:"shop",id:r.shop.id},n.add(g),o.push(g);const v=r.spec.front,m={inst:s,index:l,x:r.x+v.x,top:v.y,w:v.w,h:v.h,z:r.z+v.z,k:1,target:1};return lg(m),{...r,island:e,sign:h,signMat:u,proxy:g,shutter:m,anchor:new D(r.x,r.spec.labelY,r.z+.5)}}),pickables:o}}function fg(n,t,e){const i=new Eh(e.map(o=>new Vm(o.map(([a,r])=>new Ct(a,-r)))));i.rotateX(-ye/2);const s=new pe(i,rg);return s.position.y=.3,s.userData={kind:"island",id:t},n.add(s),s}function ew(n,t,e={}){const i=Tn(xi(n.id)),s=new Jn,o=n.landmarks.filter(T=>Vs[T]),a=o.map(T=>Vs[T].water).find(T=>T==="river"||T==="sea")||null,r=qa[n.id].parts,l=ng(r,n.ground,i,a);s.parts.solid.push(l.geo);const c=Math.sqrt(qa[n.id].area/250);ig(s,r,i,l.water,Me(c,1,5)),XS(s,n,i,e.ends||{});const f=qS(s,t),u=new Map;for(const T of o){const A=Vs[T],w=A.slots.find(H=>!u.has(H)&&(A.water?!0:!og(H,a)));if(!w)continue;u.set(w,T);const[S,L]=Je.slots[w];if(s.at(S,0,L,0,()=>A.build(s,{rng:i,slot:w,island:n})),A.extra&&!u.has(A.extra.slot)){u.set(A.extra.slot,A.extra.build);const[H,B]=Je.slots[A.extra.slot];s.at(H,0,B,0,()=>Vs[A.extra.build].build(s,{rng:i,slot:A.extra.slot,island:n}))}}const h=o.some(T=>T==="temple"||T==="longshanTemple");YS(s,n,i,u,a,h),a==="sea"&&(s.mark("boat",1.9,0,6.6,{ry:.5,range:.5,fishing:!0}),s.mark("boat",5.4,0,3.9,{ry:-.9,range:.4,fishing:!0}));const d=KS(s,s.marks),g=["northcoast","xindian","wenshan","beitou"].includes(n.id)?["round","cone","cone"]:["round","round","cone"];ag(s,i,u,a,g,r);const[v,m]=Hf(n.id),p=ug().map(([T,A])=>[[T[0]-v,T[1]-m],[A[0]-v,A[1]-m]]);WS(s,n,r,i,a,p,e.mobile);const _=s.build(),x=new We;x.position.set(v,0,m),x.name=n.id,cg(x,_),l.water&&QS(x,l.water);const{shops:y,pickables:P}=tw(x,f,n.id,e),E=fg(x,n.id,r);return{id:n.id,data:n,parts:r,group:x,shops:y,marks:_.marks,water:l.water,waterKind:a,gondola:d,slots:u,anchor:new D(0,7.4,-1.2),pickables:[...P,E]}}function nw(n,t,e,i,s,o){n.at(t,0,e,i,()=>{n.box(1.7,1,.95,s,{y:.22}),n.box(.62,.72,.95,Oe(s,-.12),{x:1.16,y:.22}),n.box(.5,.3,.97,"#2a3340",{x:1.2,y:.62}),n.box(1.2,.45,.03,"#fff1c4",{x:-.15,y:.62,z:.48,bucket:"glow"}),n.box(1.3,.05,.2,"#c3c9ce",{x:-.15,y:.6,z:.57}),Dh(n,-.15,1.18,.66,1.4,.4,_t(o,he.awning));for(const[a,r]of[[-.55,1],[.95,1],[-.55,-1],[.95,-1]])n.cylC(.15,.1,10,"#1e1e1e",{x:a,y:.15,z:r*.46,rz:ye/2});n.box(.05,.35,.3,"#2b2b2b",{x:-1,y:.2,z:.75}),n.mark("halo",-.15,.85,.65,{color:"#ffd27a",size:1.8}),n.mark("steam",-.5,1.3,.1,{}),n.mark("pool",-.15,.03,1,{r:1.2,color:"#ffcf7a"});for(let a=0;a<3;a++)n.mark("stand",-.6+a*.4,0,.95+a%2*.15,{ry:ye})})}const Mf={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]]};function c0(n,t,e,i,s,o){n.at(t,0,e,i,()=>{n.box(s,s,s,"#fbfaf7");const a=s*.27,r=s*.085,l=c=>c===1||c===4?"#d7262e":"#1f1f1f";for(const[c,f]of Mf[o.top])n.cylC(Sf(o.top,r),.02,10,l(o.top),{x:c*a,y:s+.005,z:f*a});for(const[c,f]of Mf[o.front])n.cylC(Sf(o.front,r),.02,10,l(o.front),{x:c*a,y:s/2+f*a,z:s/2+.005,rx:ye/2});for(const[c,f]of Mf[o.right])n.cylC(Sf(o.right,r),.02,10,l(o.right),{x:s/2+.005,y:s/2+f*a,z:c*a,rz:ye/2})})}const Sf=(n,t)=>n===1?t*1.8:t;function iw(n,t){const e=new D(4.2,3.55,-3.7),i=2.55,s=12,o=new Jn;for(const v of[-.24,.24]){for(let m=0;m<36;m++){const p=m/36*ye*2,_=(m+1)/36*ye*2;o.rod([Math.cos(p)*i,Math.sin(p)*i,v],[Math.cos(_)*i,Math.sin(_)*i,v],.07,"#f4f4f4")}for(let m=0;m<s;m++){const p=m/s*ye*2;o.rod([0,0,v],[Math.cos(p)*i,Math.sin(p)*i,v],.035,"#dfe3e8")}}const a=["#ff5fa2","#5ef0ff","#ffd23f","#a6ff4f","#ff8a3d","#b388ff"];for(let v=0;v<s*2;v++){const m=v/(s*2)*ye*2;o.ball(.075,a[v%a.length],{x:Math.cos(m)*i,y:Math.sin(m)*i,z:.3,bucket:"neon"}),o.ball(.05,a[(v+2)%a.length],{x:Math.cos(m)*i*.55,y:Math.sin(m)*i*.55,z:.28,bucket:"neon"})}o.cylC(.34,.66,12,"#c9ced3",{rx:ye/2}),o.cylC(.2,.7,12,"#ff5fa2",{rx:ye/2,bucket:"neon"});const r=o.build(),l=new We;l.position.copy(e);for(const v of["solid","neon"])r[v]&&l.add(new pe(r[v],Ln[v]));n.add(l);const c=new Jn;c.box(.46,.36,.4,"#ffffff",{y:-.42}),c.cone(.3,.14,8,"#ffffff",{y:-.06}),c.box(.03,.12,.03,"#bbbbbb",{y:-.06});const f=new Jn;f.box(.48,.16,.42,"#fff1c4",{y:-.3,bucket:"glow"});const u=new Ri(c.build().solid,Ln.solid,s),h=new Ri(f.build().glow,Ln.glow,s),d=["#ff6b6b","#ffd166","#06d6a0","#4cc9f0","#f72585","#b5179e"],g=new Vt;for(let v=0;v<s;v++)u.setColorAt(v,g.set(d[v%d.length]));for(const v of[u,h])v.frustumCulled=!1,n.add(v);return{wheel:l,body:u,win:h,hub:e,RW:i,n:s,angle:t()*ye}}function sw(n){const t=document.createElement("canvas");t.width=512,t.height=256;const e=new ga(t);e.colorSpace=un;const i=new En({map:e}),s=new pe(new fo(3.6,1.8),i);s.position.set(0,1.62,-6.05),n.add(s);function o(a,r="🎪"){const l=t.getContext("2d"),c=l.createLinearGradient(0,0,512,256);c.addColorStop(0,a.c1||"#ff5fa2"),c.addColorStop(1,a.c2||"#5e60ce"),l.fillStyle=c,l.fillRect(0,0,512,256),l.fillStyle="rgba(255,255,255,0.08)";for(let f=0;f<512;f+=8)l.fillRect(f,0,2,256);l.textAlign="center",l.textBaseline="middle",l.fillStyle="#fff",l.font='72px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif',l.fillText(r,256,70),l.font='900 76px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif',l.shadowColor="rgba(0,0,0,0.35)",l.shadowOffsetY=4,l.fillText(a.name,256,150),l.shadowColor="transparent",l.font='700 30px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif',l.fillText(a.tagline,256,214),l.fillStyle="#ff3b30",l.beginPath(),l.arc(30,28,9,0,ye*2),l.fill(),l.fillStyle="#fff",l.font="800 20px sans-serif",l.textAlign="left",l.fillText("LIVE",46,29),e.needsUpdate=!0}return{mesh:s,draw:o}}function ow(n={}){const t=Tn(xi("event-island")),e="#a3d48b",i="#f1e4cb",s=new Jn,o=ng([Ba],e,t,null);s.parts.solid.push(o.geo),ig(s,[Ba],t,null),s.box(2*mi,.014,7.6,i,{z:.6});for(let _=-10;_<=10;_++)for(let x=-5;x<=5;x++){if((_+x)%2!==0)continue;const y=_*.7,P=.6+x*.7;Math.abs(y)>mi-.4||s.box(.68,.018,.68,(_*7+x*3)%5===0?"#ffd6a5":"#f7d9b6",{x:y,z:P})}s.box(4.6,.5,2.3,"#3b3a4a",{z:-5.25}),s.box(4.62,.06,.06,"#ff5fa2",{y:.47,z:-4.1,bucket:"neon"});for(const _ of[-1,1])s.box(.2,3.3,.2,"#c0c4c8",{x:_*2.2,z:-6.1}),s.box(.2,3.3,.2,"#c0c4c8",{x:_*2.2,z:-4.5}),s.box(.5,.9,.45,"#26262e",{x:_*2.65,y:.5,z:-4.6});s.box(4.6,.2,.2,"#c0c4c8",{y:3.3,z:-6.1}),s.box(4.6,.2,.2,"#c0c4c8",{y:3.3,z:-4.5}),s.box(3.8,2,.12,"#15151c",{y:.62,z:-6.15});const a=["#ff5fa2","#5ef0ff","#ffd23f","#a6ff4f","#b388ff"];for(let _=0;_<5;_++){const x=-1.8+_*.9;s.box(.22,.22,.26,"#222",{x,y:3.05,z:-4.5}),s.box(.16,.16,.04,a[_],{x,y:3.08,z:-4.36,bucket:"neon"}),s.mark("halo",x,3.15,-4.3,{color:a[_],size:2})}for(let _=0;_<14;_++)s.mark("stand",-2.2+_%7*.72+(t()-.5)*.2,0,-3.5+Math.floor(_/7)*.55,{ry:ye,fan:!0});const r=[4.2,3.55,-3.7];s.box(2.6,.12,1.6,"#c9c2b4",{x:r[0],z:r[2]});for(const _ of[-1,1])for(const x of[-.42,.42])s.rod([r[0],r[1],r[2]+x],[r[0]+_*1.45,.1,r[2]+x*1.6],.12,"#e9ecef");s.box(.7,.6,.5,"#ff6b6b",{x:r[0]+1,z:r[2]+1}),s.box(.6,.25,.03,"#fff1c4",{x:r[0]+1,y:.3,z:r[2]+1.26,bucket:"glow"});for(let _=0;_<4;_++)s.mark("stand",r[0]-.6+_*.35,.12,r[2]+.95,{ry:ye});s.box(2.4,.2,1.8,"#d9cfbd",{x:-4.2,z:-3.6}),c0(s,-4.75,-3.7,.25,1.15,{top:3,front:2,right:6}),c0(s,-3.45,-3.45,-.35,1.15,{top:4,front:1,right:5});const l=["#ff9f1c","#2ec4b6","#e71d36","#9b5de5"];[-5.3,-1.8,1.8,5.3].forEach((_,x)=>nw(s,_,-.6,0,l[x],t));for(let _=0;_<4;_++){const x=-4.5+_*3,y=2.4+_%2*.8;Ci(s,x,y,t,{n:4,round:!0,top:"#f6f1e6"}),s.cyl(.02,.02,1.25,4,"#777",{x,z:y}),s.cone(.75,.28,8,_t(t,["#ff5fa2","#ffd23f","#5ef0ff","#a6ff4f"]),{x,y:1.2,z:y})}const c=[[-6.6,-2.4],[6.6,-2.4],[-6.6,4.4],[6.6,4.4],[0,4.9]];for(const[_,x]of c)s.box(.08,2.7,.08,"#59606a",{x:_,z:x});jn(s,[-6.6,2.6,-2.4],[6.6,2.6,4.4],14,t,{bulbs:!0,sag:.4,colors:["#ffe3a1","#ffb3c7","#a5e8ff","#fff3b0"]}),jn(s,[6.6,2.6,-2.4],[-6.6,2.6,4.4],14,t,{bulbs:!0,sag:.4,colors:["#ffe3a1","#ffb3c7","#a5e8ff","#fff3b0"]}),jn(s,[-6.6,2.6,4.4],[0,2.6,4.9],7,t,{sag:.25,s:.55}),jn(s,[0,2.6,4.9],[6.6,2.6,4.4],7,t,{sag:.25,s:.55});for(const _ of[-1,1])s.box(.3,2.2,.3,"#ff5fa2",{x:_*1.5,z:6.6});for(let _=0;_<=12;_++){const x=_/12,y=ye*x;s.ball(.12,["#ffd23f","#ff5fa2","#5ef0ff"][_%3],{x:-Math.cos(y)*1.5,y:2.2+Math.sin(y)*.7,z:6.6,bucket:"neon"})}s.mark("halo",0,2.7,6.7,{color:"#ffd23f",size:3});for(let _=0;_<9;_++){const x=-5.4+(t()-.5)*1.2,y=4.6+(t()-.5)*1,P=1.6+t()*.9;s.rod([x,P-.15,y],[-5.4,.3,4.6],.01,"#dddddd"),s.ball(.2,_t(t,["#ff5fa2","#ffd23f","#5ef0ff","#a6ff4f","#ff8a3d","#b388ff"]),{x,y:P,z:y,sy:1.2})}s.box(.3,.3,.3,"#8b6a4a",{x:-5.4,z:4.6});const f=new Map([["BC","stage"],["BR","wheel"],["BL","dice"],["FL","balloon"],["FR","plaza"],["FC","gate"]]);for(let _=0;_<12;_++)s.mark("stand",-6+t()*12,0,.6+t()*1.2,{ry:t()*ye*2});ag(s,t,f,null,["round","palm"]);const u=s.build(),h=new We,[d,g]=Av();h.position.set(d,0,g),h.name="event",cg(h,u);const v=iw(h,t),m=sw(h),p=fg(h,"event",[Ba]);return{id:"event",data:{id:"event",residents:1,ground:e,pave:i},parts:[Ba],group:h,shops:[],marks:u.marks,water:null,waterKind:null,gondola:null,ferris:v,screen:m,anchor:new D(0,7,-1.2),pickables:[p],event:!0}}let ka=null;function ug(){if(ka)return ka;const n=new Set;ka=[];for(const t of mr)for(let e=0;e<t.path.length-1;e++){const[i,s]=[t.path[e],t.path[e+1]],o=[i,s].sort().join("|");if(n.has(o))continue;n.add(o);const a=Hf(i),r=Hf(s),l=Math.hypot(r[0]-a[0],r[1]-a[1]),c=[(r[0]-a[0])/l,(r[1]-a[1])/l];ka.push([[a[0]+c[0]*Bo,a[1]+c[1]*Bo],[r[0]-c[0]*Bo,r[1]-c[1]*Bo],i,s])}return ka}function f0(n,t){return Ge.some(e=>{const i=qa[e.id];return i&&_a(i.parts,n-i.x,t-i.z)})}const Ul=Math.PI,Hi=1.55;function aw(n,t,e,i){const s=e-t,o=(t+e)/2;n.box(s+.2,.14,1.3,"#f3eadb",{x:o,y:-.14,z:i}),n.box(s+.2,.03,.9,"#c9a27a",{x:o,z:i});const a=["#ffd23f","#ff5fa2","#5ef0ff","#a6ff4f","#ff8a3d","#b388ff"];for(const r of[i-.62,i+.62]){let l=null;for(let c=0;c<=18;c++){const f=c/18,u=[t+s*f,Math.sin(f*Ul)*2.3,r];l&&n.rod(l,u,.12,"#d7262e"),c>0&&c<18&&n.ball(.07,a[c%a.length],{x:u[0],y:u[1]+.1,z:r,bucket:"neon"}),l=u}for(let c=1;c<9;c++){const f=c/9;n.rod([t+s*f,Math.sin(f*Ul)*2.3,r],[t+s*f,0,r],.03,"#f4f4f4")}for(let c=t+.2;c<e;c+=.45)n.box(.04,.3,.04,"#f4f4f4",{x:c,z:r})}for(let r=1;r<6;r++){const l=r/6;n.mark("halo",t+s*l,Math.sin(l*Ul)*2.3+.1,i,{color:a[r%a.length],size:1.6})}}function rw(n){const t=new Jn;for(const s of[-1,0,1])t.box(.36,.34,.94,"#f4f4f2",{z:s}),t.box(.37,.06,.95,n,{y:.08,z:s}),t.box(.37,.1,.8,"#d8ecff",{y:.19,z:s,bucket:"glow"}),t.box(.3,.03,.9,"#c7cbd0",{y:.34,z:s});for(const s of[-1,1])t.box(.3,.14,.02,"#2a3340",{y:.17,z:s*1.48}),t.box(.08,.04,.02,"#fff6d6",{x:.1,y:.07,z:s*1.48,bucket:"neon"}),t.box(.08,.04,.02,"#fff6d6",{x:-.1,y:.07,z:s*1.48,bucket:"neon"});const e=t.build(),i=new We;for(const s of["solid","glow","neon"])e[s]&&i.add(new pe(e[s],Ln[s]));return i}function lw(n,t){const e=new Map(n.map(f=>[f.id,f])),i=new Jn,s=new We,o=e.get(Q0.id);if(o&&t){const f=o.group.position,u=t.group.position,h=Math.hypot(u.x-f.x,u.z-f.z),d=[(u.x-f.x)/h,(u.z-f.z)/h];let g=no;for(;g<h-no&&f0(f.x+d[0]*(g+.2),f.z+d[1]*(g+.2));)g+=.2;i.at(f.x,0,f.z,Math.atan2(-d[1],d[0]),()=>aw(i,g-.6,h-mi+.3,0))}const a=new Map;for(const f of mr)for(let u=0;u<f.path.length-1;u++){const h=[f.path[u],f.path[u+1]].sort().join("|");a.has(h)||a.set(h,[]),a.get(h).push(f)}const r=[];for(const[f,u,h,d]of ug()){if(!e.has(h)||!e.has(d))continue;const g=a.get([h,d].sort().join("|"))||[],v=Math.hypot(u[0]-f[0],u[1]-f[1]),m=[(u[0]-f[0])/v,(u[1]-f[1])/v],p=[-m[1],m[0]],_=Math.atan2(m[0],m[1]),x=g.length*.66,y=Math.floor(v/2.6);for(let P=0;P<=y;P++){const E=v*P/Math.max(1,y),T=f[0]+m[0]*E,A=f[1]+m[1]*E;f0(T,A)&&i.at(T,0,A,_,()=>{i.box(.26,Hi-.4,.26,"#cfcac0"),i.box(x+.2,.16,.42,"#bdb7ac",{y:Hi-.55})})}g.forEach((P,E)=>{const T=(E-(g.length-1)/2)*.66,A=f[0]+p[0]*T,w=f[1]+p[1]*T;i.at(A+m[0]*v*.5,0,w+m[1]*v*.5,_,()=>{i.box(.5,.24,v,"#c9c4bb",{y:Hi-.39}),i.box(.52,.07,v,P.color,{y:Hi-.2});for(const B of[-.12,.12])i.box(.035,.04,v,"#7b7f85",{x:B,y:Hi-.13});for(const B of[-1,1]){const O=B*(v/2-.5);i.box(.62,.9,1,"#d6d1c7",{y:0,z:O}),i.box(.64,.08,1.02,P.color,{y:Hi+.62,z:O}),i.box(.66,.06,1.1,"#e9e4da",{y:Hi+.7,z:O});for(const F of[-.28,.28])i.box(.05,.7,.05,"#9aa0a6",{x:F,y:Hi-.12,z:O})}});const S=rw(P.color);S.visible=!1,s.add(S);const L=Tn(xi(`${h}${d}${P.id}`)),H=3.2+L()*.8;r.push({g:S,sx:A,sz:w,d:m,span:v,ry:_,speed:H,period:v/H+3+L()*6,off:L()*30})})}const l=i.build();for(const f of["solid","glow","neon"]){if(!l[f])continue;const u=new pe(l[f],Ln[f]);u.castShadow=f==="solid",u.receiveShadow=f==="solid",u.matrixAutoUpdate=!1,u.updateMatrix(),s.add(u)}function c(f){for(const u of r){const h=(f+u.off)/u.period,d=Math.floor(h),g=(h-d)*u.period,m=(u.span-1.2)/u.speed;if(g>m){u.g.visible=!1;continue}u.g.visible=!0;let p=.6+g*u.speed,_=u.ry;d%2&&(p=u.span-p,_+=Ul),u.g.position.set(u.sx+u.d[0]*p,Hi,u.sz+u.d[1]*p),u.g.rotation.y=_}}return{object:s,marks:l.marks,update:c}}const Yl=Math.PI,Ho=new Vt,u0=new ce,cw=`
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
}`,fw=`
varying vec3 vColor;
varying float vA;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  float a = exp(-r2 * 3.2) * (1.0 - r2) * vA;
  gl_FragColor = vec4(vColor, a);
  #include <colorspace_fragment>
}`;function hg(n,t={}){const e=Math.max(1,n.length),i=new Float32Array(e*3),s=new Float32Array(e*3),o=new Float32Array(e),a=new Float32Array(e).fill(1);n.forEach((h,d)=>{i.set([h.pos.x,h.pos.y,h.pos.z],d*3),Ho.set(h.color),s.set([Ho.r,Ho.g,Ho.b],d*3),o[d]=h.size});const r=new xe,l=new le(i,3);t.dynamic&&l.setUsage(kn),r.setAttribute("position",l),r.setAttribute("aColor",new le(s,3)),r.setAttribute("aSize",new le(o,1));const c=new le(a,1).setUsage(kn);r.setAttribute("aOn",c);const f=new Be({uniforms:{uTime:_e.uTime,uNight:_e.uNight,uScale:_e.uPointScale,uFade:_e.uFade},vertexShader:cw,fragmentShader:fw,transparent:!0,depthWrite:!1,blending:In}),u=new Rs(r,f);return u.frustumCulled=!1,u.renderOrder=5,{object:u,count:n.length,set(h,d){a[h]=d},commit(){c.needsUpdate=!0},move(h,d,g,v){i[h*3]=d,i[h*3+1]=g,i[h*3+2]=v},commitPos(){l.needsUpdate=!0}}}const uw=`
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
}`,hw=`
varying vec2 vUv;
varying vec3 vCol;
varying float vA;
void main() {
  float r = length(vUv - 0.5) * 2.0;
  float a = pow(max(0.0, 1.0 - r), 1.7) * vA * 0.7;
  if (a < 0.003) discard;
  gl_FragColor = vec4(vCol, a);
  #include <colorspace_fragment>
}`;function dw(n){const t=Math.max(1,n.length),e=new fo(1,1);e.rotateX(-Yl/2);const i=new Gl(new Float32Array(t).fill(1),1).setUsage(kn);e.setAttribute("aOn",i);const s=new Be({uniforms:{uNight:_e.uNight},vertexShader:uw,fragmentShader:hw,transparent:!0,depthWrite:!1,blending:In,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),o=new Ri(e,s,t);return n.forEach((a,r)=>{const l=a.r*2;u0.makeScale(l,1,l).setPosition(a.pos.x,Math.max(a.pos.y,.095),a.pos.z),o.setMatrixAt(r,u0),o.setColorAt(r,Ho.set(a.color))}),n.length||o.setColorAt(0,Ho.set("#000")),o.count=n.length,o.frustumCulled=!1,o.renderOrder=4,{object:o,set(a,r){i.array[a]=r},commit(){i.needsUpdate=!0}}}const pw={steam:0,big:1,smoke:2,incense:3},h0=[5,9,7,4],mw=`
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
}`,gw=`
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
}`;function vw(n){const t=Tn(99),e=[];n.forEach((d,g)=>{const v=pw[d.kind]??0;for(let m=0;m<h0[v];m++)e.push({e:g,k:v,seed:(m+t()*.6)/h0[v],x:d.pos.x,y:d.pos.y,z:d.pos.z})});const i=Math.max(1,e.length),s=new Float32Array(i*3),o=new Float32Array(i),a=new Float32Array(i),r=new Float32Array(i).fill(1),l=new Int32Array(i);e.forEach((d,g)=>{s.set([d.x,d.y,d.z],g*3),o[g]=d.seed,a[g]=d.k,l[g]=d.e});const c=new xe;c.setAttribute("position",new le(s,3)),c.setAttribute("aSeed",new le(o,1)),c.setAttribute("aKind",new le(a,1));const f=new le(r,1).setUsage(kn);c.setAttribute("aOn",f);const u=new Be({uniforms:{uTime:_e.uTime,uScale:_e.uPointScale,uNight:_e.uNight},vertexShader:mw,fragmentShader:gw,transparent:!0,depthWrite:!1}),h=new Rs(c,u);return h.frustumCulled=!1,h.renderOrder=6,{object:h,setEmitter(d,g){for(let v=0;v<e.length;v++)l[v]===d&&(r[v]=g)},commit(){f.needsUpdate=!0}}}const xw=`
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
}`,yw=`
varying float vA;
void main() {
  gl_FragColor = vec4(0.82, 0.88, 0.97, vA);
}`;function _w(n){const t=Tn(7),e=new Float32Array(n*6),i=new Float32Array(n*2);for(let l=0;l<n;l++){const c=(t()-.5)*150,f=t()*64,u=(t()-.5)*150;e.set([c,f,u,c,f,u],l*6),i[l*2+1]=1}const s=new xe;s.setAttribute("position",new le(e,3)),s.setAttribute("aEnd",new le(i,1));const o={value:new D},a=new Be({uniforms:{uTime:_e.uTime,uRain:_e.uRain,uCenter:o},vertexShader:xw,fragmentShader:yw,transparent:!0,depthWrite:!1}),r=new G2(s,a);return r.frustumCulled=!1,r.visible=!1,r.renderOrder=7,{object:r,update(l){o.value.copy(l),r.visible=_e.uRain.value>.01}}}const bw=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,Mw=`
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
}`;function Sw(){const n={uTop:{value:new Vt("#4aa3e8")},uHorizon:{value:new Vt("#bfe3ff")},uBottom:{value:new Vt("#e8f3ff")},uNight:_e.uNight,uTime:_e.uTime},t=new pe(new vc(800,32,16),new Be({uniforms:n,vertexShader:bw,fragmentShader:Mw,side:wn,depthWrite:!1,fog:!1}));return t.frustumCulled=!1,t.renderOrder=-10,{object:t,uniforms:n,update(e){t.position.copy(e.position)}}}const ww=`
#include <fog_pars_vertex>
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vec4 mvPosition = viewMatrix * w;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,Ew=`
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
}`;function Tw(n=-34){const t={...gh.clone(Ut.fog),uTime:_e.uTime,uNight:_e.uNight,uLight:{value:new Vt("#ffffff")},uShade:{value:new Vt("#cfe3f5")},uGlow:{value:new Vt("#ffb36b")},uShadows:{value:Array.from({length:21},()=>new D(0,0,0))}},e=new fo(2400,2400,1,1);e.rotateX(-Yl/2);const i=new pe(e,new Be({uniforms:t,vertexShader:ww,fragmentShader:Ew,fog:!0,depthWrite:!0}));return i.position.y=n,i.renderOrder=-5,{object:i,uniforms:t,y:n,setShadows(s,o){const a=Math.max(.25,o.y);s.forEach((r,l)=>{if(l>=21)return;const c=(r.y-n)/a;t.uShadows.value[l].set(r.x-o.x*c*.6,r.z-o.z*c*.6,11.5)})},update(s){i.position.x=s.position.x,i.position.z=s.position.z}}}function Aw(n=14,t=3){const e=Tn(t),i=new We,s=new Th({color:"#ffffff",emissive:"#ffffff",emissiveIntensity:.18,flatShading:!0}),o=new mc(1,1),a=[];for(let l=0;l<n;l++){const c=[],f=4+Math.floor(e()*4);for(let m=0;m<f;m++){const p=o.clone(),_=1.4+e()*1.6;p.scale(_*1.25,_*.75,_),p.translate((m-f/2)*1.6+e()*.8,e()*.9,(e()-.5)*1.8),c.push(p)}const u=Cw(c),h=new pe(u,s),d=e()*Yl*2,g=e()<.6?-8-e()*14:6+e()*10,v=(g>0?205:190)+e()*40;h.position.y=g,h.scale.setScalar(.9+e()*1.1),h.rotation.y=e()*Yl,i.add(h),a.push({mesh:h,a:d,r:v,speed:.4+e()*.6})}const r=l=>l.mesh.position.set(Math.cos(l.a)*l.r+3,l.mesh.position.y,Math.sin(l.a)*l.r*.72-10);return a.forEach(r),{object:i,material:s,update(l){for(const c of a)c.a+=c.speed/c.r*l,r(c)}}}function Cw(n){let t=0;for(const a of n)t+=a.index?a.index.count:a.attributes.position.count;const e=new Float32Array(t*3),i=new Float32Array(t*3);let s=0;for(const a of n){const r=a.index?a.toNonIndexed():a;e.set(r.attributes.position.array,s*3),i.set(r.attributes.normal.array,s*3),s+=r.attributes.position.count}const o=new xe;return o.setAttribute("position",new le(e,3)),o.setAttribute("normal",new le(i,3)),o}const d0={Su:0,Mo:1,Tu:2,We:3,Th:4,Fr:5,Sa:6},Rw=[1,2,3,4,5,6,0],Nl=["日","一","二","三","四","五","六"],Ws=7*1440,wf=new Map;function Pw(n){const t=new Set;for(const e of n.split(",")){if(e==="PH"||e==="SH")continue;const i=/^(Mo|Tu|We|Th|Fr|Sa|Su)(?:-(Mo|Tu|We|Th|Fr|Sa|Su))?$/.exec(e);if(!i)return null;const s=d0[i[1]],o=i[2]?d0[i[2]]:s;for(let a=s;t.add(a),a!==o;a=(a+1)%7);}return t}function Lw(n){if(n==="off"||n==="closed")return[];const t=[];for(const e of n.split(",")){const i=/^(\d{1,2}):(\d{2})-(\d{1,2}):(\d{2})$/.exec(e);if(!i)return null;const s=+i[1]*60+ +i[2];let o=+i[3]*60+ +i[4];o<=s&&(o+=1440),t.push([s,o])}return t}function Oh(n){if(!n)return null;if(wf.has(n))return wf.get(n);let t=null;const e=n.trim();if(e==="24/7")t=Array.from({length:7},()=>[[0,1440]]);else{t=Array.from({length:7},()=>[]);for(const i of e.split(/\s*(?:;|\|\|)\s*/).filter(Boolean)){const s=/^((?:(?:Mo|Tu|We|Th|Fr|Sa|Su|PH|SH)(?:-(?:Mo|Tu|We|Th|Fr|Sa|Su))?,?)+)?\s*(.*)$/.exec(i.replace(/\s*,\s*/g,",")),o=s[1]?Pw(s[1].replace(/,$/,"")):new Set([0,1,2,3,4,5,6]),a=Lw(s[2].trim()||"00:00-24:00");if(!o||!a){t=null;break}for(const r of o)t[r]=a}}return wf.set(n,t),t}function Fh(n,t){const e=(t%Ws+Ws)%Ws,i=Math.floor(e/1440),s=e%1440;if(n[i].some(([a,r])=>s>=a&&s<r))return!0;const o=(i+6)%7;return n[o].some(([,a])=>a>1440&&s+1440<a)}function Dw(n,t){if(!n)return{open:!1,unknown:!0,opensIn:1/0,label:"時間請洽店家"};const e=(t%Ws+Ws)%Ws;if(Fh(n,e)){let s=e;for(let a=!0;a&&s-e<1440;){a=!1;const r=Math.floor(s%Ws/1440),l=s-s%1440;for(const[c,f]of n[r])s>=l+c&&s<l+f&&(s=l+f,a=!0);for(const[,c]of n[(r+6)%7])c>1440&&s<l+c-1440&&(s=l+c-1440,a=!0)}const o=s-e;return o>=1440?{open:!0,closesIn:o,closing:!1,label:"24 小時營業"}:{open:!0,closesIn:o,closing:o<=30,label:o<=30?`再 ${o} 分打烊`:`營業中・到 ${Kl(s%1440)}`}}let i=1/0;for(let s=0;s<=7;s++){const o=Math.floor(e/1440)+s;for(const[a]of n[o%7])o*1440+a>e&&(i=Math.min(i,o*1440+a-e))}return i===1/0?{open:!1,opensIn:1/0,label:"暫停營業"}:{open:!1,opensIn:i,label:i<=60?`${i} 分後開門`:`休息中・${Iw(e,i)}${Kl((e+i)%1440)} 開`}}function Iw(n,t){const e=Math.floor((n+t)/1440)-Math.floor(n/1440);return e===0?"":e===1?"明天 ":`週${Nl[Math.floor((n+t)/1440)%7]} `}const Kl=n=>n===1440?"24:00":`${String(Math.floor(n/60)%24).padStart(2,"0")}:${String(n%60).padStart(2,"0")}`,dg=(n,t)=>n[t].map(([e,i])=>e===0&&i===1440?"24 小時":`${Kl(e)}–${Kl(i)}`).join("、")||"休息";function $h(n){const t=[];for(const e of Rw){const i=dg(n,e),s=t[t.length-1];s&&s.key===i?s.days.push(e):t.push({key:i,days:[e]})}return t.length===1?t[0].key==="24 小時"?"24 小時":`每天 ${t[0].key}`:t.map(({key:e,days:i})=>`${i.length>2?`週${Nl[i[0]]}至週${Nl[i[i.length-1]]}`:i.map(o=>`週${Nl[o]}`).join("、")} ${e}`).join("；")}const yr=Object.fromEntries(ao.map(n=>[n.id,n])),Zi={};var J0;for(const n of ao)(Zi[J0=n.island]||(Zi[J0]=[])).push(n);const p0=[.42,.3,.16,.08,.06,.12,.3,.52,.58,.5,.55,.78,.9,.72,.6,.6,.66,.84,1,.97,.88,.76,.64,.52];function kw(n){const t=(n%ze+ze)%ze/60,e=Math.floor(t),i=t-e;return p0[e]*(1-i)+p0[(e+1)%24]*i}const Uw=new Set(["nightMarketHall","raoheGate","nightStalls","neon","izakayaLanterns"]);function pg(n,t,e=!1){const i=Zi[n]||[],s=t%ze,o=kw(s);let a=0;for(const u of i)a+=da(u,t);a=i.length?a/i.length:o;const r=Sn[n],l=r?r.residents:1;let c=.42*o+.58*Math.min(1,a*1.35);c*=.72+.28*Math.min(1,l/1.3);const f=s/60;return r&&r.landmarks.some(u=>Uw.has(u))&&(f>=18||f<1)&&(c=Math.min(1,c*1.25)),e&&(c*=.78),Me(c,.03,1)}function Nw(n,t){return mr.some(e=>e.path.includes(n)&&e.path.includes(t))}function zw(n){return mr.filter(t=>t.path.includes(n)).filter((t,e,i)=>i.findIndex(s=>s.name===t.name)===e)}const Ef=new Map;function Mc(n){if(Ef.has(n.id))return Ef.get(n.id);const e=n.queue==="long"||["play","bar","dessert","cafe","hotpot"].includes(n.cat)?2.3:1.35;let i=0;const s=Ge.map(o=>{const a=rc(o,n.island);let r=(.4+o.residents)*Math.exp(-a/e);return a===0?r*=2.2:Nw(o.id,n.island)&&(r*=1.35),r+=.35*(n.voices||[]).filter(l=>l.home===o.id).length,i+=r,{island:o.id,w:r}});for(const o of s)o.w/=i;return s.sort((o,a)=>a.w-o.w),Ef.set(n.id,s),s}function ba(n){const t=n.found||{},e=Object.keys(Ys).reduce((i,s)=>i+(t[s]||0),0)||1;return Object.keys(Ys).map(i=>({ch:i,p:(t[i]||0)/e})).sort((i,s)=>s.p-i.p)}const Tf=new Map;function Ow(n){if(Tf.has(n.id))return Tf.get(n.id);let t=0;for(let i=0;i<7;i++)t+=tm(n,i).reduce((s,o)=>s+o,0);const e=t/168;return Tf.set(n.id,e),e}function zl(n,{mode:t="now",shopId:e=null,islandId:i=null,rain:s=!1,limit:o=48}={}){var c;const a=e?[yr[e]]:i?Zi[i]||[]:ao,r=!!(e||i),l=[];for(const f of a){if(!f)continue;let u=t==="month"?Ow(f)*1.6:da(f,n);if(r&&u<.2&&(u=.2),u<=.02)continue;const h=u*Math.sqrt(f.visits/1e3)*(s&&!((c=f.flags)!=null&&c.rainOK)?.6:1);for(const d of Mc(f)){if(d.island===f.island)continue;const g=h*d.w;g<.004||l.push({from:d.island,to:f.island,shop:f.id,w:g})}}return l.sort((f,u)=>u.w-f.w),l.slice(0,o)}function Fw(n){const t=new Map;for(const i of Zi[n]||[])for(const s of Mc(i))t.set(s.island,(t.get(s.island)||0)+s.w*i.visits);const e=[...t.values()].reduce((i,s)=>i+s,0)||1;return[...t.entries()].map(([i,s])=>({island:i,p:s/e})).sort((i,s)=>s.p-i.p)}function $w(n){const t={};for(const i of Zi[n]||[])for(const{ch:s,p:o}of ba(i))t[s]=(t[s]||0)+o*i.visits;const e=Object.values(t).reduce((i,s)=>i+s,0)||1;return Object.entries(t).map(([i,s])=>({ch:i,p:s/e})).sort((i,s)=>s.p-i.p)}function Bw(n,t=6){return ao.map(e=>({shop:e,c:da(e,n)})).filter(e=>e.c>0).sort((e,i)=>i.c*Math.sqrt(i.shop.visits)-e.c*Math.sqrt(e.shop.visits)).slice(0,t)}const Hw=["阿明","小美","阿宏","佩佩","小胖","阿嬤","志明","春嬌","阿凱","小芸","老王","阿傑","宅宅","小柯","阿珠","嘉嘉","大頭","阿翔","小魚","阿德","奶茶","小安","阿Ben","瑋瑋"],Vw=["","","","剛下班的","騎車的","帶小孩的","一個人的","加班完的","大學生","夜貓子"],m0={snack:["一口接一口停不下來","這攤我從國小吃到現在","老闆記得我要加辣"],noodle:["湯頭喝到見底","麵條Q到會彈","冬天就是要這碗"],rice:["滷汁淋好淋滿","白飯不小心多吃一碗","便當界的天花板"],stirfry:["啤酒先上三手","老闆火力全開","一桌菜吵吵鬧鬧最好吃"],hotpot:["湯底一喝就回不去","冬天的救贖","肉盤直接加點"],breakfast:["阿姨叫我帥哥","蛋餅皮脆到發出聲音","奶茶一定要大冰奶"],cafe:["插座在窗邊那排","拿鐵拉花好可愛","待一個下午剛剛好"],dessert:["芒果給好給滿","吃完整個人涼起來","剉冰山快塌了"],drink:["半糖少冰剛剛好","珍珠今天特別Q","排了一下但值得"],bar:["小酌一杯聊到深夜","調酒師超會聊","下班的靈魂充電站"],play:["玩到忘記時間","輸的請宵夜","這週的紓壓額度用完"]};function g0(n,t=Math.random){const e=ao.map(r=>({s:r,c:da(r,n)})).filter(r=>r.c>.05);if(!e.length)return null;const{s:i}=Oo(e,r=>r.c*Math.sqrt(r.s.visits),t),s=Oo(Mc(i),r=>r.w,t).island,o=Oo(ba(i),r=>r.p,t).ch,a=Oo([1,2,2,3,4,4,5,6],()=>1,t);return{shop:i.id,from:s,via:o,party:a,who:`${_t(t,Vw)}${_t(t,Hw)}`,line:_t(t,m0[i.cat]||m0.snack),mow:n}}function ii(n,t){if(n.place)return{...Dw(n.week,t),crowd:0};const e=Cv(n,t);return{...e,crowd:e.open?da(n,t):0}}const ms=Math.PI,ui=new ce,mg=new D,Zl=new Pi,gg=new Hn,vg=new D,Ha=new Vt,Gi=new ce().makeScale(0,0,0),Gw=["#e74c3c","#3498db","#f1c40f","#2ecc71","#ecf0f1","#ecf0f1","#34495e","#e67e22","#9b59b6","#1abc9c","#f5b7b1","#95a5a6","#ffffff","#ff6b6b","#ffd6a5","#a0c4ff","#cdb4db","#1d3557","#2b2d42","#ef476f"],Ww=["#2b3a55","#1f1f24","#3c4a63","#556070","#8a7a60","#2f4f6f","#5b5b5b","#384d7a","#c2b59b","#1f1f24"],Xw=["#1b1714","#1b1714","#1b1714","#2a1f1a","#3b2a20","#4a3426","#14110f","#6b4a33","#8a5a3c"],jw=["#cfcfcf","#b9b9b9","#e6e6e6","#a8a8a8"],qw=["#f5f5f5","#e63946","#1d3557","#ffb703","#2a9d8f","#ffffff","#ff8fab","#3a3a3a","#8ecae6"],Yw=["#e9f1f5","#e9f1f5","#e9f1f5","#1d3557","#c8102e","#ffd166","#2a9d8f","#3a3a3a","#ff8fab","#8ecae6"],Kw=["#ece8df","#c8102e","#1f4e9c","#2b2b2b","#9fd3c7","#f2c14e","#7d8b99","#ffffff","#e98fa4","#6b8e5a","#d9d9d9"],Jl="#f0c4a0";function xg(n){const t=n.map(([e,i])=>{const s=new Jn;i(s);const o=s.build().solid;return o.setAttribute("aPart",new se(new Float32Array(o.attributes.position.count).fill(e),1)),o});return Ym(t,!1)}const Pn="#ffffff";function Zw(){return xg([[0,n=>{n.box(.19,.2,.11,Pn,{y:.235});for(const t of[-.122,.122])n.box(.05,.17,.06,Pn,{x:t,y:.255})}],[1,n=>{for(const t of[-.045,.045])n.box(.075,.235,.085,Pn,{x:t})}],[2,n=>{n.box(.13,.125,.12,Jl,{y:.44});for(const t of[-.122,.122])n.box(.045,.045,.05,Jl,{x:t,y:.212})}],[3,n=>{n.box(.14,.045,.13,Pn,{y:.555}),n.box(.14,.085,.035,Pn,{y:.475,z:-.05})}]])}function Jw(){return xg([[0,n=>{n.box(.19,.2,.11,Pn,{y:.19});for(const t of[-.122,.122])n.box(.05,.13,.06,Pn,{x:t,y:.25}),n.box(.05,.05,.14,Pn,{x:t,y:.25,z:.08})}],[1,n=>{for(const t of[-.045,.045])n.box(.075,.07,.2,Pn,{x:t,y:.125,z:.07}),n.box(.07,.15,.075,Pn,{x:t,y:-.02,z:.15})}],[2,n=>{n.box(.13,.125,.12,Jl,{y:.395});for(const t of[-.1,.1])n.box(.045,.045,.05,Jl,{x:t,y:.25,z:.15})}],[3,n=>{n.box(.14,.045,.13,Pn,{y:.51}),n.box(.14,.085,.035,Pn,{y:.43,z:-.05})}]])}function Qw(){const n=new Th({vertexColors:!0});return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aPart;
attribute vec3 aShirt;
attribute vec3 aPants;
attribute vec3 aHair;`).replace("#include <color_vertex>",`#include <color_vertex>
  vColor.rgb *= aPart < 0.5 ? aShirt : (aPart < 1.5 ? aPants : (aPart < 2.5 ? vec3(1.0) : aHair));`)},n.customProgramCacheKey=()=>"chiabao-crowd",n}function tE(){const n=new Jn;return n.box(.014,.42,.014,Pn,{x:.07,y:.26}),n.cone(.26,.11,8,Pn,{x:.07,y:.62}),n.build().solid}class v0{constructor(t,e,i){this.max=e,this.shirt=new Float32Array(e*3),this.pants=new Float32Array(e*3),this.hair=new Float32Array(e*3),this.attrs=[["aShirt",this.shirt],["aPants",this.pants],["aHair",this.hair]].map(([s,o])=>{const a=new Gl(o,3);return t.setAttribute(s,a),a}),this.mesh=new Ri(t,Qw(),e),this.mesh.instanceMatrix.setUsage(kn),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0;for(let s=0;s<e;s++)this.mesh.setMatrixAt(s,Gi);this.free=[];for(let s=e-1;s>=0;s--)this.free.push(s);if(this.umb=new Uint8Array(e),i){this.umbMesh=new Ri(tE(),new Th({color:"#ffffff"}),e),this.umbMesh.instanceMatrix.setUsage(kn),this.umbMesh.frustumCulled=!1;const s=Tn(5);for(let o=0;o<e;o++)this.umbMesh.setMatrixAt(o,Gi),this.umbMesh.setColorAt(o,Ha.set(_t(s,Yw)))}this.dirty=!0,this.colorsDirty=!1}alloc(t,e){const i=this.free.pop();if(i===void 0)return-1;const s=_t(e,Gw),o=t==="elder"?_t(e,jw):t==="rider"?_t(e,qw):_t(e,Xw),a=t==="elder"&&e()<.5?_t(e,["#7a7066","#5b5b5b","#3c4a63"]):_t(e,Ww);return Ha.set(s).toArray(this.shirt,i*3),Ha.set(a).toArray(this.pants,i*3),Ha.set(o).toArray(this.hair,i*3),this.colorsDirty=!0,i}release(t){t<0||(this.mesh.setMatrixAt(t,Gi),this.umbMesh&&this.umb[t]&&this.umbMesh.setMatrixAt(t,Gi),this.umb[t]=0,this.free.push(t),this.dirty=!0)}place(t,e,i,s,o,a=1,r=0){Zl.setFromEuler(gg.set(r,o,0,"YXZ")),ui.compose(mg.set(e,i,s),Zl,vg.set(a,a,a)),this.mesh.setMatrixAt(t,ui),this.umbMesh&&this.umbMesh.setMatrixAt(t,this.umb[t]?ui:Gi),this.dirty=!0}placeMatrix(t,e){this.mesh.setMatrixAt(t,e),this.dirty=!0}flush(){if(this.dirty&&(this.mesh.instanceMatrix.needsUpdate=!0,this.umbMesh&&(this.umbMesh.instanceMatrix.needsUpdate=!0),this.dirty=!1),this.colorsDirty){for(const t of this.attrs)t.needsUpdate=!0;this.colorsDirty=!1}}}function eE(n,t,e){if(t<=0)return 0;const i=n.queue==="long"?9:n.queue==="short"?4.5:1.3;let s=Math.round(i*t**1.5);return e&&(s=Math.round(s*.75)),Me(s,0,9)}function nE(n){return n>=5&&n<10?.9:n>=10&&n<12?.6:n>=12&&n<14?.3:n>=14&&n<18?.7:n>=18&&n<21?.35:.02}function iE(n,t){const e=n.shop&&t.crowd.get(n.shop.id)||0;switch(n.kind){case"sit":return n.shop?Me(e*1.25,0,1):t.act*.55*(t.rain?.3:1);case"elder":return nE(t.h)*(t.rain?.45:1);case"elderStand":return(t.h>=5&&t.h<9?.9:.06)*(t.rain?.2:1);case"fan":return t.h>=18&&t.h<22?.95:t.h>=11&&t.h<18?.35:.04;default:return n.shop?Me(e*1.1,0,1):Me(t.act*.95,0,1)*(t.rain?.6:1)}}function sE(n){var o;const t=Tn(xi(`${n.id}:spots`)),{x:e,z:i}=n.group.position,s=[];for(const a of n.shops)for(let r=0;r<9;r++)s.push({kind:"queue",crowd:"stand",shop:a.shop,k:r,x:e+a.queue.x+a.queue.dir*r*.29+(t()-.5)*.05,y:0,z:i+a.queue.z+(t()-.5)*.1,ry:ms+(t()-.5)*.7,s:t()<.1?.74:.94+t()*.12,look:t()<.08?"elder":"person",outdoor:!0,idx:-1});for(const a of n.marks){if(a.type!=="sit"&&a.type!=="stand")continue;const r=a.shop&&((o=n.shops.find(u=>u.shop.id===a.shop))==null?void 0:o.shop)||null,l=a.type==="sit",c=l?a.elder?"elder":"sit":a.fan?"fan":a.elder?"elderStand":"stand",f=c==="elder"||c==="elderStand";s.push({kind:c,crowd:l?"sit":"stand",shop:r,x:e+a.pos.x,y:a.pos.y,z:i+a.pos.z,ry:a.ry+(t()-.5)*.3,s:f?.93:t()<.1?.74:.94+t()*.12,look:f||t()<.08?"elder":"person",outdoor:!l&&!r,thr:t(),idx:-1})}return s}function Af(n){const t=new Jn;n(t);const e=t.build(),i=new We;for(const s of["solid","glow","neon"])e[s]&&i.add(new pe(e[s],Ln[s]));return i}function oE(n){const t=[];for(const e of n){const i=Tn(xi(`${e.id}:props`)),s=e.water?e.water.level:-.14;for(const o of e.marks)if(o.type==="boat"){const a=Af(r=>{o.fishing?(Il.boat(r,0,0,0,i,{hull:"#f4f1ea",stripe:"#1f4e9c",roof:"#2a9d8f"}),r.box(.03,.62,.03,"#d9d9d9",{y:.12,z:.25}),jn(r,[0,.72,-.45],[0,.72,.5],6,i,{bulbs:!0,sag:.06,colors:["#fff6d0","#fff1b8"]})):Il.boat(r,0,0,0,i)});e.group.add(a),t.push({kind:"boat",g:a,x:o.pos.x,z:o.pos.z,ry:o.ry,range:o.range||.5,y:s-.03,ph:i()*10})}else if(o.type==="swan"){const a=Af(r=>Il.swan(r,0,0,0));e.group.add(a),t.push({kind:"swan",g:a,x:o.pos.x,z:o.pos.z,ry:o.ry,range:o.range||.5,y:s-.02,ph:i()*10})}if(e.gondola){const o=["#f6f6f6","#4cc9f0","#f72585","#ffd166","#06d6a0","#f6f6f6"];for(let a=0;a<6;a++){const r=Af(l=>{l.box(.02,.24,.02,"#555",{y:-.24}),l.box(.34,.03,.3,"#e9ecef",{y:-.26}),l.box(.32,.3,.28,o[a],{y:-.56}),l.box(.33,.11,.29,"#fff1c4",{y:-.42,bucket:"glow"})});e.group.add(r),t.push({kind:"gondola",g:r,line:e.gondola,k:a,dir:a%2?1:-1})}}e.ferris&&t.push({kind:"ferris",f:e.ferris})}return t}const xl=new D;function aE(n,t,e){for(const i of n)if(i.kind==="boat"||i.kind==="swan"){const s=i.kind==="swan",o=Math.sin(t*(s?.12:.16)+i.ph)*i.range,a=s?Math.cos(t*.12+i.ph)*i.range*.6:0;i.g.position.set(i.x+Math.sin(i.ry)*o+Math.cos(i.ry)*a,i.y+Math.sin(t*1.3+i.ph)*.022,i.z+Math.cos(i.ry)*o-Math.sin(i.ry)*a),i.g.rotation.set(Math.sin(t*1.1+i.ph)*.04,i.ry+(s?Math.sin(t*.12+i.ph)*.6:0),Math.sin(t*.9+i.ph)*.05)}else if(i.kind==="gondola"){const s=i.line;let o=(t*.022+i.k/6)%1;i.dir<0&&(o=1-o);const a=i.dir<0?.22:-.22;xl.lerpVectors(s.a,s.b,o),i.g.position.set(xl.x+a,xl.y-Math.sin(o*ms)*s.sag-.02,xl.z),i.g.rotation.y=Math.atan2(s.b.x-s.a.x,s.b.z-s.a.z),i.g.rotation.z=Math.sin(t*1.6+i.k)*.04}else if(i.kind==="ferris"){const s=i.f;s.angle+=e*.11,s.wheel.rotation.z=s.angle;for(let o=0;o<s.n;o++){const a=s.angle+o/s.n*ms*2;ui.makeTranslation(s.hub.x+Math.cos(a)*s.RW,s.hub.y+Math.sin(a)*s.RW,s.hub.z+.02),s.body.setMatrixAt(o,ui),s.win.setMatrixAt(o,ui)}s.body.instanceMatrix.needsUpdate=!0,s.win.instanceMatrix.needsUpdate=!0}}function rE(n,{mobile:t,eventBuilt:e}={}){const i=e?[...n,e]:n,s=Tn(2024),o=new v0(Zw(),t?1500:2600,!0),a=new v0(Jw(),t?700:1100,!1),r={stand:o,sit:a},l=new We;l.add(o.mesh,o.umbMesh,a.mesh),o.umbMesh.visible=!1;const c=i.map(V=>({built:V,spots:sE(V),act:0})),f=n.map(V=>({islands:[V],z:V.group.position.z,x0:V.group.position.x-mi+.35,x1:V.group.position.x+mi-.35,walkers:[],rides:[]})),u=new Map(f.map(V=>[V.islands[0].id,V])),h=(V,et)=>{let J=V.islands[0];for(const q of V.islands)Math.abs(q.group.position.x-et)<Math.abs(J.group.position.x-et)&&(J=q);return J},d=t?50:90,g=new Jn;_c(g,0,0,0,"#ffffff");const v=g.build(),m=new Ri(v.solid,Ln.solid,d),p=new Ri(v.glow,Ln.glow,d),_=new Jn;Il.taxi(_,0,0,0);const x=new Ri(_.build().solid,Ln.solid,12);for(const V of[m,p,x]){V.instanceMatrix.setUsage(kn),V.frustumCulled=!1;for(let et=0;et<V.count;et++)V.setMatrixAt(et,Gi)}for(let V=0;V<d;V++)m.setColorAt(V,Ha.set(_t(s,Kw)));l.add(m,p,x);const y=[];for(let V=d-1;V>=0;V--)y.push(V);const P=[];for(let V=11;V>=0;V--)P.push(V);const E=hg(Array.from({length:(d+12)*2},(V,et)=>({pos:new D(0,-999,0),color:et%2?"#ff4d4d":"#fff2c6",size:et%2?.35:.85})),{dynamic:!0});l.add(E.object);const T=oE(i);function A(V,et,J){const q=r[V.crowd];if(et&&V.idx<0){if(V.idx=q.alloc(V.look,s),V.idx<0)return}else if(!et&&V.idx>=0){q.release(V.idx),V.idx=-1;return}if(V.idx<0)return;q.umbMesh&&(q.umb[V.idx]=J&&V.outdoor?1:0);const lt=V.crowd==="sit"?V.y-.13:V.y;q.place(V.idx,V.x,lt,V.z,V.ry,V.s,V.look==="elder"&&V.crowd==="stand"?.12:0)}function w(V,et,J){const q=o.alloc(s()<.1?"elder":"person",s);if(q<0)return;const lt={idx:q,x:et,z:V.z,lane:s()<.5?2.6:2.95,dir:s()<.5?-1:1,speed:.32+s()*.18,ph:s()*10,s:s()<.12?.74:.94+s()*.12};o.umb[q]=J?1:0,V.walkers.push(lt)}function S(V){const et=s()<.12&&P.length,J=et?P.pop():y.pop();if(J===void 0)return;const q=et?-1:a.alloc("rider",s);V.rides.push({taxi:!!et,v:J,rider:q,x:V.x0+s()*(V.x1-V.x0),east:s()<.5,speed:et?2.4+s()*.6:1.5+s()*1.1,ph:s()*10})}function L(V){const et=V.rides.pop();et&&(et.taxi?(x.setMatrixAt(et.v,Gi),P.push(et.v)):(m.setMatrixAt(et.v,Gi),p.setMatrixAt(et.v,Gi),y.push(et.v),a.release(et.rider)))}let H=!1;function B(V,et){const J=V%1440/60;for(const q of c){const lt=q.built.id;q.act=pg(lt,V,et);const xt=new Map(q.built.shops.map(Et=>[Et.shop.id,da(Et.shop,V)])),Nt={act:q.act,crowd:xt,h:J,rain:et};for(const Et of q.spots){const Rt=Et.kind==="queue"?Et.k<eE(Et.shop,xt.get(Et.shop.id)||0,et):Et.thr<iE(Et,Nt);A(Et,Rt,et)}}for(const q of f){const lt=new Map;for(const Rt of q.islands){const Qt=c.find(te=>te.built===Rt),Yt=Math.round((1+Qt.act*(4+Rt.data.residents*7))*(et?.6:1)*(t?.7:1));lt.set(Rt,Math.min(Yt,18))}const xt=new Map(q.islands.map(Rt=>[Rt,[]]));for(const Rt of q.walkers)xt.get(h(q,Rt.x)).push(Rt);for(const Rt of q.islands){const Qt=xt.get(Rt),Yt=lt.get(Rt);for(;Qt.length>Yt;){const te=Qt.pop();o.release(te.idx),te.idx=-1,q.walkers.splice(q.walkers.indexOf(te),1)}for(let te=Qt.length;te<Yt;te++)w(q,Rt.group.position.x+(s()*2-1)*(mi-.5),et)}if(et!==H)for(const Rt of q.walkers)o.umb[Rt.idx]=et?1:0;const Nt=q.islands.reduce((Rt,Qt)=>Rt+c.find(Yt=>Yt.built===Qt).act,0)/q.islands.length,Et=Math.round(q.islands.length*(.6+Nt*2.6)*(t?.7:1));for(;q.rides.length>Et;)L(q);for(;q.rides.length<Et&&(y.length||P.length);)S(q)}o.umbMesh.visible=et,H=et}function O(V){var J;const et=c.find(q=>q.built.id===V);return et?[...et.spots.filter(q=>q.idx>=0),...((J=u.get(V))==null?void 0:J.walkers)||[]]:[]}function F(V,et,J=0){return et.set(V.x||0,(V.y||0)+J*(V.s||1)-(V.crowd==="sit"?.05:0),(V.z||0)+(V.lane||0))}let N=null;function W(V,et,J){if(V.lane&&(V.stop=et),J)return;let q=0;const lt=xt=>{V.idx<0||(V.lane?V.up=xt:r[V.crowd].place(V.idx,V.x,(V.crowd==="sit"?V.y-.13:V.y)+xt,V.z,V.ry,V.s,V.look==="elder"&&V.crowd==="stand"?.12:0))};N==null||N(9),N=xt=>{q+=xt,lt(q<.5?Math.abs(Math.sin(q*ms*4))*.14:0),q>=.5&&(N=null)}}const U=new ce,nt=new ce().makeTranslation(0,.19,-.1);let Z=0;function X(V,et,J){N==null||N(V);for(const q of f){for(const lt of q.walkers){if(lt.stop>0){lt.stop-=V,o.place(lt.idx,lt.x,lt.up||0,q.z+lt.lane,0,lt.s,0);continue}lt.x+=lt.dir*lt.speed*V,lt.x>q.x1?(lt.x=q.x1,lt.dir=-1):lt.x<q.x0&&(lt.x=q.x0,lt.dir=1),lt.ph+=V*lt.speed*16;const xt=Math.abs(Math.sin(lt.ph))*.025;o.place(lt.idx,lt.x,xt,q.z+lt.lane,lt.dir>0?ms/2:-ms/2,lt.s,Math.sin(lt.ph)*.05)}for(const lt of q.rides){lt.x+=(lt.east?1:-1)*lt.speed*V,lt.x>q.x1-.2?(lt.x=q.x1-.2,lt.east=!1):lt.x<q.x0+.2&&(lt.x=q.x0+.2,lt.east=!0);const xt=q.z+n0+(lt.east?.43:-.43),Nt=lt.east?ms/2:-ms/2;Zl.setFromEuler(gg.set(0,Nt,Math.sin(et*2+lt.ph)*.03)),ui.compose(mg.set(lt.x,.03,xt),Zl,vg.set(1,1,1)),lt.taxi?x.setMatrixAt(lt.v,ui):(m.setMatrixAt(lt.v,ui),p.setMatrixAt(lt.v,ui),lt.rider>=0&&a.placeMatrix(lt.rider,U.multiplyMatrices(ui,nt)))}}if(J>.02){Z=0;for(const q of f)for(const lt of q.rides){const xt=lt.east?1:-1,Nt=q.z+n0+(lt.east?.43:-.43),Et=(lt.taxi,.3);E.move(Z++,lt.x+xt*Et,lt.taxi?.15:.3,Nt),E.move(Z++,lt.x-xt*.28,.2,Nt)}for(let q=Z;q<E.count;q++)E.move(q,0,-999,0);E.commitPos()}m.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0,aE(T,et,V),o.flush(),a.flush()}return{object:l,setTime:B,update:X,people:O,where:F,greet:W,activity:V=>{var et;return((et=c.find(J=>J.built.id===V))==null?void 0:et.act)??0},stats(){return{standing:o.max-o.free.length,sitting:a.max-a.free.length,rides:f.reduce((V,et)=>V+et.rides.length,0)}}}}const lE=[[5,10,["早安！",["呷飽未？","呷飽啊，你咧？"],"再五分鐘就遲到了…","先來杯豆漿醒醒腦",["昨天幾點睡？","別問，很睏"]]],[10,14,[["中午吃什麼？","都可以啊"],"便當有沒有人要一起訂？","餓到走不動了",["你決定啦","又是我決定"]]],[14,17,["好想睡午覺喔",["下午茶？","走！"],"買杯涼的再走","偷閒一下，別跟老闆說"]],[17,20,["下班了！",["晚餐約不約？","約！等我五分鐘"],"今天要好好吃一頓","媽，我會回家吃飯啦"]],[20,24,[["再一攤？","走啊，誰怕誰"],"散步消化一下","明天再減肥",["回家了嗎？","再坐一下嘛"]]],[0,5,["這麼晚還沒睡啊？",["肚子又餓了","我也是…"],"夜貓子報到","路上小心，早點回家"]]],cE={queue:[["你排多久了？","剛來，一起等吧"],"等等要點什麼好呢？","幫我佔一下位子！",["要不要換一家？","都排到這了！"]],eating:["燙燙燙！","先吃再拍啦",["再叫一份？","一人一半"],"這口給你",["吃慢一點","餓嘛！"]],elder:["少年仔，呷飽未？","運動完，精神好",["孫子回來沒？","禮拜天就回來"],"坐下來開講啦","以前這裡都是田喔"]},fE=["有人帶傘嗎？",["傘借你一半","你人真好"],"雨下不停耶","鞋子濕掉了啦","下雨天，想喝熱湯"],uE=["終於禮拜五了！",["今晚去哪？","跟著人群走"],"今天不准聊工作"],hE=["放假就是要出門",["你怎麼也在這！","好巧喔！"],"今天不看手錶"],dE=["禮拜一…撐住！","好想放假"],pE={lunar:["2027-02-06","2028-01-26","2029-02-13","2030-02-03"],lantern:["2027-02-20","2028-02-09","2029-02-27","2030-02-17"],dragon:["2027-06-09","2028-05-28","2029-06-16","2030-06-05"],moon:["2027-09-15","2028-10-03","2029-09-22","2030-09-12"]},mE={soon:[["跨年要去哪？","還在喬時間啦"],"今年過得好快","年底了，約老朋友見個面"],eve:["今年最後一天了！",["等等去哪倒數？","有你在哪都好"],"謝謝今年的你","回家路上小心，人很多"],newyear:["新年快樂！",["許了什麼願？","不能說啦"],"新的一年，記得吃飽"],lunar:["恭喜發財！",["紅包咧？","你都幾歲了！"],"回娘家囉","圍爐吃到現在還很飽"],lantern:[["吃湯圓了沒？","芝麻的先給我"],"提燈籠去！"],dragon:["粽子吃了沒？",["北部粽還南部粽？","別吵，都吃"]],moon:["中秋快樂！",["今晚烤肉？","肉我帶，炭你帶"],"月亮好圓喔"],xmas:["聖誕快樂！","交換禮物抽到什麼？"]},gE={tamsui:[{from:15,to:18,say:"走，去河邊等夕陽"},{from:9,to:18,say:"搭渡輪去八里嘛"}],beitou:["泡完湯，全身暖呼呼"],northcoast:["海風好大，帽子抓好！"],xinzhuang:["去廟口走走吧"],shilin:[{from:18,to:24,say:"夜市人好多，手牽好"}],neihu:[{from:11,to:14,say:"終於開完會了"}],nangang:[{from:11,to:18,say:"看完展，腳好痠"}],sanchong:["過個橋就到台北了"],dadaocheng:[["去城隍廟求什麼？","求姻緣啦…"]],zhongshan:["鑽巷子最好玩了"],east:[["約哪裡見？","捷運出口，老地方"]],xinyi:["抬頭就是 101"],banqiao:["轉車空檔，買杯飲料"],ximen:["看完電影再走嘛"],gongguan:[{from:10,to:21,say:"下課了！肚子好餓"}],wenshan:["上貓空喝茶吹風去"],sanying:["老街的騎樓好有味道"],yonghe:[{from:5,to:11,say:"早餐就是豆漿配燒餅"}],xindian:[{from:9,to:18,say:"去碧潭踩天鵝船！"}],keelung:["住雨都，傘不離身"],taoyuan:["我小時候就住這附近"],zhongli:["天冷就想吃牛肉麵"],qingpu:[["幾點的飛機？","還早，先吃飯"]],daxi:["豆干買了沒？"],zhongxi:["沿著柳川散散步"],xitun:[{from:18,to:24,say:"夜市逛到腳軟"}],nantun:[["麻芛湯是什麼味道？","微微苦，很退火"]],fengyuan:["買盒糕餅給阿嬤"],haixian:[{from:15,to:18,say:"去高美濕地看夕陽"}],dali:["往山邊走，空氣真好"],hsinchu:["風又來了，真的是風城"],zhubei:["小孩跑到停不下來"],zhudong:["慢慢來，等小火車"],zhunan:["去海邊騎腳踏車吧"],miaoli:["來碗粄條，客家味"],changhua:["大佛腳下集合！"],lukang:["老街轉角在做燈籠"],yuanlin:["蜜餞買一包路上吃"],nantou:["中興新村的樹好大"],puli:["湖邊走一圈，心都靜了"],zhushan:["綠色隧道騎車好舒服"],douliu:["來杯古坑咖啡"],huwei:["今天有布袋戲嗎？"],beigang:["跟媽祖求個平安"],chiayi:["雞肉飯，加顆蛋！"],chiayiplain:["田邊的風好舒服"],alishan:["明天要早起看日出"],tainan:[{from:5,to:11,say:"早餐就喝牛肉湯"},"巷子慢慢走就好"],anping:["蝦餅買了沒？"],yongkang:["順路吃一碗再回家"],madou:["文旦還是麻豆的親"],xinying:["去泡泥漿溫泉！"],yancheng:["搭船去旗津吹海風"],lingya:[{from:18,to:24,say:"夜市走一圈再回家"}],zuoying:["去蓮池潭繞一圈"],qianzhen:["港邊的船好大一艘"],fengshan:["想念眷村那碗麵"],gangshan:["羊肉要沾豆瓣醬"],qishan:["香蕉買一串回家"],pingtung:[{from:10,to:17,say:"太陽好大，找冰吃"}],donggang:["去看漁船進港"],hengchun:[{from:8,to:17,say:"去海邊！防曬擦了沒？"}],jiaoxi:["泡腳泡到不想走"],luodong:["有三星蔥就對了"],suao:["冷泉有夠冰！"],hualien:["麻糬帶一盒回去"],shoufeng:["騎車去鯉魚潭繞繞"],yuli:["來一碗玉里麵"],taitung:["釋迦要等軟了再吃"],chishang:["稻田好美，騎慢一點"],chenggong:["看海看到忘記時間"],taimali:["火車窗外就是海"],event:["今天好熱鬧喔！"]},x0=[["嗨！來玩啊？","你好你好！","叫我嗎？","呷飽未？","喔！嚇我一跳"],["又是你！","跟我一起逛嘛","要不要找吃的？"],["別一直戳我啦","好癢！","再戳就要請客喔"]],vE=(n,t,e)=>t<e?n>=t&&n<e:n>=t||n<e;function xE(n=Date.now()){const t=new Date(n+288e5),e=t.getUTCMonth()+1,i=t.getUTCDate();if(e===12&&(i===24||i===25))return"xmas";if(e===12&&i>=27)return i===31?"eve":"soon";if(e===1&&i===1)return"newyear";const s=Date.UTC(t.getUTCFullYear(),e-1,i);for(const[o,a]of Object.entries(pE))for(const r of a){const l=(s-Date.parse(r))/864e5;if(l>=0&&l<(o==="lunar"?5:1))return o}return null}function yE({island:n,role:t,day:e,h:i,rain:s,festival:o}){var r;const a=l=>(l||[]).filter(c=>!c.say||vE(i,c.from,c.to)).map(c=>c.say||c);return[{w:3,lines:(r=lE.find(([l,c])=>i>=l&&i<c))==null?void 0:r[2]},{w:3,lines:cE[t]},{w:2,lines:a(gE[n])},{w:3,lines:s?fE:null},{w:3,lines:mE[o]},{w:1,lines:e===5&&i>=17?uE:e===1&&i>=5&&i<18?dE:(e===6||e===0)&&i>=8&&i<22?hE:null}].filter(l=>{var c;return(c=l.lines)==null?void 0:c.length})}const _E=n=>Array.isArray(n)?n[0]:n;function bE(n,{recent:t=[],pair:e=!1,rnd:i=Math.random}={}){const s=yE(n).map(r=>({w:r.w,lines:r.lines.filter(l=>(e||!Array.isArray(l))&&!t.includes(_E(l)))})).filter(r=>r.lines.length);let o=i()*s.reduce((r,l)=>r+l.w,0);const a=s.find(r=>(o-=r.w)<0)||s.at(-1);return a?a.lines[Math.floor(i()*a.lines.length)]:null}function ME(n,t=Math.random){const e=x0[Math.min(n,x0.length-1)];return e[Math.floor(t()*e.length)]}const y0=75,SE={queue:"queue",elder:"elder",elderStand:"elder"},wE=n=>SE[n.kind]||(n.kind==="sit"&&n.shop?"eating":n.look==="elder"?"elder":"walk");function EE(n,t,e,{calm:i,mobile:s,where:o,busy:a,blocked:r,avoid:l,room:c,now:f}){const u=document.createElement("div");u.className="say",u.setAttribute("aria-hidden","true");const h=new Ai(u);h.center.set(.5,1),h.visible=!1,n.add(h);const d=new D,g=[];let v=null,m=0,p=[],_=2,x=null,y={p:null,n:0};const P=(F,N)=>{e.where(F,d,N).project(t);const W=c();return{x:(d.x+1)/2*W.W,y:(1-d.y)/2*W.H,ok:d.z<1,r:W}},E=F=>F.idx>=0;function T(){v=null,p=[],h.visible=!1}function A(F,N){v=F,m=1.7+N.length*.14,u.innerHTML="<span></span>",u.firstChild.textContent=N;const W=P(F,.78),U=(N.length*14+26)/2,nt=Math.max(0,W.r.l+U+6-W.x)-Math.max(0,W.x+U+6-W.r.r);u.style.setProperty("--push",`${Math.round(nt)}px`),e.where(F,h.position,.78),h.visible=!0}function w(F,N,W){const U=P(F,.78),nt=N*14+26,Z={l:U.x-nt/2,r:U.x+nt/2,t:U.y-40,b:U.y};return!U.ok||Z.l<U.r.l+6||Z.r>U.r.r-6||Z.t<U.r.t+6||Z.b>U.r.b-6?!1:!W.some(X=>Z.l<X.right&&Z.r>X.left&&Z.t<X.bottom&&Z.b>X.top)&&!r(e.where(F,d,.5))}function S(F,N){const W=e.where(F,new D,0);let U=null,nt=1.3;for(const Z of N){if(Z===F)continue;const X=e.where(Z,d,0).distanceTo(W);X<nt&&([U,nt]=[Z,X])}return U}function L(F){const N=e.people(F);if(!N.length)return!1;const W=l().map(nt=>nt.getBoundingClientRect()).filter(nt=>nt.width),U=f();for(let nt=0;nt<14;nt++){const Z=N[Math.floor(Math.random()*N.length)];if(!w(Z,9,W))continue;const X=S(Z,N),V=bE({island:F,role:wE(Z),day:Math.floor(U.mow/ze),h:U.mow%ze/60,rain:U.rain,festival:U.live?xE():null},{recent:g,pair:!!X});if(!V)continue;const[et,J]=Array.isArray(V)?V:[V];if(!(!w(Z,et.length,W)||J&&!w(X,J.length,W)))return g.push(et),g.length>9&&g.shift(),A(Z,et),J&&(p=[[X,J]]),!0}return!1}function H(F,N,{touch:W=!1,onShop:U=!1}={}){const nt=o();if(!nt||a()||t.position.distanceTo(e.where(e.people(nt)[0]||{},d,0))>y0*1.4)return null;let Z=null,X=U?W?12:8:W?22:13;for(const V of e.people(nt)){const et=P(V,.3),J=Math.hypot(et.x-F,et.y-N);et.ok&&J<X&&!r(e.where(V,d,.3))&&([Z,X]=[V,J])}return Z}function B(F){y={p:F,n:y.p===F?y.n+1:0},p=[],A(F,ME(y.n)),e.greet(F,m,i),_=5}function O(F,N){const W=a()||N>y0?null:o();if(W!==x&&(x=W,_=1.8,T()),!!W){if(v){if(m-=F,m>0&&E(v)){e.where(v,h.position,.78);return}const U=E(v)?p.shift():null;T(),U&&E(U[0])?A(U[0],U[1]):_=(s?4:3)+Math.random()*3;return}i||(_-=F,_<=0&&!L(W)&&(_=1))}}return{update:O,hit:H,tap:B}}const Do=28,TE=`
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
}`,AE=`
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
}`,CE=`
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
}`,RE=`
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
}`;function Cf(n,t,e,i,s){const o=1-i;return s.set(o*o*n.x+2*o*i*t.x+i*i*e.x,o*o*n.y+2*o*i*t.y+i*i*e.y,o*o*n.z+2*o*i*t.z+i*i*e.z)}function PE(n,t,{mobile:e}={}){const i=new We,s=e?900:1800,o=64,a=new xe,r=new Float32Array(s*3),l=new Float32Array(s*3),c=new Float32Array(s*3),f=new Float32Array(s),u=new Float32Array(s),h=new Float32Array(s*3),d=new Float32Array(s),g=new Array(s).fill(null),v={position:new le(r,3),aB:new le(l,3),aC:new le(c,3),aPhase:new le(f,1),aSpeed:new le(u,1),aColor:new le(h,3),aDim:new le(d,1)};for(const[rt,yt]of Object.entries(v))a.setAttribute(rt,yt.setUsage(kn));a.setDrawRange(0,0);const m={value:0},p=new Rs(a,new Be({uniforms:{uTime:_e.uTime,uScale:_e.uPointScale,uFocus:m,uPx:{value:Math.min(window.devicePixelRatio||1,e?1.6:2)}},vertexShader:TE,fragmentShader:AE,transparent:!0,depthWrite:!1,blending:In}));p.frustumCulled=!1,p.renderOrder=8,i.add(p);const _=o*Do,x=new xe,y=new Float32Array(_*4*3),P=new Float32Array(_*4*3),E=new Float32Array(_*4),T=new Float32Array(_*4),A=new Float32Array(_*4),w=new Float32Array(_*4),S=new Uint32Array(_*6);for(let rt=0;rt<_;rt++){const yt=rt*4;E.set([-1,1,-1,1],yt),T.set([0,0,1,1],yt),S.set([yt,yt+2,yt+1,yt+1,yt+2,yt+3],rt*6)}const L=(rt,yt)=>new le(rt,yt).setUsage(kn);x.setAttribute("position",L(y,3)),x.setAttribute("aOther",L(P,3)),x.setAttribute("aSide",new le(E,1)),x.setAttribute("aEnd",new le(T,1)),x.setAttribute("aT",L(A,1)),x.setAttribute("aW",L(w,1)),x.setIndex(new le(S,1)),x.setDrawRange(0,0);const H=new Ct(1,1),B=Math.min(window.devicePixelRatio||1,e?1.6:2),O=new Be({uniforms:{uColor:{value:new Vt("#fff2d6")},uOpacity:{value:.32},uFloor:{value:.35},uTime:_e.uTime,uRes:{value:H},uWidth:{value:3.2*B}},vertexShader:CE,fragmentShader:RE,transparent:!0,depthWrite:!1,blending:In}),F=new pe(x,O);F.frustumCulled=!1,F.renderOrder=8,F.onBeforeRender=rt=>rt.getDrawingBufferSize(H),i.add(F);const N=new D,W=new D,U=new D,nt=new D,Z=new D,X=new Vt;let V=[];function et(rt,{channel:yt=null,focused:ut=!1,route:wt=!1,strong:Ht=!1}={}){V=rt,m.value=ut?1:0;const I=rt.reduce((k,it)=>Math.max(k,it.w),1e-4);let M=0,b=0;for(const k of rt){const it=n.get(k.from),gt=t.get(k.shop)||n.get(k.to);if(!it||!gt||it===gt)continue;const ct=Tn(xi(`${k.from}>${k.shop}`));N.copy(it).add(nt.set((ct()-.5)*3,.8,(ct()-.5)*3)),U.copy(gt);const kt=Math.hypot(U.x-N.x,U.z-N.z);W.set((N.x+U.x)/2,Math.max(N.y,U.y)+4+kt*.34,(N.z+U.z)/2);const Lt=k.w/I;if(b<o){for(let Tt=0;Tt<Do;Tt++){const zt=Tt/Do,qt=(Tt+1)/Do;Cf(N,W,U,zt,nt),Cf(N,W,U,qt,Z);const Ot=(b*Do+Tt)*4;for(let Zt=0;Zt<4;Zt++){const Jt=Zt<2?nt:Z,me=Zt<2?Z:nt;y.set([Jt.x,Jt.y,Jt.z],(Ot+Zt)*3),P.set([me.x,me.y,me.z],(Ot+Zt)*3),A[Ot+Zt]=Zt<2?zt:qt,w[Ot+Zt]=Lt}}b++}const St=yr[k.shop],ie=St?ba(St):[{ch:"passby",p:1}],mt=Me(Math.round(2+Lt*(ut?12:16)),2,18);for(let Tt=0;Tt<mt&&M<s;Tt++){const zt=Oo(ie,qt=>qt.p,ct).ch;r.set([N.x,N.y,N.z],M*3),l.set([W.x+(ct()-.5)*1.2,W.y+(ct()-.5)*1,W.z+(ct()-.5)*1.2],M*3),c.set([U.x,U.y,U.z],M*3),f[M]=(Tt+ct()*.8)/mt,u[M]=(.045+ct()*.02)*(18/(12+kt*.4)),X.set(Ys[zt].color),h.set([X.r,X.g,X.b],M*3),g[M]=zt,d[M]=yt&&yt!==zt?1:0,M++}}for(const k of Object.values(v))k.needsUpdate=!0;a.setDrawRange(0,M);for(const k of["position","aOther","aT","aW"])x.attributes[k].needsUpdate=!0;return x.setDrawRange(0,b*Do*6),q=ut,lt=wt,xt=Ht,Nt(),{dots:M,arcs:b}}let J=1,q=!1,lt=!1,xt=!1;function Nt(){const rt=J>.5,yt=rt?In:Xs;for(const wt of[O,p.material])wt.blending!==yt&&(wt.blending=yt,wt.needsUpdate=!0);if(O.uniforms.uFloor.value=rt?.35:.6,lt){O.uniforms.uColor.value.set(rt?"#ffd27a":"#ff4a12"),O.uniforms.uOpacity.value=rt?.85:.95,O.uniforms.uWidth.value=(rt?6:6.5)*B;return}const ut=q?0:xt?2:1;O.uniforms.uColor.value.set(rt?"#fff2d6":"#ff5a1f"),O.uniforms.uOpacity.value=(rt?[.5,.5,.72]:[.75,.8,.92])[ut],O.uniforms.uWidth.value=(rt?[2.6,3.6,4.6]:[3.2,4.2,5.2])[ut]*B}function Et(rt){J=rt,Nt()}function Rt(rt){const yt=a.drawRange.count;for(let ut=0;ut<yt;ut++)d[ut]=rt&&rt!==g[ut]?1:0;v.aDim.needsUpdate=!0}const Qt=new xe,Yt=new bM({color:"#ff5f8f",dashSize:.9,gapSize:.6,transparent:!0,opacity:.95,depthWrite:!1}),te=new Om(Qt,Yt);te.frustumCulled=!1,te.renderOrder=9,i.add(te);function $(rt){if(rt.length<2){te.visible=!1;return}const yt=[];for(let ut=0;ut<rt.length-1;ut++){const wt=rt[ut],Ht=rt[ut+1],I=Math.hypot(Ht.x-wt.x,Ht.z-wt.z),M=new D((wt.x+Ht.x)/2,Math.max(wt.y,Ht.y)+2.5+I*.22,(wt.z+Ht.z)/2);for(let b=0;b<=20;b++)yt.push(Cf(wt,M,Ht,b/20,new D))}Qt.setFromPoints(yt),te.computeLineDistances(),te.visible=!0}return{object:i,set:et,setChannel:Rt,setTrail:$,setNight:Et,get flows(){return V},setVisible(rt){p.visible=rt,F.visible=rt}}}const Io=240,ko={x:11,y:12,z:10},LE={xmas:{fall:1.1,sway:.5,size:.42,colors:["#ffffff","#dfeaff"],dot:"snow"},newyear:{fall:1.7,sway:1.1,size:.4,colors:["#ffd23f","#ff5fa2","#7fe9ff","#ffffff"],dot:"paper"},valentine:{fall:-.9,sway:.7,size:.85,colors:["#ff5f8f","#ff9ab8","#ffd0de"],dot:"heart"}};function yg(n){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d");if(e.fillStyle="#fff",n==="paper")e.fillRect(18,10,28,44);else if(n==="heart")e.beginPath(),e.moveTo(32,56),e.bezierCurveTo(-8,28,12,2,32,18),e.bezierCurveTo(52,2,72,28,32,56),e.fill();else{const i=e.createRadialGradient(32,32,0,32,32,30);i.addColorStop(0,"#fff"),i.addColorStop(.5,"rgba(255,255,255,.85)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,64,64)}return new ga(t)}function _0(n,t,e){const i=document.createElement("canvas");i.width=1024,i.height=384;const s=i.getContext("2d");s.textAlign="center",s.textBaseline="middle",s.font='900 300px "PingFang TC","Noto Sans TC",sans-serif',s.shadowColor=e,s.shadowBlur=50,s.fillStyle=t,s.fillText(n,512,200),s.fillText(n,512,200);const o=new ga(i);o.colorSpace=un;const a=new Nm(new _h({map:o,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1}));return a.renderOrder=8,a.scale.set(8,3,1),a}const Rf=120;function DE(){const n=new We,t=new nr({color:"#1f7a46",emissive:"#0d4a2a",emissiveIntensity:.7,roughness:.9,flatShading:!0}),e=[[1.75,2.1,1.5],[1.35,1.9,2.7],[.92,1.6,3.8]];e.forEach(([u,h,d])=>{const g=new pe(new Sh(u,h,9),t);g.position.y=d,n.add(g)});const i=new pe(new Di(.24,.3,.7,8),new nr({color:"#6b4423"}));i.position.y=.35,n.add(i);const s=[],o=[],a=new Vt;for(let u=0;u<Rf;u++){const h=u/Rf,d=h*Math.PI*14,g=.6+h*3.85,v=.06+Math.max(...e.map(([m,p,_])=>g<_-p/2?0:m*(1-(g-_+p/2)/p)));s.push(Math.cos(d)*v,g,Math.sin(d)*v),a.set(["#ffd23f","#ff4d5e","#7fe9ff","#ffffff"][u%4]),o.push(a.r,a.g,a.b)}const r=new xe;r.setAttribute("position",new se(s,3)),r.setAttribute("color",new se(o,3));const l=new Rs(r,new uc({size:.75,map:yg("snow"),vertexColors:!0,transparent:!0,depthWrite:!1,blending:In,fog:!1}));l.renderOrder=8;const c=new pe(new wh(.36),new En({color:"#ffe27a",fog:!1}));c.position.y=4.85,n.add(l,c);let f=1;return{object:n,update(u,h,d,g){f=d?g?1:Math.min(1,f+u*.7):0,r.setDrawRange(0,Math.floor(Rf*f)),l.material.opacity=g?1:.8+Math.sin(h*4)*.2,c.visible=f>=1,g||(c.rotation.y+=u*1.4)}}}function IE({reduced:n=!1}={}){const t=new We,e=new Float32Array(Io*3),i=new Float32Array(Io*3),s=Float32Array.from({length:Io},()=>Math.random()*6.28);for(let v=0;v<Io;v++)e.set([(Math.random()*2-1)*ko.x,Math.random()*ko.y,(Math.random()*2-1)*ko.z],v*3);const o=new xe;o.setAttribute("position",new le(e,3).setUsage(kn)),o.setAttribute("color",new le(i,3));const a=new Rs(o,new uc({size:.4,vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1}));a.frustumCulled=!1,a.renderOrder=7,t.add(a);const r={},l={};let c=null,f="",u=null,h=!0,d=0;function g(v,m){if(v==="xmas"){const x=DE();return x.object.position.set(0,.1,-7.4),x.object.scale.setScalar(1.6),x}const p=v==="newyear"?_0(String(m),"#fff3c0","#ffb700"):_0("♥","#ff5f8f","#ff2f6f");p.position.set(0,8.4,-3);let _=1;return{object:p,update(x,y,P,E){_+=((P?1:0)-_)*(E?1:Math.min(1,x*3)),p.material.opacity=_*(E?1:.88+Math.sin(y*2.4)*.12)}}}return{object:t,set(v,m=!0){var x;h=m;const p=v?`${v.id}-${v.year}`:"";if(p===f||(f=p,c=v?LE[v.id]:null,t.visible=!!c,u&&(u.object.visible=!1),u=null,!c))return;u=l[p]||(l[p]=g(v.id,v.year)),u.object.parent||t.add(u.object),u.object.visible=!0,a.material.map=r[x=c.dot]||(r[x]=yg(c.dot)),a.material.size=c.size,a.material.needsUpdate=!0;const _=new Vt;for(let y=0;y<Io;y++)_.set(c.colors[y%c.colors.length]),i.set([_.r,_.g,_.b],y*3);o.attributes.color.needsUpdate=!0},update(v){if(c&&(d+=v,u.update(v,d,h,n),!n)){for(let m=0;m<Io;m++){e[m*3]+=Math.sin(d+s[m])*c.sway*v;let p=e[m*3+1]-c.fall*(.7+m%5*.12)*v;p<0?p+=ko.y:p>ko.y&&(p-=ko.y),e[m*3+1]=p}o.attributes.position.needsUpdate=!0}}}}const kE=[[-5.4,-4.6],[-1.8,-5.6],[1.8,-4.6],[5.4,-5.4],[-5.4,3.6],[-1.8,4.8],[1.8,3.6],[5.4,4.6],[-4.4,-.6],[0,-1.2],[4.4,-.6],[0,1.6]],yl={off:{color:"#9db8ff",power:.22,h:3.4},lit:{color:"#ffc933",power:.95,h:8},been:{color:"#ff5fa2",power:.95,h:6.6},hot:{color:"#35f0d0",power:1,h:8.6},busy:{color:"#ff9a3c",power:.95,h:3.6}},b0=1.15,Uo=420,UE=36,Ou=`
varying float vY;
void main() {
  vY = uv.y;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Fu=`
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
}`;function NE(n,{onPick:t,reduced:e=!1}={}){const i=new We;i.visible=!1,n.group.add(i);const s=([rt,yt])=>{let ut=1;for(;ut>.3&&!_a(n.parts,rt*ut,yt*ut);)ut-=.05;return new D(rt*ut,.1,yt*ut)},o=new Di(.34,.5,1,18,1,!0).translate(0,.5,0),a=new gc(.55,.95,28).rotateX(-Math.PI/2),r={transparent:!0,depthWrite:!1,depthTest:!1,blending:In,side:$n},l=kE.map(rt=>{const yt=s(rt),ut=new Be({uniforms:{uColor:{value:new Vt},uPower:{value:0},uPulse:{value:0},uTime:_e.uTime},vertexShader:Ou,fragmentShader:Fu,...r}),wt=new pe(o,ut),Ht=new pe(a,new En({...r,fog:!1}));wt.position.copy(yt),Ht.position.copy(yt).setY(.16),wt.renderOrder=9,Ht.renderOrder=9;const I=document.createElement("button");I.addEventListener("click",b=>{b.stopPropagation(),I.dataset.id&&(t==null||t(I.dataset.id))});const M=new Ai(I);return i.add(wt,Ht,M),{pos:yt,beam:wt,ring:Ht,label:M,el:I,heat:0,h:.01,to:yl.off,power:0,id:null}}),c=new En({color:"#ffe27a",transparent:!0,opacity:.95,depthWrite:!1,depthTest:!1,fog:!1}),f=new En({color:"#7fe9ff",transparent:!0,opacity:.4,depthWrite:!1,depthTest:!1,fog:!1}),u=new We,h=new We;i.add(u,h);const d=(rt,yt)=>{const ut=Math.hypot(yt.x-rt.x,yt.z-rt.z);return new hc(rt,new D((rt.x+yt.x)/2,Math.max(rt.y,yt.y)+2.6+ut*.36,(rt.z+yt.z)/2),yt)},g=rt=>{for(const yt of[...rt.children])yt.geometry.dispose(),rt.remove(yt)},v=rt=>rt.pos.clone().setY(4.2),m=(rt,yt,ut,wt,Ht)=>{const I=new pe(new er(d(ut,wt),28,Ht,6),yt);I.renderOrder=10,rt.add(I)},p=document.createElement("div");p.className="neon-guest",p.innerHTML="<span>✈️</span>";const _=new Ai(p);_.visible=!1,i.add(_);let x=null,y=[];const P=new Float32Array(Uo*3).fill(-999),E=new Float32Array(Uo*3),T=new Float32Array(Uo*3),A=new Float32Array(Uo),w=new xe;w.setAttribute("position",new le(P,3).setUsage(kn)),w.setAttribute("color",new le(E,3).setUsage(kn));const S=new Rs(w,new uc({size:.75,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!1,blending:In,fog:!1}));S.frustumCulled=!1,S.renderOrder=11,i.add(S);const L=document.createElement("canvas");L.width=L.height=32;const H=L.getContext("2d"),B=H.createRadialGradient(16,16,0,16,16,16);B.addColorStop(0,"#fff"),B.addColorStop(.4,"rgba(255,255,255,.7)"),B.addColorStop(1,"rgba(255,255,255,0)"),H.fillStyle=B,H.fillRect(0,0,32,32),S.material.map=new ga(L);const O=IE({reduced:e});i.add(O.object);const F=Array.from({length:UE},()=>{const rt=new Nm(new _h({map:S.material.map,color:"#ffe9a8",transparent:!0,depthWrite:!1,depthTest:!1,blending:In,fog:!1}));return rt.scale.setScalar(1.1),rt.renderOrder=11,rt.visible=!1,i.add(rt),{s:rt,t:1,curve:null}});function N(rt,yt,ut=0){const wt=Rt(rt),Ht=Rt(yt),I=F.find(M=>M.t>=1);e||!wt||!Ht||!I||(I.curve=d(v(wt),v(Ht)),I.t=-ut)}const W=document.createElement("div"),U=new Ai(W),nt=new pe(o,new Be({uniforms:{uColor:{value:new Vt("#ffc933")},uPower:{value:.95},uPulse:{value:0},uTime:_e.uTime},vertexShader:Ou,fragmentShader:Fu,...r}));nt.renderOrder=9;const Z=new We;Z.visible=!1,Z.add(nt,U),i.add(Z);let X=null;function V(rt){if(!(((rt==null?void 0:rt.id)||"")===((X==null?void 0:X.id)||"")&&(rt==null?void 0:rt.note)===(X==null?void 0:X.note))){if(X!=null&&X.tube&&(X.tube.geometry.dispose(),Z.remove(X.tube)),X=rt?{...rt,h:(X==null?void 0:X.id)===rt.id?X.h:.01}:null,Z.visible=!!X,U.visible=!!X,!X){W.remove();return}W.className="neon-label lit next",W.innerHTML=`<span>${rt.icon}</span><b>${z(rt.name)}</b><small>${z(rt.note)}</small>`,nt.position.copy(rt.pos),X.end=rt.pos.clone().setY(rt.pos.y+6),X.curve=d(new D(0,5,0),X.end),X.tube=new pe(new er(X.curve,48,.16,6),f),X.tube.renderOrder=10,Z.add(X.tube)}}function et(){if(!X)return;if(_.visible=!0,e){_.position.copy(X.end);return}const rt=y.map(Rt).filter(Boolean),yt=rt.length?v(rt.at(-1)):new D(0,5,0);x={t:0,curve:d(yt,X.end),from:null,end:{pos:X.pos,to:yl.lit},slow:2.4},_.position.copy(yt)}function J(){const rt=y.map(Rt).filter(Boolean).at(-1);x=null,_.visible=!!rt,rt&&_.position.copy(v(rt))}let q=0,lt=0,xt=[];const Nt=new Vt;function Et(rt,yt,ut,wt=5){for(let Ht=0;Ht<yt;Ht++){const I=q++%Uo,M=Math.random()*2-1,b=Math.random()*Math.PI*2,k=Math.sqrt(1-M*M),it=wt*(.7+Math.random()*.4);P.set([rt.x,rt.y,rt.z],I*3),T.set([k*Math.cos(b)*it,M*it,k*Math.sin(b)*it],I*3),Nt.set(ut),E.set([Nt.r,Nt.g,Nt.b],I*3),A[I]=1.5}lt=1.6}const Rt=rt=>l.find(yt=>yt.id===rt),Qt=rt=>`${rt.icon}|${rt.name}|${rt.note}|${rt.state}`;function Yt(rt){if(i.visible=!!rt,!rt){V(null);for(const b of F)b.t=1,b.s.visible=!1;x=null,y=[],_.visible=!1,xt=[],g(u),g(h);for(const b of l)b.id=null,b.key="",b.h=.01,b.power=0,b.el.remove();return}O.set(rt.season||null,!rt.dark),V(rt.next||null),l.forEach((b,k)=>{const it=rt.venues[k],gt=!!it;if(b.beam.visible=b.ring.visible=b.label.visible=gt,!gt){b.id=null;return}b.id=it.id,b.heat=it.heat||0,b.key!==Qt(it)&&(b.key=Qt(it),b.to=yl[it.state]||yl.off,b.beam.material.uniforms.uColor.value.set(b.to.color),b.beam.material.uniforms.uPulse.value=it.state==="hot"&&!e?1:0,b.ring.material.color.set(b.to.color),b.el.className=`neon-label ${it.state}`,b.el.dataset.id=it.id,b.el.setAttribute("aria-label",`${it.name}，${it.note}`),b.el.innerHTML=`<span>${it.icon}</span><b>${z(it.name)}</b><small>${z(it.note)}</small>`)});const yt=(rt.plan||[]).join(">");if(h.userData.key!==yt||!yt){h.userData.key=yt,g(h);const b=(rt.plan||[]).map(Rt).filter(Boolean);for(let k=1;k<b.length;k++)m(h,f,v(b[k-1]),v(b[k]),.13)}if(rt.path.join(">")===y.join(">"))return;const ut=rt.path.length===y.length+1&&y.every((b,k)=>b===rt.path[k]),wt=ut?Rt(y.at(-1)):null;y=[...rt.path];const Ht=y.map(Rt).filter(Boolean),I=Ht.at(-1);g(u);const M=ut?Ht.length-1:Ht.length;for(let b=1;b<M;b++)Ht[b]!==Ht[b-1]&&m(u,c,v(Ht[b-1]),v(Ht[b]),.09);if(x=null,_.visible=!!I,!!I)if(ut&&!e){const b=wt?v(wt):new D(I.pos.x-7,11,I.pos.z-7);x={t:0,curve:d(b,v(I)),from:wt?b:null,end:I},_.position.copy(b)}else ut&&wt&&wt!==I&&m(u,c,v(wt),v(I),.09),_.position.copy(v(I))}function te(rt=null,yt=1){if(e)return;const ut=rt&&Rt(rt);if(ut){xt.push({at:0,pos:ut.pos.clone().setY(5.5),n:60,color:"#ffd23f"});return}Array(yt).fill(["#ff5fa2","#ffd23f","#35f0d0","#9b8cff","#ff8a4c","#ffffff"]).flat().forEach((Ht,I)=>xt.push({at:I*.38,pos:new D((Math.random()-.5)*11,6.5+Math.random()*3,(Math.random()-.7)*7),n:68,color:Ht}))}function $(rt){if(!i.visible)return;O.update(rt);const yt=e?1:Math.min(1,rt*4);for(const ut of l)ut.id&&(ut.h+=(ut.to.h+ut.heat*6-ut.h)*yt,ut.power+=(ut.to.power-ut.power)*yt,ut.beam.scale.set(1,ut.h,1),ut.beam.material.uniforms.uPower.value=ut.power,ut.ring.material.opacity=Math.min(1,ut.power*.9),ut.label.position.set(ut.pos.x,ut.h*.45+.9,ut.pos.z));X&&(X.h+=(13-X.h)*(e?1:Math.min(1,rt*2)),nt.scale.set(2.2,X.h,2.2),U.position.copy(X.pos).setY(X.pos.y+X.h*.5+1));for(const ut of F)ut.t>=1||(ut.t=Math.min(1,ut.t+rt/b0),ut.s.visible=ut.t>0&&ut.t<1,ut.s.visible&&ut.curve.getPoint(ut.t,ut.s.position));if(x){x.t=Math.min(1,x.t+rt/(x.slow||b0));const ut=x.t*x.t*(3-2*x.t);if(x.curve.getPoint(ut,_.position),x.t>=1){const{from:wt,end:Ht,slow:I}=x;x=null,wt&&m(u,c,wt,v(Ht),.09),Et(v(Ht).setY(Ht.pos.y+(I?7:5)),I?90:34,Ht.to.color,I?6:3.2)}}if(xt.length){for(const ut of xt)ut.at-=rt;for(const ut of xt.filter(wt=>wt.at<=0))Et(ut.pos,ut.n,ut.color);xt=xt.filter(ut=>ut.at>0)}if(lt>0){lt-=rt;for(let ut=0;ut<Uo;ut++){if(A[ut]<=0)continue;if(A[ut]-=rt,A[ut]<=0){P[ut*3+1]=-999;continue}const wt=1-rt*1.5;for(let I=0;I<3;I++)T[ut*3+I]*=wt,P[ut*3+I]+=T[ut*3+I]*rt;T[ut*3+1]-=rt*2.4;const Ht=1-rt*1.1;for(let I=0;I<3;I++)E[ut*3+I]*=Ht}w.attributes.position.needsUpdate=!0,w.attributes.color.needsUpdate=!0}}return{set:Yt,fireworks:te,hop:N,flyNext:et,flyBack:J,update:$}}const M0={eat:"#ffb347",drink:"#ff5fa2",sweet:"#ffd98a",play:"#35f0d0"},zE={1:[[0,-2]],2:[[-4,2.6],[4,-3.6]],3:[[-4.8,3.4],[0,-4.8],[4.8,3.4]]},OE=1.7,FE=1.3;function $E(n,t,{calm:e=!1,onPick:i,onStep:s,focusStop:o,focusAll:a,avoid:r}={}){const l=new We;l.visible=!1,n.add(l);const c={transparent:!0,depthWrite:!1,depthTest:!1,blending:In,side:$n},f=new Di(.24,.36,1,18,1,!0).translate(0,.5,0),u=new gc(.55,.95,28).rotateX(-Math.PI/2),h=new En({color:"#ffe27a",transparent:!0,opacity:.85,depthWrite:!1,depthTest:!1,fog:!1}),d=[0,1,2].map(()=>{const U=new Be({uniforms:{uColor:{value:new Vt},uPower:{value:.6},uPulse:{value:0},uTime:_e.uTime},vertexShader:Ou,fragmentShader:Fu,...c}),nt=new pe(f,U),Z=new pe(u,new En({...c,fog:!1}));nt.renderOrder=Z.renderOrder=9;const X=document.createElement("button"),V=new Ai(X);l.add(nt,Z,V);const et={beam:nt,ring:Z,el:X,label:V,pos:new D,h:0,wait:0,stop:null};return X.addEventListener("click",J=>{J.stopPropagation()}),et}),g=new We;l.add(g);const v=document.createElement("div");v.className="route-guest";const m=new Ai(v);m.visible=!1,l.add(m);let p=[],_="",x=1,y=1,P=null;const E=()=>d.slice(0,p.length),T=U=>U.pos.clone().setY(U.pos.y+2.4*x);function A(U,nt){const Z=Math.hypot(nt.x-U.x,nt.z-U.z);return new hc(U,new D((U.x+nt.x)/2,U.y+1.6*x+Z*.26,(U.z+nt.z)/2),nt)}function w(){for(const nt of[...g.children])nt.geometry.dispose(),g.remove(nt);const U=E();for(let nt=1;nt<U.length;nt++){const Z=new pe(new er(A(T(U[nt-1]),T(U[nt])),36,.08*x,6),h);Z.renderOrder=10,g.add(Z)}}function S(){if(P){P=null,m.visible=!1;for(const U of d)U.el.classList.remove("now");s==null||s(-1)}}function L(U){const nt=(U||[]).filter(et=>t.has(et.island)).slice(0,3),Z=nt.map(et=>`${et.id}@${et.time}`).join(">");if(Z===_)return!1;const X=nt.map(et=>et.id).join(">")!==p.map(et=>et.id).join(">");_=Z,p=nt,l.visible=!!p.length,X&&S();const V={};return d.forEach((et,J)=>{const q=p[J];if(et.stop=q||null,et.beam.visible=et.ring.visible=et.label.visible=!!q,!q){et.el.remove();return}const lt=t.get(q.island),xt=zE[p.filter(Yt=>Yt.island===q.island).length],[Nt,Et]=xt[V[q.island]=(V[q.island]??-1)+1];let Rt=1;for(;Rt>.3&&!_a(lt.parts,Nt*Rt,Et*Rt);)Rt-=.05;et.pos.set(Nt*Rt,.1,Et*Rt).add(lt.group.position),X&&(et.h=e?1:.01,et.wait=e?0:J*.35);const Qt=M0[q.slot]||M0.eat;et.beam.material.uniforms.uColor.value.set(Qt),et.ring.material.color.set(Qt),et.el.className="route-pin",et.el.style.setProperty("--c",Qt),et.el.setAttribute("aria-label",`第 ${J+1} 站，${q.time} ${q.name}`),et.el.innerHTML=`<i>${J+1}</i><b>${z(q.name)}</b><small>${z(q.time)}</small>`}),X&&w(),X}function H(U){d.forEach((nt,Z)=>nt.el.classList.toggle("now",Z===U)),s==null||s(U)}function B(){if(p.length){if(S(),e){a==null||a();return}P={i:0,t:0,fly:null},v.innerHTML="<span>🚶</span>",m.visible=!0,m.position.copy(T(d[0])),H(0),o==null||o(d[0].pos)}}function O(U){if(P.t+=U,P.fly){const nt=Me(P.t/OE,0,1);if(P.fly.getPoint(nt*nt*(3-2*nt),m.position),nt<1)return;P.fly=null,P.t=0,H(P.i)}else if(P.t>=FE){if(P.i+1>=p.length){S(),a==null||a();return}const nt=d[P.i],Z=d[++P.i];P.t=0,P.fly=A(T(nt),T(Z)),v.innerHTML=`<span>${p[P.i].mode==="ride"?"🚕":"🚶"}</span>`,nt.el.classList.remove("now"),o==null||o(Z.pos)}}let F=0;function N(){if(F++%6)return;const U=((r==null?void 0:r())||[]).map(Z=>Z.getBoundingClientRect()).filter(Z=>Z.width).map(Z=>({l:Z.left,r:Z.right,t:Z.top,b:Z.bottom})),nt=E().map(Z=>{const X=Z.el.getBoundingClientRect(),V=Z.nudge||0;return{p:Z,l:X.left,r:X.right,t:X.top-V,b:X.bottom-V}});nt.sort((Z,X)=>X.t-Z.t);for(const Z of nt){let X=0;for(let V;V=U.find(et=>Z.l<et.r+4&&Z.r>et.l-4&&Z.t+X<et.b+4&&Z.b+X>et.t-4);)X=V.t-5-Z.b;U.push({l:Z.l,r:Z.r,t:Z.t+X,b:Z.b+X}),Math.abs(X-(Z.p.nudge||0))>1&&(Z.p.nudge=X,Z.p.el.style.translate=X?`0 ${X}px`:"")}}function W(U,nt){if(!l.visible)return;const Z=Me(nt/44,.7,7);Math.abs(Z-y)>y*.15&&(y=Z),Math.abs(y-x)>y*.02&&(x+=(y-x)*Math.min(1,U*5),w()),E().forEach(X=>{X.wait-=U,X.wait<=0&&(X.h+=(1-X.h)*(e?1:Math.min(1,U*5)));const V=8*x*X.h;X.beam.position.copy(X.pos),X.beam.scale.set(x,V,x),X.ring.position.copy(X.pos).setY(X.pos.y+.06),X.ring.scale.setScalar(x),X.ring.material.opacity=X.h*.6,X.el.style.opacity=Me(X.h*1.6-.4,0,1),X.label.position.copy(X.pos).setY(X.pos.y+4.6*x*X.h)}),N(),P&&O(U)}return{set:L,start:B,stop:S,update:W,get walking(){return!!P},get points(){return E().map(U=>U.pos)}}}const vs=new Vt,_g={transparent:!0,depthWrite:!1,blending:In},bg=`
varying vec3 vColor;
varying float vA;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  float a = exp(-r2 * 3.4) * (1.0 - r2) * vA;
  gl_FragColor = vec4(vColor, a);
  #include <colorspace_fragment>
}`,BE=`
uniform float uTime;
uniform float uNight;
uniform float uScale;
attribute vec3 aColor;
attribute float aSize;
attribute float aLevel;
varying vec3 vColor;
varying float vA;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float d = -mv.z;
  float flick = 0.86 + 0.14 * sin(uTime * 1.7 + position.x * 3.1 + position.z * 5.3);
  vA = uNight * aLevel * flick * smoothstep(62.0, 105.0, d);
  // 大片的光暈（aSize 大）淡一點，只當底
  vA *= aSize > 4.0 ? 0.26 : 1.0;
  vColor = aColor;
  gl_PointSize = vA > 0.004 ? clamp(aSize * uScale / d, 4.0, 260.0) : 0.0;
  gl_Position = projectionMatrix * mv;
}`,S0=["#ffd08a","#ffc36b","#ffe3b0","#ffb15c","#fff3dc","#ff9f7a","#a9d4ff"];function HE(n,{mobile:t}={}){const e=[],i=[],s=[],o=[],a=[],r=(u,h,d)=>{e.push(...u),vs.set(h),i.push(vs.r,vs.g,vs.b),s.push(d),o.push(0)};for(const u of n){const h=Tn(xi(`glow-${u.id}`)),d=u.group.position,g=u.parts.flat(),v=g.map(A=>A[0]),m=g.map(A=>A[1]),[p,_,x,y]=[Math.min(...v),Math.max(...v),Math.min(...m),Math.max(...m)],P=Math.min(13,Math.max(5,Math.hypot(_-p,y-x)*.24)),E=s.length;r([d.x,d.y+1,d.z],"#ffb866",P*2.4);const T=Math.round((t?5:8)*P);for(let A=0,w=0;A<T*40&&w<T;A++){const S=p+h()*(_-p),L=x+h()*(y-x);h()>Math.exp(-((Math.hypot(S,L)/P)**2))+.012||!_a(u.parts,S,L)||(r([d.x+S,d.y+1.1,d.z+L],S0[Math.floor(h()**1.4*S0.length)],.8+h()*.9),w++)}a.push({id:u.id,from:E,to:s.length,now:0,to01:0})}const l=new xe;l.setAttribute("position",new se(e,3)),l.setAttribute("aColor",new se(i,3)),l.setAttribute("aSize",new se(s,1));const c=new se(o,1).setUsage(kn);l.setAttribute("aLevel",c);const f=new Rs(l,new Be({uniforms:{uTime:_e.uTime,uNight:_e.uNight,uScale:_e.uPointScale},vertexShader:BE,fragmentShader:bg,..._g}));return f.frustumCulled=!1,f.renderOrder=4,{object:f,set(u){a.forEach((h,d)=>{h.to01=u(h.id,d)})},update(u){let h=!1;for(const d of a)Math.abs(d.now-d.to01)<.004||(d.now+=(d.to01-d.now)*Math.min(1,u*5),c.array.fill(d.now,d.from,d.to),h=!0);h&&(c.needsUpdate=!0)}}}const VE=`
uniform float uT;
uniform float uScale;
attribute vec3 aVel;
attribute vec3 aColor;
attribute vec4 aInfo; // 出生時間、壽命、大小、重力
varying vec3 vColor;
varying float vA;
void main() {
  float t = uT - aInfo.x;
  float k = t / aInfo.y;
  if (t < 0.0 || k >= 1.0) {
    vA = 0.0;
    vColor = vec3(0.0);
    gl_PointSize = 0.0;
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  // 空氣阻力：一開始衝很快，後面停住往下掉
  vec3 p = position + aVel * (1.0 - exp(-2.4 * t)) / 2.4;
  p.y -= aInfo.w * t * t;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float tw = k > 0.55 ? 0.65 + 0.35 * sin(uT * 34.0 + position.x * 9.0 + aVel.x * 13.0 + aVel.z * 7.0) : 1.0;
  vA = pow(1.0 - k, 1.25) * tw * 1.25;
  vColor = mix(aColor, vec3(1.0), 0.75 * exp(-t * 7.0));
  gl_PointSize = clamp(aInfo.z * uScale / -mv.z, 2.0, 90.0);
  gl_Position = projectionMatrix * mv;
}`,w0=["#ff5fa2","#ffd23f","#35f0d0","#8f7bff","#ff8a4c","#6fc8ff","#ffffff"],Pf=.9;function GE({mobile:n}={}){const t=n?3600:7e3,e=n?.55:1,i=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*3),a=new Float32Array(t*4).fill(-99),r=new xe,l=[["position",i,3],["aVel",s,3],["aColor",o,3],["aInfo",a,4]].map(([x,y,P])=>{const E=new le(y,P).setUsage(kn);return r.setAttribute(x,E),E}),c={value:0},f=new Rs(r,new Be({uniforms:{uT:c,uScale:_e.uPointScale},vertexShader:VE,fragmentShader:bg,depthTest:!1,..._g}));f.frustumCulled=!1,f.renderOrder=12,f.visible=!1;let u=0,h=0,d=[];function g(x,y,P,E,T,A,w){const S=u++%t;i.set(x,S*3),s.set(y,S*3),vs.set(P),o.set([vs.r,vs.g,vs.b],S*3),a.set([E,T,A,w],S*4),h=Math.max(h,E+T)}const v=()=>{f.visible=!0;for(const x of l)x.needsUpdate=!0};function m(x,{s:y=1,color:P="#ffd23f",color2:E=P,kind:T="ball",n:A=90}){const w=(T==="willow"?17:19)*y,S=Math.random()*.9;for(let L=0;L<A*e;L++){const H=Math.random()*Math.PI*2,B=T==="ring"?0:Math.random()*2-1,O=Math.sqrt(1-B*B),F=w*(T==="ring"?1:.75+Math.random()*.3),N=[O*Math.cos(H),B,O*Math.sin(H)];T==="ring"&&(N[1]=N[2]*S);const W=T==="willow";g([x.x,x.y,x.z],N.map(U=>U*F),L%3?P:E,c.value+Math.random()*.04,(W?2.7:1.7)+Math.random()*.5,y*(W?.95:1.15),y*(W?2.1:1.1))}v()}function p(x,y,P){const E=x.clone();E.y+=y,E.x+=(Math.random()-.5)*y*.3;for(let T=0;T<16;T++){const A=1-(1-T/16)**2,w=x.clone().lerp(E,A);g([w.x,w.y,w.z],[0,0,0],"#ffdf9e",c.value+T/16*Pf,.42,.75*P.s,.4)}v(),d.push({at:c.value+Pf,run:()=>m(E,P)})}function _(x,y,P,E,T,A){const w=document.createElement("canvas");w.width=360,w.height=130;const S=w.getContext("2d",{willReadFrequently:!0});S.font='900 108px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif',S.textAlign="center",S.textBaseline="middle",S.fillText(x,180,68);const L=S.getImageData(0,0,360,130).data,H=[];for(let N=0;N<130;N+=2)for(let W=0;W<360;W+=2)L[(N*360+W)*4+3]>128&&H.push([W,N]);if(!H.length)return;const B=Math.max(...H.map(N=>N[0]))-Math.min(...H.map(N=>N[0])),O=P/B,F=Math.round(n?620:950);for(let N=0;N<F;N++){const[W,U]=H[Math.floor(N/F*H.length)],nt=(W-180+Math.random())*O*2.4,Z=-(U-66+Math.random())*O*2.4;g([y.x,y.y,y.z],[E.x*nt+T.x*Z,E.y*nt+T.y*Z,E.z*nt+T.z*Z],N%5?A:"#ffffff",c.value,3.4+Math.random()*.8,P*.014,P*.004)}v()}return{object:f,LIFT:Pf,burst:m,rocket:p,word:_,after:(x,y)=>d.push({at:c.value+x,run:y}),stop(){d=[]},update(x){if(!d.length&&c.value>h){f.visible=!1;return}c.value+=x;const y=d.filter(P=>P.at<=c.value);if(y.length){d=d.filter(P=>P.at>c.value);for(const P of y)P.run()}}}}const ts={name:"華娛里程",status:"試玩版・規劃中"},hi={window:30,points:[100,200,300],again:100},sa=[{id:"guest",name:"旅人",need:0,perk:"開始累積里程"},{id:"silver",name:"銀卡",need:3,perk:"優先訂位"},{id:"gold",name:"金卡",need:6,perk:"可參加包島之夜"},{id:"black",name:"黑卡",invite:!0,perk:"會員老闆推薦才有，不販售"}],Bh=[{id:"seat",icon:"🛋",name:"離峰升級好位",text:"平日換包廂或前排",cost:300},{id:"mystery",icon:"🎫",name:"神秘登機證",text:"換了才知道今晚飛哪家",cost:300},{id:"fast",icon:"⚡",name:"免排隊快速通關",text:"熱門時段直接進場",cost:600},{id:"island",icon:"🏝",name:"包島之夜入場",text:"會員店聯合活動",cost:1e3,tier:"gold"}],Te={region:"north",island:"zhongshan",name:"中山北車",area:"台北中山北車",seats:8},_r=[{id:"s1",name:"示範餐廳",venue:"food",offer:"平日套餐升級"},{id:"s2",name:"示範酒吧",venue:"bar",offer:"離峰留好位"},{id:"s3",name:"示範 Live House",venue:"live",offer:"平日場次前排"},{id:"s4",name:"示範 KTV",venue:"ktv",offer:"平日包廂升級"},{id:"s5",name:"示範桌遊店",venue:"game",offer:"平日體驗名額"},{id:"s6",name:"示範舒壓館",venue:"relax",offer:"白天體驗時段"},{id:"s7",name:"示範派對空間",venue:"club",offer:"平日派對入場名額"},{id:"s8",name:"示範宵夜店",venue:"food",offer:"宵夜免排隊"}],$u=12,Mg=[..._r.map(n=>n.offer),"聯合活動場地","還沒想好，先聊聊"],Ji={bonus:200,slots:["平日 14:00–17:00","平日 18:00 前","平日 21:00 後","週日晚上"],counts:[3,5,10]},js={bonus:300,stops:3},Sc=[{id:"xmas",icon:"🎄",name:"聖誕節",from:"12-24",to:"12-26",act:"點亮聖誕樹",show:5,done:"聖誕快樂",route:{name:"交換禮物之夜",stops:["food","game","club"],bonus:500}},{id:"newyear",icon:"🎆",name:"跨年",from:"12-31",to:"01-01",act:"一起倒數",show:10,done:"{year} 新年快樂",route:{name:"一路唱到明年",stops:["food","ktv","live"],bonus:500}},{id:"valentine",icon:"💘",name:"情人節",from:"02-13",to:"02-14",act:"放出愛心",show:3,done:"情人節快樂",route:{name:"兩個人的一晚",stops:["relax","food","live"],bonus:500}}],WE=7,io=[{id:"ximen",name:"西門萬華",icon:"🎬"},{id:"east",name:"東區",icon:"🛍"},{id:"xinyi",name:"信義松山",icon:"🌃"}],Hh={bonus:500},ji={guests:60,from:720,to:1200},XE={gift:"伴手禮",class:"體驗課程",relax:"舒壓放鬆",stay:"住宿露營"},De="2026-12-22",Ke="店家官網",jE=[{island:"gongguan",key:"hochia",cat:"noodle",name:"好呷拉麵 師大店",addr:"台北市大安區師大路49巷12-1號",links:{web:"https://www.hochia203.com/article-Information.html",ig:"https://www.instagram.com/hochiaramen/"},tips:["開幕公告寫 11:30–14:30、17:00–22:30，公休日請先確認"],source:Ke,checked:De},{island:"zhongshan",key:"cheeseduke",cat:"dessert",name:"起士公爵 京站店",addr:"台北市大同區承德路一段1號B3",hours:"Su-Th 11:00-21:30; Fr-Sa 11:00-22:00",links:{web:"https://shop.cheeseduke.com.tw/pages/where-to-buy"},source:Ke,checked:De},{island:"zhongshan",key:"chirlebrown",cat:"dessert",name:"查理布朗 台北車站店",addr:"台北市中正區北平西路3號1樓",hours:"Mo-Su 10:00-22:00",links:{web:"https://www.chirlebrown.com.tw/pages/stories"},tips:["靠近台北車站南二門"],source:Ke,checked:De},{island:"zhongshan",key:"mrsbear",cat:"dessert",name:"熊夫人甜點",addr:"台北市中山區中原街160號1樓",hours:"Mo-Fr 10:00-19:00; Sa 15:00-21:00; Su off",links:{web:"https://www.mrsbear.tw/",fb:"https://www.facebook.com/mrsbeardessert/"},tips:["甜點私廚只在週六，要先預約"],source:Ke,checked:De},{island:"zhongshan",key:"dengyi",cat:"drink",sub:"漢方茶",name:"登義 南西分行",addr:"台北市中山區南京西路14號4樓",hours:"Su-Th 11:00-22:00; Fr-Sa 11:00-22:30",links:{web:"https://www.dengyihanyo.com/pages/physical-stores",ig:"https://www.instagram.com/dengyi1985/"},tips:["在誠品生活南西店裡"],source:Ke,checked:De},{island:"xindian",key:"dengyi",cat:"drink",sub:"漢方茶",name:"登義 新店分行",addr:"新北市新店區中興路三段70號B1",hours:"Su-Th 11:00-21:30; Fr-Sa 11:00-22:00",links:{web:"https://www.dengyihanyo.com/pages/physical-stores",ig:"https://www.instagram.com/dengyi1985/"},tips:["在裕隆城裡"],source:Ke,checked:De},{island:"dadaocheng",key:"cfhoney",cat:"gift",sub:"蜂蜜專賣",name:"泉發蜂蜜 民族總店",addr:"台北市大同區民族西路218號",links:{web:"https://www.cfhoney.com/"},tips:["官網寫 10:00–19:00，公休日請先確認"],source:Ke,checked:De},{island:"xinyi",key:"suntone",cat:"dessert",sub:"漢餅糕點",name:"三統漢菓子 永春總店",addr:"台北市信義區松山路315-5號",hours:"Mo-Su 08:30-21:00",links:{web:"https://www.suntone.com.tw/pages/store-information"},source:Ke,checked:De},{island:"xinyi",key:"shengred",cat:"hotpot",name:"深紅鍋物 民權店",addr:"台北市松山區民權東路三段106巷32號",hours:"Mo 17:00-22:00; Tu-Fr 11:30-14:00,17:00-22:00; Sa-Su 11:00-15:00,17:00-22:00",links:{web:"https://www.shengred.com/pages/branch-location"},source:Ke,checked:De},{island:"xinyi",key:"goldjoy",cat:"class",sub:"共享空間、課程",name:"鑫喜文創",addr:"台北市信義區忠孝東路五段71巷11弄25號1樓",links:{web:"https://goldjoy.com.tw/"},tips:["開放時間和課程看官網公告"],source:Ke,checked:De},{island:"gongguan",key:"howhowgym",cat:"sport",sub:"健身房",name:"好好健身 東門店",addr:"台北市大安區信義路二段36號1樓",links:{web:"https://www.howhowgym.com/dongmenclub",ig:"https://www.instagram.com/howhowgym/"},source:Ke,checked:De},{island:"wenshan",key:"dfacademy",cat:"class",sub:"樂齡課程",name:"多扶學堂",addr:"台北市文山區羅斯福路五段214號2樓",links:{web:"https://dfacademy.tw/"},tips:["開課時間看官網公告"],source:Ke,checked:De},{island:"keelung",key:"tanuki",cat:"meal",sub:"燒肉",name:"狸小路燒肉 廟口店",addr:"基隆市仁愛區愛二路43號1樓",hours:"Mo-Su 11:30-23:30",links:{fb:"https://www.facebook.com/tanukikoji/"},source:"公開食記（2026-06-30）",checked:De},{island:"northcoast",key:"daybreak",cat:"stay",sub:"九份民宿",name:"曉宅山",addr:"新北市瑞芳區豎崎路49號",links:{web:"https://daybreaktw.com",ig:"https://www.instagram.com/daybreak_tw/"},reserve:!0,source:Ke,checked:De},{island:"xitun",key:"arbaking",cat:"dessert",name:"法布甜 大墩創始店",addr:"台中市西屯區大墩路979號",hours:"Mo-Su 10:00-21:00",links:{web:"https://www.arbaking.com.tw/pages/faputien-store-locations"},source:Ke,checked:De},{island:"xitun",key:"hongchuan",cat:"gift",sub:"酒類專賣",name:"弘川藏酒閣 黎明店",addr:"台中市西屯區黎明路三段30號",adult:!0,links:{web:"https://www.9cow.com.tw/",ig:"https://www.instagram.com/hongchuan2021_/"},tips:["營業時間各處寫的不同，出發前先確認","未滿 18 歲不能買酒；喝酒不開車，飲酒過量有害健康"],source:Ke,checked:De},{island:"xitun",key:"viyang",cat:"relax",name:"VIYANG 孋樣 台中店",addr:"台中市西屯區市政北七路155號",links:{web:"https://www.viyang.com.tw/?page_id=17071"},tips:["官網寫 11:00–20:00，公休日請先確認"],source:Ke,checked:De},{island:"nantun",key:"redang",cat:"meal",sub:"南洋蔬食",name:"熱浪小島 大墩店",addr:"台中市南屯區大墩路868號",links:{web:"https://www.pulau-redang.com/"},tips:["外送平台寫 11:00–20:00，內用時間請先確認"],source:Ke,checked:De},{island:"zhubei",key:"litiezhu",cat:"hotpot",name:"李鐵柱火鍋村 竹北店",addr:"新竹縣竹北市光明一路266號",hours:"Mo-Th 11:30-14:30,17:30-22:30; Fr 11:30-14:30,17:30-23:00; Sa 11:30-23:00; Su 11:30-22:30",links:{web:"https://inline.app/booking/-M7a9o8kmXRfWdLAfEUD:inline-live-1"},source:"公開報導（2026-04-17）",checked:De},{island:"zhubei",key:"jiaben",cat:"meal",sub:"川湘合菜",name:"阿本家 竹北文和店",addr:"新竹縣竹北市文和街90號",links:{ig:"https://www.instagram.com/jia.ben.a/"},tips:["各平台寫的營業時間不同，出發前先確認"],source:"店家 Instagram",checked:De},{island:"zhudong",key:"woorao",cat:"stay",sub:"豪華露營",name:"蟬說：霧繞",addr:"新竹縣五峰鄉桃山村白蘭298之3號",links:{web:"https://www.chanshuo.tw/building"},reserve:!0,source:"店家官網與訂房頁",checked:De},{island:"zhudong",key:"wooyuu",cat:"stay",sub:"豪華露營",name:"蟬說：霧語",addr:"新竹縣五峰鄉桃山村白蘭315之5號",links:{web:"https://www.chanshuo.tw/building"},reserve:!0,source:"店家官網與訂房頁",checked:De},{island:"zhushan",key:"xitou",cat:"stay",sub:"露營",name:"蟬說：溪頭",addr:"南投縣鹿谷鄉森林巷9號",links:{web:"https://www.chanshuo.tw/building"},reserve:!0,source:"店家官網與訂房頁",checked:De},{island:"tainan",key:"dlsveg",cat:"breakfast",sub:"蔬食早午餐",name:"得來素 台南裕文店",addr:"台南市東區裕文路15號",links:{web:"https://www.dlsveg.com.tw/index.php?module=intro&mn=3"},tips:["2025 年食記寫 06:30–13:30、不定期公休，出發前先確認"],source:Ke,checked:De},{island:"chiayi",key:"reshock",cat:"cafe",name:"里響咖啡",addr:"嘉義市東區中正路355號",hours:"Mo-Su 10:00-20:00",links:{web:"https://www.reshockcoffee.com/"},source:Ke,checked:De}],br={meal:"🍽",snack:"🥟",noodle:"🍜",hotpot:"🍲",breakfast:"🥪",cafe:"☕",dessert:"🍰",drink:"🧋",bar:"🍻",fast:"🍔",movie:"🎬",ktv:"🎤",games:"🕹",sport:"🏸",museum:"🖼",stage:"🎭",park:"🎡",bath:"♨️",outdoor:"🌳",gift:"🎁",class:"🎨",relax:"💆",stay:"🏡"},Sg=["meal","noodle","snack","hotpot","breakfast","fast","cafe","dessert","drink","bar","gift"],Vh=["outdoor","museum","park","movie","ktv","games","sport","stage","bath","class","relax","stay"];Object.assign(Qn,XE);function qE(n,[t,e,i,s,o,a,r,l,c]){var f;return{id:`${n}-${c}`,island:n,real:!0,place:!0,kind:t?"play":"eat",name:i,cat:e,sub:Qn[e]||"",icon:br[e]||"📍",addr:a||"",lat:s,lon:o,osm:c,links:l?{web:l}:{},week:Oh(r),price:null,visits:0,source:{note:"OpenStreetMap",checked:nh},hoursFrom:(f=cd[`${n}-${c}`])!=null&&f.hours?{...cd[`${n}-${c}`],checked:Rv}:null}}function YE(n){return{id:`${n.island}-p${n.key}`,island:n.island,real:!0,place:!0,partner:!0,kind:Vh.includes(n.cat)?"play":"eat",name:n.name,cat:n.cat,sub:n.sub||Qn[n.cat]||"",icon:br[n.cat]||"📍",addr:n.addr,links:n.links||{},week:Oh(n.hours||""),adult:!!n.adult,flags:n.reserve?{reserve:!0}:null,tips:n.tips||[],price:null,visits:0,source:{note:n.source,checked:n.checked}}}const Bu=Object.fromEntries(Object.keys(em).map(n=>[n,jE.filter(t=>t.island===n).map(YE)])),Mr=Object.fromEntries(Object.entries(em).map(([n,t])=>[n,[...t.map(e=>qE(n,e)),...Bu[n]]])),KE={rice:"meal",stirfry:"meal",play:"games"},mn=n=>n.place?n.cat:KE[n.cat]||n.cat,Ql=n=>n.kind||(n.cat==="play"?"play":"eat"),es=[...ao.filter(n=>n.real),...Object.values(Mr).flat()],ZE=Object.fromEntries(Object.values(Mr).flat().map(n=>[n.id,n])),Pe=n=>yr[n]||ZE[n]||null;function wc(n,t){if((n==null?void 0:n.lat)==null||(t==null?void 0:t.lat)==null)return null;const e=Math.PI/180,i=(t.lon-n.lon)*e*Math.cos((n.lat+t.lat)/2*e),s=(t.lat-n.lat)*e;return Math.hypot(i,s)*6371e3}const Hu=n=>n<1e3?`${Math.max(10,Math.round(n/10)*10)} 公尺`:`${(n/1e3).toFixed(1)} 公里`;function JE(n,t=4){return(Mr[n.island]||[]).filter(e=>e.id!==n.id&&e.kind==="eat").map(e=>({p:e,m:wc(n,e)})).filter(e=>e.m!=null).sort((e,i)=>e.m-i.m).slice(0,t)}const li=Math.PI,E0=()=>new Promise(n=>requestAnimationFrame(()=>n())),QE=[[0,"#0a1030","#1f2b56","#46568a","#252f5a","#a9bcff",.55,"#6c80c2","#3a3050",.8],[4.6,"#0d1436","#26325f","#4a5a8c","#27315c","#a9bcff",.55,"#6c80c2","#3a3050",.8],[5.6,"#33437a","#e9a07f","#e8c1b3","#8f86a8","#ffb38a",1,"#a5a8d6","#6e5b62",.85],[6.5,"#5f8fd0","#ffd2a8","#fff0e2","#d9cbd0","#ffc896",1.8,"#cfdcf5","#9a8a72",1.05],[8.2,"#3f9be6","#cbe8ff","#ffffff","#bcd6ef","#fff1dc",2.45,"#d6ecff","#9c8a6a",1.2],[15.8,"#3f9be6","#cbe8ff","#ffffff","#bcd6ef","#fff1dc",2.45,"#d6ecff","#9c8a6a",1.2],[17.4,"#5d86c4","#ffd6a8","#fff2e4","#e5cdc6","#ffc78a",2,"#e6dcf0","#a08868",1.1],[18.3,"#3d4c8c","#ff9a6b","#f7c3a6","#a88da6","#ff8f5e",1.25,"#b4a6d6","#7b6066",.92],[19.3,"#18204c","#5b4b7e","#66639a","#353563","#a9b8ff",.62,"#7a84c4","#433556",.84],[20.6,"#0a1030","#1f2b56","#46568a","#252f5a","#a9bcff",.55,"#6c80c2","#3a3050",.8],[24,"#0a1030","#1f2b56","#46568a","#252f5a","#a9bcff",.55,"#6c80c2","#3a3050",.8]],_l=QE.map(n=>n.map(t=>typeof t=="string"?new Vt(t):t)),t3=new Vt("#8d99a6"),e3=new Vt("#1c2330");function n3(n){let t=0;for(;t<_l.length-2&&_l[t+1][0]<=n;)t++;const e=_l[t],i=_l[t+1],s=Me((n-e[0])/(i[0]-e[0]||1),0,1),o=a=>typeof e[a]=="number"?Pv(e[a],i[a],s):e[a].clone().lerp(i[a],s);return{top:o(1),horizon:o(2),seaLight:o(3),seaShade:o(4),sun:o(5),sunI:o(6),hemiSky:o(7),hemiGround:o(8),hemiI:o(9)}}const Lf=["#9b5de5","#ff3b3b","#ff8c1a","#ffd60a","#2ec46b","#2f8dff","#5a4fff"],T0={rain:{c1:"#4a6fa5",c2:"#24395f",icon:"☔"},late:{c1:"#3a0ca3",c2:"#f72585",icon:"🌙"},morning:{c1:"#ffb703",c2:"#fb5607",icon:"🍳"},afternoon:{c1:"#06d6a0",c2:"#118ab2",icon:"🍰"},evening:{c1:"#ff5fa2",c2:"#5e60ce",icon:"🍻"}};function wg(n,t){const e=n/60;return t?"rain":e>=22||e<4?"late":e<11?"morning":e<17?"afternoon":"evening"}const Df=new Map;function i3(n,t,e){const i=[];for(const o of n){let a=0;for(let f=0;f<o.length;f++){const[u,h]=o[f],[d,g]=o[(f+1)%o.length];a+=u*g-d*h}const r=a>0?1:-1,l=o.length,c=o.map((f,u)=>{const h=o[(u+l-1)%l],d=o[(u+1)%l],g=[f[0]-h[0],f[1]-h[1]],v=[d[0]-f[0],d[1]-f[1]],m=Math.hypot(...g)||1,p=Math.hypot(...v)||1,_=[r*(g[1]/m+v[1]/p),-r*(g[0]/m+v[0]/p)],x=Math.hypot(..._)||1;return[_[0]/x,_[1]/x]});for(let f=0;f<l;f++){const u=(f+1)%l,h=(d,g)=>[o[d][0]+c[d][0]*g,0,o[d][1]+c[d][1]*g];i.push(...h(f,t),...h(u,t),...h(u,e),...h(f,t),...h(u,e),...h(f,e))}}const s=new xe;return s.setAttribute("position",new se(i,3)),s}function If(n,t,e,i){const s=new En({color:n,transparent:!0,opacity:t,depthWrite:!1,side:$n,blending:In}),o=new pe(new xe,s);return o.renderOrder=3,o.visible=!1,o.userData.w=[e,i],o}function kf(n,t,e){const i=`${t.id}:${n.userData.w.join(",")}`;Df.has(i)||Df.set(i,i3(t.parts,...n.userData.w)),n.geometry=Df.get(i),n.position.copy(t.group.position).setY(e)}async function s3(n,{mobile:t,onProgress:e}={}){var oe;const{scene:i,camera:s,controls:o,renderer:a}=n,r=Math.min(8,a.capabilities.getMaxAnisotropy()),l=Sw(),c=Tw(),f=Aw(t?9:14);i.add(l.object,c.object,f.object);const u=[],h=new Map,d=Ge.length+2;for(let C=0;C<Ge.length;C++){const K=Ge[C],st=ew(K,Zi[K.id]||[],{mobile:t,aniso:r});i.add(st.group),u.push(st),h.set(K.id,st),e==null||e((C+1)/d,K.name),await E0()}const g=ow({});i.add(g.group),h.set("event",g);const v=lw(u,g);i.add(v.object),e==null||e((Ge.length+1)/d,"活動島"),await E0();const m=[...u,g],p=new Map;for(const C of m)for(const K of C.shops)p.set(K.shop.id,K);const _=[],x=[],y=[],P=[],E=[],T=[];let A=null;const w=(C,K,st)=>{C.type==="halo"?(_.push({pos:K,color:C.color,size:C.size}),x.push(C.shop||null)):C.type==="pool"?(y.push({pos:K,color:C.color,r:C.r}),P.push(C.shop||null)):C.type==="steam"||C.type==="smoke"||C.type==="incense"?(E.push({pos:K,kind:C.type==="steam"?C.big?"big":"steam":C.type}),T.push(C.shop||null)):C.type==="beacon101"&&(A={island:st,pos:K,top:C.top})};for(const C of m)for(const K of C.marks)w(K,K.pos.clone().add(C.group.position),C);for(const C of v.marks)w(C,C.pos.clone(),null);let S=null;if(A){const C=new En({color:"#2f8dff",transparent:!0,opacity:0,depthWrite:!1}),K=new We;for(let st=0;st<8;st++){const tt=new pe(new Di(.845,.845,.09,4,1,!0),C);tt.rotation.y=li/4,tt.position.set(A.pos.x,1.45+st*.97+.9,A.pos.z),K.add(tt)}i.add(K),_.push({pos:new D(A.pos.x,A.top+.2,A.pos.z),color:"#ffffff",size:3.2}),x.push(null),S={mat:C,halo:_.length-1,group:K}}const L=hg(_),H=dw(y),B=vw(E),O=_w(t?1400:3200);i.add(L.object,H.object,B.object,O.object);const F=matchMedia("(prefers-reduced-motion: reduce)").matches,N=HE(u,{mobile:t}),W=GE({mobile:t});i.add(N.object,W.object);const U=rE(u,{mobile:t,eventBuilt:g});i.add(U.object);const nt=new Map(m.map(C=>[C.id,C.group.position.clone().setY(.6)])),Z=new Map([...p.values()].map(C=>[C.shop.id,new D(C.x,C.spec.H*.75,C.z+1.2).add(h.get(C.island).group.position)])),X=PE(nt,Z,{mobile:t});i.add(X.object);const V=h.has(Te.island)?NE(h.get(Te.island),{onPick:C=>wi("neon",C),reduced:F}):null,et=$E(i,h,{calm:F,onPick:C=>wi("route-pin",C),onStep:C=>wi("route-step",C),focusStop:C=>Cr(C),focusAll:()=>Un(),avoid:()=>[...Et.island.values()].map(C=>C.el)});for(const C of["pointerdown","wheel"])a.domElement.addEventListener(C,()=>et.stop(),{passive:!0});const J=If("#fff2b3",.75,.08,.5),q=If("#ff7a59",.95,.1,.7);i.add(J,q);const lt=[0,1,2].map(()=>{const C=If("#ffe066",1,0,1);return i.add(C),C});let xt=0;function Nt(C,K=5){lt.forEach((st,tt)=>{const pt=h.get(C[tt]);st.visible=!!pt,pt&&kf(st,pt,.05)}),xt=K}const Et={island:new Map,shop:new Map};for(const C of m){const K=C.id==="event"?$l:C.data,st=document.createElement("button");st.className=`isl-label${C.id==="event"?" is-event":""}`,st.dataset.id=C.id,st.innerHTML=`<span class="tok c-${C.id==="event"?"ev":K.city}"></span><span class="nm">${z(K.name)}</span><span class="heat"><i></i></span>`,st.addEventListener("click",pt=>{pt.stopPropagation(),Ie(C.id==="event"?"event":"island",C.id)});const tt=new Ai(st);tt.position.copy(C.anchor),C.group.add(tt),Et.island.set(C.id,{obj:tt,el:st})}for(const C of p.values()){const K=document.createElement("button");K.className=`shop-label${C.shop.real?"":" demo"}`,K.dataset.id=C.shop.id,K.innerHTML=`<span class="ic">${C.shop.icon||((oe=ac[C.shop.cat])==null?void 0:oe.icon)||"🍴"}</span><span class="tx"><b>${z(C.shop.name)}${C.shop.real?"":'<i class="dm">示範</i>'}</b><em></em></span>`,K.addEventListener("click",tt=>{tt.stopPropagation(),Ie("shop",C.shop.id)});const st=new Ai(K);st.position.copy(C.anchor),st.visible=!1,h.get(C.island).group.add(st),Et.shop.set(C.shop.id,{obj:st,el:K})}const Rt=()=>{var C;return ft.view==="shop"?(C=Pe(ft.shopId))==null?void 0:C.island:["island","event"].includes(ft.view)?ft.islandId:null},Qt=new Rp,Yt=EE(i,s,U,{calm:F,mobile:t,where:()=>h.has(Rt())?Rt():null,busy:()=>mt!=null||W.object.visible||!!document.querySelector(".modal.in"),now:()=>({mow:ci(),rain:ft.rain,live:ft.live}),avoid:()=>[...Et.shop.values(),...Et.island.values()].map(C=>C.el),blocked:C=>{const K=C.distanceTo(s.position);Qt.set(s.position,C.clone().sub(s.position).normalize());const[st]=Qt.intersectObjects(h.get(Rt()).pickables.slice(0,-1),!1);return!!st&&st.distance<K-1.1},room:()=>{const{W:C,H:K}=n.size(),st=n.insets();return{W:C,H:K,l:st.left,r:C,t:st.top,b:K-st.bottom}}}),te=document.createElement("div");te.className="pin3d",te.innerHTML="<span>📍</span>";const $=new Ai(te);$.visible=!1,i.add($);const rt=240,yt=new Ri(new vc(.12,8,6),new En({color:"#ffd23f",fog:!1}),rt);yt.frustumCulled=!1,yt.count=0;const ut=new ce;let wt=null,Ht=[];function I(C,K){var vt;if(!K.lm)return null;const st=(vt=[...C.slots||new Map].find(([,Q])=>Q===K.lm))==null?void 0:vt[0];if(!st)return null;const[tt,pt]=Je.slots[st];return new D(tt,pt<0?3.6:1.4,pt)}function M(C,K){var Q,Dt;for(const ht of Ht)(Q=ht.parent)==null||Q.remove(ht);Ht=[],(Dt=yt.parent)==null||Dt.remove(yt),wt=null;const st=C&&h.get(C);if(!st||!(K!=null&&K.length))return;wt=C;const tt=[];for(const ht of K){const Pt=I(st,ht.at);if(!Pt)continue;ht.state!=="secret"&&tt.push(Pt);const jt=document.createElement("button");jt.className=`arc-pin ${ht.state}`,jt.innerHTML=`<b>${z(ht.label)}</b>`,jt.addEventListener("click",de=>{de.stopPropagation(),wi("arc-pin",ht.key)});const ee=new Ai(jt);ee.position.copy(Pt),st.group.add(ee),Ht.push(ee)}let pt=0;const vt=new D;for(let ht=0;ht<tt.length-1&&pt<rt;ht++){const Pt=tt[ht],jt=tt[ht+1],ee=Math.hypot(jt.x-Pt.x,jt.z-Pt.z),de=new D((Pt.x+jt.x)/2,Math.max(Pt.y,jt.y)+.8+ee*.16,(Pt.z+jt.z)/2),ge=Math.max(2,Math.round((ee+Math.abs(jt.y-Pt.y))/.42));for(let Se=1;Se<ge&&pt<rt;Se++){const xn=Se/ge;vt.copy(Pt).multiplyScalar((1-xn)**2).addScaledVector(de,2*xn*(1-xn)).addScaledVector(jt,xn*xn),yt.setMatrixAt(pt++,ut.makeTranslation(vt.x,vt.y,vt.z))}}yt.count=pt,pt&&(yt.instanceMatrix.needsUpdate=!0,st.group.add(yt))}const b=new D,k=new D(-.42,.8,.5).normalize(),it=new D,gt=new D,ct=new Vt;let kt=0,Lt=null,St=new Map;function ie(){const C=El(),K=ci(),st=C/60;kt=Lv(C);const tt=ft.rain?1:0;QM(kt,tt),X.setNight(kt);const pt=n3(st);if(tt){const ht=t3.clone().lerp(e3,kt);for(const Pt of["top","horizon","seaLight","seaShade","hemiSky"])pt[Pt].lerp(ht,Pt==="seaShade"?.55:.68);pt.sunI*=.35,pt.hemiI*=.92}l.uniforms.uTop.value.copy(pt.top),l.uniforms.uHorizon.value.copy(pt.horizon),l.uniforms.uBottom.value.copy(pt.horizon).lerp(pt.seaShade,.5),c.uniforms.uLight.value.copy(pt.seaLight),c.uniforms.uShade.value.copy(pt.seaShade),ct.copy(pt.horizon).lerp(pt.seaShade,.35),i.fog.color.copy(ct),n.sun.color.copy(pt.sun),n.sun.intensity=pt.sunI,n.hemi.color.copy(pt.hemiSky),n.hemi.groundColor.copy(pt.hemiGround),n.hemi.intensity=pt.hemiI,f.material.color.copy(pt.seaLight),f.material.emissive.copy(pt.seaLight),f.material.emissiveIntensity=.22*(1-kt)+.06;const vt=Me((st-6)/12.5,0,1)*li;b.set(Math.cos(vt)*.8,.18+Math.sin(vt)*.85,.62).normalize(),it.copy(b).lerp(k,kt).normalize(),it.dot(gt)<.99995&&(gt.copy(it),n.setSun(it)),c.setShadows(m.map(ht=>ht.group.position.clone().setY(-5)),it),St=new Map;for(const ht of p.values()){const Pt=ii(ht.shop,K);St.set(ht.shop.id,Pt),ht.shutter.target=Pt.open?0:1,ht.signMat.emissiveIntensity=Pt.open?.3+1.15*kt:.04,ht.signMat.color.setScalar(Pt.open?1:.55+.45*(1-kt));const jt=Et.shop.get(ht.shop.id);jt.el.classList.toggle("closed",!Pt.open);const ee=Pt.closing?Pt.label:"營業中";jt.el.querySelector("em").textContent=Pt.open?ht.shop.real?ee:`${ih(Pt.crowd)}・${ee}`:Pt.label}const Q=ht=>{var Pt;return ht?(Pt=St.get(ht))==null?void 0:Pt.open:!0};if(x.forEach((ht,Pt)=>L.set(Pt,Q(ht)?1:0)),P.forEach((ht,Pt)=>H.set(Pt,Q(ht)?1:0)),T.forEach((ht,Pt)=>B.setEmitter(Pt,ht?Q(ht)?1:0:1)),S){const ht=Lf[fd()];S.mat.color.set(ht),S.mat.opacity=kt*.9,L.set(S.halo,1)}L.commit(),H.commit(),B.commit(),U.setTime(K,ft.rain);for(const ht of m){const Pt=Et.island.get(ht.id),jt=U.activity(ht.id);Pt.el.querySelector(".heat i").style.width=`${Math.round(jt*100)}%`,Pt.el.classList.toggle("busy",jt>.62)}Tt();const Dt=wg(C,ft.rain);if(Dt!==Lt){Lt=Dt;const ht=$l.themes[Dt];g.screen.draw({...ht,...T0[Dt]},T0[Dt].icon);const Pt=Et.island.get("event");Pt.el.querySelector(".nm").textContent=ht.name}me()}let mt=null;function Tt(){mt==null?N.set(C=>.4+.75*U.activity(C)):N.set((C,K)=>K<Math.round(mt*u.length)?1.35:0)}function zt(C){mt=C,Tt()}function qt(C){if(F)return;const{W:K,H:st}=n.size(),tt=n.insets(),vt=2*s.position.distanceTo(o.target)*Math.tan(s.fov*li/360)/(st+Math.abs(tt.bottom-tt.top)),Q=vt*(K-tt.left),Dt=vt*(st-tt.top-tt.bottom),ht=Me(Math.min(Q/58,Dt*1.7/100),.5,14),Pt=Se=>Se[Math.floor(Math.random()*Se.length)],jt=(Se,xn=1)=>W.rocket(Se.group.position.clone().setY(1),(9+Math.random()*7)*ht,{s:ht*xn*(.75+Math.random()*.45),color:Pt(w0),color2:Pt(w0),kind:Pt(["ball","ball","ring","willow"]),n:125});for(const Se of u)jt(Se,.8);for(let Se=0;Se<46;Se++)W.after(1+Se*.22,()=>jt(Pt(u)));if(A)for(let Se=0;Se<26;Se++)W.after(W.LIFT+Se*.22,()=>W.burst(new D(A.pos.x,2+Se%8*1.1,A.pos.z),{s:.5*ht,color:Lf[Se%7],color2:"#ffffff",kind:"ring",n:26}));const ee=new D,de=new D,ge=(Se,xn,An)=>{s.matrixWorld.extractBasis(ee,de,new D),W.word(Se,o.target.clone().addScaledVector(de,Dt*.14),Math.min(Q*xn,Dt*1.5),ee,de,An)};W.after(W.LIFT+1.1,()=>ge(String(C),.62,"#ffd23f")),W.after(W.LIFT+5.6,()=>ge("呷飽",.5,"#ff7ab0"))}function Ot(){W.stop(),zt(null)}let Zt=!0,Jt=null;function me(){const C=ci();let K,st=!1;if(ft.view==="tonight"){X.set([]);return}if(Jt&&ft.view==="finder"){X.set(Jt,{channel:null,route:!0});return}if(ft.view==="miles"&&V){X.set([]);return}ft.view==="shop"&&ft.shopId?(K=zl(C,{shopId:ft.shopId,mode:ft.flowMode,rain:ft.rain}),st=!0):(ft.view==="island"||ft.view==="event")&&ft.islandId&&ft.islandId!=="event"?(K=zl(C,{islandId:ft.islandId,mode:ft.flowMode,rain:ft.rain,limit:40}),st=!0):K=zl(C,{mode:ft.flowMode,rain:ft.rain,limit:t?34:48}),X.set(K,{channel:ft.flowChannel,focused:st,strong:ft.view==="flows"})}function G(C,K,st=1){const{W:tt,H:pt}=n.size(),vt=n.insets(),Q=pt+Math.abs(vt.bottom-vt.top),Dt=Math.tan(s.fov*li/360),ht=Dt*(pt-vt.bottom-vt.top)/Q,Pt=Dt*(tt-vt.left)/Q;return Math.max(K/ht,C*st/Pt)}const It=()=>{const{W:C,H:K}=n.size(),st=K>C*1.1,tt=nm,pt=(tt.maxX-tt.minX)/2+6,vt=(tt.maxZ-tt.minZ)/2+6,Q=vt>pt,Dt=Me(G(pt,vt*(Q?.95:.8),st?.97:1),120,1400),ht=(tt.minZ+tt.maxZ)/2+(Q?-vt*.08:4);return ae({target:new D((tt.minX+tt.maxX)/2,0,ht),dist:Dt,polar:st?.62:Q?.64:.72,azim:0})},dt=new On,bt=new qo,Ft=new D;function $t(C,K){dt.copy(s),dt.position.setFromSpherical(bt.set(C.dist,C.polar,C.azim)).add(C.target),dt.lookAt(C.target),dt.updateMatrixWorld();const{W:st,H:tt}=n.size(),pt={top:1/0,bot:-1/0,left:1/0,right:-1/0};for(const{p:vt,hw:Q}of K){Ft.copy(vt).project(dt);const Dt=(Ft.x+1)/2*st,ht=(1-Ft.y)/2*tt;pt.top=Math.min(pt.top,ht),pt.bot=Math.max(pt.bot,ht),pt.left=Math.min(pt.left,Dt-Q),pt.right=Math.max(pt.right,Dt+Q)}return pt}function ae(C){const{W:K,H:st}=n.size(),tt=n.insets(),pt=24,vt=tt.top+pt,Q=st-tt.bottom-pt,Dt=tt.left+8,ht=K-8;if(Q-vt<80||ht-Dt<120)return C;const Pt=[...Et.island.values()].map(ee=>({p:ee.obj.getWorldPosition(new D),hw:(ee.el.offsetWidth||70)/2})),jt=ee=>2*ee*Math.tan(s.fov*li/360)/(st+Math.abs(tt.bottom-tt.top));for(let ee=0;ee<8;ee++){let de=$t(C,Pt);if(de.top>=vt-2&&de.bot<=Q+2&&de.left>=Dt-2&&de.right<=ht+2)break;const ge=Math.max((de.bot-de.top)/(Q-vt),(de.right-de.left)/(ht-Dt));ge>1&&(C.dist=Math.min(C.dist*ge*1.03,3600),de=$t(C,Pt)),C.target.x+=((de.left+de.right)/2-(Dt+ht)/2)*jt(C.dist),C.target.z+=((de.top+de.bot)/2-(vt+Q)/2)*jt(C.dist)/Math.cos(C.polar)}return C}const ke=["overview","finder","flows","passport","guild","miles"];function en(C=!1){if(ft.view==="miles"&&V){gn(C);return}if(ft.view==="tonight"){et.walking||Un(C);return}ke.includes(ft.view)&&(C?ki(It()):n.flyTo(It(),.9))}function be(C,K){const st=h.get(C);if(!st)return;const tt=st.group.position,pt=n.size().H>n.size().W,vt=Me(pt?G(7,6.5):G(10,9),28,80),Q={target:new D(tt.x,.5,tt.z+.4),dist:vt,polar:.92,azim:0};n.flyTo(Q,1.5)}function gn(C){const K=h.get(Te.island).group.position,st=n.size().H>n.size().W,tt={target:new D(K.x,.5,K.z+(st?-4.4:-2)),dist:Me(st?G(8.6,8.5):G(10,10),28,80),polar:.92,azim:0};C?ki(tt):n.flyTo(tt,1.5)}function Un(C){const K=et.points;if(!K.length)return;const st=n.size().H>n.size().W,tt=K.map(ge=>ge.x),pt=K.map(ge=>ge.z),[vt,Q,Dt,ht]=[Math.min(...tt),Math.max(...tt),Math.min(...pt),Math.max(...pt)],jt=5+Math.max(Q-vt,ht-Dt)*.16,ee=Me(G((Q-vt)/2+jt*(st?1.25:1.4),(ht-Dt)/2+jt*1.1),28,900),de={target:new D((vt+Q)/2,.5,(Dt+ht)/2-ee*.06),dist:ee,polar:.88,azim:0};C?ki(de):n.flyTo(de,1.5)}function Cr(C){const K=n.size().H>n.size().W;n.flyTo({target:new D(C.x,1.6,C.z-1),dist:Me(K?G(6,6):G(8,7),24,60),polar:.95,azim:0},1.7)}function Rr(C){var vt;const K=h.get(Te.island).group.position,st=(vt=h.get(C))==null?void 0:vt.group.position;if(!st)return;const tt=n.size().H>n.size().W,pt=Me(G((Math.abs(K.x-st.x)/2+12)*(tt?1.3:1),Math.abs(K.z-st.z)/2+(tt?12:13)),34,900);n.flyTo({target:new D((K.x+st.x)/2,.5,(K.z+st.z)/2-4),dist:pt,polar:.85,azim:0},1.5)}function Ii(C){const K=p.get(C);if(!K)return;const st=h.get(K.island).group.position,tt=n.size().H>n.size().W,pt=K.anchor.y,vt=Me(9+pt*1.6,12,20)*(tt?1.3:1);n.flyTo({target:new D(st.x+K.x,pt*(tt?.85:.5),st.z+K.z+1),dist:vt,polar:1,azim:K.x*.035},1.4)}function ki({target:C,dist:K,polar:st,azim:tt}){o.maxDistance=Math.max(230,K*1.25),o.target.copy(C);const pt=new qo(K,st,tt);s.position.setFromSpherical(pt).add(C),s.lookAt(C),o.update()}function si(C){for(const[K,st]of Et.shop)st.obj.visible=!!C&&p.get(K).island===C;for(const[K,st]of Et.island)st.el.classList.toggle("dim",!!C&&K!==C)}function Pr({view:C,id:K}){var st,tt,pt;if(C!=="miles"&&(V==null||V.set(null)),C!=="tonight"&&et.set(null),C==="miles"&&V){si(null);for(const vt of Et.island.values())vt.obj.visible=!1;q.visible=!1,$.visible=!1,gn(),Ui(),me();return}for(const vt of Et.island.values())vt.obj.visible=!0;if(C==="overview")si(null),q.visible=!1,$.visible=!1,n.flyTo(It(),1.6);else if(C==="island"||C==="event")si(K),Ni(K),$.visible=!1,be(K);else if(C==="tonight")si(null),q.visible=!1,$.visible=!1;else if(C==="arc"){const vt=(st=Fn[K])==null?void 0:st.island;si(vt),Ni(vt),$.visible=!1,be(vt)}else if(C==="finder"||C==="flows"||C==="passport"||C==="guild"||C==="miles"){si(null),q.visible=!1,$.visible=!1;const vt=It(),Q=new qo().setFromVector3(s.position.clone().sub(o.target)),Dt=Math.abs(((Q.theta-vt.azim+li)%(2*li)+2*li)%(2*li)-li);(Q.radius<vt.dist*.7||Dt>.4)&&n.flyTo(vt,1.6)}else if(C==="shop"){const vt=p.get(K);if(!vt){const Q=(tt=Pe(K))==null?void 0:tt.island;if(!h.has(Q))return;si(Q),Ni(Q),$.visible=!1;for(const[,Dt]of Et.shop)Dt.el.classList.remove("sel");be(Q),Ui(),me();return}si(vt.island),Ni(vt.island),h.get(vt.island).group.add($),$.position.copy(vt.anchor),$.visible=!0;for(const[Q,Dt]of Et.shop)Dt.el.classList.toggle("sel",Q===K);te.style.translate=((pt=Et.shop.get(K))==null?void 0:pt.el.style.translate)||"",Ii(K)}Ui(),me()}function Ui(){var tt,pt,vt,Q;const C=!!Jt&&(ft.view==="finder"||ft.view==="tonight"),K=new Map;C&&Jt.forEach((Dt,ht)=>K.set(Dt.to,[...K.get(Dt.to)||[],Dt.rank??ht+1]));const st=C?(tt=Jt[0])==null?void 0:tt.from:null;for(const[Dt,ht]of Et.island){const Pt=K.get(Dt);(pt=ht.el.querySelector(".rk"))==null||pt.remove(),(vt=ht.el.querySelector(".me"))==null||vt.remove(),Pt&&ft.view!=="tonight"&&ht.el.insertAdjacentHTML("beforeend",`<span class="rk">${Pt.join("・")}</span>`),C&&Dt===st&&ht.el.insertAdjacentHTML("beforeend",'<span class="me">你在這</span>'),ht.el.classList.toggle("pick",!!Pt),ht.el.classList.toggle("top",!!Pt&&Pt[0]===(((Q=Jt[0])==null?void 0:Q.rank)??1)),ht.el.classList.toggle("unpicked",C&&!Pt&&Dt!==st)}}function Ni(C){const K=h.get(C);K&&(kf(q,K,.04),q.visible=!0)}const ss=new Rp,Ma=new Ct,Lr=m.map(C=>C.pickables[C.pickables.length-1]);function Dr(C,K){var vt;const st=a.domElement.getBoundingClientRect();Ma.set((C-st.left)/st.width*2-1,-((K-st.top)/st.height)*2+1),ss.setFromCamera(Ma,s);const tt=ft.view==="shop"?(vt=Pe(ft.shopId))==null?void 0:vt.island:ft.islandId;if(tt&&h.get(tt)){const Q=ss.intersectObjects(h.get(tt).pickables.slice(0,-1),!1);if(Q.length)return Q[0].object.userData}const pt=ss.intersectObjects(Lr,!1);return pt.length?pt[0].object.userData:null}function Ir(C,K,st,tt=!1){const pt=a.domElement.getBoundingClientRect();return Yt.hit(C-pt.left,K-pt.top,{touch:tt,onShop:(st==null?void 0:st.kind)==="shop"})}let vn=null;function R(C){var tt,pt,vt,Q,Dt;const K=C?C.kind==="shop"?(tt=Pe(C.id))==null?void 0:tt.island:C.id:null;if(K===(vn==null?void 0:vn.island)&&(C==null?void 0:C.id)===(vn==null?void 0:vn.id))return;if((vn==null?void 0:vn.kind)==="shop"&&((pt=Et.shop.get(vn.id))==null||pt.el.classList.remove("hover")),vn&&((vt=Et.island.get(vn.island))==null||vt.el.classList.remove("hover")),vn=C?{...C,island:K}:null,a.domElement.style.cursor=C?"pointer":"",!C){J.visible=!1;return}(Q=Et.island.get(K))==null||Q.el.classList.add("hover"),C.kind==="shop"&&((Dt=Et.shop.get(C.id))==null||Dt.el.classList.add("hover"));const st=h.get(K);kf(J,st,.03),J.visible=K!==ft.islandId}const j=a.domElement;let ot=null,at=null;j.addEventListener("pointerdown",C=>{ot={x:C.clientX,y:C.clientY,t:performance.now()}}),j.addEventListener("pointermove",C=>{C.pointerType==="mouse"&&(at={x:C.clientX,y:C.clientY})}),j.addEventListener("pointerleave",()=>R(null)),j.addEventListener("pointerup",C=>{if(!ot)return;const K=Math.hypot(C.clientX-ot.x,C.clientY-ot.y),st=performance.now()-ot.t<450;if(ot=null,K>7||!st)return;const tt=Dr(C.clientX,C.clientY),pt=Ir(C.clientX,C.clientY,tt,C.pointerType!=="mouse");if(pt)return Yt.tap(pt);tt&&(tt.kind==="shop"?Ie("shop",tt.id):(tt.id!==ft.islandId||ft.view==="shop")&&Ie(tt.id==="event"?"event":"island",tt.id))});function Y(C,K){if(_e.uTime.value=K,xt>0){xt-=C;const pt=.55+.45*Math.sin(K*9);for(const vt of lt)vt.material.opacity=xt>0?pt*Math.min(1,xt):0,xt<=0&&(vt.visible=!1)}if(at){const pt=Dr(at.x,at.y);R(pt),Ir(at.x,at.y,pt)?a.domElement.style.cursor="pointer":pt||(a.domElement.style.cursor=""),at=null}for(const pt of p.values()){const vt=pt.shutter;Math.abs(vt.k-vt.target)>.002&&(vt.k+=(vt.target-vt.k)*Math.min(1,C*2.2),lg(vt))}V==null||V.update(C),N.update(C),W.update(C),U.update(C,K,kt),v.update(K),f.update(C),l.update(s),c.update(s),O.update(o.target);const st=s.position.distanceTo(o.target);et.update(C,st),Yt.update(C,st),i.fog.near=70+st*.85,i.fog.far=260+st*1.25,_e.uFade.value.set(i.fog.near,i.fog.far);const tt=st>=75;if(tt!==At&&(At=tt,document.body.classList.toggle("far",tt),!tt))for(const pt of Et.island.values())pt.el.style.translate="",delete pt.el.dataset.nudge;++Wt%6===0&&(tt?Bt():Xt())}let At=null;function Bt(){const C=n.size().W,K=[];for(const Q of Et.island.values()){const Dt=/translate\(([-\d.e]+)px, ?([-\d.e]+)px\)\s*$/.exec(Q.el.style.transform),ht=Q.el.offsetWidth,Pt=Q.el.offsetHeight;if(!Dt||!ht)continue;const jt=Number(Dt[1]),ee=Number(Dt[2]),de=jt<0||jt>C?0:jt+ht/2>C-4?C-4-(jt+ht/2):jt-ht/2<4?4-(jt-ht/2):0;K.push({el:Q.el,l:jt-ht/2+de,r:jt+ht/2+de,t:ee-Pt/2,b:ee+Pt/2,dx:de,dy:0})}K.sort((Q,Dt)=>Dt.t-Q.t);const st=n.insets().top+4,tt=[],pt=Q=>tt.find(Dt=>Q.l<Dt.r+2&&Q.r>Dt.l-2&&Q.t+Q.dy<Dt.b+Dt.dy+2&&Q.b+Q.dy>Dt.t+Dt.dy-2),vt=Q=>{const Dt=Q.r-Q.l,ht=Q.b-Q.t+2,Pt=[];for(let jt=-3;jt<=3;jt++)for(const ee of[0,-.6,.6,-1.1,1.1,-1.6,1.6])Pt.push([ee*Dt,jt*ht]);Pt.sort((jt,ee)=>Math.hypot(jt[0],jt[1])-Math.hypot(ee[0],ee[1]));for(const[jt,ee]of Pt){const de={l:Q.l+jt,r:Q.r+jt,t:Q.t,b:Q.b,dy:ee};if(de.l>=4&&de.r<=C-4&&de.t+ee>=st&&!pt(de))return[jt,ee]}return null};for(const Q of K){for(let ht=0,Pt;ht<6&&(Pt=pt(Q));ht++)Q.dy=Pt.t+Pt.dy-2-Q.b;if(Q.t+Q.dy<st&&Q.dy<0){Q.dy=0;const ht=vt(Q);if(ht)Q.l+=ht[0],Q.r+=ht[0],Q.dx+=ht[0],Q.dy=ht[1];else for(let Pt=0,jt;Pt<6&&(jt=pt(Q));Pt++)Q.dy=jt.b+jt.dy+2-Q.t}tt.push(Q);const Dt=`${Math.round(Q.dx)} ${Math.round(Q.dy)}`;Dt!==(Q.el.dataset.nudge||"0 0")&&(Q.el.dataset.nudge=Dt,Q.el.style.translate=Dt==="0 0"?"":`${Math.round(Q.dx)}px ${Math.round(Q.dy)}px`)}}let Wt=0;function Xt(){const C=[];for(const tt of Et.shop.values()){if(!tt.obj.visible)continue;const pt=/translate\(([-\d.e]+)px, ?([-\d.e]+)px\)\s*$/.exec(tt.el.style.transform),vt=tt.el.offsetWidth,Q=tt.el.offsetHeight;if(!pt||!vt)continue;const Dt=Number(pt[1]),ht=Number(pt[2]);C.push({el:tt.el,l:Dt-vt/2,r:Dt+vt/2,t:ht-Q/2,b:ht+Q/2,dy:0})}C.sort((tt,pt)=>pt.t-tt.t);const K=n.size().W,st=[];for(const tt of C){for(let Q=0;Q<6;Q++){const Dt=st.find(ht=>tt.l<ht.r+4&&tt.r>ht.l-4&&tt.t+tt.dy<ht.b+ht.dy+3&&tt.b+tt.dy>ht.t+ht.dy-3);if(!Dt)break;tt.dy=Dt.t+Dt.dy-3-tt.b}st.push(tt);const pt=tt.r>K-6?K-6-tt.r:tt.l<6?6-tt.l:0,vt=`${Math.round(pt)} ${Math.round(tt.dy)}`;vt!==(tt.el.dataset.off||"0 0")&&(tt.el.dataset.off=vt,tt.el.style.translate=vt==="0 0"?"":`${Math.round(pt)}px ${Math.round(tt.dy)}px`,tt.el.classList.contains("sel")&&(te.style.translate=tt.el.style.translate))}}function ne(){const{H:C}=n.size();_e.uPointScale.value=C*a.getPixelRatio()/(2*Math.tan(s.fov*li/360))}return window.addEventListener("resize",ne),ne(),yi("time",ie),yi("nav",Pr),yi("flows",me),ie(),ki(It()),e==null||e(1,"完成"),{islands:h,shops:p,update:Y,applyTime:ie,refreshFlows:me,flows:X,life:U,overviewView:It,refit:en,jump:ki,setFlowsVisible(C){Zt=C,X.setVisible(C)},setCustomFlows(C){Jt=C,Ui(),me()},setRoute(C){et.set(C)&&(C!=null&&C.length)&&Un()},walkRoute:()=>et.start(),setCityShow:zt,celebrate:qt,endShow:Ot,fireLead:W.LIFT,neon:V,focusPilot:gn,focusPair:Rr,fromPilot:C=>h.get(C).group.position.clone().sub(h.get(Te.island).group.position).setY(.1),pulse:Nt,setArcRoute:M,get arcRouteIsland(){return wt},focusIsland(C){Ni(C),be(C)},markIsland(C){C?Ni(C):q.visible=!1},setTrail(C){const K=C.map(st=>{var tt;return Z.get(st)||nt.get((tt=Pe(st))==null?void 0:tt.island)}).filter((st,tt,pt)=>st&&st!==pt[tt-1]).map(st=>st.clone());X.setTrail(K)},shopWorldPos(C){var K;return((K=Z.get(C))==null?void 0:K.clone())||null},get flowsOn(){return Zt},islandScreenPos(C){const K=h.get(C);if(!K)return null;const st=K.group.position.clone().setY(2).project(s),{W:tt,H:pt}=n.size();return{x:(st.x*.5+.5)*tt,y:(-st.y*.5+.5)*pt}},weekdayColor101:()=>Lf[fd()],WEEKDAYS:Ya}}const tc={here:{label:"就在這座島",hops:0},near:{label:"隔壁島也行",hops:1},any:{label:"都可以",hops:1/0}},bl={kind:"eat",cats:[],range:"any",from:Ne.region.hub,sureOpen:!1};function o3(n,t){return n===t?null:mr.find(e=>e.path.includes(n)&&e.path.includes(t))||null}const A0=["meal","noodle","hotpot","snack","fast"],C0=[{from:4,to:10.5,name:"早餐時段",good:["breakfast","snack","noodle","cafe"],meh:["fast","meal","drink"]},{from:10.5,to:14,name:"午餐時段",good:A0,meh:["breakfast","cafe"]},{from:14,to:17,name:"下午茶時段",good:["dessert","cafe","drink"],meh:["snack","noodle","fast"]},{from:17,to:21,name:"晚餐時段",good:A0,meh:["bar","cafe"]},{from:21,to:28,name:"宵夜時段",good:["snack","noodle","bar","hotpot","fast","meal"],meh:["dessert","drink","breakfast"]}];function Eg(n,t){let e=t/60;e<4&&(e+=24);const i=C0.find(s=>e>=s.from&&e<s.to)||C0[4];return{name:i.name,s:i.good.includes(n)?1:i.meh.includes(n)?.45:.1}}const R0=n=>n>=18.5*60||n<5.5*60;function a3(n,t,e,i=Math.floor(t/ze)){var f,u,h;const s=[],o={closed:0,unknown:0,cat:0,far:0},a=t%ze,r=((f=Sn[n.from])==null?void 0:f.name)||"",l=((u=tc[n.range])==null?void 0:u.hops)??1/0;let c=0;for(const d of es){if(Ql(d)!==n.kind)continue;c++;const g=mn(d);if(n.cats.length&&!n.cats.includes(g)){o.cat++;continue}const v=rc(n.from,d.island);if(v>l){o.far++;continue}const m=ii(d,t),p=g==="outdoor"&&m.unknown,_=!m.open&&m.opensIn<=60;if(!m.open&&!_&&!m.unknown){o.closed++;continue}if(n.sureOpen&&!m.open&&!p){o.unknown++;continue}const x=[];let y=0;p?(y+=R0(a)?12:30,x.push(R0(a)?{ok:!1,text:"戶外，天黑了要留意照明"}:{ok:!0,text:"戶外，天還亮著"})):m.unknown?(y+=14,x.push({ok:null,text:"沒登記營業時間，出發前先確認"})):_?(y+=16,x.push({ok:null,text:`還沒開，再 ${m.opensIn} 分鐘開門`})):m.closing?(y+=10,x.push({ok:!1,text:`快打烊了（${m.label}）`})):(y+=40,x.push({ok:!0,text:m.label}));const P=o3(n.from,d.island);let E=Math.exp(-v/1.3);if(P&&(E=Math.max(E,.5+.08*(3-Math.min(3,v)))),y+=38*E,v===0?x.push({ok:!0,text:`就在${r}`}):P?x.push({ok:!0,text:`從${r}搭${P.name}直達`,color:P.color}):v===1?x.push({ok:!0,text:`在隔壁的${((h=Sn[d.island])==null?void 0:h.name)||"島"}`}):x.push({ok:v>=3?!1:null,text:`離${r} ${v} 座島`}),n.kind==="eat"&&!n.cats.length){const A=Eg(g,a);y+=15*A.s,A.s===1&&x.push({ok:!0,text:`${A.name}常見的${Qn[g]}`})}else y+=15;const T=Object.keys(d.links||{}).length>0;d.addr?y+=4:x.push({ok:null,text:"沒有登記地址，用地圖搜店名"}),T&&(y+=3,x.push({ok:!0,text:"有官網或社群可以先看"})),e&&(g==="outdoor"||g==="park")&&(y-=30,x.unshift({ok:!1,text:"下雨天，這裡是戶外"})),d.adult&&x.unshift({ok:null,text:"限 18 歲以上"}),s.push({shop:d,score:Me(Math.round(y),1,99),reasons:x,status:m,tie:xi(`${i}|${d.id}`)})}return s.sort((d,g)=>g.score-d.score||d.tie-g.tie),{list:s,dropped:o,total:c}}function ir(n,{island:t=null,cats:e=null,n:i=3,rng:s=Math.random}={}){const o=es.filter(f=>{if(Ql(f)!=="eat"||f.adult||t&&f.island!==t)return!1;const u=ii(f,n);return u.open&&!u.closing}),a=o.filter(f=>e?e.includes(mn(f)):Eg(mn(f),n%ze).s===1),r=a.length||e?a:o,l=[],c=[...r];for(;l.length<i&&c.length;)l.push(c.splice(Math.floor(s()*c.length),1)[0]);return l}function Tg(n,t,e){return ir(n,{...e,rng:Tn(xi(`${t}|${Math.floor(n/60)}`))})}function P0(n){const t=[];return n.cat&&t.push(`類別不符 ${n.cat} 家`),n.far&&t.push(`太遠 ${n.far} 家`),n.closed&&t.push(`現在沒開 ${n.closed} 家`),n.unknown&&t.push(`不確定有沒有開 ${n.unknown} 家`),t.join("、")}const Sr=Ne.region.id===im?"chiabao.passport.v1":`chiabao.passport.v1.${Ne.region.id}`,Ag="chiabao.prefs.v1";function Cg(n,t){try{const e=localStorage.getItem(n);return e?JSON.parse(e):t}catch{return t}}function wr(n,t){try{localStorage.setItem(n,JSON.stringify(t))}catch{}}let Le=Cg(Sr,null)||{checkins:[]};Array.isArray(Le.checkins)||(Le={checkins:[]});(!Le.arcs||typeof Le.arcs!="object")&&(Le.arcs={});let Ol=Cg(Ag,{});function sr(){return Le}function r3(n){const t=Pe(n.shop);if(!t)return null;const e={shop:t.id,name:t.name,island:t.island,via:n.via,party:n.party||1,mow:n.mow,rain:!!n.rain,oracle:!!n.oracle,at:Date.now()};return Le.checkins.push(e),wr(Sr,Le),wi("passport",e),e}function l3(){Le.checkins.pop(),wr(Sr,Le),wi("passport",null)}function or(){const n=new Map;for(const t of Le.checkins)n.set(t.island,(n.get(t.island)||0)+1);return n}function Rg(n){return Le.checkins.filter(t=>t.shop===n)}const Ml=n=>(n??0)%ze/60,c3=n=>Le.checkins.filter(t=>{var e;return((e=Pe(t.shop))==null?void 0:e.cat)===n}).length,f3=[{id:"first",icon:"🍚",name:"第一口",desc:"第一次打卡",need:1,count:()=>Le.checkins.length},{id:"night",icon:"🌙",name:"宵夜魂",desc:"晚上 10 點後打卡 3 次",need:3,count:()=>Le.checkins.filter(n=>Ml(n.mow)>=22||Ml(n.mow)<4).length},{id:"early",icon:"🌅",name:"早起的鳥",desc:"早上 9 點前打卡 2 次",need:2,count:()=>Le.checkins.filter(n=>Ml(n.mow)>=4&&Ml(n.mow)<9).length},{id:"rain",icon:"☔",name:"雨天不怕",desc:"下雨天打卡 2 次",need:2,count:()=>Le.checkins.filter(n=>n.rain).length},{id:"dice",icon:"🎲",name:"天選之人",desc:"去一家擲骰抽到的店",need:1,count:()=>Le.checkins.filter(n=>n.via==="dice").length},{id:"oracle",icon:"🙏",name:"神明指路",desc:"擲到聖筊後去吃",need:1,count:()=>Le.checkins.filter(n=>n.oracle).length},{id:"crew",icon:"🍻",name:"揪團王",desc:"4 人以上一起打卡 3 次",need:3,count:()=>Le.checkins.filter(n=>n.party>=4).length},{id:"snack",icon:"🥟",name:"小吃控",desc:"吃 3 家小吃",need:3,count:()=>c3("snack")},{id:"tour5",icon:"🗺️",name:"跳島新手",desc:"集滿 5 座島章",need:5,count:()=>or().size},{id:"tour19",icon:"👑",name:`${Ne.region.area}走透透`,desc:`集滿 ${Ge.length} 座島章`,need:Ge.length,count:()=>or().size}];function Vu(){return f3.map(n=>{const t=Math.min(n.need,n.count());return{...n,n:t,got:t>=n.need}})}function so(n){const t=Le.arcs[n.id]||{},e=n.eps.map((s,o)=>{var a;return((a=t.eps)==null?void 0:a[o])||null}),i=e.filter(Boolean).length;return{eps:e,n:i,total:n.eps.length,secret:t.secret||null,done:t.done||null,next:e.findIndex(s=>!s)}}function u3(n,t){const e=Le.arcs[n.id]||{eps:{}};e.eps=e.eps||{},t==="secret"?e.secret=e.secret||Date.now():e.eps[t]=e.eps[t]||Date.now();const i=!e.done&&n.eps.every((s,o)=>e.eps[o]);return i&&(e.done=Date.now()),Le.arcs[n.id]=e,wr(Sr,Le),wi("passport",null),{arcDone:i}}function h3(n){delete Le.arcs[n.id],wr(Sr,Le),wi("passport",null)}function ar(n,t){return Ol[n]??t}function rr(n,t){Ol={...Ol,[n]:t},wr(Ag,Ol)}const we=(n,t=document)=>t.querySelector(n),Sl=(n,t=document)=>[...t.querySelectorAll(n)];function Ua(n){const t=document.createElement("template");return t.innerHTML=n.trim(),t.content.firstElementChild}function ve(n){var t;return n==="event"?$l.name:((t=Sn[n])==null?void 0:t.name)||n}function ns(n){const t=Math.floor((n%(7*ze)+7*ze)%(7*ze)/ze);return`${Ya[t]} ${ti(n)}`}const L0=[{from:4,to:10.5,name:"早餐時間",icon:"🥪"},{from:10.5,to:14,name:"午餐時間",icon:"🍱"},{from:14,to:17,name:"下午茶時間",icon:"🍧"},{from:17,to:21,name:"晚餐時間",icon:"🍲"},{from:21,to:28,name:"宵夜時間",icon:"🌙"}];function Pg(n){let t=n/60;return t<4&&(t+=24),L0.find(e=>t>=e.from&&t<e.to)||L0[4]}function d3(n){var t;return((t=ac[n])==null?void 0:t.icon)||"🍴"}function vi(n){return n.icon||d3(n.cat)}function Gu(n){var t;return((t=ac[n])==null?void 0:t.label)||""}function oa(n){var t;return((t=Ys[n])==null?void 0:t.label)||n}function ws(n){var t;return((t=Ys[n])==null?void 0:t.color)||"#ccc"}function Ec(n){if(!n)return"價位請洽店家";const[t,e]=n;return t===e?`$${t}`:`$${t}–${e}`}function Tc(n){return[ve(n.island),n.sub,n.place?n.addr:Ec(n.price)].filter(Boolean).join(" · ")}function aa(n){return`${Math.round(n*100)}%`}function Kn(n){return n>=1e4?`${(n/1e4).toFixed(1)} 萬`:n.toLocaleString("zh-TW")}function Lg(n){const t=n<=0?0:n<.3?1:n<.55?2:n<.8?3:4;return`<span class="dots d${t}" aria-label="人潮 ${t}/4">${"<i></i>".repeat(4)}</span>`}function Dg(n){return n.open?n.closing?`<span class="pill warn">${z(n.label)}</span>`:'<span class="pill on">營業中</span>':`<span class="pill off">${z(n.label)}</span>`}function p3(n){return n<.3?"#8fd6c4":n<.55?"#ffd25e":n<.8?"#ff9a4d":"#ff5a4a"}function m3(n,t,e){let i="";for(let a=0;a<24;a++){const r=(6+a)%24,l=6+a>=24?(t+1)%7:t,c=tm(n,l)[r],f=a*10+1;if(c<=0)i+=`<rect x="${f}" y="57" width="8" height="3" rx="1.5" class="b-off"/>`;else{const u=Math.max(4,c*50);i+=`<rect x="${f}" y="${(60-u).toFixed(1)}" width="8" height="${u.toFixed(1)}" rx="2.5" fill="${p3(c)}"/>`}}const s=(e/1440*240).toFixed(1);let o="";for(const a of[0,3,6,9,12,15,18,21])o+=`<text x="${a*10+5}" y="74">${(6+a)%24}</text>`;return`<svg class="busy" viewBox="0 0 240 78" role="img" aria-label="24 小時人潮">
    ${i}
    <line x1="${s}" x2="${s}" y1="6" y2="62" class="b-now"/>
    <circle cx="${s}" cy="5" r="3.2" class="b-dot"/>
    ${o}
  </svg>`}function Gh(n,{legend:t=!0,active:e=null}={}){const i=n.filter(o=>o.p>.004).map(o=>`<i style="width:${(o.p*100).toFixed(2)}%;background:${ws(o.ch)}" title="${z(oa(o.ch))} ${aa(o.p)}"></i>`).join("");if(!t)return`<div class="stack">${i}</div>`;const s=n.filter(o=>o.p>.004).map(o=>`<button class="leg${e===o.ch?" on":""}" data-ch="${o.ch}"><b style="background:${ws(o.ch)}"></b>${z(oa(o.ch))}<em>${aa(o.p)}</em></button>`).join("");return`<div class="stack">${i}</div><div class="legend">${s}</div>`}function Wu(n,{max:t=null}={}){const e=t??Math.max(...n.map(i=>i.p),1e-4);return`<div class="rows">${n.map(i=>`<div class="row${i.go?" link":""}"${i.go?` data-go="${i.go}"`:""}>
        <span class="rl">${i.label}</span>
        <span class="rb"><i style="width:${Math.max(3,i.p/e*100).toFixed(1)}%;${i.color?`background:${i.color}`:""}"></i></span>
        <span class="rv">${i.value??aa(i.p)}</span>
      </div>`).join("")}</div>`}const Wh=20,Xu=n=>br[n]||"📍",Xh=(n,t)=>`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${n.name} ${n.addr||t.name}`)}`,Uf={};function jh(n){return Uf[n]??(Uf[n]={kind:"all",cat:"",q:"",open:!1,shown:Wh})}function zs(n,t){const e=jh(n);Object.assign(e,t),"shown"in t||(e.shown=Wh),"kind"in t&&(e.cat="")}const Ig=n=>Mr[n]||[];function kg(n,t){return n.week?Fh(n.week,t)?"open":"closed":n.cat==="outdoor"?null:"unknown"}function g3(n,t,e){const i=kg(n,e),s=i==="open"?'<span class="pill on">營業中</span>':i==="closed"?'<span class="pill off">休息中</span>':"",o=n.week?$h(n.week):n.cat==="outdoor"?"":"營業時間請洽店家",a=Xh(n,t);return`<li class="pl">
    <span class="pl-ic">${Xu(n.cat)}</span>
    <div class="pl-b">
      <p class="pl-t"><button class="pl-name" data-go="shop:${n.id}">${z(n.name)}</button><small>${z(Qn[n.cat]||"")}</small>${n.partner?'<i class="tag partner">合作店家</i>':""}${s}</p>
      ${n.addr?`<p class="pl-a">${z(n.addr)}</p>`:""}
      ${o?`<p class="pl-h">${z(o)}</p>`:""}
      <p class="pl-l"><a data-go="shop:${n.id}">看這家・打卡 →</a><a href="${z(a)}" target="_blank" rel="noopener">地圖 ↗</a>${n.links.web?`<a href="${z(n.links.web)}" target="_blank" rel="noopener">官網 ↗</a>`:""}</p>
    </div>
  </li>`}function Ug(n,t){const e=Sn[n],i=jh(n),s=i.q.trim().toLowerCase(),o={open:0,unknown:1,null:1,closed:2},a=Ig(n).filter(l=>(i.kind==="all"||l.kind===i.kind)&&(!i.cat||l.cat===i.cat)).filter(l=>!s||l.name.toLowerCase().includes(s)||l.addr.includes(s)||(Qn[l.cat]||"").includes(s)).map(l=>({p:l,st:kg(l,t.mow)})).filter(({st:l})=>!i.open||l==="open").sort((l,c)=>o[l.st]-o[c.st]);if(!a.length)return`<p class="pl-empty">${i.open?"這個時間沒有符合的店開著，拉時間軸換個時段看看。":"找不到符合的店，換個關鍵字試試。"}</p>`;const r=a.length-i.shown;return`<p class="pl-count">${a.length} 家${i.open?"現在有開":""}</p>
    <ul class="pl-list">${a.slice(0,i.shown).map(({p:l})=>g3(l,e,t.mow)).join("")}</ul>
    ${r>0?`<button class="btn pl-more" data-act="pl-more">再看 ${Math.min(r,Wh)} 家（還有 ${r} 家）</button>`:""}`}function v3(n,t){const e=Ig(n);if(!e.length)return"";const i=jh(n),s=l=>e.filter(c=>c.kind===l).length,o=(l,c)=>`<button class="chip${i.kind===l?" on":""}" data-act="pl-kind:${l}">${c}</button>`,a={};for(const l of e)(i.kind==="all"||l.kind===i.kind)&&(a[l.cat]=(a[l.cat]||0)+1);const r=Object.entries(a).sort((l,c)=>c[1]-l[1]).map(([l,c])=>`<button class="chip${i.cat===l?" on":""}" data-act="pl-cat:${l}">${br[l]||""} ${z(Qn[l])} ${c}</button>`).join("");return`<section class="places">
    <h3>📍 島上的 ${e.length} 家 <small>真實的店和好玩的地方</small></h3>
    <div class="chips pick pl-tabs">${o("all",`全部 ${e.length}`)}${o("eat",`🍜 吃 ${s("eat")}`)}${o("play",`🎳 玩 ${s("play")}`)}</div>
    <div class="chips pick pl-cats">${r}</div>
    <div class="pl-tools">
      <input class="pl-q" type="search" placeholder="搜尋店名、地址或類別" value="${z(i.q)}" data-pl-q aria-label="搜尋島上的店">
      <button class="chip${i.open?" on":""}" data-act="pl-open">只看現在有開</button>
    </div>
    <div class="pl-body">${Ug(n,t)}</div>
    <p class="note">這一區的店和地點來自 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap 貢獻者</a>（ODbL 授權，${z(nh)} 抓取），依離捷運站或老街的距離分島。標「合作店家」的不是來自 OpenStreetMap，資料取自店家公開資訊。地址、營業時間有寫才顯示，請以店家公告為準。</p>
  </section>`}const ju=Array.from({length:6},(n,t)=>[8.6*Math.sin(t*Math.PI/3),8.6*Math.cos(t*Math.PI/3)]),x3=n=>{var t;return n==="event"?[ju]:((t=qa[n])==null?void 0:t.parts)||[ju]},Wi=n=>Math.round(n*10)/10,qu=(n,t=0,e=0)=>n.map(i=>`M${i.map(([s,o])=>`${Wi(s+t)} ${Wi(o+e)}`).join("L")}Z`).join("");function Ng(n,t="isl-sil"){const e=x3(n);let i=1/0,s=-1/0,o=1/0,a=-1/0;for(const f of e)for(const[u,h]of f)i=Math.min(i,u),s=Math.max(s,u),o=Math.min(o,h),a=Math.max(a,h);const r=Math.max(s-i,a-o)*.06,l=[i-r,o-r,s-i+r*2,a-o+r*2].map(Wi).join(" "),c=Math.max(s-i,a-o)*.045;return`<svg class="${t}" viewBox="${l}" aria-hidden="true"><path d="${qu(e)}"/><circle cx="0" cy="0" r="${Wi(c)}"/></svg>`}function y3(n){const t=nm,e=6,i=[t.minX-e,t.minZ-e,t.maxX-t.minX+e*2,t.maxZ-t.minZ+e*2].map(Wi).join(" "),s=Ge.map(l=>{const c=qa[l.id];if(!c)return"";const f=n.get(l.id)||0;return`<g class="sm-isl${f?" got":""}" data-go="island:${l.id}" role="button" tabindex="0" aria-label="${z(l.name)}${f?"（已集章）":""}">
      <title>${z(l.name)}</title><path d="${qu(c.parts,c.x,c.z)}"/>
      ${f?`<text class="sm-mark" x="${Wi(c.mx)}" y="${Wi(c.mz-7)}">已呷${f>1?`×${f}`:""}</text>`:""}
      <text x="${Wi(c.mx)}" y="${Wi(c.mz+4)}">${z(l.name)}</text>
    </g>`}).join(""),[o,a]=Dv,r=`<g class="sm-isl event" data-go="event:event" role="button" tabindex="0" aria-label="活動島"><title>活動島</title><path d="${qu([ju],o,a)}"/></g>`;return`<svg class="stamp-svg" viewBox="${i}">${s}${r}</svg>`}const D0=36e5,_3=27;function Es(n=Date.now()){const t=new Date(n+8*D0),[e,i,s]=[t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate()],o=i===11&&s>=_3;if(!o&&!(i===0&&s===1))return null;const a=o?e+1:e,r=Date.UTC(a,0,1)-8*D0;return{phase:o?"before":"after",year:a,left:Math.max(0,r-n),day:new Date(Date.UTC(a-1,11,31)).getUTCDay()}}const Nf=n=>String(n).padStart(2,"0");function zg(n){const t=Math.ceil(n/1e3),e=Math.floor(t/86400);return`${e?`${e} 天 `:""}${Nf(Math.floor(t/3600)%24)}:${Nf(Math.floor(t/60)%60)}:${Nf(t%60)}`}const Va=10,Og={slider:1079},Fg=1080,b3=13500,M3=matchMedia("(prefers-reduced-motion: reduce)").matches,S3=()=>{var n;return((n=Es())==null?void 0:n.day)??null};function w3(){const n=Es();return n?n.phase==="after"?`<section class="ny">
      <small>🎆 ${n.year} 年的第一天</small>
      <b class="ny-big">${n.year} 新年快樂！</b>
      <div class="cta-row"><button class="btn primary" data-act="ny-show">🎆 放煙火</button><button class="btn" data-act="finder">🎯 新年第一餐</button></div>
    </section>`:`<section class="ny">
    <small>🎆 離 ${n.year} 年還有</small>
    <b class="ny-big" data-ny-left>${zg(n.left)}</b>
    <p>零點開著這頁，全島自動放煙火</p>
    <div class="cta-row"><button class="btn primary" data-act="ny-show">🎆 放煙火</button><button class="btn" data-act="ny-plan">🌃 排跨年夜</button></div>
  </section>`:""}let bi=null;const E3=()=>{if(!bi)return null;clearInterval(bi.timer),clearTimeout(bi.end),bi.el.remove(),document.body.classList.remove("ny-on");const n=bi;return bi=null,n};function Yu(n){const t=E3();t&&(n.world.endShow(),!(ft.live||ft.baseDay!==t.day||![Og.slider,Fg].includes(ft.slider))&&Ue(t.real?{live:!0}:t.before))}function qh(n,{real:t=!1}={}){const e=Es();if(!e)return;if(!t&&e.phase==="before"&&e.left<45e3){n.toast("真的要跨年了，等一下就開始！","badge");return}Yu(n),ft.view!=="overview"&&Ie("overview"),n.clearIsland();const i={baseDay:ft.baseDay,slider:ft.slider,live:ft.live},s=Date.now()+(t?e.left:Va*1e3+900),o=document.createElement("div");o.className="ml-count",o.setAttribute("role","status"),document.body.append(o),document.body.classList.add("ny-on");const a={el:o,before:i,real:t,day:e.day};bi=a,Ue({baseDay:e.day,...Og,live:!1}),n.world.setCityShow(0);let r=null,l=!1;const c=()=>{const f=s-Date.now();!l&&f<=n.world.fireLead*1e3&&(l=!0,n.world.celebrate(e.year));const u=Math.ceil(f/1e3);if(!(u>Va||u===r)){if(r=u,u>0){o.innerHTML=`<b>${u}</b>`,n.world.setCityShow((Va-u)/Va);return}clearInterval(a.timer),Ue({slider:Fg}),n.world.setCityShow(1),o.classList.add("done"),o.innerHTML=`<strong>${M3?`${e.year} `:""}新年快樂</strong>`,a.end=setTimeout(()=>{Yu(n),n.showIsland()},b3)}};a.timer=setInterval(c,60),c()}function T3(n,t){var s;let e=(s=Es())==null?void 0:s.phase,i=!1;setInterval(()=>{const o=Es();if((o==null?void 0:o.phase)!==e&&(e=o==null?void 0:o.phase,ft.view==="overview"&&t()),(o==null?void 0:o.phase)!=="before")return;const a=we("[data-ny-left]");if(a&&(a.textContent=zg(o.left)),o.left>6e4)return;const r=ft.view==="overview"&&!n.hasModal();!i&&!r&&n.toast("🎆 快跨年了！回到總覽，一起倒數","badge"),i=!0,r&&!document.hidden&&!(bi!=null&&bi.real)&&o.left<=(Va+1.5)*1e3&&o.left>1500&&qh(n,{real:!0})},1e3)}function A3(n){const t=Es();return t?((t.phase==="after"||t.left>6e4)&&setTimeout(()=>qh(n),1500),!0):!1}const Ac={snack:"#ffe1c7",noodle:"#ffe9b0",rice:"#ffe0d2",stirfry:"#ffd3cf",hotpot:"#ffd0d8",breakfast:"#fff1b8",cafe:"#ead7c7",dessert:"#d9f1ff",drink:"#e7dcff",bar:"#d9def7",play:"#d3f5e4",meal:"#ffe0d2",fast:"#ffe9b0",movie:"#d9def7",ktv:"#ffd0d8",games:"#d3f5e4",sport:"#d3f5e4",museum:"#ead7c7",stage:"#e7dcff",park:"#fff1b8",bath:"#d9f1ff",outdoor:"#d5efc9",gift:"#ffe3ec",class:"#e7dcff",relax:"#d9f1ff",stay:"#d5efc9"};let wl=null;function $g(){if(wl)return wl;const n={};for(const e of ao)for(const{ch:i,p:s}of ba(e))n[i]=(n[i]||0)+s*e.visits;const t=Object.values(n).reduce((e,i)=>e+i,0);return wl=Object.entries(n).map(([e,i])=>({ch:e,p:i/t})).sort((e,i)=>i.p-e.p),wl}function C3(n){return n<.25?"安靜":n<.45?"有人氣":n<.65?"熱鬧":n<.82?"很熱鬧":"擠爆"}function ra(n,t,{reason:e="",score:i=null,compact:s=!1,tags:o=!0}={}){const a=ii(n,t),r=Rg(n.id).length;return`<button class="scard${a.open?"":" closed"}${s?" compact":""}" data-go="shop:${n.id}">
    <span class="sic" style="background:${Ac[n.cat]||"#eee"}">${vi(n)}</span>
    <span class="sbody">
      <span class="sname"><b class="snm">${z(n.name)}</b>${o?Yh(n):""}${r?'<i class="stamp-mini" title="你來過">✓</i>':""}</span>
      <span class="smeta">${z(Tc(n))}</span>
      ${e?`<span class="sreason">${e}</span>`:""}
    </span>
    <span class="sside">
      ${i!=null?`<span class="score"><b>${i}</b><small>契合</small></span>`:""}
      ${Dg(a)}
      ${a.open&&!n.real?`<span class="crowd">${Lg(a.crowd)}<em>${ih(a.crowd)}</em></span>`:""}
    </span>
  </button>`}function Yh(n){return`${n.partner?'<i class="tag partner" title="實際存在的店，跟呷飽島團隊合作過；推薦排名不加分">合作店家</i>':n.real?'<i class="tag real" title="實際存在的店，資料以店家公告為準">真實店家</i>':'<i class="tag demo" title="虛構的示範店，現實中找不到">示範</i>'}${n.adult?'<i class="tag adult" title="限 18 歲以上">18+</i>':""}`}function Bg(n){const t=so(n),e=t.done?"已完成・再看一次":t.n?`進度 ${t.n}/${t.total}・繼續走`:z(n.hook);return`<button class="arc-banner${t.done?" done":""}" data-go="arc:${n.id}">
    <span class="ab-ic">${n.host.icon}</span>
    <span class="ab-b"><small>📖 ${Zo.name}・第 ${n.no} 篇・${z(ve(n.island))}篇</small><b>${z(n.title)}</b><em>${e}</em></span>
    <span class="ab-go">→</span>
  </button>`}function R3(){const n=Go.filter(i=>!so(i).done),t=n.find(i=>i.island===Ne.region.hub)||n[0],e=n.find(i=>so(i).n>0)||t||Go[Go.length-1];return e?Bg(e):""}function Kh(n){var c;const{mow:t,minutes:e,rain:i}=n,s=Pg(e),o=Bw(t,3),a=Tg(t,"overview",{n:5}),r=es.map(f=>ii(f,t)).filter(f=>!f.unknown),l=r.filter(f=>f.open).length;return`
  ${w3()}
  <section class="hero">
    <p class="kicker">${s.icon} ${ns(t)} · ${s.name}${i?" · 下雨中 ☔":""}</p>
    <h2>現在有 <b>${Kn(l)}</b> 家真實店家開著，<br/>你想去哪座島呷飽？</h2>
    <p class="lead">${Ge.length} 座島＝${z(Ne.region.area)} ${Ge.length} 個生活圈，島的形狀照真實的區里畫。島上收錄 ${Kn(es.length)} 個真實店家和好玩的地方，其中 ${Kn(r.length)} 個查得到營業時間。</p>
    ${l<r.length*.12?`<p class="quiet">🌙 這個時間只剩 ${l} 家還亮著燈。<button class="link-btn" data-act="dinner">看晚餐時段最熱鬧的樣子 →</button></p>`:""}
    <div class="cta-row">
      <button class="btn primary big" data-act="finder">🎯 幫我挑一家</button>
      <button class="btn big" data-act="dice">🎲 擲骰</button>
      <button class="btn big" data-act="poe">🙏 擲筊</button>
    </div>
  </section>
  ${((c=Es())==null?void 0:c.phase)==="before"?"":`<button class="arc-banner night" data-act="tonight">
    <span class="ab-ic">🌃</span>
    <span class="ab-b"><small>呷飽，然後呢？</small><b>今晚攻略：一晚走三家</b><em>幾個人、幾點出發，幫你排好吃飯、喝一杯、玩</em></span>
    <span class="ab-go">→</span>
  </button>`}
  ${R3()}
  <section>
    <h3>🏮 現在有開的真實店家 <small>每小時換一批</small></h3>
    <div class="cards">${a.length?a.map(f=>ra(f,t)).join(""):'<p class="empty">這個時間沒有查得到營業時間又開著的店，拉一下時間軸看看白天？</p>'}</div>
  </section>
  <section>
    <h3>🔥 此刻最熱 <span class="demo">示範</span> <small>用示範店的模擬人潮排的</small></h3>
    <div class="cards">${o.length?o.map(({shop:f})=>ra(f,t)).join(""):'<p class="empty">這個時間大家都睡了，拉一下時間軸看看白天？</p>'}</div>
  </section>
  <section>
    <h3>🧭 大家怎麼找到店 <span class="demo">示範</span> <small>點顏色，地圖上只看那一種</small></h3>
    ${Gh($g(),{active:n.flowChannel})}
    <button class="link-btn" data-act="flows">看完整足跡與熱門路線 →</button>
  </section>
  <section>
    <h3>📣 島民動態 <span class="demo">示範</span></h3>
    <ul class="feed" id="feed"></ul>
  </section>
  <button class="link-btn guild-link" data-act="guild">🏮 你是娛樂場域的老闆？看看客人會怎麼走到你家 →</button>
  ${Er()}`}function Er(){return`<p class="note">標「真實店家」的是實際存在的店，資料以店家公告為準；「島上的 100 家」是 OpenStreetMap 上的真實店家；標「合作店家」的是跟我們團隊合作過的店，推薦排名用同一套規則、不加分；標「示範」的店家、人潮、留言與數字是虛構的，地標是公開地點。正式版的「大家的足跡」會來自真實打卡。島的形狀資料來源：${Uv}。</p>`}const P3={ig:"Instagram",fb:"Facebook",threads:"Threads",web:"官網"};function L3(n,t){var o,a;const e=z(Xh(n,Sn[n.island])),i=n.osm?`<a href="https://www.openstreetmap.org/${{n:"node",w:"way",r:"relation"}[n.osm[0]]}/${n.osm.slice(1)}" target="_blank" rel="noopener">© OpenStreetMap 貢獻者 ↗</a>（${z(n.source.checked)} 抓取）`:`${z(((o=n.source)==null?void 0:o.note)||"店家公開資訊")}（${z(((a=n.source)==null?void 0:a.checked)||"")} 查核）`,s=Object.entries(n.links||{}).map(([r,l])=>`<a class="chip link" href="${z(l)}" target="_blank" rel="noopener">${z(P3[r]||r)} ↗</a>`);return`<section>
    <h3>📍 店家資訊</h3>
    <div class="rows plain">
      <div class="row"><span class="rl">營業時間</span><span class="rv">${z(t)}</span></div>
      ${n.price?`<div class="row"><span class="rl">價位</span><span class="rv">${z(Ec(n.price))}</span></div>`:""}
      <div class="row"><span class="rl">地址</span><span class="rv sel">${z(n.addr||"沒有登記地址")} <a href="${e}" target="_blank" rel="noopener">地圖 ↗</a></span></div>
      ${n.phone?`<div class="row"><span class="rl">電話</span><span class="rv sel">${z(n.phone)}</span></div>`:""}
    </div>
    ${s.length?`<div class="chips">${s.join("")}</div>`:""}
    <p class="hint">資料來源：${i}。${n.hoursFrom?`營業時間查自<a href="${z(n.hoursFrom.url)}" target="_blank" rel="noopener">${z(n.hoursFrom.note)} ↗</a>（${z(n.hoursFrom.checked)}）。`:""}營業時間可能會變，出發前請以店家公告為準。</p>
  </section>`}function I0(n){const t=yr[n.shop];if(!t)return"";const e=n.party>1?`${n.party} 個人`:"一個人";return`<li class="fi">
    <span class="fav" style="background:${ws(n.via)}">${z(n.who.slice(-2,-1)||n.who[0])}</span>
    <span class="ft"><b>${z(n.who)}</b>${e}從<b>${z(ve(n.from))}</b>去
      <a data-go="shop:${t.id}">${z(t.name)}</a>
      <span class="via" style="--c:${ws(n.via)}">${z(oa(n.via))}</span>
      <em>「${z(n.line)}」</em></span>
  </li>`}function D3(n,t){var u,h;const e=Sn[n];if(!e)return Kh(t);const{mow:i}=t,s=Zi[n]||[],o=pg(n,i,t.rain),a=zw(n),r=kv(n),l=e.landmarks.map(d=>Vs[d]&&om(e,d,Vs[d].name)).filter(Boolean),c=Fw(n).slice(0,6),f=sr().checkins.filter(d=>d.island===n).length;return`
  <header class="ihead">
    <span class="tokbig">${Ng(n)}</span>
    <span class="ih">
      <h2>${z(e.name)}${f?' <span class="stamp-chip">已集章</span>':""}</h2>
      <p>${z(((u=xs[e.city])==null?void 0:u.label)||Ne.region.area)} · ${z(e.tagline)}</p>
    </span>
  </header>
  <p class="vibe">${z(e.vibe)}</p>
  <div class="facts">
    <div class="fact"><span>現在</span><b>${C3(o)}</b><span class="heatbar"><i style="width:${Math.round(o*100)}%"></i></span></div>
    <div class="fact"><span>${Ne.region.rail}</span>${a.length?a.map(d=>`<em class="mrt" style="--c:${d.color}">${z(d.name)}</em>`).join(""):"<b>騎車、公車比較快</b>"}</div>
  </div>
  <p class="tip"><b>在地人才知道</b>${z(e.localTip)}</p>
  ${hd[n]?Bg(hd[n]):Gf.includes(n)?`<p class="arc-soon">📖 ${Zo.name}：${z(e.name)}篇連載準備中</p>`:""}
  <section>
    <h3>🏪 街上的店 <small>點店名，鏡頭飛過去</small></h3>
    <div class="cards">${s.map(d=>ra(d,i)).join("")}</div>
  </section>
  ${(h=Bu[n])!=null&&h.length?`<section>
    <h3>🤝 合作店家 <small>真實店家，另外列出，不影響推薦排名</small></h3>
    <div class="cards">${Bu[n].map(d=>ra(d,i,{tags:!1})).join("")}</div>
  </section>`:""}
  ${v3(n,t)}
  <section>
    <h3>🏝 客人從哪些島來 <span class="demo">示範</span> <small>${Ne.region.rail}直達的島來得多</small></h3>
    ${Wu(c.map(d=>({label:z(ve(d.island))+(d.island===n?"<small>（在地）</small>":""),p:d.p,go:d.island===n?null:`island:${d.island}`})))}
  </section>
  <section>
    <h3>📱 怎麼找到這座島的店 <span class="demo">示範</span></h3>
    ${Gh($w(n),{active:t.flowChannel})}
  </section>
  ${l.length?`<section><h3>🏛 島上地標</h3><div class="chips">${l.map(d=>`<span class="chip">${z(d)}</span>`).join("")}</div></section>`:""}
  <section>
    <h3>↔ 隔壁島</h3>
    <div class="chips">${r.map(d=>`<button class="chip link" data-go="island:${d.id}">${z(d.name)}</button>`).join("")}${n===Q0.id?'<button class="chip link event" data-go="event:event">🌈 彩虹橋到活動島</button>':""}</div>
  </section>
  ${Er()}`}const I3={rain:["hotpot","noodle","cafe","meal"],late:null,morning:["breakfast","cafe","snack","noodle"],afternoon:["dessert","cafe","drink"],evening:["hotpot","meal","noodle","snack"]};function k3(n){const{mow:t,minutes:e,rain:i}=n,s=wg(e,i),o=$l.themes[s],a=Tg(t,`event-${s}`,{n:6,cats:I3[s]}),r=[["早餐島","04:00–11:00"],["午後島","11:00–17:00"],["下班島","17:00–22:00"],["宵夜島","22:00–04:00"],["雨天島","只要下雨"]];return`
  <header class="ihead event">
    <span class="tokbig">${Ng("event")}</span>
    <span class="ih"><h2>活動島・${z(o.name)}</h2><p>${z(o.tagline)}</p></span>
  </header>
  <p class="vibe">${z(o.desc)}</p>
  <p class="tip"><b>怎麼玩</b>活動島會跟著時間換主題，擲骰擲到 7 就會來這裡。摩天輪、餐車、舞台都在，下面是現在有開、又合這個時段的真實店家。</p>
  <section>
    <h3>✨ ${z(o.name)}推薦 <small>現在有開的真實店家，每小時換一批</small></h3>
    <div class="cards">${a.length?a.map(l=>ra(l,t)).join(""):'<p class="empty">這個時段沒有符合主題又開著的店，換個時間看看。</p>'}</div>
  </section>
  <section>
    <h3>🗓 一天的主題</h3>
    <div class="rows plain">${r.map(([l,c])=>`<div class="row"><span class="rl">${l===o.name?`<b>${l}</b> ← 現在`:l}</span><span class="rv">${c}</span></div>`).join("")}</div>
  </section>
  ${Er()}`}function U3(n,t){var x,y,P,E,T;const e=Pe(n);if(!e)return Kh(t);const i=e.real&&!e.visits,{mow:s,baseDay:o,slider:a}=t,r=ii(e,s),l=Math.floor(s/ze)%7,c=i?null:sm(e,l),f=i?[]:ba(e),u=i?[]:Mc(e).slice(0,5),h=e.place?JE(e):[],d=Object.keys(Vf).reduce((A,w)=>{var S;return A+(((S=e.fits)==null?void 0:S[w])||0)},0)||1,g=Object.entries(Vf).map(([A,w])=>{var S,L;return{k:A,label:w,p:(((S=e.fits)==null?void 0:S[A])||0)/d,votes:((L=e.fits)==null?void 0:L[A])||0}}).sort((A,w)=>w.p-A.p),v=Object.entries(Iv).filter(([A])=>{var w;return(w=e.flags)==null?void 0:w[A]}),m=Rg(e.id).length,p=e.place?e.week?$h(e.week):"沒有登記，出發前先確認":e.hours?e.hours.map(([A,w])=>`${A}–${w}`).join("、"):"營業時間請洽店家",_=e.hours?(x=e.off)!=null&&x.length?`・${e.off.map(A=>Ya[A]).join("、")}公休`:"・全年無休":"";return`
  <header class="shead">
    <span class="sic big" style="background:${Ac[e.cat]||"#eee"}">${vi(e)}</span>
    <span class="ih">
      <h2>${z(e.name)}${Yh(e)}</h2>
      <p><button class="inline-link" data-go="island:${e.island}">${z(ve(e.island))}</button> · ${[e.place?"":Gu(e.cat),e.sub,e.real&&!e.price?"":Ec(e.price)].filter(Boolean).map(z).join(" · ")}</p>
    </span>
  </header>
  ${e.real?"":`<div class="demo-note">
    <p><b>這是虛構的示範店</b>，用來展示打卡、人潮、揪團怎麼玩。店名、菜單、價格和留言都是編的，現實中找不到。</p>
    <button class="btn" data-act="to-places:${e.island}">看${z(ve(e.island))}真的店 →</button>
  </div>`}
  <div class="status-row">
    ${Dg(r)}
    ${r.open&&!e.real?`<span class="crowd big">${Lg(r.crowd)}<em>現在${ih(r.crowd)}</em></span>`:""}
    ${ud[e.queue]?`<span class="pill ghost">${z(ud[e.queue])}</span>`:""}
    ${(y=e.flags)!=null&&y.reserve&&e.real?'<span class="pill ghost">要先預約</span>':""}
  </div>
  <div class="cta-row">
    <button class="btn primary" data-act="checkin">📍 ${m?`再打卡・已 ${m} 次`:"我在這，打卡"}</button>
    <button class="btn" data-act="poe-shop">🙏 問神明</button>
    <button class="btn" data-act="crew">🍻 揪團</button>
    <button class="btn icon" data-act="share" title="分享卡">🔗</button>
  </div>
  ${e.real?L3(e,p+_):`<section>
    <h3>⏰ ${Ya[l]}的人潮 <small>${p}${_}</small></h3>
    ${m3(e,o,a)}
    <p class="hint">${c?`想避開人潮：<b>${ti(c.hour*60)}</b> 前後人最少。`:"這天沒有營業。"}${e.queue==="long"?"尖峰時段通常要排隊。":""}</p>
  </section>`}
  ${e.signature?`<section>
    <h3>⭐ 招牌</h3>
    <div class="signature"><span>${z(e.signature.name)}</span><b>$${e.signature.price}</b></div>
    <ul class="menu">${(e.menu||[]).map(A=>`<li><span>${z(A.name)}</span><i></i><b>$${A.price}</b></li>`).join("")}</ul>
  </section>`:""}
  ${h.length?`<section>
    <h3>🚶 附近還有 <small>直線距離</small></h3>
    <ul class="near">${h.map(({p:A,m:w})=>`<li><button data-go="shop:${A.id}"><span>${vi(A)}</span><b>${z(A.name)}</b><small>${z(A.sub)}・${Hu(w)}</small></button></li>`).join("")}</ul>
  </section>`:""}
  ${i?`<section>
    <h3>🌱 還沒有的資料</h3>
    <p class="empty">人潮、評價、價位和「適合誰」還沒有真實資料，所以先不寫。你的打卡現在只記在自己的護照裡，正式版開始累積島民打卡後，才會出現在這裡。</p>
  </section>`:`<section>
    <h3>👥 適合誰 <small>${Kn(d)} 位島民投票</small></h3>
    ${Wu(g.map(A=>({label:z(A.label),p:A.p,value:`${aa(A.p)}`})),{max:g[0].p})}
  </section>
  <section>
    <h3>🧭 大家怎麼找到這家</h3>
    ${Gh(f,{active:t.flowChannel})}
    <div class="stats">
      <div><b>${Kn(e.visits)}</b><span>本月打卡</span></div>
      <div><b>${aa(e.revisit)}</b><span>回訪率</span></div>
      <div><b>${z(ve(u[0].island))}</b><span>最多人從這來</span></div>
    </div>
  </section>
  <section>
    <h3>🏝 客人從哪裡來</h3>
    ${Wu(u.map(A=>({label:z(ve(A.island))+(A.island===e.island?"<small>（在地）</small>":""),p:A.w,go:`island:${A.island}`})))}
  </section>`}
  ${e.owner?`<section><h3>${e.real?"🏷 店家自我介紹":"🧑‍🍳 老闆說"}</h3><blockquote class="owner">${z(e.owner)}</blockquote></section>`:""}
  ${(P=e.tips)!=null&&P.length?`<section><h3>${e.real?"📌 去之前要知道":"💡 內行吃法"}</h3><ul class="tips">${e.tips.map(A=>`<li>${z(A)}</li>`).join("")}</ul></section>`:""}
  ${e.real&&!((E=e.voices)!=null&&E.length)?"":`<section>
    <h3>💬 島民怎麼說${e.real?"":' <span class="demo">示範</span>'}</h3>
    ${(T=e.voices)!=null&&T.length?`<div class="voices">${e.voices.map(z3).join("")}</div>`:'<p class="empty">還沒有島民留言。</p>'}
  </section>`}
  ${v.length?`<section><h3>✅ 店家條件</h3><div class="chips">${v.map(([,A])=>`<span class="chip ok">${z(A)}</span>`).join("")}</div></section>`:""}
  ${Er()}`}const N3={晴:"☀️",陰:"☁️",雨:"🌧"};function z3(n){return`<div class="voice">
    <span class="vav" style="background:${ws(n.via)}">${z(n.who[0])}</span>
    <div class="vb">
      <p class="vm"><b>${z(n.who)}</b><span>${z(ve(n.home))}來・${z(n.when)}・${n.party>1?`${n.party} 人`:"一個人"}・${N3[n.weather]||""}</span></p>
      <p class="vt">${z(n.text)}</p>
      <span class="via" style="--c:${ws(n.via)}">${z(oa(n.via))}</span>
    </div>
  </div>`}function O3(n){var l;const{mow:t,rain:e}=n,i=zl(t,{mode:n.flowMode,rain:e,limit:60}),s=new Map;for(const c of i){const f=`${c.from}>${c.shop}`;s.set(f,(s.get(f)||0)+c.w)}const o=[...s.entries()].sort((c,f)=>f[1]-c[1]).slice(0,8),a=((l=o[0])==null?void 0:l[1])||1,r=sr().checkins.length;return`
  <header class="ihead plain"><span class="ih"><h2>🧭 大家的足跡 <span class="demo">示範</span></h2><p>${n.flowMode==="month"?"本月累積":`${ns(t)} 此刻`}</p></span></header>
  <p class="vibe">每一道光弧，是一群人從住的島出發去吃東西；光點的顏色，是他們<b>怎麼找到這家店</b>的。</p>
  <div class="seg" role="tablist">
    <button class="${n.flowMode==="now"?"on":""}" data-act="flowmode:now">此刻</button>
    <button class="${n.flowMode==="month"?"on":""}" data-act="flowmode:month">本月</button>
  </div>
  <section>
    <h3>🎨 光點顏色 <small>點一種，地圖上只亮那一種</small></h3>
    <div class="legend big">${Object.entries(Ys).map(([c,f])=>{var u;return`<button class="leg${n.flowChannel===c?" on":""}" data-ch="${c}"><b style="background:${f.color}"></b>${z(f.label)}<em>${aa(((u=$g().find(h=>h.ch===c))==null?void 0:u.p)||0)}</em></button>`}).join("")}</div>
  </section>
  <section>
    <h3>🛣 ${n.flowMode==="month"?"本月":"此刻"}最多人走的路線</h3>
    ${o.length?`<ol class="routes">${o.map(([c,f],u)=>{const[h,d]=c.split(">"),g=yr[d],v=ba(g).reduce((m,p)=>p.p>m.p?p:m);return`<li data-go="shop:${d}">
          <span class="rt-n">${u+1}</span>
          <span class="rt-b">
            <span class="rt-t"><small>${z(ve(h))} →</small> ${vi(g)} <b>${z(g.name)}</b></span>
            <span class="rb"><i style="width:${Math.max(6,f/a*100).toFixed(1)}%"></i></span>
          </span>
          <span class="via" style="--c:${ws(v.ch)}">${z(oa(v.ch))}</span>
        </li>`}).join("")}</ol>`:'<p class="empty">這個時間路上沒什麼人。</p>'}
  </section>
  <section>
    <h3>👣 我的足跡</h3>
    <p class="hint">${r>=2?`你打卡過 ${r} 次，地圖上的<b style="color:#ff5f8f">粉紅虛線</b>就是你的路線。`:"打卡兩次以上，地圖上就會畫出你自己的跳島路線。"}</p>
    <button class="btn" data-act="passport">📒 打開我的護照</button>
  </section>
  ${Er()}`}const ec=5,k0={eat:"🍜 吃喝",play:"🎳 玩樂"};let Ku=!1;function F3(){Ku=!Ku}let bn=0,Zu=[];function U0(){bn=0}function $3(){bn=bn+ec<Zu.length?bn+ec:0}const Zh=n=>n.list.slice(bn,bn+ec);function B3(n,t){const e=a3(n,t.mow,t.rain);return Zu=e.list,bn>=Zu.length&&(bn=0),e}function H3(n,t,e){const i=Zh(e),s=Object.keys(xs).filter(f=>Ge.some(u=>u.city===f)).map(f=>{var u;return`<optgroup label="${((u=xs[f])==null?void 0:u.label)||f}">${Ge.filter(h=>h.city===f).map(h=>`<option value="${h.id}"${t.from===h.id?" selected":""}>${z(h.name)}</option>`).join("")}</optgroup>`}).join(""),o=n.mobile,a=!o||Ku,r=(t.kind==="play"?Vh:Sg).filter(f=>es.some(u=>mn(u)===f)),l=t.kind==="play"?"想玩什麼":"想吃什麼",c=[k0[t.kind],t.cats.length?t.cats.map(f=>Qn[f]).join("、"):"類別都可以",`從${ve(t.from)}出發`,t.range==="any"?"":tc[t.range].label,t.sureOpen?"確定有開":""].filter(Boolean).join("・");return`
  <p class="hint lead-hint">推的都是真實店家。條件一改，排行馬上重排；每一家都寫出加分和要注意的地方。</p>
  <div class="cond${a?" open":""}">
  ${o?`<button class="cond-sum" data-act="cond"><b>${z(c)}</b><em>${a?"收起 ▴":"改條件 ▾"}</em></button>`:""}
  <div class="form">
    <div class="field">
      <label>想吃還是想玩？</label>
      <div class="chips pick">${Object.entries(k0).map(([f,u])=>`<button class="chip${t.kind===f?" on":""}" data-q="kind:${f}">${u}</button>`).join("")}</div>
    </div>
    <div class="field">
      <label>${l}？<small>可以多選</small></label>
      <div class="chips pick">
        <button class="chip${t.cats.length?"":" on"}" data-q="cat:all">都可以</button>
        ${r.map(f=>`<button class="chip${t.cats.includes(f)?" on":""}" data-q="cat:${f}">${br[f]} ${z(Qn[f])}</button>`).join("")}
      </div>
    </div>
    <div class="field">
      <label>願意跑多遠？</label>
      <div class="chips pick">${Object.entries(tc).map(([f,u])=>`<button class="chip${t.range===f?" on":""}" data-q="range:${f}">${z(u.label)}</button>`).join("")}</div>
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
    <h3>🏆 ${bn?`第 ${bn+1}–${bn+i.length} 名`:`最適合你的 ${i.length} 家`} <small>${n.rain?"已考慮下雨・":""}從${z(ve(t.from))}出發</small></h3>
    ${i.length?`<ol class="results">${i.map((f,u)=>`<li class="result">
            <span class="rank r${bn+u+1}">${bn+u+1}</span>
            ${ra(f.shop,n.mow,{score:f.score})}
            <ul class="why">${f.reasons.slice(0,5).map(h=>`<li class="${h.ok===!0?"ok":h.ok===!1?"bad":"meh"}"${h.color?` style="--c:${h.color}"`:""}>${z(h.text)}</li>`).join("")}</ul>
          </li>`).join("")}</ol>
        ${e.list.length>ec?'<button class="btn wide" data-act="more-picks">🔄 換一批</button>':""}`:`<p class="empty">條件太嚴格了，一家都沒有 🥲 試試看把「${l}」或「願意跑多遠」改成都可以，或用時間軸換個時段。</p>`}
    <p class="hint">共 ${e.total.toLocaleString("zh-TW")} 個${t.kind==="play"?"玩樂地點":"吃喝店家"}，符合的有 ${e.list.length.toLocaleString("zh-TW")} 個${P0(e.dropped)?`；已排除：${P0(e.dropped)}`:""}。</p>
  </section>
  <details class="explain">
    <summary>契合度怎麼算的？</summary>
    <p>只看查得到的資料（括號是比重）：<b>現在有沒有開</b>（40，沒登記營業時間的排後面）、<b>離你多近</b>（38，同一座島最好，有直達車加分）、<b>時段合不合</b>（15，沒指定${l}時才看，晚餐時間先推正餐）、<b>資料齊不齊</b>（7，有地址、有官網或社群）；下雨時，戶外的地方往後排。同分的店每天換一次順序，按「換一批」可以一直往下看。</p>
    <p>價位、排隊、好不好吃都還沒有真實資料，所以不算進去。店家資料來自 OpenStreetMap 和店家公開資訊，出發前請以店家公告為準。</p>
    <p>沒有付費排名，也不會因為店家下廣告而往前。標「合作店家」的是跟我們團隊合作過的店，用同一套規則排，不加分。</p>
  </details>
  ${i.length?`<button class="btn primary wide" data-act="poe-top">🙏 讓神明在${bn?"這三家":"前三名"}裡選一家</button>`:""}`}function V3(n,t){return Zh(t).map((e,i)=>({from:n.from,to:e.shop.island,shop:e.shop.id,w:5-i*.6,rank:bn+i+1}))}const G3={1:[[50,50]],2:[[28,28],[72,72]],3:[[25,25],[50,50],[75,75]],4:[[28,28],[72,28],[28,72],[72,72]],5:[[25,25],[75,25],[50,50],[25,75],[75,75]],6:[[28,22],[72,22],[28,50],[72,50],[28,78],[72,78]]};function W3(n){const t=n===1||n===4,e=n===1?13:8.5;return`<svg viewBox="0 0 100 100"><rect x="2" y="2" width="96" height="96" rx="18" fill="#fffdf7"/>${G3[n].map(([i,s])=>`<circle cx="${i}" cy="${s}" r="${e}" fill="${t?"#d7263d":"#1d2433"}"/>`).join("")}</svg>`}const X3={1:[0,0],6:[0,180],3:[0,-90],4:[0,90],5:[-90,0],2:[90,0]};function N0(n){return`<div class="die" id="${n}"><div class="cube">${[["front",1],["back",6],["right",3],["left",4],["top",5],["bottom",2]].map(([e,i])=>`<div class="f ${e}">${W3(i)}</div>`).join("")}</div></div>`}const z0={2:1,3:2,4:3,5:4,6:5,7:6,8:5,9:4,10:3,11:2,12:1};function j3(n,t){const[e]=ir(t,{island:n,n:1});if(e)return e;const i=(Mr[n]||[]).filter(s=>s.kind==="eat"&&ii(s,t).unknown);return i[Math.floor(Math.random()*i.length)]||null}function q3(n){const t=n.openModal(`
    <div class="dice-modal">
      <h2>🎲 擲骰子，看今天去哪座島</h2>
      <p class="sub">兩顆骰子加起來是 7 就去活動島，其他點數就從 ${Ge.length} 座島裡抽一座給你。</p>
      <div class="dice-stage">${N0("d1")}${N0("d2")}</div>
      <div class="dice-result" aria-live="polite"></div>
      <div class="cta-row center"><button class="btn primary big" data-roll>擲！</button></div>
    </div>`,{cls:"wide"}),e=t.el,i=e.querySelector(".dice-result"),s=e.querySelector("[data-roll]");let o=!1;function a(){if(o)return;o=!0,s.disabled=!0,i.innerHTML='<p class="rolling">骰子滾滾滾……</p>';const r=1+Math.floor(Math.random()*6),l=1+Math.floor(Math.random()*6),c=r+l;for(const[f,u,h]of[["d1",r,0],["d2",l,1]]){const d=e.querySelector(`#${f} .cube`),[g,v]=X3[u],m=720+h*360,p=1080-h*360;d.style.transition="none",d.style.transform="rotateX(0deg) rotateY(0deg)",d.offsetWidth,d.style.transition=`transform ${1.1+h*.25}s cubic-bezier(.2,.75,.25,1)`,d.style.transform=`rotateX(${g+m}deg) rotateY(${v+p}deg)`,e.querySelector(`#${f}`).classList.remove("land"),e.offsetWidth,e.querySelector(`#${f}`).classList.add("land")}setTimeout(()=>{var v,m;o=!1,s.disabled=!1,s.textContent="再擲一次",s.classList.remove("primary");const f=c===7,u=f?null:Ge[Math.floor(Math.random()*Ge.length)];let h,d;f?([h]=ir(n.mow(),{n:1}),d="event",n.world.pulse(["event"])):(d=u.id,h=j3(d,n.mow()),n.world.pulse([d]));const g=z0[c]<=2;i.innerHTML=`
        <p class="sum"><span>${r}</span>＋<span>${l}</span>＝<b>${c}</b>${g?'<em class="rare">稀有！</em>':""}</p>
        <p class="sub">${f?`擲出 7 的機率是 ${(z0[7]/36*100).toFixed(1)}%　→ 活動島！`:`骰子幫你抽到 → ${z(u.name)}`}</p>
        ${h?`<div class="pick-card">
          <span class="pk-ic">${vi(h)}</span>
          <span class="pk-b"><b>${z(h.name)}</b><small>${z(Tc(h))}</small></span>
        </div>
        ${ii(h,n.mow()).unknown?'<p class="sub small">這家沒有登記營業時間，出發前先確認一下。</p>':""}
        <div class="cta-row center">
          <button class="btn primary" data-go-shop="${h.id}">就決定是你了 →</button>
          ${d!==h.island?'<button class="btn" data-go-island="event">去活動島看看</button>':""}
        </div>`:'<p class="sub">這個時間島上的店都休息了，再擲一次吧。</p>'}`,(v=i.querySelector("[data-go-shop]"))==null||v.addEventListener("click",()=>{n.onPick(h.id,"dice"),t.close(),n.go("shop",h.id)}),(m=i.querySelector("[data-go-island]"))==null||m.addEventListener("click",()=>{t.close(),n.go("event","event")})},1500)}s.addEventListener("click",a),setTimeout(a,250)}function No(n){const t=n==="flat";return`<svg viewBox="0 0 120 66" class="jiao-svg ${n}">
    <defs>
      <linearGradient id="jr-${n}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${t?"#f08a6a":"#e0262c"}"/>
        <stop offset="1" stop-color="${t?"#cf4a32":"#7a0a0f"}"/>
      </linearGradient>
    </defs>
    <path d="M6 54 C16 4 104 4 114 54 C96 32 24 32 6 54 Z" fill="url(#jr-${n})" stroke="#5b0a0d" stroke-width="2" stroke-linejoin="round"/>
    ${t?'<path d="M18 44 C30 18 90 18 102 44" stroke="#ffd2b8" stroke-width="1.6" fill="none" opacity=".75"/><path d="M30 36 C44 24 76 24 90 36" stroke="#ffd2b8" stroke-width="1.2" fill="none" opacity=".45"/>':'<path d="M22 30 C38 12 82 12 98 30" stroke="#ffb3a8" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>'}
  </svg>`}function zf(n,t){let e=0,i=0;const s=n.openModal(`
    <div class="poe-modal">
      <h2>🙏 擲筊問神明</h2>
      <p class="pray"></p>
      <div class="poe-stage"><div class="jiao j1"></div><div class="jiao j2"></div></div>
      <div class="poe-result" aria-live="polite"></div>
      <div class="cta-row center"><button class="btn primary big" data-throw>擲筊</button></div>
      <p class="sub small">一正一反是「聖筊」＝神明同意；兩個平面朝上是「笑筊」＝神明在笑，再問一次；兩個凸面朝上是「陰筊」＝不行喔。</p>
    </div>`,{cls:"wide"}),o=s.el,a=o.querySelector(".pray"),r=o.querySelector(".poe-result"),l=o.querySelector("[data-throw]"),c=o.querySelector(".j1"),f=o.querySelector(".j2");c.innerHTML=No("flat"),f.innerHTML=No("round");const u=g=>Pe(t[g]);function h(){const g=u(e);a.innerHTML=g?`弟子誠心請示：今天去 <b>${z(ve(g.island))}</b> ${g.kind==="play"?"的":"吃"} <b>${z(g.name)}</b>，好嗎？`:"弟子誠心請示：今天該吃什麼？"}h();let d=!1;l.addEventListener("click",()=>{if(d)return;d=!0,i++,l.disabled=!0,r.innerHTML="";const g=Math.random(),v=g<.5?"holy":g<.75?"laugh":"no",m=v==="holy"?Math.random()<.5?["flat","round"]:["round","flat"]:v==="laugh"?["flat","flat"]:["round","round"];for(const p of[c,f])p.classList.remove("toss"),p.offsetWidth,p.classList.add("toss");setTimeout(()=>{c.innerHTML=No(m[0]),f.innerHTML=No(m[1])},520),setTimeout(()=>{var _,x,y;d=!1,l.disabled=!1;const p=u(e);if(v==="holy")r.innerHTML=`<p class="verdict holy">聖筊！神明說好 🙏</p>
          ${p?`<div class="cta-row center"><button class="btn primary" data-go-shop>出發去 ${z(p.name)} →</button></div>`:""}`,l.textContent="再擲一次",l.classList.toggle("primary",!p),(_=r.querySelector("[data-go-shop]"))==null||_.addEventListener("click",()=>{n.onPick(p.id,null,{oracle:!0}),s.close(),n.go("shop",p.id)}),(x=n.confetti)==null||x.call(n);else if(v==="laugh")r.innerHTML='<p class="verdict laugh">笑筊…神明笑笑不說話，再問一次 😆</p>',l.textContent="再擲一次",l.classList.add("primary");else{const P=e+1<t.length;r.innerHTML=`<p class="verdict no">陰筊，神明覺得不太好 🙅</p>
          ${P?'<div class="cta-row center"><button class="btn" data-next>換下一家問問</button></div>':""}`,l.textContent="不死心再擲",l.classList.add("primary"),(y=r.querySelector("[data-next]"))==null||y.addEventListener("click",()=>{e++,h(),r.innerHTML="",l.textContent="擲筊",c.innerHTML=No("flat"),f.innerHTML=No("round")})}i>=6&&v!=="holy"&&r.insertAdjacentHTML("beforeend",'<p class="sub small">擲了這麼多次……神明可能想叫你自己決定 😂</p>')},1250)})}const re='"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';function Ps(n,t=""){return`${location.origin+location.pathname}#${n}${t?`-${t}`:""}`}function Y3(n){return Ps("shop",n)}function la(n,t,e,i,s,o){n.beginPath(),n.moveTo(t+o,e),n.arcTo(t+i,e,t+i,e+s,o),n.arcTo(t+i,e+s,t,e+s,o),n.arcTo(t,e+s,t,e,o),n.arcTo(t,e,t+i,e,o),n.closePath()}function oo(n,t,e,i){n.beginPath();for(let s=0;s<6;s++){const o=Math.PI/3*s+Math.PI/6;n[s?"lineTo":"moveTo"](t+i*Math.cos(o),e+i*Math.sin(o))}n.closePath()}const K3="，。、；：！？」』）〉》…,.!?)";function Hg(n,t,e){const i=[];let s="";for(const o of t)n.measureText(s+o).width>e&&s?K3.includes(o)&&s.length>1?(i.push(s.slice(0,-1)),s=s.slice(-1)+o):(i.push(s),s=o):s+=o;return s&&i.push(s),i}function Xe(n,t,e,i,s,o,a){let r=o;for(n.font=`900 ${r}px ${re}`;n.measureText(t).width>s&&r>a;)r-=2,n.font=`900 ${r}px ${re}`;n.fillText(t,e,i,s)}function Z3(n,t){var e;return n.week?dg(n.week,t):n.hours?(e=n.off)!=null&&e.includes(t)?"休息":n.hours.map(([i,s])=>`${i}–${s}`).join("、"):"洽店家"}function J3(n,t){var d,g;const s=document.createElement("canvas");s.width=1080,s.height=1350;const o=s.getContext("2d"),a=o.createLinearGradient(0,0,0,1350);a.addColorStop(0,"#ffefd8"),a.addColorStop(1,"#ffd2b0"),o.fillStyle=a,o.fillRect(0,0,1080,1350),o.globalAlpha=.18,o.strokeStyle="#e8412c",o.lineWidth=3;for(let v=0;v<1470;v+=104)for(let m=v/104%2?60:0;m<1200;m+=120)oo(o,m,v,56),o.stroke();o.globalAlpha=1,o.fillStyle="#e8412c",oo(o,120,118,62),o.fill(),o.fillStyle="#fff",o.font=`900 64px ${re}`,o.textAlign="center",o.textBaseline="middle",o.fillText("呷",120,122),o.textAlign="left",o.fillStyle="#1d2433",o.font=`900 58px ${re}`,o.fillText(di.name,205,100),o.font=`700 30px ${re}`,o.fillStyle="#7a4a3a",o.fillText(di.slogan,207,152),la(o,70,230,940,900,48),o.fillStyle="#fff",o.shadowColor="rgba(120,40,20,.18)",o.shadowBlur=40,o.shadowOffsetY=16,o.fill(),o.shadowColor="transparent",o.fillStyle=Ac[n.cat]||"#ffe8d0",o.beginPath(),o.arc(1080/2,360,92,0,Math.PI*2),o.fill(),o.font=`110px ${re}`,o.textAlign="center",o.fillText(vi(n),1080/2,368),o.fillStyle="#1d2433";let r=92;for(o.font=`900 ${r}px ${re}`;o.measureText(n.name).width>840&&r>56;)r-=4,o.font=`900 ${r}px ${re}`;o.fillText(n.name,1080/2,540),o.font=`700 36px ${re}`,o.fillStyle="#6b7385",o.fillText(`${[`${ve(n.island)}島`,n.place?"":Gu(n.cat),n.sub].filter(Boolean).join(" · ")}`,1080/2,614),la(o,150,670,780,120,30),o.fillStyle="#fff4e0",o.fill(),o.fillStyle="#e8412c",o.font=`800 30px ${re}`,o.fillText(n.signature?"招牌":"地址",1080/2,708),o.fillStyle="#1d2433",Xe(o,n.signature?`${n.signature.name}　$${n.signature.price}`:n.addr||"用店名在地圖上搜尋",1080/2,760,740,n.signature?46:32,20);const l=Math.floor(t/ze)%7,c=n.real?null:sm(n,l),f=Object.entries(Vf).sort((v,m)=>{var p,_;return(((p=n.fits)==null?void 0:p[m[0]])||0)-(((_=n.fits)==null?void 0:_[v[0]])||0)})[0];(n.real?[[Z3(n,l),"今天營業時間"],(d=n.flags)!=null&&d.reserve?["要預約","訂位"]:[n.place?n.sub:Gu(n.cat),"類別"],n.adult?["18+","年齡限制"]:[ve(n.island),"在哪座島"]]:[[c?ti(c.hour*60):"—","人最少的時段"],[`${Math.round(n.revisit*100)}%`,"回訪率"],[f[1],"最適合"]]).forEach(([v,m],p)=>{const _=220+p*320;o.fillStyle="#1d2433",Xe(o,v,_,880,256,54,26),o.fillStyle="#8a93a6",o.font=`700 28px ${re}`,o.fillText(m,_,932)});const h=(g=n.voices)==null?void 0:g[0];if(h){o.fillStyle="#4a5468",o.font=`600 32px ${re}`;const v=Hg(o,`「${h.text}」`,780).slice(0,2);v.forEach((m,p)=>o.fillText(m,1080/2,1010+p*46)),o.fillStyle="#8a93a6",o.font=`600 26px ${re}`,o.fillText(`— ${h.who}・${ve(h.home)}來`,1080/2,1010+v.length*46+12)}return o.fillStyle="#7a4a3a",o.font=`800 34px ${re}`,o.fillText(`${n.price?`${Ec(n.price)} ／人　·　`:""}${di.sub}`,1080/2,1210),o.font=`600 24px ${re}`,o.fillStyle="#a07a6a",o.fillText(n.real?"真實店家・資料以店家公告為準":"原型示範資料：店家與數字為虛構",1080/2,1268),s}function Q3(n,t){const e=Pe(t);if(!e)return;const s=J3(e,n.mow()).toDataURL("image/png"),o=Y3(e.id),a=`${e.name}（${ve(e.island)}）｜${e.signature?`${e.signature.name} $${e.signature.price}`:e.sub}｜呷飽島`;n.openModal(`
    <div class="share">
      <h2>🔗 分享這家店</h2>
      <img class="share-img" src="${s}" alt="${z(e.name)} 分享卡"/>
      <div class="cta-row center">
        ${`<a class="btn primary" href="${s}" download="呷飽島-${z(e.name)}.png">⬇ 下載分享卡</a>`}
        <button class="btn" data-copy>複製連結</button>
        <a class="btn" target="_blank" rel="noopener" href="https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(o)}&text=${encodeURIComponent(a)}">LINE 分享</a>
      </div>
      <p class="sub small">連結會直接打開這家店。</p>
    </div>`,{cls:"wide"}).el.querySelector("[data-copy]").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(`${a}
${o}`),n.toast("已複製連結")}catch{n.toast("瀏覽器不讓複製，請手動選取網址")}})}function tT(n,t){const e=mn(n);return es.filter(i=>i.id!==n.id&&i.island===n.island&&Ql(i)===Ql(n)&&!i.adult).map(i=>{const s=ii(i,t),o=wc(n,i);return{x:i,score:(s.open&&!s.closing?2:s.unknown?.6:0)+(mn(i)===e?1.2:0)+(o==null?0:Math.max(0,1.5-o/600))}}).sort((i,s)=>s.score-i.score).slice(0,6).map(i=>i.x)}function eT(n,t){const e=Pe(t);if(!e)return;const i=[...e.real?[e]:[],...tT(e,n.mow())].slice(0,6),s=new Set(i.slice(0,3).map(r=>r.id)),o=n.openModal(`
    <div class="crew">
      <h2>🍻 揪團投票</h2>
      <p class="sub">${e.real?"":"示範店現實中找不到，下面換成同一座島附近的真實店家。"}勾 2–4 家給朋友選。複製訊息貼到群組，朋友點連結就能投票。</p>
      <div class="crew-list">${i.map(r=>`<label class="crew-opt"><input type="checkbox" value="${r.id}"${s.has(r.id)?" checked":""}/>
            <span>${vi(r)}</span><b>${z(r.name)}</b><small>${z(Tc(r))}・${z(ii(r,n.mow()).label)}</small></label>`).join("")}</div>
      <div class="cta-row center"><button class="btn primary big" data-copy>複製揪團訊息</button></div>
      <p class="sub small">原型只示範發起與投一票；正式版會即時統計整團的票數。</p>
    </div>`),a=o.el;a.querySelectorAll("input").forEach(r=>r.addEventListener("change",()=>{r.checked?s.add(r.value):s.delete(r.value),s.size>4&&(r.checked=!1,s.delete(r.value),n.toast("最多 4 家，不然會吵不完 😂"))})),a.querySelector("[data-copy]").addEventListener("click",async()=>{if(s.size<2){n.toast("至少選 2 家才有得投");return}const r=i.filter(u=>s.has(u.id)).map(u=>u.id),l=["1️⃣","2️⃣","3️⃣","4️⃣"],c=Ps("vote",r.join(".")),f=`🍻 揪團！今天吃哪家？
${r.map((u,h)=>`${l[h]} ${Pe(u).name}（${[ve(Pe(u).island),Pe(u).sub].filter(Boolean).join("・")}）`).join(`
`)}
👉 投票：${c}`;try{await navigator.clipboard.writeText(f),n.toast("揪團訊息已複製，貼到群組吧！"),o.close()}catch{a.querySelector(".crew-list").insertAdjacentHTML("afterend",`<textarea class="copybox" readonly>${z(f)}</textarea>`)}})}function nT(n,t){const e=t.map(s=>Pe(s)).filter(Boolean);if(e.length<2)return;const i=n.openModal(`
    <div class="crew">
      <h2>🗳 朋友揪你吃飯！</h2>
      <p class="sub">選一家你最想去的：</p>
      <div class="vote-list">${e.map(s=>`<button class="vote-opt" data-v="${s.id}"><span>${vi(s)}</span><b>${z(s.name)}</b><small>${z(Tc(s))}</small></button>`).join("")}</div>
      <p class="sub small">原型只記你自己的這一票；正式版會即時統計整團。</p>
    </div>`);i.el.querySelectorAll("[data-v]").forEach(s=>s.addEventListener("click",()=>{n.onPick(s.dataset.v,"vote"),n.toast(`你投了「${Pe(s.dataset.v).name}」！`),i.close(),n.go("shop",s.dataset.v)}))}function iT(n){return Ps("arc",n)}function Vg(n,t){return n?n.when==="rain"?!!t.rain:n.when==="late"?t.minutes>=1320||t.minutes<120:!1:!1}function Gg(n,t){var e;return om(Sn[n],t,((e=Vs[t])==null?void 0:e.name)||"")}function Wg(n,t){return Pe(`${n}-${t}`)}function Xg(n,t){var e;return t.place?((e=Wg(n.island,t.place))==null?void 0:e.name)||"":t.pick?`自選${Qn[t.pick]||"一家"}`:Gg(n.island,t.lm)}function jg(n){const t=so(n);return n.eps.map((e,i)=>t.eps[i]?"done":i===t.next?"now":"lock")}function sT(n,t){const e=Fn[n];if(!e)return null;const i=jg(e),s=e.eps.map((o,a)=>({key:String(a),at:o.at,state:i[a],label:i[a]==="done"?"✓":String(a+1)}));return Vg(e.secret,t)&&s.push({key:"secret",at:e.secret.at,state:"secret",label:"★"}),s}function oT(n){return Math.floor((n%10080+10080)%10080/1440)}function qg(n,t,e){var l;if(t.at.place){const c=Wg(n.island,t.at.place);if(!c)return"";const f=Sn[n.island],u=c.week?Fh(c.week,e.mow)?'<span class="pill on">營業中</span>':'<span class="pill off">休息中</span>':"";return`<button class="ep-where link" data-go="shop:${c.id}"><span>${Xu(c.cat)}</span><b>${z(c.name)}</b><small>${z(Qn[c.cat]||"")}</small></button>${u}
      <p class="ep-info">${c.addr?`${z(c.addr)}<br>`:""}${z(c.week?$h(c.week):"營業時間請洽店家")}</p>
      <p class="pl-l"><a href="${z(Xh(c,f))}" target="_blank" rel="noopener">地圖 ↗</a>${c.links.web?`<a href="${z(c.links.web)}" target="_blank" rel="noopener">官網 ↗</a>`:""}</p>`}if(t.at.pick)return`<button class="ep-where link" data-act="arc-pick:${z(t.at.pick)}"><span>${Xu(t.at.pick)}</span><b>島上的 100 家挑一家${z(Qn[t.at.pick]||"")}</b></button>`;const[i,s]=t.win||[0,1440],o=(l=t.off)==null?void 0:l.days.includes(oT(e.mow)),a=!o&&e.minutes>=i&&e.minutes<s,r=o?`今天不適合・${t.off.label}`:a?"現在適合去":`建議 ${ti(i)}–${ti(s)}`;return`<span class="ep-where"><span>🏛</span><b>${z(Gg(n.island,t.at.lm))}</b></span><span class="pill ${a?"on":"off"}">${z(r)}</span>${t.off&&!o?`<span class="pill off">${z(t.off.label)}</span>`:""}`}function aT(n,t,e,i,s){const o=i==="lock";return`
  <article class="ep ${i}" id="ep-${e}">
    <span class="ep-n">${i==="done"?"✓":e+1}</span>
    <div class="ep-b">
      <h4><small>第 ${e+1} 話</small>${o?"？？？":z(t.title)}</h4>
      ${o?'<p class="ep-lock">完成上一話才看得到</p>':`<div class="ep-at">${qg(n,t,s)}</div>
      <p class="ep-story">${z(t.story)}</p>
      <p class="ep-task"><b>任務</b>${z(t.task)}</p>
      ${i==="now"?`<button class="btn primary" data-act="arc-ep:${e}">📍 我到了，完成這一話</button>`:""}`}
    </div>
  </article>`}function rT(n,t){const e=n.secret;if(!e)return"";const i=so(n);return!Vg(e,t)&&!i.secret?`<article class="ep secret lock"><span class="ep-n">★</span><div class="ep-b"><h4><small>隱藏話</small>？？？</h4><p class="ep-lock">${z(e.hint)}。可以拉時間軸、切換天氣試試看。</p></div></article>`:`
  <article class="ep secret${i.secret?" done":" now"}" id="ep-secret">
    <span class="ep-n">${i.secret?"✓":"★"}</span>
    <div class="ep-b">
      <h4><small>隱藏話・${z(e.hint)}</small>${z(e.title)}</h4>
      <div class="ep-at">${qg(n,e,t)}</div>
      <p class="ep-story">${z(e.story)}</p>
      <p class="ep-task"><b>任務</b>${z(e.task)}</p>
      ${i.secret?"":'<button class="btn primary" data-act="arc-ep:secret">📍 我到了，完成隱藏話</button>'}
    </div>
  </article>`}function Yg(n,t){return Gf.length?`${n}：${Gf.map(e=>{var i;return z(((i=Sn[e])==null?void 0:i.name)||"")}).join("、")}……`:z(t)}function lT(n){const t=n.next.map(({arc:e,line:i})=>{const s=Fn[e],o=Nv[i];return`<button class="route-row" data-go="arc:${s.id}"><em class="mrt" style="--c:${o.color}">${z(o.name)}</em><b>第 ${s.no} 篇・${z(ve(s.island))}篇</b><span>${z(s.title)} →</span></button>`});return t.length||t.push(`<p class="empty">${Yg("下一篇連載準備中","這一篇是這條航線的終點站。")}</p>`),t.join("")}function cT(n,t){const e=Fn[n];if(!e)return"";const i=so(e),s=jg(e);return`
  <header class="ihead arc-head">
    <span class="arc-no"><small>第</small>${e.no}<small>篇</small></span>
    <span class="ih">
      <h2>${z(e.title)}${i.done?' <span class="stamp-chip">完</span>':""}</h2>
      <p>${z(ve(e.island))}篇 · ${e.eps.length} 話 · 進度 ${i.n}/${i.total}</p>
    </span>
  </header>
  <div class="arc-bar"><i style="width:${i.n/i.total*100}%"></i></div>
  <div class="host"><span class="host-ic">${e.host.icon}</span><p><b>${z(e.host.name)}</b><small>${z(e.host.who)}</small><span>${z(e.intro)}</span></p></div>
  <section class="eps">${e.eps.map((o,a)=>aT(e,o,a,s[a],t)).join("")}${rT(e,t)}</section>
  ${i.done?`<section class="arc-end"><p class="host-say">${e.host.icon} ${z(e.outro)}</p>
        <div class="cta-row"><button class="btn" data-act="arc-card">🖼 看完成卡</button><button class="btn" data-go="island:${e.island}">🏝 回到島上</button></div></section>`:""}
  <section>
    <h3>⛴ 下一站</h3>
    ${lT(e)}
  </section>
  ${i.n||i.secret?'<button class="link-btn danger" data-act="arc-reset">重新走一次這一篇</button>':""}
  <p class="note">劇情人物是虛構的；劇情裡的店是「島上的 100 家」裡的真實店家，資料來自 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap 貢獻者</a>，營業時間、地址請以店家公告為準，出發前先確認。地標是公開地點。每一篇都能直接走；「我到了」是自己按的，進度只存在這台裝置的瀏覽器裡（原型）。</p>`}function fT(){const n=Go.map(t=>{const e=so(t),i=e.done?'<i class="rt done">完</i>':`<i class="rt">${e.n}/${e.total}</i>`;return`<button class="route-row" data-go="arc:${t.id}"><span class="rr-no">${t.no}</span><b>${z(ve(t.island))}篇・${z(t.title)}</b>${i}</button>`});return n.push(`<p class="empty">${Yg("連載準備中",`${Go.length} 座島、${Go.length} 篇都上線了。`)}</p>`),n.join("")}function uT(n,t,e){const i=Fn[t];if(!i)return;const s=e==="secret"?i.secret:i.eps[Number(e)];if(!s)return;(a=>{const{arcDone:r}=u3(i,e==="secret"?"secret":Number(e));setTimeout(()=>{n.toast(e==="secret"?`★ 隱藏話「${s.title}」完成`:`📖 第 ${Number(e)+1} 話「${s.title}」完成`),r&&setTimeout(()=>Kg(n,i),2400)},a)})(0)}function hT(n,t){const e=Fn[t];if(!e)return;const i=n.openModal(`
    <div class="checkin">
      <h2>重新走一次「${z(e.title)}」？</h2>
      <p class="sub">這一篇的進度會清掉，店家打卡紀錄和島章會留著。</p>
      <div class="cta-row center"><button class="btn" data-no>先不要</button><button class="btn primary" data-yes>重新開始</button></div>
    </div>`);i.el.querySelector("[data-no]").addEventListener("click",i.close),i.el.querySelector("[data-yes]").addEventListener("click",()=>{h3(e),i.close(),n.toast("進度清掉了，從第 1 話開始")})}function Kg(n,t,{celebrate:e=!0}={}){var l;const i=dT(t).toDataURL("image/png"),s=iT(t.id),o=t.next.map(c=>Fn[c.arc]).filter(Boolean),a=`我在呷飽島走完「${ve(t.island)}篇：${t.title}」🏝 ${t.eps.map(c=>Xg(t,c.at)).join("→")}`,r=n.openModal(`
    <div class="share">
      <h2>${e?"🎉 ":""}${z(ve(t.island))}篇完成！</h2>
      <img class="share-img" src="${i}" alt="${z(t.title)} 完成卡"/>
      ${o.length?`<p class="sub">順路的下一篇：${o.map(c=>`<b>${z(ve(c.island))}篇「${z(c.title)}」</b>`).join("、")}</p>`:'<p class="sub">下一篇連載準備中，敬請期待。</p>'}
      <div class="cta-row center">
        ${`<a class="btn" href="${i}" download="呷飽島-${z(t.title)}.png">⬇ 下載完成卡</a>`}
        <a class="btn" target="_blank" rel="noopener" href="https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(s)}&text=${encodeURIComponent(a)}">LINE 分享</a>
        ${o.length?`<button class="btn primary" data-next="${o[0].id}">前往下一篇 →</button>`:""}
      </div>
      <p class="sub small">分享的連結會直接打開這一篇。</p>
    </div>`,{cls:"wide"});(l=r.el.querySelector("[data-next]"))==null||l.addEventListener("click",()=>{r.close(),n.go("arc",r.el.querySelector("[data-next]").dataset.next)}),e&&n.confetti()}function dT(n){const i=document.createElement("canvas");i.width=1080,i.height=1350;const s=i.getContext("2d"),o=s.createLinearGradient(0,0,0,1350);o.addColorStop(0,"#14213d"),o.addColorStop(1,"#2a3f6e"),s.fillStyle=o,s.fillRect(0,0,1080,1350),s.globalAlpha=.12,s.strokeStyle="#ffd23f",s.lineWidth=3;for(let h=0;h<1470;h+=104)for(let d=h/104%2?60:0;d<1200;d+=120)oo(s,d,h,56),s.stroke();s.globalAlpha=1,s.textAlign="center",s.textBaseline="middle",s.fillStyle="#e8412c",oo(s,120,118,62),s.fill(),s.fillStyle="#fff",s.font=`900 64px ${re}`,s.fillText("呷",120,122),s.textAlign="left",s.font=`900 58px ${re}`,s.fillText(di.name,205,100),s.font=`700 30px ${re}`,s.fillStyle="#ffd23f",s.fillText(`${Zo.name}・第 ${n.no} 篇`,207,152),la(s,70,230,940,920,48),s.fillStyle="#fffaf0",s.fill(),s.textAlign="center",s.fillStyle="#8a93a6",s.font=`800 34px ${re}`,s.fillText(`${ve(n.island)}篇`,1080/2,320),s.fillStyle="#1d2433";let a=96;for(s.font=`900 ${a}px ${re}`;s.measureText(n.title).width>620&&a>60;)a-=4,s.font=`900 ${a}px ${re}`;s.fillText(n.title,1080/2,410),s.save(),s.translate(930,290),s.rotate(-.22),s.strokeStyle="#e8412c",s.lineWidth=7,s.beginPath(),s.arc(0,0,60,0,Math.PI*2),s.stroke(),s.fillStyle="#e8412c",s.font=`900 60px ${re}`,s.fillText("完",0,4),s.restore();const r=520,l=112;s.setLineDash([12,10]),s.strokeStyle="#f0b48a",s.lineWidth=6,s.beginPath(),s.moveTo(220,r),s.lineTo(220,r+l*(n.eps.length-1)),s.stroke(),s.setLineDash([]),n.eps.forEach((h,d)=>{const g=r+d*l;s.fillStyle="#e8412c",s.beginPath(),s.arc(220,g,34,0,Math.PI*2),s.fill(),s.fillStyle="#fff",s.textAlign="center",s.font=`900 36px ${re}`,s.fillText(String(d+1),220,g+2),s.textAlign="left",s.fillStyle="#1d2433",s.font=`900 40px ${re}`,s.fillText(Xg(n,h.at),290,g-18),s.fillStyle="#8a93a6",s.font=`700 28px ${re}`,s.fillText(h.title,290,g+26)}),s.textAlign="center",s.fillStyle="#4a5468",s.font=`600 32px ${re}`;const c=Hg(s,n.outro,780).slice(0,3),f=r+l*n.eps.length+10;c.forEach((h,d)=>s.fillText(h,1080/2,f+d*46)),s.fillStyle="#8a93a6",s.font=`600 26px ${re}`,s.fillText(`— ${n.host.name}`,1080/2,f+c.length*46+10),s.fillStyle="#ffd23f",s.font=`800 34px ${re}`;const u=n.next.map(h=>Fn[h.arc]).filter(Boolean)[0];return s.fillText(u?`下一站：${ve(u.island)}篇「${u.title}」`:`${Zo.name}　·　${di.sub}`,1080/2,1220),s.font=`600 24px ${re}`,s.fillStyle="#aab4c8",s.fillText("劇情人物為虛構・店家資料來自 OpenStreetMap",1080/2,1278),i}function O0(n,t,e={}){const i=Pe(t);if(!i)return;let s=n.presetVia(t)||"passby",o=2;const a=new Set(Vu().filter(c=>c.got).map(c=>c.id)),r=n.openModal(`
    <div class="checkin">
      <p class="ck-shop"><span>${vi(i)}</span><b>${z(i.name)}</b><small>${z(ve(i.island))} · ${ns(n.mow())}${n.rain()?" · ☔":""}</small></p>
      <h2>你是怎麼知道這家的？</h2>
      <p class="sub">這一題會變成地圖上的足跡顏色，幫下一個人知道「好店都是怎麼被找到的」。</p>
      <div class="chips pick ch-pick">${Object.entries(Ys).map(([c,f])=>`<button class="chip${s===c?" on":""}" data-via="${c}" style="--c:${f.color}"><b></b>${z(f.label)}</button>`).join("")}</div>
      <div class="party">
        <span>幾個人一起？</span>
        <button class="step" data-p="-1" aria-label="少一個">−</button>
        <b class="pn">${o}</b>
        <button class="step" data-p="1" aria-label="多一個">＋</button>
      </div>
      <div class="cta-row center"><button class="btn primary big" data-ok>蓋章！</button></div>
    </div>`),l=r.el;l.querySelectorAll("[data-via]").forEach(c=>c.addEventListener("click",()=>{s=c.dataset.via,l.querySelectorAll("[data-via]").forEach(f=>f.classList.toggle("on",f===c))})),l.querySelectorAll("[data-p]").forEach(c=>c.addEventListener("click",()=>{o=Math.max(1,Math.min(12,o+Number(c.dataset.p))),l.querySelector(".pn").textContent=o})),l.querySelector("[data-ok]").addEventListener("click",()=>{var u;const c=!or().has(i.island);r3({shop:i.id,via:s,party:o,mow:n.mow(),rain:n.rain(),oracle:n.oracleFor(i.id)}),r.close(),n.stampFx(i,c),(u=e.onDone)==null||u.call(e),Vu().filter(h=>h.got&&!a.has(h.id)).forEach((h,d)=>setTimeout(()=>n.toast(`${h.icon} 解鎖徽章「${h.name}」`,"badge"),1400+d*1600))})}function pT(n){const t=sr(),e=or(),i=Vu(),s=[...t.checkins].reverse().slice(0,30);return`
  <header class="ihead plain"><span class="ih"><h2>📒 我的呷飽護照</h2><p>集章 ${e.size}/${Ge.length} · 打卡 ${t.checkins.length} 次</p></span></header>
  <div class="stamp-map">${y3(e)}</div>
  <section>
    <h3>📖 ${Zo.name} <small>${Zo.sub}</small></h3>
    ${fT()}
  </section>
  <section>
    <h3>🏅 徽章 <small>${i.filter(o=>o.got).length}/${i.length}</small></h3>
    <div class="badges">${i.map(o=>`<div class="badge${o.got?" got":""}" title="${z(o.desc)}">
          <span class="bi">${o.icon}</span><b>${z(o.name)}</b><small>${z(o.desc)}</small>
          <span class="bp"><i style="width:${o.n/o.need*100}%"></i></span>
        </div>`).join("")}</div>
  </section>
  <section>
    <h3>🕘 打卡紀錄</h3>
    ${s.length?`<ul class="log">${s.map(o=>{const a=Pe(o.shop)||(o.name?{name:o.name,island:o.island}:null);return a?`<li${a.id?` data-go="shop:${a.id}"`:""}>
              <span class="lg-ic">${vi(a)}</span>
              <span class="lg-b"><b>${z(a.name)}</b><small>${z(ve(a.island))} · ${ns(o.mow)}${o.rain?" · ☔":""} · ${o.party>1?`${o.party} 人`:"一個人"}${o.oracle?" · 🙏 聖筊":""}</small></span>
              <span class="via" style="--c:${ws(o.via)}">${z(oa(o.via))}</span>
            </li>`:""}).join("")}</ul>
        <button class="link-btn danger" data-act="undo-checkin">刪除最後一筆打卡</button>`:'<p class="empty">還沒有打卡。逛到想去的店，按「我在這，打卡」就會蓋上島章；打卡兩次以上，地圖上會出現你的跳島路線。</p>'}
  </section>
  <p class="note">護照只存在這台裝置的瀏覽器裡（原型）。正式版會用帳號保存，你的打卡也會匿名匯進「大家的足跡」。</p>`}const F0={games:/桌遊|桌上遊戲|board ?games?|game square|湯姆熊|彈珠|麻將|music game|競音|探案|密室|卡卡城|冒險者營地|桌弄|力堡遊樂廳/i,sport:/保齡球|打擊場|攀岩館|抱石|岩館|撞球|卡丁|鈴鹿賽道|crazy jump|let's roll|迷你高爾夫/i,stage:/live|the wall|jazz|爵士|脫口秀/i},mT={games:/專賣|tcg|販賣|娃娃|選物/i,movie:/停業|會議|禮堂|惠蓀堂|博物館|文物|時尚|昇平|新光三越|員林電影城|今日戲院|內灣/,ktv:/理容|商務|活動中心/,bath:/泡腳/,bar:/紅茶|洋酒|小米酒/};function gT(n,t){var e;return F0[t]&&!F0[t].test(n.name)?!1:!((e=mT[t])!=null&&e.test(n.name))}const nc={1:"1 個人",2:"2 個人",4:"3–5 人",6:"6 人以上"},$0={people:2,drink:!0},Ts={eat:{icon:"🍽",label:"吃飯",stay:75,min:60},drink:{icon:"🍻",label:"喝一杯",stay:75,min:60},sweet:{icon:"🍰",label:"甜點飲料",stay:45,min:30},play:{icon:"🎉",label:"玩",stay:90,min:60}},vT={eat:{1:{noodle:1,snack:.9,meal:.7,fast:.4,hotpot:.4},2:{meal:1,noodle:.8,hotpot:.8,snack:.7,fast:.2},4:{hotpot:1,meal:1,noodle:.5,snack:.5,fast:.2},6:{hotpot:1,meal:.9,noodle:.2,snack:.3,fast:.2}},drink:{1:{bar:1},2:{bar:1},4:{bar:1},6:{bar:1}},sweet:{1:{cafe:1,dessert:1,drink:.6},2:{cafe:1,dessert:1,drink:.5},4:{cafe:.8,dessert:1,drink:.6},6:{cafe:.5,dessert:.8,drink:.8}},play:{1:{movie:1,stage:.8,games:.5,bath:.6,relax:.6,sport:.4},2:{movie:1,games:.8,stage:.8,ktv:.6,bath:.6,relax:.6,sport:.4},4:{ktv:1,games:1,movie:.6,stage:.5,sport:.6,bath:.3,relax:.2},6:{ktv:1,games:.9,movie:.3,stage:.4,sport:.6,bath:.2,relax:.1}}},xT=["sport","bath","relax"],Zg={movie:120,stage:120},Jg=(n,t)=>t==="play"&&Zg[mn(n)]||Ts[t].stay,yT=(n,t)=>t==="play"&&Zg[mn(n)]||Ts[t].min,B0=n=>Math.ceil(n/5)*5;function Qg(n,t){const e=wc(n,t);return e==null?{m:null,mode:"unknown",mins:n.island===t.island?20:35}:e<=1200?{m:e,mode:"walk",mins:Math.max(5,B0(e*1.3/75))}:{m:e,mode:"ride",mins:B0(10+e*1.4/350)}}function tv(n,t,e){const i=ii(n,e%sh);return i.unknown?{state:"unknown",st:i}:{state:i.open&&i.closesIn>=yT(n,t)?"ok":"bad",st:i}}function _T(n,t,e,i,s){var u;const o=n.preview?1:(u=vT[t][e.people])==null?void 0:u[mn(n)];if(!o||!n.preview&&!gT(n,mn(n)))return null;const a=i?i.leave+Qg(i.shop,n).mins:e.start,{state:r,st:l}=tv(n,t,a);if(r==="bad")return null;let c=r==="ok"?40:6;l.closesIn>=ze&&["games","sport","movie"].includes(mn(n))&&(c-=22);const f=rc(e.from,n.island);if(i){const h=wc(i.shop,n);h==null?c+=i.shop.island===n.island?8:-10:c+=30*Math.exp(-h/700)-Math.max(0,h-2e3)/200}else c+=f===0?30:6;return c+=o*14,n.addr&&(c+=2),Object.keys(n.links||{}).length&&(c+=2),c+=xi(`${s}|${n.id}`)%600/100,{shop:n,slot:t,at:a,leave:a+Jg(n,t),s:c}}function Cc(n,{skip:t=[],keep:e=null,order:i=null,mine:s=null}={}){var f;const o=Math.floor(n.start/ze),a=es.filter(u=>rc(n.from,u.island)<=1&&!t.includes(u.id)),r=n.drink?"drink":"sweet",l=i?[i]:[["eat",r,"play"],["eat","play",r]];let c=null;for(const u of l){let h=[{stops:[],s:0}];u.forEach((d,g)=>{const v=[];for(const m of h){const p=m.stops.at(-1)||null,_=new Set(m.stops.map(E=>E.shop.id)),x=(s==null?void 0:s.slot)===d?[s.shop]:e!=null&&e[g]?[Pe(e[g])].filter(Boolean):a,y=E=>x.filter(T=>!_.has(T.id)&&!(E==="play"&&m.stops.some(A=>A.slot==="drink")&&xT.includes(mn(T)))).map(T=>_T(T,E,n,p,o)).filter(Boolean);let P=y(d);!P.length&&d==="drink"&&(P=y("sweet")),!P.length&&d==="play"&&!m.stops.some(E=>E.slot==="sweet")&&(P=y("sweet")),P.sort((E,T)=>T.s-E.s),P.length||v.push({stops:m.stops,s:m.s-40});for(const E of P.slice(0,g?4:40))v.push({stops:[...m.stops,E],s:m.s+E.s})}v.sort((m,p)=>p.s-m.s),h=v.slice(0,40)}),(f=h[0])!=null&&f.stops.length&&(!c||h[0].s>c.s)&&(c=h[0])}return c?c.stops.map(u=>({id:u.shop.id,slot:u.slot,...u.shop.preview?{shop:u.shop}:{}})):[]}function Fl(n,t){let e=t,i=null;return n.map(({id:s,slot:o,shop:a})=>({shop:a||Pe(s),slot:o})).filter(s=>s.shop&&Ts[s.slot]).map(({shop:s,slot:o})=>{const a=i?Qg(i,s):null,r=e+((a==null?void 0:a.mins)||0),{state:l,st:c}=tv(s,o,r);return e=r+Jg(s,o),i=s,{shop:s,slot:o,leg:a,at:r,leave:e,state:l,st:c}})}const ev={eat:"e",drink:"d",sweet:"s",play:"p"},bT=Object.fromEntries(Object.entries(ev).map(([n,t])=>[t,n]));function MT(n,t){const e=t%sh,i=e%ze,s=`${String(Math.floor(i/60)).padStart(2,"0")}${String(i%60).padStart(2,"0")}`;return[...n.map(o=>o.id),`${n.map(o=>ev[o.slot]).join("")}-${Math.floor(e/ze)}-${s}`].join(".")}function ST(n){const t=String(n||"").split("."),e=/^([edsp]{1,3})-([0-6])-([01]\d|2[0-3])([0-5]\d)$/.exec(t.pop()||"");if(!e||t.length!==e[1].length)return null;const i=t.map((s,o)=>({id:s,slot:bT[e[1][o]]}));return i.some(s=>{var o;return!((o=Pe(s.id))!=null&&o.real)})?null:{stops:i,start:Number(e[2])*ze+Number(e[3])*60+Number(e[4])}}const Of=n=>n.lat!=null?`${n.lat},${n.lon}`:`${n.name} ${n.addr||""}`.trim();function wT(n){if(n.length<2)return"";const t=encodeURIComponent,e=n.slice(1,-1).map(i=>Of(i.shop)).join("|");return`https://www.google.com/maps/dir/?api=1&origin=${t(Of(n[0].shop))}&destination=${t(Of(n.at(-1).shop))}${e?`&waypoints=${t(e)}`:""}`}const nv=8,iv=30,ET=/(?:https?:\/\/|www\.)\S*|[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}(?:\/\S*)?/gi,H0=(n,t)=>[...String(n||"").normalize("NFC").replace(/[\p{Cc}\p{Cf}\p{Co}\p{Cn}\s]+/gu," ").replace(ET,"").trim()].slice(0,t).join("").trim(),ic=n=>({nick:H0(n==null?void 0:n.nick,nv),say:H0(n==null?void 0:n.say,iv)});function TT(n){const{nick:t,say:e}=ic(n);if(!t&&!e)return"";const i=String.fromCharCode(...new TextEncoder().encode(`${t}
${e}`));return`${btoa(i).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}0`}function AT(n){if(!/^[\w-]{2,400}$/.test(n||""))return null;try{const t=atob(n.slice(0,-1).replace(/-/g,"+").replace(/_/g,"/")),[e,...i]=new TextDecoder("utf-8",{fatal:!0}).decode(Uint8Array.from(t,o=>o.charCodeAt(0))).split(`
`),s=ic({nick:e,say:i.join(" ")});return s.nick||s.say?s:null}catch{return null}}const CT=[[720,"18:00"],[780,"19:00"],[840,"20:00"],[900,"21:00"],[960,"22:00"]],Na=ar("tonight",{}),sn={from:Na.from,people:nc[Na.people]?Na.people:$0.people,drink:typeof Na.drink=="boolean"?Na.drink:$0.drink};let hn=[],qs=[],Vo=null,rn=0,ja=!1,Dn=null;function ca(){return Sn[sn.from]||(sn.from=Ne.region.hub),sn.from}const RT=()=>ja=!ja,V0=()=>(Dn==null?void 0:Dn.code)||"";function Ju(){Vo=null,qs=[],Dn=null}function Ff(n){const[t,e]=n.split("="),i=t==="people"?Number(e):t==="drink"?e==="1":e;sn[t]===i&&!Dn||(sn[t]=i,rr("tonight",{...sn}),Ju())}function PT(){qs.push(...hn.map(t=>t.id)),Dn=null;const n=Cc({...sn,from:ca(),start:rn},{skip:qs});n.length<hn.length?(qs=[],Vo=null):hn=n}function LT(n){const t=Object.fromEntries(hn.map((i,s)=>[s,i.id]).filter(([i])=>i!==n)),e=Cc({...sn,from:ca(),start:rn},{skip:[...qs,hn[n].id],keep:t,order:hn.map(i=>i.slot)});return e.length<hn.length?!1:(qs.push(hn[n].id),Dn=null,hn=e,!0)}function DT(n){const[t,e=""]=n.split("~"),i=ST(t);if(!i)return null;hn=i.stops,rn=i.start;const s=AT(e);Dn={start:rn,code:s?n:t,invite:s},sn.from=Pe(hn[0].id).island;const o=rn%ze,a=Math.floor(rn/ze);return o<360?{baseDay:a-1,slider:o+1080}:{baseDay:a,slider:o-360}}function IT(n){if(Dn&&n.mow!==Dn.start&&(Dn=null),Dn)return Fl(hn,rn);rn=ft.live?Math.ceil(n.mow/5)*5%sh:n.mow;let t=Vo==null?[]:Fl(hn,rn);const e=Vo==null?1/0:Math.abs(rn-Vo);return(!t.length||e>60||t.some(i=>i.state==="bad"))&&(hn=Cc({...sn,from:ca(),start:rn},{skip:qs}),Vo=rn,t=Fl(hn,rn)),t}let He=[];const sv=n=>n.m==null?`距離不明，先抓 ${n.mins} 分鐘`:n.mode==="walk"?`走路約 ${n.mins} 分・直線 ${Hu(n.m)}`:`搭車約 ${n.mins} 分・直線 ${Hu(n.m)}`,kT={walk:"🚶",ride:"🚕",unknown:"📍"};function UT(n){return n.shop.preview?'<span class="tn-st me">你的店</span>':n.state==="ok"?`<span class="tn-st ok">到店時${z(n.st.label)}</span>`:n.state==="unknown"?'<span class="tn-st meh">沒登記營業時間，先確認</span>':`<span class="tn-st bad">${n.st.open?`待不久：${z(n.st.label)}`:"到店時沒開"}</span>`}function ov(n,{swap:t=!1}={}){return`<ol class="tn-stops">${n.map((e,i)=>{const s=e.shop,o=s.partner||s.adult?Yh(s):mn(s)==="bar"?'<i class="tag adult">18+</i>':"",a=`<span class="sic" style="background:${Ac[s.cat]||"#eee"}">${vi(s)}</span>
        <span class="tn-b"><span class="sname"><b class="snm">${z(s.name)}</b>${o}</span>
        <span class="smeta">${z([ve(s.island),s.sub,s.addr].filter(Boolean).join(" · "))}</span>${UT(e)}</span>`;return`${e.leg?`<li class="tn-leg">${kT[e.leg.mode]} ${z(sv(e.leg))}</li>`:""}
      <li class="tn-stop${s.preview?" mine":""}">
        <div class="tn-t"><b>${ti(e.at)}</b><small>${Ts[e.slot].icon} ${Ts[e.slot].label}</small></div>
        ${s.preview?`<div class="tn-card">${a}</div>`:`<button class="tn-card" data-go="shop:${s.id}">${a}</button>`}
        ${t?`<button class="tn-swap" data-act="tn-swap:${i}" aria-label="第 ${i+1} 站換一家">🔄<small>換一家</small></button>`:""}
      </li>`}).join("")}</ol>`}function NT(n){const t=e=>n.some(i=>mn(i.shop)===e);return[Es()&&"跨年夜和元旦，店家常改營業時間或要先訂位，出發前先打電話問。",t("bar")&&"喝酒不開車，未滿 18 歲不能喝酒；飲酒過量有害健康。",(t("movie")||t("stage"))&&"電影、表演的場次沒有資料，先查場次再出發。",sn.people>=4&&"人多先打電話訂位，有沒有位子我們查不到。",n.some(e=>e.state==="unknown")&&"標「先確認」的店沒有登記營業時間，出發前先問。",n.some(e=>e.state==="bad")&&"有店到的時候沒開或快打烊，按「換一家」換掉那一站。"].filter(Boolean)}function zT(n){return`<div class="tn-shared">
    <b>💌 ${n!=null&&n.nick?`${z(n.nick)} 約你`:"朋友約你"}</b>
    ${n!=null&&n.say?`<q>${z(n.say)}</q>`:""}
    <button class="btn" data-act="tn-reply">🙋 回一句「我跟！」</button>
    <small>${n?"名字和這句話是傳連結給你的人寫的。":""}想改哪一站，按「換一家」就變成你的版本。</small>
  </div>`}const G0=()=>He.length?`🙋 我跟！${ns(rn)}，${He[0].shop.name} 見～`:"";function OT(n){He=IT(n);const t=Object.keys(xs).filter(a=>Ge.some(r=>r.city===a)).map(a=>`<optgroup label="${xs[a].label||a}">${Ge.filter(r=>r.city===a).map(r=>`<option value="${r.id}"${ca()===r.id?" selected":""}>${z(r.name)}</option>`).join("")}</optgroup>`).join(""),e=(a,r,l)=>`<button class="chip${a?" on":""}" data-act="${r}">${l}</button>`,i=NT(He),s=wT(He),o=[ve(ca()),ft.live?"現在":ns(rn),nc[sn.people],sn.drink?"喝一杯":"不喝酒"].join("・");return`
  ${Dn?zT(Dn.invite):""}
  <button class="tn-sum" data-act="tn-form" aria-expanded="${ja}"><span>${z(o)}</span><b>${ja?"收起":"改"}</b></button>
  ${ja?`<div class="tn-form">
    <label class="tn-row"><span>從哪出發</span><select data-tn-from>${t}</select></label>
    <div class="tn-row"><span>幾點出發</span><div class="chips pick">${e(ft.live,"tn-start:now","現在")}${CT.map(([a,r])=>e(!ft.live&&n.slider===a,`tn-start:${a}`,r)).join("")}</div></div>
    <div class="tn-row"><span>幾個人</span><div class="chips pick">${Object.entries(nc).map(([a,r])=>e(sn.people===Number(a),`tn-set:people=${a}`,r)).join("")}</div></div>
    <div class="tn-row"><span>喝酒嗎</span><div class="chips pick">${e(sn.drink,"tn-set:drink=1","🍻 喝一杯")}${e(!sn.drink,"tn-set:drink=0","🍰 不喝酒")}</div></div>
  </div>`:""}
  <section>
    <h3>🌃 ${He.length?`${He.length} 站，約 ${ti(He.at(-1).leave)} 結束`:"今晚攻略"}${He.length>1?'<button class="tn-walk" data-act="tn-walk">▶ 走給我看</button>':""}</h3>
    ${He.length?ov(He,{swap:!0}):'<p class="empty">這個時間附近排不出行程，換個時間或換一座島出發試試。</p>'}
    ${He.length&&!He.some(a=>a.slot==="play")?`<p class="hint">這附近沒有查到晚上適合玩的地方${He.some(a=>a.slot==="sweet")&&sn.drink?"，改排甜點飲料":""}。換一座熱鬧一點的島出發，選擇會比較多。</p>`:He.length&&He.length<3?'<p class="hint">附近查不到適合的第三站，先排到這裡。</p>':""}
    ${He.length?`<div class="cta-row">
        <button class="btn primary big" data-act="tn-share">💌 揪朋友</button>
        ${s?`<a class="btn big" href="${z(s)}" target="_blank" rel="noopener">🗺 開路線</a>`:""}
        <button class="btn big" data-act="tn-again">🔄 整組換</button>
      </div>`:""}
    ${i.length?`<ul class="tn-notes">${i.map(a=>`<li>${a}</li>`).join("")}</ul>`:""}
  </section>
  <details class="explain">
    <summary>怎麼排出來的？</summary>
    <p>從出發的島和隔壁島的真實店家裡挑：到店時確定開著、而且待得夠久的優先，再看離上一站多近、這類店適不適合你們的人數（這是我們訂的一般原則）。喝完酒不排運動、泡湯和按摩；夾娃娃機、學校操場、沒有場次資料的展演廳也不排。</p>
    <p>停留時間和交通時間是估的：吃飯、喝一杯各抓 75 分鐘，玩 90 分鐘，看電影和表演 2 小時。價位、評價、有沒有位子都沒有資料，所以沒算進去。沒有付費排名。</p>
  </details>
  <button class="link-btn guild-link" data-act="guild">🏮 你是娛樂場域的老闆？看看客人會怎麼走到你家 →</button>`}function FT(){return He.map((n,t)=>({from:t?He[t-1].shop.island:ca(),to:n.shop.island,shop:n.shop.id,w:5-t,rank:t+1}))}function $T(){return He.map(n=>{var t;return{id:n.shop.id,island:n.shop.island,slot:n.slot,name:n.shop.name,time:ti(n.at),mode:(t=n.leg)==null?void 0:t.mode}})}function av(n,{title:t,sub:e,foot:i}){const a=document.createElement("canvas");a.width=1080,a.height=1350;const r=a.getContext("2d"),l=r.createLinearGradient(0,0,0,1350);l.addColorStop(0,"#1a1440"),l.addColorStop(.6,"#4a2a7a"),l.addColorStop(1,"#c2446e"),r.fillStyle=l,r.fillRect(0,0,1080,1350),r.globalAlpha=.12,r.strokeStyle="#ffd23f",r.lineWidth=3;for(let h=0;h<1470;h+=104)for(let d=h/104%2?60:0;d<1200;d+=120)oo(r,d,h,56),r.stroke();r.globalAlpha=1,r.textBaseline="middle",r.textAlign="center",r.fillStyle="#e8412c",oo(r,120,112,56),r.fill(),r.fillStyle="#fff",r.font=`900 58px ${re}`,r.fillText("呷",120,116),r.textAlign="left",r.font=`900 46px ${re}`,r.fillText(di.name,200,112),Xe(r,t,70,250,940,78,40),r.fillStyle="#ffd23f",Xe(r,e,72,326,936,36,22);const c=390,f=268;n.slice(0,3).forEach((h,d)=>{const g=c+d*f,v=!!h.shop.preview;la(r,70,g,940,212,36),r.fillStyle=v?"#ffd23f":"#fffaf0",r.fill(),r.fillStyle="#e8412c",r.font=`900 60px ${re}`,r.fillText(ti(h.at),110,g+78),r.fillStyle="#6b5a4a",r.font=`800 32px ${re}`,r.fillText(`${Ts[h.slot].icon} ${Ts[h.slot].label}`,112,g+144),r.fillStyle="#1d2433",Xe(r,h.shop.name,330,g+66,640,54,28),r.fillStyle="#4a5468",Xe(r,[ve(h.shop.island),h.shop.sub].filter(Boolean).join("・"),330,g+122,640,30,20),r.fillStyle=v?"#8a5a00":"#8a7a6a",Xe(r,v?"你的店在這裡":h.state==="ok"?`到店時${h.st.label}`:h.state==="unknown"?"營業時間先確認":"到店時可能沒開",330,g+168,640,26,18);const m=n[d+1];m&&d<2&&(r.fillStyle="rgba(255,255,255,.92)",r.font=`700 26px ${re}`,r.fillText(`↓ ${sv(m.leg)}`,112,g+241))}),r.textAlign="center",r.fillStyle="#fff",Xe(r,i,1080/2,1238,940,30,20),r.fillStyle="rgba(255,255,255,.75)";const u=`${n.some(h=>h.shop.preview)?"前後是附近店家示意，不是商會成員・":""}${n.some(h=>mn(h.shop)==="bar")?"喝酒不開車，未滿 18 歲不能喝酒・":""}營業時間以店家公告為準`;return Xe(r,u,1080/2,1290,940,24,18),a}function Tr(n,{heading:t,canvas:e,file:i,msg:s,link:o,lineText:a,note:r,compose:l}){const c=e.toDataURL("image/png"),f=(h,d)=>`https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(h)}&text=${encodeURIComponent(d)}`,u=n.openModal(`
    <div class="share">
      <h2>${t}</h2>
      ${(l==null?void 0:l.html)||""}
      <img class="share-img" src="${c}" alt="${z(i)}"/>
      <div class="cta-row center">
        <button class="btn primary" data-copy>複製訊息</button>
        <a class="btn" target="_blank" rel="noopener" data-line href="${f(o,a)}">LINE 分享</a>
        ${`<a class="btn" data-dl href="${c}" download="${z(i)}.png">⬇ 下載圖片</a>`}
      </div>
      <p class="sub small">${r}</p>
    </div>`,{cls:"wide"});l==null||l.bind(u.el,h=>{var g,v;s=h.msg;const d=h.canvas.toDataURL("image/png");u.el.querySelector(".share-img").src=d,u.el.querySelector("[data-line]").href=f(h.link,h.lineText),(g=u.el.querySelector("[data-dl]"))==null||g.setAttribute("href",d),(v=u.el.querySelector(".copybox"))==null||v.remove()}),u.el.querySelector("[data-copy]").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(s),n.toast("已複製，貼到群組吧！")}catch{u.el.querySelector(".copybox")||u.el.querySelector(".share").insertAdjacentHTML("beforeend",`<textarea class="copybox" readonly>${z(s)}</textarea>`)}})}const BT=["這攤我請！","好久沒見了，出來啦","不准說你在忙"];function HT(n){if(!He.length)return;const t=He,e=ve(t[0].shop.island),i=ns(rn),s=MT(hn,rn),o=t.map(l=>`${ti(l.at)} ${Ts[l.slot].icon} ${l.shop.name}${l.shop.addr?`（${l.shop.addr}）`:""}${l.state==="unknown"?"※營業時間先確認":""}`).join(`
`),a=l=>{const c=ic(l),f=TT(c),u=Ps("tonight",f?`${s}~${f}`:s),h=c.nick?`${c.nick} 約你`:"",d=c.say?`💌 ${c.nick?`${c.nick}：`:""}「${c.say}」`:h?`💌 ${h}`:"";return{link:u,canvas:av(t,{title:c.say?`「${c.say}」`:`${h?`${h}，`:`${e}，`}一晚走 ${t.length} 家`,sub:`${h?`${h}・`:""}${i} ${e}出發・${nc[sn.people]}`,foot:"呷飽，然後呢？排一條你們的今晚攻略"}),msg:`${d?`${d}
`:""}🌃 ${i} ${e}出發，一晚走 ${t.length} 家！
${o}
👉 路線在這：${u}`,lineText:`${d?`${d}
`:""}🌃 ${i} ${e}出發：${t.map(g=>g.shop.name).join(" → ")}`}},r=ar("nick","");Tr(n,{...a({nick:r}),heading:"💌 揪朋友一起走",file:`今晚攻略-${e}`,note:"朋友點開會先看到你的話，再看到一模一樣的三站。拿到連結的人都看得到這句話，別寫電話或地址。",compose:{html:`<div class="iv">
        <label>你的暱稱<input type="text" data-iv="nick" maxlength="${nv}" autocomplete="off" placeholder="阿明" value="${z(r)}"/></label>
        <label>想跟朋友說<input type="text" data-iv="say" maxlength="${iv}" autocomplete="off" placeholder="不寫也可以"/></label>
        <div class="chips">${BT.map(l=>`<button class="chip" data-iv-say="${l}">${l}</button>`).join("")}</div>
      </div>`,bind(l,c){const f=h=>l.querySelector(`[data-iv="${h}"]`),u=()=>{const h=ic({nick:f("nick").value,say:f("say").value});rr("nick",h.nick),c(a(h))};l.querySelectorAll("[data-iv]").forEach(h=>h.addEventListener("input",u)),l.querySelectorAll("[data-iv-say]").forEach(h=>h.addEventListener("click",()=>{f("say").value=h.dataset.ivSay,u()}))}}})}const qn={name:"華娛樂",status:"籌備中",contact:{label:"到 Threads 找發起人聊",url:"https://www.threads.com/@paulweng_bicome"}},W0=[{icon:"🍽",name:"餐飲酒飲",eg:"餐廳、餐酒館、酒吧",map:!0,members:[]},{icon:"🎸",name:"音樂展演",eg:"Live House、展演空間",map:!0,members:[]},{icon:"🪩",name:"夜間娛樂場域",eg:"夜店、KTV、派對空間",map:!0,members:[]},{icon:"🎲",name:"休閒娛樂體驗",eg:"桌遊、電玩、密室、運動",map:!0,members:[]},{icon:"💆",name:"身心療癒",eg:"按摩、泡湯、瑜伽",map:!0,members:[]},{icon:"🔊",name:"產業供應鏈與硬體",eg:"燈光音響、設備、酒水",members:[]},{icon:"📣",name:"品牌影響力與內容",eg:"行銷、攝影、創作者",members:[]},{icon:"🤖",name:"AI 數位賦能",eg:"會員系統、數據、自動化",members:[]}],ei={bar:{label:"酒吧、餐酒館",slot:"drink",cat:"bar",icon:"🍸"},live:{label:"Live House、展演",slot:"play",cat:"stage",icon:"🎸"},club:{label:"夜店、派對空間",slot:"play",cat:"stage",icon:"🪩"},ktv:{label:"KTV",slot:"play",cat:"ktv",icon:"🎤"},game:{label:"桌遊、電玩、密室",slot:"play",cat:"games",icon:"🎲"},relax:{label:"身心療癒",slot:"play",cat:"relax",icon:"💆"},food:{label:"餐廳",slot:"eat",cat:"meal",icon:"🍽"}},VT=[{icon:"🗺",name:"上地圖",text:"店家頁、營業時間、怎麼去",now:!0},{icon:"🌃",name:"排進今晚攻略",text:"客人排行程時有機會走到你家；照同一套規則排，不賣排名",now:!0},{icon:"📒",name:"華娛里程",text:"客人多走一家店，點數就更多",demo:!0},{icon:"📊",name:"場域月報",text:"這個月誰帶了幾個客人給你"}],GT=["bar","ktv","games","movie","stage","bath","sport"],rv=5*ze,bs={name:"",venue:"bar",island:""};let Mi=null;function WT(n){bs[n.dataset.gd]=n.value}const Qu=()=>Sn[bs.island]?bs.island:Ne.region.hub;function XT(n){const t=e=>{const i=es.filter(s=>s.island===n&&s[e]!=null).map(s=>s[e]).sort((s,o)=>s-o);return i[i.length>>1]??null};return{lat:t("lat"),lon:t("lon")}}function jT(){const n=ei[bs.venue],t={id:"preview",preview:!0,place:!0,kind:n.slot==="play"?"play":"eat",name:bs.name.trim().slice(0,24)||"你的店",island:Qu(),cat:n.cat,sub:n.label,icon:n.icon,addr:"",links:{},week:Oh("24/7"),...XT(Qu())},e=rv+1140;Mi=Fl(Cc({from:t.island,people:4,drink:bs.venue!=="relax",start:e},{mine:{shop:t,slot:n.slot}}),e)}function qT(){const n=es.filter(a=>GT.includes(mn(a))),t=n.map(a=>ii(a,rv+1320)),e=t.filter(a=>!a.unknown).length,i=t.filter(a=>a.open).length,s=(a,r,l)=>`<option value="${a}"${l?" selected":""}>${z(r)}</option>`,o=a=>`<li class="gd-cat${a.members.length?" has":""}"><span>${a.icon}</span><b>${z(a.name)}</b><small>${z(a.eg)}</small><em>${a.members.length?a.members.map(z).join("、"):"招募中"}</em></li>`;return`
  <section class="gd-hero">
    <p class="kicker">🏮 ${qn.name}商會・${qn.status}</p>
    <h2>一個客人，<br/>一晚走進三家店</h2>
    <p>吃飯、喝一杯、看表演、唱歌，本來就是同一群客人。${qn.name}想把各自找客的娛樂場域串成一條路線，讓客人從別家走到你家，也從你家走到下一家。</p>
  </section>
  <section>
    <h3>🔦 客人晚上找得到你嗎？</h3>
    <div class="stats gd-stats">
      <div><b>${n.length}</b><span>${z(Ne.region.name)}娛樂場域</span></div>
      <div><b>${e}</b><span>查得到營業時間</span></div>
      <div><b>${i}</b><span>週五 22:00 確定有開</span></div>
    </div>
    <p class="hint">島上收錄的酒吧、KTV、電玩桌遊、電影、表演、泡湯、運動，不是全部的店；營業時間主要來自 OpenStreetMap（${nh}）。沒登記不代表沒開，是客人查不到。</p>
  </section>
  <section class="gd-try">
    <h3>🎬 把你的店放進一晚的行程</h3>
    <div class="gd-form">
      <label>店名<input type="text" data-gd="name" maxlength="24" placeholder="輸入你的店名" value="${z(bs.name)}"/></label>
      <label>哪一種店<select data-gd="venue">${Object.entries(ei).map(([a,r])=>s(a,r.label,bs.venue===a)).join("")}</select></label>
      <label>在哪座島<select data-gd="island">${Ge.map(a=>s(a.id,a.name,Qu()===a.id)).join("")}</select></label>
      <button class="btn primary wide" data-act="gd-try">看客人怎麼走到我家</button>
    </div>
    ${Mi?`<div class="gd-result">
      <p class="gd-cap"><b>預覽</b>週五晚上 7 點，4 個人從${z(ve(Mi.find(a=>a.shop.preview).shop.island))}出發</p>
      ${ov(Mi)}
      <button class="btn wide" data-act="gd-share">🖼 存成圖片、分享</button>
      <p class="hint">這是試排：你的店還沒上地圖，位置先放在島中間；店名只留在這支手機或電腦裡。前後的店是從公開資料挑的附近店家，不代表它們加入了商會。</p>
    </div>`:""}
  </section>
  <button class="arc-banner night ml-banner" data-act="miles"><span class="ab-ic">✈️</span><span class="ab-b"><small>試玩版・規劃中</small><b>點亮中山北車：把你的店放上島</b><em>輸入店名就亮燈，看客人從別家飛過來</em></span><span class="ab-go">→</span></button>
  <section>
    <h3>🎁 加入後會有什麼</h3>
    <ul class="gd-perks">${VT.map(a=>`<li><span>${a.icon}</span><div><b>${z(a.name)}<i class="${a.now?"now":""}">${a.now?"現在就有":a.demo?"可試玩":"規劃中"}</i></b><small>${z(a.text)}</small></div></li>`).join("")}</ul>
  </section>
  <section>
    <h3>🧩 正在找這些夥伴</h3>
    <p class="gd-sub">客人會走進去的場域</p>
    <ul class="gd-cats">${W0.filter(a=>a.map).map(o).join("")}</ul>
    <p class="gd-sub">場域背後的夥伴</p>
    <ul class="gd-cats">${W0.filter(a=>!a.map).map(o).join("")}</ul>
  </section>
  <section class="gd-cta">
    <b>想一起把客人留在這座島？</b>
    <button class="btn primary big" data-act="miles:join">✍️ 我的店想加入</button>
    <a class="btn" href="${qn.contact.url}" target="_blank" rel="noopener">${z(qn.contact.label)} ↗</a>
    <button class="btn" data-act="tonight">先看客人端的今晚攻略</button>
  </section>`}function YT(n){if(!(Mi!=null&&Mi.length))return;const t=Mi.find(s=>s.shop.preview).shop,e=Ps("guild",Ne.region.id==="north"?"":Ne.region.id),i=`如果「${t.name}」排進客人的一晚：${Mi.map(s=>s.shop.name).join(" → ")}`;Tr(n,{heading:"🖼 你的店，排進一晚的行程",canvas:av(Mi,{title:`一晚三家，有一家是${t.name}`,sub:`預覽・週五晚上從${ve(t.island)}出發`,foot:`${qn.name}商會${qn.status}，一起把客人串起來`}),file:`娛樂商會預覽-${t.name}`,msg:`${i}
👉 換你的店試試：${e}`,link:e,lineText:i,note:"圖上標「預覽」。連結會打開招募頁，對方可以換成自己的店名。"})}const Rc=()=>({day:1,log:[],used:[],bonus:[],black:!1}),Jh=()=>({venues:_r.map(n=>({...n})),seq:0,flash:null,route:null,season:null,next:null,guest:Rc()}),lv=n=>new Set(n.log.filter(t=>n.day-t.day<hi.window).map(t=>t.id));function Pc(n,t){if(n.log.some(s=>s.id===t&&s.day===n.day))return{ok:!1,points:0};const e=lv(n);if(e.has(t))return{ok:!0,points:hi.again,again:!0};const i=e.size+1;return{ok:!0,points:hi.points[Math.min(i,hi.points.length)-1],nth:i}}function KT(n,t){const e=Pc(n,t.id);return e.ok?{...n,log:[...n.log,{id:t.id,name:t.name,day:n.day,points:e.points,nth:e.nth||0}]}:n}const X0=n=>(n||[]).reduce((t,e)=>t+e.points,0),ZT=n=>X0(n.log)+X0(n.bonus),cv=n=>ZT(n)-n.used.reduce((t,e)=>t+e.cost,0),Qh=n=>new Set(n.log.map(t=>t.id)).size;function lr(n){if(n.black)return sa.find(e=>e.invite);const t=Qh(n);return sa.filter(e=>!e.invite&&t>=e.need).at(-1)}function JT(n){if(n.black)return null;const t=Qh(n),e=sa.find(i=>!i.invite&&t<i.need);return e?{...e,left:e.need-t}:null}function fv(n,t){const e=s=>sa.findIndex(o=>o.id===s);if(t.tier&&e(lr(n).id)<e(t.tier))return{ok:!1,why:`${sa[e(t.tier)].name}以上`};const i=t.cost-cv(n);return i>0?{ok:!1,why:`還差 ${i} 點`}:{ok:!0}}function QT(n,t){const e=Bh.find(i=>i.id===t);return!e||!fv(n,e).ok?n:{...n,used:[...n.used,{id:t,cost:e.cost,day:n.day}]}}function tA(n){const t=[];return n.log.forEach((e,i)=>{const s=n.log[i-1];s&&s.id!==e.id&&e.day-s.day<hi.window&&t.push({from:s.id,to:e.id})}),t}const td=(n,t)=>(n.bonus||[]).some(e=>e.key===t),th=(n,t,e)=>({...n,bonus:[...n.bonus||[],{key:t,points:e}]}),ed=(n,t)=>!!n.flash&&n.flash.venue===t&&n.flash.left>0&&!td(n.guest,`flash${n.flash.id}`),uv=n=>!!n.route&&td(n.guest,`route${n.route.id}`),sc=n=>{var t;return((t=Sc.find(e=>e.id===(n==null?void 0:n.season)))==null?void 0:t.route.bonus)||js.bonus};function hv(n){var e;const t=lv(n.guest);return(((e=n.route)==null?void 0:e.stops)||[]).map(i=>({id:i,done:t.has(i)}))}function eA(n,t){const e=n.venues.find(r=>r.id===t);if(!e||!Pc(n.guest,t).ok)return null;const i=ed(n,t)?Ji.bonus:0;let s={...n,guest:KT(n.guest,e)};const o=s.guest.log.at(-1).points;i&&(s={...s,flash:{...n.flash,left:n.flash.left-1},guest:th(s.guest,`flash${n.flash.id}`,i)});const a=s.route&&!uv(s)&&hv(s).every(r=>r.done)?sc(s.route):0;return a&&(s={...s,guest:th(s.guest,`route${s.route.id}`,a)}),{demo:s,base:o,flash:i,route:a}}function nA(n,{venue:t,slot:e,count:i}){return n.venues.some(s=>s.id===t)?{...n,seq:n.seq+1,flash:{id:n.seq+1,venue:t,slot:e,left:i,total:i}}:n}function nd(n,{name:t,stops:e}){const i=[...new Set(e)].filter(s=>n.venues.some(o=>o.id===s));return i.length!==js.stops?n:{...n,seq:n.seq+1,route:{id:n.seq+1,name:String(t||"").trim().slice(0,16)||"今晚不回家",stops:i}}}function iA(n,{name:t,venue:e}){const i=String(t||"").trim().slice(0,24);if(!i)return{demo:n,error:"先輸入店名"};if(n.venues.some(c=>c.name===i))return{demo:n,error:"這家已經在上面了"};const s={id:`m${n.seq+1}`,name:i,venue:e,mine:!0},o=n.venues.findIndex(c=>!c.mine&&c.venue===e);if(o<0&&n.venues.length>=$u)return{demo:n,error:`試玩最多放 ${$u} 家`};const a=o<0?[...n.venues,s]:n.venues.map((c,f)=>f===o?s:c),r=o<0?null:n.venues[o].id,l=c=>c===r?s.id:c;return{demo:{...n,seq:n.seq+1,venues:a,guest:n.guest.log.some(c=>c.id===r)?Rc():n.guest,flash:n.flash&&{...n.flash,venue:l(n.flash.venue)},route:n.route&&{...n.route,stops:n.route.stops.map(l)}},added:s}}function sA({stores:n,guests:t,pct:e,spend:i,cost:s}){const o=Math.round(t*e/100);return{each:o,total:o*n,sales:o*i,gifts:o*s}}function oA(n){var t,e,i;return!!n&&Array.isArray(n.venues)&&n.venues.length>0&&n.venues.every(s=>(s==null?void 0:s.id)&&typeof s.name=="string")&&Array.isArray((t=n.guest)==null?void 0:t.log)&&Array.isArray((e=n.guest)==null?void 0:e.used)&&Number.isInteger((i=n.guest)==null?void 0:i.day)&&Number.isInteger(n.seq)&&(!n.route||Array.isArray(n.route.stops))}const cr=n=>Sc.find(t=>t.id===n)||null;function Lc(n,t=new Date){const e=(s,o)=>new Date(s,Number(o.slice(0,2))-1,Number(o.slice(3))),i=new Date(t.getFullYear(),t.getMonth(),t.getDate());for(let s=i.getFullYear()-1;;s++){const o=e(s,n.from),a=e(n.to<n.from?s+1:s,n.to);if(a>=i)return{on:o<=i,days:Math.max(0,Math.round((o-i)/864e5)),year:a.getFullYear()}}}function dv(n=new Date){const[t]=Sc.map(e=>({s:e,days:Lc(e,n).days})).sort((e,i)=>e.days-i.days);return t.days<=WE?t.s:null}function aA(n,t){const e=[...n.venues].sort((o,a)=>+!!a.mine-+!!o.mine),i=t.route.stops.map(o=>{var a;return(a=e.find(r=>r.venue===o))==null?void 0:a.id}),s=nd(n,{name:t.route.name,stops:i});return s===n?n:{...s,route:{...s.route,season:t.id}}}const id=n=>Math.min(Te.seats,n.venues.filter(t=>t.mine).length),pv=n=>id(n)>=Te.seats;function mv(n,t){return pv(n)&&io.some(e=>e.id===t)?{...n,next:t}:n}function rA(n){return!n.next||td(n.guest,"cross")?n:{...n,guest:th(n.guest,"cross",Hh.bonus)}}const j0={eat:[[18,3],[20,1.4],[22,.6],[24,1.6]],drink:[[18,.5],[20,1.6],[22,2.4],[24,1.4]],play:[[18,.7],[20,2],[22,2],[24,1]]},lA=(n,t)=>(j0[n]||j0.play).reduce((e,[i,s])=>t/60+6>=i?s:e,.5);function cA(n,t=7){const e=Tn(t);return{guests:Array.from({length:ji.guests},()=>{const s=n.route&&e()<.3?n.route.stops:null,o=s?s.length:1+Math.floor(e()*3.4);let a=ji.from+Math.floor(e()**1.3*240);const r=[];for(let l=0;l<o&&a<ji.to-20;l++){const c=n.venues.filter(h=>!r.some(d=>d.id===h.id)),f=s?s[l]:c.length?Oo(c,h=>{var d,g;return lA((d=ei[h.venue])==null?void 0:d.slot,a)*(((g=n.flash)==null?void 0:g.venue)===h.id?1.6:1)},e).id:null;if(!f)break;const u=Math.min(ji.to,a+45+Math.floor(e()*55));r.push({id:f,from:a,to:u}),a=u+8}return r})}}function fr(n,t){const e={},i={};let s=0,o=0;for(const a of n.guests){const r=a.filter(l=>l.from<=t);r.length&&s++,r.length>1&&o++,r.forEach((l,c)=>{if(t<l.to&&(e[l.id]=(e[l.id]||0)+1),c){const f=`${r[c-1].id}|${l.id}`;i[f]=(i[f]||0)+1}})}return{here:e,moves:i,out:s,multi:o}}const fA=(n,t,e)=>n.guests.flatMap(i=>i.slice(1).map((s,o)=>({from:i[o].id,to:s.id,at:s.from})).filter(s=>s.at>t&&s.at<=e)),uA=n=>btoa(String.fromCharCode(...new TextEncoder().encode(n))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),hA=n=>new TextDecoder().decode(Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),t=>t.charCodeAt(0)));function dA(n){const t=e=>n.venues.findIndex(i=>i.id===e);return uA(JSON.stringify([n.venues.map(e=>e.mine?[e.name,e.venue]:e.id),n.route?[n.route.name,n.route.stops.map(t),n.route.season||0]:0,n.season||0,n.next||0]))}function pA(n){try{const[t,e,i,s]=JSON.parse(hA(n));if(!Array.isArray(t)||!t.length||t.length>$u)return null;const o=t.map((r,l)=>{if(typeof r=="string")return{..._r.find(f=>f.id===r)};const c=String(r[0]||"").trim().slice(0,24);return c&&Object.hasOwn(ei,r[1])?{id:`m${l+1}`,name:c,venue:r[1],mine:!0}:{}});if(o.some(r=>!r.id)||new Set(o.map(r=>r.id)).size!==o.length)return null;let a={...Jh(),venues:o,seq:o.length};if(Array.isArray(e)&&Array.isArray(e[1])){const r=nd(a,{name:e[0],stops:e[1].map(l=>{var c;return(c=o[l])==null?void 0:c.id})});r!==a&&(a={...r,route:{...r.route,...cr(e[2])&&{season:e[2]}}})}return(i==="none"||cr(i))&&(a.season=i),mv(a,s)}catch{return null}}const q0=n=>n.split("-").map(Number).join("/"),gv=n=>`${q0(n.from)}–${q0(n.to)}`,Y0=n=>{const t=(n+360)%1440;return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`},$f=(n,t)=>{var e;return((e=n.venues.find(i=>i.id===t))==null?void 0:e.name)||""};function mA(n){const t=[...Sc,{id:"none",icon:"🌙",name:"平常"}].map(s=>`<button class="chip${((n==null?void 0:n.id)||"none")===s.id?" on":""}" aria-pressed="${((n==null?void 0:n.id)||"none")===s.id}" data-act="ml-season:${s.id}">${s.icon} ${s.name}</button>`).join("");if(!n)return`<section class="ml-fest"><h3>🎨 島上過什麼節</h3><div class="chips pick">${t}</div><p class="hint">選一個節日，整座島跟著換裝。節日前一週會自動換。</p></section>`;const e=Lc(n),i=e.on?"正在開航":e.days===1?"明天開航":`再 ${e.days} 天開航`;return`<section class="ml-fest f-${n.id}">
    <h3>🎨 島上過什麼節</h3>
    <div class="chips pick">${t}</div>
    <div class="ml-ltd"><small>${n.icon} 限定航線・只開 ${gv(n)}</small><b>${n.route.name}</b>
      <p>${n.route.stops.map(s=>`<span>${ei[s].icon} ${ei[s].label}</span>`).join("<i>→</i>")}</p>
      <em>走完多 ${n.route.bonus} 點・${i}</em></div>
    <div class="cta-row">
      <button class="btn primary" data-act="ml-show">${n.icon} ${n.act}</button>
      <button class="btn" data-act="ml-festfly">✈️ 試飛限定航線</button>
    </div>
    <p class="hint">日期和點數是規劃中的例子。試飛會換掉目前的聯名航線。</p>
  </section>`}function vv(n,t){var r;const e=fr(t.sim,t.min),i=t.done?fr(t.sim,ji.to):e,s=Object.entries(e.here).sort((l,c)=>c[1]-l[1]).slice(0,3),o=Object.entries(i.moves).sort((l,c)=>c[1]-l[1]).slice(0,3),a=((r=s[0])==null?void 0:r[1])||1;return`<div class="stats gd-stats">
      <div><b>${t.done?"02:00":Y0(t.min)}</b><span>${t.done?"一晚結束":"模擬時間"}</span></div>
      <div><b>${i.out}</b><span>位客人出門</span></div>
      <div><b>${i.multi}</b><span>位去了兩家以上</span></div>
    </div>
    <p class="ml-lb">${t.done?`最熱鬧的 ${Y0(t.min)}，人在哪`:"現在人最多"}</p>
    <ul class="ml-heat">${s.map(([l,c])=>`<li><b>${z($f(n,l))}</b><i style="--w:${Math.round(c/a*100)}%"></i><em>${c} 人</em></li>`).join("")||"<li><b>還沒有人出門</b></li>"}</ul>
    <p class="ml-lb">最多人走的路</p>
    <ul class="ml-refs">${o.map(([l,c])=>{const[f,u]=l.split("|");return`<li><b>${z($f(n,f))}</b><i>→</i><b>${z($f(n,u))}</b><em>${c} 次</em></li>`}).join("")||"<li><b>還沒有人走到第二家</b></li>"}</ul>`}function gA(n){const t=Te.seats-id(n),e=io.find(s=>s.id===n.next);if(e)return`<section class="gd-try"><h3>🏝 下一座島：${e.icon} ${e.name}</h3>
      <p class="hint">${Te.name}八家全亮，${e.name}開始招募。從${Te.name}跨島走一趟，多 ${Hh.bonus} 點，一位客人一次。</p>
      <button class="btn primary wide" data-act="ml-cross">✈️ 客人跨島飛一趟</button></section>`;const i=pv(n);return`<section class="gd-try"><h3>${i?"🔓 選下一座島":"🔒 下一座島"}</h3>
    <p class="hint">${i?"八家全亮了，接下來開哪一座？":`再點亮 ${t} 家，就能開下一座島。`}</p>
    <div class="ml-next">${io.map(s=>`<button data-act="ml-next:${s.id}"${i?"":" disabled"}><span>${i?s.icon:"🔒"}</span><b>${s.name}</b></button>`).join("")}</div>
    ${i?"":'<button class="btn wide" data-act="ml-peek">▶ 先看解鎖那一刻</button>'}</section>`}function vA({demo:n,season:t,crowd:e,shared:i}){return`${mA(t)}
  <section class="gd-try">
    <h3>🌃 全島一起玩</h3>
    <button class="btn primary wide" data-act="ml-crowd">▶ ${e?"再播一次":`看 ${ji.guests} 位客人玩一晚`}</button>
    <div class="ml-crowd">${e?vv(n,e):""}</div>
    <p class="hint">這是電腦模擬的客人，不是真的人潮。有快閃票的店多一點人，三成客人照聯名航線走。</p>
  </section>
  ${gA(n)}
  <button class="btn primary wide" data-act="ml-share">🔗 分享這座島，打開看到一樣的店</button>
  ${i?"":'<p class="hint">連結裡會有你點亮的店名、航線和節日。</p>'}`}const xv={play:"客人怎麼玩",party:"全島活動",owner:"老闆怎麼玩",join:"我想加入"},K0=ar("milesDemo",null);let Mt=oA(K0)?K0:Jh(),Yn="play",ni=0,fi=null;const ur={name:"",venue:"live"},fa={stores:6,guests:200,pct:10,spend:800,cost:100},dn={name:"",venue:"live",area:Te.area,offer:Mg[0]},Wn={venue:"",slot:Ji.slots[0],count:5},an={name:"",stops:[]};let Zn=null,Fe=null,ua=!1,hr=null,ha=!1,oc=!1;const Gn=()=>!Zn&&rr("milesDemo",Mt),Ar=()=>Mt.season==="none"?null:cr(Mt.season)||dv(),Ga=n=>{Mt={...Mt,guest:n},Gn()},As=n=>{var t;return((t=ei[n.venue])==null?void 0:t.icon)||"🏮"},yv=n=>Object.entries(ei).map(([t,e])=>`<option value="${t}"${t===n?" selected":""}>${z(e.label)}</option>`).join(""),xA=()=>Yn==="play"||Yn==="party",yA=()=>Zn?`#miles-i.${Zn.code}`:`#miles${Yn==="play"?"":`-${Yn}`}`;function eh(n=""){if(n.startsWith("i.")){const t=n.slice(2),e=pA(t);if(e){Zn={code:t,own:(Zn==null?void 0:Zn.own)||Mt},Mt=e,Yn="party";return}}Yn=xv[n]?n:"play"}let gi=null;const _v={baseDay:5,slider:13.5*60};function _A(){Ne.region.id!==Te.region||gi||(gi={baseDay:ft.baseDay,slider:ft.slider,live:ft.live},Ue({..._v,live:!1}))}function bA(){var t;if(ni++,(t=document.querySelector(".ml-count"))==null||t.remove(),Fe=null,ua=ha=oc=!1,hr=null,!gi)return;const n=gi;gi=null,Ue(n)}const Ms=n=>Mt.venues.find(t=>t.id===n),dr=()=>id(Mt),MA=n=>Mt.guest.log.some(t=>t.id===n&&t.day===Mt.guest.day),bv=n=>Pc(Mt.guest,n).points+(ed(Mt,n)?Ji.bonus:0);function Dc(n){var a;const t=n.neon;if(!t)return;const e=Ar(),i=io.find(r=>r.id===(hr||Mt.next)),s=Fe&&fr(Fe.sim,Fe.min).here,o=s&&Math.max(1,...Object.values(s));t.set({season:e&&{id:e.id,year:Lc(e).year},dark:ua,next:i&&{...i,pos:n.fromPilot(i.id),note:"下一座島"},venues:Mt.venues.map(r=>{var u;if(s){const h=s[r.id]||0;return{id:r.id,icon:As(r),name:r.name,state:h?"busy":"off",heat:h/o,note:`${h&&h===o?"👑 ":""}${h} 人`}}const l=MA(r.id),c=((u=Mt.flash)==null?void 0:u.venue)===r.id&&Mt.flash.left>0,f=c?"hot":l?"been":r.mine?"lit":"off";return{id:r.id,icon:As(r),name:r.name,state:f,note:`${c?`⚡ 剩 ${Mt.flash.left}・`:""}${l?"來過了":`+${bv(r.id)}`}`}}),path:Fe?[]:Mt.guest.log.map(r=>r.id),plan:((a=Mt.route)==null?void 0:a.stops)||[]})}function SA(){const n=Mt.guest,t=lr(n),e=JT(n),i=Qh(n),s=e?e.need:Math.max(i,6),o=e?`再去 ${e.left} 家不同的店，升${e.name}`:n.black?"會員老闆推薦的貴賓":"黑卡要由會員老闆推薦";return`<div class="ml-pass t-${t.id}">
    <div class="ml-top"><span>${ts.name}<small>試玩</small></span><b>${t.name}</b></div>
    <div class="ml-num"><b>${Kn(cv(n))}</b><span>點可用</span></div>
    <div class="ml-dots" role="img" aria-label="去過 ${i} 家不同的店">${Array.from({length:s},(a,r)=>`<i class="${r<i?"on":""}"></i>`).join("")}</div>
    <p>去過 ${i} 家不同的店・${o}</p>
  </div>`}function wA(n){const t=Pc(Mt.guest,n.id),e=t.ok&&ed(Mt,n.id),i=t.ok?e?`⚡ 剩 ${Mt.flash.left} 張`:t.again?"再來一次":`第 ${t.nth} 家`:"今天來過了";return`<button class="ml-v${n.mine?" mine":""}${e?" hot":""}${(fi==null?void 0:fi.id)===n.id?" hit":""}" data-act="ml-visit:${n.id}"${t.ok?"":" disabled"}>
    <span>${As(n)}</span><b>${z(n.name)}</b><small>${i}</small><em>${t.ok?`+${bv(n.id)}`:`✓ +${(fi==null?void 0:fi.id)===n.id?fi.points:Mt.guest.log.findLast(s=>s.id===n.id).points}`}</em></button>`}function EA(){const n=dr();return`<div class="ml-lamps"><b>點亮${Te.name}</b><span role="img" aria-label="${Te.seats} 家裡點亮了 ${n} 家">${Array.from({length:Te.seats},(t,e)=>`<i class="${e<n?"on":""}"></i>`).join("")}</span><em>${n}／${Te.seats} 家</em></div>`}function Mv(){var e;if(!Mt.route)return"";const n=hv(Mt),t=uv(Mt);return`<div class="ml-route${t?" done":""}"><small>${((e=cr(Mt.route.season))==null?void 0:e.icon)||"✈️"} ${Mt.route.season?"節日限定航線":"聯名航線"}</small><b>${z(Mt.route.name)}</b>
    <p>${n.map(i=>{var s;return`<span class="${i.done?"on":""}">${i.done?"✓ ":""}${z(((s=Ms(i.id))==null?void 0:s.name)||"")}</span>`}).join("<i>→</i>")}</p>
    <em>${t?`走完了，多拿 ${sc(Mt.route)} 點`:`三家走完，再多 ${sc(Mt.route)} 點`}</em></div>`}function TA(n){const t=fv(Mt.guest,n);return`<li class="${t.ok?"ok":""}"><span>${n.icon}</span><div><b>${z(n.name)}</b><small>${z(n.text)}</small></div>
    <button class="btn${t.ok?" primary":""}" data-act="ml-redeem:${n.id}"${t.ok?"":" disabled"}>${t.ok?`用 ${n.cost} 點換`:t.why}</button></li>`}function AA(){const n=Mt.guest,t=lr(n).id==="gold";return`${SA()}
  ${t?'<button class="btn wide ml-black" data-act="ml-black">🖤 會員老闆推薦這位客人成為黑卡</button>':""}
  ${Mv()}
  <section>
    <h3>📍 點島上的光柱或這裡，就是到店 <small>第 ${n.day} 天</small></h3>
    <div class="ml-vs">${Mt.venues.map(wA).join("")}</div>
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
      <label>店名<input type="text" data-ml="add.name" maxlength="24" placeholder="輸入店名，島上就亮起來" value="${z(ur.name)}"/></label>
      <label>哪一種店<select data-ml="add.venue">${yv(ur.venue)}</select></label>
      <button class="btn primary ml-add" data-act="ml-add">點亮我的店</button>
    </div>
    ${Mt.venues.some(e=>e.mine)?'<p class="hint">試玩點亮的店只存在這台裝置，不代表已加入商會。<button class="link-btn" data-act="ml-clear">全部熄燈，重新開始</button></p>':""}
  </section>
  <section>
    <h3>🎁 能換什麼 <small>示意，實際由會員店提供</small></h3>
    <ul class="ml-rw">${Bh.map(TA).join("")}</ul>
  </section>
  <details class="explain">
    <summary>點數怎麼算？</summary>
    <p>${hi.window} 天內去的第 1 家 ${hi.points[0]} 點、第 2 家 ${hi.points[1]} 點、第 3 家起每家 ${hi.points[2]} 點；去過的店改天再去 ${hi.again} 點，同一家一天算一次。快閃票多 ${Ji.bonus} 點，一人一張；聯名航線走完多 ${js.bonus} 點，節日限定航線和跨島另外算。</p>
    <p>等級看去過幾家不同的店：${sa.filter(e=>e.need).map(e=>`${e.name} ${e.need} 家`).join("、")}，換掉點數不會降級。黑卡由會員老闆推薦，不販售。</p>
    <p>點數只送不賣，也不能換現金；喝多少酒跟點數無關。以上是規劃中的規則，上線前可能調整。</p>
  </details>`}function Sv(){const n=sA(fa);return`<div class="stats gd-stats">
      <div><b>${Kn(n.each)}</b><span>每家每月多幾位別家帶來的客人</span></div>
      <div><b>$${Kn(n.sales)}</b><span>這些客人的消費</span></div>
      <div><b>$${Kn(n.gifts)}</b><span>要準備的獎品成本</span></div>
    </div>
    <p class="hint">${fa.stores} 家店合起來，一個月有 ${Kn(n.total)} 人次從一家走到另一家。</p>`}const za=(n,t,e,i,s,o)=>`<label class="ml-sl"><span>${t}<b data-ml-out="${n}">${Kn(fa[n])}${o}</b></span><input type="range" data-ml="est.${n}" data-unit="${o}" min="${e}" max="${i}" step="${s}" value="${fa[n]}" aria-label="${t}"/></label>`;function CA(){var a;const n=tA(Mt.guest),t=r=>{var l,c;return((l=Mt.venues.find(f=>f.id===r))==null?void 0:l.name)||((c=Mt.guest.log.find(f=>f.id===r))==null?void 0:c.name)||""},e=new Map;for(const r of n)e.set(`${r.from}|${r.to}`,(e.get(`${r.from}|${r.to}`)||0)+1);const i=r=>Mt.venues.map(l=>`<option value="${l.id}"${l.id===r?" selected":""}>${z(l.name)}</option>`).join(""),s=(r,l,c,f="")=>`<div class="chips pick">${r.map((u,h)=>`<button class="chip${u===c?" on":""}" aria-pressed="${u===c}" data-act="${l}:${h}">${u}${f}</button>`).join("")}</div>`,o=Mt.flash;return Ms(Wn.venue)||(Wn.venue=(Mt.venues.find(r=>r.mine)||Mt.venues[1]).id),an.stops=an.stops.filter(Ms),`<section class="gd-try">
    <h3>⚡ 今天位子空，放一批快閃票</h3>
    <div class="gd-form">
      <label class="full">哪一家<select data-ml="flash.venue">${i(Wn.venue)}</select></label>
    </div>
    <p class="ml-lb">什麼時段</p>${s(Ji.slots,"ml-slot",Wn.slot)}
    <p class="ml-lb">放幾張</p>${s(Ji.counts,"ml-count",Wn.count," 張")}
    <button class="btn primary wide" data-act="ml-flash">⚡ 放出快閃票，島上發光</button>
    ${o?`<div class="ml-live"><b>${z(((a=Ms(o.venue))==null?void 0:a.name)||"")}</b><small>${z(o.slot)}・每張多 ${Ji.bonus} 點</small><em>${o.left?`剩 ${o.left}／${o.total} 張`:`${o.total} 張換完了`}</em>
      ${o.left?'<button class="btn" data-act="ml-rush">▶ 模擬客人來換</button>':""}</div>`:""}
  </section>
  <section class="gd-try">
    <h3>✈️ 找兩家店，合推一條航線</h3>
    <p class="ml-lb">照順序點三家</p>
    <div class="chips pick">${Mt.venues.map(r=>{const l=an.stops.indexOf(r.id);return`<button class="chip${l>=0?" on":""}" aria-pressed="${l>=0}" data-act="ml-stop:${r.id}">${l>=0?`${l+1} `:""}${As(r)} ${z(r.name)}</button>`}).join("")}</div>
    <div class="gd-form"><label class="full">航線名稱<input type="text" data-ml="route.name" maxlength="16" placeholder="例如：下班不回家" value="${z(an.name)}"/></label></div>
    <button class="btn primary wide" data-act="ml-route"${an.stops.length===js.stops?"":" disabled"}>${an.stops.length===js.stops?"✈️ 開航":`再選 ${js.stops-an.stops.length} 家`}</button>
    ${Mt.route?`${Mv()}<div class="cta-row"><button class="btn primary" data-act="ml-auto">▶ 看客人飛一趟</button><button class="btn" data-act="ml-poster">🖼 航線海報</button></div>`:""}
  </section>
  <section>
    <h3>🤝 誰把客人帶給誰</h3>
    ${e.size?`<ul class="ml-refs">${[...e].map(([r,l])=>{const[c,f]=r.split("|");return`<li><b>${z(t(c))}</b><i>→</i><b>${z(t(f))}</b><em>${l} 次</em></li>`}).join("")}</ul>
      <p class="hint">這是剛才試玩的那位客人走出來的。正式版每家店只看得到人數，看不到別家的客人名單。</p>`:'<p class="empty">先到「客人怎麼玩」點兩家店，這裡就會出現帶客紀錄。<br/><button class="btn primary" data-act="ml-auto">▶ 自動示範一晚</button></p>'}
  </section>
  <section class="gd-try">
    <h3>🧮 換成你的數字算算看</h3>
    ${za("stores","一起參加的店",3,30,1," 家")}
    ${za("guests","每家每月客人",50,3e3,50," 位")}
    ${za("pct","會走去另一家的比例",1,40,1,"%")}
    ${za("spend","一位客人平均消費",100,5e3,100," 元")}
    ${za("cost","一份獎品的成本",0,1e3,50," 元")}
    <div class="ml-est">${Sv()}</div>
    <p class="hint">預設數字是舉例，不是預測。算法假設每家條件一樣、客人平均分到其他店，而且每人都換一份獎。</p>
  </section>
  <button class="btn primary wide" data-act="ml-tab:join">我的店也想參加 →</button>`}const sd=()=>{var n;return`我想加入${qn.name}！
店名／公司：${dn.name.trim()||"（請填）"}
類型：${((n=ei[dn.venue])==null?void 0:n.label)||"產業夥伴（供應鏈、行銷、數位）"}
地點：${dn.area.trim()||"（請填）"}
想先提供：${dn.offer}`};function RA(){return`<section>
    <h3>🛫 ${Te.name}首航，找 ${Te.seats} 種店</h3>
    <ul class="ml-seats">${_r.map((n,t)=>`<li><button class="${dn.seat===n.id?"on":""}" data-act="ml-seat:${n.id}"><i>${t+1}</i><span>${As(n)}</span><b>${z(n.name.replace("示範","").trim())}</b><small>建議出：${z(n.offer)}</small></button></li>`).join("")}</ul>
    <p class="hint">席位都還在招募。點一個，下面的訊息會幫你填好；店在別區也可以先報名。</p>
  </section>
  <section class="gd-try" id="ml-form">
    <h3>✍️ 三十秒寫好加入訊息</h3>
    <div class="gd-form">
      <label>店名或公司<input type="text" data-ml="join.name" maxlength="24" placeholder="你的店名或公司" value="${z(dn.name)}"/></label>
      <label>類型<select data-ml="join.venue">${yv(dn.venue)}<option value="partner"${dn.venue==="partner"?" selected":""}>產業夥伴（供應鏈、行銷、數位）</option></select></label>
      <label>在哪裡<input type="text" data-ml="join.area" maxlength="20" placeholder="例如：台北中山" value="${z(dn.area)}"/></label>
      <label class="full">願意先提供<select data-ml="join.offer">${Mg.map(n=>`<option${n===dn.offer?" selected":""}>${z(n)}</option>`).join("")}</select></label>
    </div>
    <pre class="ml-msg">${z(sd())}</pre>
    <div class="cta-row">
      <button class="btn primary big" data-act="ml-copy">① 複製訊息</button>
      <a class="btn big" href="${qn.contact.url}" target="_blank" rel="noopener">② 到 Threads 私訊發起人 ↗</a>
    </div>
    <p class="hint">這裡不會送出或保存你填的資料，要自己貼到私訊。</p>
  </section>
  <button class="btn wide" data-act="ml-card">🎟 做一張邀請卡，找朋友的店一起來</button>`}function PA(){return`
  <p class="kicker">✈️ ${ts.status}</p>
  ${EA()}
  <div class="ml-tabs" role="tablist">${Object.entries(xv).map(([n,t])=>`<button role="tab" aria-selected="${n===Yn}" class="${n===Yn?"on":""}" data-act="ml-tab:${n}">${t}</button>`).join("")}</div>
  ${Ne.region.id===Te.region?"":`<button class="btn wide ml-north" data-act="ml-north">🏝 到${Te.name}島，看店家亮起來</button>`}
  ${Zn?'<div class="ml-shared"><p>👀 這是別人分享的試玩島，店名是對方輸入的，不代表已加入商會。</p><div class="cta-row"><button class="btn" data-act="ml-mine">回到我的島</button><button class="btn" data-act="ml-keep">存成我的島</button></div></div>':""}
  ${Yn==="party"?vA({demo:Mt,season:Ar(),crowd:Fe,shared:Zn}):Yn==="owner"?CA():Yn==="join"?RA():AA()}
  <button class="link-btn guild-link" data-act="guild">🏮 回到${qn.name}商會介紹 →</button>`}function LA(n,t){const[e,i]=n.dataset.ml.split(".");e==="est"?(fa[i]=Number(n.value),t.querySelector(`[data-ml-out="${i}"]`).textContent=`${Kn(fa[i])}${n.dataset.unit}`,t.querySelector(".ml-est").innerHTML=Sv()):e==="add"?ur[i]=n.value:e==="flash"?Wn[i]=n.value:e==="route"?an[i]=n.value:(dn[i]=n.value,t.querySelector(".ml-msg").textContent=sd())}function wv(n,t){const e=lr(Mt.guest).id,i=eA(Mt,n);if(!i)return;Mt=i.demo,Gn(),fi={id:n,points:i.base+i.flash},i.flash&&t.toast(`⚡ 用掉一張快閃票，多 ${i.flash} 點`);const s=lr(Mt.guest);s.id!==e&&t.toast(`🎉 升等「${s.name}」：${s.perk}`,"badge"),i.route&&t.toast(`✈️ 走完「${Mt.route.name}」，多 ${i.route} 點`,"badge"),(s.id!==e||i.route)&&pr(t)}function pr(n,t){n.world.neon?n.world.neon.fireworks(t):n.confetti()}function Z0(n,t){var s;const e=++ni;Yn="play",Ga(Rc()),fi=null,n.showIsland(),t(!0);let i=(s=Mt.route)==null?void 0:s.stops.map(Ms).filter(Boolean);if(!(i!=null&&i.length)){const o=new Set,a=[...Mt.venues].sort((l,c)=>+!!c.mine-+!!l.mine),r={eat:0,drink:1,play:2};i=a.filter(l=>!o.has(l.venue)&&o.add(l.venue)).slice(0,3),i.sort((l,c)=>{var f,u;return(r[(f=ei[l.venue])==null?void 0:f.slot]??3)-(r[(u=ei[c.venue])==null?void 0:u.slot]??3)})}i.forEach((o,a)=>setTimeout(()=>{e===ni&&(gi&&Ue({slider:(13+a*1.5)*60}),wv(o.id,n),t())},1300+a*2100))}function DA(n,t){const e=++ni;n.showIsland();const i=()=>{var s;e!==ni||!((s=Mt.flash)!=null&&s.left)||(Mt={...Mt,flash:{...Mt.flash,left:Mt.flash.left-1}},Gn(),pr(n,Mt.flash.venue),Mt.flash.left||n.toast(`⚡ ${Mt.flash.total} 張換完了`,"badge"),t(),setTimeout(i,650))};setTimeout(i,700)}function IA(n,t){const e=Ar();if(!e)return;const i=++ni,s=e.done.replace("{year}",Lc(e).year);n.showIsland(),ua=!0,gi&&e.id==="newyear"&&(ha=!0,Ue({slider:1079})),t();const o=document.createElement("div");o.className="ml-count",o.setAttribute("role","status"),document.body.append(o);let a=e.show;const r=()=>{if(i===ni){if(a>0){o.innerHTML=`<b>${a--}</b>`,setTimeout(r,1e3);return}ua=!1,ha&&Ue({slider:1080}),o.classList.add("done"),o.innerHTML=`<strong>${s}</strong>`,Dc(n.world),n.world.neon?n.world.neon.fireworks(null,3):n.confetti(),setTimeout(()=>o.remove(),4200)}};r()}function kA(n,t){var a;const e=++ni;Fe={sim:cA(Mt),min:ji.from,done:!1},ha=!!gi,n.showIsland(),t(),(a=document.querySelector(".ml-crowd"))==null||a.closest("section").scrollIntoView({behavior:"smooth",block:"start"});let i={min:Fe.min,n:0};const s=()=>{const r=document.querySelector(".ml-crowd");r&&(r.innerHTML=vv(Mt,Fe)),Dc(n.world)},o=()=>{if(e!==ni)return;const r=Fe.min;Fe.min=r+10,fA(Fe.sim,r,Fe.min).forEach((c,f)=>{var u;return(u=n.world.neon)==null?void 0:u.hop(c.from,c.to,f*.12)});const l=Object.values(fr(Fe.sim,Fe.min).here).reduce((c,f)=>c+f,0);if(l>i.n&&(i={min:Fe.min,n:l}),Fe.min>=ji.to){Object.assign(Fe,{min:i.min,done:!0}),gi&&Ue({slider:i.min}),t();const c=fr(Fe.sim,ji.to);n.toast(`🌃 模擬一晚：${c.out} 位客人，${c.multi} 位去了兩家以上`,"badge"),pr(n);return}gi&&Fe.min%30===0&&Ue({slider:Fe.min}),s(),setTimeout(o,360)};setTimeout(o,900)}function Bf(n,t,e,i){if(!n.world.neon)return n.toast(`先到${Te.name}島`);const s=++ni,o=io.find(r=>r.id===e);hr=e,oc=!0,n.showIsland(),t(),n.world.focusPair(e);const a=(r,l)=>setTimeout(()=>s===ni&&r(),l);a(()=>n.world.neon.flyNext(),1700),a(()=>{const r=i?rA(Mt):Mt,l=r!==Mt;Mt=r,Gn(),t(),n.toast(l?`✈️ 跨島到${o.name}，多 ${Hh.bonus} 點`:i?`✈️ 飛到${o.name}了，跨島點數一位客人一次`:`${o.icon} 八家全亮，就能開${o.name}`,"badge")},4200),a(()=>Ev(n),7200)}function Ev(n){var e;const t=Fe||ua||hr;(e=document.querySelector(".ml-count"))==null||e.remove(),Fe=null,ua=!1,hr=null,ha&&gi&&Ue({slider:_v.slider}),ha=!1,oc&&(n.world.neon.flyBack(),n.world.focusPilot()),oc=!1,t&&Dc(n.world)}function UA(n,t,e,i){var s,o,a,r;if(ni++,fi=null,Ev(e),n==="ml-show")return IA(e,i);if(n==="ml-crowd")return kA(e,i);if(n==="ml-peek")return Bf(e,i,io[0].id,!1);if(n==="ml-cross")return Bf(e,i,Mt.next,!0);if(n==="ml-share")return BA(e);if(n==="ml-next")return Mt=mv(Mt,t),Gn(),e.toast(`🔓 下一座島：${(s=io.find(l=>l.id===Mt.next))==null?void 0:s.name}`,"badge"),Bf(e,i,Mt.next,!0);if(n==="ml-festfly")return Mt=aA(Mt,Ar()),Gn(),Z0(e,i);if(n==="ml-auto")return Z0(e,i);if(n==="ml-rush")return DA(e,i);if(n==="ml-north")return location.reload();if(n==="ml-tab"){eh(t),i(!0);return}if(n==="ml-copy"){if(!dn.name.trim()||!dn.area.trim())return e.toast("先填店名和地點");(o=navigator.clipboard)==null||o.writeText(sd()).then(()=>e.toast("已複製，到 Threads 私訊貼上"),()=>e.toast("這個瀏覽器不能自動複製，請長按上面的文字"));return}if(n==="ml-card")return zA(e);if(n==="ml-poster")return FA(e);if(n==="ml-visit")wv(t,e);else if(n==="ml-season")Mt={...Mt,season:t===(((a=dv())==null?void 0:a.id)||"none")?null:t},Gn();else if(n==="ml-mine"||n==="ml-keep"){if(!Zn)return;n==="ml-mine"&&(Mt=Zn.own),Zn=null,Gn(),n==="ml-keep"&&e.toast("已存成你的島")}else if(n==="ml-day")Ga({...Mt.guest,day:Mt.guest.day+Number(t)});else if(n==="ml-reset")Ga(Rc());else if(n==="ml-slot")Wn.slot=Ji.slots[t];else if(n==="ml-count")Wn.count=Ji.counts[t];else if(n==="ml-flash"){Mt=nA(Mt,Wn),Gn(),e.showIsland(),i(),pr(e,Wn.venue),e.toast(`⚡ ${Ms(Wn.venue).name} 放出 ${Wn.count} 張快閃票`);return}else if(n==="ml-stop")if(an.stops.includes(t))an.stops=an.stops.filter(l=>l!==t);else if(an.stops.length<js.stops)an.stops=[...an.stops,t];else return e.toast("一條航線三家，先取消一家");else if(n==="ml-route")Mt=nd(Mt,an),Gn(),an.name="",an.stops=[],e.toast(`✈️ 「${Mt.route.name}」開航`);else if(n==="ml-seat"){const l=_r.find(c=>c.id===t);if(!l)return;Object.assign(dn,{seat:l.id,venue:l.venue,offer:l.offer,area:dn.area||Te.area}),i(),(r=document.getElementById("ml-form"))==null||r.scrollIntoView({behavior:"smooth",block:"start"});return}else if(n==="ml-clear")Mt=Jh(),Gn();else if(n==="ml-add"){const l=iA(Mt,ur);if(l.error)return e.toast(l.error);const c=dr()<Te.seats;Mt=l.demo,ur.name="",Gn(),fi=l.added,e.showIsland(),i(!0);const f=c&&dr()===Te.seats;pr(e,f?null:l.added.id),e.toast(f?`🎆 ${Te.seats} 家全亮，${Te.name}準備首航`:`💡 「${l.added.name}」亮了`,f?"badge":void 0);return}else if(n==="ml-black")Ga({...Mt.guest,black:!0}),e.confetti(),e.openModal(`<div class="ml-reveal black"><small>${ts.name}</small><b>黑卡</b><p>不販售，只有會員老闆能推薦。</p></div>`);else if(n==="ml-redeem"){const l=Bh.find(u=>u.id===t),c=QT(Mt.guest,t);if(!l||c===Mt.guest)return;Ga(c),e.confetti();let f="";if(t==="mystery"){const u=new Set(c.log.map(v=>v.id)),h=Mt.venues.filter(v=>!u.has(v.id)),d=h.length?h:Mt.venues,g=d[Math.floor(Math.random()*d.length)];f=`<p class="to">今晚飛往<br/><strong>${As(g)} ${z(g.name)}</strong></p>`}e.openModal(`<div class="ml-reveal"><small>${ts.name}・試玩兌換</small><span>${l.icon}</span><b>${z(l.name)}</b>${f||`<p>${z(l.text)}</p>`}<p class="fine">示範畫面，不能到店使用</p></div>`)}i()}function od(n,t,e){const o=document.createElement("canvas");o.width=1080,o.height=1350;const a=o.getContext("2d"),r=a.createLinearGradient(0,0,1080,1350);return r.addColorStop(0,"#14102e"),r.addColorStop(.6,"#3f2468"),r.addColorStop(1,"#a83a66"),a.fillStyle=r,a.fillRect(0,0,1080,1350),a.textBaseline="middle",a.textAlign="center",a.fillStyle="#e8412c",oo(a,120,112,56),a.fill(),a.fillStyle="#fff",a.font=`900 58px ${re}`,a.fillText("呷",120,116),a.textAlign="left",a.font=`900 46px ${re}`,a.fillText(di.name,200,112),Xe(a,n,70,262,940,72,40),a.fillStyle="#ffd23f",Xe(a,t,72,338,936,38,24),la(a,70,420,940,660,44),a.fillStyle="#fffaf0",a.fill(),la(a,70,420,940,120,44),a.fillStyle="#e8412c",a.fill(),a.fillRect(70,490,940,50),a.fillStyle="#fff",a.font=`900 42px ${re}`,Xe(a,e,116,482,848,42,26),{c:o,ctx:a,W:1080}}function ad(n,t,e,i){n.textAlign="center",n.fillStyle="#fff",Xe(n,e,t/2,1172,t-140,40,24),n.fillStyle="rgba(255,255,255,.75)",Xe(n,i,t/2,1262,t-140,26,18)}function NA(n){const{c:t,ctx:e,W:i}=od(`一起點亮${Te.name}`,`${qn.name}商會${qn.status}，首航找 ${Te.seats} 種店`,`✈ ${ts.name}・邀請登機`);return e.fillStyle="#8a7a6a",e.font=`800 30px ${re}`,e.fillText("邀請人",116,600),e.fillStyle="#1d2433",Xe(e,n,116,668,i-232,72,36),e.strokeStyle="#d9cdb8",e.lineWidth=4,e.setLineDash([14,12]),e.beginPath(),e.moveTo(100,744),e.lineTo(i-100,744),e.stroke(),e.setLineDash([]),hi.points.forEach((s,o)=>{const a=116+o*290;e.fillStyle="#8a7a6a",e.font=`800 30px ${re}`,e.fillText(`第 ${o+1} 家`,a,806),e.fillStyle="#e8412c",e.font=`900 72px ${re}`,e.fillText(`+${s}`,a,874)}),e.fillStyle="#1d2433",Xe(e,"客人多走一家店，點數就更多；",116,966,i-232,38,24),Xe(e,"各店用離峰空位當獎品，互相帶客。",116,1020,i-232,38,24),ad(e,i,"打開連結，把你的店名放進去，看島亮起來","規劃中的試玩版，規則和獎品上線前可能調整"),t}function zA(n){const t=dn.name.trim();if(!t)return n.toast("先在上面填店名或公司，會寫在卡片上");const e=Ps("miles"),i=`${t}邀你一起玩「${ts.name}」：客人多走一家店，大家都多一位客人。`;Tr(n,{heading:"🎟 邀請朋友的店一起來",canvas:NA(t),file:`${ts.name}邀請卡`,msg:`${i}
👉 放上你的店名試玩：${e}`,link:e,lineText:i,note:"卡片上的邀請人，用的是你填的店名或公司。"})}function OA(){const n=cr(Mt.route.season),{c:t,ctx:e,W:i}=od(`${n?`${n.icon} `:""}${Mt.route.name}`,n?`${Te.name}・${n.name}限定，只開 ${gv(n)}`:`${Te.name}・三家店合推的一晚`,`✈ ${ts.name}・${n?"節日限定航線":"聯名航線"}`),s=Mt.route.stops.map(Ms);s.forEach((a,r)=>{const l=630+r*128;r&&(e.fillStyle="#d9cdb8",e.fillRect(149,l-86,6,44)),e.beginPath(),e.arc(152,l,40,0,Math.PI*2),e.fillStyle="#ffe9b0",e.fill(),e.textAlign="center",e.fillStyle="#1d2433",e.font=`40px ${re}`,e.fillText(As(a),152,l+3),e.textAlign="left",Xe(e,a.name,220,l,i-336,52,28)}),e.fillStyle="#e8412c",Xe(e,`三家走完，再多 ${sc(Mt.route)} 點`,116,1022,i-232,40,24);const o=s.some(a=>{var r;return((r=ei[a.venue])==null?void 0:r.slot)==="drink"||a.venue==="club"});return ad(e,i,"你也來組一條航線",`${o?"喝酒不開車，未滿 18 歲不能喝酒・":""}試玩示意，店家與獎品以正式公告為準`),t}function FA(n){if(!Mt.route)return;const t=Mt.route.stops.map(s=>Ms(s).name).join(" → "),e=Ps("miles"),i=`✈️ 聯名航線「${Mt.route.name}」試玩：${t}`;Tr(n,{heading:"🖼 聯名航線海報",canvas:OA(),file:`聯名航線-${Mt.route.name}`,msg:`${i}
👉 換你組一條：${e}`,link:e,lineText:i,note:"這是試玩示意圖。要用真的店名對外發布，先取得那幾家店同意。"})}function $A(n){const t=Ar(),{c:e,ctx:i,W:s}=od(`${t?`${t.icon} `:""}${Te.name}亮了 ${dr()} 家`,"打開連結，看同一座島",`✈ ${ts.name}・一起玩這座島`);return n.slice(0,5).forEach((o,a)=>{const r=612+a*88;i.textAlign="center",i.fillStyle="#1d2433",i.font=`46px ${re}`,i.fillText(As(o),146,r+3),i.textAlign="left",Xe(i,o.name,206,r,s-330,46,26)}),n.length>5&&(i.fillStyle="#e8412c",Xe(i,`還有 ${n.length-5} 家在島上`,116,1040,s-232,34,22)),ad(i,s,"把你的店也點亮","試玩示意，不代表店家已加入商會"),e}function BA(n){const t=Mt.venues.filter(s=>s.mine);if(!t.length)return n.toast("先到「客人怎麼玩」點亮一家店");const e=Ps("miles",`i.${dA(Mt)}`),i=`${Te.name}島亮了 ${dr()} 家，一起來玩（試玩版）`;Tr(n,{heading:"🔗 分享這座島",canvas:$A(t),file:`${Te.name}島`,msg:`${i}
👉 ${e}`,link:e,lineText:i,note:"拿到連結的人都看得到這些店名；對方改了，不會動到你的島。要用真的店名對外發布，先取得那幾家店同意。"})}const HA=[1,2,3,4,5,6,0],VA=["日","一","二","三","四","五","六"],GA=[[90,"早餐"],[360,"午餐"],[540,"下午茶"],[750,"晚餐"],[1020,"宵夜"],[1230,"深夜"]],WA={overview:`${Ne.region.area}總覽`,arc:"呷飽航路",finder:"幫我挑",flows:"大家的足跡",passport:"我的護照",event:"活動島",tonight:"今晚攻略",guild:"華娛樂商會",miles:"華娛里程"};function XA({stage:n,world:t}){const e=document.getElementById("ui"),i=Object.keys(xs).filter(I=>xs[I].dot&&Ge.some(M=>M.city===I)).map(I=>xs[I]);e.innerHTML=`
  <header class="topbar">
    <button class="brand" data-act="home" aria-label="回到總覽">
      <span class="logo"><b>呷</b></span>
      <span class="bt"><b>${di.name}</b><small>${Ne.region.tag}</small></span>
    </button>
    <button class="region-chip" data-act="regions" title="換一區逛逛" aria-label="目前在${Ne.region.name}，換一區逛逛"><span>📍</span><b>${Ne.region.name}</b><i>▾</i></button>
    <span class="slogan">${di.slogan}</span>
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
      <div class="days">${HA.map(I=>`<button data-act="day:${I}" data-day="${I}">${VA[I]}</button>`).join("")}</div>
      <div class="tb-now"><b class="tb-time"></b><span class="tb-period"></span></div>
      <div class="tb-btns">
        <button class="tb-play" data-act="play" title="縮時播放一天">▶</button>
        <button class="tb-live" data-act="live" title="回到現在">現在</button>
      </div>
    </div>
    <div class="tb-track">
      <input class="tb-range" type="range" min="0" max="1439" step="5" aria-label="一天中的時間"/>
      <div class="tb-ticks">${GA.map(([I,M])=>`<span style="left:${I/1439*100}%">${M}</span>`).join("")}</div>
    </div>
  </div>
  <div class="maplegend">
    <b>地圖怎麼看</b>
    <span><i class="arc"></i>光弧＝此刻的人流</span>
    <span><i class="dot" style="background:#ff6b5b"></i><i class="dot" style="background:#ffcf3f"></i><i class="dot" style="background:#a78bfa"></i><i class="dot" style="background:#38bdf8"></i>光點顏色＝怎麼找到店</span>
    <span>${i.map(I=>`<i class="dot" style="background:${I.dot}"></i>`).join("")}名牌圓點＝${i.map(I=>I.short).join("、")}</span>
  </div>
  <div class="toasts" aria-live="polite"></div>
  <div class="modal-root"></div>`;const s=we(".panel",e),o=we(".pb",e),a=we(".ph-title",e),r=we(".timebar",e),l=we(".tb-range",e),c=we(".toasts",e),f=we(".modal-root",e),u=matchMedia("(max-width: 760px)"),h=()=>u.matches;let d="peek";function g(){document.body.classList.toggle("is-mobile",h()),h()?(r.parentElement!==s&&s.insertBefore(r,o),_(d,!1)):(r.parentElement!==e&&e.insertBefore(r,we(".maplegend",e)),s.style.transform=""),requestAnimationFrame(m)}let v=!1;function m(){const I=h(),M=Math.max(we(".topbar",e).getBoundingClientRect().bottom,I?we(".dock",e).getBoundingClientRect().bottom:0)+4;let b=0,k;I?k=Math.max(0,Math.min(innerHeight*.6,innerHeight-s.getBoundingClientRect().top)):(b=s.classList.contains("folded")?0:s.getBoundingClientRect().right,k=Math.max(0,innerHeight-r.getBoundingClientRect().top)),(n.setInsets(b,k,M)||!v)&&t.refit(!v),v=!0}u.addEventListener("change",g),window.addEventListener("resize",()=>requestAnimationFrame(m));function p(I){const M=s.offsetHeight,b=I==="min"?148:I==="full"?M:Math.min(M,innerHeight*.44);return Math.max(0,M-b)}function _(I,M=!0){d=I,s.classList.toggle("anim",M),s.style.transform=`translateY(${p(I)}px)`,s.dataset.sheet=I,setTimeout(m,M?320:0)}let x=null,y=!1;const P=we(".grab",e),E=I=>{var M;h()&&(x={y:I.clientY,t0:p(d),moved:!1},s.classList.remove("anim"),(M=P.setPointerCapture)==null||M.call(P,I.pointerId))};P.addEventListener("pointerdown",E),we(".ph",e).addEventListener("pointerdown",I=>{I.target.closest("button")||E(I)}),window.addEventListener("pointermove",I=>{if(!x)return;const M=I.clientY-x.y;Math.abs(M)>4&&(x.moved=!0);const b=Math.max(0,Math.min(s.offsetHeight-120,x.t0+M));s.style.transform=`translateY(${b}px)`}),window.addEventListener("pointerup",I=>{if(!x)return;const M=x;if(x=null,!M.moved)return;const b=M.t0+(I.clientY-M.y),k=["full","peek","min"].map(it=>[it,Math.abs(p(it)-b)]);k.sort((it,gt)=>it[1]-gt[1]),_(k[0][0]),y=!0,setTimeout(()=>y=!1,50)});let T=null;function A(I,{cls:M=""}={}){w();const b=Ua(`<div class="modal ${M}"><div class="mbg"></div><div class="mcard" role="dialog" aria-modal="true"><button class="mx" aria-label="關閉">×</button>${I}</div></div>`);f.appendChild(b),requestAnimationFrame(()=>b.classList.add("in"));const k=()=>{(T==null?void 0:T.wrap)===b&&(b.classList.remove("in"),setTimeout(()=>b.remove(),250),T=null)};return b.querySelector(".mbg").addEventListener("click",k),b.querySelector(".mx").addEventListener("click",k),T={wrap:b,close:k},{el:b.querySelector(".mcard"),close:k}}function w(){T==null||T.close()}async function S(){const{MAP_W:I,MAP_H:M,COUNTY_PATHS:b,HSR_POINTS:k,TRA_POINTS:it,LABEL_XY:gt}=await Fv(async()=>{const{MAP_W:mt,MAP_H:Tt,COUNTY_PATHS:zt,HSR_POINTS:qt,TRA_POINTS:Ot,LABEL_XY:Zt}=await import("./taiwan-map-Z7OpFbCl.js");return{MAP_W:mt,MAP_H:Tt,COUNTY_PATHS:zt,HSR_POINTS:qt,TRA_POINTS:Ot,LABEL_XY:Zt}},[]),ct=Ne.region.id,kt=mt=>Ic.find(Tt=>Tt.counties.includes(mt)),Lt=Object.entries(b).map(([mt,Tt])=>{var Zt;const zt=kt(mt),qt=(zt==null?void 0:zt.open)&&!((Zt=zt.later)!=null&&Zt.includes(mt)),Ot=`tw-c r-${(zt==null?void 0:zt.id)||"none"}${qt?" open":""}${(zt==null?void 0:zt.id)===ct?" here":""}`;return`<path d="${Tt}" class="${Ot}"${qt&&zt.id!==ct?` data-act="region:${zt.id}"`:""}><title>${z(mt)}</title></path>`}).join(""),St=Ic.map(mt=>{const[Tt,zt]=gt[mt.id];return`<g class="tw-l${mt.open?"":" soon"}${mt.id===ct?" here":""}" transform="translate(${Tt} ${zt})"><text>${z(mt.name)}</text>${mt.id===ct?'<text class="me" y="22">● 你在這</text>':mt.open?`<text class="n" y="21">${mt.islands.length} 座島</text>`:'<text class="n" y="21">準備中</text>'}</g>`}).join(""),ie=Ic.map(mt=>{const Tt=mt.open?z(mt.sub):`${z(mt.tag)}・準備中`;return`<button class="rg-btn${mt.id===ct?" here":""}" ${mt.open?`data-act="region:${mt.id}"`:"disabled"}><b>${z(mt.name)}</b><small>${Tt}</small>${mt.id===ct?"<em>你在這</em>":""}</button>`}).join("");A(`
      <div class="regions">
        <h2>換一區逛逛</h2>
        <div class="rg-body">
          <svg class="tw-map" viewBox="0 0 ${I} ${M}" role="img" aria-label="台灣分區地圖">
            ${Lt}
            <polyline class="tw-tra" points="${it}" />
            <polyline class="tw-hsr" points="${k}" />
            ${St}
          </svg>
          <div class="rg-side">
            <div class="rg-list">${ie}</div>
            <p class="rg-lines"><span><i class="hsr"></i>高鐵</span><span><i class="tra"></i>台鐵</span>跨區航線（示意）</p>
            <p class="sub small">換區會直接換到那一區的總覽，重新讀取那一區的島和店家。澎湖、金門、馬祖等離島這次還沒收進來。</p>
          </div>
        </div>
      </div>`,{cls:"wide region-modal"})}function L(I,M=""){const b=Ua(`<div class="toast ${M}">${z(I)}</div>`);c.appendChild(b),requestAnimationFrame(()=>b.classList.add("in")),setTimeout(()=>{b.classList.remove("in"),setTimeout(()=>b.remove(),300)},2800)}function H(){const I=Ua('<div class="confetti"></div>'),M=["#ff6b4a","#ffcf3f","#34d399","#38bdf8","#f472b6","#a78bfa"];for(let b=0;b<46;b++){const k=document.createElement("i");k.style.left=`${Math.random()*100}%`,k.style.background=M[b%M.length],k.style.animationDelay=`${Math.random()*.4}s`,k.style.animationDuration=`${1.6+Math.random()*1.2}s`,k.style.setProperty("--r",`${(Math.random()-.5)*720}deg`),k.style.setProperty("--x",`${(Math.random()-.5)*160}px`),I.appendChild(k)}e.appendChild(I),setTimeout(()=>I.remove(),3200)}function B(I,M){const b=or().size,k=Ua(`<div class="stampfx"><div class="stamp"><small>呷飽島</small><b>${z(ve(I.island))}</b><span>已呷</span><em>${ns(ci())}</em></div></div>`);e.appendChild(k),setTimeout(()=>k.classList.add("out"),1500),setTimeout(()=>k.remove(),2100),setTimeout(()=>L(M?`🏝 集到「${ve(I.island)}」島章！（${b}/${Ge.length}）`:`📍 打卡成功：${I.name}`),600),M&&H()}let O=null;const F={world:t,go:Ie,openModal:A,toast:L,confetti:H,stampFx:B,showIsland:()=>h()&&_("peek"),clearIsland:()=>h()&&_("min"),hasModal:()=>!!T,mow:()=>ci(),rain:()=>ft.rain,onPick(I,M,b={}){O={shop:I,via:M,oracle:!!b.oracle}},checkin:(I,M)=>O0(F,I,M),presetVia:I=>(O==null?void 0:O.shop)===I?O.via:null,oracleFor:I=>!!((O==null?void 0:O.shop)===I&&O.oracle)},N=ar("finder",{}),W={...bl};for(const I of Object.keys(bl))N[I]!=null&&(W[I]=N[I]);W.kind!=="play"&&(W.kind="eat"),tc[W.range]||(W.range=bl.range),W.cats=[].concat(W.cats).filter(I=>(W.kind==="play"?Vh:Sg).includes(I)),Sn[W.from]||(W.from=bl.from);let U=null;function nt(I=null){I&&Sn[I]&&Ff(`from=${I}`),ft.slider<660&&($(),Ue({live:!1,slider:780}),L("🌃 時間撥到晚上 7 點")),Ie("tonight")}function Z(I){const[M,b]=I.dataset.q.split(":");M==="kind"?(W.kind!==b&&(W.cats=[]),W.kind=b):M==="range"?W.range=b:M==="cat"?b==="all"?W.cats=[]:W.cats=W.cats.includes(b)?W.cats.filter(k=>k!==b):[...W.cats,b]:M==="from"?W.from=I.value:M==="sureOpen"&&(W.sureOpen=I.checked),rr("finder",{...W}),U0(),M==="from"&&t.markIsland(W.from),et()}let X="";function V(){return{mow:ci(),minutes:El(),rain:ft.rain,slider:ft.slider,baseDay:ft.baseDay,flowMode:ft.flowMode,flowChannel:ft.flowChannel,mobile:h()}}function et(){var ct;const I=V();let M,b=WA[ft.view]||"";switch(ft.view){case"island":M=D3(ft.id,I),b=`${ve(ft.id)}島`;break;case"event":M=k3(I);break;case"arc":M=cT(ft.id,I),b=`${ve(ft.id)}篇`;break;case"shop":M=U3(ft.id,I),b=((ct=Pe(ft.id))==null?void 0:ct.name)||"";break;case"finder":U=B3(W,I),M=H3(I,W,U),t.setCustomFlows(V3(W,U));break;case"tonight":M=OT(I),t.setCustomFlows(FT()),t.setRoute($T()),ut();break;case"guild":M=qT();break;case"miles":M=PA(),Dc(t);break;case"flows":M=O3(I);break;case"passport":M=pT();break;default:M=Kh(I)}const k=`${ft.view}|${ft.id}`,it=k===X,gt=o.scrollTop;o.innerHTML=M,o.scrollTop=it?gt:0,X=k,a.textContent=b,q(I),s.dataset.view=ft.view,we(".ph-back",e).hidden=ft.view==="overview",ft.view==="overview"&&Et(),Sl(".dk",e).forEach(kt=>kt.classList.toggle("on",kt.dataset.act===ft.view)),e.classList.toggle("show-legend",ft.view==="overview"||ft.view==="flows")}let J="";function q(I){const M=ft.view==="arc"?sT(ft.id,I):null,b=M?`${ft.id}|${M.map(k=>k.key+k.state).join(",")}`:"";b!==J&&(J=b,t.setArcRoute(M?Fn[ft.id].island:null,M))}let lt=null;function xt(){lt||(lt=setTimeout(()=>{lt=null;const I=document.activeElement;I&&o.contains(I)&&(I.tagName==="SELECT"||I.tagName==="INPUT")||et()},200))}const Nt=[];for(let I=0;I<5;I++){const M=g0(ci());M&&Nt.push(M)}function Et(I=null){const M=we("#feed",o);if(M){if(I){const b=Ua(I0(I));if(!b)return;for(b.classList.add("new"),M.prepend(b);M.children.length>6;)M.lastElementChild.remove();return}M.innerHTML=Nt.slice(0,6).map(I0).join("")}}setInterval(()=>{if(document.hidden)return;const I=g0(ci());I&&(Nt.unshift(I),Nt.length=Math.min(Nt.length,12),ft.view==="overview"&&Et(I))},4200);let Rt=!1,Qt=0,Yt=null;function te(){const I=El(),M=Pg(I);we(".ck-time",e).textContent=ti(I),we(".ck-day",e).textContent=`${ns(ci()).slice(0,2)}${ft.live?"・現在":""}`,we(".clock",e).classList.toggle("is-live",ft.live),we(".tb-time",e).innerHTML=`<span class="tb-day">${Ya[ft.baseDay]}${ft.slider>=1080?"深夜":""} </span>${ti(I)}`,we(".tb-period",e).textContent=`${M.icon} ${M.name}`,Yt==null&&document.activeElement!==l&&(l.value=ft.slider),Sl(".days button",e).forEach(b=>b.classList.toggle("on",Number(b.dataset.day)===ft.baseDay)),we(".tb-live",e).classList.toggle("on",ft.live),we(".tb-play",e).classList.toggle("on",Rt),we(".tb-play",e).textContent=Rt?"❚❚":"▶",we(".wx-ic",e).textContent=ft.rain?"🌧":"☀️",we(".wx-tx",e).textContent=ft.rain?"下雨":"晴天",document.body.classList.toggle("night",I>=1110||I<330)}l.addEventListener("input",()=>{$(),Yt=Number(l.value)});function $(){Rt&&(Rt=!1,te())}function rt(I,M){var it,gt,ct,kt,Lt;const[b,k]=I.split(":");if(b.startsWith("ml-")){b==="ml-tab"&&h()&&_(k==="play"||k==="party"?"peek":"full"),UA(b,k,F,St=>{ft.view==="miles"&&(et(),St&&(o.scrollTop=0),ut())});return}switch(b){case"home":Ie("overview");break;case"regions":S();break;case"region":k===Ne.region.id?w():Ov(k);break;case"back":dd();break;case"fold":s.classList.toggle("folded"),document.body.classList.toggle("panel-folded",s.classList.contains("folded")),setTimeout(m,320);break;case"sheet":if(y)break;_(d==="full"?"min":d==="min"?"peek":"full");break;case"live":$(),Ue({live:!0}),L("回到台北現在時間");break;case"cond":F3(),et();break;case"dinner":$(),Ue({live:!1,slider:750}),L("🍲 時間撥到 18:30 晚餐時段");break;case"rain":zv(!ft.rain),L(ft.rain?"☔ 下雨了：「幫我挑」會把戶外的地方往後排":"☀️ 雨停了");break;case"play":Rt=!Rt,Qt=0,Rt&&L("⏩ 縮時播放：看一天的島怎麼醒來、熱鬧、打烊"),te();break;case"day":$(),Ue({baseDay:Number(k),live:!1});break;case"finder":{const St=ft.view==="shop"?(it=Pe(ft.shopId))==null?void 0:it.island:ft.view==="island"?ft.id:null;St&&Sn[St]&&(W.from=St),U0(),Ie("finder"),t.markIsland(W.from);break}case"tonight":{const St=ft.view==="shop"?(gt=Pe(ft.shopId))==null?void 0:gt.island:ft.view==="island"?ft.id:null;nt(St);break}case"ny-show":qh(F);break;case"ny-plan":$(),Ue({live:!1,baseDay:S3()??ft.baseDay,slider:840}),Ju(),Ie("tonight"),L("🌃 時間撥到 12/31 晚上 8 點");break;case"tn-start":$(),k==="now"?Ue({live:!0}):Ue({live:!1,slider:Number(k)}),Ju(),et();break;case"tn-set":Ff(k),et();break;case"tn-form":RT(),et();break;case"tn-walk":F.showIsland(),t.walkRoute();break;case"tn-swap":LT(Number(k))||L("這一站附近沒有別家可以換了"),et();break;case"tn-again":PT(),et();break;case"tn-reply":navigator.clipboard.writeText(G0()).then(()=>L("已複製「我跟！」，貼回去給朋友吧"),()=>L(G0()));break;case"tn-share":HT(F);break;case"guild":Ie("guild");break;case"miles":eh(k),Ie("miles");break;case"gd-try":jT(),et(),(ct=we(".gd-result",e))==null||ct.scrollIntoView({behavior:"smooth",block:"start"});break;case"gd-share":YT(F);break;case"more-picks":$3(),et(),(kt=we(".results",e))==null||kt.scrollIntoView({block:"start"});break;case"dice":q3(F);break;case"poe":{const St=ft.view==="shop"?Pe(ft.shopId):null,ie=(St==null?void 0:St.island)||(ft.view==="island"?ft.id:null);let mt=St!=null&&St.real?[St.id]:ir(ci(),{island:ie}).map(Tt=>Tt.id);mt.length||(mt=ir(ci()).map(Tt=>Tt.id)),mt.length?zf(F,mt):L("這個時間查不到有開的店，把時間往白天拉再問神明");break}case"poe-shop":zf(F,[ft.shopId]);break;case"poe-top":U!=null&&U.list.length&&zf(F,Zh(U).slice(0,3).map(St=>St.shop.id));break;case"flows":Ie("flows");break;case"passport":Ie("passport");break;case"checkin":O0(F,ft.shopId);break;case"share":Q3(F,ft.shopId);break;case"crew":eT(F,ft.shopId);break;case"flowmode":ft.flowMode=k,wi("flows"),et();break;case"arc-ep":uT(F,ft.id,k);break;case"arc-pick":{const St=Fn[ft.id];if(!St)break;zs(St.island,{kind:"all"}),zs(St.island,{cat:k}),Ie("island",St.island),requestAnimationFrame(()=>{var ie;return(ie=we(".places",e))==null?void 0:ie.scrollIntoView({block:"start"})});break}case"to-places":Ie("island",k),requestAnimationFrame(()=>{var St;return(St=we(".places",e))==null?void 0:St.scrollIntoView({block:"start"})});break;case"arc-reset":hT(F,ft.id);break;case"arc-card":Fn[ft.id]&&Kg(F,Fn[ft.id],{celebrate:!1});break;case"pl-kind":zs(ft.id,{kind:k}),et();break;case"pl-cat":{const St={cat:k};(Lt=we(`[data-act="pl-cat:${k}"]`,e))!=null&&Lt.classList.contains("on")&&(St.cat=""),zs(ft.id,St),et();break}case"pl-open":zs(ft.id,{open:!M.classList.contains("on")}),et();break;case"pl-more":zs(ft.id,{shown:Sl(".pl",e).length+20}),et();break;case"undo-checkin":l3(),L("已刪除最後一筆打卡");break}}e.addEventListener("click",I=>{const M=I.target.closest("[data-go],[data-act],[data-ch],[data-q]");if(!(!M||!e.contains(M)||M.tagName==="SELECT"||M.tagName==="INPUT"))if(M.dataset.go){const[b,k]=M.dataset.go.split(":");Ie(b,k)}else M.dataset.ch?(ft.flowChannel=ft.flowChannel===M.dataset.ch?null:M.dataset.ch,t.flows.setChannel(ft.flowChannel),et(),ft.flowChannel&&L(`只看「${M.textContent.replace(/\d+%$/,"").trim()}」的光點`)):M.dataset.q?Z(M):M.dataset.act&&rt(M.dataset.act,M)}),e.addEventListener("change",I=>{const M=I.target.closest("[data-q]");M&&Z(M),I.target.matches("[data-tn-from]")&&(Ff(`from=${I.target.value}`),I.target.blur(),et())}),e.addEventListener("input",I=>{I.target.matches("[data-gd]")&&WT(I.target),I.target.matches("[data-ml]")&&LA(I.target,o);const M=I.target.closest("[data-pl-q]");!M||ft.view!=="island"||(zs(ft.id,{q:M.value}),we(".pl-body",e).innerHTML=Ug(ft.id,V()))}),window.addEventListener("keydown",I=>{I.key==="Escape"&&(T?w():ft.view!=="overview"&&dd())}),yi("nav",({view:I})=>{w(),I!=="overview"&&Yu(F),I==="miles"?_A():bA(),et(),h()?_(["passport","guild"].includes(I)||I==="miles"&&!xA()?"full":"peek"):s.classList.contains("folded")&&I!=="overview"&&rt("fold"),ut()}),yi("arc-pin",I=>{const M=we(`#ep-${I}`,o);M&&(h()&&_("full"),M.scrollIntoView({behavior:"smooth",block:"start"}),M.classList.remove("flash"),M.offsetWidth,M.classList.add("flash"))}),yi("route-pin",I=>Ie("shop",I)),yi("route-step",I=>Sl(".tn-stop",o).forEach((M,b)=>M.classList.toggle("now",b===I))),yi("neon",I=>rt(`ml-visit:${I}`)),yi("time",()=>{te(),ft.view!=="miles"&&xt()}),yi("passport",()=>{const I=sr().checkins.length,M=we(".dk-n",e);M.hidden=!I,M.textContent=I,t.setTrail(sr().checkins.slice(-14).map(b=>b.shop)),et()});const yt=Ne.region.id===im;function ut(){const I=ft.view,M=Ne.region.id,b=I==="shop"||I==="island"||I==="arc"?`#${I}-${ft.id}`:I==="tonight"?`#tonight${V0()?`-${V0()}`:yt?"":`-r.${M}`}`:I==="guild"?yt?"#guild":`#guild-${M}`:I==="miles"?yA():I==="event"?yt?"#event":`#event-${M}`:yt?"":`#region-${M}`;location.hash!==b&&history.replaceState(null,"",b||location.pathname+location.search)}function wt(){const I=/^#(shop|island|arc|vote|event|region|tonight|guild|miles|countdown)(?:[-=](.*))?$/.exec(location.hash);if(!I)return!1;const[,M,b=""]=I;if(M==="shop"&&Pe(b))Ie("shop",b);else if(M==="island"&&b)Ie("island",b);else if(M==="arc"&&Fn[b])Ie("arc",b);else if(M==="event")Ie("event","event");else if(M==="guild")Ie("guild");else{if(M==="countdown")return A3(F);if(M==="miles")eh(b),Ie("miles");else if(M==="tonight"){const k=DT(b);k?(Ue({live:!1,...k}),Ie("tonight")):nt()}else{if(M==="region")return!1;if(M==="vote")nT(F,b.split(/[.,]/).filter(Boolean));else return!1}}return!0}function Ht(){var gt;if(wt()||ar("seenIntro",!1))return;const M=El(),b=M>=120&&M<360,{el:k,close:it}=A(`
      <div class="intro">
        <p class="kicker">${di.sub}</p>
        <h2>歡迎上島，${di.slogan}！</h2>
        <ul>
          <li><span>🏝</span><p><b>一座島＝一個生活圈</b>點島就飛過去，看島上的真實店家現在有沒有開、怎麼去。</p></li>
          <li><span>🧭</span><p><b>光弧是大家的足跡（示範）</b>從住的島出發去吃東西；光點顏色是「怎麼找到這家店」的。</p></li>
          <li><span>🎯</span><p><b>不知道吃什麼？</b>「幫我挑」從真實店家裡挑，把理由攤開給你看；也可以擲骰、擲筊交給天意。</p></li>
          <li><span>⏰</span><p><b>拉下面的時間軸</b>看島從早餐、午餐一路熱鬧到宵夜；按 ▶ 縮時播放一整天。</p></li>
        </ul>
        ${b?'<p class="sub">現在是半夜，大部分的店都打烊了，可以把時間拉到晚餐時段看看最熱鬧的樣子。</p>':""}
        <div class="cta-row center">
          <button class="btn primary big" data-start>開始逛 →</button>
          ${b?'<button class="btn big" data-dinner>直接看晚餐時段</button>':""}
        </div>
        <p class="sub small">標「真實店家」的實際存在；標「示範」的店家、人潮與留言是虛構的。</p>
      </div>`,{cls:"wide intro-modal"});k.querySelector("[data-start]").addEventListener("click",it),(gt=k.querySelector("[data-dinner]"))==null||gt.addEventListener("click",()=>{Ue({live:!1,slider:750}),it()}),rr("seenIntro",!0)}return g(),te(),et(),wi("passport",null),T3(F,et),{intro:Ht,update(I){if(Yt!=null&&(Ue({live:!1,slider:Yt}),Yt=null),Rt&&(Qt+=I,Qt>=.125)){const M=Math.max(1,Math.round(Qt*32));Qt=0;let b=ft.slider+M,k=ft.baseDay;b>1439&&(b-=1440,k=(k+1)%7),Ue({live:!1,slider:b,baseDay:k})}}}}async function qA({loader:n,bar:t,msg:e,mobile:i}){Ue({live:!0});const s=GM(document.getElementById("stage"),{mobile:i}),o=await s3(s,{mobile:i,onProgress(f,u){t.style.width=`${Math.round(f*100)}%`,e.textContent=f<1?`正在蓋：${u}`:"開店囉！"}}),a=XA({stage:s,world:o}),r=new TM;let l=0;function c(f){var u;l+=f,(u=a.update)==null||u.call(a,f),s.update(f),o.update(f,l),s.render()}s.renderer.setAnimationLoop(()=>c(Math.min(r.getDelta(),.1))),setInterval(()=>{ft.live&&!document.hidden&&Ue({})},3e4),requestAnimationFrame(()=>{var f;n.classList.add("done"),setTimeout(()=>n.remove(),900),(f=a.intro)==null||f.call(a)})}export{qA as boot};
